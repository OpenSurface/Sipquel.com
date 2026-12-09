#!/usr/bin/env node
// Recipe intake for .github/workflows/recipe-intake.yml.
//
//   parse  (read-only token): reads the issue event FILE, runs the gates and
//          the form parser, and prints a base64 result as a step output.
//   apply  (write token): never parses the issue body. It re-validates the
//          recipe object from the result, re-checks ownership against the
//          recipes on main, then commits to recipe/issue-<n>, opens or updates
//          the pull request, posts the "recipe-gate" status and comments.
//
// Issue text is never put on a command line or into a shell. git runs through
// execFileSync with argument arrays; file paths come only from a validated id.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { checkRecipe, isPlainObject, parseArgs, parseStrictJson, pretty, CATEGORIES } from './validate.mjs'
import { consentProblems, decide, fieldsToRecipe, parseIssueBody, BODY_MAX } from './issue-to-recipe.mjs'
import { loadRecipes } from './catalog.mjs'
import { code, github, setOutput, tryLabel, upsertComment } from './github.mjs'

export const MARKER = '<!-- sipquel-intake -->'
export const MIN_ACCOUNT_AGE_DAYS = 7
export const MAX_OPEN_SUBMISSIONS = 3
// The pull request is opened with the Sipquel publisher App's token when the
// workflow minted one (GH_PR_TOKEN, recipe-intake.yml): one opened with the
// workflow's own token starts no checks, and GitHub refuses it unless the
// repository allows Actions to create pull requests. Comments, labels and the
// recipe-gate status stay with GH_TOKEN (github-actions[bot]).
export function prToken(env = process.env) {
  const t = typeof env.GH_PR_TOKEN === 'string' ? env.GH_PR_TOKEN.trim() : ''
  return t || null
}
/** What the failed run says when the pull request could not be opened. */
export function prFailedMessage(err, env = process.env) {
  const how = prToken(env)
    ? 'with the sipquel-publisher App token; check that the App is installed on this repository with Contents and Pull requests write'
    : 'with the workflow token, because the repository secrets SIPQUEL_PUBLISHER_APP_ID and SIPQUEL_PUBLISHER_KEY are not set. Set them (CONTRIBUTING-RECIPES.md, For maintainers), or tick Settings > Actions > General > Allow GitHub Actions to create and approve pull requests'
  return `the recipe passed but its pull request could not be opened ${how} (${err && err.message ? err.message : 'no answer'})`
}
export const PR_FAILED_COMMENT = (sha, branch) => `Thanks! Your recipe passed the checks and is on branch \`${branch}\` (commit \`${String(sha).slice(0, 12)}\`), but the pull request for it could not be opened. Nothing needs changing on your side: a maintainer will open it. The failed run in the Actions tab shows why.`
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const LOGIN_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/

export function existingMap(root = ROOT) {
  const map = new Map()
  for (const i of loadRecipes(root).items) map.set(i.recipe.id, { category: i.category, recipe: i.recipe })
  return map
}

/** The event fields intake relies on, checked. */
export function readIssueEvent(ev) {
  const issue = ev && ev.issue
  if (!issue || !Number.isInteger(issue.number) || issue.number < 1) throw new Error('not an issue event')
  const user = issue.user || {}
  return {
    action: String(ev.action || ''),
    number: issue.number,
    state: issue.state,
    labels: (issue.labels || []).map(l => (typeof l === 'string' ? l : l && l.name)).filter(Boolean),
    addedLabel: ev.label && ev.label.name,
    login: LOGIN_RE.test(user.login || '') ? user.login : null,
    userId: Number.isInteger(user.id) && user.id > 0 ? user.id : null,
    userType: user.type,
    body: typeof issue.body === 'string' ? issue.body : '',
  }
}

/**
 * Everything that needs no network: should this run, and what is the recipe.
 * @returns {{action:'skip'|'error'|'pr', problems?:string[], decision?:object}}
 */
export function planFromEvent(e, { existing, today }) {
  if (!e.labels.includes('recipe-submission') || e.state !== 'open') return { action: 'skip', why: 'not an open submission' }
  if (e.action === 'labeled' && e.addedLabel !== 'recipe-refresh') return { action: 'skip', why: 'another label' }
  if (!['opened', 'edited', 'reopened', 'labeled'].includes(e.action)) return { action: 'skip', why: 'another action' }
  if (!e.login || !e.userId || e.userType !== 'User') return { action: 'error', problems: ['submissions must come from a personal GitHub account'] }
  if (new TextEncoder().encode(e.body).length > BODY_MAX) return { action: 'error', problems: [`the issue text is longer than ${BODY_MAX / 1000} KB`] }
  const { fields, problems } = parseIssueBody(e.body)
  if (problems.length) return { action: 'error', problems }
  const consent = consentProblems(fields)
  const built = fieldsToRecipe(fields)
  if (!built.recipe) return { action: 'error', problems: [...consent, ...built.problems] }
  const decision = decide({ recipe: built.recipe, editBase: built.editBase, existing, user: { login: e.login, id: e.userId }, today, nonInteger: built.nonInteger })
  const all = [...consent, ...built.problems, ...decision.problems]
  if (all.length) return { action: 'error', problems: [...new Set(all)].slice(0, 30) }
  return { action: 'pr', decision }
}

async function parsePhase(args) {
  const ev = JSON.parse(fs.readFileSync(args.event, 'utf8'))
  const e = readIssueEvent(ev)
  const today = new Date().toISOString().slice(0, 10)
  let result = planFromEvent(e, { existing: existingMap(), today })
  const gh = github()
  if (result.action !== 'skip') {
    // A pull request already exists: edits are not applied unless a maintainer asks.
    const prs = await gh.rest('GET', `/repos/${gh.repo}/pulls?state=open&head=${encodeURIComponent(`${gh.owner}:recipe/issue-${e.number}`)}`)
    const pr = Array.isArray(prs) && prs[0]
    if (pr && e.action !== 'labeled' && e.action !== 'opened') result = { action: 'locked', pr: pr.number }
  }
  if (result.action === 'pr' || result.action === 'error') {
    const gates = []
    try {
      const u = await gh.rest('GET', `/users/${encodeURIComponent(e.login)}`)
      const ageDays = (Date.now() - Date.parse(u.created_at)) / 86400000
      if (u.id !== e.userId) gates.push('the account could not be confirmed')
      else if (!(ageDays >= MIN_ACCOUNT_AGE_DAYS)) gates.push(`GitHub accounts must be at least ${MIN_ACCOUNT_AGE_DAYS} days old to submit recipes`)
    } catch { gates.push('the account could not be checked; edit the issue to try again') }
    try {
      const q = `repo:${gh.repo} is:issue is:open label:recipe-submission author:${e.login}`
      const s = await gh.rest('GET', `/search/issues?q=${encodeURIComponent(q)}&per_page=1`)
      if (s.total_count > MAX_OPEN_SUBMISSIONS) gates.push(`you have more than ${MAX_OPEN_SUBMISSIONS} open recipe submissions; wait for one to be reviewed`)
    } catch { gates.push('open submissions could not be counted; edit the issue to try again') }
    if (gates.length) result = { action: 'error', problems: [...gates, ...(result.problems || [])] }
  }
  const out = { ...result, issue: e.number }
  if (out.decision) out.decision = { kind: out.decision.kind, renamed: out.decision.renamed, recipe: out.decision.recipe, warnings: out.decision.warnings }
  console.log(`intake: ${out.action}${out.problems ? ` (${out.problems.length} problem(s))` : ''}`)
  await setOutput('action', out.action === 'skip' ? 'skip' : 'apply')
  await setOutput('result', Buffer.from(JSON.stringify(out)).toString('base64'))
}

/** Re-check a result from the parse job. Returns the trusted pieces or throws. */
export function trustResult(raw, e, existing) {
  const parsed = parseStrictJson(Buffer.from(raw, 'base64').toString('utf8'), { maxDepth: 8, maxLength: 60000 }).value
  if (!isPlainObject(parsed) || parsed.issue !== e.number) throw new Error('the result does not belong to this issue')
  const action = parsed.action
  if (action === 'error') {
    const problems = Array.isArray(parsed.problems) ? parsed.problems.filter(p => typeof p === 'string').slice(0, 30) : []
    return { action, problems }
  }
  if (action === 'locked') return { action, pr: Number.isInteger(parsed.pr) ? parsed.pr : null }
  if (action !== 'pr' || !isPlainObject(parsed.decision)) return { action: 'skip' }
  const recipe = JSON.parse(JSON.stringify(parsed.decision.recipe))
  const check = checkRecipe(recipe)
  if (check.errors.length) throw new Error('the recipe did not pass validation in the write job')
  if (!CATEGORIES.includes(recipe.type)) throw new Error('bad type')
  // Ownership is decided again here from main, not taken from the result.
  const ex = existing.get(recipe.id)
  let kind
  if (!ex) {
    if (recipe.version !== 1 || recipe.submittedById !== e.userId || recipe.submittedBy !== e.login) throw new Error('a new recipe must belong to the issue author')
    kind = 'new'
  } else {
    if (ex.category !== recipe.type || recipe.version !== ex.recipe.version + 1 || recipe.submittedById !== ex.recipe.submittedById)
      throw new Error('an edit must keep the type and owner and raise the version by one')
    kind = ex.recipe.submittedById === e.userId ? 'update' : 'suggested-edit'
    if (kind === 'suggested-edit' && recipe.submittedBy !== ex.recipe.submittedBy) throw new Error('a suggested edit keeps the original credit')
  }
  const rel = `community/recipes/${recipe.type}/${recipe.id}.json`
  const warnings = Array.isArray(parsed.decision.warnings) ? parsed.decision.warnings.filter(w => typeof w === 'string').slice(0, 10) : []
  return { action, kind, recipe, rel, renamed: parsed.decision.renamed === true, warnings }
}

export function previewTable(r) {
  const rows = [['Name', code(r.name)], ['Author', code(r.author)], ['Type', code(r.type)], ['Id', code(r.id)], ['Version', String(r.version)]]
  if (r.type === 'espresso') {
    rows.push(['Dose → yield', `${r.dose} g → ${r.yield} g`], ['Time', r.seconds ? `${r.seconds} s` : 'none'],
      ['Temperature', r.temp !== undefined ? `${r.temp} °C` : 'machine profile'])
    if (r.profile) rows.push(['Profile', code(r.profile)])
  } else {
    rows.push(['Brewer', code(r.brewer)], ['Dose → water', `${r.dose} g → ${r.water + (r.bypass || 0)} g`], ['Temperature', `${r.temp} °C`],
      ['Steps', String(r.steps.length)])
  }
  return ['| | |', '|---|---|', ...rows.map(([a, b]) => `| ${a} | ${b} |`)].join('\n')
}

function git(...args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim()
}

async function applyPhase(args) {
  const ev = JSON.parse(fs.readFileSync(args.event, 'utf8'))
  const e = readIssueEvent(ev)
  const gh = github()
  const raw = process.env.INTAKE_RESULT || (args.result ? fs.readFileSync(args.result, 'utf8') : '')
  const t = trustResult(raw.trim(), e, existingMap())
  const n = e.number

  if (t.action === 'error') {
    const list = t.problems.map(p => `- ${p.replace(/[`@]/g, "'")}`).join('\n')
    await upsertComment(gh, n, MARKER, `Thanks for sharing a recipe. It needs a few changes before it can be added:\n\n${list}\n\nEdit this issue to fix them; the check runs again by itself.`)
    await tryLabel(gh, n, 'add', 'needs-changes')
    return
  }
  if (t.action === 'locked') {
    await upsertComment(gh, n, MARKER, `This submission already has a pull request${t.pr ? ` (#${t.pr})` : ''}. Edits to the issue are not applied to it, so a reviewer always sees what they approve. A maintainer can add the label \`recipe-refresh\` to apply your latest edit, or you can open a new submission.`)
    return
  }
  if (t.action !== 'pr') return

  const branch = `recipe/issue-${n}`
  const r = t.recipe
  git('config', 'user.name', 'github-actions[bot]')
  git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com')
  git('checkout', '-B', branch)
  const full = path.join(ROOT, ...t.rel.split('/'))
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, pretty(r))
  git('add', '--', t.rel)
  const verb = t.kind === 'new' ? 'Add' : t.kind === 'update' ? 'Update' : 'Suggest an edit to'
  const message = `${verb} community recipe ${r.id} (version ${r.version})\n\nSubmitted in #${n}.\n\nCo-authored-by: ${e.login} <${e.userId}+${e.login}@users.noreply.github.com>\n`
  execFileSync('git', ['commit', '--quiet', '-F', '-'], { cwd: ROOT, input: message, stdio: ['pipe', 'inherit', 'inherit'] })
  const sha = git('rev-parse', 'HEAD')
  const remote = git('ls-remote', 'origin', `refs/heads/${branch}`).split(/\s+/)[0] || ''
  git('push', `--force-with-lease=refs/heads/${branch}:${remote}`, 'origin', `HEAD:refs/heads/${branch}`)

  const title = `Recipe: ${r.name}`
  const kindLine = t.kind === 'suggested-edit'
    ? `This is a **suggested edit** by ${code(e.login)} to a recipe shared by ${code(r.submittedBy)}. The original credit is kept.`
    : t.kind === 'update' ? `An update by its original submitter, ${code(e.login)}.` : `Submitted by ${code(e.login)}.`
  const body = [
    `Submitted in #${n}. ${kindLine}`, '', previewTable(r), '',
    t.warnings.length ? `Notes from the checker:\n${t.warnings.map(w => `- ${w}`).join('\n')}\n` : '',
    `Generated by the recipe intake at \`${sha.slice(0, 12)}\`. Review the file itself before merging.`, '', `Closes #${n}`,
  ].join('\n')
  let pr
  const ghPr = prToken() ? github({ token: prToken() }) : gh
  try {
    const prs = await ghPr.rest('GET', `/repos/${gh.repo}/pulls?state=open&head=${encodeURIComponent(`${gh.owner}:${branch}`)}`)
    pr = Array.isArray(prs) && prs[0]
    if (pr) pr = await ghPr.rest('PATCH', `/repos/${gh.repo}/pulls/${pr.number}`, { title, body })
    else pr = await ghPr.rest('POST', `/repos/${gh.repo}/pulls`, { title, body, head: branch, base: 'main', maintainer_can_modify: false })
  } catch (err) {
    // Without the App token, usually the repository setting "Allow GitHub
    // Actions to create and approve pull requests" is off (403). Tell the
    // submitter, then fail the run so a maintainer sees why.
    await upsertComment(gh, n, MARKER, PR_FAILED_COMMENT(sha, branch))
    throw new Error(prFailedMessage(err))
  }
  await tryLabel(gh, pr.number, 'add', 'recipe-submission')
  if (t.kind === 'suggested-edit') await tryLabel(gh, pr.number, 'add', 'recipe-edit')
  await gh.rest('POST', `/repos/${gh.repo}/statuses/${sha}`, {
    state: 'success', context: 'recipe-gate', description: 'Checked by the recipe intake on main',
    target_url: `${process.env.GITHUB_SERVER_URL || 'https://github.com'}/${gh.repo}/actions/runs/${process.env.GITHUB_RUN_ID || ''}`,
  })
  await tryLabel(gh, n, 'remove', 'needs-changes')
  if (e.addedLabel === 'recipe-refresh') await tryLabel(gh, n, 'remove', 'recipe-refresh')
  const renamed = t.renamed ? `\n\nAnother recipe already used that name, so this one has the id ${code(r.id)}.` : ''
  await upsertComment(gh, n, MARKER, `Thanks! Your recipe passed the checks and is waiting for review in #${pr.number} (commit \`${sha.slice(0, 12)}\`).${renamed}\n\nOnce it is merged it appears on https://sipquel.com/recipes and in the panel under Recipes > Community, with its own issue where people can like it.`)
}

async function main() {
  const [phase, ...rest] = process.argv.slice(2)
  const args = parseArgs(rest)
  if (phase === 'parse') return parsePhase(args)
  if (phase === 'apply') return applyPhase(args)
  throw new Error('usage: intake.mjs parse|apply --event <file>')
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  main().catch(err => { console.error(`intake failed: ${err.message}`); process.exitCode = 1 })
}

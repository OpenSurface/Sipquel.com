#!/usr/bin/env node
// Keeps one bot-written rating issue per published recipe
// (.github/workflows/recipe-publish.yml). Creates missing ones, reopens a
// closed one rather than starting a second (likes would split), refreshes the
// title and body when a recipe changes, and closes the issue of a removed
// recipe. Contributors cannot edit a bot's issue, so they cannot move its
// marker. The marker names the recipe's id and its owner's numeric GitHub
// id, so a reused id never inherits a removed recipe's issue or likes.
// Pass --dry-run to print the plan only.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadRecipes } from './catalog.mjs'
import { code, github, sleep } from './github.mjs'
import { brewerLabel, CATEGORY_LABELS, SITE_URL } from './labels.mjs'
import { parseArgs } from './validate.mjs'
import { markerFor, parseMarker } from './ratings.mjs'

const BOT = 'github-actions[bot]'

export function ratingTitle(r) {
  return `Rate: ${r.name} (${r.type === 'espresso' ? 'Espresso' : brewerLabel(r.brewer)})`.slice(0, 200)
}

export function ratingBody(r) {
  const what = r.type === 'espresso' ? `Espresso, ${r.dose} g → ${r.yield} g` : `${CATEGORY_LABELS[r.type]}, ${brewerLabel(r.brewer)}, ${r.dose} g → ${r.water + (r.bypass || 0)} g`
  return [
    markerFor(r),
    `**${code(r.name)}** by ${code(r.author)}`,
    '',
    `${what}. Version ${r.version}.`,
    '',
    `Recipe page: ${SITE_URL}/recipes/${r.id}`,
    '',
    'Like it? Add a thumbs-up reaction to this issue. Tips are welcome as comments.',
    '',
    '_This issue is kept by the Sipquel recipe bot. The number of thumbs-up reactions is the recipe\'s like count on sipquel.com and on the panel._',
  ].join('\n')
}

/**
 * @param {Array<{recipe:object}>} items published recipes
 * @param {Array<object>} issues REST issues with label recipe-rating (all states)
 * @returns {Array<object>} operations
 */
export function planRatingIssues(items, issues) {
  // Keyed by id AND owner: a new recipe that reuses a removed recipe's id gets
  // a fresh issue instead of reopening the old one and inheriting its likes.
  const key = (id, owner) => `${id}#${owner === null || owner === undefined ? '' : owner}`
  const byKey = new Map()
  for (const i of [...issues].sort((a, b) => a.number - b.number)) {
    if (i.pull_request || !i.user || i.user.login !== BOT || i.user.type !== 'Bot') continue
    const m = parseMarker(i.body)
    if (m && !byKey.has(key(m.id, m.owner))) byKey.set(key(m.id, m.owner), { id: m.id, issue: i })
  }
  const ops = []
  const live = new Set()
  for (const { recipe: r } of items) {
    live.add(key(r.id, r.submittedById))
    const hit = byKey.get(key(r.id, r.submittedById))
    const issue = hit && hit.issue
    const title = ratingTitle(r), body = ratingBody(r)
    if (!issue) { ops.push({ op: 'create', id: r.id, title, body }); continue }
    if (issue.state === 'closed') ops.push({ op: 'reopen', id: r.id, number: issue.number })
    if (issue.title !== title || issue.body !== body) ops.push({ op: 'update', id: r.id, number: issue.number, title, body })
  }
  for (const [k, { id, issue }] of byKey) if (!live.has(k) && issue.state === 'open') ops.push({ op: 'close', id, number: issue.number })
  return ops
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
  const { items, skipped } = loadRecipes(root)
  if (skipped.length) console.log(`${skipped.length} invalid recipe file(s) are not published and get no rating issue`)
  const gh = github()
  const issues = await gh.paged(`/repos/${gh.repo}/issues?labels=recipe-rating&state=all&creator=${encodeURIComponent(BOT)}`, { max: 20 })
  const ops = planRatingIssues(items, issues)
  if (args['dry-run']) { for (const o of ops) console.log(o.op, o.id, o.number || ''); return }
  const created = []
  for (const o of ops) {
    if (o.op === 'create') {
      const issue = await gh.rest('POST', `/repos/${gh.repo}/issues`, { title: o.title, body: o.body, labels: ['recipe-rating'] })
      created.push({ id: o.id, number: issue.number })
      await sleep(1100) // stay clear of secondary rate limits
    } else if (o.op === 'reopen') {
      await gh.rest('PATCH', `/repos/${gh.repo}/issues/${o.number}`, { state: 'open' })
      await gh.rest('POST', `/repos/${gh.repo}/issues/${o.number}/comments`, { body: 'This recipe is back in the community library.' })
    } else if (o.op === 'update') {
      await gh.rest('PATCH', `/repos/${gh.repo}/issues/${o.number}`, { title: o.title, body: o.body })
    } else if (o.op === 'close') {
      await gh.rest('POST', `/repos/${gh.repo}/issues/${o.number}/comments`, { body: 'Removed from the community library. Copies already saved on panels are not changed.' })
      await gh.rest('PATCH', `/repos/${gh.repo}/issues/${o.number}`, { state: 'closed', state_reason: 'not_planned' })
    }
    console.log(`${o.op} ${o.id}${o.number ? ` #${o.number}` : ''}`)
  }
  // Tell the submitter where their recipe can be liked (best effort).
  if (created.length && /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA || '')) {
    try {
      const prs = await gh.rest('GET', `/repos/${gh.repo}/commits/${process.env.GITHUB_SHA}/pulls`)
      for (const pr of Array.isArray(prs) ? prs : []) {
        const m = /^recipe\/issue-(\d+)$/.exec(pr.head && pr.head.ref)
        if (!m || !pr.user || pr.user.login !== BOT) continue
        const files = await gh.paged(`/repos/${gh.repo}/pulls/${pr.number}/files`, { max: 1 })
        const ids = new Set(files.map(f => (f.filename.split('/').pop() || '').replace(/\.json$/, '')))
        const mine = created.filter(c => ids.has(c.id))
        if (mine.length) {
          await gh.rest('POST', `/repos/${gh.repo}/issues/${m[1]}/comments`, {
            body: `Your recipe is in the library. People can like it here: ${mine.map(c => `#${c.number}`).join(', ')}`,
          })
        }
      }
    } catch (err) { console.log(`could not comment on the submission: ${err.message}`) }
  }
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  main().catch(err => { console.error(`publish failed: ${err.message}`); process.exitCode = 1 })
}

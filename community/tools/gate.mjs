#!/usr/bin/env node
// The trusted recipe gate (.github/workflows/recipe-gate.yml).
//
// It runs on workflow_run, so its workflow file and these tools always come
// from the default branch: a pull request cannot rewrite them. It reads the
// pull request's files as data only and posts the commit status
// "recipe-gate", which is the check to require on main.
//
//   prepare --event <file> --out <dir>   find the PR, write pr.json and changed.txt
//   status  --sha <sha> --code <0|1|error> --url <run url>
import fs from 'node:fs'
import path from 'node:path'
import { github, setOutput } from './github.mjs'
import { parseArgs } from './validate.mjs'

const SHA_RE = /^[0-9a-f]{40}$/
const REPO_RE = /^[A-Za-z0-9-]{1,39}\/[A-Za-z0-9._-]{1,100}$/

export function statusFor(code) {
  if (code === '0') return { state: 'success', description: 'Community recipe checks passed' }
  if (code === '1') return { state: 'failure', description: 'Community recipe checks need changes; see the run summary' }
  return { state: 'error', description: 'The recipe gate could not finish' }
}

/** True when a pull request (REST shape) targets its repository's default branch. */
export function targetsDefault(pr) {
  const base = pr && pr.base
  const def = base && base.repo && base.repo.default_branch
  return typeof def === 'string' && def.length > 0 && base.ref === def
}

async function prepare(args) {
  const ev = JSON.parse(fs.readFileSync(args.event, 'utf8'))
  const run = ev.workflow_run || {}
  const headSha = run.head_sha
  const headRepo = run.head_repository && run.head_repository.full_name
  if (run.event !== 'pull_request' || !SHA_RE.test(headSha || '') || !REPO_RE.test(headRepo || '')) {
    await setOutput('run', 'false')
    return
  }
  const gh = github()
  let number = (run.pull_requests || []).map(p => p && p.number).find(Number.isInteger)
  if (!number) {
    // Fork pull requests are not listed on the run; find the open PR by head commit.
    const open = await gh.paged(`/repos/${gh.repo}/pulls?state=open&sort=updated&direction=desc`, { max: 5 })
    const hit = open.find(p => p.head && p.head.sha === headSha)
    number = hit && hit.number
  }
  if (!number) { console.log('no open pull request has this head commit'); await setOutput('run', 'false'); return }
  const pr = await gh.rest('GET', `/repos/${gh.repo}/pulls/${number}`)
  if (!pr.head || pr.head.sha !== headSha) { console.log('the pull request moved on; a newer run will check it'); await setOutput('run', 'false'); return }
  if (!targetsDefault(pr)) {
    // The check compares against main's tree; a verdict for another base would
    // be computed against the wrong diff and still show on the same commit.
    console.log('the pull request does not target the default branch; not checked')
    await setOutput('run', 'false')
    return
  }
  const files = await gh.paged(`/repos/${gh.repo}/pulls/${number}/files`, { max: 30 })
  const changed = new Set()
  for (const f of files) {
    changed.add(f.filename)
    if (f.previous_filename) changed.add(f.previous_filename) // a rename removes the old path
  }
  fs.mkdirSync(args.out, { recursive: true })
  fs.writeFileSync(path.join(args.out, 'changed.txt'), [...changed].join('\0'))
  fs.writeFileSync(path.join(args.out, 'pr.json'), JSON.stringify({
    number, login: pr.user.login, userId: pr.user.id, association: pr.author_association, body: pr.body || '',
  }))
  await setOutput('run', 'true')
  await setOutput('number', String(number))
  await setOutput('head_sha', headSha)
  await setOutput('head_repo', headRepo)
}

async function status(args) {
  if (!SHA_RE.test(args.sha || '')) throw new Error('bad sha')
  const gh = github()
  const s = statusFor(String(args.code))
  const url = /^https:\/\/[\x21-\x7e]+$/.test(args.url || '') ? args.url : undefined
  await gh.rest('POST', `/repos/${gh.repo}/statuses/${args.sha}`, { ...s, context: 'recipe-gate', target_url: url })
  console.log(`recipe-gate: ${s.state}`)
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2)
  const args = parseArgs(rest)
  if (cmd === 'prepare') return prepare(args)
  if (cmd === 'status') return status(args)
  throw new Error('usage: gate.mjs prepare|status')
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  main().catch(err => { console.error(`gate failed: ${err.message}`); process.exitCode = 1 })
}

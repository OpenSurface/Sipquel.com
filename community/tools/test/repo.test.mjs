// The pull request gate: which changes need a maintainer, who may edit what.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { checkChange, pretty } from '../validate.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..', '..')
const enc = o => new TextEncoder().encode(typeof o === 'string' ? o : pretty(o))
const rao = JSON.parse(fs.readFileSync(path.join(root, 'community/recipes/pour-over/v60-rao.json'), 'utf8'))
const CONSENT = '- [x] I release the recipes in this pull request under CC0 1.0 (public domain).'
const member = { login: 'ana-lima', userId: 77, association: 'NONE', body: CONSENT }
const mine = { ...rao, id: 'v60-ana', submittedBy: 'ana-lima', submittedById: 77, version: 1, added: '2026-12-05' }
const P = id => `community/recipes/pour-over/${id}.json`

function run({ base = {}, pr = {}, changed, as: who = member }) {
  const readBase = rel => (rel in base ? enc(base[rel]) : null)
  const readPr = rel => (rel in pr ? (typeof pr[rel] === 'string' && pr[rel].startsWith('!') ? pr[rel].slice(1) : enc(pr[rel])) : null)
  return checkChange({ readPr, readBase, changed: changed || Object.keys({ ...base, ...pr }), prRecipePaths: Object.keys(pr), pr: who })
}
const errs = r => [...r.general, ...r.files.flatMap(f => f.errors)].join(' | ')

test('a new recipe by its own submitter passes', () => {
  const r = run({ pr: { [P('v60-ana')]: mine }, changed: [P('v60-ana')] })
  assert.equal(r.ok, true, errs(r))
})

test('a non-maintainer cannot touch workflows, tools or the site', () => {
  for (const f of ['.github/workflows/recipe-gate.yml', 'community/tools/validate.mjs', 'docs/index.md', 'package.json', 'community/README.md']) {
    const r = run({ pr: { [P('v60-ana')]: mine }, changed: [P('v60-ana'), f] })
    assert.equal(r.ok, false, f)
    assert.match(errs(r), /needs a maintainer/)
  }
})

test('a maintainer may change anything, but recipes are still checked', () => {
  const owner = { ...member, association: 'OWNER', body: '' }
  assert.equal(run({ pr: {}, changed: ['docs/index.md', '.github/workflows/deploy.yml'], as: owner }).ok, true)
  const bad = run({ pr: { [P('v60-ana')]: { ...mine, dose: 500 } }, changed: [P('v60-ana')], as: owner })
  assert.equal(bad.ok, false)
})

test('the CC0 box must be ticked in the pull request', () => {
  const r = run({ pr: { [P('v60-ana')]: mine }, changed: [P('v60-ana')], as: { ...member, body: CONSENT.replace('[x]', '[ ]') } })
  assert.match(errs(r), /CC0/)
})

test('submittedBy must be the pull request author', () => {
  const r = run({ pr: { [P('v60-ana')]: { ...mine, submittedBy: 'someone', submittedById: 5 } }, changed: [P('v60-ana')] })
  assert.match(errs(r), /your own GitHub login/)
})

test('only the original submitter edits a recipe, and the version rises by one', () => {
  const base = { [P('v60-ana')]: mine }
  assert.equal(run({ base, pr: { [P('v60-ana')]: { ...mine, temp: 95, version: 2 } }, changed: [P('v60-ana')] }).ok, true)
  assert.match(errs(run({ base, pr: { [P('v60-ana')]: { ...mine, temp: 95, version: 3 } }, changed: [P('v60-ana')] })), /exactly 1/)
  assert.match(errs(run({ base, pr: { [P('v60-ana')]: { ...mine, temp: 95 } }, changed: [P('v60-ana')] })), /exactly 1/)
  const other = { ...member, login: 'bob', userId: 88 }
  assert.match(errs(run({ base, pr: { [P('v60-ana')]: { ...mine, temp: 95, version: 2 } }, changed: [P('v60-ana')], as: other })), /only the person who shared/)
  assert.match(errs(run({ base, pr: { [P('v60-ana')]: { ...mine, version: 2, submittedBy: 'bob', submittedById: 88 } }, changed: [P('v60-ana')], as: other })), /cannot change/)
})

test('a seed cannot be taken over or a built-in id claimed', () => {
  const base = { [P('v60-rao')]: rao }
  assert.equal(run({ base, pr: { [P('v60-rao')]: { ...rao, version: 2, submittedBy: 'ana-lima', submittedById: 77 } }, changed: [P('v60-rao')] }).ok, false)
  assert.match(errs(run({ pr: { [P('v60-kasuya-46')]: { ...mine, id: 'v60-kasuya-46' } }, changed: [P('v60-kasuya-46')] })), /reserved/)
})

test('only a maintainer removes a recipe', () => {
  const base = { [P('v60-ana')]: mine }
  assert.match(errs(run({ base, pr: {}, changed: [P('v60-ana')] })), /only a maintainer/)
  assert.equal(run({ base, pr: {}, changed: [P('v60-ana')], as: { ...member, association: 'MEMBER' } }).ok, true)
})

test('an id may exist in only one category', () => {
  const imm = { ...mine, type: 'immersion', brewer: 'clever' }
  const r = run({ pr: { [P('v60-ana')]: mine, 'community/recipes/immersion/v60-ana.json': imm }, changed: ['community/recipes/immersion/v60-ana.json'] })
  assert.match(errs(r), /another category/)
})

test('refused files: links, oversize, unusual names', () => {
  assert.match(errs(run({ pr: { [P('v60-ana')]: '!is not a regular file (links and folders are refused)' }, changed: [P('v60-ana')] })), /not a regular file/)
  const weird = 'community/recipes/pour-over/x\n::set-output name=a::b.json'
  const r = run({ pr: { [weird]: mine }, changed: [weird] })
  assert.equal(r.ok, false)
  assert.ok(!JSON.stringify(r).includes('set-output'))
})

test('the CLI refuses a symbolic link in place of a recipe', (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sq-recipes-'))
  const dir = path.join(tmp, 'pr', 'community', 'recipes', 'pour-over')
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(tmp, 'secret.txt'), 'TOKEN=abc')
  try { fs.symlinkSync(path.join(tmp, 'secret.txt'), path.join(dir, 'v60-ana.json')) } catch { t.skip('symbolic links are not available here'); return }
  fs.writeFileSync(path.join(tmp, 'changed.txt'), P('v60-ana'))
  fs.writeFileSync(path.join(tmp, 'pr.json'), JSON.stringify(member))
  let out = ''
  try {
    execFileSync(process.execPath, [path.join(root, 'community/tools/validate.mjs'), '--repo', path.join(tmp, 'pr'), '--changed-files', path.join(tmp, 'changed.txt'), '--pr-json', path.join(tmp, 'pr.json')], { encoding: 'utf8', env: { PATH: process.env.PATH } })
  } catch (e) { out = e.stdout }
  assert.match(out, /not a regular file/)
  assert.ok(!out.includes('TOKEN'))
})

test('the intake bot opens pull requests without the CC0 box, as the workflow or as the publisher App', () => {
  // A submitter's recipe: credited to them, opened by the bot (recipe-intake.yml).
  for (const login of ['github-actions[bot]', 'sipquel-publisher[bot]']) {
    const r = run({ pr: { [P('v60-ana')]: mine }, changed: [P('v60-ana')], as: { login, userId: 41898282, association: 'NONE', body: 'Submitted in #12.' } })
    assert.equal(r.ok, true, `${login}: ${errs(r)}`)
  }
  // Any other App or person is not the intake bot.
  const r = run({ pr: { [P('v60-ana')]: mine }, changed: [P('v60-ana')], as: { login: 'other-app[bot]', userId: 5, association: 'NONE', body: '' } })
  assert.equal(r.ok, false)
})

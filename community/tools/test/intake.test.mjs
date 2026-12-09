import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  CONSENTS, FIELDS, BREWER_OPTIONS, FINISH_OPTIONS, GRINDER_OPTIONS, TYPE_OPTIONS,
  consentProblems, decide, fieldsToRecipe, parseIssueBody, parseSteps, slugify,
} from '../issue-to-recipe.mjs'
import { planFromEvent, prFailedMessage, prToken, previewTable, readIssueEvent, trustResult } from '../intake.mjs'
import { loadRecipes } from '../catalog.mjs'
import { code } from '../github.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..', '..')
const existing = new Map(loadRecipes(root).items.map(i => [i.recipe.id, { category: i.category, recipe: i.recipe }]))
const today = '2026-12-05'
const user = { login: 'example-user', id: 1000001 }

// Renders a body the way GitHub renders an issue form.
function body(values, { consent = CONSENTS } = {}) {
  const parts = []
  for (const [id, label] of Object.entries(FIELDS)) {
    if (id === 'consent') {
      parts.push(`### ${label}\n\n${CONSENTS.map(c => `- [${consent.includes(c) ? 'X' : ' '}] ${c}`).join('\n')}`)
      continue
    }
    let v = values[id]
    if (id === 'recipe_json' && v) v = '```json\n' + v + '\n```'
    parts.push(`### ${label}\n\n${v === undefined || v === '' ? '_No response_' : v}`)
  }
  return parts.join('\n\n')
}
const pourForm = {
  type: 'Pour-over', name: 'Morning V60', author: 'Ana Lima', brewer: 'V60', dose_g: '15', water_or_yield_g: '250',
  temp_c: '94', time_s: '180', grind_um: '650', grinder: 'Motto80', grinder_rpm: '1000',
  steps: '0:00 bloom to 50 g for 10 s: Wet everything\n0:45 pour to 150 g for 15 s: Gentle spirals\n1:10 pour to 250 g for 10 s\n1:20 swirl for 5 s',
  description: 'Sweet and clean.\nGood with washed coffees.',
}
const event = (b, extra = {}) => ({
  action: 'opened',
  issue: { number: 42, state: 'open', labels: [{ name: 'recipe-submission' }], user: { login: user.login, id: user.id, type: 'User' }, body: b },
  ...extra,
})

test('the parser knows every label of the issue form, and only those', () => {
  const yml = fs.readFileSync(path.join(root, '.github/ISSUE_TEMPLATE/submit-recipe.yml'), 'utf8')
  const ids = [...yml.matchAll(/^\s+id: (\S+)$/gm)].map(m => m[1])
  const labels = [...yml.matchAll(/^\s+(?:- )?label: (.+)$/gm)].map(m => m[1].trim())
  assert.deepEqual(ids.sort(), Object.keys(FIELDS).sort())
  for (const label of Object.values(FIELDS)) assert.ok(labels.includes(label), `form lacks label "${label}"`)
  for (const c of CONSENTS) assert.ok(labels.includes(c), `form lacks consent "${c}"`)
  const options = [...yml.matchAll(/^\s+- (.+)$/gm)].map(m => m[1].trim())
  for (const table of [TYPE_OPTIONS, BREWER_OPTIONS, FINISH_OPTIONS, GRINDER_OPTIONS])
    for (const o of Object.keys(table)) assert.ok(options.includes(o), `form lacks option "${o}"`)
})

test('a filled-in form becomes a valid pour-over recipe', () => {
  const plan = planFromEvent(readIssueEvent(event(body(pourForm))), { existing, today })
  assert.equal(plan.action, 'pr', JSON.stringify(plan.problems))
  const r = plan.decision.recipe
  assert.equal(r.id, 'v60-morning-v60')
  assert.equal(r.submittedBy, 'example-user')
  assert.equal(r.submittedById, 1000001)
  assert.equal(r.version, 1)
  assert.equal(r.added, today)
  assert.deepEqual(r.grind, { um: 650, grinder: 'motto80', rpm: 1000 })
  assert.deepEqual(r.steps[0], { k: 'pour', bloom: true, at: 0, dur: 10, to: 50, text: 'Wet everything' })
  assert.equal(r.description, 'Sweet and clean. Good with washed coffees.')
  assert.equal(plan.decision.path, 'community/recipes/pour-over/v60-morning-v60.json')
})

test('an espresso form becomes a valid espresso recipe', () => {
  const b = body({ type: 'Espresso', name: 'Sweet 1:2.2', author: 'Ana Lima', brewer: 'Not a brewer (espresso)', dose_g: '18', water_or_yield_g: '40', time_s: '30', grinder: 'Motto80', grind_um: '12', profile: 'Classic 9 bar' })
  const plan = planFromEvent(readIssueEvent(event(b)), { existing, today })
  assert.equal(plan.action, 'pr', JSON.stringify(plan.problems))
  assert.deepEqual(plan.decision.recipe.grind, { grinder: 'motto80', gapUm: 12 })
  assert.equal(plan.decision.recipe.temp, undefined)
})

test('a pasted JSON recipe wins over the fields, and managed keys are replaced', () => {
  const pasted = JSON.stringify({ type: 'immersion', name: 'Clever steep', author: 'Ana Lima', brewer: 'clever', dose: 20, water: 320, temp: 96,
    end: { mode: 'lift', target: 240 }, steps: [{ k: 'pour', at: 0, dur: 15, to: 320 }, { k: 'steep', at: 15, dur: 200 }, { k: 'remove', at: 215 }],
    version: 99, submittedBy: 'someone-else', submittedById: 1, added: '2001-01-01' })
  const plan = planFromEvent(readIssueEvent(event(body({ recipe_json: pasted, name: 'Ignored' }))), { existing, today })
  assert.equal(plan.action, 'pr', JSON.stringify(plan.problems))
  const r = plan.decision.recipe
  assert.equal(r.name, 'Clever steep')
  assert.deepEqual([r.version, r.submittedBy, r.submittedById, r.added], [1, 'example-user', 1000001, today])
})

test('every consent box must be ticked, on every run', () => {
  const plan = planFromEvent(readIssueEvent(event(body(pourForm, { consent: CONSENTS.slice(0, 2) }))), { existing, today })
  assert.equal(plan.action, 'error')
  assert.ok(plan.problems.some(p => p.includes('advertising')))
  assert.deepEqual(consentProblems({ consent: '- [x] ' + CONSENTS.join('\n- [x] ') }), [])
})

test('problems name the field and never quote the submitted text', () => {
  const hostile = { ...pourForm, name: '@everyone `x` {{ 7*7 }}', description: '<img src=x onerror=alert(1)>', author: 'see evil.example.com', dose_g: 'lots; rm -rf /' }
  const plan = planFromEvent(readIssueEvent(event(body(hostile))), { existing, today })
  assert.equal(plan.action, 'error')
  const all = plan.problems.join('\n')
  for (const bad of ['everyone', 'onerror', '7*7', 'evil', 'rm -rf']) assert.ok(!all.includes(bad), `echoed "${bad}": ${all}`)
  assert.match(all, /name: must not contain an @ sign/)
  assert.match(all, /author: must not contain links/)
  assert.match(all, /Dose \(g\): must be a plain number/)
})

test('a slug that is taken gets a numbered id; the website edit prefill of someone else becomes a suggested edit', () => {
  const taken = new Map(existing)
  taken.set('v60-morning-v60', { category: 'pour-over', recipe: { submittedById: 5 } })
  const plan = planFromEvent(readIssueEvent(event(body(pourForm))), { existing: taken, today })
  assert.equal(plan.decision.recipe.id, 'v60-morning-v60-2')
  assert.equal(plan.decision.renamed, true)

  const rao = existing.get('v60-rao').recipe
  // What RecipeDetail.vue's "Suggest an edit" sends: everything but submittedBy and added.
  const { submittedBy, added, ...prefill } = rao
  const pasted = JSON.stringify({ ...prefill, temp: 96 })
  const edit = planFromEvent(readIssueEvent(event(body({ recipe_json: pasted }))), { existing, today })
  assert.equal(edit.action, 'pr', JSON.stringify(edit.problems))
  assert.equal(edit.decision.kind, 'suggested-edit')
  assert.equal(edit.decision.recipe.version, rao.version + 1)
  assert.equal(edit.decision.recipe.submittedById, 0) // credit stays with the original
  assert.equal(edit.decision.recipe.added, rao.added)
})

test('the owner of a recipe can update it; the type cannot change', () => {
  const mine = { ...JSON.parse(JSON.stringify(existing.get('v60-rao').recipe)), id: 'v60-mine', submittedBy: 'example-user', submittedById: 1000001, version: 3 }
  const ex = new Map([['v60-mine', { category: 'pour-over', recipe: mine }]])
  const editBase = { version: 3, submittedById: 1000001 }
  const upd = decide({ recipe: { ...mine, temp: 95 }, editBase, existing: ex, user, today })
  assert.equal(upd.kind, 'update')
  assert.equal(upd.recipe.version, 4)
  assert.deepEqual(upd.problems, [])
  const moved = decide({ recipe: { ...mine, type: 'immersion', brewer: 'aeropress' }, editBase, existing: ex, user, today })
  assert.ok(moved.problems.some(p => p.includes('cannot change its type')))
  // Copied before a later version was published: start again from the page.
  const stale = decide({ recipe: { ...mine, temp: 95 }, editBase: { ...editBase, version: 2 }, existing: ex, user, today })
  assert.ok(stale.problems.some(p => p.startsWith('version: the recipe has changed')), stale.problems.join('\n'))
  // The owner pasting their own recipe without the prefill keys gets a new copy, not an overwrite.
  const copy = decide({ recipe: { ...mine, temp: 95 }, existing: ex, user, today })
  assert.equal(copy.kind, 'new')
  assert.equal(copy.recipe.id, 'v60-mine-2')
})

// The panel's share QR (sipquel_community_head) sends a slug of the name as
// "id" with version 1 and no submittedById. A name clash must never become an
// edit of someone else's recipe.
test('a panel-shaped share whose id collides is a new, renamed recipe credited to its sharer', () => {
  const panel = {
    schema: 1, id: 'v60-rao', version: 1, type: 'pour-over', name: 'V60 Rao', author: 'Home barista', licence: 'CC0-1.0',
    brewer: 'v60', dose: 20, water: 330, temp: 96, grind: { um: 650 }, end: { mode: 'lift', target: 210, min: 200, max: 220 },
    steps: [{ k: 'pour', bloom: true, dur: 10, to: 60 }, { k: 'wait', dur: 35 }, { k: 'pour', dur: 30, to: 330 }],
  }
  const sharer = { login: 'panel-owner', id: 12345 }
  const ev = event(body({ recipe_json: JSON.stringify(panel) }))
  ev.issue.user = { login: sharer.login, id: sharer.id, type: 'User' }
  const plan = planFromEvent(readIssueEvent(ev), { existing, today })
  assert.equal(plan.action, 'pr', JSON.stringify(plan.problems))
  assert.equal(plan.decision.kind, 'new')
  assert.equal(plan.decision.renamed, true)
  assert.equal(plan.decision.recipe.id, 'v60-rao-2')
  assert.equal(plan.decision.recipe.version, 1)
  assert.equal(plan.decision.recipe.submittedBy, 'panel-owner')
  assert.equal(plan.decision.recipe.submittedById, 12345)
  assert.equal(plan.decision.path, 'community/recipes/pour-over/v60-rao-2.json')
  assert.equal(existing.get('v60-rao').recipe.submittedById, 0) // the seed is untouched
  // The write job agrees: the renamed id is new and belongs to the sharer.
  const raw = Buffer.from(JSON.stringify({ action: 'pr', issue: 7, decision: plan.decision })).toString('base64')
  const t = trustResult(raw, { number: 7, userId: 12345, login: 'panel-owner' }, existing)
  assert.equal(t.kind, 'new')
  assert.equal(t.rel, 'community/recipes/pour-over/v60-rao-2.json')
  // A short panel name gives "my-recipe"; a second one does not clash with the first.
  const taken = new Map(existing).set('my-recipe', { category: 'pour-over', recipe: { submittedById: 99, version: 1 } })
  const short = decide({ recipe: { ...panel, id: 'my-recipe', name: 'V6' }, editBase: null, existing: taken, user: sharer, today })
  assert.equal(short.kind, 'new')
  assert.equal(short.recipe.id, 'my-recipe-2')
})

test('a pasted "__proto__" key is refused by the intake, as the file check refuses it', () => {
  const rao = existing.get('v60-rao').recipe
  const { submittedBy, submittedById, added, version, end, ...rest } = rao
  const json = JSON.stringify({ ...rest, id: 'v60-proto' }).replace(/}$/, `,"__proto__":{"end":${JSON.stringify(end)},"evil":1}}`)
  const plan = planFromEvent(readIssueEvent(event(body({ recipe_json: json }))), { existing, today })
  assert.equal(plan.action, 'error')
  const all = plan.problems.join('\n')
  assert.match(all, /unknown key/)
  assert.match(all, /end: is required/)
  assert.equal(({}).end, undefined)
  assert.equal(({}).evil, undefined)
})

test('hostile issue bodies are refused calmly', () => {
  const cases = [
    '', 'just some text', 'x'.repeat(30000),
    body(pourForm) + '\n\n### Name\n\nSecond name', // a heading twice
    body({ ...pourForm, steps: Array.from({ length: 30 }, (_, i) => `0:${String(i).padStart(2, '0')} wait`).join('\n') }),
    body({ recipe_json: '{"a":' + '['.repeat(50) }), body({ recipe_json: '{"__proto__":{"isAdmin":true}}' }),
    body({ recipe_json: '[]' }), body({ ...pourForm, type: 'Cold brew' }), body({ ...pourForm, steps: '0:00 explode to 50 g' }),
  ]
  for (const b of cases) {
    const plan = planFromEvent(readIssueEvent(event(b)), { existing, today })
    assert.equal(plan.action, 'error', b.slice(0, 40))
    assert.ok(plan.problems.length >= 1 && plan.problems.length <= 30)
  }
  assert.equal(({}).isAdmin, undefined)
})

test('only open submissions from people run, and labels other than recipe-refresh are ignored', () => {
  const b = body(pourForm)
  const skip = ev => planFromEvent(readIssueEvent(ev), { existing, today }).action
  assert.equal(skip(event(b, { issue: { ...event(b).issue, labels: [] } })), 'skip')
  assert.equal(skip(event(b, { issue: { ...event(b).issue, state: 'closed' } })), 'skip')
  assert.equal(skip(event(b, { action: 'labeled', label: { name: 'recipe-submission' } })), 'skip')
  assert.equal(skip(event(b, { action: 'labeled', label: { name: 'recipe-refresh' } })), 'pr')
  assert.equal(skip(event(b, { action: 'deleted' })), 'skip')
  const bot = event(b)
  bot.issue.user = { login: 'some-bot', id: 9, type: 'Bot' }
  assert.equal(skip(bot), 'error')
})

test('step lines follow the documented grammar', () => {
  const problems = []
  const { steps, bypassGrams } = parseSteps('- 0:00 pour to 100 g for 10 s\n2. 0:45 plunger in for 10 s: Seat it\n70 press for 25 s\n1:40 bypass to 120 g: Add water\n1:45 cool', problems)
  assert.deepEqual(problems, [])
  assert.equal(bypassGrams, 120)
  assert.deepEqual(steps.map(s => s.k), ['pour', 'plunger_in', 'press', 'bypass', 'cool'])
  assert.equal(steps[2].at, 70)
  parseSteps('soon pour to 50 g', problems)
  assert.equal(problems.length, 1)
})

test('slugs are short, ascii and stable', () => {
  assert.equal(slugify('Café São Paulo', 'v60'), 'v60-cafe-sao-paulo')
  assert.equal(slugify('!!', ''), 'recipe')
  assert.ok(slugify('A very long recipe name that goes on and on forever', 'chemex').length <= 31)
  assert.match(slugify('日本語', 'v60'), /^[a-z0-9]+(-[a-z0-9]+)*$/)
})

test('the write job re-validates the parse result and re-checks ownership', () => {
  const plan = planFromEvent(readIssueEvent(event(body(pourForm))), { existing, today })
  const e = readIssueEvent(event(body(pourForm)))
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64')
  const good = { action: 'pr', issue: 42, decision: { kind: 'new', recipe: plan.decision.recipe, warnings: [] } }
  const t = trustResult(enc(good), e, existing)
  assert.equal(t.rel, 'community/recipes/pour-over/v60-morning-v60.json')
  assert.throws(() => trustResult(enc({ ...good, issue: 43 }), e, existing))
  const forged = JSON.parse(JSON.stringify(good)); forged.decision.recipe.submittedBy = 'someone-else'
  assert.throws(() => trustResult(enc(forged), e, existing))
  const takeover = JSON.parse(JSON.stringify(good)); Object.assign(takeover.decision.recipe, { ...existing.get('v60-rao').recipe, submittedBy: 'example-user', submittedById: 1000001, version: 2 })
  assert.throws(() => trustResult(enc(takeover), e, existing))
  const invalid = JSON.parse(JSON.stringify(good)); invalid.decision.recipe.dose = 500
  assert.throws(() => trustResult(enc(invalid), e, existing))
  const traversal = JSON.parse(JSON.stringify(good)); traversal.decision.recipe.id = '../../.github/x'
  assert.throws(() => trustResult(enc(traversal), e, existing))
})

test('bot-written Markdown puts contributor text in inert code spans', () => {
  assert.equal(code('@everyone `break` | out\n## heading'), '`@everyone  break  / out ## heading`'.replace('/', ' ').replace(/ +/g, ' '))
  const table = previewTable({ name: 'A|B', author: 'x', type: 'espresso', id: 'a-b', version: 1, dose: 18, yield: 36, seconds: 0 })
  assert.ok(!table.includes('A|B'))
})

test('the pull request token: the publisher App when the workflow minted one, and a failure that names both fixes', () => {
  assert.equal(prToken({}), null)
  assert.equal(prToken({ GH_PR_TOKEN: '  ' }), null)
  assert.equal(prToken({ GH_PR_TOKEN: 'ghs_x' }), 'ghs_x')
  const err = new Error('GitHub POST /repos/x/y/pulls answered 403')
  const without = prFailedMessage(err, {})
  assert.match(without, /SIPQUEL_PUBLISHER_APP_ID and SIPQUEL_PUBLISHER_KEY are not set/)
  assert.match(without, /Allow GitHub Actions to create and approve pull requests/)
  assert.match(without, /answered 403/)
  const withApp = prFailedMessage(err, { GH_PR_TOKEN: 'ghs_x' })
  assert.match(withApp, /sipquel-publisher App token/)
  assert.doesNotMatch(withApp, /ghs_x/, 'the token itself is never printed')
})

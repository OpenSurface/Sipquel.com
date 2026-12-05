// Regenerates vectors.json: accept/reject cases shared with the firmware's
// host parity test (tools/community_test in the private firmware repo).
//
// Each vector holds the exact JSON text, whether the community checker must
// accept it ("valid"), a fragment of the expected problem, and what the
// panel's production decode + validity check alone does with it
// ("firmwareAccepts": true/false, or null when the text is not one JSON
// object the panel would decode). The panel's sipquel_community_* checks
// must agree with "valid" on every vector.
//
// usage: node community/tools/test/make-vectors.mjs   (rewrites vectors.json)
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { checkRecipe, firmwareDecodeBrew, firmwareMapEspresso, parseStrictJson } from '../validate.mjs'

const brew = () => ({
  schema: 1, id: 'v60-test', version: 1, type: 'pour-over', name: 'Test pour', author: 'Tester',
  submittedBy: 'example-user', submittedById: 1000001, licence: 'CC0-1.0', added: '2026-12-05',
  brewer: 'v60-02', dose: 15, water: 250, temp: 94, grind: { um: 650 }, end: { mode: 'lift_or_tap', target: 180 },
  steps: [{ k: 'pour', bloom: true, at: 0, dur: 10, to: 50 }, { k: 'pour', at: 45, dur: 20, to: 250, text: 'Slow spirals' }],
})
const espresso = () => ({
  schema: 1, id: 'espresso-test', version: 1, type: 'espresso', name: 'Test shot', author: 'Tester',
  submittedBy: 'example-user', submittedById: 1000001, licence: 'CC0-1.0', added: '2026-12-05',
  dose: 18, yield: 36, seconds: 28, temp: 93,
})
const wac = () => ({
  ...brew(), id: 'aeropress-test', type: 'immersion', brewer: 'aeropress', dose: 30, water: 100, bypass: 120, temp: 92,
  end: { mode: 'after_last_step' },
  steps: [{ k: 'pour', at: 0, dur: 10, to: 100 }, { k: 'press', at: 45, dur: 25 }, { k: 'bypass', to: 120, text: 'Add 120 g' }, { k: 'cool' }],
})
const edit = (make, fn) => { const o = make(); fn(o); return JSON.stringify(o) }
const text = s => s

const cases = [
  // ---- accepted
  ['pour-over, minimal', true, '', JSON.stringify(brew())],
  ['espresso, minimal', true, '', JSON.stringify(espresso())],
  ['immersion with bypass', true, '', JSON.stringify(wac())],
  ['bypass step without "to"', true, '', edit(wac, o => { delete o.steps[2].to })],
  ['"bloom" as a step kind', true, '', edit(brew, o => { o.steps[0] = { k: 'bloom', at: 0, dur: 10, to: 50 } })],
  ['steps without "at" follow on', true, '', edit(brew, o => { delete o.steps[1].at; o.steps.push({ k: 'swirl', dur: 5 }) })],
  ['end.at instead of end.target', true, '', edit(brew, o => { o.end = { mode: 'remove', at: 180 } })],
  ['explicit finish window', true, '', edit(brew, o => { o.end = { mode: 'lift_or_tap', target: 180, min: 170, max: 200 } })],
  ['name of exactly 47 bytes', true, '', edit(brew, o => { o.name = 'A'.repeat(47) })],
  ['name with accents within 47 bytes', true, '', edit(brew, o => { o.name = 'Café São Paulo – Œuvre' })],
  ['grinder speeds for a named grinder', true, '', edit(brew, o => { o.grind = { um: 650, grinder: 'motto80', rpm: 1000, feedingRpm: 30 } })],
  ['espresso with profile and grind', true, '', edit(espresso, o => { o.profile = 'LMD 9-8 v1.4'; o.grind = { grinder: 'motto80', gapUm: 12, rpm: 1200 } })],
  ['espresso without time or temperature', true, '', edit(espresso, o => { o.seconds = 0; delete o.temp })],
  ['decimal amounts', true, '', edit(brew, o => { o.dose = 15.5; o.steps[1].to = 250 })],
  ['optional description and https source', true, '', edit(brew, o => { o.description = 'Bright and sweet.'; o.sourceUrl = 'https://example.org/recipe' })],
  ['the project as submitter', true, '', edit(brew, o => { o.submittedBy = 'Sipquel project'; o.submittedById = 0; o.id = 'v60-rao' })],

  // ---- refused: JSON shape
  ['duplicate key', false, 'twice', text('{"schema":1,"schema":1}')],
  ['byte order mark', false, 'byte order mark', '﻿' + JSON.stringify(brew())],
  ['trailing comma', false, 'expected a key', JSON.stringify(brew()).replace(/}$/, ',}')],
  ['lone surrogate', false, 'broken character', JSON.stringify(brew()).replace('Test pour', 'Test \\ud800 pour')],
  ['__proto__ key', false, 'unknown key', JSON.stringify(brew()).replace('{', '{"__proto__":{"x":1},')],
  ['nested too deeply', false, 'deeply', edit(brew, o => { o.grind = { um: 650, grinder: 'motto80' }; o.extra = [[[[[[1]]]]]] })],
  ['an array, not an object', false, 'JSON object', '[1,2,3]'],

  // ---- refused: keys
  ['unknown key', false, 'unknown key', edit(brew, o => { o.colour = 'red' })],
  ['numeric method', false, 'method', edit(brew, o => { o.method = 0 })],
  ['grinder preset', false, 'preset', edit(brew, o => { o.grind.preset = 2 })],
  ['display-only step key', false, 'style', edit(brew, o => { o.steps[0].style = 'center' })],
  ['espresso profileId', false, 'profileId', edit(espresso, o => { o.profileId = 7 })],
  ['espresso basket', false, 'basketV1', edit(espresso, o => { o.basketV1 = 18 })],

  // ---- refused: types (the panel's decoder would quietly use a default)
  ['dose as text', false, 'dose', edit(brew, o => { o.dose = '15' })],
  ['dose missing', false, 'dose: is required', edit(brew, o => { delete o.dose })],
  ['water missing', false, 'water: is required', edit(brew, o => { delete o.water })],
  ['temp missing', false, 'temp: is required', edit(brew, o => { delete o.temp })],
  ['step "at" written 45.0', false, 'whole number', JSON.stringify(brew()).replace('"at":45', '"at":45.0')],
  ['grind.um written 650.5', false, 'whole number', edit(brew, o => { o.grind.um = 650.5 })],
  ['grind without um', false, 'grind.um', edit(brew, o => { o.grind = { grinder: 'motto80' } })],
  ['step kind missing', false, 'step 2.k', edit(brew, o => { delete o.steps[1].k })],
  ['bloom as 1', false, 'bloom', edit(brew, o => { o.steps[0].bloom = 1 })],
  ['target 1e2', false, 'whole number', JSON.stringify(brew()).replace('"target":180', '"target":1e2')],

  // ---- refused: text
  ['name of 48 bytes', false, 'too long', edit(brew, o => { o.name = 'A'.repeat(48) })],
  ['name over 47 bytes by one accent', false, 'too long', edit(brew, o => { o.name = 'A'.repeat(46) + 'é' })],
  ['espresso name of 40 bytes', false, 'too long', edit(espresso, o => { o.name = 'A'.repeat(40) })],
  ['emoji', false, 'cannot draw', edit(brew, o => { o.name = 'Sunny ☀ pour' })],
  ['zero-width space', false, 'cannot draw', edit(brew, o => { o.name = 'Sunny​pour' })],
  ['right-to-left override', false, 'cannot draw', edit(brew, o => { o.steps[1].text = 'abc‮def' })],
  ['control character', false, 'cannot draw', edit(brew, o => { o.name = 'Bell\u0007' })],
  ['mention', false, '@ sign', edit(brew, o => { o.author = 'friends of @someone' })],
  ['backtick', false, 'backtick', edit(brew, o => { o.steps[1].text = 'pour `slowly`' })],
  ['template braces', false, 'curly brace', edit(brew, o => { o.name = '{{ constructor }}' })],
  ['markup', false, '< sign', edit(brew, o => { o.steps[1].text = '<b>slow</b>' })],
  ['link', false, 'links', edit(brew, o => { o.steps[1].text = 'see https://example.org' })],
  ['bare domain', false, 'links', edit(brew, o => { o.description = 'More at example.com today' })],
  ['www', false, 'links', edit(brew, o => { o.name = 'www.coffee' })],
  ['leading space', false, 'start or end', edit(brew, o => { o.name = ' Test' })],
  ['empty step text', false, 'empty', edit(brew, o => { o.steps[1].text = '' })],
  ['http source', false, 'https', edit(brew, o => { o.sourceUrl = 'http://example.org' })],
  ['javascript source', false, 'https', edit(brew, o => { o.sourceUrl = 'javascript:alert(1)' })],

  // ---- refused: firmware rules
  ['last pour short of the water', false, 'last pour', edit(brew, o => { o.steps[1].to = 240 })],
  ['pour goes back down', false, 'below an earlier', edit(brew, o => { o.steps.splice(1, 0, { k: 'pour', at: 20, dur: 5, to: 150 }); o.steps[2].to = 250; o.steps[1].to = 40 })],
  ['step starts earlier', false, 'earlier than the step above', edit(brew, o => { o.steps[1].at = 0; o.steps[0].at = 10 })],
  ['thirteen steps', false, '1 to 12 steps', edit(brew, o => { o.steps = Array.from({ length: 13 }, (_, i) => ({ k: 'pour', at: i * 10, dur: 5, to: (i + 1) * 15 })); o.water = 195 })],
  ['unknown brewer', false, 'brewer', edit(brew, o => { o.brewer = 'hario-switch' })],
  ['immersion brewer typed pour-over', false, 'must be "immersion"', edit(brew, o => { o.brewer = 'aeropress' })],
  ['pour above the water', false, 'pours more', edit(brew, o => { o.steps[0].to = 260 })],
  ['rpm out of range', false, 'grind.rpm', edit(brew, o => { o.grind = { um: 650, grinder: 'motto80', rpm: 2000 } })],

  // ---- refused: community bounds tighter than the firmware
  ['dose 4 g', false, 'dose', edit(brew, o => { o.dose = 4 })],
  ['temperature 101', false, 'temp', edit(brew, o => { o.temp = 101 })],
  ['temperature 60', false, 'temp', edit(brew, o => { o.temp = 60 })],
  ['espresso dose 40 g', false, 'dose', edit(espresso, o => { o.dose = 40; o.yield = 80 })],
  ['espresso yield below dose', false, 'yield', edit(espresso, o => { o.yield = 15 })],
  ['espresso 10 s', false, 'seconds', edit(espresso, o => { o.seconds = 10 })],
  ['espresso grind without grinder', false, 'grind.grinder', edit(espresso, o => { o.grind = { gapUm: 12 } })],
  ['grinder speed without grinder', false, 'grind.grinder', edit(brew, o => { o.grind = { um: 650, rpm: 1000 } })],

  // ---- refused: structure
  ['bloom flag on a swirl', false, 'bloom', edit(brew, o => { o.steps.push({ k: 'swirl', bloom: true, at: 70, dur: 5 }) })],
  ['bypass step grams differ', false, 'bypass', edit(wac, o => { o.steps[2].to = 100 })],
  ['bypass without a bypass step', false, 'bypass step', edit(wac, o => { o.steps.splice(2, 1); o.steps[0].to = 220 })],
  ['"to" on a press step', false, 'only used on pour', edit(wac, o => { o.steps[1].to = 50 })],
  ['min without max', false, 'both', edit(brew, o => { o.end.min = 170 })],
  ['min above target', false, 'min <= target', edit(brew, o => { o.end = { mode: 'lift', target: 180, min: 190, max: 200 } })],
  ['no target without after_last_step', false, 'end.target', edit(brew, o => { o.end = { mode: 'lift' } })],
  ['both target and at', false, 'not both', edit(brew, o => { o.end = { mode: 'lift', target: 180, at: 180 } })],

  // ---- refused: identity
  ['schema 2', false, 'schema', edit(brew, o => { o.schema = 2 })],
  ['other licence', false, 'licence', edit(brew, o => { o.licence = 'MIT' })],
  ['built-in id by a member', false, 'reserved', edit(brew, o => { o.id = 'v60-rao' })],
  ['website page id', false, 'reserved', edit(brew, o => { o.id = 'submit' })],
  ['bad id', false, 'id', edit(brew, o => { o.id = 'V60_Test' })],
  ['project name with a member id', false, 'GitHub login', edit(brew, o => { o.submittedBy = 'Sipquel project' })],
  ['version 0', false, 'version', edit(brew, o => { o.version = 0 })],
  ['bad date', false, 'added', edit(brew, o => { o.added = '2026-02-31' })],
]

const vectors = cases.map(([name, valid, error, json]) => {
  let firmwareAccepts = null
  try {
    const { value, nonInteger } = parseStrictJson(json)
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      firmwareAccepts = value.type === 'espresso'
        ? (typeof value.dose === 'number' && typeof value.yield === 'number' && typeof value.seconds === 'number' ? firmwareMapEspresso(value).ok : null)
        : firmwareDecodeBrew(value, nonInteger).ok
    }
  } catch { firmwareAccepts = null }
  return { name, valid, error, firmwareAccepts, json }
})

// Self-check before writing.
for (const v of vectors) {
  let errors
  try {
    const p = parseStrictJson(v.json)
    errors = checkRecipe(p.value, { nonInteger: p.nonInteger }).errors
  } catch (e) { errors = [e.message] }
  const ok = !errors.length
  if (ok !== v.valid || (!ok && v.error && !errors.join(' | ').includes(v.error))) {
    console.error(`vector "${v.name}": expected ${v.valid ? 'accept' : `refuse with "${v.error}"`}, got ${ok ? 'accept' : errors.join(' | ')}`)
    process.exitCode = 1
  }
}
if (!process.exitCode) {
  const out = fileURLToPath(new URL('./vectors.json', import.meta.url))
  fs.writeFileSync(out, JSON.stringify({ schema: 1, note: 'Generated by make-vectors.mjs. Shared with the firmware parity test.', vectors }, null, 1) + '\n')
  console.log(`wrote ${vectors.length} vectors (${vectors.filter(v => v.valid).length} accepted)`)
}

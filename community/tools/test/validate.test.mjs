import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  ADVANCE, BREWERS, END_MODES, STEP_KINDS, BUILTIN_IDS, checkFile, checkRecipe, firmwareDecodeBrew, glyphAllowed, parseStrictJson, pretty, textProblem,
} from '../validate.mjs'
import { loadRecipes } from '../catalog.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..', '..')
const vectors = JSON.parse(fs.readFileSync(path.join(here, 'vectors.json'), 'utf8')).vectors

test('every vector is accepted or refused as recorded', () => {
  assert.ok(vectors.length >= 80)
  for (const v of vectors) {
    let errors
    try {
      const p = parseStrictJson(v.json)
      errors = checkRecipe(p.value, { nonInteger: p.nonInteger }).errors
    } catch (e) { errors = [e.message] }
    assert.equal(errors.length === 0, v.valid, `${v.name}: ${errors.join(' | ')}`)
    if (!v.valid && v.error) assert.ok(errors.join(' | ').includes(v.error), `${v.name}: expected "${v.error}" in ${errors.join(' | ')}`)
  }
})

test('every accepted vector is also accepted by the panel decode', () => {
  for (const v of vectors.filter(x => x.valid)) assert.equal(v.firmwareAccepts, true, v.name)
})

test('every recipe in the repository is valid and in the standard layout', () => {
  const { items, skipped } = loadRecipes(root)
  assert.deepEqual(skipped, [])
  assert.ok(items.length >= 15)
  for (const i of items) {
    const file = fs.readFileSync(path.join(root, i.path))
    const res = checkFile(i.path, new Uint8Array(file))
    assert.deepEqual(res.errors, [], i.path)
    assert.equal(file.toString('utf8'), pretty(i.recipe), `${i.path} is not in the standard layout`)
  }
})

test('the 13 built-ins are seeded under their own ids, by the project', () => {
  const { items } = loadRecipes(root)
  const ids = new Map(items.map(i => [i.recipe.id, i.recipe]))
  for (const id of BUILTIN_IDS) {
    assert.ok(ids.has(id), id)
    assert.equal(ids.get(id).submittedById, 0)
  }
})

test('the WAC seed decodes as the panel reads it: bypass forced to the total', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'community/recipes/immersion/aeropress-wac-2019.json'), 'utf8'))
  const fw = firmwareDecodeBrew(r)
  assert.equal(fw.ok, true)
  assert.equal(fw.r.water_g, 220)
  assert.equal(fw.r.bypass_g, 120)
  const bypass = fw.r.steps.find(s => s.kind === 8)
  assert.equal(bypass.to_g, 220)
  // The bypass step has no time: it starts when the press ends (45 + 25).
  assert.equal(bypass.at_s, 70)
})

test('the decoder derives the finish window like the panel', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'community/recipes/immersion/frenchpress-hoffmann.json'), 'utf8'))
  const fw = firmwareDecodeBrew(r)
  assert.equal(fw.r.target_s, 540)
  assert.deepEqual([fw.r.finish_min_s, fw.r.finish_max_s], [525, 555]) // +/-15 s above 240 s
})

test('text rules are measured in bytes and never echo the text', () => {
  assert.equal(textProblem('é'.repeat(23), 47), null) // 46 bytes
  assert.match(textProblem('é'.repeat(24), 47), /48 of at most 47 bytes/)
  const hostile = 'Pour @everyone `rm -rf` <script>'
  const p = textProblem(hostile, 63)
  assert.ok(p && !p.includes('everyone') && !p.includes('script'))
  assert.equal(textProblem('Pour to 1:2.5 ratio, e.g. 18 g → 45 g. Stir ×2 at 93 °C', 63), null)
})

test('common words that look like domains are still allowed', () => {
  for (const s of ['Wait 30 s. Then pour', 'Approx. 1.5 cups', 'St. Louis roast', 'Stir 2x.Wait']) assert.equal(textProblem(s, 63), null, s)
  for (const s of ['beans.shop', 'Visit roaster.co', 'go to my-site.io now']) assert.match(textProblem(s, 63), /links/, s)
})

test('the strict parser marks numbers written with a fraction or exponent', () => {
  const p = parseStrictJson('{"a":1,"b":1.0,"c":[2,3e0],"d":{"e":-0.5}}')
  assert.deepEqual([...p.nonInteger].sort(), ['b', 'c.1', 'd.e'])
  assert.equal(Object.getPrototypeOf(p.value), null)
})

test('the strict parser refuses hostile JSON', () => {
  const bad = [
    '{"a":1,"a":2}', '﻿{}', '{"a":1}x', '{"a":"\u0001"}', '{"a":"\\ud800"}', '{"a":01}', '{"a":NaN}',
    '{"a":1e999}', '[' .repeat(10) + ']'.repeat(10), '{"a":[' + '1,'.repeat(70) + '1]}', "{'a':1}", '{"a":1,}', '',
  ]
  for (const b of bad) assert.throws(() => parseStrictJson(b), undefined, JSON.stringify(b))
})

test('prototype keys stay inert', () => {
  const p = parseStrictJson('{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}}}')
  assert.equal(({}).polluted, undefined)
  const res = checkRecipe(p.value)
  assert.ok(res.errors.some(e => e.includes('unknown key')))
})

test('a file must sit in the directory of its type, named after its id', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'community/recipes/pour-over/v60-rao.json'), 'utf8'))
  const bytes = new TextEncoder().encode(pretty(r))
  assert.ok(checkFile('community/recipes/immersion/v60-rao.json', bytes).errors.some(e => e.includes('type is pour-over')))
  assert.ok(checkFile('community/recipes/pour-over/other.json', bytes).errors.some(e => e.includes('file name')))
  assert.ok(checkFile('community/recipes/pour-over/../x.json', bytes).errors.length)
  assert.ok(checkFile('community/recipes/pour-over/v60-rao.json', new Uint8Array(7000)).errors[0].includes('too large'))
  assert.ok(checkFile('community/recipes/pour-over/v60-rao.json', new Uint8Array([0xff, 0xfe])).errors[0].includes('UTF-8'))
})

test('float32 boundaries behave like the panel', () => {
  const base = JSON.parse(vectors.find(v => v.name === 'pour-over, minimal').json)
  const at = to => { base.steps[1].to = to; return firmwareDecodeBrew(base).ok }
  assert.equal(at(250.05), true) // at most 0.1 g over the water
  assert.equal(at(250.2), false) // more than 0.1 g over
  assert.equal(at(249.6), true) // the last pour within 0.5 g of the water
  assert.equal(at(249.4), false) // short by 0.6 g
})

test('the JSON Schema agrees with the validator', () => {
  const schema = JSON.parse(fs.readFileSync(path.join(root, 'community/schema/recipe-v1.schema.json'), 'utf8'))
  const brew = schema.$defs.brew.properties
  assert.deepEqual(brew.steps.items.properties.k.enum, STEP_KINDS)
  assert.deepEqual(brew.steps.items.properties.advance.enum, ADVANCE)
  assert.deepEqual(brew.end.properties.mode.enum, END_MODES)
  for (const b of BREWERS) assert.ok(brew.brewer.pattern.includes(b), b)
  assert.equal(schema.$defs.espresso.additionalProperties, false)
})

// The panel's fonts (and its text rule, include/net/sipquel_text_rule.h)
// stop at U+017E and leave out the soft hyphen: a recipe carrying either
// would be accepted here and drawn as a box on the panel.
test('the glyph range is the panel fonts\' range', () => {
  assert.equal(glyphAllowed(0x17e), true)
  assert.equal(glyphAllowed(0xac), true)
  assert.equal(glyphAllowed(0xae), true)
  assert.equal(glyphAllowed(0x17f), false)
  assert.equal(glyphAllowed(0xad), false)
})

#!/usr/bin/env node
// Sipquel community recipe validator, format v1.
//
// The one gate for community recipes. Used by the pull request check, the
// trusted recipe gate, the issue intake, the index build and the website.
// Zero dependencies: node built-ins only, and the rule functions themselves
// use nothing node-specific, so they can be bundled into a browser page.
//
// The firmware-parity section is a line-for-line port of the panel's
// production codec (include/recipes/sipquel_recipe_json.h,
// sipquel_recipe_decode with derive_window=true) and validity checks
// (sipquel_recipe_valid in include/pour/sipquel_pour.h, sipquel_esp_valid in
// include/espresso/sipquel_espresso_recipe.h). Float arithmetic goes through
// Math.fround so boundary cases behave as the panel's 32-bit floats do.
// Community bounds are tighter than the firmware's and are checked on top.

export const SCHEMA = 1
export const CATEGORIES = ['espresso', 'pour-over', 'immersion']
// sipquel_recipe_method's prefix table, in enum order (SIPQUEL_V60 .. SIPQUEL_CLEVER).
export const BREWERS = ['v60', 'chemex', 'kalita', 'origami', 'april', 'stagg', 'melitta', 'aeropress', 'french', 'clever']
export const IMMERSION_FROM = 7 // SIPQUEL_AEROPRESS
// sipquel_step_key, in SipquelStepKind order.
export const STEP_KINDS = ['pour', 'bloom', 'wait', 'swirl', 'stir', 'steep', 'press', 'remove', 'bypass',
  'plunger_in', 'cap', 'skim', 'settle', 'flip', 'cool']
export const STEP_NAMES = ['Pour', 'Bloom', 'Wait', 'Swirl', 'Stir', 'Steep', 'Press', 'Lift', 'Dilute',
  'Plunger in', 'Cap', 'Skim', 'Settle', 'Flip', 'Cool']
export const ADVANCE = ['auto', 'on_time', 'on_event', 'manual']
export const END_MODES = ['lift', 'lift_or_tap', 'remove', 'after_last_step']
export const LICENCE = 'CC0-1.0'
// The 13 recipes built into the panel (include/recipes/sipquel_builtin_recipes.h).
// Their ids are reserved for the project's own seed copies.
export const BUILTIN_IDS = ['v60-hoffmann-1cup', 'v60-hoffmann-2cup', 'v60-kasuya-46', 'v60-rao', 'kalita-185-pulse',
  'chemex-hoffmann', 'origami-kurasu', 'april-base', 'stagg-xf-goto', 'melitta-pulses', 'aeropress-hoffmann',
  'aeropress-wac-2019', 'frenchpress-hoffmann']
// Seeds and project-written recipes carry this in place of a GitHub login.
// It contains a space, so no GitHub account can ever have it.
export const PROJECT_SUBMITTER = 'Sipquel project'
// Website page names under /recipes/ that a recipe id must not take.
export const RESERVED_IDS = ['index', 'submit', 'share', 'new', 'community', 'recipes']

export const LIMITS = Object.freeze({
  fileBytes: 6144, minifiedBytes: 2400, idMin: 3, idMax: 31, brewName: 47, espressoName: 39, author: 39,
  stepText: 63, description: 200, sourceUrl: 200, profile: 39, steps: 12,
})

const COMMON_KEYS = ['schema', 'id', 'version', 'type', 'name', 'author', 'submittedBy', 'submittedById', 'licence',
  'description', 'sourceUrl', 'added']
const BREW_KEYS = [...COMMON_KEYS, 'brewer', 'dose', 'water', 'bypass', 'temp', 'grind', 'end', 'steps']
const ESPRESSO_KEYS = [...COMMON_KEYS, 'dose', 'yield', 'seconds', 'toleranceSeconds', 'temp', 'profile', 'grind']
const BREW_GRIND_KEYS = ['um', 'grinder', 'rpm', 'feedingRpm']
const ESPRESSO_GRIND_KEYS = ['grinder', 'gapUm', 'rpm', 'feedingRpm']
const END_KEYS = ['mode', 'target', 'at', 'min', 'max']
const STEP_KEYS = ['k', 'bloom', 'at', 'dur', 'to', 'text', 'advance']
// Canonical key order for files written by the tools.
export const KEY_ORDER = ['schema', 'id', 'version', 'type', 'name', 'author', 'submittedBy', 'submittedById', 'licence',
  'added', 'description', 'sourceUrl', 'brewer', 'dose', 'water', 'yield', 'bypass', 'temp', 'seconds',
  'toleranceSeconds', 'profile', 'grind', 'end', 'steps']
const NESTED_ORDER = {
  grind: ['um', 'grinder', 'gapUm', 'rpm', 'feedingRpm'],
  end: ['mode', 'target', 'at', 'min', 'max'],
  step: ['k', 'bloom', 'at', 'dur', 'to', 'text', 'advance'],
}

// Keys the firmware or the built-in catalogue knows but v1 refuses, with the reason.
const FORBIDDEN_TOP = {
  method: 'use "brewer" instead of the numeric method',
  variant: 'tuned variants are built into the panel only', variantVersion: 'tuned variants are built into the panel only',
  variantOf: 'display-only catalogue key', tuner: 'tuned variants are built into the panel only',
  lastCoffeeId: 'coffee links are private to each panel', coffeeId: 'coffee links are private to each panel',
  family: 'the family follows the brewer', cups: 'display-only catalogue key', tempByRoast: 'display-only catalogue key',
  beverageTarget: 'display-only catalogue key', tds: 'display-only catalogue key', inverted: 'display-only catalogue key',
  basketV1: 'baskets are private to each panel', zeroWaterTarget: 'leave "temp" out to use the machine profile temperature',
  stopGrams: 'the stop follows "yield"', profileId: 'profile ids are private to each machine; use "profile" (a name)',
  preset: 'grinder presets are private to each grinder',
}
const FORBIDDEN_GRIND = { preset: 'grinder presets are private to each grinder', class: 'display-only catalogue key' }
const FORBIDDEN_STEP = {
  style: 'display-only catalogue key', ag: 'display-only catalogue key', switch: 'display-only catalogue key',
  milestones: 'display-only catalogue key', earliest: 'display-only catalogue key', count: 'display-only catalogue key',
}

// ------------------------------------------------------------------ text

// The panel's TEXT font range (tools/gen_fonts.py in the firmware).
const EXTRA_GLYPHS = new Set([0x2013, 0x2019, 0x201C, 0x201D, 0x2026, 0x203A, 0x2192, 0x2212, 0x394])
// Drawable, but refused: they mention people (@), break bot-written Markdown
// (` |), or are template or markup syntax (< > { } \).
const REFUSED_ASCII = new Map([
  ['@', 'an @ sign'], ['`', 'a backtick'], ['|', 'a vertical bar'], ['<', 'a < sign'], ['>', 'a > sign'],
  ['{', 'a curly brace'], ['}', 'a curly brace'], ['\\', 'a backslash'],
])
const LINK_RE = /(?:[a-z][a-z0-9+.-]*:\/\/|https?:|mailto:|ftp:|www\.)/i
const DOMAIN_RE = /\b[a-z0-9][a-z0-9-]*\.(?:com|net|org|io|co|app|shop|info|biz|xyz|me|tv|ly|gg|link|site|online|store|dev|[a-z]{2})\b/i

export function utf8Bytes(s) { return new TextEncoder().encode(s).length }

export function glyphAllowed(cp) {
  // U+00AD (soft hyphen) and U+017F (long s) have no glyph in any panel font.
  return (cp >= 0x20 && cp <= 0x7e) || (cp >= 0xa0 && cp <= 0x17e && cp !== 0xad) || EXTRA_GLYPHS.has(cp)
}

const hex = cp => 'U+' + cp.toString(16).toUpperCase().padStart(4, '0')

// Returns a problem in plain words, or null. Never echoes the text itself.
export function textProblem(s, maxBytes, { links = false } = {}) {
  if (typeof s !== 'string') return 'must be text'
  if (s.length === 0) return 'must not be empty'
  const bytes = utf8Bytes(s)
  if (bytes > maxBytes) return `is too long (${bytes} of at most ${maxBytes} bytes)`
  if (/^[\s ]|[\s ]$/.test(s)) return 'must not start or end with a space'
  for (const ch of s) {
    const cp = ch.codePointAt(0)
    if (!glyphAllowed(cp)) return `uses a character the panel cannot draw (${hex(cp)})`
    if (REFUSED_ASCII.has(ch)) return `must not contain ${REFUSED_ASCII.get(ch)}`
  }
  if (/\s{2,}/.test(s)) return 'must not contain repeated spaces'
  if (!links && (LINK_RE.test(s) || DOMAIN_RE.test(s))) return 'must not contain links or web addresses'
  return null
}

// A key name may be echoed only when it is plainly a key.
export function safeKey(k) {
  return /^[A-Za-z][A-Za-z0-9_]{0,23}$/.test(k) ? `"${k}"` : 'with unusual characters'
}

export function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k)

// ------------------------------------------------------------------ strict JSON

export class JsonError extends Error {}

// A strict JSON parser: refuses duplicate keys, a byte order mark, lone
// surrogates, trailing text and deep nesting, and returns null-prototype
// objects (so "__proto__" is an ordinary, refused key). It also reports which
// numbers were written with a fraction or exponent, because the panel's JSON
// library does not treat 10.0 as an integer.
export function parseStrictJson(text, { maxDepth = 6, maxLength = 65536 } = {}) {
  if (typeof text !== 'string') throw new JsonError('the input is not text')
  if (text.length > maxLength) throw new JsonError('the input is too long')
  if (text.charCodeAt(0) === 0xfeff) throw new JsonError('the file starts with a byte order mark')
  let i = 0
  const nonInteger = new Set()
  const fail = m => { throw new JsonError(`${m} (at character ${i + 1})`) }
  const ws = () => { while (i < text.length && (text[i] === ' ' || text[i] === '\t' || text[i] === '\n' || text[i] === '\r')) i++ }
  const NUM = /-?(?:0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/y

  function string() {
    i++ // opening quote
    let out = ''
    for (;;) {
      if (i >= text.length) fail('unterminated text')
      const c = text.charCodeAt(i)
      if (c === 0x22) { i++; break }
      if (c < 0x20) fail('a control character inside text')
      if (c === 0x5c) {
        const e = text[i + 1]
        const map = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' }
        if (e in map) { out += map[e]; i += 2; continue }
        if (e === 'u') {
          const h = text.slice(i + 2, i + 6)
          if (!/^[0-9a-fA-F]{4}$/.test(h)) fail('a bad \\u escape')
          out += String.fromCharCode(parseInt(h, 16)); i += 6; continue
        }
        fail('a bad escape')
      }
      out += text[i]; i++
    }
    // Lone surrogates (from escapes or raw) are refused.
    if (/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/.test(out)) fail('a broken character')
    return out
  }
  function number(path) {
    NUM.lastIndex = i
    const m = NUM.exec(text)
    if (!m) fail('a bad number')
    i = NUM.lastIndex
    const v = Number(m[0])
    if (!Number.isFinite(v)) fail('a number out of range')
    if (m[1] !== undefined || m[2] !== undefined) nonInteger.add(path)
    return v
  }
  function value(path, depth) {
    ws()
    const c = text[i]
    if (c === '{') return object(path, depth + 1)
    if (c === '[') return array(path, depth + 1)
    if (c === '"') return string()
    if (text.startsWith('true', i)) { i += 4; return true }
    if (text.startsWith('false', i)) { i += 5; return false }
    if (text.startsWith('null', i)) { i += 4; return null }
    if (c === '-' || (c >= '0' && c <= '9')) return number(path)
    fail(i >= text.length ? 'the JSON ends too early' : 'an unexpected character')
  }
  function object(path, depth) {
    if (depth > maxDepth) fail('nested too deeply')
    i++
    const out = Object.create(null)
    ws()
    if (text[i] === '}') { i++; return out }
    for (;;) {
      ws()
      if (text[i] !== '"') fail('expected a key in quotes')
      const key = string()
      if (own(out, key)) fail('a key appears twice')
      ws()
      if (text[i] !== ':') fail('expected ":"')
      i++
      out[key] = value(path === '' ? key : `${path}.${key}`, depth)
      ws()
      if (text[i] === ',') { i++; continue }
      if (text[i] === '}') { i++; return out }
      fail('expected "," or "}"')
    }
  }
  function array(path, depth) {
    if (depth > maxDepth) fail('nested too deeply')
    i++
    const out = []
    ws()
    if (text[i] === ']') { i++; return out }
    for (;;) {
      if (out.length >= 64) fail('a list is too long')
      out.push(value(`${path}.${out.length}`, depth))
      ws()
      if (text[i] === ',') { i++; continue }
      if (text[i] === ']') { i++; return out }
      fail('expected "," or "]"')
    }
  }
  const v = value('', 0)
  ws()
  if (i !== text.length) fail('extra text after the JSON')
  return { value: v, nonInteger }
}

// Plain objects with the canonical key order, for writing files.
export function canonicalize(r) {
  // defineProperty, not assignment: a "__proto__" key from parsed input must
  // stay an ordinary own key (which checkRecipe then refuses) instead of
  // replacing the new object's prototype.
  const put = (out, k, v) => Object.defineProperty(out, k, { value: v, enumerable: true, writable: true, configurable: true })
  const order = (o, keys) => {
    const out = {}
    for (const k of keys) if (own(o, k)) put(out, k, o[k])
    for (const k of Object.keys(o)) if (!own(out, k)) put(out, k, o[k])
    return out
  }
  const out = order(r, KEY_ORDER)
  if (isPlainObject(out.grind)) out.grind = order(out.grind, NESTED_ORDER.grind)
  if (isPlainObject(out.end)) out.end = order(out.end, NESTED_ORDER.end)
  if (Array.isArray(out.steps)) out.steps = out.steps.map(s => (isPlainObject(s) ? order(s, NESTED_ORDER.step) : s))
  return out
}
export const minify = r => JSON.stringify(canonicalize(r))
export const pretty = r => JSON.stringify(canonicalize(r), null, 2) + '\n'

// ------------------------------------------------------------------ firmware parity

const f32 = Math.fround
const isNum = v => typeof v === 'number' && Number.isFinite(v)
const INT32_MIN = -2147483648, INT32_MAX = 2147483647

// Brewer prefix as sipquel_recipe_method resolves it (unknown -> V60).
export function brewerMethod(brewer) {
  const i = BREWERS.findIndex(n => typeof brewer === 'string' && brewer.startsWith(n))
  return i < 0 ? 0 : i
}

// sipquel_recipe_decode_impl(o, r, derive_window=true) then sipquel_recipe_valid.
// Returns { ok, why, r }. `nonInteger` lists paths written as 10.0 or 1e2,
// which the panel's JSON library does not read as integers.
export function firmwareDecodeBrew(o, nonInteger = new Set()) {
  const no = why => ({ ok: false, why })
  // ArduinoJson `v | float` accepts any number; `v | int` only an integer literal in range.
  const fnum = (v, d) => (isNum(v) ? f32(v) : d)
  const int = (path, v, d) => (isNum(v) && Number.isInteger(v) && !nonInteger.has(path) && v >= INT32_MIN && v <= INT32_MAX ? v : d)
  const u16 = (path, v, d) => (isNum(v) && Number.isInteger(v) && !nonInteger.has(path) && v >= 0 && v <= 65535 ? v : d)
  const str = (v, d) => (typeof v === 'string' ? v : d)
  const g = isPlainObject(o.grind) ? o.grind : {}
  const e = isPlainObject(o.end) ? o.end : {}
  const r = { steps: [] }
  if (own(o, 'method') && o.method !== null) return no('a numeric method is not read from community files')
  r.method = brewerMethod(str(o.brewer, 'v60'))
  if (own(o, 'variantVersion') || own(o, 'variant')) return no('tuned variants are refused')
  r.dose_g = fnum(o.dose, f32(15))
  r.bypass_g = fnum(o.bypass, 0)
  r.water_g = f32(fnum(o.water, f32(250)) + r.bypass_g)
  r.water_c = fnum(o.temp, f32(94))
  r.grind_um = int('grind.um', g.um, 620)
  // sipquel_pour_grinder_decode: present keys must be int32, then valid().
  r.grinder = { rpm: null, feeder: null, preset: null }
  for (const [key, slot] of [['rpm', 'rpm'], ['feedingRpm', 'feeder'], ['preset', 'preset']]) {
    if (!own(g, key) || g[key] === undefined) continue
    const v = int(`grind.${key}`, g[key], null)
    if (v === null) return no(`grind.${key} is not a whole number`)
    r.grinder[slot] = v
  }
  const G = r.grinder
  if ((G.rpm !== null && (G.rpm < 500 || G.rpm > 1500)) || (G.feeder !== null && (G.feeder < 10 || G.feeder > 65)) ||
    (G.preset !== null && (G.preset < -1 || G.preset > 9))) return no('grinder settings out of range')
  const atDefault = int('end.at', e.at, 0)
  r.target_s = int('end.target', e.target, atDefault) & 0xffff
  r.finish_min_s = u16('end.min', e.min, r.target_s)
  r.finish_max_s = u16('end.max', e.max, r.target_s)
  if (r.target_s && !own(e, 'min') && !own(e, 'max')) {
    const spread = r.target_s > 240 ? 15 : 10
    r.finish_min_s = r.target_s > spread ? r.target_s - spread : 0
    r.finish_max_s = Math.min(65535, r.target_s + spread)
  }
  r.end_mode = str(e.mode, 'lift') === 'after_last_step' ? 'after_last' : 'lift'
  let previousAt = 0
  const steps = Array.isArray(o.steps) ? o.steps : []
  for (let i = 0; i < steps.length; i++) {
    if (r.steps.length >= LIMITS.steps) return no('more than 12 steps')
    const step = isPlainObject(steps[i]) ? steps[i] : {}
    const kind = STEP_KINDS.indexOf(str(step.k, 'wait'))
    if (kind < 0) return no(`step ${i + 1} has an unknown kind`)
    const b = step.bloom
    const isBloom = b === true || (isNum(b) && Number.isInteger(b) && !nonInteger.has(`steps.${i}.bloom`) && b === 1)
    const k = kind === 0 && isBloom ? 1 : kind
    const advance = str(step.advance, 'auto')
    if (!ADVANCE.includes(advance)) return no(`step ${i + 1} has an unknown advance`)
    const start = int(`steps.${i}.at`, step.at, previousAt)
    const duration = int(`steps.${i}.dur`, step.dur, 0)
    if (start < 0 || start > 65535 || duration < 0 || duration > 65535) return no(`step ${i + 1} time out of range`)
    previousAt = start + duration
    const to = k === 8 ? r.water_g : fnum(step.to, 0)
    const instruction = (k === 5 || k === 12) ? 'Leave it alone' : STEP_NAMES[k]
    r.steps.push({ kind: k, at_s: start, duration_s: duration, to_g: to, text: str(step.text, instruction), advance })
  }
  const why = firmwareBrewInvalid(r, o)
  return why ? no(why) : { ok: true, why: null, r }
}

function firmwareBrewInvalid(r, o) {
  // sipquel_recipe_valid
  if (!(typeof o.name === 'string' && o.name.length)) return 'the name is empty'
  if (r.method > 9 || !r.steps.length || r.steps.length > LIMITS.steps) return 'no steps'
  if (r.dose_g < 1 || r.dose_g > 100) return 'dose out of the panel range (1 to 100 g)'
  if (!(r.water_g > r.dose_g) || r.water_g > 3000) return 'water must be more than the dose and at most 3000 g'
  if (r.water_c < 20 || r.water_c > 100) return 'temperature out of the panel range (20 to 100 C)'
  if (r.bypass_g < 0 || r.bypass_g >= r.water_g) return 'bypass out of range'
  let previous = 0, at = 0
  const ceiling = f32(r.water_g + f32(0.1))
  for (let i = 0; i < r.steps.length; i++) {
    const s = r.steps[i]
    if (s.at_s < at) return `step ${i + 1} starts before the step above it`
    if (!(s.to_g >= 0) || s.to_g > ceiling) return `step ${i + 1} pours more than the recipe's water`
    if (s.kind === 0 || s.kind === 1 || s.kind === 8) {
      if (s.to_g < previous) return `step ${i + 1} goes back below an earlier pour`
      previous = s.to_g
    }
    at = s.at_s
  }
  if (!(Math.abs(f32(previous - r.water_g)) < 0.5)) return 'the last pour does not reach the total water (water + bypass)'
  return null
}

// The community-to-SipquelBean mapping, then sipquel_esp_valid.
export function firmwareMapEspresso(o) {
  const dose = f32(o.dose)
  const ratio = f32(f32(o.yield) / dose)
  const r = {
    dose, ratio, seconds: f32(o.seconds), tolerance_s: f32(own(o, 'toleranceSeconds') ? o.toleranceSeconds : 2),
    water_c: f32(own(o, 'temp') ? o.temp : 0), blade_gap: 0, grind_rpm: 0, feeding_rpm: 0, preset: -1, stop_g: 0,
  }
  if (isPlainObject(o.grind)) {
    r.blade_gap = o.grind.gapUm ?? 0
    r.grind_rpm = o.grind.rpm ?? 0
    r.feeding_rpm = o.grind.feedingRpm ?? 0
  }
  const ok = [r.dose, r.ratio, r.seconds, r.water_c, r.tolerance_s].every(isNum) &&
    r.dose >= 1 && r.dose <= 60 && r.ratio > 0 && r.ratio <= 200 && f32(r.dose * r.ratio) <= 200 &&
    (r.seconds === 0 || (r.seconds >= 5 && r.seconds <= 120)) && r.water_c >= 0 && r.water_c <= 110 &&
    r.blade_gap >= 0 && r.blade_gap <= 999 && (r.grind_rpm === 0 || (r.grind_rpm >= 500 && r.grind_rpm <= 1500)) &&
    (r.feeding_rpm === 0 || (r.feeding_rpm >= 10 && r.feeding_rpm <= 65)) && r.tolerance_s >= 0 && r.tolerance_s <= 20
  return ok ? { ok: true, why: null, r } : { ok: false, why: 'outside the panel espresso limits', r }
}

// ------------------------------------------------------------------ the recipe rules

/**
 * Validate one v1 recipe object.
 * @param {object} o parsed recipe
 * @param {{nonInteger?: Set<string>}} [opts]
 * @returns {{errors: string[], warnings: string[]}}
 */
export function validateRecipe(o, opts = {}) {
  const nonInteger = opts.nonInteger || new Set()
  const errors = [], warnings = []
  const err = (path, msg) => errors.push(path ? `${path}: ${msg}` : msg)
  if (!isPlainObject(o)) { err('', 'the recipe must be a JSON object'); return { errors, warnings } }

  const int = (path, v) => typeof v === 'number' && Number.isInteger(v) && !nonInteger.has(path)
  const needInt = (path, label, v, lo, hi, required = true) => {
    if (v === undefined) { if (required) err(label, 'is required'); return false }
    if (!int(path, v)) { err(label, 'must be a whole number (no decimal point)'); return false }
    if (v < lo || v > hi) { err(label, `must be from ${lo} to ${hi}`); return false }
    return true
  }
  const needNum = (label, v, lo, hi, required = true) => {
    if (v === undefined) { if (required) err(label, 'is required'); return false }
    if (!isNum(v)) { err(label, 'must be a number'); return false }
    if (v < lo || v > hi) { err(label, `must be from ${lo} to ${hi}`); return false }
    if (Math.round(v * 10) / 10 !== v) { err(label, 'must have at most one decimal place'); return false }
    return true
  }
  const needText = (label, v, max, required = true, textOpts) => {
    if (v === undefined) { if (required) err(label, 'is required'); return false }
    const p = textProblem(v, max, textOpts)
    if (p) { err(label, p); return false }
    return true
  }
  const checkKeys = (obj, allowed, forbidden, where) => {
    for (const k of Object.keys(obj)) {
      if (allowed.includes(k)) continue
      if (own(forbidden, k)) err(where ? `${where}.${k}` : k, `is not allowed in community recipes (${forbidden[k]})`)
      else err(where, `unknown key ${safeKey(k)}`)
    }
  }

  const type = o.type
  const known = CATEGORIES.includes(type)
  if (!known) err('type', 'must be "espresso", "pour-over" or "immersion"')
  const espresso = type === 'espresso'
  checkKeys(o, !known ? COMMON_KEYS : espresso ? ESPRESSO_KEYS : BREW_KEYS, FORBIDDEN_TOP, '')

  // Common keys
  if (o.schema !== SCHEMA || !int('schema', o.schema)) err('schema', 'must be 1')
  if (typeof o.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(o.id) || o.id.length < LIMITS.idMin || o.id.length > LIMITS.idMax)
    err('id', `must be ${LIMITS.idMin} to ${LIMITS.idMax} lowercase letters, digits and single hyphens`)
  needInt('version', 'version', o.version, 1, 65535)
  needText('name', o.name, espresso ? LIMITS.espressoName : LIMITS.brewName)
  needText('author', o.author, LIMITS.author)
  if (o.licence !== LICENCE) err('licence', `must be "${LICENCE}"`)
  if (o.submittedById === 0) {
    if (o.submittedBy !== PROJECT_SUBMITTER) err('submittedBy', `must be "${PROJECT_SUBMITTER}" when submittedById is 0`)
  } else {
    if (typeof o.submittedBy !== 'string' || !/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(o.submittedBy))
      err('submittedBy', 'must be a GitHub login')
    needInt('submittedById', 'submittedById', o.submittedById, 1, 2 ** 40)
  }
  if (typeof o.id === 'string' && RESERVED_IDS.includes(o.id)) err('id', 'is reserved for a website page; choose another')
  if (typeof o.id === 'string' && BUILTIN_IDS.includes(o.id) && o.submittedById !== 0)
    err('id', 'is reserved for the recipe built into the panel')
  if (typeof o.added !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.added) ||
    new Date(o.added + 'T00:00:00Z').toISOString().slice(0, 10) !== o.added)
    err('added', 'must be a date written YYYY-MM-DD')
  needText('description', o.description, LIMITS.description, false)
  if (o.sourceUrl !== undefined) {
    let ok = typeof o.sourceUrl === 'string' && utf8Bytes(o.sourceUrl) <= LIMITS.sourceUrl && /^https:\/\/[\x21-\x7e]+$/.test(o.sourceUrl)
    if (ok) {
      try {
        const u = new URL(o.sourceUrl)
        ok = u.protocol === 'https:' && !u.username && !u.password && u.hostname.includes('.') && !/^[\d.]+$/.test(u.hostname)
      } catch { ok = false }
    }
    if (!ok) err('sourceUrl', `must be an https address of at most ${LIMITS.sourceUrl} bytes`)
  }

  if (known && espresso) validateEspresso(o, { err, warn: m => warnings.push(m), needNum, needInt, needText, checkKeys })
  else if (known) validateBrew(o, nonInteger, { err, warn: m => warnings.push(m), needNum, needInt, needText, checkKeys, int })

  const bytes = utf8Bytes(minify(o))
  if (bytes > LIMITS.minifiedBytes) err('', `the recipe is too long (${bytes} of at most ${LIMITS.minifiedBytes} bytes when minified)`)
  return { errors, warnings }
}

function validateBrew(o, nonInteger, h) {
  const { err, warn, needNum, needInt, needText, checkKeys } = h
  if (typeof o.brewer !== 'string' || !/^(?:v60|chemex|kalita|origami|april|stagg|melitta|aeropress|french|clever)(?:-[a-z0-9]+)*$/.test(o.brewer) || o.brewer.length > 31) {
    err('brewer', `must start with one of ${BREWERS.join(', ')} (for example "v60-02" or "french-press")`)
  } else {
    const immersion = brewerMethod(o.brewer) >= IMMERSION_FROM
    if (immersion !== (o.type === 'immersion')) err('type', immersion ? 'must be "immersion" for this brewer' : 'must be "pour-over" for this brewer')
  }
  const doseOk = needNum('dose', o.dose, 5, 60)
  if (needNum('water', o.water, 1, 1500) && doseOk && !(o.water > o.dose)) err('water', 'must be more than the dose')
  needNum('bypass', o.bypass, 0, 1500, false)
  needNum('temp', o.temp, 70, 100)
  const bypass = isNum(o.bypass) ? o.bypass : 0

  if (o.grind !== undefined) {
    if (!isPlainObject(o.grind)) err('grind', 'must be an object')
    else {
      checkKeys(o.grind, BREW_GRIND_KEYS, FORBIDDEN_GRIND, 'grind')
      needInt('grind.um', 'grind.um', o.grind.um, 100, 2000)
      if (o.grind.grinder !== undefined && (typeof o.grind.grinder !== 'string' || !/^[a-z0-9-]{2,24}$/.test(o.grind.grinder)))
        err('grind.grinder', 'must be a short grinder name such as "motto80"')
      needInt('grind.rpm', 'grind.rpm', o.grind.rpm, 500, 1500, false)
      needInt('grind.feedingRpm', 'grind.feedingRpm', o.grind.feedingRpm, 10, 65, false)
      if ((o.grind.rpm !== undefined || o.grind.feedingRpm !== undefined) && o.grind.grinder === undefined)
        err('grind.grinder', 'is required with grinder speeds, so the panel only uses them on the same grinder')
    }
  }

  if (!isPlainObject(o.end)) err('end', 'is required, for example {"mode":"lift_or_tap","target":180}')
  else {
    checkKeys(o.end, END_KEYS, {}, 'end')
    if (!END_MODES.includes(o.end.mode)) err('end.mode', `must be one of ${END_MODES.join(', ')}`)
    if (o.end.target !== undefined && o.end.at !== undefined) err('end', 'use "target" or "at", not both')
    const tKey = o.end.target !== undefined ? 'target' : 'at'
    const hasT = o.end[tKey] !== undefined && needInt(`end.${tKey}`, `end.${tKey}`, o.end[tKey], 1, 3600)
    const hasMin = o.end.min !== undefined, hasMax = o.end.max !== undefined
    if (hasMin !== hasMax) err('end', 'give both "min" and "max", or neither')
    if (hasMin && hasMax) {
      if (!hasT) err('end', '"min" and "max" need a target time')
      const a = needInt('end.min', 'end.min', o.end.min, 0, 3600), b = needInt('end.max', 'end.max', o.end.max, 0, 3600)
      if (a && b && hasT && !(o.end.min <= o.end[tKey] && o.end[tKey] <= o.end.max)) err('end', 'must have min <= target <= max')
    }
    if (o.end[tKey] === undefined && o.end.mode !== 'after_last_step') err('end.target', 'is required unless the mode is "after_last_step"')
  }

  if (!Array.isArray(o.steps) || o.steps.length < 1 || o.steps.length > LIMITS.steps) {
    err('steps', `must be a list of 1 to ${LIMITS.steps} steps`)
    return
  }
  let bypassSteps = 0, lastAt = 0, cursor = 0
  o.steps.forEach((s, i) => {
    const L = `step ${i + 1}`
    if (!isPlainObject(s)) { err(L, 'must be an object'); return }
    checkKeys(s, STEP_KEYS, FORBIDDEN_STEP, L)
    if (!STEP_KINDS.includes(s.k)) { err(`${L}.k`, `must be one of ${STEP_KINDS.join(', ')}`); return }
    if (s.bloom !== undefined && !(s.bloom === true && s.k === 'pour')) err(`${L}.bloom`, 'may only be true, on a "pour" step')
    if (s.advance !== undefined && !ADVANCE.includes(s.advance)) err(`${L}.advance`, `must be one of ${ADVANCE.join(', ')}`)
    const atOk = needInt(`steps.${i}.at`, `${L}.at`, s.at, 0, 65535, false)
    needInt(`steps.${i}.dur`, `${L}.dur`, s.dur, 0, 65535, false)
    const at = atOk ? s.at : cursor
    if (at < lastAt) err(`${L}.at`, 'must not be earlier than the step above')
    lastAt = at
    cursor = at + (int0(s.dur))
    if (s.k === 'pour' || s.k === 'bloom') {
      if (s.to === undefined) err(`${L}.to`, 'is required: the scale reading in grams after this pour')
      else if (!isNum(s.to) || s.to < 0 || Math.round(s.to * 10) / 10 !== s.to) err(`${L}.to`, 'must be a number of grams with at most one decimal')
    } else if (s.k === 'bypass') {
      bypassSteps++
      if (s.to !== undefined && !(isNum(s.to) && Math.abs(s.to - bypass) < 0.05)) err(`${L}.to`, 'must be left out or equal the recipe "bypass" grams')
    } else if (s.to !== undefined && s.to !== 0) err(`${L}.to`, 'is only used on pour and bypass steps')
    if (s.text !== undefined) needText(`${L}.text`, s.text, LIMITS.stepText)
  })
  if (bypass > 0 && bypassSteps !== 1) err('steps', 'a recipe with "bypass" needs exactly one bypass step')
  if (bypass === 0 && bypassSteps) err('steps', 'a bypass step needs "bypass" grams on the recipe')

  // Advisory only.
  if (o.type === 'immersion' && o.steps.some(s => s && s.k === 'steep') && !o.steps.some(s => s && ['press', 'remove', 'plunger_in'].includes(s.k)))
    warn('the recipe steeps but never presses or removes the brewer')
  if (isPlainObject(o.end) && Number.isInteger(o.end.max) && cursor > o.end.max)
    warn('the steps run past the latest finish time')
}
const int0 = v => (typeof v === 'number' && Number.isInteger(v) ? v : 0)

function validateEspresso(o, h) {
  const { err, needNum, needInt, needText, checkKeys } = h
  const doseOk = needNum('dose', o.dose, 5, 30)
  if (needNum('yield', o.yield, 5, 200) && doseOk && o.yield < o.dose) err('yield', 'must be at least the dose')
  if (o.seconds === undefined) err('seconds', 'is required (0 when there is no time target)')
  else if (!isNum(o.seconds) || !(o.seconds === 0 || (o.seconds >= 15 && o.seconds <= 60)) || Math.round(o.seconds * 10) / 10 !== o.seconds)
    err('seconds', 'must be 0 (no time target) or from 15 to 60')
  needNum('toleranceSeconds', o.toleranceSeconds, 0, 10, false)
  needNum('temp', o.temp, 85, 98, false)
  needText('profile', o.profile, LIMITS.profile, false)
  if (o.grind !== undefined) {
    if (!isPlainObject(o.grind)) err('grind', 'must be an object')
    else {
      checkKeys(o.grind, ESPRESSO_GRIND_KEYS, FORBIDDEN_GRIND, 'grind')
      if (typeof o.grind.grinder !== 'string' || !/^[a-z0-9-]{2,24}$/.test(o.grind.grinder))
        err('grind.grinder', 'is required: a short grinder name such as "motto80"')
      needInt('grind.gapUm', 'grind.gapUm', o.grind.gapUm, 1, 999, false)
      needInt('grind.rpm', 'grind.rpm', o.grind.rpm, 500, 1500, false)
      needInt('grind.feedingRpm', 'grind.feedingRpm', o.grind.feedingRpm, 10, 65, false)
      if (o.grind.gapUm === undefined && o.grind.rpm === undefined && o.grind.feedingRpm === undefined)
        err('grind', 'needs gapUm, rpm or feedingRpm')
    }
  }
}

/**
 * The full check: community rules, then the panel's own decode and validity.
 * @returns {{errors: string[], warnings: string[], firmware?: object}}
 */
export function checkRecipe(o, opts = {}) {
  const res = validateRecipe(o, opts)
  if (res.errors.length || !isPlainObject(o)) return res
  const fw = o.type === 'espresso' ? firmwareMapEspresso(o) : firmwareDecodeBrew(o, opts.nonInteger)
  if (!fw.ok) res.errors.push(`the panel would refuse this recipe: ${fw.why}`)
  return { ...res, firmware: fw.r }
}

/**
 * Check a recipe file's bytes and its place in the repository.
 * @param {string} relPath like community/recipes/pour-over/v60-rao.json
 * @param {Uint8Array} bytes
 */
export function checkFile(relPath, bytes) {
  const errors = [], warnings = []
  const m = /^community\/recipes\/(espresso|pour-over|immersion)\/([a-z0-9-]{1,40})\.json$/.exec(relPath)
  if (!m) errors.push('recipe files must be community/recipes/<espresso|pour-over|immersion>/<id>.json')
  if (bytes.length > LIMITS.fileBytes) {
    errors.push(`the file is too large (${bytes.length} of at most ${LIMITS.fileBytes} bytes)`)
    return { errors, warnings }
  }
  let text
  try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes) } catch {
    errors.push('the file is not valid UTF-8')
    return { errors, warnings }
  }
  let parsed
  try { parsed = parseStrictJson(text) } catch (e) {
    errors.push(`the file is not valid JSON: ${e instanceof JsonError ? e.message : 'unreadable'}`)
    return { errors, warnings }
  }
  const res = checkRecipe(parsed.value, { nonInteger: parsed.nonInteger })
  errors.push(...res.errors)
  warnings.push(...res.warnings)
  if (m && isPlainObject(parsed.value)) {
    if (parsed.value.type !== m[1] && CATEGORIES.includes(parsed.value.type)) errors.push(`the file is in ${m[1]}/ but its type is ${parsed.value.type}`)
    if (parsed.value.id !== m[2]) errors.push('the file name must be the recipe id followed by .json')
  }
  if (!res.errors.length && text !== pretty(parsed.value))
    warnings.push('the file is not in the standard layout (2-space JSON in the usual key order); the tools write it that way')
  return { errors, warnings, recipe: parsed.value }
}

// ------------------------------------------------------------------ repository mode

const MAINTAINER = new Set(['OWNER', 'MEMBER', 'COLLABORATOR'])
// The intake bot: the workflow's own account, or the Sipquel publisher App when
// recipe-intake.yml opens the pull request with the App's token. A login ending
// in [bot] belongs to a GitHub App; no person can register one.
export const INTAKE_BOTS = new Set(['github-actions[bot]', 'sipquel-publisher[bot]'])
export const CONSENT_RE = /^\s*[-*]\s+\[[xX]\]\s+I release the recipes in this pull request under CC0 1\.0/m

/**
 * Check a pull request's tree against its base.
 * @param {object} a
 * @param {(rel:string)=>Uint8Array|string|null} a.readPr   file bytes in the PR tree, null when absent, a string when refused
 * @param {(rel:string)=>Uint8Array|string|null} a.readBase file bytes in the base tree, null when absent
 * @param {string[]} a.changed  paths the PR changes (added, edited or deleted)
 * @param {string[]} a.prRecipePaths every recipe path in the PR tree, for id uniqueness
 * @param {{login:string,userId:number,association:string,body:string,isBot?:boolean}} [a.pr]
 * @returns {{ok:boolean, files: Array<{path:string,errors:string[],warnings:string[]}>, general: string[]}}
 */
export function checkChange({ readPr, readBase, changed, prRecipePaths, pr }) {
  const general = [], files = []
  const maintainer = !!pr && MAINTAINER.has(pr.association)
  const bot = !!pr && INTAKE_BOTS.has(pr.login)
  const recipeRe = /^community\/recipes\/(espresso|pour-over|immersion)\/[^/]+\.json$/
  const recipePaths = [], other = []
  for (const p of changed) (recipeRe.test(p) ? recipePaths : other).push(p)
  if (!maintainer && other.length)
    general.push(`this pull request changes ${other.length} file(s) outside community/recipes/; that needs a maintainer`)
  if (!maintainer && recipePaths.length > 10) general.push('a pull request may change at most 10 recipes')
  if (!maintainer && !bot && recipePaths.length && pr && !CONSENT_RE.test(pr.body || ''))
    general.push('tick "I release the recipes in this pull request under CC0 1.0" in the pull request description')

  // Ids must be unique across the three directories.
  const stems = new Map()
  for (const p of prRecipePaths) {
    const stem = p.split('/').pop().replace(/\.json$/, '')
    stems.set(stem, (stems.get(stem) || 0) + 1)
  }
  for (const path of recipePaths) {
    const errors = [], warnings = []
    const now = readPr(path), before = readBase(path)
    const shown = /^[A-Za-z0-9/._-]{1,120}$/.test(path) ? path : '(a file with an unusual name)'
    if (now === null) {
      if (!maintainer) errors.push('only a maintainer can remove a recipe')
      files.push({ path: shown, errors, warnings, removed: true })
      continue
    }
    if (typeof now === 'string') {
      files.push({ path: shown, errors: [now], warnings })
      continue
    }
    const res = checkFile(path, now)
    errors.push(...res.errors)
    warnings.push(...res.warnings)
    const stem = path.split('/').pop().replace(/\.json$/, '')
    if ((stems.get(stem) || 0) > 1) errors.push('another category already has a recipe with this id')
    const r = res.recipe
    if (r && !res.errors.length) {
      let old = null
      if (before instanceof Uint8Array) {
        try { old = parseStrictJson(new TextDecoder().decode(before)).value } catch { old = null }
      }
      const unchanged = before instanceof Uint8Array && before.length === now.length && before.every((b, i) => b === now[i])
      if (unchanged) {
        // Same bytes as the base (for example a mode change): nothing to compare.
      } else if (old && isPlainObject(old)) {
        if (Number.isInteger(old.version) && r.version !== old.version + 1)
          errors.push(`version must go up by exactly 1 (to ${old.version + 1}) when a recipe changes`)
        if (!maintainer) {
          if (r.submittedBy !== old.submittedBy || r.submittedById !== old.submittedById)
            errors.push('submittedBy and submittedById cannot change')
          if (!bot && pr && old.submittedById !== pr.userId)
            errors.push('only the person who shared this recipe can change it; use "Suggest an edit" on its page instead')
        }
      } else {
        if (r.version !== 1) errors.push('a new recipe starts at version 1')
        if (!maintainer && !bot && pr && (r.submittedBy !== pr.login || r.submittedById !== pr.userId))
          errors.push('submittedBy and submittedById must be your own GitHub login and numeric user id')
      }
    }
    files.push({ path: shown, errors, warnings })
  }
  const ok = !general.length && files.every(f => !f.errors.length)
  return { ok, files, general }
}

export function renderReport(result) {
  const lines = []
  lines.push(result.ok ? '### Community recipes: all checks passed' : '### Community recipes: changes needed')
  for (const g of result.general) lines.push(`- ${g}`)
  if (!result.files.length) lines.push('- No recipe files changed.')
  for (const f of result.files) {
    const state = f.removed ? (f.errors.length ? 'removal refused' : 'removed') : f.errors.length ? 'needs changes' : 'ok'
    lines.push(`- \`${f.path}\`: ${state}`)
    for (const e of f.errors) lines.push(`  - ${e}`)
    for (const w of f.warnings) lines.push(`  - note: ${w}`)
  }
  return lines.join('\n') + '\n'
}

// ------------------------------------------------------------------ CLI

async function main(argv) {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const args = parseArgs(argv)
  const out = msg => process.stdout.write(msg)
  const annotate = (level, file, msg) => {
    const clean = s => String(s).replace(/[\r\n%:,]/g, ' ')
    if (process.env.GITHUB_ACTIONS) out(`::${level} file=${clean(file)}::${clean(msg)}\n`)
  }
  // Refuses links and oversize files before reading, so a hostile tree cannot
  // point a "recipe" at a secret elsewhere on the runner.
  const reader = root => rel => {
    if (!root) return null
    const full = path.join(root, ...rel.split('/'))
    let st
    try { st = fs.lstatSync(full) } catch { return null }
    if (!st.isFile()) return 'is not a regular file (links and folders are refused)'
    if (st.size > LIMITS.fileBytes) return `the file is too large (${st.size} of at most ${LIMITS.fileBytes} bytes)`
    return new Uint8Array(fs.readFileSync(full))
  }
  const listRecipes = root => {
    const found = []
    for (const cat of CATEGORIES) {
      const dir = path.join(root, 'community', 'recipes', cat)
      let names = []
      try {
        if (!fs.lstatSync(dir).isDirectory()) continue
        names = fs.readdirSync(dir)
      } catch { continue }
      for (const n of names) if (n.endsWith('.json')) found.push(`community/recipes/${cat}/${n}`)
    }
    return found.sort()
  }

  if (args.repo) {
    const repo = path.resolve(args.repo)
    const base = args.base ? path.resolve(args.base) : null
    const prPaths = listRecipes(repo)
    let changed
    if (args['changed-files']) {
      const raw = fs.readFileSync(args['changed-files'], 'utf8')
      changed = raw.split(raw.includes('\0') ? '\0' : '\n').map(s => s.trim()).filter(Boolean)
    } else {
      changed = [...new Set([...prPaths, ...(base ? listRecipes(base) : [])])]
    }
    let pr = null
    if (args['pr-json']) pr = JSON.parse(fs.readFileSync(args['pr-json'], 'utf8'))
    if (args['pr-event']) {
      const ev = JSON.parse(fs.readFileSync(args['pr-event'], 'utf8')).pull_request
      if (ev) pr = { login: ev.user.login, userId: ev.user.id, association: ev.author_association, body: ev.body || '' }
    }
    const result = checkChange({ readPr: reader(repo), readBase: reader(base), changed, prRecipePaths: prPaths, pr })
    const report = renderReport(result)
    out(report)
    for (const f of result.files) for (const e of f.errors) annotate('error', f.path, e)
    for (const g of result.general) annotate('error', 'community', g)
    if (args.summary) fs.appendFileSync(args.summary, report)
    if (args['report-json']) fs.writeFileSync(args['report-json'], JSON.stringify(result))
    return result.ok ? 0 : 1
  }

  // File mode: node validate.mjs community/recipes/pour-over/x.json ...
  const targets = args._.length ? args._ : listRecipes(process.cwd())
  let failed = 0
  for (const t of targets) {
    const rel = path.relative(process.cwd(), path.resolve(t)).split(path.sep).join('/')
    const bytes = reader(process.cwd())(rel)
    const res = typeof bytes === 'string' ? { errors: [bytes], warnings: [] }
      : bytes === null ? { errors: ['the file does not exist'], warnings: [] } : checkFile(rel, bytes)
    const ids = res.errors.length ? 'FAIL' : 'ok  '
    out(`${ids} ${rel}\n`)
    for (const e of res.errors) { out(`     - ${e}\n`); annotate('error', rel, e) }
    for (const w of res.warnings) out(`     note: ${w}\n`)
    if (res.errors.length) failed++
  }
  out(`${targets.length - failed} of ${targets.length} recipe file(s) valid\n`)
  return failed ? 1 : 0
}

export function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const next = argv[i + 1]
      if (next === undefined || next.startsWith('--')) args[key] = true
      else { args[key] = next; i++ }
    } else args._.push(a)
  }
  return args
}

const isMain = typeof process !== 'undefined' && process.argv[1] &&
  import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href
if (isMain) process.exitCode = await main(process.argv.slice(2))

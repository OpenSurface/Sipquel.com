// Turns a "Submit a recipe" issue (.github/ISSUE_TEMPLATE/submit-recipe.yml)
// into a v1 recipe, or into a list of problems in plain words.
//
// Pure functions only: no network, no file system. The issue body is
// hostile input. It is parsed by fixed rules, never evaluated, and problems
// never quote it back.
import {
  BREWERS, CATEGORIES, IMMERSION_FROM, JsonError, LICENCE, SCHEMA, STEP_KINDS, brewerMethod, canonicalize, checkRecipe,
  isPlainObject, parseStrictJson,
} from './validate.mjs'

export const BODY_MAX = 20000

// Issue forms render each field as "### <label>". The labels here must match
// the form exactly; a test reads the form and checks them.
export const FIELDS = {
  recipe_json: 'Recipe JSON (optional)',
  type: 'Type',
  name: 'Name',
  author: 'Author',
  brewer: 'Brewer',
  dose_g: 'Dose (g)',
  water_or_yield_g: 'Water or espresso yield (g)',
  temp_c: 'Water temperature (°C)',
  time_s: 'Target time (s)',
  finish: 'Finish',
  grind_um: 'Grind',
  grinder: 'Grinder',
  grinder_rpm: 'Grinder speed (rpm)',
  profile: 'Machine profile (espresso)',
  steps: 'Steps',
  description: 'Description',
  consent: 'Licence and rules',
}
export const TYPE_OPTIONS = { Espresso: 'espresso', 'Pour-over': 'pour-over', Immersion: 'immersion' }
export const BREWER_OPTIONS = {
  'Not a brewer (espresso)': null, V60: 'v60', Chemex: 'chemex', 'Kalita Wave': 'kalita', Origami: 'origami',
  April: 'april', 'Stagg [X/XF]': 'stagg', Melitta: 'melitta', AeroPress: 'aeropress', 'French press': 'french-press', Clever: 'clever',
}
export const FINISH_OPTIONS = {
  'Lift or tap the brewer when it drains': 'lift_or_tap', 'Remove the dripper at the target time': 'remove',
  'Lift (immersion brewers)': 'lift', 'When the last step ends': 'after_last_step',
}
export const GRINDER_OPTIONS = { 'Any grinder': null, Motto80: 'motto80' }
export const CONSENTS = [
  'I release this recipe under CC0 1.0 (public domain).',
  'I wrote it, or I describe a public method in my own words and credit it in Author.',
  'There is no advertising, contact details or links in the text.',
]
// Fields that the tools set; a pasted recipe's own values are ignored.
const MANAGED = ['version', 'submittedBy', 'submittedById', 'added']

const LABEL_TO_ID = new Map(Object.entries(FIELDS).map(([id, label]) => [label, id]))

/** Split an issue-form body into { fieldId: text }. Unknown sections are ignored. */
export function parseIssueBody(body) {
  const problems = []
  const fields = Object.create(null)
  if (typeof body !== 'string' || !body.trim()) return { fields, problems: ['the issue is empty; please use the "Submit a recipe" form'] }
  if (new TextEncoder().encode(body).length > BODY_MAX) return { fields, problems: [`the issue text is longer than ${BODY_MAX / 1000} KB`] }
  const text = body.replace(/\r\n?/g, '\n')
  const parts = text.split(/^### /m)
  for (const part of parts.slice(1)) {
    const nl = part.indexOf('\n')
    const label = (nl < 0 ? part : part.slice(0, nl)).trim()
    const value = nl < 0 ? '' : part.slice(nl + 1).trim()
    const id = LABEL_TO_ID.get(label)
    if (!id) continue
    if (id in fields) { problems.push('a form section appears twice; please use the form without editing its headings'); continue }
    fields[id] = value === '_No response_' ? '' : value
  }
  if (!Object.keys(fields).length) problems.push('no form fields were found; please use the "Submit a recipe" form')
  return { fields, problems }
}

export function consentProblems(fields) {
  const v = fields.consent || ''
  const ticked = new Set()
  for (const line of v.split('\n')) {
    const m = /^\s*-\s+\[([ xX])\]\s+(.+?)\s*$/.exec(line)
    if (m && m[1] !== ' ') ticked.add(m[2])
  }
  return CONSENTS.filter(c => !ticked.has(c)).map(c => `please tick "${c}"`)
}

function number(fieldLabel, raw, problems, { required = false } = {}) {
  const s = (raw || '').trim()
  if (!s) { if (required) problems.push(`${fieldLabel}: is required`); return undefined }
  if (!/^\d{1,4}(?:[.,]\d{1,2})?$/.test(s)) { problems.push(`${fieldLabel}: must be a plain number such as 18 or 18.5`); return undefined }
  return Number(s.replace(',', '.'))
}
function wholeNumber(fieldLabel, raw, problems) {
  const s = (raw || '').trim()
  if (!s) return undefined
  if (!/^\d{1,5}$/.test(s)) { problems.push(`${fieldLabel}: must be a whole number`); return undefined }
  return Number(s)
}
function option(fieldLabel, raw, table, problems) {
  const s = (raw || '').trim()
  if (!s) return undefined
  if (!Object.prototype.hasOwnProperty.call(table, s)) { problems.push(`${fieldLabel}: choose one of the listed options`); return undefined }
  return table[s]
}

const KIND_WORDS = new Map([...STEP_KINDS.map(k => [k, k]), ['plunger in', 'plunger_in'], ['lift', 'remove'], ['dilute', 'bypass']])
const STEP_RE = /^(?:(\d{1,3}):([0-5]\d)|(\d{1,5})\s*s?)\s+([a-z_]+(?: in)?)(?:\s+to\s+(\d{1,4}(?:[.,]\d)?)\s*g)?(?:\s+for\s+(\d{1,5})\s*s)?(?:\s*:\s*(.*))?$/i

/**
 * Steps, one per line: "<m:ss> <kind> [to <g> g] [for <s> s] [: text]".
 * Example: "0:00 bloom to 50 g for 10 s: Wet everything".
 */
export function parseSteps(raw, problems) {
  const lines = (raw || '').split('\n').map(l => l.trim().replace(/^(?:[-*]|\d+[.)])\s+/, '')).filter(Boolean)
  if (lines.length > 20) { problems.push('Steps: at most 12 steps'); return { steps: [] } }
  const steps = []
  let bypassGrams
  lines.forEach((line, i) => {
    const L = `Steps, line ${i + 1}`
    if (line.length > 200) { problems.push(`${L}: is too long`); return }
    const m = STEP_RE.exec(line)
    if (!m) { problems.push(`${L}: write it as "0:45 pour to 150 g for 10 s: text"`); return }
    const at = m[3] !== undefined ? Number(m[3]) : Number(m[1]) * 60 + Number(m[2])
    const kind = KIND_WORDS.get(m[4].toLowerCase())
    if (!kind) { problems.push(`${L}: the step kind must be one of ${STEP_KINDS.join(', ')}`); return }
    const step = kind === 'bloom' ? { k: 'pour', bloom: true } : { k: kind }
    step.at = at
    if (m[6] !== undefined) step.dur = Number(m[6])
    if (m[5] !== undefined) {
      const g = Number(m[5].replace(',', '.'))
      if (kind === 'bypass') bypassGrams = g
      else if (step.k === 'pour') step.to = g
      else { problems.push(`${L}: only pour, bloom and bypass steps take "to <grams> g"`); return }
      if (kind === 'bypass') step.to = g
    } else if (step.k === 'pour') { problems.push(`${L}: a pour needs "to <grams> g", the scale reading after it`); return }
    else if (kind === 'bypass') { problems.push(`${L}: a bypass step needs "to <grams> g", the water added after brewing`); return }
    const text = (m[7] || '').trim()
    if (text) step.text = text
    steps.push(step)
  })
  return { steps, bypassGrams }
}

/** A readable, unique-looking id from the recipe's name. */
export function slugify(name, prefix) {
  let s = String(name || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  if (prefix && !s.startsWith(prefix)) s = `${prefix}-${s}`
  if (s.length > 31) s = s.slice(0, 31).replace(/-[^-]*$/, '') || s.slice(0, 31)
  s = s.replace(/-+$/, '')
  if (!s) s = 'recipe'
  else if (s.length < 3) s = `${s}-recipe`
  return s
}

/**
 * Build a recipe (without the managed fields) from parsed form fields.
 * @returns {{recipe: object|null, problems: string[], editBase: {version:number, submittedById:number}|null, nonInteger: Set<string>}}
 */
export function fieldsToRecipe(fields) {
  const problems = []
  let nonInteger = new Set()
  // 1. A pasted recipe wins.
  let pasted = (fields.recipe_json || '').trim()
  if (pasted) {
    pasted = pasted.replace(/^```[a-z]*\n?/i, '').replace(/\n?```$/, '').trim()
    let parsed
    try { parsed = parseStrictJson(pasted, { maxLength: 8000 }) } catch (e) {
      return { recipe: null, problems: [`Recipe JSON: is not valid JSON: ${e instanceof JsonError ? e.message : 'unreadable'}`], editBase: null, nonInteger }
    }
    if (!isPlainObject(parsed.value)) return { recipe: null, problems: ['Recipe JSON: must be one JSON object'], editBase: null, nonInteger }
    const src = parsed.value
    // The website's "Suggest an edit" prefill keeps the published recipe's
    // version and numeric owner id. Only that pair marks an edit; it is read
    // here, before the managed keys are dropped. Anything else (the panel's
    // share QR, a hand-written file) is a new recipe whatever its id says.
    const editBase = Number.isInteger(src.version) && Number.isInteger(src.submittedById) && src.submittedById >= 0
      ? { version: src.version, submittedById: src.submittedById } : null
    const r = Object.create(null)
    for (const [k, v] of Object.entries(src)) if (!MANAGED.includes(k)) r[k] = v
    if (r.schema === undefined) r.schema = SCHEMA
    if (r.licence === undefined) r.licence = LICENCE
    if (!(typeof r.id === 'string' && r.id.length > 0)) r.id = slugify(r.name, typeof r.brewer === 'string' ? r.brewer.split('-')[0] : r.type === 'espresso' ? 'espresso' : '')
    return { recipe: r, problems, editBase, nonInteger: parsed.nonInteger }
  }

  // 2. The structured fields.
  const type = option('Type', fields.type, TYPE_OPTIONS, problems)
  if (!type) { if (!problems.length) problems.push('Type: is required'); return { recipe: null, problems, editBase: null, nonInteger } }
  const name = (fields.name || '').trim(), author = (fields.author || '').trim()
  const r = { schema: SCHEMA, id: '', type, name, author, licence: LICENCE }
  const description = (fields.description || '').trim().replace(/\s*\n\s*/g, ' ')
  if (description) r.description = description
  const dose = number('Dose (g)', fields.dose_g, problems, { required: true })
  const amount = number('Water or espresso yield (g)', fields.water_or_yield_g, problems, { required: true })
  const temp = number('Water temperature (°C)', fields.temp_c, problems, { required: type !== 'espresso' })
  const time = wholeNumber('Target time (s)', fields.time_s, problems)
  const grind = wholeNumber('Grind', fields.grind_um, problems)
  const grinder = option('Grinder', fields.grinder, GRINDER_OPTIONS, problems)
  const rpm = wholeNumber('Grinder speed (rpm)', fields.grinder_rpm, problems)
  const brewer = option('Brewer', fields.brewer, BREWER_OPTIONS, problems)

  if (type === 'espresso') {
    if (brewer) problems.push('Brewer: choose "Not a brewer (espresso)" for espresso')
    Object.assign(r, { dose, yield: amount, seconds: time ?? 0 })
    if (temp !== undefined) r.temp = temp
    const profile = (fields.profile || '').trim()
    if (profile) r.profile = profile
    if (grinder && (grind !== undefined || rpm !== undefined)) {
      r.grind = { grinder }
      if (grind !== undefined) r.grind.gapUm = grind
      if (rpm !== undefined) r.grind.rpm = rpm
    }
    r.id = slugify(name, 'espresso')
  } else {
    if (!brewer) problems.push('Brewer: choose the brewer this recipe is for')
    else {
      const immersion = brewerMethod(brewer) >= IMMERSION_FROM
      if (immersion !== (type === 'immersion')) problems.push(`Type: ${brewer} recipes are ${immersion ? 'Immersion' : 'Pour-over'}`)
    }
    const { steps, bypassGrams } = parseSteps(fields.steps, problems)
    if (!steps.length && !problems.some(p => p.startsWith('Steps'))) problems.push('Steps: add at least one step')
    Object.assign(r, { brewer: brewer || '', dose, water: amount })
    if (bypassGrams !== undefined) r.bypass = bypassGrams
    r.temp = temp
    if (grind !== undefined) {
      r.grind = { um: grind }
      if (grinder) r.grind.grinder = grinder
      if (rpm !== undefined) {
        if (grinder) r.grind.rpm = rpm
        else problems.push('Grinder speed (rpm): choose the grinder the speed is for')
      }
    }
    const mode = option('Finish', fields.finish, FINISH_OPTIONS, problems) || (type === 'immersion' ? 'lift' : 'lift_or_tap')
    r.end = { mode }
    if (time !== undefined) r.end.target = time
    r.steps = steps
    r.id = slugify(name, brewer ? brewer.split('-')[0] : '')
  }
  return { recipe: r, problems, editBase: null, nonInteger }
}

/**
 * Decide what the submission becomes, given the recipes already on main.
 * @param {object} a
 * @param {object} a.recipe recipe from fieldsToRecipe
 * @param {{version:number, submittedById:number}|null} a.editBase set only by the
 *   website's "Suggest an edit" prefill: the version and owner it was copied from
 * @param {Map<string,{category:string, recipe:object}>} a.existing recipes on main by id
 * @param {{login:string, id:number}} a.user the issue author
 * @param {string} a.today YYYY-MM-DD
 * @param {Set<string>} [a.nonInteger]
 */
export function decide({ recipe, editBase = null, existing, user, today, nonInteger }) {
  const r = { ...recipe }
  let kind = 'new', renamed = false
  const problems = []
  const ex = existing.get(r.id)
  // An edit needs the published owner id; a matching id alone is a name clash.
  if (ex && editBase && editBase.submittedById === ex.recipe.submittedById) {
    if (ex.category !== r.type) problems.push('type: a published recipe cannot change its type; submit it as a new recipe without an id')
    if (editBase.version !== ex.recipe.version) problems.push(`version: the recipe has changed since it was copied (it is now version ${ex.recipe.version}); open its page on sipquel.com again and use Suggest an edit`)
    const owner = ex.recipe.submittedById === user.id
    kind = owner ? 'update' : 'suggested-edit'
    r.version = (Number.isInteger(ex.recipe.version) ? ex.recipe.version : 0) + 1
    r.submittedBy = owner ? user.login : ex.recipe.submittedBy
    r.submittedById = ex.recipe.submittedById
    r.added = ex.recipe.added
  } else {
    if (ex) {
      const base = r.id.slice(0, 28).replace(/-+$/, '')
      let n = 2
      while (n < 100 && existing.has(`${base}-${n}`)) n++
      r.id = `${base}-${n}`
      renamed = true
    }
    r.version = 1
    r.submittedBy = user.login
    r.submittedById = user.id
    r.added = today
  }
  const recipeOut = canonicalize(r)
  const check = checkRecipe(recipeOut, { nonInteger })
  problems.push(...check.errors)
  const path = CATEGORIES.includes(recipeOut.type) ? `community/recipes/${recipeOut.type}/${recipeOut.id}.json` : null
  return { kind, renamed, recipe: recipeOut, path, problems, warnings: check.warnings }
}

export { BREWERS }

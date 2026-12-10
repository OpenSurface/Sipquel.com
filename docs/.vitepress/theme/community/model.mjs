// The recipe pages' reading of a community recipe, shared by the browser
// (/recipes/), the recipe's own page (/recipes/<id>) and their charts.
// Nothing is invented: every time, weight and window comes from the recipe.
//
// Step times as the panel reads them: a step without "at" starts when the
// previous one ends. Water: a pour rises to its "to"; the dilute (bypass)
// step adds the recipe's bypass. The finish window is the recipe's own
// end.min/end.max, or, when it gives none, the panel's default of 10 s each
// side (15 s past four minutes).
import { BREWER_LABELS, CATEGORY_LABELS, STEP_LABELS, clock, brewerLabel } from '../../../../community/tools/labels.mjs'

export { BREWER_LABELS, CATEGORY_LABELS, STEP_LABELS, clock, brewerLabel }
// Today's tab order: pour-over first (it has the most recipes), then espresso, then immersion.
export const CAT_ORDER = ['pour-over', 'espresso', 'immersion']
export const trim = n => String(Math.round(n * 10) / 10)
// A like count as people read it: 1,250.
export const count = n => Number(n || 0).toLocaleString('en-GB')
// A range with thin spaces round its en dash: "3:20 – 3:40" reads as a range, not a hyphen.
export const range = (a, b) => `${a}\u2009–\u2009${b}`
export const isWater = k => k === 'pour' || k === 'bloom' || k === 'bypass'
// The studio's step families, and the colour each lane draws them in.
export const family = k => (k === 'pour' ? 'water' : k === 'bloom' ? 'bloom' : k === 'bypass' ? 'dilute'
  : ['swirl', 'stir', 'skim', 'flip'].includes(k) ? 'move' : ['wait', 'steep', 'settle', 'cool'].includes(k) ? 'wait' : 'event')
// The studio's step icons (24 x 24 line), by step key, plus the page's own.
export const ICON = {
  pour: 'M12 3.5c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-10z',
  bloom: 'M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zM12 3.5v2.8M12 17.7v2.8M3.5 12h2.8M17.7 12h2.8M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2',
  wait: 'M7 3.5h10M7 20.5h10M8 3.5v2.5l4 6-4 6v2.5M16 3.5v2.5l-4 6 4 6v2.5',
  swirl: 'M12 12a1.6 1.6 0 1 1 1.6 1.6A3.8 3.8 0 1 1 9.8 9.8 6 6 0 1 1 6 16',
  stir: 'M5 19.5l8.5-8.5M13.2 5.6c1.8-1.8 4.4-1.6 5.6-.4s1.4 3.8-.4 5.6-4 1.6-5 .6-2-4 -.2-5.8z',
  steep: 'M12 7.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM12 11v3.2l2.2 1.6M10 3.5h4',
  press: 'M5 4h14M12 4v11M8 11l4 4 4-4M5 20h14',
  remove: 'M12 19V6M7.5 10.5L12 6l4.5 4.5M5 20.5h14',
  bypass: 'M10 4c2.6 3.6 4.6 6 4.6 8.6a4.6 4.6 0 0 1-9.2 0C5.4 10 7.4 7.6 10 4zM18.5 13.5v6M15.5 16.5h6',
  plunger_in: 'M6 4h12M12 4v8.5M7 12.5h10M7.5 16h9M8.5 19.5h7',
  cap: 'M5 9.5h14M7 9.5v3.5a5 5 0 0 0 10 0V9.5M10 5.5h4',
  skim: 'M4 8.5c2-2 4 2 6 0s4 2 6 0 2.6-1 4 0M6 13.5h12l-2 5.5H8z',
  settle: 'M5 7.5h14M7 11.5h10M9 15.5h6M11 19.5h2',
  flip: 'M7 7.5h10l-3-3M17 16.5H7l3 3M17 7.5V11M7 16.5V13',
  cool: 'M12 3.5v17M4.6 7.8l14.8 8.4M4.6 16.2l14.8-8.4M9.5 4.5L12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2',
  play: 'M7 4.8v14.4L19 12z', pause: 'M7.5 5v14M16.5 5v14',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  heart: 'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z',
  studio: 'M3 17c3 0 4-10 7-10s4 7 6 7 3-3 5-3', dl: 'M12 4v11M7 10.5l5 5 5-5M5 20h14',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4', flag: 'M5 21V4M5 4h11l-2 4 2 4H5', chevl: 'M15 6l-6 6 6 6', chev: 'M9 6l6 6-6 6',
  expand: 'M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7', filter: 'M4 6h16M7 12h10M10 18h4', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14',
  therm: 'M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 10v6',
  clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', cup: 'M5 8h12v5a6 6 0 0 1-12 0zM17 9.5h1.5a2.5 2.5 0 0 1 0 5H16.5M8 3.5v2M11 3.5v2M14 3.5v2',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', compare: 'M3 7h18M3 12h12M3 17h15',
  code: 'M8.5 7l-5 5 5 5M15.5 7l5 5-5 5', share: 'M6.5 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8.7 10.8l6.6-3.6M8.7 13.2l6.6 3.6',
}
export const iconFor = k => ICON[k] || ICON.pour

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const longDate = d => { const [y, m, dd] = String(d).split('-').map(Number); return m ? `${dd} ${MONTHS[m - 1]} ${y}` : String(d) }

export const brewerKey = b => (typeof b === 'string' ? Object.keys(BREWER_LABELS).find(k => b.startsWith(k)) || null : null)
// "v60-02-plastic" -> "V60 02 plastic": the model the recipe names.
export function brewerModel(b) {
  const k = brewerKey(b)
  if (!k) return typeof b === 'string' ? b : ''
  const rest = b.slice(k.length).replace(/^-/, '').split('-').map(w => (w.length === 1 ? w.toUpperCase() : w)).join(' ')
  return rest && rest !== 'press' ? `${BREWER_LABELS[k]} ${rest}` : BREWER_LABELS[k]
}

/** The recipe read as the panel runs it. */
export function model(r) {
  if (r.type === 'espresso') {
    const tol = r.toleranceSeconds ?? 2
    return { espresso: true, dose: r.dose, yield: r.yield, temp: r.temp, s: r.seconds || 0, tol, total: r.yield, end: r.seconds || 0, steps: [] }
  }
  let cursor = 0, level = 0
  const steps = (r.steps || []).map((s, i) => {
    const at = Number.isInteger(s.at) ? s.at : cursor
    const dur = s.dur || 0
    cursor = at + dur
    const k = s.k === 'pour' && s.bloom ? 'bloom' : s.k
    const from = level
    if (s.k === 'pour' && typeof s.to === 'number') level = s.to
    if (s.k === 'bypass') level += r.bypass || s.to || 0
    return { n: i + 1, k, at, dur, from, to: isWater(k) ? level : undefined, add: isWater(k) ? level - from : 0, text: s.text || '' }
  })
  const e = r.end || {}
  const target = e.target ?? e.at ?? 0
  let min = e.min ?? target, max = e.max ?? target
  if (target && e.min === undefined && e.max === undefined) { const spread = target > 240 ? 15 : 10; min = Math.max(0, target - spread); max = target + spread }
  const after = e.mode === 'after_last_step'
  const finish = after ? cursor : target
  const total = (r.water || level) + (r.bypass || 0)
  return { espresso: false, steps, total, target, min, max, after, mode: e.mode || '', finish, last: cursor, end: Math.max(cursor, max || 0, target || 0) }
}

/** Short values for rows and cards (labels.mjs summary, with the bypass and end mode read as above). */
export function short(r, m = model(r)) {
  if (r.type === 'espresso') return { amounts: `${trim(r.dose)} g → ${trim(r.yield)} g`, ratio: `1:${trim(r.yield / r.dose)}`, time: r.seconds ? `${trim(r.seconds)} s` : 'No target' }
  return { amounts: `${trim(r.dose)} g → ${trim(m.total)} g`, ratio: `1:${trim(m.total / r.dose)}`, time: m.finish ? clock(m.finish) : 'Last step' }
}

/** Water in the brewer at time t. */
export function waterAt(m, t) {
  let g = 0
  for (const s of m.steps) {
    if (!isWater(s.k)) continue
    if (t >= s.at + s.dur) g = s.to
    else { if (t > s.at) g = s.from + (s.to - s.from) * (s.dur ? (t - s.at) / s.dur : 1); break }
  }
  return g
}
/** The step running (or last started) at time t. */
export const stepAt = (m, t) => { let cur = null; for (const s of m.steps) if (s.at <= t) cur = s; return cur }
// A length of time, never in the m:ss of a clock time: "10 s", "1 min 35 s", "2 min".
export const span = n => { const t = Math.round(n); if (t < 60) return `${t}\u00a0s`; const m = Math.floor(t / 60), r = t % 60; return r ? `${m}\u00a0min ${r}\u00a0s` : `${m}\u00a0min` }
// What a step does beyond its name. The amount it adds sits beside the name
// ("Pour +60 g"), so a dilute, which only adds, says nothing more here.
export const stepWhat = s => (isWater(s.k)
  ? (s.k === 'bypass' ? '' : `to ${trim(s.to)}\u00a0g${s.dur ? ` in ${span(s.dur)}` : ''}`)
  : (s.dur ? `for ${span(s.dur)}` : ''))
// A recipe's own words with each number kept on the line of its unit:
// "add 120 g" never breaks before its "g".
export const nb = t => String(t || '').replace(/(\d)[ \t]+(?=(?:g|s|ml|min|rpm|µm|°C|°|%)(?![\p{L}\d]))/gu, '$1\u00a0')
export const stepLabel = s => STEP_LABELS[s.k] || s.k

/** One entry per catalogue item, with what the pages show and filter on. */
export function enrich(item) {
  const r = item.recipe, m = model(r)
  return {
    ...item, r, m, s: short(r, m),
    ratio: (r.type === 'espresso' ? r.yield : m.total) / r.dose,
    time: r.type === 'espresso' ? (r.seconds || 0) : (m.finish || m.last),
    brewer: r.type === 'espresso' ? 'espresso' : brewerKey(r.brewer),
  }
}

// The recipe studio (/studio/, a static page outside the VitePress router,
// hence target="_self") opens pour-over and immersion recipes as a draft
// copy; it does not edit espresso recipes.
// How a brew ends (end.mode), as the timeline's Finish lane and the facts name it.
// One name per ending, the panel's step name for it: a recipe that ends on its
// "Lift" step says Lift in the steps, the Moves lane, the Finish lane and Ends.
export const END_WHAT = { lift_or_tap: 'Lift or tap', remove: 'Lift', lift: 'Lift', after_last_step: 'After the last step' }
// How the panel knows the brew has ended, in the studio's words for the brewer.
const LIFT = { aeropress: 'when the AeroPress is lifted off', french: 'when the press is lifted to pour', clever: 'when the Clever is lifted to drain' }
export const endWords = (mode, brewer) => ({ lift_or_tap: 'when lifted off, or on a tap', remove: 'when the dripper is lifted off', after_last_step: 'when the last step ends' }[mode]
  || (mode === 'lift' ? LIFT[brewerKey(brewer)] || 'when the brewer is lifted off' : ''))

export const studioUrl = it => (it.category === 'pour-over' || it.category === 'immersion' ? `/studio/#/new?c=${it.category}/${it.id}` : '')
export const jsonUrl = it => `/community/v1/r/${it.id}.json`
export const pageUrl = it => `/recipes/${it.id}`

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import Panel from './Panel.vue'
import { mountShot, SHOT, type ShotView } from './shot'
import { screenUrl } from './asset'
import { INSTALLER, RELEASED, RELEASE_NOTE } from './site'

// The landing hero and its scroll story.
//
// Wide windows: the words on the left, the panel on the right in the Night
// theme on a dark stage, flat and at most its own 1024 pixels wide. The
// 07:42 sample shot plays from pre-infusion to 36.0 g and ends on Shot
// complete; it plays twice at most and rests there. Scrolling wipes the
// stage from Night to Day with one hard edge rising from below: under it the
// words become chapter 01 and the screen becomes Day Home. The page then
// moves through six chapters in the same left column. In each, a card of the
// screen (a real card of the firmware's layout) is lifted forward and a label
// sits under the glass; the panel itself holds one place.
//
// Phones: two close-ups of the shot screen in Night, the cup weight and the
// chart, with the same sequence. Phones, tablets, short windows and reduced
// motion read the chapters as a stacked list. CSS decides with the same media
// query as PINNED, so nothing jumps when the script runs.
//
// Every screen is the panel's own capture; on the live shot screen the moving
// values are redrawn from the fixture's samples by the firmware's rules (see
// shot.ts). Scroll drives transforms and opacity only.

// Every capture's URL carries its content hash (asset.ts), so a recapture
// under the same name never shows from an old cache.
const shot = (id: string) => screenUrl(id)
const PINNED = '(min-width: 1180px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
const PHONE = '(max-width: 699px)'

type Cap = { n: string; label: string; title: string; text: string }
const caps: Cap[] = [
  { n: '01', label: 'Home', title: 'Home',
    text: 'The coffee in the hopper and its rest window, the recipe’s dose, yield, ratio and time, and your scale, grinder and machine with their state. One blue button for the next step: Start brew.' },
  { n: '02', label: 'Dose', title: 'Dose, grind, ready',
    text: 'The dose locks in when the scale is still. Each grind is recorded from the Motto80: collar, burr and feeder speed, grind time. When the boiler is at its target the panel says Ready to pull, and you start the shot on the machine.' },
  { n: '03', label: 'Shot', title: 'The shot, live',
    text: 'The cup weight in 120-pixel numerals. Pressure, pump flow and cup weight, redrawn as each machine reading arrives, against the machine’s pressure target, your best-rated shot of this coffee, the stop weight and the recipe’s time window.' },
  { n: '04', label: 'Saved', title: 'Saved when the shot ends',
    text: 'Ratio, time, first drip, peak pressure, the grind used and the full curve. Rate it, pull it again or keep it as a recipe. A shot under 5 s is not filed in the journal.' },
  { n: '05', label: 'Pour-over', title: 'Pour-over, step by step',
    text: 'Each pour has a target weight and time. Your scale fills it in live, and the finished brew is drawn over the plan.' },
  { n: '06', label: 'Journal', title: 'Journal',
    text: 'Every brew is saved with its numbers, rating and curve. Insights sums up a week, a month, a year or all of it; Compare lays one shot over another.' },
]

// Spotlights: whole cards of the capture, as the firmware lays them out (x,
// y, w, h in the panel's 1024 x 600 pixels, measured from the captures), lit
// while the chapter's progress is between from and to. A spot with img lifts
// its cards forward; without one (the live shot) only the label shows.
// hold: the spot stays lit to the end of the tour, because its card runs on
// below the box in the capture (compare's notes card ends in a half-drawn
// line under the dock): the box is the crop, as on How it works.
type Spot = { from: number; to: number; r: number[][]; label: string; img?: string; hold?: boolean }
type Chapter = { cap: number; span: number; spots: Spot[]; dark?: boolean }
const CH: Chapter[] = [
  { cap: 0, span: 0.75, spots: [
    { from: 0.12, to: 0.5, r: [[22, 418, 111, 94], [141, 418, 111, 94], [260, 418, 111, 94]], label: 'Scale, grinder and machine, live', img: 'home' },
    { from: 0.54, to: 1, r: [[414, 76, 588, 270]], label: 'The recipe and the next step', img: 'home' }] },
  { cap: 1, span: 0.8, spots: [
    { from: 0.1, to: 0.46, r: [[452, 72, 548, 180]], label: 'Locks in when the scale is still', img: 'dose' },
    { from: 0.58, to: 1, r: [[24, 72, 404, 452]], label: 'At temperature: you start the shot', img: 'ready' }] },
  { cap: 2, span: 1.15, spots: [
    { from: 0.2, to: 0.46, r: [[24, 72, 404, 450]], label: 'Cup weight, first drip and the finish it expects' },
    { from: 0.5, to: 0.76, r: [[452, 72, 548, 380]], label: 'Against the machine’s targets and your best shot' },
    { from: 0.8, to: 1, r: [[456, 462, 226, 66]], label: 'Estimated finish against the 30.0 ± 2.0 s aim' }] },
  { cap: 3, span: 0.65, spots: [
    { from: 0.18, to: 0.56, r: [[24, 72, 404, 452]], label: 'Rated with a tap, saved with its numbers', img: 'shot-done' },
    { from: 0.6, to: 1, r: [[452, 72, 548, 380]], label: 'The whole curve, with boiler and weight flow', img: 'shot-done' }] },
  { cap: 4, span: 0.85, spots: [
    { from: 0.1, to: 0.44, r: [[48, 307, 344, 111]], label: 'The pour you are on, with its target', img: 'pour' },
    { from: 0.58, to: 1, r: [[433, 194, 567, 258]], label: 'This brew against the plan', img: 'pour-done' }] },
  { cap: 5, span: 0.7, spots: [
    { from: 0.08, to: 0.44, r: [[680, 120, 314, 152]], label: 'Shot times against the aim window', img: 'insights' },
    { from: 0.5, to: 1, r: [[664, 72, 336, 436]], label: 'Two shots, side by side', img: 'compare', hold: true }] },
]
const T = 0.9 // hero to the story, in window heights; --lp-len in the CSS follows it
const spots = CH.flatMap((c, ch) => c.spots.map((s) => ({ ...s, ch })))
// One lifted card per rectangle, all lit with their spot.
const cards = spots.flatMap((o, i) => o.r.map((r) => ({ i, r, img: o.img })))
// A lit card is lifted: the same pixels of the same capture, a little forward.
const spotStyle = (r: number[], img?: string) => ({ left: (r[0] / 1024) * 100 + '%', top: (r[1] / 600) * 100 + '%', width: (r[2] / 1024) * 100 + '%', height: (r[3] / 600) * 100 + '%',
  ...(img ? { '--bg': `url(${shot(img)})`, '--bs': `${(1024 / r[2]) * 100}% auto`,
    '--bp': `${r[2] < 1024 ? (r[0] / (1024 - r[2])) * 100 : 0}% ${r[3] < 600 ? (r[1] / (600 - r[3])) * 100 : 0}%` } : {}) })
// The label sits under the glass, centred under its cards, kept inside the panel's width.
const labelLeft = (rs: number[][]) => {
  const x0 = Math.min(...rs.map((r) => r[0])), x1 = Math.max(...rs.map((r) => r[0] + r[2]))
  return Math.min(80, Math.max(20, ((x0 + x1) / 2 / 1024) * 100)) + '%'
}

const lateScreens = [
  { id: 'home', alt: 'Home: Kenya Gatomboya AA at its peak, the House espresso at 18.0 g in and 36.0 g out in 30 s, scale, grinder and machine connected, and Start brew.' },
  { id: 'dose', alt: 'Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag.' },
  { id: 'ready', alt: 'Ready to pull: the boiler at its 93.0 °C target, the held dose of 18.0 g and a grind time of 9.8 s, and the line Start with the machine’s switch.' },
  { id: 'shot-done', alt: 'Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, saved and rated four stars.' },
  { id: 'pour', alt: 'A guided Better 1-Cup at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g with 0:03 left, at a steady 5.0 g/s, on pace against the plan.' },
  { id: 'pour-done', alt: 'Brew complete in 3:01: 250 g of water, all of the planned 250 g, at 1:16.7, each pour against the plan, saved and rated five stars.' },
  { id: 'insights', alt: 'Journal Insights for 14 to 20 November: 9 brews, an average rating of 4.4, shot times with a spread of ± 1.4 s, 7 of 9 inside the 28 to 32 s window, saved time against grind for Kenya Gatomboya AA, the brew mix and the best-rated brews.' },
  { id: 'compare', alt: 'Two shots compared, today 07:42 against 06:42, this coffee’s best: their pressure and yield curves on one chart each, and a table of dose, yield, ratio, time, first drip, peak, grind and rating with the differences.' },
]
// The stacked story (phones, tablets, reduced motion): each row is a close-up
// window on its screen, with the whole screen one tap away.
const still = [
  { id: 'home', cap: 0, crop: '412,14,588,340' },
  { id: 'ready', cap: 1, crop: '14,62,424,468' },
  { id: 'shot', cap: 2, crop: '14,62,424,468', alt: 'A live shot at 15.0 s: 11.5 g of 36.0 g, 9.0 bar, first drip at 7.3 s and on pace, with the extraction chart against the stop weight and the aim window.' },
  { id: 'shot-done', cap: 3, crop: '14,62,424,468' },
  { id: 'pour', cap: 4, crop: '14,62,424,468' },
  { id: 'insights', cap: 5, crop: '670,110,334,424' },
]
const altOf = (s: { id: string; alt?: string }) => s.alt || lateScreens.find((x) => x.id === s.id)!.alt
// The phone hero's two close-ups of the live screen: the cup weight, then the chart.
const closeups = [
  { k: 'w', r: [24, 72, 404, 260] },
  { k: 'c', r: [452, 72, 548, 380] },
]
const cropVars = (r: number[]) => ({ '--x': r[0], '--y': r[1], '--w': r[2], '--h': r[3] })

// The line under the glass says what the panel shows at that moment.
const chips = {
  live: 'The panel’s shot screen in the Night theme, replaying a sample shot by the firmware’s rules',
  done: 'Shot complete: the same shot, saved to the journal',
  still: 'Shot complete: a sample shot on the panel in the Night theme, saved to the journal',
}
const root = ref<HTMLElement | null>(null)
const exitEl = ref<HTMLElement | null>(null)
// The hero stage is dark; the navigation bar follows it.
const navDark = (on: boolean) => document.documentElement.classList.toggle('sq-nav-dark', on)
let navRaf = 0
const onScrollNav = () => {
  if (pinned || navRaf) return
  navRaf = requestAnimationFrame(() => { navRaf = 0; const b = stage.value?.getBoundingClientRect(); navDark(!!b && b.bottom > 64) })
}
// The panel turns in only once its capture is decoded, so the turn never
// plays on an empty slab; the screen is painted from the first frame.
const go = ref(false)
function goWhenDecoded() {
  const img = liveImg.value
  const done = () => { go.value = true }
  const t = window.setTimeout(done, 1500)
  if (!img) return done()
  const p = img.decode ? img.decode() : Promise.resolve()
  p.catch(() => {}).then(() => { clearTimeout(t); done() })
}
const stage = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const heroText = ref<HTMLElement | null>(null)
const shadow = ref<HTMLElement | null>(null)
const caps$ = ref<HTMLElement | null>(null)
const fillBar = ref<HTMLElement | null>(null)
const svg = ref<SVGSVGElement | null>(null)
const cvs = ref<HTMLCanvasElement | null>(null)
const nSvg = ref<SVGSVGElement | null>(null)
const nCvs = ref<HTMLCanvasElement | null>(null)
const tap = ref<HTMLElement | null>(null)
const chip = ref<HTMLElement | null>(null)
const mobSvg = ref<SVGSVGElement[]>([])
const mobCvs = ref<HTMLCanvasElement[]>([])

// The Night layer over the Day screens: the shot as it starts (the panel's
// own frame at 6.0 s, the first paint), the replay, or Shot complete.
const night = ref<'start' | 'live' | 'done'>('start')
const chipText = computed(() => chips[night.value === 'done' ? 'done' : 'live'])
const nightOk = ref(false) // the blank Night frame the replay draws on has arrived
const screen = ref('home')
const cap = ref(-1)
const dark = ref(false)
const ready = ref(false)
const whole = ref(false)
const liveOk = ref(false)
const liveImg = ref<HTMLImageElement | null>(null)
const lit = ref(-1) // the spotlight on, by index in spots
const want = reactive<Record<string, boolean>>({})
const loaded = reactive<Record<string, boolean>>({})

let views: ShotView[] = []
let nView: ShotView | null = null
let raf = 0, timer = 0, visible = true, reduced = false, pinned = false, phone = false
let mq: MediaQueryList | null = null, mqPhone: MediaQueryList | null = null
let L = { vh: 0, stick: 0, W: 0, H: 0, cx: 0, cy: 0, sw: 0, sh: 0, hb: 0, ct: 0, cb: 0, pt: 0, pb: 0 }
let eNow = 0, tShot = 0
let last = 0, heroT = 0, lastTapKey = ''

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// The replay starts at 6.0 s, in pre-infusion with nothing in the cup: the
// frame the page paints first is the panel's own capture of that second.
// From the first drip the pace pill reads "Running slow" until the flow
// settles at about 14 s, then "On pace" to the end, as the firmware shows
// this sample shot. It runs in real time. The story's live chapter starts at
// 14 s.
const START = 6
const STORY = 14
tShot = STORY
const smooth = (x: number) => x * x * (3 - 2 * x)
const need = (...ids: string[]) => { for (const id of ids) want[id] = true }
// Switch to a capture only once it has arrived; until then the panel keeps
// what it shows.
const show = (id: string) => { if (loaded[id]) screen.value = id; else need(id) }
const render = (t: number) => { for (const v of views) v.render(t) }

function clearInline() {
  for (const el of [panel.value, heroText.value, caps$.value, shadow.value, chip.value, stage.value, exitEl.value]) el?.removeAttribute('style')
}

function density() {
  const dpr = window.devicePixelRatio || 1
  if (phone && !whole.value) {
    // Each close-up shows a part of the screen larger than the whole would be.
    const el = root.value?.querySelector<HTMLElement>('.lp-mob-win')
    const k = el ? (el.clientWidth / 548) * dpr : dpr
    views.forEach((v) => v.density(k))
  } else {
    const k = ((panel.value?.clientWidth || 600) * dpr) / 1024
    views.forEach((v) => v.density(k)); nView?.density(k)
  }
}

function layout() {
  density()
  if (!pinned) { clearInline(); return }
  const st = stage.value!, p = panel.value!
  const scr = p.querySelector<HTMLElement>('.lp-screen')!
  L = { vh: st.clientHeight, stick: parseFloat(getComputedStyle(st).top) || 0, W: p.offsetWidth, H: p.offsetHeight, cx: p.offsetLeft, cy: p.offsetTop,
    sw: scr.offsetWidth, sh: scr.offsetHeight, hb: 0, ct: 0, cb: 0, pt: 0, pb: 0 }
  // Flat and on whole pixels, so the capture is never resampled by a transform.
  p.style.transform = `translate(${-Math.round(L.W / 2)}px,${-Math.round(L.H / 2)}px)`
  // The panel's own box (its contents may still be turning in).
  const b = p.getBoundingClientRect()
  const fx = b.left - Math.round(b.left), fy = b.top - Math.round(b.top)
  if (fx || fy) p.style.transform = `translate(${(-Math.round(L.W / 2) - fx).toFixed(2)}px,${(-Math.round(L.H / 2) - fy).toFixed(2)}px)`
  const h = heroText.value!, cs = caps$.value!
  L.hb = h.offsetTop + h.offsetHeight
  L.ct = cs.offsetTop; L.cb = cs.offsetTop + cs.offsetHeight
  // The floor shadow under the panel's box (its left/top are the centre).
  const s = shadow.value!
  s.style.width = L.W * 0.8 + 'px'; s.style.left = L.cx - L.W * 0.4 + 'px'; s.style.top = L.cy + L.H / 2 - 18 + 'px'
  // The note sits under the glass, outside the turned panel, so it stays flat text.
  const c = chip.value!
  c.style.left = L.cx + 'px'; c.style.top = L.cy + L.H / 2 + 26 + 'px'
  L.pt = L.cy + L.H / 2 + 26; L.pb = L.pt + c.offsetHeight
}

// The scroll from the hero into the story: one hard, level edge rises from
// the bottom of the stage to the top. Above it everything is Night (the dark
// stage, the shot screen, the hero's words); below it everything is Day (the
// light page, Day Home, chapter 01). Each layer is cut by the same line, so
// nothing fades and the left column is never empty.
const wipeOn = ref(false)
function pose(e: number) {
  const wp = smooth(clamp((e - 0.18) / 0.6))
  const st = stage.value!
  st.style.setProperty('--dk', (1 - wp).toFixed(3))
  wipeOn.value = wp > 0 && wp < 1
  // The edge's height above the stage's bottom, from just under it to just over the top.
  const line = L.vh + 1 - wp * (L.vh + 2)
  st.style.setProperty('--lb', (L.vh - line).toFixed(1) + 'px')
  // The same line in each layer's own box, from its bottom edge.
  st.style.setProperty('--sm', (L.cy + L.sh / 2 - line).toFixed(1) + 'px')
  st.style.setProperty('--hm', (L.hb - line).toFixed(1) + 'px')
  st.style.setProperty('--cm', (L.cb - line).toFixed(1) + 'px')
  st.style.setProperty('--pm', (L.pb - line).toFixed(1) + 'px')
  // Words wholly under the Day edge leave the tab order.
  heroText.value!.style.visibility = line < 0 ? 'hidden' : ''
  chip.value!.style.visibility = line < L.pt ? 'hidden' : ''
  return 1 - wp
}

function tapAt(x: number, y: number, key: string) {
  if (lastTapKey === key) return
  lastTapKey = key
  const el = tap.value!
  el.style.left = (x / 1024) * 100 + '%'
  el.style.top = (y / 600) * 100 + '%'
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go')
}

// The hero sequence, the same on every screen: the shot from 6.0 s in real
// time to its end at 36.0 g, held there a moment, then Shot complete. It
// plays twice, then rests on Shot complete; the button by the note pauses
// the shot where it is, and once it rests, plays it once more.
const FIRST = 0.6, RUN = SHOT.end - START, HOLD = 1.4, REST = 5, CYCLE = RUN + HOLD + REST, ROUNDS = 2
const paused = ref(false)
const finished = ref(false)
const pauseLabel = computed(() => (finished.value ? 'Play the sample shot again' : paused.value ? 'Play the sample shot' : 'Pause the sample shot'))
function togglePause() {
  if (finished.value) { finished.value = false; paused.value = false; heroT = FIRST + (ROUNDS - 1) * CYCLE }
  else paused.value = !paused.value
  kick()
}
function hero(dt: number) {
  // The clock waits for the replay's blank frame and for the panel to turn in.
  if (!paused.value && nightOk.value && go.value) heroT += dt
  const end = FIRST + ROUNDS * CYCLE - 0.01
  if (heroT >= end) { heroT = end; finished.value = true; paused.value = true }
  let st: 'start' | 'live' | 'done' = 'start', t = START
  if (heroT >= FIRST) {
    const u = (heroT - FIRST) % CYCLE
    if (u < RUN + HOLD) { st = 'live'; t = Math.min(SHOT.end, START + u) }
    else { st = 'done'; t = SHOT.end }
  }
  need('shot-done-night')
  // Shot complete only once its capture is in; until then the shot holds its end.
  if (st === 'done' && !loaded['shot-done-night']) st = 'live'
  night.value = st
  hT = t
  if (phone && !whole.value) render(t)
  else nView?.render(t)
}
let hT = START // the second the hero shows

function story(s: number) {
  let i = 0, acc = 0
  while (i < CH.length - 1 && s >= acc + CH[i].span) acc += CH[i++].span
  const l = clamp((s - acc) / CH[i].span)
  cap.value = CH[i].cap
  dark.value = !!CH[i].dark
  if (i === 0) { show('home'); if (l > 0.62) tapAt(894, 304, 'story-brew'); else lastTapKey = '' }
  else if (i === 1) show(l < 0.52 ? 'dose' : 'ready')
  else if (i === 2) {
    const target = STORY + clamp((l - 0.05) / 0.8) * (SHOT.end - STORY)
    tShot += (target - tShot) * 0.2
    if (Math.abs(target - tShot) < 0.02) tShot = target
    show('shot'); render(tShot)
  } else if (i === 3) { show('shot-done'); if (l > 0.3) tapAt(217, 382, 'story-star') }
  else if (i === 4) show(l < 0.52 ? 'pour' : 'pour-done')
  else show(l < 0.5 ? 'insights' : 'compare')
  if (i !== 3 && i !== 0) lastTapKey = ''
  // A spotlight only on the screen it was chosen for.
  const total = CH.reduce((a, c) => a + c.span, 0)
  const on = spots.findIndex((o) => o.ch === i && l >= o.from && l <= o.to)
  lit.value = s > total - 0.04 && !spots[on]?.hold ? -1 : on
  need('home', 'dose', 'ready', 'shot', 'shot-done')
  if (s > 0.8) need('pour', 'pour-done', 'insights', 'compare')
  fillBar.value!.style.transform = `scaleX(${clamp(s / total).toFixed(4)})`
}

// Pinned, the scroll pose needs every display frame. Otherwise the shot only
// changes four times a second, so the loop wakes four times a second.
function frame(now: number) {
  raf = 0; timer = 0
  if (!visible) { last = 0; return }
  const dt = last ? Math.min(pinned ? 0.1 : 0.4, (now - last) / 1000) : 0
  last = now
  if (pinned) {
    const r = root.value!.getBoundingClientRect()
    const y = L.stick - r.top, vh = L.vh
    const eT = smooth(clamp(y / (T * vh)))
    eNow += (eT - eNow) * 0.2
    if (Math.abs(eT - eNow) < 0.0005) eNow = eT
    const dk = pose(eNow)
    const s = (y - T * vh) / vh
    if (s < -T * 0.25) {
      // The hero: the Night layer over Day Home, which the rising edge uncovers.
      // Scrolling holds the shot where it is.
      hero(eNow > 0.02 ? 0 : dt); cap.value = -1; dark.value = false; lit.value = -1
      show('home')
      fillBar.value!.style.transform = 'scaleX(0)'
    } else { tShot = Math.max(STORY, tShot); story(Math.max(0, s)) }
    // As the story ends the stage stays where it is and fades, and the next
    // band slides up over it (the section clips the stage at its own end),
    // so no half panel ever sits under the navigation bar.
    const off = Math.max(0, L.stick + vh - r.bottom), out = clamp(off / (0.6 * vh))
    if (off > 0) {
      stage.value!.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`
      caps$.value!.style.opacity = String(1 - out); caps$.value!.style.transform = `translate3d(0,${(-24 * out).toFixed(1)}px,0)`
      exitEl.value!.style.opacity = String(1 - out)
    } else if (stage.value!.style.transform) { stage.value!.style.transform = ''; caps$.value!.style.opacity = ''; caps$.value!.style.transform = ''; exitEl.value!.style.opacity = '' }
    navDark(r.bottom > L.stick + 40 && (dark.value || dk > 0.08))
    raf = requestAnimationFrame(frame)
  } else {
    hero(dt)
    timer = window.setTimeout(() => frame(performance.now()), 250)
  }
}
function kick() { if (!raf && !timer && visible && !reduced) raf = requestAnimationFrame(frame) }

function goTo(ch: number) {
  if (!pinned) { document.getElementById('lp-still-' + ch)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); return }
  const vh = L.vh, base = root.value!.getBoundingClientRect().top + window.scrollY - L.stick
  let acc = 0
  for (let i = 0; i < ch; i++) acc += CH[i].span
  window.scrollTo({ top: base + (T + acc + CH[ch].span * 0.32) * vh, behavior: 'smooth' })
}

let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null
let inView = true
const onVis = () => { visible = !document.hidden && inView; kick() }
function mountViews() {
  views = []; nView = null
  if (phone && !whole.value) mobSvg.value.forEach((s, i) => views.push(mountShot(s, mobCvs.value[i], 'night')))
  else {
    if (svg.value && cvs.value) views.push(mountShot(svg.value, cvs.value))
    if (nSvg.value && nCvs.value) nView = mountShot(nSvg.value, nCvs.value, 'night')
  }
  density()
}
const onMode = () => {
  pinned = !!mq?.matches; phone = !!mqPhone?.matches
  night.value = 'start'; cap.value = -1; dark.value = false; heroT = 0; paused.value = false; finished.value = false; lit.value = -1
  onScrollNav()
  cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0
  mountViews(); layout(); if (pinned) pose(0); else stage.value?.style.removeProperty('--dk'); kick()
}
function toggleWhole() { whole.value = !whole.value; requestAnimationFrame(() => { mountViews(); hero(0); layout() }) }

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ready.value = true
  if (liveImg.value?.complete && liveImg.value.naturalWidth) liveOk.value = true
  window.addEventListener('scroll', onScrollNav, { passive: true })
  onScrollNav()
  if (reduced) { go.value = true; return } // the <picture> already shows the finished shot, a real capture; nothing moves
  goWhenDecoded()
  mq = window.matchMedia(PINNED); mqPhone = window.matchMedia(PHONE)
  pinned = mq.matches; phone = mqPhone.matches
  mountViews()
  layout()
  hero(0)
  if (pinned) pose(0)
  // The replay's blank frame and the screens the story opens on load once
  // the first screen is painted.
  const idle = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 600))
  idle(() => { want['n-blank'] = true; if (pinned) need('shot', 'shot-done', 'home') })
  // Fonts settle the numeral widths; draw again once they are in.
  const F = "'Hanken Grotesk'"
  Promise.all(['300 128px', '400 15px', '500 17px', '600 18px'].map((f) => document.fonts?.load(`${f} ${F}`, '0123456789.g')))
    .catch(() => {}).then(() => { views.forEach((v) => v.redraw()); nView?.redraw(); layout() })
  io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; visible = inView && !document.hidden; if (!inView) navDark(false); kick() })
  io.observe(root.value!)
  ro = new ResizeObserver(() => { layout(); kick() })
  ro.observe(stage.value!)
  mq.addEventListener('change', onMode)
  mqPhone.addEventListener('change', onMode)
  document.addEventListener('visibilitychange', onVis)
  kick()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); clearTimeout(timer); io?.disconnect(); ro?.disconnect()
  mq?.removeEventListener('change', onMode); mqPhone?.removeEventListener('change', onMode)
  window.removeEventListener('scroll', onScrollNav)
  cancelAnimationFrame(navRaf)
  document.removeEventListener('visibilitychange', onVis)
  document.documentElement.classList.remove('sq-nav-dark')
})
</script>

<template>
  <section ref="root" class="lp" :class="{ 'lp-ready': ready, 'lp-go': go }" aria-label="Sipquel">
    <div ref="stage" class="lp-stage is-hero" :class="{ 'is-story': cap >= 0, 'is-wipe': wipeOn && cap < 0, 'is-dark': dark, 'is-whole': whole, 'is-lit': lit >= 0 }">
      <div class="lp-bg" aria-hidden="true"><span class="lp-night" /><span class="lp-glow" /></div>

      <div ref="heroText" class="lp-hero">
        <div class="lp-hero-in">
          <p class="lp-kicker lp-rise"><span class="sq-pill is-accent">Beta</span><span>GUITION JC1060P470C · ESP32-P4 · 1024 × 600</span></p>
          <h1 class="lp-rise">Firmware for the 7-inch panel on your coffee bench.</h1>
          <p class="lp-lead lp-rise lp-d2">It reads your Gaggiuino, BOOKOO Motto80 and BOOKOO Themis live, writes a recipe’s targets to the machine and grinder, and saves each shot with its curve.</p>
          <div class="lp-cta lp-rise lp-d3">
            <template v-if="INSTALLER">
              <a class="sq-btn sq-btn-primary" href="/install">Install on your panel
                <svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
              <BetaButton />
            </template>
            <template v-else>
              <BetaButton primary label="Join the beta" />
              <a class="sq-btn sq-btn-ghost" href="/install">How to install
                <svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </template>
          </div>
          <p v-if="!RELEASED" class="lp-devnote is-top lp-rise lp-d3">{{ RELEASE_NOTE }}</p>
        </div>
      </div>

      <!-- Phones: two close-ups of the shot screen in Night, with the same sequence. -->
      <figure class="lp-mob lp-enter" :class="'is-' + night">
        <div v-for="(c, i) in closeups" :key="c.k" class="lp-mob-win" :class="'is-' + c.k" :style="cropVars(c.r)">
          <div class="lp-mob-scr">
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcset="/screens/shot-done-night.webp">
              <img src="/screens/shot-start-night.webp" width="1024" height="600" decoding="async" :fetchpriority="i === 0 ? 'high' : undefined"
                :alt="i === 0 ? 'Close-up of Sipquel’s shot screen in the Night theme for a sample shot of Kenya Gatomboya AA, 18.0 g in, stopping at 36.0 g.' : 'Close-up of the extraction chart: pressure, pump flow and cup weight against the machine’s targets and the aim window.'">
            </picture>
            <img v-if="want['n-blank']" class="lp-mob-blank" src="/screens/shot-live-night.webp" width="1024" height="600" decoding="async" alt="" aria-hidden="true" @load="nightOk = true">
            <svg :ref="(el) => { if (el) mobSvg[i] = el as SVGSVGElement }" class="lp-svg" viewBox="0 0 1024 600" aria-hidden="true" />
            <canvas :ref="(el) => { if (el) mobCvs[i] = el as HTMLCanvasElement }" class="lp-svg" aria-hidden="true" />
            <img v-if="want['shot-done-night']" class="lp-mob-done" src="/screens/shot-done-night.webp" width="1024" height="600" decoding="async" alt="" aria-hidden="true">
          </div>
        </div>
        <figcaption class="lp-mob-cap">
          <button type="button" class="lp-pause" :aria-label="pauseLabel" :title="pauseLabel" @click="togglePause">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path v-if="paused" d="M5 3.5v9l7.5-4.5z" /><path v-else d="M5 3.5h2v9H5zM9 3.5h2v9H9z" /></svg>
          </button>
          <span class="lp-note-t">{{ night === 'done' ? 'Close-ups of Shot complete: the same shot, saved to the journal.' : 'Close-ups of the panel’s shot screen, replaying a sample shot by the firmware’s rules.' }}</span>
          <span class="lp-note-r">Close-ups of Shot complete for a sample shot on the panel, in the Night theme.</span>
        </figcaption>
        <button type="button" class="lp-mob-whole" tabindex="-1" aria-hidden="true" @click="toggleWhole" />
        <button type="button" class="lp-mob-full" aria-label="Show the whole screen" title="Show the whole screen" @click="toggleWhole">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
        </button>
      </figure>

      <span ref="shadow" class="lp-shadow" aria-hidden="true" />
      <div ref="panel" class="lp-panel">
        <div ref="exitEl" class="lp-enter">
          <div class="lp-device">
            <div class="lp-screen">
              <div class="lp-cam">
                <!-- Day: the story's screens. -->
                <div class="lp-scr lp-scr-live" :class="{ on: screen === 'shot', 'is-lit': loaded.shot }" :aria-hidden="screen !== 'shot'">
                  <img :src="want.shot ? shot('shot-live') : undefined" width="1024" height="600" decoding="async" @load="loaded.shot = true"
                    alt="Sipquel’s live shot screen in the Day theme: the cup weight in large numerals, pressure, pump flow and cup weight drawn against the machine’s targets, the pace and the time it expects to finish.">
                  <svg ref="svg" class="lp-svg" viewBox="0 0 1024 600" aria-hidden="true" />
                  <canvas ref="cvs" class="lp-svg" aria-hidden="true" />
                </div>
                <img v-for="s in lateScreens" :key="s.id" class="lp-scr" :class="{ on: screen === s.id }" :src="want[s.id] ? shot(s.id) : undefined"
                  width="1024" height="600" decoding="async" :alt="s.alt" :aria-hidden="screen !== s.id" @load="loaded[s.id] = true">
                <span v-for="(o, n) in cards" :key="'s' + n" class="lp-spot" :class="{ on: lit === o.i, 'is-lift': o.img }" :style="spotStyle(o.r, lit === o.i || want[o.img || ''] ? o.img : undefined)" aria-hidden="true" />
                <span ref="tap" class="lp-tap" aria-hidden="true" />
                <!-- Night: the hero, over the Day screens; it fades as the stage turns light. -->
                <div class="lp-nscr" :class="'is-' + night" :aria-hidden="cap >= 0">
                  <picture>
                    <source media="(prefers-reduced-motion: reduce)" srcset="/screens/shot-done-night.webp">
                    <img ref="liveImg" src="/screens/shot-start-night.webp" width="1024" height="600" fetchpriority="high" decoding="async"
                      alt="Sipquel’s shot screen in the Night theme with a sample shot of Kenya Gatomboya AA on the Classic 9 bar profile: 18.0 g in, stopping at 36.0 g, with the extraction chart of pressure, pump flow and cup weight.">
                  </picture>
                  <img class="lp-n-done" :src="want['shot-done-night'] ? shot('shot-done-night') : undefined" width="1024" height="600" decoding="async" :aria-hidden="night !== 'done'" @load="loaded['shot-done-night'] = true"
                    alt="Shot complete in the Night theme: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, saved and rated four stars.">
                  <div class="lp-n-live" :class="{ on: nightOk && night === 'live' }" aria-hidden="true">
                    <img v-if="want['n-blank']" src="/screens/shot-live-night.webp" width="1024" height="600" decoding="async" alt="" @load="nightOk = true">
                    <svg ref="nSvg" class="lp-svg" viewBox="0 0 1024 600" />
                    <canvas ref="nCvs" class="lp-svg" />
                  </div>
                </div>
              </div>
            </div>
            <span class="lp-glass" aria-hidden="true" />
          </div>
          <span v-for="(o, i) in spots" :key="'l' + i" class="lp-lab" :class="{ on: lit === i }" :style="{ left: labelLeft(o.r) }" aria-hidden="true">{{ o.label }}</span>
        </div>
      </div>
      <p ref="chip" class="lp-chip">
        <button type="button" class="lp-pause" :aria-label="pauseLabel" :title="pauseLabel" @click="togglePause">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path v-if="paused" d="M5 3.5v9l7.5-4.5z" /><path v-else d="M5 3.5h2v9H5zM9 3.5h2v9H9z" /></svg>
        </button>
        <span class="lp-note-t">{{ chipText }}</span><span class="lp-note-r">{{ chips.still }}</span>
      </p>
      <button type="button" class="lp-whole" :aria-pressed="whole" @click="toggleWhole">Show the close-ups</button>
      <p v-if="!RELEASED" class="lp-devnote is-low">{{ RELEASE_NOTE }}</p>

      <div ref="caps$" class="lp-caps">
        <div class="lp-rail" role="group" aria-label="Tour chapters">
          <span class="lp-rail-track" aria-hidden="true"><span ref="fillBar" class="lp-rail-fill" /></span>
          <button v-for="(c, k) in caps" :key="c.label" type="button" :class="{ on: cap === k || (cap < 0 && k === 0) }" :aria-current="cap === k ? 'step' : undefined" @click="goTo(k)">{{ c.label }}</button>
        </div>
        <!-- The same text is in the stacked list below, which screen readers read. -->
        <div class="lp-cap-stack" aria-hidden="true">
          <article v-for="(c, k) in caps" :key="k" class="lp-cap" :class="{ on: cap === k || (cap < 0 && k === 0), past: cap > k }">
            <p class="lp-cap-k"><span>{{ c.n }}</span>{{ c.label }}</p>
            <h2>{{ c.title }}</h2>
            <p class="lp-cap-t">{{ c.text }}</p>
          </article>
        </div>
        <a class="lp-skip" href="#after-story">Skip the tour <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>

  <!-- Phones, tablets and reduced motion: the same chapters, stacked. With the
       pinned tour this list is kept for screen readers only. -->
  <section class="lp-still sqh-wrap" aria-label="How a brew goes">
    <article v-for="s in still" :id="'lp-still-' + s.cap" :key="s.id" class="lp-still-row" data-reveal>
      <Panel :src="shot(s.id)" :alt="altOf(s)" :crop="s.crop" defer />
      <div>
        <p class="lp-cap-k"><span>{{ caps[s.cap].n }}</span>{{ caps[s.cap].label }}</p>
        <h2>{{ caps[s.cap].title }}</h2>
        <p class="lp-cap-t">{{ caps[s.cap].text }}</p>
      </div>
    </article>
  </section>
  <span id="after-story" />
</template>

<style>
/* ------------------------------------------------------------ the flow hero
   (phones, tablets, short windows and reduced motion) */
.lp { position: relative; overflow-y: clip; --lp-len: 6.8; --ease: cubic-bezier(.2, .8, .2, 1); }
.Layout:has(.lp) .VPLocalNav { display: none; }
.lp-stage { position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; padding: 28px 16px 40px; overflow: clip; }
.lp-hero { position: relative; z-index: 2; width: 100%; max-width: 760px; text-align: center; }
.lp-panel { position: relative; z-index: 1; width: 100%; margin: 36px 0 0; }
.lp-shadow, .lp-caps, .lp-mob, .lp-lab { display: none; }

.lp-bg, .lp-bg > span { position: absolute; inset: 0; pointer-events: none; }
/* The Day stage is the page itself: no wash, no tint. */
.lp-bg { z-index: -1; background: var(--sq-bg); }
.lp-night { background: #0b0c0f; opacity: 0; transition: opacity .7s var(--ease); }
/* The hero is a dark stage: a cool light behind the panel, a faint floor
   under it. It gives way to the light page as the tour starts. */
.lp-stage:not(.is-story) .lp-night { opacity: 1; }
.lp-glow { opacity: 0; transition: opacity .7s var(--ease);
  background: radial-gradient(42% 34% at 50% 74%, rgba(62, 106, 225, .30), rgba(62, 106, 225, 0) 70%),
    radial-gradient(70% 46% at 50% 76%, rgba(26, 32, 48, .95), rgba(13, 17, 23, 0) 75%); }
.lp-stage:not(.is-story) .lp-glow { opacity: 1; }
.lp-stage:not(.is-story) .lp-kicker { color: #9aa0aa; }
.lp-stage:not(.is-story) .lp-kicker .sq-pill { background: rgba(110, 145, 240, .18); color: #a9c0fa; }
.lp-stage:not(.is-story) .lp-hero h1 { color: #f4f5f7; }
.lp-stage:not(.is-story) :is(.lp-lead, .lp-chip, .lp-mob-cap) { color: #a9adb6; }
.lp-stage:not(.is-story) .lp-devnote { color: #858a94; }
.lp-stage:not(.is-story) .lp-cta .sq-btn-ghost { background: rgba(255, 255, 255, .06); color: #f4f5f7 !important; border-color: rgba(255, 255, 255, .2); }
.lp-stage:not(.is-story) .lp-cta .sq-btn-ghost:hover { border-color: rgba(255, 255, 255, .4); }
.lp-stage:not(.is-story) :is(.lp-whole, .lp-mob-full) { background: rgba(255, 255, 255, .08); color: #f4f5f7; border-color: rgba(255, 255, 255, .2); }
.lp-stage:not(.is-story) .lp-mob-win { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), inset 0 0 0 1px rgba(255, 255, 255, .07), 0 0 0 1px rgba(255, 255, 255, .06),
    0 2px 2px rgba(0, 0, 0, .5), 0 60px 140px -40px rgba(62, 106, 225, .5); }
.lp-devnote.is-low { display: none; }

.lp-kicker { display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 10px; margin: 0; font-size: 14px; font-weight: 500; color: var(--sq-ink-3); }
/* .sqh h1 (Home.vue) resets margins: win on specificity so the auto margins centre the box. */
.lp-stage .lp-hero h1 { margin: 18px auto 0; padding: 0; border: 0; max-width: 620px; font-size: clamp(38px, 10vw, 60px); line-height: 1.02; font-weight: 600; letter-spacing: -.045em; color: var(--sq-ink); text-wrap: balance; }
.lp-lead { margin: 18px auto 0 !important; max-width: 600px; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); text-wrap: pretty; }
.lp-cta { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 26px; }
.lp-cta .sq-btn { flex: 1 1 0; min-height: 50px; padding: 0 16px; }
.lp-note-r { display: none; }
.lp-devnote { margin: 22px auto 0 !important; max-width: 34em; font-size: 13.5px; line-height: 1.5; color: var(--sq-ink-3); text-wrap: balance; }

/* The panel: the glass-fronted module, a thin dark border round a real capture. */
.sq-js .lp:not(.lp-ready) .lp-shadow { visibility: hidden; animation: lp-unhide 0s linear 2.5s forwards; }
@keyframes lp-unhide { to { visibility: visible; } }
.lp-enter { position: relative; animation: lp-enter 1s var(--ease) both; }
.lp-panel > .lp-enter { transform-origin: 50% 80%; animation: lp-cam 1.4s var(--ease) both; }
/* Held at its first pose, screen already painted, until the capture is decoded. */
.sq-js .lp:not(.lp-go) .lp-panel > .lp-enter { animation-play-state: paused; }
.lp-device { position: relative; padding: clamp(5px, .75%, 8px); border-radius: clamp(12px, 1.6vw, 18px);
  background: linear-gradient(155deg, #34363c 0%, #16171b 22%, #0b0c0e 60%, #141518 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07), inset 0 1px 0 rgba(255, 255, 255, .16), 0 0 0 1px rgba(8, 9, 11, .55),
    0 1px 1px rgba(16, 24, 40, .18), 0 6px 14px -6px rgba(16, 24, 40, .28), 0 44px 90px -36px rgba(16, 24, 40, .42); }
/* The light behind the panel on the dark stage. */
.lp-device::after { content: ""; position: absolute; z-index: -1; inset: 8% 6% -4%; border-radius: 50%; pointer-events: none; opacity: var(--dk, 1);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .42), rgba(62, 106, 225, 0)); filter: blur(40px); }
.lp-stage.is-story .lp-device::after { opacity: 0; }
.lp-screen { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(3px, .45vw, 6px); background: #101418; container-type: inline-size;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, .6); }
.lp-cam { position: absolute; inset: 0; }
.lp-scr { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity .45s ease; }
.lp-scr.on { opacity: 1; }
/* Under the Night hero the Day screens are covered: keep them unpainted until
   the stage starts to turn (--dk under 1), so they are never the largest paint. */
.lp-cam > .lp-scr.on { opacity: clamp(0, (1 - var(--dk, 1)) * 1000, 1); }
.lp-scr picture, .lp-scr picture > img, .lp-scr-live > img, .lp-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.lp-svg { opacity: 0; transition: opacity .25s ease; }
.lp-scr-live.is-lit .lp-svg, .lp-mob.is-live .lp-svg { opacity: 1; }
/* One soft reflection on the glass, from the top left. */
.lp-glass { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none;
  background: linear-gradient(128deg, rgba(255, 255, 255, .11) 0%, rgba(255, 255, 255, .04) 18%, rgba(255, 255, 255, 0) 34%); }
/* The Night hero over the Day screens. */
.lp-nscr { position: absolute; inset: 0; z-index: 4; }
.lp-stage.is-story .lp-nscr { visibility: hidden; }
.lp-nscr picture, .lp-nscr img, .lp-n-live { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.lp-n-done, .lp-n-live { opacity: 0; }
/* One screen at a time, switched as the panel switches them: a cut, never
   two screens at half strength. The replay's first frame is the start
   capture itself, so that cut does not show. */
.lp-nscr.is-done .lp-n-done, .lp-n-live.on { opacity: 1; }
.lp-n-live .lp-svg { opacity: 1; }
.lp-tap { position: absolute; width: 7%; aspect-ratio: 1; margin: -3.5% 0 0 -3.5%; border-radius: 50%; background: rgba(23, 26, 32, .18); opacity: 0; transform: scale(.3); pointer-events: none; }
.lp-tap.go { animation: lp-tap .9s var(--ease) both; }
.lp-shadow { position: absolute; z-index: 0; height: 36px; border-radius: 50%; background: radial-gradient(closest-side, rgba(10, 14, 22, .34), rgba(10, 14, 22, 0)); filter: blur(10px); pointer-events: none; }
.lp-whole { display: none; }
/* The note: plain muted text under the glass, never inside the turned panel. */
.lp-chip { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; gap: 10px; margin: 22px 0 0 !important; color: var(--sq-ink-3); font: 500 13px/1.3 var(--sq-font); text-align: center; }
/* Pause and play for the sample shot. */
.lp-pause { flex: none; display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 1px solid rgba(255, 255, 255, .22); border-radius: 50%; background: rgba(255, 255, 255, .06); color: #e8e9ec; cursor: pointer; transition: border-color .2s ease, background .2s ease; }
.lp-pause:hover { border-color: rgba(255, 255, 255, .5); background: rgba(255, 255, 255, .12); }
.lp-pause:focus-visible { outline: 2px solid #9db5f5; outline-offset: 2px; }
.lp-pause svg { width: 12px; height: 12px; fill: currentColor; }

/* Spotlights: the panel holds one place through the story, so nothing jumps
   between chapters; the card a chapter is about is lifted, its own pixels a
   little forward with a soft shadow, and the rest of the screen stays at
   full brightness. */
.lp-spot { position: absolute; z-index: 3; border-radius: 1.6cqw; opacity: 0; pointer-events: none; transition: opacity .45s ease; }
.lp-spot::after { content: ""; position: absolute; border-radius: inherit; }
.lp-spot::after { inset: 0; background: var(--bg, none) no-repeat; background-size: var(--bs, auto); background-position: var(--bp, 0 0); transition: transform .6s var(--ease), box-shadow .6s var(--ease); }
.lp-spot.is-lift::after { box-shadow: 0 0 0 1px rgba(16, 24, 40, .06); }
.lp-spot.on { opacity: 1; }
.lp-spot.is-lift.on::after { transform: scale(1.05); box-shadow: 0 2.4cqw 5cqw rgba(16, 24, 40, .24), 0 0 0 1px rgba(16, 24, 40, .06); }
/* Labels: under the glass, centred under the lifted cards. */
.lp-lab { position: absolute; top: calc(100% + 30px); transform: translate(-50%, 6px); padding: 9px 15px; border-radius: 999px; white-space: nowrap; opacity: 0; pointer-events: none;
  background: var(--sq-surface); color: var(--sq-ink); font: 600 14px/1 var(--sq-font); box-shadow: 0 0 0 1px var(--sq-line), 0 10px 28px -12px rgba(16, 24, 40, .25);
  transition: opacity .35s ease, transform .5s var(--ease), background .6s ease, color .6s ease; }
.lp-lab.on { opacity: 1; transform: translate(-50%, 0); }

/* Phones: two close-ups, the replay running in each. */
@media (max-width: 699px) {
  .lp-stage:not(.is-whole) .lp-panel { display: none; }
  .lp-stage:not(.is-whole) .lp-mob { display: grid; }
  /* .lp-stage: a later figure reset would otherwise zero the margin. */
  .lp-stage .lp-mob { position: relative; z-index: 1; width: 100%; max-width: 440px; gap: 10px; margin: 28px 0 0; }
  .lp-mob-win { padding: 6px; border-radius: 18px; background: linear-gradient(155deg, #34363c, #111216 30%, #0b0c0e); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), 0 30px 60px -30px rgba(16, 24, 40, .4); }
  .lp-mob-scr { position: relative; overflow: hidden; border-radius: 12px; background: #101418; aspect-ratio: var(--w) / var(--h); }
  .lp-mob-scr picture, .lp-mob-scr picture > img, .lp-mob-scr .lp-svg, .lp-mob-scr .lp-mob-blank { position: absolute; display: block; max-width: none; inset: auto; height: auto;
    width: calc(1024 / var(--w) * 100%); aspect-ratio: 1024 / 600; left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
  .lp-mob-scr picture > img { left: 0; top: 0; width: 100%; }
  /* Cuts between the start, the replay and Shot complete: never two at once. */
  .lp-mob-blank, .lp-mob-done { opacity: 0; }
  .lp-mob .lp-svg { transition: none; }
  .lp-mob.is-live .lp-mob-blank, .lp-mob.is-done .lp-mob-done { opacity: 1; }
  .lp-mob-scr .lp-mob-done { position: absolute; display: block; max-width: none; height: auto; width: calc(1024 / var(--w) * 100%); aspect-ratio: 1024 / 600; left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
  .lp-mob-cap { display: flex; align-items: center; gap: 12px; margin-top: 6px; font-size: 13px; line-height: 1.4; color: var(--sq-ink-3); text-align: left; }
  .lp-mob-whole { position: absolute; inset: 0 0 auto; height: calc(100% - 44px); padding: 0; border: 0; background: transparent; cursor: zoom-in; }
  .lp-mob-full { position: absolute; right: 0; bottom: 0; display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 1px solid var(--sq-surface-3); border-radius: 50%; background: var(--sq-surface); color: var(--sq-ink-2); cursor: pointer; }
  .lp-mob-full::before { content: ""; position: absolute; inset: -8px; }
  .lp-mob-cap { padding-right: 40px; }
  .lp-mob-full svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .lp-whole { flex: none; min-height: 40px; padding: 0 14px; border: 1px solid var(--sq-surface-3); border-radius: 999px; background: var(--sq-surface); color: var(--sq-ink); font: 600 13.5px/1 var(--sq-font); cursor: pointer; }
  .lp-stage.is-whole .lp-whole { display: inline-flex; align-items: center; margin: 22px auto 0; }
  .lp-panel { max-width: 440px; }
  .lp-chip { display: none; }
}
@media (min-width: 640px) {
  .lp-cta .sq-btn { flex: 0 0 auto; padding: 0 26px; }
  .lp-lead { font-size: 18px; }
}
@media (min-width: 700px) {
  .lp-stage { padding: 56px 32px 48px; }
  /* Flat, and never wider than the capture's own pixels plus the glass. */
  .lp-panel { width: min(100%, 1040px); margin-top: 48px; }
  .lp-device { padding: 8px; }
  .lp-chip { display: flex; }
}
@media (min-width: 1024px) {
  .lp-stage .lp-hero h1 { font-size: clamp(56px, 5.6vw, 80px); }
}
/* Tablets in landscape and small laptops: two-line headline, the panel high
   enough that most of it is in the first view, the release note under it. */
@media (min-width: 900px) and (max-width: 1179px) {
  .lp-stage { padding-top: 30px; }
  .lp-hero { max-width: 860px; }
  .lp-stage .lp-hero h1 { max-width: 820px; margin-top: 14px; font-size: 46px; }
  .lp-lead { max-width: 720px; margin-top: 14px !important; font-size: 17px; }
  .lp-cta { margin-top: 20px; }
  .lp-panel { width: min(100%, 960px); margin-top: 30px; }
}
@media (min-width: 700px) and (max-width: 1179px), (prefers-reduced-motion: reduce), (max-height: 599px) {
  .lp-devnote.is-top { display: none; }
  .lp-devnote.is-low { display: block; max-width: 40em; text-align: center; }
}

/* ---------------------------------------------------------- pinned story */
@media (min-width: 1180px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .lp { height: calc((100vh - var(--vp-nav-height)) * var(--lp-len)); height: calc((100svh - var(--vp-nav-height)) * var(--lp-len)); }
  .lp-stage { display: block; position: sticky; top: var(--vp-nav-height); height: calc(100vh - var(--vp-nav-height)); height: calc(100svh - var(--vp-nav-height));
    padding: 0; overflow: hidden; contain: layout paint;
    --Hs: calc(100vh - var(--vp-nav-height)); --pad: max(40px, (100vw - 1440px) / 2 + 48px); --col: clamp(340px, 30vw, 440px); --gap: clamp(40px, 4vw, 64px);
    /* Never wider than the capture's own pixels plus the glass. */
    --W: min(1040px, 100vw - 2 * var(--pad) - var(--col) - var(--gap), (var(--Hs) - 150px) / 0.6);
    /* The panel's centre: about 110 px under the nav, never below the middle. */
    --pc: min(var(--Hs) / 2, 104px + var(--W) * 0.31); }
  @supports (height: 100svh) { .lp-stage { --Hs: calc(100svh - var(--vp-nav-height)); } }
  /* A whole, even number of pixels: the screen is never set on a half pixel. */
  @supports (width: round(down, 10.5px, 1px)) { .lp-stage { --W: round(down, min(1040px, 100vw - 2 * var(--pad) - var(--col) - var(--gap), (var(--Hs) - 150px) / 0.6), 2px); } }
  /* The words and the chapters share the left column. */
  .lp-hero { position: absolute; left: var(--pad); top: 0; height: calc(2 * var(--pc)); width: var(--col); max-width: none; display: flex; align-items: center; text-align: left; }
  .lp-hero-in { padding-bottom: 2vh; }
  .lp-kicker { justify-content: flex-start; }
  .lp-stage .lp-hero h1 { margin: 22px 0 0; max-width: none; font-size: clamp(42px, min(4.2vw, 7.4vh), 66px); line-height: 1.0; }
  .lp-lead { margin: 22px 0 0 !important; max-width: 30em; font-size: clamp(17px, 1.25vw, 19px); }
  .lp-cta { justify-content: flex-start; flex-wrap: nowrap; margin-top: 30px; }
  .lp-devnote { margin: 26px 0 0 !important; }
  .lp-cta .sq-btn { padding: 0 20px; white-space: nowrap; }
  /* Flat: the script puts it on whole pixels. */
  .lp-panel { position: absolute; left: calc(100% - var(--pad) - var(--W) / 2); top: var(--pc); width: var(--W); margin: 0;
    transform: translate(-50%, -50%); }
  .lp-shadow { display: block; }
  .lp-device { transform: none; }
  .lp-chip { position: absolute; margin: 0 !important; transform: translateX(-50%); white-space: nowrap; }
  /* Placed by the script under the panel; until then it is not shown, so it never shifts. */
  .sq-js .lp:not(.lp-ready) .lp-chip { visibility: hidden; }
  /* The chapters start level with the top of the panel. */
  .lp-caps { display: flex; flex-direction: column; justify-content: flex-start; position: absolute; z-index: 2; left: var(--pad); top: calc(var(--pc) - var(--W) * .3 - 4px);
    width: var(--col); opacity: 0; transition: opacity .5s ease; pointer-events: none; }
  .lp-stage.is-story .lp-caps { opacity: 1; pointer-events: auto; }
  .lp-device { padding: 8px; }
  /* The wipe from Night to Day (pose()): one level edge, 1 px, rising from
     the stage's bottom. Each Night layer keeps what is above it (--lb on the
     stage, --sm on the screen, --hm on the words, --pm on the note); the
     chapters show what is below it (--cm). */
  .lp-night, .lp-glow { opacity: 1 !important; transition: none;
    -webkit-mask-image: linear-gradient(to top, transparent var(--lb, -2px), #000 calc(var(--lb, -2px) + 1px));
    mask-image: linear-gradient(to top, transparent var(--lb, -2px), #000 calc(var(--lb, -2px) + 1px)); }
  .lp-nscr { -webkit-mask-image: linear-gradient(to top, transparent var(--sm, -999px), #000 calc(var(--sm, -999px) + 1px));
    mask-image: linear-gradient(to top, transparent var(--sm, -999px), #000 calc(var(--sm, -999px) + 1px)); }
  .lp-stage:not(.is-story) .lp-hero { -webkit-mask-image: linear-gradient(to top, transparent var(--hm, -2px), #000 calc(var(--hm, -2px) + 1px));
    mask-image: linear-gradient(to top, transparent var(--hm, -2px), #000 calc(var(--hm, -2px) + 1px)); }
  .lp-stage:not(.is-story) .lp-chip { -webkit-mask-image: linear-gradient(to top, transparent var(--pm, -2px), #000 calc(var(--pm, -2px) + 1px));
    mask-image: linear-gradient(to top, transparent var(--pm, -2px), #000 calc(var(--pm, -2px) + 1px)); }
  .lp-stage.is-wipe .lp-caps { opacity: 1; transition: none;
    -webkit-mask-image: linear-gradient(to top, #000 var(--cm, 0px), transparent calc(var(--cm, 0px) + 1px));
    mask-image: linear-gradient(to top, #000 var(--cm, 0px), transparent calc(var(--cm, 0px) + 1px)); }
  .lp-stage.is-wipe .lp-cap { transition: none; }
  .lp-glow { background: radial-gradient(34% 40% at calc(100% - var(--pad) - var(--W) / 2) calc(var(--pc) + 4%), rgba(62, 106, 225, .30), rgba(62, 106, 225, 0) 70%),
    radial-gradient(52% 62% at calc(100% - var(--pad) - var(--W) / 2) var(--pc), rgba(26, 32, 48, .95), rgba(13, 17, 23, 0) 75%); }
  .lp-lab { display: block; }
  /* The stacked list stays for screen readers, without its pictures. */
  .lp-still { position: absolute !important; width: 1px; height: 1px; margin: -1px !important; padding: 0 !important; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); }
  .lp-still .sq-shot { display: none; }
}
@media (min-width: 1180px) and (max-width: 1279px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .lp-cta .sq-btn { padding: 0 18px; }
  .lp-cta .sq-btn-arrow { display: none; }
}
@media (min-width: 1180px) and (min-height: 600px) and (max-height: 780px) and (prefers-reduced-motion: no-preference) {
  .lp-stage .lp-hero h1 { font-size: clamp(40px, min(4vw, 7vh), 58px); }
  .lp-devnote { margin-top: 18px !important; }
  .lp-lead { font-size: 16.5px; margin-top: 16px !important; }
  .lp-cta { margin-top: 22px; }
}

/* Captions, in the left column. */
.lp-rail { position: relative; display: flex; flex-wrap: nowrap; align-items: center; gap: 4px clamp(10px, 1.1vw, 18px); padding-top: 12px; }
.lp-rail-track { position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 1px; background: var(--sq-surface-3); overflow: hidden; transition: background .6s ease; }
.lp-rail-fill { position: absolute; inset: 0; background: var(--sq-accent); transform-origin: 0 50%; transform: scaleX(0); }
.lp-rail button { padding: 6px 0; border: 0; background: none; font: 500 13.5px/1.2 var(--sq-font); color: var(--sq-ink-3); cursor: pointer; white-space: nowrap; transition: color .3s ease; }
.lp-rail button:hover { color: var(--sq-ink); }
.lp-rail button.on { color: var(--sq-ink); font-weight: 600; }
.lp-cap-stack { position: relative; height: 300px; margin-top: 36px; }
.lp-cap { position: absolute; inset: 0; opacity: 0; visibility: hidden; transform: translate3d(0, 28px, 0);
  transition: opacity .4s ease, transform .6s var(--ease), visibility 0s linear .4s; }
.lp-cap.past { transform: translate3d(0, -20px, 0); }
.lp-cap.on { opacity: 1; visibility: visible; transform: none; transition-delay: .06s, .06s, 0s; }
.lp-cap-k { margin: 0 !important; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); transition: color .6s ease; }
.lp-cap-k span { margin-right: 10px; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.lp-cap h2 { margin: 14px 0 0; padding: 0; border: 0; font-size: clamp(32px, 3.2vw, 48px); line-height: 1.02; font-weight: 600; letter-spacing: -.04em; color: var(--sq-ink); transition: color .6s ease; }
.lp-cap-t { margin: 18px 0 0 !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); transition: color .6s ease; }
.lp-skip { align-self: flex-start; margin-top: 8px; font-size: 13.5px; font-weight: 500; color: var(--sq-ink-3) !important; text-decoration: none; }
.lp-skip:hover { color: var(--sq-ink) !important; }
@media (max-width: 1199px) { .lp-rail button { font-size: 13px; } .lp-cap-t { font-size: 16px; } }
/* The dark chapters. */
.lp-stage.is-dark .lp-cap h2 { color: #f2f3f5; }
.lp-stage.is-dark .lp-cap-t { color: #a9adb6; }
.lp-stage.is-dark .lp-cap-k { color: #9db5f5; }
.lp-stage.is-dark .lp-cap-k span { color: #8d929b; }
.lp-stage.is-dark .lp-rail-track { background: rgba(255, 255, 255, .14); }
.lp-stage.is-dark .lp-rail button, .lp-stage.is-dark .lp-skip { color: #9a9ea7 !important; }
.lp-stage.is-dark .lp-rail button.on { color: #fff !important; }
.lp-stage.is-dark .lp-rail button:hover, .lp-stage.is-dark .lp-skip:hover { color: #fff !important; }
.lp-stage.is-dark .lp-device { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), inset 0 0 0 1px rgba(255, 255, 255, .08), 0 0 0 1px rgba(255, 255, 255, .04), 0 50px 120px -30px rgba(62, 106, 225, .35); }

/* The stacked chapters. */
/* .sqh-wrap (later in the bundle) resets margin: win on specificity. */
/* One chapter per row: the words, then the screen as wide as it reads (up to
   its own 1024 pixels), so its text stays the panel's size. */
.lp-still.sqh-wrap { display: grid; gap: clamp(64px, 9vw, 120px); max-width: 1104px; margin-top: clamp(64px, 9vw, 112px); }
.lp-still-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(20px, 3vw, 32px); }
.lp-still-row > div { order: -1; max-width: 640px; }
.lp-still-row > .sq-shot { width: 100%; max-width: 1040px; margin: 0; }
.lp-still-row h2 { margin: 10px 0 0; padding: 0; border: 0; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.06; font-weight: 600; letter-spacing: -.035em; color: var(--sq-ink); }
.lp-still-row .lp-cap-t { margin-top: 12px !important; }

@keyframes lp-enter { from { transform: translate3d(0, 56px, 0); } to { transform: none; } }
/* The turn-in comes to rest with no transform at all, so the screen is drawn flat. */
@keyframes lp-cam { from { transform: perspective(2000px) rotateX(14deg) translate3d(0, 48px, 0) scale(.96); } to { transform: none; } }
@keyframes lp-tap { 0% { opacity: 0; transform: scale(.3); } 18% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.6); } }
/* Transform only: the headline is painted from the first frame. */
@keyframes lp-rise-k { from { transform: translate3d(0, 14px, 0); } to { transform: none; } }
.lp-rise { animation: lp-rise-k .8s var(--ease) both; }
.lp-d2 { animation-delay: .08s; } .lp-d3 { animation-delay: .14s; }

/* Reduced motion: no pin, no entrance, no loop, no tilt, no spotlight. The
   panel shows the saved shot, a real capture; the overlay stays hidden. */
@media (prefers-reduced-motion: reduce) {
  .lp-rise, .lp-enter { animation: none !important; }
  .lp-pause { display: none; }
  .lp-svg { display: none; }
  .lp-note-t { display: none; }
  .lp-note-r { display: inline; }
  .lp-device { transform: none !important; }
  .lp-glass { display: none; }
  .lp-scr, .lp-cap, .lp-night { transition: none; }
}
</style>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import Panel from './Panel.vue'
import { mountShot, SHOT, type ShotView } from './shot'
import { INSTALLER } from './site'

// The landing hero and its scroll story.
//
// Wide windows: the words on the left, the panel on the right, turned a
// little towards them and replaying a shot. Scrolling flattens the panel and
// the page moves through six chapters in the same left column, while the
// panel shows each chapter's screen with a spotlight on the part the chapter
// is about and a label under the glass. Nothing is zoomed past the capture's
// own pixels, and nothing is drawn over the panel's words.
//
// Phones: two close-ups of the live shot screen, the cup weight and the
// chart, both replaying. Phones, tablets, short windows and reduced motion
// read the chapters as a stacked list. CSS decides with the same media query
// as PINNED, so nothing jumps when the script runs.
//
// Every screen is the panel's own capture; on the live shot screen the moving
// values are redrawn from the fixture's samples by the firmware's rules (see
// shot.ts). Scroll drives transforms and opacity only.

const shot = (id: string) => `/screens/${id}.webp`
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
    text: 'Every brew with its curve and rating. Compare two shots side by side, or open one and pull it again.' },
]

// Spotlights: a whole card of the capture (x, y, w, h in the panel's
// 1024 x 600 pixels), lit while the chapter's progress is between from and to.
type Spot = { from: number; to: number; r: [number, number, number, number]; label: string; img?: string }
type Chapter = { cap: number; span: number; spots: Spot[]; dark?: boolean }
const CH: Chapter[] = [
  { cap: 0, span: 0.75, spots: [
    { from: 0.12, to: 0.5, r: [22, 419, 348, 93], label: 'Scale, grinder and machine, live', img: 'home' },
    { from: 0.54, to: 1, r: [414, 77, 588, 268], label: 'The recipe and the next step', img: 'home' }] },
  { cap: 1, span: 0.8, spots: [
    { from: 0.1, to: 0.46, r: [452, 72, 548, 180], label: 'Locks in when the scale is still', img: 'dose' },
    { from: 0.58, to: 1, r: [24, 72, 404, 300], label: 'At temperature: you start the shot', img: 'ready' }] },
  { cap: 2, span: 1.15, spots: [
    { from: 0.2, to: 0.46, r: [24, 72, 404, 450], label: 'Cup weight, first drip and the finish it expects' },
    { from: 0.5, to: 0.76, r: [452, 72, 548, 380], label: 'Against the machine’s targets and your best shot' },
    { from: 0.8, to: 1, r: [456, 462, 226, 66], label: 'Estimated finish against the 30.0 ± 2.0 s aim' }] },
  { cap: 3, span: 0.65, spots: [
    { from: 0.18, to: 0.56, r: [36, 300, 368, 116], label: 'Rated with a tap', img: 'shot-done' },
    { from: 0.6, to: 1, r: [452, 468, 548, 56], label: 'Pull it again, or keep it as a recipe', img: 'shot-done' }] },
  { cap: 4, span: 0.85, spots: [
    { from: 0.1, to: 0.44, r: [48, 302, 344, 112], label: 'The pour you are on, with its target', img: 'pour' },
    { from: 0.58, to: 1, r: [432, 170, 568, 282], label: 'This brew against the plan', img: 'pour-done' }] },
  { cap: 5, span: 0.7, spots: [
    { from: 0.08, to: 0.44, r: [496, 72, 504, 452], label: 'Each brew with its curve', img: 'journal' },
    { from: 0.6, to: 1, r: [664, 72, 336, 326], label: 'Two shots, side by side', img: 'compare' }] },
]
const T = 0.55 // hero to the story, in window heights; --lp-len in the CSS follows it
const spots = CH.flatMap((c, ch) => c.spots.map((s) => ({ ...s, ch })))
// A lit card is lifted: the same pixels of the same capture, a little forward.
const spotStyle = (r: number[], img?: string) => ({ left: (r[0] / 1024) * 100 + '%', top: (r[1] / 600) * 100 + '%', width: (r[2] / 1024) * 100 + '%', height: (r[3] / 600) * 100 + '%',
  ...(img ? { '--bg': `url(/screens/${img}.webp)`, '--bs': `${(1024 / r[2]) * 100}% auto`,
    '--bp': `${r[2] < 1024 ? (r[0] / (1024 - r[2])) * 100 : 0}% ${r[3] < 600 ? (r[1] / (600 - r[3])) * 100 : 0}%` } : {}) })
// The label sits under the glass, centred under its card, kept inside the panel's width.
const labelLeft = (r: number[]) => Math.min(80, Math.max(20, ((r[0] + r[2] / 2) / 1024) * 100)) + '%'

const lateScreens = [
  { id: 'home', alt: 'Home: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out in 30 s, scale, grinder and machine connected, and Start brew.' },
  { id: 'dose', alt: 'Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag.' },
  { id: 'ready', alt: 'Ready to pull: the boiler at its 93.0 °C target, the held dose of 18.0 g and a grind time of 9.8 s, and the line Start with the machine’s switch.' },
  { id: 'shot-done', alt: 'Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, saved and rated four stars.' },
  { id: 'pour', alt: 'A guided Better 1-Cup on a V60 at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g, on pace against the plan.' },
  { id: 'pour-done', alt: 'Brew complete in 3:01: 250 g of water at 1:16.7, every pour against the plan, saved and rated five stars.' },
  { id: 'journal', alt: 'The journal: the latest Kenya Gatomboya AA shots with dose, yield, ratio, time and rating, the newest one open with its pressure curve.' },
  { id: 'compare', alt: 'Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5.' },
]
// The stacked story (phones, tablets, reduced motion): each row is a close-up
// window on its screen, with the whole screen one tap away.
const still = [
  { id: 'home', cap: 0, crop: '412,14,588,340' },
  { id: 'ready', cap: 1, crop: '14,62,424,468' },
  { id: 'shot', cap: 2, crop: '14,62,424,468', alt: 'A live shot at 15.0 s: 11.5 g of 36.0 g, 9.0 bar, first drip at 7.3 s and on pace, with the extraction chart against the stop weight and the aim window.' },
  { id: 'shot-done', cap: 3, crop: '14,62,424,468' },
  { id: 'pour', cap: 4, crop: '14,62,424,468' },
  { id: 'journal', cap: 5, crop: '478,62,532,470' },
]
const altOf = (s: { id: string; alt?: string }) => s.alt || lateScreens.find((x) => x.id === s.id)!.alt
// The phone hero's two close-ups of the live screen: the cup weight, then the chart.
const closeups = [
  { k: 'w', r: [24, 72, 404, 260] },
  { k: 'c', r: [452, 72, 548, 380] },
]
const cropVars = (r: number[]) => ({ '--x': r[0], '--y': r[1], '--w': r[2], '--h': r[3] })

const root = ref<HTMLElement | null>(null)
const exitEl = ref<HTMLElement | null>(null)
const cue = ref<HTMLElement | null>(null)
// The hero stage is dark; the navigation bar follows it.
const navDark = (on: boolean) => document.documentElement.classList.toggle('sq-nav-dark', on)
let navRaf = 0
const onScrollNav = () => {
  if (pinned || navRaf) return
  navRaf = requestAnimationFrame(() => { navRaf = 0; const b = stage.value?.getBoundingClientRect().bottom ?? 0; navDark(b > 64 + 24) })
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
const tap = ref<HTMLElement | null>(null)
const glare = ref<HTMLElement | null>(null)
const chip = ref<HTMLElement | null>(null)
const mobSvg = ref<SVGSVGElement[]>([])
const mobCvs = ref<HTMLCanvasElement[]>([])

const screen = ref('shot')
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
let raf = 0, timer = 0, visible = true, reduced = false, pinned = false, phone = false
let mq: MediaQueryList | null = null, mqPhone: MediaQueryList | null = null
let L = { vh: 0, stick: 0 }
let eNow = 0, tShot = 0
let mx = 0, my = 0, mxT = 0, myT = 0
let last = 0, heroT = 0, cycle = 0, lastTapKey = ''

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// Every replay starts at 14 s: from there the firmware's pace pill reads
// "On pace" to the end. Before it, this sample shot's slow start shows the
// amber "Running slow" warning, which is right on the panel but the wrong
// first impression of a shot that ends on time.
const START = 14
tShot = START
// The hero replays from 0 s: an empty chart, then the curve drawn as the
// shot runs, as it is on the panel (the slow start shows the pace warning).
const HSTART = 0
const smooth = (x: number) => x * x * (3 - 2 * x)
const need = (...ids: string[]) => { for (const id of ids) want[id] = true }
// Switch to a capture only once it has arrived; until then the panel keeps
// what it shows.
const show = (id: string) => { if (id === 'shot' || loaded[id]) screen.value = id; else need(id) }
const render = (t: number) => { for (const v of views) v.render(t) }

function clearInline() {
  for (const el of [panel.value, heroText.value, caps$.value, shadow.value, glare.value, chip.value, stage.value, exitEl.value, cue.value]) el?.removeAttribute('style')
}

function density() {
  const dpr = window.devicePixelRatio || 1
  if (phone && !whole.value) {
    // Each close-up shows a part of the screen larger than the whole would be.
    const el = root.value?.querySelector<HTMLElement>('.lp-mob-win')
    const k = el ? (el.clientWidth / 548) * dpr : dpr
    views.forEach((v) => v.density(k))
  } else views.forEach((v) => v.density(((panel.value?.clientWidth || 600) * dpr) / 1024))
}

function layout() {
  density()
  if (!pinned) { clearInline(); return }
  const st = stage.value!, p = panel.value!
  L = { vh: st.clientHeight, stick: parseFloat(getComputedStyle(st).top) || 0 }
  // The floor shadow under the panel's box (its left/top are the centre).
  const s = shadow.value!, W = p.offsetWidth, H = p.offsetHeight
  s.style.width = W * 0.72 + 'px'; s.style.left = p.offsetLeft - W * 0.36 + 'px'; s.style.top = p.offsetTop + H / 2 - 14 + 'px'
  // The note sits under the glass, outside the turned panel, so it stays flat text.
  const c = chip.value!
  c.style.left = p.offsetLeft + 'px'; c.style.top = p.offsetTop + H / 2 + 26 + 'px'
}

// The hero pose: turned towards the words; flat once the story starts.
function pose(e: number, now: number) {
  const k = 1 - smooth(clamp(e))
  const ry = (-6 + mx * 1.5) * k, rx = (2 - my * 1.2) * k
  panel.value!.style.transform = `translate(-50%,-50%) translate3d(${(-10 * k).toFixed(1)}px,0,0) perspective(2400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
  // A slow band of light crosses the glass every nine seconds in the hero.
  const sweep = ((now / 9000) % 1) * 1.7 - 0.45
  glare.value!.style.transform = `translate3d(${((k > 0.02 ? sweep : 0.2) * 100 + mx * 4).toFixed(1)}%,0,0)`
  glare.value!.style.opacity = (0.9 * k + 0.1).toFixed(3)
  const h = heroText.value!
  h.style.opacity = String(clamp(1 - e * 1.7))
  h.style.transform = `translate3d(0,${(-e * 70).toFixed(1)}px,0)`
  h.style.visibility = e > 0.6 ? 'hidden' : ''
  chip.value!.style.opacity = String(clamp(1 - e * 3))
  shadow.value!.style.opacity = String(clamp(1 - e * 1.4))
  stage.value!.classList.toggle('is-hero', e < 0.3)
}

function tapAt(x: number, y: number, key: string) {
  if (lastTapKey === key) return
  lastTapKey = key
  const el = tap.value!
  el.style.left = (x / 1024) * 100 + '%'
  el.style.top = (y / 600) * 100 + '%'
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go')
}

// The hero loop on wide windows: the shot runs in real time from 14 s to its
// stop, the saved shot is rated, Home, Start brew, and round again. Phones
// loop the shot alone.
function hero(dt: number) {
  heroT += dt
  const run = SHOT.end - HSTART, hold = 1.2, done = 4.6, home = 2.8
  if (phone && !whole.value) {
    if (heroT > run + 2.4) heroT = 0
    render(Math.min(SHOT.end, HSTART + heroT))
    return
  }
  if (heroT > run + hold + done + home) { heroT = 0; cycle++; lastTapKey = ''; return hero(0) }
  if (heroT > run - 8) need('shot-done', 'home')
  if (heroT < run + hold) { show('shot'); render(Math.min(SHOT.end, HSTART + heroT)) }
  else if (heroT < run + hold + done) { show('shot-done'); if (heroT > run + hold + 1.8 && screen.value === 'shot-done') tapAt(217, 382, 'star' + cycle) }
  else { show('home'); if (heroT > run + hold + done + home - 1.3 && screen.value === 'home') tapAt(894, 304, 'brew' + cycle) }
}

function story(s: number) {
  let i = 0, acc = 0
  while (i < CH.length - 1 && s >= acc + CH[i].span) acc += CH[i++].span
  const l = clamp((s - acc) / CH[i].span)
  cap.value = CH[i].cap
  dark.value = !!CH[i].dark
  if (i === 0) { show('home'); if (l > 0.62) tapAt(894, 304, 'story-brew'); else lastTapKey = '' }
  else if (i === 1) show(l < 0.52 ? 'dose' : 'ready')
  else if (i === 2) {
    const target = START + clamp((l - 0.05) / 0.8) * (SHOT.end - START)
    tShot += (target - tShot) * 0.2
    if (Math.abs(target - tShot) < 0.02) tShot = target
    show('shot'); render(tShot)
  } else if (i === 3) { show('shot-done'); if (l > 0.3) tapAt(217, 382, 'story-star') }
  else if (i === 4) show(l < 0.52 ? 'pour' : 'pour-done')
  else show(l < 0.52 ? 'journal' : 'compare')
  if (i !== 3 && i !== 0) lastTapKey = ''
  // A spotlight only on the screen it was chosen for.
  const total = CH.reduce((a, c) => a + c.span, 0)
  lit.value = s > total - 0.04 ? -1 : spots.findIndex((o) => o.ch === i && l >= o.from && l <= o.to)
  need('home', 'dose', 'ready', 'shot-done')
  if (s > 0.8) need('pour', 'pour-done', 'journal', 'compare')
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
    mx += (mxT - mx) * 0.08; my += (myT - my) * 0.08
    pose(eNow, now)
    const s = (y - T * vh) / vh
    if (s < -T * 0.55) {
      hero(dt); cap.value = -1; dark.value = false; lit.value = -1
      fillBar.value!.style.transform = 'scaleX(0)'
      if (s > -T * 0.9) need('home', 'dose')
    } else { tShot = Math.max(START, tShot); story(Math.max(0, s)) }
    // As the story ends the stage stays where it is and fades, and the next
    // band slides up over it (the section clips the stage at its own end),
    // so no half panel ever sits under the navigation bar.
    const off = Math.max(0, L.stick + vh - r.bottom), out = clamp(off / (0.6 * vh))
    if (off > 0) {
      stage.value!.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`
      caps$.value!.style.opacity = String(1 - out); caps$.value!.style.transform = `translate3d(0,${(-24 * out).toFixed(1)}px,0)`
      exitEl.value!.style.opacity = String(1 - out)
    } else if (stage.value!.style.transform) { stage.value!.style.transform = ''; caps$.value!.style.opacity = ''; caps$.value!.style.transform = ''; exitEl.value!.style.opacity = '' }
    cue.value!.style.opacity = String(clamp(1 - eNow * 4))
    navDark(r.bottom > L.stick + 40 && (dark.value || cap.value < 0))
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
const onMove = (ev: PointerEvent) => {
  if (ev.pointerType !== 'mouse') return
  mxT = (ev.clientX / window.innerWidth) * 2 - 1
  myT = (ev.clientY / window.innerHeight) * 2 - 1
}
let inView = true
const onVis = () => { visible = !document.hidden && inView; kick() }
function mountViews() {
  views = []
  if (phone && !whole.value) mobSvg.value.forEach((s, i) => views.push(mountShot(s, mobCvs.value[i])))
  else if (svg.value && cvs.value) views.push(mountShot(svg.value, cvs.value))
  density()
}
const onMode = () => {
  pinned = !!mq?.matches; phone = !!mqPhone?.matches
  screen.value = 'shot'; cap.value = -1; dark.value = false; heroT = 0; lit.value = -1
  onScrollNav()
  cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0
  mountViews(); layout(); if (pinned) pose(0, performance.now()); kick()
}
function toggleWhole() { whole.value = !whole.value; requestAnimationFrame(() => { mountViews(); heroT = 0; hero(0); layout() }) }

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ready.value = true
  if (liveImg.value?.complete && liveImg.value.naturalWidth) liveOk.value = true
  window.addEventListener('scroll', onScrollNav, { passive: true })
  onScrollNav()
  if (reduced) { go.value = true; return } // the <picture> already shows the real mid-shot capture; nothing moves
  goWhenDecoded()
  mq = window.matchMedia(PINNED); mqPhone = window.matchMedia(PHONE)
  pinned = mq.matches; phone = mqPhone.matches
  mountViews()
  layout()
  hero(0)
  if (pinned) pose(0, performance.now())
  // Fonts settle the numeral widths; draw again once they are in.
  const F = "'Hanken Grotesk'"
  Promise.all(['300 128px', '400 15px', '500 17px', '600 18px'].map((f) => document.fonts?.load(`${f} ${F}`, '0123456789.g')))
    .catch(() => {}).then(() => { views.forEach((v) => v.redraw()); layout() })
  io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; visible = inView && !document.hidden; if (!inView) navDark(false); kick() })
  io.observe(root.value!)
  ro = new ResizeObserver(() => { layout(); kick() })
  ro.observe(stage.value!)
  mq.addEventListener('change', onMode)
  mqPhone.addEventListener('change', onMode)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('visibilitychange', onVis)
  kick()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); clearTimeout(timer); io?.disconnect(); ro?.disconnect()
  mq?.removeEventListener('change', onMode); mqPhone?.removeEventListener('change', onMode)
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('scroll', onScrollNav)
  cancelAnimationFrame(navRaf)
  document.removeEventListener('visibilitychange', onVis)
  document.documentElement.classList.remove('sq-nav-dark')
})
</script>

<template>
  <section ref="root" class="lp" :class="{ 'lp-ready': ready, 'lp-go': go }" aria-label="Sipquel">
    <div ref="stage" class="lp-stage is-hero" :class="{ 'is-story': cap >= 0, 'is-dark': dark, 'is-whole': whole, 'is-lit': lit >= 0 }">
      <div class="lp-bg" aria-hidden="true"><span class="lp-key" /><span class="lp-floor" /><span class="lp-bloom" /><span class="lp-night" /><span class="lp-glow" /></div>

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
          <p class="lp-devnote is-top lp-rise lp-d3">This site shows development firmware planned for the next release. The current over-the-air release is 0.4.5.</p>
        </div>
      </div>

      <!-- Phones: two close-ups of the live shot screen, both replaying. -->
      <figure class="lp-mob lp-enter">
        <div v-for="(c, i) in closeups" :key="c.k" class="lp-mob-win" :class="'is-' + c.k" :style="cropVars(c.r)">
          <div class="lp-mob-scr">
            <picture>
              <source media="(prefers-reduced-motion: reduce)" type="image/avif" srcset="/screens/shot.avif">
              <source media="(prefers-reduced-motion: reduce)" srcset="/screens/shot.webp">
              <source type="image/avif" srcset="/screens/shot-live.avif">
              <img :src="shot('shot-live')" width="1024" height="600" decoding="async" :fetchpriority="i === 0 ? 'high' : undefined"
                :alt="i === 0 ? 'Close-up of Sipquel’s live shot screen: the cup weight in large numerals, what is left to the stop weight and the live ratio.' : 'Close-up of the extraction chart: pressure, pump flow and cup weight drawn against the machine’s targets, with the pace.'">
            </picture>
            <svg :ref="(el) => { if (el) mobSvg[i] = el as SVGSVGElement }" class="lp-svg" viewBox="0 0 1024 600" aria-hidden="true" />
            <canvas :ref="(el) => { if (el) mobCvs[i] = el as HTMLCanvasElement }" class="lp-svg" aria-hidden="true" />
          </div>
        </div>
        <figcaption class="lp-mob-cap">
          <span class="lp-live" aria-hidden="true" />
          <span class="lp-note-t">Close-ups of the panel’s shot screen, replaying a sample shot by the firmware’s rules.</span>
          <span class="lp-note-r">Close-ups of the panel’s shot screen, 15.0 s into a sample shot.</span>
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
                <div class="lp-scr lp-scr-live" :class="{ on: screen === 'shot', 'is-lit': liveOk }" :aria-hidden="screen !== 'shot'">
                  <picture>
                    <source media="(prefers-reduced-motion: reduce)" type="image/avif" srcset="/screens/shot.avif">
                    <source media="(prefers-reduced-motion: reduce)" srcset="/screens/shot.webp">
                    <source type="image/avif" srcset="/screens/shot-live.avif">
                    <img ref="liveImg" :src="shot('shot-live')" width="1024" height="600" fetchpriority="high" decoding="async" @load="liveOk = true"
                      alt="Sipquel’s live shot screen: the cup weight in large numerals, pressure, pump flow and cup weight drawn against the machine’s targets, the pace and the time it expects to finish.">
                  </picture>
                  <svg ref="svg" class="lp-svg" viewBox="0 0 1024 600" aria-hidden="true" />
                  <canvas ref="cvs" class="lp-svg" aria-hidden="true" />
                </div>
                <img v-for="s in lateScreens" :key="s.id" class="lp-scr" :class="{ on: screen === s.id }" :src="want[s.id] ? shot(s.id) : undefined"
                  width="1024" height="600" decoding="async" :alt="s.alt" :aria-hidden="screen !== s.id" @load="loaded[s.id] = true">
                <span v-for="(o, i) in spots" :key="'s' + i" class="lp-spot" :class="{ on: lit === i, 'is-lift': o.img }" :style="spotStyle(o.r, lit === i || want[o.img || ''] ? o.img : undefined)" aria-hidden="true" />
                <span ref="tap" class="lp-tap" aria-hidden="true" />
              </div>
            </div>
            <span class="lp-glass" aria-hidden="true"><span ref="glare" class="lp-glare" /></span>
          </div>
          <span v-for="(o, i) in spots" :key="'l' + i" class="lp-lab" :class="{ on: lit === i }" :style="{ left: labelLeft(o.r) }" aria-hidden="true">{{ o.label }}</span>
        </div>
      </div>
      <p ref="chip" class="lp-chip"><span class="lp-live" aria-hidden="true" /><span class="lp-note-t">The panel’s shot screen, replaying a sample shot by the firmware’s rules</span><span class="lp-note-r">The panel’s shot screen, 15.0 s into a sample shot</span></p>
      <button type="button" class="lp-whole" :aria-pressed="whole" @click="toggleWhole">Show the close-ups</button>
      <p class="lp-devnote is-low">This site shows development firmware planned for the next release. The current over-the-air release is 0.4.5.</p>
      <a ref="cue" class="lp-cue" href="#lp-tour" @click.prevent="goTo(0)"><span class="lp-cue-line" aria-hidden="true" />Scroll for the tour</a>

      <div ref="caps$" class="lp-caps">
        <div class="lp-rail" role="group" aria-label="Tour chapters">
          <span class="lp-rail-track" aria-hidden="true"><span ref="fillBar" class="lp-rail-fill" /></span>
          <button v-for="(c, k) in caps" :key="c.label" type="button" :class="{ on: cap === k }" :aria-current="cap === k ? 'step' : undefined" @click="goTo(k)">{{ c.label }}</button>
        </div>
        <!-- The same text is in the stacked list below, which screen readers read. -->
        <div class="lp-cap-stack" aria-hidden="true">
          <article v-for="(c, k) in caps" :key="k" class="lp-cap" :class="{ on: cap === k, past: cap > k }">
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
.lp { position: relative; overflow-y: clip; --lp-len: 6.45; --ease: cubic-bezier(.2, .8, .2, 1); }
.Layout:has(.lp) .VPLocalNav { display: none; }
.lp-stage { position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; padding: 28px 16px 56px; overflow: clip; }
.lp-cue { display: none; }
.lp-hero { position: relative; z-index: 2; width: 100%; max-width: 760px; text-align: center; }
.lp-panel { position: relative; z-index: 1; width: 100%; margin: 36px 0 0; }
.lp-shadow, .lp-caps, .lp-mob, .lp-lab { display: none; }

.lp-bg, .lp-bg > span { position: absolute; inset: 0; pointer-events: none; }
.lp-bg { z-index: -1; background: radial-gradient(120% 70% at 50% 0%, #fff 0%, var(--sq-bg) 62%); }
.lp-bloom { background: radial-gradient(50% 42% at 66% 52%, rgba(62, 106, 225, .13), rgba(62, 106, 225, 0) 70%); transition: opacity .8s ease; }
/* The light stage: a soft key light behind the panel and a faint warm floor under it. */
.lp-key { background: radial-gradient(46% 52% at 50% 62%, rgba(255, 255, 255, .95), rgba(255, 255, 255, 0) 72%); transition: opacity .8s ease; }
.lp-floor { top: auto !important; height: 46%; transition: opacity .8s ease;
  background: radial-gradient(70% 100% at 50% 100%, rgba(236, 226, 212, .62), rgba(236, 226, 212, 0) 70%), linear-gradient(rgba(240, 234, 226, 0), rgba(240, 234, 226, .5)); }
.lp-night { background: #0b0c0f; opacity: 0; transition: opacity .7s var(--ease); }
/* The hero is a dark stage: a cool light behind the panel, a faint floor
   under it. It gives way to the light page as the tour starts. */
.lp-stage:not(.is-story) .lp-night { opacity: 1; }
.lp-glow { opacity: 0; transition: opacity .7s var(--ease);
  background: radial-gradient(42% 34% at 50% 74%, rgba(62, 106, 225, .30), rgba(62, 106, 225, 0) 70%),
    radial-gradient(70% 46% at 50% 76%, rgba(26, 32, 48, .95), rgba(13, 17, 23, 0) 75%),
    linear-gradient(rgba(255, 255, 255, 0) 88%, rgba(255, 255, 255, .03)); }
.lp-stage:not(.is-story) .lp-glow { opacity: 1; }
.lp-stage:not(.is-story) .lp-kicker { color: #9aa0aa; }
.lp-stage:not(.is-story) .lp-kicker .sq-pill { background: rgba(110, 145, 240, .18); color: #a9c0fa; }
.lp-stage:not(.is-story) .lp-hero h1 { color: #f4f5f7; }
.lp-stage:not(.is-story) :is(.lp-lead, .lp-chip, .lp-mob-cap) { color: #a9adb6; }
.lp-stage:not(.is-story) .lp-devnote { color: #858a94; }
.lp-stage:not(.is-story) .lp-cta .sq-btn-ghost { background: rgba(255, 255, 255, .06); color: #f4f5f7 !important; border-color: rgba(255, 255, 255, .2); }
.lp-stage:not(.is-story) .lp-cta .sq-btn-ghost:hover { border-color: rgba(255, 255, 255, .4); }
.lp-stage:not(.is-story) :is(.lp-whole, .lp-mob-full) { background: rgba(255, 255, 255, .08); color: #f4f5f7; border-color: rgba(255, 255, 255, .2); }
.lp-stage:not(.is-story) .lp-device, .lp-stage:not(.is-story) .lp-mob-win { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), inset 0 0 0 1px rgba(255, 255, 255, .07), 0 0 0 1px rgba(255, 255, 255, .06),
    0 2px 2px rgba(0, 0, 0, .5), 0 60px 140px -40px rgba(62, 106, 225, .5); }
.lp-stage:not(.is-story) .lp-shadow { background: radial-gradient(closest-side, rgba(150, 175, 255, .22), rgba(150, 175, 255, 0)); }
.lp-devnote.is-low { display: none; }

.lp-kicker { display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 10px; margin: 0; font-size: 14px; font-weight: 500; color: var(--sq-ink-3); }
/* .sqh h1 (Home.vue) resets margins: win on specificity so the auto margins centre the box. */
.lp-stage .lp-hero h1 { margin: 18px auto 0; padding: 0; border: 0; max-width: 620px; font-size: clamp(38px, 10vw, 60px); line-height: 1.02; font-weight: 600; letter-spacing: -.045em; color: var(--sq-ink); text-wrap: balance; }
.lp-lead { margin: 18px auto 0 !important; max-width: 600px; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); text-wrap: pretty; }
.lp-cta { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 26px; }
.lp-cta .sq-btn { flex: 1 1 0; min-height: 50px; padding: 0 16px; }
.lp-note-r { display: none; }
.lp-devnote { margin: 22px auto 0 !important; max-width: 34em; font-size: 13.5px; line-height: 1.5; color: var(--sq-ink-3); }
.lp-live { position: relative; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--sq-accent); }
.lp-live::after { content: ""; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--sq-accent); opacity: 0; animation: lp-ping 2.2s ease-out infinite; }

/* The panel: the glass-fronted module, a thin dark border round a real capture. */
.sq-js .lp:not(.lp-ready) .lp-shadow { visibility: hidden; animation: lp-unhide 0s linear 2.5s forwards; }
@keyframes lp-unhide { to { visibility: visible; } }
.lp-enter { position: relative; animation: lp-enter 1s var(--ease) both; }
.lp-panel > .lp-enter { transform-origin: 50% 80%; animation: lp-cam 1.4s var(--ease) both; }
/* Held at its first pose, screen already painted, until the capture is decoded. */
.sq-js .lp:not(.lp-go) .lp-panel > .lp-enter { animation-play-state: paused; }
.lp-device { position: relative; padding: clamp(5px, 1%, 11px); border-radius: clamp(12px, 1.7vw, 20px); background: #0d0e11;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), inset 0 0 0 1px rgba(255, 255, 255, .05),
    0 2px 3px rgba(16, 24, 40, .12), 0 40px 90px -30px rgba(16, 24, 40, .34); transition: box-shadow .7s ease; }
.lp-screen { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(4px, .55vw, 8px); background: #f6f6f6; container-type: inline-size; }
.lp-cam { position: absolute; inset: 0; }
.lp-scr { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity .45s ease; }
.lp-scr.on { opacity: 1; }
.lp-scr picture, .lp-scr picture > img, .lp-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.lp-svg { opacity: 0; transition: opacity .25s ease; }
.lp-scr-live.is-lit .lp-svg, .lp-mob .lp-svg { opacity: 1; }
.lp-glass { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none;
  background: linear-gradient(115deg, rgba(255, 255, 255, .10), rgba(255, 255, 255, 0) 40%); }
.lp-glare { position: absolute; top: -10%; bottom: -10%; left: -30%; width: 160%; pointer-events: none; transform: translate3d(20%, 0, 0); opacity: .5;
  background: linear-gradient(105deg, rgba(255, 255, 255, 0) 38%, rgba(255, 255, 255, .16) 45%, rgba(255, 255, 255, .04) 50%, rgba(255, 255, 255, 0) 55%); mix-blend-mode: screen; }
.lp-tap { position: absolute; width: 7%; aspect-ratio: 1; margin: -3.5% 0 0 -3.5%; border-radius: 50%; background: rgba(23, 26, 32, .18); opacity: 0; transform: scale(.3); pointer-events: none; }
.lp-tap.go { animation: lp-tap .9s var(--ease) both; }
.lp-shadow { position: absolute; z-index: 0; height: 28px; border-radius: 50%; background: radial-gradient(closest-side, rgba(16, 24, 40, .24), rgba(16, 24, 40, 0)); filter: blur(8px); pointer-events: none; }
.lp-whole { display: none; }
/* The note: plain muted text under the glass, never inside the turned panel. */
.lp-chip { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; gap: 10px; margin: 22px 0 0 !important; color: var(--sq-ink-3); font: 500 13px/1.3 var(--sq-font); text-align: center; }

/* Spotlights: a light vignette with a feathered edge round the card, the rest
   of the screen still in colour; the card is lifted, its own pixels forward
   with a soft shadow. */
.lp-spot { position: absolute; z-index: 3; border-radius: 1.6cqw; opacity: 0; pointer-events: none; transition: opacity .45s ease; }
.lp-spot::before, .lp-spot::after { content: ""; position: absolute; border-radius: inherit; }
.lp-spot::before { inset: -4cqw; box-shadow: 0 0 0 100cqw rgba(10, 12, 16, .18); filter: blur(4cqw); }
.lp-spot::after { inset: 0; background: var(--bg, none) no-repeat; background-size: var(--bs, auto); background-position: var(--bp, 0 0); transition: transform .6s var(--ease), box-shadow .6s var(--ease); }
.lp-spot.is-lift::after { box-shadow: 0 0 0 1px rgba(16, 24, 40, .06); }
.lp-spot.on { opacity: 1; }
.lp-spot.is-lift.on::after { transform: scale(1.06); box-shadow: 0 2.4cqw 4.8cqw rgba(0, 0, 0, .18), 0 0 0 1px rgba(16, 24, 40, .06); }
/* Labels: under the glass, a hairline up to it. */
.lp-lab { position: absolute; top: calc(100% + 30px); transform: translate(-50%, 6px); padding: 9px 15px; border-radius: 999px; white-space: nowrap; opacity: 0; pointer-events: none;
  background: var(--sq-surface); color: var(--sq-ink); font: 600 14px/1 var(--sq-font); box-shadow: 0 0 0 1px var(--sq-line), 0 10px 28px -12px rgba(16, 24, 40, .25);
  transition: opacity .35s ease, transform .5s var(--ease), background .6s ease, color .6s ease; }
.lp-lab::before { content: ""; position: absolute; left: 50%; bottom: 100%; width: 1px; height: 24px; background: linear-gradient(rgba(62, 106, 225, 0), rgba(62, 106, 225, .8)); }
.lp-lab.on { opacity: 1; transform: translate(-50%, 0); }

/* Phones: two close-ups, the replay running in each. */
@media (max-width: 699px) {
  .lp-stage:not(.is-whole) .lp-panel { display: none; }
  .lp-stage:not(.is-whole) .lp-mob { display: grid; }
  /* .lp-stage: a later figure reset would otherwise zero the margin. */
  .lp-stage .lp-mob { position: relative; z-index: 1; width: 100%; max-width: 440px; gap: 10px; margin: 28px 0 0; }
  .lp-mob-win { padding: 6px; border-radius: 18px; background: #0d0e11; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), 0 30px 60px -30px rgba(16, 24, 40, .4); }
  .lp-mob-scr { position: relative; overflow: hidden; border-radius: 12px; background: #f6f6f6; aspect-ratio: var(--w) / var(--h); }
  .lp-mob-scr picture, .lp-mob-scr picture > img, .lp-mob-scr .lp-svg { position: absolute; display: block; max-width: none; inset: auto; height: auto;
    width: calc(1024 / var(--w) * 100%); aspect-ratio: 1024 / 600; left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
  .lp-mob-scr picture > img { left: 0; top: 0; width: 100%; }
  .lp-mob-cap { display: flex; align-items: center; gap: 10px; margin-top: 6px; font-size: 13px; line-height: 1.4; color: var(--sq-ink-3); text-align: left; }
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
  .lp-stage { padding: 56px 32px 8px; }
  .lp-panel { width: min(100%, 1044px); margin-top: 48px; perspective: 1800px; }
  .lp-device { transform: rotateX(8deg); transform-origin: 50% 100%; }
  .lp-chip { display: flex; }
}
@media (min-width: 1024px) {
  .lp-stage .lp-hero h1 { font-size: clamp(56px, 5.6vw, 80px); }
  .lp-device { transform: rotateX(5deg); }
}
/* Tablets in landscape and small laptops: two-line headline, the panel high
   enough that most of it is in the first view, the release note under it. */
@media (min-width: 900px) and (max-width: 1179px) {
  .lp-stage { padding-top: 30px; }
  .lp-hero { max-width: 860px; }
  .lp-stage .lp-hero h1 { max-width: 820px; margin-top: 14px; font-size: 46px; }
  .lp-lead { max-width: 720px; margin-top: 14px !important; font-size: 17px; }
  .lp-cta { margin-top: 20px; }
  .lp-panel { width: min(100%, 860px); margin-top: 30px; }
  .lp-device { transform: rotateX(4deg); }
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
    --W: min(1044px, 100vw - 2 * var(--pad) - var(--col) - var(--gap), (var(--Hs) - 150px) / 0.6);
    /* The panel's centre: about 110 px under the nav, never below the middle. */
    --pc: min(var(--Hs) / 2, 104px + var(--W) * 0.31); }
  @supports (height: 100svh) { .lp-stage { --Hs: calc(100svh - var(--vp-nav-height)); } }
  /* The words and the chapters share the left column. */
  .lp-hero { position: absolute; left: var(--pad); top: 0; height: calc(2 * var(--pc)); width: var(--col); max-width: none; display: flex; align-items: center; text-align: left; will-change: transform, opacity; }
  .lp-hero-in { padding-bottom: 2vh; }
  .lp-kicker { justify-content: flex-start; }
  .lp-stage .lp-hero h1 { margin: 22px 0 0; max-width: none; font-size: clamp(42px, min(4.2vw, 7.4vh), 66px); line-height: 1.0; }
  .lp-lead { margin: 22px 0 0 !important; max-width: 30em; font-size: clamp(17px, 1.25vw, 19px); }
  .lp-cta { justify-content: flex-start; flex-wrap: nowrap; margin-top: 30px; }
  .lp-devnote { margin: 26px 0 0 !important; }
  .lp-cta .sq-btn { padding: 0 20px; white-space: nowrap; }
  .lp-panel { position: absolute; left: calc(100% - var(--pad) - var(--W) / 2); top: var(--pc); width: var(--W); margin: 0; perspective: none; will-change: transform;
    /* Close to the hero pose the script sets: turned towards the words. */
    transform: translate(-50%, -50%) translate3d(-10px, 0, 0) perspective(2400px) rotateX(2deg) rotateY(-6deg); }
  .lp-shadow { display: block; }
  .lp-device { transform: none; }
  .lp-chip { position: absolute; margin: 0 !important; transform: translateX(-50%); white-space: nowrap; }
  /* Placed by the script under the panel; until then it is not shown, so it never shifts. */
  .sq-js .lp:not(.lp-ready) .lp-chip { visibility: hidden; }
  .lp-caps { display: flex; flex-direction: column; justify-content: center; position: absolute; z-index: 2; left: var(--pad); top: 0; bottom: 0;
    width: var(--col); opacity: 0; transition: opacity .5s ease; pointer-events: none; }
  .lp-stage.is-story .lp-caps { opacity: 1; pointer-events: auto; }
  .lp-stage.is-story :is(.lp-bloom, .lp-key, .lp-floor) { opacity: 0; }
  .lp-key { background: radial-gradient(40% 50% at calc(100% - var(--pad) - var(--W) / 2) var(--pc), rgba(255, 255, 255, .95), rgba(255, 255, 255, 0) 72%); }
  .lp-stage.is-dark .lp-night { opacity: 1; }
  .lp-glow { background: radial-gradient(34% 40% at calc(100% - var(--pad) - var(--W) / 2) calc(var(--pc) + 4%), rgba(62, 106, 225, .30), rgba(62, 106, 225, 0) 70%),
    radial-gradient(52% 62% at calc(100% - var(--pad) - var(--W) / 2) var(--pc), rgba(26, 32, 48, .95), rgba(13, 17, 23, 0) 75%); }
  .lp-lab { display: block; }
  .lp-cue { position: absolute; z-index: 2; left: calc(100% - var(--pad) - var(--W) / 2); top: min(calc(var(--pc) + var(--W) * .3 + 76px), calc(var(--Hs) - 84px)); transform: translateX(-50%);
    display: inline-flex; flex-direction: column; align-items: center; gap: 10px; color: #a9adb6 !important; font: 500 13px/1 var(--sq-font); text-decoration: none; }
  .lp-cue:hover { color: #fff !important; }
  .lp-stage.is-story .lp-cue { pointer-events: none; }
  .lp-cue-line { position: relative; width: 1px; height: 34px; overflow: hidden; background: rgba(255, 255, 255, .16); }
  .lp-cue-line::after { content: ""; position: absolute; left: 0; top: -40%; width: 1px; height: 40%; background: #9db5f5; animation: lp-cue 1.8s var(--ease) infinite; }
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
.lp-still.sqh-wrap { display: grid; gap: clamp(56px, 8vw, 104px); margin-top: clamp(64px, 9vw, 112px); }
.lp-still-row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(20px, 4vw, 56px); align-items: center; }
.lp-still-row:nth-child(even) { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); }
.lp-still-row:nth-child(even) > .sq-shot { order: 2; }
.lp-still-row h2 { margin: 10px 0 0; padding: 0; border: 0; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.06; font-weight: 600; letter-spacing: -.035em; color: var(--sq-ink); }
.lp-still-row .lp-cap-t { margin-top: 12px !important; }
@media (max-width: 760px) {
  .lp-still-row, .lp-still-row:nth-child(even) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .lp-still-row > .sq-shot, .lp-still-row:nth-child(even) > .sq-shot { order: 2; margin-top: 4px; }
}

@keyframes lp-enter { from { transform: translate3d(0, 56px, 0); } to { transform: none; } }
@keyframes lp-cam { from { transform: perspective(2000px) rotateX(14deg) translate3d(0, 48px, 0) scale(.96); } to { transform: perspective(2000px) rotateX(0deg) translate3d(0, 0, 0) scale(1); } }
@keyframes lp-cue { from { transform: translateY(0); } to { transform: translateY(350%); } }
@keyframes lp-tap { 0% { opacity: 0; transform: scale(.3); } 18% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.6); } }
@keyframes lp-ping { 0% { opacity: .6; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.4); } }
/* Transform only: the headline is painted from the first frame. */
@keyframes lp-rise-k { from { transform: translate3d(0, 14px, 0); } to { transform: none; } }
.lp-rise { animation: lp-rise-k .8s var(--ease) both; }
.lp-d2 { animation-delay: .08s; } .lp-d3 { animation-delay: .14s; }

/* Reduced motion: no pin, no entrance, no loop, no tilt, no spotlight. The
   panel shows the saved shot, a real capture; the overlay stays hidden. */
@media (prefers-reduced-motion: reduce) {
  .lp-rise, .lp-enter, .lp-live::after, .lp-cue-line::after { animation: none !important; }
  .lp-svg { display: none; }
  .lp-note-t { display: none; }
  .lp-note-r { display: inline; }
  .lp-device { transform: none !important; }
  .lp-glass { display: none; }
  .lp-scr, .lp-cap, .lp-night { transition: none; }
}
</style>

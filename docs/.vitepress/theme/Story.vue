<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import Panel from './Panel.vue'
import { mountShot, SHOT, type ShotView } from './shot'
import { INSTALLER } from './site'

// The landing hero and its scroll story. One panel: centred under the
// headline and tilted back, replaying a shot; then it rises, flattens and
// moves to the right while the page scrolls through six chapters, and a
// camera inside the glass moves to what each chapter describes. Every screen
// is the panel's own capture; the live shot is that capture with its moving
// values redrawn from the fixture's samples by the firmware's rules (see
// shot.ts). Scroll drives transforms and opacity only.
//
// The pinned story needs a wide, tall window and motion. Everywhere else
// (phones, tablets, short windows, reduced motion) the hero is a plain layout
// and the chapters follow as a stacked list; CSS decides with the same media
// query as PINNED, so nothing jumps when the script runs.

const shot = (id: string) => `/screens/${id}.webp`
const PINNED = '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'

type Cap = { n: string; label: string; title: string; text: string }
const caps: Cap[] = [
  { n: '01', label: 'Home', title: 'Home',
    text: 'The coffee in the hopper and its rest window, the recipe’s dose, yield, ratio and time, and your scale, grinder and machine with their state. One blue button for the next step: Start brew.' },
  { n: '02', label: 'Dose', title: 'Dose, grind, ready',
    text: 'The dose locks in when the scale is still. Each grind is recorded from the Motto80: collar, burr and feeder speed, grind time. When the boiler is at its target the panel says Ready to pull, and you start the shot on the machine.' },
  { n: '03', label: 'Shot', title: 'The shot, live',
    text: 'Cup weight in 120-pixel numerals. Pressure, pump flow, cup weight, weight flow and boiler, drawn four times a second against the machine’s targets and your best-rated shot of this coffee. Scroll to run it.' },
  { n: '04', label: 'Saved', title: 'Saved when the shot ends',
    text: 'Ratio, time, first drip, peak pressure, the grind used and the full curve. Rate it, pull it again or keep it as a recipe. Shots under 5 s are not kept.' },
  { n: '05', label: 'Pour-over', title: 'Pour-over, step by step',
    text: 'Each pour has a target weight and time. Your scale fills it in live, and the finished brew is drawn over the plan.' },
  { n: '06', label: 'Journal', title: 'Journal',
    text: 'Every brew with its curve and rating. Compare two shots side by side, or open one and pull it again.' },
]

// The camera inside the glass: [progress in the chapter, focus x, focus y, zoom],
// in the panel's 1024 x 600 pixels. Callouts name only what the screen shows.
type Key = [number, number, number, number]
type Callout = { from: number; to: number; x: number; y: number; label: string; side?: 'l' | 'r' | 't' }
type Chapter = { cap: number; span: number; cam: Key[]; co?: Callout[]; dark?: boolean }
const CH: Chapter[] = [
  { cap: 0, span: 0.6, cam: [[0, 512, 300, 1], [1, 512, 300, 1]],
    co: [{ from: 0.3, to: 1, x: 894, y: 296, label: 'The next step', side: 't' }] },
  { cap: 1, span: 0.8, cam: [[0, 512, 300, 1], [0.22, 200, 200, 1.35], [0.44, 200, 200, 1.35], [0.54, 512, 300, 1.05], [0.72, 200, 200, 1.35], [1, 200, 200, 1.35]],
    co: [{ from: 0.2, to: 0.46, x: 300, y: 205, label: 'Dose from the scale', side: 'r' }, { from: 0.68, to: 1, x: 300, y: 350, label: 'You start the shot', side: 'r' }] },
  { cap: 2, span: 1.15, dark: true,
    cam: [[0, 512, 300, 1], [0.1, 512, 300, 1], [0.3, 200, 200, 1.4], [0.46, 200, 200, 1.4], [0.58, 700, 290, 1.35], [0.74, 700, 290, 1.35], [0.86, 512, 300, 1], [1, 512, 300, 1]],
    co: [{ from: 0.27, to: 0.48, x: 300, y: 228, label: 'Cup weight', side: 'r' },
      { from: 0.57, to: 0.76, x: 600, y: 257, label: 'Pressure against the machine’s target', side: 't' },
      { from: 0.86, to: 1, x: 560, y: 494, label: 'Estimated finish', side: 't' }] },
  { cap: 3, span: 0.6, dark: true, cam: [[0, 512, 300, 1], [0.35, 200, 220, 1.25], [1, 200, 220, 1.25]],
    co: [{ from: 0.5, to: 1, x: 268, y: 382, label: 'Rated with a tap', side: 'r' }] },
  { cap: 4, span: 0.85, cam: [[0, 512, 300, 1], [0.2, 200, 200, 1.3], [0.42, 200, 200, 1.3], [0.52, 512, 300, 1.05], [0.7, 735, 330, 1.35], [1, 735, 330, 1.35]],
    co: [{ from: 0.68, to: 1, x: 622, y: 268, label: 'This brew against the plan', side: 'r' }] },
  { cap: 5, span: 0.7, cam: [[0, 512, 300, 1], [1, 512, 300, 1]] },
]
const T = 0.7 // hero to the story
// Kept in step with --lp-len in the CSS: 1 + T + the spans + a short hold.
const firstScreen = ['home', 'dose', 'shot', 'shot-done', 'pour', 'journal']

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
  { id: 'shot', cap: 2, crop: '14,62,424,468', alt: 'A live shot at 14.5 s: 10.7 g of 36.0 g, 9.0 bar, first drip at 7.3 s and on pace, with the extraction chart.' },
  { id: 'shot-done', cap: 3, crop: '14,62,424,468' },
  { id: 'pour', cap: 4, crop: '14,62,424,468' },
  { id: 'journal', cap: 5, crop: '478,62,532,470' },
]
const altOf = (s: { id: string; alt?: string }) => s.alt || lateScreens.find((x) => x.id === s.id)!.alt

const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const heroText = ref<HTMLElement | null>(null)
const shadow = ref<HTMLElement | null>(null)
const caps$ = ref<HTMLElement | null>(null)
const fillBar = ref<HTMLElement | null>(null)
const cam = ref<HTMLElement | null>(null)
const svg = ref<SVGSVGElement | null>(null)
const cvs = ref<HTMLCanvasElement | null>(null)
const tap = ref<HTMLElement | null>(null)
const glare = ref<HTMLElement | null>(null)
const coEls = ref<HTMLElement[]>([])

const screen = ref('shot')
const cap = ref(-1)
const dark = ref(false)
const ready = ref(false)
const whole = ref(false)
const liveOk = ref(false)
const liveImg = ref<HTMLImageElement | null>(null)
const want = reactive<Record<string, boolean>>({})
const loaded = reactive<Record<string, boolean>>({})
// Every callout of every chapter, flat, with its chapter.
const callouts = CH.flatMap((c, ch) => (c.co || []).map((o) => ({ ...o, ch })))

let view: ShotView | null = null
let raf = 0, timer = 0, visible = true, reduced = false, pinned = false, mq: MediaQueryList | null = null
let L = { vw: 0, vh: 0, W: 0, hs: 1, dx: 0, dy: 0, stick: 0 }
let eNow = 0, tShot = 0
let mx = 0, my = 0, mxT = 0, myT = 0
let last = 0, heroT = 0, cycle = 0, lastTapKey = '', camKey = '', coKey = ''

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// Every replay starts at 14 s: from there the firmware's pace pill reads
// "On pace" to the end. Before it, this sample shot's slow start shows the
// amber "Running slow" warning, which is right on the panel but the wrong
// first impression of a shot that ends on time.
const START = 14
tShot = START
const smooth = (x: number) => x * x * (3 - 2 * x)
const need = (...ids: string[]) => { for (const id of ids) want[id] = true }
// Switch to a capture only once it has arrived; until then the panel keeps
// what it shows.
const show = (id: string) => { if (id === 'shot' || loaded[id]) screen.value = id; else need(id) }

function clearInline() {
  for (const el of [panel.value, heroText.value, caps$.value, shadow.value, glare.value, cam.value]) el?.removeAttribute('style')
  for (const el of coEls.value) el?.removeAttribute('style')
}

function layout() {
  const st = stage.value!
  const cw = cam.value?.offsetWidth || panel.value?.clientWidth || 400
  if (!pinned) { clearInline(); view?.density((cw * (window.devicePixelRatio || 1)) / 1024); return }
  const vw = st.clientWidth, vh = st.clientHeight
  // The panel's box is the story size, laid out by the CSS from the window
  // alone, so the script never moves it: every pose is a transform.
  const p = panel.value!
  const W = p.offsetWidth, cx = p.offsetLeft, cy = p.offsetTop
  const h = heroText.value!
  const textBottom = h.offsetTop + h.offsetHeight
  const hw = Math.min(1120, vw * 0.8)
  const heroTop = textBottom + Math.max(28, vh * 0.05)
  L = { vw, vh, W, hs: hw / W, dx: vw / 2 - cx, dy: heroTop + (hw * 0.62) / 2 - cy, stick: parseFloat(getComputedStyle(st).top) || 0 }
  const s = shadow.value!
  s.style.width = hw * 0.9 + 'px'; s.style.left = vw / 2 - hw * 0.45 + 'px'; s.style.top = heroTop + hw * 0.62 * 0.93 + 'px'
  // Sharp enough for the camera's closest zoom.
  view?.density((W * 2 * (window.devicePixelRatio || 1)) / 1024)
}

function pose(e: number) {
  const k = 1 - e, hs = L.hs + (1 - L.hs) * e
  const kx = 1 - smooth(clamp((e - 0.1) / 0.9))
  const tx = 18 * k - my * 2.5 * k, ty = mx * 3 * k
  panel.value!.style.transform =
    `translate(-50%,-50%) translate3d(${(L.dx * kx).toFixed(1)}px,${(L.dy * k).toFixed(1)}px,0) perspective(2200px) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg) scale(${hs.toFixed(4)})`
  glare.value!.style.transform = `translate3d(${(10 + e * 36 + mx * 5).toFixed(1)}%,0,0)`
  glare.value!.style.opacity = (0.75 * (1 - e) + 0.12).toFixed(3)
  const h = heroText.value!
  h.style.opacity = String(clamp(1 - e * 3.2))
  h.style.transform = `translate3d(0,${(-e * 110).toFixed(1)}px,0)`
  h.style.visibility = e > 0.34 ? 'hidden' : ''
  shadow.value!.style.opacity = String(clamp(1 - e * 1.8))
}

// The camera: interpolate focus and zoom between keys, then place the screen
// so the focus moves towards the centre without uncovering an edge.
function camAt(keys: Key[], l: number): [number, number, number] {
  let i = 0
  while (i < keys.length - 1 && l > keys[i + 1][0]) i++
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]
  const u = b[0] > a[0] ? smooth(clamp((l - a[0]) / (b[0] - a[0]))) : 1
  return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]
}
let C = { tx: 0, ty: 0, s: 1 }
function setCam(fx: number, fy: number, s: number) {
  const tx = clamp(512 - s * fx, 1024 * (1 - s), 0), ty = clamp(300 - s * fy, 600 * (1 - s), 0)
  C = { tx, ty, s }
  const key = `${tx.toFixed(1)},${ty.toFixed(1)},${s.toFixed(3)}`
  if (key === camKey) return
  camKey = key
  cam.value!.style.transform = `translate3d(${((tx / 1024) * 100).toFixed(3)}%,${((ty / 600) * 100).toFixed(3)}%,0) scale(${s.toFixed(4)})`
}
function placeCallouts(ch: number, l: number) {
  const on: number[] = []
  callouts.forEach((o, i) => { if (o.ch === ch && l >= o.from && l <= o.to) on.push(i) })
  callouts.forEach((o, i) => {
    const el = coEls.value[i]
    if (!el) return
    const vis = on.includes(i)
    el.classList.toggle('on', vis)
    if (vis) { el.style.left = ((C.tx + C.s * o.x) / 1024) * 100 + '%'; el.style.top = ((C.ty + C.s * o.y) / 600) * 100 + '%' }
  })
  coKey = on.join(',')
}
function hideCallouts() { if (coKey !== 'none') { coEls.value.forEach((el) => el?.classList.remove('on')); coKey = 'none' } }

function tapAt(x: number, y: number, key: string) {
  if (lastTapKey === key) return
  lastTapKey = key
  const el = tap.value!
  el.style.left = (x / 1024) * 100 + '%'
  el.style.top = (y / 600) * 100 + '%'
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go')
}

// The hero loop: the shot runs in real time from 14 s to its stop, the saved
// shot is rated, Home, Start brew, and round again from 14 s.
function hero(dt: number) {
  heroT += dt
  const run = SHOT.end - START, hold = 1.2, done = 4.6, home = 2.8
  if (heroT > run + hold + done + home) { heroT = 0; cycle++; lastTapKey = ''; return hero(0) }
  if (heroT > run - 8) need('shot-done', 'home')
  if (heroT < run + hold) { show('shot'); view!.render(Math.min(SHOT.end, START + heroT)) }
  else if (heroT < run + hold + done) { show('shot-done'); if (heroT > run + hold + 1.8 && screen.value === 'shot-done') tapAt(217, 382, 'star' + cycle) }
  else { show('home'); if (heroT > run + hold + done + home - 1.3 && screen.value === 'home') tapAt(894, 304, 'brew' + cycle) }
}

function story(s: number) {
  let i = 0, acc = 0
  while (i < CH.length - 1 && s >= acc + CH[i].span) acc += CH[i++].span
  const l = clamp((s - acc) / CH[i].span)
  cap.value = CH[i].cap
  dark.value = !!CH[i].dark
  if (i === 0) { show('home'); if (l > 0.4) tapAt(894, 304, 'story-brew'); else lastTapKey = '' }
  else if (i === 1) show(l < 0.5 ? 'dose' : 'ready')
  else if (i === 2) {
    const target = START + clamp((l - 0.05) / 0.8) * (SHOT.end - START)
    tShot += (target - tShot) * 0.2
    if (Math.abs(target - tShot) < 0.02) tShot = target
    show('shot'); view!.render(tShot)
  } else if (i === 3) { show('shot-done'); if (l > 0.45) tapAt(217, 382, 'story-star'); }
  else if (i === 4) show(l < 0.47 ? 'pour' : 'pour-done')
  else show(l < 0.5 ? 'journal' : 'compare')
  if (i !== 3 && i !== 0) lastTapKey = ''
  const [fx, fy, z] = camAt(CH[i].cam, l)
  setCam(fx, fy, z)
  placeCallouts(i, l)
  need('home', 'dose', 'ready', 'shot-done')
  if (s > 0.8) need('pour', 'pour-done', 'journal', 'compare')
  const total = CH.reduce((a, c) => a + c.span, 0)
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
    pose(eNow)
    const s = (y - T * vh) / vh
    if (s < -T * 0.35) {
      hero(dt); cap.value = -1; dark.value = false
      setCam(512, 300, 1); hideCallouts()
      fillBar.value!.style.transform = 'scaleX(0)'
      if (s > -T * 0.9) need('home', 'dose')
    } else { tShot = Math.max(START, tShot); story(Math.max(0, s)) }
    document.documentElement.classList.toggle('sq-nav-dark', dark.value && r.bottom > L.stick + 40)
    raf = requestAnimationFrame(frame)
  } else {
    hero(dt)
    timer = window.setTimeout(() => frame(performance.now()), 250)
  }
}
function kick() { if (!raf && !timer && visible && !reduced) raf = requestAnimationFrame(frame) }

function goTo(ch: number) {
  const vh = L.vh, base = root.value!.getBoundingClientRect().top + window.scrollY - L.stick
  let acc = 0
  for (let i = 0; i < ch; i++) acc += CH[i].span
  window.scrollTo({ top: base + (T + acc + CH[ch].span * (ch === 2 ? 0.55 : 0.45)) * vh, behavior: 'smooth' })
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
const onMode = () => {
  pinned = !!mq?.matches; screen.value = 'shot'; cap.value = -1; dark.value = false; heroT = 0
  document.documentElement.classList.remove('sq-nav-dark')
  cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0; camKey = ''
  layout(); if (pinned) pose(0); kick()
}
function toggleWhole() { whole.value = !whole.value; requestAnimationFrame(layout) }

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ready.value = true
  if (liveImg.value?.complete && liveImg.value.naturalWidth) liveOk.value = true
  if (reduced) return // the <picture> already shows the real mid-shot capture; nothing moves
  mq = window.matchMedia(PINNED)
  pinned = mq.matches
  view = mountShot(svg.value!, cvs.value!)
  layout()
  hero(0)
  if (pinned) pose(0)
  // Fonts settle the numeral widths; draw again once they are in.
  const F = "'Hanken Grotesk'"
  Promise.all(['300 128px', '400 15px', '500 17px', '600 18px'].map((f) => document.fonts?.load(`${f} ${F}`, '0123456789.g')))
    .catch(() => {}).then(() => { view?.redraw(); layout(); if (pinned) pose(eNow) })
  io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; visible = inView && !document.hidden; if (!inView) document.documentElement.classList.remove('sq-nav-dark'); kick() })
  io.observe(root.value!)
  ro = new ResizeObserver(() => { layout(); kick() })
  ro.observe(stage.value!)
  mq.addEventListener('change', onMode)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('visibilitychange', onVis)
  kick()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); clearTimeout(timer); io?.disconnect(); ro?.disconnect(); mq?.removeEventListener('change', onMode)
  window.removeEventListener('pointermove', onMove)
  document.removeEventListener('visibilitychange', onVis)
  document.documentElement.classList.remove('sq-nav-dark')
})
</script>

<template>
  <section ref="root" class="lp" :class="{ 'lp-ready': ready }" aria-label="Sipquel">
    <div ref="stage" class="lp-stage" :class="{ 'is-story': cap >= 0, 'is-dark': dark, 'is-whole': whole }">
      <div class="lp-bg" aria-hidden="true"><span class="lp-bloom" /><span class="lp-night" /></div>

      <div ref="heroText" class="lp-hero">
        <p class="lp-kicker lp-rise"><span class="sq-pill is-accent">Beta</span><span>GUITION JC1060P470C · ESP32-P4 · 1024 × 600</span></p>
        <h1 class="lp-rise">Firmware for the 7-inch panel on your coffee bench.</h1>
        <p class="lp-lead lp-rise lp-d2">It reads a Gaggiuino, a BOOKOO Motto80 and a Bluetooth scale live, writes a recipe’s targets to the machine and grinder, and saves every shot with its curve.</p>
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
        <p class="lp-note lp-rise lp-d4"><span class="lp-live" aria-hidden="true" /><span class="lp-note-t">The panel’s shot screen. The numbers and curves replay a sample shot by the firmware’s rules.</span><span class="lp-note-r">The panel’s shot screen, 14.5 s into a sample shot.</span></p>
      </div>

      <span ref="shadow" class="lp-shadow" aria-hidden="true" />
      <div ref="panel" class="lp-panel">
        <div class="lp-enter">
          <div class="lp-device">
            <div class="lp-screen">
              <div ref="cam" class="lp-cam">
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
                <span ref="tap" class="lp-tap" aria-hidden="true" />
              </div>
              <span v-for="(o, i) in callouts" :key="i" :ref="(el) => { if (el) coEls[i] = el as HTMLElement }" class="lp-co" :class="'is-' + (o.side || 'r')" aria-hidden="true">
                <i /><b>{{ o.label }}</b>
              </span>
            </div>
            <span class="lp-glass" aria-hidden="true"><span ref="glare" class="lp-glare" /></span>
          </div>
        </div>
      </div>
      <button type="button" class="lp-whole" :aria-pressed="whole" @click="toggleWhole">{{ whole ? 'Show the numbers up close' : 'Show the whole screen' }}</button>

      <div ref="caps$" class="lp-caps" :aria-hidden="cap < 0">
        <div class="lp-rail" role="group" aria-label="Chapters">
          <span class="lp-rail-track"><span ref="fillBar" class="lp-rail-fill" /></span>
          <button v-for="(c, k) in caps" :key="c.label" type="button" :class="{ on: cap === k }" :tabindex="cap < 0 ? -1 : 0" @click="goTo(k)">{{ c.label }}</button>
        </div>
        <div class="lp-cap-stack">
          <article v-for="(c, k) in caps" :key="k" class="lp-cap" :class="{ on: cap === k, past: cap > k }" :aria-hidden="cap !== k">
            <p class="lp-cap-k"><span>{{ c.n }}</span>{{ c.label }}</p>
            <h2>{{ c.title }}</h2>
            <p class="lp-cap-t">{{ c.text }}</p>
          </article>
        </div>
        <a class="lp-skip" href="#after-story" :tabindex="cap < 0 ? -1 : 0">Skip the tour <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>

  <!-- Phones, tablets and reduced motion: the same chapters, stacked. -->
  <section class="lp-still sqh-wrap" aria-label="How a brew goes">
    <article v-for="s in still" :key="s.id" class="lp-still-row" :class="{ 'is-dark': s.cap === 2 }" data-reveal>
      <Panel :src="shot(s.id)" :alt="altOf(s)" :crop="s.crop" />
      <div>
        <p class="lp-cap-k"><span>{{ caps[s.cap].n }}</span>{{ caps[s.cap].label }}</p>
        <h2>{{ caps[s.cap].title }}</h2>
        <p class="lp-cap-t">{{ caps[s.cap].text.replace(' Scroll to run it.', '') }}</p>
      </div>
    </article>
  </section>
  <span id="after-story" />
</template>

<style>
/* ------------------------------------------------------------ the flow hero
   (phones, tablets, short windows and reduced motion) */
.lp { position: relative; --lp-len: 6.4; --ease: cubic-bezier(.2, .8, .2, 1); }
.Layout:has(.lp) .VPLocalNav { display: none; }
.lp-stage { position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; padding: 28px 16px 8px; overflow: clip; }
.lp-hero { position: relative; z-index: 2; width: 100%; max-width: 940px; text-align: center; }
.lp-panel { position: relative; z-index: 1; width: 100%; margin: 28px 0 0; }
.lp-shadow, .lp-caps { display: none; }

.lp-bg, .lp-bg > span { position: absolute; inset: 0; pointer-events: none; }
.lp-bg { z-index: -1; background: radial-gradient(120% 70% at 50% 0%, #fff 0%, var(--sq-bg) 62%); }
.lp-bloom { background: radial-gradient(60% 34% at 50% 62%, rgba(62, 106, 225, .14), rgba(62, 106, 225, 0) 70%); transition: opacity .8s ease; }
.lp-night { background: #0b0c0f; opacity: 0; transition: opacity .7s var(--ease); }

.lp-kicker { display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 10px; margin: 0; font-size: 14px; font-weight: 500; color: var(--sq-ink-3); }
.lp-hero h1 { margin: 18px auto 0; padding: 0; border: 0; max-width: 16ch; font-size: clamp(38px, 10vw, 60px); line-height: 1.0; font-weight: 600; letter-spacing: -.045em; color: var(--sq-ink); text-wrap: balance; }
.lp-lead { margin: 18px auto 0 !important; max-width: 640px; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); text-wrap: pretty; }
.lp-cta { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 24px; }
.lp-cta .sq-btn { flex: 1 1 0; min-height: 50px; padding: 0 16px; }
.lp-note { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 18px auto 0 !important; max-width: 640px; font-size: 13px; line-height: 1.45; color: var(--sq-ink-4); text-align: left; }
.lp-note-r { display: none; }
.lp-live { position: relative; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--sq-accent); }
.lp-live::after { content: ""; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--sq-accent); opacity: 0; animation: lp-ping 2.2s ease-out infinite; }

/* The panel: the glass-fronted module, a thin dark border round a real capture. */
.sq-js .lp:not(.lp-ready) .lp-shadow { visibility: hidden; animation: lp-unhide 0s linear 2.5s forwards; }
@keyframes lp-unhide { to { visibility: visible; } }
.lp-enter { animation: lp-enter 1s var(--ease) both; }
.lp-device { position: relative; padding: clamp(5px, 1%, 11px); border-radius: clamp(12px, 1.7vw, 20px); background: #0d0e11;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), inset 0 0 0 1px rgba(255, 255, 255, .05),
    0 2px 3px rgba(16, 24, 40, .12), 0 40px 90px -30px rgba(16, 24, 40, .34); }
.lp-screen { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(4px, .55vw, 8px); background: #f6f6f6; }
.lp-screen::after { content: ""; position: absolute; inset: 0; z-index: 4; background: #050608; pointer-events: none; animation: lp-power .6s ease .15s both; }
.lp-cam { position: absolute; inset: 0; transform-origin: 0 0; }
.lp-scr { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity .45s ease; }
.lp-scr.on { opacity: 1; }
.lp-scr picture, .lp-scr picture > img, .lp-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.lp-svg { opacity: 0; transition: opacity .25s ease; }
.lp-scr-live.is-lit .lp-svg { opacity: 1; }
.lp-glass { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none;
  background: linear-gradient(115deg, rgba(255, 255, 255, .10), rgba(255, 255, 255, 0) 40%); }
.lp-glare { position: absolute; top: -10%; bottom: -10%; left: -30%; width: 160%; pointer-events: none; transform: translate3d(10%, 0, 0); opacity: .5;
  background: linear-gradient(105deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, .14) 42%, rgba(255, 255, 255, .03) 50%, rgba(255, 255, 255, 0) 58%); mix-blend-mode: screen; }
.lp-tap { position: absolute; width: 7%; aspect-ratio: 1; margin: -3.5% 0 0 -3.5%; border-radius: 50%; background: rgba(23, 26, 32, .18); opacity: 0; transform: scale(.3); pointer-events: none; }
.lp-tap.go { animation: lp-tap .9s var(--ease) both; }
.lp-shadow { position: absolute; z-index: 0; height: 60px; border-radius: 50%; background: radial-gradient(closest-side, rgba(16, 24, 40, .30), rgba(16, 24, 40, 0)); filter: blur(14px); pointer-events: none; }
.lp-whole { display: none; }

/* Callouts: a dot on the screen and a label on a hairline. */
.lp-co { position: absolute; z-index: 3; width: 0; height: 0; opacity: 0; transition: opacity .35s ease; pointer-events: none; }
.lp-co.on { opacity: 1; }
.lp-co i { position: absolute; left: -7px; top: -7px; width: 14px; height: 14px; border-radius: 50%; background: rgba(62, 106, 225, .22); box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px var(--sq-accent); }
.lp-co b { position: absolute; white-space: nowrap; padding: 7px 12px; border-radius: 999px; background: rgba(13, 14, 17, .86); color: #fff; font: 600 13px/1 var(--sq-font);
  letter-spacing: -.005em; box-shadow: 0 6px 20px rgba(0, 0, 0, .18); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.lp-co b::before { content: ""; position: absolute; background: rgba(13, 14, 17, .5); }
.lp-co.is-r b { left: 30px; top: -14px; } .lp-co.is-r b::before { right: 100%; top: 50%; width: 22px; height: 1px; }
.lp-co.is-l b { right: 30px; top: -14px; } .lp-co.is-l b::before { left: 100%; top: 50%; width: 22px; height: 1px; }
.lp-co.is-t b { left: 0; bottom: 28px; transform: translateX(-50%); } .lp-co.is-t b::before { left: 50%; top: 100%; width: 1px; height: 20px; }

/* Phones: a close-up of the live numerals, the replay still running in it. */
@media (max-width: 699px) {
  .lp-stage:not(.is-whole) .lp-screen { aspect-ratio: 424 / 468; }
  .lp-stage:not(.is-whole) .lp-cam { inset: auto; left: calc(-14 / 424 * 100%); top: calc(-62 / 468 * 100%); width: calc(1024 / 424 * 100%); height: calc(600 / 468 * 100%); }
  .lp-panel { max-width: 420px; }
  .lp-whole { display: inline-flex; align-items: center; gap: 8px; margin: 16px auto 0; min-height: 44px; padding: 0 18px; border: 1px solid var(--sq-surface-3); border-radius: 999px;
    background: var(--sq-surface); color: var(--sq-ink); font: 600 14px/1 var(--sq-font); cursor: pointer; }
}
@media (min-width: 640px) {
  .lp-cta .sq-btn { flex: 0 0 auto; padding: 0 26px; }
  .lp-lead { font-size: 18px; }
}
@media (min-width: 700px) {
  .lp-stage { padding: 52px 32px 8px; }
  .lp-panel { width: min(100%, 980px); margin-top: 40px; perspective: 1800px; }
  .lp-device { transform: rotateX(8deg); transform-origin: 50% 100%; }
}
@media (min-width: 1024px) {
  .lp-hero h1 { font-size: clamp(56px, 5.6vw, 84px); max-width: 16ch; }
  .lp-device { transform: none; }
}

/* ---------------------------------------------------------- pinned story */
@media (min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference) {
  .lp { height: calc((100vh - var(--vp-nav-height)) * var(--lp-len)); height: calc((100svh - var(--vp-nav-height)) * var(--lp-len)); }
  .lp-stage { display: block; position: sticky; top: var(--vp-nav-height); height: calc(100vh - var(--vp-nav-height)); height: calc(100svh - var(--vp-nav-height));
    padding: 0; overflow: hidden; contain: layout paint;
    --Hs: calc(100vh - var(--vp-nav-height)); --pad: max(48px, (100vw - 1440px) / 2);
    --W: min(1100px, 59vw, (var(--Hs) - 120px) / 0.62); }
  @supports (height: 100svh) { .lp-stage { --Hs: calc(100svh - var(--vp-nav-height)); } }
  .lp-hero { position: absolute; left: 0; right: 0; top: clamp(20px, 4.5vh, 56px); width: min(1080px, 92vw); margin: 0 auto; will-change: transform, opacity; }
  .lp-hero h1 { font-size: clamp(46px, min(4.9vw, 7.6vh), 76px); max-width: 21ch; margin-top: 14px; }
  .lp-lead { font-size: clamp(17px, 1.3vw, 19px); margin-top: 16px !important; }
  .lp-cta { margin-top: 22px; }
  .lp-note { margin-top: 14px !important; }
  .lp-panel { position: absolute; left: calc(100% - var(--pad) - var(--W) / 2); top: calc(var(--Hs) / 2 + 6px); width: var(--W); margin: 0; perspective: none; will-change: transform;
    /* Close to the hero pose the script sets: centred, under the words, tilted back. */
    transform: translate(-50%, -50%) translate3d(calc(50vw - 100vw + var(--pad) + var(--W) / 2), calc(var(--Hs) * .5 + 90px), 0) perspective(2200px) rotateX(18deg) scale(1.36); }
  .lp-shadow { display: block; }
  .lp-caps { display: flex; flex-direction: column; justify-content: center; position: absolute; z-index: 2; left: var(--pad); top: 0; bottom: 0;
    width: calc(100vw - 2 * var(--pad) - var(--W) - 48px); max-width: 520px; opacity: 0; transition: opacity .5s ease; pointer-events: none; }
  .lp-stage.is-story .lp-caps { opacity: 1; pointer-events: auto; }
  .lp-stage.is-story .lp-bloom { opacity: 0; }
  .lp-stage.is-dark .lp-night { opacity: 1; }
  .lp-still { display: none !important; }
}
@media (min-width: 1024px) and (min-height: 640px) and (max-height: 780px) and (prefers-reduced-motion: no-preference) {
  .lp-lead { font-size: 16.5px; }
  .lp-note { display: none; }
}

/* Captions, in the left column. */
.lp-rail { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; padding-top: 12px; }
.lp-rail-track { position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 1px; background: var(--sq-surface-3); overflow: hidden; transition: background .6s ease; }
.lp-rail-fill { position: absolute; inset: 0; background: var(--sq-accent); transform-origin: 0 50%; transform: scaleX(0); }
.lp-rail button { padding: 6px 0; border: 0; background: none; font: 500 13.5px/1.2 var(--sq-font); color: var(--sq-ink-4); cursor: pointer; transition: color .3s ease; }
.lp-rail button:hover { color: var(--sq-ink-2); }
.lp-rail button.on { color: var(--sq-ink); font-weight: 600; }
.lp-cap-stack { position: relative; height: 300px; margin-top: 36px; }
.lp-cap { position: absolute; inset: 0; opacity: 0; visibility: hidden; transform: translate3d(0, 28px, 0);
  transition: opacity .4s ease, transform .6s var(--ease), visibility 0s linear .4s; }
.lp-cap.past { transform: translate3d(0, -20px, 0); }
.lp-cap.on { opacity: 1; visibility: visible; transform: none; transition-delay: .06s, .06s, 0s; }
.lp-cap-k { margin: 0 !important; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); transition: color .6s ease; }
.lp-cap-k span { margin-right: 10px; color: var(--sq-ink-4); font-variant-numeric: tabular-nums; }
.lp-cap h2 { margin: 14px 0 0; padding: 0; border: 0; font-size: clamp(32px, 3.2vw, 48px); line-height: 1.02; font-weight: 600; letter-spacing: -.04em; color: var(--sq-ink); transition: color .6s ease; }
.lp-cap-t { margin: 18px 0 0 !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); transition: color .6s ease; }
.lp-skip { align-self: flex-start; margin-top: 8px; font-size: 13.5px; font-weight: 500; color: var(--sq-ink-4) !important; text-decoration: none; }
.lp-skip:hover { color: var(--sq-ink) !important; }
/* The dark chapters. */
.lp-stage.is-dark .lp-cap h2 { color: #f2f3f5; }
.lp-stage.is-dark .lp-cap-t { color: #a9adb6; }
.lp-stage.is-dark .lp-cap-k { color: #9db5f5; }
.lp-stage.is-dark .lp-rail-track { background: rgba(255, 255, 255, .14); }
.lp-stage.is-dark .lp-rail button { color: #7d818a; }
.lp-stage.is-dark .lp-rail button.on { color: #fff; }
.lp-stage.is-dark .lp-rail button:hover, .lp-stage.is-dark .lp-skip:hover { color: #fff !important; }
.lp-stage.is-dark .lp-device { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), inset 0 0 0 1px rgba(255, 255, 255, .08), 0 0 0 1px rgba(255, 255, 255, .04), 0 50px 120px -30px rgba(62, 106, 225, .35); }
.lp-device { transition: box-shadow .7s ease; }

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
@keyframes lp-power { from { opacity: 1; } to { opacity: 0; } }
@keyframes lp-tap { 0% { opacity: 0; transform: scale(.3); } 18% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.6); } }
@keyframes lp-ping { 0% { opacity: .6; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.4); } }
/* Transform only: the headline is painted from the first frame. */
@keyframes lp-rise-k { from { transform: translate3d(0, 14px, 0); } to { transform: none; } }
.lp-rise { animation: lp-rise-k .8s var(--ease) both; }
.lp-d2 { animation-delay: .08s; } .lp-d3 { animation-delay: .14s; } .lp-d4 { animation-delay: .2s; }

/* Reduced motion: no pin, no entrance, no loop, no tilt, no camera. The panel
   shows the saved shot, a real capture; the overlay stays hidden. */
@media (prefers-reduced-motion: reduce) {
  .lp-rise, .lp-enter, .lp-screen::after, .lp-live::after { animation: none !important; }
  .lp-screen::after { opacity: 0; }
  .lp-svg { display: none; }
  .lp-note-t { display: none; }
  .lp-note-r { display: inline; }
  .lp-device { transform: none !important; }
  .lp-glass { display: none; }
  .lp-scr, .lp-cap, .lp-night { transition: none; }
}
</style>

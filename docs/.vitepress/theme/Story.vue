<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import { mountShot, SHOT, type ShotView } from './shot'
import { INSTALLER, KOFI_URL } from './site'

// The landing hero and its scroll story. One panel: tilted on the bench and
// playing a shot in the hero, then straightening into the centre and staying
// there while the page scrolls through four journeys. Every screen is the
// panel's own capture; the live shot is that capture with its moving values
// redrawn from the same samples by the firmware's own rules (see shot.ts).
// Scroll position drives transforms and opacity only.
//
// The pinned story needs a wide, tall window and motion. Everywhere else
// (phones, tablets, short windows, reduced motion) the hero is a plain
// layout and the journeys follow as a stacked list; CSS decides with the
// same media query as PINNED below, so nothing moves when the script runs.

const shot = (id: string) => `/screens/${id}.webp`
const PINNED = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'

type Cap = { n: string; label: string; title: string; text: string }
const caps: Cap[] = [
  { n: '01', label: 'Home', title: 'Your whole bench, at a glance.',
    text: 'The coffee and how fresh it is, the recipe’s dose, yield, ratio and time, your devices, and one blue button: Start brew.' },
  { n: '02', label: 'The shot, live', title: 'Every gram, as it lands.',
    text: 'Cup weight in big numerals, pressure and flow against the recipe, and a finish time it keeps predicting. Scroll to run the shot.' },
  { n: '02', label: 'Saved and rated', title: 'In the journal before you sip.',
    text: 'Ratio, time, first drip and peak pressure are saved the moment the shot ends. Tap the stars, pull it again or keep it as a recipe.' },
  { n: '03', label: 'Pour-over', title: 'Every pour, against the plan.',
    text: 'Bloom, pour and swirl step by step. Your scale fills each step live, and the finished brew is laid over the plan.' },
  { n: '04', label: 'Journal', title: 'A journal that writes itself.',
    text: 'Every shot and pour with its dose, yield, ratio, time, curve and rating. Open one and pull it again.' },
]
// Chapters of the pinned story, in viewport heights of scroll.
const CH = [
  { cap: 0, span: 0.5 }, { cap: 1, span: 0.95 }, { cap: 2, span: 0.5 }, { cap: 3, span: 0.75 }, { cap: 4, span: 0.55 },
]
const T = 0.65 // hero to centre
// Kept in step with --lp-len in the CSS (1 + T + the spans).
const rail = [{ label: 'Home', ch: 0 }, { label: 'Shot', ch: 1 }, { label: 'Pour-over', ch: 3 }, { label: 'Journal', ch: 4 }]

const lateScreens = [
  { id: 'home', alt: 'Home: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out in 30 s, scale, grinder and machine connected, and Start brew.' },
  { id: 'shot-done', alt: 'Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, saved and rated four stars.' },
  { id: 'pour', alt: 'A guided Better 1-Cup on a V60 at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g, on pace against the plan.' },
  { id: 'pour-done', alt: 'Brew complete in 3:01: 250 g of water at 1:16.7, every pour against the plan, saved and rated five stars.' },
  { id: 'journal', alt: 'The journal: the latest Kenya Gatomboya AA shots with dose, yield, ratio, time and rating, the newest one open with its pressure curve.' },
]
// The stacked story: phones, tablets and reduced motion.
const still = [
  { id: 'home', cap: 0 }, { id: 'shot-done', cap: 2 }, { id: 'pour', cap: 3 }, { id: 'journal', cap: 4 },
]
const works = [
  { name: 'Gaggiuino' }, { name: 'BOOKOO Motto80' }, { name: 'BOOKOO Themis' },
  { name: 'GaggiMate', s: 'experimental' }, { name: 'Fellow Stagg EKG', s: 'experimental' },
  { name: '12 Bluetooth scale families', s: 'next release', href: '/guide/devices#bluetooth-scales' },
]
const words = ['From', 'bag', 'to', 'cup', 'without', 'thinking.']

const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const heroText = ref<HTMLElement | null>(null)
const strip = ref<HTMLElement | null>(null)
const shadow = ref<HTMLElement | null>(null)
const caps$ = ref<HTMLElement | null>(null)
const fillBar = ref<HTMLElement | null>(null)
const svg = ref<SVGSVGElement | null>(null)
const cvs = ref<HTMLCanvasElement | null>(null)
const tap = ref<HTMLElement | null>(null)
const glare = ref<HTMLElement | null>(null)

const screen = ref('shot')
const cap = ref(-1)
const ready = ref(false)
// The redrawn values wait for the capture under them.
const liveOk = ref(false)
const liveImg = ref<HTMLImageElement | null>(null)
const want = reactive<Record<string, boolean>>({})
const loaded = reactive<Record<string, boolean>>({})

let view: ShotView | null = null
let raf = 0, timer = 0, visible = true, reduced = false, pinned = false, mq: MediaQueryList | null = null
let L = { vw: 0, vh: 0, W: 0, cx: 0, cy: 0, hs: 1, dx: 0, dy: 0, rx: 0, ry: 0, rz: 0, stick: 0 }
let eNow = 0, tShot = START
let mx = 0, my = 0, mxT = 0, myT = 0
let last = 0, heroT = 0, cycle = 0, lastTapKey = ''

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// Every replay starts at 14 s: from there the firmware's pace pill reads
// "On pace" to the end. Before it, this sample shot's slow start shows the
// amber "Running slow" warning, which is right on the panel but the wrong
// first impression of a shot that ends on time.
const START = 14
const smooth = (x: number) => x * x * (3 - 2 * x)
const need = (...ids: string[]) => { for (const id of ids) want[id] = true }
// Switch to a capture only once it has arrived; until then the panel keeps
// what it shows.
const show = (id: string) => { if (id === 'shot' || loaded[id]) screen.value = id; else need(id) }

function clearInline() {
  for (const el of [panel.value, heroText.value, caps$.value, shadow.value, strip.value, glare.value])
    el?.removeAttribute('style')
}

// The right-most ink of the hero copy: the headline's words, the lead's lines,
// the buttons and ticks (boxes would overstate a ragged paragraph).
function textRight() {
  const h = heroText.value
  if (!h) return 0
  let r = 0
  h.querySelectorAll('.lp-w, .lp-kicker, .lp-cta > *, .lp-ticks li').forEach((e) => { r = Math.max(r, e.getBoundingClientRect().right) })
  const lead = h.querySelector('.lp-lead')
  if (lead) { const rg = document.createRange(); rg.selectNodeContents(lead); for (const q of rg.getClientRects()) r = Math.max(r, q.right) }
  return r - (stage.value?.getBoundingClientRect().left || 0)
}

function layout() {
  const st = stage.value!
  if (!pinned) { clearInline(); view?.density(((panel.value?.clientWidth || 400) * (window.devicePixelRatio || 1)) / 1024); return }
  const vw = st.clientWidth, vh = st.clientHeight
  const sh = strip.value ? strip.value.offsetHeight + 28 : 90
  // The panel's box is the centred story size, laid out by the CSS from the
  // window alone, so the script never moves it: every pose is a transform.
  const p = panel.value!
  const W = p.offsetWidth, H = W * 0.62, cy = p.offsetTop
  const right = Math.max(20, (vw - 1760) / 2)
  let hw = Math.min(vw * 0.62, 1120, (vh - sh - 96) / 0.7)
  let cxh = vw - right - hw * 0.5
  // Keep the tilted panel clear of the words. Turned away on its left, its
  // left edge shows about 0.43 of its width from the centre, its right 0.515.
  const tr = textRight()
  if (tr) {
    hw = Math.max(320, Math.min(hw, (vw - right - tr - 30) / 0.945))
    cxh = Math.min(Math.max(cxh, tr + 30 + hw * 0.43), vw - right - hw * 0.515)
  }
  // Centred in the room above the strip, level with the words.
  const cyh = (vh - sh) / 2 + 6
  L = { vw, vh, W, cx: p.offsetLeft, cy, hs: hw / W, dx: cxh - p.offsetLeft, dy: cyh - cy, rx: 9, ry: -24, rz: 1.5, stick: parseFloat(getComputedStyle(st).top) || 0 }
  const c = caps$.value!
  c.style.width = W + 'px'; c.style.left = L.cx - W / 2 + 'px'; c.style.top = cy + H / 2 + 26 + 'px'
  const s = shadow.value!
  s.style.width = hw * 1.02 + 'px'; s.style.left = cxh - hw * 0.5 + 'px'; s.style.top = cyh + (hw * 0.62) / 2 * 0.86 + 'px'
  view?.density((W * (window.devicePixelRatio || 1)) / 1024)
}

function pose(e: number) {
  const k = 1 - e, hs = L.hs + (1 - L.hs) * e
  // The panel starts across only once the words have mostly gone.
  const kx = 1 - smooth(clamp((e - 0.14) / 0.86))
  const tx = L.rx * k - my * 3 * k, ty = L.ry * k + mx * 5 * k
  panel.value!.style.transform =
    `translate(-50%,-50%) translate3d(${(L.dx * kx).toFixed(1)}px,${(L.dy * k).toFixed(1)}px,0) perspective(1600px) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg) rotateZ(${(L.rz * k).toFixed(2)}deg) scale(${hs.toFixed(4)})`
  glare.value!.style.transform = `translate3d(${(14 + e * 40 + mx * 5).toFixed(1)}%,0,0)`
  glare.value!.style.opacity = (0.8 * (1 - e) + 0.1).toFixed(3)
  const h = heroText.value!
  h.style.opacity = String(clamp(1 - e * 3.6))
  h.style.transform = `translate3d(0,${(-e * 90).toFixed(1)}px,0)`
  h.style.visibility = e > 0.3 ? 'hidden' : ''
  const w = strip.value!
  w.style.opacity = String(clamp(1 - e * 3.6))
  w.style.visibility = e > 0.3 ? 'hidden' : ''
  shadow.value!.style.opacity = String(clamp(1 - e * 1.6))
}

function tapAt(x: number, y: number, key: string) {
  if (lastTapKey === key) return
  lastTapKey = key
  const el = tap.value!
  el.style.left = (x / 1024) * 100 + '%'
  el.style.top = (y / 600) * 100 + '%'
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go')
}

// The hero loop: the shot runs in real time from 14 s to its stop, the saved
// shot is rated, Home, Start brew, and round again from 14 s, so the weight
// is always already counting and the pace pill always reads On pace.
function hero(dt: number) {
  heroT += dt
  const start = START
  const run = SHOT.end - start, hold = 1.2, done = 4.6, home = 2.8
  if (heroT > run + hold + done + home) { heroT = 0; cycle++; lastTapKey = ''; return hero(0) }
  if (heroT > run - 8) need('shot-done', 'home')
  if (heroT < run + hold) { show('shot'); view!.render(Math.min(SHOT.end, start + heroT)) }
  else if (heroT < run + hold + done) { show('shot-done'); if (heroT > run + hold + 1.8 && screen.value === 'shot-done') tapAt(217, 382, 'star' + cycle) }
  else { show('home'); if (heroT > run + hold + done + home - 1.3 && screen.value === 'home') tapAt(894, 304, 'brew' + cycle) }
}

function story(s: number) {
  let i = 0, acc = 0
  while (i < CH.length - 1 && s >= acc + CH[i].span) acc += CH[i++].span
  const l = s - acc
  cap.value = CH[i].cap
  if (i === 0) { show('home'); if (l > 0.3) tapAt(894, 304, 'story-brew'); else lastTapKey = '' }
  else if (i === 1) {
    const target = START + clamp((l - 0.04) / 0.82) * (SHOT.end - START)
    tShot += (target - tShot) * 0.2
    if (Math.abs(target - tShot) < 0.02) tShot = target
    show('shot'); view!.render(tShot)
  } else if (i === 2) show('shot-done')
  else if (i === 3) show(l < 0.37 ? 'pour' : 'pour-done')
  else show('journal')
  if (s > -0.2) need('home', 'shot-done')
  if (s > 0.25) need('pour', 'pour-done', 'journal')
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
    if (s < -T * 0.4) {
      hero(dt); cap.value = -1
      fillBar.value!.style.transform = 'scaleX(0)'
      if (s > -T * 0.9) need('home', 'shot-done')
    } else { tShot = Math.max(START, tShot); story(Math.max(0, s)) }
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
  window.scrollTo({ top: base + (T + acc + (ch === 1 ? 0.7 : 0.25)) * vh, behavior: 'smooth' })
}

let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null
const onMove = (ev: PointerEvent) => {
  if (ev.pointerType !== 'mouse') return
  mxT = (ev.clientX / window.innerWidth) * 2 - 1
  myT = (ev.clientY / window.innerHeight) * 2 - 1
}
const onVis = () => { visible = !document.hidden && inView; kick() }
let inView = true
const onMode = () => {
  pinned = !!mq?.matches; screen.value = 'shot'; cap.value = -1; heroT = 0
  cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0
  layout(); if (pinned) pose(0); kick()
}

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
  io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; visible = inView && !document.hidden; kick() })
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
})
</script>

<template>
  <section ref="root" class="lp" :class="{ 'lp-ready': ready }" aria-label="Sipquel, from bag to cup">
    <div ref="stage" class="lp-stage" :class="{ 'is-story': cap >= 0 }">
      <div class="lp-bg" aria-hidden="true"><span class="lp-bloom" /><span class="lp-floor" /></div>

      <div ref="heroText" class="lp-hero">
        <div class="lp-hero-top">
          <p class="lp-kicker lp-rise"><span class="sq-pill is-accent">Beta</span> For the 7-inch ESP32-P4 touch panel</p>
          <h1><template v-for="(w, i) in words" :key="i"><span class="lp-w" :style="{ '--i': i }">{{ w }}</span><br v-if="i === 3" class="lp-br">{{ i < words.length - 1 ? ' ' : '' }}</template></h1>
        </div>
        <div class="lp-hero-rest">
          <p class="lp-lead lp-rise lp-d2">Sipquel turns a 7-inch touchscreen into the dashboard of your coffee bench. It sets up your
            machine and grinder from a recipe, follows every shot live and keeps the journal for you.</p>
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
          <p class="lp-need lp-rise lp-d3">Runs on the GUITION 7-inch ESP32-P4 panel. <a href="/guide/hardware#where-to-buy">What to buy<span aria-hidden="true"> →</span></a></p>
          <ul class="lp-ticks lp-rise lp-d4">
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>No account</li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>No cloud</li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Signed updates over the air</li>
          </ul>
          <p class="lp-note lp-rise lp-d5"><span class="lp-live" aria-hidden="true" /><span class="lp-note-t">The panel’s real shot screen, replaying a sample shot</span><span class="lp-note-r">The panel’s real shot screen, 14.5 s into a sample shot</span></p>
          <a class="lp-kofi" :href="KOFI_URL" target="_blank" rel="noopener"><span aria-hidden="true">♥</span> Support Sipquel on Ko-fi<span class="sq-sr"> (opens in a new tab)</span></a>
        </div>
      </div>

      <span ref="shadow" class="lp-shadow" aria-hidden="true" />
      <div ref="panel" class="lp-panel">
        <div class="lp-enter">
          <div class="lp-device">
            <div class="lp-screen">
              <div class="lp-scr lp-scr-live" :class="{ on: screen === 'shot', 'is-lit': liveOk }" :aria-hidden="screen !== 'shot'">
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcset="/screens/shot.webp">
                  <img ref="liveImg" :src="shot('shot-live')" width="1024" height="600" fetchpriority="high" decoding="async" @load="liveOk = true"
                    alt="Sipquel's live shot screen: the cup weight in large numerals, pressure, pump flow and cup weight drawn against the recipe, the pace against the plan and the time it expects to finish.">
                </picture>
                <svg ref="svg" class="lp-svg" viewBox="0 0 1024 600" aria-hidden="true" />
                <canvas ref="cvs" class="lp-svg" aria-hidden="true" />
              </div>
              <img v-for="s in lateScreens" :key="s.id" class="lp-scr" :class="{ on: screen === s.id }" :src="want[s.id] ? shot(s.id) : undefined"
                width="1024" height="600" decoding="async" :alt="s.alt" :aria-hidden="screen !== s.id" @load="loaded[s.id] = true">
              <span ref="tap" class="lp-tap" aria-hidden="true" />
            </div>
            <span class="lp-glass" aria-hidden="true"><span ref="glare" class="lp-glare" /></span>
          </div>
        </div>
      </div>

      <div ref="strip" class="lp-works lp-rise lp-d5">
        <span class="lp-works-k">Works with</span>
        <ul>
          <li v-for="w in works" :key="w.name"><a v-if="w.href" :href="w.href">{{ w.name }}<small> · {{ w.s }}</small></a><template v-else>{{ w.name }}<small v-if="w.s"> · {{ w.s }}</small></template></li>
        </ul>
        <span class="lp-cue" aria-hidden="true">Scroll to pull a shot<i /></span>
      </div>

      <div ref="caps$" class="lp-caps" :aria-hidden="cap < 0">
        <div class="lp-rail" role="group" aria-label="Journeys">
          <span class="lp-rail-track"><span ref="fillBar" class="lp-rail-fill" /></span>
          <button v-for="(r, k) in rail" :key="r.label" type="button"
            :class="{ on: cap >= CH[r.ch].cap && (k === rail.length - 1 || cap < CH[rail[k + 1].ch].cap) }"
            :tabindex="cap < 0 ? -1 : 0" @click="goTo(r.ch)">{{ r.label }}</button>
          <a class="lp-skip" href="#after-story" :tabindex="cap < 0 ? -1 : 0">Skip the tour <span aria-hidden="true">↓</span></a>
        </div>
        <div class="lp-cap-stack">
          <article v-for="(c, k) in caps" :key="k" class="lp-cap" :class="{ on: cap === k, past: cap > k }" :aria-hidden="cap !== k">
            <div><p class="lp-cap-k"><span>{{ c.n }}</span>{{ c.label }}</p><h2>{{ c.title }}</h2></div>
            <p class="lp-cap-t">{{ c.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- Phones, tablets and reduced motion: the same journeys, stacked. -->
  <section class="lp-still sqh-wrap" aria-label="Four journeys">
    <article v-for="s in still" :key="s.id" class="lp-still-row" data-reveal>
      <div class="sq-panel"><div class="sq-panel-screen"><img :src="shot(s.id)" width="1024" height="600" loading="lazy" decoding="async" :alt="lateScreens.find((x) => x.id === s.id)!.alt"></div></div>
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
.lp { position: relative; --lp-len: 4.9; }
.Layout:has(.lp) .VPLocalNav { display: none; }
.lp-stage { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "top" "panel" "rest" "works"; padding: 22px 16px 8px; overflow: clip; }
.lp-hero { display: contents; }
.lp-hero-top { grid-area: top; position: relative; z-index: 2; }
.lp-hero-rest { grid-area: rest; position: relative; z-index: 2; }
.lp-panel { grid-area: panel; position: relative; z-index: 1; margin: 20px -6px 4px; perspective: 1400px; }
.lp-device { transform: rotateX(8deg); transform-origin: 50% 100%; }
.lp-works { grid-area: works; position: relative; z-index: 2; }
.lp-shadow, .lp-caps { display: none; }

.lp-bg, .lp-bg > span { position: absolute; inset: 0; pointer-events: none; }
.lp-bg { z-index: -1; background: radial-gradient(120% 70% at 50% 0%, #fff 0%, var(--sq-bg) 62%);
  -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent); mask-image: linear-gradient(to bottom, #000 72%, transparent); }
.lp-bloom { background: radial-gradient(70% 30% at 50% 36%, rgba(62, 106, 225, .16), rgba(62, 106, 225, 0) 70%),
  radial-gradient(40% 22% at 70% 44%, rgba(255, 196, 140, .14), rgba(255, 196, 140, 0) 70%); transition: opacity .8s ease; }
.lp-floor { top: auto !important; height: 30%; background: linear-gradient(to bottom, rgba(23, 26, 32, 0), rgba(23, 26, 32, .035)); transition: opacity .6s ease; }

.lp-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0; font-size: 15px; color: var(--sq-ink-3); font-weight: 500; }
.lp-hero h1 { margin: 16px 0 0; padding: 0; border: 0; font-size: clamp(40px, 10.6vw, 64px); line-height: 1.0; font-weight: 600; letter-spacing: -.048em; color: var(--sq-ink); }
.lp-w { display: inline-block; animation: lp-word .42s cubic-bezier(.2, .8, .2, 1) calc(var(--i) * 30ms) both; }
.lp-lead { margin: 18px 0 0 !important; max-width: 520px; font-size: 16.5px; line-height: 1.55; color: var(--sq-ink-3); text-wrap: pretty; }
@media (min-width: 1024px) { .lp-lead { text-wrap: balance; } }
.lp-cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 22px; }
.lp-cta .sq-btn { flex: 1 1 0; min-height: 50px; padding: 0 14px; white-space: nowrap; }
.lp-ticks { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 18px 0 0; padding: 0; list-style: none; font-size: 14px; font-weight: 500; color: var(--sq-ink-2); }
.lp-ticks li { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
.lp-ticks svg { width: 16px; height: 16px; fill: none; stroke: var(--sq-good); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.lp-note { display: flex; align-items: center; gap: 10px; margin: 14px 0 0 !important; font-size: 13.5px; color: var(--sq-ink-3); }
.lp-need { margin: 16px 0 0 !important; font-size: 14.5px; line-height: 1.5; color: var(--sq-ink-3); }
.lp-need a { color: var(--sq-accent-ink); font-weight: 600; text-decoration: none; white-space: nowrap; }
.lp-need a:hover { text-decoration: underline; text-underline-offset: 3px; }
/* Phones reach the nav's Ko-fi item only through the menu: a quiet line here. */
.lp-kofi { display: none; align-items: center; gap: 7px; margin-top: 12px; font-size: 14px; font-weight: 600; color: var(--sq-ink-2); text-decoration: none; }
.lp-kofi > span:first-child { color: #e8534f; }
@media (max-width: 767px) { .lp-kofi { display: inline-flex; } }
.lp-note-r { display: none; }
.lp-live { position: relative; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--sq-accent); }
.lp-live::after { content: ""; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--sq-accent); opacity: 0; animation: lp-ping 2.2s ease-out infinite; }

/* Works with: real devices, with their status. */
.lp-works { display: flex; align-items: baseline; gap: 10px 20px; flex-wrap: wrap; margin: 30px 0 0; padding-top: 18px; border-top: 1px solid var(--sq-line); }
.lp-works-k { font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--sq-ink-3); }
.lp-works ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 18px; }
.lp-works li { margin: 0; font-size: 14.5px; font-weight: 600; letter-spacing: -.01em; color: var(--sq-ink-2); }
.lp-cue { display: none; }
.lp-works li small { font-weight: 500; font-size: 12.5px; color: var(--sq-ink-3); }
.lp-works li a { color: inherit; text-decoration: none; }
.lp-works li a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* The panel. Its floor shadow waits, unseen, until the script has placed it
   (and shows after 2.5 s if the script never runs). */
.sq-js .lp:not(.lp-ready) .lp-shadow { visibility: hidden; animation: lp-unhide 0s linear 2.5s forwards; }
@keyframes lp-unhide { to { visibility: visible; } }
.lp-enter { animation: lp-enter 1.1s cubic-bezier(.16, .84, .24, 1) .02s both; }
.lp-device { position: relative; padding: 1.7%; border-radius: clamp(12px, 2.1vw, 26px);
  background: linear-gradient(145deg, #2a2d33 0%, #0e0f12 38%, #0b0c0e 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08), inset 0 1px 0 rgba(255, 255, 255, .14),
    0 2px 4px rgba(16, 24, 40, .1), 0 40px 80px -30px rgba(16, 24, 40, .45), 0 0 120px -20px rgba(62, 106, 225, .22); }
.lp-screen { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(4px, .6vw, 8px); background: #f6f6f6; }
.lp-screen::after { content: ""; position: absolute; inset: 0; background: #050608; pointer-events: none; animation: lp-power .7s ease .22s both; }
.lp-scr { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity .45s ease, transform .6s cubic-bezier(.2, .7, .2, 1); transform: scale(1.012); }
.lp-scr.on { opacity: 1; transform: none; }
.lp-scr picture, .lp-scr picture > img, .lp-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.lp-svg { opacity: 0; transition: opacity .25s ease; }
.lp-scr-live.is-lit .lp-svg { opacity: 1; }
.lp-glass { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.lp-glare { position: absolute; top: -10%; bottom: -10%; left: -30%; width: 160%; pointer-events: none; transform: translate3d(14%, 0, 0); opacity: .5;
  background: linear-gradient(105deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, .16) 42%, rgba(255, 255, 255, .04) 50%, rgba(255, 255, 255, 0) 58%); mix-blend-mode: screen; }
.lp-tap { position: absolute; width: 7%; aspect-ratio: 1; margin: -3.5% 0 0 -3.5%; border-radius: 50%; background: rgba(23, 26, 32, .18); opacity: 0; transform: scale(.3); pointer-events: none; }
.lp-tap.go { animation: lp-tap .9s cubic-bezier(.2, .7, .2, 1) both; }
.lp-shadow { position: absolute; z-index: 0; height: 46px; border-radius: 50%; background: radial-gradient(closest-side, rgba(16, 24, 40, .28), rgba(16, 24, 40, 0)); filter: blur(10px); pointer-events: none; }

@media (min-width: 640px) {
  .lp-stage { padding: 40px 32px 8px; }
  .lp-hero-top, .lp-hero-rest { text-align: center; }
  .lp-lead { margin-left: auto !important; margin-right: auto !important; font-size: 18px; }
  .lp-cta, .lp-ticks, .lp-note, .lp-works, .lp-works ul { justify-content: center; }
  .lp-cta .sq-btn { flex: 0 0 auto; padding: 0 24px; }
  .lp-panel { margin: 32px auto 8px; width: min(100%, 760px); }
}
/* Wide but not pinned (reduced motion or a short window): two columns, a flat panel. */
@media (min-width: 1024px) {
  .lp-stage { grid-template-columns: minmax(0, 500px) minmax(0, 1fr); grid-template-rows: auto auto auto; grid-template-areas: "top panel" "rest panel" "works works";
    column-gap: 56px; align-items: start; max-width: 1320px; margin: 0 auto; padding: clamp(36px, 6vh, 72px) 40px 8px; }
  .lp-hero-top, .lp-hero-rest { text-align: left; }
  .lp-hero-top { align-self: end; }
  .lp-lead { margin-left: 0 !important; }
  .lp-cta, .lp-ticks, .lp-note { justify-content: flex-start; }
  .lp-panel { align-self: center; width: auto; margin: 0; }
  .lp-device { transform: none; }
  .lp-hero h1 { font-size: clamp(52px, 5.2vw, 78px); }
  .lp-stage { overflow: visible; }
  .lp-bg { left: calc(50% - 50vw); right: calc(50% - 50vw); }
}

/* ---------------------------------------------------------- pinned story */
@media (min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .lp { height: calc((100vh - var(--vp-nav-height)) * var(--lp-len)); height: calc((100svh - var(--vp-nav-height)) * var(--lp-len)); }
  .lp-stage { display: block; position: sticky; top: var(--vp-nav-height); height: calc(100vh - var(--vp-nav-height)); height: calc(100svh - var(--vp-nav-height));
    max-width: none; margin: 0; padding: 0; overflow: hidden; contain: layout paint; }
  .lp-hero { display: flex; flex-direction: column; justify-content: center; position: absolute; z-index: 2; left: max(56px, calc((100% - 1560px) / 2)); top: 0; bottom: 64px;
    width: min(600px, max(39vw, 440px)); will-change: transform, opacity; }
  .lp-hero h1 { font-size: clamp(44px, min(5.45vw, 8.6vh), 88px); }
  .lp-hero-top { align-self: auto; }
  .lp-lead { font-size: clamp(17px, 1.3vw, 19px); }
  /* The box is the story's centred panel (layout() reads it back); the
     transform poses it in the hero, close to where the script will. */
  .lp-panel { --Hs: calc(100vh - var(--vp-nav-height)); --W: max(480px, min(1040px, 100vw - 96px, (var(--Hs) - 206px) / 0.62));
    --hw: min(62vw, 1120px, (var(--Hs) - 190px) / 0.7); --right: max(20px, (100vw - 1760px) / 2);
    --top: calc(max(20px, (var(--Hs) - var(--W) * 0.62 - 176px) / 2) + var(--W) * 0.31);
    position: absolute; left: 50%; top: var(--top); width: var(--W); margin: 0; will-change: transform; perspective: none;
    transform: translate(-50%, -50%) translate3d(calc(50vw - var(--right) - var(--hw) / 2), calc((var(--Hs) - 94px) / 2 + 6px - var(--top)), 0)
      perspective(1600px) rotateX(9deg) rotateY(-24deg) rotateZ(1.5deg) scale(.83); }
  @supports (height: 100svh) { .lp-panel { --Hs: calc(100svh - var(--vp-nav-height)); } }
  .lp-shadow { display: block; }
  .lp-caps { display: block; position: absolute; z-index: 2; left: 0; top: 0; opacity: 0; transition: opacity .5s ease; pointer-events: none; }
  .lp-stage.is-story .lp-caps { opacity: 1; pointer-events: auto; }
  .lp-stage.is-story .lp-floor { opacity: 0; }
  .lp-stage.is-story .lp-bloom { opacity: .5; }
  .lp-works { position: absolute; left: max(56px, calc((100% - 1560px) / 2)); right: max(56px, calc((100% - 1560px) / 2)); bottom: 26px; margin: 0; justify-content: flex-start; }
  .lp-bloom { background: radial-gradient(40% 46% at 68% 48%, rgba(62, 106, 225, .18), rgba(62, 106, 225, 0) 70%),
    radial-gradient(28% 28% at 76% 66%, rgba(255, 196, 140, .14), rgba(255, 196, 140, 0) 70%); }
  .lp-still { display: none !important; }
  .lp-works { align-items: center; }
  .lp-works ul { justify-content: flex-start; flex: 1 1 0; min-width: 0; }
  .lp-cue { display: none; align-items: center; gap: 10px; margin-left: auto; font-size: 13.5px; font-weight: 500; color: var(--sq-ink-3); white-space: nowrap; }
  .lp-cue i { position: relative; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid var(--sq-surface-3); }
  .lp-cue i::after { content: ""; position: absolute; left: 50%; top: 5px; width: 6px; height: 6px; margin-left: -3px; border-right: 1.6px solid var(--sq-ink-2); border-bottom: 1.6px solid var(--sq-ink-2);
    transform: rotate(45deg); animation: lp-cue 1.8s ease-in-out infinite; }
}
@media (min-width: 1440px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) { .lp-cue { display: inline-flex; } }
/* Below 1280 px the strip wraps onto two lines: keep the copy above it. */
@media (min-width: 1024px) and (max-width: 1279px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) { .lp-hero { bottom: 92px; } }
/* Short windows: the same copy, set a little tighter. */
@media (min-width: 1024px) and (min-height: 600px) and (max-height: 760px) and (prefers-reduced-motion: no-preference) {
  .lp-hero h1 { font-size: clamp(44px, min(5.45vw, 7.6vh), 88px); margin-top: 12px; }
  .lp-lead { margin-top: 12px !important; font-size: 16.5px; }
  .lp-cta { margin-top: 16px; }
  .lp-need { margin-top: 10px !important; }
  .lp-ticks { margin-top: 10px; }
  .lp-note { margin-top: 8px !important; }
}
@keyframes lp-cue { 0%, 100% { transform: translate3d(0, 0, 0) rotate(45deg); opacity: .9; } 50% { transform: translate3d(0, 4px, 0) rotate(45deg); opacity: .4; } }

/* Captions under the centred panel. */
.lp-rail { position: relative; display: flex; align-items: center; gap: 8px 28px; padding-top: 12px; }
.lp-rail-track { position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 1px; background: var(--sq-surface-3); overflow: hidden; }
.lp-rail-fill { position: absolute; inset: 0; background: var(--sq-accent); transform-origin: 0 50%; transform: scaleX(0); }
.lp-rail button { padding: 6px 0; border: 0; background: none; font: 500 13.5px/1.2 var(--sq-font); color: var(--sq-ink-3); cursor: pointer; transition: color .3s ease; }
.lp-rail button:hover { color: var(--sq-ink-2); }
.lp-rail button.on { color: var(--sq-ink); font-weight: 600; }
.lp-skip { margin-left: auto; font-size: 13.5px; font-weight: 500; color: var(--sq-ink-3) !important; text-decoration: none; }
.lp-skip:hover { color: var(--sq-ink) !important; }
.lp-cap-stack { position: relative; height: 104px; margin-top: 10px; }
.lp-cap { position: absolute; inset: 0; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); column-gap: 40px; align-items: start;
  opacity: 0; visibility: hidden; transform: translate3d(0, 26px, 0); transition: opacity .4s ease, transform .6s cubic-bezier(.16, .84, .24, 1), visibility 0s linear .4s; }
.lp-cap.past { transform: translate3d(0, -18px, 0); }
.lp-cap.on { opacity: 1; visibility: visible; transform: none; transition-delay: .06s, .06s, 0s; }
.lp-cap-k { margin: 0 !important; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); }
.lp-cap-k span { margin-right: 10px; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.lp-cap h2 { margin: 8px 0 0; padding: 0; border: 0; font-size: clamp(24px, 2.4vw, 34px); line-height: 1.12; font-weight: 600; letter-spacing: -.03em; color: var(--sq-ink); }
.lp-cap-t { margin: 2px 0 0 !important; font-size: 16px; line-height: 1.55; color: var(--sq-ink-3); }

/* The stacked journeys. */
/* .sqh-wrap (later in the bundle) resets margin: win on specificity. */
.lp-still.sqh-wrap { display: grid; gap: clamp(40px, 7vw, 88px); margin-top: clamp(56px, 8vw, 96px); }
.lp-still-row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(20px, 4vw, 48px); align-items: center; }
.lp-still-row:nth-child(even) { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); }
.lp-still-row:nth-child(even) > .sq-panel { order: 2; }
.lp-still-row h2 { margin: 8px 0 0; padding: 0; border: 0; font-size: clamp(24px, 3vw, 36px); line-height: 1.12; font-weight: 600; letter-spacing: -.03em; color: var(--sq-ink); }
.lp-still-row .lp-cap-t { margin-top: 10px !important; }
@media (max-width: 760px) {
  .lp-still-row, .lp-still-row:nth-child(even) { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .lp-still-row:nth-child(even) > .sq-panel { order: 0; }
  .lp-still .sq-panel { margin: 0 -6px; }
}

@keyframes lp-enter { from { opacity: 0; transform: translate3d(0, 48px, 0) scale(.95); } to { opacity: 1; transform: none; } }
@keyframes lp-power { from { opacity: 1; } to { opacity: 0; } }
@keyframes lp-tap { 0% { opacity: 0; transform: scale(.3); } 18% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.6); } }
@keyframes lp-ping { 0% { opacity: .6; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.4); } }
@keyframes lp-word { from { opacity: 0; transform: translate3d(0, .32em, 0); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes lp-rise-k { from { opacity: 0; transform: translate3d(0, 18px, 0); } to { opacity: 1; transform: none; } }
.lp-rise { animation: lp-rise-k .8s cubic-bezier(.16, .84, .24, 1) both; }
.lp-d2 { animation-delay: .16s; } .lp-d3 { animation-delay: .24s; } .lp-d4 { animation-delay: .32s; } .lp-d5 { animation-delay: .44s; }

/* Reduced motion: no pin, no entrance, no loop, no tilt. The panel shows the
   saved shot, a real capture; the overlay stays hidden. */
@media (prefers-reduced-motion: reduce) {
  .lp-rise, .lp-w, .lp-enter, .lp-screen::after, .lp-live::after { animation: none !important; }
  .lp-screen::after { opacity: 0; }
  .lp-svg { display: none; }
  .lp-note-t { display: none; }
  .lp-note-r { display: inline; }
  .lp-device { transform: none; }
  .lp-glass { display: none; }
  .lp-scr { transition: none; }
}
</style>

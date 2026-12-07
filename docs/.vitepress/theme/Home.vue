<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import ShotChart from './ShotChart.vue'
import Story from './Story.vue'
import { savedShot } from './shot'
import { INSTALLER, KOFI_URL, RELEASED } from './site'

// The landing in five acts: the Night hero and its story (Story.vue), the
// shot in numbers, what the panel does, the companion in a browser, and a
// dark finale of standby and install.
//
// Every screen is the panel's own capture, rendered by its LVGL code in the
// fixture runner from one curated bench: real coffee names, devices
// connected, one morning (Fri 20 Nov, 07:42). The house espresso pulled at
// 07:42 is the shot the hero replays, the numbers quote, the journal saves
// and standby shows as the last shot.
const shot = (id: string) => `/screens/${id}.webp`
const arrow = '<svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

// The 07:42 sample shot, as the journal saved it (journal, compare and standby agree).
const numbers = [
  { v: '18.0', u: 'g', k: 'in', s: 'Weighed on the scale' },
  { v: '36.2', u: 'g', k: 'out', s: 'Stop weight 36.0 g' },
  { v: '29.5', u: 's', k: 'time', s: 'Inside 30.0 ± 2.0 s' },
]

// What the panel does: four tiles, each a window cut from a real capture
// (x, y, w, h in the panel's 1024 x 600 pixels), never shown larger than the
// capture's own pixels, bleeding off the tile's corner. m: the window a phone shows.
type Tile = { id: string; src: string; cls?: string; h: string; p: string; crop: number[]; m?: number[]; alt: string }
const tiles: Tile[] = [
  { id: 'bench', src: 'ready', cls: 'is-wide', h: 'Targets, written to your gear',
    p: 'Set the bench writes the brew temperature, dose and stop weight to the Gaggiuino, and the preset and speeds to the Motto80. The collar stays by hand.',
    crop: [452, 300, 548, 224], alt: 'The espresso machine card on the panel: boiler target 93.0 °C and 80 % water, from fresh machine readings, with the Collar check, Devices and Set bench buttons.' },
  { id: 'bag', src: 'bag', h: 'Rest window from the roast date',
    p: 'Days since roast, the best-to day and the grams left after every brew.',
    crop: [24, 72, 392, 330], alt: 'Kenya Gatomboya AA at its peak: roasted 8 Nov 2026, day 12, in its window and best to day 28, 142 g of 250 g left, about 7 shots, in the hopper.' },
  { id: 'compare', src: 'compare', h: 'Two shots, side by side',
    p: 'Time, first drip, yield, grind and rating against this coffee’s best.',
    crop: [664, 72, 336, 326], alt: 'Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5.' },
  { id: 'tuner', src: 'tuner', cls: 'is-wide', h: 'Sweeter or brighter, in one tap',
    p: 'On the 4:6 recipe, Taste and Strength rewrite the pour plan as a Sipquel guide.',
    crop: [554, 192, 440, 228], alt: 'The 4:6 recipe’s steps on the panel.' },
]
// The tuner: the panel's own Taste choice, Balanced or Sweeter (two captures).
const taste = ref<'tuner' | 'recipe'>('tuner')
const bloom = ref(60)
let bloomRaf = 0
function setTaste(v: 'tuner' | 'recipe') {
  taste.value = v
  const to = v === 'recipe' ? 50 : 60, from = bloom.value, t0 = performance.now()
  cancelAnimationFrame(bloomRaf)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { bloom.value = to; return }
  const step = (now: number) => { const u = Math.min(1, (now - t0) / 420); bloom.value = Math.round(from + (to - from) * (1 - Math.pow(1 - u, 3))); if (u < 1) bloomRaf = requestAnimationFrame(step) }
  bloomRaf = requestAnimationFrame(step)
}

// Standby: the bench layout or Coffee News, the panel's two standby layouts.
// They take turns every 6 s until the switch is used. On a phone each shows
// as two readable windows of the same capture.
const standby = ref<'bench' | 'news'>('news')
let standbyAuto = 0
const pickStandby = (v: 'bench' | 'news') => { standby.value = v; clearInterval(standbyAuto); standbyAuto = 0 }
const standbyWins = {
  bench: [{ r: [48, 48, 470, 170], alt: 'The standby clock at 07:42.' },
    { r: [48, 272, 618, 248], alt: 'In the hopper: Kenya Gatomboya AA, day 12, 124 g left, in its best window. Last shot: 1:2.01 in 29.5 s, just now, four stars.' }],
  news: [{ r: [48, 48, 470, 170], alt: 'The standby clock at 20:42.' },
    { r: [48, 232, 928, 288], alt: 'A Coffee News story from Coffee Intelligence, 1 Dec 2026: Online reviews are losing credibility, but coffee shops still depend on them, with a QR code to read it.' }],
}
const cropVars = (r: number[]) => ({ '--x': r[0], '--y': r[1], '--w': r[2], '--h': r[3] })

const webPage = ref('web-shot')
const web = [
  { id: 'web-shot', t: 'Brew', alt: 'The companion’s Brew page 21 s into a shot: 26.0 g of 36.0 g in the cup, 7.7 bar, 1.8 g/s, the boiler at 93.1 °C, and the live chart of pressure, pump flow and cup weight.' },
  { id: 'web-journal', t: 'Journal', alt: 'The companion’s journal on a phone: today’s Kenya Gatomboya AA shot at 07:41, rated 4, and yesterday’s brews of the other coffees.' },
  { id: 'web-overview', t: 'Home', alt: 'The companion’s Home on a phone: the next shot, House espresso on Classic 9 bar: 18.0 g in, 36.0 g out, 1:2.0, 30 s, a Go to Brew button, and Kenya Gatomboya AA on day 12 of its rest window.' },
]

const vars = (r: number[], m?: number[]) => { const q = m ?? r; return { '--cx': r[0], '--cy': r[1], '--cw': r[2], '--ch': r[3], '--mx': q[0], '--my': q[1], '--mw': q[2], '--mh': q[3] } }

// As the band arrives the shot replays once: one time t sweeps the saved
// curve, the chart draws to t with a cursor on it, and out and time read the
// curve at t. The dose is a fixed fact and does not count. Never with reduced
// motion; the markup always holds the saved values.
const SAVED = savedShot()
const wAt = (t: number) => { const i = SAVED.t.findIndex((v) => v >= t); return SAVED.w[i < 0 ? SAVED.w.length - 1 : i] }
const play = ref<number | null>(null)
// Moving along the chart reads the saved curve at that second.
const scrub = ref<{ t: number; w: number } | null>(null)
const display = computed(() => (scrub.value ? [numbers[0].v, scrub.value.w.toFixed(1), scrub.value.t.toFixed(1)]
  : play.value != null ? [numbers[0].v, wAt(play.value).toFixed(1), play.value.toFixed(1)] : numbers.map((n) => n.v)))
let countRaf = 0
function countUp() {
  const t0 = performance.now(), D = 1600
  const step = (now: number) => {
    const u = Math.min(1, (now - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2
    play.value = u < 1 ? e * SAVED.end : null
    countRaf = u < 1 ? requestAnimationFrame(step) : 0
  }
  play.value = 0
  countRaf = requestAnimationFrame(step)
}

const page = ref<HTMLElement | null>(null)
const nums = ref<HTMLElement | null>(null)
const numsBand = ref<HTMLElement | null>(null)
const canReplay = ref(false)
let rio: IntersectionObserver | null = null
let nio: IntersectionObserver | null = null
let sio: IntersectionObserver | null = null
const night = ref<HTMLElement | null>(null)
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  canReplay.value = true
  // The band rests on the finished shot and replays it once, quickly, when
  // it is 40 % in view.
  if (nums.value && nums.value.getBoundingClientRect().top > window.innerHeight) {
    nio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { nio!.disconnect(); countUp() } }, { threshold: 0.4 })
    nio.observe(numsBand.value!)
  }
  // Standby takes turns while it is in view and nobody has chosen.
  sio = new IntersectionObserver((es) => {
    if (es[0].isIntersecting && !standbyAuto && sio) standbyAuto = window.setInterval(() => { standby.value = standby.value === 'news' ? 'bench' : 'news' }, 6000)
    else if (!es[0].isIntersecting && standbyAuto) { clearInterval(standbyAuto); standbyAuto = 0 }
  }, { threshold: 0.3 })
  sio.observe(night.value!)
  const els = page.value!.querySelectorAll<HTMLElement>('[data-reveal]')
  rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); rio!.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.height && r.top > window.innerHeight) { el.classList.add('rv'); rio!.observe(el) } })
})
onBeforeUnmount(() => {
  rio?.disconnect(); nio?.disconnect(); sio?.disconnect(); sio = null; clearInterval(standbyAuto); cancelAnimationFrame(countRaf); cancelAnimationFrame(bloomRaf)
  window.removeEventListener('scroll', onScroll); window.removeEventListener('scroll', onScrollEnd); clearTimeout(rvT); document.documentElement.classList.remove('sq-nav-dark2')
})
// When standby is picked by hand, it stays.
const choose = (v: 'bench' | 'news') => { pickStandby(v); sio?.disconnect(); sio = null }

// The navigation bar turns dark while a dark band passes under it.
let navRaf = 0
function navCheck() {
  navRaf = 0
  const y = 32
  let dark = false
  page.value?.querySelectorAll<HTMLElement>('[data-nav="dark"]').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top <= y && r.bottom >= y) dark = true })
  document.documentElement.classList.toggle('sq-nav-dark2', dark)
}
function onScroll() { if (!navRaf) navRaf = requestAnimationFrame(navCheck) }
// A fast jump can skip an element's crossing; anything already above the
// fold is shown, so nothing stays hidden.
function revealPassed() {
  page.value?.querySelectorAll<HTMLElement>('[data-reveal].rv:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('in'); rio?.unobserve(el) } })
}
let rvT = 0
function onScrollEnd() { clearTimeout(rvT); rvT = window.setTimeout(revealPassed, 120) }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('scroll', onScrollEnd, { passive: true }); navCheck() })
</script>

<template>
  <main id="main" ref="page" class="sqh">
    <Story />

    <!-- The shot, told once more as the journal saved it -->
    <section ref="numsBand" class="sqh-numbers" aria-labelledby="sqh-num-title">
      <div class="sqh-wrap">
        <h2 id="sqh-num-title" class="sqh-note">The 07:42 shot, as the journal saved it</h2>
        <div ref="nums" class="sqh-nums">
          <div v-for="(n, i) in numbers" :key="n.k" class="sqh-num">
            <b><span class="sq-sr">{{ n.v }} {{ n.u }}</span><span class="sqh-num-v" aria-hidden="true"><span class="sqh-num-g">{{ n.v }}</span><span class="sqh-num-l">{{ display[i] }}</span></span><small aria-hidden="true">{{ n.u }}</small></b>
            <span class="sqh-num-k">{{ n.k }}</span>
            <span class="sqh-num-s">{{ n.s }}</span>
          </div>
        </div>
        <figure class="sqh-chart">
          <ShotChart :drawn="true" :upto="play" @scrub="(v) => (scrub = v)" />
          <figcaption><span><i class="k-p" />Pressure, bar</span><span><i class="k-w" />Cup weight, g</span><span class="sqh-chart-note">Drag along the curve</span><button v-if="canReplay" type="button" class="sqh-replay" @click="countUp">Replay <span aria-hidden="true">↻</span></button></figcaption>
        </figure>
      </div>
    </section>

    <!-- What the panel does -->
    <section id="features" class="sqh-wrap sqh-section">
      <h2 class="sqh-h">What the panel does</h2>
      <div class="sqh-bento">
        <article v-for="(t, i) in tiles" :key="t.id" class="sqh-tile" :class="[t.cls, 'is-' + t.id]" data-reveal :style="{ '--d': (i % 2) * 70 + 'ms' }">
          <div class="sqh-tile-copy">
            <h3>{{ t.h }}</h3>
            <p>{{ t.p }}</p>
            <template v-if="t.id === 'tuner'">
              <div class="sq-seg sqh-taste" role="group" aria-label="Taste">
                <button type="button" :aria-pressed="taste === 'tuner'" @click="setTaste('tuner')">Balanced</button>
                <button type="button" :aria-pressed="taste === 'recipe'" @click="setTaste('recipe')">Sweeter</button>
              </div>
              <p class="sqh-bloom" aria-live="polite">Bloom <b>{{ bloom }} g</b></p>
            </template>
          </div>
          <div class="sqh-crop" :style="vars(t.crop, t.m)">
            <template v-if="t.id === 'tuner'">
              <img :src="shot('tuner')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'tuner' }" :alt="taste === 'tuner' ? t.alt + ' Balanced: 1. Bloom to 60.0 g, 0:00 to 0:10 at 6.0 g/s.' : ''">
              <img :src="shot('recipe')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'recipe' }" :alt="taste === 'recipe' ? t.alt + ' Sweeter: 1. Bloom to 50.0 g at 5.0 g/s, wet the bed.' : ''">
            </template>
            <img v-else :src="shot(t.src)" width="1024" height="600" loading="lazy" decoding="async" :alt="t.alt">
          </div>
        </article>
      </div>
      <ul class="sqh-facts" data-reveal>
        <li><b>13 built-in recipes</b><span>Pour-over and immersion, each credited, and a community library.</span><a href="/recipes/">Recipes <span aria-hidden="true">→</span></a></li>
        <li><b>Signed updates over Wi-Fi</b><span>Checks daily, installs when you say, and goes back to the previous version unless the new one reaches Home.</span><a href="/install#after-that-updates-over-the-air">Updates <span aria-hidden="true">→</span></a></li>
        <li><b>Works with</b><span>Gaggiuino, BOOKOO Motto80 and Themis, tested. GaggiMate, Fellow kettles and 12 scale families, not yet tested with the real device.</span><a href="/guide/devices">Devices <span aria-hidden="true">→</span></a></li>
      </ul>
    </section>

    <!-- The companion in a phone's browser, beside the panel -->
    <section class="sqh-wrap sqh-section sqh-phone" aria-labelledby="sqh-phone-title">
      <div class="sqh-phone-copy" data-reveal>
        <h2 id="sqh-phone-title" class="sqh-h">A second screen in your browser</h2>
        <p>On the same Wi-Fi, open sipquel.local on a phone or a computer. The panel serves the page itself.</p>
        <ul>
          <li>The live shot graph, and Tare</li>
          <li>The journal: rate, add notes and taste scores</li>
          <li>Coffees, recipes, Bluetooth pairing and updates</li>
        </ul>
      </div>
      <figure class="sqh-duo" data-reveal>
        <div class="sqh-duo-panel">
          <div class="sqh-duo-scr"><img :src="shot('home')" width="1024" height="600" loading="lazy" decoding="async" alt="The panel’s Home in the Day theme: Kenya Gatomboya AA at its peak and the house espresso, 18.0 g in, 36.0 g out, with Start brew."></div>
        </div>
        <div class="sqh-ph">
          <div class="sqh-ph-body">
            <img v-for="w in web" :key="w.id" :class="{ on: webPage === w.id }" :src="shot(w.id)" width="390" height="844" loading="lazy" decoding="async" :alt="w.alt" :aria-hidden="webPage !== w.id">
          </div>
          <div class="sq-seg sqh-ph-seg" role="group" aria-label="Page of sipquel.local">
            <button v-for="w in web" :key="w.id" type="button" :aria-pressed="webPage === w.id" @click="webPage = w.id">{{ w.t }}</button>
          </div>
        </div>
        <figcaption>The panel’s Home and sipquel.local on a phone, captured from the same firmware with sample data.</figcaption>
      </figure>
    </section>

    <!-- The finale: standby, then install, on the dark stage -->
    <div class="sqh-dusk" aria-hidden="true" />
    <section ref="night" class="sqh-night" data-nav="dark" aria-labelledby="sqh-night-title">
      <div class="sqh-wrap sqh-wrap-wide">
        <header class="sqh-night-head" data-reveal>
          <h2 id="sqh-night-title">The clock, with your bench or the news</h2>
          <p>After a set time the screen dims to a large clock, with your bench or Coffee News under it.</p>
          <div class="sq-seg sqh-night-seg" role="group" aria-label="Standby layout">
            <button type="button" :aria-pressed="standby === 'bench'" @click="choose('bench')">Bench</button>
            <button type="button" :aria-pressed="standby === 'news'" @click="choose('news')">Coffee News</button>
          </div>
        </header>
        <figure class="sqh-night-stage" data-reveal>
          <div class="sqh-night-panel">
            <div class="sqh-night-scr" :class="'is-' + standby">
              <img class="is-bench" :src="shot('standby-night')" width="1024" height="600" loading="lazy" decoding="async" :aria-hidden="standby !== 'bench'"
                alt="The standby clock in the Night theme at 07:42 on Friday 20 November: the machine ready at 93.0 °C, Kenya Gatomboya AA in the hopper on day 12 with 124 g left, the last shot at 1:2.01 in 29.5 s, and the next maintenance.">
              <picture>
                <source type="image/avif" srcset="/screens/news-night.avif">
                <img class="is-news" :src="shot('news-night')" width="1024" height="600" loading="lazy" decoding="async" :aria-hidden="standby !== 'news'"
                  alt="Coffee News on standby in the Night theme at 20:42 on Saturday 5 December: a Coffee Intelligence story from 1 December 2026, Online reviews are losing credibility, but coffee shops still depend on them, with a QR code to read it.">
              </picture>
            </div>
          </div>
          <!-- Phones: two readable windows of the same capture. -->
          <div class="sqh-night-wins">
            <div v-for="(w, i) in standbyWins[standby]" :key="standby + i" class="sqh-night-win" :style="cropVars(w.r)">
              <img :src="shot(standby === 'bench' ? 'standby-night' : 'news-night')" width="1024" height="600" loading="lazy" decoding="async" :alt="w.alt">
            </div>
          </div>
          <figcaption>
            <span v-if="standby === 'bench'">The bench: the coffee in the hopper and its rest window, the last shot and the next maintenance.</span>
            <span v-else>Coffee News: a headline from 14 coffee sites, its publisher and date, and a QR code for your phone.<template v-if="!RELEASED"> Coming with the next release.</template></span>
            <span class="sqh-night-line">A touch wakes it; a weight change, a grinder start or a shot opens Brew · Auto theme: Day from 07:00, Night from 20:00</span>
          </figcaption>
        </figure>

        <div id="install" class="sqh-final" data-reveal>
          <div class="sqh-final-copy">
            <h2 class="sqh-h">Put Sipquel on a panel</h2>
            <p v-if="INSTALLER">Install it on a new panel from Chrome or Edge with a USB-C data cable. After that, updates arrive over the air.</p>
            <p v-else>The browser installer is not published yet. Join the beta on Discord to get it first and for help with a new panel. After that, updates arrive over the air.</p>
            <div class="sqh-cta">
              <template v-if="INSTALLER">
                <a class="sq-btn sqh-btn-light" href="/install"><span>Open the web installer</span><span v-html="arrow" /></a>
                <BetaButton />
              </template>
              <template v-else>
                <BetaButton primary />
                <a class="sq-btn sq-btn-ghost" href="/install"><span>How to install</span><span v-html="arrow" /></a>
              </template>
            </div>
          </div>
          <ol class="sqh-steps">
            <li><span>1</span><div><b>Get the panel</b>The GUITION JC1060P470C, a 7-inch ESP32-P4 touch panel. <a href="/guide/hardware#where-to-buy">What to buy<span aria-hidden="true"> →</span></a></div></li>
            <li><span>2</span><div><b>Install from the browser</b>{{ INSTALLER ? 'Chrome or Edge on a computer, and a USB-C data cable.' : 'Chrome or Edge and a USB-C data cable, once the installer is published.' }}</div></li>
            <li><span>3</span><div><b>Set it up on the panel</b>Wi-Fi, time zone, then your scale, grinder and machine.</div></li>
          </ol>
        </div>
        <p class="sqh-kofi">
          <span aria-hidden="true">♥</span> Sipquel is free to install. <a :href="KOFI_URL" target="_blank" rel="noopener">Support its development on Ko-fi<span class="sq-sr"> (opens in a new tab)</span></a>
        </p>
      </div>
    </section>
  </main>
</template>

<style>
.sqh { --pad: clamp(20px, 5vw, 56px); --ease: cubic-bezier(.2, .8, .2, 1); --ink-dark: #0b0c0f; color: var(--sq-ink); font-family: var(--sq-font); overflow-x: clip; }
.sqh h1, .sqh h2, .sqh h3, .sqh h4, .sqh p, .sqh dl, .sqh dd, .sqh figure { margin: 0; padding: 0; border: 0; }
.sqh a { text-decoration: none; }
.sqh img { max-width: 100%; }
.sqh-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.sqh-wrap-wide { max-width: 1360px; }
.sqh-section { margin-top: clamp(96px, 11vw, 160px); }
.sqh-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
/* Section headings: one size, 40-44 px; the numbers and standby are the two statements. */
.sqh-h { font-size: clamp(32px, 3.2vw, 44px); line-height: 1.05; font-weight: 600; letter-spacing: -.035em; color: var(--sq-ink); text-wrap: balance; }
.sqh-note { font-size: 15px; font-weight: 500; color: var(--sq-ink-3); letter-spacing: 0; }

/* The numbers: the first statement */
.sqh-numbers { position: relative; padding-top: clamp(72px, 9vw, 128px); }
@media (min-width: 1180px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) { .sqh-numbers { padding-top: 24px; } }
.sqh-nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 28px; }
.sqh-num b { position: relative; display: flex; align-items: baseline; gap: .06em; font-size: clamp(88px, 11.5vw, 176px); line-height: .88; font-weight: 300; letter-spacing: -.065em; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
.sqh-num:nth-child(2) b { color: var(--sq-accent); }
.sqh-num-v { position: relative; display: inline-block; }
/* The final value holds the width; the counting value sits over it, right-aligned, so nothing beside it moves. */
.sqh-num-g { visibility: hidden; }
.sqh-num-l { position: absolute; right: 0; top: 0; white-space: nowrap; }
.sqh-num small { font-size: .22em; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
.sqh-num-k { display: block; margin-top: 16px; font-size: clamp(19px, 1.6vw, 22px); font-weight: 600; letter-spacing: -.02em; }
.sqh-num-s { display: block; margin-top: 2px; font-size: 15px; color: var(--sq-ink-3); }
.sqh-chart { margin-top: 44px !important; }
.sqh-chart figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; margin-top: 14px; font-size: 14px; color: var(--sq-ink-2); }
.sqh-chart figcaption > span { display: inline-flex; align-items: center; gap: 8px; }
.sqh-chart-note { margin-left: auto; color: var(--sq-ink-3); }
.sqh-replay { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 14px; border: 1px solid var(--sq-surface-3); border-radius: 999px; background: transparent; color: var(--sq-ink); font: 600 13.5px/1 var(--sq-font); cursor: pointer; }
.sqh-replay:hover { border-color: var(--sq-ink-4); }
.sqh-replay:focus-visible { outline: 2px solid var(--sq-accent); outline-offset: 2px; }
.k-p, .k-w { display: inline-block; width: 18px; height: 3px; border-radius: 2px; background: var(--sq-accent); }
.k-w { background: #b0466a; }

/* Features: four tiles on the panel's own grey, each window bleeding off its corner. */
#features .sqh-h { margin-bottom: 36px; }
.sqh-bento { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; }
.sqh-tile { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; min-width: 0; padding: 32px 0 0 32px; overflow: hidden; isolation: isolate;
  grid-column: span 2; border-radius: 24px; background: #ebebee; min-height: 420px; }
.sqh-tile.is-wide { grid-column: span 3; }
.sqh-tile-copy { padding-right: 32px; max-width: 480px; }
.sqh-tile h3 { font-size: clamp(22px, 1.9vw, 27px); line-height: 1.12; font-weight: 600; letter-spacing: -.03em; color: var(--sq-ink); text-wrap: balance; }
.sqh-tile-copy > p:not(.sqh-bloom) { margin-top: 10px !important; font-size: 16px; line-height: 1.5; color: var(--sq-ink-3); text-wrap: pretty; }
/* The window: its own card's proportions, its own pixels at most, held to the tile's bottom right. Phones show m. */
.sqh-crop { --x: var(--mx); --y: var(--my); --w: var(--mw); --h: var(--mh); position: relative; align-self: flex-end; overflow: hidden; flex: none;
  width: min(100% - 28px, calc(var(--w) * 1px)); aspect-ratio: var(--w) / var(--h); border-radius: 16px 0 0 0; background: #f6f6f6;
  box-shadow: 0 0 0 1px rgba(16, 24, 40, .06), -12px -12px 40px -24px rgba(16, 24, 40, .28); transition: transform .6s var(--ease); }
.sqh-crop img { position: absolute; max-width: none !important; height: auto; display: block; transition: opacity .35s ease;
  width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
.sqh-crop img.off { opacity: 0; }
.sqh-tile:hover .sqh-crop { transform: translate3d(-4px, -4px, 0); }
/* The tuner: the copy and its control on the left, the steps card at its own size on the right. */
.sqh-taste { margin-top: 22px; background: #dcdce0; }
.sqh-bloom { margin-top: 14px !important; font-size: 15px; color: var(--sq-ink-3); }
.sqh-bloom b { display: inline-block; min-width: 3.2em; margin-left: 4px; font-size: 20px; font-weight: 600; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
@media (min-width: 1024px) {
  .sqh-tile.is-tuner { flex-direction: row; align-items: stretch; }
  .sqh-tile.is-tuner .sqh-tile-copy { flex: 1 1 42%; padding-bottom: 32px; }
  .sqh-tile.is-tuner .sqh-crop { width: min(62%, calc(var(--w) * 1px)); }
}
@media (min-width: 721px) { .sqh-crop { --x: var(--cx); --y: var(--cy); --w: var(--cw); --h: var(--ch); } }
.sqh-facts { list-style: none; margin: 56px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
.sqh-facts li { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--sq-ink-3); }
.sqh-facts b { font-size: 18px; font-weight: 600; letter-spacing: -.015em; color: var(--sq-ink); }
.sqh-facts a { margin-top: 4px; color: var(--sq-accent-ink); font-weight: 600; }
.sqh-facts a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* The companion: the phone over the panel's corner, its pages under it. */
.sqh-phone { display: grid; grid-template-columns: minmax(0, .72fr) minmax(0, 1.28fr); gap: clamp(32px, 5vw, 72px); align-items: center; }
.sqh-phone-copy > p { margin-top: 18px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); max-width: 440px; }
.sqh-phone ul { list-style: none; margin: 22px 0 0; padding: 0; }
.sqh-phone li { position: relative; margin: 0; padding: 6px 0 6px 22px; font-size: 16px; line-height: 1.45; color: var(--sq-ink-2); }
.sqh-phone li::before { content: ""; position: absolute; left: 2px; top: 15px; width: 8px; height: 8px; border-radius: 50%; background: var(--sq-accent); }
.sqh .sqh-duo { position: relative; padding: 0 0 calc(31% + 40px); }
.sqh-duo-panel { width: 86%; padding: clamp(5px, .75%, 8px); border-radius: clamp(12px, 1.4vw, 16px); background: linear-gradient(155deg, #34363c 0%, #16171b 22%, #0b0c0e 60%, #141518 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07), inset 0 1px 0 rgba(255, 255, 255, .16), 0 6px 14px -6px rgba(16, 24, 40, .28), 0 40px 80px -36px rgba(16, 24, 40, .4); }
.sqh-duo-scr { position: relative; overflow: hidden; aspect-ratio: 1024 / 600; border-radius: clamp(3px, .45vw, 6px); background: #f6f6f6; }
.sqh-duo-scr img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.sqh-ph { position: absolute; right: 0; top: 16%; width: 30%; display: flex; flex-direction: column; align-items: center; gap: 14px; }
.sqh-ph-body { position: relative; width: 100%; padding: 6px; border-radius: 34px; background: linear-gradient(155deg, #34363c, #111216 30%, #0b0c0e);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08), 0 2px 3px rgba(16, 24, 40, .14), 0 30px 60px -24px rgba(16, 24, 40, .5); }
.sqh-ph-body::before { content: ""; display: block; aspect-ratio: 390 / 844; }
.sqh-ph-body img { position: absolute; left: 6px; top: 6px; width: calc(100% - 12px); height: calc(100% - 12px); max-width: none !important; border-radius: 28px; opacity: 0; transition: opacity .45s var(--ease); }
.sqh-ph-body img.on { opacity: 1; }
.sqh-ph-seg { box-shadow: 0 6px 16px -8px rgba(16, 24, 40, .3); }
.sqh-ph-seg button { height: 34px; padding: 0 13px; font-size: 14px; }
.sqh-duo figcaption { position: absolute; left: 0; bottom: 0; width: 58%; font-size: 13.5px; line-height: 1.5; color: var(--sq-ink-3); }

/* The finale: a long fall into the dark stage, standby, then install. */
.sqh-dusk { height: clamp(220px, 50vh, 520px); margin-top: clamp(40px, 6vw, 80px); background: linear-gradient(var(--sq-bg), #d9dadd 22%, #6c6f76 52%, #1b1d22 80%, var(--ink-dark)); }
.sqh-night { position: relative; isolation: isolate; overflow: hidden; padding: clamp(24px, 4vw, 56px) 0 clamp(64px, 8vw, 112px); background: var(--ink-dark); color: #e8e9ec; }
.sqh-night::before { content: ""; position: absolute; z-index: -1; left: 50%; top: 30%; width: 90vw; height: 50vw; transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .2), rgba(62, 106, 225, 0)); pointer-events: none; }
.sqh-night-head { max-width: 900px; margin: 0 auto; text-align: center; }
.sqh-night h2:not(.sqh-h) { font-size: clamp(44px, 6.4vw, 92px); line-height: .98; font-weight: 600; letter-spacing: -.05em; color: #fff; text-wrap: balance; }
.sqh-night-head > p { margin: 22px auto 0 !important; max-width: 560px; font-size: 18px; line-height: 1.55; color: #a9adb6; text-wrap: pretty; }
.sqh-night-stage { position: relative; width: min(1044px, 100%); margin: clamp(40px, 5vw, 64px) auto 0 !important; }
.sqh-night-panel { position: relative; padding: clamp(5px, .75%, 8px); border-radius: clamp(12px, 1.6vw, 18px); background: linear-gradient(155deg, #34363c 0%, #16171b 22%, #0b0c0e 60%, #141518 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08), inset 0 1px 0 rgba(255, 255, 255, .16), 0 0 0 1px rgba(255, 255, 255, .04), 0 0 140px -30px rgba(62, 106, 225, .45); }
.sqh-night-panel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(128deg, rgba(255, 255, 255, .09) 0%, rgba(255, 255, 255, .03) 18%, rgba(255, 255, 255, 0) 34%); }
.sqh-night-scr { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(3px, .45vw, 6px); background: #0f1115; }
.sqh-night-scr img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; transition: opacity .9s var(--ease); }
.sqh-night-scr.is-bench .is-news, .sqh-night-scr.is-news .is-bench { opacity: 0; }
.sqh-night-wins { display: none; }
/* The layout switch, as the panel's own segmented control, in Night. */
.sqh-night-seg { margin-top: 30px; background: rgba(255, 255, 255, .08); }
.sqh-night-seg button { color: #a9adb6; }
.sqh-night-seg button:hover { color: #fff; }
.sqh-night-seg button[aria-pressed="true"] { background: #2a2d34; color: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .4); }
.sqh-night-stage figcaption { display: grid; gap: 6px; margin: 22px auto 0; max-width: 820px; text-align: center; font-size: 15px; line-height: 1.5; color: #a9adb6; }
.sqh-night-line { font-size: 14px; color: #7f838c; }

/* Install, on the same dark stage */
.sqh-final { position: relative; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 48px; align-items: center;
  margin: clamp(80px, 8vw, 112px) auto 0; max-width: 1088px; padding-top: clamp(48px, 5vw, 72px); border-top: 1px solid rgba(255, 255, 255, .08); }
.sqh-final .sqh-h { color: #fff; }
.sqh-final-copy > p { margin-top: 18px !important; max-width: 460px; font-size: 17px; line-height: 1.55; color: rgba(255, 255, 255, .7); }
.sqh-btn-light { background: #fff; color: var(--sq-ink) !important; }
.sqh-btn-light:hover { background: #e9edf7; }
.sqh-final .sq-btn-ghost { background: transparent; color: #fff !important; border-color: rgba(255, 255, 255, .28); }
.sqh-final .sq-btn-ghost:hover { border-color: rgba(255, 255, 255, .6); }
.sqh-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sqh-steps li { display: flex; gap: 14px; align-items: flex-start; margin: 0; padding: 18px 20px; border-radius: 16px; background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07); }
.sqh-steps li > span { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--sq-accent); color: #fff; font-size: 14px; font-weight: 600; }
.sqh-steps b { display: block; font-size: 16px; font-weight: 600; color: #fff; }
.sqh-steps div { font-size: 15px; line-height: 1.5; color: rgba(255, 255, 255, .68); }
.sqh-steps a { white-space: nowrap; color: #fff; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(255, 255, 255, .4); text-underline-offset: 3px; }
.sqh-steps a:hover { text-decoration-color: #fff; }
.sqh-kofi { margin-top: clamp(64px, 7vw, 96px) !important; text-align: center; font-size: 15.5px; color: #a9adb6; }
.sqh-kofi > span { color: #e8534f; margin-right: 4px; }
.sqh-kofi a { color: #fff; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(255, 255, 255, .3); text-underline-offset: 4px; }
.sqh-kofi a:hover { text-decoration-color: #fff; }

/* Reveal: below the fold only, transform with opacity. */
.sqh [data-reveal].rv { opacity: 0; transform: translate3d(0, 24px, 0); transition: opacity .48s ease var(--d, 0ms), transform .9s var(--ease) var(--d, 0ms); }
.sqh [data-reveal].rv.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .sqh-crop, .sqh-crop img, .sqh-night-scr img { transition: none; } }

@media (max-width: 1023px) {
  .sqh-bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-tile, .sqh-tile.is-wide { grid-column: span 1; }
  .sqh-tile.is-bench, .sqh-tile.is-tuner { grid-column: 1 / -1; }
  .sqh-final { grid-template-columns: minmax(0, 1fr); }
  .sqh-phone { grid-template-columns: minmax(0, 1fr); }
  .sqh-facts { grid-template-columns: minmax(0, 1fr); gap: 22px; }
}
@media (max-width: 600px) {
  .sqh-night-panel { display: none; }
  .sqh-night-wins { display: grid; gap: 10px; }
  .sqh-night-win { position: relative; overflow: hidden; aspect-ratio: var(--w) / var(--h); border-radius: 14px; background: #121418; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); }
  .sqh-night-win img { position: absolute; max-width: none !important; display: block; height: auto; width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
  .sqh-night-stage figcaption { margin-top: 16px; }
}
@media (max-width: 720px) {
  .sqh-section { margin-top: 96px; }
  .sqh-numbers { padding-top: 72px; }
  .sqh-nums { grid-template-columns: minmax(0, 1fr); gap: 22px; margin-top: 22px; }
  .sqh-num { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 16px; align-items: end; }
  .sqh-num b { grid-row: 1 / 3; font-size: clamp(76px, 25vw, 108px); }
  .sqh-num-k { margin-top: 0; font-size: 18px; }
  .sqh-num-s { font-size: 14px; line-height: 1.35; padding-bottom: 6px; }
  .sqh-chart { margin-top: 36px !important; }
  .sqh-chart-note { margin-left: 0; }
  .sqh-bento { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sqh-tile, .sqh-tile.is-wide { grid-column: 1 / -1; min-height: 0; padding: 26px 0 0 22px; border-radius: 20px; }
  .sqh-tile-copy { padding-right: 22px; }
  .sqh-tile .sqh-crop { width: calc(100% - 18px); }
  .sqh .sqh-duo { padding-bottom: 0; }
  .sqh-duo-panel { width: 100%; }
  .sqh-ph { position: relative; top: auto; right: auto; width: min(260px, 72%); margin: -18% 0 0 auto; }
  .sqh-duo figcaption { position: static; width: auto; margin-top: 14px; }
  .sqh-night-head { text-align: left; }
  .sqh-night-head > p { margin-left: 0 !important; font-size: 17px; }
  .sqh-night-stage figcaption { text-align: left; }
  .sqh-night-seg { margin-top: 24px; }
  .sqh-cta .sq-btn { flex: 1 1 100%; }
}
</style>

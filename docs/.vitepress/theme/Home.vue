<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import DeviceArt from './DeviceArt.vue'
import ShotChart from './ShotChart.vue'
import Story from './Story.vue'
import { INSTALLER, KOFI_URL } from './site'

// Every screen is a capture of the next firmware release, rendered by the
// panel's own LVGL code in the fixture runner from one curated bench: real
// coffee names, devices connected, one morning (Fri 20 Nov, 07:42). The house
// espresso pulled at 07:42 is the shot the hero replays, the numbers band
// quotes, the journal saves and standby shows as the last shot.
const shot = (id: string) => `/screens/${id}.webp`
const arrow = '<svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

// The 07:42 sample shot, as the journal saved it (journal, compare and standby agree).
const numbers = [
  { v: '18.0', u: 'g', k: 'in', s: 'Dose, weighed on the scale' },
  { v: '36.2', u: 'g', k: 'out', s: 'Stop weight 36.0 g' },
  { v: '29.5', u: 's', k: 'time', s: 'Inside the 30.0 ± 2.0 s window' },
]

// What the panel does. Every picture is one whole card or group of cards cut
// from a real capture (x, y, w, h in the panel's 1024 x 600 pixels), shown no
// larger than the capture's own pixels; m is the window a phone shows.
type Hot = { r: [number, number, number, number]; show: 'tuner' | 'recipe'; label: string }
type Tile = { id: string; src: string; cls?: string; k: string; h: string; p: string; crop: [number, number, number, number]; m?: [number, number, number, number]; alt: string; hot?: Hot[] }
const tiles: Tile[] = [
  { id: 'bench', src: 'ready', cls: 'is-wide', k: 'Set the bench', h: 'Targets, written to the machine and grinder.',
    p: 'Set the bench writes the brew temperature, dose and stop weight into the Gaggiuino’s active profile and reads them back. The Motto80 gets its preset, burr speed and feeder speed. You turn the collar by hand to the target shown.',
    crop: [452, 72, 548, 452], m: [452, 72, 548, 380], alt: 'The Classic 9 bar profile with the collar at 125 µm by hand, the held dose of 18.0 g, a 9.8 s grind and 142 g left in the bag, the espresso machine at its 93.0 °C boiler target and 80 % water, and the Collar check, Devices and Set bench buttons.' },
  { id: 'bag', src: 'bag', k: 'Freshness', h: 'Rest window from the roast date.',
    p: 'Days since roast and the best-to day for its roast level. Grams left come off with every brew.',
    crop: [24, 72, 392, 444], alt: 'Kenya Gatomboya AA at its peak: roasted 8 Nov 2026, day 12, in its window and best to day 28, 142 g of 250 g left, about 7 shots, in the hopper.' },
  { id: 'tuner', src: 'tuner', cls: 'is-full', k: 'Recipe tuner', h: 'Sweeter or brighter, lighter or stronger.',
    p: 'On the 4:6 recipe, Taste and Strength rewrite the pour plan as a Sipquel guide. Tap Sweeter or Balanced on the screen: Sweeter moves the bloom from 60 g to 50 g.',
    crop: [16, 186, 992, 322], m: [16, 186, 364, 322], alt: 'The 4:6 recipe on a V60: 20.0 g of coffee, 300 g of water, five pours on the brew plan, the steps, and the Taste and Strength choices.',
    hot: [{ r: [28, 458, 98, 40], show: 'recipe', label: 'Sweeter' }, { r: [140, 458, 98, 40], show: 'tuner', label: 'Balanced' }] },
  { id: 'compare', src: 'compare', k: 'Dial in', h: 'Two shots, side by side.',
    p: 'Dose, yield, ratio, time, first drip, peak, grind and rating, against this coffee’s best.',
    crop: [664, 72, 336, 326], alt: 'Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5.' },
  { id: 'insights', src: 'insights', cls: 'is-wide', k: 'Insights', h: 'Shot time against grind, for each coffee.',
    p: 'Each saved shot of a coffee plotted by collar setting and time, with a fitted line and the time window. Beside it the brew mix by coffee or method, for 7 days, 30 days, a year or the whole journal.',
    crop: [24, 284, 640, 240], m: [24, 284, 316, 240], alt: 'Journal insights for Kenya Gatomboya AA: seven shots plotted as shot time against the collar setting from 125 to 135 µm, with a fitted line and the time window, and the brew mix by coffee: Kenya Gatomboya AA 126 g, Brazil Daterra 90 g, Ethiopia Guji Hambela 72 g.' },
]
const taste = ref<'tuner' | 'recipe'>('tuner')

// Standby: the bench layout or Coffee News, the panel's two standby layouts.
// On a phone each shows as two readable windows of the same capture.
const standby = ref<'bench' | 'news'>('bench')
const standbyWins = {
  bench: [{ r: [48, 48, 470, 170], alt: 'The standby clock at 07:42.' },
    { r: [48, 272, 618, 248], alt: 'In the hopper: Kenya Gatomboya AA, day 12, 124 g left, in its best window. Last shot: 1:2.01 in 29.5 s, just now, four stars.' }],
  news: [{ r: [48, 48, 470, 170], alt: 'The standby clock at 20:42.' },
    { r: [48, 232, 690, 288], alt: 'A Coffee News story from World Coffee Portal, 4 Dec 2026: The Global Coffee Sustainability Summit heads to São Paulo in 2027, with a photograph of coffee cherries drying on raised beds.' }],
}
const cropVars = (r: number[]) => ({ '--x': r[0], '--y': r[1], '--w': r[2], '--h': r[3] })

// Three facts, each with what the panel shows for it.
// The 12 scale protocol families (docs/SCALE_SUPPORT.md in the firmware).
const scales = ['BOOKOO', 'Acaia', 'Decent', 'DiFluid', 'Eclair', 'Eureka', 'Felicita', 'Timemore', 'Timemore Dot', 'Varia', 'WeighMyBru', 'MyScale']

const devices = [
  { art: 'gaggiuino', name: 'Gaggiuino', kind: 'Espresso machine · Wi-Fi', s: 'Tested', p: 'Live pressure, flow, temperature and the shot curve. Set the bench writes recipe targets.', n: 'Tested with water-only shots so far.' },
  { art: 'motto80', name: 'BOOKOO Motto80', kind: 'Grinder · Bluetooth', s: 'Tested', p: 'Reads the grind size and records every grind. Sets the preset, burr and feeder speed.', n: 'The collar stays manual.' },
  { art: 'themis', name: 'BOOKOO Themis', kind: 'Scale · Bluetooth', s: 'Tested', p: 'Live weight and Tare for the dose, each shot and each pour.', n: 'Tested with one Themis; the Mini and Ultra share one driver.' },
]
const devicesMore = [
  { art: 'gaggimate', name: 'GaggiMate', s: 'Experimental', p: 'Live readings, curves and profile selection. Tested with a simulator, not yet a real controller.' },
  { art: 'kettle', name: 'Fellow Stagg EKG+, EKG Pro, Pro Studio', s: 'Experimental', p: 'Water temperature and target; heats only when you tap. Not yet tested with a real kettle.' },
  { art: 'themis', name: '12 Bluetooth scale families', s: 'Next release', p: 'Acaia, Decent, DiFluid, Felicita, Timemore, Varia and more. Software checked.', href: '/guide/devices#bluetooth-scales' },
]

const web = [
  { id: 'web-journal', t: 'Journal', alt: 'The companion’s journal on a phone: today’s Kenya Gatomboya AA shot at 07:41, rated 4, and yesterday’s brews of the other coffees.' },
  { id: 'web-overview', t: 'Home', alt: 'The companion’s Home on a phone: the next shot, House espresso on Classic 9 bar: 18.0 g in, 36.0 g out, 1:2.0, 30 s, a Go to Brew button, and Kenya Gatomboya AA on day 12 of its rest window.' },
  { id: 'web-shot', t: 'Brew', alt: 'The companion’s Brew page 21 s into a shot: 26.0 g of 36.0 g in the cup, 7.7 bar, 1.8 g/s, the boiler at 93.1 °C, and the live chart of pressure, pump flow and cup weight.' },
]

// m: the window a phone shows, so the text stays readable.
const gallery = [
  { id: 'brewers', title: 'Brewers', m: [14, 124, 400, 412], alt: 'Choose a brewer: V60, Kalita Wave, Chemex, Origami, April, Stagg, Melitta, AeroPress, French press and Clever, each with its number of recipes.' },
  { id: 'beans', title: 'Beans', m: [16, 120, 330, 340], alt: 'Beans by freshness: four coffees at their peak with the grams left in each bag, and Kenya Gatomboya AA in the hopper.' },
  { id: 'grinder', title: 'Grinder', m: [20, 70, 396, 446], alt: 'The Motto80 page: idle at 125 µm, at the recipe, with burr and feeder speeds, lifetime grinds and the last grind.' },
  { id: 'devices', title: 'Devices', m: [16, 72, 488, 452], alt: 'Devices: a Themis scale at 82 % battery, a Motto80 idle at 125 µm, a kettle entered by hand at 100 °C and a Gaggiuino ready at 93.0 °C.' },
  { id: 'home-pour', title: 'Home, pour-over', m: [0, 0, 412, 532], alt: 'Home in pour-over: Colombia Pink Bourbon at its peak, the Better 1-Cup V60 recipe, and the last brew rated five stars.' },
  { id: 'bench-simple', title: 'Simple bench', m: [96, 76, 420, 340], alt: 'The simple bench layout: Better 1-Cup on a V60 with 15.0 g of coffee, 250 g of water, the kettle at 100 °C, grind 650 µm, and Prepare brew.' },
  { id: 'settings', title: 'Settings', m: [340, 76, 480, 400], alt: 'Settings, Display: brightness, the Night, Day or Auto theme, the bench layout, the standby layout and how often the news refreshes.' },
]
const vars = (r: number[], m?: number[]) => { const q = m ?? r; return { '--cx': r[0], '--cy': r[1], '--cw': r[2], '--ch': r[3], '--mx': q[0], '--my': q[1], '--mw': q[2], '--mh': q[3] } }
const hotStyle = (h: Hot) => ({ '--hx': h.r[0], '--hy': h.r[1], '--hw': h.r[2], '--hh': h.r[3] })

// The numbers count up once as the band arrives, and the curve draws once
// (never with reduced motion; the markup always holds the saved values).
const shown = ref(numbers.map((n) => n.v))
// Moving along the chart reads the saved curve at that second.
const scrub = ref<{ t: number; w: number } | null>(null)
const display = computed(() => (scrub.value ? [numbers[0].v, scrub.value.w.toFixed(1), scrub.value.t.toFixed(1)] : shown.value))
const drawn = ref(true)
let countRaf = 0
function countUp() {
  const t0 = performance.now(), D = 1500
  const step = (now: number) => {
    const u = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - u, 3)
    shown.value = numbers.map((n) => { const v = parseFloat(n.v), a = 0; return (a + (v - a) * e).toFixed(1) })
    countRaf = u < 1 ? requestAnimationFrame(step) : 0
  }
  countRaf = requestAnimationFrame(step)
}

const page = ref<HTMLElement | null>(null)
const phonesScroll = ref(false)
let mqPhones: MediaQueryList | null = null
const onPhones = () => { phonesScroll.value = !!mqPhones?.matches }
const nums = ref<HTMLElement | null>(null)
const strip = ref<HTMLElement | null>(null)
let rio: IntersectionObserver | null = null
let nio: IntersectionObserver | null = null
onMounted(() => {
  mqPhones = window.matchMedia('(max-width: 720px)'); onPhones(); mqPhones.addEventListener('change', onPhones)
})
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  if (nums.value && nums.value.getBoundingClientRect().top > window.innerHeight) {
    drawn.value = false
    nio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { nio!.disconnect(); drawn.value = true; countUp() } }, { rootMargin: '0px 0px -20% 0px' })
    nio.observe(nums.value)
  }
  const els = page.value!.querySelectorAll<HTMLElement>('[data-reveal]')
  rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); rio!.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.height && r.top > window.innerHeight) { el.classList.add('rv'); rio!.observe(el) } })
})
onBeforeUnmount(() => { mqPhones?.removeEventListener('change', onPhones); rio?.disconnect(); nio?.disconnect(); cancelAnimationFrame(countRaf); window.removeEventListener('scroll', onScroll); window.removeEventListener('scroll', onScrollEnd); clearTimeout(rvT); document.documentElement.classList.remove('sq-nav-dark2') })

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

function scrollStrip(dir: number) {
  const el = strip.value
  if (!el) return
  const card = el.querySelector('figure') as HTMLElement | null
  el.scrollBy({ left: dir * ((card?.offsetWidth || 600) + 20), behavior: 'smooth' })
}
</script>

<template>
  <div ref="page" class="sqh">
    <Story />

    <!-- The sample shot, as the journal saved it -->
    <section class="sqh-numbers" aria-labelledby="sqh-num-title">
      <div class="sqh-wrap">
        <h2 id="sqh-num-title" class="sqh-eyebrow">The 07:42 shot</h2>
        <div ref="nums" class="sqh-nums">
          <div v-for="(n, i) in numbers" :key="n.k" class="sqh-num">
            <b><span class="sq-sr">{{ n.v }} {{ n.u }}</span><span class="sqh-num-v" aria-hidden="true"><span class="sqh-num-g">{{ n.v }}</span><span class="sqh-num-l">{{ display[i] }}</span></span><small aria-hidden="true">{{ n.u }}</small></b>
            <span class="sqh-num-k">{{ n.k }}</span>
            <span class="sqh-num-s">{{ n.s }}</span>
          </div>
        </div>
        <figure class="sqh-chart">
          <ShotChart :drawn="drawn" @scrub="(v) => (scrub = v)" />
          <figcaption><span><i class="k-p" />Pressure, bar</span><span><i class="k-w" />Cup weight, g</span><span class="sqh-chart-note">Move along the curve: out and time follow it. Pressure and cup weight as the journal saved this sample shot.</span></figcaption>
        </figure>
      </div>
    </section>

    <!-- What the panel does -->
    <section id="features" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <p class="sqh-eyebrow">Features</p>
        <h2>What the panel does</h2>
        <p>Every picture below is a card cut from the panel’s own screens.</p>
      </header>
      <div class="sqh-bento">
        <article v-for="(t, i) in tiles" :key="t.id" class="sqh-tile" :class="t.cls" data-reveal :style="{ '--d': (i % 3) * 70 + 'ms' }">
          <div class="sqh-tile-copy">
            <p class="sqh-tile-k">{{ t.k }}</p>
            <h3>{{ t.h }}</h3>
            <p>{{ t.p }}</p>
          </div>
          <div class="sqh-crop-box">
            <div class="sqh-crop" :class="{ 'has-hot': t.hot }" :style="vars(t.crop, t.m)">
              <template v-if="t.id === 'tuner'">
                <img :src="shot('tuner')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'tuner' }" :alt="taste === 'tuner' ? t.alt + ' Balanced is chosen: the bloom goes to 60 g.' : ''">
                <img :src="shot('recipe')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'recipe' }" :alt="taste === 'recipe' ? t.alt + ' Sweeter is chosen: the bloom goes to 50 g, then 120 g.' : ''">
                <button v-for="h in t.hot" :key="h.label" type="button" class="sqh-hot" :class="{ on: taste === h.show }" :style="hotStyle(h)" :aria-pressed="taste === h.show" @click="taste = h.show">
                  <span class="sq-sr">Taste: {{ h.label }}</span>
                </button>
              </template>
              <img v-else :src="shot(t.src)" width="1024" height="600" loading="lazy" decoding="async" :alt="t.alt">
            </div>
          </div>
        </article>
      </div>

      <div class="sqh-specs">
        <article class="sqh-spec is-recipes" data-reveal>
          <div class="sqh-spec-copy">
            <b class="sqh-spec-n">13</b>
            <h3>Built-in recipes</h3>
            <p>Pour-over and immersion, each credited: James Hoffmann’s Better 1-Cup, Ultimate V60, Chemex, AeroPress and French Press, Tetsu Kasuya’s 4:6, Scott Rao’s two pours, Wendelien van Bunnik’s 2019 World AeroPress Championship recipe, and recipes from April Coffee Roasters, Fellow, Kurasu Kyoto, ProjectBarista and after George Howell.</p>
          </div>
          <div class="sqh-crop-box">
            <div class="sqh-crop" :style="vars([24, 132, 976, 392], [24, 132, 380, 392])">
              <img :src="shot('brewers')" width="1024" height="600" loading="lazy" decoding="async" alt="Choose a brewer: V60 with 4 recipes, Kalita Wave, Chemex, Origami, April, Stagg, Melitta, AeroPress with 2, French press, and Clever with none yet, each drawn as the panel shows it.">
            </div>
          </div>
        </article>
        <article class="sqh-spec" data-reveal style="--d: 70ms">
          <div class="sqh-spec-copy">
            <b class="sqh-spec-n">12</b>
            <h3>Bluetooth scale families <span class="sq-pill is-grey">Next release</span></h3>
            <p>BOOKOO Themis is tested with a real scale; the others have passed software checks. <a href="/guide/devices#bluetooth-scales">Models and Bluetooth names<span aria-hidden="true"> →</span></a></p>
          </div>
          <ul class="sqh-scales" aria-label="Scale families">
            <li v-for="(f, i) in scales" :key="f" :class="{ on: i === 0 }">{{ f }}</li>
          </ul>
        </article>
        <article class="sqh-spec" data-reveal style="--d: 140ms">
          <div class="sqh-spec-copy">
            <b class="sqh-spec-n is-text">ECDSA P-256</b>
            <h3>Signed updates</h3>
            <p>The update list is signed and checked against a key built into the firmware; the download must match its SHA-256 and size. <b>Settings → Updates</b> shows a new version with its notes. Tap Install: it downloads in the background, and the panel restarts only when you tap Restart now.</p>
          </div>
          <figure class="sqh-crop-box">
            <div class="sqh-crop" :style="vars([340, 84, 648, 226], [580, 136, 400, 124])">
              <img :src="shot('updates')" width="1024" height="600" loading="lazy" decoding="async" alt="Settings, Updates: installed firmware 0.0.477 on app0, New firmware is available with an Install button, and Release notes.">
            </div>
            <figcaption class="sqh-spec-cap">From the firmware’s test fixture; the version numbers are sample values.</figcaption>
          </figure>
        </article>
      </div>
    </section>

    <!-- Works with -->
    <section id="devices" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <p class="sqh-eyebrow">Devices</p>
        <h2>Works with</h2>
        <p>Bluetooth for the scale, grinder and kettle; Wi-Fi for the espresso machine. <a href="/guide/devices">Every device and its status<span aria-hidden="true"> →</span></a></p>
      </header>
      <div class="sqh-devs">
        <article v-for="(d, i) in devices" :key="d.name" class="sqh-dev" data-reveal :style="{ '--d': i * 70 + 'ms' }">
          <DeviceArt :name="d.art" class="sqh-dev-art" />
          <span class="sq-pill is-good">{{ d.s }}</span>
          <h3>{{ d.name }}</h3>
          <p class="sqh-dev-kind">{{ d.kind }}</p>
          <p>{{ d.p }}</p>
          <p class="sqh-dev-n">{{ d.n }}</p>
        </article>
      </div>
      <ul class="sqh-devmore" data-reveal>
        <li v-for="d in devicesMore" :key="d.name">
          <DeviceArt :name="d.art" class="sqh-devmore-art" />
          <div>
            <span class="sq-pill" :class="d.s === 'Experimental' ? 'is-warn' : 'is-grey'">{{ d.s }}</span>
            <b><a v-if="d.href" :href="d.href">{{ d.name }}</a><template v-else>{{ d.name }}</template></b>
            <span>{{ d.p }}</span>
          </div>
        </li>
      </ul>
    </section>

    <!-- The companion in a phone's browser -->
    <section class="sqh-phone sqh-section" aria-labelledby="sqh-phone-title">
      <div class="sqh-wrap sqh-phone-in">
        <div class="sqh-phone-copy" data-reveal>
          <p class="sqh-eyebrow">sipquel.local</p>
          <h2 id="sqh-phone-title">A second screen in your browser</h2>
          <p>On the same Wi-Fi, open sipquel.local on a phone or a computer. The page is served by the panel itself.</p>
          <ul>
            <li>The live shot graph, and Tare</li>
            <li>Pour-over: tare, start, hold, next step, end, save or discard</li>
            <li>The journal: rate, add notes and taste scores, delete</li>
            <li>Coffees: add, edit, freeze and thaw</li>
            <li>Recipes, Bluetooth pairing, Motto80 speeds and presets, updates</li>
          </ul>
          <p class="sqh-phone-note">Captured from the next release with the same sample bench as the panel.</p>
        </div>
        <div class="sqh-phones" data-reveal :tabindex="phonesScroll ? 0 : undefined" role="group" aria-label="Three pages of sipquel.local">
          <figure v-for="(w, i) in web" :key="w.id" class="sqh-ph" :class="'is-' + i">
            <div class="sqh-ph-body"><img :src="shot(w.id)" width="390" height="844" loading="lazy" decoding="async" :alt="w.alt"></div>
            <figcaption>{{ w.t }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Standby -->
    <section class="sqh-night" data-nav="dark" aria-labelledby="sqh-night-title">
      <div class="sqh-wrap sqh-wrap-wide">
        <header class="sqh-night-head" data-reveal>
          <p class="sqh-eyebrow">Standby</p>
          <h2 id="sqh-night-title">The clock, with your bench or the news</h2>
          <p>After a set time the screen dims to standby: a large clock with either your bench (the coffee in the hopper and its rest window, the last shot, the next maintenance) or Coffee News.</p>
          <div class="sq-seg sqh-night-seg" role="group" aria-label="Standby layout">
            <button type="button" :aria-pressed="standby === 'bench'" @click="standby = 'bench'">Bench</button>
            <button type="button" :aria-pressed="standby === 'news'" @click="standby = 'news'">Coffee News <span class="sqh-night-tag">Next release</span></button>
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
                  alt="Coffee News on standby in the Night theme at 20:42: a World Coffee Portal story from 4 December 2026, The Global Coffee Sustainability Summit heads to São Paulo in 2027, with a photograph of coffee cherries drying on raised beds and a QR code to read it.">
              </picture>
            </div>
          </div>
          <div class="sqh-night-floor" :class="'is-' + standby" aria-hidden="true">
            <img class="is-bench" :src="shot('standby-night')" width="1024" height="600" loading="lazy" decoding="async" alt="">
            <img class="is-news" :src="shot('news-night')" width="1024" height="600" loading="lazy" decoding="async" alt="">
          </div>
          <!-- Phones: two readable windows of the same capture. -->
          <div class="sqh-night-wins">
            <div v-for="(w, i) in standbyWins[standby]" :key="standby + i" class="sqh-night-win" :style="cropVars(w.r)">
              <img :src="shot(standby === 'bench' ? 'standby-night' : 'news-night')" width="1024" height="600" loading="lazy" decoding="async" :alt="w.alt">
            </div>
          </div>
          <figcaption v-if="standby === 'bench'">The bench layout in the Night theme, a moment after the 07:42 shot.</figcaption>
          <figcaption v-else>Coffee News from the firmware’s test fixture: a real feed item with a stand-in photo by Luai Al-Mamari (<a href="https://commons.wikimedia.org/wiki/File:Yemeni_Coffee_Natural_Processing.jpg" target="_blank" rel="noopener">CC BY-SA 4.0<span class="sq-sr"> (opens in a new tab)</span></a>), not the publisher’s image. Not yet seen on a panel.</figcaption>
        </figure>
        <ul class="sqh-night-list" data-reveal>
          <li><b>Wakes into Brew</b>A touch wakes standby. A weight change on the scale, a grinder start or a shot starting lights the screen and opens Brew. When the screen is fully off, you choose 1, 2 or 3 taps to wake it.</li>
          <li><b>Night, Day or Auto</b>Auto switches to Day at 07:00 and back to Night at 20:00, local time.</li>
          <li><b>Coffee News <span class="sqh-night-tag">Next release</span></b>Headlines from 14 coffee sites, with the article’s photo when it has one and a QR code to open the story on your phone. Refreshed every minute, 15 minutes, hour, 3 hours or day, as you choose.</li>
        </ul>
      </div>
    </section>

    <!-- More screens -->
    <section class="sqh-section sqh-film" aria-labelledby="sqh-film-title">
      <div class="sqh-wrap sqh-film-head">
        <header class="sqh-head">
          <p class="sqh-eyebrow">Real captures</p>
          <h2 id="sqh-film-title">More screens</h2>
          <p>Recipes, brewers, beans, grinder, devices and settings.</p>
        </header>
        <div class="sqh-film-nav">
          <button type="button" aria-label="Previous screens" @click="scrollStrip(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" aria-label="Next screens" @click="scrollStrip(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <div ref="strip" class="sqh-strip" tabindex="0" role="region" aria-label="Screens, scroll sideways">
        <figure v-for="g in gallery" :key="g.id" :style="vars([0, 0, 1024, 600], g.m)">
          <div class="sqh-strip-glass"><div class="sqh-strip-scr"><img :src="shot(g.id)" width="1024" height="600" loading="lazy" decoding="async" :alt="g.alt"></div></div>
          <figcaption>{{ g.title }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- Install -->
    <section id="install" class="sqh-wrap sqh-section sqh-end">
      <div class="sqh-final" data-reveal>
        <div class="sqh-final-glow" aria-hidden="true" />
        <div class="sqh-final-copy">
          <p class="sqh-eyebrow">Get it</p>
          <h2>Put Sipquel on a panel</h2>
          <p v-if="INSTALLER">Install it on a new panel from Chrome or Edge with a USB-C data cable. After that, updates arrive over the air.</p>
          <p v-else>The browser installer comes with the next firmware release. Join the beta on Discord to get it first and for help with a new panel. After that, updates arrive over the air.</p>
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
          <li><span>2</span><div><b>Install from the browser</b>{{ INSTALLER ? 'Chrome or Edge on a computer, and a USB-C data cable.' : 'Chrome or Edge and a USB-C data cable, once the installer is out with the next release.' }}</div></li>
          <li><span>3</span><div><b>Set it up on the panel</b>Wi-Fi, time zone, then your scale, grinder and machine.</div></li>
        </ol>
      </div>
      <p class="sqh-kofi" data-reveal>
        <span aria-hidden="true">♥</span> Sipquel is free to install. <a :href="KOFI_URL" target="_blank" rel="noopener">Support its development on Ko-fi<span class="sq-sr"> (opens in a new tab)</span></a>
      </p>
    </section>
  </div>
</template>

<style>
.sqh { --pad: clamp(20px, 5vw, 56px); --ease: cubic-bezier(.2, .8, .2, 1); color: var(--sq-ink); font-family: var(--sq-font); overflow-x: clip; }
.sqh h1, .sqh h2, .sqh h3, .sqh h4, .sqh p, .sqh dl, .sqh dd, .sqh figure { margin: 0; padding: 0; border: 0; }
.sqh a { text-decoration: none; }
.sqh img { max-width: 100%; }
.sqh-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.sqh-wrap-wide { max-width: 1360px; }
.sqh-section { margin-top: clamp(96px, 10vw, 136px); }
.sqh-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); line-height: 1.3; }
.sqh-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }

/* Section headers */
.sqh-head { max-width: 760px; margin-bottom: 48px; }
.sqh-head h2 { margin-top: 16px; font-size: clamp(36px, 4.6vw, 64px); line-height: 1.02; font-weight: 600; letter-spacing: -.04em; color: var(--sq-ink); }
.sqh-head > p:not(.sqh-eyebrow) { margin-top: 20px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-head a { color: var(--sq-accent-ink); font-weight: 600; }
.sqh-head a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* Numbers, then the saved curve drawn properly */
.sqh-numbers { position: relative; isolation: isolate; overflow: hidden; margin-top: clamp(48px, 6vw, 88px); padding: clamp(72px, 8vw, 112px) 0 clamp(56px, 6vw, 88px); background: var(--sq-surface); border-top: 1px solid var(--sq-line); border-bottom: 1px solid var(--sq-line); }
@media (min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference) { .sqh-numbers { margin-top: 0; } }
.sqh-nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 32px; }
.sqh-num b { position: relative; display: flex; align-items: baseline; gap: .06em; font-size: clamp(80px, 10.5vw, 160px); line-height: .9; font-weight: 300; letter-spacing: -.065em; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
.sqh-num:nth-child(2) b { color: var(--sq-accent); }
.sqh-num-v { position: relative; display: inline-block; }
/* The final value holds the width; the counting value sits over it, right-aligned, so nothing beside it moves. */
.sqh-num-g { visibility: hidden; }
.sqh-num-l { position: absolute; right: 0; top: 0; white-space: nowrap; }
.sqh-num small { font-size: .24em; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
.sqh-num-k { display: block; margin-top: 18px; font-size: clamp(20px, 1.8vw, 24px); font-weight: 600; letter-spacing: -.02em; }
.sqh-num-s { display: block; margin-top: 4px; font-size: 15.5px; color: var(--sq-ink-3); }
.sqh-chart { margin-top: 56px !important; padding-top: 28px !important; border-top: 1px solid var(--sq-line) !important; }
.sqh-chart figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; margin-top: 18px; font-size: 14px; color: var(--sq-ink-2); }
.sqh-chart figcaption > span { display: inline-flex; align-items: center; gap: 8px; }
.sqh-chart-note { margin-left: auto; color: var(--sq-ink-3); }
.k-p, .k-w { display: inline-block; width: 18px; height: 3px; border-radius: 2px; background: var(--sq-accent); }
.k-w { background: #b0466a; }

/* Bento: every picture a whole card, never larger than the capture. */
.sqh-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-tile { position: relative; display: flex; flex-direction: column; gap: 28px; min-width: 0; padding: 30px; overflow: hidden;
  background: var(--sq-surface); border-radius: 24px; box-shadow: var(--sq-shadow); }
.sqh-tile.is-wide { grid-column: span 2; }
.sqh-tile.is-full { grid-column: 1 / -1; }
.sqh-tile-k { font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); }
.sqh-tile h3 { margin-top: 12px; font-size: clamp(22px, 1.9vw, 27px); line-height: 1.15; font-weight: 600; letter-spacing: -.03em; color: var(--sq-ink); text-wrap: balance; }
.sqh-tile-copy > p:not(.sqh-tile-k) { margin-top: 12px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); max-width: 520px; text-wrap: pretty; }
.sqh-crop-box { display: flex; align-items: flex-end; justify-content: center; flex: 1 1 auto; min-width: 0; }
/* The window: its own card's proportions, its own pixels at most. Phones show m. */
.sqh-crop { --x: var(--mx); --y: var(--my); --w: var(--mw); --h: var(--mh); position: relative; overflow: hidden; width: min(100%, calc(var(--w) * 1px)); aspect-ratio: var(--w) / var(--h);
  border-radius: 16px; background: #f6f6f6; box-shadow: 0 0 0 1px rgba(16, 24, 40, .07), 0 18px 40px -22px rgba(16, 24, 40, .35); transition: transform .5s var(--ease); }
.sqh-crop img { position: absolute; max-width: none !important; height: auto; display: block; transition: opacity .35s ease;
  width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
.sqh-crop img.off { opacity: 0; }
.sqh-tile:hover .sqh-crop { transform: translate3d(0, -4px, 0); }
/* The screen's own Taste control is the switch. */
.sqh-hot { position: absolute; z-index: 2; padding: 0; border: 0; border-radius: 999px; background: transparent; cursor: pointer;
  left: calc((var(--hx) - var(--x)) / var(--w) * 100%); top: calc((var(--hy) - var(--y)) / var(--h) * 100%); width: calc(var(--hw) / var(--w) * 100%); height: calc(var(--hh) / var(--h) * 100%); }
.sqh-hot::before { content: ""; position: absolute; inset: -8px; }
.sqh-hot::after { content: ""; position: absolute; inset: -3px; border-radius: inherit; box-shadow: 0 0 0 2px rgba(62, 106, 225, .9); opacity: 0; transition: opacity .25s ease; }
.sqh-hot:not(.on)::after { animation: sqh-hint 2.6s ease-in-out infinite; }
.sqh-hot:hover::after, .sqh-hot:focus-visible::after { opacity: 1; animation: none; }
.sqh-hot:focus-visible { outline: none; }
@keyframes sqh-hint { 0%, 100% { opacity: 0; } 50% { opacity: .9; } }
/* Five tracks on a wide screen: a wide card takes three, a narrow one two, so both windows stay near their own size. */
@media (min-width: 1024px) {
  .sqh-bento { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .sqh-tile { grid-column: span 2; }
  .sqh-tile.is-wide { grid-column: span 3; }
}
@media (min-width: 721px) {
  .sqh-crop { --x: var(--cx); --y: var(--cy); --w: var(--cw); --h: var(--ch); }
  /* A wide card stacks its copy over the window, so the window keeps its own pixels. */
  .sqh-tile.is-full { display: grid; grid-template-columns: minmax(240px, .42fr) minmax(0, 1.58fr); column-gap: 36px; align-items: end; }
  .sqh-tile.is-full .sqh-tile-copy { align-self: start; }
}

/* Three facts, each with what the panel shows for it */
.sqh-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
.sqh-spec { display: flex; flex-direction: column; gap: 26px; min-width: 0; padding: 30px; border-radius: 24px; background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.sqh-spec.is-recipes { grid-column: 1 / -1; }
.sqh-spec-n { display: block; font-size: clamp(64px, 6.4vw, 96px); line-height: .9; font-weight: 300; letter-spacing: -.06em; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
.sqh-spec-n.is-text { font-size: clamp(44px, 4.4vw, 64px); letter-spacing: -.045em; white-space: nowrap; }
.sqh-spec h3 { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 18px; font-size: clamp(20px, 1.7vw, 23px); line-height: 1.2; font-weight: 600; letter-spacing: -.025em; color: var(--sq-ink); }
.sqh-spec-copy > p { margin-top: 10px !important; max-width: 560px; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); text-wrap: pretty; }
.sqh-spec-copy > p b { color: var(--sq-ink-2); font-weight: 600; }
.sqh-spec-copy a { color: var(--sq-accent-ink); font-weight: 600; white-space: nowrap; }
.sqh-spec-copy a:hover { text-decoration: underline; text-underline-offset: 3px; }
.sqh-spec .sqh-crop-box { flex-direction: column; align-items: center; }
.sqh-spec-cap { align-self: stretch; margin-top: 12px; font-size: 13px; color: var(--sq-ink-4); text-align: center; }
/* The 12 families, set as type: two columns of names, BOOKOO tested. */
.sqh-scales { list-style: none; margin: auto 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; border-top: 1px solid var(--sq-line); }
.sqh-scales li { display: flex; align-items: center; justify-content: space-between; margin: 0; padding: 10px 0; border-bottom: 1px solid var(--sq-line); font-size: 17px; font-weight: 500; letter-spacing: -.01em; color: var(--sq-ink-2); }
.sqh-scales li.on { color: var(--sq-ink); font-weight: 600; }
.sqh-scales li.on::after { content: "Tested"; padding: 3px 8px; border-radius: 999px; background: var(--sq-good-soft); color: var(--sq-good); font-size: 12px; font-weight: 600; }
@media (min-width: 1024px) {
  .sqh-spec.is-recipes { display: grid; grid-template-columns: minmax(260px, .7fr) minmax(0, 1.3fr); column-gap: 40px; align-items: center; }
}

/* Works with */
.sqh-devs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-dev { display: flex; flex-direction: column; align-items: flex-start; padding: 28px; border-radius: 24px; background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.sqh-dev-art { width: 100%; height: 170px; margin-bottom: 18px; padding: 14px 0 6px; border-radius: 16px; background: radial-gradient(80% 90% at 50% 100%, #f1f2f5, #fafafb); }
.sqh-dev h3 { margin-top: 14px; font-size: 22px; font-weight: 600; letter-spacing: -.025em; }
.sqh-dev-kind { margin-top: 2px !important; font-size: 14px; color: var(--sq-ink-3); }
.sqh-dev p:not(.sqh-dev-kind) { margin-top: 12px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-dev .sqh-dev-n { margin-top: auto !important; padding-top: 12px; font-size: 14px !important; color: var(--sq-ink-3) !important; }
.sqh-devmore { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-devmore li { display: flex; gap: 16px; align-items: flex-start; margin: 0; padding: 20px 22px; border-radius: 20px; border: 1px solid var(--sq-line); font-size: 14.5px; line-height: 1.5; color: var(--sq-ink-3); }
.sqh-devmore li > div { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; }
.sqh-devmore-art { flex: none; width: 76px; height: 56px; }
.sqh-devmore b { font-size: 16.5px; font-weight: 600; color: var(--sq-ink); letter-spacing: -.01em; }
.sqh-devmore a { color: var(--sq-ink); text-decoration: underline; text-decoration-color: var(--sq-surface-3); text-underline-offset: 4px; }
.sqh-devmore a:hover { text-decoration-color: var(--sq-ink); }

/* Phone: three phones in a row, the middle one raised, nothing hidden. */
.sqh-phone { position: relative; }
.sqh-phone-in { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.25fr); gap: 56px; align-items: center; }
.sqh-phone h2 { margin-top: 16px; font-size: clamp(36px, 3.8vw, 54px); text-wrap: balance; line-height: 1.02; font-weight: 600; letter-spacing: -.04em; }
.sqh-phone-copy > p:not(.sqh-eyebrow):not(.sqh-phone-note) { margin-top: 20px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); max-width: 480px; }
.sqh-phone ul { list-style: none; margin: 24px 0 0; padding: 0; border-top: 1px solid var(--sq-line); max-width: 480px; }
.sqh-phone li { margin: 0; padding: 12px 0; border-bottom: 1px solid var(--sq-line); font-size: 15.5px; line-height: 1.5; color: var(--sq-ink-2); }
.sqh-phone-note { margin-top: 16px !important; font-size: 13.5px; color: var(--sq-ink-3); }
.sqh-phones { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 22px); align-items: start; }
.sqh-ph { min-width: 0; }
.sqh-ph.is-0, .sqh-ph.is-2 { margin-top: 56px !important; }
.sqh-ph-body { padding: 7px; border-radius: 34px; background: #0d0e11; box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, .08), 0 40px 70px -34px rgba(16, 24, 40, .45); }
.sqh-ph img { display: block; width: 100%; height: auto; border-radius: 27px; }
.sqh-ph figcaption { margin-top: 12px; text-align: center; font-size: 14px; font-weight: 600; color: var(--sq-ink-2); }

/* Standby: the second dark moment */
.sqh-night { position: relative; isolation: isolate; overflow: hidden; margin-top: clamp(96px, 11vw, 160px); padding: clamp(96px, 11vw, 160px) 0 clamp(80px, 9vw, 128px); background: #0b0c0f; color: #e8e9ec; }
.sqh-night::before { content: ""; position: absolute; z-index: -1; left: 50%; top: 52%; width: 90vw; height: 50vw; transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .22), rgba(62, 106, 225, 0)); pointer-events: none; }
.sqh-night .sqh-eyebrow { color: #9db5f5; }
.sqh-night-head { max-width: 780px; margin: 0 auto; text-align: center; }
.sqh-night h2 { margin-top: 16px; font-size: clamp(40px, 5vw, 72px); line-height: 1; font-weight: 600; letter-spacing: -.045em; color: #fff; }
.sqh-night-head > p:not(.sqh-eyebrow) { margin-top: 22px !important; font-size: 18px; line-height: 1.6; color: #a9adb6; text-wrap: pretty; }
.sqh-night-stage { position: relative; width: min(1044px, 100%); margin: clamp(48px, 6vw, 80px) auto 0 !important; }
.sqh-night-panel { position: relative; padding: clamp(5px, 1%, 11px); border-radius: clamp(12px, 1.7vw, 20px); background: #050608;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), inset 0 0 0 1px rgba(255, 255, 255, .08), 0 0 120px -20px rgba(62, 106, 225, .35); }
.sqh-night-panel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(115deg, rgba(255, 255, 255, .07), rgba(255, 255, 255, 0) 40%); }
.sqh-night-scr { position: relative; aspect-ratio: 1024 / 600; overflow: hidden; border-radius: clamp(4px, .55vw, 8px); background: #0f1115; }
.sqh-night-scr img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; transition: opacity .6s var(--ease); }
.sqh-night-scr.is-bench .is-news, .sqh-night-scr.is-news .is-bench { opacity: 0; }
.sqh-night-floor { position: relative; height: 120px; margin-top: 2px; overflow: hidden; opacity: .1; pointer-events: none; padding: 0 clamp(5px, 1%, 11px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 85%); mask-image: linear-gradient(to bottom, #000, transparent 85%); }
/* Each mirror hangs from the floor's top edge: placed just above it, flipped about its own bottom. */
.sqh-night-floor img { position: absolute; left: clamp(5px, 1%, 11px); bottom: 100%; display: block; width: calc(100% - 2 * clamp(5px, 1%, 11px)); max-width: none !important; height: auto; transform: scaleY(-1); transform-origin: 50% 100%; filter: blur(1.5px); transition: opacity .6s var(--ease); }
.sqh-night-floor.is-bench .is-news, .sqh-night-floor.is-news .is-bench { opacity: 0; }
.sqh-night-wins { display: none; }
.sqh-night-stage figcaption a { color: #c9ccd3; text-decoration: underline; text-underline-offset: 3px; }
/* The layout switch, as the panel's own segmented control, in Night. */
.sqh-night-seg { margin-top: 32px; background: rgba(255, 255, 255, .08); }
.sqh-night-seg button { color: #a9adb6; display: inline-flex; align-items: center; gap: 8px; }
.sqh-night-seg button:hover { color: #fff; }
.sqh-night-seg button[aria-pressed="true"] { background: #2a2d34; color: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .4); }
.sqh-night-seg .sqh-night-tag { padding: 3px 7px; font-size: 11px; }
.sqh-night-stage figcaption { margin: -84px auto 0; max-width: 760px; position: relative; text-align: center; font-size: 13.5px; line-height: 1.5; color: #9a9ea7; }
.sqh-night-list { list-style: none; margin: 64px auto 0; padding: 0; max-width: 1044px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-night-list li { margin: 0; padding: 22px 24px; border-radius: 20px; background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); font-size: 15px; line-height: 1.55; color: #a9adb6; }
.sqh-night-list b { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; color: #f2f3f5; font-size: 16.5px; font-weight: 600; }
.sqh-night-tag { padding: 4px 9px; border-radius: 999px; background: rgba(255, 255, 255, .08); color: #c9ccd3; font-size: 12px; font-weight: 600; }

/* Filmstrip */
.sqh-film-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.sqh-film-nav { display: flex; gap: 8px; margin-bottom: 48px; }
.sqh-film-nav button { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--sq-surface-3); background: var(--sq-surface); color: var(--sq-ink); cursor: pointer; transition: border-color .2s ease; }
.sqh-film-nav button:hover { border-color: var(--sq-ink-3); }
.sqh-film-nav svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.sqh-strip { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 max(var(--pad), calc((100vw - 1200px) / 2 + var(--pad)));
  padding: 8px max(var(--pad), calc((100vw - 1200px) / 2 + var(--pad))) 24px; scrollbar-width: none; overscroll-behavior-x: contain; }
.sqh-strip::-webkit-scrollbar { display: none; }
.sqh-strip:focus-visible { outline-offset: -4px; }
.sqh-strip figure { flex: none; width: min(720px, 86vw); scroll-snap-align: start; }
.sqh-strip-glass { padding: clamp(4px, .9%, 8px); border-radius: clamp(10px, 1.6vw, 18px); background: #0d0e11; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), 0 24px 50px -24px rgba(16, 24, 40, .35); }
.sqh-strip-scr { position: relative; overflow: hidden; aspect-ratio: 1024 / 600; border-radius: clamp(3px, .5vw, 6px); background: #f6f6f6; }
.sqh-strip-scr img { position: absolute; inset: 0; display: block; width: 100%; height: auto; max-width: none !important; }
.sqh-strip figcaption { margin-top: 14px; font-size: 15px; font-weight: 600; color: var(--sq-ink); }

/* Install band and Ko-fi */
.sqh-end { display: grid; gap: 28px; }
.sqh-final { position: relative; overflow: hidden; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 40px; align-items: center;
  padding: clamp(32px, 5.5vw, 72px); border-radius: 28px; background: #0b0c0f; color: #fff; }
.sqh-final-glow { position: absolute; z-index: -1; right: -10%; top: -40%; width: 70%; height: 160%; border-radius: 50%; filter: blur(60px);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .5), rgba(62, 106, 225, 0)); }
.sqh-final .sqh-eyebrow { color: #9db5f5; }
.sqh-final h2 { margin-top: 16px; text-wrap: balance; font-size: clamp(38px, 5vw, 64px); line-height: 1.0; font-weight: 600; letter-spacing: -.045em; color: #fff; }
.sqh-final-copy > p:not(.sqh-eyebrow) { margin-top: 20px !important; max-width: 460px; font-size: 17px; line-height: 1.55; color: rgba(255, 255, 255, .72); }
.sqh-btn-light { background: #fff; color: var(--sq-ink) !important; }
.sqh-btn-light:hover { background: #e9edf7; }
.sqh-final .sq-btn-ghost { background: transparent; color: #fff !important; border-color: rgba(255, 255, 255, .28); }
.sqh-final .sq-btn-ghost:hover { border-color: rgba(255, 255, 255, .6); }
.sqh-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sqh-steps li { display: flex; gap: 14px; align-items: flex-start; margin: 0; padding: 18px 20px; border-radius: 16px; background: rgba(255, 255, 255, .05); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); }
.sqh-steps li > span { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--sq-accent); color: #fff; font-size: 14px; font-weight: 700; }
.sqh-steps b { display: block; font-size: 16px; font-weight: 600; color: #fff; }
.sqh-steps div { font-size: 15px; line-height: 1.5; color: rgba(255, 255, 255, .7); }
.sqh-steps a { white-space: nowrap; color: #fff; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(255, 255, 255, .4); text-underline-offset: 3px; }
.sqh-steps a:hover { text-decoration-color: #fff; }
.sqh-kofi { text-align: center; font-size: 15.5px; color: var(--sq-ink-3); }
.sqh-kofi > span { color: #e8534f; margin-right: 4px; }
.sqh-kofi a { color: var(--sq-ink); font-weight: 600; text-decoration: underline; text-decoration-color: var(--sq-surface-3); text-underline-offset: 4px; }
.sqh-kofi a:hover { text-decoration-color: var(--sq-ink); }

/* Reveal: below the fold only, transform with opacity. */
.sqh [data-reveal].rv { opacity: 0; transform: translate3d(0, 24px, 0); transition: opacity .48s ease var(--d, 0ms), transform .9s var(--ease) var(--d, 0ms); }
.sqh [data-reveal].rv.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .sqh-crop, .sqh-crop img { transition: none; } .sqh-hot::after { animation: none !important; } }

@media (max-width: 1279px) {
  /* The phones stack under the copy, each wide enough to read. */
  .sqh-phone-in { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .sqh-phone-copy { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 48px; align-items: start; }
  .sqh-phone-copy > .sqh-eyebrow, .sqh-phone-copy > h2, .sqh-phone-copy > p:not(.sqh-phone-note) { grid-column: 1; }
  .sqh-phone-copy > ul { grid-column: 2; grid-row: 1 / span 4; margin-top: 0; }
  .sqh-phone-note { grid-column: 2; }
  .sqh-phones { max-width: 820px; margin: 0 auto; }
}
@media (max-width: 1023px) {
  .sqh-bento, .sqh-devs, .sqh-devmore { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-tile.is-wide, .sqh-tile.is-full { grid-column: 1 / -1; }
  .sqh-final, .sqh-phone-in { grid-template-columns: minmax(0, 1fr); }
  .sqh-night-list { grid-template-columns: minmax(0, 1fr); max-width: 640px; }
  .sqh-phones { max-width: 720px; }
}
@media (max-width: 600px) {
  .sqh-night-panel, .sqh-night-floor { display: none; }
  .sqh-night-wins { display: grid; gap: 10px; }
  .sqh-night-win { position: relative; overflow: hidden; aspect-ratio: var(--w) / var(--h); border-radius: 14px; background: #121418; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); }
  .sqh-night-win img { position: absolute; max-width: none !important; display: block; height: auto; width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
  .sqh-night-stage figcaption { margin-top: 16px; }
}
@media (max-width: 720px) {
  .sqh-section { margin-top: 88px; }
  .sqh-head { margin-bottom: 32px; }
  .sqh-head h2 { font-size: clamp(34px, 9.6vw, 40px); }
  .sqh-numbers { padding: 64px 0 52px; }
  .sqh-nums { grid-template-columns: minmax(0, 1fr); gap: 26px; margin-top: 26px; }
  .sqh-num { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 16px; align-items: end; }
  .sqh-num b { grid-row: 1 / 3; font-size: clamp(76px, 25vw, 108px); }
  .sqh-num-k { margin-top: 0; font-size: 18px; }
  .sqh-num-s { font-size: 14px; line-height: 1.35; padding-bottom: 6px; }
  .sqh-chart { margin-top: 40px !important; padding-top: 20px !important; }
  .sqh-chart-note { margin-left: 0; }
  .sqh-bento, .sqh-devs, .sqh-devmore, .sqh-specs { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sqh-spec { padding: 24px 20px; gap: 22px; border-radius: 20px; }
  .sqh-phone-copy { display: block; }
  .sqh-tile { padding: 24px 20px; gap: 22px; border-radius: 20px; }
  /* A window that runs past the right edge of its card fades out there. */
  .sqh-tile .sqh-crop { width: 100%; }
  .sqh-crop.has-hot { -webkit-mask-image: linear-gradient(to right, #000 80%, transparent); mask-image: linear-gradient(to right, #000 80%, transparent); }
  /* Phones: one readable phone at a time, Home first, swiped sideways. */
  .sqh-phones { display: flex; gap: 14px; margin: 0 -20px; padding: 4px 20px 24px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 20px; scrollbar-width: none; }
  .sqh-phones::-webkit-scrollbar { display: none; }
  .sqh-ph { flex: 0 0 min(72vw, 300px); scroll-snap-align: center; }
  .sqh-ph.is-1 { order: -1; }
  .sqh-ph.is-0, .sqh-ph.is-2 { margin-top: 0 !important; }
  .sqh-ph-body { padding: 5px; border-radius: 30px; }
  .sqh-ph img { border-radius: 25px; }
  .sqh-night-head { text-align: left; }
  .sqh-night-head > p:not(.sqh-eyebrow) { font-size: 17px; }
  .sqh-night-floor { height: 64px; }
  .sqh-night-stage figcaption { margin-top: -36px; text-align: left; }
  .sqh-night-seg { margin-top: 24px; }
  .sqh-film-nav { display: none; }
  .sqh-strip { gap: 12px; }
  /* Phones: each screen as a readable window on its main card. */
  .sqh-strip-scr { aspect-ratio: var(--mw) / var(--mh); }
  .sqh-strip-scr img { inset: auto; width: calc(1024 / var(--mw) * 100%); left: calc(var(--mx) / var(--mw) * -100%); top: calc(var(--my) / var(--mh) * -100%); }
  .sqh-strip figure { width: 78vw; }
  .sqh-cta .sq-btn { flex: 1 1 100%; }
}
</style>

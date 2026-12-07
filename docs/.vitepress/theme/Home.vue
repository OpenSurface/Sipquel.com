<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import DeviceArt from './DeviceArt.vue'
import Story from './Story.vue'
import { savedCurve } from './shot'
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
const curve = savedCurve(1200, 260)

// What the panel does: every picture is a window on a real capture.
// crop is the part that must show (x, y, w, h in the panel's 1024 x 600
// pixels); on wider screens every window shows the panel at one scale and
// grows down to fill its tile, never past yb.
type Tile = { id: string; src: string; cls?: string; k: string; h: string; p: string; crop: [number, number, number, number]; m?: [number, number, number, number]; yb?: number; alt: string }
const tiles: Tile[] = [
  { id: 'bench', src: 'ready', cls: 'is-wide', k: 'Set the bench', h: 'Recipe targets, written to the machine and grinder.',
    p: 'Set the bench writes the brew temperature, dose and stop weight into the Gaggiuino’s active profile and reads them back. The Motto80 gets its preset, burr speed and feeder speed. You turn the collar by hand to the target shown.',
    crop: [452, 72, 560, 456], yb: 530, alt: 'The Classic 9 bar profile with the collar at 125 µm by hand, the held dose of 18.0 g, a 9.8 s grind and 142 g left in the bag, the espresso machine at its 93.0 °C boiler target, and the Set bench button.' },
  { id: 'bag', src: 'bag', k: 'Freshness', h: 'Rest window from the roast date.',
    p: 'Days since roast and the best-to day for its roast level. Grams left come off with every brew.',
    crop: [36, 80, 360, 254], alt: 'A bag at its peak: roasted 8 Nov 2026, day 12, in its window and best to day 28, on a bar from rest to best to past.' },
  { id: 'compare', src: 'compare', k: 'Dial in', h: 'Two shots, side by side.',
    p: 'Dose, yield, ratio, time, first drip, peak, grind and rating, against this coffee’s best.',
    crop: [652, 72, 360, 330], yb: 402, alt: 'Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5.' },
  { id: 'tuner', src: 'tuner', cls: 'is-wide', k: 'Recipe tuner', h: 'Sweeter or brighter, lighter or stronger.',
    p: 'On Tetsu Kasuya’s 4:6 method the Taste and Strength choices rewrite the pour plan. Try it: the bloom moves from 60 g to 50 g.',
    crop: [24, 190, 976, 330], m: [24, 190, 540, 300], yb: 600, alt: 'The 4:6 method on a V60: 20.0 g of coffee, 300 g of water, five pours on the brew plan, and the Taste and Strength choices.' },
  { id: 'insights', src: 'insights', cls: 'is-full', k: 'Insights', h: 'Shot times, streaks and ratings across the whole journal.',
    p: 'Brews, the average rating, how many shots landed in the time window, shot time against grind size for each coffee, the brew mix and the best-rated brews. For 7 days, 30 days, a year or everything.',
    crop: [14, 110, 996, 422], m: [14, 110, 322, 420], yb: 530, alt: 'Journal insights for all 16 brews: average rating 4.1, 12 of 16 shots in the 28 to 32 s window, shot time against grind for Kenya Gatomboya AA, the brew mix and the best-rated brews.' },
]
const taste = ref<'tuner' | 'recipe'>('tuner')

const specs = [
  { k: 'Grind advice', v: 'After enough comparable shots of a coffee, the panel suggests the next collar setting. You adjust it by hand and taste.' },
  { k: 'Taste notes', v: 'Rate each brew from 1 to 5, add a note, and score balance and five taste attributes from 0 to 5.' },
  { k: 'Maintenance', v: 'Backflush after a set number of brews, descale after a set number of days, clean the grinder after a set number of grinds.' },
  { k: '13 built-in recipes', v: 'Pour-over and immersion, each credited: Hoffmann’s Better 1-Cup, Ultimate V60, Chemex, AeroPress and French Press, Kasuya’s 4:6, Rao’s two pours, the 2019 World AeroPress champion, April, Fellow Stagg XF, Kurasu’s Origami, Kalita pulses and Melitta pulses.' },
  { k: 'Gaggiuino history', v: 'Import the shots the machine stored itself into the journal.' },
  { k: 'Three Bluetooth links', v: 'Scale, grinder and kettle at once, through the panel’s ESP32-C6 radio.' },
  { k: 'Brew timer and sound', v: 'The panel keeps its own brew time and plays cues through its speaker.' },
  { k: 'Time zones', v: 'Sixteen zones with their own daylight rules. Journal days and Insights follow local midnight.' },
  { k: 'Signed updates', v: 'The update manifest is checked against a key built into the firmware, and the image’s SHA-256 while it downloads. If the new version does not reach Home, the panel goes back to the one before.' },
  { k: 'Online', v: 'The panel goes online to set its clock, check sipquel.com for updates, fetch Coffee News for standby and load community recipes when you open them. It does not upload your brews.' },
]

const devices = [
  { art: 'gaggia', name: 'Gaggiuino', kind: 'Espresso machine, Wi-Fi', s: 'Tested', p: 'Live pressure, flow, temperature and the shot curve. Set the bench writes recipe targets.', n: 'Tested with water-only shots so far.' },
  { art: 'motto80', name: 'BOOKOO Motto80', kind: 'Grinder, Bluetooth', s: 'Tested', p: 'Reads the grind size and records every grind. Sets the preset, burr and feeder speed.', n: 'The collar stays manual.' },
  { art: 'themis', name: 'BOOKOO Themis', kind: 'Scale, Bluetooth', s: 'Tested', p: 'Live weight and Tare for the dose, every shot and every pour.', n: 'Mini and Ultra.' },
]
const devicesMore = [
  { name: 'GaggiMate', s: 'Experimental', p: 'Live readings, curves and profile selection. Tested with a simulator.' },
  { name: 'Fellow Stagg EKG+ / Pro', s: 'Experimental', p: 'Water temperature and target; heats only when you tap. Not yet tested with a real kettle.' },
  { name: '12 Bluetooth scale families', s: 'Next release', p: 'Acaia, Decent, DiFluid, Felicita, Timemore, Varia and more. BOOKOO is the one tested on hardware.', href: '/guide/devices#bluetooth-scales' },
]

const web = [
  { id: 'web-overview', alt: 'The companion’s Home on a phone: the espresso recipe with dose, yield, ratio and time, Go to Brew, Tare scale, and the coffee with its rest window and grams left.' },
  { id: 'web-shot', alt: 'The companion’s Brew page during a shot: 27.0 g in the cup at 22 s, pressure 7.6 bar, cup flow 1.8 g/s, boiler 93.1 °C and the live chart.' },
  { id: 'web-journal', alt: 'The companion’s journal: brews grouped by day with dose, yield and time, ratings and on-time marks.' },
]

const gallery = [
  { id: 'recipes', title: 'Recipes', alt: 'Espresso recipes: House espresso, Long and light and Ristretto, with the targets, shots pulled and average rating of the house espresso.' },
  { id: 'brewers', title: 'Brewers', alt: 'Choose a brewer: V60, Kalita Wave, Chemex, Origami, April, Stagg, Melitta, AeroPress, French press and Clever, each with its number of recipes.' },
  { id: 'beans', title: 'Beans', alt: 'Beans by freshness: four coffees at their peak with the grams left in each bag, and Kenya Gatomboya AA in the hopper.' },
  { id: 'bag', title: 'A bag', alt: 'Kenya Gatomboya AA on day 12, best to day 28, 142 g of 250 g left, its recipes and its best-rated brews.' },
  { id: 'grinder', title: 'Grinder', alt: 'The Motto80 page: idle at 125 µm, at the recipe, with burr and feeder speeds, lifetime grinds and the last grind.' },
  { id: 'devices', title: 'Devices', alt: 'Devices: a Themis scale at 82 % battery, a Motto80 idle at 125 µm, a kettle entered by hand at 100 °C and a Gaggiuino ready at 93.0 °C.' },
  { id: 'home-pour', title: 'Home, pour-over', alt: 'Home in pour-over: Colombia Pink Bourbon at its peak, the Better 1-Cup V60 recipe, and the last brew rated five stars.' },
  { id: 'bench-simple', title: 'Simple bench', alt: 'The simple bench layout: Better 1-Cup on a V60 with 15.0 g of coffee, 250 g of water, the kettle at 100 °C, grind 650 µm, and Prepare brew.' },
  { id: 'settings', title: 'Settings', alt: 'Settings, Display: brightness, the Night, Day or Auto theme, the bench layout, the standby layout and how often the news refreshes.' },
]

// The numbers count up once as the band arrives, and the curve draws once
// (never with reduced motion; the markup always holds the saved values).
const shown = ref(numbers.map((n) => n.v))
const drawn = ref(true)
let countRaf = 0
function countUp() {
  const t0 = performance.now(), D = 1100
  const step = (now: number) => {
    const u = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - u, 3)
    shown.value = numbers.map((n) => { const v = parseFloat(n.v), a = 10; return (a + (v - a) * e).toFixed(1) })
    countRaf = u < 1 ? requestAnimationFrame(step) : 0
  }
  countRaf = requestAnimationFrame(step)
}

const page = ref<HTMLElement | null>(null)
const nums = ref<HTMLElement | null>(null)
const strip = ref<HTMLElement | null>(null)
let rio: IntersectionObserver | null = null
let nio: IntersectionObserver | null = null
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  if (nums.value && nums.value.getBoundingClientRect().top > window.innerHeight) {
    drawn.value = false
    nio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { nio!.disconnect(); drawn.value = true; countUp() } }, { rootMargin: '0px 0px -15% 0px' })
    nio.observe(nums.value)
  }
  const els = page.value!.querySelectorAll<HTMLElement>('[data-reveal]')
  rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); rio!.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.height && r.top > window.innerHeight) { el.classList.add('rv'); rio!.observe(el) } })
})
onBeforeUnmount(() => { rio?.disconnect(); nio?.disconnect(); cancelAnimationFrame(countRaf); window.removeEventListener('scroll', onScroll); window.removeEventListener('scroll', onScrollEnd); clearTimeout(rvT); document.documentElement.classList.remove('sq-nav-dark2') })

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
// A phone shows the m window when a tile has one: the wide crops are too small
// to read at 350 px.
const cropVars = (t: Tile) => { const m = t.m ?? t.crop; return { '--cx': t.crop[0], '--cy': t.crop[1], '--cw': t.crop[2], '--ch': t.crop[3], '--mx': m[0], '--my': m[1], '--mw': m[2], '--mh': m[3], '--yb': t.yb ?? 520 } }
</script>

<template>
  <div ref="page" class="sqh">
    <Story />

    <!-- The sample shot, as the journal saved it -->
    <section class="sqh-numbers" aria-labelledby="sqh-num-title">
      <div class="sqh-wrap">
        <h2 id="sqh-num-title" class="sqh-eyebrow">The 07:42 sample shot, as the journal saved it</h2>
        <div ref="nums" class="sqh-nums">
          <div v-for="(n, i) in numbers" :key="n.k" class="sqh-num">
            <b><span class="sq-sr">{{ n.v }} {{ n.u }}</span><span aria-hidden="true">{{ shown[i] }}</span><small aria-hidden="true">{{ n.u }}</small></b>
            <span class="sqh-num-k">{{ n.k }}</span>
            <span class="sqh-num-s">{{ n.s }}</span>
          </div>
        </div>
        <svg class="sqh-curve" :class="{ on: drawn }" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
          <path class="sqh-curve-p" :d="curve.pressure" pathLength="1" />
          <path class="sqh-curve-w" :d="curve.weight" pathLength="1" />
        </svg>
        <p class="sqh-num-foot">Run through the firmware’s own shot and journal code: ratio 1:2.01, first drip at 7.3 s, peak 9.0 bar. Above, its pressure <i class="k-p" /> and cup weight <i class="k-w" /> over the 29.5 s.</p>
      </div>
    </section>

    <!-- What the panel does -->
    <section id="features" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <p class="sqh-eyebrow">Features</p>
        <h2>What the panel does</h2>
        <p>Every picture below is cut from the panel’s own screens.</p>
      </header>
      <div class="sqh-bento">
        <article v-for="(t, i) in tiles" :key="t.id" class="sqh-tile" :class="t.cls" data-reveal :style="{ '--d': (i % 3) * 70 + 'ms' }">
          <div class="sqh-tile-copy">
            <p class="sqh-tile-k">{{ t.k }}</p>
            <h3>{{ t.h }}</h3>
            <p>{{ t.p }}</p>
            <div v-if="t.id === 'tuner'" class="sq-seg sqh-taste" role="group" aria-label="Taste">
              <button type="button" :aria-pressed="taste === 'recipe'" @click="taste = 'recipe'">Sweeter</button>
              <button type="button" :aria-pressed="taste === 'tuner'" @click="taste = 'tuner'">Balanced</button>
            </div>
          </div>
          <div class="sqh-crop" :style="cropVars(t)">
            <template v-if="t.id === 'tuner'">
              <img :src="shot('tuner')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'tuner' }" :alt="taste === 'tuner' ? t.alt + ' Balanced: bloom to 60 g.' : ''">
              <img :src="shot('recipe')" width="1024" height="600" loading="lazy" decoding="async" :class="{ off: taste !== 'recipe' }" :alt="taste === 'recipe' ? t.alt + ' Sweeter: bloom to 50 g, then 120 g.' : ''">
            </template>
            <img v-else :src="shot(t.src)" width="1024" height="600" loading="lazy" decoding="async" :alt="t.alt">
          </div>
        </article>
      </div>

      <dl class="sqh-specs" data-reveal>
        <div v-for="s in specs" :key="s.k"><dt>{{ s.k }}</dt><dd>{{ s.v }}</dd></div>
      </dl>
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
          <span class="sq-pill" :class="d.s === 'Experimental' ? 'is-warn' : 'is-grey'">{{ d.s }}</span>
          <b><a v-if="d.href" :href="d.href">{{ d.name }}</a><template v-else>{{ d.name }}</template></b>
          <span>{{ d.p }}</span>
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
          <p class="sqh-phone-note">Captured from the next release with sample data.</p>
        </div>
        <div class="sqh-phones" data-reveal>
          <figure v-for="(w, i) in web" :key="w.id" class="sqh-ph" :class="'is-' + i">
            <img :src="shot(w.id)" width="390" height="844" loading="lazy" decoding="async" :alt="w.alt">
          </figure>
        </div>
      </div>
    </section>

    <!-- Standby -->
    <section class="sqh-night" data-nav="dark" aria-labelledby="sqh-night-title">
      <div class="sqh-wrap sqh-wrap-wide">
        <header class="sqh-night-head" data-reveal>
          <p class="sqh-eyebrow">Standby</p>
          <h2 id="sqh-night-title">A 192-pixel clock and your bench</h2>
          <p>After a set time the screen dims to standby: a 192-pixel clock with either your bench (the coffee in the hopper and its rest window, the last shot, the next maintenance) or Coffee News, with headlines from 14 coffee sites and a QR code to read the story on your phone.</p>
        </header>
        <figure class="sqh-night-stage" data-reveal>
          <div class="sqh-night-panel">
            <img :src="shot('standby-night')" width="1024" height="600" loading="lazy" decoding="async"
              alt="The standby clock in the Night theme at 07:42 on Friday 20 November: the machine ready at 93.0 °C, Kenya Gatomboya AA in the hopper on day 12 with 124 g left, the last shot at 1:2.01 in 29.5 s, and the next maintenance.">
          </div>
          <div class="sqh-night-floor" aria-hidden="true"><img :src="shot('standby-night')" width="1024" height="600" loading="lazy" decoding="async" alt=""></div>
          <figcaption>The bench layout in the Night theme, a moment after the 07:42 shot.</figcaption>
        </figure>
        <ul class="sqh-night-list" data-reveal>
          <li><b>Wakes into Brew</b>A weight change on the scale, a grinder start or a shot starting lights the screen and opens Brew. Tap to wake with 1, 2 or 3 taps.</li>
          <li><b>Night, Day or Auto</b>Auto switches to Day at 07:00 and back to Night at 20:00, local time.</li>
          <li><b>Coffee News</b>Refreshes every minute, 15 minutes, hour, 3 hours or day, as you choose in Settings.</li>
        </ul>
      </div>
    </section>

    <!-- More screens -->
    <section class="sqh-section sqh-film" aria-labelledby="sqh-film-title">
      <div class="sqh-wrap sqh-film-head">
        <header class="sqh-head">
          <p class="sqh-eyebrow">Real captures</p>
          <h2 id="sqh-film-title">More screens</h2>
          <p>The same dock, cards and type on every page.</p>
        </header>
        <div class="sqh-film-nav">
          <button type="button" aria-label="Previous screens" @click="scrollStrip(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" aria-label="Next screens" @click="scrollStrip(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <div ref="strip" class="sqh-strip" tabindex="0" aria-label="Screens, scroll sideways">
        <figure v-for="g in gallery" :key="g.id">
          <div class="sqh-strip-glass"><img :src="shot(g.id)" width="1024" height="600" loading="lazy" decoding="async" :alt="g.alt"></div>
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
.sqh-section { margin-top: clamp(96px, 11vw, 160px); }
.sqh-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-accent-ink); line-height: 1.3; }
.sqh-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }

/* Section headers */
.sqh-head { max-width: 760px; margin-bottom: 48px; }
.sqh-head h2 { margin-top: 16px; font-size: clamp(36px, 4.6vw, 64px); line-height: 1.02; font-weight: 600; letter-spacing: -.04em; color: var(--sq-ink); }
.sqh-head > p:not(.sqh-eyebrow) { margin-top: 20px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-head a { color: var(--sq-accent-ink); font-weight: 600; }
.sqh-head a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* Numbers, with the saved curve behind them */
.sqh-numbers { position: relative; isolation: isolate; overflow: hidden; margin-top: clamp(48px, 6vw, 88px); padding: clamp(72px, 9vw, 128px) 0 clamp(56px, 7vw, 96px); background: var(--sq-surface); border-top: 1px solid var(--sq-line); border-bottom: 1px solid var(--sq-line); }
.sqh-curve { display: block; width: 100%; height: clamp(110px, 13vw, 190px); margin-top: 44px; overflow: visible; border-bottom: 1px solid var(--sq-line); }
.sqh-curve path { fill: none; stroke-width: 2; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 1; }
.sqh-curve.on path { stroke-dashoffset: 0; transition: stroke-dashoffset 2.2s var(--ease) .15s; }
.sqh-curve-p { stroke: var(--sq-accent); }
.sqh-curve-w { stroke: rgba(23, 26, 32, .55); }
.k-p, .k-w { display: inline-block; width: 18px; height: 2px; margin: 0 2px 4px; vertical-align: middle; background: var(--sq-accent); }
.k-w { background: rgba(23, 26, 32, .55); }
.sqh-nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 36px; }
.sqh-num b { position: relative; display: flex; align-items: baseline; gap: .06em; font-size: clamp(80px, 10.5vw, 160px); line-height: .9; font-weight: 300; letter-spacing: -.065em; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
.sqh-num:nth-child(2) b { color: var(--sq-accent); }
.sqh-num small { font-size: .24em; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
.sqh-num-k { display: block; margin-top: 18px; font-size: clamp(20px, 1.8vw, 24px); font-weight: 600; letter-spacing: -.02em; }
.sqh-num-s { display: block; margin-top: 4px; font-size: 15.5px; color: var(--sq-ink-3); }
.sqh-num-foot { margin-top: 24px !important; max-width: 680px; font-size: 15px; line-height: 1.6; color: var(--sq-ink-3); text-wrap: pretty; }

/* Bento */
.sqh-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-tile { position: relative; display: flex; flex-direction: column; gap: 24px; min-width: 0; padding: 30px 30px 0; overflow: hidden;
  background: var(--sq-surface); border-radius: 24px; box-shadow: var(--sq-shadow); }
.sqh-tile.is-wide { grid-column: span 2; }
.sqh-tile.is-full { grid-column: 1 / -1; }
.sqh-tile-k { font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-ink-4); }
.sqh-tile h3 { margin-top: 12px; font-size: clamp(22px, 1.9vw, 27px); line-height: 1.15; font-weight: 600; letter-spacing: -.03em; color: var(--sq-ink); text-wrap: balance; }
.sqh-tile-copy > p:not(.sqh-tile-k) { margin-top: 12px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); max-width: 520px; text-wrap: pretty; }
.sqh-taste { margin-top: 20px; }
/* A window on a real capture, sitting on the tile like the panel's own card.
   Phones: the window is the crop, scaled to the tile's width. */
.sqh-crop { --x: var(--mx); --y: var(--my); --w: var(--mw); --h: var(--mh); position: relative; overflow: hidden; border-radius: 14px 14px 0 0; background: #f6f6f6; aspect-ratio: var(--w) / var(--h);
  box-shadow: 0 0 0 1px rgba(16, 24, 40, .08), 0 -10px 30px -14px rgba(16, 24, 40, .18); margin: 0; transition: transform .5s var(--ease); }
.sqh-crop img { position: absolute; max-width: none !important; height: auto; display: block; transition: opacity .35s ease;
  width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
.sqh-crop img.off { opacity: 0; }
.sqh-tile:hover .sqh-crop { transform: translate3d(0, -4px, 0); }
/* Wider screens: one scale (--k, never above the panel's own pixels) in every
   tile. A narrow tile's window is centred on its crop; a wide tile's sits
   right of the words and runs off the tile's right edge. */
@media (min-width: 721px) {
  .sqh-tile { --k: .74; }
  .sqh-crop { --x: var(--cx); --y: var(--cy); --w: var(--cw); --h: var(--ch); }
  .sqh-crop { aspect-ratio: auto; flex: 1 1 auto; margin-top: auto; align-self: center; width: min(100%, calc(var(--w) * var(--k) * 1px));
    min-height: calc(var(--h) * var(--k) * 1px); max-height: calc((var(--yb) - var(--y)) * var(--k) * 1px); }
  .sqh-crop img { width: calc(1024px * var(--k)); top: calc(var(--y) * var(--k) * -1px); left: calc(50% - (var(--x) + var(--w) / 2) * var(--k) * 1px); }
  .sqh-tile.is-wide, .sqh-tile.is-full { display: grid; grid-template-columns: minmax(0, .72fr) minmax(0, 1.6fr); column-gap: 30px; padding: 32px 0 0 32px; }
  .sqh-tile.is-full { grid-template-columns: minmax(0, .5fr) minmax(0, 1.6fr); }
  .sqh-tile.is-wide .sqh-tile-copy, .sqh-tile.is-full .sqh-tile-copy { padding-bottom: 32px; }
  .sqh-tile.is-wide .sqh-crop, .sqh-tile.is-full .sqh-crop { align-self: end; width: 100%; height: 100%; margin-right: 0; border-radius: 14px 0 0 0; }
  .sqh-tile.is-wide .sqh-crop img, .sqh-tile.is-full .sqh-crop img { left: calc(var(--x) * var(--k) * -1px); }
}
@media (min-width: 1100px) { .sqh-tile { --k: .8; } .sqh-tile.is-wide, .sqh-tile.is-full { --k: .9; } }

/* Specs */
.sqh-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 56px; margin-top: 64px !important; border-top: 1px solid var(--sq-line); }
.sqh-specs > div { display: grid; grid-template-columns: minmax(0, 190px) minmax(0, 1fr); gap: 20px; padding: 22px 0; border-bottom: 1px solid var(--sq-line); }
.sqh-specs dt { font-size: 15.5px; font-weight: 600; color: var(--sq-ink); line-height: 1.5; }
.sqh-specs dd { font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); }

/* Works with */
.sqh-devs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-dev { display: flex; flex-direction: column; align-items: flex-start; padding: 28px; border-radius: 24px; background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.sqh-dev-art { width: 100%; height: 170px; margin-bottom: 18px; border-radius: 16px; background: radial-gradient(80% 90% at 50% 100%, #f1f2f5, #fafafb); }
.sqh-dev-art svg { stroke-width: 1.6; }
.sqh-dev h3 { margin-top: 14px; font-size: 22px; font-weight: 600; letter-spacing: -.025em; }
.sqh-dev-kind { margin-top: 2px !important; font-size: 14px; color: var(--sq-ink-4); }
.sqh-dev p:not(.sqh-dev-kind) { margin-top: 12px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-dev .sqh-dev-n { margin-top: auto !important; padding-top: 12px; font-size: 14px !important; color: var(--sq-ink-4) !important; }
.sqh-devmore { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-devmore li { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin: 0; padding: 22px 24px; border-radius: 20px; border: 1px solid var(--sq-line); font-size: 14.5px; line-height: 1.5; color: var(--sq-ink-3); }
.sqh-devmore b { font-size: 16.5px; font-weight: 600; color: var(--sq-ink); letter-spacing: -.01em; }
.sqh-devmore a { color: var(--sq-ink); text-decoration: underline; text-decoration-color: var(--sq-surface-3); text-underline-offset: 4px; }
.sqh-devmore a:hover { text-decoration-color: var(--sq-ink); }

/* Phone */
.sqh-phone { position: relative; }
.sqh-phone-in { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center; }
.sqh-phone h2 { margin-top: 16px; font-size: clamp(36px, 3.8vw, 54px); text-wrap: balance; line-height: 1.02; font-weight: 600; letter-spacing: -.04em; }
.sqh-phone-copy > p:not(.sqh-eyebrow):not(.sqh-phone-note) { margin-top: 20px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); max-width: 480px; }
.sqh-phone ul { list-style: none; margin: 24px 0 0; padding: 0; border-top: 1px solid var(--sq-line); max-width: 480px; }
.sqh-phone li { margin: 0; padding: 12px 0; border-bottom: 1px solid var(--sq-line); font-size: 15.5px; line-height: 1.5; color: var(--sq-ink-2); }
.sqh-phone-note { margin-top: 16px !important; font-size: 13.5px; color: var(--sq-ink-4); }
.sqh-phones { position: relative; height: clamp(480px, 46vw, 640px); }
.sqh-ph { position: absolute; top: 50%; left: 50%; width: clamp(190px, 16.5vw, 240px); padding: 9px; border-radius: 44px; background: #0d0e11;
  box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, .08), 0 40px 80px -30px rgba(16, 24, 40, .45); }
.sqh-ph img { display: block; width: 100%; height: auto; border-radius: 35px; }
.sqh-ph.is-0 { transform: translate(-122%, -46%) rotate(-5deg); z-index: 1; }
.sqh-ph.is-1 { transform: translate(-50%, -52%); z-index: 2; }
.sqh-ph.is-2 { transform: translate(28%, -46%) rotate(5deg); z-index: 1; }

/* Standby: the second dark moment */
.sqh-night { position: relative; isolation: isolate; overflow: hidden; margin-top: clamp(96px, 11vw, 160px); padding: clamp(96px, 11vw, 160px) 0 clamp(80px, 9vw, 128px); background: #0b0c0f; color: #e8e9ec; }
.sqh-night::before { content: ""; position: absolute; z-index: -1; left: 50%; top: 52%; width: 90vw; height: 50vw; transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .22), rgba(62, 106, 225, 0)); pointer-events: none; }
.sqh-night .sqh-eyebrow { color: #9db5f5; }
.sqh-night-head { max-width: 780px; margin: 0 auto; text-align: center; }
.sqh-night h2 { margin-top: 16px; font-size: clamp(40px, 5vw, 72px); line-height: 1; font-weight: 600; letter-spacing: -.045em; color: #fff; }
.sqh-night-head > p:not(.sqh-eyebrow) { margin-top: 22px !important; font-size: 18px; line-height: 1.6; color: #a9adb6; text-wrap: pretty; }
.sqh-night-stage { position: relative; width: min(1100px, 100%); margin: clamp(48px, 6vw, 80px) auto 0 !important; }
.sqh-night-panel { position: relative; padding: clamp(5px, 1%, 11px); border-radius: clamp(12px, 1.7vw, 20px); background: #050608;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), inset 0 0 0 1px rgba(255, 255, 255, .08), 0 0 120px -20px rgba(62, 106, 225, .35); }
.sqh-night-panel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(115deg, rgba(255, 255, 255, .07), rgba(255, 255, 255, 0) 40%); }
.sqh-night-panel img { display: block; width: 100%; height: auto; border-radius: clamp(4px, .55vw, 8px); }
.sqh-night-floor { height: 120px; margin-top: 2px; overflow: hidden; opacity: .1; pointer-events: none; padding: 0 clamp(5px, 1%, 11px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 85%); mask-image: linear-gradient(to bottom, #000, transparent 85%); }
.sqh-night-floor img { display: block; width: 100%; height: auto; transform: scaleY(-1); transform-origin: 50% 0; margin-top: calc(-100% * 600 / 1024 + 0px); filter: blur(1.5px); }
.sqh-night-stage figcaption { margin-top: -84px; position: relative; text-align: center; font-size: 13.5px; color: #7d818a; }
.sqh-night-list { list-style: none; margin: 64px auto 0; padding: 0; max-width: 1100px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-night-list li { margin: 0; padding: 22px 24px; border-radius: 20px; background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); font-size: 15px; line-height: 1.55; color: #a9adb6; }
.sqh-night-list b { display: block; margin-bottom: 6px; color: #f2f3f5; font-size: 16.5px; font-weight: 600; }

/* Filmstrip */
.sqh-film-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.sqh-film-nav { display: flex; gap: 8px; margin-bottom: 48px; }
.sqh-film-nav button { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--sq-surface-3); background: var(--sq-surface); color: var(--sq-ink); cursor: pointer; transition: border-color .2s ease; }
.sqh-film-nav button:hover { border-color: var(--sq-ink-4); }
.sqh-film-nav svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.sqh-strip { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 max(var(--pad), calc((100vw - 1200px) / 2 + var(--pad)));
  padding: 8px max(var(--pad), calc((100vw - 1200px) / 2 + var(--pad))) 24px; scrollbar-width: none; overscroll-behavior-x: contain; }
.sqh-strip::-webkit-scrollbar { display: none; }
.sqh-strip:focus-visible { outline-offset: -4px; }
.sqh-strip figure { flex: none; width: min(720px, 86vw); scroll-snap-align: start; }
.sqh-strip-glass { padding: clamp(4px, .9%, 8px); border-radius: clamp(10px, 1.6vw, 18px); background: #0d0e11; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), 0 24px 50px -24px rgba(16, 24, 40, .35); }
.sqh-strip-glass img { display: block; width: 100%; height: auto; border-radius: clamp(3px, .5vw, 6px); }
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
@media (prefers-reduced-motion: reduce) { .sqh-crop, .sqh-crop img { transition: none; } .sqh-curve path { stroke-dashoffset: 0 !important; transition: none !important; } }

@media (max-width: 1023px) {
  .sqh-bento, .sqh-devs, .sqh-devmore { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-tile.is-wide { grid-column: 1 / -1; }
  .sqh-final, .sqh-phone-in { grid-template-columns: minmax(0, 1fr); }
  .sqh-specs { grid-template-columns: minmax(0, 1fr); }
  .sqh-night-list { grid-template-columns: minmax(0, 1fr); max-width: 640px; }
}
@media (max-width: 720px) {
  .sqh-section { margin-top: 88px; }
  .sqh-head { margin-bottom: 32px; }
  .sqh-head h2 { font-size: clamp(34px, 9.6vw, 40px); }
  .sqh-numbers { padding: 64px 0 52px; }
  .sqh-curve { height: 110px; margin-top: 32px; }
  .sqh-nums { grid-template-columns: minmax(0, 1fr); gap: 26px; margin-top: 26px; }
  .sqh-num { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 16px; align-items: end; }
  .sqh-num b { grid-row: 1 / 3; font-size: clamp(76px, 25vw, 108px); }
  .sqh-num-k { margin-top: 0; font-size: 18px; }
  .sqh-num-s { font-size: 14px; line-height: 1.35; padding-bottom: 6px; }
  .sqh-num-foot { margin-top: 30px !important; font-size: 14.5px; }
  .sqh-bento, .sqh-devs, .sqh-devmore { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sqh-tile.is-wide, .sqh-tile.is-full { grid-column: auto; }
  .sqh-tile { padding: 24px 20px 0; gap: 20px; border-radius: 20px; }
  .sqh-specs > div { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 18px 0; }
  .sqh-phones { height: 520px; margin: 0 -20px; }
  .sqh-ph { width: 214px; }
  .sqh-ph.is-0 { transform: translate(-112%, -46%) rotate(-5deg); }
  .sqh-ph.is-2 { transform: translate(12%, -46%) rotate(5deg); }
  .sqh-night-head { text-align: left; }
  .sqh-night-head > p:not(.sqh-eyebrow) { font-size: 17px; }
  .sqh-night-floor { height: 64px; }
  .sqh-night-stage figcaption { margin-top: -36px; text-align: left; }
  .sqh-film-nav { display: none; }
  .sqh-strip { gap: 12px; }
  .sqh-cta .sq-btn { flex: 1 1 100%; }
}
</style>

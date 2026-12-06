<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BetaButton from './BetaButton.vue'
import Story from './Story.vue'
import { BETA_URL, GITHUB_URL, KOFI_URL } from './site'

// Every screen is a capture of the next firmware release (the dashboard
// layout), rendered by the panel's own LVGL code in the fixture runner from
// one curated bench: real coffee names, devices connected, one morning
// (Fri 20 Nov, 07:42). The house espresso pulled at 07:42 is the shot the
// hero replays, the numbers band quotes, the journal saves and standby shows
// as the last shot; Home and the bag page are from just before it.
const shot = (id: string) => `/screens/${id}.webp`

const svg = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const ICON: Record<string, string> = {
  bench: svg('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  pour: svg('<path d="M5 8h12l-2 11H7z"/><path d="M9 4c-.6.8-.6 1.7 0 2.5M13 4c-.6.8-.6 1.7 0 2.5"/>'),
  journal: svg('<path d="M5 4h11a3 3 0 0 1 3 3v14H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>'),
  bean: svg('<ellipse cx="12" cy="12" rx="6" ry="9" transform="rotate(35 12 12)"/><path d="M8.5 6.5c3.5 3 3 8 7 11"/>'),
  compare: svg('<path d="M4 18l5-6 4 3 7-9"/><path d="M4 14l5-3 4 1 7-5" stroke-dasharray="2 3"/>'),
  phone: svg('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>'),
  shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  arrow: '<svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  out: '<svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

// The 07:42 shot, as the panel saved it (journal, compare and standby agree).
const numbers = [
  { v: '18.0', u: 'g', k: 'in', s: 'Dose, weighed on the scale' },
  { v: '36.2', u: 'g', k: 'out', s: 'Stopped at the recipe’s weight' },
  { v: '29.5', u: 's', k: 'on time', s: 'Inside the 30.0 ± 2.0 s window' },
]

// Bento: every picture is a crop of a real capture (x, y, w, h in the
// panel's 1024 x 600 pixels), nothing is redrawn.
type Tile = { id: string; cls?: string; icon: string; k: string; h: string; p: string; crop?: [number, number, number, number]; alt?: string }
const tiles: Tile[] = [
  { id: 'home', cls: 'is-wide', icon: 'bench', k: 'One tap', h: 'Pick a recipe. The bench sets itself.',
    p: 'Start brew sends your machine the profile, brew temperature and stop weight, and your grinder its preset and speeds. Each device reports back.',
    crop: [408, 72, 600, 270], alt: 'The House espresso card on Home: 18.0 g in, 36.0 g out, 1:2.00 in 30 s, grind 125 µm, boiler 93 °C, and Start brew.' },
  { id: 'bag', icon: 'bean', k: 'Freshness', h: 'Knows when it peaks.',
    p: 'Roast date, rest window and the best days for each bag.',
    crop: [20, 70, 400, 250], alt: 'Kenya Gatomboya AA, roasted 8 Nov 2026: day 12, at its peak, in its window and best to day 28.' },
  { id: 'insights', icon: 'journal', k: 'Insights', h: 'Learns from every brew.',
    p: 'How often your shots land in the window, and which brews you rated best.',
    crop: [680, 120, 320, 410], alt: 'Journal insights: shot time within ± 1.4 s, 12 of 16 shots in the 28 to 32 s window, and the best-rated brews, all Kenya Gatomboya AA at five stars.' },
  { id: 'pour-done', cls: 'is-wide', icon: 'pour', k: 'Pour-over', h: 'Guided by your scale.',
    p: 'Each pour has its target weight and time. When you finish, every step is shown against the plan, with its flow.',
    crop: [432, 170, 572, 286], alt: 'A finished V60 against its plan: five pours to 250 g, each with its target and flow time.' },
  { id: 'compare', icon: 'compare', k: 'Dial in', h: 'Two shots, side by side.',
    p: 'Today against this coffee’s best: time, first drip, peak, grind and rating.',
    crop: [658, 72, 350, 330], alt: 'Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5.' },
]

const gallery = [
  { id: 'recipes', title: 'Recipes', alt: 'Espresso recipes: House espresso, Long and light and Ristretto, with the targets, shots pulled and average rating of the house espresso.' },
  { id: 'shot', title: 'A live shot', alt: 'A live shot at 14.5 s: 10.7 g of 36.0 g, 9.0 bar, first drip at 7.3 s and on pace, with the extraction chart.' },
  { id: 'beans', title: 'Beans', alt: 'Beans by freshness: four coffees at their peak with the grams left in each bag, and Kenya Gatomboya AA in the hopper.' },
  { id: 'grinder', title: 'Grinder', alt: 'The Motto80 page: idle at 125 µm, at the recipe, with burr and feeder speeds, lifetime grinds and the last grind.' },
  { id: 'home-pour', title: 'Home, pour-over', alt: 'Home in pour-over: Colombia Pink Bourbon at its peak, the Better 1-Cup V60 recipe, and the last brew rated five stars.' },
  { id: 'devices', title: 'Devices', alt: 'Devices: a Themis scale at 82 % battery, a Motto80 idle at 125 µm, a kettle entered by hand at 100 °C and a Gaggiuino ready at 93.0 °C.' },
]

const faq = [
  { q: 'What hardware do I need?', a: 'A GUITION JC1060P470C: a 7-inch ESP32-P4 touch panel (1024 × 600) with 16 MB of flash. Add at least one supported scale, grinder or machine.' },
  { q: 'Does it control my machine?', a: 'It prepares your machine and grinder from a recipe and reads them live. Brewing stays in your hands: Sipquel never pulls a shot or heats water on its own.' },
  { q: 'How do I install it?', a: 'On a new panel, use the web installer in Chrome or Edge with a USB-C data cable. A panel already running Sipquel updates itself from Settings → Updates.' },
  { q: 'Do I need a phone or an account?', a: 'No. Sipquel works on its own screen. Your phone is an optional second screen at sipquel.local.' },
]

// The standby clock shows the visitor's own time: their hours, minutes and
// date are painted over the capture's 07:42, as the panel on their counter
// would show it. Until the page runs, the capture's own time stays.
const hh = ref('07'), mm = ref('42'), wd = ref('Friday'), dt = ref('20 Nov 2026')
let clock = 0
function tick() {
  const d = new Date()
  hh.value = String(d.getHours()).padStart(2, '0')
  mm.value = String(d.getMinutes()).padStart(2, '0')
  wd.value = d.toLocaleDateString('en-GB', { weekday: 'long' })
  dt.value = `${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' }).slice(0, 3)} ${d.getFullYear()}`
  clock = window.setTimeout(tick, 60000 - (d.getSeconds() * 1000 + d.getMilliseconds()) + 30)
}

// Cards rise in once as they reach the viewport; never with reduced motion,
// and nothing is hidden before this script runs.
const page = ref<HTMLElement | null>(null)
let rio: IntersectionObserver | null = null
onMounted(() => {
  tick()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  const els = page.value!.querySelectorAll<HTMLElement>('[data-reveal]')
  rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rio!.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.height && r.top > window.innerHeight) { el.classList.add('rv'); rio!.observe(el) } })
})
onBeforeUnmount(() => { rio?.disconnect(); clearTimeout(clock) })

const zoom = ref<typeof gallery[number] | null>(null)
const box = ref<HTMLDialogElement | null>(null)
function openBox(g: typeof gallery[number]) { zoom.value = g; box.value?.showModal() }
const cropStyle = (c: [number, number, number, number]) => ({
  width: (1024 / c[2]) * 100 + '%', left: (-c[0] / c[2]) * 100 + '%', top: (-c[1] / c[3]) * 100 + '%',
})
</script>

<template>
  <div ref="page" class="sqh">
    <Story />

    <!-- Numbers: the shot above, as saved -->
    <section class="sqh-numbers" aria-labelledby="sqh-num-title">
      <div class="sqh-wrap">
        <p id="sqh-num-title" class="sqh-eyebrow">Big enough to read across the kitchen</p>
        <div class="sqh-nums">
          <div v-for="(n, i) in numbers" :key="n.k" class="sqh-num" data-reveal :style="{ '--d': i * 110 + 'ms' }">
            <b>{{ n.v }}<small>{{ n.u }}</small></b>
            <span class="sqh-num-k">{{ n.k }}</span>
            <span class="sqh-num-s">{{ n.s }}</span>
          </div>
        </div>
        <p class="sqh-num-foot">The 07:42 shot in these screens, as the panel saved it: ratio 1:2.01, first drip at 7.3 s, peak 9.0 bar.</p>
      </div>
    </section>

    <!-- Bento -->
    <section id="features" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <p class="sqh-eyebrow">On the bench</p>
        <h2>Everything it does, at a glance.</h2>
        <p>Each picture is cut from the panel’s own screens.</p>
      </header>
      <div class="sqh-bento">
        <article v-for="(t, i) in tiles" :key="t.id + i" class="sqh-tile" :class="t.cls" data-reveal :style="{ '--d': (i % 3) * 70 + 'ms' }">
          <div class="sqh-tile-copy">
            <p class="sqh-tile-k"><span v-html="ICON[t.icon]" />{{ t.k }}</p>
            <h3>{{ t.h }}</h3>
            <p>{{ t.p }}</p>
          </div>
          <div v-if="t.crop" class="sqh-crop" :style="{ aspectRatio: t.crop[2] + ' / ' + t.crop[3] }">
            <img :src="shot(t.id)" width="1024" height="600" loading="lazy" decoding="async" :alt="t.alt" :style="cropStyle(t.crop)">
          </div>
        </article>
        <article class="sqh-tile sqh-tile-text" data-reveal style="--d: 70ms">
          <p class="sqh-tile-k"><span v-html="ICON.phone" />Your phone</p>
          <h3>A bigger screen, when you want one.</h3>
          <p>Open sipquel.local on the same Wi-Fi to see the bench and edit coffees and recipes.</p>
          <p class="sqh-tile-k sqh-tile-k2"><span v-html="ICON.shield" />Updates</p>
          <h3>Signed, over the air.</h3>
          <p>Updates replace only the app and keep your coffees, recipes and journal. The previous version stays for rollback.</p>
        </article>
        <article class="sqh-tile sqh-tile-dark" data-reveal style="--d: 140ms">
          <b class="sqh-zero">0</b>
          <h3>accounts, clouds or subscriptions.</h3>
          <p>Coffees, recipes and the journal stay on the panel or its SD card.</p>
        </article>
      </div>
    </section>

    <!-- Night -->
    <section class="sqh-night" aria-labelledby="sqh-night-title">
      <div class="sqh-night-bg" aria-hidden="true"><i /><i /></div>
      <div class="sqh-wrap sqh-night-in">
        <div class="sqh-night-copy" data-reveal>
          <p class="sqh-eyebrow">Standby</p>
          <h2 id="sqh-night-title">A clock worth<br>leaving on.</h2>
          <p>When you are not brewing, Sipquel is calm: a large clock, the coffee in the hopper and its window, the last shot and the next maintenance due.</p>
          <ul class="sqh-night-list">
            <li><b>Night theme</b>The same layout, dark, for the early hours.</li>
            <li><b>Wakes into Brew</b>A weight on the scale or a grinder start opens the right screen.</li>
          </ul>
        </div>
        <div class="sqh-night-stage" data-reveal>
          <div class="sq-panel sqh-night-back" aria-hidden="true"><div class="sq-panel-screen"><img :src="shot('home-night')" width="1024" height="600" loading="lazy" decoding="async" alt=""></div></div>
          <div class="sq-panel sqh-night-front">
            <div class="sq-panel-screen sqh-standby">
              <img :src="shot('standby-night')" width="1024" height="600" loading="lazy" decoding="async"
                alt="The standby clock in the Night theme, showing your time, with Kenya Gatomboya AA in the hopper on day 12, the last shot at 1:2.01 in 29.5 s and the next maintenance.">
              <div class="sqh-clock" aria-hidden="true"><span>{{ hh }}</span><span class="sqh-colon">:</span><span>{{ mm }}</span></div>
              <div class="sqh-date" aria-hidden="true"><span>{{ wd }}</span><b>{{ dt }}</b></div>
            </div>
          </div>
          <p class="sqh-night-note">Showing your time. The rest is the panel’s own screen.</p>
        </div>
      </div>
    </section>

    <!-- Gallery -->
    <section class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <p class="sqh-eyebrow">Real captures</p>
        <h2>Every screen, one calm layout.</h2>
        <p>The same dock, the same cards and the same type on every page. Tap a screen to see it full size.</p>
      </header>
      <div class="sqh-gallery">
        <figure v-for="(g, i) in gallery" :key="g.id" data-reveal :style="{ '--d': (i % 3) * 70 + 'ms' }">
          <button type="button" class="sqh-thumb" :aria-label="'Enlarge the ' + g.title + ' screen'" @click="openBox(g)">
            <img :src="shot(g.id)" width="1024" height="600" loading="lazy" decoding="async" :alt="g.alt">
          </button>
          <figcaption>{{ g.title }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- FAQ -->
    <section class="sqh-wrap sqh-section sqh-faqwrap">
      <header class="sqh-head">
        <p class="sqh-eyebrow">Good to know</p>
        <h2>Questions, answered.</h2>
        <p>More in the <a href="/guide/faq">full FAQ</a>, or ask on Discord.</p>
      </header>
      <div class="sqh-faq">
        <details v-for="(f, i) in faq" :key="f.q" :open="i === 0">
          <summary>{{ f.q }}<span class="sqh-x" aria-hidden="true" /></summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </section>

    <!-- Install, then support -->
    <section id="install" class="sqh-wrap sqh-section sqh-end">
      <div class="sqh-final" data-reveal>
        <div class="sqh-final-glow" aria-hidden="true" />
        <div class="sqh-final-copy">
          <p class="sqh-eyebrow">Get it</p>
          <h2>Put Sipquel<br>on your bench.</h2>
          <p>Install it on a new panel from your browser in a few minutes. After that, updates arrive over the air.</p>
          <div class="sqh-cta">
            <a class="sq-btn sqh-btn-light" href="/install"><span>Open the web installer</span><span v-html="ICON.arrow" /></a>
            <BetaButton />
          </div>
        </div>
        <ol class="sqh-steps">
          <li><span>1</span><div><b>Get the panel</b>GUITION JC1060P470C, 7-inch ESP32-P4.</div></li>
          <li><span>2</span><div><b>Install in the browser</b>Chrome or Edge on a computer, and a USB-C data cable.</div></li>
          <li><span>3</span><div><b>Pair your gear</b>Join Wi-Fi, then add your scale, grinder and machine.</div></li>
        </ol>
      </div>
      <div id="support" class="sqh-kofi" data-reveal>
        <div class="sqh-kofi-cup" aria-hidden="true">
          <svg viewBox="0 0 64 64"><path d="M10 22h36v14a16 16 0 0 1-16 16h-4a16 16 0 0 1-16-16z" fill="#fff" stroke="#171a20" stroke-width="3" stroke-linejoin="round" />
            <path d="M46 26h3.5a7.5 7.5 0 0 1 0 15H45" fill="none" stroke="#171a20" stroke-width="3" />
            <path d="M28 43c-6-4-9-7-9-10.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-3 6.5-9 10.5z" fill="#ff5e5b" />
            <path class="sqh-steam" d="M20 8c-2 3 2 5 0 9M28 6c-2 3 2 5 0 9M36 8c-2 3 2 5 0 9" fill="none" stroke="#8b8d93" stroke-width="2.4" stroke-linecap="round" /></svg>
        </div>
        <div class="sqh-kofi-copy">
          <h2>Buy Sipquel a coffee.</h2>
          <p>No account, no cloud, no subscription. If Sipquel makes your mornings better, you can support its development on Ko-fi.</p>
        </div>
        <a class="sq-btn sqh-btn-kofi" :href="KOFI_URL" target="_blank" rel="noopener"><span>Support on Ko-fi</span><span v-html="ICON.out" /></a>
      </div>
    </section>

    <dialog ref="box" class="sqh-box" :aria-label="zoom?.title" @click="box?.close()">
      <template v-if="zoom">
        <div class="sq-panel"><div class="sq-panel-screen"><img :src="shot(zoom.id)" width="1024" height="600" :alt="zoom.alt"></div></div>
        <p>{{ zoom.title }}<span>Click anywhere to close</span></p>
      </template>
    </dialog>

    <footer class="sqh-foot">
      <div class="sqh-wrap sqh-foot-in">
        <div class="sqh-foot-brand">
          <img src="/brand/sipquel-mark.svg" width="32" height="32" alt="">
          <div><b>sipquel</b><span>Dose. Grind. Brew. Remember.</span></div>
        </div>
        <nav class="sqh-foot-cols" aria-label="Footer">
          <div>
            <h4>Product</h4>
            <a href="/#features">Features</a>
            <a href="/guide/how-it-works">How it works</a>
            <a href="/guide/devices">Devices</a>
            <a href="/guide/hardware">Hardware</a>
          </div>
          <div>
            <h4>Get started</h4>
            <a href="/install">Install</a>
            <a href="/guide/beta">Join the beta</a>
            <a href="/guide/faq">FAQ</a>
          </div>
          <div>
            <h4>Community</h4>
            <a :href="BETA_URL" target="_blank" rel="noopener">Discord</a>
            <a :href="GITHUB_URL" target="_blank" rel="noopener">GitHub</a>
            <a class="sqh-foot-kofi" :href="KOFI_URL" target="_blank" rel="noopener">Support on Ko-fi</a>
          </div>
        </nav>
      </div>
      <div class="sqh-wrap sqh-copy"><p>© {{ new Date().getFullYear() }} Sipquel. Made for people who weigh their beans.</p>
        <a :href="KOFI_URL" target="_blank" rel="noopener">♥ Buy Sipquel a coffee on Ko-fi</a></div>
    </footer>
  </div>
</template>

<style>
.sqh { --pad: clamp(20px, 5vw, 56px); --ease: cubic-bezier(.16, .84, .24, 1); color: var(--sq-ink); font-family: var(--sq-font); overflow-x: clip; }
.sqh h1, .sqh h2, .sqh h3, .sqh h4, .sqh p { margin: 0; padding: 0; border: 0; }
.sqh a { text-decoration: none; }
.sqh img { max-width: 100%; }
.sqh-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.sqh-section { margin-top: clamp(80px, 9vw, 120px); }
.sqh-eyebrow { font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--sq-accent-ink); }
.sqh-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }

/* Section headers */
.sqh-head { max-width: 840px; margin-bottom: 36px; }
.sqh-head h2 { margin-top: 10px; font-size: clamp(32px, 4vw, 52px); line-height: 1.04; font-weight: 600; letter-spacing: -.04em; color: var(--sq-ink); }
.sqh-head > p:not(.sqh-eyebrow) { margin-top: 14px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-head a { color: var(--sq-accent-ink); font-weight: 600; }
.sqh-head a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* Numbers */
.sqh-numbers { margin-top: clamp(40px, 5vw, 72px); padding: clamp(64px, 8vw, 104px) 0; background: var(--sq-surface); border-top: 1px solid var(--sq-line); border-bottom: 1px solid var(--sq-line); }
.sqh-nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 30px; }
.sqh-num b { display: flex; align-items: baseline; gap: .06em; font-size: clamp(76px, 11vw, 168px); line-height: .9; font-weight: 300; letter-spacing: -.06em; color: var(--sq-ink); }
.sqh-num:nth-child(2) b { color: var(--sq-accent); }
.sqh-num small { font-size: .26em; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
.sqh-num-k { display: block; margin-top: 14px; font-size: clamp(20px, 1.8vw, 26px); font-weight: 600; letter-spacing: -.02em; }
.sqh-num-s { display: block; margin-top: 4px; font-size: 15.5px; color: var(--sq-ink-3); }
.sqh-num-foot { margin-top: 40px !important; max-width: 640px; font-size: 15px; line-height: 1.55; color: var(--sq-ink-3); }

/* Bento */
.sqh-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-tile { position: relative; display: flex; flex-direction: column; gap: 22px; min-width: 0; padding: 26px 26px 0; overflow: hidden;
  background: var(--sq-surface); border-radius: 20px; box-shadow: var(--sq-shadow); }
.sqh-tile.is-wide { grid-column: span 2; }
.sqh-tile-k { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--sq-ink-3); }
.sqh-tile-k span { display: inline-flex; width: 18px; height: 18px; color: var(--sq-ink-2); }
.sqh-tile-k svg { width: 18px; height: 18px; }
.sqh-tile h3 { margin-top: 10px; font-size: clamp(20px, 1.7vw, 24px); line-height: 1.2; font-weight: 600; letter-spacing: -.025em; color: var(--sq-ink); }
.sqh-tile-copy > p:not(.sqh-tile-k), .sqh-tile-text > p:not(.sqh-tile-k), .sqh-tile-dark p { margin-top: 8px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); max-width: 520px; }
/* A crop of a real capture, sitting on the tile like the panel's own card. */
.sqh-crop { position: relative; margin-top: auto; overflow: hidden; border-radius: 14px 14px 0 0; background: #f6f6f6;
  box-shadow: inset 0 0 0 1px rgba(16, 24, 40, .06), 0 -1px 0 rgba(16, 24, 40, .02); transition: transform .5s var(--ease); }
.sqh-crop img { position: absolute; max-width: none !important; height: auto; display: block; }
.sqh-tile:hover .sqh-crop { transform: translate3d(0, -4px, 0); }
.sqh-tile.is-wide .sqh-crop { width: min(100%, 640px); }
.sqh-tile-text { padding-bottom: 28px; gap: 0; }
.sqh-tile-k2 { margin-top: 28px !important; padding-top: 24px; border-top: 1px solid var(--sq-line); width: 100%; }
.sqh-tile-dark { padding: 30px 28px; gap: 0; justify-content: flex-end; background: radial-gradient(120% 80% at 80% 0%, #24325c 0%, #121419 60%); color: #fff; }
.sqh-zero { font-size: clamp(110px, 12vw, 168px); line-height: .82; font-weight: 300; letter-spacing: -.06em; color: #fff; }
.sqh-tile-dark h3 { color: #fff; font-size: clamp(22px, 2vw, 28px); }
.sqh-tile-dark p { color: rgba(255, 255, 255, .66) !important; }

/* Night */
.sqh-night { position: relative; isolation: isolate; overflow: hidden; margin-top: clamp(80px, 9vw, 120px); padding: clamp(80px, 10vw, 140px) 0; background: #0a0b0e; color: #f2f3f5; }
.sqh-night-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.sqh-night-bg i { position: absolute; display: block; border-radius: 50%; }
.sqh-night-bg i:first-child { width: 70vw; height: 70vw; right: -18vw; top: 50%; margin-top: -35vw;
  background: radial-gradient(closest-side, rgba(62, 106, 225, .30), rgba(62, 106, 225, .08) 55%, rgba(62, 106, 225, 0)); }
.sqh-night-bg i:last-child { width: 50vw; height: 30vw; left: -10vw; top: -14vw; background: radial-gradient(closest-side, rgba(255, 255, 255, .06), rgba(255, 255, 255, 0)); }
.sqh-night-in { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: clamp(36px, 5vw, 72px); align-items: center; }
.sqh-night .sqh-eyebrow { color: #9db5f5; }
.sqh-night h2 { margin-top: 14px; font-size: clamp(40px, 4.5vw, 64px); line-height: .98; font-weight: 600; letter-spacing: -.05em; color: #fff; }
.sqh-night-copy > p:not(.sqh-eyebrow) { margin-top: 22px !important; max-width: 440px; font-size: 18px; line-height: 1.55; color: #b4b7be; }
.sqh-night-list { margin: 30px 0 0; padding: 0; list-style: none; display: grid; gap: 12px; }
.sqh-night-list li { margin: 0; padding: 16px 18px; border-radius: 14px; background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); font-size: 15px; line-height: 1.5; color: #b4b7be; }
.sqh-night-list b { display: block; color: #f2f3f5; font-size: 16px; font-weight: 600; }
.sqh-night-stage { position: relative; padding: 9% 0 0 0; }
.sqh-night .sq-panel { background: #050608; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .09), 0 40px 90px -30px rgba(0, 0, 0, .9), 0 0 120px -20px rgba(62, 106, 225, .35); }
.sqh-night-back { position: absolute; top: 0; right: -6%; width: 72%; opacity: .42; transform: scale(.96); transform-origin: 100% 0; }
.sqh-night-front { position: relative; width: 92%; }
.sqh-night .sq-panel-screen { background: #111518; }
.sqh-night-note { margin-top: 16px !important; font-size: 13.5px; color: #8e929a; }
/* The visitor's time, exactly over the capture's 07:42 and its date. */
.sqh-standby { position: relative; container-type: inline-size; }
.sqh-clock { position: absolute; left: 3.9%; top: 7.2%; width: 51%; height: 30%; display: flex; align-items: center; background: #111518;
  font: 300 18.65cqw/1 var(--sq-font); letter-spacing: -.02em; color: #c4c8cb; font-variant-numeric: tabular-nums; padding-left: .9%; }
.sqh-colon { margin: 0 -.02em; animation: sqh-blink 2s steps(1) infinite; }
@keyframes sqh-blink { 50% { opacity: .3; } }
.sqh-date { position: absolute; left: 58.6%; top: 12.85%; width: 24%; height: 10.4%; display: flex; flex-direction: column; gap: .38cqw; background: #111518; padding-left: .85%; padding-top: .25cqw; }
.sqh-date span { font: 400 1.76cqw/1.2 var(--sq-font); color: #bdc1c4; }
.sqh-date b { font: 600 2.1cqw/1.2 var(--sq-font); color: #d2d6d9; }

/* Gallery */
.sqh-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 20px; }
.sqh-gallery figure { margin: 0; }
.sqh-thumb { display: block; width: 100%; padding: 1.7%; border: 0; border-radius: 14px; background: #0f1013; cursor: zoom-in; box-shadow: var(--sq-shadow); transition: transform .25s ease, box-shadow .25s ease; }
.sqh-thumb:hover { transform: translateY(-2px); box-shadow: var(--sq-shadow-lift); }
.sqh-thumb img { display: block; width: 100%; height: auto; border-radius: 4px; }
.sqh-gallery figcaption { margin-top: 12px; font-size: 15px; font-weight: 600; color: var(--sq-ink); }

/* FAQ */
.sqh-faqwrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); gap: 32px 56px; align-items: start; }
.sqh-faq { background: var(--sq-surface); border-radius: var(--sq-r); box-shadow: var(--sq-shadow); padding: 4px 26px; }
.sqh-faq details + details { border-top: 1px solid var(--sq-line); }
.sqh-faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 64px; padding: 14px 0; list-style: none; cursor: pointer; font-size: 17px; font-weight: 600; color: var(--sq-ink); }
.sqh-faq summary::-webkit-details-marker { display: none; }
.sqh-x { position: relative; flex: none; width: 14px; height: 14px; }
.sqh-x::before, .sqh-x::after { content: ""; position: absolute; left: 0; top: 6px; width: 14px; height: 2px; border-radius: 1px; background: var(--sq-ink-3); transition: transform .2s ease; }
.sqh-x::after { transform: rotate(90deg); }
.sqh-faq details[open] .sqh-x::after { transform: rotate(0); }
.sqh-faq details p { padding: 0 0 20px; font-size: 15.5px; line-height: 1.6; color: var(--sq-ink-3); }

/* Install band and Ko-fi */
.sqh-end { display: grid; gap: 16px; }
.sqh-final { position: relative; overflow: hidden; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 40px; align-items: center;
  padding: clamp(32px, 5.5vw, 72px); border-radius: 28px; background: #121419; color: #fff; }
.sqh-final-glow { position: absolute; z-index: -1; right: -10%; top: -40%; width: 70%; height: 160%; border-radius: 50%; filter: blur(60px);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .55), rgba(62, 106, 225, 0)); }
.sqh-final .sqh-eyebrow { color: #9db5f5; }
.sqh-final h2 { margin-top: 12px; font-size: clamp(38px, 5vw, 68px); line-height: 1.0; font-weight: 600; letter-spacing: -.05em; color: #fff; }
.sqh-final-copy > p:not(.sqh-eyebrow) { margin-top: 18px !important; max-width: 460px; font-size: 17.5px; line-height: 1.55; color: rgba(255, 255, 255, .72); }
.sqh-btn-light { background: #fff; color: var(--sq-ink) !important; }
.sqh-btn-light:hover { background: #e9edf7; }
.sqh-final .sq-btn-ghost { background: transparent; color: #fff !important; border-color: rgba(255, 255, 255, .28); }
.sqh-final .sq-btn-ghost:hover { border-color: rgba(255, 255, 255, .6); }
.sqh-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sqh-steps li { display: flex; gap: 14px; align-items: flex-start; margin: 0; padding: 18px 20px; border-radius: 16px; background: rgba(255, 255, 255, .06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); }
.sqh-steps li > span { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--sq-accent); color: #fff; font-size: 14px; font-weight: 700; }
.sqh-steps b { display: block; font-size: 16px; font-weight: 600; color: #fff; }
.sqh-steps div { font-size: 15px; line-height: 1.5; color: rgba(255, 255, 255, .66); }
.sqh-kofi { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: clamp(22px, 3vw, 34px) clamp(22px, 3.6vw, 44px); border-radius: 24px; background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.sqh-kofi-cup { width: 72px; height: 72px; display: grid; place-items: center; border-radius: 20px; background: #fff3f2; }
.sqh-kofi-cup svg { width: 52px; height: 52px; overflow: visible; }
.sqh-steam { animation: sqh-steam 3s ease-in-out infinite; }
@keyframes sqh-steam { 0%, 100% { transform: translateY(0); opacity: .9; } 50% { transform: translateY(-3px); opacity: .45; } }
.sqh-kofi h2 { font-size: clamp(22px, 2.2vw, 28px); font-weight: 600; letter-spacing: -.03em; }
.sqh-kofi p { margin-top: 6px !important; font-size: 15.5px; line-height: 1.55; color: var(--sq-ink-3); max-width: 62ch; }
.sqh-btn-kofi { background: #171a20; color: #fff !important; }
.sqh-btn-kofi:hover { background: #2a2e37; }

/* Enlarged screen */
.sqh-box { position: fixed; inset: 0; margin: auto; width: min(1120px, 94vw); height: fit-content; max-width: none; max-height: 100vh; padding: 0; border: 0; background: transparent; overflow: visible; cursor: zoom-out; }
.sqh-box::backdrop { background: rgba(246, 246, 247, .9); backdrop-filter: blur(8px); }
.sqh-box p { display: flex; justify-content: space-between; gap: 16px; margin-top: 14px; font-size: 16px; font-weight: 600; color: var(--sq-ink); }
.sqh-box p span { font-weight: 400; color: var(--sq-ink-4); font-size: 14px; }

/* Footer */
.sqh-foot { margin-top: clamp(80px, 9vw, 120px); border-top: 1px solid var(--sq-line); background: var(--sq-surface); padding: 48px 0 32px; }
.sqh-foot-in { display: flex; align-items: flex-start; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.sqh-foot-brand { display: flex; gap: 12px; align-items: center; }
.sqh-foot-brand img { border-radius: 9px; }
.sqh-foot-brand b { display: block; font-size: 18px; font-weight: 700; letter-spacing: -.02em; }
.sqh-foot-brand span { font-size: 14px; color: var(--sq-ink-3); }
.sqh-foot-cols { display: flex; gap: clamp(32px, 6vw, 80px); flex-wrap: wrap; }
.sqh-foot-cols h4 { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-ink-4); margin-bottom: 12px; }
.sqh-foot-cols a { display: block; padding: 5px 0; font-size: 15px; color: var(--sq-ink-2); }
.sqh-foot-cols a:hover { color: var(--sq-ink); }
.sqh-foot-kofi::before { content: "♥"; margin-right: 6px; color: #e8534f; }
.sqh-copy { display: flex; align-items: center; justify-content: space-between; gap: 12px 24px; flex-wrap: wrap; margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--sq-line); font-size: 13.5px; color: var(--sq-ink-4); }
.sqh-copy a { color: var(--sq-ink-2); font-weight: 600; }
.sqh-copy a:hover { color: var(--sq-ink); }

/* Reveal */
.sqh [data-reveal].rv { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .7s ease var(--d, 0ms), transform .9s var(--ease) var(--d, 0ms); }
.sqh [data-reveal].rv.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .sqh-steam, .sqh-colon { animation: none; } .sqh-crop { transition: none; } }

@media (max-width: 1023px) {
  .sqh-bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-faqwrap, .sqh-final, .sqh-night-in { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 860px) {
  .sqh-kofi { grid-template-columns: auto minmax(0, 1fr); }
  .sqh-kofi .sq-btn { grid-column: 1 / -1; justify-self: start; }
}
@media (max-width: 720px) {
  .sqh-numbers { padding: 52px 0 48px; }
  .sqh-nums { gap: 10px; margin-top: 22px; }
  .sqh-num b { font-size: clamp(38px, 11vw, 64px); letter-spacing: -.05em; }
  .sqh-num small { font-size: .34em; }
  .sqh-num-k { margin-top: 8px; font-size: 16px; }
  .sqh-num-s { font-size: 13px; line-height: 1.35; }
  .sqh-num-foot { margin-top: 26px !important; font-size: 14px; }
  .sqh-bento { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sqh-tile.is-wide { grid-column: auto; }
  .sqh-tile { padding: 22px 20px 0; gap: 18px; }
  .sqh-tile-text, .sqh-tile-dark { padding-bottom: 24px; gap: 0; }
  .sqh-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }
  .sqh-thumb { border-radius: 10px; }
  .sqh-gallery figcaption { margin-top: 8px; font-size: 14px; }
  .sqh-night-back { display: none; }
  .sqh-night-stage { padding: 0; }
  .sqh-night-front { width: 100%; }
  .sqh-cta .sq-btn { flex: 1 1 100%; }
  .sqh-kofi { grid-template-columns: minmax(0, 1fr); }
  .sqh-kofi-cup { width: 56px; height: 56px; border-radius: 16px; } .sqh-kofi-cup svg { width: 40px; height: 40px; }
  .sqh-kofi .sq-btn { width: 100%; }
  .sqh-faq { padding: 4px 20px; }
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import DeviceArt from './DeviceArt.vue'
import BetaButton from './BetaButton.vue'
import { BETA_URL, GITHUB_URL } from './site'

// Every screen is a capture of the next firmware release (the dashboard
// layout), rendered by the panel's own LVGL code in the fixture runner from
// one curated bench: real coffee names, devices connected, one date and time
// (Fri 20 Nov, 07:42). 1024 x 600, Day and Night themes.
const shot = (id: string) => `/screens/${id}.webp`

const theme = ref<'day' | 'night'>('day')

const svg = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const ICON: Record<string, string> = {
  bench: svg('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  gauge: svg('<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13" r="1.2" fill="currentColor"/>'),
  pour: svg('<path d="M5 8h12l-2 11H7z"/><path d="M9 4c-.6.8-.6 1.7 0 2.5M13 4c-.6.8-.6 1.7 0 2.5"/>'),
  journal: svg('<path d="M5 4h11a3 3 0 0 1 3 3v14H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>'),
  bean: svg('<ellipse cx="12" cy="12" rx="6" ry="9" transform="rotate(35 12 12)"/><path d="M8.5 6.5c3.5 3 3 8 7 11"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  lock: svg('<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  phone: svg('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>'),
  shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  usb: svg('<path d="M12 3v14"/><path d="M9 6l3-3 3 3"/><path d="M12 13l-4-2V8M12 15l4-2v-3"/><circle cx="12" cy="19" r="2"/>'),
}

const features = [
  { icon: 'bench', title: 'One tap sets the bench', text: 'Pick a recipe and tap Set the bench. Your machine gets the profile, brew temperature and stop weight; your grinder its preset and speeds. Each device reports back.' },
  { icon: 'gauge', title: 'Numbers you can read from the sink', text: 'Weight, time, pressure and flow fill the screen during a shot, with the extraction drawn live against the recipe\'s targets.' },
  { icon: 'pour', title: 'Guided pour-over and immersion', text: 'Bloom, pour, swirl and press step by step. Your scale fills each step live, and the finished brew is laid over the plan.' },
  { icon: 'journal', title: 'A journal that writes itself', text: 'Every shot and pour is saved with its ratio, time and curve the moment it ends. Rate it with a tap and pull it again.' },
  { icon: 'bean', title: 'Knows every bag', text: 'Roast date, rest window, grams left and the best recipe for each coffee. Home tells you when it is at its peak.' },
  { icon: 'clock', title: 'Calm when you are not brewing', text: 'A large standby clock with the coffee on the bench and the next thing due. One touch wakes it to the right place.' },
]

const stats = [
  { n: '7', u: 'in', label: '1024 × 600 touch panel' },
  { n: '4', u: '', label: 'devices on one bench' },
  { n: '1', u: 'tap', label: 'to set machine and grinder' },
  { n: '0', u: '', label: 'accounts, clouds or subscriptions' },
]

type Step = { id: string; title: string; text: string; alt: string }
type Journey = { id: string; label: string; head: string; steps: Step[] }
const journeys: Journey[] = [
  {
    id: 'espresso', label: 'Espresso', head: 'Wake it, brew, and it remembers.',
    steps: [
      { id: 'home', title: 'Home shows the bench', text: 'The coffee and how fresh it is, the recipe\'s dose, yield, ratio and time, your devices, and one blue button: Start brew.',
        alt: 'Home: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out in 30 s, scale, grinder and machine connected, the last shot rated five stars and 142 g of beans left.' },
      { id: 'dose', title: 'Weigh the dose', text: 'Put the cup on the scale. The dose locks in when it is still, and the grinder is next.',
        alt: 'Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag.' },
      { id: 'shot', title: 'The shot, live', text: 'Cup weight in large numerals, first drip, pressure and flow, with every trace drawn against its target.',
        alt: 'A live shot at 10.7 g of 36.0 g after 14.5 s: 9.0 bar, 2.1 ml/s, first drip at 7.3 s and on pace, with the extraction chart.' },
      { id: 'shot-done', title: 'Rate it and you are done', text: 'Ratio, time, first drip and peak pressure are saved before you sip. Tap the stars, pull it again or keep it as a recipe.',
        alt: 'Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, on time, saved and rated four stars.' },
    ],
  },
  {
    id: 'pour', label: 'Pour-over', head: 'Every pour, against the plan.',
    steps: [
      { id: 'brewers', title: 'Choose the brewer', text: 'V60, Kalita, Chemex, Origami, AeroPress and more, each with its own recipes.',
        alt: 'Choose a brewer for Colombia Pink Bourbon: V60, Kalita Wave, Chemex, Origami, April, Stagg, Melitta, AeroPress, French press and Clever.' },
      { id: 'pour', title: 'Follow each step', text: 'The target water and time for every pour, with your scale filling the step live.',
        alt: 'A guided Better 1-Cup on a V60 at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g, on pace against the plan.' },
      { id: 'pour-done', title: 'See where it drifted', text: 'The brew is laid over the plan, with a note for next time.',
        alt: 'Brew complete in 3:01: 250 g of water at 1:16.7, on time, every pour against the plan, saved and rated five stars.' },
    ],
  },
  {
    id: 'bag', label: 'New bag', head: 'Add a coffee once. It counts down as you brew.',
    steps: [
      { id: 'bag-new', title: 'Add the bag', text: 'Roaster, origin, variety and process, roast level and date, weight and price, on the panel or from your phone.',
        alt: 'The coffee editor for Ethiopia Guji Hambela: name, roaster, origin, variety, process, light roast, roast date, a 250 g bag and its price.' },
      { id: 'beans', title: 'See every bag at a glance', text: 'Each coffee with its day since roast, whether it is resting, at its best or past it, and the grams left.',
        alt: 'The Beans shelf: four coffees with their freshness and grams left, Kenya Gatomboya AA in the hopper.' },
      { id: 'bag', title: 'Watch it rest and peak', text: 'Days since roast against the rest, best and past windows, the grams left and the recipes for this bag.',
        alt: 'Kenya Gatomboya AA on day 12, in its window and best to day 28, with 142 g left of 250 g and its house espresso recipe.' },
    ],
  },
  {
    id: 'dial', label: 'Dial-in', head: 'Compare, adjust, and keep the best.',
    steps: [
      { id: 'compare', title: 'Compare two shots', text: 'Pressure and yield curves side by side, with dose, time, first drip, grind and rating in a table.',
        alt: 'Two House espresso shots compared: pressure and yield curves, and dose, yield, ratio, time, first drip, peak, grind and rating side by side.' },
      { id: 'recipe', title: 'Tune the recipe', text: 'Sweeter or brighter, lighter or stronger: the plan updates before you brew it.',
        alt: 'The 4:6 method for Colombia Pink Bourbon, tuned sweeter: 20.0 g of coffee, 300 g of water at 1:15.0 and 92 °C, with the brew plan.' },
      { id: 'insights', title: 'See what is working', text: 'Brews, ratings and shot times by week, month or year, grind against time, and your best brews.',
        alt: 'Insights for every saved brew: the count, average rating, shot times inside the window, grind against time and the best-rated brews.' },
    ],
  },
  {
    id: 'standby', label: 'Standby', head: 'A clock worth leaving on.',
    steps: [
      { id: 'standby', title: 'The clock', text: 'Large and light, with the coffee in the hopper, the last shot, the machine and the next maintenance.',
        alt: 'The standby clock at 07:42 with the machine ready at 93.0 °C, Kenya Gatomboya AA in the hopper, the last shot and the next maintenance.' },
      { id: 'standby-night', title: 'Night', text: 'The same layout, dark, for the early hours. Day and Night can follow the clock.',
        alt: 'The standby clock in the Night theme.' },
      { id: 'dose', title: 'Wake it with a cup', text: 'A weight on the scale or a grinder start wakes the panel straight into Brew.',
        alt: 'Dose held: 18.0 g locked in on the scale, ready to grind.' },
    ],
  },
]
const jIndex = ref(0)
const sIndex = ref(0)
const journey = computed(() => journeys[jIndex.value])
function pickJourney(i: number) { jIndex.value = i; sIndex.value = 0 }

const devices = [
  { art: 'gaggia', name: 'Gaggiuino', kind: 'Espresso machine', status: 'Supported' },
  { art: 'motto80', name: 'BOOKOO Motto80', kind: 'Grinder', status: 'Supported' },
  { art: 'themis', name: 'BOOKOO Themis', kind: 'Scale', status: 'Supported' },
  { art: 'gaggia', name: 'GaggiMate', kind: 'Espresso machine', status: 'Experimental' },
  { art: 'kettle', name: 'Fellow Stagg EKG', kind: 'Kettle', status: 'Experimental' },
  { art: 'decent', name: 'Decent Espresso', kind: 'Espresso machine', status: 'Coming' },
]
const pill = (s: string) => s === 'Supported' ? 'is-good' : s === 'Experimental' ? 'is-warn' : 'is-grey'

const gallery = [
  { id: 'devices', title: 'Devices', alt: 'Devices: a Themis scale at 82 % battery, a Motto80 idle at 125 µm, a manual kettle at 100 °C and a Gaggiuino ready at 93.0 °C.' },
  { id: 'grinder', title: 'Grinder', alt: 'The Motto80 page: idle at 125 µm, at the recipe, with burr and feeder speeds, lifetime grinds and the last grind.' },
  { id: 'recipes', title: 'Recipes', alt: 'Espresso recipes: House espresso, Long and light and Ristretto, with the targets, shots pulled and average rating of the house espresso.' },
  { id: 'journal', title: 'Journal', alt: 'The journal: the latest Kenya Gatomboya AA shots with dose, yield, ratio, time and rating, and the newest one open with its pressure curve.' },
  { id: 'home-pour', title: 'Home, pour-over', alt: 'Home in pour-over: Colombia Pink Bourbon at its peak, the Better 1-Cup V60 recipe, scale, grinder and kettle, and the last brew rated five stars.' },
  { id: 'bench-simple', title: 'Simple bench', alt: 'The simple bench: Better 1-Cup on a V60 for Colombia Pink Bourbon, with coffee, water, kettle and grind, and Prepare brew.' },
]
const zoom = ref(gallery[0])
const box = ref<HTMLDialogElement | null>(null)
function openBox(g: typeof gallery[number]) { zoom.value = g; box.value?.showModal() }

const trust = [
  { icon: 'lock', title: 'Yours, on your counter', text: 'No account, no cloud, no subscription. Coffees, recipes and the journal stay on the panel or its SD card.' },
  { icon: 'shield', title: 'Updates that keep your data', text: 'Updates arrive over the air, signed, and replace only the app. The previous version stays for rollback.' },
  { icon: 'phone', title: 'Your phone, when you want it', text: 'Open sipquel.local on the same Wi-Fi to see the bench and edit coffees and recipes on a bigger screen.' },
]

const faq = [
  { q: 'What hardware do I need?', a: 'A GUITION JC1060P470C: a 7-inch ESP32-P4 touch panel (1024 × 600) with 16 MB of flash. Add at least one supported scale, grinder or machine.' },
  { q: 'Does it control my machine?', a: 'It prepares your machine and grinder from a recipe and reads them live. Brewing stays in your hands: Sipquel never pulls a shot or heats water on its own.' },
  { q: 'How do I install it?', a: 'On a new panel, use the web installer in Chrome or Edge with a USB-C data cable. A panel already running Sipquel updates itself from Settings → Updates.' },
  { q: 'Do I need a phone or an account?', a: 'No. Sipquel works on its own screen. Your phone is an optional second screen at sipquel.local.' },
]
</script>

<template>
  <div class="sqh">
    <!-- Hero -->
    <section class="sqh-hero">
      <p class="sqh-kicker"><span class="sq-pill is-accent">Beta</span> For the 7-inch ESP32-P4 touch panel</p>
      <h1>From bag to cup<br>without thinking.</h1>
      <p class="sqh-lead">Sipquel turns a 7-inch touchscreen into the dashboard of your coffee bench. It sets up your
        espresso machine and grinder from a recipe, follows every brew live and keeps the journal for you.</p>
      <div class="sqh-cta">
        <a class="sq-btn sq-btn-primary" href="/install">Install on your panel
          <svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <BetaButton />
      </div>

      <div class="sqh-stage">
        <div class="sq-panel">
          <div class="sq-panel-screen">
            <img :src="shot('home')" width="1024" height="600" fetchpriority="high" :class="{ off: theme !== 'day' }" :aria-hidden="theme !== 'day'"
              alt="The Sipquel Home screen: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out in 30 s, scale, grinder and machine connected, the last shot rated five stars and 142 g of beans left.">
            <img :src="shot('home-night')" width="1024" height="600" loading="lazy" :class="{ off: theme !== 'night' }" :aria-hidden="theme !== 'night'"
              alt="The same Home screen in the Night theme.">
          </div>
        </div>
        <div class="sqh-theme">
          <div class="sq-seg" role="group" aria-label="Panel theme">
            <button type="button" :aria-pressed="theme === 'day'" @click="theme = 'day'">Day</button>
            <button type="button" :aria-pressed="theme === 'night'" @click="theme = 'night'">Night</button>
          </div>
          <span>Captured from the next release, rendered by the panel’s own code.</span>
        </div>
      </div>
    </section>

    <!-- Numbers -->
    <section class="sqh-wrap">
      <div class="sqh-stats">
        <div v-for="s in stats" :key="s.label"><b>{{ s.n }}<small v-if="s.u">{{ s.u }}</small></b><span>{{ s.label }}</span></div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <h2>Everything on the bench, on one screen.</h2>
        <p>One glance, one decision. Each screen has one job and one obvious next step.</p>
      </header>
      <div class="sqh-features">
        <article v-for="f in features" :key="f.title" class="sqh-card">
          <span class="sqh-ico" v-html="ICON[f.icon]" />
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </article>
      </div>
    </section>

    <!-- Journeys -->
    <section id="journeys" class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <h2>Five journeys, done well.</h2>
        <p>From the first coffee of the morning to the clock on the counter at night.</p>
      </header>
      <div class="sq-seg sqh-jtabs" role="tablist" aria-label="Journeys">
        <button v-for="(j, i) in journeys" :key="j.id" type="button" role="tab" :aria-selected="jIndex === i"
          :aria-controls="'journey-panel'" @click="pickJourney(i)">{{ j.label }}</button>
      </div>
      <div id="journey-panel" class="sqh-journey" role="tabpanel" :aria-label="journey.label">
        <div class="sqh-journey-shot">
          <div class="sq-panel">
            <div class="sq-panel-screen">
              <template v-for="j in journeys" :key="j.id">
                <img v-for="(s, k) in j.steps" :key="j.id + s.id" :src="shot(s.id)" width="1024" height="600" loading="lazy" :alt="s.alt"
                  :class="{ off: journey.id !== j.id || sIndex !== k }" :aria-hidden="journey.id !== j.id || sIndex !== k">
              </template>
            </div>
          </div>
        </div>
        <div class="sqh-journey-copy">
          <h3>{{ journey.head }}</h3>
          <ol class="sqh-steps">
            <li v-for="(s, k) in journey.steps" :key="journey.id + s.id">
              <button type="button" :class="{ on: sIndex === k }" :aria-current="sIndex === k ? 'step' : undefined" @click="sIndex = k">
                <span class="sqh-step-n">{{ k + 1 }}</span>
                <span><b>{{ s.title }}</b><span>{{ s.text }}</span></span>
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- Devices -->
    <section id="devices" class="sqh-wrap sqh-section">
      <header class="sqh-head sqh-head-row">
        <div>
          <h2>Works with the gear you own.</h2>
          <p>Over Bluetooth and Wi-Fi. From version 0.4.69, twelve Bluetooth scale families too.</p>
        </div>
        <a class="sqh-link" href="/guide/devices">All supported devices <span aria-hidden="true">→</span></a>
      </header>
      <div class="sqh-devices">
        <article v-for="d in devices" :key="d.name" class="sqh-card sqh-device">
          <DeviceArt :name="d.art" />
          <div>
            <span class="sq-pill" :class="pill(d.status)">{{ d.status }}</span>
            <h3>{{ d.name }}</h3>
            <p>{{ d.kind }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Gallery -->
    <section class="sqh-wrap sqh-section">
      <header class="sqh-head">
        <h2>Every screen, one layout.</h2>
        <p>The same dock, the same cards and the same type on every page. Tap a screen to see it full size.</p>
      </header>
      <div class="sqh-gallery">
        <figure v-for="g in gallery" :key="g.id">
          <button type="button" class="sqh-thumb" :aria-label="'Enlarge the ' + g.title + ' screen'" @click="openBox(g)">
            <img :src="shot(g.id)" width="1024" height="600" loading="lazy" :alt="g.alt">
          </button>
          <figcaption>{{ g.title }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- Trust -->
    <section class="sqh-wrap sqh-section">
      <div class="sqh-trust">
        <article v-for="t in trust" :key="t.title">
          <span class="sqh-ico" v-html="ICON[t.icon]" />
          <h3>{{ t.title }}</h3>
          <p>{{ t.text }}</p>
        </article>
      </div>
    </section>

    <!-- FAQ -->
    <section class="sqh-wrap sqh-section sqh-faqwrap">
      <header class="sqh-head">
        <h2>Good to know.</h2>
        <p>More in the <a href="/guide/faq">full FAQ</a>, or ask on Discord.</p>
      </header>
      <div class="sqh-faq">
        <details v-for="(f, i) in faq" :key="f.q" :open="i === 0">
          <summary>{{ f.q }}<span class="sqh-x" aria-hidden="true" /></summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </section>

    <!-- Install -->
    <section id="install" class="sqh-wrap sqh-section">
      <div class="sqh-final">
        <div class="sqh-final-copy">
          <h2>Get it on your bench.</h2>
          <p>Install Sipquel on a new panel from your browser in a few minutes. After that, updates arrive over the air.</p>
          <div class="sqh-cta sqh-cta-left">
            <a class="sq-btn sq-btn-primary" href="/install">Open the web installer
              <svg class="sq-btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            <BetaButton />
          </div>
        </div>
        <ol class="sqh-final-steps">
          <li><span>1</span><div><b>Get the panel</b>GUITION JC1060P470C, 7-inch ESP32-P4.</div></li>
          <li><span>2</span><div><b>Install in the browser</b>Chrome or Edge on a computer, and a USB-C data cable.</div></li>
          <li><span>3</span><div><b>Pair your gear</b>Join Wi-Fi, then add your scale, grinder and machine.</div></li>
        </ol>
      </div>
    </section>

    <dialog ref="box" class="sqh-box" :aria-label="zoom.title" @click="box?.close()">
      <div class="sq-panel"><div class="sq-panel-screen"><img :src="shot(zoom.id)" width="1024" height="600" :alt="zoom.alt"></div></div>
      <p>{{ zoom.title }}<span>Click anywhere to close</span></p>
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
          </div>
        </nav>
      </div>
      <div class="sqh-wrap"><p class="sqh-copy">© {{ new Date().getFullYear() }} Sipquel. Made for people who weigh their beans.</p></div>
    </footer>
  </div>
</template>

<style>
.sqh { --pad: clamp(20px, 5vw, 56px); color: var(--sq-ink); font-family: var(--sq-font); overflow-x: clip; }
.sqh h1, .sqh h2, .sqh h3, .sqh h4, .sqh p { margin: 0; padding: 0; border: 0; }
.sqh a { text-decoration: none; }
.sqh img { max-width: 100%; }
.sqh-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--pad); }
.sqh-section { margin-top: clamp(80px, 10vw, 128px); }

/* Hero */
.sqh-hero { max-width: 1200px; margin: 0 auto; padding: clamp(48px, 8vw, 96px) var(--pad) 0; text-align: center; }
.sqh-kicker { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; color: var(--sq-ink-3); font-weight: 500; }
.sqh-hero h1 { margin-top: 22px; font-size: clamp(42px, 7.2vw, 88px); line-height: 1.02; font-weight: 600; letter-spacing: -.045em; color: var(--sq-ink); }
.sqh-lead { max-width: 640px; margin: 24px auto 0 !important; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.55; color: var(--sq-ink-3); }
.sqh-cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 34px; }
.sqh-cta-left { justify-content: flex-start; }
.sqh-stage { max-width: 1040px; margin: clamp(48px, 7vw, 80px) auto 0; }
.sqh-theme { display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap; margin-top: 28px; font-size: 14px; color: var(--sq-ink-4); }

/* Numbers */
.sqh-stats { margin-top: clamp(64px, 8vw, 96px); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); background: var(--sq-surface); border-radius: var(--sq-r); box-shadow: var(--sq-shadow); }
.sqh-stats > div { padding: 28px 28px 26px; display: flex; flex-direction: column; gap: 6px; }
.sqh-stats > div + div { border-left: 1px solid var(--sq-line); }
.sqh-stats b { font-size: clamp(40px, 4.4vw, 56px); font-weight: 300; letter-spacing: -.03em; line-height: 1; color: var(--sq-ink); }
.sqh-stats small { margin-left: 4px; font-size: 18px; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
.sqh-stats span { font-size: 15px; color: var(--sq-ink-3); line-height: 1.4; }

/* Section headers */
.sqh-head { max-width: 840px; margin-bottom: 36px; }
.sqh-head h2 { font-size: clamp(30px, 3.6vw, 44px); line-height: 1.1; font-weight: 600; letter-spacing: -.035em; color: var(--sq-ink); }
.sqh-head p { margin-top: 12px !important; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-head a, .sqh-link { color: var(--sq-accent-ink); font-weight: 600; }
.sqh-head a:hover, .sqh-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.sqh-head-row { max-width: none; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px 32px; flex-wrap: wrap; }
.sqh-head-row > div { max-width: 720px; }
.sqh-link { font-size: 16px; white-space: nowrap; }

/* Cards */
.sqh-card { background: var(--sq-surface); border-radius: var(--sq-r); box-shadow: var(--sq-shadow); }
.sqh-features { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-features .sqh-card { padding: 28px 28px 30px; }
.sqh-ico { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--sq-surface-2); color: var(--sq-ink); }
.sqh-ico svg { width: 22px; height: 22px; }
.sqh-card h3, .sqh-trust h3 { margin-top: 20px; font-size: 19px; line-height: 1.3; font-weight: 600; letter-spacing: -.015em; color: var(--sq-ink); }
.sqh-card p, .sqh-trust p { margin-top: 8px !important; font-size: 15.5px; line-height: 1.6; color: var(--sq-ink-3); }

/* Journeys */
.sqh-jtabs { margin-bottom: 28px; }
.sqh-journey { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: center; }
.sqh-journey-copy h3 { font-size: clamp(22px, 2.2vw, 26px); line-height: 1.25; font-weight: 600; letter-spacing: -.02em; margin-bottom: 18px; }
.sqh-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.sqh-steps li { margin: 0; }
.sqh-steps button { width: 100%; display: flex; gap: 14px; align-items: flex-start; padding: 16px 18px; border: 0; border-radius: 14px; background: transparent; text-align: left; font: inherit; color: inherit; cursor: pointer; transition: background .2s ease, box-shadow .2s ease; }
.sqh-steps button:hover { background: var(--sq-surface); }
.sqh-steps button.on { background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.sqh-step-n { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--sq-surface-3); color: var(--sq-ink-2); font-size: 14px; font-weight: 600; }
.sqh-steps button.on .sqh-step-n { background: var(--sq-accent-soft); color: var(--sq-accent-ink); }
.sqh-steps b { display: block; font-size: 16.5px; font-weight: 600; color: var(--sq-ink); line-height: 1.35; }
.sqh-steps b + span { display: block; margin-top: 4px; font-size: 15px; line-height: 1.55; color: var(--sq-ink-3); }

/* Devices */
.sqh-devices { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sqh-device { display: flex; align-items: center; gap: 20px; padding: 20px 22px; min-width: 0; }
.sqh-device > div { min-width: 0; }
.sqh-device .sq-art { flex: none; width: 112px; aspect-ratio: 280 / 200; }
.sqh-device h3 { margin-top: 10px; font-size: 17px; }
.sqh-device p { margin-top: 2px !important; font-size: 14.5px; }

/* Gallery */
.sqh-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 20px; }
.sqh-gallery figure { margin: 0; }
.sqh-thumb { display: block; width: 100%; padding: 1.7%; border: 0; border-radius: 14px; background: #0f1013; cursor: zoom-in; box-shadow: var(--sq-shadow); transition: transform .25s ease, box-shadow .25s ease; }
.sqh-thumb:hover { transform: translateY(-2px); box-shadow: var(--sq-shadow-lift); }
.sqh-thumb img { display: block; width: 100%; height: auto; border-radius: 4px; }
.sqh-gallery figcaption { margin-top: 12px; font-size: 15px; font-weight: 600; color: var(--sq-ink); }

/* Trust */
.sqh-trust { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: var(--sq-surface); border-radius: var(--sq-r); box-shadow: var(--sq-shadow); }
.sqh-trust article { padding: 32px 30px; }
.sqh-trust article + article { border-left: 1px solid var(--sq-line); }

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

/* Final call to action */
.sqh-final { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 40px; align-items: center; padding: clamp(32px, 5vw, 56px); background: var(--sq-surface); border-radius: 20px; box-shadow: var(--sq-shadow); }
.sqh-final h2 { font-size: clamp(32px, 4vw, 48px); line-height: 1.05; font-weight: 600; letter-spacing: -.04em; }
.sqh-final-copy > p { margin-top: 14px !important; max-width: 480px; font-size: 17px; line-height: 1.55; color: var(--sq-ink-3); }
.sqh-final-copy .sqh-cta { margin-top: 28px; }
.sqh-final-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sqh-final-steps li { display: flex; gap: 14px; align-items: flex-start; margin: 0; padding: 16px 18px; border-radius: 14px; background: var(--sq-bg); }
.sqh-final-steps li > span { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--sq-surface); color: var(--sq-ink); font-size: 14px; font-weight: 600; box-shadow: 0 1px 2px rgba(16, 24, 40, .08); }
.sqh-final-steps b { display: block; font-size: 16px; font-weight: 600; color: var(--sq-ink); }
.sqh-final-steps div { font-size: 15px; line-height: 1.5; color: var(--sq-ink-3); }

/* Enlarged screen */
.sqh-box { position: fixed; inset: 0; margin: auto; width: min(1120px, 94vw); height: fit-content; max-width: none; max-height: 100vh; padding: 0; border: 0; background: transparent; overflow: visible; cursor: zoom-out; }
.sqh-box::backdrop { background: rgba(246, 246, 247, .9); backdrop-filter: blur(8px); }
.sqh-box p { display: flex; justify-content: space-between; gap: 16px; margin-top: 14px; font-size: 16px; font-weight: 600; color: var(--sq-ink); }
.sqh-box p span { font-weight: 400; color: var(--sq-ink-4); font-size: 14px; }

/* Footer */
.sqh-foot { margin-top: clamp(80px, 10vw, 120px); border-top: 1px solid var(--sq-line); background: var(--sq-surface); padding: 48px 0 32px; }
.sqh-foot-in { display: flex; align-items: flex-start; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.sqh-foot-brand { display: flex; gap: 12px; align-items: center; }
.sqh-foot-brand img { border-radius: 9px; }
.sqh-foot-brand b { display: block; font-size: 18px; font-weight: 700; letter-spacing: -.02em; }
.sqh-foot-brand span { font-size: 14px; color: var(--sq-ink-3); }
.sqh-foot-cols { display: flex; gap: clamp(32px, 6vw, 80px); flex-wrap: wrap; }
.sqh-foot-cols h4 { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-ink-4); margin-bottom: 12px; }
.sqh-foot-cols a { display: block; padding: 5px 0; font-size: 15px; color: var(--sq-ink-2); }
.sqh-foot-cols a:hover { color: var(--sq-ink); }
.sqh-copy { margin-top: 40px !important; padding-top: 24px !important; border-top: 1px solid var(--sq-line) !important; font-size: 13.5px; color: var(--sq-ink-4); }

@media (max-width: 1023px) {
  .sqh-features, .sqh-devices { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-journey { grid-template-columns: minmax(0, 1fr); }
  .sqh-faqwrap, .sqh-final { grid-template-columns: minmax(0, 1fr); }
  .sqh-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sqh-stats > div:nth-child(3) { border-left: 0; }
  .sqh-stats > div:nth-child(n + 3) { border-top: 1px solid var(--sq-line); }
}
@media (max-width: 720px) {
  .sqh-features, .sqh-devices, .sqh-trust { grid-template-columns: minmax(0, 1fr); }
  .sqh-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }
  .sqh-thumb { border-radius: 10px; }
  .sqh-gallery figcaption { margin-top: 8px; font-size: 14px; }
  .sqh-features { gap: 12px; }
  .sqh-features .sqh-card { display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 16px; align-items: center; }
  .sqh-features .sqh-card h3 { margin-top: 0; }
  .sqh-features .sqh-card p { grid-column: 1 / -1; margin-top: 12px !important; }
  .sqh-devices { gap: 10px; }
  .sqh-device { padding: 16px 18px; gap: 16px; }
  .sqh-trust article + article { border-left: 0; border-top: 1px solid var(--sq-line); }
  .sqh-hero { text-align: left; }
  .sqh-lead { margin-left: 0 !important; }
  .sqh-cta { justify-content: flex-start; }
  .sqh-cta .sq-btn { flex: 1 1 100%; }
  .sqh-theme { justify-content: flex-start; }
  .sqh-stats > div { padding: 22px 20px; }
  .sqh-features .sqh-card { padding: 24px 22px 26px; }
  .sqh-trust article { padding: 26px 22px; }
  .sqh-faq { padding: 4px 20px; }
  .sqh-device .sq-art { width: 84px; }
  .sqh-jtabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; border-radius: 18px; overflow: visible; }
  .sqh-jtabs button { width: 100%; padding: 0 10px; }
  .sqh-jtabs button:first-child { grid-column: 1 / -1; }
}
</style>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Panel from './Panel.vue'
// First-run setup on the panel, screen by screen: real Night captures of the
// current firmware (src/ui/ui_onboard.cpp), one glass Panel per step in a
// horizontal row that snaps. A rail of numbered steps above it mirrors the
// panel's own step strip: a step or the arrow keys move the row, and phones
// can swipe it. When the section is in view the row advances once through
// to Ready, a line filling towards the next step while it waits; hover,
// focus, a tap, a swipe or the pause button stop it. Under
// prefers-reduced-motion it never moves on its own and has no play button.
//
// crop: on phones each step shows the panel's left column, its title, what
// the step is for and the choice it makes (the panel's own step strip is left
// out, so the page's rail is the only one). How you brew and Ready show their
// tiles and list instead. Every crop is 408 by 464 or the same shape, ends
// in the gap between columns or past the last word of each row, and is about
// 400 source pixels wide so a phone shows the text at under 2.5 times its
// pixels. Each caption names what its crop shows; tapping opens the whole
// screen, as everywhere else on the site.
//
// The nine captures come from one fixture run of the current firmware: a
// fresh panel set up in order with every step done, joined to one network,
// with the scale, grinder and machine answering.
const LEFT = '0,120,408,464'
// The right column, the same shape as LEFT: the tiles and the list end
// before x 836, the radio buttons and empty card after it are left out.
const RIGHT = '416,24,420,478'
const steps = [
  { mark: '', label: 'Start', src: '/screens/setup-start.webp', crop: LEFT,
    alt: 'First-run setup, welcome: Let’s set up your bench. Seven short steps, about five minutes; any step can wait. The seven steps are listed with what each sets, with Skip setup and Start.',
    caption: 'Seven short steps, about five minutes, and any of them can wait. Coffees, recipes and the journal stay on the panel.' },
  { mark: '1', label: 'Panel', src: '/screens/setup-panel.webp', crop: LEFT,
    alt: 'Step 1 of 7, the panel: Does the panel look right? Look set to Night, brightness 100 %, and a screen check with nine grey steps, four colour swatches, a round ring and a 1 px grid, headed Rev 2. A note says this firmware is built for GUITION 7 inch Rev 2 (board p4_7inch_rev2) and that other revisions have their own builds at sipquel.com/install.',
    caption: 'Night, Day or Automatic and the brightness, then a check of the screen itself: nine grey steps, true colours and a round ring.' },
  { mark: '2', label: 'Wi-Fi', src: '/screens/setup-wifi.webp', crop: LEFT,
    alt: 'Step 2 of 7, Wi-Fi: Join your Wi-Fi. Connected and saved to the network Kitchen at 192.168.1.42; 2.4 GHz only, with Scan again, Use sipquel offline and Next.',
    caption: 'Gaggiuino control, the time from the network and the journal at sipquel.local all come through Wi-Fi.' },
  { mark: '3', label: 'Time zone', src: '/screens/setup-time.webp', crop: LEFT,
    alt: 'Step 3 of 7, time zone: Which time zone? New York, 08:01, 3 Nov 2026, set from the network at 07:59. Cities in the Americas are listed with their UTC offset and local time; 24 h clock and day-first dates are chosen.',
    caption: 'A city whose local time matches yours sets the zone; the time itself comes from the network. The 12 or 24 hour clock and the date order are chosen here too.' },
  { mark: '4', label: 'Scale', src: '/screens/setup-scale.webp', crop: LEFT,
    alt: 'Step 4 of 7, the scale: Pair the scale. A BooKoo Themis connected to this panel, live weight 0.0 g on the pan, with Tare and Connection settings.',
    caption: 'Connect a Bluetooth scale to this panel for weighed doses and guided pours, or leave it connected to Gaggiuino.' },
  { mark: '5', label: 'Grinder', src: '/screens/setup-grinder.webp', crop: LEFT,
    alt: 'Step 5 of 7, the grinder: Pair the grinder. A BooKoo Motto80 connected, reporting a setting of 620 µm.',
    caption: 'The grind setting comes from the grinder and is saved with each brew. You still turn the collar by hand.' },
  { mark: '6', label: 'Machine', src: '/screens/setup-machine.webp', crop: LEFT,
    alt: 'Step 6 of 7, the machine: Add your machine. The machine at gaggiuino.local is connected and reporting a boiler temperature of 93.1 °C, with Machine choices.',
    caption: 'Once the machine on the Wi-Fi answers, it reports its temperature and shot curves here. Machine choices lists Gaggiuino, and GaggiMate as experimental. Brewing still works without one.' },
  { mark: '7', label: 'How you brew', src: '/screens/setup-brew.webp', crop: RIGHT,
    alt: 'Step 7 of 7, how you brew: Espresso, Pour-over, Immersion or Choose on Home, with Espresso selected. Each tile lists the devices it uses.',
    caption: 'Sets the brew Home opens with: espresso, pour-over, immersion, or a choice on Home each time. Espresso needs a machine.' },
  { mark: '', label: 'Ready', src: '/screens/setup-ready.webp', crop: RIGHT,
    alt: 'Your bench is ready. Every step is ticked with what it saved: Night at 100 %, Kitchen, New York, the scale connected, the grinder at 620 µm, gaggiuino.local and Espresso; the first coffee is not added yet. Beside it a QR code for http://sipquel.local/, Add a coffee first and Start brewing.',
    caption: 'Each step with what it saved; a step that waited has Do it now here. Beside the list, a QR code opens the journal on a phone.' },
]
const last = steps.length - 1
const counted = steps.filter((s) => s.mark).length

const idx = ref(0)
const playing = ref(false)   // the one automatic pass, until something stops it
const held = ref(false)      // hover or focus inside
const seen = ref(false)      // the section is on screen
const reduced = ref(false)
const root = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const tabs = ref<HTMLButtonElement[]>([])

let steering = false   // the row is moving because of go(), not a swipe
let gliding = false    // ... and smoothly
let width = 0          // the row's width when the ResizeObserver last saw it
let settle: number | undefined
let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null

function slideLeft(i: number) {
  const s = track.value?.children[i] as HTMLElement | undefined
  return s ? s.offsetLeft - (track.value!.children[0] as HTMLElement).offsetLeft : 0
}
function go(i: number, smooth = true) {
  i = Math.max(0, Math.min(last, i))
  const t = track.value
  const from = idx.value
  idx.value = i
  if (!t) return
  const glide = smooth && !reduced.value
  steering = true
  gliding = glide
  // The row's own scrollend clears this once it lands; the timeout is only a
  // fallback, long enough for a smooth scroll across the whole row.
  clearTimeout(settle)
  settle = window.setTimeout(() => { steering = false }, glide ? 400 + 150 * Math.abs(i - from) : 60)
  t.scrollTo({ left: slideLeft(i), behavior: glide ? 'smooth' : 'auto' })
}
function onScrollEnd() {
  // Only a smooth glide ends here. An instant jump (a resize, reduced motion)
  // keeps its short timeout, which also covers the browser re-snapping the
  // row after a resize.
  if (!steering || !gliding) return
  // A scrollend from a scroll that was already running is ignored until the
  // row is at the chosen slide.
  if (Math.abs((track.value?.scrollLeft ?? 0) - slideLeft(idx.value)) > 2) return
  clearTimeout(settle)
  steering = false
}
// A person chose: the automatic pass ends there.
function pick(i: number) { playing.value = false; go(i) }
function onKey(e: KeyboardEvent) {
  const to = e.key === 'ArrowRight' ? idx.value + 1
    : e.key === 'ArrowLeft' ? idx.value - 1
    : e.key === 'Home' ? 0 : e.key === 'End' ? last : null
  if (to === null) return
  e.preventDefault()
  pick(to)
  tabs.value[Math.max(0, Math.min(last, to))]?.focus()
}
function onScroll() {
  if (steering) return
  const t = track.value
  if (!t) return
  // A resize makes the browser re-snap the row, often to another slide,
  // before the ResizeObserver runs; that is not a swipe, and the observer
  // then puts the row back on the chosen step.
  if (ro && t.clientWidth !== width) return
  let best = 0, d = Infinity
  for (let i = 0; i <= last; i++) {
    const x = Math.abs(slideLeft(i) - t.scrollLeft)
    if (x < d) { d = x; best = i }
  }
  if (best !== idx.value) { playing.value = false; idx.value = best }
}
// The filling line ends: move on, and rest on Ready.
function advance() {
  if (!playing.value) return
  if (idx.value >= last - 1) playing.value = false
  go(idx.value + 1)
}
function toggle() {
  if (playing.value) { playing.value = false; return }
  if (idx.value >= last) go(0)
  playing.value = true
}
function onFocusOut(e: FocusEvent) {
  if (!root.value?.contains(e.relatedTarget as Node)) held.value = false
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  width = track.value!.clientWidth
  playing.value = !reduced.value
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((es) => { seen.value = es[0].isIntersecting }, { threshold: 0.5 })
    io.observe(track.value!)
  } else seen.value = true
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => { width = track.value!.clientWidth; go(idx.value, false) })
    ro.observe(track.value!)
  }
})
onBeforeUnmount(() => { io?.disconnect(); ro?.disconnect(); clearTimeout(settle) })
</script>

<template>
  <section ref="root" class="sq-steps" :class="{ 'is-playing': playing, 'is-running': playing && seen && !held }" aria-roledescription="carousel" aria-label="First-run setup on the panel, screen by screen"
    @mouseenter="held = true" @mouseleave="held = false" @focusin="held = true" @focusout="onFocusOut">
    <div class="sq-steps-bar">
      <div class="sq-steps-rail" role="tablist" aria-label="Setup steps" @keydown="onKey">
        <template v-for="(s, i) in steps" :key="s.src">
          <button :ref="(el) => { if (el) tabs[i] = el as HTMLButtonElement }" type="button" role="tab" class="sq-steps-tab"
            :class="{ 'is-on': i === idx, 'is-done': i < idx }" :id="`sq-step-tab-${i}`" :aria-selected="i === idx" :aria-controls="`sq-step-${i}`"
            :tabindex="i === idx ? 0 : -1" @click="pick(i)">
            <span class="sq-steps-dot" aria-hidden="true">
              <svg v-if="i === last" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              <svg v-else-if="!s.mark" viewBox="0 0 24 24"><path d="M9 6.5l6 5.5-6 5.5" /></svg>
              <template v-else>{{ s.mark }}</template>
            </span>
            <span class="sq-steps-name">{{ s.label }}</span>
          </button>
          <span v-if="i < last" class="sq-steps-seg" :class="{ 'is-done': i < idx }" aria-hidden="true">
            <i v-if="i === idx" :key="`f${idx}`" @animationend="advance" />
          </span>
        </template>
      </div>
      <button v-if="!reduced" type="button" class="sq-steps-play" :aria-label="playing ? 'Pause the steps' : 'Play the steps'" :title="playing ? 'Pause' : 'Play'" @click="toggle">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="playing" d="M8.5 6v12M15.5 6v12" /><path v-else d="M8 5.5v13l10.5-6.5z" /></svg>
      </button>
    </div>
    <!-- Phones: the dots are too close for the filling line, so the step is
         named here, with a full-width line that fills while the row waits. -->
    <div class="sq-steps-now" aria-hidden="true">
      <span>{{ steps[idx].mark ? `${steps[idx].mark} of ${counted} · ${steps[idx].label}` : steps[idx].label }}</span>
      <span class="sq-steps-meter"><i v-if="playing" :key="`m${idx}`" @animationend="advance" /></span>
    </div>
    <div ref="track" class="sq-steps-track" tabindex="-1" @scroll.passive="onScroll" @scrollend="onScrollEnd">
      <div v-for="(s, i) in steps" :key="s.src" :id="`sq-step-${i}`" class="sq-steps-slide" role="tabpanel"
        :aria-labelledby="`sq-step-tab-${i}`" :inert="i !== idx || undefined">
        <Panel :src="s.src" :alt="s.alt" :caption="s.caption" :crop="s.crop" />
      </div>
    </div>
  </section>
</template>

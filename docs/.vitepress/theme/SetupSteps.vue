<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Panel from './Panel.vue'
// First-run setup on the panel, screen by screen: real Night captures of the
// current firmware (src/ui/ui_onboard.cpp), one glass Panel per step in a
// horizontal row that snaps. A rail of numbered steps above it mirrors the
// panel's own step strip: a step or the arrow keys move the row, and phones
// can swipe it. When the section is in view the row advances once through
// to Ready, a line filling towards the next step while it waits; hover,
// focus, a tap, a swipe or the pause button stop it, and it never moves on
// its own under prefers-reduced-motion.
//
// crop: the left column of the setup screen (the step strip, the title and
// what the step is for), so a phone shows it readable; tapping opens the
// whole screen, as everywhere else on the site.
const CROP = '0,12,392,400'
const steps = [
  { mark: '', label: 'Start', src: '/screens/setup-start.webp',
    alt: 'First-run setup, welcome: Let’s set up your bench. Seven short steps, about five minutes; any step can wait. The seven steps are listed with what each sets, with Skip setup and Start.',
    caption: 'The seven steps, in order. Any of them can wait; Skip setup leaves them all for Settings.' },
  { mark: '1', label: 'Panel', src: '/screens/setup-panel.webp',
    alt: 'Step 1 of 7, the panel: Does the panel look right? Look set to Night, brightness 100 %, and a screen check with nine grey steps, four colour swatches, a round ring and a 1 px grid. Variant 1 of 2, with Try the other one.',
    caption: 'Night, Day or Automatic, the brightness and a screen check. If it looks wrong, Try the other one restarts on the other display variant.' },
  { mark: '2', label: 'Wi-Fi', src: '/screens/setup-wifi.webp',
    alt: 'Step 2 of 7, Wi-Fi: Join your Wi-Fi. Connected and saved to a network; 2.4 GHz only, with Scan again, Use sipquel offline and Next.',
    caption: 'Joins a 2.4 GHz network for machine control, network time and the journal at sipquel.local. Use sipquel offline skips it.' },
  { mark: '3', label: 'Time zone', src: '/screens/setup-time.webp',
    alt: 'Step 3 of 7, time zone: Which time zone? Havana, 08:00, 3 Nov 2026. Cities in the Americas are listed with their UTC offset and local time; 24 h clock and day-first dates are chosen.',
    caption: 'A city by region or by search sets the zone; the 12 or 24 hour clock and the date order are chosen here too.' },
  { mark: '4', label: 'Scale', src: '/screens/setup-scale.webp',
    alt: 'Step 4 of 7, the scale: Pair the scale. A BooKoo Themis connected to this panel, live weight 0.0 g on the pan, with Tare and Connection settings.',
    caption: 'Pairs a Bluetooth scale with this panel for weighed doses and guided pours, or leaves it connected to Gaggiuino.' },
  { mark: '5', label: 'Grinder', src: '/screens/setup-grinder.webp',
    alt: 'Step 5 of 7, the grinder: Pair the grinder. A BooKoo Motto80 connected, waiting for a reading of its setting.',
    caption: 'Pairs a grinder that reports its setting, which is saved with each brew. You still turn the collar by hand.' },
  { mark: '6', label: 'Machine', src: '/screens/setup-machine.webp',
    alt: 'Step 6 of 7, the machine: Add your machine. It looks for gaggiuino.local on the Wi-Fi and has not reached it yet; Machine choices opens the list of models.',
    caption: 'Machine choices lists the models: Gaggiuino, and GaggiMate as experimental. Brewing still works without a machine.' },
  { mark: '7', label: 'How you brew', src: '/screens/setup-brew.webp',
    alt: 'Step 7 of 7, how you brew: Espresso, Pour-over, Immersion or Choose on Home, with Choose on Home selected.',
    caption: 'Sets the brew Home opens with: espresso, pour-over, immersion, or a choice on Home each time. Espresso needs a machine.' },
  { mark: '', label: 'Ready', src: '/screens/setup-ready.webp',
    alt: 'Ready when you are: 4 steps are waiting. Each step is listed with its state and Do it now for the ones that waited, beside a QR code for http://sipquel.local/, Add a coffee first and Start brewing.',
    caption: 'What is done and what waited, with Do it now for each, and a QR code for the journal on a phone.' },
]
const last = steps.length - 1

const idx = ref(0)
const playing = ref(false)   // the one automatic pass, until something stops it
const held = ref(false)      // hover or focus inside
const seen = ref(false)      // the section is on screen
const reduced = ref(false)
const root = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const tabs = ref<HTMLButtonElement[]>([])

let steering = false   // the row is moving because of go(), not a swipe
let settle: number | undefined
let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null

function slideLeft(i: number) {
  const s = track.value?.children[i] as HTMLElement | undefined
  return s ? s.offsetLeft - (track.value!.children[0] as HTMLElement).offsetLeft : 0
}
function go(i: number, smooth = true) {
  i = Math.max(0, Math.min(last, i))
  idx.value = i
  const t = track.value
  if (!t) return
  steering = true
  clearTimeout(settle)
  settle = window.setTimeout(() => { steering = false }, smooth && !reduced.value ? 700 : 60)
  t.scrollTo({ left: slideLeft(i), behavior: smooth && !reduced.value ? 'smooth' : 'auto' })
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
  playing.value = !reduced.value
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((es) => { seen.value = es[0].isIntersecting }, { threshold: 0.5 })
    io.observe(track.value!)
  } else seen.value = true
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => go(idx.value, false))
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
      <button type="button" class="sq-steps-play" :aria-label="playing ? 'Pause the steps' : 'Play the steps'" :title="playing ? 'Pause' : 'Play'" @click="toggle">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="playing" d="M8.5 6v12M15.5 6v12" /><path v-else d="M8 5.5v13l10.5-6.5z" /></svg>
      </button>
    </div>
    <div ref="track" class="sq-steps-track" @scroll.passive="onScroll">
      <div v-for="(s, i) in steps" :key="s.src" :id="`sq-step-${i}`" class="sq-steps-slide" role="tabpanel"
        :aria-labelledby="`sq-step-tab-${i}`" :inert="i !== idx || undefined">
        <Panel :src="s.src" :alt="s.alt" :caption="s.caption" :crop="CROP" />
      </div>
    </div>
  </section>
</template>

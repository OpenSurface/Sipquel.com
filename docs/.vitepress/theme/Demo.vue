<script setup lang="ts">
// The web companion demo: the page a panel serves at sipquel.local, as the
// firmware ships it, in a frame on sample data (docs/public/demo/app/, built
// by the firmware repository's tools/make_web_demo.py at each release). The
// frame only runs inside this page; opened on its own it comes back here.
// The "Demo: sample data, no panel connected" strip heads the frame and stays
// on screen (sticky) for as long as any of the frame is. There is no sandbox
// attribute: the frame is this site's own page, so allow-scripts with
// allow-same-origin would isolate nothing; its Content-Security-Policy
// (connect-src 'self') and fetch stand-in keep it off the network.
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

declare const __SQ_DEMO__: { version: string, label: string } | null | undefined
const DEMO = typeof __SQ_DEMO__ !== 'undefined' ? __SQ_DEMO__ : null

const SCENARIOS = [
  { id: 'bench', t: 'Bench', open: '' },
  { id: 'shot', t: 'Espresso shot', open: 'brew' },
  { id: 'pour', t: 'Pour-over', open: 'brew' },
  { id: 'new', t: 'New panel', open: '' },
]
// Pages a link may open (/demo/?open=insights), as the companion names them.
const PAGES = ['home', 'brew', 'journal', 'insights', 'coffees', 'recipes', 'recipes/espresso', 'recipes/pour',
  'recipes/community', 'baskets', 'devices', 'devices/grinder', 'settings', 'update']

const scenario = ref('bench')
const open = ref('')
const phone = ref(false)
const loads = ref(0)
const stage = ref<HTMLElement | null>(null)
const height = ref(0)
const src = computed(() => `/demo/app/index.html?s=${scenario.value}` + (open.value ? `#/${open.value}` : ''))

function choose(id: string) {
  const s = SCENARIOS.find((x) => x.id === id) || SCENARIOS[0]
  scenario.value = s.id
  open.value = s.open
  loads.value++ // a new scenario always starts from its sample data
}

// On a wide screen the frame fills the rest of the first screen, so the
// companion's own navigation (at the bottom of its page) is in view without
// scrolling. On a phone the frame and its label are one screen high: scrolled
// to, the companion fills the screen under the label, as it would at sipquel.local.
function fit() {
  const el = stage.value
  if (!el) return
  const tag = el.querySelector('.sq-demo-tag') as HTMLElement | null
  const strip = tag ? tag.offsetHeight : 0
  if (window.innerWidth < 760) {
    height.value = Math.max(480, window.innerHeight - strip)
    return
  }
  const top = el.getBoundingClientRect().top + window.scrollY + strip
  height.value = Math.max(480, Math.round(window.innerHeight - top - 16 - (phone.value ? 48 : 0)))
}
watch(phone, () => nextTick(fit))
onUnmounted(() => window.removeEventListener('resize', fit))

onMounted(() => {
  window.addEventListener('resize', fit)
  const q = new URLSearchParams(location.search)
  const s = SCENARIOS.find((x) => x.id === q.get('s'))
  if (s) { scenario.value = s.id; open.value = s.open }
  // ?open=insights, or the companion's own #/insights when it was opened on its own.
  const o = q.get('open') || location.hash.replace(/^#\//, '')
  if (o && PAGES.includes(o)) open.value = o
  loads.value++
  nextTick(fit)
})
</script>

<template>
  <div class="sq-demo-bar" role="group" aria-label="Demo controls">
    <div class="sq-seg" role="group" aria-label="Starting point">
      <button v-for="s in SCENARIOS" :key="s.id" type="button" :aria-pressed="scenario === s.id" @click="choose(s.id)">{{ s.t }}</button>
    </div>
    <div class="sq-seg sq-demo-width" role="group" aria-label="Frame width">
      <button type="button" :aria-pressed="!phone" @click="phone = false">Full width</button>
      <button type="button" :aria-pressed="phone" @click="phone = true">Phone 390 px</button>
    </div>
  </div>
  <div ref="stage" class="sq-demo-stage" :class="{ 'is-phone': phone }">
    <p class="sq-demo-tag"><b>Demo:</b> sample data, no panel connected</p>
    <iframe v-if="loads" :key="loads" class="sq-demo-frame" :style="height ? { height: height + 'px' } : undefined" :src="src" title="Sipquel web companion, demo with sample data"
      referrerpolicy="no-referrer" />
    <div v-else class="sq-demo-frame sq-demo-wait" />
  </div>
  <p class="sq-demo-note">Not available in the demo: software updates, the hardware revision, Wi-Fi, pairing, and anything that commands the machine, grinder, scale or kettle. Changes stay in this tab and are gone when you reload it. Where the companion shows the panel's address, it shows this website's.<template v-if="DEMO"> Firmware {{ DEMO.label }}.</template></p>
</template>

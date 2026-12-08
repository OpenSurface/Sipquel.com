<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
// One real capture of the 7-inch panel, framed as the glass-fronted module it
// is (a thin dark border, no enclosure). Used by the landing, the guide pages
// and the install page so every screen on the site is the same object.
//
// crop: "x,y,w,h" in the panel's 1024 x 600 pixels. Below 700 px wide the
// figure shows only that window, so the panel's text stays readable on a
// phone; tapping the window, or the small expand button under it, opens the
// whole screen. Wider, the whole screen shows, unless tight is set: then the
// window shows at every width.
// defer: the capture loads only when it comes near the view (the browser's
// own lazy distance is several screens, too eager for a stacked list).
const props = defineProps<{ src: string; alt: string; caption?: string; crop?: string | number[]; eager?: boolean; tight?: boolean; defer?: boolean }>()
const c = computed(() => {
  const v = typeof props.crop === 'string' ? props.crop.split(',').map(Number) : props.crop
  return v && v.length === 4 && v.every((n) => Number.isFinite(n)) ? v : null
})
const full = ref(false)
const vars = computed(() => (c.value ? { '--x': c.value[0], '--y': c.value[1], '--w': c.value[2], '--h': c.value[3] } : undefined))
const fig = ref<HTMLElement | null>(null)
const near = ref(!props.defer)
let io: IntersectionObserver | null = null
onMounted(() => {
  if (near.value) return
  if (!('IntersectionObserver' in window)) { near.value = true; return }
  io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { near.value = true; io?.disconnect() } }, { rootMargin: '300px 0px' })
  io.observe(fig.value!)
})
onBeforeUnmount(() => io?.disconnect())
// The bottom edge of the bars that stay on screen while the page scrolls:
// the navigation bar when it is fixed, and on narrow windows the sticky
// Menu / On this page bar under it, measured where it will rest.
function barsBottom() {
  let b = 0
  for (const el of document.querySelectorAll<HTMLElement>('.VPNav, .VPLocalNav')) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect()
    if (!r.height || cs.display === 'none' || cs.visibility === 'hidden') continue
    if (cs.position === 'fixed') b = Math.max(b, r.bottom)
    else if (cs.position === 'sticky') b = Math.max(b, (parseFloat(cs.top) || 0) + r.height)
  }
  return b
}
// The whole screen is shorter than the close-up (and the close-up taller
// than the whole screen), so after the swap the figure can sit above the
// window or under the bars. Bring the whole figure back into view, its top
// clear of the bars; smoothly, unless the reader asks for reduced motion.
async function toggle() {
  full.value = !full.value
  await nextTick()
  const el = fig.value
  if (!el) return
  const r = el.getBoundingClientRect(), gap = 12
  const top = barsBottom() + gap, bottom = window.innerHeight - gap
  let dy = 0
  if (r.top < top || r.height > bottom - top) dy = r.top - top
  else if (r.bottom > bottom) dy = r.bottom - bottom
  if (Math.abs(dy) < 1) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollBy({ top: dy, behavior: reduce ? 'instant' : 'smooth' })
}
</script>

<template>
  <figure ref="fig" class="sq-shot" :class="{ 'has-crop': c, 'is-full': full, 'is-tight': tight && c }" :style="vars">
    <div class="sq-glass">
      <div class="sq-glass-screen">
        <img :src="near ? src : undefined" :alt="alt" width="1024" height="600" :loading="eager ? undefined : 'lazy'" decoding="async">
      </div>
      <button v-if="c" type="button" class="sq-shot-hit" tabindex="-1" aria-hidden="true" @click="toggle" />
    </div>
    <figcaption v-if="c || caption" class="sq-shot-foot">
      <span v-if="caption" class="sq-shot-cap"><span>{{ caption }}</span></span>
      <button v-if="c" type="button" class="sq-shot-exp" :aria-pressed="full" :aria-label="full ? 'Show the close-up' : 'Show the whole screen'" :title="full ? 'Show the close-up' : 'Show the whole screen'" @click="toggle">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="!full" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /><path v-else d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7" /></svg>
      </button>
    </figcaption>
  </figure>
</template>

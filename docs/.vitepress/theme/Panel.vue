<script setup lang="ts">
import { computed, ref } from 'vue'
// One real capture of the 7-inch panel, framed as the glass-fronted module it
// is (a thin dark border, no enclosure). Used by the landing, the guide pages
// and the install page so every screen on the site is the same object.
//
// crop: "x,y,w,h" in the panel's 1024 x 600 pixels. Below 700 px wide the
// figure shows only that window, so the panel's text stays readable on a
// phone; tapping the window, or the button under it, opens the whole screen.
// Wider, the whole screen shows.
const props = defineProps<{ src: string; alt: string; caption?: string; crop?: string | number[]; eager?: boolean }>()
const c = computed(() => {
  const v = typeof props.crop === 'string' ? props.crop.split(',').map(Number) : props.crop
  return v && v.length === 4 && v.every((n) => Number.isFinite(n)) ? v : null
})
const full = ref(false)
const vars = computed(() => (c.value ? { '--x': c.value[0], '--y': c.value[1], '--w': c.value[2], '--h': c.value[3] } : undefined))
</script>

<template>
  <figure class="sq-shot" :class="{ 'has-crop': c, 'is-full': full }" :style="vars">
    <div class="sq-glass">
      <div class="sq-glass-screen">
        <img :src="src" :alt="alt" width="1024" height="600" :loading="eager ? undefined : 'lazy'" decoding="async">
      </div>
      <button v-if="c" type="button" class="sq-shot-hit" tabindex="-1" aria-hidden="true" @click="full = !full" />
    </div>
    <button v-if="c" type="button" class="sq-shot-exp" :aria-pressed="full" @click="full = !full">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="!full" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /><path v-else d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7" /></svg>{{ full ? 'Show the close-up' : 'Show the whole screen' }}
    </button>
    <figcaption v-if="caption" class="sq-shot-cap"><span>{{ caption }}</span></figcaption>
  </figure>
</template>

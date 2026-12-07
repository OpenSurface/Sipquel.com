<script setup lang="ts">
import { computed } from 'vue'
// One card cut from a real panel capture: r is x, y, w, h in the panel's
// 1024 x 600 pixels. The window keeps the card's proportions and is never
// drawn larger than the capture's own pixels.
const props = defineProps<{ src: string; r: string | number[]; alt: string }>()
const v = computed(() => (typeof props.r === 'string' ? props.r.split(',').map(Number) : props.r))
const style = computed(() => ({ '--x': v.value[0], '--y': v.value[1], '--w': v.value[2], '--h': v.value[3] }))
</script>

<template>
  <div class="sq-crop" :style="style">
    <img :src="src" width="1024" height="600" loading="lazy" decoding="async" :alt="alt">
  </div>
</template>

<style>
.sq-crop { position: relative; overflow: hidden; width: min(100%, calc(var(--w) * 1px)); aspect-ratio: var(--w) / var(--h); border-radius: 14px; background: #f6f6f6;
  box-shadow: 0 0 0 1px rgba(16, 24, 40, .07), 0 14px 32px -20px rgba(16, 24, 40, .32); }
.sq-crop img { position: absolute; display: block; margin: 0 !important; max-width: none !important; height: auto; border: 0 !important;
  width: calc(1024 / var(--w) * 100%); left: calc(var(--x) / var(--w) * -100%); top: calc(var(--y) / var(--h) * -100%); }
</style>

<script setup>
// The panel's own picture of a brewer, cut from its Choose a brewer screen
// (brewers.webp, 1024 x 600), on a tile as the panel shows it. Espresso uses
// the cup from the panel's Home screen. Laid out in percentages, so one rule
// serves every tile size. Decorative: the name is always beside it.
import { computed } from 'vue'

const props = defineProps({ item: { type: Object, required: true } })
const BREWERS = '/screens/brewers.webp'
const HOME = '/screens/home.webp'
// Column and row of each brewer on the Choose a brewer screen.
const CELL = { v60: [0, 0], kalita: [1, 0], chemex: [2, 0], origami: [3, 0], april: [4, 0],
  stagg: [0, 1], melitta: [1, 1], aeropress: [2, 1], french: [3, 1], clever: [4, 1] }
const crop = computed(() => {
  const b = props.item.brewer
  if (b === 'espresso') return { src: HOME, x: 100, y: 186, w: 194, h: 200, cup: true }
  const cell = CELL[b]
  if (!cell) return null
  const cx = 115 + Math.round(198.5 * cell[0])
  return { src: BREWERS, x: cx - 62, y: (cell[1] ? 340 : 136) - 6, w: 124, h: 112 }
})
const style = computed(() => {
  const c = crop.value
  if (!c) return null
  return {
    aspectRatio: `${c.w} / ${c.h}`,
    backgroundImage: `url(${c.src})`,
    backgroundSize: `${(1024 / c.w) * 100}% ${(600 / c.h) * 100}%`,
    backgroundPosition: `${(c.x / (1024 - c.w)) * 100}% ${(c.y / (600 - c.h)) * 100}%`,
  }
})
</script>

<template>
  <span class="ph" :class="{ 'is-cup': crop && crop.cup, 'is-none': !crop }" aria-hidden="true"><span v-if="style" class="ph-i" :style="style" /></span>
</template>

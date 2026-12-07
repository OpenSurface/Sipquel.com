<script setup>
// An espresso recipe's aim, from its own numbers only: the stop weight, the
// time and its tolerance, on weight against time. No curve is drawn, because a
// recipe has none; the shaded band is the window the panel's pace pill and
// "Aim 30.0 ± 2.0 s" line read.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({ recipe: { type: Object, required: true } })
const box = ref(null)
const W = ref(720)
const H = 200
const pad = { l: 44, r: 20, t: 22, b: 30 }
const a = computed(() => {
  const r = props.recipe
  const tol = r.toleranceSeconds ?? 2
  const tMax = Math.ceil((r.seconds + tol + 6) / 10) * 10
  const gMax = Math.ceil((r.yield * 1.2) / 10) * 10
  return { s: r.seconds, tol, tMax, gMax, y: r.yield }
})
const x = (t) => pad.l + (t / a.value.tMax) * (W.value - pad.l - pad.r)
const y = (g) => H - pad.b - (g / a.value.gMax) * (H - pad.t - pad.b)
const xTicks = computed(() => Array.from({ length: a.value.tMax / 10 + 1 }, (_, i) => i * 10))
const yTicks = computed(() => [0, a.value.gMax / 2, a.value.gMax])
let ro = null
onMounted(() => { const set = () => { if (box.value) W.value = Math.max(280, Math.round(box.value.clientWidth)) }; set(); ro = new ResizeObserver(set); ro.observe(box.value) })
onBeforeUnmount(() => ro && ro.disconnect())
</script>

<template>
  <div ref="box" class="ea">
    <svg :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" role="img"
      :aria-label="`Aim: stop at ${a.y} g between ${a.s - a.tol} and ${a.s + a.tol} seconds`">
      <g class="ea-grid"><line v-for="g in yTicks" :key="g" :x1="pad.l" :x2="W - pad.r" :y1="y(g)" :y2="y(g)" /></g>
      <rect class="ea-band" :x="x(a.s - a.tol)" :y="pad.t" :width="x(a.s + a.tol) - x(a.s - a.tol)" :height="H - pad.t - pad.b" />
      <line class="ea-stop" :x1="pad.l" :x2="W - pad.r" :y1="y(a.y)" :y2="y(a.y)" />
      <circle class="ea-dot" :cx="x(a.s)" :cy="y(a.y)" r="6" />
      <g class="ea-axis">
        <text v-for="g in yTicks" :key="'g' + g" :x="pad.l - 10" :y="y(g) + 4" text-anchor="end">{{ g === a.gMax ? g + ' g' : g }}</text>
        <text v-for="t in xTicks" :key="'t' + t" :x="x(t)" :y="H - 8" :text-anchor="t === 0 ? 'start' : t === a.tMax ? 'end' : 'middle'">{{ t }} s</text>
      </g>
      <text class="ea-label" :x="pad.l + 8" :y="y(a.y) - 9">Stop weight {{ a.y }} g</text>
      <text class="ea-label is-band" :x="x(a.s)" :y="pad.t + 16" text-anchor="middle">{{ a.s - a.tol }}–{{ a.s + a.tol }} s</text>
    </svg>
  </div>
</template>

<style>
.ea svg { display: block; width: 100%; height: auto; overflow: visible; font-family: var(--sq-font); }
.ea-grid line { stroke: var(--sq-line); }
.ea-band { fill: var(--sq-accent-soft); }
.ea-stop { stroke: var(--sq-ink-3); stroke-width: 1.4; stroke-dasharray: 4 4; }
.ea-dot { fill: var(--sq-accent); stroke: #fff; stroke-width: 2.5; }
.ea-axis text { font-size: 12px; fill: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.ea-label { font-size: 13px; font-weight: 600; fill: var(--sq-ink-2); }
.ea-label.is-band { fill: var(--sq-accent-ink); }
</style>

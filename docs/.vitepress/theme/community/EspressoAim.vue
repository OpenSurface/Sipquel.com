<script setup>
// An espresso recipe's aim, from its own numbers only. A recipe holds no
// pressure or flow curve (the machine's profile runs the shot), so none is
// drawn: cup weight against time, the stop weight, the time window the
// panel's pace reads ("Aim 28.0 ± 2.0 s") as a band with the target where the
// two meet, and the average pace that lands inside the window.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { trim } from './model.mjs'

const props = defineProps({ item: { type: Object, required: true }, ch: { type: Number, default: 210 }, ssrWidth: { type: Number, default: 760 } })
const uid = useId().replace(/[^\w-]/g, '')
const root = ref(null)
const W = ref(props.ssrWidth)
let ro = null
// The callout's own width, measured, so it is kept inside the plot.
const call = ref(null)
const CW = ref(220)
const measure = () => { if (call.value) CW.value = call.value.offsetWidth }
onMounted(() => {
  const set = () => { if (root.value) W.value = Math.max(300, Math.round(root.value.clientWidth)) }
  set(); ro = new ResizeObserver(set); ro.observe(root.value)
  measure()
})
onBeforeUnmount(() => ro && ro.disconnect())

const A = computed(() => {
  const m = props.item.m
  const narrow = W.value < 520
  const GUT = narrow ? 54 : 66, pw = Math.max(200, W.value - GUT - 18)
  const tMax = m.s + m.tol + Math.max(6, m.s * 0.12), pps = pw / tMax, x = t => t * pps
  // The stop weight is the top of the scale; above it is room for the
  // callout, inside the plot and clear of the gridlines and their labels.
  // The plot keeps a shape a line can be read in: it grows with its width
  // (about 3.4 : 1 at most), so a wide page does not draw one shallow line.
  const CH = narrow ? Math.min(props.ch, 190) : Math.round(Math.min(300, Math.max(props.ch, pw / 3.4))), TOP = narrow ? 56 : 60, BOT = 10
  const gMax = m.yield
  const yv = g => TOP + (1 - g / gMax) * (CH - TOP - BOT)
  const ticks = []
  for (let t = 0; t <= tMax + 0.01; t += 5) ticks.push({ x: x(t), maj: t % 10 === 0, label: `${t} s`, zero: t === 0 })
  // Even steps that end on the stop weight where one fits (36 g: 0, 12,
  // 24, 36; 45 g: 0, 15, 30, 45); else every 10 g, leaving out the one whose
  // label would touch the stop's.
  const st = [10, 15, 12, 20, 5, 25].find(c => Math.abs(gMax / c - Math.round(gMax / c)) < 1e-6 && gMax / c >= 3 && gMax / c <= 6) || 10
  const hl = []
  for (let g = 0; g < gMax - 1e-6; g += st) if (yv(g) - yv(gMax) >= 18) hl.push({ y: yv(g), g })
  hl.push({ y: yv(gMax), g: gMax, stop: true })
  const a = x(m.s - m.tol), b = x(m.s + m.tol), y0 = yv(0), cy = yv(m.yield), cx = x(m.s)
  // The average pace that meets the window: from the start to the stop
  // weight at the window's two edges. Straight from the recipe's numbers.
  const wedge = `M0 ${y0}L${a} ${cy}L${b} ${cy}Z`
  const fast = m.yield / (m.s - m.tol), slow = m.yield / (m.s + m.tol)
  const lf = b > pw - 210
  // The pace's words lie along the wedge's upper edge, just outside it.
  const len = Math.hypot(a, cy - y0), dx = a / len, dy = (cy - y0) / len, off = 16
  const pace = { x: a / 2 + dy * off, y: (y0 + cy) / 2 - dx * off, rot: Math.atan2(cy - y0, a) * 180 / Math.PI }
  return { GUT, pw, CH, TOP, BOT, ticks, hl, a, b, y0, cx, cy, wedge, fast, slow, lf, narrow, m, pace }
})
// Right of the stop where it fits, else left of it; never past the plot's edges.
const callX = computed(() => {
  const { cx, pw } = A.value, w = CW.value
  return cx + 18 + w <= pw - 4 ? cx + 18 : Math.max(4, cx - 18 - w)
})
watch(() => [A.value.pw, props.item.id], () => nextTick(measure))
const lastMaj = computed(() => { const t = A.value.ticks, i = t.length - 1; return t[i] && t[i].maj && t[i].x > A.value.pw - 24 ? i : -1 })
const pace = computed(() => `${A.value.slow.toFixed(1)}\u2009–\u2009${A.value.fast.toFixed(1)} g/s`)
</script>

<template>
  <div ref="root" class="tl" :class="{ narrow: A.narrow }" :style="{ '--gut': A.GUT + 'px' }" data-t="0" role="img"
    :aria-label="`The aim: ${trim(A.m.dose)} g in, stop at ${trim(A.m.yield)} g, in ${trim(A.m.s - A.m.tol)} to ${trim(A.m.s + A.m.tol)} seconds`">
    <div class="grid" aria-hidden="true"><i v-for="(k, i) in A.ticks.filter(k => k.maj)" :key="i" :style="{ left: k.x + 'px' }" /></div>
    <div class="ruler" aria-hidden="true">
      <template v-for="(k, i) in A.ticks" :key="i">
        <i :class="{ maj: k.maj }" :style="{ left: k.x + 'px' }" />
        <span v-if="k.maj" :class="{ e: i === lastMaj, z: k.zero }" :style="{ left: k.x + 'px' }">{{ k.label }}</span>
      </template>
    </div>
    <div class="lane curvel" aria-hidden="true">
      <div class="lab">Cup</div>
      <div class="body" :style="{ height: A.CH + 'px' }">
        <svg class="curve" :viewBox="`0 0 ${A.pw} ${A.CH}`" :width="A.pw" :height="A.CH">
          <defs>
            <linearGradient :id="`${uid}w`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".22" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".02" /></linearGradient>
            <linearGradient :id="`${uid}v`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#78a0f8" stop-opacity=".08" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".5" /></linearGradient>
            <radialGradient :id="`${uid}r`"><stop offset="0" stop-color="#a3bdff" stop-opacity=".55" /><stop offset="1" stop-color="#a3bdff" stop-opacity="0" /></radialGradient>
            <filter :id="`${uid}g`" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>
          <line v-for="h in A.hl.filter(h => !h.stop)" :key="h.g" x1="0" :x2="A.pw" :y1="h.y" :y2="h.y" :stroke="`rgba(255,255,255,${h.g ? .05 : .11})`" />
          <rect :x="A.a" :y="A.cy" :width="A.b - A.a" :height="A.CH - A.cy - A.BOT" :fill="`url(#${uid}w)`" />
          <line :x1="A.a" :x2="A.a" :y1="A.cy" :y2="A.CH - A.BOT" stroke="rgba(120,160,248,.5)" />
          <line :x1="A.b" :x2="A.b" :y1="A.cy" :y2="A.CH - A.BOT" stroke="rgba(120,160,248,.5)" />
          <path :d="A.wedge" :fill="`url(#${uid}v)`" />
          <line x1="0" :y1="A.y0" :x2="A.a" :y2="A.cy" stroke="rgba(120,160,248,.45)" stroke-dasharray="3 4" />
          <line x1="0" :y1="A.y0" :x2="A.b" :y2="A.cy" stroke="rgba(120,160,248,.45)" stroke-dasharray="3 4" />
          <line x1="0" :y1="A.y0" :x2="A.cx" :y2="A.cy" stroke="#78a0f8" stroke-opacity=".55" stroke-width="7" :filter="`url(#${uid}g)`" />
          <line x1="0" :y1="A.y0" :x2="A.cx" :y2="A.cy" stroke="#a3bdff" stroke-width="2.4" stroke-linecap="round" />
          <line x1="0" :x2="A.pw" :y1="A.cy" :y2="A.cy" stroke="rgba(168,192,251,.45)" stroke-dasharray="3 4" />
          <line :x1="A.cx" :x2="A.cx" :y1="A.cy" :y2="A.CH - A.BOT" stroke="rgba(168,192,251,.3)" stroke-dasharray="2 4" />
          <circle :cx="A.cx" :cy="A.cy" r="26" :fill="`url(#${uid}r)`" />
        </svg>
        <span v-for="h in A.hl" :key="h.g" class="ylab" :class="{ stop: h.stop }" :style="{ top: h.y + 'px' }">{{ trim(h.g) }}</span>
        <span class="node big" :style="{ left: A.cx + 'px', top: A.cy + 'px' }" />
        <span class="pace" :style="{ left: A.pace.x + 'px', top: A.pace.y + 'px', '--rot': A.pace.rot + 'deg' }">Average pace {{ pace }}</span>
        <span ref="call" class="wl show aim up abs" :style="{ left: callX + 'px', top: A.cy + 'px' }">{{ trim(A.m.yield) }} g at {{ trim(A.m.s) }} s<small>1:{{ trim(A.m.yield / A.m.dose) }} from {{ trim(A.m.dose) }} g · stop in {{ trim(A.m.s - A.m.tol) }}&#8201;–&#8201;{{ trim(A.m.s + A.m.tol) }} s</small></span>
      </div>
    </div>
    <div class="lane fin" aria-hidden="true">
      <div class="lab">Time</div>
      <div class="body">
        <div class="win" :style="{ left: A.a + 'px', width: A.b - A.a + 'px' }" />
        <span class="tgt" :style="{ left: A.cx + 'px' }" />
        <span class="flab" :class="{ lf: A.lf }" :style="{ left: (A.lf ? A.a - 14 : A.b + 14) + 'px' }"><b>Aim</b> · {{ trim(A.m.s) }} ± {{ trim(A.m.tol) }} s</span>
      </div>
    </div>
  </div>
</template>

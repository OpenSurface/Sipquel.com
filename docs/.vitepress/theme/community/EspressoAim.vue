<script setup>
// An espresso recipe's aim, from its own numbers only. A recipe holds no
// pressure or flow curve (the machine's profile runs the shot), so none is
// drawn: cup weight against time, the stop weight, the dose, and the time
// window the panel's pace reads ("Aim 28.0 ± 2.0 s") as a band, with the
// target where the two meet.
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { trim } from './model.mjs'

const props = defineProps({ item: { type: Object, required: true }, ch: { type: Number, default: 210 }, ssrWidth: { type: Number, default: 760 } })
const uid = useId().replace(/[^\w-]/g, '')
const root = ref(null)
const W = ref(props.ssrWidth)
let ro = null
onMounted(() => {
  const set = () => { if (root.value) W.value = Math.max(300, Math.round(root.value.clientWidth)) }
  set(); ro = new ResizeObserver(set); ro.observe(root.value)
})
onBeforeUnmount(() => ro && ro.disconnect())

const A = computed(() => {
  const m = props.item.m
  const narrow = W.value < 520
  const GUT = narrow ? 54 : 66, pw = Math.max(200, W.value - GUT - 18)
  const tMax = Math.ceil((m.s + m.tol + 8) / 10) * 10, pps = pw / tMax, x = t => t * pps
  const CH = narrow ? Math.min(props.ch, 180) : props.ch, TOP = 30, BOT = 10
  const gMax = Math.ceil(m.yield * 1.18 / 10) * 10
  const yv = g => TOP + (1 - g / gMax) * (CH - TOP - BOT)
  const ticks = []
  for (let t = 0; t <= tMax; t += 2.5) ticks.push({ x: x(t), maj: t % 10 === 0, label: `${t} s`, zero: t === 0 })
  const hl = []
  for (let g = 0; g <= gMax; g += 10) hl.push({ y: yv(g), g })
  const a = x(m.s - m.tol), b = x(m.s + m.tol)
  const lf = b > pw - 200
  return { GUT, pw, CH, TOP, BOT, ticks, hl, a, b, cx: x(m.s), cy: yv(m.yield), dy: yv(m.dose), lf, narrow, m }
})
const lastMaj = computed(() => { const t = A.value.ticks, i = t.length - 1; return t[i] && t[i].maj && t[i].x > A.value.pw - 24 ? i : -1 })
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
            <linearGradient :id="`${uid}w`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".30" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".03" /></linearGradient>
            <radialGradient :id="`${uid}r`"><stop offset="0" stop-color="#a3bdff" stop-opacity=".55" /><stop offset="1" stop-color="#a3bdff" stop-opacity="0" /></radialGradient>
          </defs>
          <line v-for="h in A.hl" :key="h.g" x1="0" :x2="A.pw" :y1="h.y" :y2="h.y" :stroke="`rgba(255,255,255,${h.g ? .05 : .11})`" />
          <rect :x="A.a" :y="A.TOP - 18" :width="A.b - A.a" :height="A.CH - A.TOP + 18 - A.BOT" :fill="`url(#${uid}w)`" />
          <line :x1="A.a" :x2="A.a" :y1="A.TOP - 18" :y2="A.CH - A.BOT" stroke="rgba(120,160,248,.55)" />
          <line :x1="A.b" :x2="A.b" :y1="A.TOP - 18" :y2="A.CH - A.BOT" stroke="rgba(120,160,248,.55)" />
          <line x1="0" :x2="A.pw" :y1="A.cy" :y2="A.cy" stroke="rgba(168,192,251,.5)" stroke-dasharray="3 4" />
          <line x1="0" :x2="A.pw" :y1="A.dy" :y2="A.dy" stroke="rgba(255,255,255,.18)" stroke-dasharray="2 5" />
          <line :x1="A.cx" :x2="A.cx" :y1="A.cy" :y2="A.CH - A.BOT" stroke="rgba(168,192,251,.35)" stroke-dasharray="2 4" />
          <circle :cx="A.cx" :cy="A.cy" r="26" :fill="`url(#${uid}r)`" />
        </svg>
        <span v-for="h in A.hl" :key="h.g" class="ylab" :style="{ top: h.y + 'px' }">{{ h.g }}</span>
        <span class="node big" :style="{ left: A.cx + 'px', top: A.cy + 'px' }" />
        <span class="tot" :style="{ top: A.cy + 'px' }">Stop {{ trim(A.m.yield) }} g</span>
        <span class="tot dim" :style="{ top: A.dy + 'px' }">Dose {{ trim(A.m.dose) }} g</span>
        <span class="wl show aim" :class="{ lf: A.lf }" :style="{ left: (A.lf ? A.a : A.b) + 'px', top: A.cy + 'px' }">{{ trim(A.m.yield) }} g at {{ trim(A.m.s) }} s<small>1:{{ trim(A.m.yield / A.m.dose) }} · window {{ trim(A.m.s - A.m.tol) }}–{{ trim(A.m.s + A.m.tol) }} s</small></span>
      </div>
    </div>
    <div class="lane fin" aria-hidden="true">
      <div class="lab">Pace</div>
      <div class="body">
        <div class="win" :style="{ left: A.a + 'px', width: A.b - A.a + 'px' }" />
        <span class="tgt" :style="{ left: A.cx + 'px' }" />
        <span class="flab" :class="{ lf: A.lf }" :style="{ left: (A.lf ? A.a - 14 : A.b + 14) + 'px' }"><b>On pace</b> · aim {{ trim(A.m.s) }} ± {{ trim(A.m.tol) }} s</span>
      </div>
    </div>
  </div>
</template>

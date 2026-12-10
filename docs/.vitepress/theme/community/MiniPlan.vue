<script setup>
// A recipe's plan at row size: the water curve with a dot where each pour
// ends. With tMax set, several recipes share one time scale, so their
// lengths compare; with gMax set, their water too. Espresso draws its aim:
// the time window, the stop, and the average pace that lands inside it.
import { computed, useId } from 'vue'
import { isWater } from './model.mjs'

const props = defineProps({ item: { type: Object, required: true }, w: { type: Number, default: 88 }, h: { type: Number, default: 34 }, tMax: { type: Number, default: 0 }, gMax: { type: Number, default: 0 }, dots: { type: Boolean, default: true } })
const gid = useId().replace(/[^\w-]/g, '')
const P = computed(() => {
  const { w, h } = props, m = props.item.m
  if (m.espresso) {
    const tMax = props.tMax || 40, x = t => 2 + (t / tMax) * (w - 4)
    const a = x(m.s - m.tol), b = x(m.s + m.tol), top = 7, bot = h - 2
    return { esp: true, a, b, c: x(m.s), top, bot, wedge: `M2 ${bot}L${a} ${top}L${b} ${top}Z`, line: `M2 ${bot}L${x(m.s)} ${top}` }
  }
  const tMax = props.tMax || Math.max(m.end, 30)
  const x = t => 2 + (Math.min(t, tMax) / tMax) * (w - 4), y = g => h - 3 - (g / (props.gMax || m.total)) * (h - 8)
  let d = `M${x(0)} ${y(0)}`, lvl = 0
  const nodes = []
  for (const s of m.steps) {
    if (!isWater(s.k)) continue
    d += `L${x(s.at).toFixed(1)} ${y(lvl).toFixed(1)}L${x(s.at + s.dur).toFixed(1)} ${y(s.to).toFixed(1)}`
    lvl = s.to
    nodes.push([x(s.at + s.dur), y(s.to)])
  }
  const endX = x(props.tMax ? (m.finish || m.last) : tMax)
  d += `L${endX.toFixed(1)} ${y(lvl).toFixed(1)}`
  return { esp: false, d, area: `${d}L${endX} ${y(0)}Z`, nodes, endX }
})
</script>

<template>
  <svg class="mini" :viewBox="`0 0 ${w} ${h}`" :width="w" :height="h" aria-hidden="true" preserveAspectRatio="none">
    <template v-if="P.esp">
      <defs><linearGradient :id="gid" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#78a0f8" stop-opacity=".05" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".45" /></linearGradient>
        <linearGradient :id="`${gid}w`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".16" /><stop offset="1" stop-color="#78a0f8" stop-opacity="0" /></linearGradient></defs>
      <!-- The time window as the detail chart draws it: a soft tint under
           the stop that fades out, and the window's bracket on the time axis. -->
      <rect :x="P.a" :y="P.top" :width="P.b - P.a" :height="P.bot - P.top" :fill="`url(#${gid}w)`" />
      <path :d="`M${P.a} ${P.bot - 3}V${P.bot}H${P.b}V${P.bot - 3}`" stroke="#4cc38a" stroke-opacity=".8" stroke-width="1.4" fill="none" vector-effect="non-scaling-stroke" />
      <path :d="P.wedge" :fill="`url(#${gid})`" />
      <line x1="2" :x2="w - 2" :y1="P.top" :y2="P.top" stroke="rgba(168,192,251,.35)" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" />
      <path :d="P.line" fill="none" stroke="#8fb0fa" stroke-width="1.6" vector-effect="non-scaling-stroke" />
      <circle :cx="P.c" :cy="P.top" r="2.4" fill="#a8c0fb" />
    </template>
    <template v-else>
      <defs><linearGradient :id="gid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".55" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".14" /></linearGradient></defs>
      <path :d="P.area" :fill="`url(#${gid})`" />
      <path :d="P.d" fill="none" stroke="#8fb0fa" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
      <template v-if="dots"><circle v-for="(n, i) in P.nodes" :key="i" :cx="n[0]" :cy="n[1]" r="1.9" fill="#0b0c0f" stroke="#a8c0fb" stroke-width="1.2" /></template>
    </template>
  </svg>
</template>

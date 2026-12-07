<script setup>
// A recipe's plan, drawn from its own steps the way the panel's brew plan
// draws it: water against time, each pour a solid rise to its target and the
// time between pours dashed, the pours numbered. Nothing is invented: a step
// without a target weight adds no water.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { clock } from '../../../../community/tools/labels.mjs'

const props = defineProps({ recipe: { type: Object, required: true }, mini: { type: Boolean, default: false } })
// The full chart is drawn at its own width (measured), so its labels keep
// their size on a phone; the small card chart scales as a picture.
const box = ref(null)
const measured = ref(720)
const W = computed(() => (props.mini ? 240 : measured.value))
const H = computed(() => (props.mini ? 64 : 250))
const pad = computed(() => (props.mini ? { l: 2, r: 2, t: 6, b: 4 } : { l: 48, r: 16, t: 52, b: 30 }))
let ro = null
onMounted(() => {
  if (props.mini || !box.value) return
  const set = () => { measured.value = Math.max(280, Math.round(box.value.clientWidth)) }
  set(); ro = new ResizeObserver(set); ro.observe(box.value)
})
onBeforeUnmount(() => ro && ro.disconnect())

const plan = computed(() => {
  const r = props.recipe
  let cursor = 0, level = 0
  const solid = [], dashed = [], marks = [], pts = [[0, 0]]
  let lastT = 0
  for (const step of r.steps || []) {
    const at = Number.isInteger(step.at) ? step.at : cursor
    const dur = step.dur || 0
    cursor = at + dur
    if (step.k === 'pour' && typeof step.to === 'number') {
      if (at > lastT) dashed.push([[lastT, level], [at, level]])
      solid.push([[at, level], [at + dur, step.to]])
      pts.push([at, level], [at + dur, step.to])
      marks.push({ t: at, n: marks.length + 1 })
      level = step.to
      lastT = at + dur
    }
  }
  const endAt = r.end ? (r.end.target ?? r.end.at ?? 0) : 0
  const end = Math.max(cursor, endAt, lastT + 10)
  if (end > lastT) dashed.push([[lastT, level], [end, level]])
  pts.push([end, level], [end, 0])
  const water = Math.max(r.water || level || 1, level)
  // Cards end at the brew's own end, so every card's plot reaches its edge.
  const tMax = props.mini ? end || 60 : Math.ceil(end / 30) * 30 || 60
  return { solid, dashed, marks, water, tMax, endAt, pts }
})
const x = (t) => pad.value.l + (t / plan.value.tMax) * (W.value - pad.value.l - pad.value.r)
const y = (g) => H.value - pad.value.b - (g / plan.value.water) * (H.value - pad.value.t - pad.value.b)
const d = (segs) => segs.map(([a, b]) => `M${x(a[0]).toFixed(1)} ${y(a[1]).toFixed(1)}L${x(b[0]).toFixed(1)} ${y(b[1]).toFixed(1)}`).join('')
// The water in the brewer: the area under the plan.
const area = computed(() => plan.value.pts.map(([t, g], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(g).toFixed(1)}`).join('') + 'Z')
const xTicks = computed(() => [0, plan.value.tMax / 2, plan.value.tMax])
const yTicks = computed(() => [0, Math.round(plan.value.water / 2), plan.value.water])
</script>

<template>
  <div ref="box" class="rc-plan-box">
  <svg class="rc-plan" :class="{ 'is-mini': mini }" :viewBox="`0 0 ${W} ${H}`" :width="mini ? undefined : W" :height="mini ? undefined : H" role="img"
    :aria-label="`Plan: ${plan.marks.length} pours to ${plan.water} g over ${clock(plan.tMax)}`">
    <template v-if="!mini">
      <g class="rc-plan-grid">
        <line v-for="g in yTicks" :key="'y' + g" :x1="pad.l" :x2="W - pad.r" :y1="y(g)" :y2="y(g)" />
      </g>
      <g class="rc-plan-axis">
        <text v-for="g in yTicks" :key="'yl' + g" :x="pad.l - 10" :y="y(g) + 4" text-anchor="end">{{ g === plan.water ? g + ' g' : g }}</text>
        <text v-for="t in xTicks" :key="'xl' + t" :x="x(t)" :y="H - 8" :text-anchor="t === 0 ? 'start' : t === plan.tMax ? 'end' : 'middle'">{{ clock(t) }}</text>
      </g>
      <g class="rc-plan-marks">
        <g v-for="m in plan.marks" :key="m.n">
          <line :x1="x(m.t)" :x2="x(m.t)" :y1="pad.t - 22" :y2="H - pad.b" />
          <circle :cx="x(m.t)" :cy="pad.t - 32" r="10" />
          <text :x="x(m.t)" :y="pad.t - 28" text-anchor="middle">{{ m.n }}</text>
        </g>
      </g>
    </template>
    <path class="rc-plan-area" :d="area" />
    <path class="rc-plan-dash" :d="d(plan.dashed)" />
    <path class="rc-plan-line" :d="d(plan.solid)" />
  </svg>
  </div>
</template>

<style>
.rc-plan-box { width: 100%; }
.rc-plan { display: block; width: 100%; height: auto; overflow: visible; font-family: var(--sq-font); }
.rc-plan:not(.is-mini) { height: 250px; }
.rc-plan-area { fill: var(--sq-accent); opacity: .07; stroke: none; }
.rc-plan.is-mini .rc-plan-area { opacity: .14; }
.rc-plan-line { fill: none; stroke: var(--sq-ink); stroke-width: 2.2; stroke-linecap: round; }
.rc-plan-dash { fill: none; stroke: var(--sq-ink-3); stroke-width: 1.6; stroke-dasharray: 3 4; }
.rc-plan.is-mini .rc-plan-line { stroke: var(--sq-accent); stroke-width: 2; }
.rc-plan.is-mini .rc-plan-dash { stroke: var(--sq-ink-4); stroke-width: 1.3; }
.rc-plan-grid line { stroke: var(--sq-line); stroke-width: 1; }
.rc-plan-axis text { font-size: 12px; fill: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.rc-plan-marks line { stroke: var(--sq-surface-3); stroke-dasharray: 3 3; }
.rc-plan-marks circle { fill: var(--sq-surface); stroke: var(--sq-ink-3); stroke-width: 1.2; }
.rc-plan-marks text { font-size: 11.5px; font-weight: 600; fill: var(--sq-ink-2); }
</style>

<script setup>
// A recipe's plan, drawn from its own steps: water against time, each pour a
// solid rise to its target and the time between pours dashed. Every step gets
// a marker at its start, numbered by its place in the recipe as the panel's
// brew plan numbers it (step 1, 2, 3 ...); a step that adds no water (swirl,
// stir, steep, press ...) shows the panel's glyph for it instead of its
// number. Markers that would touch are packed sideways on a leader, by the
// firmware's own rule (include/ui/sipquel_chart_layout.h). Nothing is
// invented: a step without a target weight adds no water.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { clock } from '../../../../community/tools/labels.mjs'
import { stepIcon } from './stepicons.mjs'

const props = defineProps({ recipe: { type: Object, required: true }, mini: { type: Boolean, default: false } })
// The full chart is drawn at its own width (measured), so its labels keep
// their size on a phone; the small card chart scales as a picture.
const box = ref(null)
const measured = ref(720)
const W = computed(() => (props.mini ? 240 : measured.value))
const H = computed(() => (props.mini ? 64 : 250))
// The marker row needs one 24 px lane more for each extra lane of markers.
const LANE = 24
const pad = computed(() => (props.mini ? { l: 2, r: 2, t: 6, b: 4 } : { l: 48, r: 16, t: 52 + (lanes.value - 1) * LANE, b: 30 }))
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
  let lastT = 0, pours = 0
  ;(r.steps || []).forEach((step, i) => {
    const at = Number.isInteger(step.at) ? step.at : cursor
    const dur = step.dur || 0
    cursor = at + dur
    marks.push({ t: at, n: i + 1, icon: stepIcon(step.k), water: step.k === 'pour' || step.k === 'bypass' })
    if (step.k === 'pour' && typeof step.to === 'number') {
      if (at > lastT) dashed.push([[lastT, level], [at, level]])
      solid.push([[at, level], [at + dur, step.to]])
      pts.push([at, level], [at + dur, step.to])
      pours++
      level = step.to
      lastT = at + dur
    }
  })
  const endAt = r.end ? (r.end.target ?? r.end.at ?? 0) : 0
  const end = Math.max(cursor, endAt, lastT + 10)
  if (end > lastT) dashed.push([[lastT, level], [end, level]])
  pts.push([end, level], [end, 0])
  const water = Math.max(r.water || level || 1, level)
  // Cards end at the brew's own end, so every card's plot reaches its edge.
  const tMax = props.mini ? end || 60 : Math.ceil(end / 30) * 30 || 60
  return { solid, dashed, marks, pours, water, tMax, endAt, pts }
})
// sipquel_chart_markers: markers 24 px apart at least, kept inside the plot,
// in as many lanes as the plot's width needs; each keeps its time guide.
const packed = computed(() => {
  const { marks, tMax } = plan.value
  const width = Math.max(24, W.value - (props.mini ? 4 : 64))
  const left = 11, right = width - 11, spacing = 24
  const count = Math.min(12, marks.length)
  if (!count) return { x: [], lane: [], lanes: 1 }
  const capacity = Math.floor((right - left) / spacing) + 1
  const lanes = Math.ceil(count / capacity)
  const x = [], lane = []
  for (let row = 0; row < lanes; ++row) {
    let previous = left - spacing
    for (let i = row; i < count; i += lanes) {
      const f = Math.max(0, Math.min(1, tMax > 0 ? marks[i].t / tMax : 0))
      let at = Math.round(f * width)
      at = at < left ? left : at > right ? right : at
      x[i] = at > previous + spacing ? at : previous + spacing
      lane[i] = row
      previous = x[i]
    }
    let next = right + spacing
    const last = row + Math.floor((count - 1 - row) / lanes) * lanes
    for (let i = last; i >= row; i -= lanes) {
      if (x[i] > next - spacing) x[i] = next - spacing
      next = x[i]
    }
  }
  return { x, lane, lanes }
})
const lanes = computed(() => packed.value.lanes)
// Each marker: its time guide, a leader to the packed circle, and the circle.
const markers = computed(() => plan.value.marks.slice(0, 12).map((m, i) => {
  const cx = pad.value.l + packed.value.x[i]
  const cy = pad.value.t - 32 - (lanes.value - 1 - packed.value.lane[i]) * LANE
  return { ...m, gx: x(m.t), cx, cy }
}))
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
    :aria-label="`Plan: ${plan.marks.length} steps, ${plan.pours} ${plan.pours === 1 ? 'pour' : 'pours'} to ${plan.water} g, over ${clock(plan.tMax)}`">
    <template v-if="!mini">
      <g class="rc-plan-grid">
        <line v-for="g in yTicks" :key="'y' + g" :x1="pad.l" :x2="W - pad.r" :y1="y(g)" :y2="y(g)" />
      </g>
      <g class="rc-plan-axis">
        <text v-for="g in yTicks" :key="'yl' + g" :x="pad.l - 10" :y="y(g) + 4" text-anchor="end">{{ g === plan.water ? g + ' g' : g }}</text>
        <text v-for="t in xTicks" :key="'xl' + t" :x="x(t)" :y="H - 8" :text-anchor="t === 0 ? 'start' : t === plan.tMax ? 'end' : 'middle'">{{ clock(t) }}</text>
      </g>
      <g class="rc-plan-marks">
        <g v-for="m in markers" :key="m.n" :class="{ 'is-water': m.water }">
          <line class="rc-plan-guide" :x1="m.gx" :x2="m.gx" :y1="pad.t" :y2="H - pad.b" />
          <line class="rc-plan-leader" :x1="m.gx" :x2="m.cx" :y1="pad.t" :y2="m.cy + 10" />
          <circle :cx="m.cx" :cy="m.cy" r="10" />
          <g v-if="m.icon" class="rc-plan-icon" :transform="`translate(${m.cx - 6.5} ${m.cy - 6.5}) scale(${13 / 256})`">
            <path v-for="(p, k) in m.icon" :key="k" :d="p.d" :class="p.fill ? 'is-fill' : ''" />
          </g>
          <text v-else :x="m.cx" :y="m.cy + 4" text-anchor="middle">{{ m.n }}</text>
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
.rc-plan-marks line { stroke: var(--sq-surface-3); }
.rc-plan-marks .rc-plan-guide { stroke-dasharray: 3 3; }
.rc-plan-marks circle { fill: var(--sq-surface); stroke: var(--sq-ink-4); stroke-width: 1.2; }
.rc-plan-marks .is-water circle { stroke: var(--sq-ink-3); }
.rc-plan-icon path { fill: none; stroke: var(--sq-ink-3); stroke-width: 18; stroke-linecap: round; stroke-linejoin: round; }
.rc-plan-icon path.is-fill { fill: var(--sq-ink-3); stroke: none; }
.rc-plan-marks text { font-size: 11.5px; font-weight: 600; fill: var(--sq-ink-2); }
</style>

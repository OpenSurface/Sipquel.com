<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { savedShot } from './shot'

// The 07:42 sample shot as the journal saved it: pressure (bar, left) and cup
// weight (g, right) over its 29.5 s, the first drip and the peak marked. The
// SVG is drawn at its own width so the labels stay at their size on a phone.
// upto: while the landing replays the shot, the second it has reached; the
// curves are drawn to there with a cursor on them.
const props = defineProps<{ drawn: boolean; upto?: number | null }>()
// Moving along the chart (mouse, pen or finger) reads the saved curve at that
// second; the landing shows it in its big numbers too.
const emit = defineEmits<{ scrub: [v: { t: number; w: number } | null] }>()
const S = savedShot()
const box = ref<HTMLElement | null>(null)
const W = ref(1100)
const H = computed(() => (W.value < 560 ? 220 : 240))
const pad = computed(() => (W.value < 560 ? { l: 34, r: 36, t: 34, b: 30 } : { l: 46, r: 46, t: 38, b: 34 }))
const T = 30, PB = 12, WG = 40
const x = (t: number) => pad.value.l + (t / T) * (W.value - pad.value.l - pad.value.r)
const yP = (v: number) => H.value - pad.value.b - (v / PB) * (H.value - pad.value.t - pad.value.b)
const yW = (v: number) => H.value - pad.value.b - (v / WG) * (H.value - pad.value.t - pad.value.b)
const line = (ys: number[], y: (v: number) => number, from = 0) =>
  S.t.slice(from).map((t, i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(ys[i + from]).toFixed(1)}`).join('')
const dP = computed(() => line(S.p, yP))
const fillP = computed(() => `${dP.value}L${x(S.end).toFixed(1)} ${yP(0).toFixed(1)}L${x(0).toFixed(1)} ${yP(0).toFixed(1)}Z`)
const dripI = S.w.findIndex((v) => v > 0)
const dW = computed(() => line(S.w, yW, Math.max(0, dripI - 1)))
const ticksT = [0, 10, 20, 30]
const ticksP = [0, 3, 6, 9, 12]

const at = ref(-1) // the sample under the pointer, or -1
function onMove(ev: PointerEvent) {
  const svg = ev.currentTarget as SVGSVGElement
  const r = svg.getBoundingClientRect()
  const px = ((ev.clientX - r.left) / r.width) * W.value
  const t = ((px - pad.value.l) / (W.value - pad.value.l - pad.value.r)) * T
  if (t < 0 || t > S.end + 0.3) return onLeave()
  let i = Math.round((Math.min(t, S.end) / S.end) * (S.t.length - 1))
  i = Math.max(0, Math.min(S.t.length - 1, i))
  at.value = i
  emit('scrub', { t: S.t[i], w: S.w[i] })
}
function onLeave() { if (at.value >= 0) { at.value = -1; emit('scrub', null) } }
// How far the curves are drawn: nothing before the band arrives, to the replay
// cursor while it runs, then the whole shot.
const cur = computed(() => (!props.drawn ? -1 : props.upto == null ? S.end : Math.min(S.end, props.upto)))
const ci = computed(() => (props.upto == null || cur.value < 0 ? -1 : Math.max(0, Math.min(S.t.length - 1, S.t.findIndex((t) => t >= cur.value)))))
const clipW = computed(() => (cur.value < 0 ? 0 : ci.value >= 0 ? x(S.t[ci.value]) : W.value))
const readX = computed(() => (at.value < 0 ? 0 : Math.min(W.value - pad.value.r - 150, Math.max(pad.value.l + 6, x(S.t[at.value]) + 10))))

let ro: ResizeObserver | null = null
onMounted(() => {
  const set = () => { if (box.value) W.value = Math.max(300, Math.round(box.value.clientWidth)) }
  set()
  ro = new ResizeObserver(set); ro.observe(box.value!)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div ref="box" class="sc" :class="{ on: props.drawn }">
    <svg :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" role="img" @pointermove="onMove" @pointerdown="onMove" @pointerleave="onLeave" @pointercancel="onLeave"
      aria-label="Pressure and cup weight over the 29.5 s shot: pressure rises to 9.0 bar by 7 s, holds, then eases to 6.9 bar; the first drip is at 7.3 s and the cup reaches 36.2 g.">
      <defs>
        <clipPath id="sc-clip"><rect x="0" y="0" :width="clipW" :height="H" /></clipPath>
        <linearGradient id="sc-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#3e6ae1" stop-opacity=".2" />
          <stop offset="1" stop-color="#3e6ae1" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="sc-grid">
        <line v-for="v in ticksP" :key="'g' + v" :x1="pad.l" :x2="W - pad.r" :y1="yP(v)" :y2="yP(v)" />
      </g>
      <g class="sc-axis">
        <text v-for="v in ticksP" :key="'p' + v" :x="pad.l - 10" :y="yP(v) + 4" text-anchor="end">{{ v }}</text>
        <text v-for="v in ticksP" :key="'w' + v" :x="W - pad.r + 10" :y="yP(v) + 4">{{ (v / PB) * WG }}</text>
        <text :x="pad.l - 10" :y="pad.t - 18" text-anchor="end" class="sc-unit is-p">bar</text>
        <text :x="W - pad.r + 10" :y="pad.t - 18" class="sc-unit is-w">g</text>
        <text v-for="t in ticksT" :key="'t' + t" :x="x(t)" :y="H - 10" text-anchor="middle">{{ t }} s</text>
      </g>
      <g clip-path="url(#sc-clip)">
        <path class="sc-fill" :d="fillP" fill="url(#sc-fill)" />
        <path class="sc-w" :d="dW" />
        <path class="sc-p" :d="dP" />
      </g>
      <g class="sc-mark" :class="{ on: cur >= S.drip }">
        <line :x1="x(S.drip)" :x2="x(S.drip)" :y1="pad.t" :y2="yP(0)" />
        <text :x="x(S.drip) + 8" :y="pad.t + 12">First drip {{ S.drip.toFixed(1) }} s</text>
      </g>
      <g class="sc-peak" :class="{ on: cur >= S.peakAt }">
        <circle class="sc-halo" :cx="x(S.peakAt)" :cy="yP(S.peak)" r="9" />
        <circle :cx="x(S.peakAt)" :cy="yP(S.peak)" r="4" />
        <text :x="x(S.drip) + 8" :y="yP(S.peak) + 20">Peak {{ S.peak.toFixed(1) }} bar</text>
      </g>
      <g class="sc-end" :class="{ on: cur >= S.end }">
        <circle class="sc-halo is-w" :cx="x(S.end)" :cy="yW(S.w[S.w.length - 1])" r="8" />
        <circle :cx="x(S.end)" :cy="yW(S.w[S.w.length - 1])" r="3.5" />
      </g>
      <g v-if="ci >= 0 && at < 0" class="sc-cursor" aria-hidden="true">
        <line :x1="x(S.t[ci])" :x2="x(S.t[ci])" :y1="pad.t - 6" :y2="yP(0)" />
        <circle class="is-p" :cx="x(S.t[ci])" :cy="yP(S.p[ci])" r="5" />
        <circle v-if="S.w[ci] > 0" class="is-w" :cx="x(S.t[ci])" :cy="yW(S.w[ci])" r="4.5" />
      </g>
      <g v-if="at >= 0" class="sc-scrub" aria-hidden="true">
        <line :x1="x(S.t[at])" :x2="x(S.t[at])" :y1="pad.t - 6" :y2="yP(0)" />
        <circle class="is-p" :cx="x(S.t[at])" :cy="yP(S.p[at])" r="4.5" />
        <circle v-if="S.w[at] > 0" class="is-w" :cx="x(S.t[at])" :cy="yW(S.w[at])" r="4" />
        <g :transform="`translate(${readX} ${pad.t + 34})`">
          <rect width="140" height="64" rx="10" />
          <text x="12" y="22" class="t">{{ S.t[at].toFixed(1) }} s</text>
          <text x="12" y="40" class="p">{{ S.p[at].toFixed(1) }} bar</text>
          <text x="12" y="56" class="w">{{ S.w[at].toFixed(1) }} g</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style>
.sc { width: 100%; }
.sc svg { display: block; width: 100%; height: auto; overflow: visible; font-family: var(--sq-font); }
.sc-grid line { stroke: var(--sq-line); stroke-width: 1; }
.sc-axis text { font-size: 12.5px; fill: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.sc-unit { font-weight: 600; }
.sc-unit.is-p { fill: var(--sq-accent-ink) !important; }
.sc-unit.is-w { fill: #b0466a !important; }
.sc-p, .sc-w { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.sc-p { stroke: var(--sq-accent); stroke-width: 2.6; }
.sc-w { stroke: #b0466a; stroke-width: 2; }
.sc-mark, .sc-peak, .sc-end { opacity: 0; transition: opacity .35s ease; }
.sc-mark.on, .sc-peak.on, .sc-end.on { opacity: 1; }
.sc-cursor line { stroke: var(--sq-ink); stroke-width: 1; opacity: .35; }
.sc-cursor circle.is-p { fill: var(--sq-accent); stroke: var(--sq-surface); stroke-width: 2; }
.sc-cursor circle.is-w { fill: #b0466a; stroke: var(--sq-surface); stroke-width: 2; }
.sc-mark line { stroke: var(--sq-ink-3); stroke-width: 1.2; stroke-dasharray: 2 4; }
.sc-mark text, .sc-peak text { font-size: 13px; font-weight: 600; fill: var(--sq-ink-2); }
.sc svg { touch-action: pan-y; cursor: crosshair; }
.sc-peak circle { fill: var(--sq-accent); }
.sc-end circle { fill: #b0466a; }
.sc-halo { fill: var(--sq-accent) !important; opacity: .18; }
.sc-halo.is-w { fill: #b0466a !important; }
.sc-scrub line { stroke: var(--sq-ink); stroke-width: 1; opacity: .5; }
.sc-scrub circle.is-p { fill: var(--sq-accent); }
.sc-scrub circle.is-w { fill: #b0466a; }
.sc-scrub rect { fill: var(--sq-surface); stroke: var(--sq-line); filter: drop-shadow(0 6px 14px rgba(16, 24, 40, .12)); }
.sc-scrub text { font-size: 13px; font-variant-numeric: tabular-nums; }
.sc-scrub .t { font-weight: 600; fill: var(--sq-ink); }
.sc-scrub .p { fill: var(--sq-accent-ink); }
.sc-scrub .w { fill: #9c3b5d; }
@media (prefers-reduced-motion: reduce) { .sc * { transition: none !important; } }
</style>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { savedShot } from './shot'

// The 07:42 sample shot as the journal saved it: pressure (bar, left) and cup
// weight (g, right) over its 29.5 s, the first drip and the peak marked. The
// SVG is drawn at its own width so the labels stay at their size on a phone.
const props = defineProps<{ drawn: boolean }>()
const S = savedShot()
const box = ref<HTMLElement | null>(null)
const W = ref(1100)
const H = computed(() => (W.value < 560 ? 230 : 300))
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
    <svg :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" role="img"
      aria-label="Pressure and cup weight over the 29.5 s shot: pressure rises to 9.0 bar by 7 s, holds, then eases to 6.9 bar; the first drip is at 7.3 s and the cup reaches 36.2 g.">
      <defs>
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
      <path class="sc-fill" :d="fillP" fill="url(#sc-fill)" />
      <g class="sc-mark">
        <line :x1="x(S.drip)" :x2="x(S.drip)" :y1="pad.t" :y2="yP(0)" />
        <text :x="x(S.drip) + 8" :y="pad.t + 12">First drip {{ S.drip.toFixed(1) }} s</text>
      </g>
      <path class="sc-w" :d="dW" pathLength="1" />
      <path class="sc-p" :d="dP" pathLength="1" />
      <g class="sc-peak">
        <circle :cx="x(S.peakAt)" :cy="yP(S.peak)" r="5" />
        <text :x="x(S.drip) + 8" :y="yP(S.peak) + 20">Peak {{ S.peak.toFixed(1) }} bar</text>
      </g>
      <g class="sc-end">
        <circle :cx="x(S.end)" :cy="yW(S.w[S.w.length - 1])" r="4.5" />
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
.sc-p, .sc-w { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
.sc-p { stroke: var(--sq-accent); stroke-width: 2.6; }
.sc-w { stroke: #b0466a; stroke-width: 2; }
.sc-fill, .sc-mark, .sc-peak, .sc-end { opacity: 0; }
.sc-mark line { stroke: var(--sq-ink-3); stroke-width: 1.2; stroke-dasharray: 2 4; }
.sc-mark text, .sc-peak text { font-size: 13px; font-weight: 600; fill: var(--sq-ink-2); }
.sc-peak circle { fill: var(--sq-accent); stroke: #fff; stroke-width: 2.5; }
.sc-end circle { fill: #b0466a; stroke: #fff; stroke-width: 2.5; }
.sc.on .sc-p, .sc.on .sc-w { stroke-dashoffset: 0; transition: stroke-dashoffset 1.6s cubic-bezier(.2, .8, .2, 1) .1s; }
.sc.on .sc-fill { opacity: 1; transition: opacity .9s ease 1.1s; }
.sc.on .sc-mark { opacity: 1; transition: opacity .5s ease .5s; }
.sc.on .sc-peak { opacity: 1; transition: opacity .5s ease .7s; }
.sc.on .sc-end { opacity: 1; transition: opacity .5s ease 1.5s; }
@media (prefers-reduced-motion: reduce) { .sc * { transition: none !important; } }
</style>

<script setup>
// An espresso recipe's aim, from its own numbers only. A recipe has no
// pressure curve, so none is drawn: the dose against the yield to scale, and
// the stop time with its tolerance on a 0 s track, the window the panel's pace
// pill and "Aim 30.0 ± 2.0 s" line read. Laid out in percentages, so nothing
// is measured and nothing moves when the page hydrates.
import { computed } from 'vue'

const props = defineProps({ recipe: { type: Object, required: true } })
const a = computed(() => {
  const r = props.recipe
  const tol = r.toleranceSeconds ?? 2
  const tMax = Math.ceil((r.seconds + tol + 6) / 10) * 10
  const pct = (t) => (t / tMax) * 100
  return {
    dose: r.dose, yield: r.yield, s: r.seconds, tol, tMax,
    ratio: (r.yield / r.dose).toFixed(r.yield % r.dose === 0 ? 0 : 1),
    doseW: (r.dose / r.yield) * 100,
    from: pct(r.seconds - tol), width: pct(2 * tol), at: pct(r.seconds),
    ticks: Array.from({ length: tMax / 10 + 1 }, (_, i) => ({ t: i * 10, x: pct(i * 10) })),
  }
})
</script>

<template>
  <div class="ea" role="img" :aria-label="`Aim: ${a.dose} g in, ${a.yield} g out, a shot time between ${a.s - a.tol} and ${a.s + a.tol} seconds`">
    <div class="ea-row">
      <span class="ea-k">In</span>
      <div class="ea-bar"><span class="ea-fill is-dose" :style="{ width: a.doseW + '%' }" /></div>
      <b class="ea-v">{{ a.dose }} g</b>
    </div>
    <div class="ea-row">
      <span class="ea-k">Out</span>
      <div class="ea-bar"><span class="ea-fill" style="width: 100%" /></div>
      <b class="ea-v">{{ a.yield }} g <span class="ea-ratio">· 1:{{ a.ratio }}</span></b>
    </div>
    <div class="ea-time">
      <span class="ea-k">Time</span>
      <div class="ea-track">
        <span v-for="t in a.ticks" :key="t.t" class="ea-tick" :style="{ left: t.x + '%' }"><i>{{ t.t }} s</i></span>
        <span class="ea-band" :style="{ left: a.from + '%', width: a.width + '%' }" />
        <span class="ea-at" :style="{ left: a.at + '%' }"><b>{{ a.s - a.tol }}–{{ a.s + a.tol }} s</b></span>
      </div>
    </div>
  </div>
</template>

<style>
.ea { display: grid; gap: 12px; font-family: var(--sq-font); }
.ea-row, .ea-time { display: grid; grid-template-columns: 44px minmax(0, 1fr) 118px; align-items: center; gap: 14px; }
.ea-k { font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--sq-ink-3); }
.ea-bar { height: 14px; border-radius: 999px; background: var(--sq-bg); overflow: hidden; }
.ea-fill { display: block; height: 100%; border-radius: inherit; background: #bd405a; }
.ea-fill.is-dose { background: var(--sq-ink-2); }
.ea-v { font-size: 20px; font-weight: 600; letter-spacing: -.02em; color: var(--sq-ink); font-variant-numeric: tabular-nums; text-align: right; }
.ea-ratio { font-size: 15px; font-weight: 500; letter-spacing: 0; color: var(--sq-ink-3); white-space: nowrap; }
.ea-row:nth-child(2) { margin-bottom: 6px; }
.ea-time { grid-template-columns: 44px minmax(0, 1fr); padding-bottom: 26px; }
.ea-track { position: relative; height: 34px; border-radius: 10px; background: var(--sq-bg); }
.ea-tick { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--sq-line); }
.ea-tick i { position: absolute; top: calc(100% + 8px); left: 0; transform: translateX(-50%); font-style: normal; font-size: 12px; color: var(--sq-ink-3); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ea-tick:first-child i { transform: none; }
.ea-tick:last-child i { transform: translateX(-100%); }
.ea-band { position: absolute; top: 0; bottom: 0; border-radius: 8px; background: var(--sq-accent-soft); box-shadow: inset 0 0 0 1.5px var(--sq-accent); }
.ea-at { position: absolute; top: 50%; transform: translate(-50%, -50%); }
.ea-at b { display: block; padding: 4px 9px; border-radius: 999px; background: var(--sq-accent); color: #fff; font-size: 12.5px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
</style>

<script setup>
// A pour-over or immersion recipe's plan, drawn the way the recipe studio
// draws its timeline: the water curve with its glow and a numbered marker at
// each step, then Pours, Moves and Finish lanes. Drag (or use the arrow keys)
// to move the playhead; the readout names the water and the step at that time.
// Drawn at its own measured width, so labels keep their size on a phone.
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { clock, iconFor, stepAt, trim, waterAt, STEP_LABELS, isWater } from './model.mjs'
import { layoutPlan } from './timeline.mjs'

const props = defineProps({
  item: { type: Object, required: true },
  t: { type: Number, default: 0 },
  ch: { type: Number, default: 210 },
  ssrWidth: { type: Number, default: 760 },
})
const emit = defineEmits(['update:t', 'scrub'])
const uid = useId().replace(/[^\w-]/g, '')
const root = ref(null)
const W = ref(props.ssrWidth)
let ro = null
onMounted(() => {
  const set = () => { if (root.value) W.value = Math.max(300, Math.round(root.value.clientWidth)) }
  set(); ro = new ResizeObserver(set); ro.observe(root.value)
})
onBeforeUnmount(() => ro && ro.disconnect())

const m = computed(() => props.item.m)
const narrow = computed(() => W.value < 520)
const L = computed(() => layoutPlan(m.value, W.value, { gut: narrow.value ? 54 : 66, ch: narrow.value ? Math.min(props.ch, 180) : props.ch, immersion: props.item.r.type === 'immersion' }))
const tc = computed(() => Math.max(0, Math.min(L.value.tMax, props.t)))
const px = computed(() => L.value.x(tc.value))
const g = computed(() => waterAt(m.value, tc.value))
const cur = computed(() => (tc.value > 0 ? stepAt(m.value, tc.value) : null))
// Before anything plays the whole plan glows; once it runs, only what has passed.
const playedW = computed(() => (tc.value > 0 ? px.value : L.value.pw))
const readout = computed(() => {
  const s = cur.value
  if (!s) return null
  // Up and to the left of the playhead, over what has already played (a
  // rising curve leaves that corner empty); near the top of the plot, below
  // and to the right, under the level line. Never over the curve ahead.
  const y = L.value.yv(g.value), high = y < L.value.TOP + 52
  const left = high ? px.value > L.value.pw - 190 : px.value > 190
  return { g: Math.round(g.value), s: `${s.n} · ${STEP_LABELS[s.k] || s.k}${isWater(s.k) ? ` to ${trim(s.to)} g` : ''}`, cls: [high ? 'bl' : 'au', left ? 'lf' : ''] }
})
// The playhead's time pill covers the ruler label under it: that one hides.
// A label at the plot's right edge ends there instead of running past it.
const lastMaj = computed(() => { const t = L.value.ticks, i = t.length - 1; return t[i] && t[i].maj && t[i].x > L.value.pw - 24 ? i : -1 })
const tickHidden = x => tc.value > 0 && Math.abs(x - px.value) < 30

function tAt(ev) {
  const ruler = root.value && root.value.querySelector('.ruler')
  if (!ruler) return 0
  const b = ruler.getBoundingClientRect()
  return Math.max(0, Math.min(L.value.tMax, (ev.clientX - b.left) / L.value.pps))
}
function down(ev) {
  if (!ev.target.closest('[data-scrub]') || ev.button > 0) return
  emit('scrub'); emit('update:t', tAt(ev))
  const mv = e => emit('update:t', tAt(e))
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) }
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up)
}
function key(ev) {
  const stepT = ev.shiftKey ? 30 : 5
  const go = { ArrowRight: tc.value + stepT, ArrowLeft: tc.value - stepT, Home: 0, End: L.value.tMax }[ev.key]
  if (go === undefined) return
  ev.preventDefault(); emit('scrub'); emit('update:t', Math.max(0, Math.min(L.value.tMax, go)))
}
const on = s => cur.value && cur.value.at === s.at && cur.value.n === s.n
const onAt = s => cur.value && cur.value.at === s.at
</script>

<template>
  <div ref="root" class="tl" :class="{ narrow }" :style="{ '--gut': L.GUT + 'px' }" :data-t="tc > 0 ? 'on' : '0'"
    tabindex="0" role="slider" :aria-label="`Plan playhead, ${m.steps.length} steps to ${trim(m.total)} g`" aria-valuemin="0" :aria-valuemax="Math.round(L.tMax)"
    :aria-valuenow="Math.round(tc)" :aria-valuetext="`${clock(tc)}, ${Math.round(g)} g${cur ? ', step ' + cur.n : ''}`" @pointerdown="down" @keydown="key">
    <div class="grid" aria-hidden="true"><i v-for="(k, i) in L.ticks.filter(k => k.maj)" :key="i" :style="{ left: k.x + 'px' }" /></div>
    <div class="guides" aria-hidden="true"><i v-for="(gx, i) in L.guides" :key="i" :style="{ left: gx + 'px' }" /></div>
    <div class="ruler" data-scrub aria-hidden="true">
      <template v-for="(k, i) in L.ticks" :key="i">
        <i :class="{ maj: k.maj }" :style="{ left: k.x + 'px' }" />
        <span v-if="k.maj" :class="{ e: i === lastMaj, z: k.zero, off: tickHidden(k.x) }" :style="{ left: k.x + 'px' }">{{ k.label }}</span>
      </template>
    </div>
    <div class="lane curvel" aria-hidden="true">
      <div class="lab">Water</div>
      <div class="body" data-scrub :style="{ height: L.CH + 'px' }">
        <svg class="curve" :viewBox="`0 0 ${L.pw} ${L.CH}`" :width="L.pw" :height="L.CH">
          <defs>
            <linearGradient :id="`${uid}a`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".46" /><stop offset="1" stop-color="#78a0f8" stop-opacity=".02" /></linearGradient>
            <linearGradient :id="`${uid}b`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78a0f8" stop-opacity=".16" /><stop offset="1" stop-color="#78a0f8" stop-opacity="0" /></linearGradient>
            <filter :id="`${uid}g`" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
            <clipPath :id="`${uid}k`"><rect x="0" y="0" :width="playedW" :height="L.CH" /></clipPath>
          </defs>
          <line v-for="(h, i) in L.hlines" :key="'h' + i" x1="0" :x2="L.pw" :y1="h.y" :y2="h.y" :stroke="`rgba(255,255,255,${h.zero ? .11 : .05})`" />
          <line x1="0" :x2="L.pw" :y1="L.totalY" :y2="L.totalY" stroke="rgba(168,192,251,.38)" stroke-dasharray="3 4" />
          <template v-for="mk in L.markers" :key="'l' + mk.n"><line v-if="Math.abs(mk.x - mk.gx) > 1" class="leader" :x1="mk.x" :y1="mk.top + 20" :x2="mk.gx" :y2="L.TOP - 6" /></template>
          <path :d="L.area" :fill="`url(#${uid}b)`" />
          <path :d="L.area" :fill="`url(#${uid}a)`" :clip-path="`url(#${uid}k)`" />
          <path :d="L.line" fill="none" stroke="#78a0f8" stroke-opacity=".55" stroke-width="7" :filter="`url(#${uid}g)`" :clip-path="`url(#${uid}k)`" />
          <path :d="L.line" fill="none" stroke="rgba(120,160,248,.5)" stroke-width="2" stroke-linejoin="round" />
          <path :d="L.line" fill="none" stroke="#a3bdff" stroke-width="2.4" stroke-linejoin="round" :clip-path="`url(#${uid}k)`" />
        </svg>
        <div class="mks">
          <span v-for="mk in L.markers" :key="mk.n" class="mk" :class="{ w: mk.water, on: onAt(mk) }" :style="{ left: mk.x + 'px', top: mk.top + 'px' }">
            <svg v-if="mk.glyph" viewBox="0 0 256 256"><path v-for="(p, k) in mk.glyph" :key="k" :d="p.d" :class="{ f: p.fill }" /></svg>
            <template v-else>{{ mk.n }}</template>
          </span>
        </div>
        <span v-for="y in L.ylabels" :key="y.g" class="ylab" :style="{ top: y.y + 'px' }">{{ y.g }}</span>
        <span class="tot" :style="{ top: L.totalY + 'px' }">{{ trim(m.total) }} g</span>
        <span v-for="n in L.nodes" :key="'n' + n.n" class="node" :style="{ left: n.x + 'px', top: n.y + 'px' }" />
        <span v-if="readout" class="wl" :class="readout.cls" :style="{ left: px + 'px', top: L.yv(g) + 'px' }">{{ readout.g }} g<small>{{ readout.s }}</small></span>
      </div>
    </div>
    <div class="lane trk" aria-hidden="true">
      <div class="lab">Pours</div>
      <div class="body" data-scrub>
        <span v-for="(gp, i) in L.gaps" :key="'g' + i" class="gap" :style="{ left: gp.x + 'px', width: gp.w + 'px' }"><span>{{ gp.text }}</span></span>
        <span v-if="L.drawdown" class="gap dd" :style="{ left: L.drawdown.x + 'px', width: L.drawdown.w + 'px' }"><span>{{ L.drawdown.text }}</span></span>
        <div v-for="c in L.pours" :key="c.n" class="clip" :class="[c.f, { mark: c.mark, tiny: c.tiny, cramped: c.cramped, on: on(c) }]" :style="{ '--c': `var(--k-${c.f})`, left: c.x + 'px', width: c.w + 'px' }" :title="c.title">
          <svg class="i" viewBox="0 0 24 24"><path :d="iconFor(c.k)" /></svg><span class="cn">{{ c.n }}</span>
          <div class="cx"><div class="cl"><span class="cn">{{ c.n }}</span>{{ c.label }}</div><div v-if="c.sub" class="cs">{{ c.sub }}</div></div>
        </div>
        <span v-for="(sd, i) in L.poursSide" :key="'s' + i" class="side" :style="{ left: sd.x + 'px', maxWidth: sd.max + 'px' }"><template v-for="(p, j) in sd.parts" :key="j"><template v-if="j"> · </template>{{ p.t }}<template v-if="p.g">{{ ' ' }}<b>{{ p.g }}</b></template></template></span>
      </div>
    </div>
    <div v-if="L.moves.length" class="lane trk" aria-hidden="true">
      <div class="lab">Moves</div>
      <div class="body" data-scrub>
        <div v-for="c in L.moves" :key="c.n" class="clip" :class="[c.f, { mark: c.mark, tiny: c.tiny, cramped: c.cramped, on: on(c) }]" :style="{ '--c': `var(--k-${c.f})`, left: c.x + 'px', width: c.w + 'px' }" :title="c.title">
          <svg class="i" viewBox="0 0 24 24"><path :d="iconFor(c.k)" /></svg><span class="cn">{{ c.n }}</span>
          <div class="cx"><div class="cl"><span class="cn">{{ c.n }}</span>{{ c.label }}</div><div v-if="c.sub" class="cs">{{ c.sub }}</div></div>
        </div>
        <span v-for="(sd, i) in L.movesSide" :key="'s' + i" class="side" :style="{ left: sd.x + 'px', maxWidth: sd.max + 'px' }"><template v-for="(p, j) in sd.parts" :key="j"><template v-if="j"> · </template>{{ p.t }}</template></span>
      </div>
    </div>
    <div class="lane fin" aria-hidden="true">
      <div class="lab">Finish</div>
      <div class="body" data-scrub>
        <div v-if="L.finish.win" class="win" :style="{ left: L.finish.win.x + 'px', width: L.finish.win.w + 'px' }" />
        <span class="tgt" :style="{ left: L.finish.tgt + 'px' }" />
        <span class="flab" :class="{ lf: L.finish.flab.left }" :style="{ left: L.finish.flab.x + 'px' }"><b v-if="L.finish.flab.what">{{ L.finish.flab.what }}</b><template v-if="L.finish.flab.what"> · </template>{{ L.finish.flab.rest }}</span>
      </div>
    </div>
    <div class="phd" aria-hidden="true" :style="{ left: L.GUT + px + 'px' }"><span class="knob">{{ clock(tc) }}</span><span class="dot" :style="{ top: 28 + L.yv(g) - 6 + 'px' }" /></div>
  </div>
</template>

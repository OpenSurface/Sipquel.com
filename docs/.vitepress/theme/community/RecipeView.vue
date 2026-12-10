<script setup>
// One community recipe: header, figures, the plan (or, for espresso, the
// aim), its steps and how to take it to the panel. Used in the browser's
// detail pane (/recipes/) and on the recipe's own page (/recipes/<id>).
// Recipe text only through interpolation, never v-html.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { CATEGORY_LABELS, END_SUB, clock, isWater, longDate, brewerModel, stepAt, stepLabel, stepWhat, studioUrl, jsonUrl, pageUrl, trim, waterAt, family } from './model.mjs'
import { issueUrl, reportUrl, submitUrl } from '../../../../community/tools/labels.mjs'
import { credit } from './credit.mjs'
import { RELEASED } from '../site'
import BrewerPhoto from './BrewerPhoto.vue'
import Ico from './Ico.vue'
import PlanTimeline from './PlanTimeline.vue'
import EspressoAim from './EspressoAim.vue'

const props = defineProps({ item: { type: Object, required: true }, page: { type: Boolean, default: false }, likesLive: { type: Boolean, default: false } })
const emit = defineEmits(['back'])

const r = computed(() => props.item.r)
const m = computed(() => props.item.m)
const esp = computed(() => r.value.type === 'espresso')
const cat = computed(() => CATEGORY_LABELS[r.value.type])
const studio = computed(() => studioUrl(props.item))
const liked = computed(() => props.likesLive && !!props.item.issue)
const sharedBy = computed(() => (r.value.submittedById === 0 ? null : r.value.submittedBy))
const byLine = computed(() => credit(r.value))
const endT = computed(() => (m.value.after ? m.value.last : m.value.target || m.value.last))
const kicker = computed(() => (esp.value
  ? `${r.value.profile ? r.value.profile + ' · ' : ''}${m.value.s ? `${trim(m.value.s)} s shot` : 'No time target'}`
  : `${brewerModel(r.value.brewer)} · ${m.value.steps.length} steps · ${clock(endT.value)}`))
// version and submittedById stay: together they tell the intake this is an
// edit of the published recipe, not a new recipe that happens to share its id.
const editUrl = computed(() => { const { submittedBy, added, ...rest } = r.value; return submitUrl({ recipe: rest }) })

const grind = computed(() => {
  const g = r.value.grind
  if (!g) return null
  const sub = []
  if (g.rpm) sub.push(`${g.rpm} rpm`)
  if (g.feedingRpm) sub.push(`feeder ${g.feedingRpm} rpm`)
  if (g.grinder === 'motto80') sub.push('BOOKOO Motto80')
  if (g.um) return { v: String(g.um), u: 'µm', sub: [g.gapUm ? `collar ${g.gapUm}` : '', ...sub].filter(Boolean) }
  if (g.gapUm) return { v: String(g.gapUm), u: 'collar', sub }
  return null
})
const facts = computed(() => {
  const R = r.value, M = m.value
  const g = grind.value ? [{ k: 'Grind', v: grind.value.v, u: grind.value.u, sub: grind.value.sub }] : []
  if (esp.value) {
    return [
      { k: 'Dose', v: trim(R.dose), u: 'g' }, { k: 'Yield', v: trim(R.yield), u: 'g' }, { k: 'Ratio', v: `1:${trim(R.yield / R.dose)}` },
      R.temp !== undefined ? { k: 'Temperature', v: trim(R.temp), u: '°C' } : { k: 'Temperature', v: 'Profile', sub: ['the machine profile’s'] },
      R.seconds ? { k: 'Time', v: trim(R.seconds), u: 's', sub: [`± ${trim(M.tol)} s window`] } : { k: 'Time', v: '–', sub: ['no time target'] },
      ...(R.profile ? [{ k: 'Profile', v: R.profile }] : []), ...g,
    ]
  }
  const ends = M.after ? { k: 'Ends', v: clock(M.last), sub: [END_SUB.after_last_step] }
    : { k: 'Ends', v: clock(M.target), sub: [M.max > M.min ? `${clock(M.min)}–${clock(M.max)}` : '', END_SUB[M.mode] || ''].filter(Boolean) }
  return [
    { k: 'Dose', v: trim(R.dose), u: 'g' },
    { k: 'Water', v: trim(M.total), u: 'g', sub: R.bypass ? [`${trim(R.water)} g + ${trim(R.bypass)} g bypass`] : [] },
    { k: 'Ratio', v: `1:${trim(M.total / R.dose)}` }, { k: 'Temperature', v: trim(R.temp), u: '°C' }, ...g, ends,
  ]
})

// ---- playback -------------------------------------------------------------
const t = ref(0)
const playing = ref(false)
let raf = 0
const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; playing.value = false }
function play() {
  if (playing.value) return stop()
  const end = m.value.after ? m.value.last : Math.max(m.value.target, m.value.last)
  if (t.value >= end - 0.5) t.value = 0
  const speed = end / 9
  let last = performance.now()
  playing.value = true
  const tick = now => {
    t.value += ((now - last) / 1000) * speed; last = now
    if (t.value >= end) { t.value = end; stop(); return }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}
watch(() => props.item.id, () => { stop(); t.value = 0 })
// Playback stops when the plan scrolls out of sight.
const card = ref(null)
let io = null
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  io = new IntersectionObserver(es => { if (es.some(e => !e.isIntersecting)) stop() }, { threshold: 0.05 })
  if (card.value) io.observe(card.value)
})
watch(card, (el, old) => { if (!io) return; if (old) io.unobserve(old); if (el) io.observe(el) })
onBeforeUnmount(() => { stop(); io && io.disconnect() })
const cur = computed(() => (t.value > 0 ? stepAt(m.value, t.value) : null))
const seek = s => { stop(); t.value = s.at + Math.min(s.dur || 0, 1) + 0.01 }

// The recipe page's monitor: the panel's pour screen at the playhead.
const mon = computed(() => {
  const M = m.value
  const g = waterAt(M, t.value)
  const s = cur.value
  const next = (t.value > 0 ? M.steps.find(x => x.at > t.value) : M.steps[0]) || null
  return { g: Math.round(g), left: Math.max(0, Math.round(M.total - g)), now: s ? `${s.n} · ${stepLabel(s)}${isWater(s.k) ? ` to ${trim(s.to)} g` : ''}` : 'Ready',
    next: next ? `${next.n} · ${stepLabel(next)}${isWater(next.k) ? ` to ${trim(next.to)} g` : ''} at ${clock(next.at)}` : `Ends ${clock(endT.value)}` }
})

// The panel screen beside the recipe: the Community screen on the recipe's
// own tab where a capture of that tab exists, the Rate screen otherwise.
const CAP = {
  'pour-over': { src: '/screens/community-night.webp', w: 508, h: 528, alt: 'The panel’s Community recipes screen on the Pour-over tab: a recipe open with its figures, its plan, Rate and Save to my recipes.', cap: 'The panel’s Community screen, Pour-over tab.' },
  espresso: { src: '/screens/community-espresso-night.webp', w: 508, h: 528, alt: 'The panel’s Community recipes screen on the Espresso tab: Classic 1:2 open with its dose, yield, ratio, time and profile, Rate and Save to my recipes.', cap: 'The panel’s Community screen, Espresso tab.' },
  immersion: { src: '/screens/rate-night.webp', w: 1024, h: 600, alt: 'The panel’s Rate on GitHub screen: a QR code to the recipe’s GitHub issue, and Done.', cap: 'The panel’s Rate on GitHub screen: a QR code to the recipe’s issue.' },
}
const capture = computed(() => CAP[r.value.type])
const SHOT = '/screens/shot-night.webp'
</script>

<template>
  <div class="rv" :class="{ 'is-page': page, 'is-esp': esp }">
    <div v-if="!page" class="dback"><button type="button" class="btn g" @click="emit('back')"><Ico k="chevl" />{{ cat }}</button></div>
    <header class="dh">
      <BrewerPhoto :item="item" class="lg" />
      <div class="dt">
        <div class="kick"><span class="pill">{{ cat }}</span><span>{{ kicker }}</span></div>
        <component :is="page ? 'h1' : 'h2'" class="dn">{{ r.name }}</component>
        <div v-if="byLine" class="by">{{ byLine }}</div>
        <div class="by2">
          <template v-if="sharedBy">Shared by <a :href="`https://github.com/${sharedBy}`" rel="nofollow noopener">{{ sharedBy }}</a></template>
          <template v-else>Shared by the Sipquel project</template> · added {{ longDate(r.added) }}
        </div>
      </div>
      <div class="dacts">
        <a v-if="liked" class="btn s like" :href="issueUrl(item.issue)" rel="noopener" :title="`Like it with a thumbs-up on its GitHub issue`"><Ico k="heart" /><b>{{ item.likes }}</b><span>Like</span><span class="sq-sr"> on GitHub</span></a>
        <a v-if="studio" class="btn p" :href="studio" target="_self"><Ico k="studio" />Open in Studio</a>
        <a v-if="!page" class="ib xp" :href="pageUrl(item)" title="Open the recipe’s own page" aria-label="Open the recipe’s own page"><Ico k="expand" /></a>
      </div>
    </header>
    <p v-if="r.description" class="desc">{{ r.description }}</p>
    <dl class="facts" :class="`n${facts.length}`">
      <div v-for="f in facts" :key="f.k" :class="{ wide: f.k === 'Grind' }"><dt>{{ f.k }}</dt><dd>{{ f.v }}<small v-if="f.u">{{ f.u }}</small></dd><dd v-for="(l, i) in f.sub || []" :key="i" class="sub">{{ l }}</dd></div>
    </dl>

    <section v-if="esp && m.s" class="tlc" aria-label="The aim">
      <div class="tlh"><b>The aim</b><span class="meta">Stop weight and time window</span></div>
      <EspressoAim :item="item" :ch="page ? 240 : 210" />
      <p class="tln">No curve is drawn: a recipe sets the stop weight and the time window. Pressure and flow come from the machine’s profile.
        <template v-if="r.profile"> This one names {{ r.profile }}.</template><template v-else> This one names none, so the panel keeps its current profile.</template></p>
    </section>
    <section v-else-if="!esp && m.steps.length" ref="card" class="tlc" aria-label="The plan">
      <div class="tlh">
        <b>The plan</b><span class="meta">Water against time · {{ m.steps.length }} steps to {{ trim(m.total) }} g</span><span class="sp" />
        <div class="legend" aria-hidden="true"><span style="--c: var(--k-water)">Pour</span><span style="--c: var(--k-move)">Move</span><span style="--c: var(--k-wait)">Wait</span><span style="--c: var(--k-event)">Event</span><span class="lg-fin">Finish</span></div>
        <div class="transport"><button type="button" class="play" :aria-label="playing ? 'Pause' : 'Play the plan'" @click="play"><Ico :k="playing ? 'pause' : 'play'" /></button><span class="tc"><b>{{ clock(t) }}</b> / {{ clock(endT) }}</span></div>
      </div>
      <div v-if="page" class="mon" aria-live="off">
        <div class="mon-g"><b>{{ mon.g }}</b><small>g</small><span>of {{ trim(m.total) }} g · {{ mon.left }} g to go</span></div>
        <div class="mon-s"><span>Now</span><b>{{ mon.now }}</b></div>
        <div class="mon-s"><span>Next</span><b>{{ mon.next }}</b></div>
      </div>
      <PlanTimeline v-model:t="t" :item="item" :ch="page ? 250 : 210" @scrub="stop" />
    </section>

    <div class="cols">
      <section class="cl">
        <template v-if="esp">
          <h3>The shot</h3>
          <ul class="aimlist">
            <li><Ico k="cup" /><span><b>{{ trim(r.dose) }} g in, stop at {{ trim(r.yield) }} g</b><span>A 1:{{ trim(r.yield / r.dose) }} ratio. The stop follows the yield.</span></span></li>
            <li v-if="m.s"><Ico k="clock" /><span><b>{{ trim(m.s - m.tol) }}–{{ trim(m.s + m.tol) }} s</b><span>The window the panel’s pace reads: “Aim {{ m.s.toFixed(1) }} ± {{ m.tol.toFixed(1) }} s”.</span></span></li>
            <li><Ico k="therm" /><span><b>{{ r.temp !== undefined ? `${trim(r.temp)} °C` : 'Machine profile temperature' }}</b><span>{{ r.temp !== undefined ? 'Brew temperature for the machine.' : 'No temperature in the recipe: the machine profile’s is used.' }}</span></span></li>
          </ul>
          <figure class="cap shot">
            <img :src="SHOT" width="1024" height="600" loading="lazy" decoding="async" alt="The panel’s shot screen during an extraction: the cup weight against its stop, the time against the aim window, and the live chart.">
            <figcaption>The panel’s shot screen: the aim window behind the cup weight. <span>Firmware render, sample data.</span></figcaption>
          </figure>
        </template>
        <template v-else>
          <h3>Steps <span class="meta">{{ m.steps.length }}</span></h3>
          <ol class="steps">
            <li v-for="s in m.steps" :key="s.n" :class="{ on: cur && cur.at === s.at }" :style="{ '--c': `var(--k-${family(s.k)})` }">
              <button type="button" class="st-t" :aria-label="`Move the playhead to step ${s.n}, ${clock(s.at)}`" @click="seek(s)">{{ clock(s.at) }}</button>
              <span class="st-i" aria-hidden="true"><Ico :k="s.k" /><i>{{ s.n }}</i></span>
              <span class="st-m"><b><span class="sq-sr">Step {{ s.n }}: </span>{{ stepLabel(s) }}</b><span v-if="stepWhat(s)" class="st-w">{{ stepWhat(s) }}</span><span v-if="s.text" class="st-x">{{ s.text }}</span></span>
              <span v-if="isWater(s.k) && s.k !== 'bypass'" class="st-g">+{{ trim(s.add) }} g</span>
            </li>
          </ol>
        </template>
      </section>
      <aside class="cr">
        <figure class="cap">
          <img :src="capture.src" :width="capture.w" :height="capture.h" loading="lazy" decoding="async" :alt="capture.alt">
          <figcaption>{{ capture.cap }} <span>Firmware render, sample data.</span></figcaption>
        </figure>
        <p class="onp"><template v-if="!RELEASED">From the next firmware release, on</template><template v-else>On</template> your panel: <b>Recipes → Community → {{ cat }} → {{ r.name }}</b>, then <b>Save to my recipes</b>. It is added as a new recipe and changes nothing else.</p>
        <div class="more">
          <a :href="jsonUrl(item)" download><Ico k="dl" />Download JSON</a>
          <a :href="editUrl" rel="noopener"><Ico k="edit" />Suggest an edit</a>
          <a :href="reportUrl(r)" rel="noopener"><Ico k="flag" />Report a problem</a>
        </div>
        <p class="meta vm">Version {{ r.version }} · added {{ longDate(r.added) }} · <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a>
          <template v-if="r.sourceUrl"> · <a :href="r.sourceUrl" rel="nofollow ugc noopener" target="_blank">original source</a></template></p>
        <p v-if="!studio" class="meta vm">The studio writes pour-over and immersion recipes; an espresso recipe is saved on the panel as it is.</p>
      </aside>
    </div>
  </div>
</template>

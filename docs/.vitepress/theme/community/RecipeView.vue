<script setup>
// One community recipe: header, figures, the plan (or, for espresso, the
// aim), its steps and how to take it to the panel. Used in the browser's
// detail pane (/recipes/) and on the recipe's own page (/recipes/<id>).
// Recipe text only through interpolation, never v-html.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { CATEGORY_LABELS, count, endWords, range, clock, isWater, longDate, brewerModel, stepAt, stepLabel, stepWhat, nb, studioUrl, jsonUrl, pageUrl, trim, waterAt, family } from './model.mjs'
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
  const ends = M.after ? { k: 'Ends', v: clock(M.last), sub: [endWords('after_last_step')] }
    : { k: 'Ends', v: clock(M.target), sub: [M.max > M.min ? range(clock(M.min), clock(M.max)) : '', endWords(M.mode, R.brewer)].filter(Boolean) }
  return [
    { k: 'Dose', v: trim(R.dose), u: 'g' },
    { k: 'Water', v: trim(M.total), u: 'g', sub: R.bypass ? [`${trim(R.water)} g + ${trim(R.bypass)} g bypass`] : [] },
    { k: 'Ratio', v: `1:${trim(M.total / R.dose)}` }, { k: 'Temperature', v: trim(R.temp), u: '°C' }, ...g, ends,
  ]
})

// The figures sit in rows that each fill the pane's width. The number per
// row follows the pane (four widths, set in recipes.css); a short last row
// shares the width equally between its own figures, so five figures in rows
// of three read 3 + 2, each half of the width, never a gap beside them.
//   xl  over 900 px: all in one row (up to six)
//   l   701-900 px:  one row up to five, else rows of three
//   m   471-700 px:  one row up to four, else rows of three (four for 7 or 8)
//   s   470 px down: rows of two up to six, else three
// The grid has as many columns as both row lengths divide (six for 3 + 2).
const TIERS = {
  xl: n => (n <= 6 ? n : Math.ceil(n / 2)),
  l: n => (n <= 5 ? n : n <= 6 ? 3 : 4),
  m: n => (n <= 4 ? n : n <= 6 ? 3 : 4),
  s: n => (n <= 3 ? n : n <= 6 ? 2 : 3),
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a)
function rowsOf(n, c) {
  const last = n - c * (Math.ceil(n / c) - 1)
  const G = (c * last) / gcd(c, last)
  return { G, sp: Array.from({ length: n }, (_, i) => (i >= n - last && last < c ? G / last : G / c)), one: G / c }
}
const grid = computed(() => {
  const n = facts.value.length, style = {}, cells = facts.value.map(() => ({ style: {}, cls: [] }))
  for (const [t, f] of Object.entries(TIERS)) {
    const { G, sp, one } = rowsOf(n, f(n))
    style[`--c-${t}`] = G
    // A figure two columns wide or more keeps its notes on one line.
    sp.forEach((w, i) => { cells[i].style[`--a-${t}`] = w; if (w >= one * 2) cells[i].cls.push(`w-${t}`) })
  }
  return { style, cells }
})

// The legend names only the kinds of step this plan has.
const legend = computed(() => {
  const have = new Set(m.value.steps.map(x => family(x.k)))
  const all = [['water', 'Pour'], ['bloom', 'Bloom'], ['dilute', 'Dilute'], ['move', 'Move'], ['wait', 'Wait'], ['event', 'Event']].filter(([k]) => have.has(k)).map(([k, t]) => ({ k, t }))
  if (!m.value.after && m.value.max > m.value.min) all.push({ k: 'fin', t: 'Finish window' })
  return all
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
          <span v-if="sharedBy">Shared by <a :href="`https://github.com/${sharedBy}`" rel="nofollow noopener">{{ sharedBy }}</a></span>
          <span v-else>Shared by the Sipquel project</span><span><span class="sq-sr">, </span>added {{ longDate(r.added) }}</span>
          <!-- The like sits with who shared the recipe, so the header's
               actions are the same two on every recipe and the title keeps its room. -->
          <a v-if="liked" class="lkc" :href="issueUrl(item.issue)" rel="noopener" title="Like it with a thumbs-up on its GitHub issue" :aria-label="`Like on GitHub, ${count(item.likes)} ${item.likes === 1 ? 'like' : 'likes'}`"><Ico k="heart" /><b>{{ count(item.likes) }}</b><span>Like</span></a>
        </div>
      </div>
      <div class="dacts" :class="{ solo: !studio }">
        <a v-if="studio" class="btn p" :href="studio" target="_self"><Ico k="studio" />Open in Studio</a>
        <a v-if="!page" class="ib xp" :href="pageUrl(item)" title="Open the recipe’s own page" aria-label="Open the recipe’s own page"><Ico k="expand" /></a>
      </div>
    </header>
    <p v-if="r.description" class="desc">{{ nb(r.description) }}</p>
    <dl class="facts" :style="grid.style">
      <div v-for="(f, i) in facts" :key="f.k" :class="grid.cells[i].cls" :style="grid.cells[i].style"><dt>{{ f.k }}</dt><dd>{{ f.v }}<small v-if="f.u">{{ f.u }}</small></dd><dd v-for="(l, i) in f.sub || []" :key="i" class="sub">{{ l }}</dd></div>
    </dl>

    <section v-if="esp && m.s" class="tlc aimc" aria-label="The aim">
      <div class="tlh"><b>The aim</b><span class="meta">Stop weight and time window</span></div>
      <div class="aim-b">
        <EspressoAim :item="item" :ch="page ? 250 : 210" />
        <!-- What the chart draws, each beside its own mark. -->
        <dl class="aim-k">
          <div class="k-stop"><dt><i aria-hidden="true" />Stop</dt><dd>{{ trim(r.yield) }}&nbsp;g</dd><dd class="sub">{{ trim(r.dose) }}&nbsp;g in, a 1:{{ trim(r.yield / r.dose) }} ratio. The panel stops the shot at this weight.</dd></div>
          <div class="k-win"><dt><i aria-hidden="true" />Window</dt><dd>{{ range(trim(m.s - m.tol), trim(m.s + m.tol)) }}&nbsp;s</dd><dd class="sub">When the stop should come. The panel’s pace reads <span class="nw">“Aim {{ m.s.toFixed(1) }}&nbsp;±&nbsp;{{ m.tol.toFixed(1) }}&nbsp;s”</span>.</dd></div>
          <div class="k-pace"><dt><i aria-hidden="true" />Average pace</dt><dd>{{ range((r.yield / (m.s + m.tol)).toFixed(1), (r.yield / (m.s - m.tol)).toFixed(1)) }}&nbsp;g/s</dd><dd class="sub">From the first second to the stop, inside the window. A real shot starts slower, after its first drips.</dd></div>
        </dl>
      </div>
      <p class="tln">Pressure and flow come from the machine’s profile.<template v-if="r.profile"> This recipe names {{ r.profile }}.</template><template v-else> This recipe names none, so the panel keeps its current profile.</template></p>
    </section>
    <section v-else-if="!esp && m.steps.length" ref="card" class="tlc" aria-label="The plan">
      <div class="tlh">
        <b>The plan</b><span class="meta">{{ m.steps.length }} steps to {{ trim(m.total) }} g</span><span class="sp" />
        <div class="transport"><button type="button" class="play" :aria-label="playing ? 'Pause' : 'Play the plan'" @click="play"><Ico :k="playing ? 'pause' : 'play'" /></button><span class="tc"><b>{{ clock(t) }}</b> / {{ clock(endT) }}</span></div>
      </div>
      <div v-if="page" class="mon" aria-live="off">
        <div class="mon-g"><b>{{ mon.g }}</b><small>g</small><span>of {{ trim(m.total) }} g<template v-if="t > 0"> · {{ mon.left }} g to go</template></span></div>
        <div class="mon-s"><span>Now</span><b>{{ mon.now }}</b></div>
        <div class="mon-s"><span>Next</span><b>{{ mon.next }}</b></div>
      </div>
      <PlanTimeline v-model:t="t" :item="item" :ch="page ? 250 : 210" @scrub="stop" />
      <div class="tlf"><div class="legend" aria-hidden="true"><span v-for="l in legend" :key="l.k" :class="{ 'lg-fin': l.k === 'fin' }" :style="l.k === 'fin' ? null : { '--c': `var(--k-${l.k})` }">{{ l.t }}</span></div>
        <span class="meta">Drag the plan, or use the arrow keys, to read the water at any moment.</span></div>
    </section>

    <div class="cols" :class="{ solo: esp }">
      <section v-if="!esp" class="cl">
        <h3>Steps <span class="meta">{{ m.steps.length }}</span></h3>
        <ol class="steps">
          <li v-for="s in m.steps" :key="s.n" :class="{ on: cur && cur.at === s.at }" :style="{ '--c': `var(--k-${family(s.k)})` }">
            <button type="button" class="st-t" :aria-label="`Move the playhead to step ${s.n}, ${clock(s.at)}`" @click="seek(s)">{{ clock(s.at) }}</button>
            <span class="st-i" aria-hidden="true"><Ico :k="s.k" /><i>{{ s.n }}</i></span>
            <span class="st-m"><span class="st-l"><b><span class="sq-sr">Step {{ s.n }}: </span>{{ stepLabel(s) }}</b><span v-if="isWater(s.k)" class="st-g">+{{ trim(s.add) }}&nbsp;g</span></span><span v-if="stepWhat(s)" class="st-w">{{ stepWhat(s) }}</span><span v-if="s.text" class="st-x">{{ nb(s.text) }}</span></span>
          </li>
        </ol>
      </section>
      <aside class="cr">
        <div class="onp">
          <div class="onp-h">{{ RELEASED ? 'On your panel' : 'On your panel, from the next firmware release' }}</div>
          <ol class="path">
            <li>Recipes</li><li>Community</li><li>{{ cat }}</li><li class="nm">{{ r.name }}</li><li class="sv">Save to my recipes</li>
          </ol>
          <p>It is added as a new recipe and changes nothing else.</p>
        </div>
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

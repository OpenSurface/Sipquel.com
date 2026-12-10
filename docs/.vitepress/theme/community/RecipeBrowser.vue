<script setup>
// The community recipe browser on /recipes/: filters, the list (or the same
// list compared on one time scale) and the chosen recipe beside it. Data comes
// from recipes.data.mjs at build time, so the page and its first recipe are
// static HTML; every row is a link to the recipe's own page, /recipes/<id>.
// The chosen tab and recipe live in the address's hash (#/pour-over/<id>).
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { data } from './recipes.data.mjs'
import { BREWER_LABELS, CATEGORY_LABELS, CAT_ORDER, clock, count, enrich, pageUrl, range, trim, waterAt } from './model.mjs'
import { REPO_URL } from '../../../../community/tools/labels.mjs'
import { credit } from './credit.mjs'
import BrewerPhoto from './BrewerPhoto.vue'
import Ico from './Ico.vue'
import MiniPlan from './MiniPlan.vue'
import RecipeView from './RecipeView.vue'
import { useNightPage } from './dark.mjs'
import { browsing } from './state.mjs'
import './recipes.css'

useNightPage()
const ITEMS = data.items.map(enrich)
// Likes show only when the counts are current; otherwise no numbers at all.
const likesLive = !data.ratingsUnavailable && !data.ratingsStale && data.items.some(i => i.issue)
const SUBMIT_FORM = `${REPO_URL}/issues/new?template=submit-recipe.yml`
const counts = Object.fromEntries(CAT_ORDER.map(c => [c, ITEMS.filter(i => i.category === c).length]))

const cat = ref(CAT_ORDER[0])
const brewers = ref([])
const ratio = ref(null)
const time = ref(null)
const sort = ref(likesLive ? 'liked' : 'name')
const q = ref('')
const sel = ref(null)
const view = ref('list') // on a phone: the list, or one recipe full screen
const sheet = ref(false)
const mode = ref('list') // the list, or the list compared on one time scale

const words = computed(() => q.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean))
const matchQ = i => {
  const text = `${i.r.name} ${i.r.author} ${i.r.brewer || ''} ${BREWER_LABELS[i.brewer] || ''} ${i.r.profile || ''}`.toLocaleLowerCase()
  return words.value.every(w => text.includes(w))
}
// With a search, each method shows how many of its recipes match it.
const qCounts = computed(() => Object.fromEntries(CAT_ORDER.map(c => [c, words.value.length ? ITEMS.filter(i => i.category === c && matchQ(i)).length : counts[c]])))
const elsewhere = computed(() => (words.value.length ? CAT_ORDER.filter(c => c !== cat.value && qCounts.value[c]).map(c => ({ c, items: ITEMS.filter(i => i.category === c && matchQ(i)) })) : []))
const inCat = computed(() => ITEMS.filter(i => i.category === cat.value))
// The filters count what the search leaves: each facet counts the recipes
// that match the search and the other facets, so the filters and the list agree.
const inRange = (key, i) => { const r = key === 'ratio' ? ratio.value : time.value; return !r || (i[key] >= r[0] - 1e-6 && i[key] <= r[1] + 1e-6) }
const byBrewer = i => !brewers.value.length || brewers.value.includes(i.brewer)
const searched = computed(() => inCat.value.filter(matchQ))
// Every brewer of the tab stays listed, in one order (most recipes first),
// so the list never jumps as a search narrows it; one the search rules out
// reads 0 and dims.
const brewerOrder = computed(() => {
  const all = {}
  for (const i of inCat.value) if (i.brewer && BREWER_LABELS[i.brewer]) all[i.brewer] = (all[i.brewer] || 0) + 1
  return Object.keys(all).sort((a, b) => all[b] - all[a] || BREWER_LABELS[a].localeCompare(BREWER_LABELS[b]))
})
const brewerCounts = computed(() => {
  const n = Object.fromEntries(brewerOrder.value.map(k => [k, 0]))
  for (const i of searched.value) if (n[i.brewer] !== undefined && inRange('ratio', i) && inRange('time', i)) n[i.brewer]++
  return brewerOrder.value.map(k => ({ k, label: BREWER_LABELS[k], n: n[k], item: { brewer: k } }))
})
const bounds = key => { const v = inCat.value.map(i => i[key]).filter(Number.isFinite); return v.length ? [Math.min(...v), Math.max(...v)] : [0, 0] }
const active = computed(() => brewers.value.length > 0 || !!ratio.value || !!time.value)
const shown = computed(() => {
  const list = searched.value.filter(i => byBrewer(i) && inRange('ratio', i) && inRange('time', i))
  if (sort.value === 'newest') return [...list].sort((a, b) => (b.added > a.added ? 1 : b.added < a.added ? -1 : a.id < b.id ? -1 : 1))
  if (sort.value === 'name') return [...list].sort((a, b) => a.r.name.localeCompare(b.r.name))
  return list // the catalogue is already most liked first
})
const current = computed(() => shown.value.find(i => i.id === sel.value) || shown.value[0] || null)

// ---- ranges --------------------------------------------------------------
const fmt = (key, v) => (key === 'ratio' ? `1:${trim(v)}` : cat.value === 'espresso' ? `${trim(v)} s` : clock(v))
const ranges = computed(() => ['ratio', 'time'].map(key => {
  const [lo, hi] = bounds(key)
  if (!(hi > lo)) return null
  const set = key === 'ratio' ? ratio.value : time.value
  const cur = set || [lo, hi]
  const pos = v => ((v - lo) / (hi - lo)) * 100
  // Unset, the headline and the bar give the span of the recipes the list
  // shows (a search for one author may leave a single ratio); set, the range.
  const vals = shown.value.map(i => i[key]).filter(Number.isFinite)
  const ext = set ? cur : vals.length ? [Math.min(...vals), Math.max(...vals)] : null
  // One dot per recipe; recipes at about the same value stack, so the strip reads as a histogram.
  const seen = {}
  // The strip shows the recipes the search and the other filters leave.
  const other = key === 'ratio' ? 'time' : 'ratio'
  const dots = searched.value.filter(i => byBrewer(i) && inRange(other, i)).map(i => i[key]).sort((a, b) => a - b).map(v => {
    const b = Math.round(pos(v) / 4); const n = (seen[b] = (seen[b] || 0) + 1)
    return { left: pos(v), bottom: (n - 1) * 7, on: v >= cur[0] - 1e-6 && v <= cur[1] + 1e-6 }
  })
  const one = ext && Math.abs(ext[1] - ext[0]) < 1e-6
  const head = !ext ? 'No match' : one ? fmt(key, ext[0]) : range(fmt(key, ext[0]), fmt(key, ext[1]))
  // The blue fill runs between the two thumbs, always. When the search
  // leaves a narrower span than they allow, that span is a soft band behind
  // the track, under the headline that names it.
  const band = !set && ext && (ext[0] > lo + 1e-6 || ext[1] < hi - 1e-6) ? { from: Math.max(0, pos(ext[0]) - (one ? 4 : 0)), to: Math.min(100, pos(ext[1]) + (one ? 4 : 0)) } : null
  return { key, label: key === 'ratio' ? 'Ratio' : cat.value === 'espresso' ? 'Shot time' : 'Brew time', lo, hi, cur, head, none: !ext, step: stepOf(key, lo, hi), dots, from: pos(cur[0]), to: pos(cur[1]), band }
}).filter(Boolean))
// A place on the slider's track, which runs between the thumbs' centres (8 px in from each end).
const onTrack = f => `calc(8px + (100% - 16px) * ${(f / 100).toFixed(4)})`
// A step that fits the range: a 28-30 s shot-time range cannot step by 5.
const stepOf = (key, lo, hi) => (key === 'ratio' ? 0.1 : (hi - lo) % 5 ? 1 : 5)
function setRange(key, end, value) {
  const [lo, hi] = bounds(key)
  const cur = [...(((key === 'ratio' ? ratio.value : time.value)) || [lo, hi])]
  // The slider's grid starts at the lowest value, so the highest may sit
  // between two steps: a thumb within a step of an end means that end.
  const st = stepOf(key, lo, hi)
  let v = +value
  if (v > hi - st * 0.999) v = hi
  if (v < lo + st * 0.999) v = lo
  cur[end] = v
  if (cur[0] > cur[1]) cur[end] = cur[1 - end]
  const next = cur[0] <= lo && cur[1] >= hi ? null : cur
  if (key === 'ratio') ratio.value = next; else time.value = next
}

// ---- actions -------------------------------------------------------------
// The address keeps the tab and the chosen recipe: #/pour-over/<id>, or on a
// phone's list just #/pour-over. Choosing a tab or a recipe adds a history
// entry (Back returns to the one before); the entries carry no state, so
// VitePress's router leaves them to this page (popstate below).
const phone = ref(false)
const hashNow = () => `#/${cat.value}${sel.value && current.value && (!phone.value || view.value === 'detail') ? '/' + current.value.id : ''}`
let depth = 0 // entries this page has added, for the phone's back button
let seen = '' // Back fires popstate and hashchange: the second finds nothing new
function writeHash(push = false) {
  const h = hashNow()
  if (h === location.hash) return
  seen = h
  if (push) {
    // The entry being left keeps where the page was: VitePress's router
    // scrolls there when Back returns to it (its state is not null), so a
    // phone comes back to the list where it was, not at the top.
    history.replaceState({ ...(history.state || {}), scrollPosition: window.scrollY }, '')
    history.pushState(null, '', h); depth++
  } else history.replaceState(history.state, '', h)
}
const moved = ref('') // the tab a search moved away from, for the note above the list
function useCat(c) { cat.value = c; brewers.value = []; ratio.value = time.value = null; sel.value = null }
function setCat(c) { if (c === cat.value) return; useCat(c); moved.value = ''; writeHash(true) }
function toggleBrewer(k) { brewers.value = brewers.value.includes(k) ? brewers.value.filter(x => x !== k) : [...brewers.value, k] }
function clearFilters() { brewers.value = []; ratio.value = time.value = null }
function reset() { clearFilters(); q.value = '' }
// A search that leaves the open tab empty moves to the first tab it matches,
// and says so; choosing a tab by hand stays there.
watch(words, w => {
  if (!w.length) { moved.value = ''; return }
  if (qCounts.value[cat.value]) return
  const to = CAT_ORDER.find(c => qCounts.value[c])
  if (!to) return
  moved.value = moved.value || cat.value
  useCat(to); writeHash()
})
const detailEl = ref(null)
let listY = 0
// On a phone's list, the recipe last opened keeps a quiet mark after Back,
// so the list shows where you were. Back may hand the page to VitePress's
// router, which draws it afresh, so the id is kept for the tab's session; it
// is read back only when the page is returned to (Back or Forward), never on
// a fresh visit.
const lastId = ref(null)
watch(lastId, v => { try { v && sessionStorage.setItem('rx-last', v) } catch {} })
function pick(ev, it) {
  // target="_self" keeps VitePress's router out; modified clicks still open the page.
  if (ev.button > 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return
  ev.preventDefault()
  if (phone.value) listY = window.scrollY
  sel.value = it.id
  lastId.value = it.id
  view.value = 'detail'
  mode.value = 'list' // a recipe picked from the comparison opens beside the list
  writeHash(true)
  if (phone.value) window.scrollTo(0, 0)
  else if (detailEl.value && detailEl.value.getBoundingClientRect().top < 64) detailEl.value.scrollIntoView({ block: 'start' })
}
// Read the address: on load, and when Back, Forward or an edited address
// changes it while the page is open.
function readHash() {
  const h = location.hash.replace(/^#\/?/, '').split('/')
  const c = CATEGORY_LABELS[h[0]] ? h[0] : CAT_ORDER[0]
  if (c !== cat.value) { useCat(c); moved.value = '' }
  const id = h[1] && ITEMS.some(i => i.id === h[1] && i.category === c) ? h[1] : null
  // An address that names a recipe shows it: a search or filter left over
  // from before that would hide it is cleared.
  if (id && !shown.value.some(i => i.id === id)) { q.value = ''; clearFilters(); moved.value = '' }
  sel.value = id
  if (id) lastId.value = id
  const was = view.value
  view.value = id ? 'detail' : 'list'
  return was
}
function onPop() {
  if (location.hash && !location.hash.startsWith('#/')) return // #how and other anchors
  if (location.hash === seen) return
  seen = location.hash
  if (depth > 0) depth--
  const was = readHash()
  if (phone.value && was === 'detail' && view.value === 'list') nextTick(() => window.scrollTo(0, listY))
}
// The filter sheet is a modal dialog: focus moves into it, Tab stays in it,
// Escape closes it, and focus goes back to the Filters button.
const sheetEl = ref(null)
const fbtn = ref(null)
const focusables = () => [...sheetEl.value.querySelectorAll('button, input, a[href]')].filter(e => !e.disabled && e.offsetParent !== null)
function openSheet() { sheet.value = true; nextTick(() => { const f = sheetEl.value && sheetEl.value.querySelector('.sheet-h button'); f && f.focus() }) }
function closeSheet() { sheet.value = false; nextTick(() => fbtn.value && fbtn.value.focus()) }
function sheetKey(ev) {
  if (ev.key === 'Escape') { ev.preventDefault(); closeSheet(); return }
  if (ev.key !== 'Tab') return
  const f = focusables(); if (!f.length) return
  const first = f[0], last = f[f.length - 1]
  if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus() } else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus() }
}
function back() {
  if (depth > 0) { history.back(); return } // popstate restores the list
  view.value = 'list'; writeHash(); window.scrollTo(0, listY)
}

let mq = null
const onMq = () => { phone.value = mq.matches; nextTick(chipsScroll) }
onMounted(() => {
  mq = matchMedia('(max-width: 900px)'); onMq(); mq.addEventListener('change', onMq)
  // A history entry the page is returned to carries the scroll position it
  // was left at (this page and VitePress's router both save it on leaving);
  // a fresh visit's entry has none.
  const returned = history.state && typeof history.state.scrollPosition === 'number'
  if (returned) try { lastId.value = sessionStorage.getItem('rx-last') } catch {}
  readHash(); seen = location.hash
  // From a recipe's page ("All 3 immersion recipes"): that recipe stays
  // chosen, and a phone shows the list with its row in view, not the recipe again.
  let from = null
  try { from = sessionStorage.getItem('rx-list'); sessionStorage.removeItem('rx-list') } catch {}
  if (from && from === sel.value && phone.value) {
    view.value = 'list'; writeHash()
    nextTick(() => { const el = document.querySelector(`.rx .row[href="/recipes/${from}"]`); el && el.scrollIntoView({ block: 'center' }) })
  }
  addEventListener('popstate', onPop); addEventListener('hashchange', onPop)
  browsing.value = cat.value
  nextTick(chipsScroll)
  // The head script hid the browser on a load with another tab in the hash,
  // so the server's pour-over list never shows (or takes a tap) first.
  nextTick(() => document.documentElement.classList.remove('rx-wait'))
})
// On a phone the chosen recipe takes the whole screen; the page header and
// the sharing notes step aside (recipes.css, html.rx-detail).
watch([view, phone], () => document.documentElement.classList.toggle('rx-detail', view.value === 'detail' && phone.value))
watch(cat, c => { browsing.value = c; chipsEl.value && (chipsEl.value.scrollLeft = 0); nextTick(chipsScroll) })
// The brewer chips scroll sideways on a narrow screen: the end that has more
// fades, with a button there that scrolls on.
const chipsEl = ref(null)
const chipsMore = ref({ l: false, r: false })
function chipsScroll() {
  const el = chipsEl.value
  if (!el) return
  chipsMore.value = { l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 }
}
function chipsOn() { const el = chipsEl.value; el && el.scrollBy({ left: el.clientWidth * 0.7, behavior: 'smooth' }) }
onBeforeUnmount(() => { browsing.value = null })
onBeforeUnmount(() => { mq && mq.removeEventListener('change', onMq); removeEventListener('popstate', onPop); removeEventListener('hashchange', onPop); document.documentElement.classList.remove('rx-detail') })

// ---- compare: every recipe of the tab on one time scale -------------------
// The scale covers the tab's longest recipe, unless that one is over twice the
// next: then the next sets it and the long one runs off the end, so short
// brews (AeroPress) stay readable.
const cmpBox = ref(null)
const cmpW = ref(320)
// A wide comparison gives each row a column for its name and figures, left
// of a taller curve, so the figures sit by the name and the curves keep a shape.
const cmpWide = ref(false)
let ro = null
watch(cmpBox, el => {
  ro && ro.disconnect()
  if (!el) return
  const set = () => { cmpWide.value = el.clientWidth >= 640; nextTick(() => { const r = el.querySelector('.cmp-ruler'); cmpW.value = Math.max(200, r ? r.clientWidth : el.clientWidth - 32) }) }
  set(); ro = new ResizeObserver(set); ro.observe(el)
})
onBeforeUnmount(() => ro && ro.disconnect())
const scale = computed(() => {
  const ts = shown.value.map(i => (i.m.espresso ? i.m.s + i.m.tol : i.m.end)).sort((a, b) => b - a)
  let top = ts[0] || 60
  if (ts.length > 1 && ts[0] > ts[1] * 2) top = ts[1] * 1.15
  const espresso = cat.value === 'espresso'
  let step = espresso ? 10 : 30
  for (const c of espresso ? [10, 20] : [30, 60, 120, 300]) { step = c; if (cmpW.value / Math.ceil(top / c) >= 52) break }
  const tMax = top * 1.04
  const ticks = []
  for (let t = 0; t <= tMax; t += step) ticks.push({ t, x: (t / tMax) * cmpW.value, label: espresso ? `${t} s` : clock(t) })
  const gMax = same.value ? Math.max(...shown.value.map(i => i.m.total)) : 0
  return { tMax, ticks, gMax }
})
const same = ref(false) // each recipe's own water, or every one on the same grams
const cursor = ref(null)
function cmpMove(ev) {
  const track = cmpBox.value && cmpBox.value.querySelector('.cmp-ruler')
  if (!track) return
  const b = track.getBoundingClientRect()
  const f = (ev.clientX - b.left) / b.width
  cursor.value = f < 0 || f > 1 ? null : f * scale.value.tMax
}
function cmpKey(ev) {
  const d = { ArrowRight: 5, ArrowLeft: -5 }[ev.key]
  if (!d) return
  ev.preventDefault()
  cursor.value = Math.max(0, Math.min(scale.value.tMax, (cursor.value ?? 0) + d))
}
const over = computed(() => shown.value.filter(i => (i.m.espresso ? i.m.s : i.m.end) > scale.value.tMax).map(i => i.r.name))
const atCursor = it => (cursor.value === null || it.m.espresso ? '' : `${Math.round(waterAt(it.m, cursor.value))} g`)
</script>

<template>
  <div class="app" :class="{ 'is-compare': mode === 'compare', 'is-empty': !shown.length }" :data-view="view">
    <aside class="rail" aria-label="Filters">
      <div class="fg"><div class="fl">Method</div>
        <div class="meth" role="group" aria-label="Recipe type">
          <button v-for="c in CAT_ORDER" :key="c" type="button" :aria-pressed="cat === c" @click="setCat(c)"><Ico :k="c === 'espresso' ? 'cup' : c === 'immersion' ? 'steep' : 'pour'" /><span>{{ CATEGORY_LABELS[c] }}</span><b :class="{ none: !qCounts[c] }">{{ qCounts[c] }}</b></button>
        </div>
      </div>
      <div v-if="brewerCounts.length" class="fg"><div class="fl">Brewer</div>
        <div class="blist" role="group" aria-label="Brewer">
          <button v-for="b in brewerCounts" :key="b.k" type="button" :class="{ zero: !b.n }" :aria-pressed="brewers.includes(b.k)" @click="toggleBrewer(b.k)"><span class="ck" /><BrewerPhoto :item="b.item" class="xs" /><span>{{ b.label }}</span><b>{{ b.n }}</b></button>
        </div>
      </div>
      <div v-for="g in ranges" :key="g.key" class="fg">
        <div class="rg" :class="{ none: g.none }">
          <div class="rg-h"><span>{{ g.label }}</span><b :class="{ none: g.none }">{{ g.head }}</b></div>
          <div class="rg-dots" aria-hidden="true"><i v-for="(d, i) in g.dots" :key="i" :class="{ on: d.on }" :style="{ left: d.left + '%', bottom: d.bottom + 'px' }" /></div>
          <div class="rg-t"><span v-if="g.band" class="rg-band" :style="{ left: onTrack(g.band.from), right: onTrack(100 - g.band.to) }" /><span class="rg-fill" :style="{ left: onTrack(g.from), right: onTrack(100 - g.to) }" />
            <input type="range" :min="g.lo" :max="g.hi" :step="g.step" :value="g.cur[0]" :aria-label="`${g.label}, lowest`" :aria-valuetext="fmt(g.key, g.cur[0])" @input="setRange(g.key, 0, $event.target.value)">
            <input type="range" :min="g.lo" :max="g.hi" :step="g.step" :value="g.cur[1]" :aria-label="`${g.label}, highest`" :aria-valuetext="fmt(g.key, g.cur[1])" @input="setRange(g.key, 1, $event.target.value)"></div>
          <div class="rg-s" aria-hidden="true"><span>{{ fmt(g.key, g.lo) }}</span><span>{{ fmt(g.key, g.hi) }}</span></div>
        </div>
      </div>
      <div class="fg fsort"><div class="fl">Sort</div>
        <div class="seg" role="group" aria-label="Sort">
          <button v-if="likesLive" type="button" :aria-pressed="sort === 'liked'" @click="sort = 'liked'">Most liked</button>
          <button type="button" :aria-pressed="sort === 'newest'" @click="sort = 'newest'">Newest</button>
          <button type="button" :aria-pressed="sort === 'name'" @click="sort = 'name'">A–Z</button>
        </div>
      </div>
      <button v-if="active" type="button" class="reset" @click="reset"><Ico k="x" />Clear filters</button>
    </aside>

    <section class="list" aria-label="Recipes">
      <div class="mtabs">
        <div class="seg" role="group" aria-label="Recipe type"><button v-for="c in CAT_ORDER" :key="c" type="button" :aria-pressed="cat === c" @click="setCat(c)">{{ CATEGORY_LABELS[c] }} <b :class="{ none: !qCounts[c] }">{{ qCounts[c] }}</b></button></div>
        <div v-if="brewerCounts.length > 1" class="mchips-w" :class="{ 'more-l': chipsMore.l, 'more-r': chipsMore.r }">
          <div ref="chipsEl" class="mchips" role="group" aria-label="Brewer" @scroll.passive="chipsScroll">
            <button v-for="b in brewerCounts" :key="b.k" type="button" class="chip" :class="{ zero: !b.n }" :aria-pressed="brewers.includes(b.k)" @click="toggleBrewer(b.k)"><BrewerPhoto :item="b.item" class="xs" />{{ b.label }}<b>{{ b.n }}</b></button>
          </div>
          <button type="button" class="mch-on" tabindex="-1" aria-hidden="true" @click="chipsOn"><Ico k="chev" /></button>
        </div>
      </div>
      <div class="lh">
        <label class="srch"><Ico k="search" /><input v-model="q" class="in" type="search" placeholder="Name, author or brewer" autocomplete="off" spellcheck="false" aria-label="Search recipes"></label>
        <button ref="fbtn" type="button" class="ib fbtn" aria-label="Filters" aria-haspopup="dialog" :aria-expanded="sheet" @click="openSheet"><Ico k="filter" /><span v-if="active" class="dotb" /></button>
      </div>
      <p v-if="moved && words.length" class="moved">No {{ CATEGORY_LABELS[moved].toLowerCase() }} recipe matches “{{ q.trim() }}”; these are {{ CATEGORY_LABELS[cat].toLowerCase() }} recipes.</p>
      <div class="lmeta">
        <span>{{ shown.length === inCat.length ? `${inCat.length} ${CATEGORY_LABELS[cat].toLowerCase()} recipes` : `${shown.length} of ${inCat.length}` }}</span>
        <div class="seg vsw" role="group" aria-label="View"><button type="button" :disabled="!shown.length" :aria-pressed="mode === 'list'" @click="mode = 'list'"><Ico k="list" />List</button><button type="button" :disabled="!shown.length" :aria-pressed="mode === 'compare'" @click="mode = 'compare'"><Ico k="compare" />Compare</button></div>
      </div>
      <div v-if="mode === 'compare' && shown.length" ref="cmpBox" class="cmp" :class="{ wide: cmpWide }" tabindex="0" aria-label="The recipes on one time scale. Move the pointer, or use the arrow keys, to read each one's water at that time."
        @pointermove="cmpMove" @pointerdown="cmpMove" @pointerleave="cursor = null" @keydown="cmpKey">
        <div class="cmp-bar"><span>Water against time, on one time scale</span><div class="seg vsw" role="group" aria-label="Water scale"><button type="button" :aria-pressed="!same" @click="same = false">Own water</button><button type="button" :aria-pressed="same" @click="same = true">Same grams</button></div></div>
        <div class="cmp-ruler" aria-hidden="true"><span v-for="k in scale.ticks" :key="k.t" :class="{ e: k.x > cmpW - 24, off: cursor !== null && Math.abs(k.x - (cursor / scale.tMax) * cmpW) < 34 }" :style="{ left: k.x + 'px' }">{{ k.label }}</span><b v-if="cursor !== null" class="cmp-knob" :style="{ left: (cursor / scale.tMax) * 100 + '%' }">{{ cat === 'espresso' ? trim(cursor) + ' s' : clock(cursor) }}</b></div>
        <div class="cmp-rows">
          <a v-for="it in shown" :key="it.id" class="crow" :class="{ on: current && current.id === it.id }" target="_self" :href="pageUrl(it)" :aria-current="current && current.id === it.id ? 'true' : undefined" @click="pick($event, it)">
            <span class="crow-h"><BrewerPhoto :item="it" :class="cmpWide ? 'sm' : 'xs'" /><span class="crow-t"><b>{{ it.r.name }}</b><span class="crow-f">{{ it.s.amounts }} · {{ it.s.ratio }} · {{ it.s.time }}</span></span><span v-if="atCursor(it)" class="crow-g">{{ atCursor(it) }}</span></span>
            <MiniPlan :item="it" :w="cmpW" :h="cmpWide ? 60 : 40" :t-max="scale.tMax" :g-max="scale.gMax" />
          </a>
          <span v-if="cursor !== null" class="cmp-cur" :style="{ left: `calc(var(--cp) + var(--ci) + ${(cursor / scale.tMax) * cmpW}px)` }" aria-hidden="true" />
        </div>
        <p class="cmp-note">{{ same ? `Every recipe on one water scale, 0 to ${trim(scale.gMax)} g,` : 'Each recipe drawn to its own water,' }} on one time scale<template v-if="over.length">; {{ over.join(' and ') }} {{ over.length > 1 ? 'run' : 'runs' }} off its right edge</template>.</p>
      </div>
      <div v-else class="rows">
        <a v-for="it in shown" :key="it.id" class="row" :class="{ on: current && current.id === it.id && (!phone || sel === it.id), seen: phone && !sel && lastId === it.id }" target="_self" :href="pageUrl(it)" :aria-current="current && current.id === it.id ? 'true' : undefined" @click="pick($event, it)">
          <BrewerPhoto :item="it" class="sm" />
          <span class="rw-t"><b class="rw-n">{{ it.r.name }}</b><span class="rw-c">{{ credit(it.r) }}</span>
            <span class="rw-f"><span>{{ it.s.amounts }}</span><span>{{ it.s.ratio }}</span><span>{{ it.s.time }}</span></span></span>
          <span class="rw-r"><MiniPlan :item="it" /><span v-if="likesLive && it.issue" class="likes" :aria-label="`${count(it.likes)} likes`"><Ico k="heart" />{{ count(it.likes) }}</span></span>
        </a>
        <a class="row share" :href="SUBMIT_FORM" rel="noopener"><span class="ph sm plus" aria-hidden="true"><Ico k="plus" /></span><span class="rw-t"><b class="rw-n">Share a recipe</b><span class="rw-c">A form on GitHub; a bot checks it</span></span></a>
      </div>
    </section>

    <div v-if="!shown.length" class="nores" role="status">
      <span class="nores-i" aria-hidden="true"><Ico k="search" /></span>
      <h2 v-if="words.length && !elsewhere.length && !active">Nothing in the library matches “{{ q.trim() }}”</h2>
      <h2 v-else-if="words.length">No {{ CATEGORY_LABELS[cat].toLowerCase() }} recipe matches “{{ q.trim() }}”{{ active ? ' with these filters' : '' }}</h2>
      <h2 v-else>No {{ CATEGORY_LABELS[cat].toLowerCase() }} recipe matches these filters</h2>
      <p v-if="words.length && !elsewhere.length && !active">Search by a recipe’s name, its author or its brewer: V60, AeroPress, Chemex.</p>
      <p v-else-if="elsewhere.length">{{ elsewhere.length > 1 ? 'It matches in other methods:' : 'It matches in another method:' }}</p>
      <p v-else>Widen a range or untick a brewer.</p>
      <div v-if="elsewhere.length" class="nores-g">
        <button v-for="e in elsewhere" :key="e.c" type="button" @click="setCat(e.c)"><b>{{ CATEGORY_LABELS[e.c] }}<i>{{ e.items.length }}</i></b><span>{{ e.items.map(i => i.r.name).join(' · ') }}</span><Ico k="chev" /></button>
      </div>
      <div class="nores-a">
        <button v-if="words.length" type="button" class="btn s" @click="q = ''"><Ico k="x" />Clear the search</button>
        <button v-if="active" type="button" class="btn s" @click="clearFilters"><Ico k="x" />Clear filters</button>
        <a class="btn g nores-sh" :href="SUBMIT_FORM" rel="noopener"><Ico k="plus" />Share a recipe</a>
      </div>
    </div>
    <article ref="detailEl" class="detail" aria-live="polite">
      <RecipeView v-if="current" :key="current.id" :item="current" :likes-live="likesLive" @back="back" />
    </article>

    <div ref="sheetEl" class="sheet" :class="{ open: sheet }" role="dialog" aria-modal="true" aria-label="Filters" :aria-hidden="!sheet" @click.self="closeSheet" @keydown="sheetKey">
      <div class="sheet-p">
        <div class="sheet-h"><b>Filters</b><button type="button" class="btn s sm" @click="closeSheet">Done</button></div>
        <div class="fg"><div class="fl">Method</div>
          <div class="meth" role="group" aria-label="Recipe type"><button v-for="c in CAT_ORDER" :key="c" type="button" :aria-pressed="cat === c" @click="setCat(c)"><Ico :k="c === 'espresso' ? 'cup' : c === 'immersion' ? 'steep' : 'pour'" /><span>{{ CATEGORY_LABELS[c] }}</span><b :class="{ none: !qCounts[c] }">{{ qCounts[c] }}</b></button></div>
        </div>
        <div v-if="brewerCounts.length" class="fg"><div class="fl">Brewer</div>
          <div class="blist" role="group" aria-label="Brewer"><button v-for="b in brewerCounts" :key="b.k" type="button" :class="{ zero: !b.n }" :aria-pressed="brewers.includes(b.k)" @click="toggleBrewer(b.k)"><span class="ck" /><BrewerPhoto :item="b.item" class="xs" /><span>{{ b.label }}</span><b>{{ b.n }}</b></button></div>
        </div>
        <div v-for="g in ranges" :key="g.key" class="fg">
          <div class="rg" :class="{ none: g.none }">
            <div class="rg-h"><span>{{ g.label }}</span><b :class="{ none: g.none }">{{ g.head }}</b></div>
            <div class="rg-dots" aria-hidden="true"><i v-for="(d, i) in g.dots" :key="i" :class="{ on: d.on }" :style="{ left: d.left + '%', bottom: d.bottom + 'px' }" /></div>
            <div class="rg-t"><span v-if="g.band" class="rg-band" :style="{ left: onTrack(g.band.from), right: onTrack(100 - g.band.to) }" /><span class="rg-fill" :style="{ left: onTrack(g.from), right: onTrack(100 - g.to) }" />
              <input type="range" :min="g.lo" :max="g.hi" :step="g.step" :value="g.cur[0]" :aria-label="`${g.label}, lowest`" :aria-valuetext="fmt(g.key, g.cur[0])" @input="setRange(g.key, 0, $event.target.value)">
              <input type="range" :min="g.lo" :max="g.hi" :step="g.step" :value="g.cur[1]" :aria-label="`${g.label}, highest`" :aria-valuetext="fmt(g.key, g.cur[1])" @input="setRange(g.key, 1, $event.target.value)"></div>
            <div class="rg-s" aria-hidden="true"><span>{{ fmt(g.key, g.lo) }}</span><span>{{ fmt(g.key, g.hi) }}</span></div>
          </div>
        </div>
        <div class="fg fsort"><div class="fl">Sort</div>
          <div class="seg" role="group" aria-label="Sort">
            <button v-if="likesLive" type="button" :aria-pressed="sort === 'liked'" @click="sort = 'liked'">Most liked</button>
            <button type="button" :aria-pressed="sort === 'newest'" @click="sort = 'newest'">Newest</button>
            <button type="button" :aria-pressed="sort === 'name'" @click="sort = 'name'">A–Z</button>
          </div>
        </div>
        <button v-if="active" type="button" class="reset" @click="reset"><Ico k="x" />Clear filters</button>
      </div>
    </div>
  </div>
</template>

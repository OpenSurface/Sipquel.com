<script setup>
// One community recipe's own page: /recipes/<id>. The panel's "Rate on
// GitHub" fallback and every recipe row link here, so the address stays the
// same for a recipe's lifetime. Below the recipe, more of its kind on one
// time scale, so they compare directly.
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { data } from './recipes.data.mjs'
import { BREWER_LABELS, CATEGORY_LABELS, clock, enrich, pageUrl } from './model.mjs'
import { credit } from './credit.mjs'
import { useNightPage } from './dark.mjs'
import BrewerPhoto from './BrewerPhoto.vue'
import Ico from './Ico.vue'
import MiniPlan from './MiniPlan.vue'
import RecipeView from './RecipeView.vue'
import './recipes.css'

const props = defineProps({ id: { type: String, required: true } })
useNightPage()
const ITEMS = data.items.map(enrich)
const likesLive = !data.ratingsUnavailable && !data.ratingsStale && data.items.some(i => i.issue)
const item = computed(() => ITEMS.find(i => i.id === props.id))
const cat = computed(() => item.value && CATEGORY_LABELS[item.value.category])
// Back to the browser with this recipe chosen. On a phone the browser opens
// on its list (with this recipe's row in view) rather than on the recipe
// again: the click leaves a one-time note for it (RecipeBrowser).
const back = computed(() => item.value && `/recipes/#/${item.value.category}/${item.value.id}`)
function toList() { try { sessionStorage.setItem('rx-list', props.id) } catch {} }
// The shared ruler's width, measured, so its step suits it: on a phone a
// 9-minute scale steps by 3 minutes, not 1.
const rulerEl = ref(null)
const rulerW = ref(720)
let ro = null
watch(rulerEl, el => { ro && ro.disconnect(); if (el) { const set = () => { rulerW.value = el.clientWidth || 720 }; set(); ro = new ResizeObserver(set); ro.observe(el) } })
onBeforeUnmount(() => ro && ro.disconnect())
const inCat = computed(() => (item.value ? ITEMS.filter(i => i.category === item.value.category) : []))
// Up to four of its kind, the same brewer first. A pour-over or immersion
// recipe heads the list as "This recipe", so its plan compares with theirs;
// an espresso recipe's own aim is already drawn above, so only others show.
const more = computed(() => {
  const it = item.value
  if (!it) return null
  const others = inCat.value.filter(i => i.id !== it.id).sort((a, b) => (a.brewer === it.brewer ? 0 : 1) - (b.brewer === it.brewer ? 0 : 1)).slice(0, 4)
  if (!others.length) return null
  const same = others.every(i => i.brewer === it.brewer) && BREWER_LABELS[it.brewer]
  const self = !it.m.espresso
  const rows = self ? [it, ...others] : others
  // One very long recipe (a 9-minute press) must not crush the rest: past
  // twice the next longest, the scale follows the next one and it runs off.
  // The recipe the page is about always fits whole.
  const len = i => (i.m.espresso ? i.m.s + i.m.tol + 6 : i.m.end)
  const ts = rows.map(len).sort((a, b) => b - a)
  const top = Math.max(ts.length > 1 && ts[0] > ts[1] * 2 ? ts[1] * 1.15 : ts[0], self ? len(it) : 0)
  const tMax = top * 1.04
  // The smallest step that keeps the labels 56 px apart.
  const steps = it.m.espresso ? [10, 20] : [30, 60, 120, 180, 300]
  const step = steps.find(c => rulerW.value / (tMax / c) >= 56) || steps[steps.length - 1]
  const ticks = []
  for (let t = 0; t <= tMax; t += step) ticks.push({ t, f: t / tMax, label: it.m.espresso ? `${t} s` : clock(t) })
  const over = rows.filter(i => !i.m.espresso && i.m.end > tMax).map(i => i.r.name)
  return { title: `More ${same ? BREWER_LABELS[it.brewer] : cat.value.toLowerCase()} recipes`, rows, self, tMax, ticks, over }
})
</script>

<template>
  <main class="rx rx-page-in">
    <template v-if="item">
      <nav class="crumb" aria-label="Breadcrumb"><a href="/recipes/">Community recipes</a><Ico k="chev" /><a :href="back" @click="toList">{{ cat }}</a><Ico k="chev" /><span aria-current="page">{{ item.r.name }}</span></nav>
      <article class="detail page"><RecipeView :item="item" page :likes-live="likesLive" /></article>
      <section v-if="more" class="morerec" aria-labelledby="more-h">
        <div class="sec-h"><h2 id="more-h">{{ more.title }}</h2><span v-if="more.rows.length > 1" class="meta">on the same time scale</span><span class="sp" /><a class="meta all" :href="back" @click="toList">All {{ inCat.length }} {{ cat.toLowerCase() }} recipes <Ico k="chev" /></a></div>
        <div class="cmpl" :class="{ solo: more.rows.length === 1 }">
          <div v-if="more.rows.length > 1" ref="rulerEl" class="cmpl-ruler" aria-hidden="true"><span v-for="k in more.ticks" :key="k.t" :class="{ e: k.f > .95 }" :style="{ left: k.f * 100 + '%' }">{{ k.label }}</span></div>
          <a v-for="(r, i) in more.rows" :key="r.id" class="cmpl-row" :class="{ me: more.self && i === 0 }" :href="pageUrl(r)" :aria-current="more.self && i === 0 ? 'page' : undefined">
            <BrewerPhoto :item="r" class="sm" />
            <span class="rw-t"><b class="rw-n">{{ r.r.name }}</b><span class="rw-c">{{ more.self && i === 0 ? 'This recipe' : credit(r.r) }}</span><span class="rw-f"><span>{{ r.s.amounts }}</span><span>{{ r.s.ratio }}</span><span>{{ r.s.time }}</span></span></span>
            <span class="cmpl-plan"><MiniPlan v-if="more.rows.length > 1" :item="r" :w="rulerW" :h="46" :t-max="more.tMax" /><MiniPlan v-else :item="r" :w="120" :h="40" /></span>
          </a>
        </div>
        <p v-if="more.over.length" class="cmp-note">{{ more.over.join(' and ') }} {{ more.over.length > 1 ? 'run' : 'runs' }} off the right edge; the scale follows the others.</p>
      </section>
      <p class="fine">Community recipes are shared as-is. Check temperatures and amounts before brewing. Methods credited to named people are described in our own words; Sipquel is not affiliated with them.</p>
    </template>
    <p v-else class="empty">This recipe is not in the library. <a href="/recipes/">See all community recipes.</a></p>
  </main>
</template>

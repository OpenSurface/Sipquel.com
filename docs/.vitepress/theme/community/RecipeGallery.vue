<script setup>
// The community recipe gallery. Data comes from recipes.data.mjs at build
// time. Recipe text is shown only through Vue text interpolation, never v-html.
// Each pour-over and immersion card draws its plan from the recipe's own steps.
import { computed, ref } from 'vue'
import { data } from './recipes.data.mjs'
import { CATEGORY_LABELS, summary } from '../../../../community/tools/labels.mjs'
import DeviceArt from '../DeviceArt.vue'
import PlanChart from './PlanChart.vue'
import { credit } from './credit.mjs'

// Pour-over first: it has the most recipes, and the first pill is the one shown.
const tabs = Object.entries(CATEGORY_LABELS).sort(([a], [b]) => (a === 'pour-over' ? -1 : b === 'pour-over' ? 1 : 0))
const tab = ref(tabs[0][0])
// Likes show only when the counts are current; otherwise no numbers at all.
const likesLive = !data.ratingsUnavailable && !data.ratingsStale && data.items.some(i => i.issue)
const sort = ref(likesLive ? 'liked' : 'name')
const query = ref('')
// Bound, not literal: a fully static share card is compiled into one static
// block, and VitePress's lean-chunk step then cut into the v-else branch and
// left a syntax error.
const SUBMIT = '/recipes/submit'
const SHARE = { k: 'Your recipe', h: 'Share a recipe', p: 'Fill in a form on GitHub. A bot checks it and opens a pull request for review; once it is merged, the recipe appears here.' }

const counts = computed(() => Object.fromEntries(tabs.map(([k]) => [k, data.items.filter(i => i.category === k).length])))
const shown = computed(() => {
  const words = query.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
  const list = data.items.filter(i => i.category === tab.value).filter(i => {
    const text = `${i.recipe.name} ${i.recipe.author} ${i.recipe.brewer || ''} ${i.recipe.profile || ''}`.toLocaleLowerCase()
    return words.every(w => text.includes(w))
  })
  if (sort.value === 'newest') return [...list].sort((a, b) => (b.added > a.added ? 1 : b.added < a.added ? -1 : a.id < b.id ? -1 : 1))
  if (sort.value === 'name') return [...list].sort((a, b) => a.recipe.name.localeCompare(b.recipe.name))
  return list // already most liked first
})
</script>

<template>
  <div class="rc-gallery">
    <div class="rc-toolbar">
      <div class="sq-seg" role="tablist" aria-label="Recipe type">
        <button v-for="[key, label] in tabs" :key="key" type="button" role="tab"
          :aria-selected="tab === key" @click="tab = key">
          {{ label }} <span class="rc-count">{{ counts[key] }}</span>
        </button>
      </div>
      <label class="rc-field rc-search">
        <span class="rc-visually-hidden">Search recipes</span>
        <input v-model="query" type="search" placeholder="Search name, author or brewer" autocomplete="off" spellcheck="false">
      </label>
      <label class="rc-field">
        <span class="rc-visually-hidden">Sort</span>
        <select v-model="sort">
          <option v-if="likesLive" value="liked">Most liked</option>
          <option value="name">A–Z</option>
          <option value="newest">Newest</option>
        </select>
      </label>
    </div>

    <div v-if="shown.length" class="rc-grid" :data-r3="(shown.length + 1) % 3" :data-r2="(shown.length + 1) % 2">
      <a v-for="item in shown" :key="item.id" class="rc-card" :href="`/recipes/${item.id}`">
        <span class="rc-card-top">
          <span class="rc-method">{{ summary(item.recipe).method }}</span>
          <span v-if="likesLive && item.issue" class="rc-likes" :aria-label="`${item.likes} likes`">♥ {{ item.likes }}</span>
        </span>
        <strong class="rc-name">{{ item.recipe.name }}</strong>
        <span class="rc-author">{{ credit(item.recipe) }}</span>
        <span class="rc-ratio"><b>{{ summary(item.recipe).ratio }}</b><span>{{ summary(item.recipe).amounts }}</span></span>
        <span class="rc-visual" aria-hidden="true">
          <PlanChart v-if="item.recipe.steps && item.recipe.steps.length" :recipe="item.recipe" mini />
          <DeviceArt v-else name="basket" class="rc-art" />
        </span>
        <span class="rc-facts">
          <span>{{ summary(item.recipe).temp }}</span>
          <span>{{ summary(item.recipe).time }}</span>
        </span>
      </a>
      <a class="rc-card rc-share" :href="SUBMIT">
        <span class="rc-card-top"><span class="rc-method">{{ SHARE.k }}</span></span>
        <strong class="rc-name">{{ SHARE.h }}</strong>
        <span class="rc-author">{{ SHARE.p }}</span>
        <span class="rc-share-go">{{ SHARE.h }} <span aria-hidden="true">→</span></span>
      </a>
    </div>
    <p v-else class="rc-empty">
      No {{ CATEGORY_LABELS[tab].toLocaleLowerCase() }} recipes{{ query ? ' match that search' : ' yet' }}.
      <a :href="SUBMIT">Share one of yours.</a>
    </p>

    <div class="rc-actions">
      <a class="sq-btn sq-btn-ghost" href="/recipes/submit#what-happens-next">How sharing works</a>
    </div>
  </div>
</template>

<style scoped>
.rc-gallery { margin: 28px 0; }
.rc-toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 22px; }
.rc-count { margin-left: 4px; color: var(--sq-ink-3); font-weight: 400; font-variant-numeric: tabular-nums; }
.rc-field select, .rc-field input { height: 48px; padding: 0 14px; border: 1px solid var(--sq-surface-3); border-radius: 999px; background: var(--sq-surface); color: var(--sq-ink); font: 400 15px var(--sq-font); }
.rc-field input:focus, .rc-field select:focus { outline: none; border-color: var(--sq-accent); box-shadow: 0 0 0 3px var(--sq-accent-soft); }
.rc-search { flex: 1 1 220px; }
.rc-search input { width: 100%; padding: 0 18px; }
.rc-empty { color: var(--sq-ink-3); font-size: 15px; }
.rc-gallery { container-type: inline-size; }
.rc-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
@container (min-width: 520px) { .rc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rc-grid[data-r2="1"] .rc-share { grid-column: 1 / -1; } }
@container (min-width: 800px) { .rc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } .rc-grid[data-r2] .rc-share { grid-column: auto; }
  .rc-grid[data-r3="2"] .rc-share { grid-column: span 2; } .rc-grid[data-r3="1"] .rc-share { grid-column: 1 / -1; } }
.rc-share { justify-content: flex-start; background: transparent; box-shadow: inset 0 0 0 1.5px var(--sq-surface-3); }
.rc-share:hover { box-shadow: inset 0 0 0 1.5px var(--sq-accent); }
.rc-share .rc-author { max-width: 34em; margin-top: 6px; line-height: 1.5; }
.rc-share-go { margin-top: auto; padding-top: 18px; font-size: 15px; font-weight: 600; color: var(--sq-accent-ink); }
.rc-card { display: flex; flex-direction: column; gap: 2px; padding: 22px 22px 18px; border-radius: 20px; background: var(--sq-surface); box-shadow: var(--sq-shadow);
  color: var(--sq-ink); text-decoration: none !important; transition: transform .25s cubic-bezier(.2, .8, .2, 1), box-shadow .25s ease; }
.rc-card:hover { transform: translateY(-3px); box-shadow: var(--sq-shadow-lift); }
.rc-card-top { display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--sq-ink-4); }
.rc-likes { letter-spacing: 0; color: #e8534f; }
.rc-name { margin-top: 10px; font-size: 19px; line-height: 1.25; font-weight: 600; letter-spacing: -.02em; }
.rc-author { font-size: 14px; color: var(--sq-ink-3); }
.rc-ratio { display: flex; align-items: baseline; gap: 10px; margin-top: 14px; }
.rc-ratio b { font-size: 44px; font-weight: 400; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.rc-ratio span { font-size: 14px; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.rc-visual { display: block; height: 64px; margin: 16px 0 12px; }
.rc-art { height: 64px; width: 90px; }
.rc-facts { display: flex; gap: 14px; padding-top: 12px; border-top: 1px solid var(--sq-line); font-size: 13.5px; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.rc-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.rc-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 640px) { .rc-toolbar .sq-seg { width: 100%; } .rc-toolbar .sq-seg button { flex: 1 1 0; padding: 0 10px; } }
</style>

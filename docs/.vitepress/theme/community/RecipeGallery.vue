<script setup>
// The community recipe gallery. Data comes from recipes.data.mjs at build
// time. Recipe text is shown only through Vue text interpolation, never v-html.
// Each pour-over and immersion card draws its plan from the recipe's own steps.
import { computed, ref } from 'vue'
import { data } from './recipes.data.mjs'
import { CATEGORY_LABELS, summary } from '../../../../community/tools/labels.mjs'
import PlanChart from './PlanChart.vue'
import { credit } from './credit.mjs'
import { glyph } from './glyph.mjs'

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
// The recipe studio (sipquel.com/studio, a static page outside the VitePress
// router, hence target="_self") opens pour-over and immersion recipes as a
// draft copy; it does not edit espresso recipes.
const STUDIO_CATS = ['pour-over', 'immersion']
const studioUrl = item => (STUDIO_CATS.includes(item.category) ? `/studio/#/new?c=${item.category}/${item.id}` : '')
const SHARE = { k: 'Your recipe', h: 'Share a recipe', p: 'Fill in a form on GitHub. A bot checks it and opens a pull request; once it is merged, the recipe appears here.', go: 'Open the form' }

// Ratio, temperature and time side by side, at the same size. A value
// that is a sentence rather than a number is set smaller.
function facts(r) {
  const s = summary(r)
  return [['Ratio', s.ratio], ['Temp', s.temp], ['Time', s.time]].map(([k, v]) => ({ k, v, long: v.length > 7 }))
}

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
      <div class="sq-seg" role="group" aria-label="Recipe type">
        <button v-for="[key, label] in tabs" :key="key" type="button"
          :aria-pressed="tab === key" @click="tab = key">
          {{ label }} <span class="rc-count">{{ counts[key] }}</span>
        </button>
      </div>
      <label class="rc-field rc-search">
        <span class="rc-visually-hidden">Search recipes</span>
        <input v-model="query" type="search" placeholder="Search recipes" autocomplete="off" spellcheck="false">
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

    <div v-if="shown.length" class="rc-grid">
      <article v-for="item in shown" :key="item.id" class="rc-card">
        <span class="rc-card-top">
          <span v-if="glyph(item.recipe)" class="rc-glyph" :data-kind="item.recipe.type" :style="glyph(item.recipe)" aria-hidden="true" />
          <span class="rc-method">{{ summary(item.recipe).method }}</span>
          <span v-if="likesLive && item.issue" class="rc-likes" :aria-label="`${item.likes} likes`">♥ {{ item.likes }}</span>
        </span>
        <a class="rc-name rc-open" :href="`/recipes/${item.id}`">{{ item.recipe.name }}</a>
        <span class="rc-author">{{ credit(item.recipe) }}</span>
        <span class="rc-amounts">{{ summary(item.recipe).amounts }}</span>
        <span v-if="item.recipe.steps && item.recipe.steps.length" class="rc-visual" aria-hidden="true">
          <PlanChart :recipe="item.recipe" mini />
        </span>
        <span class="rc-facts">
          <span v-for="f in facts(item.recipe)" :key="f.k" class="rc-fact" :class="{ long: f.long }"><small>{{ f.k }}</small><b>{{ f.v }}</b></span>
        </span>
        <a v-if="studioUrl(item)" class="rc-studio" :href="studioUrl(item)" target="_self" :aria-label="`Open ${item.recipe.name} in the recipe studio`">Open in Studio <span aria-hidden="true">→</span></a>
      </article>
      <a class="rc-card rc-share" :href="SUBMIT">
        <span class="rc-card-top"><span class="rc-method">{{ SHARE.k }}</span></span>
        <strong class="rc-name">{{ SHARE.h }}</strong>
        <span class="rc-author">{{ SHARE.p }}</span>
        <span class="rc-share-go">{{ SHARE.go }} <span aria-hidden="true">→</span></span>
      </a>
    </div>
    <p v-else class="rc-empty">
      No {{ CATEGORY_LABELS[tab].toLocaleLowerCase() }} recipes{{ query ? ' match that search' : ' yet' }}.
      <a :href="SUBMIT">Share one of yours.</a>
    </p>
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
@container (min-width: 520px) { .rc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (min-width: 800px) { .rc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.rc-share { justify-content: flex-start; background: transparent; box-shadow: inset 0 0 0 1.5px var(--sq-surface-3); }
.rc-share:hover { box-shadow: inset 0 0 0 1.5px var(--sq-accent); }
.rc-share .rc-author { margin-top: 6px; line-height: 1.5; }
.rc-share-go { margin-top: auto; padding-top: 18px; font-size: 15px; font-weight: 600; color: var(--sq-accent-ink); }
.rc-card { display: flex; flex-direction: column; gap: 2px; padding: 20px 22px 18px; border-radius: 20px; background: var(--sq-surface); box-shadow: var(--sq-shadow);
  color: var(--sq-ink); text-decoration: none !important; transition: transform .25s cubic-bezier(.2, .8, .2, 1), box-shadow .25s ease; }
.rc-card:hover { transform: translateY(-3px); box-shadow: var(--sq-shadow-lift); }
.rc-card:not(.rc-share) { position: relative; }
/* The name is the card's link; its ::after covers the whole card, so the card
   still opens the recipe anywhere it is pressed. The studio link sits above it. */
.rc-open { color: inherit; text-decoration: none !important; }
.rc-open::after { content: ''; position: absolute; inset: 0; border-radius: 20px; }
.rc-open:focus-visible { outline: none; }
.rc-card:has(.rc-open:focus-visible) { outline: 2px solid var(--sq-accent); outline-offset: 2px; }
.rc-studio { position: relative; z-index: 1; align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; min-height: 40px; margin: 10px 0 -8px -10px; padding: 0 10px;
  border-radius: 999px; font-size: 14px; font-weight: 600; color: var(--sq-accent-ink); text-decoration: none !important; }
.rc-studio:hover { background: var(--sq-accent-soft); }
.rc-card-top { display: flex; align-items: center; gap: 12px; min-height: 48px; font-size: 12.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--sq-ink-4); }
.rc-share .rc-card-top { min-height: 0; }
.rc-method { flex: 1 1 auto; min-width: 0; }
/* A 48 px tile; the crop is scaled to 44 px tall and centred. The brewer
   pictures sit on white, so multiply lets the tile colour show through. */
.rc-glyph { --s: calc(44 / var(--g-h)); flex: 0 0 48px; height: 48px; border-radius: 12px; background: #f1f1f3; position: relative; overflow: hidden; }
.rc-glyph::before { content: ''; position: absolute; left: 50%; top: 2px; width: calc(var(--g-w) * var(--s) * 1px); height: 44px; transform: translateX(-50%);
  background: var(--g-src) no-repeat; background-size: calc(1024px * var(--s)) calc(600px * var(--s));
  background-position: calc(var(--g-x) * var(--s) * -1px) calc(var(--g-y) * var(--s) * -1px); mix-blend-mode: multiply; }
.rc-glyph[data-kind="espresso"]::before { top: 0; width: 100%; height: 48px; --s: calc(48 / var(--g-h)); }
.rc-likes { letter-spacing: 0; color: #e8534f; }
.rc-name { display: block; margin-top: 14px; font-size: 19px; line-height: 1.25; font-weight: 600; letter-spacing: -.02em; }
.rc-author { font-size: 14px; color: var(--sq-ink-3); }
.rc-amounts { margin-top: 2px; font-size: 14px; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; }
.rc-visual { display: block; height: 64px; margin: 16px 0 4px; }
.rc-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--sq-line); }
.rc-visual + .rc-facts { margin-top: 12px; }
.rc-card > .rc-amounts + .rc-facts { margin-top: 18px; }
.rc-fact { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.rc-fact small { font-size: 12px; color: var(--sq-ink-4); }
.rc-fact b { color: var(--sq-ink); font-size: 20px; font-weight: 500; letter-spacing: -.02em; line-height: 1.2; font-variant-numeric: tabular-nums; }
.rc-fact.long b { font-size: 13.5px; font-weight: 500; letter-spacing: 0; line-height: 1.3; color: var(--sq-ink-2, var(--sq-ink)); }
.rc-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 640px) { .rc-toolbar .sq-seg { width: 100%; } .rc-toolbar .sq-seg button { flex: 1 1 0; padding: 0 10px; } }
</style>

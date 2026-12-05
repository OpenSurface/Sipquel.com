<script setup>
// The community recipe gallery. Data comes from recipes.data.mjs at build
// time. Recipe text is shown only through Vue text interpolation, never v-html.
// Styling is deliberately plain and uses the theme's --vp-c-* tokens only, so
// a site restyle carries over without touching this file.
import { computed, ref } from 'vue'
import { data } from './recipes.data.mjs'
import { CATEGORY_LABELS, summary } from '../../../../community/tools/labels.mjs'

const tabs = Object.entries(CATEGORY_LABELS)
const tab = ref('pour-over')
const sort = ref('liked')
const query = ref('')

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
const sharedBy = r => (r.submittedById === 0 ? 'the Sipquel project' : r.submittedBy)
</script>

<template>
  <div class="rc-gallery">
    <div class="rc-toolbar">
      <div class="rc-tabs" role="tablist" aria-label="Recipe type">
        <button v-for="[key, label] in tabs" :key="key" type="button" role="tab" class="rc-tab"
          :aria-selected="tab === key" :class="{ 'is-active': tab === key }" @click="tab = key">
          {{ label }} <span class="rc-count">{{ counts[key] }}</span>
        </button>
      </div>
      <label class="rc-field">
        <span class="rc-visually-hidden">Sort</span>
        <select v-model="sort">
          <option value="liked">Most liked</option>
          <option value="newest">Newest</option>
          <option value="name">A–Z</option>
        </select>
      </label>
      <label class="rc-field rc-search">
        <span class="rc-visually-hidden">Search recipes</span>
        <input v-model="query" type="search" placeholder="Search name, author or brewer" autocomplete="off" spellcheck="false">
      </label>
    </div>

    <p v-if="data.ratingsUnavailable" class="rc-note">Likes are unavailable right now.</p>
    <p v-else-if="data.ratingsStale" class="rc-note">Likes may be a day or two old.</p>

    <div v-if="shown.length" class="rc-grid">
      <a v-for="item in shown" :key="item.id" class="rc-card" :href="`/recipes/${item.id}`">
        <span class="rc-card-top">
          <span class="rc-method">{{ summary(item.recipe).method }}</span>
          <span class="rc-likes" :aria-label="`${item.likes} likes`">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3a1.5 1.5 0 0 0-.4-1.1L13.2 1 6.6 7.6A2 2 0 0 0 6 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.8-1.2l3-7.1.2-.7v-2z"/></svg>
            {{ item.likes }}
          </span>
        </span>
        <strong class="rc-name">{{ item.recipe.name }}</strong>
        <span class="rc-author">by {{ item.recipe.author }}</span>
        <span class="rc-facts">
          <span>{{ summary(item.recipe).amounts }}</span>
          <span>{{ summary(item.recipe).ratio }}</span>
          <span>{{ summary(item.recipe).temp }}</span>
          <span>{{ summary(item.recipe).time }}</span>
        </span>
        <span class="rc-by">Shared by {{ sharedBy(item.recipe) }}</span>
      </a>
    </div>
    <p v-else class="rc-empty">
      No {{ CATEGORY_LABELS[tab].toLocaleLowerCase() }} recipes{{ query ? ' match that search' : ' yet' }}.
      <a href="/recipes/submit">Share one of yours.</a>
    </p>

    <div class="rc-actions">
      <a class="rc-button is-primary" href="/recipes/submit">Submit a recipe</a>
      <a class="rc-button" href="/recipes/submit#what-happens-next">How likes work</a>
    </div>
  </div>
</template>

<style scoped>
.rc-gallery { margin: 24px 0; }
.rc-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 16px; }
.rc-tabs { display: inline-flex; gap: 4px; padding: 4px; border: 1px solid var(--vp-c-divider); border-radius: 10px; }
.rc-tab { padding: 6px 12px; border-radius: 7px; font-size: 14px; color: var(--vp-c-text-2); }
.rc-tab.is-active { background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-weight: 600; }
.rc-count { color: var(--vp-c-text-3); font-weight: 400; }
.rc-field select, .rc-field input { height: 38px; padding: 0 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 14px; }
.rc-search { flex: 1 1 200px; }
.rc-search input { width: 100%; }
.rc-note, .rc-empty { color: var(--vp-c-text-2); font-size: 14px; }
.rc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
.rc-card { display: flex; flex-direction: column; gap: 4px; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px;
  background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); text-decoration: none !important; transition: border-color .15s; }
.rc-card:hover { border-color: var(--vp-c-brand-1); }
.rc-card-top { display: flex; justify-content: space-between; font-size: 12px; color: var(--vp-c-text-2); }
.rc-likes { display: inline-flex; align-items: center; gap: 4px; }
.rc-name { font-size: 16px; line-height: 1.3; }
.rc-author, .rc-by { font-size: 13px; color: var(--vp-c-text-2); }
.rc-facts { display: flex; flex-wrap: wrap; gap: 4px 12px; margin: 6px 0; font-size: 13px; font-variant-numeric: tabular-nums; }
.rc-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.rc-button { display: inline-flex; align-items: center; height: 38px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 999px;
  font-size: 14px; font-weight: 500; color: var(--vp-c-text-1); text-decoration: none !important; }
.rc-button.is-primary { background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); color: var(--vp-button-brand-text, #fff); }
.rc-visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'

// Shared by the homepage and guide so model names and support labels stay together.
const scales = [
  { brand: 'BOOKOO', models: ['Themis Mini', 'Themis Ultra'], aliases: '', tested: true, note: 'One Themis tested; both models share the driver' },
  { brand: 'Acaia', models: ['Lunar', 'Pearl', 'Pyxis', 'Umbra Lunar'], aliases: 'ACAIA, PROCH', tested: false },
  { brand: 'Decent', models: ['Decent Scale', 'EspressiScale'], aliases: '', tested: false },
  { brand: 'DiFluid', models: ['Microbalance', 'Microbalance Ti'], aliases: '', tested: false },
  { brand: 'Eclair', models: ['Eclair'], aliases: 'ECLAIR-', tested: false },
  { brand: 'Eureka', models: ['Precisa'], aliases: 'CFS-9002, LSJ-001', tested: false },
  { brand: 'Felicita', models: ['Arc'], aliases: 'FELICITA', tested: false },
  { brand: 'Timemore Black Mirror', models: ['DUO'], aliases: 'TIMEMORE SCALE', tested: false },
  { brand: 'Timemore Dot', models: ['Dot'], aliases: 'TIMEMORE_DOT', tested: false },
  { brand: 'Varia', models: ['AKU', 'AKU Mini', 'AKU Pro'], aliases: '', tested: false },
  { brand: 'WeighMyBru', models: ['WeighMyBru'], aliases: 'WEIGHMYBRU', tested: false },
  { brand: 'MyScale', models: ['KP2048B'], aliases: 'blackcoffee, my_scale', tested: false },
]
const query = ref('')
const filtered = computed(() => {
  const words = query.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
  return scales.filter(scale => {
    const text = [scale.brand, ...scale.models, scale.aliases].join(' ').toLocaleLowerCase()
    return words.every(word => text.includes(word))
  })
})
</script>

<template>
  <div class="sq-scale-catalogue">
    <div class="sq-scale-toolbar">
      <label class="sq-scale-search">
        <span>Search scales</span>
        <input v-model="query" type="search" placeholder="Brand or model, e.g. Acaia Lunar" autocomplete="off" spellcheck="false">
      </label>
      <p class="sq-scale-count" role="status" aria-live="polite">{{ filtered.length }} of {{ scales.length }} families</p>
    </div>
    <ul v-if="filtered.length" class="sq-scale-rows">
      <li v-for="scale in filtered" :key="scale.brand">
        <b class="sq-scale-brand">{{ scale.brand }}</b>
        <span class="sq-scale-models">{{ scale.models.join(', ') }}</span>
        <span class="sq-scale-alias">{{ scale.aliases ? 'Bluetooth: ' + scale.aliases : '' }}</span>
        <span class="sq-scale-status" :class="{ 'is-tested': scale.tested }">{{ scale.tested ? 'Tested' : 'Experimental' }}</span>
        <span v-if="scale.note" class="sq-scale-note">{{ scale.note }}</span>
      </li>
    </ul>
    <div v-else class="sq-scale-empty">
      <p>No scales match your search. Try a brand or model name.</p>
      <button type="button" @click="query = ''">Show all scales</button>
    </div>
  </div>
</template>

<style scoped>
.sq-scale-catalogue { container-type: inline-size; min-width: 0; color: var(--sq-ink); }
.sq-scale-toolbar { display: flex; align-items: end; gap: 16px; flex-wrap: wrap; margin: 20px 0 16px; }
.sq-scale-search { display: grid; gap: 8px; flex: 1 1 240px; max-width: 460px; min-width: 0; font-size: 14px; font-weight: 600; color: var(--sq-ink-2); }
.sq-scale-search input { width: 100%; min-width: 0; min-height: 48px; box-sizing: border-box; border: 1px solid var(--sq-surface-3); border-radius: 12px; background: var(--sq-surface); color: var(--sq-ink); padding: 12px 15px; font: inherit; font-size: 16px; font-weight: 400; line-height: 1.4; transition: border-color .2s ease, box-shadow .2s ease; }
.sq-scale-search input::placeholder { color: var(--sq-ink-4); }
.sq-scale-search input:focus { outline: none; border-color: var(--sq-accent); box-shadow: 0 0 0 3px var(--sq-accent-soft); }
.sq-scale-empty button:focus-visible { outline: 2px solid var(--sq-ink); outline-offset: 3px; }
.sq-scale-catalogue .sq-scale-count { margin: 0 0 12px; color: var(--sq-ink-3); font-size: 14px; }
.sq-scale-rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--sq-line); }
.sq-scale-rows li { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr) minmax(0, 1.2fr) auto; gap: 6px 18px; align-items: center; margin: 0; padding: 14px 4px; border-bottom: 1px solid var(--sq-line); }
.sq-scale-catalogue .sq-scale-brand { font-size: 15.5px; font-weight: 600; color: var(--sq-ink); }
.sq-scale-catalogue .sq-scale-models { font-size: 15px; color: var(--sq-ink-2); }
.sq-scale-catalogue .sq-scale-alias { font-size: 13px; color: var(--sq-ink-4); overflow-wrap: anywhere; }
.sq-scale-status { justify-self: end; display: inline-flex; align-items: center; height: 24px; padding: 0 9px; border-radius: 12px; background: var(--sq-surface-2); color: var(--sq-ink-3); font-size: 12.5px; font-weight: 600; line-height: 1; white-space: nowrap; }
.sq-scale-note { grid-column: 1 / -1; font-size: 13px; color: var(--sq-ink-3); }
.sq-scale-status.is-tested { color: var(--sq-good); background: var(--sq-good-soft); }
/* The same two statuses, in the same colours, as the device cards above. */
.sq-scale-status:not(.is-tested) { color: var(--sq-warn); background: var(--sq-warn-soft); }
.sq-scale-empty { padding: 24px; border-radius: 14px; background: var(--sq-surface-2); }
.sq-scale-catalogue .sq-scale-empty p { margin: 0 0 14px; color: var(--sq-ink-2); }
.sq-scale-empty button { min-height: 44px; padding: 8px 16px; border: 1px solid var(--sq-surface-3); border-radius: 10px; background: var(--sq-surface); color: var(--sq-ink); font: inherit; font-weight: 600; cursor: pointer; }
@container (max-width: 640px) {
  .sq-scale-rows li { grid-template-columns: minmax(0, 1fr) auto; }
  .sq-scale-models, .sq-scale-alias { grid-column: 1 / -1; }
  .sq-scale-status { grid-row: 1; grid-column: 2; }
}
</style>

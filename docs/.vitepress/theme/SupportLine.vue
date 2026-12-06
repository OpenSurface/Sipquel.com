<script setup lang="ts">
import { KOFI_URL } from './site'
// Under every guide page: one quiet line to support Sipquel on Ko-fi. A plain
// link, never a widget. (The guide pages have a sidebar, so VitePress hides
// the site footer there.)
</script>

<template>
  <aside class="sq-support-line" aria-label="Support Sipquel">
    <span class="sq-support-cup" aria-hidden="true">♥</span>
    <p><b>Enjoying Sipquel?</b> No account, no cloud, no subscription. If it makes your mornings better, you can buy it a coffee.</p>
    <a :href="KOFI_URL" target="_blank" rel="noopener">Support on Ko-fi<span class="sq-sr"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
  </aside>
</template>

<style>
.sq-support-line { display: flex; align-items: center; gap: 14px 18px; flex-wrap: wrap; margin-top: 28px; padding: 18px 22px; border-radius: var(--sq-r);
  background: var(--sq-surface); box-shadow: var(--sq-shadow); font-size: 15px; line-height: 1.5; color: var(--sq-ink-3); }
.sq-support-cup { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #fff3f2; color: #e8534f; font-size: 17px; }
.sq-support-line p { flex: 1 1 280px; margin: 0; }
.sq-support-line b { color: var(--sq-ink); font-weight: 600; }
.sq-support-line a { flex: none; font-weight: 600; color: var(--sq-ink) !important; text-decoration: none; padding: 9px 16px; border-radius: 999px; border: 1px solid var(--sq-surface-3); background: var(--sq-surface); }
.sq-support-line a:hover { border-color: var(--sq-ink-4); }
</style>

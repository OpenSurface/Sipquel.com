<script setup lang="ts">
import { KOFI_URL } from './site'
// Under every guide page: one quiet line to support Sipquel on Ko-fi. A plain
// link, never a widget.
</script>

<template>
  <aside class="sq-support-line" aria-label="Support Sipquel">
    <span class="sq-support-heart" aria-hidden="true">♥</span>
    <p><b>Sipquel is free.</b> You can support its development on Ko-fi.</p>
    <a :href="KOFI_URL" target="_blank" rel="noopener">Ko-fi<span class="sq-sr"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
  </aside>
</template>

<style>
.sq-support-line { display: flex; align-items: center; gap: 12px 16px; flex-wrap: wrap; margin-top: 56px; padding-top: 22px; border-top: 1px solid var(--sq-line); font-size: 15px; line-height: 1.5; color: var(--sq-ink-3); }
.sq-support-heart { flex: none; color: #e8534f; font-size: 16px; }
.sq-support-line p { flex: 1 1 260px; margin: 0; }
.sq-support-line b { color: var(--sq-ink); font-weight: 600; }
.sq-support-line a { flex: none; font-weight: 600; color: var(--sq-ink) !important; text-decoration: none; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--sq-surface-3); background: var(--sq-surface); }
.sq-support-line a:hover { border-color: var(--sq-ink-4); }
</style>

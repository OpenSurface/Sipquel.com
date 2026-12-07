<script setup lang="ts">
import { RELEASED, RELEASE_NOTE } from './site'
// Release-aware copy for Markdown pages, decided at build time.
//   <Release>…</Release>          only while the screens show an unreleased build
//   <Release out>…</Release>      only once that build is published
//   <Release note />              the standard note, or nothing once released
defineProps<{ out?: boolean; note?: boolean }>()
</script>

<template>
  <p v-if="note && !RELEASED" class="sq-relnote">{{ RELEASE_NOTE }}</p>
  <template v-else-if="!note && (out ? RELEASED : !RELEASED)"><slot /></template>
</template>

<script setup lang="ts">
// A capture of the 7-inch panel in its slim bezel, for the guide pages.
defineProps<{ src: string; alt: string; caption?: string }>()
</script>

<template>
  <figure class="sq-doc-figure">
    <div class="sq-doc-panel"><img :src="src" width="1024" height="600" loading="lazy" :alt="alt"></div>
    <figcaption v-if="caption" class="sq-doc-cap">{{ caption }}</figcaption>
  </figure>
</template>

<style>
.sq-doc-figure { margin: 0; }
</style>

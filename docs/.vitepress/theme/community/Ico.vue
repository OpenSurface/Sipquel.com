<script setup>
// One of the studio's 24 x 24 line icons (model.mjs ICON).
import { iconFor } from './model.mjs'
defineProps({ k: { type: String, required: true } })
</script>

<template><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path :d="iconFor(k)" /></svg></template>

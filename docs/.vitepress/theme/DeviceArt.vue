<script setup lang="ts">
// The approved Sipquel line drawings (280x200, stroke currentColor),
// inlined so they take the page's colours: main line, secondary (.s)
// and the crema accent (.lit / .litf).
import themis from './art/themis-ultra.svg?raw'
import motto80 from './art/motto80.svg?raw'
import gaggia from './art/gaggia.svg?raw'
import kettle from './art/kettle.svg?raw'
import decent from './art/decent.svg?raw'
import v60 from './art/v60-server.svg?raw'
import basket from './art/basket.svg?raw'
import aeropress from './art/aeropress.svg?raw'

// Gaggiuino and GaggiMate are both controllers fitted inside a Gaggia
// Classic: the same machine, with the controller's own display beside it, a
// small rectangular touchscreen for Gaggiuino and a round one for GaggiMate.
const withDisplay = (svg: string, display: string) =>
  svg.replace('</svg>', `<g class="sq-art-ctl"><path d="M212 62H222"/>${display}</g></svg>`)
const gaggiuino = withDisplay(gaggia, '<rect x="222" y="44" width="44" height="34" rx="4"/><rect x="227" y="49" width="34" height="24" rx="2" class="s"/>')
const gaggimate = withDisplay(gaggia, '<circle cx="244" cy="62" r="21"/><circle cx="244" cy="62" r="15" class="s"/>')
const ART: Record<string, string> = { themis, motto80, gaggia, gaggiuino, gaggimate, kettle, decent, v60, basket, aeropress }
defineProps<{ name: string; label?: string }>()
</script>

<template>
  <span class="sq-art" role="img" :aria-label="label || ''" :aria-hidden="label ? undefined : 'true'" v-html="ART[name] || ''" />
</template>

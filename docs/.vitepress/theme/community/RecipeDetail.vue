<script setup>
// One community recipe. Text only through interpolation, never v-html; the
// source link gets rel="nofollow ugc noopener".
import { computed } from 'vue'
import { data } from './recipes.data.mjs'
import { CATEGORY_LABELS, STEP_LABELS, clock, issueUrl, reportUrl, submitUrl, summary } from '../../../../community/tools/labels.mjs'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => data.items.find(i => i.id === props.id))
const r = computed(() => item.value && item.value.recipe)
const s = computed(() => r.value && summary(r.value))

// Step times as the panel reads them: a step without "at" starts when the previous one ends.
const steps = computed(() => {
  if (!r.value || !r.value.steps) return []
  let cursor = 0
  return r.value.steps.map(step => {
    const at = Number.isInteger(step.at) ? step.at : cursor
    cursor = at + (step.dur || 0)
    const kind = step.k === 'pour' && step.bloom ? 'bloom' : step.k
    const grams = kind === 'bypass' ? r.value.bypass : step.to
    return { at, dur: step.dur || 0, label: STEP_LABELS[kind] || kind, grams, text: step.text }
  })
})
const sharedBy = computed(() => (r.value && r.value.submittedById === 0 ? null : r.value && r.value.submittedBy))
const editUrl = computed(() => {
  if (!r.value) return ''
  // version and submittedById stay: together they tell the intake this is an
  // edit of the published recipe, not a new recipe that happens to share its id.
  const { submittedBy, added, ...rest } = r.value
  return submitUrl({ recipe: rest })
})
const grindText = computed(() => {
  const g = r.value && r.value.grind
  if (!g) return null
  const parts = []
  if (g.um) parts.push(`${g.um} µm`)
  if (g.gapUm) parts.push(`collar ${g.gapUm}`)
  if (g.rpm) parts.push(`${g.rpm} rpm`)
  if (g.feedingRpm) parts.push(`feeder ${g.feedingRpm} rpm`)
  return parts.join(' · ') + (g.grinder === 'motto80' ? ' (Motto80)' : '')
})
</script>

<template>
  <article v-if="r" class="rc-detail">
    <p class="rc-kicker"><a href="/recipes/">Community recipes</a> · {{ CATEGORY_LABELS[r.type] }}</p>
    <h1 class="rc-title">{{ r.name }}</h1>
    <p class="rc-sub">
      by {{ r.author }} ·
      <template v-if="sharedBy">shared by <a :href="`https://github.com/${sharedBy}`" rel="nofollow noopener">{{ sharedBy }}</a></template>
      <template v-else>shared by the Sipquel project</template>
    </p>

    <dl class="rc-targets">
      <div><dt>{{ r.type === 'espresso' ? 'Machine' : 'Brewer' }}</dt><dd>{{ s.method }}</dd></div>
      <div><dt>{{ r.type === 'espresso' ? 'Dose → yield' : 'Dose → water' }}</dt><dd>{{ s.amounts }}</dd></div>
      <div><dt>Ratio</dt><dd>{{ s.ratio }}</dd></div>
      <div><dt>Temperature</dt><dd>{{ s.temp }}</dd></div>
      <div><dt>Time</dt><dd>{{ s.time }}<template v-if="r.toleranceSeconds !== undefined"> ± {{ r.toleranceSeconds }} s</template><template v-if="r.end && r.end.min !== undefined"> ({{ clock(r.end.min) }}–{{ clock(r.end.max) }})</template></dd></div>
      <div v-if="grindText"><dt>Grind</dt><dd>{{ grindText }}</dd></div>
    </dl>

    <p v-if="r.description" class="rc-description">{{ r.description }}</p>

    <ol v-if="steps.length" class="rc-steps">
      <li v-for="(step, n) in steps" :key="n">
        <span class="rc-time">{{ clock(step.at) }}</span>
        <span class="rc-step-main">
          <strong>{{ step.label }}</strong><template v-if="step.grams !== undefined"> to {{ step.grams }} g</template><template v-if="step.dur"> · {{ step.dur }} s</template>
          <span v-if="step.text" class="rc-step-text">{{ step.text }}</span>
        </span>
      </li>
    </ol>

    <div class="rc-actions">
      <a v-if="item.issue" class="rc-button is-primary" :href="issueUrl(item.issue)" rel="noopener">Like on GitHub · {{ item.likes }}</a>
      <span v-else class="rc-button is-disabled">Likes open soon</span>
      <a class="rc-button" :href="`/community/v1/r/${r.id}.json`" download>Download JSON</a>
      <a class="rc-button" :href="editUrl" rel="noopener">Suggest an edit</a>
      <a class="rc-button" :href="reportUrl(r)" rel="noopener">Report a problem</a>
    </div>

    <aside class="rc-panel">
      <strong>Get it on your panel</strong>
      <span>Recipes > Community > {{ CATEGORY_LABELS[r.type] }}. It is saved as a new recipe and changes nothing else.</span>
    </aside>

    <p class="rc-meta">
      Version {{ r.version }} · added {{ r.added }} · <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a>
      <template v-if="r.sourceUrl"> · <a :href="r.sourceUrl" rel="nofollow ugc noopener" target="_blank">original source</a></template>
    </p>
    <p class="rc-meta">Community recipes are shared as-is. Check temperatures and amounts before brewing.</p>
  </article>
  <p v-else>This recipe is not in the library. <a href="/recipes/">See all community recipes.</a></p>
</template>

<style scoped>
.rc-kicker { font-size: 13px; color: var(--vp-c-text-2); margin: 0; }
.rc-title { margin-top: 8px !important; }
.rc-sub { color: var(--vp-c-text-2); }
.rc-targets { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; margin: 20px 0; }
.rc-targets div { padding: 12px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); }
.rc-targets dt { font-size: 12px; color: var(--vp-c-text-2); }
.rc-targets dd { margin: 2px 0 0; font-weight: 600; font-variant-numeric: tabular-nums; }
.rc-steps { list-style: none; padding: 0 !important; margin: 20px 0; border-top: 1px solid var(--vp-c-divider); }
.rc-steps li { display: flex; gap: 16px; padding: 10px 0; margin: 0 !important; border-bottom: 1px solid var(--vp-c-divider); }
.rc-time { min-width: 3.5em; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.rc-step-main { display: flex; flex-direction: column; }
.rc-step-text { color: var(--vp-c-text-2); font-size: 14px; }
.rc-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0; }
.rc-button { display: inline-flex; align-items: center; height: 38px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 999px;
  font-size: 14px; font-weight: 500; color: var(--vp-c-text-1); text-decoration: none !important; }
.rc-button.is-primary { background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); color: var(--vp-button-brand-text, #fff); }
.rc-button.is-disabled { color: var(--vp-c-text-3); }
.rc-panel { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-left: 3px solid var(--vp-c-brand-1); background: var(--vp-c-bg-soft); border-radius: 0 10px 10px 0; font-size: 14px; }
.rc-meta { font-size: 13px; color: var(--vp-c-text-2); }
</style>

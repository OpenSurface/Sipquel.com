<script setup>
// One community recipe. Text only through interpolation, never v-html; the
// source link gets rel="nofollow ugc noopener".
import { computed } from 'vue'
import { data } from './recipes.data.mjs'
import { CATEGORY_LABELS, STEP_LABELS, clock, issueUrl, reportUrl, submitUrl, summary } from '../../../../community/tools/labels.mjs'
import PlanChart from './PlanChart.vue'
import EspressoAim from './EspressoAim.vue'
import { credit } from './credit.mjs'
import { glyph } from './glyph.mjs'
import { RELEASED } from '../site'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => data.items.find(i => i.id === props.id))
const r = computed(() => item.value && item.value.recipe)
const s = computed(() => r.value && summary(r.value))

// Step times as the panel reads them: a step without "at" starts when the previous one ends.
const steps = computed(() => {
  if (!r.value || !r.value.steps) return []
  let cursor = 0
  return r.value.steps.map((step, i) => {
    const at = Number.isInteger(step.at) ? step.at : cursor
    cursor = at + (step.dur || 0)
    const kind = step.k === 'pour' && step.bloom ? 'bloom' : step.k
    const grams = kind === 'bypass' ? r.value.bypass : step.to
    // Every step is numbered by its place in the recipe, as the panel numbers
    // it and as the plan chart's markers are (PlanChart.vue).
    const n = i + 1
    return { at, dur: step.dur || 0, label: STEP_LABELS[kind] || kind, grams, text: step.text, n }
  })
})
// Likes show only when the counts are current.
const likesLive = computed(() => !data.ratingsUnavailable && !data.ratingsStale && !!(item.value && item.value.issue))
const sharedBy = computed(() => (r.value && r.value.submittedById === 0 ? null : r.value && r.value.submittedBy))
const editUrl = computed(() => {
  if (!r.value) return ''
  // version and submittedById stay: together they tell the intake this is an
  // edit of the published recipe, not a new recipe that happens to share its id.
  const { submittedBy, added, ...rest } = r.value
  return submitUrl({ recipe: rest })
})
// Each value stays with its unit on one line ("650 µm", "1000 rpm"); a line
// breaks only before a separator, so "· 1000 rpm" starts the next line.
const grindParts = computed(() => {
  const g = r.value && r.value.grind
  if (!g) return null
  const parts = []
  if (g.um) parts.push(`${g.um} µm`)
  if (g.gapUm) parts.push(`collar ${g.gapUm}`)
  if (g.rpm) parts.push(`${g.rpm} rpm`)
  if (g.feedingRpm) parts.push(`feeder ${g.feedingRpm} rpm`)
  return parts.length ? parts : null
})
const cells = computed(() => {
  if (!r.value) return []
  const e = r.value.type === 'espresso'
  let time = s.value.time
  if (r.value.toleranceSeconds !== undefined) time += ` ± ${r.value.toleranceSeconds} s`
  const out = [
    { k: e ? 'Method' : 'Brewer', v: s.value.method },
    { k: e ? 'Dose → yield' : 'Dose → water', v: s.value.amounts },
    { k: 'Ratio', v: s.value.ratio },
    { k: 'Temperature', v: s.value.temp },
    { k: 'Time', v: time, sub: r.value.end && r.value.end.min !== undefined ? `Finish ${clock(r.value.end.min)}–${clock(r.value.end.max)}` : '' },
  ]
  if (grindParts.value) out.push({ k: 'Grind', v: '', parts: grindParts.value, sub: r.value.grind.grinder === 'motto80' ? 'BOOKOO Motto80' : '' })
  return out
})
</script>

<template>
  <article v-if="r" class="rc-detail" :class="steps.length ? 'has-steps' : 'no-steps'">
    <header class="rc-head">
      <span v-if="glyph(r)" class="rc-glyph" :data-kind="r.type" :style="glyph(r)" aria-hidden="true" />
      <div>
        <p class="rc-kicker"><a href="/recipes/">Community recipes</a> · {{ CATEGORY_LABELS[r.type] }}</p>
        <h1 class="rc-title">{{ r.name }}</h1>
        <p class="rc-sub">
          <template v-if="credit(r) && credit(r) !== 'A Sipquel recipe'">{{ credit(r) }} · </template>
          <template v-if="sharedBy">shared by <a :href="`https://github.com/${sharedBy}`" rel="nofollow noopener">{{ sharedBy }}</a></template>
          <template v-else>Shared by the Sipquel project</template>
        </p>
      </div>
    </header>

    <dl class="rc-targets" :style="{ '--n': cells.length }">
      <div v-for="c in cells" :key="c.k"><dt>{{ c.k }}</dt><dd><template v-if="c.parts"><template v-for="(t, n) in c.parts" :key="n"><template v-if="n">{{ ' ' }}</template><span class="rc-nw"><template v-if="n">·&nbsp;</template>{{ t }}</span></template></template><template v-else>{{ c.v }}</template><small v-if="c.sub">{{ c.sub }}</small></dd></div>
    </dl>

    <p v-if="r.description" class="rc-description">{{ r.description }}</p>

    <figure v-if="r.type === 'espresso' && r.seconds" class="rc-plan-card is-aim">
      <figcaption><b>The aim</b><span>Dose to yield, and the time window the panel’s pace reads</span></figcaption>
      <EspressoAim :recipe="r" />
    </figure>

    <figure v-if="steps.length" class="rc-plan-card">
      <figcaption><b>The plan</b><span>Water against time, with a marker at the start of each step</span></figcaption>
      <PlanChart :recipe="r" />
    </figure>

    <ol v-if="steps.length" class="rc-steps">
      <li v-for="(step, n) in steps" :key="n">
        <span class="rc-time">{{ clock(step.at) }}</span>
        <span class="rc-step-main">
          <strong><template v-if="step.n"><span class="rc-step-n" aria-hidden="true">{{ step.n }}</span><span class="sq-sr">Step {{ step.n }}: </span></template>{{ step.label }}</strong>
          <span v-if="step.grams !== undefined || step.dur" class="rc-step-what"><template v-if="step.grams !== undefined">to {{ step.grams }} g<template v-if="step.dur"> in {{ step.dur }} s</template></template><template v-else>for {{ step.dur }} s</template></span>
          <span v-if="step.text" class="rc-step-text">{{ step.text }}</span>
        </span>
      </li>
    </ol>

    <div class="rc-actions">
      <a v-if="likesLive" class="rc-button is-primary" :href="issueUrl(item.issue)" rel="noopener">Like on GitHub · {{ item.likes }}</a>
      <a v-if="item.category === 'pour-over' || item.category === 'immersion'" class="rc-button" :href="`/studio/#/new?c=${item.category}/${r.id}`" target="_self">Open in Studio</a>
      <a class="rc-button" :href="`/community/v1/r/${r.id}.json`" download>Download JSON</a>
      <a class="rc-button" :href="editUrl" rel="noopener">Suggest an edit</a>
      <a class="rc-button" :href="reportUrl(r)" rel="noopener">Report a problem</a>
    </div>

    <aside class="rc-panel">
      <strong>{{ RELEASED ? 'On your panel' : 'On your panel, from the next firmware release' }}</strong>
      <span>Recipes → Community → {{ CATEGORY_LABELS[r.type] }}. It is saved as a new recipe and changes nothing else.</span>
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
.rc-head { display: flex; align-items: flex-start; gap: 20px; }
.rc-head > div { min-width: 0; }
/* The panel's own picture of the brewer, as on the gallery's cards, larger. */
.rc-glyph { --s: calc(80 / var(--g-h)); flex: 0 0 88px; height: 88px; margin-top: 4px; border-radius: 20px; background: #f1f1f3; position: relative; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(16, 24, 40, .04); }
.rc-glyph::before { content: ''; position: absolute; left: 50%; top: 4px; width: calc(var(--g-w) * var(--s) * 1px); height: 80px; transform: translateX(-50%);
  background: var(--g-src) no-repeat; background-size: calc(1024px * var(--s)) calc(600px * var(--s));
  background-position: calc(var(--g-x) * var(--s) * -1px) calc(var(--g-y) * var(--s) * -1px); mix-blend-mode: multiply; }
.rc-glyph[data-kind="espresso"]::before { top: 0; width: 100%; height: 88px; --s: calc(88 / var(--g-h)); }
@media (max-width: 560px) { .rc-head { gap: 14px; } .rc-glyph { flex-basis: 64px; height: 64px; border-radius: 16px; --s: calc(58 / var(--g-h)); } .rc-glyph::before { height: 58px; top: 3px; } .rc-glyph[data-kind="espresso"]::before { height: 64px; --s: calc(64 / var(--g-h)); } }
.rc-nw { white-space: nowrap; }
.rc-kicker { font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--sq-ink-3); margin: 0; }
.rc-kicker a { color: var(--sq-accent-ink); }
.rc-title { margin-top: 12px !important; }
.rc-sub { color: var(--sq-ink-3); margin-top: 4px; }
/* Two lines are kept on a phone, so a late font cannot re-wrap the line and push the page down. */
@media (max-width: 640px) { .rc-sub { min-height: 3.5em; min-height: 2lh; } }
.rc-targets { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin: 28px 0; border-top: 1px solid var(--sq-line); border-bottom: 1px solid var(--sq-line); }
/* Every row is ruled across the whole grid; a short last row's last cell spans what is left. */
.rc-targets div { padding: 16px 16px 16px 0; box-shadow: 0 1px 0 var(--sq-line); }
.rc-targets div:last-child { grid-column: span calc(3 - mod(var(--n) - 1, 3)); }
.rc-targets dt { font-size: 13px; color: var(--sq-ink-3); }
.rc-targets dd { margin: 4px 0 0; font-size: 22px; font-weight: 300; letter-spacing: -.02em; color: var(--sq-ink); font-variant-numeric: tabular-nums; line-height: 1.2; }
.rc-targets dd small { display: block; margin-top: 4px; font-size: 13px; font-weight: 400; letter-spacing: 0; color: var(--sq-ink-3); }
@media (max-width: 560px) {
  .rc-targets { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rc-targets div:last-child { grid-column: span calc(2 - mod(var(--n) - 1, 2)); }
}
.rc-description { font-size: 18px; color: var(--sq-ink-2); }
.rc-plan-card { margin: 28px 0; padding: 22px 24px 18px; border-radius: 20px; background: var(--sq-surface); box-shadow: var(--sq-shadow); }
.rc-plan-card figcaption { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; }
.rc-plan-card figcaption b { font-size: 17px; font-weight: 600; color: var(--sq-ink); }
.rc-plan-card figcaption span { font-size: 13.5px; color: var(--sq-ink-3); }
.rc-steps { list-style: none; padding: 0 !important; margin: 24px 0; border-top: 1px solid var(--sq-line); }
.rc-steps li { display: flex; gap: 20px; padding: 14px 0; margin: 0 !important; border-bottom: 1px solid var(--sq-line); }
.rc-time { min-width: 3.2em; font-size: 20px; font-weight: 300; color: var(--sq-ink-3); font-variant-numeric: tabular-nums; line-height: 1.3; }
.rc-step-main { display: flex; flex-direction: column; }
.rc-step-main strong { display: flex; align-items: center; gap: 8px; font-size: 16.5px; }
/* The pour's number, as the plan chart's marker draws it. */
.rc-step-n { flex: none; display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; box-shadow: inset 0 0 0 1.2px var(--sq-ink-3); font-size: 11.5px; font-weight: 600; color: var(--sq-ink-2); font-variant-numeric: tabular-nums; }
.rc-step-what { font-size: 15px; color: var(--sq-ink-2); font-variant-numeric: tabular-nums; }
.rc-step-text { color: var(--sq-ink-3); font-size: 14.5px; }
.rc-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0; }
.rc-button { display: inline-flex; align-items: center; height: 42px; padding: 0 18px; border: 1px solid var(--sq-surface-3); border-radius: 999px; background: var(--sq-surface);
  font-size: 14.5px; font-weight: 600; color: var(--sq-ink) !important; text-decoration: none !important; }
.rc-button:hover { border-color: var(--sq-ink-4); }
.rc-button.is-primary { background: var(--sq-accent); border-color: var(--sq-accent); color: #fff !important; }
.rc-panel { display: flex; flex-direction: column; gap: 4px; padding: 16px 20px; border-radius: 16px; background: var(--sq-accent-soft); font-size: 15px; }
.rc-panel strong { color: var(--sq-accent-ink); }
.rc-meta { font-size: 13.5px; color: var(--sq-ink-3); }
/* Wide screens: everything in the left column, and beside it the steps or,
   for a recipe without steps (espresso), the aim. */
@media (min-width: 1280px) {
  .rc-detail { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); column-gap: 56px; align-items: start; }
  .rc-detail > * { grid-column: 1; }
  .rc-detail.has-steps > .rc-steps, .rc-detail.no-steps > .rc-plan-card.is-aim { grid-column: 2; grid-row: 1 / span 12; position: sticky; top: calc(var(--vp-nav-height) + 24px); margin-top: 0; }
  .rc-detail.no-steps > .rc-plan-card.is-aim { margin-top: 64px; }
}
</style>

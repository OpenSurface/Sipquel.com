<script setup>
// "How sharing works" under the recipe browser: from this page to the panel
// (save one, like it, or start a copy in the studio), and how to share your
// own. The JSON excerpt is a real recipe from the library, read at build.
import { computed } from 'vue'
import { data } from './recipes.data.mjs'
import { REPO_URL } from '../../../../community/tools/labels.mjs'
import { RELEASED, BETA_URL } from '../site'
import Ico from './Ico.vue'

const SUBMIT_FORM = `${REPO_URL}/issues/new?template=submit-recipe.yml`
const COMMUNITY = '/screens/community-night.webp'
const RATE = '/screens/rate-night.webp'
// The shortest recipe in the library, as its file holds it.
const sample = computed(() => {
  const it = data.items.find(i => i.id === 'espresso-classic-1-2') || data.items.find(i => i.recipe.type === 'espresso')
  if (!it) return null
  const keys = ['id', 'type', 'name', 'dose', 'yield', 'seconds']
  const o = {}
  for (const k of keys) if (it.recipe[k] !== undefined) o[k] = it.recipe[k]
  return { path: `community/recipes/${it.category}/${it.id}.json`, text: JSON.stringify(o, null, 2).replace('\n}', ',\n  …\n}') }
})
</script>

<template>
  <section id="how" class="how" aria-labelledby="how-h">
    <div class="sec-h"><h2 id="how-h">How sharing works</h2><span class="meta">Every recipe is a small JSON file in the public <a href="https://github.com/OpenSurface/Sipquel.com/tree/main/community/recipes" rel="noopener">Sipquel.com repository</a>. <a href="/recipes/submit">The rules and the review</a>.</span></div>
    <div class="how-g">
      <article class="hw hw-p">
        <div class="hw-t">
        <h3><i>1</i>Save one on your panel</h3>
        <p><template v-if="!RELEASED">From the next firmware release, </template><b>Recipes → Community</b> reads this library, one tab per method, most liked first. <b>Save to my recipes</b> adds a copy as a new recipe; it changes nothing else.</p>
        <p class="hw-2">Or start from a copy: <b>Open in Studio</b> makes a draft of a pour-over or immersion recipe in the <a href="/studio/" target="_self">recipe studio</a>. It runs in your browser, keeps drafts there, and opens a finished draft on your panel.</p>
        </div>
        <div class="hw-f">
        <figure class="bez tall"><img :src="COMMUNITY" width="508" height="528" loading="lazy" decoding="async" alt="The panel’s Community recipes screen on the Pour-over tab: a recipe open with its figures, its plan, Rate and Save to my recipes."></figure>
        <p class="fine-c">The panel’s Community screen. Firmware render; the recipe open in it is a sample.</p>
        </div>
      </article>
      <article class="hw hw-p">
        <div class="hw-t">
        <h3><i>2</i>Like the ones you brew</h3>
        <p>Each recipe has its own GitHub issue; a thumbs-up on it is a like, and the library is sorted by them. On the panel, <b>Rate</b> shows a QR code to the issue. The panel never posts anything itself.</p>
        <p class="hw-2">On this page, <b>Like</b> on a recipe opens the same issue.</p>
        </div>
        <div class="hw-f">
        <figure class="bez rate"><img :src="RATE" width="460" height="396" loading="lazy" decoding="async" alt="The panel’s Rate on GitHub screen, beside its QR code: Scan with your phone and give the recipe a thumbs-up on its GitHub issue. Opens the recipe’s issue on github.com. The panel never posts anything. Done."></figure>
        <p class="fine-c">The panel’s Rate on GitHub screen, cut at its QR code. Firmware render; on the panel the code opens the recipe’s own issue.</p>
        </div>
      </article>
      <article class="hw hw-s">
        <div class="hw-l">
          <h3><i>3</i>Share yours</h3>
          <ol class="flow">
            <li><b>Fill in the form</b><span>On GitHub, or paste a recipe’s JSON. No git needed.</span></li>
            <li><b>A bot checks it</b><span>Format, the panel’s own limits and the community limits. It says what to change in plain words.</span></li>
            <li><b>A maintainer reviews it</b><span>Nothing is merged automatically.</span></li>
            <li><b>It appears here and on panels</b><span>Under CC0 1.0: anyone may use, change and share it.</span></li>
          </ol>
        </div>
        <div class="hw-r">
          <figure v-if="sample" class="json"><figcaption>{{ sample.path }}</figcaption><pre><code>{{ sample.text }}</code></pre></figure>
          <div class="hw-a">
            <a class="btn p" :href="SUBMIT_FORM" rel="noopener">Open the form</a>
            <a class="btn s" href="/studio/" target="_self">Write it in the studio</a>
            <a class="btn g" :href="BETA_URL" target="_blank" rel="noopener">Ask on Discord<span class="sq-sr"> (opens in a new tab)</span></a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

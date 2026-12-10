<script setup>
// /recipes/submit: how a recipe joins the library, as a night page in the
// recipe browser's style. The two ways in, what happens next, the rules and a
// real recipe file. The submit-recipe.yml and report-recipe.yml forms are
// the same ones the browser links to.
import { REPO_URL } from '../../../../community/tools/labels.mjs'
import { RELEASED, BETA_URL } from '../site'
import { useNightPage } from './dark.mjs'
import Ico from './Ico.vue'
import { sampleFile } from './sample.mjs'
import './recipes.css'

useNightPage()
const SUBMIT_FORM = `${REPO_URL}/issues/new?template=submit-recipe.yml`
const GUIDE = `${REPO_URL}/blob/main/CONTRIBUTING-RECIPES.md`
const FOLDER = `${REPO_URL}/tree/main/community/recipes`
const sample = sampleFile()
</script>

<template>
  <main class="rx rx-sub">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/recipes/">Community recipes</a><Ico k="chev" /><span aria-current="page">Share a recipe</span></nav>
    <header class="sub-h">
      <h1>Share a recipe</h1>
      <p>Every recipe in the library is a small file in the public <a :href="FOLDER" rel="noopener">Sipquel.com repository</a>. There are two ways to add yours.</p>
    </header>

    <div class="ways">
      <article class="way way-p">
        <div class="way-k"><Ico k="edit" />With a form<span>No git needed</span></div>
        <p>Open the <b>Submit a recipe</b> form on GitHub and fill it in, or paste a recipe in its JSON box. A bot checks it and comments on your issue. If something needs changing it says what in plain words; edit the issue and it checks again. When everything is right it opens a pull request for review.</p>
        <div class="way-a"><a class="btn p lg" :href="SUBMIT_FORM" rel="noopener"><Ico k="plus" />Open the form</a><a class="btn s lg" href="/studio/" target="_self"><Ico k="studio" />Write it in the studio</a></div>
      </article>
      <article class="way">
        <div class="way-k"><Ico k="code" />With a pull request</div>
        <p>Add one file to the pull request: <code>community/recipes/&lt;type&gt;/&lt;id&gt;.json</code> where the type is espresso, pour-over or immersion and the id is the recipe’s own. Tick the licence box in the pull request description. The format and the limits are in <a class="fn" :href="GUIDE" rel="noopener">CONTRIBUTING-RECIPES.md</a>.</p>
        <div class="way-a"><a class="btn s lg" :href="GUIDE" rel="noopener">Read the format</a></div>
      </article>
    </div>

    <section class="sub-sec" aria-labelledby="next-h">
      <div class="sec-h"><h2 id="next-h">What happens next</h2></div>
      <ol class="steps-h">
        <li><b>The checks run</b><span>Format, the panel’s own limits, and the community limits on top.</span></li>
        <li><b>A maintainer reviews it</b><span>Then merges the pull request. Nothing is merged automatically.</span></li>
        <li><b>It is published</b><span>On <a href="/recipes/">the recipe page</a> and{{ RELEASED ? '' : ', from the next firmware release,' }} on panels under <b>Recipes → Community</b>.</span></li>
        <li><b>People like it</b><span>It gets its own GitHub issue, where people like it with a thumbs-up.</span></li>
      </ol>
    </section>

    <section class="sub-sec sub-two" aria-labelledby="rules-h">
      <div>
        <div class="sec-h"><h2 id="rules-h">The rules</h2></div>
        <ul class="rules">
          <li><Ico k="cup" /><span><b>Real recipes you have brewed</b>One recipe per submission.</span></li>
          <li><Ico k="edit" /><span><b>Your own words</b>When the method is someone else’s, credit them in <b>Author</b> (“after James Hoffmann”).</span></li>
          <li><Ico k="x" /><span><b>Nothing else in the text</b>No advertising, links, contact details or personal data.</span></li>
          <li><Ico k="share" /><span><b>Free to use</b>Released under <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a>: anyone may use, change and share it.</span></li>
        </ul>
        <p class="sub-note">Found a problem with a recipe? Use <b>Report a problem</b> on its page. Questions: <a :href="BETA_URL" target="_blank" rel="noopener">ask on Discord<span class="sq-sr"> (opens in a new tab)</span></a>.</p>
      </div>
      <figure v-if="sample" class="json"><figcaption><template v-for="(p, i) in sample.path.split('/')" :key="i"><template v-if="i">/<wbr></template><span class="pth">{{ p }}</span></template></figcaption><pre><code><span v-for="(l, i) in sample.text.split('\n')" :key="i" class="ln" :style="{ '--i': l.length - l.trimStart().length }">{{ l.trimStart() }}</span></code></pre></figure>
    </section>
  </main>
</template>

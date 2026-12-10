<script setup>
// "How sharing works" under the recipe browser: from this page to the panel
// (save one, like it, or start a copy in the studio), and how to share your
// own. Each panel screen is shown near its own size, so its words read. The
// JSON is a real recipe file from the library, read at build.
import { RELEASED, BETA_URL } from '../site'
import { REPO_URL } from '../../../../community/tools/labels.mjs'
import Ico from './Ico.vue'
import { sampleFile } from './sample.mjs'

const SUBMIT_FORM = `${REPO_URL}/issues/new?template=submit-recipe.yml`
const COMMUNITY = '/screens/community-night.webp'
const RATE = '/screens/rate-night.webp'
const sample = sampleFile()
</script>

<template>
  <section id="how" class="how" aria-labelledby="how-h">
    <div class="sec-h"><h2 id="how-h">How sharing works</h2><span class="meta">Every recipe is a small JSON file in the public <a href="https://github.com/OpenSurface/Sipquel.com/tree/main/community/recipes" rel="noopener">Sipquel.com repository</a>. <a href="/recipes/submit">The rules and the review</a>.</span></div>
    <div class="how-g">
      <article class="hw hw-row">
        <div class="hw-t">
          <h3><i>1</i>Save one on your panel</h3>
          <p><template v-if="!RELEASED">From the next firmware release, </template><b>Recipes → Community</b> reads this library, one tab per method. Choose a recipe to see its figures and plan, then <b>Save to my recipes</b>: it is added as a new recipe and changes nothing else.</p>
          <ol class="path wide">
            <li>Recipes</li><li>Community</li><li>Pour-over, Espresso or Immersion</li><li class="nm">The recipe</li><li class="sv">Save to my recipes</li>
          </ol>
          <p class="hw-2">Or start from a copy: <b>Open in Studio</b> makes a draft of a pour-over or immersion recipe in the <a href="/studio/" target="_self">recipe studio</a>. It runs in your browser, keeps drafts there, and opens a finished draft on your panel.</p>
        </div>
        <figure class="hw-f comm-f">
          <!-- Two crops of one capture: the top, where the recipe's figures are,
               and the bottom, with its actions. The plan between them is left
               out: at this size its axis reads as a stack of numbers. -->
          <div class="bez comm"><img class="cut top" :src="COMMUNITY" width="524" height="214" loading="lazy" decoding="async" alt="The top of the panel’s Community recipes screen: the Pour-over tab chosen, a recipe’s name and author, then its coffee, water, ratio and time."></div>
          <div class="bez comm"><img class="cut bot" :src="COMMUNITY" width="524" height="112" loading="lazy" decoding="async" alt="The bottom of the same screen: Saves a new recipe, without a coffee or grinder preset, then Rate and Save to my recipes."></div>
          <figcaption class="fine-c">The panel’s Community screen, a firmware render: the top, with the recipe’s figures, and the bottom, with its actions.</figcaption>
        </figure>
      </article>
      <article class="hw hw-row flip">
        <div class="hw-t">
          <h3><i>2</i>Like the ones you brew</h3>
          <p>Each recipe has its own GitHub issue; a thumbs-up on it is a like, and the panel lists the most liked first. On the panel, <b>Rate</b> shows a QR code to the recipe’s issue, to open on your phone. The panel never posts anything itself.</p>
          <p class="hw-2">On this page, <b>Like</b> on a recipe opens the same issue.</p>
        </div>
        <figure class="hw-f">
          <div class="bez rate"><img :src="RATE" width="872" height="492" loading="lazy" decoding="async" alt="The panel’s Rate on GitHub screen: a QR code, and beside it Scan with your phone and give the recipe a thumbs-up on its GitHub issue. Opens the recipe’s issue on github.com. The panel never posts anything. Done."><span class="qr-note" aria-hidden="true">QR code to the recipe’s issue</span>
            <!-- On a phone the screen is redrawn at a size its words read; the QR code is the capture's own, blurred. -->
            <div class="rate-live" role="img" aria-label="The panel’s Rate on GitHub screen, redrawn: a QR code to the recipe’s issue, and Scan with your phone and give the recipe a thumbs-up on its GitHub issue. Opens the recipe’s issue on github.com. The panel never posts anything. Done.">
              <div class="rl-h"><Ico k="chevl" />Rate on GitHub</div>
              <div class="rl-b">
                <span class="rl-qr" :style="{ backgroundImage: `url(${RATE})` }"><span>QR code to the recipe’s issue</span></span>
                <div class="rl-t"><b>Scan with your phone and give the recipe a thumbs-up on its GitHub issue.</b><span>Opens the recipe’s issue on github.com. The panel never posts anything.</span></div>
              </div>
              <span class="rl-done"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
            </div>
          </div>
          <figcaption class="fine-c"><span class="cap-wide">The panel’s Rate on GitHub screen. Firmware render; its QR code is blurred here, as it belongs to a sample recipe.</span><span class="cap-narrow">The panel’s Rate on GitHub screen, redrawn to read at phone size. Its QR code is blurred, as it belongs to a sample recipe.</span></figcaption>
        </figure>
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
          <div class="hw-a">
            <a class="btn p" :href="SUBMIT_FORM" rel="noopener"><Ico k="plus" />Open the form</a>
            <a class="btn s" href="/studio/" target="_self"><Ico k="studio" />Write it in the studio</a>
          </div>
          <p class="hw-q">Questions? <a :href="BETA_URL" target="_blank" rel="noopener">Ask on Discord<span class="sq-sr"> (opens in a new tab)</span></a></p>
        </div>
        <figure v-if="sample" class="json"><figcaption><template v-for="(p, i) in sample.path.split('/')" :key="i"><template v-if="i">/<wbr></template><span class="pth">{{ p }}</span></template></figcaption><pre><code><span v-for="(l, i) in sample.text.split('\n')" :key="i" class="ln" :style="{ '--i': l.length - l.trimStart().length }">{{ l.trimStart() }}</span></code></pre></figure>
      </article>
    </div>
  </section>
</template>

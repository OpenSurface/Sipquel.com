---
title: Community recipes
description: Espresso, pour-over and immersion recipes from the Sipquel project, and from anyone who shares one. Free to use (CC0).
layout: page
pageClass: rx-page
---

<script setup>
import RecipeBrowser from '../.vitepress/theme/community/RecipeBrowser.vue'
import RecipeSharing from '../.vitepress/theme/community/RecipeSharing.vue'
import { RELEASED } from '../.vitepress/theme/site'
</script>

<div class="rx rx-index">
<div class="phead">
<div>
<h1>Community recipes</h1>
<p>Espresso, pour-over and immersion recipes from the Sipquel project, and from anyone who shares one. Free to use (CC0). {{ RELEASED ? 'Save' : 'From the next firmware release, save' }} them on your panel from <b>Recipes → Community</b>: a download is saved as a new recipe and changes nothing else.</p>
</div>
<div class="head-acts">
<a class="btn s lg" href="#how">How sharing works</a>
<a class="btn s lg" href="https://github.com/OpenSurface/Sipquel.com/issues/new?template=submit-recipe.yml" rel="noopener"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Share a recipe</a>
</div>
</div>
<RecipeBrowser />
<RecipeSharing />
<p class="fine">Community recipes are shared as-is. Check temperatures and amounts before brewing. Methods credited to named people are described in our own words; Sipquel is not affiliated with them.</p>
</div>

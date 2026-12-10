---
title: Share a recipe
description: How to add your recipe to the Sipquel community library.
layout: page
pageClass: rx-page
---

<script setup>
import { useNightPage } from '../.vitepress/theme/community/dark.mjs'
import '../.vitepress/theme/community/recipes.css'
useNightPage()
</script>

<div class="rx rx-doc">

<nav class="crumb" aria-label="Breadcrumb"><a href="/recipes/">Community recipes</a><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><span aria-current="page">Share a recipe</span></nav>

# Share a recipe

Every recipe in the library is a small file in the public [Sipquel.com repository](https://github.com/OpenSurface/Sipquel.com/tree/main/community/recipes). There are two ways to add yours.

## With a form (no git needed)

Open the **[Submit a recipe](https://github.com/OpenSurface/Sipquel.com/issues/new?template=submit-recipe.yml)** form on GitHub and fill it in, or paste a recipe in its JSON box. A bot checks it and comments on your issue. If something needs changing it says what in plain words; edit the issue and it checks again. When everything is right it opens a pull request for review.

## With a pull request

Add `community/recipes/<espresso|pour-over|immersion>/<id>.json` and tick the licence box in the pull request description. The format and the limits are in [CONTRIBUTING-RECIPES.md](https://github.com/OpenSurface/Sipquel.com/blob/main/CONTRIBUTING-RECIPES.md).

## The rules

- Real recipes you have brewed, one recipe per submission.
- Your own words. When the method is someone else's, credit them in **Author** ("after James Hoffmann").
- No advertising, links, contact details or personal data in the text.
- Released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): anyone may use, change and share it.

## What happens next

1. The checks run: format, the panel's own limits, and the community limits on top.
2. A maintainer reviews the pull request and merges it. Nothing is merged automatically.
3. The recipe appears on [the recipe page](/recipes/) and<Release>, from the next firmware release,</Release> on panels under **Recipes → Community**. It gets its own issue, where people can like it with a thumbs-up.

Found a problem with a recipe? Use **Report a problem** on its page.

</div>

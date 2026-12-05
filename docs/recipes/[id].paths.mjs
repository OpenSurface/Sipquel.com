// One page per community recipe: /recipes/<id>. The panel's "Rate on GitHub"
// QR code points here, so the address stays the same for a recipe's lifetime.
import { loadRecipes } from '../../community/tools/catalog.mjs'
import { repoRoot } from '../.vitepress/theme/community/recipes.data.mjs'

export default {
  watch: ['../../community/recipes/**/*.json'],
  paths() {
    return loadRecipes(repoRoot()).items.map(i => ({ params: { id: i.recipe.id, name: i.recipe.name } }))
  },
  // The name passed the validator: no markup characters can reach the title.
  transformPageData(pageData) {
    const name = pageData.params && pageData.params.name
    if (name) return { title: `${name} - community recipe` }
  },
}

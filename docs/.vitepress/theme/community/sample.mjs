// A real recipe file from the library, whole, as the repository holds it:
// the example on /recipes/ and /recipes/submit. The shortest one (an
// espresso recipe) keeps the example short; nothing is left out of it.
import { data } from './recipes.data.mjs'

export function sampleFile(id = 'espresso-classic-1-2') {
  const it = data.items.find(i => i.id === id) || data.items.find(i => i.recipe.type === 'espresso')
  if (!it) return null
  return { path: `community/recipes/${it.category}/${it.id}.json`, text: JSON.stringify(it.recipe, null, 2) }
}

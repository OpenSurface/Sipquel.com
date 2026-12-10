// A real recipe file from the library, whole, as the repository holds it:
// the example on /recipes/ and /recipes/submit. With a method given, the
// shortest file of that method (the one the recipe browser shows), else the
// shortest of all (an espresso recipe). Nothing is left out of it.
import { data } from './recipes.data.mjs'

const text = it => JSON.stringify(it.recipe, null, 2)
export function sampleFile(category = null) {
  const pool = data.items.filter(i => !category || i.category === category)
  const it = pool.reduce((a, b) => (!a || text(b).length < text(a).length ? b : a), null)
  if (!it) return null
  return { path: `community/recipes/${it.category}/${it.id}.json`, text: text(it) }
}

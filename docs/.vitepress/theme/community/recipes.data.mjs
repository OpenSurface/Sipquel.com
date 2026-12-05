// Build-time data for the recipe pages: every valid community recipe with its
// likes. Read from community/recipes at build time, so the pages are static
// and indexable; the panel reads the same data from /community/v1/.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadCatalog } from '../../../../community/tools/catalog.mjs'

export function repoRoot() {
  const fromHere = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')
  return fs.existsSync(path.join(fromHere, 'community', 'recipes')) ? fromHere : process.cwd()
}

export default {
  watch: ['../../../../community/recipes/**/*.json'],
  load() {
    const c = loadCatalog(repoRoot())
    return { items: c.items, ratingsStale: c.ratingsStale, ratingsUnavailable: c.ratingsUnavailable }
  },
}

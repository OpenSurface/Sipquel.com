// Reads community/recipes/** into a validated, ordered catalogue.
// Shared by build-index.mjs, the website's data loaders and the rating sync.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { CATEGORIES, checkFile, minify } from './validate.mjs'

export const PAGE_SIZE = 12
export const INDEX_MAX = 4096
export const PAGE_MAX = 32768
export const REPO_URL = 'https://github.com/OpenSurface/Sipquel.com'
export const ISSUE_BASE = REPO_URL + '/issues/'

/**
 * Load every recipe file. Invalid files and duplicate ids are left out and
 * reported in `skipped`, so one bad file never takes the site down.
 * @param {string} root repository root
 */
export function loadRecipes(root) {
  const items = [], skipped = []
  const seen = new Map()
  for (const cat of CATEGORIES) {
    const dir = path.join(root, 'community', 'recipes', cat)
    let names = []
    try { names = fs.readdirSync(dir).filter(n => n.endsWith('.json')).sort() } catch { continue }
    for (const name of names) {
      const rel = `community/recipes/${cat}/${name}`
      const full = path.join(dir, name)
      const st = fs.lstatSync(full)
      if (!st.isFile() || st.size > 6144) { skipped.push({ path: rel, errors: ['not a regular file of at most 6 KB'] }); continue }
      const res = checkFile(rel, new Uint8Array(fs.readFileSync(full)))
      if (res.errors.length) { skipped.push({ path: rel, errors: res.errors }); continue }
      const id = res.recipe.id
      if (seen.has(id)) { skipped.push({ path: rel, errors: [`the id is already used by ${seen.get(id)}`] }); continue }
      seen.set(id, rel)
      // Plain objects from here on (the strict parser returns null-prototype objects).
      items.push({ category: cat, path: rel, recipe: JSON.parse(minify(res.recipe)) })
    }
  }
  return { items, skipped }
}

/** Read ratings.json written by ratings.mjs; missing or unreadable means no ratings. */
export function readRatings(file) {
  try {
    const r = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (r && r.schema === 1 && r.items && typeof r.items === 'object') return r
  } catch { /* no ratings yet */ }
  return { schema: 1, stale: true, unavailable: true, items: {} }
}

const byLiked = (a, b) => b.likes - a.likes || (b.added < a.added ? -1 : b.added > a.added ? 1 : 0) || (a.id < b.id ? -1 : 1)
const byNewest = (a, b) => (b.added < a.added ? -1 : b.added > a.added ? 1 : 0) || (a.id < b.id ? -1 : 1)

/** Attach likes and issue numbers and sort. A rating counts only for the same owner. */
export function rank(items, ratings) {
  return items.map(i => {
    const hit = Object.prototype.hasOwnProperty.call(ratings.items, i.recipe.id) ? ratings.items[i.recipe.id] : null
    const r = hit && hit.owner === i.recipe.submittedById ? hit : null
    const likes = r && Number.isInteger(r.likes) && r.likes >= 0 ? r.likes : 0
    const issue = r && Number.isInteger(r.issue) && r.issue > 0 ? r.issue : null
    return { id: i.recipe.id, category: i.category, likes, issue, added: i.recipe.added, recipe: i.recipe }
  }).sort(byLiked)
}

/**
 * Build every published file as { relPath: object }.
 * "generated" is a hash of the content, not a time, so a redeploy with
 * nothing new does not look like a change to a panel that is paging.
 */
export function buildIndex(ranked, ratings, { pageSize = PAGE_SIZE } = {}) {
  const hash = createHash('sha256')
  for (const r of [...ranked].sort((a, b) => (a.id < b.id ? -1 : 1))) hash.update(`${minify(r.recipe)}\n${r.likes}\n${r.issue}\n`)
  const generated = hash.digest('hex').slice(0, 16)
  const files = {}
  const categories = {}
  const wrap = r => ({ likes: r.likes, issue: r.issue, added: r.added, recipe: r.recipe })
  for (const cat of CATEGORIES) {
    const liked = ranked.filter(r => r.category === cat)
    const newest = [...liked].sort(byNewest)
    const pages = Math.max(1, Math.ceil(liked.length / pageSize))
    categories[cat] = { count: liked.length, pages }
    for (const [prefix, list] of [['', liked], ['new-', newest]]) {
      for (let p = 1; p <= pages; p++) {
        files[`${cat}/${prefix}${p}.json`] = {
          schema: 1, category: cat, order: prefix ? 'newest' : 'liked', page: p, pages, count: liked.length, generated,
          items: list.slice((p - 1) * pageSize, p * pageSize).map(wrap),
        }
      }
    }
  }
  for (const r of ranked) files[`r/${r.id}.json`] = { schema: 1, category: r.category, ...wrap(r) }
  files['index.json'] = {
    schema: 1, generated, licence: 'CC0-1.0', repo: REPO_URL, issueBase: ISSUE_BASE, recipeBase: 'https://sipquel.com/recipes/',
    pageSize, ratingsStale: !!ratings.stale, categories,
  }
  files['all.json'] = { schema: 1, generated, ratingsStale: !!ratings.stale, items: ranked.map(r => ({ category: r.category, ...wrap(r) })) }
  return files
}

/** Size limits the panel enforces. Throws when a file would be refused. */
export function checkSizes(files) {
  for (const [rel, obj] of Object.entries(files)) {
    const bytes = Buffer.byteLength(JSON.stringify(obj))
    if (rel === 'index.json' && bytes > INDEX_MAX) throw new Error(`index.json is ${bytes} bytes; the panel accepts at most ${INDEX_MAX}`)
    if (/^[a-z-]+\/(new-)?\d+\.json$/.test(rel) && bytes > PAGE_MAX) throw new Error(`${rel} is ${bytes} bytes; the panel accepts at most ${PAGE_MAX}`)
  }
}

/** Everything the website needs, in one call. */
export function loadCatalog(root, ratingsFile) {
  const { items, skipped } = loadRecipes(root)
  const ratings = readRatings(ratingsFile || path.join(root, 'docs', 'public', 'community', 'v1', 'ratings.json'))
  return { items: rank(items, ratings), skipped, ratingsStale: !!ratings.stale, ratingsUnavailable: !!ratings.unavailable }
}

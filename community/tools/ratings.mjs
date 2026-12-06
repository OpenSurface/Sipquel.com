#!/usr/bin/env node
// Collects likes for the published index: the thumbs-up reactions on each
// recipe's bot-written rating issue (label recipe-rating, body marker
// <!-- sipquel-recipe:<id> owner:<submittedById> -->). Runs in deploy.yml
// before the build.
//
// Likes belong to a submission, not to an id: the marker carries the numeric
// GitHub id of the person who shared the recipe, so a later recipe that
// reuses a removed recipe's id never inherits its likes.
//
// It never fails the build. If GitHub cannot be asked, it keeps the last
// published ratings.json (marked stale); if that cannot be fetched either,
// it writes an empty, unavailable set and the gallery says so.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { github } from './github.mjs'
import { loadRecipes } from './catalog.mjs'
import { parseArgs } from './validate.mjs'

export const MARKER_RE = /<!-- sipquel-recipe:([a-z0-9]+(?:-[a-z0-9]+)*)(?: owner:(0|[1-9]\d{0,14}))? -->/

/** The marker the bot writes for a recipe. */
export const markerFor = r => `<!-- sipquel-recipe:${r.id} owner:${r.submittedById} -->`

/** { id, owner } from an issue body; owner is null for a marker without one. */
export function parseMarker(body) {
  const m = MARKER_RE.exec(typeof body === 'string' ? body : '')
  return m ? { id: m[1], owner: m[2] === undefined ? null : Number(m[2]) } : null
}

/** Recipe id -> owner (submittedById) for the published library. */
export const ownersOf = items => new Map(items.map(i => [i.recipe.id, i.recipe.submittedById]))
const BOTS = new Set(['github-actions', 'github-actions[bot]'])
const PUBLISHED = 'https://sipquel.com/community/v1/ratings.json'

export const QUERY = `query($owner:String!,$name:String!,$cursor:String){
  repository(owner:$owner,name:$name){
    issues(labels:["recipe-rating"],states:[OPEN],first:100,after:$cursor){
      pageInfo{hasNextPage endCursor}
      nodes{ number body author{ __typename login } reactions(content:THUMBS_UP){ totalCount } }
    }
  }
}`

/**
 * Likes by recipe id, from GraphQL issue nodes. Only bot-written issues
 * count, so a look-alike issue cannot add a score; an issue counts only for
 * the recipe whose id AND owner its marker names; the oldest such issue wins.
 * @param {Array<object>} nodes
 * @param {Map<string, number>} owners recipe id -> submittedById (ownersOf)
 */
export function collectRatings(nodes, owners) {
  const items = Object.create(null)
  const sorted = [...nodes].filter(Boolean).sort((a, b) => a.number - b.number)
  for (const n of sorted) {
    if (!n.author || n.author.__typename !== 'Bot' || !BOTS.has(n.author.login)) continue
    const m = parseMarker(n.body)
    if (!m || !owners.has(m.id) || owners.get(m.id) !== m.owner || items[m.id]) continue
    const likes = n.reactions && Number.isInteger(n.reactions.totalCount) ? n.reactions.totalCount : 0
    items[m.id] = { likes, issue: n.number, owner: m.owner }
  }
  return { ...items }
}

/**
 * A published ratings.json is used only if it has the expected shape, and
 * each entry only while the same submission (id and owner) is still published.
 * @param {Map<string, number>} owners recipe id -> submittedById
 */
export function sanitizeRatings(data, owners) {
  const items = {}
  if (!data || data.schema !== 1 || !data.items || typeof data.items !== 'object') return null
  for (const [id, v] of Object.entries(data.items)) {
    if (!owners.has(id) || !v || v.owner !== owners.get(id) || !Number.isInteger(v.likes) || v.likes < 0) continue
    items[id] = { likes: v.likes, issue: Number.isInteger(v.issue) && v.issue > 0 ? v.issue : null, owner: v.owner }
  }
  return items
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
  const out = path.resolve(args.out || path.join(root, 'docs', 'public', 'community', 'v1', 'ratings.json'))
  const known = ownersOf(loadRecipes(root).items)
  let result
  try {
    if (!process.env.GH_TOKEN && !process.env.GITHUB_TOKEN) throw new Error('no token')
    const gh = github()
    const nodes = []
    let cursor = null
    for (let page = 0; page < 20; page++) {
      const data = await gh.graphql(QUERY, { owner: gh.owner, name: gh.name, cursor })
      const issues = data.repository.issues
      nodes.push(...issues.nodes)
      if (!issues.pageInfo.hasNextPage) break
      cursor = issues.pageInfo.endCursor
    }
    result = { schema: 1, generated: new Date().toISOString(), stale: false, items: collectRatings(nodes, known) }
    console.log(`ratings: ${Object.keys(result.items).length} rated recipe(s) from ${nodes.length} issue(s)`)
  } catch (err) {
    console.log(`ratings: GitHub was not reachable (${err.message}); using the last published ratings`)
    try {
      const res = await fetch(PUBLISHED, { signal: AbortSignal.timeout(10000), redirect: 'error' })
      const items = res.ok ? sanitizeRatings(await res.json(), known) : null
      if (!items) throw new Error(`answer ${res.status}`)
      result = { schema: 1, generated: new Date().toISOString(), stale: true, items }
    } catch (err2) {
      console.log(`ratings: no published ratings either (${err2.message}); likes show as unavailable`)
      result = { schema: 1, generated: new Date().toISOString(), stale: true, unavailable: true, items: {} }
    }
  }
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, JSON.stringify(result))
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  main().catch(err => console.log(`ratings: skipped (${err.message})`))
}

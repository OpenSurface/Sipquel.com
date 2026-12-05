#!/usr/bin/env node
// Collects likes for the published index: the thumbs-up reactions on each
// recipe's bot-written rating issue (label recipe-rating, body marker
// <!-- sipquel-recipe:<id> -->). Runs in deploy.yml before the build.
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

export const MARKER_RE = /<!-- sipquel-recipe:([a-z0-9]+(?:-[a-z0-9]+)*) -->/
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
 * count, so a look-alike issue cannot add a score; the oldest issue for an
 * id wins; ids that are not in the library are ignored.
 */
export function collectRatings(nodes, knownIds) {
  const items = {}
  const sorted = [...nodes].filter(Boolean).sort((a, b) => a.number - b.number)
  for (const n of sorted) {
    if (!n.author || n.author.__typename !== 'Bot' || !BOTS.has(n.author.login)) continue
    const m = MARKER_RE.exec(typeof n.body === 'string' ? n.body : '')
    if (!m || !knownIds.has(m[1]) || items[m[1]]) continue
    const likes = n.reactions && Number.isInteger(n.reactions.totalCount) ? n.reactions.totalCount : 0
    items[m[1]] = { likes, issue: n.number }
  }
  return items
}

/** A published ratings.json is used only if it has the expected shape. */
export function sanitizeRatings(data, knownIds) {
  const items = {}
  if (!data || data.schema !== 1 || !data.items || typeof data.items !== 'object') return null
  for (const [id, v] of Object.entries(data.items)) {
    if (!knownIds.has(id) || !v || !Number.isInteger(v.likes) || v.likes < 0) continue
    items[id] = { likes: v.likes, issue: Number.isInteger(v.issue) && v.issue > 0 ? v.issue : null }
  }
  return items
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
  const out = path.resolve(args.out || path.join(root, 'docs', 'public', 'community', 'v1', 'ratings.json'))
  const known = new Set(loadRecipes(root).items.map(i => i.recipe.id))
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

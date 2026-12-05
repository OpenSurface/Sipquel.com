#!/usr/bin/env node
// Writes the published community library to docs/public/community/v1/ (gitignored).
// Runs before every site build (npm run docs:build). ratings.json, written
// earlier by ratings.mjs, is kept; everything else in the folder is rebuilt.
//
// Invalid recipe files are left out with an error annotation, so one bad file
// cannot stop the site or the daily ratings refresh. Pass --strict to fail
// instead (used in CI checks).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildIndex, checkSizes, loadRecipes, rank, readRatings } from './catalog.mjs'
import { parseArgs } from './validate.mjs'

const args = parseArgs(process.argv.slice(2))
const root = path.resolve(args.root || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'))
const out = path.resolve(args.out || path.join(root, 'docs', 'public', 'community', 'v1'))

const { items, skipped } = loadRecipes(root)
for (const s of skipped) {
  const msg = s.errors.join('; ').replace(/[\r\n%]/g, ' ')
  console.log(process.env.GITHUB_ACTIONS ? `::error file=${s.path}::left out of the library: ${msg}` : `left out ${s.path}: ${msg}`)
}
if (skipped.length && args.strict) {
  console.error(`${skipped.length} recipe file(s) are invalid`)
  process.exit(1)
}

const ratingsFile = path.join(out, 'ratings.json')
const ratings = readRatings(ratingsFile)
const files = buildIndex(rank(items, ratings), ratings)
checkSizes(files)

// Rebuild the folder, keeping only ratings.json.
const keep = fs.existsSync(ratingsFile) ? fs.readFileSync(ratingsFile) : null
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
if (keep) fs.writeFileSync(ratingsFile, keep)
for (const [rel, obj] of Object.entries(files)) {
  const full = path.join(out, ...rel.split('/'))
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, JSON.stringify(obj))
}
// The JSON Schema, for editors: https://sipquel.com/community/v1/recipe.schema.json
const schemaFile = path.join(root, 'community', 'schema', 'recipe-v1.schema.json')
if (fs.existsSync(schemaFile)) fs.copyFileSync(schemaFile, path.join(out, 'recipe.schema.json'))
const index = files['index.json']
const counts = Object.entries(index.categories).map(([c, v]) => `${c} ${v.count}`).join(', ')
console.log(`community library: ${items.length} recipe(s) (${counts}), ${skipped.length} left out, generated ${index.generated}`)

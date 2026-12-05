// The published index, ratings and rating issues.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildIndex, checkSizes, loadRecipes, rank } from '../catalog.mjs'
import { collectRatings, sanitizeRatings } from '../ratings.mjs'
import { planRatingIssues, ratingBody, ratingTitle } from '../publish.mjs'
import { statusFor } from '../gate.mjs'
import { minify } from '../validate.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..', '..')
const { items } = loadRecipes(root)
const known = new Set(items.map(i => i.recipe.id))
const bot = { __typename: 'Bot', login: 'github-actions' }

test('likes come only from bot-written issues for known recipes', () => {
  const nodes = [
    { number: 10, body: '<!-- sipquel-recipe:v60-rao -->', author: bot, reactions: { totalCount: 7 } },
    { number: 11, body: '<!-- sipquel-recipe:v60-rao -->', author: bot, reactions: { totalCount: 99 } }, // a later duplicate
    { number: 12, body: '<!-- sipquel-recipe:chemex-hoffmann -->', author: { __typename: 'User', login: 'github-actions' }, reactions: { totalCount: 500 } },
    { number: 13, body: '<!-- sipquel-recipe:not-a-recipe -->', author: bot, reactions: { totalCount: 5 } },
    { number: 14, body: 'no marker', author: bot, reactions: { totalCount: 5 } },
    null,
  ]
  assert.deepEqual(collectRatings(nodes, known), { 'v60-rao': { likes: 7, issue: 10 } })
})

test('a fallback ratings file is used only when it has the right shape', () => {
  assert.equal(sanitizeRatings({ schema: 2, items: {} }, known), null)
  assert.deepEqual(sanitizeRatings({ schema: 1, items: { 'v60-rao': { likes: 3, issue: 4 }, x: { likes: 1 }, 'april-base': { likes: -1 } } }, known),
    { 'v60-rao': { likes: 3, issue: 4 } })
})

test('the index is small, paged, ordered by likes, and its hash ignores build time', () => {
  const ratings = { stale: false, items: { 'april-base': { likes: 9, issue: 3 }, 'v60-rao': { likes: 2, issue: 4 } } }
  const files = buildIndex(rank(items, ratings), ratings)
  checkSizes(files)
  const index = files['index.json']
  assert.ok(Buffer.byteLength(JSON.stringify(index)) <= 4096)
  assert.deepEqual(index.categories['pour-over'], { count: 10, pages: 1 })
  const page = files['pour-over/1.json']
  assert.equal(page.items[0].recipe.id, 'april-base')
  assert.equal(page.items[1].recipe.id, 'v60-rao')
  assert.equal(page.generated, index.generated)
  assert.ok(files['pour-over/new-1.json'])
  assert.equal(files['r/v60-rao.json'].likes, 2)
  assert.equal(buildIndex(rank(items, ratings), ratings)['index.json'].generated, index.generated)
  const more = { stale: false, items: { ...ratings.items, 'v60-rao': { likes: 3, issue: 4 } } }
  assert.notEqual(buildIndex(rank(items, more), more)['index.json'].generated, index.generated)
})

test('pages split at 12 and a full page stays under 32 KB', () => {
  const big = []
  for (let i = 0; i < 30; i++) {
    const r = JSON.parse(JSON.stringify(items.find(x => x.recipe.id === 'v60-hoffmann-2cup').recipe))
    r.id = `v60-copy-${i}`
    r.description = 'D'.repeat(200)
    big.push({ category: 'pour-over', recipe: r })
  }
  const ratings = { items: {} }
  const files = buildIndex(rank(big, ratings), ratings)
  assert.equal(files['index.json'].categories['pour-over'].pages, 3)
  assert.equal(files['pour-over/3.json'].items.length, 6)
  checkSizes(files)
  // 12 recipes at the 2,400-byte maximum still fit in a page.
  const max = 12 * (2400 + 80) + 400
  assert.ok(max <= 32768)
})

test('every published recipe is the minified repository copy', () => {
  const files = buildIndex(rank(items, { items: {} }), { items: {} })
  for (const i of items) assert.equal(JSON.stringify(files[`r/${i.recipe.id}.json`].recipe), minify(i.recipe))
})

test('rating issues: create missing, reopen closed, refresh changed, close removed', () => {
  const pick = id => items.find(i => i.recipe.id === id)
  const live = [pick('v60-rao'), pick('april-base'), pick('chemex-hoffmann')]
  const issue = (number, id, extra = {}) => ({ number, state: 'open', user: { login: 'github-actions[bot]', type: 'Bot' },
    title: ratingTitle(pick(id) ? pick(id).recipe : { name: 'x', type: 'espresso' }), body: `<!-- sipquel-recipe:${id} -->`, ...extra })
  const issues = [
    { ...issue(1, 'v60-rao'), body: ratingBody(pick('v60-rao').recipe) }, // up to date
    issue(2, 'april-base', { state: 'closed' }), // closed by mistake
    issue(3, 'gone-recipe'), // removed from the library
    { ...issue(4, 'chemex-hoffmann'), user: { login: 'mallory', type: 'User' } }, // a look-alike
  ]
  const ops = planRatingIssues(live, issues).map(o => `${o.op}:${o.id}`)
  assert.deepEqual(ops.sort(), ['close:gone-recipe', 'create:chemex-hoffmann', 'reopen:april-base', 'update:april-base'].sort())
})

test('rating issue text keeps contributor text in code spans', () => {
  const r = { ...items[0].recipe, name: 'Name', author: 'Someone' }
  const body = ratingBody(r)
  assert.match(body, /^<!-- sipquel-recipe:[a-z0-9-]+ -->/)
  assert.match(body, /`Name`/)
  assert.ok(ratingTitle(r).startsWith('Rate: Name ('))
})

test('the gate maps the validator result to a commit status', () => {
  assert.equal(statusFor('0').state, 'success')
  assert.equal(statusFor('1').state, 'failure')
  assert.equal(statusFor('').state, 'error')
  assert.equal(statusFor('error').state, 'error')
})

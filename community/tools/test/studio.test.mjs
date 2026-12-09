// The recipe studio on sipquel.com (Sipquel docs/web/STUDIO.md sections 3 and 7).
// Every firmware pins one module, docs/public/companion/<TAG>/studio.js, by its
// SHA-384: each must still hash to its TAG. The /studio page loads the newest
// one by hash, and that published file passes the same shared vectors the panel
// and the companion run (community/tools/test/studio/, copied by the private
// repository's tools/studio_publish.py with each module).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..', '..')
const companion = path.join(root, 'docs/public/companion')
const page = path.join(root, 'docs/public/studio')
const tags = fs.existsSync(companion) ? fs.readdirSync(companion) : []
const pin = (() => {
  const js = fs.readFileSync(path.join(page, 'studio-page.js'), 'utf8')
  return { sh: js.match(/'(sha384-[A-Za-z0-9+/]{64})'/)?.[1], tag: js.match(/'\/companion\/([0-9a-f]{16})\/studio\.js'/)?.[1] }
})()

test('every pinned studio module hashes to its TAG and is alone in its folder', () => {
  assert.ok(tags.length >= 1, 'no studio module is published')
  for (const t of tags) {
    assert.match(t, /^[0-9a-f]{16}$/, `companion/${t} is not a TAG`)
    assert.deepEqual(fs.readdirSync(path.join(companion, t)), ['studio.js'], `companion/${t} holds more than studio.js`)
    const h = createHash('sha384').update(fs.readFileSync(path.join(companion, t, 'studio.js'))).digest('hex')
    assert.equal(h.slice(0, 16), t, `companion/${t}/studio.js was changed after it was published`)
  }
})

test('/studio loads a published module, by its hash, under a strict policy', () => {
  assert.ok(pin.sh && pin.tag, 'studio-page.js names no module')
  assert.ok(tags.includes(pin.tag), `studio-page.js names companion/${pin.tag}, which is not published`)
  const bytes = fs.readFileSync(path.join(companion, pin.tag, 'studio.js'))
  assert.equal(pin.sh, 'sha384-' + createHash('sha384').update(bytes).digest('base64'), 'studio-page.js carries another hash')
  const html = fs.readFileSync(path.join(page, 'index.html'), 'utf8')
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1] || ''
  assert.match(csp, /default-src 'none'/)
  assert.match(csp, /script-src 'self';/)
  assert.match(csp, /connect-src 'self';/)
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/, 'an inline script would be refused by the policy')
  assert.match(html, /id="sq-studio" data-mode="site" data-api="1"/)
})

test('the published module passes the shared About and link vectors', async () => {
  const { checks } = await import(pathToFileURL(path.join(companion, pin.tag, 'studio.js')).href)
  const about = JSON.parse(fs.readFileSync(path.join(here, 'studio/vectors.json'), 'utf8'))
  for (const c of about.cases) {
    const bytes = c.hex != null ? Uint8Array.from(c.hex.match(/../g) || [], h => parseInt(h, 16)) : new TextEncoder().encode(c.text)
    const got = checks.checkBody(bytes, c.kind), e = c.expect
    if (e.status === 200) assert.deepEqual([got.status, got.canonical, got.aboutRev], [200, e.canonical, e.aboutRev], c.name)
    else if (e.status === 400) assert.deepEqual([got.status, got.rule, got.field], [400, e.rule, e.field], c.name)
    else assert.equal(got.status, e.status, c.name)
  }
  const link = JSON.parse(fs.readFileSync(path.join(here, 'studio/handoff_vectors.json'), 'utf8'))
  for (const c of link.cases) {
    const got = checks.openLink(c.d, { now: link.now, nonces: link.nonces, kinds: ['pour'] })
    assert.equal(got.outcome, c.expect.outcome, c.name)
    if (c.expect.code) assert.equal(got.code, c.expect.code, c.name)
    if (c.expect.outcome === 'edit') assert.equal(got.id, c.expect.id, c.name)
  }
})

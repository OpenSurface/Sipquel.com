// The site's release notes: which published firmware drops them, and the
// version label they name (docs/.vitepress/release.mjs).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compareVersions, labelOf, readRelease, releaseInfo, SITE_SHOWS } from '../../../docs/.vitepress/release.mjs'

test('versions compare by number, not as text', () => {
  assert.equal(compareVersions('0.4.5', '0.4.478'), -1)
  assert.equal(compareVersions('0.4.478', '0.4.478'), 0)
  assert.equal(compareVersions('0.4.1000', '0.4.478'), 1)
  assert.equal(compareVersions('0.4', '0.4.478'), null)
})

test('the label: manifest field first, then the installer, then the 0.0.N rule', () => {
  assert.equal(labelOf('0.4.478', { ota: { label: '0.0.478' } }), '0.0.478')
  assert.equal(labelOf('0.4.478', { ota: { displayVersion: '0.0.478' } }), '0.0.478')
  assert.equal(labelOf('0.4.478', { parts: { version: '0.4.478', displayVersion: '0.0.478' } }), '0.0.478')
  assert.equal(labelOf('0.4.479', { parts: { version: '0.4.478', displayVersion: '0.0.478' } }), '0.0.479')
  assert.equal(labelOf('0.4.478', { web: { version: '0.0.478' } }), '0.0.478')
  assert.equal(labelOf('0.4.478'), '0.0.478')
  // Published before the relabel: keeps its own number.
  assert.equal(labelOf('0.4.5'), '0.4.5')
  assert.equal(labelOf('0.3.19'), '0.3.19')
})

test('an older release keeps the notes and names its own version', () => {
  const r = releaseInfo({ ota: { version: '0.4.5' } })
  assert.deepEqual(r, { version: '0.4.5', label: '0.4.5', shows: '0.0.478', current: false })
})

test('the release the site shows, or a newer one, drops the notes', () => {
  assert.equal(releaseInfo({ ota: { version: SITE_SHOWS } }).current, true)
  assert.equal(releaseInfo({ ota: { version: '0.4.480' } }).current, true)
  assert.equal(releaseInfo({ ota: { version: '0.4.480' } }).label, '0.0.480')
})

test('no manifest, or a broken one, keeps the notes', () => {
  assert.equal(releaseInfo({}).current, false)
  assert.equal(releaseInfo({ ota: { version: 'next' } }).current, false)
})

test('the published manifest in this repository is read', () => {
  const r = readRelease(new URL('../../../docs/public/firmware/p4_7inch_rev2/', import.meta.url))
  assert.ok(r.version, 'the OTA manifest has a version')
  assert.ok(r.label)
})

test('the site reads Rev 2 by its own id, never the legacy folder', () => {
  const config = readFileSync(new URL('../../../docs/.vitepress/config.mts', import.meta.url), 'utf8')
  assert.match(config, /const FIRMWARE = new URL\('\.\.\/public\/firmware\/p4_7inch_rev2\/'/)
  assert.doesNotMatch(config, /firmware\/p4_7inch\//)
})

test('the legacy manifest repeats Rev 2\'s release for panels installed before 0.0.481', () => {
  const legacy = JSON.parse(readFileSync(new URL('../../../docs/public/firmware/p4_7inch/manifest.json', import.meta.url), 'utf8'))
  const rev2 = JSON.parse(readFileSync(new URL('../../../docs/public/firmware/p4_7inch_rev2/manifest.json', import.meta.url), 'utf8'))
  assert.equal(legacy.board, 'p4_7inch')
  assert.equal(rev2.board, 'p4_7inch_rev2')
  for (const key of ['version', 'size', 'sha256', 'url']) assert.equal(legacy[key], rev2[key], key)
})

test('a manifest that writes the label still counts as the release it names', () => {
  const r = releaseInfo({ ota: { version: '0.0.478' } })
  assert.equal(r.current, true)
  assert.equal(r.label, '0.0.478')
  assert.equal(releaseInfo({ ota: { version: '0.0.477' } }).current, false)
  assert.equal(releaseInfo({ ota: { version: '0.0.477' } }).label, '0.0.477')
})

test('every deploy requires Rev 2 and the legacy manifest, for ever', () => {
  const deploy = readFileSync(new URL('../../../.github/workflows/deploy.yml', import.meta.url), 'utf8')
  assert.match(deploy, /firmware\/p4_7inch_rev2\/manifest\.json firmware\/p4_7inch\/manifest\.json/)
  assert.match(deploy, /\.board == "p4_7inch" and/)
  assert.match(deploy, /for key in version size sha256 url; do/)
  assert.match(deploy, /for board in p4_7inch_rev1 p4_7inch_rev2 p4_7inch_rev3; do/)
  assert.match(deploy, /if \[ "\$board" != p4_7inch_rev2 \]/)
})

// The verify step's list is one shell `for` over continued lines. A stray
// literal "\n" in place of a continuation turns into a word ("n...") that is
// never a file, and the step fails on every deploy.
test('the built-site check lists only real paths, the studio among them', () => {
  const deploy = readFileSync(new URL('../../../.github/workflows/deploy.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n')
  const step = deploy.slice(deploy.indexOf('- name: Verify the built site'))
  const list = step.slice(step.indexOf('for f in ') + 'for f in '.length, step.indexOf('; do'))
  const words = list.replace(/\\\n/g, ' ').trim().split(/\s+/)
  for (const w of words) assert.match(w, /^[a-z0-9][a-z0-9_./-]*\.[a-z]+$|^CNAME$/, `"${w}" is not a path`)
  for (const f of ['studio/index.html', 'studio/studio-page.js', 'studio/studio-page.css', 'community/v1/r/v60-rao.json'])
    assert.ok(words.includes(f), f)
  assert.doesNotMatch(list, /\\n/)
})

// The setup Panel step shows a real capture of the release: 0.0.481 names
// Rev 2's board p4_7inch_rev2 there. The 0.0.480 capture (and its alt text,
// "board p4_7inch") must be replaced with the 0.0.481 one in the commit that
// publishes 0.0.481: this test fails until then, so the deploy that carries
// Rev 2's new id cannot carry the old screen.
test('the setup Panel step is a capture that names Rev 2 by its own id', async () => {
  const { createHash } = await import('node:crypto')
  const steps = readFileSync(new URL('../../../docs/.vitepress/theme/SetupSteps.vue', import.meta.url), 'utf8')
  const panel = steps.slice(steps.indexOf("src: '/screens/setup-panel.webp'"))
  const alt = panel.slice(0, panel.indexOf('caption:'))
  assert.match(alt, /\(board p4_7inch_rev2\)/)
  assert.doesNotMatch(alt, /\bp4_7inch\b(?!_)/)
  const image = readFileSync(new URL('../../../docs/public/screens/setup-panel.webp', import.meta.url))
  assert.notEqual(createHash('sha256').update(image).digest('hex'),
    'c87f772f0c8380f195ae969eb72a8c4f3562b30b767ed475d1fec8c91f0effc9', 'still the 0.0.480 capture')
})

// The recipe studio page is static HTML that VitePress copies untouched, and
// check-assets.mjs refuses a built icon or brand reference without ?v=: the
// build versions every static page it lists (assets.mjs STATIC_PAGES).
test('every static page under docs/public gets versioned references at build', async () => {
  const { readdirSync } = await import('node:fs')
  const { ASSET_REF, STATIC_PAGES, assetHashes, versionedStatic, PUBLIC_DIR } = await import('../../../docs/.vitepress/assets.mjs')
  const pages = readdirSync(PUBLIC_DIR, { recursive: true }).map((p) => String(p).split(String.fromCharCode(92)).join('/'))
    .filter((p) => p.endsWith('.html') && !/^(firmware|community|companion)\//.test(p))
  assert.deepEqual(pages.sort(), [...STATIC_PAGES].sort())
  const map = assetHashes()
  for (const rel of STATIC_PAGES) {
    const refs = [...versionedStatic(PUBLIC_DIR, rel, map).matchAll(ASSET_REF)]
    assert.ok(refs.length, `${rel} names no icon or brand file`)
    for (const [ref, key, , ver] of refs) assert.equal(ver, map[key], `${rel}: ${ref}`)
  }
})

// The studio page names its stylesheet and script by fixed paths that GitHub
// Pages caches: a returning visitor once got the old stylesheet and script
// with a new page. The build versions both by content hash, like the icons.
test('the studio page loads its stylesheet and script by content hash', async () => {
  const { STATIC_PAGES, assetHashes, versionedStatic, PUBLIC_DIR } = await import('../../../docs/.vitepress/assets.mjs')
  assert.ok(STATIC_PAGES.includes('studio/index.html'))
  const map = assetHashes()
  const page = versionedStatic(PUBLIC_DIR, 'studio/index.html', map)
  for (const key of ['studio/studio-page.css', 'studio/studio-page.js']) {
    assert.match(map[key] || '', /^[0-9a-f]{8}$/, `${key} has no content hash`)
    assert.ok(page.includes(`/${key}?v=${map[key]}`), `studio/index.html does not load /${key}?v=${map[key]}`)
    assert.doesNotMatch(page, new RegExp(`/${key.replace(/[.]/g, '[.]')}(?![?]v=)`), `an unversioned /${key} is left in studio/index.html`)
  }
})

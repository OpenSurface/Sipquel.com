// The browser installer's screen choice (docs/.vitepress/theme/screens.mjs,
// Installer.vue) and every published board folder it can load.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import {
  SCREENS, EXPECTED_OFFSETS, manifestPath, screenById, screenFromQuery, blankPanelParts, canInstall, otherScreenAdvice,
} from '../../../docs/.vitepress/theme/screens.mjs'

const PUBLIC = new URL('../../../docs/public/', import.meta.url)
const THEME = new URL('../../../docs/.vitepress/theme/', import.meta.url)
const readJson = (url) => JSON.parse(readFileSync(url, 'utf8'))
const folder = (board) => new URL(`firmware/${board}/`, PUBLIC)
const published = SCREENS.filter((s) => existsSync(new URL('web/manifest.json', folder(s.board))))

test('two screens, one firmware folder each, with the back-label rule', () => {
  assert.deepEqual(SCREENS.map((s) => [s.id, s.board, s.title]), [
    ['newer', 'p4_7inch', 'Newer screen'],
    ['older', 'p4_7inch_oldlcd', 'Older screen'],
  ])
  // GUITION's rule says only that V2 means the new panel (their burning
  // instructions, line 3). Nothing claims the converse, an example number or
  // a share of panels that no source gives.
  assert.match(screenById('newer').text, /"V2" after the material number/)
  assert.match(screenById('newer').text, /If you are not sure, start here/)
  assert.match(screenById('older').text, /GUITION name no label mark/)
  for (const s of SCREENS) {
    assert.doesNotMatch(s.text, /\d{6,}-V2|Most panels|No V2 after/i, s.id)
  }
  for (const s of SCREENS) assert.equal(manifestPath(s.board), `/firmware/${s.board}/web/manifest.json`)
})

test('the older screen stays labelled untested until someone with it confirms it', () => {
  // HARDWARE_VARIANTS.md "Not qualified"; RELEASE.md's owner exception.
  assert.match(screenById('older').untested, /^Not yet tested on this screen by anyone using Sipquel\./)
  assert.equal(screenById('newer').untested, undefined, 'the newer screen runs on every installed panel')
  const vue = readFileSync(new URL('Installer.vue', THEME), 'utf8')
  assert.match(vue, /<span v-if="s\.untested" class="sq-inst-card-untested">\{\{ s\.untested \}\}<\/span>/)
})

test('a dark screen is sent to the other card only when it can be chosen', () => {
  const both = { newer: { status: 'ready' }, older: { status: 'ready' } }
  const newerOnly = { newer: { status: 'ready' }, older: { status: 'missing' } }
  assert.deepEqual(otherScreenAdvice({ screen: 'newer', cards: both }), { other: screenById('older'), switchable: true })
  assert.deepEqual(otherScreenAdvice({ screen: 'older', cards: both }), { other: screenById('newer'), switchable: true })
  assert.deepEqual(otherScreenAdvice({ screen: 'newer', cards: newerOnly }), { other: screenById('older'), switchable: false })
  assert.deepEqual(otherScreenAdvice({ screen: null, cards: both }), { other: null, switchable: true })
  assert.deepEqual(otherScreenAdvice({ screen: null, cards: newerOnly }), { other: null, switchable: false })
  assert.deepEqual(otherScreenAdvice({ screen: 'p4_7inch', cards: newerOnly }), { other: null, switchable: false })
  assert.equal(otherScreenAdvice({ screen: 'newer', cards: { newer: { status: 'ready' }, older: { status: 'checking' } } }).switchable, false)
  const vue = readFileSync(new URL('Installer.vue', THEME), 'utf8')
  assert.match(vue, /<p v-if="advice\.switchable" class="sq-inst-note">/)
  assert.match(vue, /<p v-else class="sq-inst-note">[^<]*not published here yet/)
})

test('?screen= preselects a card; anything else preselects nothing', () => {
  assert.equal(screenFromQuery('?screen=newer'), 'newer')
  assert.equal(screenFromQuery('?screen=older'), 'older')
  assert.equal(screenFromQuery('?x=1&screen=older'), 'older')
  for (const q of ['', '?', '?screen=', '?screen=Older', '?screen=p4_7inch', '?screen=old', undefined]) {
    assert.equal(screenFromQuery(q), null, String(q))
  }
})

test('the button needs a chosen, published screen and the erase box', () => {
  const cards = { newer: { status: 'ready' }, older: { status: 'missing' } }
  const ok = { screen: 'newer', cards, confirmed: true, supported: true }
  assert.equal(canInstall(ok), true)
  assert.equal(canInstall({ ...ok, screen: null }), false, 'no screen chosen')
  assert.equal(canInstall({ ...ok, confirmed: false }), false, 'erase box not ticked')
  assert.equal(canInstall({ ...ok, supported: false }), false, 'no Web Serial')
  assert.equal(canInstall({ ...ok, screen: 'older' }), false, 'not published')
  assert.equal(canInstall({ ...ok, cards: { newer: { status: 'checking' } } }), false, 'still checking')
})

test('only the blank-panel layout is offered', () => {
  const parts = EXPECTED_OFFSETS.map((offset, i) => ({ path: `p${i}.bin`, offset }))
  const good = { new_install_prompt_erase: false, builds: [{ chipFamily: 'ESP32-P4', parts }] }
  assert.equal(blankPanelParts(good), parts)
  assert.equal(blankPanelParts({ ...good, new_install_prompt_erase: true }), null)
  assert.equal(blankPanelParts({ ...good, builds: [{ chipFamily: 'ESP32-P4', parts: parts.slice(3, 4) }] }), null, 'app only')
  assert.equal(blankPanelParts({ ...good, builds: [{ chipFamily: 'ESP32-S3', parts }] }), null)
  assert.equal(blankPanelParts({ ...good, builds: [good.builds[0], good.builds[0]] }), null)
  assert.equal(blankPanelParts({ ...good, builds: [{ chipFamily: 'ESP32-P4', parts: [...parts].reverse() }] }), null)
  assert.equal(blankPanelParts(null), null)
})

test('the newer screen, which every installed panel updates from, is published', () => {
  assert.ok(published.some((s) => s.board === 'p4_7inch'))
})

for (const s of published) {
  test(`${s.board}: the installer's parts resolve and every file names this board`, () => {
    const dir = folder(s.board)
    const web = readJson(new URL('web/manifest.json', dir))
    const parts = blankPanelParts(web)
    assert.ok(parts, 'web/manifest.json is the blank-panel layout')
    for (const p of parts) {
      const file = new URL(p.path, new URL('web/', dir))
      assert.ok(existsSync(file) && statSync(file).size > 0, `${p.path} is published`)
      assert.ok(file.href.startsWith(dir.href), `${p.path} stays inside firmware/${s.board}/`)
    }
    const ota = readJson(new URL('manifest.json', dir))
    assert.equal(ota.board, s.board, 'the signed OTA manifest names this folder')
    assert.ok(existsSync(new URL(ota.url.split('/').pop(), dir)), 'the OTA manifest names a published image')
    const receipt = readJson(new URL('web/parts.json', dir))
    assert.equal(receipt.board, s.board, 'parts.json names this folder')
    if ('screen' in receipt) assert.equal(receipt.screen, s.title)
    assert.equal(receipt.displayVersion, web.version, 'the card shows the version it installs')
  })
}

test('the page uses these rules and preselects nothing by itself', () => {
  const vue = readFileSync(new URL('Installer.vue', THEME), 'utf8')
  assert.match(vue, /from '\.\/screens\.mjs'/)
  assert.match(vue, /const screen = ref<string \| null>\(null\)/)
  assert.match(vue, /screenFromQuery\(location\.search\)/)
  assert.match(vue, /<esp-web-install-button v-if="installable"/)
  assert.match(vue, /type="radio"/)
  assert.doesNotMatch(vue, /p4_7inch/, 'board ids come from screens.mjs only')
  assert.doesNotMatch(vue, /purchase(d)? (in|before|after) \d/i, 'no purchase-date cut-off is known')
})

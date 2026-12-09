// The browser installer's revision choice, chip check and install modes
// (docs/.vitepress/theme/screens.mjs, Installer.vue) and every published board
// folder it can load.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import {
  REVISIONS, MODES, DEFAULT_MODE, KEEP_OFFSETS, FRESH_OFFSETS, manifestPath, revisionById, revisionFromQuery,
  chipText, chipCheck, modeParts, otherRevisions, chipMismatch, canInstall,
} from '../../../docs/.vitepress/theme/screens.mjs'

const PUBLIC = new URL('../../../docs/public/', import.meta.url)
const THEME = new URL('../../../docs/.vitepress/theme/', import.meta.url)
const ROOT = new URL('../../../', import.meta.url)
const readJson = (url) => JSON.parse(readFileSync(url, 'utf8'))
const folder = (board) => new URL(`firmware/${board}/`, PUBLIC)
const published = REVISIONS.filter((r) => existsSync(new URL('web/manifest.json', folder(r.board))))
const vue = () => readFileSync(new URL('Installer.vue', THEME), 'utf8')
const cardsWith = (modes) => Object.fromEntries(REVISIONS.map((r) => [r.id, { status: 'ready', modes: { ...modes } }]))

test('three revisions, one firmware folder each, with their chip windows', () => {
  assert.deepEqual(REVISIONS.map((r) => [r.id, r.board, r.title, r.window]), [
    ['rev1', 'p4_7inch_rev1', 'Rev 1', [1, 199]],
    ['rev2', 'p4_7inch_rev2', 'Rev 2', [1, 199]],
    ['rev3', 'p4_7inch_rev3', 'Rev 3', [301, 399]],
  ])
  // GUITION's rule says only that V2 means the new panel (their burning
  // instructions, line 3). Nothing claims an example number or a share of panels.
  assert.match(revisionById('rev2').text, /"V2" after the material number/)
  assert.match(revisionById('rev3').text, /v3\.x/)
  for (const r of REVISIONS) {
    assert.doesNotMatch(r.text, /\d{6,}-V2|Most panels|\b(old|new|older|newer)\b/i, r.id)
    assert.equal(manifestPath(r.board, 'fresh'), `/firmware/${r.board}/web/manifest.json`)
    assert.equal(manifestPath(r.board, 'keep'), `/firmware/${r.board}/web/manifest-keep.json`)
  }
})

test('Rev 1 and Rev 3 stay labelled untested until someone with them confirms it', () => {
  // HARDWARE_VARIANTS.md "Not qualified"; RELEASE.md's owner exception.
  for (const id of ['rev1', 'rev3']) {
    assert.match(revisionById(id).untested, /^Not yet tested on this revision by anyone using Sipquel\./, id)
  }
  assert.equal(revisionById('rev2').untested, undefined, 'Rev 2 runs on every installed panel')
  assert.match(vue(), /<span v-if="s\.untested" class="sq-inst-card-untested">\{\{ s\.untested \}\}<\/span>/)
})

test('Check my board: v3.x offers Rev 3 only, v1.x Rev 1 and Rev 2 with Rev 2 chosen', () => {
  assert.equal(chipText(302), 'v3.2')
  assert.equal(chipText(103), 'v1.3')
  assert.deepEqual(chipCheck({ chipName: 'ESP32-P4', revision: 302 }),
    { ok: true, chip: 'ESP32-P4 v3.2', revision: 302, offered: ['rev3'], suggested: 'rev3', askLabel: false })
  assert.deepEqual(chipCheck({ chipName: 'ESP32-P4', revision: 103 }),
    { ok: true, chip: 'ESP32-P4 v1.3', revision: 103, offered: ['rev1', 'rev2'], suggested: 'rev2', askLabel: true })
  assert.deepEqual(chipCheck({ chipName: 'ESP32-P4', revision: 100 }).offered, ['rev1', 'rev2'])
  assert.equal(chipCheck({ chipName: 'ESP32-P4', revision: 0 }).ok, false, 'v0.0 is outside every window')
  assert.equal(chipCheck({ chipName: 'ESP32-P4', revision: 400 }).reason, 'revision')
  assert.equal(chipCheck({ chipName: 'ESP32-S3', revision: 2 }).reason, 'chip')
  assert.equal(chipCheck({ chipName: 'ESP32-P4', revision: NaN }).ok, false)
})

test('the chip check uses the pinned esptool-js and lets go of the port', () => {
  const pkg = readJson(new URL('package.json', ROOT))
  const ewt = readJson(new URL('node_modules/esp-web-tools/package.json', ROOT))
  assert.equal(pkg.devDependencies['esp-web-tools'], '10.5.2')
  assert.equal(pkg.devDependencies['esptool-js'], '0.7.1', 'exact, the version ESP Web Tools 10.5.2 uses')
  assert.match(ewt.dependencies['esptool-js'], /^\^?0\.7\./)
  const page = vue()
  assert.match(page, /await import\('esptool-js'\)/, 'loaded only when the person asks')
  assert.match(page, /loader\.chip\.getChipRevision\(loader\)/)
  assert.match(page, /await loader\.after\('hard_reset'\)/)
  assert.match(page, /finally \{\s*if \(transport\) \{ try \{ await transport\.disconnect\(\)/)
  assert.doesNotMatch(page, /writeFlash|eraseFlash/, 'the check writes nothing')
})

test('a hand choice of any revision stays; a checked chip that cannot run it is named', () => {
  assert.equal(chipMismatch({ screen: 'rev2', revision: 302 }), true)
  assert.equal(chipMismatch({ screen: 'rev3', revision: 103 }), true)
  assert.equal(chipMismatch({ screen: 'rev3', revision: 302 }), false)
  assert.equal(chipMismatch({ screen: 'rev1', revision: null }), false, 'no check yet')
  assert.match(vue(), /Show all three revisions/)
})

test('two modes: keep data by default, fresh install erases and needs the box', () => {
  assert.deepEqual(MODES.map((m) => m.id), ['keep', 'fresh'])
  assert.equal(DEFAULT_MODE, 'keep')
  const cards = cardsWith({ keep: true, fresh: true })
  const ok = { screen: 'rev2', mode: 'keep', cards, confirmed: false, supported: true }
  assert.equal(canInstall(ok), true, 'keep data needs no erase box')
  assert.equal(canInstall({ ...ok, mode: 'fresh' }), false, 'fresh needs the box')
  assert.equal(canInstall({ ...ok, mode: 'fresh', confirmed: true }), true)
  assert.equal(canInstall({ ...ok, screen: null }), false, 'no revision chosen')
  assert.equal(canInstall({ ...ok, supported: false }), false, 'no Web Serial')
  assert.equal(canInstall({ ...ok, mode: 'other' }), false)
  assert.equal(canInstall({ ...ok, cards: cardsWith({ keep: false, fresh: true }) }), false, 'keep not published')
  assert.equal(canInstall({ ...ok, cards: { rev2: { status: 'checking' } } }), false, 'still checking')
  // The erase box exists only in the fresh-install branch of the page.
  const page = vue()
  const fresh = page.indexOf(`<template v-if="mode === 'fresh'">`)
  const box = page.indexOf('<input v-model="confirmed" type="checkbox">')
  assert.ok(fresh > 0 && box > fresh && box < page.indexOf('</template>', fresh))
  assert.equal(page.split('type="checkbox"').length, 2, 'one checkbox only')
  // A tick for one revision or mode never carries over to another.
  assert.match(page, /watch\(\[screen, mode\], \(\) => \{ confirmed\.value = false \}\)/)
})

test('each mode accepts only its own part layout', () => {
  const parts = (offsets) => offsets.map((offset, i) => ({ path: `p${i}.bin`, offset }))
  const fresh = { new_install_prompt_erase: false, builds: [{ chipFamily: 'ESP32-P4', parts: parts(FRESH_OFFSETS) }] }
  const keep = { new_install_prompt_erase: true, builds: [{ chipFamily: 'ESP32-P4', parts: parts(KEEP_OFFSETS) }] }
  assert.deepEqual(KEEP_OFFSETS, [0x2000, 0x8000, 0xe000, 0x10000], 'never NVS 0x9000 or LittleFS 0xC90000')
  assert.equal(modeParts(fresh, 'fresh'), fresh.builds[0].parts)
  assert.equal(modeParts(keep, 'keep'), keep.builds[0].parts)
  assert.equal(modeParts(fresh, 'keep'), null)
  assert.equal(modeParts(keep, 'fresh'), null)
  assert.equal(modeParts({ ...keep, new_install_prompt_erase: false }, 'keep'), null, 'would always erase')
  assert.equal(modeParts({ ...keep, builds: [{ chipFamily: 'ESP32-P4', parts: parts(FRESH_OFFSETS) }] }, 'keep'), null, 'writes LittleFS')
  assert.equal(modeParts({ ...keep, builds: [{ chipFamily: 'ESP32-P4', parts: [...parts(KEEP_OFFSETS).slice(0, 3), { path: 'nvs.bin', offset: 0x9000 }] }] }, 'keep'), null)
  assert.equal(modeParts({ ...fresh, builds: [{ chipFamily: 'ESP32-S3', parts: parts(FRESH_OFFSETS) }] }, 'fresh'), null)
  assert.equal(modeParts({ ...fresh, builds: [fresh.builds[0], fresh.builds[0]] }, 'fresh'), null)
  assert.equal(modeParts(null, 'fresh'), null)
})

test('a dark screen or white lines: try another revision that can be chosen', () => {
  const all = cardsWith({ keep: true, fresh: true })
  const ids = (list) => list.map((r) => r.id)
  assert.deepEqual(ids(otherRevisions({ screen: 'rev2', cards: all, revision: null, mode: 'fresh' })), ['rev1', 'rev3'])
  assert.deepEqual(ids(otherRevisions({ screen: 'rev2', cards: all, revision: 103, mode: 'fresh' })), ['rev1'])
  assert.deepEqual(ids(otherRevisions({ screen: 'rev3', cards: all, revision: 302, mode: 'fresh' })), [])
  const rev2only = { ...all, rev1: { status: 'missing', modes: { keep: false, fresh: false } } }
  assert.deepEqual(ids(otherRevisions({ screen: 'rev2', cards: rev2only, revision: 103, mode: 'keep' })), [])
  const page = vue()
  assert.match(page, /<p v-if="others\.length" class="sq-inst-note">If the screen stays dark, shows white lines[^<]*try another revision/)
  assert.match(page, /<p v-else class="sq-inst-note">[^<]*not published here yet/)
})

test('?screen= preselects a revision; anything else preselects nothing', () => {
  assert.equal(revisionFromQuery('?screen=rev2'), 'rev2')
  assert.equal(revisionFromQuery('?x=1&screen=rev3'), 'rev3')
  for (const q of ['', '?', '?screen=', '?screen=Rev1', '?screen=p4_7inch', '?screen=p4_7inch_rev2', '?screen=older', '?screen=newer', undefined]) {
    assert.equal(revisionFromQuery(q), null, String(q))
  }
})

test('Rev 2 is published under its own id', () => {
  assert.ok(published.some((r) => r.board === 'p4_7inch_rev2'))
})

test('the page never offers the legacy folder or its web/', () => {
  // firmware/p4_7inch/ holds only the OTA manifest for Rev 2 panels installed
  // before 0.0.481 (the release step removes its web/); no revision installs from it.
  assert.ok(REVISIONS.every((r) => r.board !== 'p4_7inch'))
  for (const r of REVISIONS) for (const m of MODES) {
    const path = manifestPath(r.board, m.id ?? m)
    assert.ok(path.startsWith(`/firmware/${r.board}/web/`), path)
    assert.ok(!path.startsWith('/firmware/p4_7inch/'), path)
  }
  assert.doesNotMatch(vue(), /firmware\/p4_7inch\//)
  assert.ok(!existsSync(new URL('web/', folder('p4_7inch'))), 'firmware/p4_7inch/web/ is still published')
})

for (const r of published) {
  test(`${r.board}: the installer's parts resolve and every file names this board`, () => {
    const dir = folder(r.board)
    const web = readJson(new URL('web/manifest.json', dir))
    const layouts = [['fresh', web]]
    const keepUrl = new URL('web/manifest-keep.json', dir)
    if (existsSync(keepUrl)) layouts.push(['keep', readJson(keepUrl)])
    for (const [mode, manifest] of layouts) {
      const parts = modeParts(manifest, mode)
      assert.ok(parts, `${mode}: the manifest is that mode's layout`)
      for (const p of parts) {
        const file = new URL(p.path, new URL('web/', dir))
        assert.ok(existsSync(file) && statSync(file).size > 0, `${p.path} is published`)
        assert.ok(file.href.startsWith(dir.href), `${p.path} stays inside firmware/${r.board}/`)
      }
      assert.equal(manifest.version, web.version, 'both modes install the same version')
    }
    const ota = readJson(new URL('manifest.json', dir))
    assert.equal(ota.board, r.board, 'the signed OTA manifest names this folder')
    assert.ok(existsSync(new URL(ota.url.split('/').pop(), dir)), 'the OTA manifest names a published image')
    const receipt = readJson(new URL('web/parts.json', dir))
    assert.equal(receipt.board, r.board, 'parts.json names this folder')
    if ('chipWindow' in receipt) assert.deepEqual(receipt.chipWindow, r.window)
    if ('screen' in receipt && 'chipWindow' in receipt) assert.equal(receipt.screen, r.title)
    assert.equal(receipt.displayVersion, web.version, 'the card shows the version it installs')
  })
}

test('the page uses these rules and preselects nothing by itself', () => {
  const page = vue()
  assert.match(page, /from '\.\/screens\.mjs'/)
  assert.match(page, /const screen = ref<string \| null>\(null\)/)
  assert.match(page, /revisionFromQuery\(location\.search\)/)
  assert.match(page, /<esp-web-install-button v-if="installable"/)
  assert.match(page, /type="radio"/)
  assert.doesNotMatch(page, /p4_7inch/, 'board ids come from screens.mjs only')
  assert.doesNotMatch(page, /\b(older|newer) screen\b/i, 'revisions are Rev 1, Rev 2 and Rev 3')
  assert.doesNotMatch(page, /purchase(d)? (in|before|after) \d/i, 'no purchase-date cut-off is known')
})

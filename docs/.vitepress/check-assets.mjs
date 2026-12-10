// Fails when a built page, script or the web app manifest refers to a
// capture, brand mark, the share card, a site icon or the studio page's own
// stylesheet or script without the content
// hash of the file that was built with it (assets.mjs). Run after docs:build:  node docs/.vitepress/check-assets.mjs [dist]
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ASSET_REF, assetHashes } from './assets.mjs'

const DIST = process.argv[2] || fileURLToPath(new URL('./dist/', import.meta.url))
const built = assetHashes(DIST)

// Pages, scripts, styles and the manifest; the recipe library and firmware are data.
function* files(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) { if (!['community', 'firmware'].includes(e.name)) yield* files(p) }
    else if (/\.(html|js|css|webmanifest)$/.test(e.name)) yield p
  }
}

const errors = []
const seen = new Map() // key -> references found
for (const f of files(DIST)) {
  const text = readFileSync(f, 'utf8')
  for (const m of text.matchAll(ASSET_REF)) {
    const [ref, key, , ver] = m
    const where = `${relative(DIST, f).replace(/\\/g, '/')}: ${ref}`
    seen.set(key, (seen.get(key) || 0) + 1)
    if (!built[key]) errors.push(`${where} names a file that is not in the build`)
    else if (ver === undefined) errors.push(`${where} has no ?v= content hash (expected ?v=${built[key]})`)
    else if (ver !== built[key]) errors.push(`${where} carries ?v=${ver}, but the built file's hash is ${built[key]}`)
  }
}

const total = [...seen.values()].reduce((a, b) => a + b, 0)
// The landing alone names dozens of captures; finding none means the scan broke.
if (!seen.has('og-card.png') || !seen.has('screens/home.webp') || total < 40) {
  errors.push(`only ${total} versioned references found; expected the share card, screens/home.webp and the rest`)
}
// Every page links the icons and the manifest; the manifest names the app icons.
for (const key of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'site.webmanifest', 'icon-192.png', 'icon-512.png']) {
  if (!seen.has(key)) errors.push(`no built reference to /${key}; the icon links or the manifest were not scanned`)
}
// The static studio page loads its own stylesheet and script by these
// names; GitHub Pages caches them for minutes, so each must carry the hash of
// the file it was built with or a returning visitor mixes old and new.
for (const key of ['studio/studio-page.css', 'studio/studio-page.js']) {
  if (!seen.has(key)) errors.push(`no built reference to /${key}; studio/index.html was not scanned or no longer loads it`)
}
// Paths built at run time come from the table the build defines for the
// browser; it must hold the built files' own hashes.
const table = [...new Set([...readdirSync(join(DIST, 'assets'), { recursive: true })])]
  .filter((n) => /\.js$/.test(n)).map((n) => readFileSync(join(DIST, 'assets', n), 'utf8'))
  .join('\n').match(/["'`]screens\/home\.webp["'`]\s*:\s*["'`]([0-9a-f]{8})["'`]/)
if (!table) errors.push('the browser table of versions (__SQ_ASSETS__) is not in the built scripts')
else if (table[1] !== built['screens/home.webp']) errors.push(`the browser table has screens/home.webp at ${table[1]}, the built file is ${built['screens/home.webp']}`)

if (errors.length) {
  for (const e of errors) console.error(`::error::${e}`)
  process.exit(1)
}
console.log(`ok  ${total} references to ${seen.size} images, icons and the manifest carry their content hash`)

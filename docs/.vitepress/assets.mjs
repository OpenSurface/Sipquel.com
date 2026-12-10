// Content-hash versions for the site's images.
//
// GitHub Pages serves every file with a four-hour cache under its own name,
// so a recaptured /screens/home.webp under the same name could stay old in a
// visitor's browser. Every reference to a versioned file therefore carries
// ?v=<the first 8 hex digits of the file's SHA-256>: a changed file has a new
// URL and always loads fresh, an unchanged one keeps its cache.
//
// Three paths apply it, all from one table read from docs/public at build:
//  - versionAssets() is a Vite plugin: every literal "/screens/x.webp",
//    "/brand/x.svg" or "/og-card.png" in a page, component or script gets
//    its ?v= (Markdown <img> and <Panel src>, component templates, <source
//    srcset>, CSS url() strings built in script);
//  - the table is defined for the browser as __SQ_ASSETS__, so a path built
//    at run time (theme/asset.ts: screenUrl('home')) gets the same version;
//  - the config's head (og:image, preload, icons) and logo call versioned().
// The web app manifest names the two app icons; the build writes it with
// their versions (versionedManifest), and its own hash is that text's.
// check-assets.mjs fails the deploy if a built reference lacks its version.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const PUBLIC_DIR = fileURLToPath(new URL('../public/', import.meta.url))

// The versioned files: the captures, the brand marks, the share card and the
// site icons, each named by its path under docs/public (no leading slash).
const FOLDERS = ['screens', 'brand']
// The recipe studio page's own stylesheet and script are versioned too: the page
// is static HTML, so without ?v= a returning visitor could get a cached old
// stylesheet or script beside a new page.
const FILES = ['og-card.png', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'site.webmanifest', 'icon-192.png', 'icon-512.png', 'studio/studio-page.css', 'studio/studio-page.js']

// A reference in built code: "/screens/<name>", "/brand/<name>", the share
// card, a site icon or the studio page's stylesheet or script, with the
// version it carries, if any.
export const ASSET_REF = /\/((?:screens|brand)\/[\w.-]+\.(?:webp|avif|png|jpe?g|svg)|studio\/studio-page\.(?:css|js)|og-card\.png|favicon\.ico|favicon\.svg|apple-touch-icon\.png|site\.webmanifest|icon-(?:192|512)\.png)(\?v=([0-9a-f]*))?/g
const HAS_REF = new RegExp(ASSET_REF.source)

const hashText = (data) => createHash('sha256').update(data).digest('hex').slice(0, 8)
export const hashOf = (file) => hashText(readFileSync(file))
const MANIFEST = 'site.webmanifest'

/** { 'screens/home.webp': '1a2b3c4d', ... } for the files under a public (or built) folder. */
export function assetHashes(root = PUBLIC_DIR) {
  const map = {}
  for (const dir of FOLDERS) {
    let names = []
    try { names = readdirSync(join(root, dir)) } catch { continue }
    for (const n of names.sort()) {
      const f = join(root, dir, n)
      if (statSync(f).isFile()) map[`${dir}/${n}`] = hashOf(f)
    }
  }
  for (const n of FILES) {
    if (n === MANIFEST) continue
    try { map[n] = hashOf(join(root, n)) } catch { /* not in this build */ }
  }
  // Last: its text carries the icons' versions. A built manifest already
  // carries them, so the same text and hash come from docs/public or dist.
  try { map[MANIFEST] = hashText(versionedManifest(root, map)) } catch { /* not in this build */ }
  return map
}

/** site.webmanifest with each icon src carrying its ?v= (written by the build). */
export function versionedManifest(root, map) {
  return versionRefs(readFileSync(join(root, MANIFEST), 'utf8'), map)
}

// Static pages under docs/public that VitePress copies as written (no Vite
// transform): the build writes them with their references versioned, as it
// does the manifest. Every .html under docs/public must be listed here
// (community/tools/test/site-release.test.mjs), or check-assets.mjs fails.
export const STATIC_PAGES = ['studio/index.html']

/** A static page's text with every reference carrying its ?v= (written by the build). */
export function versionedStatic(root, rel, map) {
  return versionRefs(readFileSync(join(root, ...rel.split('/')), 'utf8'), map)
}

/** "/screens/home.webp" -> "/screens/home.webp?v=1a2b3c4d"; other paths unchanged. */
export function versioned(path, map = assetHashes()) {
  const h = map[String(path).replace(/^\//, '')]
  return h ? `${path}?v=${h}` : path
}

/** Rewrite every literal reference in a piece of source or built code. */
export function versionRefs(code, map) {
  return code.replace(ASSET_REF, (all, key, query) => (query || !map[key] ? all : `/${key}?v=${map[key]}`))
}

/** The Vite plugin: versions literal references in the site's own modules. */
export function versionAssets(map) {
  return {
    name: 'sipquel-asset-versions',
    enforce: 'post',
    transform(code, id) {
      if (id.includes('node_modules') || id.startsWith('\0')) return null
      const file = id.split('?')[0].replace(/\\/g, '/')
      if (!/\/docs\//.test(file) || !/\.(md|vue|ts|mts|js|mjs)$/.test(file)) return null
      if (!HAS_REF.test(code)) return null
      const out = versionRefs(code, map)
      return out === code ? null : { code: out, map: null }
    },
  }
}

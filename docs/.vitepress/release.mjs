// What the site shows against what panels can install.
//
// The screens on this site are captures of one firmware build, SITE_SHOWS
// (its signed identifier). At build time the config reads the published OTA
// manifest of Rev 2 (docs/public/firmware/p4_7inch_rev2/manifest.json) and, when the release
// step has written it, the browser installer (web/manifest.json and
// web/parts.json). Once the published version reaches SITE_SHOWS, every
// "next release" note on the site drops out; until then the notes name the
// version panels can install today.
//
// The version arithmetic and SITE_SHOWS live in version.mjs, which the theme
// can import in the browser; this file adds the build-time file reads.
import { readFileSync } from 'node:fs'
import { releaseInfo } from './version.mjs'
export { SITE_SHOWS, compareVersions, idOf, labelOf, releaseInfo } from './version.mjs'

const readJson = (url) => { try { return JSON.parse(readFileSync(url, 'utf8')) } catch { return null } }

/** Read the published manifests from a firmware folder URL (ending in /). */
export function readRelease(folder) {
  return releaseInfo({
    ota: readJson(new URL('manifest.json', folder)),
    parts: readJson(new URL('web/parts.json', folder)),
    web: readJson(new URL('web/manifest.json', folder)),
  })
}

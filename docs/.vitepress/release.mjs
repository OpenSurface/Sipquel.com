// What the site shows against what panels can install.
//
// The screens on this site are captures of one firmware build, SITE_SHOWS
// (its signed identifier). At build time the config reads the published OTA
// manifest (docs/public/firmware/p4_7inch/manifest.json) and, when the release
// step has written it, the browser installer (web/manifest.json and
// web/parts.json). Once the published version reaches SITE_SHOWS, every
// "next release" note on the site drops out; until then the notes name the
// version panels can install today.
//
// Version scheme: the manifest's "version" is the signed identifier (0.4.N,
// monotonic for older panels); panels and release notes show the label
// (0.0.N), set in the firmware's include/sipquel_version.h. 0.4.5 and older
// were published before the relabel and keep their own number.
import { readFileSync } from 'node:fs'

// The firmware the captures come from: identifier and label.
export const SITE_SHOWS = '0.4.478'

const parse = (v) => (typeof v === 'string' && /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null)

/** -1, 0 or 1; null when either is not a plain A.B.C version. */
export function compareVersions(a, b) {
  const x = parse(a), y = parse(b)
  if (!x || !y) return null
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1
  return 0
}

/** The label a panel shows for a signed identifier. */
export function labelOf(version, { ota, parts, web } = {}) {
  if (!parse(version)) return null
  for (const k of ['label', 'displayVersion']) if (ota && parse(ota[k])) return ota[k]
  // The installer's receipt names both, for the same release.
  if (parts && parts.version === version && parse(parts.displayVersion)) return parts.displayVersion
  const [maj, min, patch] = parse(version)
  // The installer's own manifest carries the label only; it belongs to this
  // release when the patch numbers agree.
  if (web && parse(web.version) && web.version.split('.')[2] === String(patch)) return web.version
  if (maj === 0 && min === 4 && patch >= 100) return `0.0.${patch}`
  return version
}

export function releaseInfo({ ota, parts, web } = {}) {
  const version = ota && parse(ota.version) ? ota.version : null
  const cmp = version ? compareVersions(version, SITE_SHOWS) : null
  return {
    version,
    label: version ? labelOf(version, { ota, parts, web }) : null,
    shows: labelOf(SITE_SHOWS),
    // The published firmware is the one the site shows, or newer.
    current: cmp !== null && cmp >= 0,
  }
}

const readJson = (url) => { try { return JSON.parse(readFileSync(url, 'utf8')) } catch { return null } }

/** Read the published manifests from a firmware folder URL (ending in /). */
export function readRelease(folder) {
  return releaseInfo({
    ota: readJson(new URL('manifest.json', folder)),
    parts: readJson(new URL('web/parts.json', folder)),
    web: readJson(new URL('web/manifest.json', folder)),
  })
}

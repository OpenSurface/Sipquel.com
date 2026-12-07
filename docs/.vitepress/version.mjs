// The firmware the site's captures come from, and the version arithmetic the
// release notes need. No Node imports: the theme (site.ts) uses it in the
// browser bundle, and release.mjs at build time.
//
// Version scheme: the manifest's "version" is the signed identifier (0.4.N,
// monotonic for older panels); panels and release notes show the label
// (0.0.N), set in the firmware's include/sipquel_version.h. 0.4.5 and older
// were published before the relabel and keep their own number.

// The firmware the captures come from: identifier and label.
export const SITE_SHOWS = '0.4.478'

const parse = (v) => (typeof v === 'string' && /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null)

/** The signed identifier for a version written either way: a label 0.0.N
 *  (N of 100 or more) names the identifier 0.4.N. */
export function idOf(v) {
  const p = parse(v)
  return p && p[0] === 0 && p[1] === 0 && p[2] >= 100 ? `0.4.${p[2]}` : v
}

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
  // A manifest that wrote the label (0.0.N) in place of the identifier still
  // compares as the same release.
  const cmp = version ? compareVersions(idOf(version), SITE_SHOWS) : null
  return {
    version,
    label: version ? labelOf(idOf(version), { ota, parts, web }) : null,
    shows: labelOf(SITE_SHOWS),
    // The published firmware is the one the site shows, or newer.
    current: cmp !== null && cmp >= 0,
  }
}


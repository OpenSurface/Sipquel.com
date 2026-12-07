// The brewer pictures are the panel's own, cut from its Choose a brewer
// screen (brewers.webp, 1024 x 600): column and row of each brewer there.
// Espresso uses the cup from the panel's Home screen. Returns the CSS
// variables a .rc-glyph tile reads, or null for a brewer with no picture.
const BREWER_CELL = { v60: [0, 0], kalita: [1, 0], chemex: [2, 0], origami: [3, 0], april: [4, 0],
  stagg: [0, 1], melitta: [1, 1], aeropress: [2, 1], french: [3, 1], clever: [4, 1] }
export function glyph(r) {
  if (!r) return null
  if (r.type === 'espresso') return { '--g-src': 'url(/screens/home.webp)', '--g-x': 112, '--g-y': 198, '--g-w': 170, '--g-h': 178 }
  const key = Object.keys(BREWER_CELL).find(k => typeof r.brewer === 'string' && r.brewer.startsWith(k))
  if (!key) return null
  const [c, row] = BREWER_CELL[key]
  return { '--g-src': 'url(/screens/brewers.webp)', '--g-x': 115 + Math.round(198.5 * c) - 47, '--g-y': row ? 340 : 136, '--g-w': 94, '--g-h': 100 }
}

// Versioned image URLs for paths built at run time (../assets.mjs explains
// the scheme). Literal paths in pages and templates are versioned at build;
// a path assembled in script, such as `/screens/${id}.webp`, goes through
// asset() or screenUrl() so it carries the same ?v= content hash.
declare const __SQ_ASSETS__: Record<string, string> | undefined
const MAP: Record<string, string> = typeof __SQ_ASSETS__ !== 'undefined' && __SQ_ASSETS__ ? __SQ_ASSETS__ : {}

/** "/screens/home.webp" -> "/screens/home.webp?v=1a2b3c4d" (unchanged when unknown). */
export const asset = (path: string) => {
  const h = MAP[path.replace(/^\//, '')]
  return h ? `${path}?v=${h}` : path
}
/** A panel capture by name: screenUrl('home') is /screens/home.webp with its version. */
export const screenUrl = (id: string, ext = 'webp') => asset(`/screens/${id}.${ext}`)

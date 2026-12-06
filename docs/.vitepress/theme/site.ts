// Settings shared by the config and the pages.
//
// BETA_URL: the Sipquel Discord invite. Every "Join the beta" button and the
// navigation link open it in a new tab. If it is ever emptied, the buttons
// fall back to /guide/beta.
export const BETA_URL = 'https://discord.gg/UugAvUumBP'
export const betaLink = () => BETA_URL || '/guide/beta'
export const GITHUB_URL = 'https://github.com/OpenSurface'
// Ko-fi: the one place to support Sipquel. Linked from the navigation, the
// landing page and the footer; always a plain link, never a script widget.
export const KOFI_URL = 'https://ko-fi.com/pizzapasta'
// INSTALLER: whether the browser installer's files are in this build
// (firmware/p4_7inch/web/manifest.json, written by the release step). The
// config decides it at build time; until then the pages offer the beta and
// the install guide instead of an install that cannot run yet.
declare const __SQ_INSTALLER__: boolean | undefined
export const INSTALLER = typeof __SQ_INSTALLER__ !== 'undefined' && !!__SQ_INSTALLER__

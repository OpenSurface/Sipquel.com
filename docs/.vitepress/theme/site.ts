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
// (firmware/<board>/web/manifest.json for at least one panel revision, written by the
// release step; screens.mjs). The
// config decides it at build time; until then the pages offer the beta and
// the install guide instead of an install that cannot run yet.
declare const __SQ_INSTALLER__: boolean | undefined
export const INSTALLER = typeof __SQ_INSTALLER__ !== 'undefined' && !!__SQ_INSTALLER__

// @ts-ignore: a plain ES module shared with the build (release.mjs)
import { SITE_SHOWS, labelOf } from '../version.mjs'

// RELEASE: the published over-the-air release against the firmware the
// screens show, read from the manifests at build time (../release.mjs).
// RELEASED: the published release is the one the site shows, or newer, so
// nothing on the site is "planned for the next release" any more.
type Release = { version: string | null; label: string | null; shows: string; current: boolean }
declare const __SQ_RELEASE__: Release | undefined
export const RELEASE: Release = typeof __SQ_RELEASE__ !== 'undefined' && __SQ_RELEASE__
  ? __SQ_RELEASE__ : { version: null, label: null, shows: labelOf(SITE_SHOWS) as string, current: false }
export const RELEASED = RELEASE.current
// The one sentence every pre-release note uses; empty once released.
export const RELEASE_NOTE = RELEASED ? ''
  : `Screens show ${RELEASE.shows}, planned for the next release.` + (RELEASE.label ? ` The current over-the-air release is ${RELEASE.label}.` : '')
// "The current over-the-air release, 0.4.5," when the manifest names one;
// without the version (never an empty pair of commas) when it does not.
export const OTA_NOW = RELEASE.label ? `The current over-the-air release, ${RELEASE.label},` : 'The current over-the-air release'

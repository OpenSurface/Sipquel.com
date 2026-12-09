// The three revisions of the GUITION JC1060P470C and the browser installer's
// rules, kept free of Vue so node --test can check them
// (community/tools/test/installer.test.mjs).
//
// GUITION changed the board twice without changing the product code. Sipquel
// builds one firmware per revision; each has its own self-contained folder
// under /firmware/<board>/ (written by the release step in the private
// repository: tools/boards.py, tools/publish_site.py). Rev 2's id is
// p4_7inch_rev2 from 0.0.481 (p4_7inch before). firmware/p4_7inch/ is not a
// revision's folder: it holds only the legacy OTA manifest that Rev 2 panels
// installed before 0.0.481 update from, never an installer, so the page never
// offers it.
//
// The label rule is GUITION's own, from the burning instructions in their
// JC1060P470C_I_W_Y download package (8-Burn operation, line 3): 'For those
// with "V2" after the material number on the label on the back of the shell,
// please program a new panel'. Rev 3 is the V3 SKU, the only one with an
// ESP32-P4 v3.x chip, which the installer can read. Rev 1 and Rev 2 both have
// a v1.x chip; only the label tells them apart.
// `untested` stays until someone with that revision confirms the build
// (HARDWARE_VARIANTS.md in the private repository, "Not qualified").
const UNTESTED = 'Not yet tested on this revision by anyone using Sipquel. Tell us on Discord whether it works.'

// `window` is the ESP32-P4 chip revision range (major*100 + minor) the
// firmware's image header accepts: the bootloader refuses anything outside it.
export const REVISIONS = [
  {
    id: 'rev1',
    board: 'p4_7inch_rev1',
    title: 'Rev 1',
    window: [1, 199],
    text: 'The first LCD. No "V2" or "V3" after the material number on the back label. Try it if Rev 2 leaves the screen dark or striped.',
    untested: UNTESTED,
  },
  {
    id: 'rev2',
    board: 'p4_7inch_rev2',
    title: 'Rev 2',
    window: [1, 199],
    text: '"V2" after the material number on the back label. Every panel that ran Sipquel before 0.0.480 is Rev 2. If your chip is v1.x and you are not sure, start here.',
  },
  {
    id: 'rev3',
    board: 'p4_7inch_rev3',
    title: 'Rev 3',
    window: [301, 399],
    text: 'An ESP32-P4 chip v3.x, usually "V3" on the back label. Check my board tells you.',
    untested: UNTESTED,
  },
]

export const revisionById = (id) => REVISIONS.find((r) => r.id === id)

/** `?screen=rev1|rev2|rev3` preselects a revision (support links); anything else picks nothing. */
export function revisionFromQuery(search) {
  const value = new URLSearchParams(search || '').get('screen')
  return revisionById(value) ? value : null
}

// ---- Check my board --------------------------------------------------------

/** "v1.3" for 103, as esptool prints it. */
export const chipText = (revision) => `v${Math.floor(revision / 100)}.${revision % 100}`

export const fitsChip = (r, revision) => revision >= r.window[0] && revision <= r.window[1]

/**
 * What a chip check offers. `revision` is esptool-js's getChipRevision()
 * (major*100 + minor), `chipName` its CHIP_NAME. v3.x: Rev 3 only. v1.x: Rev 1
 * and Rev 2, Rev 2 suggested, and the label question. Anything else: nothing.
 */
export function chipCheck({ chipName, revision }) {
  if (chipName !== 'ESP32-P4') return { ok: false, reason: 'chip', chip: chipName || 'unknown chip' }
  if (!Number.isInteger(revision) || revision < 0) return { ok: false, reason: 'revision', chip: 'ESP32-P4' }
  const offered = REVISIONS.filter((r) => fitsChip(r, revision)).map((r) => r.id)
  if (!offered.length) return { ok: false, reason: 'revision', chip: `ESP32-P4 ${chipText(revision)}` }
  return {
    ok: true,
    chip: `ESP32-P4 ${chipText(revision)}`,
    revision,
    offered,
    suggested: offered.includes('rev2') ? 'rev2' : offered[0],
    askLabel: offered.length > 1,
  }
}

// ---- Install modes ---------------------------------------------------------

// Keep data writes the bootloader, partition table, otadata and app only:
// Wi-Fi, settings and the hardware record (NVS, 0x9000) and the journal,
// coffees and recipes (LittleFS, 0xC90000) stay. Fresh erases everything first.
export const MODES = [
  { id: 'keep', title: 'Keep my data', text: 'Installs the firmware only. Wi-Fi, settings, the journal, coffees and recipes stay. For a panel that already runs Sipquel.' },
  { id: 'fresh', title: 'Fresh install', text: 'Erases the whole panel, then installs the firmware and empty storage. For a panel straight from the box, or one that ran other firmware.' },
]
export const DEFAULT_MODE = 'keep'

export const KEEP_OFFSETS = [0x2000, 0x8000, 0xe000, 0x10000]
export const FRESH_OFFSETS = [0x2000, 0x8000, 0xe000, 0x10000, 0xc90000]

export const manifestPath = (board, mode) =>
  `/firmware/${board}/web/${mode === 'keep' ? 'manifest-keep.json' : 'manifest.json'}`

/**
 * The parts of an ESP Web Tools manifest, or null unless it is exactly the
 * layout of `mode`. Fresh: `new_install_prompt_erase: false`, which always
 * erases, and all five parts. Keep: the prompt on (ESP Web Tools' erase box
 * starts unticked) and never NVS or LittleFS.
 */
export function modeParts(manifest, mode) {
  const keep = mode === 'keep'
  const offsets = keep ? KEEP_OFFSETS : FRESH_OFFSETS
  if (!manifest || typeof manifest !== 'object' || manifest.new_install_prompt_erase !== keep) return null
  const builds = Array.isArray(manifest.builds) ? manifest.builds : []
  if (builds.length !== 1 || builds[0].chipFamily !== 'ESP32-P4') return null
  const parts = Array.isArray(builds[0].parts) ? builds[0].parts : []
  if (parts.length !== offsets.length) return null
  if (!parts.every((p, i) => p && typeof p.path === 'string' && p.offset === offsets[i])) return null
  return parts
}

// ---- The page's rules ------------------------------------------------------

const ready = (cards, id, mode) => cards?.[id]?.modes?.[mode] === true

/**
 * The advice for a screen that stays dark or shows white lines after
 * installing: the other revisions that can be chosen, limited to the chip's
 * family once a check has read it. `others` is empty when none is published.
 */
export function otherRevisions({ screen, cards, revision, mode }) {
  return REVISIONS.filter((r) => r.id !== screen &&
    (revision == null || fitsChip(r, revision)) && ready(cards, r.id, mode || 'fresh'))
}

/** A revision chosen by hand that a checked chip cannot run. */
export function chipMismatch({ screen, revision }) {
  const r = revisionById(screen)
  return !!(r && revision != null && !fitsChip(r, revision))
}

/**
 * The install button works for a chosen revision whose files for the chosen
 * mode are published, in a browser with Web Serial; a fresh install also needs
 * its confirmation box ticked.
 */
export function canInstall({ screen, mode, cards, confirmed, supported }) {
  if (!supported || !screen || !MODES.some((m) => m.id === mode)) return false
  if (!ready(cards, screen, mode)) return false
  return mode === 'keep' || !!confirmed
}

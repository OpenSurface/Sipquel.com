// The two screens of the GUITION JC1060P470C and the browser installer's
// rules, kept free of Vue so node --test can check them
// (community/tools/test/installer.test.mjs).
//
// GUITION changed the LCD part-way through production without changing the
// product name. Sipquel builds one firmware per screen; each has its own
// self-contained folder under /firmware/<board>/ (written by the release step
// in the private repository: tools/boards.py, tools/publish_site.py).
// Board ids never change: every panel installed before 0.0.480 updates from
// firmware/p4_7inch/.

// The label rule is GUITION's own, from the burning instructions in their
// JC1060P470C_I_W_Y download package (8-Burn operation, line 3): 'For those
// with "V2" after the material number on the label on the back of the shell,
// please program a new panel'. It names no mark for the older screen, and we
// know of no count of panels per screen, so the copy claims neither.
// `untested` stays until someone with that screen confirms the build
// (HARDWARE_VARIANTS.md in the private repository, "Not qualified").
export const SCREENS = [
  {
    id: 'newer',
    board: 'p4_7inch',
    title: 'Newer screen',
    text: 'GUITION: "V2" after the material number on the back label means this screen. Sipquel before 0.0.480 was built only for this screen. If you are not sure, start here.',
  },
  {
    id: 'older',
    board: 'p4_7inch_oldlcd',
    title: 'Older screen',
    text: 'The screen GUITION call the old panel. GUITION name no label mark for it. Try it if the screen stays dark or striped with the newer screen.',
    untested: 'Not yet tested on this screen by anyone using Sipquel. Tell us on Discord whether it works.',
  },
]

// The only part layout the page offers: a full blank-panel image laid on an
// erased chip. bootloader 0x2000, partition table 0x8000, starting app0
// otadata 0xE000, signed app 0x10000, empty LittleFS 0xC90000.
export const EXPECTED_OFFSETS = [0x2000, 0x8000, 0xe000, 0x10000, 0xc90000]

export const manifestPath = (board) => `/firmware/${board}/web/manifest.json`

export const screenById = (id) => SCREENS.find((s) => s.id === id)

/** `?screen=newer|older` preselects a card (support links); anything else picks nothing. */
export function screenFromQuery(search) {
  const value = new URLSearchParams(search || '').get('screen')
  return screenById(value) ? value : null
}

/**
 * The parts of an ESP Web Tools manifest, or null unless it is exactly the
 * blank-panel layout above. An app-only or otadata-only manifest for existing
 * panels is never offered: ESP Web Tools cannot tell an existing Sipquel
 * panel from a new one.
 */
export function blankPanelParts(manifest) {
  if (!manifest || typeof manifest !== 'object' || manifest.new_install_prompt_erase !== false) return null
  const builds = Array.isArray(manifest.builds) ? manifest.builds : []
  if (builds.length !== 1 || builds[0].chipFamily !== 'ESP32-P4') return null
  const parts = Array.isArray(builds[0].parts) ? builds[0].parts : []
  if (parts.length !== EXPECTED_OFFSETS.length) return null
  if (!parts.every((p, i) => p && typeof p.path === 'string' && p.offset === EXPECTED_OFFSETS[i])) return null
  return parts
}

/**
 * The advice for a screen that stays dark after installing: choose the other
 * screen, but only when its card can be chosen. `other` is the screen not
 * chosen, or null before a choice (then "the other screen" means either, and
 * `switchable` needs both published). When it is false the page says the
 * other firmware is not published yet and points to Discord, never to a card
 * that cannot be chosen.
 */
export function otherScreenAdvice({ screen, cards }) {
  const ready = (s) => cards?.[s.id]?.status === 'ready'
  const chosen = screenById(screen)
  if (!chosen) return { other: null, switchable: SCREENS.every(ready) }
  const other = SCREENS.find((s) => s.id !== chosen.id)
  return { other, switchable: ready(other) }
}

/** The install button works only for a chosen, published screen and a ticked erase box. */
export function canInstall({ screen, cards, confirmed, supported }) {
  return !!(supported && confirmed && screen && cards?.[screen]?.status === 'ready')
}

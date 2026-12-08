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

export const SCREENS = [
  {
    id: 'newer',
    board: 'p4_7inch',
    title: 'Newer screen',
    text: 'The label on the back has V2 after the number, for example 10153004-V2. Most panels have this screen. If you are not sure, start here.',
  },
  {
    id: 'older',
    board: 'p4_7inch_oldlcd',
    title: 'Older screen',
    text: 'No V2 after the number on the back label. Early panels, before GUITION changed the LCD.',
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

/** The install button works only for a chosen, published screen and a ticked erase box. */
export function canInstall({ screen, cards, confirmed, supported }) {
  return !!(supported && confirmed && screen && cards?.[screen]?.status === 'ready')
}

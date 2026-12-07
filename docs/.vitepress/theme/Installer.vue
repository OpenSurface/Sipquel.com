<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { INSTALLER } from './site'

// The browser installer for a NEW panel, built on ESP Web Tools 10.5.2
// (package.json pins it exactly; it brings esptool-js 0.7.x, the first that
// powers on the ESP32-P4 rev 3.1 flash). It is bundled into the site from
// npm, so the code that gets Web Serial access is served from sipquel.com
// and versioned in git, never loaded from a third-party CDN at run time.
//
// The release step (private repo, tools/make_web_installer.py through
// tools/publish_site.py) writes firmware/p4_7inch/web/: manifest.json,
// parts.json, bootloader.bin, partitions.bin, otadata.bin, littlefs.bin and
// factory-manifest.json, with the app read from ../sipquel-<version>.bin.
// Until that folder exists the page says the installer comes with the next
// release.
const MANIFEST = '/firmware/p4_7inch/web/manifest.json'

// The only part layout this page offers: a full new-panel image laid on an
// erased chip. bootloader 0x2000, partition table 0x8000, starting app0
// otadata 0xE000, signed app 0x10000, empty LittleFS 0xC90000.
const EXPECTED_OFFSETS = [0x2000, 0x8000, 0xe000, 0x10000, 0xc90000]

type State = 'checking' | 'unavailable' | 'unsupported' | 'ready'
// Decided at build time: with no installer in this build the page is
// rendered in its final state, with no request and no swap.
const state = ref<State>(INSTALLER ? 'checking' : 'unavailable')
const version = ref('')
const confirmed = ref(false)

type Part = { path: string; offset: number }
type Manifest = {
  name: string; version: string; new_install_prompt_erase?: boolean
  builds: { chipFamily: string; parts: Part[] }[]
}

// A part counts only if the server returns the file itself, not an HTML fallback page.
async function present(url: string) {
  try {
    const r = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    return r.ok && !(r.headers.get('content-type') || '').includes('text/html')
  } catch { return false }
}

onMounted(async () => {
  if (!INSTALLER) return
  let m: Manifest
  try {
    const r = await fetch(MANIFEST, { cache: 'no-store' })
    if (!r.ok) throw new Error(String(r.status))
    m = await r.json()
  } catch { state.value = 'unavailable'; return }
  const builds = Array.isArray(m.builds) ? m.builds : []
  const build = builds.length === 1 && builds[0].chipFamily === 'ESP32-P4' ? builds[0] : undefined
  const parts = build?.parts ?? []
  // Refuse anything but the new-panel layout above. In particular an
  // app-only or otadata-only manifest for existing panels is never offered:
  // ESP Web Tools cannot tell an existing Sipquel panel from a new one.
  const layoutOk = m.new_install_prompt_erase === false &&
    parts.length === EXPECTED_OFFSETS.length && parts.every((p, i) => p.offset === EXPECTED_OFFSETS[i])
  const base = new URL(MANIFEST, location.href)
  const filesOk = layoutOk && (await Promise.all(parts.map((p) => present(new URL(p.path, base).href)))).every(Boolean)
  if (!filesOk) { state.value = 'unavailable'; return }
  version.value = m.version
  if (!('serial' in navigator)) { state.value = 'unsupported'; return }
  await import('esp-web-tools/dist/install-button.js')
  state.value = 'ready'
})
</script>

<template>
  <div class="sq-inst">
    <div class="sq-inst-head">
      <div>
        <p class="sq-inst-label">Sipquel firmware</p>
        <p v-if="version" class="sq-inst-version">{{ version }}</p>
        <p v-else class="sq-inst-version is-muted">{{ state === 'checking' ? 'Checking…' : 'Not published yet' }}</p>
      </div>
      <span v-if="state === 'ready'" class="sq-pill is-good">Ready to install</span>
      <span v-else-if="state === 'unsupported'" class="sq-pill is-warn">Browser not supported</span>
      <span v-else-if="state === 'unavailable'" class="sq-pill is-grey">Coming with the next release</span>
    </div>

    <dl class="sq-inst-facts">
      <div><dt>Panel</dt><dd>GUITION JC1060P470C</dd></div>
      <div><dt>Chip</dt><dd>ESP32-P4, 16 MB</dd></div>
      <div><dt>Does</dt><dd>Erases the panel, then installs</dd></div>
    </dl>

    <template v-if="state === 'ready'">
      <p class="sq-inst-warn"><b>Everything on the panel is erased.</b> Wi-Fi, settings, the journal, coffees and recipes on it are gone afterwards.</p>
      <label class="sq-inst-check">
        <input v-model="confirmed" type="checkbox">
        <span>This is a <b>new panel</b>, or one I am happy to wipe. I understand that everything on it is erased.</span>
      </label>
      <esp-web-install-button v-if="confirmed" :manifest="MANIFEST">
        <button slot="activate" type="button" class="sq-btn sq-btn-primary sq-inst-btn">Connect and install</button>
        <span slot="unsupported" class="sq-inst-msg">Your browser cannot reach USB devices. Use Chrome or Edge on a computer.</span>
        <span slot="not-allowed" class="sq-inst-msg">The installer needs a secure (https) page.</span>
      </esp-web-install-button>
      <button v-else type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-note">The installer erases the whole panel first, then writes Sipquel and empty storage. It does not ask about erasing: a new install always starts from an empty chip.</p>
    </template>

    <template v-else-if="state === 'unsupported'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">This browser cannot reach USB devices. Open this page in <b>Chrome</b> or <b>Edge</b> on a Windows, macOS, Linux or ChromeOS computer. Safari and iPhone or iPad browsers cannot install.</p>
    </template>

    <template v-else-if="state === 'unavailable'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">The browser install files are published with each firmware release, and the next one brings them here. Until then, ask in the beta on Discord for help with a new panel.</p>
    </template>

    <template v-else>
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
    </template>
  </div>
</template>

<style>
/* A dark device card: the release, the panel it is for, and what it does. */
.sq-inst { position: relative; overflow: hidden; isolation: isolate; margin: 28px 0 16px; padding: 30px 32px; border-radius: 24px; background: #0b0c0f; color: #e8e9ec; }
.sq-inst::before { content: ""; position: absolute; z-index: -1; right: -20%; top: -60%; width: 70%; height: 180%; border-radius: 50%; filter: blur(50px);
  background: radial-gradient(closest-side, rgba(62, 106, 225, .45), rgba(62, 106, 225, 0)); }
.sq-inst :focus-visible { outline-color: #fff; }
.sq-inst-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.vp-doc .sq-inst-label { margin: 0; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #9db5f5; }
.vp-doc .sq-inst-version { margin: 8px 0 0; font-size: 52px; font-weight: 300; letter-spacing: -.04em; line-height: 1; color: #fff; }
.vp-doc .sq-inst-version.is-muted { font-size: 30px; line-height: 1.2; color: #fff; letter-spacing: -.025em; font-weight: 400; }
.sq-inst .sq-pill.is-grey { background: rgba(255, 255, 255, .08); color: #c9ccd3; }
.sq-inst-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin: 26px 0 6px; border-top: 1px solid rgba(255, 255, 255, .1); }
.sq-inst-facts div { padding: 16px 16px 4px 0; min-width: 0; }
.sq-inst-facts div + div { padding-left: 16px; border-left: 1px solid rgba(255, 255, 255, .1); }
.vp-doc .sq-inst-facts dt { margin: 0; font-size: 13px; color: #8d919a; font-weight: 400; }
.vp-doc .sq-inst-facts dd { margin: 4px 0 0; font-size: 15.5px; color: #fff; font-weight: 600; line-height: 1.4; overflow-wrap: anywhere; }
.vp-doc .sq-inst-warn { margin: 18px 0 0; padding: 12px 16px; border-radius: 12px; background: rgba(232, 83, 79, .14); color: #f1c9c7; font-size: 15px; line-height: 1.5; }
.vp-doc .sq-inst-warn b { color: #fff; }
.sq-inst-check { display: flex; gap: 12px; align-items: flex-start; margin: 12px 0 16px; padding: 14px 16px; border-radius: 12px; background: rgba(255, 255, 255, .05); cursor: pointer; font-size: 15px; line-height: 1.5; color: #c9ccd3; }
.sq-inst-check b { color: #fff; }
.sq-inst-check input { flex: none; width: 20px; height: 20px; margin: 1px 0 0; accent-color: var(--sq-accent); }
.vp-doc .sq-inst-btn, .sq-inst-btn { width: 100%; margin: 14px 0 0; }
.sq-inst .sq-btn[disabled] { background: rgba(255, 255, 255, .08); color: #7d818a !important; }
.vp-doc .sq-inst-msg, .sq-inst-msg { display: block; margin: 14px 0 0; font-size: 15px; line-height: 1.55; color: #a9adb6; }
.vp-doc .sq-inst-msg b { color: #fff; }
.vp-doc .sq-inst-note { margin: 14px 0 0; font-size: 14px; line-height: 1.55; color: #a9adb6; }
esp-web-install-button { display: block; }
@media (max-width: 640px) {
  .sq-inst { padding: 24px 20px; border-radius: 20px; }
  .sq-inst-facts { grid-template-columns: minmax(0, 1fr); }
  .sq-inst-facts div + div { padding-left: 0; border-left: 0; border-top: 1px solid rgba(255, 255, 255, .1); padding-top: 10px; }
  .sq-inst-facts div { padding-bottom: 10px; }
}
</style>

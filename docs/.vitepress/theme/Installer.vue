<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { INSTALLER } from './site'
// @ts-ignore: a plain ES module shared with node --test (community/tools/test/installer.test.mjs)
import { SCREENS, manifestPath, screenFromQuery, blankPanelParts, canInstall, otherScreenAdvice } from './screens.mjs'

// The browser installer for a BLANK panel, built on ESP Web Tools 10.5.2
// (package.json pins it exactly; it brings esptool-js 0.7.x, the first that
// powers on the ESP32-P4 rev 3.1 flash). It is bundled into the site from
// npm, so the code that gets Web Serial access is served from sipquel.com
// and versioned in git, never loaded from a third-party CDN at run time.
//
// One firmware per screen revision (screens.mjs). The release step (private
// repo, tools/make_web_installer.py through tools/publish_site.py) writes
// firmware/<board>/web/ for each: manifest.json, parts.json, bootloader.bin,
// partitions.bin, otadata.bin, littlefs.bin and factory-manifest.json, with
// the app read from ../sipquel-<version>.bin. A screen whose folder is not
// there is shown as not published, and cannot be chosen.

type Status = 'checking' | 'missing' | 'ready'
type Card = { status: Status; version: string }
type Screen = { id: string; board: string; title: string; text: string; untested?: string }
type Part = { path: string; offset: number }

const screens = SCREENS as Screen[]
// Decided at build time: with no installer in this build the page is
// rendered in its final state, with no request and no swap.
const cards = reactive<Record<string, Card>>(Object.fromEntries(
  screens.map((s) => [s.id, { status: INSTALLER ? 'checking' : 'missing', version: '' } as Card])))
const supported = ref(true)
// Nothing is preselected: the person chooses, or a support link's ?screen= does.
const screen = ref<string | null>(null)
const confirmed = ref(false)

const checking = computed(() => screens.some((s) => cards[s.id].status === 'checking'))
const anyReady = computed(() => screens.some((s) => cards[s.id].status === 'ready'))
const state = computed(() => checking.value ? 'checking' : !anyReady.value ? 'unavailable'
  : !supported.value ? 'unsupported' : 'ready')
const chosen = computed(() => screens.find((s) => s.id === screen.value))
const MANIFEST = computed(() => chosen.value ? manifestPath(chosen.value.board) : '')
const version = computed(() => chosen.value ? cards[chosen.value.id].version
  : screens.map((s) => cards[s.id].version).find(Boolean) || '')
// If the screen stays dark: the other card only when it can be chosen.
const advice = computed(() => otherScreenAdvice({ screen: screen.value, cards }) as
  { other: Screen | null; switchable: boolean })
const installable = computed(() => canInstall({
  screen: screen.value, cards, confirmed: confirmed.value, supported: supported.value }))

// A part counts only if the server returns the file itself, not an HTML fallback page.
async function present(url: string) {
  try {
    const r = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    return r.ok && !(r.headers.get('content-type') || '').includes('text/html')
  } catch { return false }
}

async function check(s: Screen) {
  const card = cards[s.id]
  const url = manifestPath(s.board)
  let m: { version?: string }
  try {
    const r = await fetch(url, { cache: 'no-store' })
    if (!r.ok) throw new Error(String(r.status))
    m = await r.json()
  } catch { card.status = 'missing'; return }
  const parts = blankPanelParts(m) as Part[] | null
  const base = new URL(url, location.href)
  const ok = !!parts && (await Promise.all(parts.map((p) => present(new URL(p.path, base).href)))).every(Boolean)
  card.version = ok && typeof m.version === 'string' ? m.version : ''
  card.status = ok ? 'ready' : 'missing'
}

function choose(id: string) {
  if (cards[id]?.status === 'ready') screen.value = id
}

onMounted(async () => {
  if (!INSTALLER) return
  supported.value = 'serial' in navigator
  const wanted = screenFromQuery(location.search)
  await Promise.all(screens.map(check))
  if (wanted) choose(wanted)
  if (supported.value && anyReady.value) await import('esp-web-tools/dist/install-button.js')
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
    </div>

    <dl class="sq-inst-facts">
      <div><dt>Panel</dt><dd>GUITION JC1060P470C</dd></div>
      <div><dt>Screen</dt><dd>{{ chosen ? chosen.title : 'Choose below' }}</dd></div>
      <div><dt>Does</dt><dd>Erases the panel, then installs</dd></div>
    </dl>

    <fieldset class="sq-inst-screens">
      <legend>Which screen does your panel have?</legend>
      <div class="sq-inst-cards">
        <label v-for="s in screens" :key="s.id" class="sq-inst-card"
               :class="{ 'is-on': screen === s.id, 'is-off': cards[s.id].status !== 'ready' }">
          <input type="radio" name="sq-screen" :value="s.id" :checked="screen === s.id"
                 :disabled="cards[s.id].status !== 'ready'" @change="choose(s.id)">
          <span class="sq-inst-card-body">
            <span class="sq-inst-card-title">{{ s.title }}</span>
            <span class="sq-inst-card-text">{{ s.text }}</span>
            <span v-if="s.untested" class="sq-inst-card-untested">{{ s.untested }}</span>
            <span class="sq-inst-card-meta">{{
              cards[s.id].status === 'ready' ? 'Version ' + cards[s.id].version
              : cards[s.id].status === 'checking' ? 'Checking…' : 'Not published yet' }}</span>
          </span>
        </label>
      </div>
      <details class="sq-inst-help">
        <summary>How to tell them apart</summary>
        <p>GUITION changed the LCD part-way through production without changing the product name (JC1060P470C). The two screens look the same. The burning instructions in GUITION's download package for this panel say: "For those with "V2" after the material number on the label on the back of the shell, please program a new panel". That is the newer screen here. GUITION name no mark for the older screen, and we know no other reliable difference: not the chip revision and not the purchase date. If there is no V2, or you cannot read the label, start with the newer screen.</p>
      </details>
    </fieldset>

    <template v-if="state === 'ready'">
      <p class="sq-inst-warn"><b>Everything on the panel is erased.</b> Wi-Fi, settings, the journal, coffees and recipes on it are gone afterwards.</p>
      <label class="sq-inst-check">
        <input v-model="confirmed" type="checkbox">
        <span>This is a <b>new panel</b>, or one I am happy to wipe. I understand that everything on it is erased.</span>
      </label>
      <esp-web-install-button v-if="installable" :key="MANIFEST" :manifest="MANIFEST">
        <button slot="activate" type="button" class="sq-btn sq-btn-primary sq-inst-btn">Connect and install</button>
        <span slot="unsupported" class="sq-inst-msg">Your browser cannot reach USB devices. Use Chrome or Edge on a computer.</span>
        <span slot="not-allowed" class="sq-inst-msg">The installer needs a secure (https) page.</span>
      </esp-web-install-button>
      <button v-else type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p v-if="!installable" class="sq-inst-msg">{{ !screen ? 'Choose the screen your panel has, then tick the box.' : 'Tick the box to continue.' }}</p>
      <p class="sq-inst-note">The installer erases the whole panel first, then writes Sipquel for the screen you chose and empty storage. It does not ask about erasing: a new install always starts from an empty chip.</p>
      <p v-if="advice.switchable" class="sq-inst-note">If the screen stays dark, shows stripes, or shows a picture that flashes and then goes blank after installing, install again and choose {{ advice.other ? 'the ' + advice.other.title.toLowerCase() : 'the other screen' }}. A wrong choice does not damage the panel; a faint ghost of the last picture can stay for a while and fades. If the screen stays completely dark with both, the installer log may show "ESP32-P4 (revision v3.x)": that chip is not supported yet. Ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label.</p>
      <p v-else class="sq-inst-note">If the screen stays dark, shows stripes, or shows a picture that flashes and then goes blank after installing, your panel may have the other screen, whose firmware is not published here yet. A wrong choice does not damage the panel. Ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label and of the screen.</p>
    </template>

    <template v-else-if="state === 'unsupported'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">This browser cannot reach USB devices. Open this page in <b>Chrome</b> or <b>Edge</b> on a Windows, macOS, Linux or ChromeOS computer. Safari and iPhone or iPad browsers cannot install.</p>
    </template>

    <template v-else-if="state === 'unavailable'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">The browser install files are published with a firmware release and appear here. Until then, ask in the beta on Discord for help with a new panel.</p>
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
/* Which screen: two radio cards, nothing chosen until the person chooses. */
.sq-inst-screens { margin: 20px 0 0; padding: 0; border: 0; min-width: 0; }
.sq-inst-screens legend { padding: 0; margin: 0 0 12px; font-size: 17px; font-weight: 600; color: #fff; letter-spacing: -.01em; }
.sq-inst-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.sq-inst-card { position: relative; display: flex; gap: 12px; align-items: flex-start; padding: 16px 18px; border-radius: 16px; cursor: pointer;
  background: rgba(255, 255, 255, .05); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); transition: box-shadow .15s, background .15s; }
.sq-inst-card:hover { background: rgba(255, 255, 255, .07); }
.sq-inst-card.is-on { background: rgba(62, 106, 225, .16); box-shadow: inset 0 0 0 2px var(--sq-accent); }
.sq-inst-card.is-off { cursor: not-allowed; opacity: .55; }
.sq-inst-card.is-off:hover { background: rgba(255, 255, 255, .05); }
.sq-inst-card input { flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--sq-accent); }
.sq-inst-card-body { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.sq-inst-card-title { font-size: 16px; font-weight: 600; color: #fff; }
.sq-inst-card-text { font-size: 14.5px; line-height: 1.5; color: #c9ccd3; }
.sq-inst-card-meta { font-size: 13px; color: #9db5f5; font-variant-numeric: tabular-nums; }
.sq-inst-card.is-off .sq-inst-card-meta { color: #8d919a; }
.sq-inst-card-untested { font-size: 13px; line-height: 1.45; color: #e8c37a; }
.sq-inst-help { margin: 12px 0 0; font-size: 14.5px; line-height: 1.55; color: #a9adb6; }
.sq-inst-help summary { cursor: pointer; color: #c9ccd3; font-weight: 600; }
.vp-doc .sq-inst-help p { margin: 8px 0 0; color: #a9adb6; }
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
.vp-doc .sq-inst-note a { color: #9db5f5; }
esp-web-install-button { display: block; }
@media (max-width: 640px) {
  .sq-inst { padding: 24px 20px; border-radius: 20px; }
  .sq-inst-facts { grid-template-columns: minmax(0, 1fr); }
  .sq-inst-facts div + div { padding-left: 0; border-left: 0; border-top: 1px solid rgba(255, 255, 255, .1); padding-top: 10px; }
  .sq-inst-facts div { padding-bottom: 10px; }
  .sq-inst-cards { grid-template-columns: minmax(0, 1fr); }
}
</style>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { INSTALLER } from './site'
// @ts-ignore: a plain ES module shared with node --test (community/tools/test/installer.test.mjs)
import { REVISIONS, MODES, DEFAULT_MODE, manifestPath, revisionFromQuery, modeParts, chipCheck, chipText, fitsChip, otherRevisions, chipMismatch, canInstall } from './screens.mjs'

// The browser installer, built on ESP Web Tools 10.5.2 (package.json pins
// it exactly; it brings esptool-js 0.7.1, the first that powers on the
// ESP32-P4 rev 3.1 flash). "Check my board" uses that same esptool-js 0.7.1,
// pinned beside it. Both are bundled into the site from npm, so the code that
// gets Web Serial access is served from sipquel.com and versioned in git,
// never loaded from a third-party CDN at run time.
//
// One firmware per panel revision (screens.mjs). The release step (private
// repo, tools/make_web_installer.py through tools/publish_site.py) writes
// firmware/<board>/web/ for each: manifest.json (fresh install),
// manifest-keep.json (keep data), parts.json, bootloader.bin, partitions.bin,
// otadata.bin, littlefs.bin and factory-manifest.json, with the app read from
// ../sipquel-<version>.bin. A revision or mode whose files are not there is
// shown as not published, and cannot be installed.

type Status = 'checking' | 'missing' | 'ready'
type Mode = 'keep' | 'fresh'
type Card = { status: Status; version: string; modes: Record<Mode, boolean> }
type Revision = { id: string; board: string; title: string; window: [number, number]; text: string; untested?: string }
type Part = { path: string; offset: number }
type Check = { ok: boolean; reason?: string; chip: string; revision?: number; offered?: string[]; suggested?: string; askLabel?: boolean }

const revisions = REVISIONS as Revision[]
const modes = MODES as { id: Mode; title: string; text: string }[]
// Decided at build time: with no installer in this build the page is
// rendered in its final state, with no request and no swap.
const cards = reactive<Record<string, Card>>(Object.fromEntries(revisions.map((r) => [r.id,
  { status: INSTALLER ? 'checking' : 'missing', version: '', modes: { keep: false, fresh: false } } as Card])))
const supported = ref(true)
// Nothing is preselected: the person chooses, a chip check suggests, or a support link's ?screen= does.
const screen = ref<string | null>(null)
const mode = ref<Mode>(DEFAULT_MODE)
const confirmed = ref(false)
// The erase box confirms one revision in one mode: choosing another revision,
// or leaving Fresh install, unticks it, so it is ticked for the panel being installed.
watch([screen, mode], () => { confirmed.value = false })
const board = reactive<{ state: 'idle' | 'busy' | 'done' | 'failed'; result: Check | null; message: string }>(
  { state: 'idle', result: null, message: '' })
const showAll = ref(true)

const checking = computed(() => revisions.some((r) => cards[r.id].status === 'checking'))
const anyReady = computed(() => revisions.some((r) => cards[r.id].status === 'ready'))
const state = computed(() => checking.value ? 'checking' : !anyReady.value ? 'unavailable'
  : !supported.value ? 'unsupported' : 'ready')
const chosen = computed(() => revisions.find((r) => r.id === screen.value))
const MANIFEST = computed(() => chosen.value ? manifestPath(chosen.value.board, mode.value) : '')
const version = computed(() => chosen.value ? cards[chosen.value.id].version
  : revisions.map((r) => cards[r.id].version).find(Boolean) || '')
const chipRevision = computed(() => board.result?.ok ? board.result.revision ?? null : null)
// After a check, only the revisions that run on that chip, unless the person asks for all three.
const shown = computed(() => showAll.value || chipRevision.value == null ? revisions
  : revisions.filter((r) => fitsChip(r, chipRevision.value as number)))
const others = computed(() => otherRevisions({ screen: screen.value, cards, revision: chipRevision.value, mode: mode.value }) as Revision[])
// After a check that leaves no other revision for this chip, there is nothing else to try.
const onlyOne = computed(() => chipRevision.value != null && !!screen.value &&
  !revisions.some((r) => r.id !== screen.value && fitsChip(r, chipRevision.value as number)))
const mismatch = computed(() => chipMismatch({ screen: screen.value, revision: chipRevision.value }))
const installable = computed(() => canInstall({
  screen: screen.value, mode: mode.value, cards, confirmed: confirmed.value, supported: supported.value }))
const names = (list: Revision[]) => list.length < 2 ? list.map((r) => r.title).join('')
  : list.slice(0, -1).map((r) => r.title).join(', ') + ' or ' + list[list.length - 1].title

// A part counts only if the server returns the file itself, not an HTML fallback page.
async function present(url: string) {
  try {
    const r = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    return r.ok && !(r.headers.get('content-type') || '').includes('text/html')
  } catch { return false }
}

async function published(r: Revision, m: Mode) {
  const url = manifestPath(r.board, m)
  let manifest: { version?: string }
  try {
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) return ''
    manifest = await res.json()
  } catch { return '' }
  const parts = modeParts(manifest, m) as Part[] | null
  const base = new URL(url, location.href)
  const ok = !!parts && (await Promise.all(parts.map((p) => present(new URL(p.path, base).href)))).every(Boolean)
  return ok && typeof manifest.version === 'string' ? manifest.version : ''
}

async function check(r: Revision) {
  const card = cards[r.id]
  const [keep, fresh] = await Promise.all([published(r, 'keep'), published(r, 'fresh')])
  card.modes = { keep: !!keep, fresh: !!fresh }
  card.version = fresh || keep
  card.status = card.version ? 'ready' : 'missing'
}

function choose(id: string) {
  if (cards[id]?.status === 'ready') screen.value = id
}

// Check my board: read the chip revision with esptool-js, reset, let go of
// the port. Nothing is written. v3.x offers Rev 3 only; v1.x Rev 1 and Rev 2
// with the label question, Rev 2 chosen.
async function checkBoard() {
  board.state = 'busy'
  board.message = ''
  let transport: { disconnect(): Promise<void> } | null = null
  try {
    const port = await (navigator as any).serial.requestPort()
    const { Transport, ESPLoader } = await import('esptool-js')
    const t = new Transport(port, false)
    transport = t
    const loader = new ESPLoader({ transport: t, baudrate: 115200, romBaudrate: 115200, debugLogging: false })
    await loader.detectChip('default_reset')
    const chipName = loader.chip?.CHIP_NAME
    const revision = chipName === 'ESP32-P4' ? await loader.chip.getChipRevision(loader) : -1
    try { await loader.after('hard_reset') } catch { /* the panel restarts on its own when unplugged */ }
    const result = chipCheck({ chipName, revision }) as Check
    board.result = result
    board.state = 'done'
    if (result.ok) {
      showAll.value = false
      if (!screen.value || !result.offered!.includes(screen.value)) choose(result.suggested!)
    }
  } catch (e) {
    const name = (e as { name?: string })?.name
    board.state = name === 'NotFoundError' ? 'idle' : 'failed'   // NotFoundError: no port chosen
    board.message = name === 'NotFoundError' ? '' : String((e as Error)?.message || e)
  } finally {
    if (transport) { try { await transport.disconnect() } catch { /* already closed */ } }
  }
}

onMounted(async () => {
  if (!INSTALLER) return
  supported.value = 'serial' in navigator
  const wanted = revisionFromQuery(location.search)
  await Promise.all(revisions.map(check))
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
      <div><dt>Revision</dt><dd>{{ chosen ? chosen.title : 'Choose below' }}</dd></div>
      <div><dt>Does</dt><dd>{{ mode === 'keep' ? 'Installs, keeps your data' : 'Erases the panel, then installs' }}</dd></div>
    </dl>

    <section v-if="state === 'ready'" class="sq-inst-step">
      <div class="sq-inst-step-row">
        <div>
          <p class="sq-inst-step-title">Check my board</p>
          <p class="sq-inst-step-text">Reads the chip revision over USB and suggests the firmware. Nothing is written; the panel restarts afterwards.</p>
        </div>
        <button type="button" class="sq-btn sq-inst-btn-check" :disabled="board.state === 'busy'" @click="checkBoard">
          {{ board.state === 'busy' ? 'Reading…' : board.state === 'done' ? 'Check again' : 'Check my board' }}</button>
      </div>
      <template v-if="board.state === 'done' && board.result">
        <p v-if="board.result.ok && !board.result.askLabel" class="sq-inst-found">
          <b>{{ board.result.chip }}</b>: this is <b>Rev 3</b>. Rev 1 and Rev 2 firmware does not run on this chip.</p>
        <template v-else-if="board.result.ok">
          <p class="sq-inst-found"><b>{{ board.result.chip }}</b>: Rev 1 or Rev 2. Is there <b>V2</b> after the material number on the label on the back?</p>
          <div class="sq-inst-answers" role="group" aria-label="V2 on the back label">
            <button type="button" class="sq-chip" :class="{ 'is-on': screen === 'rev2' }" @click="choose('rev2')">Yes, V2: Rev 2</button>
            <button type="button" class="sq-chip" :class="{ 'is-on': screen === 'rev1' }" @click="choose('rev1')">No V2 or V3: Rev 1</button>
            <button type="button" class="sq-chip" @click="choose('rev2')">I cannot read it: Rev 2</button>
          </div>
        </template>
        <p v-else class="sq-inst-found is-bad"><b>{{ board.result.chip }}</b>: {{ board.result.reason === 'chip'
          ? 'this is not an ESP32-P4. Sipquel runs on the GUITION JC1060P470C only.'
          : 'no Sipquel firmware runs on this chip revision yet. Ask on Discord.' }}</p>
      </template>
      <p v-else-if="board.state === 'failed'" class="sq-inst-found is-bad">Could not read the chip: {{ board.message }}. Close any other program that uses the port, or hold BOOT, press RESET, release BOOT and try again. You can still choose the revision below.</p>
    </section>

    <fieldset class="sq-inst-screens">
      <legend>Which revision is your panel?</legend>
      <div class="sq-inst-cards" :class="'is-' + shown.length">
        <label v-for="s in shown" :key="s.id" class="sq-inst-card"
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
      <button v-if="!showAll" type="button" class="sq-inst-link" @click="showAll = true">Show all three revisions</button>
      <p v-if="mismatch" class="sq-inst-found is-bad">{{ chosen?.title }} firmware does not run on {{ board.result?.chip }}: the panel refuses to start it.</p>
      <details class="sq-inst-help">
        <summary>How to tell them apart</summary>
        <p>GUITION changed the board twice without changing the product code (JC1060P470C). Rev 3 has an ESP32-P4 chip v3.x and needs its own firmware; <b>Check my board</b> reads it. Rev 1 and Rev 2 both have a v1.x chip and differ only in the LCD, which cannot be read over USB. The burning instructions in GUITION's download package for this panel give panels with "V2" after the material number on the label on the back of the shell their own firmware. That is Rev 2 here. Without V2, or if you cannot read the label, start with Rev 2.</p>
      </details>
    </fieldset>

    <fieldset v-if="state === 'ready'" class="sq-inst-screens">
      <legend>How to install</legend>
      <div class="sq-inst-cards is-2">
        <label v-for="m in modes" :key="m.id" class="sq-inst-card"
               :class="{ 'is-on': mode === m.id, 'is-off': chosen && !cards[chosen.id].modes[m.id] }">
          <input v-model="mode" type="radio" name="sq-mode" :value="m.id">
          <span class="sq-inst-card-body">
            <span class="sq-inst-card-title">{{ m.title }}</span>
            <span class="sq-inst-card-text">{{ m.text }}</span>
            <span v-if="chosen && !cards[chosen.id].modes[m.id]" class="sq-inst-card-meta">Not published for this version yet</span>
          </span>
        </label>
      </div>
    </fieldset>

    <template v-if="state === 'ready'">
      <template v-if="mode === 'fresh'">
        <p class="sq-inst-warn"><b>Everything on the panel is erased.</b> Wi-Fi, settings, the journal, coffees and recipes on it are gone afterwards.</p>
        <label class="sq-inst-check">
          <input v-model="confirmed" type="checkbox">
          <span>This panel is <b>straight from the box</b>, or one I am happy to wipe. I understand that everything on it is erased.</span>
        </label>
      </template>
      <p v-else class="sq-inst-note">The installer's own dialog offers <b>Erase device</b>: leave it unticked to keep your data. If this panel already ran Sipquel for another revision and someone confirmed its screen, it goes back to that revision over Wi-Fi about five minutes after starting; choose <b>Fresh install</b> to change revision for good.</p>
      <esp-web-install-button v-if="installable" :key="MANIFEST" :manifest="MANIFEST">
        <button slot="activate" type="button" class="sq-btn sq-btn-primary sq-inst-btn">Connect and install</button>
        <span slot="unsupported" class="sq-inst-msg">Your browser cannot reach USB devices. Use Chrome or Edge on a computer.</span>
        <span slot="not-allowed" class="sq-inst-msg">The installer needs a secure (https) page.</span>
      </esp-web-install-button>
      <button v-else type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p v-if="!installable" class="sq-inst-msg">{{ !screen ? 'Check your board or choose its revision.'
        : chosen && !cards[chosen.id].modes[mode] ? 'This mode is not published for ' + chosen.title + ' yet. Choose the other mode.'
        : 'Tick the box to continue.' }}</p>
      <p v-if="others.length" class="sq-inst-note">If the screen stays dark, shows white lines or stripes, or shows a picture that flashes and then goes blank after installing, try another revision: install again and choose {{ names(others) }}. A wrong choice does not damage the panel; a faint ghost of the last picture can stay for a while and fades. If no revision works, ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label.</p>
      <p v-else-if="onlyOne" class="sq-inst-note">If the screen stays dark, shows white lines or stripes, or shows a picture that flashes and then goes blank after installing, ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label and of the screen: no other revision's firmware runs on {{ board.result?.chip }}.</p>
      <p v-else class="sq-inst-note">If the screen stays dark, shows white lines or stripes, or shows a picture that flashes and then goes blank after installing, your panel may be another revision, whose firmware is not published here yet. A wrong choice does not damage the panel. Ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label and of the screen.</p>
    </template>

    <template v-else-if="state === 'unsupported'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">This browser cannot reach USB devices. Open this page in <b>Chrome</b> or <b>Edge</b> on a Windows, macOS, Linux or ChromeOS computer. Safari and iPhone or iPad browsers cannot install.</p>
    </template>

    <template v-else-if="state === 'unavailable'">
      <button type="button" class="sq-btn sq-inst-btn" disabled>Connect and install</button>
      <p class="sq-inst-msg">The browser install files are published with a firmware release and appear here. Until then, ask in the beta on Discord for help installing.</p>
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
/* Which revision and which mode: radio cards. No revision is chosen until the person or a chip check chooses. */
.sq-inst-screens { margin: 20px 0 0; padding: 0; border: 0; min-width: 0; }
.sq-inst-screens legend { padding: 0; margin: 0 0 12px; font-size: 17px; font-weight: 600; color: #fff; letter-spacing: -.01em; }
.sq-inst-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.sq-inst-cards.is-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.sq-inst-cards.is-1 { grid-template-columns: minmax(0, 1fr); }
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
/* Check my board: one row, the result under it. */
.sq-inst-step { margin: 20px 0 0; padding: 16px 18px; border-radius: 16px; background: rgba(255, 255, 255, .05); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); }
.sq-inst-step-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.vp-doc .sq-inst-step-title { margin: 0; font-size: 16px; font-weight: 600; color: #fff; }
.vp-doc .sq-inst-step-text { margin: 4px 0 0; font-size: 14.5px; line-height: 1.5; color: #c9ccd3; }
.vp-doc .sq-inst-btn-check, .sq-inst-btn-check { flex: none; margin: 0; background: rgba(255, 255, 255, .1); color: #fff !important; }
.sq-inst-btn-check:hover { background: rgba(255, 255, 255, .16); }
.vp-doc .sq-inst-found { margin: 12px 0 0; font-size: 15px; line-height: 1.5; color: #c9ccd3; }
.vp-doc .sq-inst-found b { color: #fff; }
.vp-doc .sq-inst-found.is-bad { color: #f1c9c7; }
.sq-inst-answers { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 0; }
.sq-inst .sq-chip { min-height: 40px; padding: 0 14px; border-radius: 10px; border: 0; cursor: pointer; font: inherit; font-size: 14.5px; font-weight: 600;
  background: rgba(255, 255, 255, .08); color: #e8e9ec; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12); }
.sq-inst .sq-chip.is-on { background: rgba(62, 106, 225, .22); box-shadow: inset 0 0 0 2px var(--sq-accent); color: #fff; }
.sq-inst-link { margin: 10px 0 0; padding: 0; border: 0; background: none; cursor: pointer; font: inherit; font-size: 14.5px; font-weight: 600; color: #9db5f5; text-decoration: underline; }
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
  .sq-inst-cards, .sq-inst-cards.is-2 { grid-template-columns: minmax(0, 1fr); }
  .sq-inst-step-row { flex-direction: column; align-items: stretch; }
  .vp-doc .sq-inst-btn-check { width: 100%; }
}
</style>

---
pageClass: sq-wfig
title: Install Sipquel
description: Install Sipquel on a new 7-inch ESP32-P4 panel from your browser.
sidebar: false
aside: false
outline: false
prev: false
next: false
---

# Install Sipquel

<script setup>
import { INSTALLER } from './.vitepress/theme/site'
</script>

<p class="lead" v-if="INSTALLER">Put Sipquel on a new 7-inch panel from Chrome or Edge with a USB-C data cable. Nothing else needs installing.</p>
<p class="lead" v-else>The browser installer is not published yet. Until it is, new panels are set up through the beta on Discord. After that, a panel updates over the air from <strong>Settings → Updates</strong>.</p>

<div v-if="!INSTALLER" class="sq-inst-alt">
  <BetaButton primary label="Join the beta for a new panel" />
  <a class="sq-btn sq-btn-ghost" href="/guide/hardware#where-to-buy">What to buy</a>
</div>

<Installer v-if="INSTALLER" />

<div class="sq-notes">
  <p class="is-info"><b>Already brewing with Sipquel?</b> Update from <strong>Settings → Updates</strong> on the panel instead. An update replaces only the app, keeps your journal, coffees, recipes and settings, and keeps the previous version for rollback.</p>
  <p class="is-bad"><b>Installing erases the panel.</b> The installer erases the whole chip, then writes a complete new image: Wi-Fi, settings, the journal, coffees and recipes on that panel are gone. Coffee data on a microSD card stays on the card; choose it again in <strong>Settings → Storage</strong>.</p>
</div>

## What you need

- **The panel:** a GUITION **JC1060P470C**, the 7-inch ESP32-P4 touch panel with 1024 × 600 pixels and 16 MB of flash. Other boards are not supported.
- **Which screen it has.** GUITION fitted two different screens under that one name, and each needs its own Sipquel. GUITION's instructions say that **V2** after the material number on the label on the back of the case means the newer screen. They name no mark for the older one. Without V2, or if you cannot tell, start with the newer screen. The installer asks which one.
- **A computer with Chrome or Edge** on Windows, macOS, Linux or ChromeOS. The installer talks to the panel over Web Serial, which Safari and iPhone or iPad browsers do not offer.
- **A USB-C cable that carries data.** Many charging cables carry power only.
- **Direct power from the computer.** For installing, plug the panel straight into the computer, not a hub.

The panel has more than one USB-C port. If the browser lists no device, try the other port.

## Step by step

<p v-if="!INSTALLER" class="sq-inst-status">The installer is not published yet. These are the steps it will take.</p>

<ol class="sq-timeline">
  <li><b>Connect</b> the panel to the computer with the data cable. The screen may stay dark; that is fine.</li>
  <li v-if="INSTALLER"><b>Choose the screen</b> your panel has above, <b>tick the box</b> to confirm the panel is new, then press <strong>Connect and install</strong>.</li>
  <li v-else><b>Choose the screen</b> your panel has, <b>tick the box</b> on this page to confirm the panel is new, then press <strong>Connect and install</strong>.</li>
  <li><b>Choose the panel</b> in the browser's list. It appears as <em>USB JTAG/serial debug unit</em>, <em>USB Single Serial</em> or similar.</li>
  <li><b>Install Sipquel.</b> Confirm in the installer's own dialog. It does not ask about erasing: it always erases the whole panel first.</li>
  <li><b>Wait</b> while it erases the panel, then writes and checks Sipquel (about 6 MB) and an empty 3.4 MiB storage area. Keep the cable plugged in and the tab open.</li>
  <li><b>Done.</b> The panel restarts into Sipquel on its own. If the screen stays dark, shows stripes, or flashes a picture and goes blank, install again and choose the other screen. If the installer shows that screen as not published yet, ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label. A wrong choice does no harm.</li>
</ol>

If the installer cannot connect, hold the panel's **BOOT** button, press and release **RESET**, then release BOOT and try again. This starts the chip in download mode.

## The first start

The panel shows the Sipquel logo and checks its parts. Because storage is empty, it starts first-run setup in seven steps: **Panel, Wi-Fi, Time zone, Scale, Grinder, Machine and How you brew**. Wi-Fi and the time zone set the clock, roast dates and journal days. Each device can be skipped and added later in **Devices**, and **Skip setup** on the first screen leaves every step for **Settings**. How you brew sets the brew Home opens with: espresso, pour-over, immersion, or a choice on Home each time.

If the screen check on the Panel step looks wrong (stripes, a shifted picture or wrong colours), install again and choose the other screen. Each Sipquel firmware drives one screen; the panel cannot switch between them. Wi-Fi is 2.4 GHz only; **Use sipquel offline** skips it. The time zone is a city, picked by region or by search.

<SetupSteps />

## After that: updates over the air

You never need this page again for that panel. When a new version is out, **Settings → Updates** shows it with its release notes. Tap the **Install** button, which names the new version: a cover shows the download and the check, and once the checked image is ready the panel restarts by itself. If a coffee or other work is running at that moment, the restart waits until it is finished, and Alerts keeps a "ready to restart" entry. The new version must start and reach Home before it is kept; until then, a restart returns to the previous one.

<div class="sq-strip">
  <Panel tight src="/screens/update-available.webp" crop="328,72,672,254" alt="Settings, Updates: installed firmware 0.0.478 on app0. Version 0.0.479 is available. This panel has 0.0.478, with an Install 0.0.479 button and Release notes." caption="Settings → Updates offers the newer version, with its release notes." />
  <Panel tight src="/screens/update-ready.webp" crop="297,274,429,162" alt="Update cover: 100 %, Version 0.0.479 is ready. The panel will restart to start the new version." caption="Checked and ready: the panel restarts by itself." />
</div>

From 0.0.479 on, the offer, the cover and Alerts name a release by its label, 0.0.N, as Settings and the card at the top of this page do. A panel on 0.0.478 or earlier names the offer by its signed identifier instead: 0.4.479 for 0.0.479.

## If something goes wrong

- **No device in the list:** use another data cable or the other USB-C port, and close any other program that uses the port, such as a serial monitor or the Arduino IDE.
- **It stops part-way:** nothing on a new panel is lost. Start again from step 1.
- **The panel stays dark after the install:** press **RESET** once. If it is still dark, ask in the [beta on Discord](https://discord.gg/UugAvUumBP) with a photo of the board.

<p v-if="INSTALLER">The browser installer is new. Report how it went in the beta, even when it worked.</p>

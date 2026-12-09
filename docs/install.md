---
pageClass: sq-wfig
title: Install Sipquel
description: Install Sipquel on a 7-inch ESP32-P4 panel from your browser.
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

<p class="lead" v-if="INSTALLER">Put Sipquel on a 7-inch panel from Chrome or Edge with a USB-C data cable. Nothing else needs installing.</p>
<p class="lead" v-else>The browser installer is not published yet. Until it is, panels are set up through the beta on Discord. After that, a panel updates over the air from <strong>Settings → Updates</strong>.</p>

<div v-if="!INSTALLER" class="sq-inst-alt">
  <BetaButton primary label="Join the beta for help installing" />
  <a class="sq-btn sq-btn-ghost" href="/guide/hardware#where-to-buy">What to buy</a>
</div>

<Installer v-if="INSTALLER" />

<div class="sq-notes">
  <p class="is-info"><b>Already brewing with Sipquel?</b> Update from <strong>Settings → Updates</strong> on the panel instead. An update replaces only the app, keeps your journal, coffees, recipes and settings, and keeps the previous version for rollback.</p>
  <p class="is-bad"><b>A fresh install erases the panel.</b> It erases the whole chip, then writes a complete new image: Wi-Fi, settings, the journal, coffees and recipes on that panel are gone. <b>Keep my data</b> writes the firmware only and leaves them. Coffee data on a microSD card stays on the card either way, but a fresh install also erases the panel's record of which card holds it, and the panel cannot take up an existing card's data again (see <a href="/guide/sd-card">microSD card</a>).</p>
</div>

## What you need

- **The panel:** a GUITION **JC1060P470C**, the 7-inch ESP32-P4 touch panel with 1024 × 600 pixels and 16 MB of flash. Other boards are not supported.
- **Which revision it is.** GUITION sell three revisions under that one name, and each needs its own Sipquel. **Rev 3** has an ESP32-P4 chip v3.x; the installer's **Check my board** reads it. **Rev 1** and **Rev 2** share the v1.x chip and differ in the LCD: GUITION's instructions give panels with **V2** after the material number on the label on the back of the case their own firmware, Rev 2 here. Without V2, or if you cannot tell, start with Rev 2. Rev 1 and Rev 3 builds have not yet been tested by anyone using Sipquel.
- **A computer with Chrome or Edge** on Windows, macOS, Linux or ChromeOS. The installer talks to the panel over Web Serial, which Safari and iPhone or iPad browsers do not offer.
- **A USB-C cable that carries data.** Many charging cables carry power only.
- **Direct power from the computer.** For installing, plug the panel straight into the computer, not a hub.

The panel has more than one USB-C port. If the browser lists no device, try the other port.

## Step by step

<p v-if="!INSTALLER" class="sq-inst-status">The installer is not published yet. These are the steps it will take.</p>

<ol class="sq-timeline">
  <li><b>Connect</b> the panel to the computer with the data cable. The screen may stay dark; that is fine.</li>
  <li><b>Check my board</b> reads the chip and suggests the revision; answer the label question if it asks. You can also choose the revision yourself.</li>
  <li><b>Choose how to install:</b> <em>Keep my data</em> for a panel that already runs Sipquel, or <em>Fresh install</em> for a panel straight from the box, which erases it (tick the box to confirm). Then press <strong>Connect and install</strong>.</li>
  <li><b>Choose the panel</b> in the browser's list. It appears as <em>USB JTAG/serial debug unit</em>, <em>USB Single Serial</em> or similar.</li>
  <li><b>Install Sipquel.</b> Confirm in the installer's own dialog. A fresh install does not ask about erasing: it always erases the whole panel first. With Keep my data the dialog offers <em>Erase device</em>: leave it unticked.</li>
  <li><b>Wait</b> while it writes and checks Sipquel (about 6 MB); a fresh install also erases the panel first and writes an empty 3.4 MiB storage area. Keep the cable plugged in and the tab open.</li>
  <li><b>Done.</b> The panel restarts into Sipquel on its own. If the screen stays dark, shows white lines or stripes, or flashes a picture and goes blank, install again and choose another revision. If the installer shows it as not published yet, ask on <a href="https://discord.gg/UugAvUumBP">Discord</a> with a photo of the back label. A wrong choice does no harm.</li>
</ol>

If the installer cannot connect, hold the panel's **BOOT** button, press and release **RESET**, then release BOOT and try again. This starts the chip in download mode.

## The first start

The panel shows the Sipquel logo and checks its parts. Because storage is empty, it starts first-run setup in seven steps: **Panel, Wi-Fi, Time zone, Scale, Grinder, Machine and How you brew**. Wi-Fi and the time zone set the clock, roast dates and journal days. Each device can be skipped and added later in **Devices**, and **Skip setup** on the first screen leaves every step for **Settings**. How you brew sets the brew Home opens with: espresso, pour-over, immersion, or a choice on Home each time.

After a fresh install, storage is empty and setup starts. If the screen check on the Panel step looks wrong (stripes, white lines, a shifted picture or wrong colours), install again and choose another revision. Each Sipquel firmware drives one revision; the panel cannot switch between them. Wi-Fi is 2.4 GHz only; **Use sipquel offline** skips it. The time zone is a city, picked by region or by search.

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
- **It stops part-way:** nothing on a panel straight from the box is lost. Start again from step 1.
- **The panel stays dark after the install:** press **RESET** once. If it is still dark, ask in the [beta on Discord](https://discord.gg/UugAvUumBP) with a photo of the board.

<p v-if="INSTALLER">The browser installer is new. Report how it went in the beta, even when it worked.</p>

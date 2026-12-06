---
title: Install Sipquel
description: Install Sipquel on a new 7-inch ESP32-P4 panel from your browser.
sidebar: false
aside: false
prev: false
next: false
---

# Install Sipquel

<p class="lead">Put Sipquel on a new 7-inch panel straight from your browser. It takes about five minutes and needs nothing else installed on your computer.</p>

::: warning Already brewing with Sipquel? Don't use this page.
Update over the air from **Settings → Updates** on the panel instead. An update replaces only the app, keeps your journal, coffees, recipes and settings, and keeps the previous version for rollback. The installer below is for a **new panel**.
:::

::: danger Installing erases everything on the panel
The installer first erases the whole chip, then writes a complete new image: the start-up code, the partition table, empty settings and an empty storage area. Wi-Fi, settings, the journal, coffees and recipes on that panel are **gone** afterwards. Never run it on a panel you have been brewing with. Coffee data kept on an SD card stays on the card, but the panel will not use it until you choose the card again in **Settings → Storage**.
:::

<Installer />

## What you need

- **The panel:** a GUITION **JC1060P470C**, the 7-inch ESP32-P4 touchscreen with 1024 × 600 pixels and 16 MB of flash. Other boards are not supported.
- **A computer with Chrome or Edge** on Windows, macOS, Linux or ChromeOS. The installer talks to the panel over Web Serial, which Safari and iPhone or iPad browsers do not offer.
- **A USB-C cable that carries data.** Many charging cables carry power only; if the browser lists no device, try another cable.
- **Direct power from the computer.** Plug the panel straight into the computer, not into a hub or a charger.

### Which USB-C port

The JC1060P470C has more than one USB-C port, and their labels differ between batches. Use the port the vendor marks for programming (often printed **USB1**, or the port named USB/JTAG). Sipquel itself talks over the ESP32-P4's own USB. If the browser's device list stays empty, unplug, move the cable to the other USB-C port and try again. On Windows, a port that appears as a **CH340** device needs the WCH CH340 driver.

## Install, step by step

1. **Connect** the panel to the computer with the data cable. The screen may stay dark; that is fine.
2. **Tick the box** above to confirm the panel is new, then press **Connect and install**.
3. **Choose the panel** in the browser's list. It appears as *USB JTAG/serial debug unit*, *USB Single Serial* or similar.
4. **Install Sipquel.** Confirm in the installer's own dialog. It does not ask about erasing: it always erases the whole panel first, because a new install starts from an empty chip.
5. **Wait** while it erases the panel, then writes and checks Sipquel (about 5 MB) and an empty 3.4 MB storage area. This takes a few minutes. Keep the cable plugged in and the tab open.
6. **Done.** The panel restarts into Sipquel on its own.

If the installer cannot connect, hold the panel's **BOOT** button, press and release **RESET**, then release BOOT and try again. This starts the chip in download mode.

## The first start

The panel shows the Sipquel logo and checks its parts. Because storage is empty, it starts **first-run setup**:

1. **Panel:** confirm the screen looks right.
2. **Wi-Fi and time zone:** join your network and pick your zone, so the clock, roast dates and journal days are right.
3. **Devices:** pair your scale and grinder and connect your machine. Each one can be skipped and added later in **Devices**.
4. **How you brew:** espresso, pour-over, or choose on Home each time. Then your bench is ready.

<Panel src="/screens/home.webp" alt="Home after setup: the coffee on the bench, the house espresso recipe, the connected devices and Start brew." caption="Home, once a coffee, a recipe and your devices are on the bench. Captured from the next release." />

## After that: updates over the air

You never need this page again for that panel. When a new version is out, **Settings → Updates** shows it with its notes. The panel downloads it in the background, checks its signature and restarts only when you tap **Restart now**. If the new version does not start properly, the panel goes back to the version it was running.

## If something goes wrong

- **No device in the list:** use another data cable or the other USB-C port, and close any other program that uses the port, such as a serial monitor or the Arduino IDE.
- **It stops part-way:** nothing on a new panel is lost. Start again from step 1.
- **The panel stays dark after the install:** press **RESET** once. If it is still dark, ask in the [beta on Discord](https://discord.gg/UugAvUumBP) with a photo of the board.

The browser installer is new. Report how it went in the beta, even when it worked.

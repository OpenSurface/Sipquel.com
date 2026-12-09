<script setup>
import { INSTALLER, OTA_NOW, RELEASE } from '../.vitepress/theme/site'
</script>

# FAQ

## How do I get it?

<p v-if="INSTALLER">Get a <a href="/guide/hardware#where-to-buy">GUITION JC1060P470C panel</a>, install Sipquel on it from the browser with the <a href="/install">web installer</a>, and <a href="https://discord.gg/UugAvUumBP" target="_blank" rel="noopener">join the Sipquel Discord</a> for help and release notes.</p>
<p v-else>Get a <a href="/guide/hardware#where-to-buy">GUITION JC1060P470C panel</a>. A panel straight from the box installs from the browser once the <a href="/install">web installer</a> is published; <a href="https://discord.gg/UugAvUumBP" target="_blank" rel="noopener">join the Sipquel Discord</a> to get it first, and for help and release notes.</p>

## I already run Sipquel. How do I update?

On the panel, open **Settings → Updates**. Updates arrive over the air, replace only the app and keep your journal, coffees, recipes and settings. Don't use the web installer on a panel you brew with: it erases everything.

## What hardware do I need?

A GUITION JC1060P470C, the 7-inch ESP32-P4 touch panel (1024 × 600). See [Hardware](/guide/hardware).

## Do I need a phone?

No. Everything runs on the panel. On the same Wi-Fi, `sipquel.local` opens a second screen in your phone's browser.

## Where is my data kept?

Coffees, recipes, baskets and the journal are stored on the panel's flash, or on a microSD card if you move them there in **Settings → Storage**. Settings and Wi-Fi always stay on the panel. The move is one way; see [microSD card](/guide/sd-card).

## Does the panel use the internet?

Yes, for four things.<Release> This describes {{ RELEASE.shows }}, planned for the next release. {{ OTA_NOW }} does not have Coffee News or community recipes; a panel shows its version in **Settings → Updates**.</Release>

- It sets its clock from a network time server.
- It checks the Sipquel.com repository on GitHub for updates once a day (a setting, on by default), and when you tap **Check for updates**.
- It fetches Coffee News headlines from 14 coffee news sites, only when the standby layout is **Coffee news**.
- It loads community recipes from sipquel.com when you open **Recipes → Community**.

It does not upload your brews.

## What else should I know?

- **Time zone:** pick your city from 136 cities in five regions, built into the firmware from the IANA 2026f time zone data, each with its own daylight-saving rules. Journal days, the week and Insights follow local midnight.
- **Saving:** every shot is saved when it ends; you can turn that off. A shot under 5 s is not filed.
- **Updates:** the update list is signed (ECDSA P-256) and checked against a key built into the firmware, and the download must match its SHA-256 and size.

## Which coffee gear does it work with?

See [supported devices](/guide/devices). Your gear isn't listed? Tell us in the beta.

## Does it control my machine?

It writes a recipe's targets to a Gaggiuino and a Motto80 and reads them live. It never starts or stops a shot; you use the machine's brew switch. A paired Fellow kettle heats only when you tap **Heat water**.

## Is it open source?

No. The firmware source is private. The website, the community recipe tools and the recipe format are public on [GitHub](https://github.com/OpenSurface/Sipquel.com).

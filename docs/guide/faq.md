<script setup>
import { INSTALLER } from '../.vitepress/theme/site'
</script>

# FAQ

## How do I get it?

<p v-if="INSTALLER">Get a <a href="/guide/hardware#where-to-buy">GUITION JC1060P470C panel</a>, install Sipquel on it from the browser with the <a href="/install">web installer</a>, and <a href="https://discord.gg/UugAvUumBP" target="_blank" rel="noopener">join the Sipquel Discord</a> for help and release notes.</p>
<p v-else>Get a <a href="/guide/hardware#where-to-buy">GUITION JC1060P470C panel</a>. A new panel installs from the browser once the <a href="/install">web installer</a> is published with the next release; <a href="https://discord.gg/UugAvUumBP" target="_blank" rel="noopener">join the Sipquel Discord</a> to get it first, and for help and release notes.</p>

## I already run Sipquel. How do I update?

On the panel, open **Settings → Updates**. Updates arrive over the air, replace only the app and keep your journal, coffees, recipes and settings. Don't use the web installer on a panel you brew with: it replaces everything.

## What hardware do I need?

A GUITION JC1060P470C, the 7-inch ESP32-P4 touch panel (1024 × 600). See [Hardware](/guide/hardware).

## Do I need a phone or an account?

No. Sipquel works on its own screen. Your phone is optional: open `sipquel.local` on the same Wi-Fi to use it as a second screen. There is no account and no subscription.

## Where is my data kept?

On the panel, optionally on its SD card. Nothing is sent to a cloud.

## Which coffee gear does it work with?

See [supported devices](/guide/devices). Your gear isn't listed? Tell us in the beta.

## Does it control my machine?

Sipquel reads your machine live and prepares it from a recipe or a past brew. Brewing itself stays in your hands: Sipquel never pulls a shot or heats water on its own.

## Is it open source?

Not yet. The firmware is private during the beta.

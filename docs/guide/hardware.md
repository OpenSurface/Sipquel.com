<script setup>
import { INSTALLER } from '../.vitepress/theme/site'
</script>

# Hardware

<p class="lead">Sipquel runs on one panel: the GUITION JC1060P470C.</p>

<Panel src="/screens/standby-night.webp" crop="48,48,618,472" alt="The 7-inch panel on standby in the Night theme: the clock at 07:42 on Friday 20 November, the machine ready at 93.0 °C, Kenya Gatomboya AA in the hopper on day 12 with 124 g left, the last shot at 1:2.01 in 29.5 s, and the next maintenance." caption="The JC1060P470C running Sipquel, on standby in the Night theme." />

<table class="sq-spec">
  <tbody>
    <tr><th scope="row">Panel</th><td>GUITION JC1060P470C</td></tr>
    <tr><th scope="row">Screen</th><td>7-inch touchscreen, 1024 × 600</td></tr>
    <tr><th scope="row">Chip</th><td>ESP32-P4 with 16 MB flash, plus an ESP32-C6 for Wi-Fi and Bluetooth</td></tr>
    <tr><th scope="row">Connections</th><td>Up to three Bluetooth links: scale and grinder tested together, the kettle is experimental. Wi-Fi for the espresso machine and your browser</td></tr>
    <tr><th scope="row">Storage</th><td>On the panel, or on a microSD card</td></tr>
    <tr><th scope="row">Power</th><td>5 V over USB-C, from a computer port or a 5 V USB power supply</td></tr>
  </tbody>
</table>

## Installing

<p v-if="INSTALLER">A new panel is installed from the browser: see <a href="/install">Install</a>. After that, the panel updates over the air from <strong>Settings → Updates</strong>.</p>
<p v-else>The browser installer is not published yet; new panels are set up through the beta (see <a href="/install">Install</a>). After that, the panel updates over the air from <strong>Settings → Updates</strong>.</p>

## Where to buy

Search for **GUITION JC1060P470C**. Check that the listing says **JC1060P470C** and **ESP32-P4**: other 7-inch boards look similar but are not supported. Ask in the [beta](/guide/beta) if you are unsure about a listing.

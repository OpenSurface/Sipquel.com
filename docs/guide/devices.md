<script setup>
import ScaleList from '../.vitepress/theme/ScaleList.vue'
import DeviceArt from '../.vitepress/theme/DeviceArt.vue'
</script>

# Supported devices

<p class="lead">Sipquel connects to a scale, a grinder and a kettle over Bluetooth, and to an espresso machine over Wi-Fi. Each device below has a status: what has been tested with the real device, and what has not.</p>

<div class="sq-devcards">
  <article>
    <DeviceArt name="gaggia" />
    <span class="sq-pill is-good">Tested</span>
    <h3>Gaggiuino</h3>
    <p class="sq-devcards-k">Espresso machine · Wi-Fi</p>
    <ul>
      <li>Live pressure, flow, temperature and the shot curve</li>
      <li>Set the bench writes the brew temperature, dose and stop weight into the active profile and reads it back</li>
      <li>Imports the shots the machine stored itself</li>
    </ul>
    <p class="sq-devcards-n">Tested with the real machine, with water-only shots so far.</p>
  </article>
  <article>
    <DeviceArt name="motto80" />
    <span class="sq-pill is-good">Tested</span>
    <h3>BOOKOO Motto80</h3>
    <p class="sq-devcards-k">Grinder · Bluetooth</p>
    <ul>
      <li>Reads the grind size shown on the grinder</li>
      <li>Set the bench sends the preset, then the burr and feeder speeds</li>
      <li>Records every grind: collar, speeds, preset and grind time</li>
    </ul>
    <p class="sq-devcards-n">The collar stays manual: turn it to the target shown.</p>
  </article>
  <article>
    <DeviceArt name="themis" />
    <span class="sq-pill is-good">Tested</span>
    <h3>BOOKOO Themis</h3>
    <p class="sq-devcards-k">Scale · Bluetooth</p>
    <ul>
      <li>Live weight and Tare</li>
      <li>Locks the dose when the weight is still</li>
      <li>Weighs every shot and every pour</li>
    </ul>
    <p class="sq-devcards-n">Themis Mini and Themis Ultra.</p>
  </article>
  <article>
    <DeviceArt name="gaggia" />
    <span class="sq-pill is-warn">Experimental</span>
    <h3>GaggiMate</h3>
    <p class="sq-devcards-k">Espresso machine · Wi-Fi</p>
    <ul>
      <li>Live shot readings and curves</li>
      <li>Profiles and profile selection</li>
    </ul>
    <p class="sq-devcards-n">Tested with a simulator, not yet with a real controller. Set the bench and shot import are not available yet.</p>
  </article>
  <article>
    <DeviceArt name="kettle" />
    <span class="sq-pill is-warn">Experimental</span>
    <h3>Fellow Stagg EKG+, EKG Pro, EKG Pro Studio</h3>
    <p class="sq-devcards-k">Kettle · Bluetooth</p>
    <ul>
      <li>Water temperature, target and power</li>
      <li>Sets the target, or uses the recipe's temperature</li>
      <li>Heats only when you tap Heat water</li>
    </ul>
    <p class="sq-devcards-n">Not yet tested with a real kettle.</p>
  </article>
  <article>
    <DeviceArt name="decent" />
    <span class="sq-pill is-grey">Not integrated</span>
    <h3>Decent Espresso</h3>
    <p class="sq-devcards-k">Espresso machine</p>
    <ul>
      <li>Listed in Devices; there is no driver yet</li>
    </ul>
  </article>
</div>

On every machine you start and stop the shot yourself, with the machine's brew switch.

## What each machine gets

<table class="sq-matrix">
  <thead><tr><th></th><th>Live readings</th><th>Shots in the journal</th><th>Set the bench</th><th>Import stored shots</th></tr></thead>
  <tbody>
    <tr><th scope="row">Gaggiuino</th><td><span class="y" aria-label="Yes">✓</span></td><td><span class="y" aria-label="Yes">✓</span></td><td><span class="y" aria-label="Yes">✓</span></td><td><span class="y" aria-label="Yes">✓</span></td></tr>
    <tr><th scope="row">GaggiMate</th><td><span class="y" aria-label="Yes">✓</span></td><td><span class="y" aria-label="Yes">✓</span></td><td><span class="n" aria-label="Not yet">–</span></td><td><span class="n" aria-label="Not yet">–</span></td></tr>
  </tbody>
</table>

## Bluetooth scales

Sipquel integrates the **12 scale protocol families used by GaggiMate**, with the models and Bluetooth names below. BOOKOO Themis has been tested with a real scale. The other families have passed software checks and still need testing with real scales.

::: info Next release
The 12 scale families arrive with the next firmware release. Earlier builds support fewer scales; ask in the [beta](/guide/beta) which ones yours offers.
:::

<ScaleList />

A scale gives live weight and Tare for the dose and the brew. Flow and battery show when the scale reports them. Sipquel does not use each scale's own timer, auto-tare, units or sounds: the panel runs its own brew timer and plays cues through its speaker.

To connect, open **Devices → Add device → Scale**, choose your model and confirm the pairing. Wake the scale and disconnect it from phone apps or another machine first. You can also use **Scale settings → Pair or replace scale**.

## What the statuses mean

- **Tested:** used with the real device. Gaggiuino so far with water-only shots; Motto80 readings and targets; BOOKOO Themis weight and Tare.
- **Experimental:** implemented, but not yet tested with the real device, or only in part.
- **Not integrated:** no driver.
- **Next release:** in the firmware, not yet in an over-the-air update.

Missing your gear? Say so when you [join the beta](/guide/beta).

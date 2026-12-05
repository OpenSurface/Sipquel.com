<script setup>
import ScaleList from '../.vitepress/theme/ScaleList.vue'
</script>

# Supported devices

<Panel src="/screens/devices.webp" alt="Devices: a Themis scale at 82 % battery, a Motto80 idle at 125 µm, a manual kettle at 100 °C and a Gaggiuino ready at 93.0 °C." caption="The Devices page, with a scale, a grinder, a kettle and a machine on the bench." />

Sipquel connects to your coffee gear over Bluetooth and Wi-Fi. Support varies by device; the device lists below describe what is available and what still needs testing.

## Espresso machines, grinders and kettles

| Device | Type | Status | What Sipquel does with it |
|---|---|---|---|
| Gaggiuino | Espresso machine | **Supported** | Live pressure, flow, temperature, profiles and the shot curve; Set the bench prepares recipe targets |
| GaggiMate | Espresso machine | **Experimental** | Live shot readings and curves, profiles and profile selection over Wi-Fi; tested with a simulator, awaiting real-controller validation |
| BOOKOO Motto80 | Grinder | **Supported** | Reads the displayed grind size; sets recipe targets, burr and feeder speeds and presets; records the grind. Turn the physical collar by hand |
| Fellow Stagg EKG | Kettle | **Experimental** | Reads the kettle; still being qualified |
| Decent Espresso | Espresso machine | Coming | Planned |

GaggiMate integration is implemented. Set the bench, remote shot stopping and importing the machine's saved shot history are not available for GaggiMate yet. You start and stop brewing on the machine.

## Bluetooth scales

Sipquel integrates the **12 scale protocol families used by GaggiMate**, including the models and Bluetooth names below. BOOKOO Themis has been tested with a physical scale. The additional families have passed software checks and still need testing with real scales.

::: info Firmware version
Expanded scale support requires **Sipquel 0.4.69 or newer**. Earlier builds, including the website's current 0.4.5 download, do not include this expanded list. Ask in the [beta](/guide/beta) if your model is not offered by your build.
:::

<ScaleList />

Scales provide live weight and an explicit Tare action for dose capture and brew guidance. Flow and battery appear when the scale reports them. This does not promise every vendor's timer, auto-tare, unit-setting or sound features. Sipquel runs its own brew timer and plays cues through the panel's speaker.

To connect, open **Devices → Add device → Scale**, choose your model and confirm the pairing. Wake the scale and disconnect it from phone apps or another machine first. You can also use **Scale settings → Pair or replace scale**.

## What the statuses mean

- **Supported:** used with physical hardware in the beta.
- **Experimental:** integration is implemented, but physical compatibility or parts of its behaviour still need validation.
- **Coming:** planned, not implemented yet.

Missing your gear? Say so when you [join the beta](/guide/beta).

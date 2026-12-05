# Browser installer files (ESP Web Tools)

`https://sipquel.com/install` reads `manifest.json` in this folder. It is the
manifest format of [ESP Web Tools](https://esphome.github.io/esp-web-tools/)
(the page pins `esp-web-tools@10.5.2`; 10.5.0 or later is required because
older versions cannot power on the ESP32-P4 rev 3.1 flash).

**The release step regenerates this folder for every release. Do not edit it
by hand.** It is for a NEW panel only: an existing panel updates over the air
from `../manifest.json` (Settings > Updates), which keeps its data.

```json
{
  "name": "Sipquel",
  "version": "<X.Y.Z, the same version as ../manifest.json>",
  "new_install_prompt_erase": true,
  "new_install_improv_wait_time": 0,
  "builds": [{
    "chipFamily": "ESP32-P4",
    "parts": [
      { "path": "sipquel-<X.Y.Z>-factory.bin", "offset": 0 },
      { "path": "sipquel-<X.Y.Z>-littlefs.bin", "offset": 13172736 }
    ]
  }]
}
```

| Field | Value and why |
|---|---|
| `chipFamily` | Exactly `ESP32-P4` (esptool-js `CHIP_NAME`). |
| `new_install_prompt_erase` | Always `true`. Sipquel has no Improv Serial, so with `false` (or absent) ESP Web Tools erases the whole chip without asking. With `true` it asks, and the box starts unticked. A full erase is never the default. |
| `new_install_improv_wait_time` | `0`: skip the Improv probe; the firmware does not speak Improv. |
| part 1, offset `0` (0x0) | `factory.bin` from `tools/release_factory.py make`: 0xFF to 0x1FFF, bootloader at 0x2000, partition table at 0x8000 (`default_16MB.csv`), blank NVS 0x9000-0xDFFF, the starting app0 otadata at 0xE000 and the **signed OTA app** at 0x10000. Its app bytes must equal `../sipquel-<X.Y.Z>.bin`. |
| part 2, offset `13172736` (0xC90000) | `littlefs.bin`: an empty LittleFS of 0x360000 bytes (4096-byte blocks, 256-byte pages). Required: the firmware mounts with `LittleFS.begin(false)` and never formats, so a panel without it has no storage. |

Paths are relative to this manifest, so the files are served from
`https://sipquel.com/firmware/p4_7inch/web/` (same origin, no CORS). Publish
`factory-manifest.json` (the signed `sipquel-factory-v1` record from
`release_factory.py`) alongside them so the bundle can be verified.

The install page checks that every part listed here is present before it
offers the button; until the release step has published them it says the
installer comes with the next release.

Never add an app-only or otadata part for existing panels here: ESP Web Tools
cannot tell an existing Sipquel panel from a new one, and the offsets above
overwrite NVS (Wi-Fi, SD-card choice) and the whole journal.

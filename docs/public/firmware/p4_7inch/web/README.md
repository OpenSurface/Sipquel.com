# Sipquel 0.0.479 browser installer: NEW PANELS ONLY

Written by tools/make_web_installer.py for firmware 0.4.479 (shown as 0.0.479).
The release step replaces this folder on every release; do not edit it by hand.

`manifest.json` is an ESP Web Tools manifest (10.5.0 or later; chipFamily ESP32-P4).
It sets `new_install_prompt_erase: false`, so ESP Web Tools always erases the whole
chip before writing. On a panel that already runs Sipquel that destroys Wi-Fi,
the SD-card choice, the journal, coffees, recipes and settings. Existing panels
update from Settings > Updates, which keeps their data.

| Part | Offset | Bytes |
|---|---|---|
| `bootloader.bin` | 0x002000 (8192) | 21392 |
| `partitions.bin` | 0x008000 (32768) | 3072 |
| `otadata.bin` | 0x00e000 (57344) | 8192 |
| `../sipquel-0.4.479.bin` | 0x010000 (65536) | 6492944 |
| `littlefs.bin` | 0xc90000 (13172736) | 3538944 |

Laid on erased flash, these parts are exactly the signed factory image described
by `factory-manifest.json` (tools/release_factory.py, context sipquel-factory-v1).
`parts.json` lists every SHA-256. `littlefs.bin` is required: the firmware never
formats its filesystem.

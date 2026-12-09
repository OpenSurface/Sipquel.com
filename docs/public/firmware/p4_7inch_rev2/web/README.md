# Sipquel 0.0.481 browser installer for GUITION 7 inch Rev 2 (p4_7inch_rev2)

Written by tools/make_web_installer.py for firmware 0.4.481 (shown as 0.0.481).
The release step replaces this folder on every release; do not edit it by hand.

Two ESP Web Tools manifests (10.5.0 or later; chipFamily ESP32-P4):

- `manifest-keep.json`, keep data: writes the bootloader, partition table, otadata
  and app, and nothing else. Wi-Fi, settings, the journal, coffees, recipes and the
  hardware record on a panel that already runs Sipquel stay. It sets
  `new_install_prompt_erase: true`: leave "Erase device" unticked.
- `manifest.json`, fresh install: sets `new_install_prompt_erase: false`, so ESP Web
  Tools always erases the whole chip first, then writes all the parts below.

| Part | Offset | Bytes |
|---|---|---|
| `bootloader.bin` | 0x002000 (8192) | 21392 |
| `partitions.bin` | 0x008000 (32768) | 3072 |
| `otadata.bin` | 0x00e000 (57344) | 8192 |
| `../sipquel-0.4.481.bin` | 0x010000 (65536) | 6484496 |
| `littlefs.bin` | 0xc90000 (13172736) | 3538944 |

Laid on erased flash, these parts are exactly the signed factory image described
by `factory-manifest.json` (tools/release_factory.py, context sipquel-factory-v1).
`parts.json` lists every SHA-256 and both modes. `littlefs.bin` is the fresh
install's empty store.

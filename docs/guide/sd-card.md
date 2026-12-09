---
pageClass: sq-wfig
title: microSD card
description: Keep Sipquel's coffee data on a microSD card. What moves to the card, which cards work, how to format a card and move the data on the panel, and what happens when the card is out.
---

# microSD card

<p class="lead">The panel has a microSD slot. Sipquel can keep its coffee data on a card in that slot instead of in the panel's own flash. Everything is done on the panel, in <strong>Settings → Storage</strong>.</p>

## Why use a microSD card

- **Room.** The panel's own storage area is 3456 KB, and it also holds settings and other panel files. A card holds gigabytes. Settings → Storage shows how much of each is used.
- **Files you can read.** On the card, the coffee data is plain JSON files in one folder on a FAT card, so a computer can open and copy them (see [Back up the card on a computer](#back-up-the-card-on-a-computer)).

**What moves to the card:** coffees, pour-over and immersion recipes, espresso recipes, baskets, the journal, and saved brew traces and curves. After the move, the machine profiles Sipquel caches are kept on the card too.

**What stays on the panel:** settings, Wi-Fi, paired devices, maintenance records and the standby news cache. They stay in the panel's own storage whatever you choose.

## What you need

- **A microSD card** in the panel's microSD slot.
- **A FAT filesystem.** The panel reads FAT12, FAT16 and FAT32. It does not read exFAT, the format most cards larger than 32 GB come with, and it does not read NTFS. A card whose Card line reads <em>Card found; no supported FAT filesystem</em> (blank, exFAT or NTFS) can be formatted on the panel (next section). A card that reads <em>Card not ready</em> or <em>SD filesystem could not be read</em> cannot: format it as FAT32 on a computer.
- **Up to 1 TB.** Sipquel sets no smaller size limit of its own.
- **For the move:** a card with no folder named `sipquel` at its top level. A freshly formatted card has none.

## Format the card on the panel

Formatting erases **every file on the card**. Nothing in the panel's own storage changes: settings, Wi-Fi and the internal coffee data stay.

<ol class="sq-timeline">
  <li><b>Insert the card</b> and open <strong>Settings → Storage</strong>. Tap <strong>Check card</strong>. The panel looks for a card when it starts and when you tap Check card; it does not notice a card going in or out by itself.</li>
  <li><b>Read the Card line.</b> A card the panel can use reads <em>SD card ready</em>. A blank or exFAT card reads <em>Card found; no supported FAT filesystem. Formatting erases every file.</em> The card's capacity shows under Card.</li>
  <li><b>Tap Format SD.</b> It is the red button, and it works only when the card is ready or has no supported filesystem. The panel asks <em>Format this SD card?</em> and names the card and its size. Tap <strong>Format SD</strong> to erase it, or <strong>Keep it</strong> to stop.</li>
  <li><b>Wait with the card in.</b> The Card line reads <em>Working on the SD card...</em> and the buttons are off. When it ends, it reads <em>SD card formatted. Internal settings and the original internal copy were kept.</em></li>
</ol>

<div class="sq-strip">
  <Panel tight src="/screens/sd-unformatted.webp" crop="328,72,672,384" alt="Settings, Storage. Coffee data: On internal storage, with the Move coffee data to SD button greyed out. Card: 14.84 GiB card capacity, and the line Card found; no supported FAT filesystem. Formatting erases every file. Below are Check card, a greyed Eject and a red Format SD." caption="A card with no FAT filesystem: only Check card and Format SD work." />
  <Panel tight src="/screens/sd-format-confirm.webp" crop="192,124,640,366" alt="The dialog Format this SD card? Erase every file on SD card SD16G (14.8 GiB), including coffee data and backups? Internal settings stay. Keep the card inserted until formatting finishes. Buttons: Keep it and Format SD." caption="The panel names the card before it erases anything." />
</div>

The panel writes one partition over the whole card and a FAT filesystem on it. It never formats a card by itself: only this confirmation starts a format, and only for the card it names. If the card changes, or its state changes, after you open the dialog, the panel refuses with <em>The SD card changed. Check the current card and review the action again.</em>

If coffee data is already on this card, formatting erases it too. The panel then keeps using the empty card; it does not go back to the copy in its own storage.

**On a computer instead:** format the card as FAT32, put it in the panel and tap **Check card**.

## Store data on the card

<ol class="sq-timeline">
  <li><b>Check the card is ready.</b> In <strong>Settings → Storage</strong>, the Card line reads <em>SD card ready</em> (or, just after a format, <em>SD card formatted…</em>), Coffee data reads <em>On internal storage</em>, and <strong>Move coffee data to SD</strong> is available.</li>
  <li><b>Tap Move coffee data to SD.</b> The panel asks <em>Use SD for coffee data?</em> and names the card. Tap <strong>Copy and switch</strong>.</li>
  <li><b>Wait with the card in.</b> The panel copies each file to the card, reads it back and compares it byte for byte. Coffee data cannot be saved while it copies; a change made then is refused, not kept for later.</li>
  <li><b>Done.</b> The Card line reads <em>Coffee data copied and verified. SD is active; the internal copy was kept.</em> Coffee data now reads <em>On the SD card</em>. No restart is needed.</li>
</ol>

<div class="sq-strip">
  <Panel tight src="/screens/sd-formatted.webp" crop="328,72,672,384" alt="Settings, Storage after formatting. Coffee data: On internal storage, with Move coffee data to SD available. Card: 0.31 MiB of 14.83 GiB used, and the line SD card formatted. Internal settings and the original internal copy were kept. Check card, Eject and Format SD are available." caption="A ready card: Move coffee data to SD is available." />
  <Panel tight src="/screens/sd-move-confirm.webp" crop="192,124,640,366" alt="The dialog Use SD for coffee data? Copy and verify beans, recipes, journal and brew curves on SD card SD16G, then use it for coffee data. The internal copy and settings are kept. Keep this card inserted. Buttons: Keep it and Copy and switch." caption="Copy and switch moves the coffee data to this card." />
</div>

<Panel tight src="/screens/sd-active.webp" crop="328,200,672,300" alt="Settings, Storage after the move. Coffee data: On the SD card, with Move coffee data to SD greyed out. Card: 1.37 MiB of 14.83 GiB used, and the line Coffee data copied and verified. SD is active; the internal copy was kept." caption="The coffee data is on the card." />

The panel switches to the card only when every file has been copied and checked. If something fails, it stays on its own storage and says <em>Migration did not activate. Internal coffee data is unchanged; any staged SD files were kept.</em> A card that already has a `sipquel` folder is refused with <em>This card already has a sipquel folder. Its files were kept; use an empty folder/card.</em>

The move copies finished brews only. Like Check card, Eject and Format SD, it is not available while a brew or a grind is running.

In a browser, `sipquel.local` shows the card under **Settings → Storage**: its state, where the coffee data is, and how much is used. Format, Eject and the move are on the panel only.

## If the card is removed, full or missing

- **Eject before you remove the card.** Tap **Eject** in Settings → Storage. The Card line reads <em>SD ejected. It can be removed; internal settings remain available.</em> Sipquel does not watch for a card going in or out: if a card is pulled out without Eject, Storage keeps showing the old state until you tap <strong>Check card</strong>.
- **After Eject, or once Check card finds no card,** coffees, recipes and the journal are unavailable, and coffee data cannot be saved until the card is back: a change made then is not saved (a brew that is not saved yet stays on the panel's screen). Coffee data reads <em>Coffee SD unavailable; data writes paused</em>, and Alerts shows <em>Coffee storage unavailable</em>: <em>The selected SD card is not ready. Saved coffee data has not been replaced.</em> If the panel starts without the card, its start-up check reads <em>Coffee SD unavailable</em>. The panel does not fall back to its own storage. Settings and Wi-Fi keep working. Put the same card back and tap **Check card**.
- **Only that card.** The panel remembers the card by its serial number. Another card is not used, even one with a copy of the files: it reads <em>Card ready; the selected coffee data is unavailable on this card</em>.
- **When the card is full,** Alerts shows <em>SD card is full</em>: <em>Open Storage to make room before saving another brew.</em>

<Panel tight src="/screens/sd-ejected.webp" crop="328,200,672,300" alt="Settings, Storage with the card ejected. Recorded: Coffee storage unavailable. Coffee data: Coffee SD unavailable; data writes paused. Card: Insert a card, then check again, and the line SD ejected. It can be removed; internal settings remain available. Only Check card works." caption="Card ejected: coffee data waits until the same card is back." />

Which card holds the coffee data is recorded apart from the firmware. An update over the air, an install with **Keep my data**, or the panel starting from its other app slot after an update does not change it. A **fresh install** erases that record: the coffee data stays on the card, but the panel does not use it again, and a move to that card is refused while its `sipquel` folder is there.

## Switch back to internal storage

There is no button for this: the move is one way. The copy in the panel's own storage stays as it was at the moment of the move, but the panel does not use it again, and new brews go only to the card.

The only way back is a factory reset: in **Settings → Reset**, on the Factory reset row, tap **Erase everything**, then press and hold **Hold to erase everything**. It erases paired devices, Wi-Fi, coffees, recipes, the journal and settings from the panel's storage and from the selected card, then the panel restarts into setup and uses its own storage. Other files on the card stay. Factory reset needs the selected card in the panel and readable; without it, it refuses with <em>Selected SD coffee storage is unavailable or busy. Wait for storage work or reinsert the selected card. Nothing was erased.</em>

Because of this, keep the card in the panel, and keep a copy of its files.

## Back up the card on a computer

Sipquel has no backup, export or import function of its own. The card is an ordinary FAT card, so you can copy its files:

1. On the panel, tap **Eject** in Settings → Storage.
2. Put the card in a computer and copy the `sipquel` folder.
3. Put the card back in the panel and tap **Check card**.

<table class="sq-spec">
  <tbody>
    <tr><th scope="row"><code>beans.json</code></th><td>Coffees</td></tr>
    <tr><th scope="row"><code>recipes.json</code></th><td>Pour-over and immersion recipes</td></tr>
    <tr><th scope="row"><code>espresso-recipes.json</code></th><td>Espresso recipes</td></tr>
    <tr><th scope="row"><code>baskets.json</code></th><td>Baskets</td></tr>
    <tr><th scope="row"><code>brews.jsonl</code></th><td>The journal</td></tr>
    <tr><th scope="row"><code>pours/</code>, <code>curves/</code></th><td>Saved brew traces and curves, one file per brew</td></tr>
    <tr><th scope="row"><code>profiles/</code></th><td>Machine profiles cached by Sipquel</td></tr>
  </tbody>
</table>

## What the card makes possible

The files above are what the Journal, Insights and Dial-in read. With the coffee data on a card, they have the card's room instead of a share of the panel's own storage.

- **Every brew is kept.** Each saved brew is added to `brews.jsonl`, and Sipquel removes one only when you delete it, erase the journal or reset the panel. The Journal shows 48 brews at a time and pages back through all of them.
- **Each brew keeps its curve.** An espresso curve holds up to 200 points of pressure, flow, temperature and weight, with the target pressure, flow and temperature. A pour-over or immersion trace holds up to 601 points of weight and flow. A Journal entry draws its curve, and **Compare** lays two brews over each other with a table of dose, yield, ratio, time, first drip, peak, grind and rating.
- **Insights** reads the whole journal over 7 days, 30 days, 1 year or All: brews against the previous period, average rating, shot or brew time and how many landed in the recipe's window, the mix by coffee or method, and the best brews. **Activity**, next to it, shows brews a day, streaks, days brewed and brews by hour.
- **Dial-in** fits shot time against grind for one coffee and its espresso recipe. Shots at another dose, ratio or basket are drawn hollow and left out of the fit. The plot shows the newest 48 shots; the fit uses every matching one. It suggests a finer or coarser grind only when at least three matching shots at different grinds show a clear trend, and it shows its confidence as Low, Fair or Good. **Use** saves the new grind to the recipe; the grinder's collar is still turned by hand.

To try the Journal, Insights and Compare in a browser, open the [web companion demo](/demo/). It runs the page a panel serves at `sipquel.local` on sample data, with no panel connected.

### Planned, not in 0.0.481

These are in Sipquel's development plan but not in the current firmware:

- Exporting the journal and coffee data as CSV or JSON, and a backup, from the panel.
- A warning before the panel's storage or the card is full.
- Importing shots stored on the espresso machine into the Journal.
- Sending saved brews to a Roastbook server, with a queue that retries when the server does not answer.

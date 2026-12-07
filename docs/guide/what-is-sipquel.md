# What Sipquel is

<p class="lead">Sipquel is firmware for the GUITION JC1060P470C, a 7-inch ESP32-P4 touch panel. It connects to your scale and grinder over Bluetooth and to a Gaggiuino (or, experimentally, a GaggiMate) espresso machine over Wi-Fi.</p>

<Panel src="/screens/home.webp" crop="412,14,588,340" alt="Home: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out, the scale, grinder and machine connected, the last shot rated five stars and 142 g of beans left." caption="Home: the coffee on the bench, its recipe, the devices and how the last brew went." />

## On the screen

- **What is on the bench:** the coffee and its rest window, the selected recipe, and whether each device is ready.
- **The next thing to do,** as one blue button: Set the bench, Start brew, Tare, Use dose, Save.
- **The main number for the current step** in large numerals, such as the cup weight during a shot, with the other readings beside it.
- **How the last brew went:** its rating, the best brew of this coffee and how much is left in the bag.

## What it does

- **Sets up the bench.** Pick a recipe and tap Set the bench. A Gaggiuino gets the recipe's brew temperature, dose and stop weight in its active profile and reads them back. A Motto80 gets its preset, burr speed and feeder speed. Gaggiuino only; GaggiMate is not supported yet. Turn the grinder collar by hand to the target shown.
- **Follows the whole brew.** The dose from the scale, the grind from the grinder, the shot from the machine, or each pour from the scale, live on one screen.
- **Keeps the journal.** Each shot and pour is saved with dose, grind, time, yield, ratio and the extraction curve. Saving is on by default.
- **Helps you dial in.** Rate a brew, note how it tasted, compare it with earlier ones, and get a suggested collar setting after enough comparable shots.
- **Guides pour-over and immersion.** Bloom, pour, swirl, steep and press step by step, with the target water and the live weight.

## What it does not do

- **It is not a phone app.** The panel is the instrument; `sipquel.local` in a browser is a second screen when you want one.
- **It never starts or stops a shot.** You use the machine's brew switch. A paired Fellow kettle heats only when you tap Heat water.
- **It does not upload your brews.** Your journal, coffees and recipes are stored on the panel or its microSD card. The panel downloads updates and, from the next release, Coffee News with article photos and community recipes.

<BetaButton primary />

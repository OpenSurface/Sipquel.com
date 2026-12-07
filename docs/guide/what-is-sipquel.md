---
pageClass: sq-wfig
aside: false
---

# What Sipquel is

<p class="lead">Sipquel is firmware for the GUITION JC1060P470C, a 7-inch ESP32-P4 touch panel. It connects to your scale and grinder over Bluetooth and to a Gaggiuino (or, experimentally, a GaggiMate) espresso machine over Wi-Fi.</p>

<Panel src="/screens/home.webp" crop="412,14,588,510" tight alt="Home, right-hand column: the House espresso card with 18.0 g dose, 36.0 g yield, 1:2.00 and 30 s, and Start brew; Last shot 29.8 s rated five stars; Beans left 142 g on day 12 of its rest window; Something else? with Pour-over and Immersion." caption="Home: the selected recipe and Start brew, the last shot, the beans left and the other brew methods." />

## On the screen

- **What is on the bench:** the coffee and its rest window, the selected recipe, and whether each device is ready.
- **The next thing to do,** as one blue button: Set the bench, Start brew, Tare, Use dose, Save.
- **The main number for the current step** in large numerals, such as the cup weight during a shot, with the other readings beside it.
- **How the last brew went:** its rating, the best brew of this coffee and how much is left in the bag.

<div class="sq-dd">
<section>

## What it does

- **Sets up the bench.** A Gaggiuino gets the recipe's brew temperature, dose and stop weight and reads them back. A Motto80 gets its preset, burr speed and feeder speed.
- **Follows the whole brew.** The dose, the grind, then the shot or each pour, live on one screen.
- **Keeps the journal.** Dose, grind, time, yield, ratio and the extraction curve for every shot and pour.
- **Helps you dial in.** Ratings, tasting notes, side-by-side comparison, and a suggested collar setting after enough comparable shots.
- **Guides pour-over and immersion.** Bloom, pour, swirl, steep and press, step by step, with the target water and the live weight.

</section>
<section>

## What it does not do

- **Start or stop a shot.** You use the machine's brew switch. A paired Fellow kettle heats only when you tap Heat water.
- **Turn the grinder collar.** You turn it by hand to the target shown.
- **Set up a GaggiMate.** Choose the profile on the machine; bench setup is Gaggiuino only.
- **Need a phone.** Everything runs on the panel; `sipquel.local` in a browser is an optional second screen.
- **Upload your brews.** The journal, coffees and recipes stay on the panel or its microSD card. It downloads updates<Release>; Coffee News and community recipes come with the next release</Release><Release out>, Coffee News and community recipes</Release> ([what it connects to](/guide/faq#does-the-panel-use-the-internet)).

</section>
</div>

<BetaButton primary />

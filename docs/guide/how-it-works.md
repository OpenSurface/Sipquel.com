---
pageClass: sq-wfig
aside: false
---

# How it works

<p class="lead">Sipquel runs on an ESP32-P4 touch panel and talks to your gear over Bluetooth and Wi-Fi. A morning espresso goes like this.</p>

::: info Next release
This page describes development firmware planned for the next release. The current over-the-air release, 0.4.5, has fewer of these features.
:::

## 1. Home

Home shows the coffee in the hopper and its rest window, the recipe's dose, yield, ratio and time, and each device with its state. One blue button leads to the next step: **Start brew** opens Brew.

<Panel src="/screens/home.webp" crop="412,14,588,510" tight alt="Home, right-hand column: the House espresso card with 18.0 g in, 36.0 g out, 1:2.00 in 30 s and Start brew, the last shot at 29.8 s rated five stars, and 142 g of beans left." caption="Home: the House espresso recipe and Start brew, the last shot and the beans left." />

## 2. Set the bench

Tap **Set the bench** and Sipquel writes the recipe to your gear, then reads back what each device reports:

- **Gaggiuino:** the brew temperature, dose and stop weight go into the machine's active profile. The profile keeps its name and phases. Set the bench is refused while the machine is brewing or steaming.
- **BOOKOO Motto80:** the preset first, then the burr and feeder speeds. The collar target is shown for you to turn by hand; the motor is never started.

Set the bench is not available for GaggiMate yet.

## 3. Dose and grind

Put the beans on your scale. Sipquel reads the weight live and locks the dose when it is still, or you type it. Each grind is recorded from the Motto80: collar setting, burr and feeder speed, preset and grind time. When the boiler is at its target, the panel shows **Ready to pull**.

<Panel src="/screens/dose.webp" crop="14,62,424,468" alt="Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag." caption="The dose locks in when the scale is still." />

<Panel src="/screens/ready.webp" crop="14,62,424,468" alt="Ready to pull: the boiler at its 93.0 °C target, the held dose of 18.0 g and a grind time of 9.8 s, and the line Start with the machine’s switch." caption="Ready to pull. You start the shot with the machine's switch." />

## 4. Brew

- **Espresso:** cup weight in 120-pixel numerals, with pressure, pump flow and cup weight redrawn as each machine reading arrives, against the machine's pressure target, the best-rated shot of this coffee, the stop weight and the recipe's aim window. The saved shot's chart adds boiler temperature and weight flow. First drip, the live ratio, a pace pill and an estimated finish time are on the same screen.
- **Pour-over and immersion:** each step shows its target water and time, with the weight live from your scale. A step can be a pour, bloom, swirl, stir, steep, press or flip, among others.

<Panel src="/screens/shot.webp" crop="14,62,424,468" alt="A live shot at 11.5 g of 36.0 g after 15.0 s: 9.0 bar, 2.1 ml/s, first drip at 7.3 s and on pace, with the extraction chart." caption="A shot in progress, 15.0 s in." />

<Panel src="/screens/pour.webp" crop="14,62,424,468" alt="A guided Better 1-Cup on a V60 at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g, on pace against the plan." caption="A pour-over, step by step against the plan." />

## 5. Saved

When the shot ends it is saved with dose, yield, ratio, time, first drip, peak pressure, the grind settings used and the full curve. A shot under 5 s is not filed in the journal. Rate it with a tap, add a note, and next time pull it again with the same settings, or keep it as a recipe.

<Panel src="/screens/shot-done.webp" crop="14,62,424,468" alt="Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, on time, saved and rated four stars." caption="Saved when the shot ends, rated four stars." />

## 6. Journal

Every brew is in the journal with its curve and rating. Compare two shots side by side, see Insights across the whole journal, or open one and pull it again.

<Panel src="/screens/compare.webp" crop="652,72,360,404" alt="Two shots compared: 29.5 s against 29.8 s, first drip 7.3 s against 7.5 s, both 18.0 g in and 36.2 g out, rated 4 and 5." caption="Today's shot against this coffee's best." />

## On your phone

On the same Wi-Fi, open `sipquel.local` in your phone's browser for the live shot, the journal, your coffees and recipes, Bluetooth pairing and updates, on a second screen.

Captures on this site are of development firmware planned for the next release, rendered by the firmware's own code with sample data.

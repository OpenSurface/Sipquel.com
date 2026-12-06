# How it works

<p class="lead">Sipquel runs on an ESP32-P4 touchscreen and talks to your gear over Bluetooth and Wi-Fi. A morning espresso goes like this.</p>

## 1. Set the bench

Home shows the coffee on the bench and its recipe. Tap **Set the bench** and Sipquel sends the recipe to your machine (profile, brew temperature, stop weight) and grinder (preset, burr and feeder speed), then checks that each one took it. The burr collar stays yours to turn: the target is shown and you confirm it.

<Panel src="/screens/home.webp" alt="Home with the house espresso recipe: 18.0 g in, 36.0 g out, 1:2.00 in 30 s, the scale, grinder and machine connected, and Start brew." caption="Home with a scale, a grinder and a machine on the bench. Captures on this site are from the next release." />

## 2. Dose and grind

Put the beans on your scale. Sipquel reads the weight live and locks the dose when it settles, or you type it. The grinder is timed and the setting actually used is recorded.

<Panel src="/screens/dose.webp" alt="Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag." caption="The dose locks in when the scale is still." />

## 3. Brew

- **Espresso:** cup weight in large numerals, with pressure, pump flow, boiler and weight flow drawn live against the recipe's targets.
- **Pour-over and immersion:** each step shows its target water and time, with the weight live from your scale.

<Panel src="/screens/shot.webp" alt="A live shot at 10.7 g of 36.0 g after 14.5 s: 9.0 bar, 2.1 ml/s, first drip at 7.3 s and on pace, with the extraction chart." caption="A shot in progress." />

<Panel src="/screens/pour.webp" alt="A guided Better 1-Cup on a V60 at 1:37 of 3:00: 185 g in, 15 g to go in the pour to 200 g, on pace against the plan." caption="A pour-over, step by step against the plan." />

## 4. Remember

When the brew ends it goes into your journal with every number and its curve. Rate it with a tap, add a note, and next time pull it again with the same settings.

<Panel src="/screens/shot-done.webp" alt="Shot complete: ratio 1:2.01, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, on time, saved and rated four stars." caption="Saved before you sip." />

## On your phone

On the same Wi-Fi, open `sipquel.local` in your phone's browser for the same bench and journal, to add and edit coffees, and to choose a recipe on a bigger screen.

# How it works

<p class="lead">Sipquel runs on an ESP32-P4 touchscreen and talks to your gear over Bluetooth and Wi-Fi. A morning espresso goes like this.</p>

## 1. Set the bench

Home shows the coffee on the bench and its recipe. Tap **Set the bench** and Sipquel sends the recipe to your machine (profile, brew temperature, stop weight) and grinder (preset, burr and feeder speed), then checks that each one took it. The burr collar stays yours to turn: the target is shown and you confirm it.

<Panel src="/screens/home.webp" alt="Home with the house espresso recipe: 18.0 g in, 36.0 g out, 1:2.00 in 30 s, and Start brew." />

## 2. Dose and grind

Put the beans on your scale. Sipquel reads the weight live and locks the dose when it settles, or you type it. The grinder is timed and the setting actually used is recorded.

## 3. Brew

- **Espresso:** cup weight in large numerals, with pressure, pump flow, boiler and weight flow drawn live against the recipe's targets.
- **Pour-over and immersion:** each step shows its target water and time, with the weight live from your scale.

<Panel src="/screens/shot.webp" alt="A live shot at 18.3 g of 40 g, 13.0 s, 9.0 bar and 2.5 ml/s with the extraction chart." caption="A shot in progress." />

## 4. Remember

When the brew ends it goes into your journal with every number and its curve. Rate it with a tap, add a note, and next time pull it again with the same settings.

<Panel src="/screens/shot-done.webp" alt="Shot complete: ratio 1:2.22, 28.0 s, first drip 4.0 s, peak 9.0 bar, rated four stars." caption="Saved before you sip." />

## On your phone

On the same Wi-Fi, open `sipquel.local` in your phone's browser for the same bench and journal, and to edit coffees and recipes on a bigger screen.

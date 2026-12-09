---
pageClass: sq-wfig
aside: false
---

# How it works

<p class="lead">Sipquel runs on an ESP32-P4 touch panel and talks to your gear over Bluetooth and Wi-Fi. A morning espresso goes like this.</p>

<Release note />

## 1. Home

Home shows the coffee in the hopper and its rest window, the recipe's dose, yield, ratio and time, and each device with its state. One blue button leads to the next step: **Start brew** opens Brew.

<Panel src="/screens/home.webp" crop="14,14,378,520" alt="Home: Kenya Gatomboya AA from Ridge Coffee Co. at its peak, the scale at 0.0 g with its battery at 82 %, the Motto80 at 125 µm and the machine ready at 93 °C; on a wide screen also the House espresso card with 18.0 g in, 36.0 g out, 1:2.00 in 30 s and Start brew, the last shot at 29.8 s rated five stars, and 142 g of beans left." caption="Home: the coffee in the hopper, its rest window and each device." />

## 2. Set the bench

Tap **Set the bench** and Sipquel writes the recipe to your gear, then reads back what each device reports:

- **Gaggiuino:** the brew temperature, dose and stop weight go into the machine's active profile. The profile keeps its name and phases. Set the bench is refused while the machine is brewing or steaming.
- **BOOKOO Motto80:** the preset first, then the burr and feeder speeds. The collar target is shown for you to turn by hand; the motor is never started.

Set the bench is not available for GaggiMate yet.

## 3. Dose and grind

Put the beans on your scale. Sipquel reads the weight live and locks the dose when it is still, or you type it. Each grind is recorded from the Motto80: collar setting, burr and feeder speed, preset and grind time. When the boiler is at its target, the panel shows **Ready to pull**.

<Panel src="/screens/dose.webp" crop="14,62,424,468" alt="Dose held: 18.0 g locked in on the scale, with the stop weight, ratio and time targets and the grams left in the bag." caption="The dose locks in when the scale is still." />

<Panel src="/screens/ready.webp" crop="14,62,424,468" tight alt="Ready to pull: the boiler at its 93.0 °C target, At temperature, then pull, and the line Start with the machine’s switch, over the stop weight of 36.0 g, the 1:2.00 ratio target and the 30.0 s time guide." caption="Ready to pull. You start the shot with the machine's switch." />

## 4. Brew

- **Espresso:** cup weight in 120-pixel numerals, with pressure, pump flow and cup weight redrawn as each machine reading arrives, against the machine's pressure target, the best-rated shot of this coffee, the stop weight and the recipe's aim window. The saved shot's chart adds boiler temperature and weight flow. First drip, the live ratio, a pace pill and an estimated finish time are on the same screen.
- **Pour-over and immersion:** each step shows its target water and time, with the weight live from your scale. A step can be a pour, bloom, swirl, stir, steep, press or flip, among others.

<Panel src="/screens/shot.webp" crop="14,62,424,468" alt="A live shot at 11.5 g of 36.0 g after 15.0 s: 9.0 bar, 2.1 ml/s, first drip at 7.3 s and on pace, with the extraction chart." caption="A shot in progress, 15.0 s in." />

<Panel src="/screens/pour.webp" crop="14,62,410,468" tight alt="A guided pour at 1:37 of 3:00: 185 g in and 15 g to go in step 5, the pour to 200 g (+50 g, 0:03 left); next, step 6, pour to 250 g in 0:13, then a swirl." caption="A pour-over, step by step against the plan." />

## 5. Saved

When the shot ends it is saved with dose, yield, ratio, time, first drip, peak pressure, the grind settings used and the full curve. A shot under 5 s is not filed in the journal. Rate it with a tap, add a note, and next time pull it again with the same settings, or keep it as a recipe.

<Panel src="/screens/shot-done.webp" crop="14,62,424,468" tight alt="Shot complete: ratio 1:2.01 against the recipe’s 1:2.00, 18.0 g in and 36.2 g out in 29.5 s, first drip 7.3 s, peak 9.0 bar, saved and rated four stars." caption="Saved when the shot ends, rated four stars." />

<Panel src="/screens/recipes.webp" crop="528,72,472,344" tight alt="The House espresso recipe on Classic 9 bar: 18.0 g in, 36.0 g out, 1:2.00 in 30 s, the Precision 18 g basket, 125 µm, 93 °C, a ±2 s time window, and burr and feeder speed kept as they are." caption="Recipes: the House espresso's targets, basket, grind and temperature." />

## 6. Journal

Every brew is in the journal with its numbers, rating and curve. Open one to compare it with another shot or pull it again; Insights covers the whole journal.

<Panel src="/screens/journal.webp" crop="14,62,476,472" tight alt="The journal's list of brews: today the 07:42 and 06:42 Kenya Gatomboya AA shots, yesterday the 09:42 and 06:42 ones, each with dose, yield, ratio, time, recipe, rating and On time." caption="The journal, newest first, with each brew's numbers and rating." />

<Panel src="/screens/compare.webp" crop="654,62,356,446" tight alt="Two shots compared, today 07:42 against 06:42, this coffee's best: dose, yield, ratio, time, first drip, peak, grind and rating side by side with the differences, and a note that both used the same dose and grind and stayed within their saved windows." caption="Compare: the 07:42 shot against this coffee's best." />

## On your phone

On the same Wi-Fi, open `sipquel.local` in your phone's browser for the live shot, the journal, your beans and recipes, Bluetooth pairing and updates, on a second screen.

<figure class="sq-phone-fig">
  <div class="sq-phone"><img src="/screens/web-journal.webp" width="390" height="844" loading="lazy" decoding="async" alt="The companion's journal on a phone: 16 brews; today the 07:42 Kenya Gatomboya AA shot, 18.0 g to 36.2 g in 29.5 s, rated four stars, and the 06:42 shot, 36.2 g in 29.8 s, rated five; yesterday the 09:42 and 06:42 shots under it."></div>
  <figcaption>The journal at sipquel.local, served by the panel.</figcaption>
</figure>

Pour-over and immersion recipes open in the recipe studio, which draws the plan as water over time. Drag a step's dot or change its fields, add notes about the recipe, then save it on the panel. The studio loads from sipquel.com; without an Internet connection, Recipes keeps the basic editor.

<figure class="sq-phone-fig">
  <div class="sq-phone"><img src="/screens/web-studio.webp" width="390" height="844" loading="lazy" decoding="async" alt="The recipe studio on a phone, editing Kalita three pours on the panel: tabs Plan, Basics, Coffee and About; the plan chart draws water in grams over time, a bloom to 60 g, then pours to 160, 240 and 320 g by 2:00, with step 1 selected; 20 g · 320 g · 1:16, Save and Brew this."></div>
  <figcaption>The recipe studio at sipquel.local, editing a pour-over's plan.</figcaption>
</figure>

Captures on this page are rendered by the firmware's own code with sample data.

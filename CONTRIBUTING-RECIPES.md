# Sharing recipes with the Sipquel community

The community library is a folder of small JSON files in this repository,
[`community/recipes/`](community/recipes). Every recipe that is merged here
appears on [sipquel.com/recipes](https://sipquel.com/recipes/) and, from the
next firmware release, on panels under **Recipes → Community**, where it can
be saved as a new recipe.
A saved recipe never changes anything else on the panel: it is not selected,
nothing is sent to the machine or grinder, and the owner's own recipes are
never overwritten.

## Three ways to share

1. **The form, no git needed.** Open
   [Submit a recipe](https://github.com/OpenSurface/Sipquel.com/issues/new?template=submit-recipe.yml)
   and fill it in, or paste a recipe in its JSON box. A bot checks it and
   comments on your issue. If something needs changing it says what in a comment; edit the
   issue and it checks again. When everything is right it opens a pull
   request for review and links it in your issue.
2. **Suggest an edit.** Every recipe page on sipquel.com has a *Suggest an edit*
   button that opens the form with the current recipe filled in, including
   its `version` and `submittedById`. Those two values are what mark an edit:
   keep them as they are. If you shared the recipe, your edit becomes the
   next version. If someone else did, it becomes a suggested edit for a
   maintainer to review; the original credit stays. If the recipe changed
   since you opened the page, the bot asks you to start again from the page.

   Pasted JSON without those two values (for example from the panel's
   *Share* code) is always a **new** recipe. When its `id` is already taken,
   the bot gives it a numbered id such as `v60-daily-2` and tells you; it never
   replaces someone else's recipe.
3. **A pull request.** Add `community/recipes/<type>/<id>.json` yourself (see
   the format below), and tick the licence box in the pull request description.

A maintainer reviews every pull request by hand. Nothing is merged
automatically.

## The rules

- A real recipe that you have brewed. One recipe per submission.
- In your own words. When the method is someone else's, credit them in
  `author`, for example `after James Hoffmann`.
- No advertising, links, web addresses, contact details or personal data, and
  no @ signs, in any text.
- Released under **CC0 1.0** (public domain), see
  [community/LICENSE](community/LICENSE). Anyone may use, change and share it.
- Your GitHub account must be at least 7 days old, and you can have at most 3
  open submissions at a time.

## The format (v1)

One JSON object per file. The file name is the recipe's `id` plus `.json`, in
the folder of its `type`. The tools write files as 2-space JSON in a fixed key
order; `node community/tools/validate.mjs` tells you if anything is off.

```json
{
  "schema": 1,
  "id": "v60-morning",
  "version": 1,
  "type": "pour-over",
  "name": "Morning V60",
  "author": "Ana Lima",
  "submittedBy": "your-github-login",
  "submittedById": 1234567,
  "licence": "CC0-1.0",
  "added": "2026-12-05",
  "description": "Sweet and clean. Good with washed coffees.",
  "brewer": "v60-02",
  "dose": 15,
  "water": 250,
  "temp": 94,
  "grind": { "um": 650, "grinder": "motto80", "rpm": 1000 },
  "end": { "mode": "lift_or_tap", "target": 180 },
  "steps": [
    { "k": "pour", "bloom": true, "at": 0, "dur": 10, "to": 50, "text": "Wet everything" },
    { "k": "pour", "at": 45, "dur": 20, "to": 250, "text": "Gentle spirals" },
    { "k": "swirl", "at": 70, "dur": 5 }
  ]
}
```

Every recipe:

| Key | Rule |
|---|---|
| `schema` | `1` |
| `id` | 3 to 31 of `a-z`, `0-9` and single hyphens. Never changes; a new id is a new recipe. The 13 built-in ids and `index`, `submit`, `share`, `new`, `community`, `recipes` are reserved. |
| `version` | `1` for a new recipe, then exactly one more on every change |
| `type` | `espresso`, `pour-over` or `immersion` |
| `name` | 1 to 47 bytes (espresso: 39) |
| `author` | 1 to 39 bytes: whose method it is |
| `submittedBy`, `submittedById` | Your GitHub login and numeric user id (`https://api.github.com/users/<login>` shows it). The form fills these in. |
| `licence` | `CC0-1.0` |
| `added` | `YYYY-MM-DD` |
| `description` | optional, up to 200 bytes |
| `sourceUrl` | optional `https://` address, up to 200 bytes, website only |

Limits are in **bytes** of UTF-8: an accented letter such as `é` counts as 2.
Text may use what the panel's fonts draw: ASCII, Latin-1 and Latin Extended-A
letters, and `– ’ “ ” … › → − Δ`. These are refused: `@`, backticks, `|`, `<`,
`>`, `{`, `}`, `\`, links and web addresses, leading or trailing spaces, and
repeated spaces.

Pour-over and immersion:

| Key | Rule |
|---|---|
| `brewer` | starts with `v60`, `chemex`, `kalita`, `origami`, `april`, `stagg`, `melitta` (pour-over) or `aeropress`, `french`, `clever` (immersion), optionally followed by `-model` parts, for example `v60-02`, `french-press` |
| `dose` | 5 to 60 g |
| `water` | brew water, more than the dose, at most 1500 g; **without** any bypass water |
| `bypass` | optional water added after brewing, g; needs exactly one `bypass` step |
| `temp` | 70 to 100 °C |
| `grind` | optional `{ "um": 100-2000, "grinder": "motto80", "rpm": 500-1500, "feedingRpm": 10-65 }`. `um` is required when `grind` is given. Speeds need a `grinder`, and a panel only uses them when it has the same grinder. Presets are refused: they differ on every grinder. |
| `end` | `{ "mode": "lift" \| "lift_or_tap" \| "remove" \| "after_last_step", "target": 1-3600 s }`. `target` is required except with `after_last_step`. Optional `min` and `max` together (min ≤ target ≤ max); without them the panel allows ±10 s (±15 s above 4 minutes). |
| `steps` | 1 to 12 steps |

A step is `{ "k": kind, "at": start s, "dur": seconds, "to": grams, "text": "…" }`:

- `k`: `pour`, `bloom`, `wait`, `swirl`, `stir`, `steep`, `press`, `remove`,
  `bypass`, `plunger_in`, `cap`, `skim`, `settle`, `flip`, `cool`. A bloom is
  either `"k": "bloom"` or `"k": "pour", "bloom": true`.
- `at`: optional whole seconds; never earlier than the step above. Without it,
  the step starts when the previous one ends.
- `dur`: optional whole seconds.
- `to`: the **scale reading** after a `pour` or bloom, required on those steps.
  Pours never go back down, and the last one must reach `water` (+ `bypass`)
  within 0.5 g. On a `bypass` step, leave `to` out or give the bypass grams.
  Other steps have no `to`.
- `text`: optional, 1 to 63 bytes. Without it the panel shows the step's name.
- `advance`: optional `auto`, `on_time`, `on_event` or `manual`.

Espresso:

| Key | Rule |
|---|---|
| `dose` | 5 to 30 g |
| `yield` | the drink's weight, at least the dose, at most 200 g |
| `seconds` | 0 (no time target) or 15 to 60 |
| `toleranceSeconds` | optional, 0 to 10 (default 2) |
| `temp` | optional 85 to 98 °C; leave it out to use the machine profile's own temperature |
| `profile` | optional machine profile **name**, up to 39 bytes. A panel without a profile of that name uses its current one. |
| `grind` | optional `{ "grinder": "motto80", "gapUm": 1-999, "rpm": 500-1500, "feedingRpm": 10-65 }`; `gapUm` is the collar number, set by hand |

Unknown keys are refused, and so are keys that only make sense on one panel or
one machine: `method`, `variant`, `tuner`, `preset`, `profileId`, `basketV1`,
`coffeeId`, `lastCoffeeId`, `stopGrams`, `zeroWaterTarget` and the built-in
catalogue's display keys (`style`, `ag`, `switch`, `milestones`, `earliest`,
`count`, `cups`, `family`, `tempByRoast`, `beverageTarget`, `tds`,
`inverted`).

Whole-number fields must be written without a decimal point (`45`, not
`45.0`): the panel's JSON reader would otherwise ignore them.

## Checking your recipe

```bash
node community/tools/validate.mjs community/recipes/pour-over/v60-morning.json
```

The checker applies the community rules, then decodes the recipe exactly as
the panel does and applies the panel's own limits. It never runs anything from
your files.

## Likes

Every published recipe gets one issue titled *Rate: …*, written by the bot. A
thumbs-up reaction on it is a like; one per GitHub account. Likes belong to
the person's recipe, not to its id: if a recipe is removed and someone later
shares a different recipe under the same id, it starts with a new issue and
no likes. Likes are counted
once a day and shown on the website and the panel. Comments with tips are
welcome. Please do not open rating issues yourself: only the bot's count.

## Problems and removal

Use **Report a problem** on a recipe's page, or the
[Report a recipe](https://github.com/OpenSurface/Sipquel.com/issues/new?template=report-recipe.yml)
form. A maintainer removes a recipe with a pull request; its rating issue is
closed and it leaves the library at the next deploy. Copies already saved on
panels belong to their owners and are never changed or deleted remotely.

## For maintainers

### One-time setup

The workflows rely on these repository settings. Without them, submissions
silently do nothing or fail half-way.

1. **Who opens the intake's pull requests.** One of these two:
   - *The Sipquel publisher App (preferred).* Install the App on this
     repository with Contents and Pull requests read and write, then add two
     repository secrets (Settings > Secrets and variables > Actions):
     `SIPQUEL_PUBLISHER_APP_ID` (the App's numeric ID) and
     `SIPQUEL_PUBLISHER_KEY` (one of its private keys, the whole `.pem`).
     `recipe-intake.yml` then pushes the branch and opens the pull request as
     `sipquel-publisher[bot]`, so the pull request's own checks run; comments,
     labels and the `recipe-gate` status still come from `github-actions[bot]`.
     The validator treats both accounts as the intake bot.
   - *The workflow's own token.* Settings > Actions > General > Workflow
     permissions: tick *Allow GitHub Actions to create and approve pull
     requests*. A pull request opened this way starts no workflows, so its
     `recipe-gate` status is the one the intake posts itself.

   With neither, the intake pushes the branch, gets 403 when it opens the pull
   request, comments on the issue that the recipe passed but the pull request
   could not be opened, and fails with a message that names both fixes. A run
   without the two secrets also shows a warning saying it fell back to the
   workflow token.
2. **Labels** (Issues > Labels), with these exact names:
   `recipe-submission` (the submit form adds it; `recipe-intake.yml` runs only
   on issues that carry it, and an issue form silently skips a label that
   does not exist), `recipe-refresh`, `recipe-rating`, `recipe-edit`,
   `needs-changes` and `recipe-report`.
3. **Ruleset on `main`:** require a pull request; require the status
   **`recipe-gate`**; require review from Code Owners; dismiss stale approvals
   and require approval of the most recent push; require branches to be up to
   date before merging (the check that an id is unique across the three
   folders is only sound against the current `main`). Put the repository
   admin, and whatever identity publishes firmware and the site by pushing to
   `main`, on the bypass list, and test a publish push before enabling it.
4. **`.github/CODEOWNERS`:** confirm the maintainer login (it is marked
   `CONFIRM`), so Code Owner review actually applies to `.github/`,
   `community/tools/` and `community/schema/`.
5. Keep *Require approval for first-time contributors* on for fork pull
   requests, and keep Issues enabled.

### Day to day

- The required check on `main` is the **`recipe-gate`** commit status. It is
  posted by `recipe-gate.yml` (a `workflow_run` workflow that always runs from
  `main`) for normal pull requests, and by `recipe-intake.yml` for the bot's own
  pull requests. The `Recipe validate / validate` check is informative: a pull
  request can edit that workflow, so never treat it alone as proof. The gate
  only judges pull requests into `main`; a pull request into any other branch
  gets no `recipe-gate` status. Ticking the CC0 box in a pull request
  description re-runs both checks.
- A pull request that touches `.github/`, `community/tools/` or
  `community/schema/` needs a Code Owner's review; the gate also fails such a
  change from a non-maintainer.
- Issue edits after the bot has opened a pull request are not applied, so you
  always review what you approve. To apply the latest edit, add the label
  `recipe-refresh` to the issue. The bot's comment shows the commit it made.
- After changing a rule in `validate.mjs`, run
  `node community/tools/test/make-vectors.mjs` and re-run the firmware's
  parity test with the new `vectors.json`. Never tighten a rule that published
  recipes rely on without a plan for the recipes already saved on panels.

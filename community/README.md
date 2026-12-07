# Community recipes

Recipes shared by Sipquel owners, one JSON file each, published at
[sipquel.com/recipes](https://sipquel.com/recipes/) and, from the next
firmware release, downloadable on the panel under **Recipes > Community**.

| Path | What |
|---|---|
| `recipes/espresso/`, `recipes/pour-over/`, `recipes/immersion/` | The recipes, `<id>.json`, CC0 1.0 ([LICENSE](LICENSE)) |
| `schema/recipe-v1.schema.json` | JSON Schema for editors (also served at `/community/v1/recipe.schema.json`) |
| `tools/validate.mjs` | The one gate: format, the panel's own decode and limits, community limits |
| `tools/issue-to-recipe.mjs`, `tools/intake.mjs` | The "Submit a recipe" issue form to pull request bot |
| `tools/build-index.mjs`, `tools/catalog.mjs` | Writes `/community/v1/` at build time |
| `tools/ratings.mjs`, `tools/publish.mjs` | Likes: one rating issue per recipe, thumbs-up reactions counted daily |
| `tools/gate.mjs` | Posts the `recipe-gate` status on pull requests |
| `tools/test/` | `node --test "community/tools/test/*.test.mjs"`; `vectors.json` is shared with the firmware parity test |

How to contribute, the format and the rules: [CONTRIBUTING-RECIPES.md](../CONTRIBUTING-RECIPES.md).

All tools are plain Node (22 or newer) with no dependencies:

```bash
node community/tools/validate.mjs                 # check every recipe
node community/tools/validate.mjs path/to/x.json  # check some files
node community/tools/build-index.mjs              # write docs/public/community/v1/
node --test "community/tools/test/*.test.mjs"     # the tests
node community/tools/test/make-vectors.mjs        # regenerate vectors.json after a rule change
```

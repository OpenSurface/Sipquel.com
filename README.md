# sipquel.com

The public website for **Sipquel**, firmware for the GUITION 7-inch ESP32-P4 panel that reads a scale, grinder and espresso machine live, writes recipe targets to them and keeps a journal.

The site is built with [VitePress](https://vitepress.dev) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. It is served at **https://sipquel.com** (see `docs/public/CNAME`).

## Work on it locally

```bash
npm install
npm run docs:dev      # http://localhost:5173
npm run docs:build    # output in docs/.vitepress/dist
npm run recipes:check # validate every community recipe
npm run recipes:test  # community tool tests
```

## Where things are

| Path | What |
|---|---|
| `docs/index.md` | The home page; it renders `theme/Home.vue` |
| `docs/guide/` | The guide pages |
| `docs/.vitepress/config.mts` | Navigation, sidebar, share card and meta tags |
| `docs/.vitepress/theme/site.ts` | **`BETA_URL`**: the Discord invite every beta button opens |
| `docs/.vitepress/theme/custom.css` | The Sipquel dashboard look: light canvas, white cards, one blue accent (shared with the panel and sipquel.local) |
| `docs/install.md`, `theme/Installer.vue` | The browser installer for a new panel (ESP Web Tools, pinned) |
| `docs/public/firmware/p4_7inch/` | Signed over-the-air images and `manifest.json`; `web/` holds the installer manifest, regenerated per release (see `web/README.md`) |
| `docs/public/screens/` | Captures of development firmware planned for the next release, rendered by the firmware's own code with sample data (1024 × 600, WebP and AVIF) |
| `docs/public/` | Images, logo, favicon, share card, CNAME |
| `community/` | The community recipe library, its tools and tests ([community/README.md](community/README.md)) |
| `docs/recipes/` | The recipe gallery (`/recipes/`) and one page per recipe |
| `CONTRIBUTING-RECIPES.md` | How to share a recipe |

The Sipquel firmware itself lives in a separate, private repository.

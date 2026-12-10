import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
// The beta link lives in theme/site.ts, shared with the pages.
import { betaLink } from './theme/site.ts'
import { readRelease } from './release.mjs'
import { REVISIONS } from './theme/screens.mjs'
import { PUBLIC_DIR, STATIC_PAGES, assetHashes, versionAssets, versioned, versionedManifest, versionedStatic } from './assets.mjs'

const SITE = 'https://sipquel.com'
// The browser installer exists once the release step has written the files
// of at least one revision's firmware (theme/screens.mjs); the landing and FAQ
// read this flag (theme/site.ts INSTALLER). The release notes follow Rev 2's
// folder (p4_7inch_rev2 from 0.0.481); all revisions are always published at
// one version, and the legacy OTA manifest (folder p4_7inch) repeats Rev 2's.
const FIRMWARE = new URL('../public/firmware/p4_7inch_rev2/', import.meta.url)
const HAS_INSTALLER = REVISIONS.some((s: { board: string }) =>
  existsSync(fileURLToPath(new URL(`../public/firmware/${s.board}/web/manifest.json`, import.meta.url))))
// The published release against the firmware the screens show (release.mjs):
// the pages drop their "next release" notes once it is out.
const RELEASE = readRelease(FIRMWARE)
// Each image's content hash (assets.mjs): every reference to a capture, a
// brand mark, the share card or an icon carries ?v=<hash>, so a changed file
// loads fresh despite the host's four-hour cache.
const ASSETS = assetHashes()
const v = (path: string) => versioned(path, ASSETS)
const TITLE = 'Sipquel: touch-panel firmware for your espresso machine, grinder and scale'
const DESCRIPTION =
  'Sipquel is firmware for the GUITION 7-inch ESP32-P4 touch panel. It reads a Gaggiuino, a BOOKOO Motto80 and a BOOKOO Themis scale live, writes recipe targets to the machine and grinder, and saves each shot to a journal.'

export default defineConfig({
  title: 'Sipquel',
  description: DESCRIPTION,
  lang: 'en',
  // Served from the custom domain root (docs/public/CNAME = sipquel.com).
  base: '/',
  cleanUrls: true,
  // Notes beside static files (e.g. firmware/p4_7inch_rev2/web/README.md) are not pages.
  srcExclude: ['public/**'],
  lastUpdated: false,
  // The light dashboard look is the only theme; there is no dark toggle.
  appearance: false,

  // ESP Web Tools renders <esp-web-install-button>, a custom element.
  vue: { template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('esp-') } } },
  vite: {
    define: { __SQ_INSTALLER__: JSON.stringify(HAS_INSTALLER), __SQ_RELEASE__: JSON.stringify(RELEASE), __SQ_ASSETS__: JSON.stringify(ASSETS) },
    plugins: [versionAssets(ASSETS)],
  },
  // The manifest and the static pages (the recipe studio) are copied from
  // docs/public as written; their icon and image references get their
  // versions here, matching the hashes the rest of the site uses.
  buildEnd(site) {
    writeFileSync(join(site.outDir, 'site.webmanifest'), versionedManifest(PUBLIC_DIR, ASSETS))
    for (const rel of STATIC_PAGES) writeFileSync(join(site.outDir, ...rel.split('/')), versionedStatic(PUBLIC_DIR, rel, ASSETS))
  },

  head: [
    // Lets the landing hold back the hero panel's floor shadow until the
    // script has placed it (no layout shift); without scripts it simply shows.
    ['script', {}, "document.documentElement.classList.add('sq-js');var p=location.pathname;if(['/','/index.html','/index'].indexOf(p)>=0||/^\\/recipes(\\/|$)/.test(p))document.documentElement.classList.add('sq-nav-dark');if(/^\\/recipes\\/?(index(\\.html)?)?$/.test(p)&&/^#\\/(espresso|immersion)/.test(location.hash))document.documentElement.classList.add('rx-wait')"],
    ['link', { rel: 'icon', href: v('/favicon.ico'), sizes: '48x48' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: v('/favicon.svg') }],
    ['link', { rel: 'apple-touch-icon', href: v('/apple-touch-icon.png') }],
    ['link', { rel: 'manifest', href: v('/site.webmanifest') }],
    ['meta', { name: 'theme-color', content: '#f6f6f7' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Sipquel' }],
    ['meta', { property: 'og:url', content: SITE + '/' }],
    ['meta', { property: 'og:title', content: TITLE }],
    ['meta', { property: 'og:description', content: DESCRIPTION }],
    ['meta', { property: 'og:image', content: SITE + v('/og-card.png') }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Sipquel’s live shot screen on the 7-inch panel: 11.5 g of a 36.0 g stop, first drip 7.3 s, on pace, with the extraction chart.' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: TITLE }],
    ['meta', { name: 'twitter:description', content: DESCRIPTION }],
    ['meta', { name: 'twitter:image', content: SITE + v('/og-card.png') }],
  ],

  // Preload the Hanken Grotesk faces the first screen is set in (light
  // numerals 300, text 400, navigation 500, headline 600) so the hero paints
  // in its own type and nothing reflows when they arrive, and the hero's
  // capture, which is the largest paint. The default Inter face is not shipped.
  transformHead({ assets, pageData }) {
    const fonts = assets
      .filter((a) => /hanken-grotesk-latin-(300|400|500|600)-normal\.[\w-]+\.woff2$/.test(a))
      .map((href) => ['link', { rel: 'preload', href, as: 'font', type: 'font/woff2', crossorigin: '' }])
    // Every page preloads its type, so text is set in it from the first paint.
    if (pageData.relativePath !== 'index.md') return fonts as any
    return [
      // The hero opens on the Night shot as it starts (Shot complete with reduced
      // motion): it is the largest paint.
      ['link', { rel: 'preload', as: 'image', href: v('/screens/shot-start-night.webp'), type: 'image/webp', fetchpriority: 'high', media: '(prefers-reduced-motion: no-preference)' }],
      ['link', { rel: 'preload', as: 'image', href: v('/screens/shot-done-night.webp'), type: 'image/webp', fetchpriority: 'high', media: '(prefers-reduced-motion: reduce)' }],
      ...assets
        .filter((a) => /hanken-grotesk-latin-(300|400|500|600)-normal\.[\w-]+\.woff2$/.test(a))
        .map((href) => ['link', { rel: 'preload', href, as: 'font', type: 'font/woff2', crossorigin: '' }]),
    ]
  },

  themeConfig: {
    // The approved Sipquel mark, then the lowercase wordmark.
    logo: { src: v('/brand/sipquel-mark.svg'), alt: '' },
    siteTitle: 'sipquel',

    nav: [
      { text: 'Features', link: '/#features' },
      { text: 'Devices', link: '/guide/devices' },
      { text: 'Recipes', link: '/recipes/', activeMatch: '^/recipes/' },
      // The recipe studio is a static page (docs/public/studio/), not a VitePress
      // route: target _self makes the router load it instead of looking for a page.
      { text: 'Studio', link: '/studio/', target: '_self' },
      { text: 'Guide', link: '/guide/what-is-sipquel', activeMatch: '^/guide/(what-is|how-it|hardware|sd-card|beta|faq)' },
      { text: 'Install', link: '/install' },
      { text: 'Join the beta<span class="sq-sr"> (opens in a new tab)</span>', link: betaLink(), target: '_blank', rel: 'noopener' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Sipquel',
          items: [
            { text: 'What it is', link: '/guide/what-is-sipquel' },
            { text: 'How it works', link: '/guide/how-it-works' },
            { text: 'Supported devices', link: '/guide/devices' },
            { text: 'Hardware', link: '/guide/hardware' },
            { text: 'microSD card', link: '/guide/sd-card' },
            { text: 'Install', link: '/install' },
          ],
        },
        {
          text: 'Beta',
          items: [
            { text: 'Join the beta', link: '/guide/beta' },
            { text: 'FAQ', link: '/guide/faq' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/OpenSurface', ariaLabel: 'OpenSurface on GitHub' },
    ],
    search: { provider: 'local' },
    notFound: {
      title: 'Page not found',
      quote: 'The link may be old, or the page moved when the site was rebuilt. Start from Home.',
      linkText: 'Back to Home',
      linkLabel: 'Go to the Sipquel home page',
    },
    outline: { level: [2, 3] },

  },
})

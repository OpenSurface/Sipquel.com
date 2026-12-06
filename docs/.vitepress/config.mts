import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
// The beta link lives in theme/site.ts, shared with the pages.
import { betaLink, BETA_URL, KOFI_URL } from './theme/site.ts'

const SITE = 'https://sipquel.com'
// The browser installer exists only once the release step has written its
// files; the landing and FAQ read this flag (theme/site.ts INSTALLER).
const HAS_INSTALLER = existsSync(fileURLToPath(new URL('../public/firmware/p4_7inch/web/manifest.json', import.meta.url)))
const TITLE = 'Sipquel — from bag to cup without thinking'
const DESCRIPTION =
  'Sipquel is a 7-inch touchscreen for your coffee bar. Pick a recipe and it sets up your espresso machine and grinder for it, follows every shot live and keeps a journal you never have to write.'

export default defineConfig({
  title: 'Sipquel',
  description: DESCRIPTION,
  lang: 'en',
  // Served from the custom domain root (docs/public/CNAME = sipquel.com).
  base: '/',
  cleanUrls: true,
  // Notes beside static files (e.g. firmware/p4_7inch/web/README.md) are not pages.
  srcExclude: ['public/**'],
  lastUpdated: true,
  // The light dashboard look is the only theme; there is no dark toggle.
  appearance: false,

  // ESP Web Tools renders <esp-web-install-button>, a custom element.
  vue: { template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('esp-') } } },
  vite: { define: { __SQ_INSTALLER__: JSON.stringify(HAS_INSTALLER) } },

  head: [
    // Lets the landing hold back the hero panel's floor shadow until the
    // script has placed it (no layout shift); without scripts it simply shows.
    ['script', {}, "document.documentElement.classList.add('sq-js')"],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#f6f6f7' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Sipquel' }],
    ['meta', { property: 'og:url', content: SITE + '/' }],
    ['meta', { property: 'og:title', content: TITLE }],
    ['meta', { property: 'og:description', content: DESCRIPTION }],
    ['meta', { property: 'og:image', content: SITE + '/og-card.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'The Sipquel 7-inch panel on Home: Kenya Gatomboya AA at its peak, the house espresso at 18.0 g in and 36.0 g out in 30 s, the scale, grinder and machine connected, and Start brew.' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: TITLE }],
    ['meta', { name: 'twitter:description', content: DESCRIPTION }],
    ['meta', { name: 'twitter:image', content: SITE + '/og-card.png' }],
  ],

  // Preload the Hanken Grotesk faces the first screen is set in (light
  // numerals 300, text 400, navigation 500, headline 600) so the hero paints
  // in its own type and nothing reflows when they arrive. The default Inter
  // face is not shipped.
  transformHead({ assets, pageData }) {
    if (pageData.relativePath !== 'index.md') return
    return assets
      .filter((a) => /hanken-grotesk-latin-(300|400|500|600)-normal\.[\w-]+\.woff2$/.test(a))
      .map((href) => ['link', { rel: 'preload', href, as: 'font', type: 'font/woff2', crossorigin: '' }])
  },

  themeConfig: {
    // The approved cup-and-steam mark, then the lowercase wordmark.
    logo: { src: '/brand/sipquel-mark.svg', alt: '' },
    siteTitle: 'sipquel',

    nav: [
      { text: 'Features', link: '/#features' },
      { text: 'Guide', link: '/guide/what-is-sipquel', activeMatch: '^/guide/(what-is|how-it|hardware)' },
      { text: 'Devices', link: '/guide/devices' },
      { text: 'Recipes', link: '/recipes/', activeMatch: '^/recipes/' },
      { text: 'FAQ', link: '/guide/faq' },
      { text: 'Install', link: '/install' },
      { text: 'Support on Ko-fi<span class="sq-sr"> (opens in a new tab)</span>', link: KOFI_URL, target: '_blank', rel: 'noopener' },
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
      { icon: 'discord', link: BETA_URL, ariaLabel: 'Sipquel on Discord' },
      { icon: 'github', link: 'https://github.com/OpenSurface', ariaLabel: 'OpenSurface on GitHub' },
    ],
    search: { provider: 'local' },
    notFound: {
      title: 'This page is not on the bench',
      quote: 'The link may be old, or the page moved when the site was rebuilt. Everything is still here from Home.',
      linkText: 'Back to Home',
      linkLabel: 'Go to the Sipquel home page',
    },
    outline: { level: [2, 3] },

    footer: {
      message: `Dose. Grind. Brew. Remember. · <a href="${KOFI_URL}" target="_blank" rel="noopener">Support Sipquel on Ko-fi<span class="sq-sr"> (opens in a new tab)</span></a>`,
      copyright: `© ${new Date().getFullYear()} Sipquel`,
    },
  },
})

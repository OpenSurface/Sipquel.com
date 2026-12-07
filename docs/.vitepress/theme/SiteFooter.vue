<script setup lang="ts">
import { BETA_URL, GITHUB_URL, KOFI_URL, RELEASE, RELEASED } from './site'
// One footer for every page (the landing, the guide, recipes, install and
// 404), placed by the theme's layout-bottom slot.
const year = new Date().getFullYear()
</script>

<template>
  <footer class="sq-foot">
    <div class="sq-foot-in">
      <a class="sq-foot-brand" href="/" aria-label="Sipquel home">
        <img src="/brand/sipquel-mark.svg" width="34" height="34" alt="">
        <b>sipquel</b>
      </a>
      <nav class="sq-foot-cols" aria-label="Footer">
        <div>
          <p class="sq-foot-h">Product</p>
          <a href="/#features">Features</a>
          <a href="/guide/how-it-works">How it works</a>
          <a href="/guide/devices">Devices</a>
          <a href="/guide/hardware">Hardware</a>
        </div>
        <div>
          <p class="sq-foot-h">Get started</p>
          <a href="/install">Install</a>
          <a href="/guide/beta">Join the beta</a>
          <a href="/recipes/">Community recipes</a>
          <a href="/guide/faq">FAQ</a>
        </div>
        <div>
          <p class="sq-foot-h">Community</p>
          <a :href="BETA_URL" target="_blank" rel="noopener">Discord<span class="sq-sr"> (opens in a new tab)</span></a>
          <a :href="GITHUB_URL" target="_blank" rel="noopener">GitHub<span class="sq-sr"> (opens in a new tab)</span></a>
          <a class="sq-foot-kofi" :href="KOFI_URL" target="_blank" rel="noopener">Ko-fi<span class="sq-sr"> (opens in a new tab)</span></a>
        </div>
      </nav>
    </div>
    <div class="sq-foot-in sq-foot-low">
      <p>© {{ year }} Sipquel</p>
      <p v-if="RELEASED">Screens on this site are captures of Sipquel {{ RELEASE.shows }}, rendered by the firmware’s own code with sample data.</p>
      <p v-else>Screens on this site are captures of {{ RELEASE.shows }}, development firmware planned for the next release, rendered by its own code with sample data.<template v-if="RELEASE.label"> The current over-the-air release is {{ RELEASE.label }}.</template></p>
    </div>
  </footer>
</template>

<style>
.sq-foot { position: relative; margin-top: 120px; padding: 56px 0 36px; border-top: 1px solid var(--sq-line); background: var(--sq-surface); font-family: var(--sq-font); }
.sq-foot-in { --fp: clamp(20px, 5vw, 56px); max-width: 1200px; margin: 0 auto; padding: 0 var(--fp); display: flex; align-items: flex-start; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.sq-foot-brand { display: inline-flex; gap: 12px; align-items: center; text-decoration: none; color: var(--sq-ink); }
.sq-foot-brand img { border-radius: 10px; }
.sq-foot-brand b { font-size: 20px; font-weight: 600; letter-spacing: -.02em; }
.sq-foot-cols { display: flex; gap: clamp(32px, 7vw, 96px); flex-wrap: wrap; }
.sq-foot-cols .sq-foot-h { margin: 0 0 12px; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--sq-ink-3); }
.sq-foot-cols a { display: block; padding: 5px 0; font-size: 15px; color: var(--sq-ink-2); text-decoration: none; }
.sq-foot-cols a:hover { color: var(--sq-ink); }
.sq-foot-kofi::before { content: "♥"; content: "♥" / ""; margin-right: 7px; color: #e8534f; }
.sq-foot-low { margin-top: 44px; padding-top: 22px; background: linear-gradient(var(--sq-line), var(--sq-line)) center top / calc(100% - 2 * var(--fp)) 1px no-repeat; font-size: 13.5px; color: var(--sq-ink-4); gap: 8px 32px; }
.sq-foot-low p { margin: 0; }
/* Doc pages: closer to the page, and on guide pages, whose sidebar is fixed
   on the left, the footer lines up with the text column right of it. */
.Layout:has(.VPDoc) .sq-foot { margin-top: 48px; }
/* The landing ends on its dark stage, so its footer is dark too. */
.Layout:has(.sqh) .sq-foot { margin-top: 0; border-top: 1px solid rgba(255, 255, 255, .08); background: #0b0c0f; }
.Layout:has(.sqh) :is(.sq-foot-brand, .sq-foot-cols a:hover) { color: #fff; }
.Layout:has(.sqh) .sq-foot-cols a { color: #a9adb6; }
.Layout:has(.sqh) .sq-foot-cols .sq-foot-h, .Layout:has(.sqh) .sq-foot-low { color: #7f838c; }
.Layout:has(.sqh) .sq-foot-low { background-image: linear-gradient(rgba(255, 255, 255, .08), rgba(255, 255, 255, .08)); }
@media (min-width: 960px) {
  .Layout:has(.VPSidebar) .sq-foot { padding-left: var(--vp-sidebar-width); }
  .Layout:has(.VPSidebar) .sq-foot-in { --fp: 48px; max-width: 992px; }
}
@media (min-width: 1440px) {
  .Layout:has(.VPSidebar) .sq-foot { padding-left: calc((100vw - var(--vp-layout-max-width)) / 2 + var(--vp-sidebar-width)); }
}
</style>

// The /studio page around the recipe studio module, and the home page's live
// espresso replay: what the 0.0.484 review found wrong and now must hold.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (rel) => readFileSync(new URL(`../../../${rel}`, import.meta.url), 'utf8')
const html = read('docs/public/studio/index.html')
const css = read('docs/public/studio/studio-page.css')
const js = read('docs/public/studio/studio-page.js')

test('/studio says it writes pour-over and immersion recipes', () => {
  assert.match(html, /<meta name="description" content="Write a pour-over or immersion recipe /)
  assert.match(read('docs/guide/how-it-works.md'), /Pour-over and immersion recipes open in the recipe studio/)
})

test('/studio sits on the home page night canvas and carries the site header GitHub link', () => {
  // The night stage of the home page and its dark nav (#0b0c0f), not the module's tint.
  assert.match(read('docs/.vitepress/theme/custom.css'), /html\.sq-nav-dark \{ --vp-nav-bg-color: #0b0c0f;/)
  assert.match(css, /\bbody\{margin:0;background:#0b0c0f;/)
  assert.match(html, /<a class="gh" href="https:\/\/github\.com\/OpenSurface"[^>]*aria-label="OpenSurface on GitHub[^"]*"><svg /)
})

test('/studio puts the phone links behind a menu button that opens them as a list', () => {
  assert.match(html, /<button class="menu" type="button" aria-expanded="false" aria-controls="sq-nav" aria-label="Menu">/)
  assert.match(html, /<nav class="nav" id="sq-nav" aria-label="Site">/)
  const phone = css.slice(css.indexOf('@media (max-width:900px)'))
  assert.match(phone, /\.nav\{display:none;position:absolute;top:100%/)
  assert.match(phone, /\.top\[data-open\] \.nav\{display:flex\}/)
  assert.match(js, /menu\.setAttribute\('aria-expanded', String\(open\)\)/)
  assert.match(js, /e\.key === 'Escape'/)
})

test('the home replay draws no best-shot line while brewing and names the stop beside its tick', () => {
  const shot = read('docs/.vitepress/theme/shot.ts')
  assert.doesNotMatch(shot, /bestLine|const best = line\(|best\.setAttribute/)
  // The firmware's 10 px tick at the plot's right edge, the name ending 4 px
  // left of it and sitting above it (src/ui/ui_chart.cpp STOP_TICK, stop_label_area).
  assert.match(shot, /const tickX = Math\.round\(px\(40\)\) - 9\r?\n\s*el\(g, 'rect', \{ x: tickX, y: stopY - 1, width: 10, height: 2, fill: C\.stop \}\)/)
  assert.match(shot, /tx\(\{ x: tickX - 4, y: stopY - 6, size: 15, anchor: 'end', [^}]*text: `Stop \$\{f1\(SHOT\.target\)\} g` \}\)/)
  const home = read('docs/.vitepress/theme/Home.vue')
  assert.doesNotMatch(home, /best shot ahead/)
  assert.match(home, /no best-shot line while it brews/)
})

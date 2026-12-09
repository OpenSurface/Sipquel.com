// The /studio page around the recipe studio module: what the 0.0.484 review
// found wrong and now must hold.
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

test('/studio sits on the site canvas and carries the site header GitHub link', () => {
  // The site's background (--sq-bg in the VitePress theme), not the module's tint.
  assert.match(read('docs/.vitepress/theme/custom.css'), /--sq-bg: #f6f6f7;/)
  assert.match(css, /\bbody\{margin:0;background:#f6f6f7;/)
  assert.match(html, /<a class="gh" href="https:\/\/github\.com\/OpenSurface"[^>]*aria-label="OpenSurface on GitHub[^"]*"><svg /)
})

test('/studio fades the phone link row while more links lie beyond it', () => {
  const phone = css.slice(css.indexOf('@media (max-width:900px)'))
  assert.match(phone, /\.nav\{-webkit-mask-image:linear-gradient\(90deg,#000 calc\(100% - 32px\),transparent\);mask-image:/)
  assert.match(phone, /\.nav\[data-end\]\{-webkit-mask-image:none;mask-image:none\}/)
  assert.match(js, /toggleAttribute\('data-end', nav\.scrollLeft \+ nav\.clientWidth >= nav\.scrollWidth - 2\)/)
  assert.match(js, /addEventListener\('scroll', edge/)
})

// The live shot screen, replayed. The panel's own capture of a shot in
// progress (screens/shot-live.webp) is the frame: header, dock, legend, axes
// and labels are pixels the firmware drew. Every value the firmware updates
// while a shot runs was blanked out of that capture and is drawn here, in the
// same 1024 x 600 coordinates.
//
// Nothing here is a free-hand curve. The samples are the ones the capture
// fixture fed the firmware for the website shot (tools/shell_fixture/
// marketing_workflow.h: mk_shot_sample, mk_weight_at, mk_curve), one every
// 250 ms, and every number follows the firmware's own rules
// (src/espresso/ui_espresso_live.cpp, include/espresso/sipquel_espresso_live.h,
// include/journal/sipquel_journal_curve.h, include/ui/sipquel_curve_series.h):
// first drip, the 3-second projection, the pacer, "Best here" from the best
// rated shot's curve, the pace pill and its warning. The result was compared
// with the firmware's own frames of the same shot every 1.5 s.
// The replay steps once per fixture sample, every 250 ms. On the panel a
// shot redraws as each machine reading arrives, which is no faster than that.

export const SHOT = { drip: 7.3, end: 29.5, dose: 18, target: 36, plan: 30, tol: 2 }
const TICK = 0.25
const PILL_R = 984

// ------------------------------------------------------------ the samples
const weightAt = (t: number) => (t < 6.5 ? 0 : 36.2 * Math.pow((t - 6.5) / (29.6 - 6.5), 1.15))
const barAt = (t: number) => (t < 4 ? 1.5 + t * 0.5 : t < 7 ? 3.5 + (t - 4) * 1.8 : t < 21 ? 9 : 9 - ((t - 21) / 9) * 2.5)
const pumpAt = (t: number) => (t < 4 ? 4 - t * 0.6 : t < 8 ? 1.6 : 2 + (t - 8) * 0.02)
const tempAt = (t: number) => 93 - (t < 5 ? t * 0.2 : 1)
const targetBarAt = (t: number) => (t < 7 ? 3 : 9)

type Pt = { tds: number; p: number; f: number; w: number; c: number; tp: number }
const pt = (t: number, w: number, p: number, f: number, c: number, tp: number): Pt =>
  ({ tds: Math.round(t * 10), w: Math.round(w * 10), p: Math.round(p * 100), f: Math.round(f * 100), c: Math.round(c * 10), tp: Math.round(tp * 100) })

// This shot: a sample every 250 ms from 0 to 29.5 s.
const N = Math.round(SHOT.end / TICK) + 1
const LIVE: Pt[] = []
for (let k = 0; k < N; k++) { const t = k * TICK; LIVE.push(pt(t, weightAt(t), barAt(t), pumpAt(t), tempAt(t), targetBarAt(t))) }

// The best rated earlier shot of this coffee (five stars, 29.8 s, 36.2 g),
// saved as a curve with a point every 0.5 s: its weight is "Best here" and its
// pressure is the dotted Best pressure line.
const BEST: Pt[] = (() => {
  const s = 29.8, y = 36.2, fd = 6.5, out: Pt[] = []
  for (let t = 0; t <= s + 0.01; t += 0.5) {
    const bar = t < 4 ? 1.5 + t * 0.5 : t < 7 ? 3.5 + (t - 4) * 1.8 : t < s * 0.7 ? 9 : 9 - ((t - s * 0.7) / (s * 0.3)) * 2.5
    const flow = t < 4 ? 4 - t * 0.6 : t < 8 ? 1.6 : 2 + (t - 8) * 0.02
    out.push(pt(t, t < fd ? 0 : y * Math.pow((t - fd) / (s - fd), 1.15), bar, flow, 93 - (t < 5 ? Math.trunc(t * 2) / 10 : 1), t < 7 ? 3 : 9))
  }
  return out
})()

// sipquel_curve_sample_at with its shape-preserving segment.
const tangent = (b: number, a: number, hb: number, ha: number) => {
  if (b * a <= 0) return 0
  const w1 = 2 * ha + hb, w2 = ha + 2 * hb
  return (w1 + w2) / (w1 / b + w2 / a)
}
function sampleAt(pts: Pt[], seconds: number, ch: 'w' | 'p'): number {
  const div = ch === 'w' ? 10 : 100
  const v = (i: number) => pts[i][ch] / div
  const at = seconds * 10
  for (let i = 0; i < pts.length; i++) {
    const next = pts[i].tds
    if (Math.abs(next - at) < 0.001 || (i === pts.length - 1 && at > next)) return v(i)
    if (at < next) {
      if (!i) return NaN
      const lo = pts[i - 1].tds, u = (at - lo) / (next - lo), h = next - lo
      const a = v(i - 1), b = v(i), slope = (b - a) / h
      let ma = slope, mb = slope
      if (i > 1) ma = tangent((a - v(i - 2)) / (lo - pts[i - 2].tds), slope, lo - pts[i - 2].tds, h)
      if (i + 1 < pts.length) mb = tangent(slope, (v(i + 1) - b) / (pts[i + 1].tds - next), h, pts[i + 1].tds - next)
      const u2 = u * u, u3 = u2 * u
      const val = (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * ma + (-2 * u3 + 3 * u2) * b + (u3 - u2) * h * mb
      return Math.max(Math.min(a, b), Math.min(Math.max(a, b), val))
    }
  }
  return NaN
}

// sipquel_espresso_projection over the last three seconds of the trace.
function projection(k: number): number {
  if (k < 1) return NaN
  const last = LIVE[k]
  if (SHOT.target * 10 < last.w) return NaN
  let first = k
  while (first && last.tds - LIVE[first].tds < 30) --first
  const start = LIVE[first], elapsed = (last.tds - start.tds) / 10
  if (elapsed < 1 || last.w <= start.w) return NaN
  const rate = (last.w - start.w) / 10 / elapsed
  return rate > 0.05 ? last.tds / 10 + (SHOT.target - last.w / 10) / rate : NaN
}
// sipquel_espresso_curve_facts: the first drip is the first point over 0.5 g.
function firstDrip(k: number): number {
  for (let i = 0; i <= k; i++) if (LIVE[i].w / 10 > 0.5) return LIVE[i].tds / 10
  return NaN
}

// printf("%.1f") on an exact tie rounds to even, as the firmware's does.
const fixed = (v: number, d: number) => {
  const m = Math.pow(10, d), x = v * m, r = Math.round(x)
  const n = Math.abs(x - Math.trunc(x)) === 0.5 && r % 2 !== 0 ? r - 1 : r
  return (n / m).toFixed(d)
}
const f1 = (v: number) => fixed(v, 1)

/** Every value the screen shows at shot time t (the last 250 ms sample). */
export function state(t: number) {
  const k = Math.max(0, Math.min(N - 1, Math.floor(t / TICK + 1e-6)))
  const s = k * TICK, w = weightAt(s), drip = firstDrip(k)
  const proj = projection(k)
  const pre = w <= 0.5 && !isFinite(drip)
  const over = w > SHOT.target + 0.3
  const warn = over || (isFinite(proj) && Math.abs(proj - SHOT.plan) > SHOT.tol)
  const pill = over ? 'Over target' : pre ? 'Pre-infusion'
    : isFinite(proj) ? (proj < SHOT.plan - SHOT.tol ? 'Running fast' : proj > SHOT.plan + SHOT.tol ? 'Running slow' : 'On pace') : 'Pace unavailable'
  const tone = warn ? 'warn' : pill === 'On pace' ? 'done' : pre ? 'live' : 'quiet'
  const pace = isFinite(drip) && s >= drip && s < SHOT.plan ? (SHOT.target * (s - drip)) / (SHOT.plan - drip) : NaN
  return { k, s, w, drip, proj, pre, warn, pill, tone, pace, best: sampleAt(BEST, s, 'w'), bar: barAt(s), pump: pumpAt(s), temp: tempAt(s), phase: s < 7 ? 1 : 2 }
}

// ------------------------------------------------------------------ drawing
// The live card's plot (src/ui/ui_chart.cpp, instrument mode, 0.0.484): 0 to
// 40 s across 460 px, 0 to 12 bar over 196 px. Weight (0 to 60 g) and boiler
// temperature (0 to 100 °C) share that height with no axis of their own.
const X0 = 512, XS = 460 / 40, Y0 = 404, YS = 196 / 12
const px = (t: number) => X0 + t * XS
const py = (v: number) => Y0 - v * YS
const NS = 'http://www.w3.org/2000/svg'
// The firmware's two themes, as its own frames of this shot show them
// (Day: mk-live-*-Day, Night: mk-live-*-Night). accent fills the progress
// bar; live marks what is happening now.
type Palette = {
  ink: string; ink2: string; ink3: string; label: string; accent: string; live: string; track: string; best: string
  pressure: string; pump: string; weight: string; temp: string; stop: string; grid: string; line2: string; band: string; bestLine: string
  card: string; canvas: string; glyphFill: string; glyphInk: string; tone: Record<string, [string, string]>
}
const DAY: Palette = {
  ink: '#171a20', ink2: '#393c41', ink3: '#5c5e62', label: '#52555a', accent: '#2a59cd', live: '#2a59cd', track: '#d6d6d6', best: '#a7a6ab',
  pressure: '#186dc5', pump: '#ac6900', weight: '#bd405a', temp: '#bd3429', stop: '#c57183', grid: '#eeeeee', line2: '#cdcecd', band: '#eef2ff', bestLine: '#a4a5ac',
  card: '#ffffff', canvas: '#f6f6f6', glyphFill: '#dedac5', glyphInk: '#836100',
  tone: { live: ['#eef2ff', '#2959cd'], done: ['#d5eade', '#208941'], warn: ['#e6e6d5', '#836100'], quiet: ['#efeff1', '#5c5e62'] },
}
const NIGHT: Palette = {
  ink: '#f6f6ff', ink2: '#c5c6cd', ink3: '#acaeb4', label: '#acaeb4', accent: '#4169de', live: '#7ba1ff', track: '#292c31', best: '#6a6d73',
  pressure: '#4a9dee', pump: '#f6b241', weight: '#e67994', temp: '#ee594a', stop: '#ac6173', grid: '#202429', line2: '#393c41', band: '#182031', bestLine: '#6a6d73',
  card: '#181c20', canvas: '#101418', glyphFill: '#181c18', glyphInk: '#f6d273',
  tone: { live: ['#182031', '#7ba1ff'], done: ['#203431', '#7bd29c'], warn: ['#393429', '#f6d273'], quiet: ['#292c31', '#acaeb4'] },
}

function el<K extends keyof SVGElementTagNameMap>(parent: Element, tag: K, attrs: Record<string, string | number> = {}) {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, String(attrs[k]))
  parent.appendChild(e)
  return e
}
const trace = (pts: Pt[], from: number, to: number, val: (p: Pt) => number) => {
  let d = ''
  for (let i = from; i <= to; i++) d += `${i === from ? 'M' : 'L'}${px(pts[i].tds / 10).toFixed(1)} ${py(val(pts[i])).toFixed(1)}`
  return d
}

export type ShotView = { render(t: number): void; density(k: number): void; redraw(): void }

// Words and numbers go on a canvas above the chart. An SVG or HTML text that
// changes every frame would be re-reported as the page's largest paint; a
// canvas never is, so the hero headline stays the LCP.
type Txt = { x: number; y: number; size: number; weight?: number; fill: string; anchor?: 'end' | 'middle'; ls?: number; halo?: string; text: string }
const FONT = "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"

export function mountShot(svg: SVGSVGElement, canvas: HTMLCanvasElement, theme: 'day' | 'night' = 'day'): ShotView {
  const C = theme === 'night' ? NIGHT : DAY
  svg.textContent = ''
  const ctx = canvas.getContext('2d')!
  let k = 1
  canvas.width = 1024; canvas.height = 600
  const texts: Txt[] = []
  const tx = (o: Omit<Txt, 'text'> & { text?: string }) => { const t = { text: '', ...o } as Txt; texts.push(t); return t }
  const font = (t: Txt) => `${t.weight || 400} ${t.size}px ${FONT}`
  const setLs = (v: number) => { if ('letterSpacing' in ctx) (ctx as any).letterSpacing = v + 'px' }
  const measure = (t: Txt) => { ctx.font = font(t); setLs(t.ls || 0); return ctx.measureText(t.text).width }
  function draw() {
    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.clearRect(0, 0, 1024, 600)
    for (const t of texts) {
      if (!t.text) continue
      ctx.font = font(t); setLs(t.ls || 0); ctx.fillStyle = t.fill
      ctx.textAlign = t.anchor === 'end' ? 'right' : t.anchor === 'middle' ? 'center' : 'left'
      // A label the traces can cross keeps a thin ring of the card's colour.
      if (t.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = t.halo; ctx.strokeText(t.text, t.x, t.y) }
      ctx.fillText(t.text, t.x, t.y)
    }
  }
  const g = el(svg, 'g')
  // The plot's fixed marks: the aim band (the recipe's 30 +/- 2 s), the grid,
  // the first phase line and the stop weight's tick at the plot's right edge.
  el(g, 'rect', { x: Math.round(px(SHOT.plan - SHOT.tol)), y: 208, width: Math.round(px(SHOT.plan + SHOT.tol)) - Math.round(px(SHOT.plan - SHOT.tol)) + 1, height: 197, fill: C.band })
  const grid = el(g, 'g', { fill: C.grid })
  for (const v of [0, 3, 6, 9, 12]) el(grid, 'rect', { x: X0, y: Math.round(py(v)), width: 461, height: 1 })
  for (const s of [10, 20, 30, 40]) el(grid, 'rect', { x: Math.round(px(s)), y: 208, width: 1, height: 197 })
  el(g, 'rect', { x: X0, y: 208, width: 1, height: 197, fill: C.line2 })
  tx({ x: X0 + 4, y: 202, size: 15, fill: C.label, text: 'Phase 1' })
  const stopY = Math.round(Y0 - (SHOT.target / 60) * 196)
  // No dashed line across the plot since 0.0.484: a short solid tick at the
  // right edge marks the stop weight, and its name stays where it was.
  el(g, 'rect', { x: Math.round(px(40)) - 11, y: stopY - 1, width: 12, height: 2, fill: C.stop })
  // The stop name sits where no line crosses it: the firmware's fifth slot,
  // column 2 under the line (src/ui/ui_chart.cpp stop_label_choose).
  tx({ x: X0 + 80, y: stopY + 17, size: 15, fill: C.label, halo: C.card, text: `Stop ${f1(SHOT.target)} g` })
  tx({ x: px(SHOT.plan), y: 225, size: 15, anchor: 'middle', text: 'Aim', fill: C.label })
  const p2 = el(g, 'rect', { x: Math.round(px(7)), y: 208, width: 1, height: 197, fill: C.line2 })
  const p2Label = tx({ x: Math.round(px(7)) + 4, y: 202, size: 15, fill: C.label })

  const line = (stroke: string, w = 2, extra: Record<string, string | number> = {}) =>
    el(g, 'path', { fill: 'none', stroke, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...extra })
  // Drawn in the firmware's order: best, boiler, targets, pump, pressure,
  // then the cup weight last and widest. Targets are dots (no profile plan is
  // known for this shot, so the machine's reported targets stand in).
  const best = line(C.bestLine, 2, { 'stroke-dasharray': '2 5', 'stroke-linecap': 'butt' })
  const temp = line(C.temp, 2)
  const pTarget = line(C.pressure, 2, { 'stroke-dasharray': '2 4.5', 'stroke-linecap': 'butt' })
  const pump = line(C.pump, 2)
  const pres = line(C.pressure, 2)
  const cup = line(C.weight, 3)
  const now = el(g, 'rect', { y: 208, width: 2, height: 197, fill: C.line2 })
  const dot = el(g, 'circle', { r: 5.5, fill: C.weight })

  // Left card: the state line, then the hero weight.
  el(g, 'circle', { cx: 52, cy: 112, r: 4, fill: C.live })
  tx({ x: 66, y: 118, size: 18, weight: 600, fill: C.ink, text: 'Extracting' })
  const phase = tx({ x: 404, y: 117, size: 15, fill: C.ink2, anchor: 'end' })
  const hero = tx({ x: 47, y: 230, size: 121, weight: 300, fill: C.ink, ls: -3 })
  const heroUnit = tx({ x: 0, y: 228, size: 22, weight: 500, fill: C.ink2, text: 'g' })
  const sub = tx({ x: 48, y: 264, size: 18, weight: 500, fill: C.ink2 })
  el(g, 'rect', { x: 48, y: 282, width: 356, height: 11, rx: 5.5, fill: C.track })
  const fill = el(g, 'rect', { x: 48, y: 282, height: 11, rx: 5.5, fill: C.accent })
  const pace = el(g, 'circle', { cy: 287.5, r: 4.5, fill: C.track, stroke: C.ink2, 'stroke-width': 2 })
  el(g, 'rect', { x: 48 + 356 * 0.9 - 1, y: 276, width: 2, height: 23, fill: C.ink })
  const ratio = tx({ x: 48, y: 319, size: 15, fill: C.ink3 })
  const boil = tx({ x: 404, y: 319, size: 15, fill: C.ink3, anchor: 'end' })
  const bars = [48, 170, 292].map((x) => el(g, 'rect', { x, y: 338, width: 111, height: 4, rx: 2 }))
  const value = (x: number, y: number) => {
    const n = tx({ x, y, size: 28.5, weight: 500, fill: C.ink })
    const u = tx({ x, y, size: 15, fill: C.ink3 })
    return (v: number, unit: string, known = true) => {
      const ok = known && isFinite(v)
      n.text = ok ? f1(v) : '––'; n.fill = ok ? C.ink : C.ink3
      u.text = ok ? unit : ''; u.x = x + measure(n) + 4
    }
  }
  const facts = [value(48, 395), value(170, 395), value(292, 395)]
  const tiles = [value(63, 487), value(184, 487), value(306, 487)]

  // The pace pill, the glyph and the line under the chart.
  const pill = el(g, 'rect', { y: 90, height: 28, rx: 14 })
  const pillText = tx({ x: 0, y: 109, size: 15, weight: 500, fill: C.live, anchor: 'middle' })
  const glyph = el(g, 'g', {})
  el(glyph, 'rect', { x: 466, y: 482, width: 28, height: 28, fill: C.canvas })
  el(glyph, 'path', { d: 'M480 485.5 L491.5 506 H468.5 Z', fill: C.glyphFill, stroke: C.glyphInk, 'stroke-width': 1.8, 'stroke-linejoin': 'round' })
  el(glyph, 'path', { d: 'M480 492.5 V499', stroke: C.glyphInk, 'stroke-width': 2, 'stroke-linecap': 'round' })
  el(glyph, 'circle', { cx: 480, cy: 502.6, r: 1.2, fill: C.glyphInk })
  const foot1 = tx({ x: 500, y: 491, size: 18, weight: 500, fill: C.ink })
  const foot2 = tx({ x: 500, y: 513, size: 18, weight: 500, fill: C.ink })

  let last = -1, lastT = 0
  return {
    redraw() { last = -1; this.render(lastT) },
    density(next: number) {
      next = Math.max(1, Math.min(2.5, Math.round(next * 2) / 2))
      if (next === k) return
      k = next; canvas.width = Math.round(1024 * k); canvas.height = Math.round(600 * k)
      this.redraw()
    },
    render(t: number) {
      lastT = t
      const s = state(t)
      if (s.k === last) return
      last = s.k
      const kk = s.k, drip = isFinite(s.drip)
      p2.style.display = s.phase === 2 ? '' : 'none'
      p2Label.text = s.phase === 2 ? 'Phase 2' : ''
      // The target is a level per phase: a new segment at each change.
      let td = ''
      for (let i = 0; i <= kk; i++) td += `${i && LIVE[i].tp === LIVE[i - 1].tp ? 'L' : 'M'}${px(LIVE[i].tds / 10).toFixed(1)} ${py(LIVE[i].tp / 100).toFixed(1)}`
      pTarget.setAttribute('d', td)
      const bi = BEST.findIndex((p) => p.tds / 10 >= s.s)
      best.setAttribute('d', bi < 0 ? '' : `M${px(s.s)} ${py(sampleAt(BEST, s.s, 'p'))}` + trace(BEST, bi, BEST.length - 1, (p) => p.p / 100).replace(/^M/, 'L'))
      temp.setAttribute('d', trace(LIVE, 0, kk, (p) => (p.c / 10 / 100) * 12))
      pump.setAttribute('d', trace(LIVE, 0, kk, (p) => p.f / 100))
      pres.setAttribute('d', trace(LIVE, 0, kk, (p) => p.p / 100))
      cup.setAttribute('d', trace(LIVE, 0, kk, (p) => (p.w / 10 / 60) * 12))
      const nx = px(s.s)
      now.setAttribute('x', String(Math.round(nx)))
      dot.setAttribute('cx', String(nx)); dot.setAttribute('cy', String(py((LIVE[kk].w / 10 / 60) * 12)))

      phase.text = `Phase ${s.phase}`
      hero.text = f1(s.w)
      heroUnit.x = 47 + measure(hero) + 14
      const left = SHOT.target - s.w
      sub.text = left > 0 && left <= 2 ? `Stop soon · stops at ${f1(SHOT.target)} g`
        : left > 0 ? `${f1(left)} g to go · stops at ${f1(SHOT.target)} g` : `Stops at ${f1(SHOT.target)} g`
      fill.setAttribute('width', String(Math.max(11, 356 * Math.min(1, (Math.max(0, s.w) / SHOT.target) * 0.9))))
      pace.style.display = isFinite(s.pace) ? '' : 'none'
      if (isFinite(s.pace)) pace.setAttribute('cx', String(48 + 356 * (s.pace / SHOT.target) * 0.9))
      ratio.text = s.w > 0 ? `Ratio now 1:${fixed(s.w / SHOT.dose, 2)}` : 'Ratio now ––'
      boil.text = `Boiler ${f1(s.temp)} °C`
      bars[0].setAttribute('fill', drip ? C.ink : C.live)
      bars[1].setAttribute('fill', drip ? C.live : C.track)
      bars[2].setAttribute('fill', isFinite(s.best) ? C.best : C.track)
      facts[0](s.drip, 's', drip)
      facts[1](s.proj, 's')
      facts[2](s.best, 'g')
      tiles[0](s.s, 's'); tiles[1](s.bar, 'bar'); tiles[2](s.pump, 'ml/s')

      pillText.text = s.pill
      const wpx = measure(pillText) + 20
      pill.setAttribute('x', String(PILL_R - wpx)); pill.setAttribute('width', String(wpx))
      pillText.x = PILL_R - wpx / 2
      const tone = C.tone[s.tone]
      pill.setAttribute('fill', tone[0]); pillText.fill = tone[1]
      glyph.style.display = s.warn ? '' : 'none'
      const aim = `Aim ${f1(SHOT.plan)} ± ${f1(SHOT.tol)} s`
      if (s.s < 5) { foot1.text = 'Under 5 s is not filed'; foot2.text = 'as a shot' }
      else if (isFinite(s.proj)) { foot1.text = `Est. finish ${f1(s.proj)} s ·`; foot2.text = aim }
      else { foot1.text = aim; foot2.text = '' }
      foot1.y = foot2.text ? 491 : 502
      draw()
    },
  }
}

// The same samples as two plain lines for the numbers band: pressure (0 to
// 12 bar) and cup weight (0 to 40 g) over the whole shot, scaled into w x h.
export function savedCurve(w: number, h: number) {
  const x = (t: number) => (t / SHOT.end) * w
  const line = (v: (p: Pt) => number, max: number) =>
    LIVE.map((p, i) => `${i ? 'L' : 'M'}${x(p.tds / 10).toFixed(1)} ${(h - (v(p) / max) * h).toFixed(1)}`).join('')
  return { pressure: line((p) => p.p / 100, 12), weight: line((p) => p.w / 10, 40) }
}

/** The whole saved shot as the journal keeps it: time, pressure and cup
 *  weight per sample, with its first drip and peak, for the numbers band. */
export function savedShot() {
  const t = LIVE.map((p) => p.tds / 10), p = LIVE.map((q) => q.p / 100), w = LIVE.map((q) => q.w / 10)
  const peak = p.reduce((a, v, i) => (v > p[a] ? i : a), 0)
  return { t, p, w, drip: firstDrip(LIVE.length - 1), peakAt: t[peak], peak: p[peak], end: SHOT.end }
}

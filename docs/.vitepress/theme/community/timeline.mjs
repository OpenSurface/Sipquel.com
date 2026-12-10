// The plan's layout, laid out like the recipe studio's timeline: a time
// ruler, a guide at the start of every step, the water curve, then the
// Pours, Steps (or Moves, Waits) and Finish lanes. Pure: the same numbers on the server and in
// the browser, for a given width.
import { END_WHAT, STEP_LABELS, clock, family, isWater, range, span, trim } from './model.mjs'

const label = s => STEP_LABELS[s.k] || s.k

export function layoutPlan(m, W, opt = {}) {
  const GUT = opt.gut ?? 66, PADR = 18
  const pw = Math.max(200, W - GUT - PADR)
  // The ruler's step: the smallest that keeps its labels 54 px apart. The
  // plot ends a little past the plan, not at the next whole step: a 3:30
  // plan on a 2:00 ruler must not run to 6:00 with half the plot empty.
  // A 9-minute press on a narrow plot steps by 3 minutes, not 5, and its
  // plot ends just past 9:00, not at 11:00.
  let step = 15, tMax = 0
  for (const c of [15, 30, 60, 120, 180, 300]) { step = c; tMax = m.end + Math.max(Math.min(c * 0.3, m.end * 0.08), m.end * 0.04, 6); if (pw / (tMax / c) >= 54) break }
  const pps = pw / tMax
  const x = t => t * pps
  const xs = m.steps.map(s => x(s.at))
  // Each step is numbered once, on its block in the Pours or Steps lane; in
  // the plot it is a dashed guide at its time. Above the curve is only the
  // room the total's tag needs.
  const TOP = 36, BOT = 10
  const CH = opt.ch ?? 210
  const total = m.total || 1
  const yv = g => TOP + (1 - g / total) * (CH - TOP - BOT)
  const gstep = total <= 150 ? 25 : total <= 320 ? 50 : total <= 700 ? 100 : 200
  const minor = { 15: 5, 30: 10, 60: 15, 120: 30, 180: 60, 300: 60 }[step]
  const ticks = []
  for (let t = 0; t <= tMax + 0.01; t += minor) {
    const maj = Math.abs(t / step - Math.round(t / step)) < 1e-6
    ticks.push({ x: x(t), maj, label: maj ? clock(t) : '', zero: t === 0 })
  }
  // The curve: each pour a rise over its duration, level between pours.
  let line = `M${x(0)} ${yv(0)}`, lvl = 0
  const nodes = []
  for (const s of m.steps) {
    if (!isWater(s.k)) continue
    line += `L${x(s.at).toFixed(1)} ${yv(lvl).toFixed(1)}L${x(s.at + s.dur).toFixed(1)} ${yv(s.to).toFixed(1)}`
    lvl = s.to
    nodes.push({ x: x(s.at + s.dur), y: yv(s.to), n: s.n })
  }
  line += `L${x(tMax).toFixed(1)} ${yv(lvl).toFixed(1)}`
  const area = `${line}L${x(tMax)} ${yv(0)}L${x(0)} ${yv(0)}Z`
  const hlines = [], ylabels = []
  for (let g = 0; g <= total + 0.01; g += gstep) { hlines.push({ y: yv(g), zero: g === 0 }); ylabels.push({ y: yv(g), g }) }
  const guides = [...new Set(xs.map(v => Math.round(v * 2) / 2))]

  // Lanes: a clip per step, its length the step's duration. A block wide
  // enough names its step and gives its length ("Steep / 1 min 35 s"); a
  // shorter one shows its icon and number.
  const H = opt.clipH ?? 38, RG = 4, PADT = 8
  const clip = s => {
    const f = family(s.k), w = s.dur * pps, mark = s.dur === 0, tiny = !mark && w < 66, cramped = w < 96
    const sub = s.dur ? span(s.dur) : ''
    return { n: s.n, k: s.k, at: s.at, dur: s.dur, to: s.to, add: s.add, f, mark, tiny, cramped, x: x(s.at), w: Math.max(tiny ? 20 : 6, w), label: label(s), sub, title: `Step ${s.n}: ${label(s)} at ${clock(s.at)}` }
  }
  // Blocks never sit on each other. A short block or a mark (drawn wider
  // than its time already) may slide up to 30 px right; a long block may
  // give up the first part of its width; otherwise the block takes the next
  // row down, and the lane grows.
  const stack = cs => {
    const ends = []
    for (const c of cs) {
      let a = c.mark ? c.x - 11 : c.x, w = c.mark ? 22 : c.w, r = 0
      for (; r < ends.length; r++) {
        const need = ends[r] + 2 - a
        if (need <= 0) break
        if ((c.mark || c.tiny) && need <= 30) { a += need; break }
        if (!c.mark && !c.tiny && need <= w * 0.3 && w - need >= 40) { a += need; w -= need; break }
      }
      c.row = r; ends[r] = a + w
      if (c.mark) c.x = a + 11; else { c.x = a; c.w = w; c.cramped = w < 96 }
      c.top = PADT + r * (H + RG)
    }
    return Math.max(1, ends.length)
  }
  // Captions under the blocks, one rule for the whole lane. Pours: every
  // pour's water level, under its block, whatever its width ("150 g"; the bare
  // number when the units do not fit, and the lane's name then carries
  // them). Moves: every block too short to name itself is named under it.
  // A caption that would touch the one before takes the next line down.
  const CAP = 13
  const caps = (items, fontW) => {
    for (const lines of [1, 2, 3]) {
      const ends = Array(lines).fill(-Infinity), out = []
      let ok = true
      for (const it of items) {
        const hw = (it.t.length * fontW + 4) / 2
        const cx = Math.min(pw + 14 - hw, Math.max(-6 + hw, it.cx))
        const r = ends.findIndex(e => cx - hw >= e + 6)
        if (r < 0) { ok = false; break }
        out.push({ x: cx, t: it.t, line: r }); ends[r] = cx + hw
      }
      if (ok) return out
    }
    return null
  }
  const centre = c => (c.mark ? c.x : c.x + c.w / 2)
  const lane = (list, water) => {
    const cs = list.map(clip)
    const rows = stack(cs)
    let under = [], bare = false
    if (water) {
      // One meaning in the lane: the water there once the step is done, as
      // the curve and the total read (a dilute too). The steps list gives
      // what each step adds.
      const g = c => trim(c.to)
      under = caps(cs.map(c => ({ cx: centre(c), t: `${g(c)} g` })), 5.9)
      if (!under) { bare = true; under = caps(cs.map(c => ({ cx: centre(c), t: g(c) })), 5.9) || [] }
    } else {
      const short = cs.filter(c => c.tiny || c.mark)
      under = caps(short.map(c => ({ cx: centre(c), t: c.label })), 6.2) || []
    }
    const lines = under.length ? Math.max(...under.map(u => u.line)) + 1 : 0
    const y0 = PADT + rows * (H + RG) - RG + 4
    under.forEach(u => { u.y = y0 + u.line * CAP })
    return { clips: cs, under, bare, rows, h: PADT * 2 + rows * H + (rows - 1) * RG + lines * CAP + (lines ? 2 : 0), mid: PADT + H / 2 }
  }
  const W1 = m.steps.filter(s => isWater(s.k))
  let M1 = m.steps.filter(s => !isWater(s.k))
  // A recipe whose only other step is a mark at its end (4:6's Lift at 3:30)
  // gives it no lane of its own: the Finish lane names it, with its number.
  const endAt = m.after ? m.last : m.target
  const folded = M1.length === 1 && !M1[0].dur && Math.abs(M1[0].at - endAt) <= 1 ? M1[0] : null
  if (folded) M1 = []
  // The second lane is named for what it holds: Moves, Waits or Events, or
  // Steps when it holds more than one kind.
  const fams = [...new Set(M1.map(s => family(s.k)))]
  const otherName = fams.length === 1 ? { move: 'Moves', wait: 'Waits', event: 'Events' }[fams[0]] : 'Steps'
  // The drawdown after the last pour, named so it never reads as a start time.
  const lw = W1.length ? W1[W1.length - 1].at + W1[W1.length - 1].dur : 0
  const ddEnd = m.min || m.finish
  const drawdown = !opt.immersion && !m.after && W1.length && ddEnd - lw > 20 && W1[W1.length - 1].dur * pps >= 66 && (ddEnd - lw) * pps > 150
    ? { x: x(lw) + 4, w: (ddEnd - lw) * pps - 8, text: `Drawdown ${span(m.finish - lw)}` } : null

  // Finish: the window, the target, and a label on whichever side has room.
  const hasWin = !m.after && m.max > m.min
  const fx = m.after ? x(m.last) : x(m.target)
  const what = (folded && STEP_LABELS[folded.k]) || END_WHAT[m.mode] || 'Finish'
  const cn = folded ? 3 : 0 // the folded step's number chip, in characters
  const long = m.after ? `${clock(m.last)}` : `aim ${clock(m.target)}${hasWin ? ` · ${range(clock(m.min), clock(m.max))}` : ''}`
  const est = s => s.length * 6.3 + 8
  const rightX = (hasWin ? x(m.max) : fx) + 14, leftX = (hasWin ? x(m.min) : fx) - 14
  // One line where it fits, beside the window; else what ends the brew over
  // the times, on two lines; only then the times alone.
  const full = `${'n'.repeat(cn)}${what} · ${long}`
  const two = Math.max((what.length + cn) * 6.6, long.length * 5.9) + 8
  let flab
  if (rightX + est(full) < pw) flab = { x: rightX, left: false, what, rest: long }
  else if (leftX - est(full) > 0) flab = { x: leftX, left: true, what, rest: long }
  else if (rightX + two < pw) flab = { x: rightX, left: false, what, rest: long, two: true }
  else if (leftX - two > 0) flab = { x: leftX, left: true, what, rest: long, two: true }
  else if (leftX - est(long) > 0) flab = { x: leftX, left: true, what: '', rest: long }
  else flab = { x: Math.max(4, leftX), left: leftX > 40, what: '', rest: clock(m.after ? m.last : m.target) }
  if (folded && !flab.what) flab.what = what
  const finish = { win: hasWin ? { x: x(m.min), w: (m.max - m.min) * pps } : null, tgt: fx, flab, step: folded ? { n: folded.n, at: folded.at, k: folded.k, f: family(folded.k) } : null }

  return {
    GUT, pw, tMax, pps, CH, TOP, x, yv, ticks, line, area, nodes, hlines, ylabels, guides,
    totalY: yv(total), pours: lane(W1, true), moves: { ...lane(M1, false), name: otherName }, drawdown, finish,
  }
}

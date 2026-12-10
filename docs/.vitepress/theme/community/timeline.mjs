// The plan's layout, laid out like the recipe studio's timeline: a time
// ruler, a marker at the start of every step, the water curve, then the
// Pours, Moves and Finish lanes. Pure: the same numbers on the server and in
// the browser, for a given width.
import { END_WHAT, STEP_LABELS, clock, family, isWater, range, trim } from './model.mjs'
import { stepIcon } from './stepicons.mjs'

const SP = 22 // markers are never closer than this, centre to centre (the panel keeps 24 px at its scale)
const label = s => STEP_LABELS[s.k] || s.k

// Markers packed by the firmware's rule (include/ui/sipquel_chart_layout.h,
// PlanChart before this page): kept inside the plot, never touching, in as
// many rows as the width needs; each keeps a leader to its own time.
function pack(xs, width) {
  const left = 11, right = width - 11, count = xs.length
  if (!count) return { x: [], row: [], rows: 1 }
  const capacity = Math.max(1, Math.floor((right - left) / SP) + 1)
  const rows = Math.ceil(count / capacity)
  const x = [], row = []
  for (let r = 0; r < rows; ++r) {
    let previous = left - SP
    for (let i = r; i < count; i += rows) {
      const at = Math.min(right, Math.max(left, xs[i]))
      x[i] = at > previous + SP ? at : previous + SP
      row[i] = r
      previous = x[i]
    }
    let next = right + SP
    const last = r + Math.floor((count - 1 - r) / rows) * rows
    for (let i = last; i >= r; i -= rows) {
      if (x[i] > next - SP) x[i] = next - SP
      next = x[i]
    }
  }
  return { x, row, rows }
}

export function layoutPlan(m, W, opt = {}) {
  const GUT = opt.gut ?? 66, PADR = 18
  const pw = Math.max(200, W - GUT - PADR)
  // The ruler's step: the smallest that keeps its labels 54 px apart. The
  // plot ends a little past the plan, not at the next whole step: a 3:30
  // plan on a 2:00 ruler must not run to 6:00 with half the plot empty.
  let step = 15, tMax = 0
  for (const c of [15, 30, 60, 120, 300]) { step = c; tMax = m.end + Math.max(c * 0.3, m.end * 0.04, 6); if (pw / (tMax / c) >= 54) break }
  // A short last step is named beside its block: leave it room to the right.
  const lastTiny = m.steps.some(s => s.at + s.dur >= m.last - 0.5 && s.dur * (pw / tMax) < 66)
  if (lastTiny) tMax = Math.max(tMax, (m.last * pw) / (pw - 84))
  const pps = pw / tMax
  const x = t => t * pps
  const xs = m.steps.map(s => x(s.at))
  const packed = pack(xs, pw)
  const rowsExtra = (packed.rows - 1) * 24
  const CH = (opt.ch ?? 210) + rowsExtra, TOP = 46 + rowsExtra, BOT = 10
  const total = m.total || 1
  const yv = g => TOP + (1 - g / total) * (CH - TOP - BOT)
  const gstep = total <= 150 ? 25 : total <= 320 ? 50 : total <= 700 ? 100 : 200
  const minor = step / (step >= 60 ? 4 : 3)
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
  // Water steps carry their number; a step that adds no water shows the
  // panel's glyph for it, as the panel's brew plan draws it.
  const markers = m.steps.map((s, i) => ({ n: s.n, at: s.at, x: packed.x[i], gx: xs[i], top: 10 + packed.row[i] * 24, water: isWater(s.k), glyph: isWater(s.k) ? null : stepIcon(s.k) }))
  const guides = [...new Set(xs.map(v => Math.round(v * 2) / 2))]

  // Lanes: a clip per step, its length the step's duration.
  const clip = s => {
    const f = family(s.k), w = s.dur * pps, mark = s.dur === 0, tiny = !mark && w < 66, cramped = w < 96
    const sub = isWater(s.k) ? `${s.k === 'bypass' ? '+' + trim(s.add) : (cramped ? '' : 'to ') + trim(s.to)} g` : s.dur ? clock(s.dur) : ''
    return { n: s.n, k: s.k, at: s.at, f, mark, tiny, cramped, x: x(s.at), w: Math.max(tiny ? 20 : 6, w), label: label(s), sub, title: `Step ${s.n}: ${label(s)} at ${clock(s.at)}` }
  }
  // Steps too short for their own label are named beside the run they belong to.
  const side = list => {
    const out = []
    let run = []
    const endOf = s => s.at + s.dur
    // The label starts after the run's last block as drawn: a mark is a
    // 22 px pill on its time, a short block at least 20 px wide.
    const drawnEnd = s => (s.dur ? x(s.at) + Math.max(20, s.dur * pps) : x(s.at) + 11)
    const est = t => t.length * 6.4
    const flush = nextAt => {
      if (!run.length) return
      const from = Math.max(...run.map(drawnEnd)) + 5, room = x(Math.min(nextAt, tMax)) - from - 8
      const g = s => (isWater(s.k) ? `${s.k === 'bypass' ? '+' + trim(s.add) : trim(s.to)} g` : '')
      let parts = run.map(s => ({ n: s.n, t: label(s), g: g(s) }))
      const text = ps => ps.map(p => [p.t, p.g].filter(Boolean).join(' ')).join(' · ')
      // Too long for the room: water steps keep only their grams.
      if (est(text(parts)) > room && run.every(s => isWater(s.k))) parts = parts.map(p => ({ ...p, t: '' }))
      if (room > 30 && est(text(parts)) <= room + 6) out.push({ x: from, max: room, parts })
      run = []
    }
    list.forEach(s => {
      const tiny = s.dur * pps < 66
      const pe = run.length ? Math.max(...run.map(endOf)) : -1
      if (!tiny) { flush(s.at); return }
      if (run.length && s.at - pe > 3) flush(s.at)
      run.push(s)
    })
    flush(tMax)
    return out
  }
  const W1 = m.steps.filter(s => isWater(s.k)), M1 = m.steps.filter(s => !isWater(s.k))
  // The gaps between pours, and the drawdown after the last one.
  const gaps = []
  for (let k = 1; k < W1.length; k++) {
    const a = W1[k - 1].at + W1[k - 1].dur, b = W1[k].at
    if (W1[k - 1].dur * pps < 66) continue
    if ((b - a) * pps > 46) gaps.push({ x: x(a) + 4, w: (b - a) * pps - 8, text: `${b - a} s` })
  }
  const lw = W1.length ? W1[W1.length - 1].at + W1[W1.length - 1].dur : 0
  const ddEnd = m.min || m.finish
  const drawdown = !opt.immersion && !m.after && W1.length && ddEnd - lw > 20 && W1[W1.length - 1].dur * pps >= 66 && (ddEnd - lw) * pps > 90
    ? { x: x(lw) + 4, w: (ddEnd - lw) * pps - 8, text: `Drawdown · ${clock(m.finish - lw)}` } : null

  // Finish: the window, the target, and a label on whichever side has room.
  const hasWin = !m.after && m.max > m.min
  const fx = m.after ? x(m.last) : x(m.target)
  const what = END_WHAT[m.mode] || 'Finish'
  const long = m.after ? `${clock(m.last)}` : `aim ${clock(m.target)}${hasWin ? ` · ${range(clock(m.min), clock(m.max))}` : ''}`
  const est = s => s.length * 6.3 + 8
  const rightX = (hasWin ? x(m.max) : fx) + 14, leftX = (hasWin ? x(m.min) : fx) - 14
  let flab
  const full = `${what} · ${long}`
  if (rightX + est(full) < pw) flab = { x: rightX, left: false, what, rest: long }
  else if (leftX - est(full) > 0) flab = { x: leftX, left: true, what, rest: long }
  else if (leftX - est(long) > 0) flab = { x: leftX, left: true, what: '', rest: long }
  else flab = { x: Math.max(4, leftX), left: leftX > 40, what: '', rest: clock(m.after ? m.last : m.target) }
  const finish = { win: hasWin ? { x: x(m.min), w: (m.max - m.min) * pps } : null, tgt: fx, flab }

  return {
    GUT, pw, tMax, pps, CH, TOP, x, yv, ticks, line, area, nodes, hlines, ylabels, markers, guides, rows: packed.rows,
    totalY: yv(total), pours: W1.map(clip), moves: M1.map(clip), poursSide: side(W1), movesSide: side(M1), gaps, drawdown, finish,
  }
}

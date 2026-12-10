// The plan's layout, laid out like the recipe studio's timeline: a time
// ruler, a marker at the start of every step, the water curve, then the
// Pours, Moves and Finish lanes. Pure: the same numbers on the server and in
// the browser, for a given width.
import { END_WHAT, STEP_LABELS, clock, family, isWater, range, trim } from './model.mjs'

const SP = 26 // markers (20 px) are never closer than this, centre to centre: a clear gap between them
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
  // A short last step is named beside its block: leave it room to the
  // right, unless that room would take over a quarter of the plot.
  const lastS = m.steps.filter(s => s.at + s.dur >= m.last - 0.5).pop()
  if (lastS && lastS.dur * (pw / tMax) < 66) {
    const room = label(lastS).length * 6.4 + (isWater(lastS.k) ? 40 : 0) + 42
    if (room <= pw * 0.25) tMax = Math.max(tMax, (m.last * pw) / (pw - room))
  }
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
  // Every marker carries its step's number, as the lanes and the steps list
  // do, ringed in its step's family colour.
  const markers = m.steps.map((s, i) => ({ n: s.n, at: s.at, x: packed.x[i], gx: xs[i], top: 10 + packed.row[i] * 24, water: isWater(s.k), f: family(s.k) }))
  const guides = [...new Set(xs.map(v => Math.round(v * 2) / 2))]

  // Lanes: a clip per step, its length the step's duration.
  const H = opt.clipH ?? 38, RG = 4, PADT = 8
  const clip = s => {
    const f = family(s.k), w = s.dur * pps, mark = s.dur === 0, tiny = !mark && w < 66, cramped = w < 96
    const sub = isWater(s.k) ? `${s.k === 'bypass' ? '+' + trim(s.add) : (cramped ? '' : 'to ') + trim(s.to)} g` : s.dur ? clock(s.dur) : ''
    return { n: s.n, k: s.k, at: s.at, dur: s.dur, to: s.to, add: s.add, f, mark, tiny, cramped, x: x(s.at), w: Math.max(tiny ? 20 : 6, w), label: label(s), sub, title: `Step ${s.n}: ${label(s)} at ${clock(s.at)}` }
  }
  // Blocks never sit on each other. A short block or a mark (drawn wider
  // than its time already) may slide up to 14 px right; a long block may
  // give up the first part of its width; otherwise the block takes the next
  // row down, and the lane grows.
  const stack = cs => {
    const ends = []
    for (const c of cs) {
      let a = c.mark ? c.x - 11 : c.x, w = c.mark ? 22 : c.w, r = 0
      for (; r < ends.length; r++) {
        const need = ends[r] + 2 - a
        if (need <= 0) break
        if ((c.mark || c.tiny) && need <= 14) { a += need; break }
        if (!c.mark && !c.tiny && need <= w * 0.3 && w - need >= 40) { a += need; w -= need; break }
      }
      c.row = r; ends[r] = a + w
      if (c.mark) c.x = a + 11; else { c.x = a; c.w = w; c.cramped = w < 96 }
      c.top = PADT + r * (H + RG)
    }
    return Math.max(1, ends.length)
  }
  // Steps too short for their own label are named beside the run they belong to.
  const side = list => {
    const out = []
    let run = []
    const endOf = s => s.at + s.dur
    // The label starts after the run's last block as drawn.
    const drawnEnd = c => (c.mark ? c.x + 11 : c.x + c.w)
    const est = t => t.length * 6.4
    const flush = nextAt => {
      if (!run.length) return
      const from = Math.max(...run.map(drawnEnd)) + 5, room = x(Math.min(nextAt, tMax)) - from - 8
      const g = s => (isWater(s.k) ? `${s.k === 'bypass' ? '+' + trim(s.add) : trim(s.to)} g` : '')
      let parts = run.map(s => ({ n: s.n, t: s.label, g: g(s) }))
      const text = ps => ps.map(p => [p.t, p.g].filter(Boolean).join(' ')).join(' · ')
      // Too long for the room: water steps keep only their grams.
      if (est(text(parts)) > room && run.every(s => isWater(s.k))) parts = parts.map(p => ({ ...p, t: '' }))
      // On the row its blocks sit on (row 0 when they are split).
      const rows = new Set(run.map(c => c.row)), row = rows.size === 1 ? run[0].row : 0
      if (room > 30 && est(text(parts)) <= room + 6) { out.push({ x: from, max: room, parts, y: PADT + row * (H + RG) + H / 2 }); run.forEach(c => { c.named = true }) }
      run = []
    }
    list.forEach(c => {
      const tiny = c.tiny || c.mark
      const pe = run.length ? Math.max(...run.map(endOf)) : -1
      if (!tiny) { flush(c.at); return }
      if (run.length && c.at - pe > 3) flush(c.at)
      run.push(c)
    })
    flush(tMax)
    return out
  }
  // A short pour still unnamed shows its grams under its block, when they
  // fit between its neighbours. One form for the whole lane: "150 g" under
  // every block, or, when one of them has no room for that, the bare grams
  // under every block.
  const under = (cs, rows) => {
    const y = PADT + rows * (H + RG) - RG + 3
    const todo = cs.filter(c => (c.tiny || c.mark) && !c.named && isWater(c.k))
    const cx = c => (c.mark ? c.x : c.x + c.w / 2)
    const place = unit => {
      const out = []
      let prevEnd = -Infinity, all = true
      todo.forEach((c, i) => {
        const g = c.k === 'bypass' ? '+' + trim(c.add) : trim(c.to)
        const t = unit ? `${g} g` : g, hw = (t.length * 5.8 + 2) / 2
        const nextCx = todo[i + 1] ? cx(todo[i + 1]) : Infinity
        if (cx(c) - hw >= prevEnd + 3 && cx(c) + hw <= Math.min(pw + 10, nextCx - 14)) { out.push({ x: cx(c), t, y }); prevEnd = cx(c) + hw } else all = false
      })
      return { out, all }
    }
    const a = place(true)
    if (a.all) return { out: a.out, bare: false }
    const b = place(false)
    return { out: b.out, bare: b.out.length > 0 }
  }
  // One form per lane: once any short pour shows its grams under its block,
  // every short pour does, and none is named beside its run. Bare grams put
  // their unit in the lane's name ("Pours, g").
  const lane = (list, water) => {
    const cs = list.map(clip)
    const rows = stack(cs)
    let sd = side(cs)
    let un = under(cs, rows)
    if (water && un.out.length && sd.length) { cs.forEach(c => { c.named = false }); sd = []; un = under(cs, rows) }
    return { clips: cs, side: sd, under: un.out, bare: un.bare, rows, h: PADT * 2 + rows * H + (rows - 1) * RG + (un.out.length ? 14 : 0), mid: PADT + H / 2 }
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
  // One line where it fits, beside the window; else what ends the brew over
  // the times, on two lines; only then the times alone.
  const full = `${what} · ${long}`
  const two = Math.max(what.length * 6.6, long.length * 5.9) + 8
  let flab
  if (rightX + est(full) < pw) flab = { x: rightX, left: false, what, rest: long }
  else if (leftX - est(full) > 0) flab = { x: leftX, left: true, what, rest: long }
  else if (rightX + two < pw) flab = { x: rightX, left: false, what, rest: long, two: true }
  else if (leftX - two > 0) flab = { x: leftX, left: true, what, rest: long, two: true }
  else if (leftX - est(long) > 0) flab = { x: leftX, left: true, what: '', rest: long }
  else flab = { x: Math.max(4, leftX), left: leftX > 40, what: '', rest: clock(m.after ? m.last : m.target) }
  const finish = { win: hasWin ? { x: x(m.min), w: (m.max - m.min) * pps } : null, tgt: fx, flab }

  return {
    GUT, pw, tMax, pps, CH, TOP, x, yv, ticks, line, area, nodes, hlines, ylabels, markers, guides, rows: packed.rows,
    totalY: yv(total), pours: lane(W1, true), moves: lane(M1, false), gaps, drawdown, finish,
  }
}

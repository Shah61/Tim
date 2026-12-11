/* Graphs for KSSM Matematik T4 · Bab 7 (graphs of motion).
   motionFig(pts, opts) draws a distance–time graph (axes t and s) or, with v: true, a speed–time graph (axes t and v).
   pts are the corners of the journey; dashed guides run from each corner to both axes, and the axis ticks
   are taken from the corners unless xt / yt are given. */

const GUIDE = '#A3ABB5'
const ticksOf = (vals) => [...new Set(vals)].filter((v) => v !== 0).sort((p, q) => p - q)

/**
 * motionFig(pts, { x, y, v, xt, yt, marks, more, notes, shade, guides, caption })
 * - x, y: axis maxima · more: extra curves (e.g. a second vehicle, with label + at)
 * - shade: polygon to shade (area under a speed–time graph) · notes: [[text, [x, y]]…]
 */
export function motionFig(pts, { x, y, v = false, xt, yt, marks, more = [], notes, shade, guides = true, caption } = {}) {
  const lines = guides
    ? pts.filter(([a, b]) => a !== 0 && b !== 0).flatMap(([a, b]) => [
        { pts: [[a, 0], [a, b]], dash: true, color: GUIDE },
        { pts: [[0, b], [a, b]], dash: true, color: GUIDE },
      ])
    : []
  return {
    kind: 'cartesian',
    x: { min: 0, max: x, ticks: xt || ticksOf(pts.map((p) => p[0])), label: 't' },
    y: { min: 0, max: y, ticks: yt || ticksOf(pts.map((p) => p[1])), label: v ? 'v' : 's' },
    ...(shade ? { shade: [{ pts: shade }] } : {}),
    curves: [...lines, { pts, color: '#2364AA' }, ...more],
    ...(notes ? { notes: notes.map(([text, at]) => ({ text, at })) } : {}),
    ...(marks ? { marks } : {}),
    ...(caption ? { caption } : {}),
  }
}

/** lettered corner marks: mk([[x, y, 'P'], …]) */
export const mk = (list) => list.map(([x, y, label, more]) => ({ x, y, label, ...more }))

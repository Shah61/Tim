import { L } from './dsl.js'

/* Figures for KSSM Matematik T4 · Bab 8 (measures of dispersion), drawn with the existing `cartesian` kind.
   dotPlot(rows, { x: [min, max], xt })   rows: [{ values: [...], label? }]; each row's dots stack upwards
   boxPlot(boxes, { x: [min, max], xt })  boxes: [{ five: [min, Q1, median, Q3, max], label? }], top box first
   The x-axis is the number line; the vertical axis carries no scale. */

const range = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s)

export function dotPlot(rows, { x, xt, step = 1 }) {
  const STEP = 0.45
  const marks = []
  const notes = []
  const curves = []
  let base = 0
  for (const row of rows) {
    if (base > 0) curves.push({ pts: [[x[0], base], [x[1], base]], color: '#8A94A0' })
    const count = {}
    for (const v of row.values) {
      count[v] = (count[v] || 0) + 1
      marks.push({ x: v, y: base + STEP * count[v] })
    }
    const top = Math.max(...Object.values(count))
    if (row.label) notes.push({ text: row.label, at: [x[0] + (x[1] - x[0]) * 0.06, base + STEP * 0.9] })
    base += STEP * top + 0.8
  }
  return {
    kind: 'cartesian',
    x: { min: x[0], max: x[1], ticks: xt || range(x[0], x[1], step), label: ' ' },
    y: { min: 0, max: base, ticks: [], label: ' ' },
    curves,
    marks,
    ...(notes.length ? { notes } : {}),
  }
}

export function boxPlot(boxes, { x, xt, step = 1 }) {
  const curves = []
  const notes = []
  const H = 1.6
  boxes.forEach((b, i) => {
    const mid = (boxes.length - i) * 2.4 - 0.6
    const [lo, q1, md, q3, hi] = b.five
    const top = mid + H / 2, bot = mid - H / 2
    const ink = '#2364AA'
    curves.push(
      { pts: [[lo, mid], [q1, mid]], color: ink },
      { pts: [[q3, mid], [hi, mid]], color: ink },
      { pts: [[lo, mid - 0.4], [lo, mid + 0.4]], color: ink },
      { pts: [[hi, mid - 0.4], [hi, mid + 0.4]], color: ink },
      { pts: [[q1, bot], [q3, bot], [q3, top], [q1, top], [q1, bot]], color: ink },
      { pts: [[md, bot], [md, top]], color: '#C73A2B' },
    )
    if (b.label) notes.push({ text: b.label, at: [x[0] + (x[1] - x[0]) * 0.05, mid - 0.25] })
  })
  return {
    kind: 'cartesian',
    x: { min: x[0], max: x[1], ticks: xt || range(x[0], x[1], step), label: ' ' },
    y: { min: 0, max: boxes.length * 2.4 + 0.4, ticks: [], label: ' ' },
    curves,
    ...(notes.length ? { notes } : {}),
  }
}

/** stem-and-leaf table: stemLeaf({ 1: '2 5 8', 2: '0 3' }, caption, key?) */
export const stemLeaf = (rows, caption, head) => ({
  kind: 'table',
  caption,
  head: head || [L('Stem', 'Batang'), L('Leaf', 'Daun')],
  rows: Object.entries(rows).map(([s, l]) => (Array.isArray(l) ? [l[0], s, l[1]] : [s, l])),
})

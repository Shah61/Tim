import { L } from './dsl.js'

/* Figures for KSSM Matematik T4 · Bab 9 (probability of combined events).
   tree(): a tree diagram drawn with the existing `network` kind (outcomes as nodes, probabilities on the branches).
     tree([[label, p, [[label, p], …]], …])  — first-stage branches, each with its second-stage branches.
     A label may be a string or L(en, ms); p may be null for a tree without probabilities.
   grid(): a sample-space table of ordered pairs.
   sums(): the table of sums for two dice. */

export function tree(branches, { h } = {}) {
  const leaves = branches.reduce((n, b) => n + Math.max(1, (b[2] || []).length), 0)
  const H = h || Math.max(150, leaves * 40 + 24)
  const step = (H - 36) / Math.max(1, leaves - 1)
  const nodes = []
  const edges = []
  let k = 0
  const firstYs = branches.map(([lab, p, subs], i) => {
    const ys = (subs || []).map(([slab, sp], j) => {
      const y = 18 + step * k++
      nodes.push({ id: `n${i}_${j}`, x: 262, y, label: slab })
      edges.push({ a: `n${i}`, b: `n${i}_${j}`, ...(sp != null ? { w: sp } : {}) })
      return y
    })
    if (!ys.length) k++
    const y = ys.length ? (ys[0] + ys[ys.length - 1]) / 2 : 18 + step * (k - 1)
    nodes.push({ id: `n${i}`, x: 146, y, label: lab })
    edges.push({ a: 'root', b: `n${i}`, ...(p != null ? { w: p } : {}) })
    return y
  })
  nodes.push({ id: 'root', x: 26, y: (firstYs[0] + firstYs[firstYs.length - 1]) / 2, label: '' })
  return { kind: 'network', nodes, edges, h: H }
}

/** the same two-stage branches under every first-stage branch */
export const tree2 = (first, second) => tree(first.map(([lab, p, subs]) => [lab, p, subs || second]))

/** sample-space table: grid(rowVals, colVals, caption, corner?) — cells are (row, col) */
export const grid = (rows, cols, caption, corner = '') => ({
  kind: 'table',
  caption,
  head: [corner, ...cols],
  rows: rows.map((r) => [r, ...cols.map((c) => `(${tx(r)}, ${tx(c)})`)]),
})
const tx = (v) => (typeof v === 'object' ? v.en : v)

/** two dice: table of sums */
export const sums = (caption) => ({
  kind: 'table',
  caption,
  head: ['+', '1', '2', '3', '4', '5', '6'],
  rows: [1, 2, 3, 4, 5, 6].map((r) => [String(r), ...[1, 2, 3, 4, 5, 6].map((c) => String(r + c))]),
})

export const TABLE1 = L('Table 1', 'Jadual 1')

/* Graphs for KSSM Matematik T4 · Bab 6 (linear inequalities in two variables).
   A rule is ['y', op, m, k] for  y op mx + k,  or ['x', op, k] for  x op k  (op: '<', '<=', '>', '>=').
   ineqFig draws each rule's boundary (dashed for < and >, solid for ≤ and ≥) and, with shade: true,
   shades the region where every rule holds; its corners are worked out here, not typed by hand. */

const strict = (op) => op === '<' || op === '>'
/** the rule as a x + b y <= c */
function half([v, op, m, k]) {
  const le = op === '<' || op === '<='
  if (v === 'x') return le ? [1, 0, m] : [-1, 0, -m]
  return le ? [-m, 1, k] : [m, -1, -k]
}
/** Sutherland–Hodgman: keep the part of the polygon where a x + b y <= c */
function clip(poly, [a, b, c]) {
  const f = ([x, y]) => a * x + b * y - c
  const out = []
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length]
    const fp = f(p), fq = f(q)
    if (fp <= 1e-9) out.push(p)
    if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) {
      const t = fp / (fp - fq)
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  })
  return out
}
/** the boundary line, cut to the plotting box */
function segment([v, , m, k], X, Y) {
  if (v === 'x') return [[m, Y[0]], [m, Y[1]]]
  const at = (x) => m * x + k
  const ok = (x) => x >= X[0] - 1e-9 && x <= X[1] + 1e-9 && at(x) >= Y[0] - 1e-9 && at(x) <= Y[1] + 1e-9
  const xs = [X[0], X[1], ...(m ? [(Y[0] - k) / m, (Y[1] - k) / m] : [])].filter(ok).sort((p, q) => p - q)
  return [[xs[0], at(xs[0])], [xs[xs.length - 1], at(xs[xs.length - 1])]]
}
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

/**
 * ineqFig({ x: [min, max], y: [min, max], rules: [rule…], labels: [[text, [x, y]] | null…], shade, notes, marks, xt, yt })
 */
export function ineqFig({ x, y, rules, labels = [], shade = true, notes, marks, xt, yt }) {
  const box = [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]]
  const region = rules.reduce((poly, r) => clip(poly, half(r)), box)
  return {
    kind: 'cartesian',
    x: { min: x[0], max: x[1], ticks: xt || range(x[0], x[1]) },
    y: { min: y[0], max: y[1], ticks: yt || range(y[0], y[1]) },
    ...(shade && region.length > 2 ? { shade: [{ pts: region }] } : {}),
    curves: rules.map((r, i) => ({ pts: segment(r, x, y), dash: strict(r[1]), color: '#2364AA', ...(labels[i] ? { label: labels[i][0], at: labels[i][1] } : {}) })),
    ...(notes ? { notes: notes.map(([text, at]) => ({ text, at })) } : {}),
    ...(marks ? { marks } : {}),
  }
}

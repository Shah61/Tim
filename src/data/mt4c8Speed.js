import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 8: MEASURES OF DISPERSION FOR UNGROUPED DATA
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c8_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C8_SPEED_SETS = [
  { id: 'm4c8_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c8_range', label: L('Range', 'Julat'), sub: L('Largest − smallest', 'Terbesar − terkecil') },
  { id: 'm4c8_iqr', label: L('Interquartile range', 'Julat antara kuartil'), sub: L('Seven values, Q₃ − Q₁', 'Tujuh nilai, Q₃ − Q₁') },
  { id: 'm4c8_var', label: L('Variance', 'Varians'), sub: L('Σx²/N − x̄²', 'Σx²/N − x̄²') },
  { id: 'm4c8_change', label: L('Change the data', 'Ubah data'), sub: L('New standard deviation', 'Sisihan piawai baharu') },
]

const fmt = (n) => String(Math.round(n * 100) / 100).replace('-', '−')
/** right answer first (key 'a'), then distinct wrong values */
function numChoices(right, wrongs) {
  const vals = [right]
  for (const w of [...wrongs, right + 1, right + 2, right + 3]) if (vals.length < 4 && !vals.some((v) => fmt(v) === fmt(w))) vals.push(w)
  return vals.map((v, j) => ({ key: 'abcd'[j], label: L(fmt(v), fmt(v)) }))
}
const list = (xs) => xs.map(fmt).join(', ')

/* --- Range: unordered data --- */
const RANGE = [
  [12, 7, 15, 9, 20], [3, 18, 11, 6], [45, 52, 38, 60, 41], [8, 8, 13, 5, 10], [101, 96, 110, 99], [2, 9, 4, 17, 6, 11],
  [30, 25, 41, 33], [14, 22, 19, 7, 16], [66, 70, 58, 75, 61], [5, 0, 12, 3, 9], [24, 31, 28, 19, 35], [88, 92, 79, 85, 90],
]
const rangeItems = RANGE.map((xs, i) => {
  const hi = Math.max(...xs), lo = Math.min(...xs)
  return {
    id: 'm4c8s_range_' + i, set: 'm4c8_range',
    prompt: L(list(xs), list(xs)), ask: L('Range?', 'Julat?'),
    choices: numChoices(hi - lo, [hi, xs[xs.length - 1] - xs[0], hi - lo + 2]), answer: 'a',
    why: L(`${hi} − ${lo} = ${hi - lo}`, `${hi} − ${lo} = ${hi - lo}`),
  }
})

/* --- IQR: seven values in ascending order; Q₁ = 2nd, Q₃ = 6th --- */
const IQR = [
  [3, 5, 6, 8, 9, 11, 14], [10, 12, 15, 18, 20, 22, 25], [1, 4, 4, 7, 9, 10, 13], [20, 23, 27, 30, 32, 38, 41], [5, 6, 9, 12, 13, 15, 19], [40, 44, 47, 50, 53, 58, 60],
  [2, 3, 7, 8, 8, 12, 15], [15, 18, 21, 24, 30, 33, 40], [6, 9, 10, 14, 17, 21, 22], [11, 13, 13, 16, 19, 20, 26], [30, 35, 37, 41, 45, 49, 52], [7, 8, 12, 13, 16, 18, 25],
]
const iqrItems = IQR.map((xs, i) => {
  const q1 = xs[1], q3 = xs[5]
  return {
    id: 'm4c8s_iqr_' + i, set: 'm4c8_iqr',
    prompt: L(list(xs), list(xs)), ask: L('Interquartile range?', 'Julat antara kuartil?'),
    choices: numChoices(q3 - q1, [xs[6] - xs[0], xs[3], xs[4] - xs[2]]), answer: 'a',
    why: L(`Q₁ = ${q1} (2nd), Q₃ = ${q3} (6th): ${q3} − ${q1} = ${q3 - q1}`, `Q₁ = ${q1} (ke-2), Q₃ = ${q3} (ke-6): ${q3} − ${q1} = ${q3 - q1}`),
  }
})

/* --- Variance: [N, Σx, Σx²] --- */
const VAR = [[10, 60, 400], [8, 48, 320], [5, 40, 345], [4, 24, 164], [10, 100, 1090], [6, 30, 174], [5, 25, 145], [4, 20, 116], [10, 80, 690], [8, 40, 232], [5, 30, 200], [6, 48, 420]]
const varItems = VAR.map(([n, sx, sxx], i) => {
  const m = sx / n
  const v = sxx / n - m * m
  return {
    id: 'm4c8s_var_' + i, set: 'm4c8_var',
    prompt: L(`N = ${n}, Σx = ${sx}, Σx² = ${sxx}`, `N = ${n}, Σx = ${sx}, Σx² = ${sxx}`), ask: L('Variance?', 'Varians?'),
    choices: numChoices(v, [sxx / n, m * m, Math.sqrt(v)]), answer: 'a',
    why: L(`${fmt(sxx / n)} − ${fmt(m)}² = ${fmt(v)}`, `${fmt(sxx / n)} − ${fmt(m)}² = ${fmt(v)}`),
  }
})

/* --- New standard deviation: [σ, op, k]  op: '+' (add k to each value) | '×' (multiply each value by k) --- */
const CHG = [[3, '+', 5], [2, '×', 3], [4, '+', 10], [1.5, '×', 2], [5, '×', 4], [2.5, '+', 7], [6, '×', 0.5], [3, '×', 3], [4, '+', 4], [1.2, '×', 5], [7, '+', 2], [2, '×', 10]]
const chgItems = CHG.map(([s, op, k], i) => {
  const right = op === '+' ? s : s * k
  const wrongs = op === '+' ? [s + k, s * k, s - 1] : [s, s * k * k, s + k]
  return {
    id: 'm4c8s_chg_' + i, set: 'm4c8_change',
    prompt: op === '+' ? L(`σ = ${fmt(s)}, add ${fmt(k)} to every value`, `σ = ${fmt(s)}, tambah ${fmt(k)} kepada setiap nilai`) : L(`σ = ${fmt(s)}, multiply every value by ${fmt(k)}`, `σ = ${fmt(s)}, darab setiap nilai dengan ${fmt(k)}`),
    ask: L('New standard deviation?', 'Sisihan piawai baharu?'),
    choices: numChoices(right, wrongs), answer: 'a',
    why: op === '+' ? L('Adding a constant does not change the spread.', 'Menambah pemalar tidak mengubah sebaran.') : L(`σ is multiplied by ${fmt(k)}: ${fmt(right)}`, `σ didarab dengan ${fmt(k)}: ${fmt(right)}`),
  }
})

export const MT4C8_SPEED = [...rangeItems, ...iqrItems, ...varItems, ...chgItems]

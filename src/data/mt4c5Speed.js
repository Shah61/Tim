import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 5: NETWORK IN GRAPH THEORY
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c5_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C5_SPEED_SETS = [
  { id: 'm4c5_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c5_edges', label: L('Edges from degrees', 'Tepi daripada darjah'), sub: L('Sum of degrees = 2 × edges', 'Hasil tambah darjah = 2 × tepi') },
  { id: 'm4c5_tree', label: L('Tree count', 'Kiraan pokok'), sub: L('Edges = vertices − 1', 'Tepi = bucu − 1') },
  { id: 'm4c5_kind', label: L('Which graph?', 'Graf yang mana?'), sub: L('Directed, weighted or neither', 'Terarah, berpemberat atau tidak') },
  { id: 'm4c5_path', label: L('Shortest route', 'Laluan terpendek'), sub: L('Direct, or the long way round?', 'Terus, atau ikut jalan jauh?') },
]

const KEYS = 'abcd'
function four(right, wrong) {
  const out = [right]
  for (const w of wrong) if (out.length < 4 && !out.includes(w)) out.push(w)
  return out
}
const choiceList = (labels) => labels.map((x, i) => ({ key: KEYS[i], label: L(String(x), String(x)) }))

/* --- Edges from degrees --- */
const DEG = [[1, 2, 2, 3, 3, 3], [2, 2, 2, 2], [3, 3, 3, 3], [1, 1, 2, 2], [4, 3, 3, 2, 2], [1, 2, 3, 4, 4, 2], [2, 3, 3, 4], [5, 3, 3, 3, 2], [4, 4, 4, 4, 4], [1, 1, 1, 3], [2, 4, 4, 3, 3, 2], [6, 2, 2, 2, 2, 2]]
const edgeItems = DEG.map((d, i) => {
  const sum = d.reduce((a, b) => a + b, 0)
  const e = sum / 2
  return {
    id: 'm4c5s_edges_' + i, set: 'm4c5_edges',
    prompt: L(`Degrees: ${d.join(', ')}`, `Darjah: ${d.join(', ')}`),
    ask: L('How many edges?', 'Berapa tepi?'),
    choices: choiceList(four(e, [sum, d.length, e + 1, e - 1])), answer: 'a',
    why: L(`Sum = ${sum}, and ${sum} ÷ 2 = ${e}.`, `Hasil tambah = ${sum}, dan ${sum} ÷ 2 = ${e}.`),
  }
})

/* --- Trees: [given, n, asks for edges?] --- */
const TREE = [[9, true], [12, false], [5, true], [20, false], [15, true], [7, false], [30, true], [3, false], [11, true], [18, false], [100, true], [24, false]]
const treeItems = TREE.map(([n, askEdges], i) => {
  const right = askEdges ? n - 1 : n + 1
  return {
    id: 'm4c5s_tree_' + i, set: 'm4c5_tree',
    prompt: askEdges ? L(`A tree has ${n} vertices.`, `Sebuah pokok mempunyai ${n} bucu.`) : L(`A tree has ${n} edges.`, `Sebuah pokok mempunyai ${n} tepi.`),
    ask: askEdges ? L('How many edges?', 'Berapa tepi?') : L('How many vertices?', 'Berapa bucu?'),
    choices: choiceList(four(right, askEdges ? [n, n + 1, 2 * n] : [n, n - 1, 2 * n])), answer: 'a',
    why: askEdges ? L(`Edges = ${n} − 1 = ${right}.`, `Tepi = ${n} − 1 = ${right}.`) : L(`Vertices = ${n} + 1 = ${right}.`, `Bucu = ${n} + 1 = ${right}.`),
  }
})

/* --- Which graph? --- */
const KINDS = [
  { key: 'u', label: L('Undirected', 'Tak terarah') },
  { key: 'd', label: L('Directed', 'Terarah') },
  { key: 'w', label: L('Weighted', 'Berpemberat') },
  { key: 'dw', label: L('Directed & weighted', 'Terarah & berpemberat') },
]
const KIND_WHY = {
  u: ['Two-way links with no numbers.', 'Hubungan dua hala tanpa nombor.'],
  d: ['One-way links with no numbers.', 'Hubungan sehala tanpa nombor.'],
  w: ['Two-way links carrying numbers.', 'Hubungan dua hala yang membawa nombor.'],
  dw: ['One-way links carrying numbers.', 'Hubungan sehala yang membawa nombor.'],
}
const KIND = [
  ['Friends in a class', 'Kawan dalam sebuah kelas', 'u'],
  ['Who follows whom on social media', 'Siapa mengikuti siapa di media sosial', 'd'],
  ['Road distances between towns', 'Jarak jalan antara bandar', 'w'],
  ['One-way flights with fares', 'Penerbangan sehala dengan tambang', 'dw'],
  ['Countries that share a border', 'Negara yang berkongsi sempadan', 'u'],
  ['One-way streets in a town centre', 'Jalan sehala di pusat bandar', 'd'],
  ['Cable cost between buildings', 'Kos kabel antara bangunan', 'w'],
  ['Pipes carrying water downhill, with flow rates', 'Paip yang mengalirkan air menuruni bukit, dengan kadar aliran', 'dw'],
  ['A food chain: who eats whom', 'Rantai makanan: siapa makan siapa', 'd'],
  ['Walking times between classrooms', 'Masa berjalan antara bilik darjah', 'w'],
  ['Handshakes at a meeting', 'Jabat tangan dalam mesyuarat', 'u'],
  ['One-way bus routes with journey times', 'Laluan bas sehala dengan masa perjalanan', 'dw'],
]
const kindItems = KIND.map(([en, ms, k], i) => ({
  id: 'm4c5s_kind_' + i, set: 'm4c5_kind', prompt: L(en, ms), ask: L('Best graph to model it?', 'Graf terbaik untuk memodelkannya?'),
  choices: KINDS, answer: k, why: L(...KIND_WHY[k]), fixed: true,
}))

/* --- Shortest route on a triangle: [A–B, B–C, A–C] --- */
const TRI = [[4, 3, 9], [2, 5, 6], [6, 6, 10], [3, 4, 7], [5, 2, 8], [7, 1, 9], [2, 2, 5], [8, 3, 10], [1, 6, 6], [4, 4, 9], [3, 5, 9], [6, 3, 8]]
const pathItems = TRI.map(([ab, bc, ac], i) => {
  const round = ab + bc
  const right = Math.min(ac, round)
  return {
    id: 'm4c5s_path_' + i, set: 'm4c5_path',
    prompt: L(`A–B ${ab} km, B–C ${bc} km, A–C ${ac} km`, `A–B ${ab} km, B–C ${bc} km, A–C ${ac} km`),
    ask: L('Shortest distance from A to C?', 'Jarak terpendek dari A ke C?'),
    choices: choiceList(four(`${right} km`, [`${Math.max(ac, round)} km`, `${ab + bc + ac} km`, `${right + 1} km`, `${right - 1} km`])), answer: 'a',
    why: round < ac
      ? L(`Through B: ${ab} + ${bc} = ${round} km, shorter than ${ac} km.`, `Melalui B: ${ab} + ${bc} = ${round} km, lebih pendek daripada ${ac} km.`)
      : L(`Direct: ${ac} km. Through B is ${round} km.`, `Terus: ${ac} km. Melalui B ialah ${round} km.`),
  }
})

export const MT4C5_SPEED = [...edgeItems, ...treeItems, ...kindItems, ...pathItems]

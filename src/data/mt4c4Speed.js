import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 4: OPERATIONS ON SETS
   Every answer is computed from the sets in the tables, so the keys cannot drift.
   Set ids carry the m4c4_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C4_SPEED_SETS = [
  { id: 'm4c4_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c4_int', label: L('Find the intersection', 'Cari persilangan'), sub: L('In both sets', 'Dalam kedua-dua set') },
  { id: 'm4c4_uni', label: L('Count the union', 'Bilang kesatuan'), sub: L('n(A) + n(B) − n(A ∩ B)', 'n(A) + n(B) − n(A ∩ B)') },
  { id: 'm4c4_comp', label: L('Find the complement', 'Cari pelengkap'), sub: L('ξ = {1, 2, …, 10}', 'ξ = {1, 2, …, 10}') },
  { id: 'm4c4_reg', label: L('Name the region', 'Namakan rantau'), sub: L('Words to set notation', 'Perkataan kepada tatatanda set') },
]

const show = (s) => (s.length ? `{${s.join(', ')}}` : '{ }')
const inter = (a, b) => a.filter((x) => b.includes(x))
const union = (a, b) => [...new Set([...a, ...b])].sort((x, y) => x - y)
const minus = (a, b) => a.filter((x) => !b.includes(x))
/** four distinct labels: the answer first, then the first distractors that differ */
function four(right, wrong) {
  const out = [right]
  for (const w of wrong) if (out.length < 4 && !out.includes(w)) out.push(w)
  return out
}
const KEYS = 'abcd'
const choiceList = (labels) => labels.map((label, i) => ({ key: KEYS[i], label: L(label, label) }))

/* --- Intersection: [A, B] --- */
const PAIRS = [
  [[1, 2, 3, 4], [3, 4, 5, 6]],
  [[2, 4, 6, 8], [4, 8, 12]],
  [[1, 3, 5, 7, 9], [3, 6, 9]],
  [[5, 10, 15, 20], [10, 20, 30]],
  [[2, 3, 5, 7], [1, 3, 5, 9]],
  [[1, 4, 9, 16], [1, 2, 4, 8, 16]],
  [[6, 7, 8], [7, 8, 9, 10]],
  [[3, 6, 9, 12], [2, 4, 6, 8, 10, 12]],
  [[11, 13, 17, 19], [13, 15, 17]],
  [[2, 4, 6], [1, 3, 5, 6]],
  [[1, 2, 3, 6], [1, 2, 4, 8]],
  [[10, 12, 14, 16], [12, 15, 16, 18]],
]
const intItems = PAIRS.map(([a, b], i) => {
  const right = inter(a, b)
  const labels = four(show(right), [show(union(a, b)), show(minus(a, b)), show(minus(b, a)), show(right.slice(1)), show(a)])
  return {
    id: 'm4c4s_int_' + i, set: 'm4c4_int',
    prompt: L(`A = ${show(a)}, B = ${show(b)}`, `A = ${show(a)}, B = ${show(b)}`),
    ask: L('A ∩ B = ?', 'A ∩ B = ?'),
    choices: choiceList(labels), answer: 'a',
    why: L(`Only ${show(right)} is in both sets.`, `Hanya ${show(right)} ada dalam kedua-dua set.`),
  }
})

/* --- Count the union: [n(A), n(B), n(A ∩ B)] --- */
const COUNTS = [[15, 12, 5], [20, 14, 6], [9, 8, 3], [25, 18, 7], [30, 22, 10], [11, 7, 4], [16, 16, 9], [28, 13, 8], [40, 25, 15], [12, 9, 2], [18, 21, 11], [33, 17, 6]]
const uniItems = COUNTS.map(([a, b, ab], i) => {
  const right = a + b - ab
  const labels = four(String(right), [String(a + b), String(a + b + ab), String(right - 1), String(right + 1)])
  return {
    id: 'm4c4s_uni_' + i, set: 'm4c4_uni',
    prompt: L(`n(A) = ${a}, n(B) = ${b}, n(A ∩ B) = ${ab}`, `n(A) = ${a}, n(B) = ${b}, n(A ∩ B) = ${ab}`),
    ask: L('n(A ∪ B) = ?', 'n(A ∪ B) = ?'),
    choices: choiceList(labels), answer: 'a',
    why: L(`${a} + ${b} − ${ab} = ${right}. The overlap is taken away once.`, `${a} + ${b} − ${ab} = ${right}. Kawasan bertindih ditolak sekali.`),
  }
})

/* --- Complement in ξ = {1, …, 10} --- */
const XI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const COMP = [
  [1, 2, 3, 4, 5], [2, 4, 6, 8, 10], [1, 3, 5, 7, 9], [3, 6, 9], [1, 4, 9], [2, 3, 5, 7],
  [5, 10], [1, 2, 3, 4, 5, 6, 7], [4, 5, 6], [1, 10], [6, 7, 8, 9, 10], [2, 4, 8],
]
const compItems = COMP.map((a, i) => {
  const right = minus(XI, a)
  const labels = four(show(right), [show(a), show(right.slice(1)), show(union(right, [a[0]])), show(right.slice(0, -1))])
  return {
    id: 'm4c4s_comp_' + i, set: 'm4c4_comp',
    prompt: L(`A = ${show(a)}`, `A = ${show(a)}`),
    ask: L("A' = ?", "A' = ?"),
    choices: choiceList(labels), answer: 'a',
    why: L(`A' is everything in ξ outside A: ${show(right)}.`, `A' ialah semua dalam ξ di luar A: ${show(right)}.`),
  }
})

/* --- Name the region: [en, ms, answer, wrong…] --- */
const REG = [
  ['In A and in B', 'Dalam A dan dalam B', 'A ∩ B', ['A ∪ B', "A ∩ B'", "(A ∩ B)'"]],
  ['In A or in B (or both)', 'Dalam A atau dalam B (atau kedua-duanya)', 'A ∪ B', ['A ∩ B', "(A ∪ B)'", "A' ∪ B"]],
  ['In A but not in B', 'Dalam A tetapi bukan dalam B', "A ∩ B'", ["A' ∩ B", 'A ∩ B', "A ∪ B'"]],
  ['In B but not in A', 'Dalam B tetapi bukan dalam A', "A' ∩ B", ["A ∩ B'", 'A ∩ B', "(A ∪ B)'"]],
  ['Outside both A and B', 'Di luar A dan B', "(A ∪ B)'", ["(A ∩ B)'", "A ∩ B'", 'A ∪ B']],
  ['Not in both A and B at once', 'Bukan dalam A dan B serentak', "(A ∩ B)'", ["(A ∪ B)'", 'A ∩ B', "A' ∩ B"]],
  ['Everything outside A', 'Semua di luar A', "A'", ["B'", "(A ∪ B)'", "A ∩ B'"]],
  ['In all three of A, B and C', 'Dalam ketiga-tiga A, B dan C', 'A ∩ B ∩ C', ['A ∪ B ∪ C', '(A ∩ B) ∪ C', "A ∩ B ∩ C'"]],
  ['In A and B, but not in C', 'Dalam A dan B, tetapi bukan dalam C', "A ∩ B ∩ C'", ['A ∩ B ∩ C', "(A ∪ B) ∩ C'", "A ∩ B' ∩ C"]],
  ['In C only', 'Dalam C sahaja', "(A ∪ B)' ∩ C", ["(A ∩ B)' ∩ C", "A' ∩ C", 'C']],
  ['In at least one of A, B and C', 'Dalam sekurang-kurangnya satu daripada A, B dan C', 'A ∪ B ∪ C', ['A ∩ B ∩ C', "(A ∪ B ∪ C)'", '(A ∪ B) ∩ C']],
  ['In C, and also in A or B', 'Dalam C, dan juga dalam A atau B', '(A ∪ B) ∩ C', ['A ∪ (B ∩ C)', 'A ∩ B ∩ C', '(A ∩ B) ∪ C']],
  ['All of A, plus the overlap of B and C', 'Seluruh A, serta kawasan bertindih B dan C', 'A ∪ (B ∩ C)', ['(A ∪ B) ∩ C', 'A ∩ (B ∪ C)', 'A ∪ B ∪ C']],
]
const regItems = REG.map(([en, ms, right, wrong], i) => ({
  id: 'm4c4s_reg_' + i, set: 'm4c4_reg',
  prompt: L(en, ms),
  ask: L('Which set is it?', 'Set yang mana?'),
  choices: choiceList([right, ...wrong]), answer: 'a',
  why: L(`"${en}" is written ${right}.`, `"${ms}" ditulis ${right}.`),
}))

export const MT4C4_SPEED = [...intItems, ...uniItems, ...compItems, ...regItems]

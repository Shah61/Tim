import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 6: LINEAR INEQUALITIES IN TWO VARIABLES
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c6_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C6_SPEED_SETS = [
  { id: 'm4c6_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c6_word', label: L('Pick the sign', 'Pilih simbol'), sub: L('At most, at least, more, less', 'Paling banyak, sekurang-kurangnya, lebih, kurang') },
  { id: 'm4c6_test', label: L('In or out?', 'Dalam atau luar?'), sub: L('Does the point satisfy it?', 'Adakah titik memuaskannya?') },
  { id: 'm4c6_line', label: L('Draw it', 'Lukisnya'), sub: L('Solid or dashed, above or below', 'Padu atau putus-putus, atas atau bawah') },
  { id: 'm4c6_flip', label: L('Make y the subject', 'Jadikan y perkara rumus'), sub: L('Watch the negative', 'Awas tanda negatif') },
]

const SIGNS = [
  { key: 'lt', label: L('<', '<') }, { key: 'le', label: L('≤', '≤') },
  { key: 'gt', label: L('>', '>') }, { key: 'ge', label: L('≥', '≥') },
]
const SYM = { lt: '<', le: '≤', gt: '>', ge: '≥' }
const holds = (l, op, r) => (op === 'lt' ? l < r : op === 'le' ? l <= r : op === 'gt' ? l > r : l >= r)

/* --- Pick the sign --- */
const WORD = [
  ['at most 30', 'paling banyak 30', 'le'], ['at least 30', 'sekurang-kurangnya 30', 'ge'],
  ['more than 30', 'lebih daripada 30', 'gt'], ['less than 30', 'kurang daripada 30', 'lt'],
  ['not more than 30', 'tidak lebih daripada 30', 'le'], ['not less than 30', 'tidak kurang daripada 30', 'ge'],
  ['a maximum of 30', 'maksimum 30', 'le'], ['a minimum of 30', 'minimum 30', 'ge'],
  ['over 30', 'melebihi 30', 'gt'], ['below 30', 'di bawah 30', 'lt'],
  ['no more than 30', 'tidak melebihi 30', 'le'], ['30 or more', '30 atau lebih', 'ge'],
]
const wordItems = WORD.map(([en, ms, k], i) => ({
  id: 'm4c6s_word_' + i, set: 'm4c6_word',
  prompt: L(`x + y is ${en}`, `x + y ${ms}`), ask: L('Which sign?', 'Simbol apa?'),
  choices: SIGNS, answer: k, fixed: true,
  why: L(`"${en}" → x + y ${SYM[k]} 30`, `"${ms}" → x + y ${SYM[k]} 30`),
}))

/* --- In or out: [m, c, op, px, py] for y op mx + c --- */
const lineText = (m, c) => {
  const mx = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${String(m).replace('-', '−')}x`
  if (!mx) return String(c).replace('-', '−')
  return c === 0 ? mx : `${mx} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`
}
const pt = (x, y) => `(${String(x).replace('-', '−')}, ${String(y).replace('-', '−')})`
const TEST = [
  [2, -1, 'gt', 0, 0], [2, -1, 'gt', 2, 3], [1, 2, 'le', 1, 3], [1, 2, 'lt', 1, 3], [-1, 4, 'ge', 3, 2], [-1, 4, 'gt', 1, 2],
  [3, 0, 'lt', 1, 2], [0, 5, 'le', 4, 5], [0, 5, 'lt', 4, 5], [-2, 6, 'le', 2, 1], [1, -3, 'ge', 0, -4], [2, 1, 'gt', -1, 0],
]
const YN = [{ key: 'y', label: L('Yes, in the region', 'Ya, dalam rantau') }, { key: 'n', label: L('No, outside', 'Tidak, di luar') }]
const testItems = TEST.map(([m, c, op, x, y], i) => {
  const rhs = m * x + c
  const ok = holds(y, op, rhs)
  return {
    id: 'm4c6s_test_' + i, set: 'm4c6_test',
    prompt: L(`y ${SYM[op]} ${lineText(m, c)} at ${pt(x, y)}`, `y ${SYM[op]} ${lineText(m, c)} pada ${pt(x, y)}`),
    ask: L('Does the point satisfy it?', 'Adakah titik memuaskannya?'),
    choices: YN, answer: ok ? 'y' : 'n', fixed: true,
    why: L(`${String(y).replace('-', '−')} ${SYM[op]} ${String(rhs).replace('-', '−')} is ${ok ? 'true' : 'false'}.`, `${String(y).replace('-', '−')} ${SYM[op]} ${String(rhs).replace('-', '−')} ${ok ? 'benar' : 'palsu'}.`),
  }
})

/* --- Draw it --- */
const DRAW = [
  { key: 'sa', label: L('Solid, shade above', 'Padu, lorek atas') }, { key: 'sb', label: L('Solid, shade below', 'Padu, lorek bawah') },
  { key: 'da', label: L('Dashed, shade above', 'Putus-putus, lorek atas') }, { key: 'db', label: L('Dashed, shade below', 'Putus-putus, lorek bawah') },
]
const LINE = [[2, 1, 'gt'], [-1, 4, 'le'], [3, 0, 'ge'], [1, -2, 'lt'], [0, 3, 'le'], [-2, 5, 'gt'], [1, 0, 'lt'], [4, -1, 'ge'], [-1, 0, 'gt'], [0, -2, 'ge'], [2, 3, 'le'], [-3, 2, 'lt']]
const lineItems = LINE.map(([m, c, op], i) => {
  const solid = op === 'le' || op === 'ge'
  const above = op === 'gt' || op === 'ge'
  return {
    id: 'm4c6s_line_' + i, set: 'm4c6_line',
    prompt: L(`y ${SYM[op]} ${lineText(m, c)}`, `y ${SYM[op]} ${lineText(m, c)}`),
    ask: L('How is it drawn?', 'Bagaimana ia dilukis?'),
    choices: DRAW, answer: (solid ? 's' : 'd') + (above ? 'a' : 'b'), fixed: true,
    why: L(`${SYM[op]}: ${solid ? 'solid' : 'dashed'} line, ${above ? 'above' : 'below'}.`, `${SYM[op]}: garis ${solid ? 'padu' : 'putus-putus'}, ${above ? 'atas' : 'bawah'}.`),
  }
})

/* --- Make y the subject: [k, op, m, c] means  k·y op mx + c  (k divides m and c) --- */
const FLIP_OP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' }
const kyText = (k) => (k === 1 ? 'y' : k === -1 ? '−y' : `${String(k).replace('-', '−')}y`)
const FLIP = [[-1, 'lt', 1, -3], [2, 'ge', 4, 6], [-2, 'le', 4, -2], [3, 'gt', -6, 9], [-1, 'ge', -2, 5], [-3, 'lt', 3, 6], [2, 'lt', -2, 8], [-1, 'gt', 1, 0], [4, 'le', 8, -4], [-2, 'gt', -6, 4], [5, 'ge', 5, 10], [-4, 'le', 8, 12]]
const flipItems = FLIP.map(([k, op, m, c], i) => {
  const op2 = k < 0 ? FLIP_OP[op] : op
  const right = `y ${SYM[op2]} ${lineText(m / k, c / k)}`
  const kept = `y ${SYM[k < 0 ? op : FLIP_OP[op]]} ${lineText(m / k, c / k)}`
  const noDiv = `y ${SYM[op2]} ${lineText(m, c)}`
  const halfDiv = `y ${SYM[op2]} ${lineText(m / k, c)}`
  const labels = [right]
  for (const w of [kept, noDiv, halfDiv, `y ${SYM[FLIP_OP[op2]]} ${lineText(m, c)}`]) if (labels.length < 4 && !labels.includes(w)) labels.push(w)
  return {
    id: 'm4c6s_flip_' + i, set: 'm4c6_flip',
    prompt: L(`${kyText(k)} ${SYM[op]} ${lineText(m, c)}`, `${kyText(k)} ${SYM[op]} ${lineText(m, c)}`),
    ask: L('Which is the same?', 'Yang mana sama?'),
    choices: labels.map((x, j) => ({ key: 'abcd'[j], label: L(x, x) })), answer: 'a',
    why: k < 0
      ? L(`Divide by ${String(k).replace('-', '−')}: negative, so the sign reverses.`, `Bahagi dengan ${String(k).replace('-', '−')}: negatif, maka simbol diterbalikkan.`)
      : L(`Divide by ${k}: positive, so the sign stays.`, `Bahagi dengan ${k}: positif, maka simbol kekal.`),
  }
})

export const MT4C6_SPEED = [...wordItems, ...testItems, ...lineItems, ...flipItems]

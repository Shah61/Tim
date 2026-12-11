import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 1: QUADRATIC FUNCTIONS AND EQUATIONS
   Answers are worked out in code from small tables, so they cannot drift from the question.
   Set ids carry the m4c1_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const MT4C1_SPEED_SETS = [
  { id: 'm4c1_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c1_quad', label: L('Quadratic or not?', 'Kuadratik atau bukan?'), sub: L('Spot the quadratic expression', 'Kenal pasti ungkapan kuadratik') },
  { id: 'm4c1_turn', label: L('Max or min?', 'Maks atau min?'), sub: L('Read the sign of a', 'Baca tanda a') },
  { id: 'm4c1_root', label: L('Read the roots', 'Baca punca'), sub: L('From factorised form', 'Daripada bentuk terfaktor') },
  { id: 'm4c1_axis', label: L('Axis & intercept', 'Paksi & pintasan'), sub: L('Axis of symmetry and y-intercept', 'Paksi simetri dan pintasan-y') },
]

const num = (n) => (n < 0 ? '−' + Math.abs(n) : String(n))
const term = (k, v, first) => {
  if (k === 0) return ''
  const sign = k < 0 ? (first ? '−' : ' − ') : first ? '' : ' + '
  const a = Math.abs(k)
  return sign + (a === 1 && v ? '' : a) + v
}
const poly = (a, b, c) => (term(a, 'x²', true) + term(b, 'x', false) + term(c, '', false)) || '0'
const bracket = (r) => (r < 0 ? `(x + ${-r})` : `(x − ${r})`)

/* --- Quadratic or not? [expression, quadratic?, why en, ms] --- */
const QUAD = [
  ['3x² − 2x + 1', true, 'One variable, highest power 2.', 'Satu pemboleh ubah, kuasa tertinggi 2.'],
  ['x³ + x', false, 'Highest power is 3.', 'Kuasa tertinggi ialah 3.'],
  ['7 − x²', true, 'a = −1, b = 0, c = 7.', 'a = −1, b = 0, c = 7.'],
  ['2/x² + 3', false, '2/x² = 2x⁻²: a negative power.', '2/x² = 2x⁻²: kuasa negatif.'],
  ['½x² + 4x', true, 'A fraction coefficient is fine.', 'Pekali pecahan dibenarkan.'],
  ['x² + 2xy', false, 'Two variables, x and y.', 'Dua pemboleh ubah, x dan y.'],
  ['(x + 2)(x − 5)', true, 'It expands to x² − 3x − 10.', 'Ia dikembangkan menjadi x² − 3x − 10.'],
  ['5x − 3', false, 'Highest power is 1: linear.', 'Kuasa tertinggi 1: linear.'],
  ['√x + x²', false, '√x is not a whole-number power.', '√x bukan kuasa nombor bulat.'],
  ['−4x²', true, 'b = 0 and c = 0 are allowed.', 'b = 0 dan c = 0 dibenarkan.'],
  ['x(x + 1)', true, 'x² + x.', 'x² + x.'],
  ['x² − 1/x', false, '1/x = x⁻¹.', '1/x = x⁻¹.'],
  ['0.5x² − x', true, 'One variable, highest power 2.', 'Satu pemboleh ubah, kuasa tertinggi 2.'],
  ['x⁴ − x²', false, 'Highest power is 4.', 'Kuasa tertinggi ialah 4.'],
]
const QUAD_CHOICES = [{ key: 'y', label: L('Quadratic', 'Kuadratik') }, { key: 'n', label: L('Not quadratic', 'Bukan kuadratik') }]

/* --- Max or min? [a, b, c] --- */
const TURN = [[1, -4, 3], [-1, 2, 5], [2, 0, -7], [-3, 6, 1], [-1, 0, 9], [4, 1, 0], [-2, -5, 3], [1, 6, 0], [-5, 0, 0], [3, -1, -2], [-1, -1, 1], [6, 2, 5]]
const TURN_CHOICES = [{ key: 'max', label: L('Maximum point', 'Titik maksimum') }, { key: 'min', label: L('Minimum point', 'Titik minimum') }]

/* --- Read the roots: [p, q] for (x − p)(x − q) = 0 (non-zero, different sizes) --- */
const ROOT = [[3, -5], [-2, 7], [4, 1], [-6, -1], [2, -3], [5, 8], [-4, 9], [1, -7], [-3, -8], [6, -2], [9, 2], [-5, 4]]
const rootLabel = (p, q) => L(`x = ${num(p)} or x = ${num(q)}`, `x = ${num(p)} atau x = ${num(q)}`)

/* --- Axis & intercept: [root p, root q, ask] → axis x = (p+q)/2, or y-intercept c of y = (x − p)(x − q) --- */
const AXIS = [[1, 5, 'axis'], [-3, 1, 'axis'], [-2, 6, 'axis'], [0, 8, 'axis'], [-7, -1, 'axis'], [2, 4, 'axis'], [-4, 4, 'axis'],
  [2, 3, 'c'], [-1, 4, 'c'], [-2, -5, 'c'], [3, -3, 'c'], [-6, 1, 'c'], [5, 2, 'c']]

const uniq = (arr) => [...new Set(arr)]
const pickWrong = (right, pool) => uniq(pool.filter((v) => v !== right)).slice(0, 3)

export const MT4C1_SPEED = [
  ...QUAD.map(([expr, ok, en, ms], i) => ({
    id: 'm4c1s_quad_' + i,
    set: 'm4c1_quad',
    prompt: L(expr, expr),
    ask: L('Is it a quadratic expression?', 'Adakah ia ungkapan kuadratik?'),
    choices: QUAD_CHOICES,
    answer: ok ? 'y' : 'n',
    why: L(en, ms),
    fixed: true,
  })),
  ...TURN.map(([a, b, c], i) => ({
    id: 'm4c1s_turn_' + i,
    set: 'm4c1_turn',
    prompt: L(`y = ${poly(a, b, c)}`, `y = ${poly(a, b, c)}`),
    ask: L('Maximum or minimum point?', 'Titik maksimum atau minimum?'),
    choices: TURN_CHOICES,
    answer: a < 0 ? 'max' : 'min',
    why: a < 0 ? L(`a = ${num(a)} < 0: ∩ shape.`, `a = ${num(a)} < 0: bentuk ∩.`) : L(`a = ${a} > 0: ∪ shape.`, `a = ${a} > 0: bentuk ∪.`),
    fixed: true,
  })),
  ...ROOT.map(([p, q], i) => ({
    id: 'm4c1s_root_' + i,
    set: 'm4c1_root',
    prompt: L(`${bracket(p)}${bracket(q)} = 0`, `${bracket(p)}${bracket(q)} = 0`),
    ask: L('What are the roots?', 'Apakah punca-puncanya?'),
    choices: [
      { key: 'ok', label: rootLabel(p, q) },
      { key: 'w0', label: rootLabel(-p, -q) },
      { key: 'w1', label: rootLabel(-p, q) },
      { key: 'w2', label: rootLabel(p, -q) },
    ],
    answer: 'ok',
    why: L(`Each bracket = 0. Signs flip: ${bracket(p)} gives ${num(p)}.`, `Setiap kurungan = 0. Tanda bertukar: ${bracket(p)} memberi ${num(p)}.`),
  })),
  ...AXIS.map(([p, q, kind], i) => {
    const b = -(p + q), c = p * q
    const eq = `y = ${poly(1, b, c)}`
    if (kind === 'axis') {
      const right = (p + q) / 2
      const wrong = pickWrong(right, [p + q, -right, q - p, right + 1, (q - p) / 2])
      return {
        id: 'm4c1s_axis_' + i,
        set: 'm4c1_axis',
        prompt: L(`Roots ${num(p)} and ${num(q)}`, `Punca ${num(p)} dan ${num(q)}`),
        ask: L('Axis of symmetry?', 'Paksi simetri?'),
        choices: [right, ...wrong].map((v, k) => ({ key: k ? 'w' + k : 'ok', label: L(`x = ${num(v)}`, `x = ${num(v)}`) })),
        answer: 'ok',
        why: L(`(${num(p)} + ${num(q)}) ÷ 2 = ${num(right)}.`, `(${num(p)} + ${num(q)}) ÷ 2 = ${num(right)}.`),
      }
    }
    const wrong = pickWrong(c, [-c, b, -b, p + q, c + 1])
    return {
      id: 'm4c1s_axis_' + i,
      set: 'm4c1_axis',
      prompt: L(eq, eq),
      ask: L('y-intercept?', 'Pintasan-y?'),
      choices: [c, ...wrong].map((v, k) => ({ key: k ? 'w' + k : 'ok', label: L(num(v), num(v)) })),
      answer: 'ok',
      why: L(`Put x = 0: y = c = ${num(c)}.`, `Gantikan x = 0: y = c = ${num(c)}.`),
    }
  }),
]

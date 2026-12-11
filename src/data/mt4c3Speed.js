import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 3: LOGICAL REASONING
   Compound statements are built from parts with known truth values, and their truth is computed.
   Set ids carry the m4c3_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C3_SPEED_SETS = [
  { id: 'm4c3_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c3_stmt', label: L('Statement or not?', 'Pernyataan atau bukan?'), sub: L('True or false, not both', 'Benar atau palsu, bukan kedua-duanya') },
  { id: 'm4c3_tv', label: L('True or false?', 'Benar atau palsu?'), sub: L('and, or, if … then', 'dan, atau, jika … maka') },
  { id: 'm4c3_rel', label: L('Name the form', 'Namakan bentuk'), sub: L('Converse, inverse, contrapositive', 'Akas, songsangan, kontrapositif') },
  { id: 'm4c3_arg', label: L('Which argument?', 'Hujah yang mana?'), sub: L('Form I, II, III or inductive', 'Bentuk I, II, III atau induktif') },
]

/* --- Statement or not? [en, ms, statement?, why en, ms] --- */
const STMT = [
  ['7 is a prime number.', '7 ialah nombor perdana.', true, 'It is true.', 'Ia benar.'],
  ['4 + 5 = 10', '4 + 5 = 10', true, 'It is false, but still a statement.', 'Ia palsu, tetapi masih pernyataan.'],
  ['x + 3 = 5', 'x + 3 = 5', false, 'Its truth depends on x.', 'Kebenarannya bergantung pada x.'],
  ['Close the door.', 'Tutup pintu itu.', false, 'An order is neither true nor false.', 'Arahan bukan benar atau palsu.'],
  ['Is 9 a square number?', 'Adakah 9 nombor kuasa dua?', false, 'A question has no truth value.', 'Soalan tiada nilai kebenaran.'],
  ['All squares are rectangles.', 'Semua segi empat sama ialah segi empat tepat.', true, 'It is true.', 'Ia benar.'],
  ['Some prime numbers are even.', 'Sebilangan nombor perdana ialah nombor genap.', true, 'True: 2.', 'Benar: 2.'],
  ['2y − 1 > 5', '2y − 1 > 5', false, 'Its truth depends on y.', 'Kebenarannya bergantung pada y.'],
  ['What a beautiful graph!', 'Cantiknya graf itu!', false, 'An exclamation is neither true nor false.', 'Seruan bukan benar atau palsu.'],
  ['−3 > −1', '−3 > −1', true, 'It is false, but still a statement.', 'Ia palsu, tetapi masih pernyataan.'],
  ['Solve 2x = 8.', 'Selesaikan 2x = 8.', false, 'An instruction has no truth value.', 'Arahan tiada nilai kebenaran.'],
  ['A hexagon has 6 sides.', 'Heksagon mempunyai 6 sisi.', true, 'It is true.', 'Ia benar.'],
]
const STMT_CHOICES = [{ key: 'y', label: L('Statement', 'Pernyataan') }, { key: 'n', label: L('Not a statement', 'Bukan pernyataan') }]

/* --- True or false? parts: [en, ms, truth] --- */
const P = {
  odd3: ['3 is odd', '3 ialah nombor ganjil', true],
  gt35: ['3 > 5', '3 > 5', false],
  sq9: ['√9 = 3', '√9 = 3', true],
  odd2: ['2 is odd', '2 ialah nombor ganjil', false],
  m4: ['12 is a multiple of 4', '12 ialah gandaan 4', true],
  ev7: ['7 is even', '7 ialah nombor genap', false],
  tri: ['a triangle has 3 sides', 'segi tiga mempunyai 3 sisi', true],
  sq5: ['5² = 10', '5² = 10', false],
}
const TV = [
  ['and', 'odd3', 'sq9'], ['and', 'odd3', 'gt35'], ['and', 'odd2', 'ev7'], ['and', 'm4', 'tri'],
  ['or', 'gt35', 'sq9'], ['or', 'odd2', 'ev7'], ['or', 'm4', 'sq5'], ['or', 'tri', 'odd3'],
  ['if', 'odd3', 'gt35'], ['if', 'gt35', 'odd2'], ['if', 'sq5', 'tri'], ['if', 'm4', 'sq9'], ['if', 'tri', 'ev7'],
]
const TF = [{ key: 't', label: L('True', 'Benar') }, { key: 'f', label: L('False', 'Palsu') }]
const cap = (s) => s[0].toUpperCase() + s.slice(1)
function tvItem([op, a, b], i) {
  const [ae, am, at] = P[a], [be, bm, bt] = P[b]
  const truth = op === 'and' ? at && bt : op === 'or' ? at || bt : !at || bt
  const en = op === 'and' ? `${cap(ae)} and ${be}.` : op === 'or' ? `${cap(ae)} or ${be}.` : `If ${ae}, then ${be}.`
  const ms = op === 'and' ? `${cap(am)} dan ${bm}.` : op === 'or' ? `${cap(am)} atau ${bm}.` : `Jika ${am}, maka ${bm}.`
  const tw = (t) => (t ? ['true', 'benar'] : ['false', 'palsu'])
  const why = op === 'and'
    ? L(`"and" needs both true: ${tw(at)[0]} and ${tw(bt)[0]}.`, `"dan" memerlukan kedua-duanya benar: ${tw(at)[1]} dan ${tw(bt)[1]}.`)
    : op === 'or'
      ? L(`"or" needs one true: ${tw(at)[0]} or ${tw(bt)[0]}.`, `"atau" memerlukan satu benar: ${tw(at)[1]} atau ${tw(bt)[1]}.`)
      : L(at && !bt ? 'A true antecedent with a false consequent: false.' : at ? 'Both parts true: true.' : 'The antecedent is false, so the implication is true.',
        at && !bt ? 'Antejadian benar dengan akibat palsu: palsu.' : at ? 'Kedua-dua bahagian benar: benar.' : 'Antejadian palsu, maka implikasi benar.')
  return { id: 'm4c3s_tv_' + i, set: 'm4c3_tv', prompt: L(en, ms), ask: L('True or false?', 'Benar atau palsu?'), choices: TF, answer: truth ? 't' : 'f', why, fixed: true }
}

/* --- Name the form: [p en, p ms, q en, q ms, ~p en, ~p ms, ~q en, ~q ms] --- */
const REL = [
  ['x = 3', 'x = 3', 'x² = 9', 'x² = 9', 'x ≠ 3', 'x ≠ 3', 'x² ≠ 9', 'x² ≠ 9'],
  ['n is a multiple of 4', 'n ialah gandaan 4', 'n is even', 'n ialah nombor genap', 'n is not a multiple of 4', 'n bukan gandaan 4', 'n is not even', 'n bukan nombor genap'],
  ['x > 4', 'x > 4', 'x > 2', 'x > 2', 'x ≤ 4', 'x ≤ 4', 'x ≤ 2', 'x ≤ 2'],
  ['P is a square', 'P ialah segi empat sama', 'P has 4 sides', 'P mempunyai 4 sisi', 'P is not a square', 'P bukan segi empat sama', 'P does not have 4 sides', 'P tidak mempunyai 4 sisi'],
]
const RELS = [
  { key: 'c', label: L('Converse', 'Akas') },
  { key: 'i', label: L('Inverse', 'Songsangan') },
  { key: 'k', label: L('Contrapositive', 'Kontrapositif') },
]
const REL_WHY = { c: ['Parts swapped, nothing negated.', 'Bahagian ditukar, tiada penafian.'], i: ['Same order, both negated.', 'Susunan sama, kedua-duanya dinafikan.'], k: ['Swapped and both negated.', 'Ditukar dan kedua-duanya dinafikan.'] }

/* --- Which argument? [en, ms, form] --- */
const ARGS = [
  ['All multiples of 6 are multiples of 3. 42 is a multiple of 6. So 42 is a multiple of 3.', 'Semua gandaan 6 ialah gandaan 3. 42 ialah gandaan 6. Maka 42 ialah gandaan 3.', '1'],
  ['If x > 5, then x > 3. 8 > 5. So 8 > 3.', 'Jika x > 5, maka x > 3. 8 > 5. Maka 8 > 3.', '2'],
  ['If n is a multiple of 4, then n is even. 15 is not even. So 15 is not a multiple of 4.', 'Jika n gandaan 4, maka n genap. 15 bukan genap. Maka 15 bukan gandaan 4.', '3'],
  ['3 = 2(1) + 1, 5 = 2(2) + 1, 7 = 2(3) + 1. So the terms are 2n + 1.', '3 = 2(1) + 1, 5 = 2(2) + 1, 7 = 2(3) + 1. Maka sebutannya 2n + 1.', 'i'],
  ['All rhombuses have perpendicular diagonals. PQRS is a rhombus. So PQRS has perpendicular diagonals.', 'Semua rombus mempunyai pepenjuru berserenjang. PQRS ialah rombus. Maka PQRS mempunyai pepenjuru berserenjang.', '1'],
  ['If ABC is equilateral, then each angle is 60°. ABC is equilateral. So each angle is 60°.', 'Jika ABC sama sisi, maka setiap sudut 60°. ABC sama sisi. Maka setiap sudut 60°.', '2'],
  ['If y > 7, then y > 3. y ≤ 3. So y ≤ 7.', 'Jika y > 7, maka y > 3. y ≤ 3. Maka y ≤ 7.', '3'],
  ['The bacteria were 100, 200, 400, 800 in hours 0 to 3. So there are 100(2ⁿ) after n hours.', 'Bakteria ialah 100, 200, 400, 800 pada jam 0 hingga 3. Maka terdapat 100(2ⁿ) selepas n jam.', 'i'],
  ['All even numbers are divisible by 2. 14 is even. So 14 is divisible by 2.', 'Semua nombor genap boleh dibahagi dengan 2. 14 genap. Maka 14 boleh dibahagi dengan 2.', '1'],
  ['If it rains, the field is wet. It rains. So the field is wet.', 'Jika hujan, padang basah. Hujan turun. Maka padang basah.', '2'],
  ['If m is divisible by 10, m ends in 0. 125 does not end in 0. So 125 is not divisible by 10.', 'Jika m boleh dibahagi dengan 10, m berakhir dengan 0. 125 tidak berakhir dengan 0. Maka 125 tidak boleh dibahagi dengan 10.', '3'],
  ['2 = 2(1)², 8 = 2(2)², 18 = 2(3)². So the terms are 2n².', '2 = 2(1)², 8 = 2(2)², 18 = 2(3)². Maka sebutannya 2n².', 'i'],
]
const FORMS = [
  { key: '1', label: L('Form I', 'Bentuk I') },
  { key: '2', label: L('Form II', 'Bentuk II') },
  { key: '3', label: L('Form III', 'Bentuk III') },
  { key: 'i', label: L('Inductive', 'Induktif') },
]
const FORM_WHY = {
  1: ['All A are B; C is A; so C is B.', 'Semua A ialah B; C ialah A; maka C ialah B.'],
  2: ['If p, then q; p; so q.', 'Jika p, maka q; p; maka q.'],
  3: ['If p, then q; not q; so not p.', 'Jika p, maka q; bukan q; maka bukan p.'],
  i: ['Particular cases lead to a general rule.', 'Kes-kes tertentu membawa kepada peraturan umum.'],
}

export const MT4C3_SPEED = [
  ...STMT.map(([en, ms, ok, wen, wms], i) => ({
    id: 'm4c3s_stmt_' + i, set: 'm4c3_stmt', prompt: L(en, ms), ask: L('Is it a statement?', 'Adakah ia pernyataan?'),
    choices: STMT_CHOICES, answer: ok ? 'y' : 'n', why: L(wen, wms), fixed: true,
  })),
  ...TV.map(tvItem),
  ...REL.flatMap(([pe, pm, qe, qm, npe, npm, nqe, nqm], r) => [
    ['c', `If ${qe}, then ${pe}.`, `Jika ${qm}, maka ${pm}.`],
    ['i', `If ${npe}, then ${nqe}.`, `Jika ${npm}, maka ${nqm}.`],
    ['k', `If ${nqe}, then ${npe}.`, `Jika ${nqm}, maka ${npm}.`],
  ].map(([k, en, ms], j) => ({
    id: `m4c3s_rel_${r}_${j}`,
    set: 'm4c3_rel',
    prompt: L(`"If ${pe}, then ${qe}." → "${en}"`, `"Jika ${pm}, maka ${qm}." → "${ms}"`),
    ask: L('Which form is the second one?', 'Bentuk apakah yang kedua?'),
    choices: RELS, answer: k, why: L(...REL_WHY[k]), fixed: true,
  }))),
  ...ARGS.map(([en, ms, k], i) => ({
    id: 'm4c3s_arg_' + i, set: 'm4c3_arg', prompt: L(en, ms), ask: L('Which argument is it?', 'Hujah yang mana?'),
    choices: FORMS, answer: k, why: L(...FORM_WHY[k]), fixed: true,
  })),
]

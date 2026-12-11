import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 9: PROBABILITY OF COMBINED EVENTS
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c9_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C9_SPEED_SETS = [
  { id: 'm4c9_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c9_count', label: L('Count the outcomes', 'Kira kesudahan'), sub: L('n(S) = a × b', 'n(S) = a × b') },
  { id: 'm4c9_and', label: L('A and B', 'A dan B'), sub: L('Independent: multiply', 'Tak bersandar: darab') },
  { id: 'm4c9_or', label: L('A or B', 'A atau B'), sub: L('Add, then take away the overlap', 'Tambah, kemudian tolak pertindihan') },
  { id: 'm4c9_dep', label: L('Depends or not?', 'Bersandar atau tidak?'), sub: L('Independent or dependent', 'Tak bersandar atau bersandar') },
]

const fmt = (n) => String(Math.round(n * 10000) / 10000)
/** right answer first (key 'a'), then distinct wrong values */
function numChoices(right, wrongs) {
  const vals = [right]
  for (const w of [...wrongs, right + 0.1, right + 0.2, right + 0.3]) if (vals.length < 4 && w >= 0 && !vals.some((v) => fmt(v) === fmt(w))) vals.push(w)
  return vals.map((v, j) => ({ key: 'abcd'[j], label: L(fmt(v), fmt(v)) }))
}

/* --- Count the outcomes: [en, ms, a, b] --- */
const COUNT = [
  ['A coin and a dice', 'Syiling dan dadu', 2, 6], ['Two dice', 'Dua dadu', 6, 6], ['Two coins', 'Dua syiling', 2, 2],
  ['A dice and a 4-sector spinner', 'Dadu dan pemutar 4 sektor', 6, 4], ['3 shirts and 4 trousers', '3 baju dan 4 seluar', 3, 4], ['A coin and a 5-sector spinner', 'Syiling dan pemutar 5 sektor', 2, 5],
  ['5 drinks and 3 snacks', '5 minuman dan 3 snek', 5, 3], ['A digit (0–9) and a letter from {X, Y, Z}', 'Digit (0–9) dan huruf daripada {X, Y, Z}', 10, 3], ['A dice and a 3-sector spinner', 'Dadu dan pemutar 3 sektor', 6, 3],
  ['4 routes there and 2 routes back', '4 laluan pergi dan 2 laluan balik', 4, 2], ['A coin and a letter from {P, Q, R, S}', 'Syiling dan huruf daripada {P, Q, R, S}', 2, 4], ['2 starters and 6 main dishes', '2 pembuka selera dan 6 hidangan utama', 2, 6],
]
const countItems = COUNT.map(([en, ms, a, b], i) => ({
  id: 'm4c9s_count_' + i, set: 'm4c9_count',
  prompt: L(en, ms), ask: L('How many outcomes?', 'Berapa kesudahan?'),
  choices: (() => {
    const vals = [a * b]
    for (const w of [a + b, a * b + a, a * a, b * b, a * b - 1, a * b + 1, a * b + 2]) if (vals.length < 4 && !vals.includes(w)) vals.push(w)
    return vals.map((v, j) => ({ key: 'abcd'[j], label: L(String(v), String(v)) }))
  })(),
  answer: 'a',
  why: L(`${a} × ${b} = ${a * b}`, `${a} × ${b} = ${a * b}`),
}))

/* --- A and B, independent: [P(A), P(B)] --- */
const AND = [[0.3, 0.5], [0.8, 0.6], [0.5, 0.5], [0.2, 0.4], [0.9, 0.7], [0.6, 0.5], [0.25, 0.4], [0.1, 0.3], [0.7, 0.8], [0.4, 0.4], [0.5, 0.6], [0.3, 0.9]]
const andItems = AND.map(([a, b], i) => ({
  id: 'm4c9s_and_' + i, set: 'm4c9_and',
  prompt: L(`P(A) = ${a}, P(B) = ${b}, independent`, `P(A) = ${a}, P(B) = ${b}, tak bersandar`),
  ask: L('P(A ∩ B)?', 'P(A ∩ B)?'),
  choices: numChoices(a * b, [a + b, Math.abs(a - b), (1 - a) * (1 - b)]), answer: 'a',
  why: L(`${a} × ${b} = ${fmt(a * b)}`, `${a} × ${b} = ${fmt(a * b)}`),
}))

/* --- A or B: [P(A), P(B), P(A ∩ B)]  (0 means mutually exclusive) --- */
const OR = [[0.5, 0.3, 0.1], [0.4, 0.4, 0.2], [0.25, 0.4, 0], [0.6, 0.5, 0.3], [0.3, 0.3, 0], [0.7, 0.2, 0.1], [0.5, 0.5, 0.25], [0.45, 0.35, 0], [0.6, 0.3, 0.2], [0.2, 0.5, 0.1], [0.55, 0.15, 0], [0.8, 0.4, 0.3]]
const orItems = OR.map(([a, b, ab], i) => {
  const right = a + b - ab
  return {
    id: 'm4c9s_or_' + i, set: 'm4c9_or',
    prompt: ab ? L(`P(A) = ${a}, P(B) = ${b}, P(A ∩ B) = ${ab}`, `P(A) = ${a}, P(B) = ${b}, P(A ∩ B) = ${ab}`) : L(`P(A) = ${a}, P(B) = ${b}, mutually exclusive`, `P(A) = ${a}, P(B) = ${b}, saling eksklusif`),
    ask: L('P(A ∪ B)?', 'P(A ∪ B)?'),
    choices: numChoices(right, ab ? [a + b, a + b + ab, a * b] : [a * b, Math.abs(a - b), 1 - a - b]), answer: 'a',
    why: ab ? L(`${a} + ${b} − ${ab} = ${fmt(right)}`, `${a} + ${b} − ${ab} = ${fmt(right)}`) : L(`No overlap: ${a} + ${b} = ${fmt(right)}`, `Tiada pertindihan: ${a} + ${b} = ${fmt(right)}`),
  }
})

/* --- Independent or dependent: [en, ms, dependent?] --- */
const DEP = [
  ['Toss a coin, then roll a dice', 'Lambung syiling, kemudian lempar dadu', false],
  ['Take 2 sweets from a jar without putting the first back', 'Ambil 2 gula-gula dari balang tanpa memasukkan semula yang pertama', true],
  ['Take a ball, put it back, take another', 'Ambil bola, masukkan semula, ambil lagi', false],
  ['Choose a captain, then a vice-captain from the same team', 'Pilih kapten, kemudian naib kapten daripada pasukan yang sama', true],
  ['Roll a dice twice', 'Lempar dadu dua kali', false],
  ['Draw 2 cards one after another, keeping the first', 'Cabut 2 kad satu demi satu, menyimpan yang pertama', true],
  ['Spin a spinner and toss a coin', 'Putar pemutar dan lambung syiling', false],
  ['Pick 2 pupils from a class for two different posts', 'Pilih 2 murid dari satu kelas untuk dua jawatan berbeza', true],
  ['Rain in Ipoh today and a head on a coin', 'Hujan di Ipoh hari ini dan gambar pada syiling', false],
  ['Pick 2 faulty bulbs from a box, without replacement', 'Pilih 2 mentol rosak dari kotak, tanpa pengembalian', true],
  ['Two friends each roll their own dice', 'Dua sahabat masing-masing melempar dadu sendiri', false],
  ['Eat 2 chocolates from a box one after another', 'Makan 2 coklat dari kotak satu demi satu', true],
]
const DEP_CHOICES = [{ key: 'i', label: L('Independent', 'Tak bersandar') }, { key: 'd', label: L('Dependent', 'Bersandar') }]
const depItems = DEP.map(([en, ms, d], i) => ({
  id: 'm4c9s_dep_' + i, set: 'm4c9_dep',
  prompt: L(en, ms), ask: L('Independent or dependent?', 'Tak bersandar atau bersandar?'),
  choices: DEP_CHOICES, answer: d ? 'd' : 'i', fixed: true,
  why: d ? L('The first result changes what is left for the second.', 'Keputusan pertama mengubah baki bagi yang kedua.') : L('Neither result affects the other.', 'Tiada keputusan mempengaruhi yang lain.'),
}))

export const MT4C9_SPEED = [...countItems, ...andItems, ...orItems, ...depItems]

import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 2: NUMBER BASES
   Every answer is computed with real base conversion, so it cannot be mistyped.
   Wrong choices are the usual slips: digits read backwards, digits not converted, off by one place.
   Set ids carry the m4c2_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C2_SPEED_SETS = [
  { id: 'm4c2_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c2_to10', label: L('To base ten', 'Ke asas sepuluh'), sub: L('Place values, then add', 'Nilai tempat, kemudian tambah') },
  { id: 'm4c2_from10', label: L('From base ten', 'Dari asas sepuluh'), sub: L('Divide and read up', 'Bahagi dan baca ke atas') },
  { id: 'm4c2_valid', label: L('Valid or not?', 'Sah atau tidak?'), sub: L('Digits smaller than the base', 'Digit lebih kecil daripada asas') },
  { id: 'm4c2_short', label: L('Base 2 ↔ base 8', 'Asas 2 ↔ asas 8'), sub: L('Groups of three', 'Kumpulan tiga') },
]

const SUB = '₀₁₂₃₄₅₆₇₈₉'
const sub = (n) => String(n).split('').map((d) => SUB[d]).join('')
const inBase = (v, b) => v.toString(b) + sub(b)
const val = (s, b) => parseInt(s, b)
const rev = (s) => s.split('').reverse().join('')
const same = (s) => L(s, s)

/** right first, then up to three different wrong values (fallbacks fill gaps). */
function four(right, wrongs, fallback) {
  const out = [right]
  for (const w of [...wrongs, ...fallback]) if (w != null && w !== '' && !out.includes(w) && out.length < 4) out.push(w)
  return out.map((s, i) => ({ key: i ? 'w' + i : 'ok', label: same(String(s)) }))
}

/* --- To base ten: [digits, base] --- */
const TO10 = [['1011', 2], ['1101', 2], ['11100', 2], ['213', 4], ['132', 4], ['243', 5], ['1001', 3], ['57', 8], ['144', 8], ['325', 6], ['1110', 2], ['412', 5], ['66', 7], ['2021', 3]]

/* --- From base ten: [value, base] --- */
const FROM10 = [[45, 2], [13, 2], [30, 3], [100, 8], [23, 3], [50, 5], [19, 2], [70, 8], [38, 4], [60, 7], [27, 6], [11, 2]]

/* --- Valid or not? [digits, base] --- */
const VALID = [['3451', 5], ['1201', 3], ['7066', 8], ['1021', 2], ['1011', 2], ['3', 3], ['654', 7], ['2413', 4], ['880', 8], ['555', 6], ['10', 9], ['3302', 3]]
const VALID_CHOICES = [{ key: 'y', label: L('Valid', 'Sah') }, { key: 'n', label: L('Not valid', 'Tidak sah') }]

/* --- Base 2 ↔ base 8: [binary digits] or [octal digits, 'o'] --- */
const SHORT = [['101111'], ['110110'], ['1110101'], ['100011'], ['11010'], ['1000001'], ['57', 'o'], ['724', 'o'], ['36', 'o'], ['105', 'o'], ['61', 'o'], ['407', 'o']]

export const MT4C2_SPEED = [
  ...TO10.map(([d, b], i) => {
    const v = val(d, b)
    return {
      id: 'm4c2s_to10_' + i,
      set: 'm4c2_to10',
      prompt: same(d + sub(b)),
      ask: L('In base ten?', 'Dalam asas sepuluh?'),
      choices: four(v, [val(rev(d), b), Number(d), v + b, v - 1], [v + 1, v + 2]),
      answer: 'ok',
      why: same(d.split('').map((x, k) => `${x} × ${b}${'⁰¹²³⁴⁵⁶'[d.length - 1 - k]}`).join(' + ') + ` = ${v}`),
    }
  }),
  ...FROM10.map(([v, b], i) => {
    const right = v.toString(b)
    return {
      id: 'm4c2s_from10_' + i,
      set: 'm4c2_from10',
      prompt: L(`${v} in base ${b}`, `${v} dalam asas ${b}`),
      ask: L('Which numeral?', 'Angka yang mana?'),
      choices: four(inBase(v, b), [rev(right) + sub(b), inBase(v + 1, b), inBase(v - 1, b), inBase(v + b, b)], []),
      answer: 'ok',
      why: L(`Divide by ${b} and read the remainders bottom up: ${right}${sub(b)} = ${v}.`, `Bahagi dengan ${b} dan baca baki dari bawah ke atas: ${right}${sub(b)} = ${v}.`),
    }
  }),
  ...VALID.map(([d, b], i) => {
    const bad = d.split('').find((x) => Number(x) >= b)
    return {
      id: 'm4c2s_valid_' + i,
      set: 'm4c2_valid',
      prompt: same(d + sub(b)),
      ask: L('Is it a valid number?', 'Adakah ia nombor yang sah?'),
      choices: VALID_CHOICES,
      answer: bad ? 'n' : 'y',
      why: bad
        ? L(`Base ${b} has no digit ${bad}; its digits are 0 to ${b - 1}.`, `Asas ${b} tiada digit ${bad}; digitnya 0 hingga ${b - 1}.`)
        : L(`Every digit is smaller than ${b}.`, `Setiap digit lebih kecil daripada ${b}.`),
      fixed: true,
    }
  }),
  ...SHORT.map(([d, o], i) => {
    if (o) {
      const v = val(d, 8)
      const right = v.toString(2)
      const noPad = d.split('').map((x) => Number(x).toString(2)).join('')
      return {
        id: 'm4c2s_short_' + i,
        set: 'm4c2_short',
        prompt: L(`${d}₈ in base 2`, `${d}₈ dalam asas 2`),
        ask: L('Which numeral?', 'Angka yang mana?'),
        choices: four(right + '₂', [noPad + '₂', rev(right) + '₂', (v + 1).toString(2) + '₂', (v ^ 2).toString(2) + '₂'], []),
        answer: 'ok',
        why: same(d.split('').map((x) => `${x} → ${Number(x).toString(2).padStart(3, '0')}`).join(', ')),
      }
    }
    const v = val(d, 2)
    const left = (d.match(/.{1,3}/g) || []).map((g) => val(g, 2)).join('')
    const groups = d.padStart(Math.ceil(d.length / 3) * 3, '0').match(/.{3}/g)
    return {
      id: 'm4c2s_short_' + i,
      set: 'm4c2_short',
      prompt: L(`${d}₂ in base 8`, `${d}₂ dalam asas 8`),
      ask: L('Which numeral?', 'Angka yang mana?'),
      choices: four(v.toString(8) + '₈', [left + '₈', v + '₈', rev(v.toString(8)) + '₈', (v + 8).toString(8) + '₈'], [(v - 1).toString(8) + '₈', (v + 1).toString(8) + '₈']),
      answer: 'ok',
      why: L(`Group from the right: ${groups.join(' | ')} → ${v.toString(8)}₈.`, `Kumpul dari kanan: ${groups.join(' | ')} → ${v.toString(8)}₈.`),
    }
  }),
]

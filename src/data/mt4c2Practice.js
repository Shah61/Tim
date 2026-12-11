import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 2 · Subtopic practice
   2.1 Number Bases · m4c2_15 – m4c2_29 (15 questions)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.base')
const TABLE1 = L('Table 1', 'Jadual 1')
const DIV = [L('Division', 'Bahagi'), L('Quotient', 'Hasil bahagi'), L('Remainder', 'Baki')]

export const MT4C2_PRACTICE = Object.fromEntries([
  q('m4c2_15', '2.1', 'refresh', ['2.1 Place Value', '2.1 Nilai Tempat'],
    ['**Table 1** shows the number 3652₈. State the **place value** of the digit 6.', '**Jadual 1** menunjukkan nombor 3652₈. Nyatakan **nilai tempat** bagi digit 6.'],
    ['8²', '8¹', '8³', '6²'],
    [
      ['Place values in base 8, from the right: 8⁰, 8¹, 8², 8³.', 'Nilai tempat dalam asas 8, dari kanan: 8⁰, 8¹, 8², 8³.'],
      ['6 is the third digit from the right.', '6 ialah digit ketiga dari kanan.'],
    ],
    ['6 sits in the **8²** place (64). Its digit value would be 6 × 8² = 384. 6² mixes up the digit and the base.', '6 berada di tempat **8²** (64). Nilai digitnya ialah 6 × 8² = 384. 6² mengelirukan digit dengan asas.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Digit', 'Digit'), '3', '6', '5', '2'], rows: [[L('Place value', 'Nilai tempat'), '?', '?', '?', '?']] } }),

  q('m4c2_16', '2.1', 'refresh', ['2.1 Digit Value', '2.1 Nilai Digit'],
    ['**Table 1** shows 1423₆. Find the value of the digit 4, in base ten.', '**Jadual 1** menunjukkan 1423₆. Cari nilai digit 4, dalam asas sepuluh.'],
    ['144', '24', '4', '864'],
    [
      ['4 is in the 6² place.', '4 berada di tempat 6².'],
      ['6² = 36, so multiply 4 × 36.', '6² = 36, maka darab 4 × 36.'],
    ],
    ['4 × 6² = 4 × 36 = **144**. 24 uses 6¹; 864 uses 6³.', '4 × 6² = 4 × 36 = **144**. 24 menggunakan 6¹; 864 menggunakan 6³.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Digit', 'Digit'), '1', '4', '2', '3'], rows: [[L('Place value', 'Nilai tempat'), '6³', '6²', '6¹', '6⁰']] } }),

  q('m4c2_17', '2.1', 'advance', ['2.1 Expanded Form', '2.1 Bentuk Cerakinan'],
    ['Express `3 × 5³ + 2 × 5¹ + 4 × 5⁰` as a number in base 5.', 'Ungkapkan `3 × 5³ + 2 × 5¹ + 4 × 5⁰` sebagai nombor dalam asas 5.'],
    ['3024₅', '324₅', '3204₅', '4203₅'],
    [
      ['List every place from 5³ down to 5⁰.', 'Senaraikan setiap tempat dari 5³ hingga 5⁰.'],
      ['There is no 5² term, so that digit is 0.', 'Tiada sebutan 5², maka digit itu 0.'],
    ],
    ['Digits for 5³, 5², 5¹, 5⁰ are 3, 0, 2, 4: **3024₅**. 324₅ forgets the 0 for the missing 5² place.', 'Digit bagi 5³, 5², 5¹, 5⁰ ialah 3, 0, 2, 4: **3024₅**. 324₅ terlupa 0 untuk tempat 5² yang tiada.']),

  q('m4c2_18', '2.1', 'refresh', ['2.1 Base 2 to Base 10', '2.1 Asas 2 kepada Asas 10'],
    ['Convert 1101₂ to a number in base ten.', 'Tukarkan 1101₂ kepada nombor dalam asas sepuluh.'],
    ['13', '11', '26', '1101'],
    [
      ['Place values in base 2: 8, 4, 2, 1.', 'Nilai tempat dalam asas 2: 8, 4, 2, 1.'],
      ['8 + 4 + 0 + 1.', '8 + 4 + 0 + 1.'],
    ],
    ['8 + 4 + 0 + 1 = **13**. 11 reads the digits backwards (1011₂); 26 uses place values one too high.', '8 + 4 + 0 + 1 = **13**. 11 membaca digit secara terbalik (1011₂); 26 menggunakan nilai tempat satu kuasa terlalu tinggi.']),

  q('m4c2_19', '2.1', 'advance', ['2.1 Base 10 to Base 3', '2.1 Asas 10 kepada Asas 3'],
    ['**Table 1** shows 30 being divided by 3 again and again. Express 30₁₀ in base 3.', '**Jadual 1** menunjukkan 30 dibahagi dengan 3 berulang kali. Ungkapkan 30₁₀ dalam asas 3.'],
    ['1010₃', '0101₃', '1001₃', '1100₃'],
    [
      ['Read the remainders from the bottom up.', 'Baca baki dari bawah ke atas.'],
      ['Check: 1 × 27 + 0 × 9 + 1 × 3 + 0 = 30.', 'Semak: 1 × 27 + 0 × 9 + 1 × 3 + 0 = 30.'],
    ],
    ['Bottom to top: 1, 0, 1, 0 gives **1010₃**. 0101₃ reads top to bottom; 1001₃ = 28.', 'Bawah ke atas: 1, 0, 1, 0 memberi **1010₃**. 0101₃ dibaca dari atas ke bawah; 1001₃ = 28.'],
    { figure: { kind: 'table', caption: TABLE1, head: DIV, rows: [['30 ÷ 3', '10', '0'], ['10 ÷ 3', '3', '1'], ['3 ÷ 3', '1', '0'], ['1 ÷ 3', '0', '1']] } }),

  q('m4c2_20', '2.1', 'advance', ['2.1 Base 10 to Base 8', '2.1 Asas 10 kepada Asas 8'],
    ['Using **Table 1**, express 100₁₀ in base 8.', 'Menggunakan **Jadual 1**, ungkapkan 100₁₀ dalam asas 8.'],
    ['144₈', '441₈', '124₈', '100₈'],
    [
      ['Read the remainders from the bottom up.', 'Baca baki dari bawah ke atas.'],
      ['Check: 1 × 64 + 4 × 8 + 4 = 100.', 'Semak: 1 × 64 + 4 × 8 + 4 = 100.'],
    ],
    ['Bottom to top: **144₈**. 441₈ reads the remainders top to bottom; 100₈ (= 64) has not been converted.', 'Bawah ke atas: **144₈**. 441₈ membaca baki dari atas ke bawah; 100₈ (= 64) belum ditukar.'],
    { figure: { kind: 'table', caption: TABLE1, head: DIV, rows: [['100 ÷ 8', '12', '4'], ['12 ÷ 8', '1', '4'], ['1 ÷ 8', '0', '1']] } }),

  q('m4c2_21', '2.1', 'advance', ['2.1 Grouping in Threes', '2.1 Mengumpul Tiga-tiga'],
    ['**Table 1** groups the digits of 1110101₂ in threes. Express 1110101₂ in base 8.', '**Jadual 1** mengumpulkan digit 1110101₂ tiga-tiga. Ungkapkan 1110101₂ dalam asas 8.'],
    ['165₈', '721₈', '117₈', '655₈'],
    [
      ['Group from the RIGHT: 1 | 110 | 101.', 'Kumpulkan dari KANAN: 1 | 110 | 101.'],
      ['001 = 1, 110 = 6, 101 = 5.', '001 = 1, 110 = 6, 101 = 5.'],
    ],
    ['1 | 110 | 101 gives **165₈**. Grouping from the left (111 | 010 | 1) gives 721₈, which is wrong; 117 is the base ten value.', '1 | 110 | 101 memberi **165₈**. Mengumpul dari kiri (111 | 010 | 1) memberi 721₈, yang salah; 117 ialah nilai asas sepuluh.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Group', 'Kumpulan'), '1', '110', '101'], rows: [[L('Base 8 digit', 'Digit asas 8'), '?', '?', '?']] } }),

  q('m4c2_22', '2.1', 'advance', ['2.1 Base 8 to Base 2', '2.1 Asas 8 kepada Asas 2'],
    ['Express 724₈ in base 2.', 'Ungkapkan 724₈ dalam asas 2.'],
    ['111010100₂', '11110100₂', '111001010₂', '1110100₂'],
    [
      ['Write every base 8 digit as THREE binary digits.', 'Tulis setiap digit asas 8 sebagai TIGA digit binari.'],
      ['7 → 111, 2 → 010, 4 → 100.', '7 → 111, 2 → 010, 4 → 100.'],
    ],
    ['111 | 010 | 100 gives **111010100₂**. 11110100₂ writes 2 as 10 and loses its leading 0.', '111 | 010 | 100 memberi **111010100₂**. 11110100₂ menulis 2 sebagai 10 dan kehilangan 0 di hadapannya.']),

  q('m4c2_23', '2.1', 'advance', ['2.1 Base 5 to Base 3', '2.1 Asas 5 kepada Asas 3'],
    ['Express 43₅ as a number in base 3.', 'Ungkapkan 43₅ sebagai nombor dalam asas 3.'],
    ['212₃', '221₃', '1012₃', '43₃'],
    [
      ['Go through base ten first: 43₅ = 4 × 5 + 3.', 'Melalui asas sepuluh dahulu: 43₅ = 4 × 5 + 3.'],
      ['23 = 2 × 9 + 1 × 3 + 2.', '23 = 2 × 9 + 1 × 3 + 2.'],
    ],
    ['43₅ = 23₁₀ = **212₃**. 221₃ reads the remainders the wrong way; 43₃ is not even valid, as base 3 has no 4.', '43₅ = 23₁₀ = **212₃**. 221₃ membaca baki secara terbalik; 43₃ tidak sah, kerana asas 3 tiada digit 4.'],
    { work: [{ expr: '43₅ = 20 + 3 = 23' }, { expr: '23 ÷ 3 = 7 r 2' }, { expr: '7 ÷ 3 = 2 r 1' }, { expr: '2 ÷ 3 = 0 r 2' }, { expr: '212₃' }] }),

  q('m4c2_24', '2.1', 'advance', ['2.1 Adding in Base 2', '2.1 Penambahan dalam Asas 2'],
    ['**Table 1** sets out 111₂ + 101₂. Find the sum, in base 2.', '**Jadual 1** menyusun 111₂ + 101₂. Cari hasil tambahnya, dalam asas 2.'],
    ['1100₂', '212₂', '1010₂', '1110₂'],
    [
      ['1 + 1 = 10₂: write 0, carry 1. 1 + 1 + 1 = 11₂: write 1, carry 1.', '1 + 1 = 10₂: tulis 0, bawa 1. 1 + 1 + 1 = 11₂: tulis 1, bawa 1.'],
      ['Check in base ten: 7 + 5 = 12.', 'Semak dalam asas sepuluh: 7 + 5 = 12.'],
    ],
    ['7 + 5 = 12 = 8 + 4 = **1100₂**. 212₂ adds without carrying, and base 2 has no digit 2.', '7 + 5 = 12 = 8 + 4 = **1100₂**. 212₂ menambah tanpa membawa, dan asas 2 tiada digit 2.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', '2³', '2²', '2¹', '2⁰'], rows: [['', '', '1', '1', '1'], ['+', '', '1', '0', '1'], ['', '?', '?', '?', '?']] } }),

  q('m4c2_25', '2.1', 'advance', ['2.1 Subtracting in Base 5', '2.1 Penolakan dalam Asas 5'],
    ['**Table 1** sets out 402₅ − 134₅. Find the difference, in base 5.', '**Jadual 1** menyusun 402₅ − 134₅. Cari bezanya, dalam asas 5.'],
    ['213₅', '332₅', '223₅', '313₅'],
    [
      ['Borrowing 1 from the next column gives 5, not 10.', 'Meminjam 1 daripada lajur sebelah memberi 5, bukan 10.'],
      ['Check in base ten: 102 − 44 = 58 = 2 × 25 + 1 × 5 + 3.', 'Semak dalam asas sepuluh: 102 − 44 = 58 = 2 × 25 + 1 × 5 + 3.'],
    ],
    ['102 − 44 = 58 = **213₅**. 332₅ takes the smaller digit from the bigger one in every column instead of borrowing.', '102 − 44 = 58 = **213₅**. 332₅ menolak digit kecil daripada digit besar dalam setiap lajur tanpa meminjam.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', '5²', '5¹', '5⁰'], rows: [['', '4', '0', '2'], ['−', '1', '3', '4'], ['', '?', '?', '?']] } }),

  q('m4c2_26', '2.1', 'advance', ['2.1 Adding in Base 8', '2.1 Penambahan dalam Asas 8'],
    ['Calculate 67₈ + 15₈, giving the answer in base 8.', 'Hitung 67₈ + 15₈, beri jawapan dalam asas 8.'],
    ['104₈', '82₈', '74₈', '1004₈'],
    [
      ['7 + 5 = 12 = 1 eight and 4: write 4, carry 1.', '7 + 5 = 12 = 1 lapan dan 4: tulis 4, bawa 1.'],
      ['6 + 1 + 1 = 8 = 1 eight and 0: write 0, carry 1.', '6 + 1 + 1 = 8 = 1 lapan dan 0: tulis 0, bawa 1.'],
    ],
    ['The sum is **104₈** (55 + 13 = 68 = 64 + 4). 82₈ adds as in base ten; base 8 has no digit 8.', 'Hasil tambahnya **104₈** (55 + 13 = 68 = 64 + 4). 82₈ menambah seperti asas sepuluh; asas 8 tiada digit 8.']),

  q('m4c2_27', '2.1', 'advance', ['2.1 Unknown Digit', '2.1 Digit Tidak Diketahui'],
    ['Given that 1p1₃ = 16₁₀, find the value of p.', 'Diberi 1p1₃ = 16₁₀, cari nilai p.'],
    ['2', '1', '3', '6'],
    [
      ['1 × 9 + p × 3 + 1 = 16.', '1 × 9 + p × 3 + 1 = 16.'],
      ['3p = 6.', '3p = 6.'],
    ],
    ['10 + 3p = 16, so 3p = 6 and **p = 2**. 6 forgets to divide by 3; 3 is not a digit in base 3.', '10 + 3p = 16, maka 3p = 6 dan **p = 2**. 6 lupa membahagi dengan 3; 3 bukan digit dalam asas 3.']),

  q('m4c2_28', '2.1', 'advance', ['2.1 Ascending Order', '2.1 Tertib Menaik'],
    ['**Table 1** shows four numbers. Arrange them in **ascending order**.', '**Jadual 1** menunjukkan empat nombor. Susun nombor itu dalam **tertib menaik**.'],
    ['R, P, Q, S', 'P, Q, R, S', 'S, Q, P, R', 'R, Q, P, S'],
    [
      ['Change each one to base ten.', 'Tukarkan setiap satu kepada asas sepuluh.'],
      ['P = 6, Q = 7, R = 5, S = 8.', 'P = 6, Q = 7, R = 5, S = 8.'],
    ],
    ['5, 6, 7, 8 gives **R, P, Q, S**. Ascending means smallest first; S, Q, P, R is descending.', '5, 6, 7, 8 memberi **R, P, Q, S**. Menaik bermaksud terkecil dahulu; S, Q, P, R ialah menurun.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Number', 'Nombor')], rows: [['P', '110₂'], ['Q', '21₃'], ['R', '11₄'], ['S', '13₅']] } }),

  q('m4c2_29', '2.1', 'advance', ['2.1 Light Panel', '2.1 Panel Lampu'],
    ['**Table 1** shows a panel of 7 lights. A light that is on (●) stands for 1 and a light that is off (○) stands for 0. What number, in base ten, does it show?', '**Jadual 1** menunjukkan panel 7 lampu. Lampu yang menyala (●) mewakili 1 dan lampu yang padam (○) mewakili 0. Apakah nombor, dalam asas sepuluh, yang ditunjukkan?'],
    ['100', '76', '19', '1100100'],
    [
      ['The panel shows 1100100₂.', 'Panel menunjukkan 1100100₂.'],
      ['Add the place values of the lights that are on: 64 + 32 + 4.', 'Tambah nilai tempat lampu yang menyala: 64 + 32 + 4.'],
    ],
    ['64 + 32 + 4 = **100**. 1100100 is the base 2 numeral, not its value.', '64 + 32 + 4 = **100**. 1100100 ialah angka asas 2, bukan nilainya.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['2⁶', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰'], rows: [['●', '●', '○', '○', '●', '○', '○']] } }),
])

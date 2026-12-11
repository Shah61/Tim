import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 2: NUMBER BASES
   Objective Set 1: whole chapter (2.1), SPM Paper 1 style · m4c2_1 – m4c2_14
   Correct answer written FIRST; mt4c2.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.base')
const TABLE1 = L('Table 1', 'Jadual 1')
const DIV = [L('Division', 'Bahagi'), L('Quotient', 'Hasil bahagi'), L('Remainder', 'Baki')]

export const MT4C2_SET1 = Object.fromEntries([
  q('m4c2_1', '2.1', 'refresh', ['2.1 Digit Value', '2.1 Nilai Digit'],
    ['**Table 1** shows the place values of the number 2341₅. State the **value of the digit 3**, in base ten.', '**Jadual 1** menunjukkan nilai tempat bagi nombor 2341₅. Nyatakan **nilai digit 3**, dalam asas sepuluh.'],
    ['75', '3', '15', '375'],
    [
      ['Digit value = digit × its place value.', 'Nilai digit = digit × nilai tempatnya.'],
      ['3 is in the 5² place, and 5² = 25.', '3 berada di tempat 5², dan 5² = 25.'],
    ],
    ['3 × 5² = 3 × 25 = **75**. 3 is only the digit; 15 uses 5¹; 375 uses 5³.', '3 × 5² = 3 × 25 = **75**. 3 hanya digit; 15 menggunakan 5¹; 375 menggunakan 5³.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Digit', 'Digit'), '2', '3', '4', '1'], rows: [[L('Place value', 'Nilai tempat'), '5³', '5²', '5¹', '5⁰']] } }),

  q('m4c2_2', '2.1', 'refresh', ['2.1 Base 2 to Base 10', '2.1 Asas 2 kepada Asas 10'],
    ['Using the place values in **Table 1**, convert 1011₂ to a number in base ten.', 'Menggunakan nilai tempat dalam **Jadual 1**, tukarkan 1011₂ kepada nombor dalam asas sepuluh.'],
    ['11', '13', '9', '1011'],
    [
      ['Multiply each digit by its place value, then add.', 'Darab setiap digit dengan nilai tempatnya, kemudian tambah.'],
      ['1 × 8 + 0 × 4 + 1 × 2 + 1 × 1.', '1 × 8 + 0 × 4 + 1 × 2 + 1 × 1.'],
    ],
    ['8 + 0 + 2 + 1 = **11**. 13 is 1101₂ (digits read the wrong way round); 1011 has not been converted.', '8 + 0 + 2 + 1 = **11**. 13 ialah 1101₂ (digit dibaca terbalik); 1011 belum ditukar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Place value', 'Nilai tempat'), '2³ = 8', '2² = 4', '2¹ = 2', '2⁰ = 1'], rows: [[L('Digit', 'Digit'), '1', '0', '1', '1']] } }),

  q('m4c2_3', '2.1', 'refresh', ['2.1 Repeated Division', '2.1 Pembahagian Berulang'],
    ['**Table 1** shows 45 being divided by 2 again and again. Express 45₁₀ as a number in base 2.', '**Jadual 1** menunjukkan 45 dibahagi dengan 2 berulang kali. Ungkapkan 45₁₀ sebagai nombor dalam asas 2.'],
    ['101101₂', '101011₂', '110101₂', '100101₂'],
    [
      ['Read the remainders from the bottom to the top.', 'Baca baki dari bawah ke atas.'],
      ['Check: 32 + 8 + 4 + 1 = 45.', 'Semak: 32 + 8 + 4 + 1 = 45.'],
    ],
    ['Bottom to top the remainders are 1, 0, 1, 1, 0, 1: **101101₂**. Reading top to bottom gives 101011₂ = 43, which is wrong.', 'Dari bawah ke atas baki ialah 1, 0, 1, 1, 0, 1: **101101₂**. Membaca dari atas ke bawah memberi 101011₂ = 43, yang salah.'],
    { figure: { kind: 'table', caption: TABLE1, head: DIV, rows: [['45 ÷ 2', '22', '1'], ['22 ÷ 2', '11', '0'], ['11 ÷ 2', '5', '1'], ['5 ÷ 2', '2', '1'], ['2 ÷ 2', '1', '0'], ['1 ÷ 2', '0', '1']] } }),

  q('m4c2_4', '2.1', 'refresh', ['2.1 Base 4 to Base 10', '2.1 Asas 4 kepada Asas 10'],
    ['Convert 213₄ to a number in base ten.', 'Tukarkan 213₄ kepada nombor dalam asas sepuluh.'],
    ['39', '36', '54', '213'],
    [
      ['The place values in base 4 are 16, 4 and 1.', 'Nilai tempat dalam asas 4 ialah 16, 4 dan 1.'],
      ['2 × 16 + 1 × 4 + 3 × 1.', '2 × 16 + 1 × 4 + 3 × 1.'],
    ],
    ['32 + 4 + 3 = **39**. 36 leaves out the last digit; 54 reads the digits backwards (312₄).', '32 + 4 + 3 = **39**. 36 tertinggal digit terakhir; 54 membaca digit secara terbalik (312₄).'],
    { work: [{ expr: '2 × 4² + 1 × 4¹ + 3 × 4⁰' }, { expr: '32 + 4 + 3' }, { expr: '39' }] }),

  q('m4c2_5', '2.1', 'advance', ['2.1 Base 8 to Base 2', '2.1 Asas 8 kepada Asas 2'],
    ['**Table 1** writes each digit of 57₈ as three binary digits. Express 57₈ in base 2.', '**Jadual 1** menulis setiap digit 57₈ sebagai tiga digit binari. Ungkapkan 57₈ dalam asas 2.'],
    ['101111₂', '111101₂', '10111₂', '1010111₂'],
    [
      ['Each base 8 digit becomes exactly three base 2 digits.', 'Setiap digit asas 8 menjadi tepat tiga digit asas 2.'],
      ['5 → 101 and 7 → 111. Join them in the same order.', '5 → 101 dan 7 → 111. Cantumkan mengikut susunan yang sama.'],
    ],
    ['101 then 111 gives **101111₂** (= 47 = 57₈). 111101₂ puts the groups the wrong way round.', '101 kemudian 111 memberi **101111₂** (= 47 = 57₈). 111101₂ meletakkan kumpulan secara terbalik.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Base 8 digit', 'Digit asas 8'), '5', '7'], rows: [[L('Three binary digits', 'Tiga digit binari'), '? ? ?', '? ? ?']] } }),

  q('m4c2_6', '2.1', 'advance', ['2.1 Base 2 to Base 8', '2.1 Asas 2 kepada Asas 8'],
    ['Express 110110₂ as a number in base 8.', 'Ungkapkan 110110₂ sebagai nombor dalam asas 8.'],
    ['66₈', '54₈', '36₈', '312₈'],
    [
      ['Group the binary digits in threes, starting from the right.', 'Kumpulkan digit binari tiga-tiga, bermula dari kanan.'],
      ['110 | 110, and 110₂ = 6.', '110 | 110, dan 110₂ = 6.'],
    ],
    ['110 → 6 and 110 → 6, so **66₈**. 54 is the base ten value, not base 8.', '110 → 6 dan 110 → 6, maka **66₈**. 54 ialah nilai asas sepuluh, bukan asas 8.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Group', 'Kumpulan'), '110', '110'], rows: [[L('Base 8 digit', 'Digit asas 8'), '?', '?']] } }),

  q('m4c2_7', '2.1', 'advance', ['2.1 Comparing Numbers', '2.1 Membandingkan Nombor'],
    ['**Table 1** shows four numbers in different bases. Which number has the **largest** value?', '**Jadual 1** menunjukkan empat nombor dalam asas berlainan. Nombor manakah mempunyai nilai **terbesar**?'],
    ['Q', 'P', 'R', 'S'],
    [
      ['Change every number to base ten first.', 'Tukar setiap nombor kepada asas sepuluh dahulu.'],
      ['P = 26, R = 27, S = 25. Work out Q = 1001₃.', 'P = 26, R = 27, S = 25. Kira Q = 1001₃.'],
    ],
    ['Q = 27 + 0 + 0 + 1 = **28**, the largest. P = 11010₂ = 26, R = 123₄ = 27, S = 100₅ = 25. More digits does not mean a bigger number.', 'Q = 27 + 0 + 0 + 1 = **28**, terbesar. P = 11010₂ = 26, R = 123₄ = 27, S = 100₅ = 25. Lebih banyak digit tidak bermakna nombor lebih besar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Number', 'Nombor')], rows: [['P', '11010₂'], ['Q', '1001₃'], ['R', '123₄'], ['S', '100₅']] } }),

  q('m4c2_8', '2.1', 'advance', ['2.1 Adding in Base 2', '2.1 Penambahan dalam Asas 2'],
    ['**Table 1** sets out 1011₂ + 110₂. Find the sum, in base 2.', '**Jadual 1** menyusun 1011₂ + 110₂. Cari hasil tambahnya, dalam asas 2.'],
    ['10001₂', '1111₂', '10011₂', '1121₂'],
    [
      ['In base 2: 1 + 1 = 10₂, so write 0 and carry 1.', 'Dalam asas 2: 1 + 1 = 10₂, maka tulis 0 dan bawa 1.'],
      ['Check in base ten: 11 + 6 = 17 = 16 + 1.', 'Semak dalam asas sepuluh: 11 + 6 = 17 = 16 + 1.'],
    ],
    ['11 + 6 = 17 = **10001₂**. 1121₂ forgets to carry (a base 2 digit can only be 0 or 1).', '11 + 6 = 17 = **10001₂**. 1121₂ lupa membawa (digit asas 2 hanya 0 atau 1).'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', '2³', '2²', '2¹', '2⁰'], rows: [['', '1', '0', '1', '1'], ['+', '', '1', '1', '0'], ['', '?', '?', '?', '?']] } }),

  q('m4c2_9', '2.1', 'advance', ['2.1 Subtracting in Base 2', '2.1 Penolakan dalam Asas 2'],
    ['Calculate 1101₂ − 111₂, giving the answer in base 2.', 'Hitung 1101₂ − 111₂, beri jawapan dalam asas 2.'],
    ['110₂', '1010₂', '101₂', '1110₂'],
    [
      ['Borrowing 1 from the next column gives 2 (= 10₂), not 10.', 'Meminjam 1 daripada lajur sebelah memberi 2 (= 10₂), bukan 10.'],
      ['Check in base ten: 13 − 7 = 6.', 'Semak dalam asas sepuluh: 13 − 7 = 6.'],
    ],
    ['13 − 7 = 6 = **110₂**. 101₂ = 5 and 1010₂ = 10 come from borrowing wrongly.', '13 − 7 = 6 = **110₂**. 101₂ = 5 dan 1010₂ = 10 datang daripada peminjaman yang salah.']),

  q('m4c2_10', '2.1', 'advance', ['2.1 Adding in Base 5', '2.1 Penambahan dalam Asas 5'],
    ['**Table 1** sets out 234₅ + 123₅. Find the sum, in base 5.', '**Jadual 1** menyusun 234₅ + 123₅. Cari hasil tambahnya, dalam asas 5.'],
    ['412₅', '357₅', '402₅', '1012₅'],
    [
      ['4 + 3 = 7 = 1 five and 2, so write 2 and carry 1.', '4 + 3 = 7 = 1 lima dan 2, maka tulis 2 dan bawa 1.'],
      ['Next: 3 + 2 + 1 = 6 = 1 five and 1. Then 2 + 1 + 1 = 4.', 'Seterusnya: 3 + 2 + 1 = 6 = 1 lima dan 1. Kemudian 2 + 1 + 1 = 4.'],
    ],
    ['The answer is **412₅** (69 + 38 = 107 = 4 × 25 + 1 × 5 + 2). 357₅ adds like base ten; it has the digit 7, which base 5 cannot have.', 'Jawapannya **412₅** (69 + 38 = 107 = 4 × 25 + 1 × 5 + 2). 357₅ menambah seperti asas sepuluh; ia ada digit 7, yang tidak wujud dalam asas 5.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', '5²', '5¹', '5⁰'], rows: [['', '2', '3', '4'], ['+', '1', '2', '3'], ['', '?', '?', '?']] } }),

  q('m4c2_11', '2.1', 'advance', ['2.1 Unknown Digit', '2.1 Digit Tidak Diketahui'],
    ['Given that 2x3₅ = 73₁₀, find the value of x.', 'Diberi 2x3₅ = 73₁₀, cari nilai x.'],
    ['4', '2', '5', '20'],
    [
      ['Write it out: 2 × 25 + x × 5 + 3 = 73.', 'Tulis: 2 × 25 + x × 5 + 3 = 73.'],
      ['53 + 5x = 73, so 5x = 20.', '53 + 5x = 73, maka 5x = 20.'],
    ],
    ['5x = 20, so **x = 4**. 20 forgets to divide by 5, and 5 cannot be a digit in base 5.', '5x = 20, maka **x = 4**. 20 lupa membahagi dengan 5, dan 5 tidak boleh menjadi digit dalam asas 5.'],
    { work: [{ expr: '2 × 5² + x × 5 + 3 = 73' }, { expr: '50 + 5x + 3 = 73' }, { expr: '5x = 20' }, { expr: 'x = 4' }] }),

  q('m4c2_12', '2.1', 'refresh', ['2.1 Valid Digits', '2.1 Digit yang Sah'],
    ['Which of the following is **not** a valid number?', 'Antara berikut, yang manakah **bukan** nombor yang sah?'],
    ['3451₅', '1201₃', '7066₈', '1011₂'],
    [
      ['In base n, the digits run from 0 to n − 1.', 'Dalam asas n, digit ialah dari 0 hingga n − 1.'],
      ['Base 5 uses only 0, 1, 2, 3 and 4.', 'Asas 5 hanya menggunakan 0, 1, 2, 3 dan 4.'],
    ],
    ['**3451₅** has the digit 5, which base 5 cannot use. The others only use digits smaller than their base.', '**3451₅** ada digit 5, yang tidak boleh digunakan dalam asas 5. Yang lain hanya menggunakan digit yang lebih kecil daripada asasnya.']),

  q('m4c2_13', '2.1', 'advance', ['2.1 Packing in Eights', '2.1 Pembungkusan Lapan-lapan'],
    ['A factory packs pens in eights: 8 pens make a box and 8 boxes make a carton. **Table 1** shows an order of 2 cartons, 5 boxes and 3 pens. How many pens are there?', 'Sebuah kilang membungkus pen lapan-lapan: 8 batang pen menjadi sekotak dan 8 kotak menjadi sekarton. **Jadual 1** menunjukkan pesanan 2 karton, 5 kotak dan 3 batang pen. Berapakah bilangan pen?'],
    ['171', '253', '135', '168'],
    [
      ['A carton holds 8 × 8 = 64 pens.', 'Sekarton mengandungi 8 × 8 = 64 batang pen.'],
      ['The order is the number 253₈. Change it to base ten.', 'Pesanan itu ialah nombor 253₈. Tukarkan kepada asas sepuluh.'],
    ],
    ['2 × 64 + 5 × 8 + 3 = 128 + 40 + 3 = **171**. 253 just writes the digits down without converting.', '2 × 64 + 5 × 8 + 3 = 128 + 40 + 3 = **171**. 253 hanya menulis digit tanpa menukar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Carton (8²)', 'Karton (8²)'), L('Box (8¹)', 'Kotak (8¹)'), L('Pen (8⁰)', 'Pen (8⁰)')], rows: [['2', '5', '3']] } }),

  q('m4c2_14', '2.1', 'advance', ['2.1 Base 5 to Base 8', '2.1 Asas 5 kepada Asas 8'],
    ['Express 1324₅ as a number in base 8.', 'Ungkapkan 1324₅ sebagai nombor dalam asas 8.'],
    ['326₈', '214₈', '623₈', '336₈'],
    [
      ['Go through base ten: 1324₅ = 125 + 75 + 10 + 4.', 'Melalui asas sepuluh: 1324₅ = 125 + 75 + 10 + 4.'],
      ['214 = 3 × 64 + 2 × 8 + 6.', '214 = 3 × 64 + 2 × 8 + 6.'],
    ],
    ['1324₅ = 214₁₀ = **326₈**. 214₈ forgets the second step; 623₈ reads the remainders from the top.', '1324₅ = 214₁₀ = **326₈**. 214₈ terlupa langkah kedua; 623₈ membaca baki dari atas.'],
    { work: [{ label: L('To base ten', 'Ke asas sepuluh'), expr: '125 + 75 + 10 + 4 = 214' }, { expr: '214 ÷ 8 = 26 r 6' }, { expr: '26 ÷ 8 = 3 r 2' }, { expr: '3 ÷ 8 = 0 r 3' }, { label: L('Bottom to top', 'Bawah ke atas'), expr: '326₈' }] }),
])

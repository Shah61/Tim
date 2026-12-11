import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 2: NUMBER BASES
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c2f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C2_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'nbplace', label: L('Digits & place value', 'Digit & nilai tempat') },
  { id: 'nbto10', label: L('To base ten', 'Ke asas sepuluh') },
  { id: 'nbfrom10', label: L('From base ten', 'Dari asas sepuluh') },
  { id: 'nbshort', label: L('Base 2 ↔ base 8', 'Asas 2 ↔ asas 8') },
  { id: 'nbcalc', label: L('Add & subtract', 'Tambah & tolak') },
]

const P = ['2.1 Place value', '2.1 Nilai tempat']
const T = ['2.1 To base ten', '2.1 Ke asas sepuluh']
const F = ['2.1 From base ten', '2.1 Dari asas sepuluh']
const S = ['2.1 Shortcuts', '2.1 Jalan pintas']
const C = ['2.1 Calculation', '2.1 Pengiraan']

export const MT4C2_FLASHCARDS = [
  /* ---------- Digits & place value ---------- */
  f('m4c2f_1', 'nbplace', P, ['Digits allowed in base n', 'Digit yang dibenarkan dalam asas n'], ['0 to n − 1', '0 hingga n − 1'], ['Base 5: 0, 1, 2, 3, 4.', 'Asas 5: 0, 1, 2, 3, 4.']),
  f('m4c2f_2', 'nbplace', P, ['Digits in base 2', 'Digit dalam asas 2'], ['0 and 1', '0 dan 1'], null),
  f('m4c2f_3', 'nbplace', P, ['Digits in base 8', 'Digit dalam asas 8'], ['0 to 7', '0 hingga 7'], null),
  f('m4c2f_4', 'nbplace', P, ['Another name for base 2', 'Nama lain bagi asas 2'], ['Binary', 'Binari'], null),
  f('m4c2f_5', 'nbplace', P, ['Another name for base 8', 'Nama lain bagi asas 8'], ['Octal', 'Oktal'], null),
  f('m4c2f_6', 'nbplace', P, ['Place values in base 5 (right to left)', 'Nilai tempat dalam asas 5 (kanan ke kiri)'], ['1, 5, 25, 125, …', '1, 5, 25, 125, …'], ['5⁰, 5¹, 5², 5³.', '5⁰, 5¹, 5², 5³.']),
  f('m4c2f_7', 'nbplace', P, ['Place values in base 2 (right to left)', 'Nilai tempat dalam asas 2 (kanan ke kiri)'], ['1, 2, 4, 8, 16, 32, 64, …', '1, 2, 4, 8, 16, 32, 64, …'], null),
  f('m4c2f_8', 'nbplace', P, ['Place values in base 8 (right to left)', 'Nilai tempat dalam asas 8 (kanan ke kiri)'], ['1, 8, 64, 512, …', '1, 8, 64, 512, …'], null),
  f('m4c2f_9', 'nbplace', P, ['Place value vs digit value', 'Nilai tempat lwn nilai digit'], ['Place value: the power of the base\nDigit value: digit × place value', 'Nilai tempat: kuasa asas\nNilai digit: digit × nilai tempat'], null),
  f('m4c2f_10', 'nbplace', P, ['Value of digit 3 in 2341₅', 'Nilai digit 3 dalam 2341₅'], ['3 × 5² = 75', '3 × 5² = 75'], null),
  f('m4c2f_11', 'nbplace', P, ['Value of digit 6 in 3652₈', 'Nilai digit 6 dalam 3652₈'], ['6 × 8² = 384', '6 × 8² = 384'], null),
  f('m4c2f_12', 'nbplace', P, ['Any base to the power 0', 'Sebarang asas kuasa 0'], ['1', '1'], ['So the last digit is worth digit × 1.', 'Maka digit terakhir bernilai digit × 1.']),
  f('m4c2f_13', 'nbplace', P, ['Is 3451₅ a valid number?', 'Adakah 3451₅ nombor yang sah?'], ['No\nBase 5 has no digit 5', 'Tidak\nAsas 5 tiada digit 5'], null),

  /* ---------- To base ten ---------- */
  f('m4c2f_14', 'nbto10', T, ['How to change any base to base ten', 'Cara menukar sebarang asas ke asas sepuluh'], ['Multiply each digit by its place value\nAdd them up', 'Darab setiap digit dengan nilai tempatnya\nTambah semuanya'], null),
  f('m4c2f_15', 'nbto10', T, ['1011₂ in base ten', '1011₂ dalam asas sepuluh'], ['11', '11'], ['8 + 0 + 2 + 1.', '8 + 0 + 2 + 1.']),
  f('m4c2f_16', 'nbto10', T, ['1101₂ in base ten', '1101₂ dalam asas sepuluh'], ['13', '13'], null),
  f('m4c2f_17', 'nbto10', T, ['11111₂ in base ten', '11111₂ dalam asas sepuluh'], ['31', '31'], ['16 + 8 + 4 + 2 + 1.', '16 + 8 + 4 + 2 + 1.']),
  f('m4c2f_18', 'nbto10', T, ['213₄ in base ten', '213₄ dalam asas sepuluh'], ['39', '39'], ['32 + 4 + 3.', '32 + 4 + 3.']),
  f('m4c2f_19', 'nbto10', T, ['253₈ in base ten', '253₈ dalam asas sepuluh'], ['171', '171'], ['128 + 40 + 3.', '128 + 40 + 3.']),
  f('m4c2f_20', 'nbto10', T, ['100₅ in base ten', '100₅ dalam asas sepuluh'], ['25', '25'], ['"100" in base n is always n².', '"100" dalam asas n sentiasa n².']),
  f('m4c2f_21', 'nbto10', T, ['10₇ in base ten', '10₇ dalam asas sepuluh'], ['7', '7'], ['"10" in base n is always n.', '"10" dalam asas n sentiasa n.']),
  f('m4c2f_22', 'nbto10', T, ['1001₃ in base ten', '1001₃ dalam asas sepuluh'], ['28', '28'], ['27 + 1.', '27 + 1.']),
  f('m4c2f_23', 'nbto10', T, ['How to compare numbers in different bases', 'Cara membandingkan nombor dalam asas berlainan'], ['Change them all to base ten first', 'Tukar semuanya ke asas sepuluh dahulu'], null),
  f('m4c2f_24', 'nbto10', T, ['Find x if 2x3₅ = 73₁₀', 'Cari x jika 2x3₅ = 73₁₀'], ['50 + 5x + 3 = 73\nx = 4', '50 + 5x + 3 = 73\nx = 4'], null),
  f('m4c2f_25', 'nbto10', T, ['A trap with "1011₂ = 1011"', 'Perangkap "1011₂ = 1011"'], ['Writing the digits is not converting\n1011₂ = 11', 'Menulis digit bukan menukar\n1011₂ = 11'], null),

  /* ---------- From base ten ---------- */
  f('m4c2f_26', 'nbfrom10', F, ['How to change base ten to base n', 'Cara menukar asas sepuluh ke asas n'], ['Divide by n again and again\nRead the remainders from the bottom up', 'Bahagi dengan n berulang kali\nBaca baki dari bawah ke atas'], null),
  f('m4c2f_27', 'nbfrom10', F, ['When do you stop dividing?', 'Bilakah berhenti membahagi?'], ['When the quotient is 0', 'Apabila hasil bahagi ialah 0'], null),
  f('m4c2f_28', 'nbfrom10', F, ['Which way do you read the remainders?', 'Ke arah manakah baki dibaca?'], ['Bottom to top', 'Bawah ke atas'], ['Top to bottom gives the digits backwards.', 'Atas ke bawah memberi digit terbalik.']),
  f('m4c2f_29', 'nbfrom10', F, ['45₁₀ in base 2', '45₁₀ dalam asas 2'], ['101101₂', '101101₂'], ['32 + 8 + 4 + 1.', '32 + 8 + 4 + 1.']),
  f('m4c2f_30', 'nbfrom10', F, ['100₁₀ in base 8', '100₁₀ dalam asas 8'], ['144₈', '144₈'], ['64 + 32 + 4.', '64 + 32 + 4.']),
  f('m4c2f_31', 'nbfrom10', F, ['30₁₀ in base 3', '30₁₀ dalam asas 3'], ['1010₃', '1010₃'], null),
  f('m4c2f_32', 'nbfrom10', F, ['20₁₀ in base 5', '20₁₀ dalam asas 5'], ['40₅', '40₅'], ['4 fives and 0 ones.', '4 lima dan 0 sa.']),
  f('m4c2f_33', 'nbfrom10', F, ['Place-value method for base ten to base 2', 'Kaedah nilai tempat untuk asas sepuluh ke asas 2'], ['Take the biggest power of 2 that fits\nMark 1, subtract, repeat', 'Ambil kuasa 2 terbesar yang muat\nTanda 1, tolak, ulang'], null),
  f('m4c2f_34', 'nbfrom10', F, ['Base 5 to base 3: how?', 'Asas 5 ke asas 3: bagaimana?'], ['Go through base ten\nBase 5 → base 10 → base 3', 'Melalui asas sepuluh\nAsas 5 → asas 10 → asas 3'], null),
  f('m4c2f_35', 'nbfrom10', F, ['43₅ in base 3', '43₅ dalam asas 3'], ['43₅ = 23\n23 = 212₃', '43₅ = 23\n23 = 212₃'], null),
  f('m4c2f_36', 'nbfrom10', F, ['1324₅ in base 8', '1324₅ dalam asas 8'], ['1324₅ = 214\n214 = 326₈', '1324₅ = 214\n214 = 326₈'], null),
  f('m4c2f_37', 'nbfrom10', F, ['16₁₀ in base 2', '16₁₀ dalam asas 2'], ['10000₂', '10000₂'], ['16 = 2⁴: a 1 followed by four 0s.', '16 = 2⁴: 1 diikuti empat 0.']),

  /* ---------- Base 2 ↔ base 8 ---------- */
  f('m4c2f_38', 'nbshort', S, ['One base 8 digit equals how many base 2 digits?', 'Satu digit asas 8 sama dengan berapa digit asas 2?'], ['3', '3'], ['Because 8 = 2³.', 'Kerana 8 = 2³.']),
  f('m4c2f_39', 'nbshort', S, ['Base 2 to base 8', 'Asas 2 ke asas 8'], ['Group in threes from the RIGHT\nChange each group', 'Kumpul tiga-tiga dari KANAN\nTukar setiap kumpulan'], null),
  f('m4c2f_40', 'nbshort', S, ['Base 8 to base 2', 'Asas 8 ke asas 2'], ['Write each digit as three binary digits', 'Tulis setiap digit sebagai tiga digit binari'], ['Keep leading zeros inside: 2 → 010.', 'Kekalkan sifar di hadapan: 2 → 010.']),
  f('m4c2f_41', 'nbshort', S, ['000₂ to 011₂ as base 8 digits', '000₂ hingga 011₂ sebagai digit asas 8'], ['000 = 0\n001 = 1\n010 = 2\n011 = 3', '000 = 0\n001 = 1\n010 = 2\n011 = 3'], null),
  f('m4c2f_42', 'nbshort', S, ['100₂ to 111₂ as base 8 digits', '100₂ hingga 111₂ sebagai digit asas 8'], ['100 = 4\n101 = 5\n110 = 6\n111 = 7', '100 = 4\n101 = 5\n110 = 6\n111 = 7'], null),
  f('m4c2f_43', 'nbshort', S, ['57₈ in base 2', '57₈ dalam asas 2'], ['101 111\n101111₂', '101 111\n101111₂'], null),
  f('m4c2f_44', 'nbshort', S, ['724₈ in base 2', '724₈ dalam asas 2'], ['111 010 100\n111010100₂', '111 010 100\n111010100₂'], null),
  f('m4c2f_45', 'nbshort', S, ['110110₂ in base 8', '110110₂ dalam asas 8'], ['110 110\n66₈', '110 110\n66₈'], null),
  f('m4c2f_46', 'nbshort', S, ['1110101₂ in base 8', '1110101₂ dalam asas 8'], ['1 110 101\n165₈', '1 110 101\n165₈'], ['From the left you would wrongly get 721₈.', 'Dari kiri anda akan mendapat 721₈ yang salah.']),
  f('m4c2f_47', 'nbshort', S, ['The left group has fewer than 3 digits. What now?', 'Kumpulan kiri kurang daripada 3 digit. Bagaimana?'], ['Add zeros in front\n1 → 001', 'Tambah sifar di hadapan\n1 → 001'], null),
  f('m4c2f_48', 'nbshort', S, ['How many base 2 digits for one base 4 digit?', 'Berapa digit asas 2 bagi satu digit asas 4?'], ['2', '2'], ['Because 4 = 2².', 'Kerana 4 = 2².']),
  f('m4c2f_49', 'nbshort', S, ['1011₂ in base 4', '1011₂ dalam asas 4'], ['10 11\n23₄', '10 11\n23₄'], null),

  /* ---------- Add & subtract ---------- */
  f('m4c2f_50', 'nbcalc', C, ['In base n, when do you carry?', 'Dalam asas n, bilakah membawa?'], ['When a column reaches n or more', 'Apabila satu lajur mencapai n atau lebih'], null),
  f('m4c2f_51', 'nbcalc', C, ['1 + 1 in base 2', '1 + 1 dalam asas 2'], ['10₂\nWrite 0, carry 1', '10₂\nTulis 0, bawa 1'], null),
  f('m4c2f_52', 'nbcalc', C, ['1 + 1 + 1 in base 2', '1 + 1 + 1 dalam asas 2'], ['11₂\nWrite 1, carry 1', '11₂\nTulis 1, bawa 1'], null),
  f('m4c2f_53', 'nbcalc', C, ['4 + 3 in base 5', '4 + 3 dalam asas 5'], ['12₅\nWrite 2, carry 1', '12₅\nTulis 2, bawa 1'], ['7 = one 5 and 2.', '7 = satu 5 dan 2.']),
  f('m4c2f_54', 'nbcalc', C, ['7 + 5 in base 8', '7 + 5 dalam asas 8'], ['14₈\nWrite 4, carry 1', '14₈\nTulis 4, bawa 1'], null),
  f('m4c2f_55', 'nbcalc', C, ['Borrowing 1 in base n gives …', 'Meminjam 1 dalam asas n memberi …'], ['n (not 10)', 'n (bukan 10)'], null),
  f('m4c2f_56', 'nbcalc', C, ['Borrowing in base 2 gives …', 'Meminjam dalam asas 2 memberi …'], ['2\n10₂ − 1 = 1', '2\n10₂ − 1 = 1'], null),
  f('m4c2f_57', 'nbcalc', C, ['1011₂ + 110₂', '1011₂ + 110₂'], ['10001₂', '10001₂'], ['11 + 6 = 17.', '11 + 6 = 17.']),
  f('m4c2f_58', 'nbcalc', C, ['1101₂ − 111₂', '1101₂ − 111₂'], ['110₂', '110₂'], ['13 − 7 = 6.', '13 − 7 = 6.']),
  f('m4c2f_59', 'nbcalc', C, ['234₅ + 123₅', '234₅ + 123₅'], ['412₅', '412₅'], null),
  f('m4c2f_60', 'nbcalc', C, ['How to check a base calculation', 'Cara menyemak pengiraan asas'], ['Do it again in base ten\nConvert the answer back', 'Kira semula dalam asas sepuluh\nTukar jawapan semula'], null),
  f('m4c2f_61', 'nbcalc', C, ['Adding two numbers in different bases', 'Menambah dua nombor dalam asas berlainan'], ['Change both to the same base first', 'Tukar kedua-duanya ke asas yang sama dahulu'], null),
  f('m4c2f_62', 'nbcalc', C, ['Answer has the digit 7 in base 5. Meaning?', 'Jawapan ada digit 7 dalam asas 5. Maksudnya?'], ['You forgot to carry', 'Anda terlupa membawa'], null),
]

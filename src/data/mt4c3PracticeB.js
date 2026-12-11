import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 3 · Subtopic practice
   3.2 Arguments · m4c3_30 – m4c3_44 (15 questions)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.logic')
const TABLE1 = L('Table 1', 'Jadual 1')
const ARG = [L('Premise 1', 'Premis 1'), L('Premise 2', 'Premis 2'), L('Conclusion', 'Kesimpulan')]
const argTable = (p1, p2, c) => ({ kind: 'table', caption: TABLE1, head: [L('Part', 'Bahagian'), L('Statement', 'Pernyataan')], rows: [[ARG[0], L(...p1)], [ARG[1], L(...p2)], [ARG[2], L(...c)]] })
const BLANK = ['…', '…']

export const MT4C3_PRACTICE_B = Object.fromEntries([
  q('m4c3_30', '3.2', 'refresh', ['3.2 Deductive Argument', '3.2 Hujah Deduktif'],
    ['"All squares are rhombuses. ABCD is a square. So ABCD is a rhombus." What type of argument is this?', '"Semua segi empat sama ialah rombus. ABCD ialah segi empat sama. Maka ABCD ialah rombus." Apakah jenis hujah ini?'],
    [['Deductive: general to specific', 'Deduktif: umum kepada khusus'], ['Inductive: specific to general', 'Induktif: khusus kepada umum'], ['Deductive: specific to general', 'Deduktif: khusus kepada umum'], ['Inductive: general to specific', 'Induktif: umum kepada khusus']],
    [
      ['Does it start from a rule about ALL squares, or from a few examples?', 'Adakah ia bermula daripada peraturan tentang SEMUA segi empat sama, atau daripada beberapa contoh?'],
      ['Deductive goes from general to specific; inductive goes from specific to general.', 'Deduktif bergerak dari umum kepada khusus; induktif dari khusus kepada umum.'],
    ],
    ['It uses a general rule to reach one specific case: **deductive, general to specific**.', 'Ia menggunakan peraturan umum untuk mencapai satu kes khusus: **deduktif, umum kepada khusus**.']),

  q('m4c3_31', '3.2', 'refresh', ['3.2 Spot the Inductive Argument', '3.2 Kenal Pasti Hujah Induktif'],
    ['**Table 1** describes four arguments. Which one is **inductive**?', '**Jadual 1** menerangkan empat hujah. Yang manakah **induktif**?'],
    ['S', 'P', 'Q', 'R'],
    [
      ['Inductive arguments look at particular cases and make a general conclusion.', 'Hujah induktif melihat kes-kes tertentu dan membuat kesimpulan umum.'],
      ['Which one ends with a rule about "all"?', 'Yang manakah berakhir dengan peraturan tentang "semua"?'],
    ],
    ['**S** goes from four particular cases to a general rule, so it is inductive. P, Q and R apply a general rule to one case: deductive.', '**S** bergerak daripada empat kes tertentu kepada peraturan umum, maka ia induktif. P, Q dan R menggunakan peraturan umum pada satu kes: deduktif.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Argument', 'Hujah')], rows: [
      ['P', L('All even numbers are divisible by 2. 18 is even. So 18 is divisible by 2.', 'Semua nombor genap boleh dibahagi dengan 2. 18 genap. Maka 18 boleh dibahagi dengan 2.')],
      ['Q', L('If x = 3, then 2x = 6. x = 3. So 2x = 6.', 'Jika x = 3, maka 2x = 6. x = 3. Maka 2x = 6.')],
      ['R', L('If n is odd, then n² is odd. 4² = 16 is not odd. So 4 is not odd.', 'Jika n ganjil, maka n² ganjil. 4² = 16 bukan ganjil. Maka 4 bukan ganjil.')],
      ['S', L('1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², 1 + 3 + 5 + 7 = 4². So the sum of the first n odd numbers is n².', '1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², 1 + 3 + 5 + 7 = 4². Maka hasil tambah n nombor ganjil pertama ialah n².')],
    ] } }),

  q('m4c3_32', '3.2', 'refresh', ['3.2 Form I with a Venn Diagram', '3.2 Bentuk I dengan Gambar Rajah Venn'],
    ['Premise 1: All rhombuses have perpendicular diagonals. Premise 2: PQRS is a rhombus. Use **Diagram 1** to write the conclusion.', 'Premis 1: Semua rombus mempunyai pepenjuru yang berserenjang. Premis 2: PQRS ialah rombus. Gunakan **Rajah 1** untuk menulis kesimpulan.'],
    [['PQRS has perpendicular diagonals.', 'PQRS mempunyai pepenjuru yang berserenjang.'], ['All shapes with perpendicular diagonals are rhombuses.', 'Semua bentuk dengan pepenjuru berserenjang ialah rombus.'], ['PQRS is a square.', 'PQRS ialah segi empat sama.'], ['PQRS does not have perpendicular diagonals.', 'PQRS tidak mempunyai pepenjuru yang berserenjang.']],
    [
      ['PQRS is a point inside the "rhombus" circle.', 'PQRS ialah titik dalam bulatan "rombus".'],
      ['Everything inside the inner circle is also inside the outer circle.', 'Semua di dalam bulatan dalam juga di dalam bulatan luar.'],
    ],
    ['PQRS is inside the outer circle too, so **PQRS has perpendicular diagonals** (Form I). The second option reverses Premise 1, which is false (a kite also has perpendicular diagonals).', 'PQRS juga dalam bulatan luar, maka **PQRS mempunyai pepenjuru yang berserenjang** (Bentuk I). Pilihan kedua menterbalikkan Premis 1, yang palsu (lelayang juga mempunyai pepenjuru berserenjang).'],
    { figure: { kind: 'venn', mode: 'subset', outer: L('Diagonals meet at 90°', 'Pepenjuru bertemu 90°'), inner: L('Rhombuses', 'Rombus'), point: { at: 'inner', label: 'PQRS' } } }),

  q('m4c3_33', '3.2', 'advance', ['3.2 Missing Premise 2 (Form I)', '3.2 Premis 2 yang Tiada (Bentuk I)'],
    ['Premise 1: All multiples of 9 are multiples of 3. Premise 2: ____. Conclusion: 81 is a multiple of 3. Use **Diagram 1** to complete Premise 2.', 'Premis 1: Semua gandaan 9 ialah gandaan 3. Premis 2: ____. Kesimpulan: 81 ialah gandaan 3. Gunakan **Rajah 1** untuk melengkapkan Premis 2.'],
    [['81 is a multiple of 9.', '81 ialah gandaan 9.'], ['81 is a multiple of 3.', '81 ialah gandaan 3.'], ['All multiples of 3 are multiples of 9.', 'Semua gandaan 3 ialah gandaan 9.'], ['81 is not a multiple of 9.', '81 bukan gandaan 9.']],
    [
      ['Form I: All A are B. C is A. So C is B.', 'Bentuk I: Semua A ialah B. C ialah A. Maka C ialah B.'],
      ['Premise 2 must put 81 inside the "multiples of 9" circle.', 'Premis 2 mesti meletakkan 81 dalam bulatan "gandaan 9".'],
    ],
    ['Premise 2: **81 is a multiple of 9**. "81 is a multiple of 3" is the conclusion itself, so it cannot also be a premise.', 'Premis 2: **81 ialah gandaan 9**. "81 ialah gandaan 3" ialah kesimpulan itu sendiri, maka ia tidak boleh menjadi premis juga.'],
    { figure: { kind: 'venn', mode: 'subset', outer: L('Multiples of 3', 'Gandaan 3'), inner: L('Multiples of 9', 'Gandaan 9'), point: { at: 'inner', label: '81' } } }),

  q('m4c3_34', '3.2', 'refresh', ['3.2 Form II', '3.2 Bentuk II'],
    ['**Table 1** shows an argument. Complete the conclusion.', '**Jadual 1** menunjukkan satu hujah. Lengkapkan kesimpulan.'],
    ['3x = 12', 'x = 4', ['If 3x = 12, then x = 4.', 'Jika 3x = 12, maka x = 4.'], 'x = 12'],
    [
      ['Form II: If p, then q. p. So q.', 'Bentuk II: Jika p, maka q. p. Maka q.'],
      ['Premise 2 says p (x = 4) is true.', 'Premis 2 menyatakan p (x = 4) benar.'],
    ],
    ['p is true, so q follows: **3x = 12**. "x = 4" only repeats Premise 2; the third option is the converse.', 'p benar, maka q berlaku: **3x = 12**. "x = 4" hanya mengulang Premis 2; pilihan ketiga ialah akas.'],
    { figure: argTable(['If x = 4, then 3x = 12.', 'Jika x = 4, maka 3x = 12.'], ['x = 4', 'x = 4'], BLANK) }),

  q('m4c3_35', '3.2', 'advance', ['3.2 Missing Premise 1 (Form II)', '3.2 Premis 1 yang Tiada (Bentuk II)'],
    ['Premise 1: ____. Premise 2: ABC is an equilateral triangle. Conclusion: Each angle of ABC is 60°. Complete Premise 1.', 'Premis 1: ____. Premis 2: ABC ialah segi tiga sama sisi. Kesimpulan: Setiap sudut ABC ialah 60°. Lengkapkan Premis 1.'],
    [['If ABC is an equilateral triangle, then each angle of ABC is 60°.', 'Jika ABC ialah segi tiga sama sisi, maka setiap sudut ABC ialah 60°.'], ['If each angle of ABC is 60°, then ABC is an equilateral triangle.', 'Jika setiap sudut ABC ialah 60°, maka ABC ialah segi tiga sama sisi.'], ['ABC is an equilateral triangle and each angle is 60°.', 'ABC ialah segi tiga sama sisi dan setiap sudutnya 60°.'], ['If ABC is not equilateral, then no angle of ABC is 60°.', 'Jika ABC bukan sama sisi, maka tiada sudut ABC ialah 60°.']],
    [
      ['Premise 2 is p, the conclusion is q. Premise 1 must be "If p, then q".', 'Premis 2 ialah p, kesimpulan ialah q. Premis 1 mesti "Jika p, maka q".'],
      ['p: ABC is equilateral. q: each angle is 60°.', 'p: ABC sama sisi. q: setiap sudut 60°.'],
    ],
    ['Premise 1 is **"If ABC is an equilateral triangle, then each angle of ABC is 60°"**. The second option is the converse, which makes the argument invalid.', 'Premis 1 ialah **"Jika ABC ialah segi tiga sama sisi, maka setiap sudut ABC ialah 60°"**. Pilihan kedua ialah akas, yang menjadikan hujah tidak sah.']),

  q('m4c3_36', '3.2', 'refresh', ['3.2 Form III', '3.2 Bentuk III'],
    ['**Table 1** shows an argument. Complete the conclusion.', '**Jadual 1** menunjukkan satu hujah. Lengkapkan kesimpulan.'],
    [['15 is not a multiple of 4.', '15 bukan gandaan 4.'], ['15 is a multiple of 4.', '15 ialah gandaan 4.'], ['15 is an odd number.', '15 ialah nombor ganjil.'], ['15 is a multiple of 5.', '15 ialah gandaan 5.']],
    [
      ['Form III: If p, then q. Not q. So not p.', 'Bentuk III: Jika p, maka q. Bukan q. Maka bukan p.'],
      ['Premise 2 says the consequent (even) is false for 15.', 'Premis 2 menyatakan akibat (genap) palsu bagi 15.'],
    ],
    ['Not q, so not p: **15 is not a multiple of 4**. "15 is odd" and "a multiple of 5" are true, but they do not come from these premises.', 'Bukan q, maka bukan p: **15 bukan gandaan 4**. "15 ganjil" dan "gandaan 5" benar, tetapi bukan daripada premis ini.'],
    { figure: argTable(['If a number is a multiple of 4, then it is an even number.', 'Jika suatu nombor ialah gandaan 4, maka ia ialah nombor genap.'], ['15 is not an even number.', '15 bukan nombor genap.'], BLANK) }),

  q('m4c3_37', '3.2', 'advance', ['3.2 Missing Premise 2 (Form III)', '3.2 Premis 2 yang Tiada (Bentuk III)'],
    ['Premise 1: If y > 7, then y > 3. Premise 2: ____. Conclusion: y ≤ 7. Complete Premise 2.', 'Premis 1: Jika y > 7, maka y > 3. Premis 2: ____. Kesimpulan: y ≤ 7. Lengkapkan Premis 2.'],
    ['y ≤ 3', 'y > 3', 'y ≤ 7', 'y > 7'],
    [
      ['The conclusion "y ≤ 7" is ~p, so this is Form III.', 'Kesimpulan "y ≤ 7" ialah ~p, maka ini Bentuk III.'],
      ['Form III needs Premise 2 to be ~q: the negation of "y > 3".', 'Bentuk III memerlukan Premis 2 ialah ~q: penafian "y > 3".'],
    ],
    ['Premise 2 is **y ≤ 3**. "y > 3" does not force y ≤ 7 (y could be 10), so the argument would be invalid.', 'Premis 2 ialah **y ≤ 3**. "y > 3" tidak memaksa y ≤ 7 (y boleh jadi 10), maka hujah itu tidak sah.']),

  q('m4c3_38', '3.2', 'advance', ['3.2 Invalid Argument', '3.2 Hujah Tidak Sah'],
    ['"All cats have four legs. Bobo has four legs. So Bobo is a cat." **Diagram 1** shows the sets. Is the argument valid?', '"Semua kucing mempunyai empat kaki. Bobo mempunyai empat kaki. Maka Bobo ialah kucing." **Rajah 1** menunjukkan set-set itu. Adakah hujah itu sah?'],
    [['Not valid: Bobo can be outside the "cats" circle', 'Tidak sah: Bobo boleh berada di luar bulatan "kucing"'], ['Valid: it follows Form I', 'Sah: ia mengikut Bentuk I'], ['Valid: both premises are true', 'Sah: kedua-dua premis benar'], ['Valid: it follows Form II', 'Sah: ia mengikut Bentuk II']],
    [
      ['Form I needs Premise 2 to put Bobo INSIDE the cats circle.', 'Bentuk I memerlukan Premis 2 meletakkan Bobo DI DALAM bulatan kucing.'],
      ['Premise 2 only puts Bobo in the "four legs" circle. A dog fits there too.', 'Premis 2 hanya meletakkan Bobo dalam bulatan "empat kaki". Anjing juga muat di situ.'],
    ],
    ['Bobo could be a dog, outside the cats circle, so the argument is **not valid**. True premises do not make an argument valid; the form does.', 'Bobo mungkin anjing, di luar bulatan kucing, maka hujah itu **tidak sah**. Premis yang benar tidak menjadikan hujah sah; bentuknya yang menentukan.'],
    { figure: { kind: 'venn', mode: 'subset', outer: L('Four legs', 'Empat kaki'), inner: L('Cats', 'Kucing'), point: { at: 'outer', label: 'Bobo?' } } }),

  q('m4c3_39', '3.2', 'refresh', ['3.2 Sound Argument', '3.2 Hujah Munasabah'],
    ['"All even numbers are divisible by 2. 14 is an even number. So 14 is divisible by 2." Describe this argument.', '"Semua nombor genap boleh dibahagi tepat dengan 2. 14 ialah nombor genap. Maka 14 boleh dibahagi tepat dengan 2." Huraikan hujah ini.'],
    [['Valid and sound', 'Sah dan munasabah'], ['Valid but not sound', 'Sah tetapi tidak munasabah'], ['Not valid but sound', 'Tidak sah tetapi munasabah'], ['Inductive and strong', 'Induktif dan kuat']],
    [
      ['Is it in a correct form? Are both premises true?', 'Adakah ia dalam bentuk yang betul? Adakah kedua-dua premis benar?'],
      ['Form I, and both premises are true.', 'Bentuk I, dan kedua-dua premis benar.'],
    ],
    ['It follows Form I (valid) and both premises are true, so it is **valid and sound**. "Not valid but sound" can never happen.', 'Ia mengikut Bentuk I (sah) dan kedua-dua premis benar, maka ia **sah dan munasabah**. "Tidak sah tetapi munasabah" tidak mungkin berlaku.']),

  q('m4c3_40', '3.2', 'refresh', ['3.2 Number Pattern', '3.2 Pola Nombor'],
    ['**Table 1** shows a pattern for 5, 8, 11, 14, … Make a general conclusion by induction.', '**Jadual 1** menunjukkan pola bagi 5, 8, 11, 14, … Buat kesimpulan umum secara induktif.'],
    [['3n + 2, n = 1, 2, 3, 4, …', '3n + 2, n = 1, 2, 3, 4, …'], ['2n + 3, n = 1, 2, 3, 4, …', '2n + 3, n = 1, 2, 3, 4, …'], ['n + 3, n = 1, 2, 3, 4, …', 'n + 3, n = 1, 2, 3, 4, …'], ['3n − 1, n = 1, 2, 3, 4, …', '3n − 1, n = 1, 2, 3, 4, …']],
    [
      ['The 3 and the + 2 stay the same in every row.', '3 dan + 2 kekal sama dalam setiap baris.'],
      ['Only the number in the brackets changes: 1, 2, 3, 4.', 'Hanya nombor dalam kurungan berubah: 1, 2, 3, 4.'],
    ],
    ['The terms are 3(n) + 2, so the conclusion is **3n + 2**. 2n + 3 gives 5 for n = 1 but 7 for n = 2.', 'Sebutan ialah 3(n) + 2, maka kesimpulannya **3n + 2**. 2n + 3 memberi 5 untuk n = 1 tetapi 7 untuk n = 2.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Term', 'Sebutan'), L('Pattern', 'Pola')], rows: [['5', '3(1) + 2'], ['8', '3(2) + 2'], ['11', '3(3) + 2'], ['14', '3(4) + 2']] } }),

  q('m4c3_41', '3.2', 'advance', ['3.2 Square Pattern', '3.2 Pola Kuasa Dua'],
    ['**Table 1** shows the sequence 2, 8, 18, 32, … Make a general conclusion by induction.', '**Jadual 1** menunjukkan jujukan 2, 8, 18, 32, … Buat kesimpulan umum secara induktif.'],
    [['2n², n = 1, 2, 3, 4, …', '2n², n = 1, 2, 3, 4, …'], ['(2n)², n = 1, 2, 3, 4, …', '(2n)², n = 1, 2, 3, 4, …'], ['6n − 4, n = 1, 2, 3, 4, …', '6n − 4, n = 1, 2, 3, 4, …'], ['n² + 1, n = 1, 2, 3, 4, …', 'n² + 1, n = 1, 2, 3, 4, …']],
    [
      ['Divide each term by 2: 1, 4, 9, 16.', 'Bahagi setiap sebutan dengan 2: 1, 4, 9, 16.'],
      ['1, 4, 9, 16 are the square numbers n².', '1, 4, 9, 16 ialah nombor kuasa dua n².'],
    ],
    ['Each term is 2 × n², so the conclusion is **2n²**. (2n)² gives 4, 16, 36, …; 6n − 4 works for the first two terms only.', 'Setiap sebutan ialah 2 × n², maka kesimpulannya **2n²**. (2n)² memberi 4, 16, 36, …; 6n − 4 hanya betul untuk dua sebutan pertama.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['n', '1', '2', '3', '4'], rows: [[L('Term', 'Sebutan'), '2', '8', '18', '32']] } }),

  q('m4c3_42', '3.2', 'advance', ['3.2 Strong or Weak', '3.2 Kuat atau Lemah'],
    ['"Ali saw three white cats this morning. So all cats are white." Describe this inductive argument.', '"Ali melihat tiga ekor kucing putih pagi ini. Maka semua kucing berwarna putih." Huraikan hujah induktif ini.'],
    [['Weak: three cases are too few to claim "all"', 'Lemah: tiga kes terlalu sedikit untuk mendakwa "semua"'], ['Strong: every cat he saw was white', 'Kuat: setiap kucing yang dilihatnya putih'], ['Strong and cogent', 'Kuat dan meyakinkan'], ['Valid and sound', 'Sah dan munasabah']],
    [
      ['A strong inductive argument makes its conclusion likely to be true.', 'Hujah induktif yang kuat menjadikan kesimpulannya berkemungkinan benar.'],
      ['Are all cats really white?', 'Adakah semua kucing benar-benar putih?'],
    ],
    ['Three cats cannot support a claim about all cats, so it is **weak**. "Valid and sound" describe deductive arguments, not inductive ones.', 'Tiga ekor kucing tidak dapat menyokong dakwaan tentang semua kucing, maka ia **lemah**. "Sah dan munasabah" menghuraikan hujah deduktif, bukan induktif.']),

  q('m4c3_43', '3.2', 'refresh', ['3.2 Cogent', '3.2 Meyakinkan'],
    ['An inductive argument is **cogent** when …', 'Hujah induktif adalah **meyakinkan** apabila …'],
    [['it is strong and all its premises are true', 'ia kuat dan semua premisnya benar'], ['it is valid and all its premises are true', 'ia sah dan semua premisnya benar'], ['its conclusion is certainly true', 'kesimpulannya pasti benar'], ['it has at least two premises', 'ia mempunyai sekurang-kurangnya dua premis']],
    [
      ['Cogent is to inductive what sound is to deductive.', 'Meyakinkan bagi induktif sama seperti munasabah bagi deduktif.'],
      ['Inductive arguments are strong or weak, not valid or invalid.', 'Hujah induktif adalah kuat atau lemah, bukan sah atau tidak sah.'],
    ],
    ['Cogent means **strong, with all premises true**. "Valid and true premises" defines a sound deductive argument; an inductive conclusion is only probable, never certain.', 'Meyakinkan bermaksud **kuat, dengan semua premis benar**. "Sah dan premis benar" ialah takrif hujah deduktif yang munasabah; kesimpulan induktif hanya berkemungkinan, tidak pasti.']),

  q('m4c3_44', '3.2', 'advance', ['3.2 Savings Pattern', '3.2 Pola Simpanan'],
    ['**Table 1** shows Mei Ling\'s total savings at the end of each month. Make a general conclusion by induction for her savings after n months.', '**Jadual 1** menunjukkan jumlah simpanan Mei Ling pada akhir setiap bulan. Buat kesimpulan umum secara induktif bagi simpanannya selepas n bulan.'],
    [['RM(30n + 20), n = 1, 2, 3, …', 'RM(30n + 20), n = 1, 2, 3, …'], ['RM50n, n = 1, 2, 3, …', 'RM50n, n = 1, 2, 3, …'], ['RM(30n + 50), n = 1, 2, 3, …', 'RM(30n + 50), n = 1, 2, 3, …'], ['RM(20n + 30), n = 1, 2, 3, …', 'RM(20n + 30), n = 1, 2, 3, …']],
    [
      ['The savings go up by RM30 each month.', 'Simpanan bertambah RM30 setiap bulan.'],
      ['50 = 30(1) + 20, 80 = 30(2) + 20.', '50 = 30(1) + 20, 80 = 30(2) + 20.'],
    ],
    ['Each total is 30(n) + 20, so the conclusion is **RM(30n + 20)**. RM50n gives 100 in month 2; 30n + 50 gives 80 in month 1.', 'Setiap jumlah ialah 30(n) + 20, maka kesimpulannya **RM(30n + 20)**. RM50n memberi 100 pada bulan 2; 30n + 50 memberi 80 pada bulan 1.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Month, n', 'Bulan, n'), '1', '2', '3', '4'], rows: [[L('Savings (RM)', 'Simpanan (RM)'), '50', '80', '110', '140']] } }),
])

import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 3 · Subtopic practice
   3.1 Statements · m4c3_15 – m4c3_29 (15 questions)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.logic')
const TABLE1 = L('Table 1', 'Jadual 1')
const T = L('True', 'Benar')
const F = L('False', 'Palsu')
const S = (en, ms) => [en, ms]

export const MT4C3_PRACTICE_A = Object.fromEntries([
  q('m4c3_15', '3.1', 'refresh', ['3.1 Not a Statement', '3.1 Bukan Pernyataan'],
    ['Which of the following is **not** a statement?', 'Antara berikut, yang manakah **bukan** pernyataan?'],
    ['2x + 1 = 7', '4 + 5 = 9', '4 + 5 = 10', S('All squares have four sides.', 'Semua segi empat sama mempunyai empat sisi.')],
    [
      ['A false sentence can still be a statement.', 'Ayat yang palsu masih boleh menjadi pernyataan.'],
      ['Can you say whether 2x + 1 = 7 is true without knowing x?', 'Bolehkah anda tentukan 2x + 1 = 7 benar tanpa mengetahui x?'],
    ],
    ['**2x + 1 = 7** is true only when x = 3, so it is not a statement. 4 + 5 = 10 is false, but it is still a statement.', '**2x + 1 = 7** benar hanya apabila x = 3, maka ia bukan pernyataan. 4 + 5 = 10 palsu, tetapi masih pernyataan.']),

  q('m4c3_16', '3.1', 'refresh', ['3.1 True Statement', '3.1 Pernyataan Benar'],
    ['**Table 1** shows four statements. Which statement is **true**?', '**Jadual 1** menunjukkan empat pernyataan. Pernyataan manakah yang **benar**?'],
    ['Q', 'P', 'R', 'S'],
    [
      ['"Some" needs just one example; "all" fails with one counter-example.', '"Sebilangan" memerlukan satu contoh; "semua" gagal dengan satu contoh penyangkal.'],
      ['Is 6 a multiple of 3? Is it even?', 'Adakah 6 gandaan 3? Adakah ia genap?'],
    ],
    ['**Q** is true: 6 is a multiple of 3 and is even. P fails for 2; R fails because a rhombus\'s diagonals are usually unequal; 0.5 < 0.55, so S is false.', '**Q** benar: 6 ialah gandaan 3 dan genap. P gagal untuk 2; R gagal kerana pepenjuru rombus biasanya tidak sama; 0.5 < 0.55, maka S palsu.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Statement', 'Pernyataan')], rows: [['P', L('All prime numbers are odd.', 'Semua nombor perdana ialah nombor ganjil.')], ['Q', L('Some multiples of 3 are even.', 'Sebilangan gandaan 3 ialah nombor genap.')], ['R', L('All rhombuses have equal diagonals.', 'Semua rombus mempunyai pepenjuru yang sama panjang.')], ['S', '0.5 > 0.55']] } }),

  q('m4c3_17', '3.1', 'refresh', ['3.1 Quantifiers', '3.1 Pengkuantiti'],
    ['Complete with a quantifier to make a **true** statement: "____ even numbers are divisible by 4."', 'Lengkapkan dengan pengkuantiti untuk membentuk pernyataan **benar**: "____ nombor genap boleh dibahagi tepat dengan 4."'],
    [['Some', 'Sebilangan'], ['All', 'Semua'], ['No', 'Tiada'], ['Every', 'Setiap']],
    [
      ['Try 4, 8, 6 and 10.', 'Cuba 4, 8, 6 dan 10.'],
      ['4 and 8 work but 6 and 10 do not.', '4 dan 8 berjaya tetapi 6 dan 10 tidak.'],
    ],
    ['Only some even numbers work, so the answer is **Some**. "All" and "Every" fail for 6; "No" fails for 8.', 'Hanya sebilangan nombor genap yang berjaya, maka jawapannya **Sebilangan**. "Semua" dan "Setiap" gagal untuk 6; "Tiada" gagal untuk 8.']),

  q('m4c3_18', '3.1', 'advance', ['3.1 Negating "All"', '3.1 Menafikan "Semua"'],
    ['Write the negation of "All triangles have a right angle".', 'Tulis penafian bagi "Semua segi tiga mempunyai sudut tegak".'],
    [['Not all triangles have a right angle.', 'Bukan semua segi tiga mempunyai sudut tegak.'], ['All triangles do not have a right angle.', 'Semua segi tiga tidak mempunyai sudut tegak.'], ['Some triangles have a right angle.', 'Sebilangan segi tiga mempunyai sudut tegak.'], ['No triangle has a right angle.', 'Tiada segi tiga mempunyai sudut tegak.']],
    [
      ['Put "not" in front of the quantifier: "Not all …".', 'Letakkan "bukan" di hadapan pengkuantiti: "Bukan semua …".'],
      ['A negation always has the opposite truth value.', 'Penafian sentiasa mempunyai nilai kebenaran yang bertentangan.'],
    ],
    ['The negation is **"Not all triangles have a right angle"** (true, as the statement was false). "All … do not" and "No triangle" are false too, so they cannot be the negation.', 'Penafiannya **"Bukan semua segi tiga mempunyai sudut tegak"** (benar, kerana pernyataan asal palsu). "Semua … tidak" dan "Tiada segi tiga" juga palsu, maka ia bukan penafian.']),

  q('m4c3_19', '3.1', 'advance', ['3.1 Truth Table "or"', '3.1 Jadual Kebenaran "atau"'],
    ['**Table 1** is the truth table for "p or q", with the last column missing. Which list fills the column from top to bottom?', '**Jadual 1** ialah jadual kebenaran bagi "p atau q", dengan lajur terakhir tiada. Senarai manakah mengisi lajur itu dari atas ke bawah?'],
    [['True, True, True, False', 'Benar, Benar, Benar, Palsu'], ['True, False, False, False', 'Benar, Palsu, Palsu, Palsu'], ['False, True, True, False', 'Palsu, Benar, Benar, Palsu'], ['True, True, False, False', 'Benar, Benar, Palsu, Palsu']],
    [
      ['"or" needs at least one true part.', '"atau" memerlukan sekurang-kurangnya satu bahagian benar.'],
      ['Only the last row has both parts false.', 'Hanya baris terakhir mempunyai kedua-dua bahagian palsu.'],
    ],
    ['**True, True, True, False**: "p or q" is false only when both are false. True, False, False, False is the column for "p and q".', '**Benar, Benar, Benar, Palsu**: "p atau q" palsu hanya apabila kedua-duanya palsu. Benar, Palsu, Palsu, Palsu ialah lajur bagi "p dan q".'],
    { figure: { kind: 'table', caption: TABLE1, head: ['p', 'q', L('p or q', 'p atau q')], rows: [[T, T, '?'], [T, F, '?'], [F, T, '?'], [F, F, '?']] } }),

  q('m4c3_20', '3.1', 'advance', ['3.1 Compound Truth', '3.1 Kebenaran Majmuk'],
    ['p: 7 is an odd number. q: 7 > 10. Which compound statement is **true**?', 'p: 7 ialah nombor ganjil. q: 7 > 10. Pernyataan majmuk manakah yang **benar**?'],
    [['7 is an odd number or 7 > 10.', '7 ialah nombor ganjil atau 7 > 10.'], ['7 is an odd number and 7 > 10.', '7 ialah nombor ganjil dan 7 > 10.'], ['7 is not an odd number or 7 > 10.', '7 bukan nombor ganjil atau 7 > 10.'], ['7 is not an odd number and 7 ≤ 10.', '7 bukan nombor ganjil dan 7 ≤ 10.']],
    [
      ['p is true and q is false.', 'p benar dan q palsu.'],
      ['"and" needs both parts true; "or" needs one.', '"dan" memerlukan kedua-dua bahagian benar; "atau" memerlukan satu.'],
    ],
    ['"p or q" has a true part (p), so **"7 is an odd number or 7 > 10"** is true. The "and" options each contain a false part, and "~p or q" has two false parts.', '"p atau q" ada bahagian benar (p), maka **"7 ialah nombor ganjil atau 7 > 10"** benar. Pilihan "dan" masing-masing ada bahagian palsu, dan "~p atau q" ada dua bahagian palsu.']),

  q('m4c3_21', '3.1', 'refresh', ['3.1 Antecedent', '3.1 Antejadian'],
    ['In the implication "If 2x = 10, then x = 5", what is the **antecedent**?', 'Dalam implikasi "Jika 2x = 10, maka x = 5", apakah **antejadian**?'],
    ['2x = 10', 'x = 5', 'x = 10', '2x = 5'],
    [
      ['"If p, then q": p is the antecedent, q is the consequent.', '"Jika p, maka q": p ialah antejadian, q ialah akibat.'],
      ['The antecedent comes straight after "If".', 'Antejadian datang selepas "Jika".'],
    ],
    ['The antecedent is **2x = 10**; x = 5 is the consequent.', 'Antejadian ialah **2x = 10**; x = 5 ialah akibat.']),

  q('m4c3_22', '3.1', 'advance', ['3.1 Inverse', '3.1 Songsangan'],
    ['Write the **inverse** of "If a polygon is a hexagon, then it has 6 sides".', 'Tulis **songsangan** bagi "Jika sebuah poligon ialah heksagon, maka ia mempunyai 6 sisi".'],
    [['If a polygon is not a hexagon, then it does not have 6 sides.', 'Jika sebuah poligon bukan heksagon, maka ia tidak mempunyai 6 sisi.'], ['If a polygon has 6 sides, then it is a hexagon.', 'Jika sebuah poligon mempunyai 6 sisi, maka ia ialah heksagon.'], ['If a polygon does not have 6 sides, then it is not a hexagon.', 'Jika sebuah poligon tidak mempunyai 6 sisi, maka ia bukan heksagon.'], ['A polygon is a hexagon and it has 6 sides.', 'Sebuah poligon ialah heksagon dan ia mempunyai 6 sisi.']],
    [
      ['Inverse: "If ~p, then ~q". Keep the order, negate both parts.', 'Songsangan: "Jika ~p, maka ~q". Kekalkan susunan, nafikan kedua-dua bahagian.'],
      ['Do not swap the parts: swapping gives the converse.', 'Jangan tukar bahagian: menukar memberi akas.'],
    ],
    ['Inverse: **If a polygon is not a hexagon, then it does not have 6 sides**. Swapping gives the converse; swapping and negating gives the contrapositive.', 'Songsangan: **Jika sebuah poligon bukan heksagon, maka ia tidak mempunyai 6 sisi**. Menukar memberi akas; menukar dan menafikan memberi kontrapositif.']),

  q('m4c3_23', '3.1', 'advance', ['3.1 Contrapositive', '3.1 Kontrapositif'],
    ['Write the **contrapositive** of "If x > 4, then x > 2".', 'Tulis **kontrapositif** bagi "Jika x > 4, maka x > 2".'],
    [['If x ≤ 2, then x ≤ 4.', 'Jika x ≤ 2, maka x ≤ 4.'], ['If x > 2, then x > 4.', 'Jika x > 2, maka x > 4.'], ['If x ≤ 4, then x ≤ 2.', 'Jika x ≤ 4, maka x ≤ 2.'], ['If x < 2, then x < 4.', 'Jika x < 2, maka x < 4.']],
    [
      ['Contrapositive: "If ~q, then ~p". Swap AND negate.', 'Kontrapositif: "Jika ~q, maka ~p". Tukar DAN nafikan.'],
      ['The negation of x > 2 is x ≤ 2, not x < 2.', 'Penafian x > 2 ialah x ≤ 2, bukan x < 2.'],
    ],
    ['Contrapositive: **If x ≤ 2, then x ≤ 4**. "If x > 2, then x > 4" is the converse and "If x ≤ 4, then x ≤ 2" is the inverse; "<" leaves out x = 2.', 'Kontrapositif: **Jika x ≤ 2, maka x ≤ 4**. "Jika x > 2, maka x > 4" ialah akas dan "Jika x ≤ 4, maka x ≤ 2" ialah songsangan; "<" tertinggal x = 2.']),

  q('m4c3_24', '3.1', 'advance', ['3.1 Truth Table "If p, then q"', '3.1 Jadual Kebenaran "Jika p, maka q"'],
    ['**Table 1** is the truth table for "If p, then q", with the last column missing. Which list fills it from top to bottom?', '**Jadual 1** ialah jadual kebenaran bagi "Jika p, maka q", dengan lajur terakhir tiada. Senarai manakah mengisinya dari atas ke bawah?'],
    [['True, False, True, True', 'Benar, Palsu, Benar, Benar'], ['True, False, False, False', 'Benar, Palsu, Palsu, Palsu'], ['True, True, True, False', 'Benar, Benar, Benar, Palsu'], ['True, False, False, True', 'Benar, Palsu, Palsu, Benar']],
    [
      ['An implication breaks only when a true antecedent leads to a false consequent.', 'Implikasi gagal hanya apabila antejadian benar membawa kepada akibat palsu.'],
      ['That is row 2 (p true, q false). Every other row is true.', 'Itu baris 2 (p benar, q palsu). Setiap baris lain benar.'],
    ],
    ['**True, False, True, True**: "If p, then q" is false only when p is true and q is false. When p is false the implication is true.', '**Benar, Palsu, Benar, Benar**: "Jika p, maka q" palsu hanya apabila p benar dan q palsu. Apabila p palsu, implikasi itu benar.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['p', 'q', L('If p, then q', 'Jika p, maka q')], rows: [[T, T, '?'], [T, F, '?'], [F, T, '?'], [F, F, '?']] } }),

  q('m4c3_25', '3.1', 'advance', ['3.1 False Antecedent', '3.1 Antejadian Palsu'],
    ['State the truth value of "If 3 + 4 = 8, then 5 is an even number".', 'Nyatakan nilai kebenaran bagi "Jika 3 + 4 = 8, maka 5 ialah nombor genap".'],
    [['True, because the antecedent is false', 'Benar, kerana antejadian palsu'], ['False, because both parts are false', 'Palsu, kerana kedua-dua bahagian palsu'], ['False, because 5 is odd', 'Palsu, kerana 5 ialah nombor ganjil'], ['It is not a statement', 'Ia bukan pernyataan']],
    [
      ['Check the antecedent: is 3 + 4 = 8?', 'Semak antejadian: adakah 3 + 4 = 8?'],
      ['A false antecedent makes the whole implication true.', 'Antejadian palsu menjadikan seluruh implikasi benar.'],
    ],
    ['3 + 4 = 8 is false, so the implication is **true, because the antecedent is false** (rows 3 and 4 of the truth table). It is only false when a true antecedent gives a false consequent.', '3 + 4 = 8 palsu, maka implikasi itu **benar, kerana antejadian palsu** (baris 3 dan 4 jadual kebenaran). Ia hanya palsu apabila antejadian benar memberi akibat palsu.']),

  q('m4c3_26', '3.1', 'advance', ['3.1 Related Implications', '3.1 Implikasi Berkaitan'],
    ['**Table 1** shows an implication and three statements formed from it. Which **two** are true?', '**Jadual 1** menunjukkan satu implikasi dan tiga pernyataan yang dibentuk daripadanya. **Dua** pernyataan manakah yang benar?'],
    [['P and S', 'P dan S'], ['P and Q', 'P dan Q'], ['Q and R', 'Q dan R'], ['R and S', 'R dan S']],
    [
      ['An implication and its contrapositive always have the same truth value.', 'Implikasi dan kontrapositifnya sentiasa mempunyai nilai kebenaran yang sama.'],
      ['Try x = −2 in Q: (−2)² = 4, but x ≠ 2.', 'Cuba x = −2 dalam Q: (−2)² = 4, tetapi x ≠ 2.'],
    ],
    ['P is true, so its contrapositive S is true too: **P and S**. x = −2 makes the converse Q and the inverse R false.', 'P benar, maka kontrapositifnya S juga benar: **P dan S**. x = −2 menjadikan akas Q dan songsangan R palsu.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Statement', 'Pernyataan')], rows: [['P', L('If x = 2, then x² = 4.', 'Jika x = 2, maka x² = 4.')], ['Q', L('If x² = 4, then x = 2.', 'Jika x² = 4, maka x = 2.')], ['R', L('If x ≠ 2, then x² ≠ 4.', 'Jika x ≠ 2, maka x² ≠ 4.')], ['S', L('If x² ≠ 4, then x ≠ 2.', 'Jika x² ≠ 4, maka x ≠ 2.')]] } }),

  q('m4c3_27', '3.1', 'refresh', ['3.1 Counter-example', '3.1 Contoh Penyangkal'],
    ['Which number is a **counter-example** to "All prime numbers are odd numbers"?', 'Nombor manakah ialah **contoh penyangkal** bagi "Semua nombor perdana ialah nombor ganjil"?'],
    ['2', '9', '3', '1'],
    [
      ['You need a prime number that is NOT odd.', 'Anda perlukan nombor perdana yang BUKAN ganjil.'],
      ['Which prime number is even?', 'Nombor perdana manakah yang genap?'],
    ],
    ['**2** is prime and even, so the statement is false. 9 and 1 are not prime; 3 is prime and odd, so it agrees with the statement.', '**2** perdana dan genap, maka pernyataan itu palsu. 9 dan 1 bukan perdana; 3 perdana dan ganjil, maka ia bersetuju dengan pernyataan.']),

  q('m4c3_28', '3.1', 'advance', ['3.1 Counter-example for "If"', '3.1 Contoh Penyangkal untuk "Jika"'],
    ['Which value of x is a counter-example to "If x² > 4, then x > 2"?', 'Nilai x manakah ialah contoh penyangkal bagi "Jika x² > 4, maka x > 2"?'],
    ['x = −3', 'x = 3', 'x = 2', 'x = 1'],
    [
      ['A counter-example makes x² > 4 true but x > 2 false.', 'Contoh penyangkal menjadikan x² > 4 benar tetapi x > 2 palsu.'],
      ['Try a negative number.', 'Cuba nombor negatif.'],
    ],
    ['x = −3 gives x² = 9 > 4 but −3 < 2, so **x = −3** breaks the implication. x = 3 agrees with it; x = 2 and x = 1 make x² > 4 false, so they test nothing.', 'x = −3 memberi x² = 9 > 4 tetapi −3 < 2, maka **x = −3** mematahkan implikasi itu. x = 3 bersetuju; x = 2 dan x = 1 menjadikan x² > 4 palsu, jadi tidak menguji apa-apa.']),

  q('m4c3_29', '3.1', 'advance', ['3.1 Joining Two Implications', '3.1 Menggabungkan Dua Implikasi'],
    ['**Table 1** shows two true implications. Join them into **one** statement.', '**Jadual 1** menunjukkan dua implikasi yang benar. Gabungkan menjadi **satu** pernyataan.'],
    [['x is a multiple of 10 if and only if x ends with the digit 0.', 'x ialah gandaan 10 jika dan hanya jika x berakhir dengan digit 0.'], ['x is a multiple of 10 and x ends with the digit 0.', 'x ialah gandaan 10 dan x berakhir dengan digit 0.'], ['x is a multiple of 10 or x ends with the digit 0.', 'x ialah gandaan 10 atau x berakhir dengan digit 0.'], ['If x ends with the digit 0, then x is a multiple of 10.', 'Jika x berakhir dengan digit 0, maka x ialah gandaan 10.']],
    [
      ['Implication 2 is the converse of implication 1.', 'Implikasi 2 ialah akas bagi implikasi 1.'],
      ['"If p, then q" and "If q, then p" join as "p if and only if q".', '"Jika p, maka q" dan "Jika q, maka p" digabung sebagai "p jika dan hanya jika q".'],
    ],
    ['Together they make **"x is a multiple of 10 if and only if x ends with the digit 0"**. The last option only repeats implication 2.', 'Bersama-sama ia membentuk **"x ialah gandaan 10 jika dan hanya jika x berakhir dengan digit 0"**. Pilihan terakhir hanya mengulang implikasi 2.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', L('Implication', 'Implikasi')], rows: [['1', L('If x is a multiple of 10, then x ends with the digit 0.', 'Jika x ialah gandaan 10, maka x berakhir dengan digit 0.')], ['2', L('If x ends with the digit 0, then x is a multiple of 10.', 'Jika x berakhir dengan digit 0, maka x ialah gandaan 10.')]] } }),
])

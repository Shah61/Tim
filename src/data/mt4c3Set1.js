import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 3: LOGICAL REASONING
   Objective Set 1: whole chapter (3.1 Statements, 3.2 Arguments) · m4c3_1 – m4c3_14
   Correct answer written FIRST; mt4c3.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.logic')
const TABLE1 = L('Table 1', 'Jadual 1')
const T = L('True', 'Benar')
const F = L('False', 'Palsu')
const ARG = [L('Premise 1', 'Premis 1'), L('Premise 2', 'Premis 2'), L('Conclusion', 'Kesimpulan')]
const argTable = (p1, p2, c) => ({ kind: 'table', caption: TABLE1, head: [L('Part', 'Bahagian'), L('Statement', 'Pernyataan')], rows: [[ARG[0], L(...p1)], [ARG[1], L(...p2)], [ARG[2], L(...c)]] })

export const MT4C3_SET1 = Object.fromEntries([
  q('m4c3_1', '3.1', 'refresh', ['3.1 Statements', '3.1 Pernyataan'],
    ['Which of the following is a **statement**?', 'Antara berikut, yang manakah **pernyataan**?'],
    [['7 is a prime number.', '7 ialah nombor perdana.'], ['Close the door.', 'Tutup pintu itu.'], ['x + 3 = 5', 'x + 3 = 5'], ['Is 9 a perfect square?', 'Adakah 9 kuasa dua sempurna?']],
    [
      ['A statement is a sentence that is either true or false, but not both.', 'Pernyataan ialah ayat yang sama ada benar atau palsu, tetapi bukan kedua-duanya.'],
      ['Orders and questions are neither true nor false. x + 3 = 5 depends on x.', 'Arahan dan soalan bukan benar atau palsu. x + 3 = 5 bergantung pada x.'],
    ],
    ['"**7 is a prime number**" is true, so it is a statement. An order or a question has no truth value, and x + 3 = 5 is true only when x = 2.', '"**7 ialah nombor perdana**" adalah benar, maka ia pernyataan. Arahan atau soalan tiada nilai kebenaran, dan x + 3 = 5 benar hanya apabila x = 2.']),

  q('m4c3_2', '3.1', 'refresh', ['3.1 Truth Value', '3.1 Nilai Kebenaran'],
    ['**Table 1** shows four statements. Which statement is **false**?', '**Jadual 1** menunjukkan empat pernyataan. Pernyataan manakah yang **palsu**?'],
    ['R', 'P', 'Q', 'S'],
    [
      ['To show an "all" statement is false, one counter-example is enough.', 'Untuk menunjukkan pernyataan "semua" palsu, satu contoh penyangkal sudah cukup.'],
      ['Is 10 a multiple of 5? Is it odd?', 'Adakah 10 gandaan 5? Adakah ia ganjil?'],
    ],
    ['**R** is false: 10 is a multiple of 5 but it is even. P is true, Q is true (2 is prime and even) and S is true.', '**R** palsu: 10 ialah gandaan 5 tetapi genap. P benar, Q benar (2 perdana dan genap) dan S benar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Statement', 'Pernyataan')], rows: [['P', L('All squares are rectangles.', 'Semua segi empat sama ialah segi empat tepat.')], ['Q', L('Some prime numbers are even.', 'Sebilangan nombor perdana ialah nombor genap.')], ['R', L('All multiples of 5 are odd.', 'Semua gandaan 5 ialah nombor ganjil.')], ['S', '−3 > −5']] } }),

  q('m4c3_3', '3.1', 'refresh', ['3.1 Negation', '3.1 Penafian'],
    ['Given p: 9 is a prime number. Write the negation ~p and state its truth value.', 'Diberi p: 9 ialah nombor perdana. Tulis penafian ~p dan nyatakan nilai kebenarannya.'],
    [['~p: 9 is not a prime number. True', '~p: 9 bukan nombor perdana. Benar'], ['~p: 9 is not a prime number. False', '~p: 9 bukan nombor perdana. Palsu'], ['~p: 9 is an odd number. True', '~p: 9 ialah nombor ganjil. Benar'], ['~p: 9 is a prime number. False', '~p: 9 ialah nombor perdana. Palsu']],
    [
      ['Negate by adding "not" (bukan / tidak).', 'Nafikan dengan menambah "bukan" atau "tidak".'],
      ['p is false (9 = 3 × 3), so ~p has the opposite truth value.', 'p palsu (9 = 3 × 3), maka ~p mempunyai nilai kebenaran yang bertentangan.'],
    ],
    ['p is false, so **~p: 9 is not a prime number** is **true**. "9 is an odd number" is a different statement, not the negation.', 'p palsu, maka **~p: 9 bukan nombor perdana** adalah **benar**. "9 ialah nombor ganjil" ialah pernyataan lain, bukan penafian.']),

  q('m4c3_4', '3.1', 'refresh', ['3.1 Compound "and"', '3.1 Majmuk "dan"'],
    ['p: 3 is a factor of 12. q: 12 is a multiple of 5. Using **Table 1**, state the truth value of "p and q".', 'p: 3 ialah faktor bagi 12. q: 12 ialah gandaan 5. Menggunakan **Jadual 1**, nyatakan nilai kebenaran "p dan q".'],
    [['False, because q is false', 'Palsu, kerana q palsu'], ['True, because p is true', 'Benar, kerana p benar'], ['True, because both are true', 'Benar, kerana kedua-duanya benar'], ['False, because p is false', 'Palsu, kerana p palsu']],
    [
      ['"p and q" is true only when BOTH p and q are true.', '"p dan q" benar hanya apabila KEDUA-DUA p dan q benar.'],
      ['p is true, but is 12 a multiple of 5?', 'p benar, tetapi adakah 12 gandaan 5?'],
    ],
    ['p is true and q is false, so "p and q" is **false, because q is false** (row 2 of the table).', 'p benar dan q palsu, maka "p dan q" adalah **palsu, kerana q palsu** (baris 2 jadual).'],
    { figure: { kind: 'table', caption: TABLE1, head: ['p', 'q', L('p and q', 'p dan q')], rows: [[T, T, T], [T, F, F], [F, T, F], [F, F, F]] } }),

  q('m4c3_5', '3.1', 'refresh', ['3.1 Compound "or"', '3.1 Majmuk "atau"'],
    ['p: 5 > 7. q: √16 = 4. Using **Table 1**, state the truth value of "p or q".', 'p: 5 > 7. q: √16 = 4. Menggunakan **Jadual 1**, nyatakan nilai kebenaran "p atau q".'],
    [['True, because q is true', 'Benar, kerana q benar'], ['False, because p is false', 'Palsu, kerana p palsu'], ['True, because p is true', 'Benar, kerana p benar'], ['False, because both are false', 'Palsu, kerana kedua-duanya palsu']],
    [
      ['"p or q" is true when AT LEAST ONE of p, q is true.', '"p atau q" benar apabila SEKURANG-KURANGNYA SATU daripada p, q benar.'],
      ['5 > 7 is false. Is √16 = 4 true?', '5 > 7 palsu. Adakah √16 = 4 benar?'],
    ],
    ['p is false but q is true, so "p or q" is **true, because q is true** (row 3). It is false only when both parts are false.', 'p palsu tetapi q benar, maka "p atau q" adalah **benar, kerana q benar** (baris 3). Ia palsu hanya apabila kedua-dua bahagian palsu.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['p', 'q', L('p or q', 'p atau q')], rows: [[T, T, T], [T, F, T], [F, T, T], [F, F, F]] } }),

  q('m4c3_6', '3.1', 'advance', ['3.1 Converse', '3.1 Akas'],
    ['Write the **converse** of the implication "If x = 3, then x² = 9".', 'Tulis **akas** bagi implikasi "Jika x = 3, maka x² = 9".'],
    [['If x² = 9, then x = 3.', 'Jika x² = 9, maka x = 3.'], ['If x ≠ 3, then x² ≠ 9.', 'Jika x ≠ 3, maka x² ≠ 9.'], ['If x² ≠ 9, then x ≠ 3.', 'Jika x² ≠ 9, maka x ≠ 3.'], ['x = 3 if and only if x² = 9.', 'x = 3 jika dan hanya jika x² = 9.']],
    [
      ['For "If p, then q", the converse swaps the two parts: "If q, then p".', 'Bagi "Jika p, maka q", akas menukar dua bahagian: "Jika q, maka p".'],
      ['Do not add "not": that makes the inverse or the contrapositive.', 'Jangan tambah "bukan": itu menghasilkan songsangan atau kontrapositif.'],
    ],
    ['Converse: **If x² = 9, then x = 3**. "If x ≠ 3, then x² ≠ 9" is the inverse; "If x² ≠ 9, then x ≠ 3" is the contrapositive.', 'Akas: **Jika x² = 9, maka x = 3**. "Jika x ≠ 3, maka x² ≠ 9" ialah songsangan; "Jika x² ≠ 9, maka x ≠ 3" ialah kontrapositif.']),

  q('m4c3_7', '3.1', 'advance', ['3.1 Counter-example', '3.1 Contoh Penyangkal'],
    ['The implication "If n is a multiple of 4, then n is even" is true. Its converse is "If n is even, then n is a multiple of 4". Which value of n is a **counter-example** to the converse?', 'Implikasi "Jika n ialah gandaan 4, maka n ialah nombor genap" adalah benar. Akasnya ialah "Jika n ialah nombor genap, maka n ialah gandaan 4". Nilai n manakah ialah **contoh penyangkal** bagi akas itu?'],
    ['6', '8', '12', '7'],
    [
      ['A counter-example makes the first part true and the second part false.', 'Contoh penyangkal menjadikan bahagian pertama benar dan bahagian kedua palsu.'],
      ['You need an even number that is NOT a multiple of 4.', 'Anda perlukan nombor genap yang BUKAN gandaan 4.'],
    ],
    ['**6** is even but not a multiple of 4, so the converse is false. 8 and 12 agree with the converse; 7 is not even, so it tests nothing.', '**6** genap tetapi bukan gandaan 4, maka akas itu palsu. 8 dan 12 bersetuju dengan akas; 7 bukan genap, jadi ia tidak menguji apa-apa.']),

  q('m4c3_8', '3.1', 'advance', ['3.1 If and Only If', '3.1 Jika dan Hanya Jika'],
    ['Write two implications from "A triangle has three equal sides **if and only if** it has three equal angles".', 'Tulis dua implikasi daripada "Sebuah segi tiga mempunyai tiga sisi sama panjang **jika dan hanya jika** ia mempunyai tiga sudut sama besar".'],
    [
      ['If a triangle has three equal sides, then it has three equal angles. If a triangle has three equal angles, then it has three equal sides.', 'Jika sebuah segi tiga mempunyai tiga sisi sama panjang, maka ia mempunyai tiga sudut sama besar. Jika sebuah segi tiga mempunyai tiga sudut sama besar, maka ia mempunyai tiga sisi sama panjang.'],
      ['If a triangle has three equal sides, then it has three equal angles. If a triangle does not have three equal sides, then it does not have three equal angles.', 'Jika sebuah segi tiga mempunyai tiga sisi sama panjang, maka ia mempunyai tiga sudut sama besar. Jika sebuah segi tiga tidak mempunyai tiga sisi sama panjang, maka ia tidak mempunyai tiga sudut sama besar.'],
      ['A triangle has three equal sides and it has three equal angles.', 'Sebuah segi tiga mempunyai tiga sisi sama panjang dan ia mempunyai tiga sudut sama besar.'],
      ['A triangle has three equal sides or it has three equal angles.', 'Sebuah segi tiga mempunyai tiga sisi sama panjang atau ia mempunyai tiga sudut sama besar.'],
    ],
    [
      ['"p if and only if q" means "If p, then q" AND "If q, then p".', '"p jika dan hanya jika q" bermaksud "Jika p, maka q" DAN "Jika q, maka p".'],
      ['The second implication is the converse of the first.', 'Implikasi kedua ialah akas bagi yang pertama.'],
    ],
    ['The two implications are **"If p, then q" and "If q, then p"**. The second wrong option uses the inverse, and "and" or "or" makes a compound statement, not implications.', 'Dua implikasi itu ialah **"Jika p, maka q" dan "Jika q, maka p"**. Pilihan salah kedua menggunakan songsangan, dan "dan" atau "atau" membentuk pernyataan majmuk, bukan implikasi.']),

  q('m4c3_9', '3.2', 'refresh', ['3.2 Inductive Conclusion', '3.2 Kesimpulan Induktif'],
    ['**Table 1** shows a pattern for the sequence 3, 5, 7, 9, … Make a general conclusion **by induction**.', '**Jadual 1** menunjukkan pola bagi jujukan 3, 5, 7, 9, … Buat kesimpulan umum **secara induktif**.'],
    [['2n + 1, n = 1, 2, 3, 4, …', '2n + 1, n = 1, 2, 3, 4, …'], ['n + 2, n = 1, 2, 3, 4, …', 'n + 2, n = 1, 2, 3, 4, …'], ['2n − 1, n = 1, 2, 3, 4, …', '2n − 1, n = 1, 2, 3, 4, …'], ['3n, n = 1, 2, 3, 4, …', '3n, n = 1, 2, 3, 4, …']],
    [
      ['Look at what stays the same in every row and what changes.', 'Lihat apa yang kekal sama dalam setiap baris dan apa yang berubah.'],
      ['The 2 and the + 1 stay; only the number in the brackets changes.', '2 dan + 1 kekal; hanya nombor dalam kurungan berubah.'],
    ],
    ['Each term is 2(n) + 1, so the conclusion is **2n + 1, n = 1, 2, 3, 4, …**. n + 2 works for n = 1 only; 2n − 1 gives 1, 3, 5, …', 'Setiap sebutan ialah 2(n) + 1, maka kesimpulannya **2n + 1, n = 1, 2, 3, 4, …**. n + 2 hanya betul untuk n = 1; 2n − 1 memberi 1, 3, 5, …'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Term', 'Sebutan'), L('Pattern', 'Pola')], rows: [['3', '2(1) + 1'], ['5', '2(2) + 1'], ['7', '2(3) + 1'], ['9', '2(4) + 1']] } }),

  q('m4c3_10', '3.2', 'refresh', ['3.2 Deductive Form I', '3.2 Deduktif Bentuk I'],
    ['**Diagram 1** shows Premise 1: "All multiples of 6 are multiples of 3". Premise 2: "42 is a multiple of 6". What is the conclusion?', '**Rajah 1** menunjukkan Premis 1: "Semua gandaan 6 ialah gandaan 3". Premis 2: "42 ialah gandaan 6". Apakah kesimpulannya?'],
    [['42 is a multiple of 3.', '42 ialah gandaan 3.'], ['All multiples of 3 are multiples of 6.', 'Semua gandaan 3 ialah gandaan 6.'], ['42 is not a multiple of 3.', '42 bukan gandaan 3.'], ['Some multiples of 3 are 42.', 'Sebilangan gandaan 3 ialah 42.']],
    [
      ['Form I: All A are B. C is A. So C is B.', 'Bentuk I: Semua A ialah B. C ialah A. Maka C ialah B.'],
      ['42 is inside the "multiples of 6" circle, which is inside "multiples of 3".', '42 berada dalam bulatan "gandaan 6", yang berada dalam "gandaan 3".'],
    ],
    ['42 sits inside both circles, so **42 is a multiple of 3** (42 = 3 × 14). "All multiples of 3 are multiples of 6" reverses Premise 1 and is false (9 is not).', '42 berada dalam kedua-dua bulatan, maka **42 ialah gandaan 3** (42 = 3 × 14). "Semua gandaan 3 ialah gandaan 6" menterbalikkan Premis 1 dan palsu (9 bukan).'],
    { figure: { kind: 'venn', mode: 'subset', outer: L('Multiples of 3', 'Gandaan 3'), inner: L('Multiples of 6', 'Gandaan 6'), point: { at: 'inner', label: '42' } } }),

  q('m4c3_11', '3.2', 'refresh', ['3.2 Deductive Form II', '3.2 Deduktif Bentuk II'],
    ['**Table 1** shows an argument. Complete the conclusion.', '**Jadual 1** menunjukkan satu hujah. Lengkapkan kesimpulan.'],
    [['8 > 3', '8 > 3'], ['8 > 5', '8 > 5'], ['If 8 > 3, then 8 > 5.', 'Jika 8 > 3, maka 8 > 5.'], ['x > 3', 'x > 3']],
    [
      ['Form II: If p, then q. p is true. So q is true.', 'Bentuk II: Jika p, maka q. p benar. Maka q benar.'],
      ['Here p is "x > 5" with x = 8. What is q with x = 8?', 'Di sini p ialah "x > 5" dengan x = 8. Apakah q dengan x = 8?'],
    ],
    ['Premise 2 says the antecedent is true for x = 8, so the consequent follows: **8 > 3**. "8 > 5" only repeats Premise 2.', 'Premis 2 menyatakan antejadian benar untuk x = 8, maka akibatnya berlaku: **8 > 3**. "8 > 5" hanya mengulang Premis 2.'],
    { figure: argTable(['If x > 5, then x > 3.', 'Jika x > 5, maka x > 3.'], ['8 > 5', '8 > 5'], ['…', '…']) }),

  q('m4c3_12', '3.2', 'advance', ['3.2 Deductive Form III', '3.2 Deduktif Bentuk III'],
    ['Premise 1: If m is divisible by 10, then m ends with the digit 0. Premise 2: 125 does not end with the digit 0. What is the conclusion?', 'Premis 1: Jika m boleh dibahagi tepat dengan 10, maka m berakhir dengan digit 0. Premis 2: 125 tidak berakhir dengan digit 0. Apakah kesimpulannya?'],
    [['125 is not divisible by 10.', '125 tidak boleh dibahagi tepat dengan 10.'], ['125 is divisible by 10.', '125 boleh dibahagi tepat dengan 10.'], ['125 is divisible by 5.', '125 boleh dibahagi tepat dengan 5.'], ['125 ends with the digit 5.', '125 berakhir dengan digit 5.']],
    [
      ['Form III: If p, then q. Not q. So not p.', 'Bentuk III: Jika p, maka q. Bukan q. Maka bukan p.'],
      ['Premise 2 says the consequent is false for 125.', 'Premis 2 menyatakan akibat palsu bagi 125.'],
    ],
    ['The consequent is false, so the antecedent must be false: **125 is not divisible by 10**. "Divisible by 5" is true but does not follow from these premises.', 'Akibat palsu, maka antejadian mesti palsu: **125 tidak boleh dibahagi tepat dengan 10**. "Boleh dibahagi dengan 5" benar tetapi tidak terhasil daripada premis ini.']),

  q('m4c3_13', '3.2', 'advance', ['3.2 Valid and Sound', '3.2 Sah dan Munasabah'],
    ['**Table 1** shows a deductive argument. Which description is correct?', '**Jadual 1** menunjukkan satu hujah deduktif. Huraian manakah yang betul?'],
    [['Valid but not sound', 'Sah tetapi tidak munasabah'], ['Valid and sound', 'Sah dan munasabah'], ['Not valid and not sound', 'Tidak sah dan tidak munasabah'], ['Not valid but sound', 'Tidak sah tetapi munasabah']],
    [
      ['Valid: it follows a correct form. Sound: valid AND every premise is true.', 'Sah: mengikut bentuk yang betul. Munasabah: sah DAN setiap premis benar.'],
      ['Is "All prime numbers are odd" true? Think of 2.', 'Adakah "Semua nombor perdana ialah nombor ganjil" benar? Fikirkan 2.'],
    ],
    ['It follows Form I, so it is valid, but Premise 1 is false (2 is prime and even), so it is **valid but not sound**. A sound argument must first be valid.', 'Ia mengikut Bentuk I, maka sah, tetapi Premis 1 palsu (2 perdana dan genap), maka ia **sah tetapi tidak munasabah**. Hujah munasabah mesti sah dahulu.'],
    { figure: argTable(['All prime numbers are odd numbers.', 'Semua nombor perdana ialah nombor ganjil.'], ['2 is a prime number.', '2 ialah nombor perdana.'], ['2 is an odd number.', '2 ialah nombor ganjil.']) }),

  q('m4c3_14', '3.2', 'advance', ['3.2 Induction from Data', '3.2 Induktif daripada Data'],
    ['**Table 1** shows the number of bacteria in a sample every hour. Make a general conclusion by induction for the number after n hours.', '**Jadual 1** menunjukkan bilangan bakteria dalam satu sampel setiap jam. Buat kesimpulan umum secara induktif bagi bilangan selepas n jam.'],
    [['100(2ⁿ), n = 0, 1, 2, 3, …', '100(2ⁿ), n = 0, 1, 2, 3, …'], ['100 + 2n, n = 0, 1, 2, 3, …', '100 + 2n, n = 0, 1, 2, 3, …'], ['200n, n = 0, 1, 2, 3, …', '200n, n = 0, 1, 2, 3, …'], ['100n², n = 0, 1, 2, 3, …', '100n², n = 0, 1, 2, 3, …']],
    [
      ['How does each number compare with the one before?', 'Bagaimana setiap nombor berbanding nombor sebelumnya?'],
      ['100 = 100(2⁰), 200 = 100(2¹), 400 = 100(2²).', '100 = 100(2⁰), 200 = 100(2¹), 400 = 100(2²).'],
    ],
    ['The number doubles every hour: **100(2ⁿ)**. 200n gives 0 at n = 0; 100n² gives 900 at n = 3, not 800.', 'Bilangan berganda setiap jam: **100(2ⁿ)**. 200n memberi 0 pada n = 0; 100n² memberi 900 pada n = 3, bukan 800.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Hour, n', 'Jam, n'), '0', '1', '2', '3'], rows: [[L('Bacteria', 'Bakteria'), '100', '200', '400', '800']] } }),
])

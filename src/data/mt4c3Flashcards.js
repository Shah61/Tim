import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 3: LOGICAL REASONING
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c3f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C3_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'lstate', label: L('Statements & truth', 'Pernyataan & kebenaran') },
  { id: 'lneg', label: L('Negation & compound', 'Penafian & majmuk') },
  { id: 'limpl', label: L('Implications', 'Implikasi') },
  { id: 'lded', label: L('Deductive arguments', 'Hujah deduktif') },
  { id: 'lind', label: L('Inductive arguments', 'Hujah induktif') },
]

const S = ['3.1 Statements', '3.1 Pernyataan']
const N = ['3.1 Compound', '3.1 Majmuk']
const I = ['3.1 Implications', '3.1 Implikasi']
const D = ['3.2 Deductive', '3.2 Deduktif']
const K = ['3.2 Inductive', '3.2 Induktif']

export const MT4C3_FLASHCARDS = [
  /* ---------- Statements & truth ---------- */
  f('m4c3f_1', 'lstate', S, ['What is a statement?', 'Apakah pernyataan?'], ['A sentence that is either true or false, but not both', 'Ayat yang sama ada benar atau palsu, tetapi bukan kedua-duanya'], null),
  f('m4c3f_2', 'lstate', S, ['Is "4 + 5 = 10" a statement?', 'Adakah "4 + 5 = 10" pernyataan?'], ['Yes\nA false statement', 'Ya\nPernyataan palsu'], ['False sentences are still statements.', 'Ayat palsu masih pernyataan.']),
  f('m4c3f_3', 'lstate', S, ['Is "x + 3 = 5" a statement?', 'Adakah "x + 3 = 5" pernyataan?'], ['No\nIts truth depends on x', 'Tidak\nKebenarannya bergantung pada x'], null),
  f('m4c3f_4', 'lstate', S, ['Is a question or an order a statement?', 'Adakah soalan atau arahan pernyataan?'], ['No\nIt is neither true nor false', 'Tidak\nIa bukan benar atau palsu'], null),
  f('m4c3f_5', 'lstate', S, ['What is a truth value?', 'Apakah nilai kebenaran?'], ['True or false', 'Benar atau palsu'], null),
  f('m4c3f_6', 'lstate', S, ['The two quantifiers', 'Dua pengkuantiti'], ['"All"\n"Some"', '"Semua"\n"Sebilangan"'], null),
  f('m4c3f_7', 'lstate', S, ['How to show an "all" statement is false', 'Cara menunjukkan pernyataan "semua" palsu'], ['Find one counter-example', 'Cari satu contoh penyangkal'], null),
  f('m4c3f_8', 'lstate', S, ['How to show a "some" statement is true', 'Cara menunjukkan pernyataan "sebilangan" benar'], ['Find one example that works', 'Cari satu contoh yang berjaya'], null),
  f('m4c3f_9', 'lstate', S, ['"All prime numbers are odd." True?', '"Semua nombor perdana ialah nombor ganjil." Benar?'], ['False\nCounter-example: 2', 'Palsu\nContoh penyangkal: 2'], null),
  f('m4c3f_10', 'lstate', S, ['"Some multiples of 3 are even." True?', '"Sebilangan gandaan 3 ialah nombor genap." Benar?'], ['True\nExample: 6', 'Benar\nContoh: 6'], null),
  f('m4c3f_11', 'lstate', S, ['"All squares are rectangles." True?', '"Semua segi empat sama ialah segi empat tepat." Benar?'], ['True', 'Benar'], ['A square has four right angles.', 'Segi empat sama ada empat sudut tegak.']),
  f('m4c3f_12', 'lstate', S, ['"All rectangles are squares." True?', '"Semua segi empat tepat ialah segi empat sama." Benar?'], ['False\nA 2 × 5 rectangle is not a square', 'Palsu\nSegi empat tepat 2 × 5 bukan segi empat sama'], null),

  /* ---------- Negation & compound ---------- */
  f('m4c3f_13', 'lneg', N, ['Symbol for "not p"', 'Simbol bagi "bukan p"'], ['~p', '~p'], null),
  f('m4c3f_14', 'lneg', N, ['How do you negate a statement?', 'Bagaimana menafikan pernyataan?'], ['Add "not" (bukan / tidak)', 'Tambah "bukan" atau "tidak"'], null),
  f('m4c3f_15', 'lneg', N, ['Truth value of ~p compared with p', 'Nilai kebenaran ~p berbanding p'], ['Always the opposite', 'Sentiasa bertentangan'], null),
  f('m4c3f_16', 'lneg', N, ['Negation of "All triangles have a right angle"', 'Penafian "Semua segi tiga mempunyai sudut tegak"'], ['Not all triangles have a right angle', 'Bukan semua segi tiga mempunyai sudut tegak'], ['Not "All triangles do not …".', 'Bukan "Semua segi tiga tidak …".']),
  f('m4c3f_17', 'lneg', N, ['Negation of x > 2', 'Penafian x > 2'], ['x ≤ 2', 'x ≤ 2'], ['Not x < 2: that misses x = 2.', 'Bukan x < 2: itu tertinggal x = 2.']),
  f('m4c3f_18', 'lneg', N, ['When is "p and q" true?', 'Bilakah "p dan q" benar?'], ['Only when both are true', 'Hanya apabila kedua-duanya benar'], null),
  f('m4c3f_19', 'lneg', N, ['When is "p or q" true?', 'Bilakah "p atau q" benar?'], ['When at least one is true', 'Apabila sekurang-kurangnya satu benar'], null),
  f('m4c3f_20', 'lneg', N, ['When is "p or q" false?', 'Bilakah "p atau q" palsu?'], ['Only when both are false', 'Hanya apabila kedua-duanya palsu'], null),
  f('m4c3f_21', 'lneg', N, ['Truth column of "p and q" (TT, TF, FT, FF)', 'Lajur kebenaran "p dan q" (BB, BP, PB, PP)'], ['T\nF\nF\nF', 'B\nP\nP\nP'], null),
  f('m4c3f_22', 'lneg', N, ['Truth column of "p or q" (TT, TF, FT, FF)', 'Lajur kebenaran "p atau q" (BB, BP, PB, PP)'], ['T\nT\nT\nF', 'B\nB\nB\nP'], null),
  f('m4c3f_23', 'lneg', N, ['"3 is odd and 3 > 5": true or false?', '"3 ganjil dan 3 > 5": benar atau palsu?'], ['False\n3 > 5 is false', 'Palsu\n3 > 5 palsu'], null),
  f('m4c3f_24', 'lneg', N, ['"3 is odd or 3 > 5": true or false?', '"3 ganjil atau 3 > 5": benar atau palsu?'], ['True\n3 is odd', 'Benar\n3 ganjil'], null),
  f('m4c3f_25', 'lneg', N, ['What is a compound statement?', 'Apakah pernyataan majmuk?'], ['Two statements joined by "and" or "or"', 'Dua pernyataan yang digabung dengan "dan" atau "atau"'], null),

  /* ---------- Implications ---------- */
  f('m4c3f_26', 'limpl', I, ['Form of an implication', 'Bentuk implikasi'], ['If p, then q', 'Jika p, maka q'], null),
  f('m4c3f_27', 'limpl', I, ['In "If p, then q", what is p?', 'Dalam "Jika p, maka q", apakah p?'], ['The antecedent', 'Antejadian'], null),
  f('m4c3f_28', 'limpl', I, ['In "If p, then q", what is q?', 'Dalam "Jika p, maka q", apakah q?'], ['The consequent', 'Akibat'], null),
  f('m4c3f_29', 'limpl', I, ['Converse of "If p, then q"', 'Akas bagi "Jika p, maka q"'], ['If q, then p', 'Jika q, maka p'], ['Swap only.', 'Tukar sahaja.']),
  f('m4c3f_30', 'limpl', I, ['Inverse of "If p, then q"', 'Songsangan bagi "Jika p, maka q"'], ['If ~p, then ~q', 'Jika ~p, maka ~q'], ['Negate only.', 'Nafikan sahaja.']),
  f('m4c3f_31', 'limpl', I, ['Contrapositive of "If p, then q"', 'Kontrapositif bagi "Jika p, maka q"'], ['If ~q, then ~p', 'Jika ~q, maka ~p'], ['Swap AND negate.', 'Tukar DAN nafikan.']),
  f('m4c3f_32', 'limpl', I, ['Which always has the same truth value as the implication?', 'Yang manakah sentiasa sama nilai kebenaran dengan implikasi?'], ['The contrapositive', 'Kontrapositif'], null),
  f('m4c3f_33', 'limpl', I, ['Which two always share a truth value with each other?', 'Dua yang manakah sentiasa sama nilai kebenaran?'], ['The converse and the inverse', 'Akas dan songsangan'], null),
  f('m4c3f_34', 'limpl', I, ['When is "If p, then q" false?', 'Bilakah "Jika p, maka q" palsu?'], ['Only when p is true and q is false', 'Hanya apabila p benar dan q palsu'], null),
  f('m4c3f_35', 'limpl', I, ['Truth column of "If p, then q" (TT, TF, FT, FF)', 'Lajur kebenaran "Jika p, maka q" (BB, BP, PB, PP)'], ['T\nF\nT\nT', 'B\nP\nB\nB'], null),
  f('m4c3f_36', 'limpl', I, ['"If 2 + 2 = 5, then 1 = 0": true or false?', '"Jika 2 + 2 = 5, maka 1 = 0": benar atau palsu?'], ['True\nThe antecedent is false', 'Benar\nAntejadian palsu'], null),
  f('m4c3f_37', 'limpl', I, ['"p if and only if q" means …', '"p jika dan hanya jika q" bermaksud …'], ['If p, then q\nIf q, then p', 'Jika p, maka q\nJika q, maka p'], null),
  f('m4c3f_38', 'limpl', I, ['Counter-example to "If x² > 4, then x > 2"', 'Contoh penyangkal bagi "Jika x² > 4, maka x > 2"'], ['x = −3', 'x = −3'], ['x² = 9 > 4 but −3 < 2.', 'x² = 9 > 4 tetapi −3 < 2.']),
  f('m4c3f_39', 'limpl', I, ['A counter-example to "If p, then q" makes …', 'Contoh penyangkal bagi "Jika p, maka q" menjadikan …'], ['p true\nq false', 'p benar\nq palsu'], null),
  f('m4c3f_40', 'limpl', I, ['Converse of "If x = 2, then x² = 4". True?', 'Akas "Jika x = 2, maka x² = 4". Benar?'], ['If x² = 4, then x = 2\nFalse: x = −2', 'Jika x² = 4, maka x = 2\nPalsu: x = −2'], null),

  /* ---------- Deductive arguments ---------- */
  f('m4c3f_41', 'lded', D, ['What is an argument?', 'Apakah hujah?'], ['Premises that lead to a conclusion', 'Premis yang membawa kepada kesimpulan'], null),
  f('m4c3f_42', 'lded', D, ['Deductive argument goes from …', 'Hujah deduktif bergerak dari …'], ['General to specific', 'Umum kepada khusus'], null),
  f('m4c3f_43', 'lded', D, ['Form I', 'Bentuk I'], ['All A are B\nC is A\nSo C is B', 'Semua A ialah B\nC ialah A\nMaka C ialah B'], null),
  f('m4c3f_44', 'lded', D, ['Form II', 'Bentuk II'], ['If p, then q\np is true\nSo q is true', 'Jika p, maka q\np benar\nMaka q benar'], null),
  f('m4c3f_45', 'lded', D, ['Form III', 'Bentuk III'], ['If p, then q\nNot q\nSo not p', 'Jika p, maka q\nBukan q\nMaka bukan p'], null),
  f('m4c3f_46', 'lded', D, ['When is a deductive argument valid?', 'Bilakah hujah deduktif sah?'], ['When it follows a correct form', 'Apabila ia mengikut bentuk yang betul'], ['Valid does not need true premises.', 'Sah tidak memerlukan premis benar.']),
  f('m4c3f_47', 'lded', D, ['When is a deductive argument sound?', 'Bilakah hujah deduktif munasabah?'], ['Valid\nAll premises true', 'Sah\nSemua premis benar'], null),
  f('m4c3f_48', 'lded', D, ['"All primes are odd. 2 is prime. So 2 is odd."', '"Semua perdana ganjil. 2 perdana. Maka 2 ganjil."'], ['Valid but not sound\nPremise 1 is false', 'Sah tetapi tidak munasabah\nPremis 1 palsu'], null),
  f('m4c3f_49', 'lded', D, ['"All cats have 4 legs. Bobo has 4 legs. So Bobo is a cat."', '"Semua kucing ada 4 kaki. Bobo ada 4 kaki. Maka Bobo kucing."'], ['Not valid\nBobo could be a dog', 'Tidak sah\nBobo mungkin anjing'], null),
  f('m4c3f_50', 'lded', D, ['If x > 5, then x > 3. 8 > 5. Conclusion?', 'Jika x > 5, maka x > 3. 8 > 5. Kesimpulan?'], ['8 > 3', '8 > 3'], ['Form II.', 'Bentuk II.']),
  f('m4c3f_51', 'lded', D, ['If m ÷ 10 is whole, m ends in 0. 125 does not end in 0. Conclusion?', 'Jika m ÷ 10 nombor bulat, m berakhir dengan 0. 125 tidak berakhir dengan 0. Kesimpulan?'], ['125 is not divisible by 10', '125 tidak boleh dibahagi tepat dengan 10'], ['Form III.', 'Bentuk III.']),
  f('m4c3f_52', 'lded', D, ['Can an argument be sound but not valid?', 'Bolehkah hujah munasabah tetapi tidak sah?'], ['No\nSound needs valid first', 'Tidak\nMunasabah memerlukan sah dahulu'], null),

  /* ---------- Inductive arguments ---------- */
  f('m4c3f_53', 'lind', K, ['Inductive argument goes from …', 'Hujah induktif bergerak dari …'], ['Specific to general', 'Khusus kepada umum'], null),
  f('m4c3f_54', 'lind', K, ['Is an inductive conclusion certain?', 'Adakah kesimpulan induktif pasti?'], ['No\nIt is only probable', 'Tidak\nIa hanya berkemungkinan'], null),
  f('m4c3f_55', 'lind', K, ['Strong inductive argument', 'Hujah induktif kuat'], ['The conclusion is probably true', 'Kesimpulannya berkemungkinan benar'], null),
  f('m4c3f_56', 'lind', K, ['Weak inductive argument', 'Hujah induktif lemah'], ['The conclusion is probably false', 'Kesimpulannya berkemungkinan palsu'], ['E.g. 3 white cats → all cats are white.', 'Cth. 3 kucing putih → semua kucing putih.']),
  f('m4c3f_57', 'lind', K, ['Cogent inductive argument', 'Hujah induktif meyakinkan'], ['Strong\nAll premises true', 'Kuat\nSemua premis benar'], null),
  f('m4c3f_58', 'lind', K, ['General conclusion for 3, 5, 7, 9, …', 'Kesimpulan umum bagi 3, 5, 7, 9, …'], ['2n + 1\nn = 1, 2, 3, …', '2n + 1\nn = 1, 2, 3, …'], null),
  f('m4c3f_59', 'lind', K, ['General conclusion for 5, 8, 11, 14, …', 'Kesimpulan umum bagi 5, 8, 11, 14, …'], ['3n + 2\nn = 1, 2, 3, …', '3n + 2\nn = 1, 2, 3, …'], null),
  f('m4c3f_60', 'lind', K, ['General conclusion for 2, 8, 18, 32, …', 'Kesimpulan umum bagi 2, 8, 18, 32, …'], ['2n²\nn = 1, 2, 3, …', '2n²\nn = 1, 2, 3, …'], null),
  f('m4c3f_61', 'lind', K, ['General conclusion for 100, 200, 400, 800, …', 'Kesimpulan umum bagi 100, 200, 400, 800, …'], ['100(2ⁿ)\nn = 0, 1, 2, …', '100(2ⁿ)\nn = 0, 1, 2, …'], null),
  f('m4c3f_62', 'lind', K, ['First step to find a pattern', 'Langkah pertama mencari pola'], ['Write each term to show what stays and what changes', 'Tulis setiap sebutan untuk menunjukkan apa yang kekal dan apa yang berubah'], ['3 = 2(1) + 1, 5 = 2(2) + 1, …', '3 = 2(1) + 1, 5 = 2(2) + 1, …']),
  f('m4c3f_63', 'lind', K, ['Last step: check the conclusion', 'Langkah terakhir: semak kesimpulan'], ['Put n = 1, 2, 3 back in\nEvery term must match', 'Gantikan n = 1, 2, 3\nSetiap sebutan mesti sepadan'], null),
]

import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 4: OPERATIONS ON SETS
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c4f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C4_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'snote', label: L('Symbols & complement', 'Simbol & pelengkap') },
  { id: 'sint', label: L('Intersection', 'Persilangan') },
  { id: 'suni', label: L('Union', 'Kesatuan') },
  { id: 'sshade', label: L('Reading regions', 'Membaca rantau') },
  { id: 'scount', label: L('Counting problems', 'Masalah membilang') },
]

const N = ['4.1 Notation', '4.1 Tatatanda']
const I = ['4.1 Intersection', '4.1 Persilangan']
const U = ['4.2 Union', '4.2 Kesatuan']
const R = ['4.3 Regions', '4.3 Rantau']
const C = ['4.3 Counting', '4.3 Membilang']

export const MT4C4_FLASHCARDS = [
  /* ---------- Symbols & complement ---------- */
  f('m4c4f_1', 'snote', N, ['What does ξ stand for?', 'Apakah maksud ξ?'], ['The universal set\nEverything being considered', 'Set semesta\nSemua yang dipertimbangkan'], null),
  f('m4c4f_2', 'snote', N, ["What does A' mean?", "Apakah maksud A'?"], ['The complement of A\nEverything in ξ that is not in A', 'Pelengkap A\nSemua dalam ξ yang bukan dalam A'], null),
  f('m4c4f_3', 'snote', N, ['Read the symbol ∩', 'Baca simbol ∩'], ['Intersection\n"and": in both sets', 'Persilangan\n"dan": dalam kedua-dua set'], ['∩ looks like an upside-down cup: it keeps only what is shared.', '∩ seperti cawan terbalik: ia simpan yang dikongsi sahaja.']),
  f('m4c4f_4', 'snote', N, ['Read the symbol ∪', 'Baca simbol ∪'], ['Union\n"or": in at least one set', 'Kesatuan\n"atau": dalam sekurang-kurangnya satu set'], ['∪ is a cup that collects everything.', '∪ ialah cawan yang mengumpul semuanya.']),
  f('m4c4f_5', 'snote', N, ['What does n(A) mean?', 'Apakah maksud n(A)?'], ['The number of elements in A', 'Bilangan unsur dalam A'], null),
  f('m4c4f_6', 'snote', N, ['Two ways to write the empty set', 'Dua cara menulis set kosong'], ['{ }\n∅', '{ }\n∅'], null),
  f('m4c4f_7', 'snote', N, ["n(A') = ?", "n(A') = ?"], ['n(ξ) − n(A)', 'n(ξ) − n(A)'], null),
  f('m4c4f_8', 'snote', N, ["A ∪ A' = ?", "A ∪ A' = ?"], ['ξ', 'ξ'], ['A and everything outside A make the whole universal set.', 'A dan semua di luar A membentuk seluruh set semesta.']),
  f('m4c4f_9', 'snote', N, ["A ∩ A' = ?", "A ∩ A' = ?"], ['{ }\nNothing is both in and out of A', '{ }\nTiada yang dalam dan luar A serentak'], null),
  f('m4c4f_10', 'snote', N, ['What does A ⊂ B mean?', 'Apakah maksud A ⊂ B?'], ['A is a subset of B\nEvery element of A is in B', 'A ialah subset bagi B\nSetiap unsur A ada dalam B'], null),
  f('m4c4f_11', 'snote', N, ['ξ = {1, …, 8}, A = {2, 4, 6, 8}. A\' = ?', 'ξ = {1, …, 8}, A = {2, 4, 6, 8}. A\' = ?'], ['{1, 3, 5, 7}', '{1, 3, 5, 7}'], null),
  f('m4c4f_12', 'snote', N, ["(A')' = ?", "(A')' = ?"], ['A', 'A'], ['The complement of the complement brings you back.', 'Pelengkap kepada pelengkap membawa kembali kepada A.']),

  /* ---------- Intersection ---------- */
  f('m4c4f_13', 'sint', I, ['What is A ∩ B?', 'Apakah A ∩ B?'], ['The elements in A and in B', 'Unsur yang ada dalam A dan dalam B'], null),
  f('m4c4f_14', 'sint', I, ['Where is A ∩ B in a Venn diagram?', 'Di manakah A ∩ B dalam gambar rajah Venn?'], ['The overlap of the two circles', 'Kawasan bertindih dua bulatan'], null),
  f('m4c4f_15', 'sint', I, ['{1, 2, 3, 4} ∩ {3, 4, 5} = ?', '{1, 2, 3, 4} ∩ {3, 4, 5} = ?'], ['{3, 4}', '{3, 4}'], null),
  f('m4c4f_16', 'sint', I, ['{2, 4, 6} ∩ {1, 3, 5} = ?', '{2, 4, 6} ∩ {1, 3, 5} = ?'], ['{ }\nNothing in common', '{ }\nTiada yang sama'], null),
  f('m4c4f_17', 'sint', I, ['What are disjoint sets?', 'Apakah set terpisah?'], ['Sets with A ∩ B = { }\nThe circles do not touch', 'Set dengan A ∩ B = { }\nBulatan tidak bersentuh'], null),
  f('m4c4f_18', 'sint', I, ['If A ⊂ B, A ∩ B = ?', 'Jika A ⊂ B, A ∩ B = ?'], ['A\nThe smaller set', 'A\nSet yang lebih kecil'], null),
  f('m4c4f_19', 'sint', I, ['Is A ∩ B the same as B ∩ A?', 'Adakah A ∩ B sama dengan B ∩ A?'], ['Yes\nOrder does not matter', 'Ya\nSusunan tidak penting'], null),
  f('m4c4f_20', 'sint', I, ['What is A ∩ B ∩ C?', 'Apakah A ∩ B ∩ C?'], ['Elements in all three sets\nThe centre of the diagram', 'Unsur dalam ketiga-tiga set\nBahagian tengah rajah'], null),
  f('m4c4f_21', 'sint', I, ['Multiples of 2 ∩ multiples of 3 = ?', 'Gandaan 2 ∩ gandaan 3 = ?'], ['Multiples of 6', 'Gandaan 6'], null),
  f('m4c4f_22', 'sint', I, ['What is (A ∩ B)\'?', 'Apakah (A ∩ B)\'?'], ['Everything except the overlap', 'Semua kecuali kawasan bertindih'], null),
  f('m4c4f_23', 'sint', I, ['Is n(A ∩ B) ever bigger than n(A)?', 'Adakah n(A ∩ B) pernah lebih besar daripada n(A)?'], ['No\nA ∩ B sits inside A', 'Tidak\nA ∩ B berada dalam A'], null),
  f('m4c4f_24', 'sint', I, ['"Swim and cycle" in set notation', '"Berenang dan berbasikal" dalam tatatanda set'], ['S ∩ C', 'S ∩ C'], null),

  /* ---------- Union ---------- */
  f('m4c4f_25', 'suni', U, ['What is A ∪ B?', 'Apakah A ∪ B?'], ['The elements in A, in B, or in both', 'Unsur dalam A, dalam B, atau kedua-duanya'], null),
  f('m4c4f_26', 'suni', U, ['Where is A ∪ B in a Venn diagram?', 'Di manakah A ∪ B dalam gambar rajah Venn?'], ['Everything inside either circle', 'Semua di dalam mana-mana bulatan'], null),
  f('m4c4f_27', 'suni', U, ['{1, 3, 5} ∪ {3, 4} = ?', '{1, 3, 5} ∪ {3, 4} = ?'], ['{1, 3, 4, 5}', '{1, 3, 4, 5}'], ['Write 3 once only.', 'Tulis 3 sekali sahaja.']),
  f('m4c4f_28', 'suni', U, ['If A ⊂ B, A ∪ B = ?', 'Jika A ⊂ B, A ∪ B = ?'], ['B\nThe bigger set', 'B\nSet yang lebih besar'], null),
  f('m4c4f_29', 'suni', U, ['What is (A ∪ B)\'?', 'Apakah (A ∪ B)\'?'], ['Everything outside both circles', 'Semua di luar kedua-dua bulatan'], null),
  f('m4c4f_30', 'suni', U, ['A ∪ { } = ?', 'A ∪ { } = ?'], ['A', 'A'], null),
  f('m4c4f_31', 'suni', U, ['A ∪ ξ = ?', 'A ∪ ξ = ?'], ['ξ', 'ξ'], null),
  f('m4c4f_32', 'suni', U, ['A ∩ ξ = ?', 'A ∩ ξ = ?'], ['A', 'A'], null),
  f('m4c4f_33', 'suni', U, ['What is A ∪ B ∪ C?', 'Apakah A ∪ B ∪ C?'], ['Everything in at least one of the three sets', 'Semua dalam sekurang-kurangnya satu daripada tiga set'], null),
  f('m4c4f_34', 'suni', U, ['"Durian or mangosteen" in set notation', '"Durian atau manggis" dalam tatatanda set'], ['D ∪ M', 'D ∪ M'], null),
  f('m4c4f_35', 'suni', U, ['Is n(A ∪ B) = n(A) + n(B)?', 'Adakah n(A ∪ B) = n(A) + n(B)?'], ['Only if A and B are disjoint', 'Hanya jika A dan B terpisah'], ['Otherwise the overlap is counted twice.', 'Jika tidak, kawasan bertindih dikira dua kali.']),
  f('m4c4f_36', 'suni', U, ['Is A always a subset of A ∪ B?', 'Adakah A sentiasa subset bagi A ∪ B?'], ['Yes', 'Ya'], null),

  /* ---------- Reading regions ---------- */
  f('m4c4f_37', 'sshade', R, ['"A only" in set notation', '"A sahaja" dalam tatatanda set'], ["A ∩ B'", "A ∩ B'"], null),
  f('m4c4f_38', 'sshade', R, ['"Outside both A and B"', '"Di luar A dan B"'], ["(A ∪ B)'\nsame as A' ∩ B'", "(A ∪ B)'\nsama dengan A' ∩ B'"], null),
  f('m4c4f_39', 'sshade', R, ['"Not in both A and B"', '"Bukan dalam kedua-dua A dan B"'], ["(A ∩ B)'\nsame as A' ∪ B'", "(A ∩ B)'\nsama dengan A' ∪ B'"], null),
  f('m4c4f_40', 'sshade', R, ['"In exactly one of A and B"', '"Dalam tepat satu daripada A dan B"'], ["(A ∩ B') ∪ (A' ∩ B)", "(A ∩ B') ∪ (A' ∩ B)"], null),
  f('m4c4f_41', 'sshade', R, ['First step for (P ∪ Q) ∩ R', 'Langkah pertama bagi (P ∪ Q) ∩ R'], ['Work out the brackets: P ∪ Q', 'Selesaikan kurungan: P ∪ Q'], null),
  f('m4c4f_42', 'sshade', R, ['(P ∪ Q) ∩ R covers …', '(P ∪ Q) ∩ R meliputi …'], ['The parts of R that are also in P or Q', 'Bahagian R yang juga dalam P atau Q'], null),
  f('m4c4f_43', 'sshade', R, ['P ∪ (Q ∩ R) covers …', 'P ∪ (Q ∩ R) meliputi …'], ['All of P\nplus the overlap of Q and R', 'Seluruh P\nserta kawasan bertindih Q dan R'], null),
  f('m4c4f_44', 'sshade', R, ['"In P and Q but not R"', '"Dalam P dan Q tetapi bukan R"'], ["P ∩ Q ∩ R'", "P ∩ Q ∩ R'"], null),
  f('m4c4f_45', 'sshade', R, ['"R only" (three sets)', '"R sahaja" (tiga set)'], ["R ∩ (P ∪ Q)'", "R ∩ (P ∪ Q)'"], null),
  f('m4c4f_46', 'sshade', R, ['How many regions in a 3-set Venn diagram?', 'Berapa rantau dalam gambar rajah Venn 3 set?'], ['8\n7 inside the circles, 1 outside', '8\n7 di dalam bulatan, 1 di luar'], null),
  f('m4c4f_47', 'sshade', R, ['How many regions in a 2-set Venn diagram?', 'Berapa rantau dalam gambar rajah Venn 2 set?'], ['4', '4'], null),
  f('m4c4f_48', 'sshade', R, ["How to shade P ∪ Q'", "Cara melorek P ∪ Q'"], ['All of P, plus everything outside Q\nOnly "Q only" stays blank', 'Seluruh P, serta semua di luar Q\nHanya "Q sahaja" tidak berlorek'], null),
  f('m4c4f_49', 'sshade', R, ['Tip for shading a combined set', 'Tip melorek set gabungan'], ['Test each region one by one:\nis it in the set or not?', 'Uji setiap rantau satu demi satu:\nadakah ia dalam set atau tidak?'], null),

  /* ---------- Counting problems ---------- */
  f('m4c4f_50', 'scount', C, ['Formula for n(A ∪ B)', 'Rumus bagi n(A ∪ B)'], ['n(A) + n(B) − n(A ∩ B)', 'n(A) + n(B) − n(A ∩ B)'], ['Take the overlap away once: it was counted twice.', 'Tolak kawasan bertindih sekali: ia dikira dua kali.']),
  f('m4c4f_51', 'scount', C, ['Formula for n(A ∩ B)', 'Rumus bagi n(A ∩ B)'], ['n(A) + n(B) − n(A ∪ B)', 'n(A) + n(B) − n(A ∪ B)'], null),
  f('m4c4f_52', 'scount', C, ['n(A) = 15, n(B) = 12, n(A ∩ B) = 5\nn(A ∪ B) = ?', 'n(A) = 15, n(B) = 12, n(A ∩ B) = 5\nn(A ∪ B) = ?'], ['22', '22'], null),
  f('m4c4f_53', 'scount', C, ['n(A ∩ B\') from n(A) and n(A ∩ B)', 'n(A ∩ B\') daripada n(A) dan n(A ∩ B)'], ['n(A) − n(A ∩ B)', 'n(A) − n(A ∩ B)'], null),
  f('m4c4f_54', 'scount', C, ['"Neither" count from n(ξ)', 'Bilangan "tiada kedua-duanya" daripada n(ξ)'], ['n(ξ) − n(A ∪ B)', 'n(ξ) − n(A ∪ B)'], null),
  f('m4c4f_55', 'scount', C, ['Where to start filling a 2-set Venn diagram', 'Mula mengisi gambar rajah Venn 2 set'], ['The overlap first\nthen "A only" and "B only"', 'Kawasan bertindih dahulu\nkemudian "A sahaja" dan "B sahaja"'], null),
  f('m4c4f_56', 'scount', C, ['Where to start filling a 3-set Venn diagram', 'Mula mengisi gambar rajah Venn 3 set'], ['The centre, A ∩ B ∩ C\nthen work outwards', 'Bahagian tengah, A ∩ B ∩ C\nkemudian bergerak ke luar'], null),
  f('m4c4f_57', 'scount', C, ['40 pupils: 25 F, 18 B, 7 both. Neither?', '40 murid: 25 F, 18 B, 7 kedua-duanya. Tiada?'], ['4\n40 − (18 + 7 + 11)', '4\n40 − (18 + 7 + 11)'], null),
  f('m4c4f_58', 'scount', C, ['Regions with x: what equation?', 'Rantau dengan x: persamaan apa?'], ['Sum of every region = n(ξ)', 'Hasil tambah setiap rantau = n(ξ)'], null),
  f('m4c4f_59', 'scount', C, ['5 + x + 2x + 3 = 26. x = ?', '5 + x + 2x + 3 = 26. x = ?'], ['6', '6'], null),
  f('m4c4f_60', 'scount', C, ['A ⊂ B, n(B) = 50, n(A) = 18\nn(B ∩ A\') = ?', 'A ⊂ B, n(B) = 50, n(A) = 18\nn(B ∩ A\') = ?'], ['32', '32'], null),
  f('m4c4f_61', 'scount', C, ['Common slip with n(A) + n(B)', 'Kesilapan biasa dengan n(A) + n(B)'], ['Counting the overlap twice', 'Mengira kawasan bertindih dua kali'], null),
  f('m4c4f_62', 'scount', C, ['Common slip with "neither"', 'Kesilapan biasa dengan "tiada kedua-duanya"'], ['Forgetting the people outside every circle', 'Terlupa orang di luar semua bulatan'], null),
]

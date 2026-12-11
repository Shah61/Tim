import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 9: PROBABILITY OF COMBINED EVENTS
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c9f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C9_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'pcomb', label: L('Sample spaces', 'Ruang sampel') },
  { id: 'pind', label: L('Independent or dependent', 'Tak bersandar atau bersandar') },
  { id: 'ptree', label: L('Tree diagrams', 'Gambar rajah pokok') },
  { id: 'pexcl', label: L('Mutually exclusive', 'Saling eksklusif') },
  { id: 'papp', label: L('Problems', 'Masalah') },
]

const C = ['9.1 Combined Events', '9.1 Peristiwa Bergabung']
const I = ['9.2 Dependent and Independent Events', '9.2 Peristiwa Bersandar dan Tak Bersandar']
const T = ['9.2 Tree Diagrams', '9.2 Gambar Rajah Pokok']
const M = ['9.3 Mutually Exclusive Events', '9.3 Peristiwa Saling Eksklusif']
const A = ['9.4 Application', '9.4 Aplikasi']

export const MT4C9_FLASHCARDS = [
  /* ---------- Sample spaces ---------- */
  f('m4c9f_1', 'pcomb', C, ['Combined event', 'Peristiwa bergabung'], ['Two or more events happening together or in turn', 'Dua atau lebih peristiwa berlaku serentak atau berturutan'], null),
  f('m4c9f_2', 'pcomb', C, ['Sample space, S', 'Ruang sampel, S'], ['The set of all possible outcomes', 'Set semua kesudahan yang mungkin'], null),
  f('m4c9f_3', 'pcomb', C, ['Writing an outcome of two events', 'Menulis kesudahan dua peristiwa'], ['An ordered pair, e.g. (H, 6)', 'Pasangan bertertib, cth. (G, 6)'], null),
  f('m4c9f_4', 'pcomb', C, ['Number of outcomes of two events', 'Bilangan kesudahan dua peristiwa'], ['Multiply: n(S) = a × b', 'Darab: n(S) = a × b'], null),
  f('m4c9f_5', 'pcomb', C, ['n(S): a coin and a dice', 'n(S): syiling dan dadu'], ['2 × 6 = 12', '2 × 6 = 12'], null),
  f('m4c9f_6', 'pcomb', C, ['n(S): two dice', 'n(S): dua dadu'], ['6 × 6 = 36', '6 × 6 = 36'], null),
  f('m4c9f_7', 'pcomb', C, ['n(S): a coin tossed 3 times', 'n(S): syiling dilambung 3 kali'], ['2 × 2 × 2 = 8', '2 × 2 × 2 = 8'], null),
  f('m4c9f_8', 'pcomb', C, ['Three ways to show a sample space', 'Tiga cara menunjukkan ruang sampel'], ['Listing, a table (grid)\nA tree diagram', 'Senarai, jadual (grid)\nGambar rajah pokok'], null),
  f('m4c9f_9', 'pcomb', C, ['Are (2, 5) and (5, 2) the same outcome?', 'Adakah (2, 5) dan (5, 2) kesudahan yang sama?'], ['No: order matters', 'Tidak: tertib penting'], null),
  f('m4c9f_10', 'pcomb', C, ['Sum of 7 with two dice: how many outcomes?', 'Hasil tambah 7 dengan dua dadu: berapa kesudahan?'], ['6', '6'], null),
  f('m4c9f_11', 'pcomb', C, ['Probability of an event A', 'Kebarangkalian peristiwa A'], ['P(A) = n(A) ÷ n(S)', 'P(A) = n(A) ÷ n(S)'], null),
  f('m4c9f_12', 'pcomb', C, ['3 cards drawn twice without replacement: n(S)', '3 kad dicabut dua kali tanpa pengembalian: n(S)'], ['3 × 2 = 6', '3 × 2 = 6'], null),

  /* ---------- Independent or dependent ---------- */
  f('m4c9f_13', 'pind', I, ['Independent events', 'Peristiwa tak bersandar'], ['One does not affect the probability of the other', 'Satu tidak mempengaruhi kebarangkalian yang lain'], null),
  f('m4c9f_14', 'pind', I, ['Dependent events', 'Peristiwa bersandar'], ['One changes the probability of the other', 'Satu mengubah kebarangkalian yang lain'], null),
  f('m4c9f_15', 'pind', I, ['P(A and B), independent', 'P(A dan B), tak bersandar'], ['P(A ∩ B) = P(A) × P(B)', 'P(A ∩ B) = P(A) × P(B)'], null),
  f('m4c9f_16', 'pind', I, ['Test for independence', 'Ujian ketakbersandaran'], ['Check if P(A) × P(B) = P(A ∩ B)', 'Semak sama ada P(A) × P(B) = P(A ∩ B)'], null),
  f('m4c9f_17', 'pind', I, ['Drawing with replacement', 'Cabutan dengan pengembalian'], ['Independent', 'Tak bersandar'], null),
  f('m4c9f_18', 'pind', I, ['Drawing without replacement', 'Cabutan tanpa pengembalian'], ['Dependent', 'Bersandar'], null),
  f('m4c9f_19', 'pind', I, ['Coin, then dice', 'Syiling, kemudian dadu'], ['Independent', 'Tak bersandar'], null),
  f('m4c9f_20', 'pind', I, ['Choosing a monitor, then an assistant from the same class', 'Memilih ketua, kemudian penolong daripada kelas yang sama'], ['Dependent', 'Bersandar'], null),
  f('m4c9f_21', 'pind', I, ['P(head) × P(6)', 'P(gambar) × P(6)'], ['1/2 × 1/6 = 1/12', '1/2 × 1/6 = 1/12'], null),
  f('m4c9f_22', 'pind', I, ['Three independent events', 'Tiga peristiwa tak bersandar'], ['P(A) × P(B) × P(C)', 'P(A) × P(B) × P(C)'], null),
  f('m4c9f_23', 'pind', I, ['3 red, 2 blue, without replacement: P(red, red)', '3 merah, 2 biru, tanpa pengembalian: P(merah, merah)'], ['3/5 × 2/4 = 3/10', '3/5 × 2/4 = 3/10'], null),
  f('m4c9f_24', 'pind', I, ['3 red, 2 blue, with replacement: P(red, red)', '3 merah, 2 biru, dengan pengembalian: P(merah, merah)'], ['3/5 × 3/5 = 9/25', '3/5 × 3/5 = 9/25'], null),

  /* ---------- Tree diagrams ---------- */
  f('m4c9f_25', 'ptree', T, ['Along a path of a tree', 'Sepanjang laluan pokok'], ['Multiply the probabilities', 'Darab kebarangkalian'], null),
  f('m4c9f_26', 'ptree', T, ['Combining several paths', 'Menggabungkan beberapa laluan'], ['Add their probabilities', 'Tambah kebarangkalian laluan'], null),
  f('m4c9f_27', 'ptree', T, ['Branches from one point', 'Cabang dari satu titik'], ['Add up to 1', 'Berjumlah 1'], null),
  f('m4c9f_28', 'ptree', T, ['All end probabilities of a tree', 'Semua kebarangkalian hujung pokok'], ['Add up to 1', 'Berjumlah 1'], null),
  f('m4c9f_29', 'ptree', T, ['Tree without replacement: second-stage fractions', 'Pokok tanpa pengembalian: pecahan peringkat kedua'], ['Denominator goes down by 1', 'Penyebut berkurang 1'], null),
  f('m4c9f_30', 'ptree', T, ['Tree with replacement: second stage', 'Pokok dengan pengembalian: peringkat kedua'], ['Same probabilities as the first stage', 'Kebarangkalian sama seperti peringkat pertama'], null),
  f('m4c9f_31', 'ptree', T, ['"Exactly one" on a two-stage tree', '"Tepat satu" pada pokok dua peringkat'], ['Two paths: (yes, no) + (no, yes)', 'Dua laluan: (ya, tidak) + (tidak, ya)'], null),
  f('m4c9f_32', 'ptree', T, ['"At least one"', '"Sekurang-kurangnya satu"'], ['1 − P(none)', '1 − P(tiada)'], null),
  f('m4c9f_33', 'ptree', T, ['"Same colour" with two colours', '"Sama warna" dengan dua warna'], ['P(both X) + P(both Y)', 'P(kedua-dua X) + P(kedua-dua Y)'], null),
  f('m4c9f_34', 'ptree', T, ['Branch x next to a branch 2/7', 'Cabang x bersebelahan cabang 2/7'], ['x = 1 − 2/7 = 5/7', 'x = 1 − 2/7 = 5/7'], null),
  f('m4c9f_35', 'ptree', T, ['Number of ends on a 2 × 3 tree', 'Bilangan hujung pada pokok 2 × 3'], ['6', '6'], null),
  f('m4c9f_36', 'ptree', T, ['P(pass) = 0.8, two tries: P(pass, fail)', 'P(lulus) = 0.8, dua cubaan: P(lulus, gagal)'], ['0.8 × 0.2 = 0.16', '0.8 × 0.2 = 0.16'], null),

  /* ---------- Mutually exclusive ---------- */
  f('m4c9f_37', 'pexcl', M, ['Mutually exclusive events', 'Peristiwa saling eksklusif'], ['Cannot happen at the same time', 'Tidak boleh berlaku serentak'], null),
  f('m4c9f_38', 'pexcl', M, ['Mutually exclusive in set notation', 'Saling eksklusif dalam tatatanda set'], ['A ∩ B = ∅', 'A ∩ B = ∅'], null),
  f('m4c9f_39', 'pexcl', M, ['P(A or B), mutually exclusive', 'P(A atau B), saling eksklusif'], ['P(A) + P(B)', 'P(A) + P(B)'], null),
  f('m4c9f_40', 'pexcl', M, ['P(A or B), not mutually exclusive', 'P(A atau B), tidak saling eksklusif'], ['P(A) + P(B) − P(A ∩ B)', 'P(A) + P(B) − P(A ∩ B)'], null),
  f('m4c9f_41', 'pexcl', M, ['Why subtract P(A ∩ B)?', 'Mengapa tolak P(A ∩ B)?'], ['It was counted twice', 'Ia telah dikira dua kali'], null),
  f('m4c9f_42', 'pexcl', M, ['Venn diagram of mutually exclusive events', 'Gambar rajah Venn peristiwa saling eksklusif'], ['Circles that do not overlap', 'Bulatan yang tidak bertindih'], null),
  f('m4c9f_43', 'pexcl', M, ['Dice: even, and 3', 'Dadu: genap, dan 3'], ['Mutually exclusive', 'Saling eksklusif'], null),
  f('m4c9f_44', 'pexcl', M, ['Dice: even, and greater than 3', 'Dadu: genap, dan lebih besar daripada 3'], ['Not mutually exclusive\n(4 and 6 in both)', 'Tidak saling eksklusif\n(4 dan 6 dalam kedua-duanya)'], null),
  f('m4c9f_45', 'pexcl', M, ['A and its complement A\'', 'A dan pelengkapnya A\''], ['Mutually exclusive\nP(A) + P(A\') = 1', 'Saling eksklusif\nP(A) + P(A\') = 1'], null),
  f('m4c9f_46', 'pexcl', M, ['P(A) + P(B) > 1', 'P(A) + P(B) > 1'], ['A and B cannot be mutually exclusive', 'A dan B tidak mungkin saling eksklusif'], null),
  f('m4c9f_47', 'pexcl', M, ['"Or" in probability', '"Atau" dalam kebarangkalian'], ['Union: A ∪ B', 'Kesatuan: A ∪ B'], null),
  f('m4c9f_48', 'pexcl', M, ['"And" in probability', '"Dan" dalam kebarangkalian'], ['Intersection: A ∩ B', 'Persilangan: A ∩ B'], null),

  /* ---------- Problems ---------- */
  f('m4c9f_49', 'papp', A, ['Slip: adding for "and" with independent events', 'Kesilapan: menambah bagi "dan" dengan peristiwa tak bersandar'], ['Multiply for "and"', 'Darab bagi "dan"'], null),
  f('m4c9f_50', 'papp', A, ['Slip: answer greater than 1', 'Kesilapan: jawapan lebih daripada 1'], ['Impossible: check the method', 'Mustahil: semak kaedah'], null),
  f('m4c9f_51', 'papp', A, ['Slip: keeping the same fractions without replacement', 'Kesilapan: mengekalkan pecahan yang sama tanpa pengembalian'], ['Reduce the counts after the first draw', 'Kurangkan bilangan selepas cabutan pertama'], null),
  f('m4c9f_52', 'papp', A, ['Slip: counting only one path for "one of each"', 'Kesilapan: mengira satu laluan sahaja bagi "satu setiap satu"'], ['Both orders count', 'Kedua-dua tertib dikira'], null),
  f('m4c9f_53', 'papp', A, ['P(pass Maths) = 0.7, P(pass Science) = 0.8: both', 'P(lulus Matematik) = 0.7, P(lulus Sains) = 0.8: kedua-duanya'], ['0.56', '0.56'], null),
  f('m4c9f_54', 'papp', A, ['Same pupil: fails both', 'Murid sama: gagal kedua-duanya'], ['0.3 × 0.2 = 0.06', '0.3 × 0.2 = 0.06'], null),
  f('m4c9f_55', 'papp', A, ['Same pupil: at least one pass', 'Murid sama: sekurang-kurangnya satu lulus'], ['1 − 0.06 = 0.94', '1 − 0.06 = 0.94'], null),
  f('m4c9f_56', 'papp', A, ['P(rain) = 0.3 each day: no rain on 2 days', 'P(hujan) = 0.3 setiap hari: tiada hujan dalam 2 hari'], ['0.7 × 0.7 = 0.49', '0.7 × 0.7 = 0.49'], null),
  f('m4c9f_57', 'papp', A, ['Choosing 2 people from a group', 'Memilih 2 orang daripada satu kumpulan'], ['Without replacement (dependent)', 'Tanpa pengembalian (bersandar)'], null),
  f('m4c9f_58', 'papp', A, ['Probability from a two-way table', 'Kebarangkalian daripada jadual dua hala'], ['Cell count ÷ grand total', 'Bilangan sel ÷ jumlah keseluruhan'], null),
  f('m4c9f_59', 'papp', A, ['Probability from a Venn diagram of counts', 'Kebarangkalian daripada gambar rajah Venn bilangan'], ['Region count ÷ total in ξ', 'Bilangan rantau ÷ jumlah dalam ξ'], null),
  f('m4c9f_60', 'papp', A, ['First step in a word problem', 'Langkah pertama dalam masalah berayat'], ['Name the events\nDecide: and / or, with / without replacement', 'Namakan peristiwa\nTentukan: dan / atau, dengan / tanpa pengembalian'], null),
]

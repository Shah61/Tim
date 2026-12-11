import { L } from './dsl.js'
import { mq } from './mtq.js'
import { tree, grid, sums, TABLE1 } from './mt4c9Fig.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 9: PROBABILITY OF COMBINED EVENTS
   Objective Set 1: whole chapter (9.1 – 9.4), SPM Paper 1 style · m4c9_1 – m4c9_14
   Correct answer written FIRST; mt4c9.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.prob')
const V = (layout, extra = {}) => ({ kind: 'sets', layout, names: ['A', 'B'], ...extra })
const CE = ['9.1 Combined Events', '9.1 Peristiwa Bergabung']
const SS = ['9.1 Sample Space', '9.1 Ruang Sampel']
const IND = ['9.2 Independent Events', '9.2 Peristiwa Tak Bersandar']
const DEP = ['9.2 Dependent Events', '9.2 Peristiwa Bersandar']
const ME = ['9.3 Mutually Exclusive Events', '9.3 Peristiwa Saling Eksklusif']
const APP = ['9.4 Application', '9.4 Aplikasi']

const H = L('H', 'G'), T = L('T', 'A')
const R = L('R', 'M'), B = 'B'
const COINS = tree([[H, null, [[H], [T]]], [T, null, [[H], [T]]]])
const BAG = tree([[R, '3/5', [[R, '2/4'], [B, '2/4']]], [B, '2/5', [[R, '3/4'], [B, '1/4']]]])
const PASS = L('P', 'L'), FAIL = L('F', 'G')
const EXAM = tree([[PASS, '0.8', [[PASS, '0.6'], [FAIL, '0.4']]], [FAIL, '0.2', [[PASS, '0.6'], [FAIL, '0.4']]]])
const G = L('G', 'H'), Y = L('Y', 'K')
const BALLS = tree([[G, '2/5', [[G, '2/5'], [Y, '3/5']]], [Y, '3/5', [[G, '2/5'], [Y, '3/5']]]])

export const MT4C9_SET1 = Object.fromEntries([
  q('m4c9_1', '9.1', 'refresh', SS,
    ['A fair coin is tossed and a fair dice is rolled. How many outcomes are there in the sample space?', 'Sebiji duit syiling adil dilambung dan sebiji dadu adil dilempar. Berapakah bilangan kesudahan dalam ruang sampel?'],
    ['12', '8', '6', '36'],
    [
      ['Each coin result can pair with each dice result.', 'Setiap keputusan syiling boleh berpasangan dengan setiap keputusan dadu.'],
      ['n(S) = 2 × 6.', 'n(S) = 2 × 6.'],
    ],
    ['2 × 6 = **12** outcomes, from (H, 1) to (T, 6). 8 adds 2 + 6; 36 is for two dice.', '2 × 6 = **12** kesudahan, dari (G, 1) hingga (A, 6). 8 ialah 2 + 6; 36 ialah bagi dua dadu.']),

  q('m4c9_2', '9.1', 'refresh', CE,
    ['**Table 1** shows the sample space when a spinner numbered 1 to 3 and a spinner with letters P, Q and R are spun. List the outcomes where the number is **odd** and the letter is **P**.', '**Jadual 1** menunjukkan ruang sampel apabila sebuah pemutar bernombor 1 hingga 3 dan sebuah pemutar berhuruf P, Q dan R diputar. Senaraikan kesudahan apabila nombor ialah **ganjil** dan huruf ialah **P**.'],
    ['{(1, P), (3, P)}', '{(1, P), (2, P), (3, P)}', '{(1, P), (1, Q), (1, R), (3, P), (3, Q), (3, R)}', '{(1, P)}'],
    [
      ['Look only in the P column.', 'Lihat hanya pada lajur P.'],
      ['Keep the rows with an odd number: 1 and 3.', 'Kekalkan baris dengan nombor ganjil: 1 dan 3.'],
    ],
    ['Both conditions must hold: **{(1, P), (3, P)}**. (2, P) has an even number; the six-outcome list allows any letter, not only P.', 'Kedua-dua syarat mesti dipenuhi: **{(1, P), (3, P)}**. (2, P) mempunyai nombor genap; senarai enam kesudahan ialah "ganjil dengan sebarang huruf".'],
    { figure: grid(['1', '2', '3'], ['P', 'Q', 'R'], TABLE1) }),

  q('m4c9_3', '9.1', 'refresh', SS,
    ['**Diagram 1** is a tree diagram for tossing a coin twice (H = head, T = tail). Which is the sample space?', '**Rajah 1** ialah gambar rajah pokok bagi melambung syiling dua kali (G = gambar, A = angka). Manakah ruang sampel?'],
    [['{HH, HT, TH, TT}', '{GG, GA, AG, AA}'], ['{HH, HT, TT}', '{GG, GA, AA}'], ['{H, T}', '{G, A}'], ['{HH, TT}', '{GG, AA}']],
    [
      ['Follow each path from the left to the right end.', 'Ikut setiap laluan dari kiri hingga hujung kanan.'],
      ['There are 4 paths, and HT is different from TH.', 'Terdapat 4 laluan, dan GA berbeza daripada AG.'],
    ],
    ['The 4 paths give **{HH, HT, TH, TT}**. Leaving out TH treats the order as unimportant, but the first and second toss are different events.', '4 laluan memberi **{GG, GA, AG, AA}**. Meninggalkan AG menganggap tertib tidak penting, tetapi lambungan pertama dan kedua ialah peristiwa berbeza.'],
    { figure: COINS }),

  q('m4c9_4', '9.1', 'advance', CE,
    ['**Table 1** shows the sums when two fair dice are rolled. How many outcomes give a sum of **10**?', '**Jadual 1** menunjukkan hasil tambah apabila dua biji dadu adil dilempar. Berapakah bilangan kesudahan yang memberi hasil tambah **10**?'],
    ['3', '2', '1', '4'],
    [
      ['Count every cell that shows 10.', 'Kira setiap sel yang menunjukkan 10.'],
      ['(4, 6), (5, 5) and (6, 4).', '(4, 6), (5, 5) dan (6, 4).'],
    ],
    ['There are **3** cells: (4, 6), (5, 5), (6, 4). 2 forgets that (4, 6) and (6, 4) are different outcomes.', 'Terdapat **3** sel: (4, 6), (5, 5), (6, 4). 2 terlupa bahawa (4, 6) dan (6, 4) ialah kesudahan berbeza.'],
    { figure: sums(TABLE1) }),

  q('m4c9_5', '9.2', 'refresh', IND,
    ['Which pair of events is **independent**?', 'Pasangan peristiwa manakah **tak bersandar**?'],
    [['Getting a head on a coin and getting a 6 on a dice', 'Mendapat gambar pada syiling dan mendapat 6 pada dadu'], ['Drawing a red marble, then a second red marble, without replacement', 'Mengeluarkan guli merah, kemudian guli merah kedua, tanpa pengembalian'], ['Choosing a class monitor, then an assistant monitor from the same class', 'Memilih ketua kelas, kemudian penolong ketua kelas daripada kelas yang sama'], ['It rains heavily and the field becomes wet', 'Hujan lebat dan padang menjadi basah']],
    [
      ['Independent: one result does not change the probability of the other.', 'Tak bersandar: satu keputusan tidak mengubah kebarangkalian yang lain.'],
      ['Does a coin know what the dice shows?', 'Adakah syiling dipengaruhi oleh keputusan dadu?'],
    ],
    ['The coin and the dice do not affect each other: **independent**. Without replacement, the first pick changes what is left, so those events are dependent; rain clearly affects a wet field.', 'Syiling dan dadu tidak mempengaruhi satu sama lain: **tak bersandar**. Tanpa pengembalian, pilihan pertama mengubah baki, maka peristiwa itu bersandar; hujan jelas mempengaruhi padang basah.']),

  q('m4c9_6', '9.2', 'refresh', IND,
    ['**Table 1** shows the probabilities that Ali and Ben pass a driving test. The events are independent. Find the probability that **both** pass.', '**Jadual 1** menunjukkan kebarangkalian Ali dan Ben lulus ujian memandu. Peristiwa itu tak bersandar. Cari kebarangkalian **kedua-duanya** lulus.'],
    ['0.48', '1.4', '0.24', '0.7'],
    [
      ['For independent events, P(A ∩ B) = P(A) × P(B).', 'Bagi peristiwa tak bersandar, P(A ∩ B) = P(A) × P(B).'],
      ['0.8 × 0.6.', '0.8 × 0.6.'],
    ],
    ['0.8 × 0.6 = **0.48**. 1.4 adds the probabilities (it is more than 1, so it cannot be right); 0.7 is their average.', '0.8 × 0.6 = **0.48**. 1.4 menambah kebarangkalian (lebih daripada 1, maka mustahil); 0.7 ialah purata.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', L('Probability of passing', 'Kebarangkalian lulus')], rows: [['Ali', '0.8'], ['Ben', '0.6']] }, work: [{ expr: 'P(A ∩ B) = 0.8 × 0.6' }, { expr: '= 0.48' }] }),

  q('m4c9_7', '9.2', 'advance', DEP,
    ['A bag has 3 red (R) and 2 blue (B) marbles. Two marbles are taken one after another **without replacement**. **Diagram 1** shows the tree diagram. Find the probability that both marbles are red.', 'Sebuah beg mengandungi 3 guli merah (M) dan 2 guli biru (B). Dua guli diambil satu demi satu **tanpa pengembalian**. **Rajah 1** menunjukkan gambar rajah pokok. Cari kebarangkalian kedua-dua guli berwarna merah.'],
    ['3/10', '9/25', '6/25', '1/2'],
    [
      ['Multiply along the path R then R.', 'Darab sepanjang laluan M kemudian M.'],
      ['3/5 × 2/4.', '3/5 × 2/4.'],
    ],
    ['3/5 × 2/4 = 6/20 = **3/10**. 9/25 is 3/5 × 3/5, which would be **with** replacement.', '3/5 × 2/4 = 6/20 = **3/10**. 9/25 ialah 3/5 × 3/5, iaitu **dengan** pengembalian.'],
    { figure: BAG, work: [{ expr: '3/5 × 2/4' }, { expr: '= 6/20 = 3/10' }] }),

  q('m4c9_8', '9.2', 'advance', DEP,
    ['Using **Diagram 1**, find the probability that the two marbles are of **different colours**.', 'Menggunakan **Rajah 1**, cari kebarangkalian dua guli itu **berlainan warna**.'],
    ['3/5', '3/10', '12/25', '1/10'],
    [
      ['Two paths: R then B, or B then R.', 'Dua laluan: M kemudian B, atau B kemudian M.'],
      ['3/5 × 2/4 + 2/5 × 3/4.', '3/5 × 2/4 + 2/5 × 3/4.'],
    ],
    ['6/20 + 6/20 = 12/20 = **3/5**. 3/10 counts only one of the two paths; 1/10 is the probability of two blues.', '6/20 + 6/20 = 12/20 = **3/5**. 3/10 hanya mengira satu daripada dua laluan; 1/10 ialah kebarangkalian dua biru.'],
    { figure: BAG, work: [{ label: L('R then B', 'M kemudian B'), expr: '3/5 × 2/4 = 6/20' }, { label: L('B then R', 'B kemudian M'), expr: '2/5 × 3/4 = 6/20' }, { expr: '6/20 + 6/20 = 3/5' }] }),

  q('m4c9_9', '9.3', 'refresh', ME,
    ['A fair dice is rolled. Which pair of events is **mutually exclusive**?', 'Sebiji dadu adil dilempar. Pasangan peristiwa manakah **saling eksklusif**?'],
    [['Getting an even number; getting a 3', 'Mendapat nombor genap; mendapat 3'], ['Getting an even number; getting a number greater than 3', 'Mendapat nombor genap; mendapat nombor lebih besar daripada 3'], ['Getting a prime number; getting an odd number', 'Mendapat nombor perdana; mendapat nombor ganjil'], ['Getting a number less than 4; getting an even number', 'Mendapat nombor kurang daripada 4; mendapat nombor genap']],
    [
      ['Mutually exclusive events cannot happen together: no common outcome.', 'Peristiwa saling eksklusif tidak boleh berlaku serentak: tiada kesudahan sepunya.'],
      ['Check each pair for a shared number.', 'Semak setiap pasangan untuk nombor yang dikongsi.'],
    ],
    ['{2, 4, 6} and {3} share nothing, so they are **mutually exclusive**. The others share 4 and 6; 3 and 5; and 2.', '{2, 4, 6} dan {3} tiada unsur sepunya, maka **saling eksklusif**. Yang lain berkongsi 4 dan 6; 3 dan 5; dan 2.']),

  q('m4c9_10', '9.3', 'advance', ['9.3 Non-Mutually Exclusive Events', '9.3 Peristiwa Tidak Saling Eksklusif'],
    ['**Diagram 1** shows the number of pupils in a class of 30 who join the chess club (A) and the badminton club (B). A pupil is chosen at random. Find the probability that the pupil joins chess **or** badminton.', '**Rajah 1** menunjukkan bilangan murid dalam sebuah kelas 30 orang yang menyertai kelab catur (A) dan kelab badminton (B). Seorang murid dipilih secara rawak. Cari kebarangkalian murid itu menyertai catur **atau** badminton.'],
    ['3/5', '11/15', '2/15', '2/5'],
    [
      ['A ∪ B is every region inside the circles.', 'A ∪ B ialah setiap rantau di dalam bulatan.'],
      ['8 + 4 + 6 = 18 pupils out of 30.', '8 + 4 + 6 = 18 murid daripada 30.'],
    ],
    ['18/30 = **3/5**. 11/15 (= 22/30) adds n(A) = 12 and n(B) = 10 and counts the 4 in both twice; 2/5 is "neither".', '18/30 = **3/5**. 11/15 (= 22/30) menambah n(A) = 12 dan n(B) = 10 lalu mengira 4 yang menyertai kedua-duanya dua kali; 2/5 ialah "bukan kedua-duanya".'],
    { figure: V('two', { items: { a: ['8'], ab: ['4'], b: ['6'], o: ['12'] } }), work: [{ expr: 'n(A ∪ B) = 8 + 4 + 6 = 18' }, { expr: 'P(A ∪ B) = 18/30 = 3/5' }] }),

  q('m4c9_11', '9.3', 'advance', ['9.3 Non-Mutually Exclusive Events', '9.3 Peristiwa Tidak Saling Eksklusif'],
    ['Given `P(A) = 0.5`, `P(B) = 0.3` and `P(A ∩ B) = 0.1`, find `P(A ∪ B)`.', 'Diberi `P(A) = 0.5`, `P(B) = 0.3` dan `P(A ∩ B) = 0.1`, cari `P(A ∪ B)`.'],
    ['0.7', '0.8', '0.9', '0.15'],
    [
      ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'],
      ['0.5 + 0.3 − 0.1.', '0.5 + 0.3 − 0.1.'],
    ],
    ['0.5 + 0.3 − 0.1 = **0.7**. 0.8 forgets to subtract the overlap; 0.9 adds it instead; 0.15 multiplies.', '0.5 + 0.3 − 0.1 = **0.7**. 0.8 terlupa menolak bahagian bertindih; 0.9 menambahnya; 0.15 mendarab.'],
    { work: [{ expr: 'P(A ∪ B) = 0.5 + 0.3 − 0.1' }, { expr: '= 0.7' }] }),

  q('m4c9_12', '9.4', 'advance', APP,
    ['**Diagram 1** shows the tree diagram for Ali (first stage) and Ben (second stage) passing (P) or failing (F) a test, independently. Find the probability that **exactly one** of them passes.', '**Rajah 1** menunjukkan gambar rajah pokok bagi Ali (peringkat pertama) dan Ben (peringkat kedua) lulus (L) atau gagal (G) suatu ujian, secara tak bersandar. Cari kebarangkalian **tepat seorang** daripada mereka lulus.'],
    ['0.44', '0.48', '0.32', '0.92'],
    [
      ['Exactly one: (P, F) or (F, P).', 'Tepat seorang: (L, G) atau (G, L).'],
      ['0.8 × 0.4 + 0.2 × 0.6.', '0.8 × 0.4 + 0.2 × 0.6.'],
    ],
    ['0.32 + 0.12 = **0.44**. 0.32 is only "Ali passes, Ben fails"; 0.48 is both pass; 0.92 is at least one passes.', '0.32 + 0.12 = **0.44**. 0.32 hanya "Ali lulus, Ben gagal"; 0.48 ialah kedua-duanya lulus; 0.92 ialah sekurang-kurangnya seorang lulus.'],
    { figure: EXAM, work: [{ label: L('P then F', 'L kemudian G'), expr: '0.8 × 0.4 = 0.32' }, { label: L('F then P', 'G kemudian L'), expr: '0.2 × 0.6 = 0.12' }, { expr: '0.32 + 0.12 = 0.44' }] }),

  q('m4c9_13', '9.4', 'advance', APP,
    ['Two fair dice are rolled. Using **Table 1**, find the probability that the sum is **greater than 9**.', 'Dua biji dadu adil dilempar. Menggunakan **Jadual 1**, cari kebarangkalian hasil tambah **lebih besar daripada 9**.'],
    ['1/6', '1/12', '5/18', '1/4'],
    [
      ['Sums greater than 9: 10, 11 and 12.', 'Hasil tambah lebih besar daripada 9: 10, 11 dan 12.'],
      ['3 + 2 + 1 = 6 cells out of 36.', '3 + 2 + 1 = 6 sel daripada 36.'],
    ],
    ['6/36 = **1/6**. 1/12 (3/36) counts only the 10s; 5/18 (10/36) includes the sum of 9.', '6/36 = **1/6**. 1/12 (3/36) hanya mengira 10; 5/18 (10/36) termasuk hasil tambah 9.'],
    { figure: sums(TABLE1), work: [{ expr: 'n = 3 + 2 + 1 = 6' }, { expr: 'P = 6/36 = 1/6' }] }),

  q('m4c9_14', '9.4', 'advance', APP,
    ['A box has 2 green (G) and 3 yellow (Y) balls. A ball is taken, **put back**, and a second ball is taken. **Diagram 1** shows the tree diagram. Find the probability that both balls are the **same colour**.', 'Sebuah kotak mengandungi 2 bola hijau (H) dan 3 bola kuning (K). Sebiji bola diambil, **dimasukkan semula**, dan bola kedua diambil. **Rajah 1** menunjukkan gambar rajah pokok. Cari kebarangkalian kedua-dua bola **sama warna**.'],
    ['13/25', '4/25', '9/25', '12/25'],
    [
      ['Same colour: (G, G) or (Y, Y).', 'Sama warna: (H, H) atau (K, K).'],
      ['2/5 × 2/5 + 3/5 × 3/5.', '2/5 × 2/5 + 3/5 × 3/5.'],
    ],
    ['4/25 + 9/25 = **13/25**. 4/25 and 9/25 are each only one colour; 12/25 is the probability of different colours.', '4/25 + 9/25 = **13/25**. 4/25 dan 9/25 masing-masing hanya satu warna; 12/25 ialah kebarangkalian berlainan warna.'],
    { figure: BALLS, work: [{ expr: '2/5 × 2/5 = 4/25' }, { expr: '3/5 × 3/5 = 9/25' }, { expr: '4/25 + 9/25 = 13/25' }] }),
])

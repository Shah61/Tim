import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 4: OPERATIONS ON SETS
   Objective Set 1: whole chapter (4.1 – 4.3), SPM Paper 1 style · m4c4_1 – m4c4_14
   Correct answer written FIRST; mt4c4.js spreads it across A–D.
   upright: set names (P, Q, R) stay upright, as in the textbook.
   ================================================================ */

const q = mq('f4.sets', { upright: true })
const V = (layout, names, extra = {}) => ({ kind: 'sets', layout, names, ...extra })
const PQ = ['P', 'Q']
const PQR = ['P', 'Q', 'R']
const ITEMS = { a: ['1', '3', '5'], ab: ['7', '9'], b: ['2', '4'], o: ['6', '8'] }
const COUNTS3 = { a: ['6'], b: ['4'], c: ['5'], ab: ['3'], ac: ['2'], bc: ['1'], abc: ['1'], o: ['3'] }

export const MT4C4_SET1 = Object.fromEntries([
  q('m4c4_1', '4.1', 'refresh', ['4.1 Intersection', '4.1 Persilangan'],
    ['**Diagram 1** shows the elements of sets P and Q in the universal set ξ. List the elements of `P ∩ Q`.', '**Rajah 1** menunjukkan unsur-unsur set P dan Q dalam set semesta ξ. Senaraikan unsur-unsur `P ∩ Q`.'],
    ['{7, 9}', '{1, 3, 5, 7, 9}', '{1, 2, 3, 4, 5, 7, 9}', '{6, 8}'],
    [
      ['P ∩ Q holds the elements that are in P AND in Q.', 'P ∩ Q mengandungi unsur yang ada dalam P DAN dalam Q.'],
      ['Look only in the overlap of the two circles.', 'Lihat hanya pada kawasan bertindih dua bulatan.'],
    ],
    ['The overlap holds 7 and 9, so `P ∩ Q` = **{7, 9}**. {1, 3, 5, 7, 9} is all of P; {1, 2, 3, 4, 5, 7, 9} is `P ∪ Q`.', 'Kawasan bertindih mengandungi 7 dan 9, maka `P ∩ Q` = **{7, 9}**. {1, 3, 5, 7, 9} ialah seluruh P; {1, 2, 3, 4, 5, 7, 9} ialah `P ∪ Q`.'],
    { figure: V('two', PQ, { items: ITEMS }) }),

  q('m4c4_2', '4.1', 'refresh', ['4.1 Counting the Intersection', '4.1 Membilang Persilangan'],
    ['Given ξ = {x : 1 ≤ x ≤ 12, x is an integer}, A = {multiples of 2} and B = {multiples of 3}. Find `n(A ∩ B)`.', 'Diberi ξ = {x : 1 ≤ x ≤ 12, x ialah integer}, A = {gandaan 2} dan B = {gandaan 3}. Cari `n(A ∩ B)`.'],
    ['2', '4', '6', '8'],
    [
      ['List both sets: A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}.', 'Senaraikan kedua-dua set: A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}.'],
      ['Which numbers appear in both lists?', 'Nombor manakah ada dalam kedua-dua senarai?'],
    ],
    ['`A ∩ B` = {6, 12}, so `n(A ∩ B)` = **2**. 4 is n(B) and 6 is n(A).', '`A ∩ B` = {6, 12}, maka `n(A ∩ B)` = **2**. 4 ialah n(B) dan 6 ialah n(A).']),

  q('m4c4_3', '4.1', 'advance', ['4.1 Complement of an Intersection', '4.1 Pelengkap Persilangan'],
    ['Using **Diagram 1**, list the elements of `(P ∩ Q)\'`.', 'Menggunakan **Rajah 1**, senaraikan unsur-unsur `(P ∩ Q)\'`.'],
    ['{1, 2, 3, 4, 5, 6, 8}', '{6, 8}', '{7, 9}', '{1, 2, 3, 4, 5}'],
    [
      ['First find P ∩ Q, the overlap.', 'Mula-mula cari P ∩ Q, kawasan bertindih.'],
      ['The complement is everything in ξ that is NOT in the overlap.', 'Pelengkap ialah semua dalam ξ yang TIDAK berada dalam kawasan bertindih.'],
    ],
    ['`P ∩ Q` = {7, 9}, so `(P ∩ Q)\'` = **{1, 2, 3, 4, 5, 6, 8}**. {6, 8} is `(P ∪ Q)\'` — it forgets the elements in only one set.', '`P ∩ Q` = {7, 9}, maka `(P ∩ Q)\'` = **{1, 2, 3, 4, 5, 6, 8}**. {6, 8} ialah `(P ∪ Q)\'` — ia tertinggal unsur dalam satu set sahaja.'],
    { figure: V('two', PQ, { items: ITEMS }) }),

  q('m4c4_4', '4.2', 'refresh', ['4.2 Counting the Union', '4.2 Membilang Kesatuan'],
    ['**Diagram 1** shows the **number of elements** in each region. Find `n(P ∪ Q)`.', '**Rajah 1** menunjukkan **bilangan unsur** dalam setiap rantau. Cari `n(P ∪ Q)`.'],
    ['17', '21', '14', '11'],
    [
      ['P ∪ Q is everything inside either circle.', 'P ∪ Q ialah semua di dalam mana-mana bulatan.'],
      ['Add the three regions inside the circles: 8 + 3 + 6.', 'Tambah tiga rantau di dalam bulatan: 8 + 3 + 6.'],
    ],
    ['8 + 3 + 6 = **17**. 21 also counts the 4 outside; 14 adds n(P) and n(Q) after forgetting the overlap.', '8 + 3 + 6 = **17**. 21 turut mengira 4 di luar; 14 ialah tambah tanpa kawasan bertindih.'],
    { figure: V('two', PQ, { items: { a: ['8'], ab: ['3'], b: ['6'], o: ['4'] } }) }),

  q('m4c4_5', '4.2', 'refresh', ['4.2 Shaded Region', '4.2 Rantau Berlorek'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["(P ∪ Q)'", 'P ∩ Q', "P' ∩ Q", "(P ∩ Q)'"],
    [
      ['Only the part outside both circles is shaded.', 'Hanya bahagian di luar kedua-dua bulatan yang berlorek.'],
      ['"Outside both" is the complement of "inside either".', '"Di luar kedua-duanya" ialah pelengkap "di dalam mana-mana".'],
    ],
    ['Outside both circles is the complement of `P ∪ Q`: **(P ∪ Q)\'**. `(P ∩ Q)\'` would also shade P only and Q only.', 'Di luar kedua-dua bulatan ialah pelengkap `P ∪ Q`: **(P ∪ Q)\'**. `(P ∩ Q)\'` akan turut melorek P sahaja dan Q sahaja.'],
    { figure: V('two', PQ, { shade: ['o'] }) }),

  q('m4c4_6', '4.2', 'refresh', ['4.2 Complement of a Union', '4.2 Pelengkap Kesatuan'],
    ['Given ξ = {1, 2, 3, …, 10}, A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. List the elements of `(A ∪ B)\'`.', 'Diberi ξ = {1, 2, 3, …, 10}, A = {1, 2, 3, 4} dan B = {3, 4, 5, 6}. Senaraikan unsur-unsur `(A ∪ B)\'`.'],
    ['{7, 8, 9, 10}', '{1, 2, 3, 4, 5, 6}', '{3, 4}', '{1, 2, 5, 6, 7, 8, 9, 10}'],
    [
      ['A ∪ B = {1, 2, 3, 4, 5, 6}.', 'A ∪ B = {1, 2, 3, 4, 5, 6}.'],
      ['The complement is what is left in ξ.', 'Pelengkap ialah baki dalam ξ.'],
    ],
    ['`A ∪ B` = {1, …, 6}, so `(A ∪ B)\'` = **{7, 8, 9, 10}**. The last option is `(A ∩ B)\'`.', '`A ∪ B` = {1, …, 6}, maka `(A ∪ B)\'` = **{7, 8, 9, 10}**. Pilihan terakhir ialah `(A ∩ B)\'`.']),

  q('m4c4_7', '4.3', 'advance', ['4.3 Shading Three Sets', '4.3 Melorek Tiga Set'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["P ∩ Q ∩ R'", 'P ∩ Q', 'P ∩ Q ∩ R', "(P ∪ Q) ∩ R'"],
    [
      ['The shaded part is inside P and inside Q.', 'Bahagian berlorek berada dalam P dan dalam Q.'],
      ['Is the shaded part inside R or outside R?', 'Adakah bahagian berlorek dalam R atau di luar R?'],
    ],
    ['It is in P and Q but not in R: **P ∩ Q ∩ R\'**. `P ∩ Q` would also shade the centre, which is inside R.', 'Ia dalam P dan Q tetapi tidak dalam R: **P ∩ Q ∩ R\'**. `P ∩ Q` akan turut melorek bahagian tengah, yang berada dalam R.'],
    { figure: V('three', PQR, { shade: ['ab'] }) }),

  q('m4c4_8', '4.3', 'advance', ['4.3 Combined Operation', '4.3 Operasi Gabungan'],
    ['**Diagram 1** shows the elements of sets P, Q and R. List the elements of `(P ∪ Q) ∩ R`.', '**Rajah 1** menunjukkan unsur-unsur set P, Q dan R. Senaraikan unsur-unsur `(P ∪ Q) ∩ R`.'],
    ['{5, 6, 7}', '{3, 5, 6, 7}', '{1, 2, 4, 5, 6, 7}', '{7}'],
    [
      ['Work out the brackets first: P ∪ Q = {1, 2, 4, 5, 6, 7}.', 'Selesaikan kurungan dahulu: P ∪ Q = {1, 2, 4, 5, 6, 7}.'],
      ['Now keep only those that are also in R = {3, 5, 6, 7}.', 'Kini simpan hanya yang juga dalam R = {3, 5, 6, 7}.'],
    ],
    ['{1, 2, 4, 5, 6, 7} ∩ {3, 5, 6, 7} = **{5, 6, 7}**. {3, 5, 6, 7} is all of R, but 3 is not in P or Q.', '{1, 2, 4, 5, 6, 7} ∩ {3, 5, 6, 7} = **{5, 6, 7}**. {3, 5, 6, 7} ialah seluruh R, tetapi 3 tiada dalam P atau Q.'],
    { figure: V('three', PQR, { items: { a: ['1'], b: ['2'], c: ['3'], ab: ['4'], ac: ['5'], bc: ['6'], abc: ['7'], o: ['8'] } }) }),

  q('m4c4_9', '4.3', 'advance', ['4.3 Shading a Combined Set', '4.3 Melorek Set Gabungan'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["(P ∪ Q) ∩ R'", 'P ∪ Q', "(P ∩ Q) ∪ R'", "P ∪ Q ∪ R'"],
    [
      ['Everything shaded is inside P or Q.', 'Semua yang berlorek berada dalam P atau Q.'],
      ['None of R is shaded.', 'Tiada bahagian R yang berlorek.'],
    ],
    ['The shading covers P or Q, but nothing in R: **(P ∪ Q) ∩ R\'**. `P ∪ Q` would also shade the parts of P and Q inside R.', 'Lorekan meliputi P atau Q, tetapi tiada dalam R: **(P ∪ Q) ∩ R\'**. `P ∪ Q` akan turut melorek bahagian P dan Q dalam R.'],
    { figure: V('three', PQR, { shade: ['a', 'b', 'ab'] }) }),

  q('m4c4_10', '4.1', 'advance', ['4.1 Problem Solving', '4.1 Penyelesaian Masalah'],
    ['A class has 40 pupils. 25 like football (F), 18 like badminton (B) and 7 like both. **Diagram 1** shows the numbers. How many pupils like **neither**?', 'Sebuah kelas mempunyai 40 orang murid. 25 orang suka bola sepak (F), 18 orang suka badminton (B) dan 7 orang suka kedua-duanya. **Rajah 1** menunjukkan bilangannya. Berapakah murid yang tidak suka **kedua-duanya**?'],
    ['4', '7', '11', '15'],
    [
      ['F only = 25 − 7 = 18 and B only = 18 − 7 = 11.', 'F sahaja = 25 − 7 = 18 dan B sahaja = 18 − 7 = 11.'],
      ['Inside the circles: 18 + 7 + 11. Subtract from 40.', 'Di dalam bulatan: 18 + 7 + 11. Tolak daripada 40.'],
    ],
    ['18 + 7 + 11 = 36, so 40 − 36 = **4** like neither. Adding 25 + 18 = 43 counts the 7 twice.', '18 + 7 + 11 = 36, maka 40 − 36 = **4** orang tidak suka kedua-duanya. Menambah 25 + 18 = 43 mengira 7 dua kali.'],
    { figure: V('two', ['F', 'B'], { items: { a: ['18'], ab: ['7'], b: ['11'], o: ['?'] } }) }),

  q('m4c4_11', '4.2', 'advance', ['4.2 Union Formula', '4.2 Rumus Kesatuan'],
    ['Given n(A) = 15, n(B) = 12 and `n(A ∩ B)` = 5. Find `n(A ∪ B)`.', 'Diberi n(A) = 15, n(B) = 12 dan `n(A ∩ B)` = 5. Cari `n(A ∪ B)`.'],
    ['22', '27', '32', '17'],
    [
      ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).'],
      ['The overlap is counted in both n(A) and n(B), so take it away once.', 'Kawasan bertindih dikira dalam n(A) dan n(B), maka tolak sekali.'],
    ],
    ['15 + 12 − 5 = **22**. 27 forgets to subtract the overlap; 32 adds it instead.', '15 + 12 − 5 = **22**. 27 terlupa menolak kawasan bertindih; 32 menambahnya pula.']),

  q('m4c4_12', '4.3', 'advance', ['4.3 Counting a Combined Set', '4.3 Membilang Set Gabungan'],
    ['**Diagram 1** shows the number of elements in each region. Find `n(P ∩ (Q ∪ R)\')`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Cari `n(P ∩ (Q ∪ R)\')`.'],
    ['6', '12', '9', '3'],
    [
      ['(Q ∪ R)\' is everything outside both Q and R.', '(Q ∪ R)\' ialah semua di luar Q dan R.'],
      ['Inside P but outside Q and R leaves only the "P only" region.', 'Di dalam P tetapi di luar Q dan R hanya tinggal rantau "P sahaja".'],
    ],
    ['Only the "P only" region fits, so the answer is **6**. 12 is all of P (6 + 3 + 2 + 1); 9 also counts the 3 outside every set.', 'Hanya rantau "P sahaja" yang memenuhi, maka jawapannya **6**. 12 ialah seluruh P (6 + 3 + 2 + 1); 9 turut mengira 3 di luar semua set.'],
    { figure: V('three', PQR, { items: COUNTS3 }) }),

  q('m4c4_13', '4.3', 'advance', ['4.3 Subset Problem', '4.3 Masalah Subset'],
    ['ξ = Form 4 pupils, S = Science stream pupils and M = Maths club members. **Diagram 1** shows that every club member is in the Science stream. Given n(S) = 50 and n(M) = 18, find `n(S ∩ M\')`.', 'ξ = murid Tingkatan 4, S = murid aliran Sains dan M = ahli kelab Matematik. **Rajah 1** menunjukkan semua ahli kelab berada dalam aliran Sains. Diberi n(S) = 50 dan n(M) = 18, cari `n(S ∩ M\')`.'],
    ['32', '50', '68', '18'],
    [
      ['S ∩ M\' means in the Science stream but NOT in the club.', 'S ∩ M\' bermaksud dalam aliran Sains tetapi BUKAN ahli kelab.'],
      ['M sits inside S, so take M away from S.', 'M berada dalam S, maka tolak M daripada S.'],
    ],
    ['50 − 18 = **32**. 68 adds the two sets, but M is already inside S.', '50 − 18 = **32**. 68 menambah dua set itu, tetapi M sudah berada dalam S.'],
    { figure: V('subset', ['S', 'M']) }),

  q('m4c4_14', '4.3', 'advance', ['4.3 Shading with a Complement', '4.3 Melorek dengan Pelengkap'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["R ∩ (P ∪ Q)'", 'R', "(P ∩ Q)' ∩ R", "R ∩ P'"],
    [
      ['Only one region is shaded: inside R, outside P and Q.', 'Hanya satu rantau berlorek: dalam R, di luar P dan Q.'],
      ['"Outside P and Q" is (P ∪ Q)\'.', '"Di luar P dan Q" ialah (P ∪ Q)\'.'],
    ],
    ['Inside R and outside both P and Q: **R ∩ (P ∪ Q)\'**. `R ∩ P\'` would also shade the part of R inside Q.', 'Dalam R dan di luar P dan Q: **R ∩ (P ∪ Q)\'**. `R ∩ P\'` akan turut melorek bahagian R dalam Q.'],
    { figure: V('three', PQR, { shade: ['c'] }) }),
])

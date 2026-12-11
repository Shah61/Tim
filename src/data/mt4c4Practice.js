import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 4 · Subtopic practice
   4.1 Intersection (m4c4_15 – 29) · 4.2 Union (m4c4_30 – 44) · 4.3 Combined operations (m4c4_45 – 59)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.sets', { upright: true })
const V = (layout, names, extra = {}) => ({ kind: 'sets', layout, names, ...extra })
const PQ = ['P', 'Q']
const PQR = ['P', 'Q', 'R']
const ROMAN2 = { a: ['I'], ab: ['II'], b: ['III'], o: ['IV'] }
const ROMAN3 = { a: ['I'], b: ['II'], c: ['III'], ab: ['IV'], ac: ['V'], bc: ['VI'], abc: ['VII'], o: ['VIII'] }
const COUNTS3 = { a: ['6'], b: ['4'], c: ['5'], ab: ['3'], ac: ['2'], bc: ['1'], abc: ['1'], o: ['3'] }
const LISTS = ['ξ = {1, 2, 3, 4, 5, 6, 7, 8}, P = {1, 2, 3, 4}, Q = {3, 4, 5, 6}, R = {2, 4, 6, 8}', 'ξ = {1, 2, 3, 4, 5, 6, 7, 8}, P = {1, 2, 3, 4}, Q = {3, 4, 5, 6}, R = {2, 4, 6, 8}']

export const MT4C4_PRACTICE = Object.fromEntries([
  /* ===================== 4.1 Intersection of sets ===================== */
  q('m4c4_15', '4.1', 'refresh', ['4.1 Listing an Intersection', '4.1 Menyenaraikan Persilangan'],
    ['Given P = {2, 3, 5, 7} and Q = {1, 3, 5, 9}, find `P ∩ Q`.', 'Diberi P = {2, 3, 5, 7} dan Q = {1, 3, 5, 9}, cari `P ∩ Q`.'],
    ['{3, 5}', '{1, 2, 3, 5, 7, 9}', '{2, 7}', '{1, 9}'],
    [['Keep only the elements found in both lists.', 'Simpan hanya unsur yang ada dalam kedua-dua senarai.'], ['3 and 5 appear twice.', '3 dan 5 muncul dua kali.']],
    ['Both lists contain 3 and 5: **{3, 5}**. The long list is `P ∪ Q`.', 'Kedua-dua senarai mengandungi 3 dan 5: **{3, 5}**. Senarai panjang ialah `P ∪ Q`.']),

  q('m4c4_16', '4.1', 'refresh', ['4.1 n of an Intersection', '4.1 n bagi Persilangan'],
    ['Using **Diagram 1**, find `n(P ∩ Q)`.', 'Menggunakan **Rajah 1**, cari `n(P ∩ Q)`.'],
    ['3', '5', '4', '8'],
    [['n(P ∩ Q) counts the elements in the overlap.', 'n(P ∩ Q) membilang unsur dalam kawasan bertindih.'], ['Count 14, 16 and 18.', 'Bilang 14, 16 dan 18.']],
    ['The overlap holds 14, 16 and 18, so `n(P ∩ Q)` = **3**. 5 is n(P).', 'Kawasan bertindih mengandungi 14, 16 dan 18, maka `n(P ∩ Q)` = **3**. 5 ialah n(P).'],
    { figure: V('two', PQ, { items: { a: ['10', '12'], ab: ['14', '16', '18'], b: ['15'], o: ['11', '13'] } }) }),

  q('m4c4_17', '4.1', 'refresh', ['4.1 Naming a Region', '4.1 Menamakan Rantau'],
    ['**Diagram 1** labels four regions I, II, III and IV. Which region is `P ∩ Q\'`?', '**Rajah 1** melabel empat rantau I, II, III dan IV. Rantau manakah ialah `P ∩ Q\'`?'],
    ['I', 'II', 'III', 'IV'],
    [['P ∩ Q\' means inside P and NOT inside Q.', 'P ∩ Q\' bermaksud dalam P dan BUKAN dalam Q.'], ['That is the part of P outside the overlap.', 'Itu ialah bahagian P di luar kawasan bertindih.']],
    ['Inside P but outside Q is region **I**. II is `P ∩ Q`, III is `P\' ∩ Q`.', 'Dalam P tetapi di luar Q ialah rantau **I**. II ialah `P ∩ Q`, III ialah `P\' ∩ Q`.'],
    { figure: V('two', PQ, { items: ROMAN2 }) }),

  q('m4c4_18', '4.1', 'advance', ['4.1 Regions of a Complement', '4.1 Rantau bagi Pelengkap'],
    ['Using the regions in **Diagram 1**, which regions make up `(P ∩ Q)\'`?', 'Menggunakan rantau dalam **Rajah 1**, rantau manakah membentuk `(P ∩ Q)\'`?'],
    [['I, III and IV', 'I, III dan IV'], ['II only', 'II sahaja'], ['I and III', 'I dan III'], ['IV only', 'IV sahaja']],
    [['P ∩ Q is region II.', 'P ∩ Q ialah rantau II.'], ['The complement is every other region of ξ.', 'Pelengkap ialah setiap rantau lain dalam ξ.']],
    ['Everything except II: **I, III and IV**. "I and III" forgets region IV outside both circles.', 'Semua kecuali II: **I, III dan IV**. "I dan III" terlupa rantau IV di luar kedua-dua bulatan.'],
    { figure: V('two', PQ, { items: ROMAN2 }) }),

  q('m4c4_19', '4.1', 'advance', ['4.1 Primes and Odd Numbers', '4.1 Nombor Perdana dan Ganjil'],
    ['ξ = {x : 10 ≤ x ≤ 20, x is an integer}, A = {prime numbers}, B = {odd numbers}. Find `n(A ∩ B)`.', 'ξ = {x : 10 ≤ x ≤ 20, x ialah integer}, A = {nombor perdana}, B = {nombor ganjil}. Cari `n(A ∩ B)`.'],
    ['4', '5', '6', '3'],
    [['A = {11, 13, 17, 19}, B = {11, 13, 15, 17, 19}.', 'A = {11, 13, 17, 19}, B = {11, 13, 15, 17, 19}.'], ['15 is odd but not prime.', '15 ganjil tetapi bukan perdana.']],
    ['`A ∩ B` = {11, 13, 17, 19}, so the answer is **4**. 5 is n(B), which includes 15.', '`A ∩ B` = {11, 13, 17, 19}, maka jawapannya **4**. 5 ialah n(B), yang termasuk 15.']),

  q('m4c4_20', '4.1', 'refresh', ['4.1 Intersection with a Subset', '4.1 Persilangan dengan Subset'],
    ['**Diagram 1** shows that A is a subset of B. What is `A ∩ B`?', '**Rajah 1** menunjukkan A ialah subset bagi B. Apakah `A ∩ B`?'],
    [['The set A', 'Set A'], ['The set B', 'Set B'], '{ }', 'ξ'],
    [['Every element of A is already inside B.', 'Setiap unsur A sudah berada dalam B.'], ['So what do A and B share?', 'Jadi apakah yang dikongsi oleh A dan B?']],
    ['A lies wholly inside B, so they share all of A: `A ∩ B` = **A**.', 'A terletak sepenuhnya dalam B, maka mereka berkongsi seluruh A: `A ∩ B` = **A**.'],
    { figure: V('subset', ['B', 'A']) }),

  q('m4c4_21', '4.1', 'refresh', ['4.1 Disjoint Sets', '4.1 Set Terpisah'],
    ['In **Diagram 1**, sets P and Q do not overlap. What is `P ∩ Q`?', 'Dalam **Rajah 1**, set P dan Q tidak bertindih. Apakah `P ∩ Q`?'],
    ['{ }', 'P', 'Q', 'P ∪ Q'],
    [['There is no region inside both circles.', 'Tiada rantau di dalam kedua-dua bulatan.'], ['A set with no elements is the empty set.', 'Set tanpa unsur ialah set kosong.']],
    ['No element is in both, so `P ∩ Q` is the empty set **{ }** (also written ∅).', 'Tiada unsur dalam kedua-duanya, maka `P ∩ Q` ialah set kosong **{ }** (juga ditulis ∅).'],
    { figure: V('apart', PQ) }),

  q('m4c4_22', '4.1', 'refresh', ['4.1 Shaded Region', '4.1 Rantau Berlorek'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["P ∩ Q'", 'P', "Q'", "(P ∩ Q)'"],
    [['The shading is inside P only.', 'Lorekan hanya di dalam P.'], ['It stops at the edge of Q.', 'Ia berhenti di sempadan Q.']],
    ['In P and not in Q: **P ∩ Q\'**. "P" would also shade the overlap.', 'Dalam P dan bukan dalam Q: **P ∩ Q\'**. "P" akan turut melorek kawasan bertindih.'],
    { figure: V('two', PQ, { shade: ['a'] }) }),

  q('m4c4_23', '4.1', 'refresh', ['4.1 Three-way Intersection', '4.1 Persilangan Tiga Set'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['P ∩ Q ∩ R', 'P ∪ Q ∪ R', '(P ∩ Q) ∪ R', 'P ∩ Q'],
    [['Only the centre is shaded.', 'Hanya bahagian tengah yang berlorek.'], ['The centre is inside all three circles.', 'Bahagian tengah berada dalam ketiga-tiga bulatan.']],
    ['The centre is in P, Q and R: **P ∩ Q ∩ R**. `P ∩ Q` would also shade the part outside R.', 'Bahagian tengah berada dalam P, Q dan R: **P ∩ Q ∩ R**. `P ∩ Q` akan turut melorek bahagian di luar R.'],
    { figure: V('three', PQR, { shade: ['abc'] }) }),

  q('m4c4_24', '4.1', 'advance', ['4.1 Complement Count', '4.1 Bilangan Pelengkap'],
    ['Given n(ξ) = 40 and `n(P ∩ Q ∩ R)` = 6, find `n((P ∩ Q ∩ R)\')`.', 'Diberi n(ξ) = 40 dan `n(P ∩ Q ∩ R)` = 6, cari `n((P ∩ Q ∩ R)\')`.'],
    ['34', '6', '40', '46'],
    [['n(A\') = n(ξ) − n(A).', 'n(A\') = n(ξ) − n(A).'], ['40 − 6.', '40 − 6.']],
    ['40 − 6 = **34**. 46 adds instead of subtracting.', '40 − 6 = **34**. 46 menambah, bukan menolak.']),

  q('m4c4_25', '4.1', 'advance', ['4.1 Finding the Overlap', '4.1 Mencari Kawasan Bertindih'],
    ['30 pupils each take Art (A), Music (M) or both. 17 take Art and 20 take Music. **Diagram 1** shows the regions. How many take both?', '30 orang murid masing-masing mengambil Seni (A), Muzik (M) atau kedua-duanya. 17 orang mengambil Seni dan 20 orang mengambil Muzik. **Rajah 1** menunjukkan rantau-rantaunya. Berapakah yang mengambil kedua-duanya?'],
    ['7', '3', '10', '13'],
    [['(17 − x) + x + (20 − x) = 30.', '(17 − x) + x + (20 − x) = 30.'], ['37 − x = 30.', '37 − x = 30.']],
    ['37 − x = 30 gives x = **7**. 17 + 20 = 37 is 7 more than 30 because the overlap was counted twice.', '37 − x = 30 memberi x = **7**. 17 + 20 = 37 ialah 7 lebih daripada 30 kerana kawasan bertindih dikira dua kali.'],
    { figure: V('two', ['A', 'M'], { items: { a: ['17 − x'], ab: ['x'], b: ['20 − x'], o: ['0'] } }) }),

  q('m4c4_26', '4.1', 'advance', ['4.1 Overlap from Totals', '4.1 Kawasan Bertindih daripada Jumlah'],
    ['Given n(ξ) = 50, n(P) = 28, n(Q) = 30 and `n((P ∪ Q)\')` = 4. Find `n(P ∩ Q)`.', 'Diberi n(ξ) = 50, n(P) = 28, n(Q) = 30 dan `n((P ∪ Q)\')` = 4. Cari `n(P ∩ Q)`.'],
    ['12', '8', '16', '4'],
    [['n(P ∪ Q) = 50 − 4 = 46.', 'n(P ∪ Q) = 50 − 4 = 46.'], ['n(P ∩ Q) = n(P) + n(Q) − n(P ∪ Q).', 'n(P ∩ Q) = n(P) + n(Q) − n(P ∪ Q).']],
    ['28 + 30 − 46 = **12**. 8 forgets the 4 outside (28 + 30 − 50).', '28 + 30 − 46 = **12**. 8 terlupa 4 di luar (28 + 30 − 50).']),

  q('m4c4_27', '4.1', 'advance', ['4.1 Algebra in a Venn Diagram', '4.1 Algebra dalam Gambar Rajah Venn'],
    ['**Diagram 1** shows the number of elements in each region. Given n(ξ) = 26, find `n(P ∩ Q)`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Diberi n(ξ) = 26, cari `n(P ∩ Q)`.'],
    ['6', '12', '18', '8'],
    [['5 + x + 2x + 3 = 26.', '5 + x + 2x + 3 = 26.'], ['3x = 18, and the overlap is x.', '3x = 18, dan kawasan bertindih ialah x.']],
    ['3x + 8 = 26 gives x = 6, so `n(P ∩ Q)` = **6**. 12 is Q only (2x) and 18 is n(Q).', '3x + 8 = 26 memberi x = 6, maka `n(P ∩ Q)` = **6**. 12 ialah Q sahaja (2x) dan 18 ialah n(Q).'],
    { figure: V('two', PQ, { items: { a: ['5'], ab: ['x'], b: ['2x'], o: ['3'] } }) }),

  q('m4c4_28', '4.1', 'refresh', ['4.1 Members of an Intersection', '4.1 Ahli Persilangan'],
    ['Given `P ∩ Q` = {4, 8}. Which statement is **true**?', 'Diberi `P ∩ Q` = {4, 8}. Pernyataan manakah yang **benar**?'],
    ['4 ∈ P', '8 ∉ Q', '4 ∉ P ∩ Q', 'n(P ∩ Q) = 8'],
    [['Elements of P ∩ Q belong to P and to Q.', 'Unsur P ∩ Q tergolong dalam P dan dalam Q.'], ['n counts elements; it does not add them.', 'n membilang unsur; ia tidak menambahnya.']],
    ['4 is in `P ∩ Q`, so **4 ∈ P**. 8 is in Q, and `n(P ∩ Q)` = 2, not 8.', '4 berada dalam `P ∩ Q`, maka **4 ∈ P**. 8 berada dalam Q, dan `n(P ∩ Q)` = 2, bukan 8.']),

  q('m4c4_29', '4.1', 'refresh', ['4.1 Meaning of a Region', '4.1 Maksud Rantau'],
    ['ξ = pupils in a class, S = pupils who swim, C = pupils who cycle. The shaded region in **Diagram 1** represents pupils who …', 'ξ = murid dalam sebuah kelas, S = murid yang berenang, C = murid yang berbasikal. Rantau berlorek dalam **Rajah 1** mewakili murid yang …'],
    [['swim and cycle', 'berenang dan berbasikal'], ['swim only', 'berenang sahaja'], ['swim or cycle', 'berenang atau berbasikal'], ['do neither', 'tidak melakukan kedua-duanya']],
    [['The overlap is shaded.', 'Kawasan bertindih berlorek.'], ['The overlap is S ∩ C.', 'Kawasan bertindih ialah S ∩ C.']],
    ['The overlap `S ∩ C` is pupils who **swim and cycle**. "Swim or cycle" would shade both whole circles.', 'Kawasan bertindih `S ∩ C` ialah murid yang **berenang dan berbasikal**. "Berenang atau berbasikal" akan melorek kedua-dua bulatan.'],
    { figure: V('two', ['S', 'C'], { shade: ['ab'] }) }),

  /* ===================== 4.2 Union of sets ===================== */
  q('m4c4_30', '4.2', 'refresh', ['4.2 Listing a Union', '4.2 Menyenaraikan Kesatuan'],
    ['Given P = {1, 3, 5} and Q = {3, 4}, find `P ∪ Q`.', 'Diberi P = {1, 3, 5} dan Q = {3, 4}, cari `P ∪ Q`.'],
    ['{1, 3, 4, 5}', '{3}', '{1, 3, 3, 4, 5}', '{1, 4, 5}'],
    [['P ∪ Q holds every element in P, in Q, or in both.', 'P ∪ Q mengandungi setiap unsur dalam P, dalam Q, atau kedua-duanya.'], ['Write each element once only.', 'Tulis setiap unsur sekali sahaja.']],
    ['**{1, 3, 4, 5}**. Writing 3 twice is wrong, and {3} is `P ∩ Q`.', '**{1, 3, 4, 5}**. Menulis 3 dua kali adalah salah, dan {3} ialah `P ∩ Q`.']),

  q('m4c4_31', '4.2', 'refresh', ['4.2 Union from a Venn Diagram', '4.2 Kesatuan daripada Gambar Rajah Venn'],
    ['Using **Diagram 1**, list the elements of `P ∪ Q`.', 'Menggunakan **Rajah 1**, senaraikan unsur-unsur `P ∪ Q`.'],
    ['{a, b, c, d, e}', '{c}', '{a, b, c}', '{a, b, c, d, e, f}'],
    [['Take everything inside either circle.', 'Ambil semua di dalam mana-mana bulatan.'], ['f is outside both circles.', 'f berada di luar kedua-dua bulatan.']],
    ['Inside the circles: **{a, b, c, d, e}**. Adding f gives ξ.', 'Di dalam bulatan: **{a, b, c, d, e}**. Menambah f memberi ξ.'],
    { figure: V('two', PQ, { items: { a: ['a', 'b'], ab: ['c'], b: ['d', 'e'], o: ['f'] } }) }),

  q('m4c4_32', '4.2', 'refresh', ['4.2 n of a Union', '4.2 n bagi Kesatuan'],
    ['**Diagram 1** shows the number of elements in each region. Find `n(P ∪ Q)`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Cari `n(P ∪ Q)`.'],
    ['20', '25', '13', '16'],
    [['Add the three regions inside the circles.', 'Tambah tiga rantau di dalam bulatan.'], ['9 + 4 + 7.', '9 + 4 + 7.']],
    ['9 + 4 + 7 = **20**. 25 adds the 5 outside too.', '9 + 4 + 7 = **20**. 25 turut menambah 5 di luar.'],
    { figure: V('two', PQ, { items: { a: ['9'], ab: ['4'], b: ['7'], o: ['5'] } }) }),

  q('m4c4_33', '4.2', 'refresh', ['4.2 Complement of a Union', '4.2 Pelengkap Kesatuan'],
    ['Using **Diagram 1**, list the elements of `(P ∪ Q)\'`.', 'Menggunakan **Rajah 1**, senaraikan unsur-unsur `(P ∪ Q)\'`.'],
    ['{f}', '{c}', '{a, b, d, e, f}', '{ }'],
    [['P ∪ Q is everything inside the circles.', 'P ∪ Q ialah semua di dalam bulatan.'], ['The complement is what is outside them.', 'Pelengkap ialah apa yang di luar bulatan.']],
    ['Only f is outside both circles: **{f}**. {a, b, d, e, f} is `(P ∩ Q)\'`.', 'Hanya f di luar kedua-dua bulatan: **{f}**. {a, b, d, e, f} ialah `(P ∩ Q)\'`.'],
    { figure: V('two', PQ, { items: { a: ['a', 'b'], ab: ['c'], b: ['d', 'e'], o: ['f'] } }) }),

  q('m4c4_34', '4.2', 'refresh', ['4.2 Shaded Union', '4.2 Kesatuan Berlorek'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['P ∪ Q', 'P ∩ Q', "(P ∪ Q)'", "P' ∪ Q'"],
    [['Both whole circles are shaded.', 'Kedua-dua bulatan berlorek sepenuhnya.'], ['"In P or in Q" is the union.', '"Dalam P atau dalam Q" ialah kesatuan.']],
    ['Everything in either circle: **P ∪ Q**. `(P ∪ Q)\'` is the outside part instead.', 'Semua dalam mana-mana bulatan: **P ∪ Q**. `(P ∪ Q)\'` ialah bahagian luar pula.'],
    { figure: V('two', PQ, { shade: ['a', 'ab', 'b'] }) }),

  q('m4c4_35', '4.2', 'refresh', ['4.2 Union of Three Sets', '4.2 Kesatuan Tiga Set'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['P ∪ Q ∪ R', 'P ∩ Q ∩ R', "(P ∪ Q ∪ R)'", '(P ∪ Q) ∩ R'],
    [['All three circles are fully shaded.', 'Ketiga-tiga bulatan berlorek sepenuhnya.'], ['Only the part outside every circle is not.', 'Hanya bahagian di luar semua bulatan tidak berlorek.']],
    ['Everything in at least one circle: **P ∪ Q ∪ R**.', 'Semua dalam sekurang-kurangnya satu bulatan: **P ∪ Q ∪ R**.'],
    { figure: V('three', PQR, { shade: ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc'] }) }),

  q('m4c4_36', '4.2', 'refresh', ['4.2 Union with a Subset', '4.2 Kesatuan dengan Subset'],
    ['**Diagram 1** shows that A is a subset of B. What is `A ∪ B`?', '**Rajah 1** menunjukkan A ialah subset bagi B. Apakah `A ∪ B`?'],
    [['The set B', 'Set B'], ['The set A', 'Set A'], 'ξ', '{ }'],
    [['A adds nothing new: its elements are already in B.', 'A tidak menambah apa-apa: unsurnya sudah dalam B.'], ['The union is the bigger set.', 'Kesatuan ialah set yang lebih besar.']],
    ['A lies inside B, so `A ∪ B` = **B**. A is `A ∩ B`, the intersection, not the union.', 'A berada dalam B, maka `A ∪ B` = **B**. A ialah `A ∩ B`, iaitu persilangan, bukan kesatuan.'],
    { figure: V('subset', ['B', 'A']) }),

  q('m4c4_37', '4.2', 'advance', ['4.2 Finding the Overlap', '4.2 Mencari Kawasan Bertindih'],
    ['Given n(A) = 20, n(B) = 14 and `n(A ∪ B)` = 28. Find `n(A ∩ B)`.', 'Diberi n(A) = 20, n(B) = 14 dan `n(A ∪ B)` = 28. Cari `n(A ∩ B)`.'],
    ['6', '34', '8', '14'],
    [['n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).'], ['28 = 34 − n(A ∩ B).', '28 = 34 − n(A ∩ B).']],
    ['20 + 14 − 28 = **6**. 34 is n(A) + n(B) with no overlap removed.', '20 + 14 − 28 = **6**. 34 ialah n(A) + n(B) tanpa menolak kawasan bertindih.']),

  q('m4c4_38', '4.2', 'advance', ['4.2 Complement Count', '4.2 Bilangan Pelengkap'],
    ['ξ = {x : 1 ≤ x ≤ 10, x is an integer}, A = {even numbers}, B = {multiples of 3}. Find `n((A ∪ B)\')`.', 'ξ = {x : 1 ≤ x ≤ 10, x ialah integer}, A = {nombor genap}, B = {gandaan 3}. Cari `n((A ∪ B)\')`.'],
    ['3', '7', '1', '2'],
    [['A ∪ B = {2, 3, 4, 6, 8, 9, 10}.', 'A ∪ B = {2, 3, 4, 6, 8, 9, 10}.'], ['What is left in ξ?', 'Apakah yang tinggal dalam ξ?']],
    ['`(A ∪ B)\'` = {1, 5, 7}, so the answer is **3**. 7 is `n(A ∪ B)` itself.', '`(A ∪ B)\'` = {1, 5, 7}, maka jawapannya **3**. 7 ialah `n(A ∪ B)` itu sendiri.']),

  q('m4c4_39', '4.2', 'refresh', ['4.2 Union of Three Lists', '4.2 Kesatuan Tiga Senarai'],
    ['Given P = {1, 2}, Q = {2, 3} and R = {3, 4, 5}. Find `n(P ∪ Q ∪ R)`.', 'Diberi P = {1, 2}, Q = {2, 3} dan R = {3, 4, 5}. Cari `n(P ∪ Q ∪ R)`.'],
    ['5', '7', '3', '2'],
    [['Join the lists: {1, 2, 3, 4, 5}.', 'Gabungkan senarai: {1, 2, 3, 4, 5}.'], ['Count each element once.', 'Bilang setiap unsur sekali.']],
    ['`P ∪ Q ∪ R` = {1, 2, 3, 4, 5}: **5**. 7 counts 2 and 3 twice.', '`P ∪ Q ∪ R` = {1, 2, 3, 4, 5}: **5**. 7 mengira 2 dan 3 dua kali.']),

  q('m4c4_40', '4.2', 'advance', ['4.2 Union in Three Sets', '4.2 Kesatuan dalam Tiga Set'],
    ['**Diagram 1** shows the number of elements in each region. Find `n(P ∪ R)`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Cari `n(P ∪ R)`.'],
    ['18', '12', '9', '22'],
    [['Add every region inside P or inside R.', 'Tambah setiap rantau dalam P atau dalam R.'], ['P: 6 + 3 + 2 + 1. R adds 5 + 1 more.', 'P: 6 + 3 + 2 + 1. R menambah 5 + 1 lagi.']],
    ['12 (in P) + 5 + 1 (in R but not P) = **18**. 22 also adds Q only (4).', '12 (dalam P) + 5 + 1 (dalam R tetapi bukan P) = **18**. 22 turut menambah Q sahaja (4).'],
    { figure: V('three', PQR, { items: COUNTS3 }) }),

  q('m4c4_41', '4.2', 'advance', ['4.2 Fruit Survey', '4.2 Tinjauan Buah'],
    ['In a group of 45 pupils, 28 like durian, 22 like mangosteen and 9 like both. How many like durian **or** mangosteen?', 'Dalam satu kumpulan 45 orang murid, 28 orang suka durian, 22 orang suka manggis dan 9 orang suka kedua-duanya. Berapakah yang suka durian **atau** manggis?'],
    ['41', '50', '32', '4'],
    [['n(D ∪ M) = n(D) + n(M) − n(D ∩ M).', 'n(D ∪ M) = n(D) + n(M) − n(D ∩ M).'], ['28 + 22 − 9.', '28 + 22 − 9.']],
    ['28 + 22 − 9 = **41**. 50 counts the 9 twice; 4 is the number who like neither.', '28 + 22 − 9 = **41**. 50 mengira 9 dua kali; 4 ialah bilangan yang tidak suka kedua-duanya.']),

  q('m4c4_42', '4.2', 'advance', ['4.2 Pets Problem', '4.2 Masalah Haiwan Peliharaan'],
    ['Of 60 families, 35 own a cat, 20 own a dog and 15 own neither. How many own **both**?', 'Daripada 60 buah keluarga, 35 memelihara kucing, 20 memelihara anjing dan 15 tidak memelihara kedua-duanya. Berapakah yang memelihara **kedua-duanya**?'],
    ['10', '5', '15', '25'],
    [['n(C ∪ D) = 60 − 15 = 45.', 'n(C ∪ D) = 60 − 15 = 45.'], ['n(C ∩ D) = 35 + 20 − 45.', 'n(C ∩ D) = 35 + 20 − 45.']],
    ['35 + 20 − 45 = **10**. 5 forgets the 15 who own neither (35 + 20 − 60 = −5).', '35 + 20 − 45 = **10**. 5 terlupa 15 yang tidak memelihara (35 + 20 − 60 = −5).']),

  q('m4c4_43', '4.2', 'advance', ['4.2 Union with a Complement', '4.2 Kesatuan dengan Pelengkap'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["P ∪ Q'", "P' ∪ Q", "(P ∩ Q)'", "P ∩ Q'"],
    [['Only "Q only" is not shaded.', 'Hanya "Q sahaja" tidak berlorek.'], ['The shading is all of P together with everything outside Q.', 'Lorekan ialah seluruh P bersama semua di luar Q.']],
    ['All of P plus everything outside Q: **P ∪ Q\'**. `(P ∩ Q)\'` would leave the overlap unshaded instead.', 'Seluruh P serta semua di luar Q: **P ∪ Q\'**. `(P ∩ Q)\'` akan membiarkan kawasan bertindih tidak berlorek.'],
    { figure: V('two', PQ, { shade: ['a', 'ab', 'o'] }) }),

  q('m4c4_44', '4.2', 'refresh', ['4.2 Always True', '4.2 Sentiasa Benar'],
    ['Which statement is true for **any** two sets P and Q?', 'Pernyataan manakah benar bagi **sebarang** dua set P dan Q?'],
    ['P ⊂ P ∪ Q', 'P ∪ Q ⊂ P', 'n(P ∪ Q) = n(P) + n(Q)', "P ∪ P' = { }"],
    [['The union contains everything in P.', 'Kesatuan mengandungi semua dalam P.'], ['P ∪ P\' is the whole universal set.', 'P ∪ P\' ialah seluruh set semesta.']],
    ['P is always inside its union with Q: **P ⊂ P ∪ Q**. The sum rule fails when P and Q overlap, and `P ∪ P\'` = ξ.', 'P sentiasa berada dalam kesatuannya dengan Q: **P ⊂ P ∪ Q**. Rumus tambah gagal apabila P dan Q bertindih, dan `P ∪ P\'` = ξ.']),

  /* ===================== 4.3 Combined operations ===================== */
  q('m4c4_45', '4.3', 'refresh', ['4.3 Brackets First', '4.3 Kurungan Dahulu'],
    [`${LISTS[0]}. Find \`(P ∩ Q) ∪ R\`.`, `${LISTS[1]}. Cari \`(P ∩ Q) ∪ R\`.`],
    ['{2, 3, 4, 6, 8}', '{2, 4, 6}', '{3, 4}', '{1, 2, 3, 4, 5, 6, 8}'],
    [['P ∩ Q = {3, 4}.', 'P ∩ Q = {3, 4}.'], ['{3, 4} ∪ {2, 4, 6, 8}.', '{3, 4} ∪ {2, 4, 6, 8}.']],
    ['{3, 4} ∪ {2, 4, 6, 8} = **{2, 3, 4, 6, 8}**. {2, 4, 6} is `(P ∪ Q) ∩ R` — the operations swapped.', '{3, 4} ∪ {2, 4, 6, 8} = **{2, 3, 4, 6, 8}**. {2, 4, 6} ialah `(P ∪ Q) ∩ R` — operasi bertukar.']),

  q('m4c4_46', '4.3', 'refresh', ['4.3 Intersection with a Union', '4.3 Persilangan dengan Kesatuan'],
    [`${LISTS[0]}. Find \`P ∩ (Q ∪ R)\`.`, `${LISTS[1]}. Cari \`P ∩ (Q ∪ R)\`.`],
    ['{2, 3, 4}', '{2, 3, 4, 5, 6, 8}', '{4}', '{1, 2, 3, 4, 5, 6, 8}'],
    [['Q ∪ R = {2, 3, 4, 5, 6, 8}.', 'Q ∪ R = {2, 3, 4, 5, 6, 8}.'], ['Keep those also in P = {1, 2, 3, 4}.', 'Simpan yang juga dalam P = {1, 2, 3, 4}.']],
    ['P ∩ {2, 3, 4, 5, 6, 8} = **{2, 3, 4}**. {4} is `P ∩ Q ∩ R`.', 'P ∩ {2, 3, 4, 5, 6, 8} = **{2, 3, 4}**. {4} ialah `P ∩ Q ∩ R`.']),

  q('m4c4_47', '4.3', 'advance', ['4.3 Complement in a Combination', '4.3 Pelengkap dalam Gabungan'],
    [`${LISTS[0]}. Find \`(P ∪ Q)' ∩ R\`.`, `${LISTS[1]}. Cari \`(P ∪ Q)' ∩ R\`.`],
    ['{8}', '{7, 8}', '{2, 4, 6, 8}', '{7}'],
    [['P ∪ Q = {1, 2, 3, 4, 5, 6}, so (P ∪ Q)\' = {7, 8}.', 'P ∪ Q = {1, 2, 3, 4, 5, 6}, maka (P ∪ Q)\' = {7, 8}.'], ['Which of 7 and 8 is in R?', 'Antara 7 dan 8, yang manakah dalam R?']],
    ['{7, 8} ∩ {2, 4, 6, 8} = **{8}**. {7, 8} stops before intersecting with R.', '{7, 8} ∩ {2, 4, 6, 8} = **{8}**. {7, 8} berhenti sebelum bersilang dengan R.']),

  q('m4c4_48', '4.3', 'advance', ['4.3 Shading (P ∪ Q) ∩ R', '4.3 Melorek (P ∪ Q) ∩ R'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['(P ∪ Q) ∩ R', 'P ∪ (Q ∩ R)', 'P ∩ Q ∩ R', 'R'],
    [['Everything shaded lies inside R.', 'Semua yang berlorek berada dalam R.'], ['Within R, only the parts also in P or Q are shaded.', 'Dalam R, hanya bahagian yang juga dalam P atau Q berlorek.']],
    ['The parts of R inside P or Q: **(P ∪ Q) ∩ R**. "R" would also shade R only.', 'Bahagian R di dalam P atau Q: **(P ∪ Q) ∩ R**. "R" akan turut melorek R sahaja.'],
    { figure: V('three', PQR, { shade: ['ac', 'bc', 'abc'] }) }),

  q('m4c4_49', '4.3', 'advance', ['4.3 Shading P ∪ (Q ∩ R)', '4.3 Melorek P ∪ (Q ∩ R)'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['P ∪ (Q ∩ R)', '(P ∪ Q) ∩ R', 'P ∩ (Q ∪ R)', 'P ∪ Q ∪ R'],
    [['All of P is shaded.', 'Seluruh P berlorek.'], ['Outside P, only the overlap of Q and R is shaded.', 'Di luar P, hanya kawasan bertindih Q dan R yang berlorek.']],
    ['All of P together with `Q ∩ R`: **P ∪ (Q ∩ R)**. `P ∪ Q ∪ R` would shade Q only and R only too.', 'Seluruh P bersama `Q ∩ R`: **P ∪ (Q ∩ R)**. `P ∪ Q ∪ R` akan turut melorek Q sahaja dan R sahaja.'],
    { figure: V('three', PQR, { shade: ['a', 'ab', 'ac', 'abc', 'bc'] }) }),

  q('m4c4_50', '4.3', 'advance', ['4.3 Counting a Region', '4.3 Membilang Satu Rantau'],
    ['**Diagram 1** shows the number of elements in each region. Find `n(P ∩ Q\' ∩ R)`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Cari `n(P ∩ Q\' ∩ R)`.'],
    ['2', '3', '5', '9'],
    [['In P, in R, but NOT in Q.', 'Dalam P, dalam R, tetapi BUKAN dalam Q.'], ['That is the overlap of P and R outside Q.', 'Itu ialah kawasan bertindih P dan R di luar Q.']],
    ['The P-and-R region outside Q holds **2**. 3 is the P-and-Q region outside R.', 'Rantau P-dan-R di luar Q mengandungi **2**. 3 ialah rantau P-dan-Q di luar R.'],
    { figure: V('three', PQR, { items: COUNTS3 }) }),

  q('m4c4_51', '4.3', 'advance', ['4.3 Counting a Combination', '4.3 Membilang Gabungan'],
    ['**Diagram 1** shows the number of elements in each region. Find `n(Q ∩ (P ∪ R))`.', '**Rajah 1** menunjukkan bilangan unsur dalam setiap rantau. Cari `n(Q ∩ (P ∪ R))`.'],
    ['5', '9', '1', '4'],
    [['Inside Q, and also inside P or R.', 'Dalam Q, dan juga dalam P atau R.'], ['Q\'s regions except "Q only": 3 + 1 + 1.', 'Rantau Q kecuali "Q sahaja": 3 + 1 + 1.']],
    ['3 + 1 + 1 = **5**. 9 is all of Q, including the 4 in Q only.', '3 + 1 + 1 = **5**. 9 ialah seluruh Q, termasuk 4 dalam Q sahaja.'],
    { figure: V('three', PQR, { items: COUNTS3 }) }),

  q('m4c4_52', '4.3', 'advance', ['4.3 Regions of a Combination', '4.3 Rantau bagi Gabungan'],
    ['**Diagram 1** labels the eight regions. Which regions make up `P ∩ (Q ∪ R)`?', '**Rajah 1** melabel lapan rantau. Rantau manakah membentuk `P ∩ (Q ∪ R)`?'],
    [['IV, V and VII', 'IV, V dan VII'], ['I, IV, V and VII', 'I, IV, V dan VII'], ['VII only', 'VII sahaja'], ['IV and V', 'IV dan V']],
    [['Q ∪ R covers II, III, IV, V, VI and VII.', 'Q ∪ R meliputi II, III, IV, V, VI dan VII.'], ['Keep only the ones inside P.', 'Simpan hanya yang di dalam P.']],
    ['Inside P and inside Q or R: **IV, V and VII**. Region I is P only, so it is not in `Q ∪ R`.', 'Dalam P dan dalam Q atau R: **IV, V dan VII**. Rantau I ialah P sahaja, maka bukan dalam `Q ∪ R`.'],
    { figure: V('three', PQR, { items: ROMAN3 }) }),

  q('m4c4_53', '4.3', 'advance', ['4.3 Three Clubs', '4.3 Tiga Kelab'],
    ['**Diagram 1** shows the number of pupils in three clubs P, Q and R. There are 50 pupils altogether. Find x.', '**Rajah 1** menunjukkan bilangan murid dalam tiga kelab P, Q dan R. Terdapat 50 orang murid semuanya. Cari x.'],
    ['13', '3', '10', '18'],
    [['Add every region, including the 5 outside, and set it equal to 50.', 'Tambah setiap rantau, termasuk 5 di luar, dan samakan dengan 50.'], ['8 + 6 + 9 + 4 + x + 3 + 2 + 5 = 50.', '8 + 6 + 9 + 4 + x + 3 + 2 + 5 = 50.']],
    ['37 + x = 50, so **x = 13**. 18 forgets the 5 pupils outside the clubs.', '37 + x = 50, maka **x = 13**. 18 terlupa 5 orang murid di luar kelab.'],
    { figure: V('three', PQR, { items: { a: ['8'], b: ['6'], c: ['9'], ab: ['4'], ac: ['x'], bc: ['3'], abc: ['2'], o: ['5'] } }) }),

  q('m4c4_54', '4.3', 'advance', ['4.3 Prefects Problem', '4.3 Masalah Pengawas'],
    ['ξ = 36 pupils, S = Science stream, P = prefects. Every prefect is in the Science stream (**Diagram 1**). n(S) = 20 and n(P) = 6. Find `n(P\' ∩ S)`.', 'ξ = 36 orang murid, S = aliran Sains, P = pengawas. Semua pengawas berada dalam aliran Sains (**Rajah 1**). n(S) = 20 dan n(P) = 6. Cari `n(P\' ∩ S)`.'],
    ['14', '16', '30', '6'],
    [['P\' ∩ S: in Science but not a prefect.', 'P\' ∩ S: dalam Sains tetapi bukan pengawas.'], ['20 − 6.', '20 − 6.']],
    ['20 − 6 = **14**. 16 is n(S\'), the pupils outside Science.', '20 − 6 = **14**. 16 ialah n(S\'), murid di luar aliran Sains.'],
    { figure: V('subset', ['S', 'P']) }),

  q('m4c4_55', '4.3', 'refresh', ['4.3 Complement of One Set', '4.3 Pelengkap Satu Set'],
    ['ξ = {1, 2, …, 10}, A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. Find `A\' ∩ B`.', 'ξ = {1, 2, …, 10}, A = {1, 2, 3, 4, 5} dan B = {4, 5, 6, 7}. Cari `A\' ∩ B`.'],
    ['{6, 7}', '{4, 5}', '{1, 2, 3}', '{8, 9, 10}'],
    [['A\' = {6, 7, 8, 9, 10}.', 'A\' = {6, 7, 8, 9, 10}.'], ['Keep the ones also in B.', 'Simpan yang juga dalam B.']],
    ['{6, 7, 8, 9, 10} ∩ {4, 5, 6, 7} = **{6, 7}**. {1, 2, 3} is `A ∩ B\'`.', '{6, 7, 8, 9, 10} ∩ {4, 5, 6, 7} = **{6, 7}**. {1, 2, 3} ialah `A ∩ B\'`.']),

  q('m4c4_56', '4.3', 'advance', ["4.3 A' ∩ B'", "4.3 A' ∩ B'"],
    ['Using the same sets, ξ = {1, 2, …, 10}, A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, find `n(A\' ∩ B\')`.', 'Menggunakan set yang sama, ξ = {1, 2, …, 10}, A = {1, 2, 3, 4, 5} dan B = {4, 5, 6, 7}, cari `n(A\' ∩ B\')`.'],
    ['3', '6', '5', '8'],
    [['A\' ∩ B\' is outside both sets.', 'A\' ∩ B\' ialah di luar kedua-dua set.'], ['A ∪ B = {1, …, 7}.', 'A ∪ B = {1, …, 7}.']],
    ['`A\' ∩ B\'` = {8, 9, 10}, so the answer is **3**. It is the same set as `(A ∪ B)\'`.', '`A\' ∩ B\'` = {8, 9, 10}, maka jawapannya **3**. Ia set yang sama dengan `(A ∪ B)\'`.']),

  q('m4c4_57', '4.3', 'advance', ['4.3 Equal Sets', '4.3 Set yang Sama'],
    ['Which set is always the same as `(P ∪ Q)\'`?', 'Set manakah sentiasa sama dengan `(P ∪ Q)\'`?'],
    ["P' ∩ Q'", "P' ∪ Q'", "P ∩ Q'", "(P ∩ Q)'"],
    [['(P ∪ Q)\' is outside both circles.', '(P ∪ Q)\' ialah di luar kedua-dua bulatan.'], ['Outside P AND outside Q.', 'Di luar P DAN di luar Q.']],
    ['Outside both is outside P and outside Q: **P\' ∩ Q\'**. `P\' ∪ Q\'` is the same as `(P ∩ Q)\'`.', 'Di luar kedua-duanya ialah di luar P dan di luar Q: **P\' ∩ Q\'**. `P\' ∪ Q\'` sama dengan `(P ∩ Q)\'`.']),

  q('m4c4_58', '4.3', 'advance', ['4.3 Only One Set', '4.3 Satu Set Sahaja'],
    ['Given n(ξ) = 48, n(P) = 25, n(Q) = 20 and `n(P ∩ Q)` = 7. Find `n(P ∩ Q\')`.', 'Diberi n(ξ) = 48, n(P) = 25, n(Q) = 20 dan `n(P ∩ Q)` = 7. Cari `n(P ∩ Q\')`.'],
    ['18', '25', '13', '10'],
    [['P ∩ Q\' is "P only".', 'P ∩ Q\' ialah "P sahaja".'], ['25 − 7.', '25 − 7.']],
    ['25 − 7 = **18**. 13 is Q only and 10 is `n((P ∪ Q)\')`.', '25 − 7 = **18**. 13 ialah Q sahaja dan 10 ialah `n((P ∪ Q)\')`.']),

  q('m4c4_59', '4.3', 'advance', ['4.3 Shading R Only', '4.3 Melorek R Sahaja'],
    ['Which set does the **shaded region** in **Diagram 1** represent?', 'Set manakah diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ["(P ∪ Q)' ∩ R", "R ∩ P'", "(P ∩ Q)' ∩ R", "R'"],
    [['Only the "R only" region is shaded.', 'Hanya rantau "R sahaja" berlorek.'], ['Outside P and Q, inside R.', 'Di luar P dan Q, di dalam R.']],
    ['Inside R and outside both P and Q: **(P ∪ Q)\' ∩ R**. `(P ∩ Q)\' ∩ R` would also shade the parts of R in only one of P, Q.', 'Dalam R dan di luar P dan Q: **(P ∪ Q)\' ∩ R**. `(P ∩ Q)\' ∩ R` akan turut melorek bahagian R dalam salah satu daripada P, Q.'],
    { figure: V('three', PQR, { shade: ['c'] }) }),
])

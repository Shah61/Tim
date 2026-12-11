import { L } from './dsl.js'
import { mq } from './mtq.js'
import { tree, grid, sums, TABLE1 } from './mt4c9Fig.js'

/* ================================================================
   KSSM MATEMATIK T4 · BAB 9: PROBABILITY OF COMBINED EVENTS · subtopic practice (B)
   15 per subtopic, never in an objective set:
   9.3 Mutually exclusive and non-mutually exclusive events (m4c9_45 – 59)
   9.4 Application of probability of combined events (m4c9_60 – 74)
   ================================================================ */

const q = mq('f4.prob')
const V = (layout, extra = {}) => ({ kind: 'sets', layout, names: ['A', 'B'], ...extra })
const ME = ['9.3 Mutually Exclusive Events', '9.3 Peristiwa Saling Eksklusif']
const NME = ['9.3 Non-Mutually Exclusive Events', '9.3 Peristiwa Tidak Saling Eksklusif']
const APP = ['9.4 Application', '9.4 Aplikasi']

const PASS = L('P', 'L'), FAIL = L('F', 'G')
const GOAL = L('S', 'J'), MISS = L('M', 'T')
const CLUB = V('two', { names: ['S', 'M'], items: { a: ['15'], ab: ['5'], b: ['12'], o: ['8'] } })

export const MT4C9_PRACTICE_B = Object.fromEntries([
  /* ===================== 9.3 Mutually exclusive events ===================== */
  q('m4c9_45', '9.3', 'refresh', ME,
    ['Events A and B are **mutually exclusive**. Which statement is true?', 'Peristiwa A dan B adalah **saling eksklusif**. Pernyataan manakah yang benar?'],
    [['A ∩ B = ∅', 'A ∩ B = ∅'], ['A ∪ B = ∅', 'A ∪ B = ∅'], ['P(A) = P(B)', 'P(A) = P(B)'], ['P(A ∩ B) = P(A) × P(B)', 'P(A ∩ B) = P(A) × P(B)']],
    [
      ['Mutually exclusive events cannot happen at the same time.', 'Peristiwa saling eksklusif tidak boleh berlaku serentak.'],
      ['So they have no outcome in common.', 'Maka mereka tiada kesudahan sepunya.'],
    ],
    ['No common outcome means **A ∩ B = ∅**, so P(A ∩ B) = 0. P(A ∩ B) = P(A) × P(B) is the test for **independent** events.', 'Tiada kesudahan sepunya bermaksud **A ∩ B = ∅**, maka P(A ∩ B) = 0. P(A ∩ B) = P(A) × P(B) ialah ujian bagi peristiwa **tak bersandar**.']),

  q('m4c9_46', '9.3', 'refresh', ME,
    ['A and B are mutually exclusive, with `P(A) = 0.25` and `P(B) = 0.4`. Find `P(A ∪ B)`.', 'A dan B saling eksklusif, dengan `P(A) = 0.25` dan `P(B) = 0.4`. Cari `P(A ∪ B)`.'],
    ['0.65', '0.1', '0.35', '0.15'],
    [
      ['For mutually exclusive events, P(A ∪ B) = P(A) + P(B).', 'Bagi peristiwa saling eksklusif, P(A ∪ B) = P(A) + P(B).'],
      ['0.25 + 0.4.', '0.25 + 0.4.'],
    ],
    ['0.25 + 0.4 = **0.65**. 0.1 multiplies (that is for independent "and"); there is no overlap to subtract.', '0.25 + 0.4 = **0.65**. 0.1 mendarab (itu bagi "dan" tak bersandar); tiada pertindihan untuk ditolak.']),

  q('m4c9_47', '9.3', 'refresh', ME,
    ['A fair dice is rolled. **Diagram 1** shows A = {even numbers} and B = {1, 3}. Find `P(A ∪ B)`.', 'Sebiji dadu adil dilempar. **Rajah 1** menunjukkan A = {nombor genap} dan B = {1, 3}. Cari `P(A ∪ B)`.'],
    ['5/6', '1/2', '1/3', '1'],
    [
      ['A and B do not overlap, so they are mutually exclusive.', 'A dan B tidak bertindih, maka saling eksklusif.'],
      ['P(A) + P(B) = 3/6 + 2/6.', 'P(A) + P(B) = 3/6 + 2/6.'],
    ],
    ['3/6 + 2/6 = **5/6** (only 5 is outside both). 1 would include 5, which is in neither set.', '3/6 + 2/6 = **5/6** (hanya 5 di luar kedua-duanya). 1 akan termasuk 5, yang tiada dalam mana-mana set.'],
    { figure: V('apart', { items: { a: ['2', '4', '6'], b: ['1', '3'], o: ['5'] } }) }),

  q('m4c9_48', '9.3', 'advance', NME,
    ['A fair dice is rolled. **Diagram 1** shows A = {even numbers} and B = {numbers greater than 3}. Find `P(A ∪ B)`.', 'Sebiji dadu adil dilempar. **Rajah 1** menunjukkan A = {nombor genap} dan B = {nombor lebih besar daripada 3}. Cari `P(A ∪ B)`.'],
    ['2/3', '1', '1/3', '5/6'],
    [
      ['A ∩ B = {4, 6}, so they are not mutually exclusive.', 'A ∩ B = {4, 6}, maka tidak saling eksklusif.'],
      ['3/6 + 3/6 − 2/6.', '3/6 + 3/6 − 2/6.'],
    ],
    ['3/6 + 3/6 − 2/6 = 4/6 = **2/3** (the outcomes 2, 4, 5, 6). 1 adds without subtracting the overlap; 1/3 is P(A ∩ B).', '3/6 + 3/6 − 2/6 = 4/6 = **2/3** (kesudahan 2, 4, 5, 6). 1 menambah tanpa menolak pertindihan; 1/3 ialah P(A ∩ B).'],
    { figure: V('two', { items: { a: ['2'], ab: ['4', '6'], b: ['5'], o: ['1', '3'] } }), work: [{ expr: 'P(A ∪ B) = 3/6 + 3/6 − 2/6' }, { expr: '= 4/6 = 2/3' }] }),

  q('m4c9_49', '9.3', 'advance', NME,
    ['Given `P(A) = 0.6`, `P(B) = 0.5` and `P(A ∪ B) = 0.8`, find `P(A ∩ B)`.', 'Diberi `P(A) = 0.6`, `P(B) = 0.5` dan `P(A ∪ B) = 0.8`, cari `P(A ∩ B)`.'],
    ['0.3', '0.1', '0.4', '1.9'],
    [
      ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'],
      ['0.8 = 0.6 + 0.5 − P(A ∩ B).', '0.8 = 0.6 + 0.5 − P(A ∩ B).'],
    ],
    ['P(A ∩ B) = 1.1 − 0.8 = **0.3**. 0.1 is 0.6 − 0.5; 1.9 adds all three.', 'P(A ∩ B) = 1.1 − 0.8 = **0.3**. 0.1 ialah 0.6 − 0.5; 1.9 menambah ketiga-tiganya.'],
    { work: [{ expr: '0.8 = 0.6 + 0.5 − P(A ∩ B)' }, { expr: 'P(A ∩ B) = 1.1 − 0.8 = 0.3' }] }),

  q('m4c9_50', '9.3', 'advance', NME,
    ['A card is drawn from cards numbered 1 to 20. A = {multiples of 4}, B = {multiples of 5}. Find the probability of A **or** B.', 'Sekeping kad dicabut daripada kad bernombor 1 hingga 20. A = {gandaan 4}, B = {gandaan 5}. Cari kebarangkalian A **atau** B.'],
    ['2/5', '9/20', '1/20', '1/4'],
    [
      ['A = {4, 8, 12, 16, 20}, B = {5, 10, 15, 20}. 20 is in both.', 'A = {4, 8, 12, 16, 20}, B = {5, 10, 15, 20}. 20 ada dalam kedua-duanya.'],
      ['5/20 + 4/20 − 1/20.', '5/20 + 4/20 − 1/20.'],
    ],
    ['8/20 = **2/5**. 9/20 counts 20 twice; 1/20 is only P(A ∩ B); 1/4 is P(A).', '8/20 = **2/5**. 9/20 mengira 20 dua kali; 1/20 hanya P(A ∩ B); 1/4 ialah P(A).'],
    { work: [{ expr: 'P(A ∪ B) = 5/20 + 4/20 − 1/20' }, { expr: '= 8/20 = 2/5' }] }),

  q('m4c9_51', '9.3', 'advance', NME,
    ['**Diagram 1** shows the number of pupils in a group of 40 who take Science (S) and Mathematics (M) clubs. A pupil is chosen at random. Find the probability that the pupil takes Science **or** Mathematics.', '**Rajah 1** menunjukkan bilangan murid dalam satu kumpulan 40 orang yang menyertai kelab Sains (S) dan Matematik (M). Seorang murid dipilih secara rawak. Cari kebarangkalian murid itu menyertai Sains **atau** Matematik.'],
    ['4/5', '37/40', '1/8', '1/5'],
    [
      ['Add the three regions inside the circles.', 'Tambah tiga rantau di dalam bulatan.'],
      ['15 + 5 + 12 = 32 out of 40.', '15 + 5 + 12 = 32 daripada 40.'],
    ],
    ['32/40 = **4/5**. 37/40 adds n(S) = 20 and n(M) = 17 and counts the 5 twice; 1/5 is neither.', '32/40 = **4/5**. 37/40 menambah n(S) = 20 dan n(M) = 17 lalu mengira 5 dua kali; 1/5 ialah bukan kedua-duanya.'],
    { figure: CLUB, work: [{ expr: '15 + 5 + 12 = 32' }, { expr: '32/40 = 4/5' }] }),

  q('m4c9_52', '9.3', 'refresh', NME,
    ['Using **Diagram 1**, find the probability that the pupil takes **neither** club.', 'Menggunakan **Rajah 1**, cari kebarangkalian murid itu **tidak menyertai** kedua-dua kelab.'],
    ['1/5', '4/5', '1/8', '8/32'],
    [
      ['"Neither" is the region outside both circles.', '"Tidak kedua-duanya" ialah rantau di luar kedua-dua bulatan.'],
      ['8 out of 40.', '8 daripada 40.'],
    ],
    ['8/40 = **1/5**. 4/5 is "S or M"; 8/32 divides by the wrong total — the whole group is 40.', '8/40 = **1/5**. 4/5 ialah "S atau M"; 8/32 membahagi dengan jumlah yang salah — seluruh kumpulan ialah 40.'],
    { figure: CLUB }),

  q('m4c9_53', '9.3', 'refresh', ME,
    ['A pupil is chosen at random from a school. Which pair of events is **mutually exclusive**?', 'Seorang murid dipilih secara rawak dari sebuah sekolah. Pasangan peristiwa manakah **saling eksklusif**?'],
    [['The pupil is in Form 4; the pupil is in Form 5', 'Murid itu dalam Tingkatan 4; murid itu dalam Tingkatan 5'], ['The pupil wears glasses; the pupil is a girl', 'Murid itu berkaca mata; murid itu perempuan'], ['The pupil likes football; the pupil likes badminton', 'Murid itu suka bola sepak; murid itu suka badminton'], ['The pupil is in Form 4; the pupil walks to school', 'Murid itu dalam Tingkatan 4; murid itu berjalan kaki ke sekolah']],
    [
      ['Can both be true for one pupil?', 'Bolehkah kedua-duanya benar bagi seorang murid?'],
      ['A pupil can be in only one form.', 'Seorang murid hanya boleh berada dalam satu tingkatan.'],
    ],
    ['No pupil is in **Form 4 and Form 5** at once, so those are mutually exclusive. A girl can wear glasses, and a pupil can like both sports.', 'Tiada murid berada dalam **Tingkatan 4 dan Tingkatan 5** serentak, maka saling eksklusif. Murid perempuan boleh berkaca mata, dan murid boleh suka kedua-dua sukan.']),

  q('m4c9_54', '9.3', 'refresh', ME,
    ['Event A and its complement A\' are always …', 'Peristiwa A dan pelengkapnya A\' sentiasa …'],
    [['mutually exclusive', 'saling eksklusif'], ['independent', 'tak bersandar'], ['equally likely', 'sama kemungkinan'], ['impossible', 'mustahil']],
    [
      ['A\' is "A does not happen".', 'A\' ialah "A tidak berlaku".'],
      ['Can A happen and not happen at the same time?', 'Bolehkah A berlaku dan tidak berlaku serentak?'],
    ],
    ['A and A\' cannot both happen, so they are **mutually exclusive**, and P(A) + P(A\') = 1. They are equally likely only when P(A) = 0.5.', 'A dan A\' tidak boleh berlaku bersama, maka **saling eksklusif**, dan P(A) + P(A\') = 1. Mereka sama kemungkinan hanya apabila P(A) = 0.5.']),

  q('m4c9_55', '9.3', 'advance', NME,
    ['**Diagram 1** shows ξ = {1, 2, …, 10}, A = {prime numbers} and B = {odd numbers}. A number is chosen at random. Find `P(A ∪ B)`.', '**Rajah 1** menunjukkan ξ = {1, 2, …, 10}, A = {nombor perdana} dan B = {nombor ganjil}. Satu nombor dipilih secara rawak. Cari `P(A ∪ B)`.'],
    ['3/5', '9/10', '3/10', '2/5'],
    [
      ['Count the numbers inside either circle.', 'Kira nombor di dalam mana-mana bulatan.'],
      ['2, 3, 5, 7, 1, 9: six numbers.', '2, 3, 5, 7, 1, 9: enam nombor.'],
    ],
    ['6/10 = **3/5**. 9/10 adds n(A) = 4 and n(B) = 5 and counts 3, 5, 7 twice; 3/10 is P(A ∩ B).', '6/10 = **3/5**. 9/10 menambah n(A) = 4 dan n(B) = 5 lalu mengira 3, 5, 7 dua kali; 3/10 ialah P(A ∩ B).'],
    { figure: V('two', { items: { a: ['2'], ab: ['3', '5', '7'], b: ['1', '9'], o: ['4', '6', '8', '10'] } }) }),

  q('m4c9_56', '9.3', 'advance', ME,
    ['A and B are mutually exclusive. `P(A) = 1/3` and `P(A ∪ B) = 3/4`. Find `P(B)`.', 'A dan B saling eksklusif. `P(A) = 1/3` dan `P(A ∪ B) = 3/4`. Cari `P(B)`.'],
    ['5/12', '1/4', '13/12', '1/2'],
    [
      ['Mutually exclusive: P(A ∪ B) = P(A) + P(B).', 'Saling eksklusif: P(A ∪ B) = P(A) + P(B).'],
      ['P(B) = 3/4 − 1/3.', 'P(B) = 3/4 − 1/3.'],
    ],
    ['9/12 − 4/12 = **5/12**. 13/12 adds instead of subtracting (and is more than 1); 1/4 is 1 − 3/4.', '9/12 − 4/12 = **5/12**. 13/12 menambah dan bukan menolak (dan lebih daripada 1); 1/4 ialah 1 − 3/4.'],
    { work: [{ expr: 'P(B) = 3/4 − 1/3' }, { expr: '= 9/12 − 4/12 = 5/12' }] }),

  q('m4c9_57', '9.3', 'refresh', ME,
    ['A spinner lands on red with probability 0.2, on blue with probability 0.35, and otherwise on green. Find the probability that it lands on **red or green**.', 'Sebuah pemutar berhenti pada merah dengan kebarangkalian 0.2, pada biru dengan kebarangkalian 0.35, dan selainnya pada hijau. Cari kebarangkalian ia berhenti pada **merah atau hijau**.'],
    ['0.65', '0.45', '0.55', '0.09'],
    [
      ['P(green) = 1 − 0.2 − 0.35 = 0.45.', 'P(hijau) = 1 − 0.2 − 0.35 = 0.45.'],
      ['Red and green cannot happen together: add.', 'Merah dan hijau tidak boleh berlaku serentak: tambah.'],
    ],
    ['0.2 + 0.45 = **0.65** (or 1 − 0.35). 0.45 is green alone; 0.55 is red or blue.', '0.2 + 0.45 = **0.65** (atau 1 − 0.35). 0.45 hanya hijau; 0.55 ialah merah atau biru.']),

  q('m4c9_58', '9.3', 'advance', NME,
    ['`P(A) = 0.7` and `P(B) = 0.5`. Which statement is true?', '`P(A) = 0.7` dan `P(B) = 0.5`. Pernyataan manakah yang benar?'],
    [['A and B cannot be mutually exclusive.', 'A dan B tidak mungkin saling eksklusif.'], ['A and B must be mutually exclusive.', 'A dan B mesti saling eksklusif.'], ['P(A ∪ B) = 1.2', 'P(A ∪ B) = 1.2'], ['P(A ∩ B) = 0', 'P(A ∩ B) = 0']],
    [
      ['If they were mutually exclusive, P(A ∪ B) = 0.7 + 0.5.', 'Jika saling eksklusif, P(A ∪ B) = 0.7 + 0.5.'],
      ['Can a probability be 1.2?', 'Bolehkah kebarangkalian bernilai 1.2?'],
    ],
    ['0.7 + 0.5 = 1.2 > 1, which is impossible, so A and B **cannot be mutually exclusive**: P(A ∩ B) is at least 0.2.', '0.7 + 0.5 = 1.2 > 1, yang mustahil, maka A dan B **tidak mungkin saling eksklusif**: P(A ∩ B) sekurang-kurangnya 0.2.']),

  q('m4c9_59', '9.3', 'refresh', ME,
    ['A fair dice is rolled. A = {number less than 3}, B = {number greater than 4}. Find `P(A ∪ B)`.', 'Sebiji dadu adil dilempar. A = {nombor kurang daripada 3}, B = {nombor lebih besar daripada 4}. Cari `P(A ∪ B)`.'],
    ['2/3', '1/3', '1/9', '5/6'],
    [
      ['A = {1, 2}, B = {5, 6}: no overlap.', 'A = {1, 2}, B = {5, 6}: tiada pertindihan.'],
      ['2/6 + 2/6.', '2/6 + 2/6.'],
    ],
    ['4/6 = **2/3**. 1/3 is only one of the events; 1/9 multiplies.', '4/6 = **2/3**. 1/3 hanya salah satu peristiwa; 1/9 mendarab.']),

  /* ===================== 9.4 Application ===================== */
  q('m4c9_60', '9.4', 'refresh', APP,
    ['The probability that Mira passes Mathematics is 0.7 and Science is 0.8, independently. Find the probability that she passes **both**.', 'Kebarangkalian Mira lulus Matematik ialah 0.7 dan Sains ialah 0.8, secara tak bersandar. Cari kebarangkalian dia lulus **kedua-duanya**.'],
    ['0.56', '1.5', '0.75', '0.06'],
    [
      ['"Both" with independent events: multiply.', '"Kedua-duanya" bagi peristiwa tak bersandar: darab.'],
      ['0.7 × 0.8.', '0.7 × 0.8.'],
    ],
    ['0.7 × 0.8 = **0.56**. 1.5 adds (impossible, > 1); 0.06 is failing both.', '0.7 × 0.8 = **0.56**. 1.5 menambah (mustahil, > 1); 0.06 ialah gagal kedua-duanya.']),

  q('m4c9_61', '9.4', 'advance', APP,
    ['Using the same probabilities (Mathematics 0.7, Science 0.8), find the probability that Mira **fails both** subjects.', 'Menggunakan kebarangkalian yang sama (Matematik 0.7, Sains 0.8), cari kebarangkalian Mira **gagal kedua-dua** subjek.'],
    ['0.06', '0.44', '0.5', '0.56'],
    [
      ['P(fail Maths) = 0.3, P(fail Science) = 0.2.', 'P(gagal Matematik) = 0.3, P(gagal Sains) = 0.2.'],
      ['0.3 × 0.2.', '0.3 × 0.2.'],
    ],
    ['0.3 × 0.2 = **0.06**. 0.44 is 1 − 0.56, which is "not both passed" and includes passing one; 0.5 adds.', '0.3 × 0.2 = **0.06**. 0.44 ialah 1 − 0.56, iaitu "bukan lulus kedua-duanya" yang termasuk lulus satu; 0.5 menambah.'],
    { work: [{ expr: '(1 − 0.7) × (1 − 0.8)' }, { expr: '= 0.3 × 0.2 = 0.06' }] }),

  q('m4c9_62', '9.4', 'advance', APP,
    ['**Diagram 1** shows the tree diagram for Mira passing (P) or failing (F) Mathematics, then Science. Find the probability that she passes **at least one** subject.', '**Rajah 1** menunjukkan gambar rajah pokok bagi Mira lulus (L) atau gagal (G) Matematik, kemudian Sains. Cari kebarangkalian dia lulus **sekurang-kurangnya satu** subjek.'],
    ['0.94', '0.56', '0.38', '0.06'],
    [
      ['"At least one" = 1 − P(none).', '"Sekurang-kurangnya satu" = 1 − P(tiada).'],
      ['P(fails both) = 0.3 × 0.2 = 0.06.', 'P(gagal kedua-duanya) = 0.3 × 0.2 = 0.06.'],
    ],
    ['1 − 0.06 = **0.94**. 0.56 is both; 0.38 is exactly one (0.7 × 0.2 + 0.3 × 0.8).', '1 − 0.06 = **0.94**. 0.56 ialah kedua-duanya; 0.38 ialah tepat satu (0.7 × 0.2 + 0.3 × 0.8).'],
    { figure: tree([[PASS, '0.7', [[PASS, '0.8'], [FAIL, '0.2']]], [FAIL, '0.3', [[PASS, '0.8'], [FAIL, '0.2']]]]), work: [{ expr: L('P(fails both) = 0.3 × 0.2 = 0.06', 'P(gagal kedua-duanya) = 0.3 × 0.2 = 0.06') }, { expr: '1 − 0.06 = 0.94' }] }),

  q('m4c9_63', '9.4', 'advance', APP,
    ['A box has 5 red (R) and 3 white (W) balls. Two balls are taken **without replacement**. **Diagram 1** shows the tree diagram. Find the probability that the balls are of **different colours**.', 'Sebuah kotak mengandungi 5 bola merah (M) dan 3 bola putih (P). Dua bola diambil **tanpa pengembalian**. **Rajah 1** menunjukkan gambar rajah pokok. Cari kebarangkalian bola-bola itu **berlainan warna**.'],
    ['15/28', '15/56', '15/32', '13/28'],
    [
      ['Paths R then W and W then R.', 'Laluan M kemudian P dan P kemudian M.'],
      ['5/8 × 3/7 + 3/8 × 5/7.', '5/8 × 3/7 + 3/8 × 5/7.'],
    ],
    ['15/56 + 15/56 = 30/56 = **15/28**. 15/56 counts one path only; 15/32 uses 5/8 × 3/8 × 2 (with replacement); 13/28 is the same colour.', '15/56 + 15/56 = 30/56 = **15/28**. 15/56 hanya mengira satu laluan; 15/32 menggunakan 5/8 × 3/8 × 2 (dengan pengembalian); 13/28 ialah sama warna.'],
    { figure: tree([[L('R', 'M'), '5/8', [[L('R', 'M'), '4/7'], [L('W', 'P'), '3/7']]], [L('W', 'P'), '3/8', [[L('R', 'M'), '5/7'], [L('W', 'P'), '2/7']]]]), work: [{ expr: '5/8 × 3/7 = 15/56' }, { expr: '3/8 × 5/7 = 15/56' }, { expr: '30/56 = 15/28' }] }),

  q('m4c9_64', '9.4', 'refresh', APP,
    ['A car passes two traffic lights. The probability that each light is green is 0.4, independently. Find the probability that **neither** light is green.', 'Sebuah kereta melalui dua lampu isyarat. Kebarangkalian setiap lampu berwarna hijau ialah 0.4, secara tak bersandar. Cari kebarangkalian **kedua-dua** lampu tidak hijau.'],
    ['0.36', '0.16', '0.6', '0.84'],
    [
      ['P(not green) = 1 − 0.4 = 0.6 for each light.', 'P(tidak hijau) = 1 − 0.4 = 0.6 bagi setiap lampu.'],
      ['0.6 × 0.6.', '0.6 × 0.6.'],
    ],
    ['0.6 × 0.6 = **0.36**. 0.16 is both green; 0.84 is at least one green.', '0.6 × 0.6 = **0.36**. 0.16 ialah kedua-duanya hijau; 0.84 ialah sekurang-kurangnya satu hijau.']),

  q('m4c9_65', '9.4', 'advance', APP,
    ['In a game, a spinner numbered 1 to 4 is spun and a coin is tossed. **Table 1** shows the sample space. A player wins with an **even number and a head** (H). Find the probability of winning.', 'Dalam satu permainan, pemutar bernombor 1 hingga 4 diputar dan sebiji syiling dilambung. **Jadual 1** menunjukkan ruang sampel. Pemain menang dengan **nombor genap dan gambar** (H). Cari kebarangkalian menang.'],
    ['1/4', '1/2', '1/8', '3/4'],
    [
      ['Winning outcomes: (2, H) and (4, H).', 'Kesudahan menang: (2, H) dan (4, H).'],
      ['2 out of 8 outcomes.', '2 daripada 8 kesudahan.'],
    ],
    ['2/8 = **1/4** (also 1/2 × 1/2). 1/2 is only the even number; 1/8 counts one winning outcome.', '2/8 = **1/4** (juga 1/2 × 1/2). 1/2 hanya nombor genap; 1/8 mengira satu kesudahan menang.'],
    { figure: grid(['1', '2', '3', '4'], ['H', 'T'], TABLE1) }),

  q('m4c9_66', '9.4', 'refresh', APP,
    ['Two fair dice are rolled. Using **Table 1**, find the probability that the sum is **8**.', 'Dua biji dadu adil dilempar. Menggunakan **Jadual 1**, cari kebarangkalian hasil tambah ialah **8**.'],
    ['5/36', '1/6', '1/9', '2/9'],
    [
      ['Count the 8s in the table.', 'Kira bilangan 8 dalam jadual.'],
      ['(2, 6), (3, 5), (4, 4), (5, 3), (6, 2).', '(2, 6), (3, 5), (4, 4), (5, 3), (6, 2).'],
    ],
    ['5 out of 36: **5/36**. 1/6 (6/36) is for a sum of 7; 1/9 (4/36) is for a sum of 5 or 9.', '5 daripada 36: **5/36**. 1/6 (6/36) bagi hasil tambah 7; 1/9 (4/36) bagi hasil tambah 5 atau 9.'],
    { figure: sums(TABLE1) }),

  q('m4c9_67', '9.4', 'advance', APP,
    ['Machine X makes a faulty part with probability 0.05 and machine Y with probability 0.02, independently. One part from each machine is checked. Find the probability that **at least one** part is faulty.', 'Mesin X menghasilkan alat rosak dengan kebarangkalian 0.05 dan mesin Y dengan kebarangkalian 0.02, secara tak bersandar. Satu alat daripada setiap mesin diperiksa. Cari kebarangkalian **sekurang-kurangnya satu** alat rosak.'],
    ['0.069', '0.07', '0.001', '0.931'],
    [
      ['1 − P(neither faulty).', '1 − P(tiada yang rosak).'],
      ['P(neither) = 0.95 × 0.98 = 0.931.', 'P(tiada) = 0.95 × 0.98 = 0.931.'],
    ],
    ['1 − 0.931 = **0.069**. 0.07 adds and counts "both faulty" twice; 0.931 is "neither faulty".', '1 − 0.931 = **0.069**. 0.07 menambah dan mengira "kedua-duanya rosak" dua kali; 0.931 ialah "tiada yang rosak".'],
    { work: [{ expr: '0.95 × 0.98 = 0.931' }, { expr: '1 − 0.931 = 0.069' }] }),

  q('m4c9_68', '9.4', 'advance', APP,
    ['A player scores (S) a penalty with probability 0.8 and misses (M) otherwise, independently for each kick. **Diagram 1** shows the tree diagram for two kicks. Find the probability of **exactly one** goal.', 'Seorang pemain menjaringkan (J) sepakan penalti dengan kebarangkalian 0.8 dan terlepas (T) jika tidak, secara tak bersandar bagi setiap sepakan. **Rajah 1** menunjukkan gambar rajah pokok bagi dua sepakan. Cari kebarangkalian **tepat satu** gol.'],
    ['0.32', '0.16', '0.64', '0.96'],
    [
      ['Exactly one: (S, M) or (M, S).', 'Tepat satu: (J, T) atau (T, J).'],
      ['0.8 × 0.2 + 0.2 × 0.8.', '0.8 × 0.2 + 0.2 × 0.8.'],
    ],
    ['0.16 + 0.16 = **0.32**. 0.16 is only one of the two paths; 0.64 is two goals; 0.96 is at least one goal.', '0.16 + 0.16 = **0.32**. 0.16 hanya satu daripada dua laluan; 0.64 ialah dua gol; 0.96 ialah sekurang-kurangnya satu gol.'],
    { figure: tree([[GOAL, '0.8', [[GOAL, '0.8'], [MISS, '0.2']]], [MISS, '0.2', [[GOAL, '0.8'], [MISS, '0.2']]]]), work: [{ expr: '0.8 × 0.2 = 0.16' }, { expr: '0.2 × 0.8 = 0.16' }, { expr: '0.16 + 0.16 = 0.32' }] }),

  q('m4c9_69', '9.4', 'advance', APP,
    ['**Diagram 1** shows how many of 50 people like durian (D) and rambutan (R). A person is chosen at random. Find the probability that the person likes **exactly one** of the fruits.', '**Rajah 1** menunjukkan bilangan daripada 50 orang yang suka durian (D) dan rambutan (R). Seorang dipilih secara rawak. Cari kebarangkalian orang itu suka **tepat satu** daripada buah itu.'],
    ['16/25', '22/25', '6/25', '3/25'],
    [
      ['Exactly one: D only or R only.', 'Tepat satu: D sahaja atau R sahaja.'],
      ['18 + 14 = 32 out of 50.', '18 + 14 = 32 daripada 50.'],
    ],
    ['32/50 = **16/25**. 22/25 (44/50) also counts the 12 who like both; 6/25 is "both".', '32/50 = **16/25**. 22/25 (44/50) turut mengira 12 orang yang suka kedua-duanya; 6/25 ialah "kedua-duanya".'],
    { figure: V('two', { names: ['D', 'R'], items: { a: ['18'], ab: ['12'], b: ['14'], o: ['6'] } }) }),

  q('m4c9_70', '9.4', 'refresh', APP,
    ['**Table 1** shows 40 pupils by gender and whether they wear glasses. A pupil is chosen at random. Find the probability that the pupil is a **girl who wears glasses**.', '**Jadual 1** menunjukkan 40 murid mengikut jantina dan sama ada mereka berkaca mata. Seorang murid dipilih secara rawak. Cari kebarangkalian murid itu **perempuan yang berkaca mata**.'],
    ['1/10', '1/4', '1/2', '1/5'],
    [
      ['Find the cell for girls with glasses.', 'Cari sel bagi perempuan berkaca mata.'],
      ['4 out of all 40 pupils.', '4 daripada 40 murid.'],
    ],
    ['4/40 = **1/10**. 1/4 is glasses wearers (10/40); 1/5 (4/20) divides by the girls only.', '4/40 = **1/10**. 1/4 ialah pemakai kaca mata (10/40); 1/5 (4/20) hanya membahagi dengan murid perempuan.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', L('Glasses', 'Berkaca mata'), L('No glasses', 'Tidak berkaca mata')], rows: [[L('Boys', 'Lelaki'), '6', '14'], [L('Girls', 'Perempuan'), '4', '16']] } }),

  q('m4c9_71', '9.4', 'refresh', APP,
    ['A code is one digit from 0 to 9 followed by one letter from {X, Y, Z}. A code is chosen at random. Find the probability that it is **7Y**.', 'Satu kod terdiri daripada satu digit dari 0 hingga 9 diikuti satu huruf daripada {X, Y, Z}. Satu kod dipilih secara rawak. Cari kebarangkalian kod itu ialah **7Y**.'],
    ['1/30', '1/13', '1/10', '1/3'],
    [
      ['n(S) = 10 × 3 = 30.', 'n(S) = 10 × 3 = 30.'],
      ['Only one outcome is 7Y.', 'Hanya satu kesudahan ialah 7Y.'],
    ],
    ['1/10 × 1/3 = **1/30**. 1/13 uses 10 + 3 outcomes; 1/10 forgets the letter.', '1/10 × 1/3 = **1/30**. 1/13 menggunakan 10 + 3 kesudahan; 1/10 terlupa huruf.']),

  q('m4c9_72', '9.4', 'refresh', APP,
    ['The probability of rain on each of 3 days is 0.5, independently. Find the probability that it does **not** rain on any of the 3 days.', 'Kebarangkalian hujan pada setiap 3 hari ialah 0.5, secara tak bersandar. Cari kebarangkalian **tidak** hujan pada mana-mana 3 hari itu.'],
    ['0.125', '0.5', '1.5', '0.25'],
    [
      ['P(no rain) = 0.5 each day.', 'P(tidak hujan) = 0.5 setiap hari.'],
      ['0.5 × 0.5 × 0.5.', '0.5 × 0.5 × 0.5.'],
    ],
    ['0.5³ = **0.125**. 0.25 covers only 2 days; 1.5 adds.', '0.5³ = **0.125**. 0.25 hanya 2 hari; 1.5 menambah.']),

  q('m4c9_73', '9.4', 'advance', APP,
    ['The probability that a bus is late on any day is 0.1, independently. Find the probability that it is late on **Monday but not Tuesday**.', 'Kebarangkalian sebuah bas lewat pada sebarang hari ialah 0.1, secara tak bersandar. Cari kebarangkalian bas itu lewat pada **hari Isnin tetapi tidak pada hari Selasa**.'],
    ['0.09', '0.18', '0.01', '0.9'],
    [
      ['Late Monday: 0.1. Not late Tuesday: 0.9.', 'Lewat Isnin: 0.1. Tidak lewat Selasa: 0.9.'],
      ['0.1 × 0.9.', '0.1 × 0.9.'],
    ],
    ['0.1 × 0.9 = **0.09**. 0.18 is late on exactly one of the days (either order); 0.01 is late on both.', '0.1 × 0.9 = **0.09**. 0.18 ialah lewat tepat satu hari (mana-mana tertib); 0.01 ialah lewat kedua-dua hari.']),

  q('m4c9_74', '9.4', 'advance', APP,
    ['Two pupils are chosen at random, one after another, from 3 boys and 2 girls to be class leaders. Find the probability that **both** are girls.', 'Dua murid dipilih secara rawak, satu demi satu, daripada 3 lelaki dan 2 perempuan untuk menjadi ketua kelas. Cari kebarangkalian **kedua-duanya** perempuan.'],
    ['1/10', '4/25', '2/5', '3/10'],
    [
      ['The same pupil cannot be chosen twice: without replacement.', 'Murid yang sama tidak boleh dipilih dua kali: tanpa pengembalian.'],
      ['2/5 × 1/4.', '2/5 × 1/4.'],
    ],
    ['2/5 × 1/4 = 2/20 = **1/10**. 4/25 (2/5 × 2/5) wrongly allows the same girl twice; 3/10 is both boys.', '2/5 × 1/4 = 2/20 = **1/10**. 4/25 (2/5 × 2/5) tersilap membenarkan perempuan yang sama dua kali; 3/10 ialah kedua-duanya lelaki.'],
    { work: [{ expr: '2/5 × 1/4' }, { expr: '= 2/20 = 1/10' }] }),
])

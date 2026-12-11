import { L } from './dsl.js'
import { mq } from './mtq.js'
import { tree, grid, sums, TABLE1 } from './mt4c9Fig.js'

/* ================================================================
   KSSM MATEMATIK T4 · BAB 9: PROBABILITY OF COMBINED EVENTS · subtopic practice (A)
   15 per subtopic, never in an objective set:
   9.1 Combined events (m4c9_15 – 29) · 9.2 Dependent and independent events (m4c9_30 – 44)
   ================================================================ */

const q = mq('f4.prob')
const CE = ['9.1 Combined Events', '9.1 Peristiwa Bergabung']
const SS = ['9.1 Sample Space', '9.1 Ruang Sampel']
const IND = ['9.2 Independent Events', '9.2 Peristiwa Tak Bersandar']
const DEP = ['9.2 Dependent Events', '9.2 Peristiwa Bersandar']

const R = L('R', 'M'), G = L('G', 'H')
const RAIN = L('R', 'H'), DRY = L('N', 'T')

export const MT4C9_PRACTICE_A = Object.fromEntries([
  /* ===================== 9.1 Combined events ===================== */
  q('m4c9_15', '9.1', 'refresh', CE,
    ['What is a **combined event**?', 'Apakah **peristiwa bergabung**?'],
    [['An event from two or more events happening together or one after another', 'Peristiwa daripada dua atau lebih peristiwa yang berlaku serentak atau berturutan'], ['An event that can never happen', 'Peristiwa yang tidak mungkin berlaku'], ['An event with only one outcome', 'Peristiwa dengan satu kesudahan sahaja'], ['An event whose probability is 1', 'Peristiwa yang kebarangkaliannya 1']],
    [
      ['"Combined" means joined from more than one event.', '"Bergabung" bermaksud digabungkan daripada lebih daripada satu peristiwa.'],
      ['Example: tossing a coin and rolling a dice.', 'Contoh: melambung syiling dan melempar dadu.'],
    ],
    ['A combined event comes from **two or more events** happening together or one after another, such as a coin and a dice. An impossible event has probability 0; a sure event has probability 1.', 'Peristiwa bergabung terhasil daripada **dua atau lebih peristiwa** yang berlaku serentak atau berturutan, seperti syiling dan dadu. Peristiwa mustahil berkebarangkalian 0; peristiwa pasti berkebarangkalian 1.']),

  q('m4c9_16', '9.1', 'refresh', SS,
    ['A pupil picks one card from {1, 2} and one letter from {X, Y, Z}. How many outcomes are there?', 'Seorang murid memilih satu kad daripada {1, 2} dan satu huruf daripada {X, Y, Z}. Berapakah bilangan kesudahan?'],
    ['6', '5', '3', '9'],
    [
      ['Every card can go with every letter.', 'Setiap kad boleh berpasangan dengan setiap huruf.'],
      ['2 × 3.', '2 × 3.'],
    ],
    ['2 × 3 = **6**: (1, X), (1, Y), (1, Z), (2, X), (2, Y), (2, Z). 5 adds instead of multiplying.', '2 × 3 = **6**: (1, X), (1, Y), (1, Z), (2, X), (2, Y), (2, Z). 5 menambah dan bukan mendarab.']),

  q('m4c9_17', '9.1', 'refresh', SS,
    ['**Table 1** shows the sample space when a dice is rolled and a spinner with colours R and G is spun. Which outcome is **not** in the sample space?', '**Jadual 1** menunjukkan ruang sampel apabila sebiji dadu dilempar dan sebuah pemutar berwarna R dan G diputar. Kesudahan manakah **tidak** berada dalam ruang sampel?'],
    ['(7, R)', '(6, G)', '(1, R)', '(4, G)'],
    [
      ['A dice shows 1 to 6 only.', 'Dadu hanya menunjukkan 1 hingga 6.'],
      ['Look for a number that cannot appear.', 'Cari nombor yang tidak boleh muncul.'],
    ],
    ['A dice has no 7, so **(7, R)** is impossible. Every pair from 1–6 with R or G is in the table.', 'Dadu tiada 7, maka **(7, R)** mustahil. Setiap pasangan 1–6 dengan R atau G ada dalam jadual.'],
    { figure: grid(['1', '2', '3', '4', '5', '6'], ['R', 'G'], TABLE1) }),

  q('m4c9_18', '9.1', 'advance', SS,
    ['**Diagram 1** is a tree diagram for choosing a drink (C = coffee, T = tea) and then a food (N = noodles, R = rice, B = bread). How many outcomes are there?', '**Rajah 1** ialah gambar rajah pokok bagi memilih minuman (C = kopi, T = teh) kemudian makanan (N = mi, R = nasi, B = roti). Berapakah bilangan kesudahan?'],
    ['6', '5', '3', '8'],
    [
      ['Count the branch ends on the right.', 'Kira hujung cabang di sebelah kanan.'],
      ['2 drinks × 3 foods.', '2 minuman × 3 makanan.'],
    ],
    ['There are **6** branch ends: CN, CR, CB, TN, TR, TB. 5 adds 2 + 3; 3 counts only the foods.', 'Terdapat **6** hujung cabang: CN, CR, CB, TN, TR, TB. 5 ialah 2 + 3; 3 hanya mengira makanan.'],
    { figure: tree([['C', null, [['N'], ['R'], ['B']]], ['T', null, [['N'], ['R'], ['B']]]]) }),

  q('m4c9_19', '9.1', 'refresh', CE,
    ['Two coins are tossed. List the outcomes of the event "**at least one head**" (H = head, T = tail).', 'Dua syiling dilambung. Senaraikan kesudahan bagi peristiwa "**sekurang-kurangnya satu gambar**" (G = gambar, A = angka).'],
    [['{HH, HT, TH}', '{GG, GA, AG}'], ['{HT, TH}', '{GA, AG}'], ['{HH}', '{GG}'], ['{HH, HT, TH, TT}', '{GG, GA, AG, AA}']],
    [
      ['"At least one" means one or more.', '"Sekurang-kurangnya satu" bermaksud satu atau lebih.'],
      ['Only TT has no head.', 'Hanya AA tiada gambar.'],
    ],
    ['Every outcome except TT has a head: **{HH, HT, TH}**. {HT, TH} is "exactly one head"; the four-outcome list is the whole sample space.', 'Setiap kesudahan kecuali AA mempunyai gambar: **{GG, GA, AG}**. {GA, AG} ialah "tepat satu gambar"; senarai empat kesudahan ialah seluruh ruang sampel.']),

  q('m4c9_20', '9.1', 'advance', CE,
    ['Using **Table 1**, the sums for two dice, how many outcomes give an **even** sum?', 'Menggunakan **Jadual 1**, hasil tambah bagi dua dadu, berapakah bilangan kesudahan yang memberi hasil tambah **genap**?'],
    ['18', '6', '12', '24'],
    [
      ['Even sums are 2, 4, 6, 8, 10, 12.', 'Hasil tambah genap ialah 2, 4, 6, 8, 10, 12.'],
      ['Count them row by row: each row has 3 even sums.', 'Kira baris demi baris: setiap baris ada 3 hasil tambah genap.'],
    ],
    ['6 rows × 3 = **18** outcomes (half of 36). 6 counts the different even sums, not the outcomes.', '6 baris × 3 = **18** kesudahan (separuh daripada 36). 6 mengira hasil tambah genap yang berbeza, bukan kesudahan.'],
    { figure: sums(TABLE1) }),

  q('m4c9_21', '9.1', 'refresh', CE,
    ['Two dice are rolled. How many outcomes show the **same number** on both dice?', 'Dua biji dadu dilempar. Berapakah bilangan kesudahan yang menunjukkan **nombor yang sama** pada kedua-dua dadu?'],
    ['6', '1', '12', '36'],
    [
      ['List them: (1, 1), (2, 2), …', 'Senaraikan: (1, 1), (2, 2), …'],
      ['One for each number on a dice.', 'Satu bagi setiap nombor pada dadu.'],
    ],
    ['(1, 1) to (6, 6): **6** outcomes. 36 is the whole sample space.', '(1, 1) hingga (6, 6): **6** kesudahan. 36 ialah seluruh ruang sampel.']),

  q('m4c9_22', '9.1', 'refresh', SS,
    ['A coin is tossed **three** times. How many outcomes are in the sample space?', 'Sebiji syiling dilambung **tiga** kali. Berapakah bilangan kesudahan dalam ruang sampel?'],
    ['8', '6', '3', '9'],
    [
      ['Each toss has 2 outcomes.', 'Setiap lambungan ada 2 kesudahan.'],
      ['2 × 2 × 2.', '2 × 2 × 2.'],
    ],
    ['2 × 2 × 2 = **8** (HHH to TTT). 6 is 2 × 3; 9 is 3².', '2 × 2 × 2 = **8** (GGG hingga AAA). 6 ialah 2 × 3; 9 ialah 3².']),

  q('m4c9_23', '9.1', 'advance', CE,
    ['**Table 1** shows the sample space for spinning a spinner numbered 1 to 4 and tossing a coin. List the outcomes where the number is **greater than 2** and the coin shows a **head** (H).', '**Jadual 1** menunjukkan ruang sampel bagi memutar pemutar bernombor 1 hingga 4 dan melambung syiling. Senaraikan kesudahan apabila nombor **lebih besar daripada 2** dan syiling menunjukkan **gambar** (H).'],
    ['{(3, H), (4, H)}', '{(2, H), (3, H), (4, H)}', '{(3, H), (3, T), (4, H), (4, T)}', '{(4, H)}'],
    [
      ['Greater than 2 means 3 or 4.', 'Lebih besar daripada 2 bermaksud 3 atau 4.'],
      ['Keep only the H column.', 'Kekalkan lajur H sahaja.'],
    ],
    ['**{(3, H), (4, H)}**. 2 is not greater than 2; the four-outcome list ignores the coin.', '**{(3, H), (4, H)}**. 2 tidak lebih besar daripada 2; senarai empat kesudahan mengabaikan syiling.'],
    { figure: grid(['1', '2', '3', '4'], ['H', 'T'], TABLE1) }),

  q('m4c9_24', '9.1', 'advance', SS,
    ['A dice is rolled and a spinner with **5** equal sectors is spun. Make a conjecture: how many outcomes are there?', 'Sebiji dadu dilempar dan sebuah pemutar dengan **5** sektor sama besar diputar. Buat konjektur: berapakah bilangan kesudahan?'],
    ['30', '11', '25', '36'],
    [
      ['Number of outcomes = (outcomes of first) × (outcomes of second).', 'Bilangan kesudahan = (kesudahan pertama) × (kesudahan kedua).'],
      ['6 × 5.', '6 × 5.'],
    ],
    ['6 × 5 = **30**. 11 adds; 25 and 36 square only one of them.', '6 × 5 = **30**. 11 menambah; 25 dan 36 hanya mengkuasaduakan salah satu.']),

  q('m4c9_25', '9.1', 'refresh', CE,
    ['**Diagram 1** is a tree diagram for spinning a spinner with 1 and 2, then a spinner with X, Y and Z. List the outcomes where the first spinner shows **2**.', '**Rajah 1** ialah gambar rajah pokok bagi memutar pemutar dengan 1 dan 2, kemudian pemutar dengan X, Y dan Z. Senaraikan kesudahan apabila pemutar pertama menunjukkan **2**.'],
    ['{(2, X), (2, Y), (2, Z)}', '{(1, X), (1, Y), (1, Z)}', '{(2, X)}', '{(1, Y), (2, Y)}'],
    [
      ['Follow the branch labelled 2.', 'Ikut cabang berlabel 2.'],
      ['It splits into X, Y and Z.', 'Ia bercabang kepada X, Y dan Z.'],
    ],
    ['The 2 branch gives **{(2, X), (2, Y), (2, Z)}**. The 1 branch gives the (1, …) outcomes.', 'Cabang 2 memberi **{(2, X), (2, Y), (2, Z)}**. Cabang 1 memberi kesudahan (1, …).'],
    { figure: tree([['1', null, [['X'], ['Y'], ['Z']]], ['2', null, [['X'], ['Y'], ['Z']]]]) }),

  q('m4c9_26', '9.1', 'advance', CE,
    ['Two dice are rolled. How many outcomes give a **product of 6**?', 'Dua biji dadu dilempar. Berapakah bilangan kesudahan yang memberi **hasil darab 6**?'],
    ['4', '2', '3', '6'],
    [
      ['6 = 1 × 6 = 2 × 3.', '6 = 1 × 6 = 2 × 3.'],
      ['Each pair can come in either order.', 'Setiap pasangan boleh dalam mana-mana tertib.'],
    ],
    ['(1, 6), (6, 1), (2, 3), (3, 2): **4** outcomes. 2 forgets that the order matters.', '(1, 6), (6, 1), (2, 3), (3, 2): **4** kesudahan. 2 terlupa bahawa tertib penting.']),

  q('m4c9_27', '9.1', 'advance', SS,
    ['Two cards are drawn one after another **without replacement** from three cards numbered 1, 2 and 3. How many outcomes are there?', 'Dua kad dicabut satu demi satu **tanpa pengembalian** daripada tiga kad bernombor 1, 2 dan 3. Berapakah bilangan kesudahan?'],
    ['6', '9', '3', '5'],
    [
      ['First card: 3 choices. Second card: only 2 left.', 'Kad pertama: 3 pilihan. Kad kedua: tinggal 2 sahaja.'],
      ['3 × 2.', '3 × 2.'],
    ],
    ['3 × 2 = **6**: (1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2). 9 would allow (1, 1), which needs replacement.', '3 × 2 = **6**: (1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2). 9 membenarkan (1, 1), yang memerlukan pengembalian.']),

  q('m4c9_28', '9.1', 'refresh', SS,
    ['Two cards are drawn from cards numbered 1, 2 and 3. Which outcome is possible **only if** the first card is put back?', 'Dua kad dicabut daripada kad bernombor 1, 2 dan 3. Kesudahan manakah hanya mungkin **jika** kad pertama dimasukkan semula?'],
    ['(2, 2)', '(1, 2)', '(3, 1)', '(2, 3)'],
    [
      ['Without replacement, the first card is no longer there.', 'Tanpa pengembalian, kad pertama tiada lagi.'],
      ['Which outcome uses the same card twice?', 'Kesudahan manakah menggunakan kad yang sama dua kali?'],
    ],
    ['**(2, 2)** needs card 2 twice, which can only happen if it is replaced. The other outcomes use two different cards.', '**(2, 2)** memerlukan kad 2 dua kali, yang hanya boleh berlaku jika ia dimasukkan semula. Kesudahan lain menggunakan dua kad berbeza.']),

  q('m4c9_29', '9.1', 'refresh', CE,
    ['**Table 1** shows the sample space for choosing a drink and a snack at a canteen. How many outcomes include **cake**?', '**Jadual 1** menunjukkan ruang sampel bagi memilih minuman dan snek di kantin. Berapakah bilangan kesudahan yang termasuk **kek**?'],
    ['3', '2', '6', '1'],
    [
      ['Look down the Cake column.', 'Lihat ke bawah lajur Kek.'],
      ['One outcome for each drink.', 'Satu kesudahan bagi setiap minuman.'],
    ],
    ['Each of the 3 drinks pairs with cake once: **3** outcomes. 6 is the whole sample space.', 'Setiap 3 minuman berpasangan dengan kek sekali: **3** kesudahan. 6 ialah seluruh ruang sampel.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', L('Cake', 'Kek'), L('Bun', 'Roti')], rows: [[L('Tea', 'Teh'), L('(Tea, Cake)', '(Teh, Kek)'), L('(Tea, Bun)', '(Teh, Roti)')], [L('Coffee', 'Kopi'), L('(Coffee, Cake)', '(Kopi, Kek)'), L('(Coffee, Bun)', '(Kopi, Roti)')], [L('Juice', 'Jus'), L('(Juice, Cake)', '(Jus, Kek)'), L('(Juice, Bun)', '(Jus, Roti)')]] } }),

  /* ===================== 9.2 Dependent and independent events ===================== */
  q('m4c9_30', '9.2', 'refresh', IND,
    ['Two events are **independent** when …', 'Dua peristiwa adalah **tak bersandar** apabila …'],
    [['one happening does not change the probability of the other', 'satu berlaku tidak mengubah kebarangkalian yang lain'], ['they cannot happen at the same time', 'mereka tidak boleh berlaku serentak'], ['their probabilities add up to 1', 'kebarangkalian mereka berjumlah 1'], ['they always happen together', 'mereka sentiasa berlaku bersama']],
    [
      ['Think of a coin and a dice.', 'Fikirkan syiling dan dadu.'],
      ['"Cannot happen together" is a different idea: mutually exclusive.', '"Tidak boleh berlaku serentak" ialah konsep lain: saling eksklusif.'],
    ],
    ['Independent: the outcome of one **does not affect the probability** of the other. "Cannot happen at the same time" describes mutually exclusive events.', 'Tak bersandar: kesudahan satu **tidak mempengaruhi kebarangkalian** yang lain. "Tidak boleh berlaku serentak" menerangkan peristiwa saling eksklusif.']),

  q('m4c9_31', '9.2', 'refresh', DEP,
    ['Which pair of events is **dependent**?', 'Pasangan peristiwa manakah **bersandar**?'],
    [['Taking two sweets one after another from a jar without putting the first back', 'Mengambil dua gula-gula satu demi satu dari balang tanpa memasukkan semula yang pertama'], ['Tossing a coin twice', 'Melambung syiling dua kali'], ['Rolling a dice and spinning a spinner', 'Melempar dadu dan memutar pemutar'], ['Taking a sweet, putting it back, then taking another', 'Mengambil gula-gula, memasukkannya semula, kemudian mengambil lagi']],
    [
      ['Dependent: the first result changes the probabilities for the second.', 'Bersandar: keputusan pertama mengubah kebarangkalian kedua.'],
      ['What changes when the first sweet is not put back?', 'Apa yang berubah apabila gula-gula pertama tidak dimasukkan semula?'],
    ],
    ['Without replacement, the jar has one sweet fewer, so the second probability changes: **dependent**. With replacement the jar is the same again, so those draws are independent.', 'Tanpa pengembalian, balang kurang satu gula-gula, maka kebarangkalian kedua berubah: **bersandar**. Dengan pengembalian balang kembali sama, maka cabutan itu tak bersandar.']),

  q('m4c9_32', '9.2', 'refresh', IND,
    ['A fair coin is tossed and a fair dice is rolled. Find the probability of getting a **head and a 6**.', 'Sebiji syiling adil dilambung dan sebiji dadu adil dilempar. Cari kebarangkalian mendapat **gambar dan 6**.'],
    ['1/12', '2/3', '1/8', '1/6'],
    [
      ['P(head) = 1/2, P(6) = 1/6, and they are independent.', 'P(gambar) = 1/2, P(6) = 1/6, dan tak bersandar.'],
      ['Multiply: 1/2 × 1/6.', 'Darab: 1/2 × 1/6.'],
    ],
    ['1/2 × 1/6 = **1/12**. 2/3 adds the probabilities; 1/6 forgets the coin.', '1/2 × 1/6 = **1/12**. 2/3 menambah kebarangkalian; 1/6 terlupa syiling.'],
    { work: [{ expr: 'P(H ∩ 6) = 1/2 × 1/6' }, { expr: '= 1/12' }] }),

  q('m4c9_33', '9.2', 'refresh', IND,
    ['A and B are independent events with `P(A) = 0.3` and `P(B) = 0.5`. Find `P(A ∩ B)`.', 'A dan B ialah peristiwa tak bersandar dengan `P(A) = 0.3` dan `P(B) = 0.5`. Cari `P(A ∩ B)`.'],
    ['0.15', '0.8', '0.2', '0.35'],
    [
      ['Independent: P(A ∩ B) = P(A) × P(B).', 'Tak bersandar: P(A ∩ B) = P(A) × P(B).'],
      ['0.3 × 0.5.', '0.3 × 0.5.'],
    ],
    ['0.3 × 0.5 = **0.15**. 0.8 adds; 0.2 subtracts.', '0.3 × 0.5 = **0.15**. 0.8 menambah; 0.2 menolak.']),

  q('m4c9_34', '9.2', 'advance', IND,
    ['A bag has 2 red (R) and 3 green (G) beads. A bead is taken, **put back**, and another is taken. **Diagram 1** shows the tree diagram. Find the probability that both beads are green.', 'Sebuah beg mengandungi 2 manik merah (M) dan 3 manik hijau (H). Sebiji manik diambil, **dimasukkan semula**, dan sebiji lagi diambil. **Rajah 1** menunjukkan gambar rajah pokok. Cari kebarangkalian kedua-dua manik berwarna hijau.'],
    ['9/25', '3/10', '6/25', '3/5'],
    [
      ['With replacement the probabilities stay the same on the second draw.', 'Dengan pengembalian, kebarangkalian kekal sama pada cabutan kedua.'],
      ['3/5 × 3/5.', '3/5 × 3/5.'],
    ],
    ['3/5 × 3/5 = **9/25**. 3/10 (3/5 × 2/4) would be without replacement; 3/5 is one draw only.', '3/5 × 3/5 = **9/25**. 3/10 (3/5 × 2/4) ialah tanpa pengembalian; 3/5 hanya satu cabutan.'],
    { figure: tree([[R, '2/5', [[R, '2/5'], [G, '3/5']]], [G, '3/5', [[R, '2/5'], [G, '3/5']]]]), work: [{ expr: '3/5 × 3/5 = 9/25' }] }),

  q('m4c9_35', '9.2', 'advance', DEP,
    ['The same bag of 2 red and 3 green beads is used, but now the first bead is **not put back**. **Diagram 1** shows the new tree diagram. Find the probability that both beads are green.', 'Beg yang sama dengan 2 manik merah dan 3 manik hijau digunakan, tetapi kini manik pertama **tidak dimasukkan semula**. **Rajah 1** menunjukkan gambar rajah pokok yang baharu. Cari kebarangkalian kedua-dua manik berwarna hijau.'],
    ['3/10', '9/25', '1/10', '3/5'],
    [
      ['After a green is taken: 2 green left out of 4 beads.', 'Selepas satu hijau diambil: tinggal 2 hijau daripada 4 manik.'],
      ['3/5 × 2/4.', '3/5 × 2/4.'],
    ],
    ['3/5 × 2/4 = 6/20 = **3/10**. 9/25 keeps 3/5 for the second draw, which is the with-replacement answer; 1/10 is two reds.', '3/5 × 2/4 = 6/20 = **3/10**. 9/25 mengekalkan 3/5 bagi cabutan kedua, iaitu jawapan dengan pengembalian; 1/10 ialah dua merah.'],
    { figure: tree([[R, '2/5', [[R, '1/4'], [G, '3/4']]], [G, '3/5', [[R, '2/4'], [G, '2/4']]]]), work: [{ expr: '3/5 × 2/4' }, { expr: '= 6/20 = 3/10' }] }),

  q('m4c9_36', '9.2', 'refresh', DEP,
    ['**Diagram 1** is part of a tree diagram. The branch from G labelled `x` is for drawing red second. Find the value of `x`.', '**Rajah 1** ialah sebahagian gambar rajah pokok. Cabang dari H berlabel `x` adalah bagi mencabut merah kali kedua. Cari nilai `x`.'],
    ['3/7', '4/7', '1', '5/7'],
    [
      ['The branches from one point add up to 1.', 'Cabang dari satu titik berjumlah 1.'],
      ['x + 4/7 = 1.', 'x + 4/7 = 1.'],
    ],
    ['x = 1 − 4/7 = **3/7** (after a green is taken, 3 red remain out of 7). 4/7 is the other branch; 5/7 is the green branch after a red.', 'x = 1 − 4/7 = **3/7** (selepas satu hijau diambil, tinggal 3 merah daripada 7). 4/7 ialah cabang yang lain; 5/7 ialah cabang hijau selepas merah.'],
    { figure: tree([[R, '3/8', [[R, '2/7'], [G, '5/7']]], [G, '5/8', [[R, 'x'], [G, '4/7']]]]) }),

  q('m4c9_37', '9.2', 'advance', IND,
    ['Given `P(A) = 0.4`, `P(B) = 0.5` and `P(A ∩ B) = 0.2`. Which statement is true?', 'Diberi `P(A) = 0.4`, `P(B) = 0.5` dan `P(A ∩ B) = 0.2`. Pernyataan manakah yang benar?'],
    [['A and B are independent, because P(A) × P(B) = P(A ∩ B).', 'A dan B tak bersandar, kerana P(A) × P(B) = P(A ∩ B).'], ['A and B are dependent, because P(A) + P(B) ≠ 1.', 'A dan B bersandar, kerana P(A) + P(B) ≠ 1.'], ['A and B are mutually exclusive.', 'A dan B saling eksklusif.'], ['A and B are dependent, because P(A ∩ B) ≠ 0.', 'A dan B bersandar, kerana P(A ∩ B) ≠ 0.']],
    [
      ['Test: is P(A) × P(B) equal to P(A ∩ B)?', 'Uji: adakah P(A) × P(B) sama dengan P(A ∩ B)?'],
      ['0.4 × 0.5 = 0.2.', '0.4 × 0.5 = 0.2.'],
    ],
    ['0.4 × 0.5 = 0.2 = P(A ∩ B), so A and B are **independent**. They are not mutually exclusive, because P(A ∩ B) is not 0; whether P(A) + P(B) = 1 does not matter.', '0.4 × 0.5 = 0.2 = P(A ∩ B), maka A dan B **tak bersandar**. Mereka tidak saling eksklusif, kerana P(A ∩ B) bukan 0; sama ada P(A) + P(B) = 1 tidak penting.']),

  q('m4c9_38', '9.2', 'advance', IND,
    ['A and B are independent. `P(A ∩ B) = 0.12` and `P(A) = 0.4`. Find `P(B)`.', 'A dan B tak bersandar. `P(A ∩ B) = 0.12` dan `P(A) = 0.4`. Cari `P(B)`.'],
    ['0.3', '0.048', '0.52', '0.28'],
    [
      ['P(A) × P(B) = P(A ∩ B).', 'P(A) × P(B) = P(A ∩ B).'],
      ['0.4 × P(B) = 0.12.', '0.4 × P(B) = 0.12.'],
    ],
    ['P(B) = 0.12 ÷ 0.4 = **0.3**. 0.048 multiplies instead of dividing; 0.52 adds.', 'P(B) = 0.12 ÷ 0.4 = **0.3**. 0.048 mendarab dan bukan membahagi; 0.52 menambah.'],
    { work: [{ expr: '0.4 × P(B) = 0.12' }, { expr: 'P(B) = 0.12 ÷ 0.4 = 0.3' }] }),

  q('m4c9_39', '9.2', 'refresh', IND,
    ['A fair coin is tossed **three** times. Find the probability of getting **three heads**.', 'Sebiji syiling adil dilambung **tiga** kali. Cari kebarangkalian mendapat **tiga gambar**.'],
    ['1/8', '1/6', '3/2', '1/2'],
    [
      ['Each toss is independent with P(head) = 1/2.', 'Setiap lambungan tak bersandar dengan P(gambar) = 1/2.'],
      ['1/2 × 1/2 × 1/2.', '1/2 × 1/2 × 1/2.'],
    ],
    ['(1/2)³ = **1/8**. 3/2 adds the three probabilities (more than 1, impossible); 1/2 is one toss.', '(1/2)³ = **1/8**. 3/2 menambah tiga kebarangkalian (lebih daripada 1, mustahil); 1/2 ialah satu lambungan.']),

  q('m4c9_40', '9.2', 'refresh', IND,
    ['A fair dice is rolled twice. Find the probability that **both** numbers are even.', 'Sebiji dadu adil dilempar dua kali. Cari kebarangkalian **kedua-dua** nombor ialah genap.'],
    ['1/4', '1/2', '1', '1/3'],
    [
      ['P(even) = 3/6 = 1/2 each time.', 'P(genap) = 3/6 = 1/2 setiap kali.'],
      ['1/2 × 1/2.', '1/2 × 1/2.'],
    ],
    ['1/2 × 1/2 = **1/4**. 1/2 is only one roll; 1 adds them.', '1/2 × 1/2 = **1/4**. 1/2 hanya satu lemparan; 1 menambahnya.']),

  q('m4c9_41', '9.2', 'advance', DEP,
    ['A box has 10 bulbs, 3 of which are faulty. Two bulbs are taken at random **without replacement**. Find the probability that both are faulty.', 'Sebuah kotak mengandungi 10 mentol, 3 daripadanya rosak. Dua mentol diambil secara rawak **tanpa pengembalian**. Cari kebarangkalian kedua-duanya rosak.'],
    ['1/15', '9/100', '3/50', '3/10'],
    [
      ['First faulty: 3/10. Then 2 faulty left in 9 bulbs.', 'Rosak pertama: 3/10. Kemudian tinggal 2 rosak dalam 9 mentol.'],
      ['3/10 × 2/9.', '3/10 × 2/9.'],
    ],
    ['3/10 × 2/9 = 6/90 = **1/15**. 9/100 (3/10 × 3/10) treats the draws as with replacement.', '3/10 × 2/9 = 6/90 = **1/15**. 9/100 (3/10 × 3/10) menganggap cabutan dengan pengembalian.'],
    { work: [{ expr: '3/10 × 2/9' }, { expr: '= 6/90 = 1/15' }] }),

  q('m4c9_42', '9.2', 'advance', IND,
    ['The probability that it rains (R) on any day is 0.3, independently of other days. **Diagram 1** shows the tree diagram for Monday and Tuesday (N = no rain). Find the probability that it rains on Monday but **not** on Tuesday.', 'Kebarangkalian hujan (H) pada sebarang hari ialah 0.3, tak bersandar dengan hari lain. **Rajah 1** menunjukkan gambar rajah pokok bagi Isnin dan Selasa (T = tidak hujan). Cari kebarangkalian hujan pada hari Isnin tetapi **tidak** pada hari Selasa.'],
    ['0.21', '0.09', '0.49', '1.0'],
    [
      ['Path: R (Monday) then N (Tuesday).', 'Laluan: H (Isnin) kemudian T (Selasa).'],
      ['0.3 × 0.7.', '0.3 × 0.7.'],
    ],
    ['0.3 × 0.7 = **0.21**. 0.09 is rain on both days; 0.49 is no rain on both days.', '0.3 × 0.7 = **0.21**. 0.09 ialah hujan kedua-dua hari; 0.49 ialah tidak hujan kedua-dua hari.'],
    { figure: tree([[RAIN, '0.3', [[RAIN, '0.3'], [DRY, '0.7']]], [DRY, '0.7', [[RAIN, '0.3'], [DRY, '0.7']]]]), work: [{ expr: '0.3 × 0.7 = 0.21' }] }),

  q('m4c9_43', '9.2', 'advance', DEP,
    ['A bag has 4 red (R) and 2 blue (B) pens. Two pens are taken **without replacement**. Using the tree diagram in **Diagram 1**, find the probability that the **second** pen is blue.', 'Sebuah beg mengandungi 4 pen merah (M) dan 2 pen biru (B). Dua pen diambil **tanpa pengembalian**. Menggunakan gambar rajah pokok dalam **Rajah 1**, cari kebarangkalian pen **kedua** berwarna biru.'],
    ['1/3', '2/5', '4/15', '1/15'],
    [
      ['Two paths end in B: R then B, and B then B.', 'Dua laluan berakhir dengan B: M kemudian B, dan B kemudian B.'],
      ['4/6 × 2/5 + 2/6 × 1/5.', '4/6 × 2/5 + 2/6 × 1/5.'],
    ],
    ['8/30 + 2/30 = 10/30 = **1/3**. 4/15 (8/30) counts only the R-then-B path; 1/15 is only B then B.', '8/30 + 2/30 = 10/30 = **1/3**. 4/15 (8/30) hanya mengira laluan M kemudian B; 1/15 hanya B kemudian B.'],
    { figure: tree([[L('R', 'M'), '4/6', [[L('R', 'M'), '3/5'], ['B', '2/5']]], ['B', '2/6', [[L('R', 'M'), '4/5'], ['B', '1/5']]]]), work: [{ expr: '4/6 × 2/5 = 8/30' }, { expr: '2/6 × 1/5 = 2/30' }, { expr: '8/30 + 2/30 = 1/3' }] }),

  q('m4c9_44', '9.2', 'advance', IND,
    ['A card is drawn from ten cards numbered 1 to 10, **put back**, and a second card is drawn. Find the probability that **both** numbers are greater than 7.', 'Sekeping kad dicabut daripada sepuluh kad bernombor 1 hingga 10, **dimasukkan semula**, dan kad kedua dicabut. Cari kebarangkalian **kedua-dua** nombor lebih besar daripada 7.'],
    ['9/100', '1/15', '3/5', '3/10'],
    [
      ['Greater than 7: 8, 9, 10 → P = 3/10 each draw.', 'Lebih besar daripada 7: 8, 9, 10 → P = 3/10 setiap cabutan.'],
      ['3/10 × 3/10.', '3/10 × 3/10.'],
    ],
    ['3/10 × 3/10 = **9/100**. 1/15 (3/10 × 2/9) would be without replacement; 3/5 adds.', '3/10 × 3/10 = **9/100**. 1/15 (3/10 × 2/9) ialah tanpa pengembalian; 3/5 menambah.']),
])

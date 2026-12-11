import { L } from './dsl.js'
import { mq } from './mtq.js'
import { dotPlot, boxPlot, stemLeaf } from './mt4c8Fig.js'

/* ================================================================
   KSSM MATEMATIK T4 · BAB 8: MEASURES OF DISPERSION FOR UNGROUPED DATA · subtopic practice
   15 per subtopic, never in an objective set:
   8.1 Dispersion (m4c8_15 – 29) · 8.2 Measures of dispersion (m4c8_30 – 44)
   ================================================================ */

const q = mq('f4.disp')
const TABLE1 = L('Table 1', 'Jadual 1')
const DISP = ['8.1 Dispersion', '8.1 Serakan']
const DOT = ['8.1 Dot Plots', '8.1 Plot Titik']
const SLP = ['8.1 Stem-and-Leaf Plots', '8.1 Plot Batang-dan-Daun']
const RIQR = ['8.2 Range and Interquartile Range', '8.2 Julat dan Julat Antara Kuartil']
const VSD = ['8.2 Variance and Standard Deviation', '8.2 Varians dan Sisihan Piawai']
const BOX = ['8.2 Box Plots', '8.2 Plot Kotak']
const CHG = ['8.2 Effect of Changing Data', '8.2 Kesan Perubahan Data']
const OUT = ['8.2 Outliers', '8.2 Pencilan']

const D1 = dotPlot([{ values: [2, 3, 3, 4, 4, 4, 5, 5, 6, 9] }], { x: [0, 10] })
const BP2 = boxPlot([{ five: [12, 18, 24, 30, 38] }], { x: [8, 42], xt: [12, 18, 24, 30, 38] })
const row = (vals) => ({ kind: 'table', caption: TABLE1, head: [L('Data', 'Data'), ...vals.map(() => '')], rows: [['x', ...vals.map(String)]] })

export const MT4C8_PRACTICE = Object.fromEntries([
  /* ===================== 8.1 Dispersion ===================== */
  q('m4c8_15', '8.1', 'refresh', DISP,
    ['Which of the following is a **measure of dispersion**?', 'Antara berikut, yang manakah **sukatan serakan**?'],
    [['Range', 'Julat'], ['Mean', 'Min'], ['Median', 'Median'], ['Mode', 'Mod']],
    [
      ['A measure of dispersion tells how spread out the data are.', 'Sukatan serakan menunjukkan betapa tersebarnya data.'],
      ['Mean, median and mode describe the centre of the data.', 'Min, median dan mod menerangkan pusat data.'],
    ],
    ['The **range** (largest − smallest) measures spread. Mean, median and mode are measures of central tendency.', '**Julat** (terbesar − terkecil) mengukur sebaran. Min, median dan mod ialah sukatan kecenderungan memusat.']),

  q('m4c8_16', '8.1', 'refresh', DISP,
    ['A set of data has a **small** dispersion. What does this mean?', 'Satu set data mempunyai serakan yang **kecil**. Apakah maksudnya?'],
    [['The values are close to one another.', 'Nilai-nilai adalah hampir antara satu sama lain.'], ['The values are far apart.', 'Nilai-nilai berjauhan.'], ['The values are all small numbers.', 'Semua nilai ialah nombor kecil.'], ['There are only a few values.', 'Hanya ada sedikit nilai.']],
    [
      ['Dispersion is about how the values spread, not their size.', 'Serakan berkaitan sebaran nilai, bukan saiznya.'],
      ['Small spread → values bunched together.', 'Sebaran kecil → nilai berkumpul rapat.'],
    ],
    ['A small dispersion means **the values are close to one another** (consistent). Values can be large and still have a small dispersion, e.g. 101, 102, 103.', 'Serakan kecil bermaksud **nilai-nilai hampir antara satu sama lain** (konsisten). Nilai boleh besar tetapi serakan kecil, contohnya 101, 102, 103.']),

  q('m4c8_17', '8.1', 'refresh', DOT,
    ['**Diagram 1** is a dot plot of the number of books read by 10 pupils in a month. Find the range.', '**Rajah 1** ialah plot titik bagi bilangan buku yang dibaca oleh 10 murid dalam sebulan. Cari julat.'],
    ['7', '9', '4', '10'],
    [
      ['Read the smallest and largest values that have a dot.', 'Baca nilai terkecil dan terbesar yang mempunyai titik.'],
      ['Smallest 2, largest 9.', 'Terkecil 2, terbesar 9.'],
    ],
    ['9 − 2 = **7**. 9 is only the largest value; 4 is the mode (the tallest stack); 10 is the number of pupils.', '9 − 2 = **7**. 9 hanya nilai terbesar; 4 ialah mod (timbunan tertinggi); 10 ialah bilangan murid.'],
    { figure: D1 }),

  q('m4c8_18', '8.1', 'refresh', DOT,
    ['Using **Diagram 1**, how many pupils read **more than 4** books?', 'Menggunakan **Rajah 1**, berapakah bilangan murid yang membaca **lebih daripada 4** buah buku?'],
    ['4', '3', '7', '6'],
    [
      ['Each dot is one pupil.', 'Setiap titik mewakili seorang murid.'],
      ['Count the dots above 5, 6 and 9 (not 4 itself).', 'Kira titik di atas 5, 6 dan 9 (bukan 4).'],
    ],
    ['2 + 1 + 1 = **4** pupils. 7 includes the three pupils who read exactly 4; "more than" does not include 4.', '2 + 1 + 1 = **4** orang murid. 7 termasuk tiga murid yang membaca tepat 4; "lebih daripada" tidak termasuk 4.'],
    { figure: D1 }),

  q('m4c8_19', '8.1', 'refresh', SLP,
    ['**Table 1** is a stem-and-leaf plot of the heights, in cm, of 10 plants. Key: 5 | 2 means 52 cm. Find the range.', '**Jadual 1** ialah plot batang-dan-daun bagi tinggi, dalam cm, 10 pokok. Kekunci: 5 | 2 bermaksud 52 cm. Cari julat.'],
    ['34 cm', '86 cm', '30 cm', '6 cm'],
    [
      ['Smallest value: first stem with its first leaf.', 'Nilai terkecil: batang pertama dengan daun pertamanya.'],
      ['Smallest 52 cm, largest 86 cm.', 'Terkecil 52 cm, terbesar 86 cm.'],
    ],
    ['86 − 52 = **34 cm**. 30 subtracts only the stems (80 − 50); 6 uses only the leaves.', '86 − 52 = **34 cm**. 30 hanya menolak batang (80 − 50); 6 hanya menggunakan daun.'],
    { figure: stemLeaf({ 5: '2 4 7', 6: '0 3 3 8', 7: '1 5', 8: '6' }, TABLE1) }),

  q('m4c8_20', '8.1', 'advance', SLP,
    ['The data in **Table 1** are to be shown in a stem-and-leaf plot with stems 2 and 3. Which leaves go in the row with **stem 3**?', 'Data dalam **Jadual 1** hendak ditunjukkan dalam plot batang-dan-daun dengan batang 2 dan 3. Daun manakah dimasukkan dalam baris **batang 3**?'],
    ['1 1 5 8', '1 5 8', '3 4 7', '8 5 1'],
    [
      ['Values with stem 3 are 31, 35, 38 and 31.', 'Nilai dengan batang 3 ialah 31, 35, 38 dan 31.'],
      ['Write every leaf, repeats included, in ascending order.', 'Tulis setiap daun, termasuk ulangan, mengikut tertib menaik.'],
    ],
    ['31, 31, 35, 38 give leaves **1 1 5 8**. "1 5 8" drops the repeated 31; "3 4 7" is the row for stem 2.', '31, 31, 35, 38 memberi daun **1 1 5 8**. "1 5 8" tertinggal 31 yang berulang; "3 4 7" ialah baris batang 2.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Data', 'Data'), '', '', '', '', '', '', ''], rows: [['x', '23', '31', '27', '35', '38', '24', '31']] } }),

  q('m4c8_21', '8.1', 'refresh', DOT,
    ['Which data representation shows **each value as a dot** above a number line?', 'Perwakilan data manakah menunjukkan **setiap nilai sebagai satu titik** di atas garis nombor?'],
    [['Dot plot', 'Plot titik'], ['Stem-and-leaf plot', 'Plot batang-dan-daun'], ['Box plot', 'Plot kotak'], ['Pie chart', 'Carta pai']],
    [
      ['The name says what it uses.', 'Namanya menunjukkan apa yang digunakan.'],
      ['Stacked dots show how often each value occurs.', 'Titik bertindan menunjukkan kekerapan setiap nilai.'],
    ],
    ['A **dot plot** puts one dot per value above a number line. A stem-and-leaf plot splits values into stems and leaves; a box plot shows only five summary values.', '**Plot titik** meletakkan satu titik bagi setiap nilai di atas garis nombor. Plot batang-dan-daun memecahkan nilai kepada batang dan daun; plot kotak hanya menunjukkan lima nilai ringkasan.']),

  q('m4c8_22', '8.1', 'advance', SLP,
    ['**Table 1** is a back-to-back stem-and-leaf plot of the scores of two shooters, R and S, in 6 rounds. Key: 8 | 4 for S means 84. Which shooter is more consistent?', '**Jadual 1** ialah plot batang-dan-daun bertolak belakang bagi skor dua penembak, R dan S, dalam 6 pusingan. Kekunci: 8 | 4 bagi S bermaksud 84. Penembak manakah lebih konsisten?'],
    [['R, because R has the smaller range', 'R, kerana R mempunyai julat lebih kecil'], ['S, because S has the larger range', 'S, kerana S mempunyai julat lebih besar'], ['S, because S has the highest score', 'S, kerana S mempunyai skor tertinggi'], ['Both are equally consistent', 'Kedua-duanya sama konsisten']],
    [
      ['R\'s leaves are read right to left: 82, 85, 86, 88, 89, 91.', 'Daun R dibaca dari kanan ke kiri: 82, 85, 86, 88, 89, 91.'],
      ['S: 70, 78, 84, 90, 95, 98. Compare the ranges.', 'S: 70, 78, 84, 90, 95, 98. Bandingkan julat.'],
    ],
    ['Range of R = 91 − 82 = 9 and of S = 98 − 70 = 28. **R is more consistent**. A high top score does not make S consistent.', 'Julat R = 91 − 82 = 9 dan S = 98 − 70 = 28. **R lebih konsisten**. Skor tertinggi tidak menjadikan S konsisten.'],
    { figure: stemLeaf({ 7: ['', '0 8'], 8: ['9 8 6 5 2', '4'], 9: ['1', '0 5 8'] }, TABLE1, ['R', L('Stem', 'Batang'), 'S']) }),

  q('m4c8_23', '8.1', 'refresh', DISP,
    ['**Table 1** shows the lowest and highest test marks in three classes. Which class has the **smallest dispersion** of marks?', '**Jadual 1** menunjukkan markah ujian terendah dan tertinggi dalam tiga kelas. Kelas manakah mempunyai **serakan markah paling kecil**?'],
    ['4B', '4A', '4C', ['All have the same dispersion', 'Semua sama serakan']],
    [
      ['Work out each range: highest − lowest.', 'Hitung setiap julat: tertinggi − terendah.'],
      ['4A: 43, 4B: 22, 4C: 65.', '4A: 43, 4B: 22, 4C: 65.'],
    ],
    ['4B has the smallest range (80 − 58 = 22), so the smallest dispersion: **4B**. 4C has the largest range.', '4B mempunyai julat terkecil (80 − 58 = 22), maka serakan terkecil: **4B**. 4C mempunyai julat terbesar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Class', 'Kelas'), L('Lowest', 'Terendah'), L('Highest', 'Tertinggi')], rows: [['4A', '45', '88'], ['4B', '58', '80'], ['4C', '30', '95']] } }),

  q('m4c8_24', '8.1', 'advance', DOT,
    ['**Diagram 1** shows dot plots of two sets of data, M and N. Which set has the **larger dispersion**?', '**Rajah 1** menunjukkan plot titik bagi dua set data, M dan N. Set manakah mempunyai **serakan lebih besar**?'],
    [['N, range 10', 'N, julat 10'], ['M, range 4', 'M, julat 4'], ['Both have the same dispersion', 'Kedua-duanya sama serakan'], ['M, because it has a taller stack', 'M, kerana timbunannya lebih tinggi']],
    [
      ['M runs from 4 to 8. N runs from 1 to 11.', 'M dari 4 hingga 8. N dari 1 hingga 11.'],
      ['The wider spread has the larger dispersion.', 'Sebaran lebih lebar mempunyai serakan lebih besar.'],
    ],
    ['Range of N = 11 − 1 = 10 > range of M = 8 − 4 = 4, so **N** is more dispersed. A tall stack means values are bunched — that is a sign of **small** dispersion.', 'Julat N = 11 − 1 = 10 > julat M = 8 − 4 = 4, maka **N** lebih terserak. Timbunan tinggi bermaksud nilai berkumpul — tanda serakan **kecil**.'],
    { figure: dotPlot([{ values: [1, 2, 4, 5, 6, 8, 9, 10, 11], label: 'N' }, { values: [4, 5, 5, 6, 6, 6, 7, 7, 8], label: 'M' }], { x: [-1, 12] }) }),

  q('m4c8_25', '8.1', 'refresh', DISP,
    ['What is a **weakness** of using the range to measure dispersion?', 'Apakah **kelemahan** menggunakan julat untuk mengukur serakan?'],
    [['It is affected by one extreme value.', 'Ia dipengaruhi oleh satu nilai ekstrem.'], ['It is hard to calculate.', 'Ia sukar dihitung.'], ['It uses every value in the data.', 'Ia menggunakan setiap nilai dalam data.'], ['It can be negative.', 'Ia boleh menjadi negatif.']],
    [
      ['The range uses only two values: the largest and the smallest.', 'Julat hanya menggunakan dua nilai: terbesar dan terkecil.'],
      ['What if one of those is unusually large?', 'Bagaimana jika salah satunya luar biasa besar?'],
    ],
    ['The range depends only on the two end values, so **one extreme value** can make it very large. It is easy to calculate, does not use every value, and is never negative.', 'Julat hanya bergantung pada dua nilai hujung, maka **satu nilai ekstrem** boleh menjadikannya sangat besar. Ia mudah dihitung, tidak menggunakan setiap nilai, dan tidak pernah negatif.']),

  q('m4c8_26', '8.1', 'advance', DISP,
    ['**Table 1** shows the daily sales, in RM, of two stalls over 6 days. Which conclusion is correct?', '**Jadual 1** menunjukkan jualan harian, dalam RM, dua gerai dalam 6 hari. Kesimpulan manakah yang betul?'],
    [['Stall P\'s sales are more consistent.', 'Jualan gerai P lebih konsisten.'], ['Stall Q\'s sales are more consistent.', 'Jualan gerai Q lebih konsisten.'], ['Both stalls have a range of RM20.', 'Kedua-dua gerai mempunyai julat RM20.'], ['Stall Q has a range of RM20.', 'Gerai Q mempunyai julat RM20.']],
    [
      ['Range of P = 140 − 120.', 'Julat P = 140 − 120.'],
      ['Range of Q = 160 − 90.', 'Julat Q = 160 − 90.'],
    ],
    ['P\'s range is RM20 and Q\'s is RM70, so **stall P is more consistent**. RM20 is P\'s range, not Q\'s.', 'Julat P ialah RM20 dan julat Q ialah RM70, maka **gerai P lebih konsisten**. RM20 ialah julat P, bukan Q.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Day', 'Hari'), '1', '2', '3', '4', '5', '6'], rows: [['P', '120', '135', '128', '140', '132', '125'], ['Q', '90', '150', '110', '160', '100', '130']] } }),

  q('m4c8_27', '8.1', 'refresh', SLP,
    ['**Table 1** is a stem-and-leaf plot of the masses of some bags of rice. Key: 1 | 5 means 15 kg. What value does the leaf **7** represent?', '**Jadual 1** ialah plot batang-dan-daun bagi jisim beberapa beg beras. Kekunci: 1 | 5 bermaksud 15 kg. Apakah nilai yang diwakili oleh daun **7**?'],
    ['37 kg', '7 kg', '3.7 kg', '73 kg'],
    [
      ['The leaf 7 is in the row with stem 3.', 'Daun 7 berada dalam baris batang 3.'],
      ['Stem = tens digit, leaf = ones digit.', 'Batang = digit puluh, daun = digit sa.'],
    ],
    ['Stem 3 and leaf 7 give **37 kg**. 73 kg swaps the digits; 7 kg ignores the stem.', 'Batang 3 dan daun 7 memberi **37 kg**. 73 kg menukar tempat digit; 7 kg mengabaikan batang.'],
    { figure: stemLeaf({ 1: '5 8', 2: '2 4 9', 3: '0 2 7' }, TABLE1) }),

  q('m4c8_28', '8.1', 'refresh', DISP,
    ['Which set of data has a range of **0**?', 'Set data manakah mempunyai julat **0**?'],
    ['5, 5, 5, 5', '0, 1, 2, 3', '0, 0, 0, 5', '−3, 0, 3'],
    [
      ['Range = largest − smallest.', 'Julat = terbesar − terkecil.'],
      ['The range is 0 only when largest = smallest.', 'Julat ialah 0 hanya apabila terbesar = terkecil.'],
    ],
    ['In 5, 5, 5, 5 every value is equal, so the range is 5 − 5 = **0**. Containing the number 0 does not make the range 0: 0, 0, 0, 5 has range 5.', 'Dalam 5, 5, 5, 5 semua nilai sama, maka julat = 5 − 5 = **0**. Mengandungi nombor 0 tidak menjadikan julat 0: 0, 0, 0, 5 mempunyai julat 5.']),

  q('m4c8_29', '8.1', 'advance', DISP,
    ['The data 6, 9, 11, `k` are in ascending order and have a range of **10**. Find the value of `k`.', 'Data 6, 9, 11, `k` disusun secara menaik dan mempunyai julat **10**. Cari nilai `k`.'],
    ['16', '21', '10', '4'],
    [
      ['k is the largest value, 6 is the smallest.', 'k ialah nilai terbesar, 6 ialah terkecil.'],
      ['k − 6 = 10.', 'k − 6 = 10.'],
    ],
    ['k − 6 = 10 gives k = **16**. 21 uses 11 + 10; 4 subtracts the wrong way.', 'k − 6 = 10 memberi k = **16**. 21 menggunakan 11 + 10; 4 menolak secara terbalik.'],
    { work: [{ expr: 'k − 6 = 10' }, { expr: 'k = 16' }] }),

  /* ===================== 8.2 Measures of dispersion ===================== */
  q('m4c8_30', '8.2', 'refresh', RIQR,
    ['How is the **interquartile range** calculated?', 'Bagaimanakah **julat antara kuartil** dihitung?'],
    [['Q₃ − Q₁', 'Q₃ − Q₁'], ['Largest value − smallest value', 'Nilai terbesar − nilai terkecil'], ['Q₃ + Q₁', 'Q₃ + Q₁'], ['Median − Q₁', 'Median − Q₁']],
    [
      ['It covers the middle half of the data.', 'Ia meliputi separuh data di tengah.'],
      ['From the first quartile to the third quartile.', 'Dari kuartil pertama hingga kuartil ketiga.'],
    ],
    ['IQR = **Q₃ − Q₁**. Largest − smallest is the range; median − Q₁ is only a quarter of the data.', 'Julat antara kuartil = **Q₃ − Q₁**. Terbesar − terkecil ialah julat; median − Q₁ hanya satu perempat data.']),

  q('m4c8_31', '8.2', 'advance', RIQR,
    ['Find the interquartile range of the 11 values in **Table 1**, which are in ascending order.', 'Cari julat antara kuartil bagi 11 nilai dalam **Jadual 1** yang telah disusun secara menaik.'],
    ['9', '17', '12', '8'],
    [
      ['Q₁ is the ¼(11 + 1) = 3rd value; Q₃ is the ¾(11 + 1) = 9th value.', 'Q₁ ialah nilai ke-¼(11 + 1) = 3; Q₃ ialah nilai ke-¾(11 + 1) = 9.'],
      ['Q₁ = 7 and Q₃ = 16.', 'Q₁ = 7 dan Q₃ = 16.'],
    ],
    ['16 − 7 = **9**. 17 is the range (21 − 4); 12 is the median.', '16 − 7 = **9**. 17 ialah julat (21 − 4); 12 ialah median.'],
    { figure: row([4, 6, 7, 9, 10, 12, 13, 15, 16, 18, 21]), work: [{ expr: L('Q₁ = 3rd value = 7', 'Q₁ = nilai ke-3 = 7') }, { expr: L('Q₃ = 9th value = 16', 'Q₃ = nilai ke-9 = 16') }, { expr: '16 − 7 = 9' }] }),

  q('m4c8_32', '8.2', 'refresh', RIQR,
    ['Find the **first quartile**, Q₁, of 10, 12, 15, 18, 20, 22, 25.', 'Cari **kuartil pertama**, Q₁, bagi 10, 12, 15, 18, 20, 22, 25.'],
    ['12', '15', '22', '10'],
    [
      ['There are 7 values, already in order.', 'Terdapat 7 nilai, sudah tersusun.'],
      ['Q₁ is the ¼(7 + 1) = 2nd value.', 'Q₁ ialah nilai ke-¼(7 + 1) = 2.'],
    ],
    ['The 2nd value is **12**. 18 is the median, 22 is Q₃ and 10 is the smallest value.', 'Nilai ke-2 ialah **12**. 18 ialah median, 22 ialah Q₃ dan 10 ialah nilai terkecil.']),

  q('m4c8_33', '8.2', 'advance', VSD,
    ['Find the **variance** of the data in **Table 1**.', 'Cari **varians** bagi data dalam **Jadual 1**.'],
    ['5', '20', '6', '2.24'],
    [
      ['Mean = (3 + 5 + 7 + 9) ÷ 4 = 6.', 'Min = (3 + 5 + 7 + 9) ÷ 4 = 6.'],
      ['Σ(x − x̄)² = 9 + 1 + 1 + 9 = 20. Divide by N = 4.', 'Σ(x − x̄)² = 9 + 1 + 1 + 9 = 20. Bahagi dengan N = 4.'],
    ],
    ['σ² = 20 ÷ 4 = **5**. 20 forgets to divide by N; 6 is the mean; 2.24 is the standard deviation (√5).', 'σ² = 20 ÷ 4 = **5**. 20 terlupa membahagi dengan N; 6 ialah min; 2.24 ialah sisihan piawai (√5).'],
    { figure: row([3, 5, 7, 9]), work: [{ label: L('Mean', 'Min'), expr: 'x̄ = 24 ÷ 4 = 6' }, { expr: 'Σ(x − x̄)² = 9 + 1 + 1 + 9 = 20' }, { expr: 'σ² = 20 ÷ 4 = 5' }] }),

  q('m4c8_34', '8.2', 'advance', VSD,
    ['A set of data has `N = 8`, `Σx = 48` and `Σx² = 320`. Find the standard deviation.', 'Satu set data mempunyai `N = 8`, `Σx = 48` dan `Σx² = 320`. Cari sisihan piawai.'],
    ['2', '4', '6', '6.32'],
    [
      ['x̄ = 48 ÷ 8 = 6.', 'x̄ = 48 ÷ 8 = 6.'],
      ['σ² = 320 ÷ 8 − 6² = 40 − 36.', 'σ² = 320 ÷ 8 − 6² = 40 − 36.'],
    ],
    ['σ² = 4, so σ = √4 = **2**. 4 is the variance; 6 is the mean; 6.32 is √40 (x̄² not subtracted).', 'σ² = 4, maka σ = √4 = **2**. 4 ialah varians; 6 ialah min; 6.32 ialah √40 (x̄² tidak ditolak).'],
    { work: [{ label: L('Mean', 'Min'), expr: 'x̄ = 48 ÷ 8 = 6' }, { expr: 'σ² = 320 ÷ 8 − 6² = 4' }, { expr: 'σ = √4 = 2' }] }),

  q('m4c8_35', '8.2', 'refresh', VSD,
    ['The variance of a set of data is **6.25**. Find the standard deviation.', 'Varians satu set data ialah **6.25**. Cari sisihan piawai.'],
    ['2.5', '39.06', '3.125', '6.25'],
    [
      ['Standard deviation = √variance.', 'Sisihan piawai = √varians.'],
      ['√6.25 = ?', '√6.25 = ?'],
    ],
    ['σ = √6.25 = **2.5**. 39.06 squares instead of taking the root; 3.125 halves it.', 'σ = √6.25 = **2.5**. 39.06 mengkuasaduakan dan bukan mengambil punca; 3.125 membahagi dua.']),

  q('m4c8_36', '8.2', 'refresh', BOX,
    ['**Diagram 1** shows a box plot of the ages of members of a club. State the **third quartile**.', '**Rajah 1** menunjukkan plot kotak bagi umur ahli sebuah kelab. Nyatakan **kuartil ketiga**.'],
    ['30', '24', '38', '18'],
    [
      ['A box plot shows: minimum, Q₁, median, Q₃, maximum.', 'Plot kotak menunjukkan: minimum, Q₁, median, Q₃, maksimum.'],
      ['Q₃ is the right-hand edge of the box.', 'Q₃ ialah tepi kanan kotak.'],
    ],
    ['The right edge of the box is at **30**. 24 is the median (the line inside the box) and 38 is the maximum.', 'Tepi kanan kotak berada pada **30**. 24 ialah median (garis dalam kotak) dan 38 ialah maksimum.'],
    { figure: BP2 }),

  q('m4c8_37', '8.2', 'refresh', BOX,
    ['Using **Diagram 1**, find the interquartile range of the ages.', 'Menggunakan **Rajah 1**, cari julat antara kuartil bagi umur itu.'],
    ['12', '26', '6', '24'],
    [
      ['IQR = Q₃ − Q₁ = width of the box.', 'Julat antara kuartil = Q₃ − Q₁ = lebar kotak.'],
      ['30 − 18.', '30 − 18.'],
    ],
    ['30 − 18 = **12**. 26 is the range (38 − 12); 6 is only from the median to one quartile.', '30 − 18 = **12**. 26 ialah julat (38 − 12); 6 hanya dari median ke satu kuartil.'],
    { figure: BP2 }),

  q('m4c8_38', '8.2', 'refresh', BOX,
    ['Which five values are needed to draw a **box plot**?', 'Lima nilai manakah diperlukan untuk melukis **plot kotak**?'],
    [['Minimum, Q₁, median, Q₃, maximum', 'Minimum, Q₁, median, Q₃, maksimum'], ['Minimum, mean, median, mode, maximum', 'Minimum, min, median, mod, maksimum'], ['Q₁, Q₂, Q₃, range, variance', 'Q₁, Q₂, Q₃, julat, varians'], ['Mean, standard deviation, range, Q₁, Q₃', 'Min, sisihan piawai, julat, Q₁, Q₃']],
    [
      ['The whiskers end at the smallest and largest values.', 'Misai berakhir pada nilai terkecil dan terbesar.'],
      ['The box is drawn from Q₁ to Q₃ with a line at the median.', 'Kotak dilukis dari Q₁ hingga Q₃ dengan satu garis pada median.'],
    ],
    ['A box plot needs the **minimum, Q₁, median, Q₃ and maximum**. The mean, mode and standard deviation are not drawn.', 'Plot kotak memerlukan **minimum, Q₁, median, Q₃ dan maksimum**. Min, mod dan sisihan piawai tidak dilukis.']),

  q('m4c8_39', '8.2', 'advance', CHG,
    ['A set of data has a standard deviation of **2**. Every value is **multiplied by 3**. Find the new **variance**.', 'Satu set data mempunyai sisihan piawai **2**. Setiap nilai **didarab dengan 3**. Cari **varians** yang baharu.'],
    ['36', '12', '6', '4'],
    [
      ['Multiplying every value by 3 multiplies the standard deviation by 3.', 'Mendarab setiap nilai dengan 3 mendarab sisihan piawai dengan 3.'],
      ['New σ = 6, and variance = σ².', 'σ baharu = 6, dan varians = σ².'],
    ],
    ['New σ = 2 × 3 = 6, so the new variance = 6² = **36** (the old variance 4 × 3² ). 6 is the new standard deviation; 12 multiplies the variance by 3 instead of 9.', 'σ baharu = 2 × 3 = 6, maka varians baharu = 6² = **36** (varians asal 4 × 3²). 6 ialah sisihan piawai baharu; 12 mendarab varians dengan 3 dan bukan 9.'],
    { work: [{ expr: L('new σ = 3 × 2 = 6', 'σ baharu = 3 × 2 = 6') }, { expr: L('new σ² = 6² = 36', 'σ² baharu = 6² = 36') }] }),

  q('m4c8_40', '8.2', 'refresh', CHG,
    ['**10 is added** to every value in a set of data. What happens to the **range**?', '**10 ditambah** kepada setiap nilai dalam satu set data. Apakah yang berlaku kepada **julat**?'],
    [['It does not change.', 'Ia tidak berubah.'], ['It increases by 10.', 'Ia bertambah sebanyak 10.'], ['It increases by 20.', 'Ia bertambah sebanyak 20.'], ['It is multiplied by 10.', 'Ia didarab dengan 10.']],
    [
      ['Both the largest and the smallest values go up by 10.', 'Nilai terbesar dan terkecil masing-masing bertambah 10.'],
      ['(L + 10) − (S + 10) = ?', '(L + 10) − (S + 10) = ?'],
    ],
    ['The 10s cancel, so the range **does not change**. Adding a constant moves the data but does not spread it; only the mean, median and quartiles go up by 10.', '10 itu terbatal, maka julat **tidak berubah**. Menambah pemalar mengalihkan data tetapi tidak menyebarkannya; hanya min, median dan kuartil bertambah 10.']),

  q('m4c8_41', '8.2', 'advance', OUT,
    ['A set of data has Q₁ = 20 and Q₃ = 30. A value is an **outlier** if it is less than Q₁ − 1.5 × IQR or more than Q₃ + 1.5 × IQR. Which value is an outlier?', 'Satu set data mempunyai Q₁ = 20 dan Q₃ = 30. Suatu nilai ialah **pencilan** jika ia kurang daripada Q₁ − 1.5 × IQR atau lebih daripada Q₃ + 1.5 × IQR. Nilai manakah ialah pencilan?'],
    ['48', '44', '6', '35'],
    [
      ['IQR = 30 − 20 = 10, so 1.5 × IQR = 15.', 'IQR = 30 − 20 = 10, maka 1.5 × IQR = 15.'],
      ['Limits: 20 − 15 = 5 and 30 + 15 = 45.', 'Had: 20 − 15 = 5 dan 30 + 15 = 45.'],
    ],
    ['Values below 5 or above 45 are outliers, so **48** is one. 44 and 6 are close to the limits but inside them.', 'Nilai di bawah 5 atau di atas 45 ialah pencilan, maka **48** ialah pencilan. 44 dan 6 hampir dengan had tetapi masih di dalamnya.'],
    { work: [{ expr: 'IQR = 30 − 20 = 10' }, { label: L('Lower limit', 'Had bawah'), expr: '20 − 15 = 5' }, { label: L('Upper limit', 'Had atas'), expr: '30 + 15 = 45' }, { expr: '48 > 45' }] }),

  q('m4c8_42', '8.2', 'advance', VSD,
    ['**Table 1** shows the mean and standard deviation of the 100 m times of three athletes over many races. Which athlete is the **most consistent**?', '**Jadual 1** menunjukkan min dan sisihan piawai masa larian 100 m tiga atlet dalam banyak perlumbaan. Atlet manakah yang **paling konsisten**?'],
    ['Devi', 'Chong', 'Ali', ['All are equally consistent', 'Semua sama konsisten']],
    [
      ['Consistency is about dispersion, not about being fastest.', 'Konsistensi berkaitan serakan, bukan siapa paling pantas.'],
      ['Choose the smallest standard deviation.', 'Pilih sisihan piawai yang paling kecil.'],
    ],
    ['Devi has the smallest standard deviation (0.4 s), so she is **most consistent**. Chong has the best mean time but the largest spread.', 'Devi mempunyai sisihan piawai paling kecil (0.4 s), maka dia **paling konsisten**. Chong mempunyai min masa terbaik tetapi sebaran terbesar.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Athlete', 'Atlet'), L('Mean (s)', 'Min (s)'), L('Standard deviation (s)', 'Sisihan piawai (s)')], rows: [['Ali', '12.5', '0.8'], ['Chong', '12.3', '1.6'], ['Devi', '12.6', '0.4']] } }),

  q('m4c8_43', '8.2', 'refresh', OUT,
    ['An **outlier** much larger than the other values is removed from a set of data. What happens to the standard deviation?', 'Satu **pencilan** yang jauh lebih besar daripada nilai lain dikeluarkan daripada satu set data. Apakah yang berlaku kepada sisihan piawai?'],
    [['It decreases.', 'Ia berkurang.'], ['It increases.', 'Ia bertambah.'], ['It does not change.', 'Ia tidak berubah.'], ['It becomes 0.', 'Ia menjadi 0.']],
    [
      ['The outlier is far from the mean, so it adds a large (x − x̄)².', 'Pencilan jauh dari min, maka ia menambah (x − x̄)² yang besar.'],
      ['Without it, the remaining values are closer together.', 'Tanpanya, nilai yang tinggal lebih rapat.'],
    ],
    ['Removing a far-away value makes the data less spread out, so σ **decreases**. It only becomes 0 if every remaining value is equal.', 'Mengeluarkan nilai yang jauh menjadikan data kurang tersebar, maka σ **berkurang**. Ia hanya menjadi 0 jika semua nilai yang tinggal sama.']),

  q('m4c8_44', '8.2', 'advance', VSD,
    ['The mean of 10 numbers is **10** and the sum of their squares, `Σx²`, is **1 090**. Find the standard deviation.', 'Min bagi 10 nombor ialah **10** dan hasil tambah kuasa dua, `Σx²`, ialah **1 090**. Cari sisihan piawai.'],
    ['3', '9', '10.44', '99'],
    [
      ['σ² = Σx²/N − x̄².', 'σ² = Σx²/N − x̄².'],
      ['σ² = 1090 ÷ 10 − 10² = 109 − 100.', 'σ² = 1090 ÷ 10 − 10² = 109 − 100.'],
    ],
    ['σ² = 9, so σ = **3**. 9 is the variance; 10.44 is √109 (x̄² not subtracted).', 'σ² = 9, maka σ = **3**. 9 ialah varians; 10.44 ialah √109 (x̄² tidak ditolak).'],
    { work: [{ expr: 'σ² = 1090 ÷ 10 − 10²' }, { expr: '= 109 − 100 = 9' }, { expr: 'σ = √9 = 3' }] }),
])

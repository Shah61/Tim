import { L } from './dsl.js'
import { mq } from './mtq.js'
import { dotPlot, boxPlot, stemLeaf } from './mt4c8Fig.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 8: MEASURES OF DISPERSION FOR UNGROUPED DATA
   Objective Set 1: whole chapter (8.1 – 8.2), SPM Paper 1 style · m4c8_1 – m4c8_14
   Correct answer written FIRST; mt4c8.js spreads it across A–D.
   Quartile data sets have n = 7, 11 or 15, so every textbook method gives the same quartiles.
   ================================================================ */

const q = mq('f4.disp')
const TABLE1 = L('Table 1', 'Jadual 1')
const DISP = ['8.1 Dispersion', '8.1 Serakan']
const SLP = ['8.1 Stem-and-Leaf Plots', '8.1 Plot Batang-dan-Daun']
const RIQR = ['8.2 Range and Interquartile Range', '8.2 Julat dan Julat Antara Kuartil']
const VSD = ['8.2 Variance and Standard Deviation', '8.2 Varians dan Sisihan Piawai']
const BOX = ['8.2 Box Plots', '8.2 Plot Kotak']

const BP1 = boxPlot([{ five: [20, 28, 35, 42, 55] }], { x: [15, 60], xt: [20, 28, 35, 42, 55] })

export const MT4C8_SET1 = Object.fromEntries([
  q('m4c8_1', '8.1', 'refresh', DISP,
    ['What does the **dispersion** of a set of data describe?', 'Apakah yang diterangkan oleh **serakan** suatu set data?'],
    [['How spread out the values are', 'Betapa tersebarnya nilai-nilai data'], ['The value that appears most often', 'Nilai yang paling kerap muncul'], ['The middle value of the data', 'Nilai tengah data'], ['The total of all the values', 'Jumlah semua nilai']],
    [
      ['Dispersion is about spread, not about the centre.', 'Serakan berkaitan sebaran, bukan pusat data.'],
      ['Mode, median and mean are measures of central tendency.', 'Mod, median dan min ialah sukatan kecenderungan memusat.'],
    ],
    ['Dispersion tells **how spread out the values are** from each other. The most frequent value is the mode and the middle value is the median: those describe the centre.', 'Serakan menunjukkan **betapa tersebarnya nilai-nilai data**. Nilai paling kerap ialah mod dan nilai tengah ialah median: kedua-duanya menerangkan pusat data.']),

  q('m4c8_2', '8.1', 'refresh', ['8.1 Dot Plots', '8.1 Plot Titik'],
    ['**Diagram 1** shows dot plots of the number of goals scored by teams X and Y in 8 matches. Which statement is true?', '**Rajah 1** menunjukkan plot titik bilangan gol yang dijaringkan oleh pasukan X dan Y dalam 8 perlawanan. Pernyataan manakah yang benar?'],
    [['The scores of Y are less dispersed than those of X.', 'Skor Y kurang terserak berbanding skor X.'], ['The scores of X are less dispersed than those of Y.', 'Skor X kurang terserak berbanding skor Y.'], ['Both teams have the same range.', 'Kedua-dua pasukan mempunyai julat yang sama.'], ['Team Y has a range of 6.', 'Pasukan Y mempunyai julat 6.']],
    [
      ['Look at how wide each row of dots is.', 'Lihat betapa lebar setiap baris titik.'],
      ['X goes from 3 to 9; Y goes from 5 to 7.', 'X dari 3 hingga 9; Y dari 5 hingga 7.'],
    ],
    ['Y\'s dots cluster between 5 and 7 (range 2), while X\'s spread from 3 to 9 (range 6). So **Y is less dispersed**. A range of 6 belongs to X, not Y.', 'Titik Y berkumpul antara 5 dan 7 (julat 2), manakala titik X tersebar dari 3 hingga 9 (julat 6). Maka **Y kurang terserak**. Julat 6 ialah milik X, bukan Y.'],
    { figure: dotPlot([{ values: [5, 5, 6, 6, 6, 6, 7, 7], label: 'Y' }, { values: [3, 4, 5, 5, 6, 7, 8, 9], label: 'X' }], { x: [1, 10] }) }),

  q('m4c8_3', '8.1', 'refresh', SLP,
    ['**Table 1** is a stem-and-leaf plot of the masses, in kg, of 11 parcels. Key: 1 | 2 means 12 kg. Find the range.', '**Jadual 1** ialah plot batang-dan-daun bagi jisim, dalam kg, 11 bungkusan. Kekunci: 1 | 2 bermaksud 12 kg. Cari julat.'],
    ['29 kg', '41 kg', '23 kg', '3 kg'],
    [
      ['Range = largest value − smallest value.', 'Julat = nilai terbesar − nilai terkecil.'],
      ['The smallest is 12 kg (first leaf) and the largest is 41 kg (last leaf).', 'Terkecil 12 kg (daun pertama) dan terbesar 41 kg (daun terakhir).'],
    ],
    ['41 − 12 = **29 kg**. 41 kg is only the largest value; 23 kg is the median.', '41 − 12 = **29 kg**. 41 kg hanya nilai terbesar; 23 kg ialah median.'],
    { figure: stemLeaf({ 1: '2 5 8', 2: '1 3 3 7', 3: '0 4 6', 4: '1' }, TABLE1) }),

  q('m4c8_4', '8.1', 'advance', SLP,
    ['**Table 1** is a back-to-back stem-and-leaf plot of the typing speeds, in words per minute, of 6 pupils in class P and 6 pupils in class Q. Key: 3 | 3 in class Q means 33. Which statement is correct?', '**Jadual 1** ialah plot batang-dan-daun bertolak belakang bagi kelajuan menaip, dalam perkataan seminit, 6 murid kelas P dan 6 murid kelas Q. Kekunci: 3 | 3 dalam kelas Q bermaksud 33. Pernyataan manakah yang betul?'],
    [['The speeds in class Q are more dispersed.', 'Kelajuan dalam kelas Q lebih terserak.'], ['The speeds in class P are more dispersed.', 'Kelajuan dalam kelas P lebih terserak.'], ['Both classes have the same range.', 'Kedua-dua kelas mempunyai julat yang sama.'], ['Class Q has a range of 18.', 'Kelas Q mempunyai julat 18.']],
    [
      ['Class P leaves are read from right to left: 34, 38, 41, 45, 47, 52.', 'Daun kelas P dibaca dari kanan ke kiri: 34, 38, 41, 45, 47, 52.'],
      ['Class Q: 25, 33, 40, 48, 56, 63. Compare the two ranges.', 'Kelas Q: 25, 33, 40, 48, 56, 63. Bandingkan dua julat itu.'],
    ],
    ['Range of P = 52 − 34 = 18; range of Q = 63 − 25 = 38. So **class Q is more dispersed**. 18 is the range of P, not Q.', 'Julat P = 52 − 34 = 18; julat Q = 63 − 25 = 38. Maka **kelas Q lebih terserak**. 18 ialah julat P, bukan Q.'],
    { figure: stemLeaf({ 2: ['', '5'], 3: ['8 4', '3'], 4: ['7 5 1', '0 8'], 5: ['2', '6'], 6: ['', '3'] }, TABLE1, [L('Class P', 'Kelas P'), L('Stem', 'Batang'), L('Class Q', 'Kelas Q')]) }),

  q('m4c8_5', '8.1', 'advance', DISP,
    ['**Table 1** shows the marks of Aina and Ben in five quizzes. Which conclusion is correct?', '**Jadual 1** menunjukkan markah Aina dan Ben dalam lima kuiz. Kesimpulan manakah yang betul?'],
    [['Aina\'s marks are more consistent, because her range is smaller.', 'Markah Aina lebih konsisten kerana julatnya lebih kecil.'], ['Ben\'s marks are more consistent, because his highest mark is higher.', 'Markah Ben lebih konsisten kerana markah tertingginya lebih tinggi.'], ['Ben\'s marks are more consistent, because his range is larger.', 'Markah Ben lebih konsisten kerana julatnya lebih besar.'], ['Both are equally consistent.', 'Kedua-duanya sama konsisten.']],
    [
      ['Range: Aina 75 − 70, Ben 90 − 60.', 'Julat: Aina 75 − 70, Ben 90 − 60.'],
      ['The smaller the dispersion, the more consistent the marks.', 'Semakin kecil serakan, semakin konsisten markah.'],
    ],
    ['Aina\'s range is 5 and Ben\'s is 30, so **Aina is more consistent**. A larger range means less consistent; a high top mark says nothing about consistency.', 'Julat Aina 5 dan julat Ben 30, maka **Aina lebih konsisten**. Julat lebih besar bermaksud kurang konsisten; markah tertinggi tidak menunjukkan konsistensi.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Quiz', 'Kuiz'), '1', '2', '3', '4', '5'], rows: [['Aina', '72', '75', '70', '74', '73'], ['Ben', '60', '85', '78', '90', '66']] } }),

  q('m4c8_6', '8.1', 'refresh', DISP,
    ['Two sets of data, P and Q, have the same mean. Set P has a range of 4 and set Q has a range of 15. Which conclusion is correct?', 'Dua set data, P dan Q, mempunyai min yang sama. Set P mempunyai julat 4 dan set Q mempunyai julat 15. Kesimpulan manakah yang betul?'],
    [['The values in Q are more spread out than those in P.', 'Nilai dalam Q lebih tersebar berbanding nilai dalam P.'], ['The values in P are more spread out than those in Q.', 'Nilai dalam P lebih tersebar berbanding nilai dalam Q.'], ['Q has a larger mean than P.', 'Q mempunyai min yang lebih besar daripada P.'], ['P and Q are equally spread out.', 'P dan Q sama tersebar.']],
    [
      ['A range measures spread.', 'Julat mengukur sebaran.'],
      ['The means are equal, so only the spread differs.', 'Min adalah sama, maka hanya sebaran yang berbeza.'],
    ],
    ['A larger range means a larger dispersion, so **Q is more spread out**. The question says the means are equal.', 'Julat lebih besar bermaksud serakan lebih besar, maka **Q lebih tersebar**. Soalan menyatakan min adalah sama.']),

  q('m4c8_7', '8.2', 'advance', RIQR,
    ['**Table 1** shows a set of data arranged in ascending order. Find the **interquartile range**.', '**Jadual 1** menunjukkan satu set data yang disusun secara menaik. Cari **julat antara kuartil**.'],
    ['6', '11', '8', '3'],
    [
      ['There are 7 values. Q₁ is the 2nd value and Q₃ is the 6th value.', 'Terdapat 7 nilai. Q₁ ialah nilai ke-2 dan Q₃ ialah nilai ke-6.'],
      ['Q₁ = 5 and Q₃ = 11.', 'Q₁ = 5 dan Q₃ = 11.'],
    ],
    ['IQR = Q₃ − Q₁ = 11 − 5 = **6**. 11 is the range (14 − 3); 8 is the median.', 'Julat antara kuartil = Q₃ − Q₁ = 11 − 5 = **6**. 11 ialah julat (14 − 3); 8 ialah median.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Data', 'Data'), '', '', '', '', '', '', ''], rows: [['x', '3', '5', '6', '8', '9', '11', '14']] }, work: [{ label: L('Positions', 'Kedudukan'), expr: L('Q₁: ¼(7 + 1) = 2nd, Q₃: ¾(7 + 1) = 6th', 'Q₁: ¼(7 + 1) = ke-2, Q₃: ¾(7 + 1) = ke-6') }, { expr: 'Q₁ = 5, Q₃ = 11' }, { expr: '11 − 5 = 6' }] }),

  q('m4c8_8', '8.2', 'refresh', BOX,
    ['**Diagram 1** shows a box plot of the times, in minutes, taken by a group of runners. Find the interquartile range.', '**Rajah 1** menunjukkan plot kotak bagi masa, dalam minit, yang diambil oleh sekumpulan pelari. Cari julat antara kuartil.'],
    [['14 minutes', '14 minit'], ['35 minutes', '35 minit'], ['7 minutes', '7 minit'], ['22 minutes', '22 minit']],
    [
      ['The box runs from Q₁ to Q₃.', 'Kotak bermula dari Q₁ hingga Q₃.'],
      ['Q₁ = 28 and Q₃ = 42.', 'Q₁ = 28 dan Q₃ = 42.'],
    ],
    ['42 − 28 = **14 minutes**. 35 is the range (55 − 20) and also the median; 22 is 42 − 20.', '42 − 28 = **14 minit**. 35 ialah julat (55 − 20) dan juga median; 22 ialah 42 − 20.'],
    { figure: BP1 }),

  q('m4c8_9', '8.2', 'refresh', BOX,
    ['Using **Diagram 1**, what percentage of the runners took between 28 and 42 minutes?', 'Menggunakan **Rajah 1**, berapakah peratusan pelari yang mengambil masa antara 28 hingga 42 minit?'],
    ['50%', '25%', '75%', '100%'],
    [
      ['28 is Q₁ and 42 is Q₃.', '28 ialah Q₁ dan 42 ialah Q₃.'],
      ['Each quartile marks off a quarter of the data.', 'Setiap kuartil memisahkan satu perempat data.'],
    ],
    ['From Q₁ to Q₃ is the middle half of the data: **50%**. 25% is between two neighbouring quartiles; 75% is below Q₃.', 'Dari Q₁ hingga Q₃ ialah separuh data di tengah: **50%**. 25% ialah antara dua kuartil bersebelahan; 75% ialah di bawah Q₃.'],
    { figure: BP1 }),

  q('m4c8_10', '8.2', 'advance', VSD,
    ['**Table 1** gives some information about a set of data. Find the **variance**.', '**Jadual 1** memberi maklumat tentang satu set data. Cari **varians**.'],
    ['4', '40', '36', '2'],
    [
      ['σ² = Σx²/N − x̄², where x̄ = Σx/N.', 'σ² = Σx²/N − x̄², dengan x̄ = Σx/N.'],
      ['x̄ = 60 ÷ 10 = 6, and Σx²/N = 400 ÷ 10 = 40.', 'x̄ = 60 ÷ 10 = 6, dan Σx²/N = 400 ÷ 10 = 40.'],
    ],
    ['σ² = 40 − 6² = **4**. 40 forgets to subtract x̄²; 2 is the standard deviation, not the variance.', 'σ² = 40 − 6² = **4**. 40 terlupa menolak x̄²; 2 ialah sisihan piawai, bukan varians.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['N', 'Σx', 'Σx²'], rows: [['10', '60', '400']] }, work: [{ label: L('Mean', 'Min'), expr: 'x̄ = 60 ÷ 10 = 6' }, { expr: 'σ² = 400 ÷ 10 − 6²' }, { expr: '= 40 − 36 = 4' }] }),

  q('m4c8_11', '8.2', 'advance', VSD,
    ['Find the **standard deviation** of the data in **Table 1**.', 'Cari **sisihan piawai** bagi data dalam **Jadual 1**.'],
    ['2.83', '8', '6', '3.16'],
    [
      ['Mean = (2 + 4 + 6 + 8 + 10) ÷ 5 = 6.', 'Min = (2 + 4 + 6 + 8 + 10) ÷ 5 = 6.'],
      ['Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40, so σ² = 40 ÷ 5 = 8.', 'Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40, maka σ² = 40 ÷ 5 = 8.'],
    ],
    ['σ = √8 = **2.83**. 8 is the variance; 6 is the mean; 3.16 divides by 4 instead of 5.', 'σ = √8 = **2.83**. 8 ialah varians; 6 ialah min; 3.16 membahagi dengan 4 dan bukan 5.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Data', 'Data'), '', '', '', '', ''], rows: [['x', '2', '4', '6', '8', '10']] }, work: [{ label: L('Mean', 'Min'), expr: 'x̄ = 30 ÷ 5 = 6' }, { expr: 'Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40' }, { expr: 'σ² = 40 ÷ 5 = 8' }, { expr: 'σ = √8 = 2.83' }] }),

  q('m4c8_12', '8.2', 'refresh', ['8.2 Effect of Changing Data', '8.2 Kesan Perubahan Data'],
    ['**Table 1** shows the mean and standard deviation of a set of data. **5 is added** to every value. Find the new standard deviation.', '**Jadual 1** menunjukkan min dan sisihan piawai satu set data. **5 ditambah** kepada setiap nilai. Cari sisihan piawai yang baharu.'],
    ['3', '8', '13', '15'],
    [
      ['Adding the same number moves every value along by 5.', 'Menambah nombor yang sama mengalihkan setiap nilai sebanyak 5.'],
      ['Does the spread between the values change?', 'Adakah sebaran antara nilai berubah?'],
    ],
    ['Every value shifts by 5, so the spread is the same: σ stays **3**. The mean becomes 13; 8 wrongly adds 5 to σ; 15 multiplies σ by 5.', 'Setiap nilai beralih sebanyak 5, maka sebarannya sama: σ kekal **3**. Min menjadi 13; 8 tersilap menambah 5 kepada σ; 15 mendarab σ dengan 5.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Mean', 'Min'), L('Standard deviation', 'Sisihan piawai')], rows: [['8', '3']] } }),

  q('m4c8_13', '8.2', 'advance', BOX,
    ['**Diagram 1** shows box plots of the marks of two groups, P and Q. Which statement is true?', '**Rajah 1** menunjukkan plot kotak bagi markah dua kumpulan, P dan Q. Pernyataan manakah yang benar?'],
    [['P has the larger interquartile range.', 'P mempunyai julat antara kuartil yang lebih besar.'], ['Q has the larger interquartile range.', 'Q mempunyai julat antara kuartil yang lebih besar.'], ['P and Q have the same median.', 'P dan Q mempunyai median yang sama.'], ['Q has the larger range.', 'Q mempunyai julat yang lebih besar.']],
    [
      ['P: Q₁ = 20, Q₃ = 35. Q: Q₁ = 25, Q₃ = 35.', 'P: Q₁ = 20, Q₃ = 35. Q: Q₁ = 25, Q₃ = 35.'],
      ['Compare the widths of the boxes.', 'Bandingkan lebar kotak.'],
    ],
    ['IQR of P = 35 − 20 = 15 and of Q = 35 − 25 = 10, so **P has the larger IQR**. The medians are 25 and 30; P also has the larger range (35 against 25).', 'Julat antara kuartil P = 35 − 20 = 15 dan Q = 35 − 25 = 10, maka **P mempunyai julat antara kuartil lebih besar**. Median ialah 25 dan 30; P juga mempunyai julat lebih besar (35 berbanding 25).'],
    { figure: boxPlot([{ five: [10, 20, 25, 35, 45], label: 'P' }, { five: [15, 25, 30, 35, 40], label: 'Q' }], { x: [0, 50], step: 5 }) }),

  q('m4c8_14', '8.2', 'advance', ['8.2 Outliers', '8.2 Pencilan'],
    ['**Table 1** shows the number of text messages sent by 7 pupils in one day. Which measure of dispersion is the **most suitable** for this data?', '**Jadual 1** menunjukkan bilangan mesej teks yang dihantar oleh 7 murid dalam sehari. Sukatan serakan manakah yang **paling sesuai** bagi data ini?'],
    [['Interquartile range', 'Julat antara kuartil'], ['Range', 'Julat'], ['Standard deviation', 'Sisihan piawai'], ['Variance', 'Varians']],
    [
      ['One value, 30, is far from the others. It is an outlier.', 'Satu nilai, 30, jauh daripada yang lain. Ia ialah pencilan.'],
      ['Which measure uses only the middle half of the data?', 'Sukatan manakah hanya menggunakan separuh data di tengah?'],
    ],
    ['The **interquartile range** uses Q₁ and Q₃ only, so the outlier 30 does not affect it. The range uses 30 directly, and the variance and standard deviation use every value.', '**Julat antara kuartil** hanya menggunakan Q₁ dan Q₃, maka pencilan 30 tidak mempengaruhinya. Julat terus menggunakan 30, manakala varians dan sisihan piawai menggunakan setiap nilai.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Pupil', 'Murid'), '1', '2', '3', '4', '5', '6', '7'], rows: [[L('Messages', 'Mesej'), '4', '5', '5', '6', '7', '8', '30']] } }),
])

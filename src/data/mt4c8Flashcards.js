import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 8: MEASURES OF DISPERSION FOR UNGROUPED DATA
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c8f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C8_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'dspread', label: L('Spread & plots', 'Sebaran & plot') },
  { id: 'drange', label: L('Range & quartiles', 'Julat & kuartil') },
  { id: 'dvar', label: L('Variance & SD', 'Varians & sisihan piawai') },
  { id: 'dbox', label: L('Box plots & outliers', 'Plot kotak & pencilan') },
  { id: 'dchange', label: L('Change & compare', 'Ubah & banding') },
]

const S = ['8.1 Dispersion', '8.1 Serakan']
const R = ['8.2 Range and Quartiles', '8.2 Julat dan Kuartil']
const V = ['8.2 Variance and Standard Deviation', '8.2 Varians dan Sisihan Piawai']
const B = ['8.2 Box Plots and Outliers', '8.2 Plot Kotak dan Pencilan']
const C = ['8.2 Changing and Comparing Data', '8.2 Mengubah dan Membanding Data']

export const MT4C8_FLASHCARDS = [
  /* ---------- Spread & plots ---------- */
  f('m4c8f_1', 'dspread', S, ['Dispersion', 'Serakan'], ['How spread out the data values are', 'Betapa tersebarnya nilai-nilai data'], null),
  f('m4c8f_2', 'dspread', S, ['Small dispersion means', 'Serakan kecil bermaksud'], ['Values close together\n(consistent)', 'Nilai rapat antara satu sama lain\n(konsisten)'], null),
  f('m4c8f_3', 'dspread', S, ['Large dispersion means', 'Serakan besar bermaksud'], ['Values far apart\n(less consistent)', 'Nilai berjauhan\n(kurang konsisten)'], null),
  f('m4c8f_4', 'dspread', S, ['Four measures of dispersion in Form 4', 'Empat sukatan serakan dalam Tingkatan 4'], ['Range, interquartile range\nVariance, standard deviation', 'Julat, julat antara kuartil\nVarians, sisihan piawai'], null),
  f('m4c8f_5', 'dspread', S, ['Is the mean a measure of dispersion?', 'Adakah min sukatan serakan?'], ['No: it is a measure of central tendency', 'Tidak: ia sukatan kecenderungan memusat'], null),
  f('m4c8f_6', 'dspread', S, ['Dot plot', 'Plot titik'], ['One dot per value above a number line', 'Satu titik bagi setiap nilai di atas garis nombor'], null),
  f('m4c8f_7', 'dspread', S, ['Tall, narrow stack of dots', 'Timbunan titik tinggi dan sempit'], ['Small dispersion', 'Serakan kecil'], null),
  f('m4c8f_8', 'dspread', S, ['Stem-and-leaf: 4 | 7', 'Batang-dan-daun: 4 | 7'], ['47 (stem = tens, leaf = ones)', '47 (batang = puluh, daun = sa)'], ['Always read the key.', 'Sentiasa baca kekunci.']),
  f('m4c8f_9', 'dspread', S, ['Leaves in a stem-and-leaf plot', 'Daun dalam plot batang-dan-daun'], ['Written in ascending order\nRepeats included', 'Ditulis secara menaik\nTermasuk ulangan'], null),
  f('m4c8f_10', 'dspread', S, ['Back-to-back stem-and-leaf plot', 'Plot batang-dan-daun bertolak belakang'], ['Two data sets sharing one column of stems', 'Dua set data berkongsi satu lajur batang'], null),
  f('m4c8f_11', 'dspread', S, ['Reading the left side of a back-to-back plot', 'Membaca sebelah kiri plot bertolak belakang'], ['Leaves go outwards: read right to left', 'Daun mengarah ke luar: baca dari kanan ke kiri'], null),
  f('m4c8f_12', 'dspread', S, ['Comparing two sets quickly', 'Membanding dua set dengan cepat'], ['Smaller spread = more consistent', 'Sebaran lebih kecil = lebih konsisten'], null),

  /* ---------- Range & quartiles ---------- */
  f('m4c8f_13', 'drange', R, ['Range', 'Julat'], ['Largest value − smallest value', 'Nilai terbesar − nilai terkecil'], null),
  f('m4c8f_14', 'drange', R, ['Range of 3, 8, 15, 21', 'Julat bagi 3, 8, 15, 21'], ['18', '18'], null),
  f('m4c8f_15', 'drange', R, ['Weakness of the range', 'Kelemahan julat'], ['Affected by one extreme value', 'Dipengaruhi oleh satu nilai ekstrem'], null),
  f('m4c8f_16', 'drange', R, ['First step before finding quartiles', 'Langkah pertama sebelum mencari kuartil'], ['Arrange the data in ascending order', 'Susun data secara menaik'], null),
  f('m4c8f_17', 'drange', R, ['First quartile, Q₁', 'Kuartil pertama, Q₁'], ['The value ¼ of the way through the ordered data', 'Nilai pada ¼ data tersusun'], null),
  f('m4c8f_18', 'drange', R, ['Third quartile, Q₃', 'Kuartil ketiga, Q₃'], ['The value ¾ of the way through the ordered data', 'Nilai pada ¾ data tersusun'], null),
  f('m4c8f_19', 'drange', R, ['Second quartile, Q₂', 'Kuartil kedua, Q₂'], ['The median', 'Median'], null),
  f('m4c8f_20', 'drange', R, ['Position of Q₁ for 7 values', 'Kedudukan Q₁ bagi 7 nilai'], ['2nd value: ¼(7 + 1)', 'Nilai ke-2: ¼(7 + 1)'], null),
  f('m4c8f_21', 'drange', R, ['Position of Q₃ for 11 values', 'Kedudukan Q₃ bagi 11 nilai'], ['9th value: ¾(11 + 1)', 'Nilai ke-9: ¾(11 + 1)'], null),
  f('m4c8f_22', 'drange', R, ['Interquartile range', 'Julat antara kuartil'], ['Q₃ − Q₁', 'Q₃ − Q₁'], null),
  f('m4c8f_23', 'drange', R, ['What the IQR covers', 'Apa yang diliputi julat antara kuartil'], ['The middle 50% of the data', '50% data di tengah'], null),
  f('m4c8f_24', 'drange', R, ['Why the IQR suits data with outliers', 'Mengapa julat antara kuartil sesuai bagi data dengan pencilan'], ['It ignores the lowest and highest quarters', 'Ia mengabaikan suku terendah dan tertinggi'], null),

  /* ---------- Variance & SD ---------- */
  f('m4c8f_25', 'dvar', V, ['Variance (definition formula)', 'Varians (rumus takrif)'], ['σ² = Σ(x − x̄)² ÷ N', 'σ² = Σ(x − x̄)² ÷ N'], null),
  f('m4c8f_26', 'dvar', V, ['Variance (quick formula)', 'Varians (rumus ringkas)'], ['σ² = Σx²/N − x̄²', 'σ² = Σx²/N − x̄²'], null),
  f('m4c8f_27', 'dvar', V, ['Standard deviation', 'Sisihan piawai'], ['σ = √variance', 'σ = √varians'], null),
  f('m4c8f_28', 'dvar', V, ['Symbol for the mean', 'Simbol bagi min'], ['x̄ = Σx ÷ N', 'x̄ = Σx ÷ N'], null),
  f('m4c8f_29', 'dvar', V, ['Σx² means', 'Σx² bermaksud'], ['Square each value, then add', 'Kuasaduakan setiap nilai, kemudian tambah'], ['Not (Σx)².', 'Bukan (Σx)².']),
  f('m4c8f_30', 'dvar', V, ['N = 10, Σx = 60, Σx² = 400: variance', 'N = 10, Σx = 60, Σx² = 400: varians'], ['40 − 36 = 4', '40 − 36 = 4'], null),
  f('m4c8f_31', 'dvar', V, ['Variance 9: standard deviation', 'Varians 9: sisihan piawai'], ['3', '3'], null),
  f('m4c8f_32', 'dvar', V, ['Standard deviation 5: variance', 'Sisihan piawai 5: varians'], ['25', '25'], null),
  f('m4c8f_33', 'dvar', V, ['Variance of 2, 4, 6, 8, 10', 'Varians bagi 2, 4, 6, 8, 10'], ['8', '8'], null),
  f('m4c8f_34', 'dvar', V, ['Standard deviation of 7, 7, 7, 7', 'Sisihan piawai bagi 7, 7, 7, 7'], ['0 (no spread)', '0 (tiada sebaran)'], null),
  f('m4c8f_35', 'dvar', V, ['Can σ be negative?', 'Bolehkah σ negatif?'], ['No: σ ≥ 0', 'Tidak: σ ≥ 0'], null),
  f('m4c8f_36', 'dvar', V, ['Unit of the standard deviation', 'Unit sisihan piawai'], ['Same unit as the data', 'Unit yang sama dengan data'], ['Variance is in unit².', 'Varians dalam unit².']),

  /* ---------- Box plots & outliers ---------- */
  f('m4c8f_37', 'dbox', B, ['Five values in a box plot', 'Lima nilai dalam plot kotak'], ['Minimum, Q₁, median, Q₃, maximum', 'Minimum, Q₁, median, Q₃, maksimum'], null),
  f('m4c8f_38', 'dbox', B, ['Width of the box', 'Lebar kotak'], ['The interquartile range', 'Julat antara kuartil'], null),
  f('m4c8f_39', 'dbox', B, ['Line inside the box', 'Garis di dalam kotak'], ['The median', 'Median'], null),
  f('m4c8f_40', 'dbox', B, ['End to end of the whiskers', 'Hujung ke hujung misai'], ['The range', 'Julat'], null),
  f('m4c8f_41', 'dbox', B, ['Data from Q₁ to Q₃', 'Data dari Q₁ hingga Q₃'], ['50% of the data', '50% data'], null),
  f('m4c8f_42', 'dbox', B, ['Data in each whisker', 'Data dalam setiap misai'], ['25% of the data', '25% data'], null),
  f('m4c8f_43', 'dbox', B, ['Wider box', 'Kotak lebih lebar'], ['Larger interquartile range\n(more dispersed middle half)', 'Julat antara kuartil lebih besar\n(separuh tengah lebih terserak)'], null),
  f('m4c8f_44', 'dbox', B, ['Outlier', 'Pencilan'], ['A value very far from the rest', 'Nilai yang sangat jauh daripada yang lain'], null),
  f('m4c8f_45', 'dbox', B, ['Lower limit for outliers', 'Had bawah pencilan'], ['Q₁ − 1.5 × IQR', 'Q₁ − 1.5 × IQR'], null),
  f('m4c8f_46', 'dbox', B, ['Upper limit for outliers', 'Had atas pencilan'], ['Q₃ + 1.5 × IQR', 'Q₃ + 1.5 × IQR'], null),
  f('m4c8f_47', 'dbox', B, ['Q₁ = 20, Q₃ = 30: outlier limits', 'Q₁ = 20, Q₃ = 30: had pencilan'], ['Below 5\nAbove 45', 'Bawah 5\nAtas 45'], null),
  f('m4c8f_48', 'dbox', B, ['Removing a large outlier: σ', 'Mengeluarkan pencilan besar: σ'], ['Decreases', 'Berkurang'], null),

  /* ---------- Change & compare ---------- */
  f('m4c8f_49', 'dchange', C, ['Add k to every value: mean', 'Tambah k kepada setiap nilai: min'], ['Increases by k', 'Bertambah k'], null),
  f('m4c8f_50', 'dchange', C, ['Add k to every value: range, IQR, σ', 'Tambah k kepada setiap nilai: julat, IQR, σ'], ['No change', 'Tidak berubah'], null),
  f('m4c8f_51', 'dchange', C, ['Add k to every value: variance', 'Tambah k kepada setiap nilai: varians'], ['No change', 'Tidak berubah'], null),
  f('m4c8f_52', 'dchange', C, ['Multiply every value by k: mean', 'Darab setiap nilai dengan k: min'], ['Multiplied by k', 'Didarab dengan k'], null),
  f('m4c8f_53', 'dchange', C, ['Multiply every value by k: range, IQR, σ', 'Darab setiap nilai dengan k: julat, IQR, σ'], ['Multiplied by k', 'Didarab dengan k'], null),
  f('m4c8f_54', 'dchange', C, ['Multiply every value by k: variance', 'Darab setiap nilai dengan k: varians'], ['Multiplied by k²', 'Didarab dengan k²'], null),
  f('m4c8f_55', 'dchange', C, ['σ = 2, every value × 3: new σ', 'σ = 2, setiap nilai × 3: σ baharu'], ['6', '6'], null),
  f('m4c8f_56', 'dchange', C, ['σ = 2, every value × 3: new variance', 'σ = 2, setiap nilai × 3: varians baharu'], ['36', '36'], null),
  f('m4c8f_57', 'dchange', C, ['More consistent of two sets', 'Lebih konsisten antara dua set'], ['The one with the smaller σ (or IQR)', 'Yang mempunyai σ (atau IQR) lebih kecil'], null),
  f('m4c8f_58', 'dchange', C, ['Best measure when there are outliers', 'Sukatan terbaik apabila ada pencilan'], ['Interquartile range', 'Julat antara kuartil'], null),
  f('m4c8f_59', 'dchange', C, ['Measure that uses every value', 'Sukatan yang menggunakan setiap nilai'], ['Variance and standard deviation', 'Varians dan sisihan piawai'], null),
  f('m4c8f_60', 'dchange', C, ['Same mean, different σ', 'Min sama, σ berbeza'], ['Same centre, different spread', 'Pusat sama, sebaran berbeza'], null),
]

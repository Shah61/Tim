import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 1
   QUADRATIC FUNCTIONS AND EQUATIONS IN ONE VARIABLE
   One idea per card; "\n" puts each part of an answer on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with m4c1f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C1_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'qexpr', label: L('Quadratic expressions', 'Ungkapan kuadratik') },
  { id: 'qshape', label: L('Shape of the graph', 'Bentuk graf') },
  { id: 'qabc', label: L('Effects of a, b, c', 'Kesan a, b, c') },
  { id: 'qsolve', label: L('Roots & solving', 'Punca & penyelesaian') },
  { id: 'qform', label: L('Forming equations', 'Membentuk persamaan') },
]

const E = ['1.1 Expressions', '1.1 Ungkapan']
const G = ['1.1 Graphs', '1.1 Graf']
const A = ['1.1 a, b and c', '1.1 a, b dan c']
const S = ['1.1 Roots', '1.1 Punca']
const F = ['1.1 Word problems', '1.1 Masalah bercerita']

export const MT4C1_FLASHCARDS = [
  /* ---------- Quadratic expressions ---------- */
  f('m4c1f_1', 'qexpr', E, ['General form of a quadratic expression', 'Bentuk am ungkapan kuadratik'], ['ax² + bx + c\na ≠ 0', 'ax² + bx + c\na ≠ 0'], ['a, b and c are constants.', 'a, b dan c ialah pemalar.']),
  f('m4c1f_2', 'qexpr', E, ['Highest power in a quadratic expression', 'Kuasa tertinggi dalam ungkapan kuadratik'], ['2', '2'], null),
  f('m4c1f_3', 'qexpr', E, ['How many variables does it have?', 'Berapakah bilangan pemboleh ubahnya?'], ['One', 'Satu'], ['x² + xy has two, so it is not one.', 'x² + xy ada dua, jadi bukan.']),
  f('m4c1f_4', 'qexpr', E, ['Why must a ≠ 0?', 'Mengapa a ≠ 0?'], ['If a = 0 there is no x² term\nIt becomes linear', 'Jika a = 0 tiada sebutan x²\nIa menjadi linear'], null),
  f('m4c1f_5', 'qexpr', E, ['Can b or c be 0?', 'Bolehkah b atau c bernilai 0?'], ['Yes\nx² − 9 (b = 0) and 2x² + x (c = 0) are quadratic', 'Ya\nx² − 9 (b = 0) dan 2x² + x (c = 0) ialah kuadratik'], null),
  f('m4c1f_6', 'qexpr', E, ['Is 3/x² + 1 quadratic?', 'Adakah 3/x² + 1 kuadratik?'], ['No\n3/x² = 3x⁻², a negative power', 'Tidak\n3/x² = 3x⁻², kuasa negatif'], null),
  f('m4c1f_7', 'qexpr', E, ['Is √x + x² quadratic?', 'Adakah √x + x² kuadratik?'], ['No\n√x = x^½, not a whole-number power', 'Tidak\n√x = x^½, bukan kuasa nombor bulat'], null),
  f('m4c1f_8', 'qexpr', E, ['Is ½x² − 3 quadratic?', 'Adakah ½x² − 3 kuadratik?'], ['Yes\nA fraction coefficient is fine', 'Ya\nPekali pecahan dibenarkan'], null),
  f('m4c1f_9', 'qexpr', E, ['Is (x + 1)(x − 4) quadratic?', 'Adakah (x + 1)(x − 4) kuadratik?'], ['Yes\nIt expands to x² − 3x − 4', 'Ya\nIa dikembangkan menjadi x² − 3x − 4'], ['Expand before deciding.', 'Kembangkan sebelum membuat keputusan.']),
  f('m4c1f_10', 'qexpr', E, ['a, b, c of 5 − 2x²', 'a, b, c bagi 5 − 2x²'], ['a = −2\nb = 0\nc = 5', 'a = −2\nb = 0\nc = 5'], ['a goes with x², wherever it is written.', 'a bersama x², di mana-mana ia ditulis.']),
  f('m4c1f_11', 'qexpr', E, ['a, b, c of 4x − x²', 'a, b, c bagi 4x − x²'], ['a = −1\nb = 4\nc = 0', 'a = −1\nb = 4\nc = 0'], null),
  f('m4c1f_12', 'qexpr', E, ['What type of relation is a quadratic function?', 'Apakah jenis hubungan fungsi kuadratik?'], ['Many-to-one', 'Banyak kepada satu'], ['x = 2 and x = −2 give the same x².', 'x = 2 dan x = −2 memberi x² yang sama.']),
  f('m4c1f_13', 'qexpr', E, ['Function notation for y = x² − 3x', 'Tatatanda fungsi bagi y = x² − 3x'], ['f(x) = x² − 3x\nor f : x → x² − 3x', 'f(x) = x² − 3x\natau f : x → x² − 3x'], null),

  /* ---------- Shape of the graph ---------- */
  f('m4c1f_14', 'qshape', G, ['Name of the curve of a quadratic function', 'Nama lengkung fungsi kuadratik'], ['Parabola', 'Parabola'], null),
  f('m4c1f_15', 'qshape', G, ['Shape when a > 0', 'Bentuk apabila a > 0'], ['∪\nOpens upwards', '∪\nTerbuka ke atas'], ['"Smile": a positive.', '"Senyum": a positif.']),
  f('m4c1f_16', 'qshape', G, ['Shape when a < 0', 'Bentuk apabila a < 0'], ['∩\nOpens downwards', '∩\nTerbuka ke bawah'], null),
  f('m4c1f_17', 'qshape', G, ['A ∪ graph has a …', 'Graf ∪ mempunyai …'], ['Minimum point', 'Titik minimum'], null),
  f('m4c1f_18', 'qshape', G, ['A ∩ graph has a …', 'Graf ∩ mempunyai …'], ['Maximum point', 'Titik maksimum'], null),
  f('m4c1f_19', 'qshape', G, ['What is the axis of symmetry?', 'Apakah paksi simetri?'], ['The vertical line through the maximum or minimum point', 'Garis mencancang melalui titik maksimum atau minimum'], null),
  f('m4c1f_20', 'qshape', G, ['Axis of symmetry from roots p and q', 'Paksi simetri daripada punca p dan q'], ['x = (p + q) ÷ 2', 'x = (p + q) ÷ 2'], ['Halfway between the roots.', 'Di tengah-tengah antara punca.']),
  f('m4c1f_21', 'qshape', G, ['Axis of symmetry from y = ax² + bx + c', 'Paksi simetri daripada y = ax² + bx + c'], ['x = −b ÷ 2a', 'x = −b ÷ 2a'], null),
  f('m4c1f_22', 'qshape', G, ['How do you write the axis of symmetry?', 'Bagaimana menulis paksi simetri?'], ['x = k\nIt is a vertical line', 'x = k\nIa garis mencancang'], ['Never y = k.', 'Bukan y = k.']),
  f('m4c1f_23', 'qshape', G, ['Turning point of y = x² − 4', 'Titik pusingan y = x² − 4'], ['(0, −4)\nMinimum', '(0, −4)\nMinimum'], null),
  f('m4c1f_24', 'qshape', G, ['Turning point of y = −x² + 9', 'Titik pusingan y = −x² + 9'], ['(0, 9)\nMaximum', '(0, 9)\nMaksimum'], null),
  f('m4c1f_25', 'qshape', G, ['How to find the y-value of the turning point', 'Cara mencari nilai y titik pusingan'], ['Put the axis value of x into the function', 'Gantikan nilai x paksi ke dalam fungsi'], null),
  f('m4c1f_26', 'qshape', G, ['Two points with the same y-value are …', 'Dua titik dengan nilai y yang sama ialah …'], ['Mirror images in the axis of symmetry', 'Imej cermin pada paksi simetri'], null),

  /* ---------- Effects of a, b, c ---------- */
  f('m4c1f_27', 'qabc', A, ['What does the sign of a decide?', 'Apakah yang ditentukan oleh tanda a?'], ['Whether the graph opens up or down', 'Sama ada graf terbuka ke atas atau ke bawah'], null),
  f('m4c1f_28', 'qabc', A, ['What does the size of |a| decide?', 'Apakah yang ditentukan oleh saiz |a|?'], ['How wide the graph is', 'Kelebaran graf'], null),
  f('m4c1f_29', 'qabc', A, ['|a| gets bigger: the graph gets …', '|a| semakin besar: graf menjadi …'], ['Narrower', 'Lebih sempit'], null),
  f('m4c1f_30', 'qabc', A, ['|a| gets smaller: the graph gets …', '|a| semakin kecil: graf menjadi …'], ['Wider', 'Lebih lebar'], null),
  f('m4c1f_31', 'qabc', A, ['Which is narrower: y = 4x² or y = ¼x²?', 'Yang manakah lebih sempit: y = 4x² atau y = ¼x²?'], ['y = 4x²', 'y = 4x²'], null),
  f('m4c1f_32', 'qabc', A, ['What does c tell you?', 'Apakah yang diberitahu oleh c?'], ['The y-intercept', 'Pintasan-y'], ['Put x = 0: y = c.', 'Gantikan x = 0: y = c.']),
  f('m4c1f_33', 'qabc', A, ['Changing c moves the graph …', 'Mengubah c menggerakkan graf …'], ['Up or down\nThe shape stays the same', 'Ke atas atau ke bawah\nBentuknya tetap sama'], null),
  f('m4c1f_34', 'qabc', A, ['b = 0: where is the axis of symmetry?', 'b = 0: di manakah paksi simetri?'], ['The y-axis (x = 0)', 'Paksi-y (x = 0)'], null),
  f('m4c1f_35', 'qabc', A, ['a and b have the same sign: the axis is …', 'a dan b sama tanda: paksi berada …'], ['To the left of the y-axis', 'Di sebelah kiri paksi-y'], ['x = −b ÷ 2a is negative.', 'x = −b ÷ 2a adalah negatif.']),
  f('m4c1f_36', 'qabc', A, ['a and b have opposite signs: the axis is …', 'a dan b berlainan tanda: paksi berada …'], ['To the right of the y-axis', 'Di sebelah kanan paksi-y'], null),
  f('m4c1f_37', 'qabc', A, ['y-intercept of y = 2x² − 5x + 7', 'Pintasan-y bagi y = 2x² − 5x + 7'], ['7', '7'], null),
  f('m4c1f_38', 'qabc', A, ['y = x² + 3 compared with y = x²', 'y = x² + 3 berbanding y = x²'], ['Same shape\nMoved up 3 units', 'Bentuk sama\nBeranjak 3 unit ke atas'], null),
  f('m4c1f_39', 'qabc', A, ['y = −x² compared with y = x²', 'y = −x² berbanding y = x²'], ['Reflected in the x-axis', 'Dipantulkan pada paksi-x'], null),

  /* ---------- Roots & solving ---------- */
  f('m4c1f_40', 'qsolve', S, ['General form of a quadratic equation', 'Bentuk am persamaan kuadratik'], ['ax² + bx + c = 0', 'ax² + bx + c = 0'], null),
  f('m4c1f_41', 'qsolve', S, ['What is a root?', 'Apakah punca?'], ['A value of x that makes the equation true', 'Nilai x yang menjadikan persamaan benar'], null),
  f('m4c1f_42', 'qsolve', S, ['Where are the roots on the graph?', 'Di manakah punca pada graf?'], ['Where the graph cuts the x-axis', 'Tempat graf memotong paksi-x'], ['There, y = 0.', 'Di situ, y = 0.']),
  f('m4c1f_43', 'qsolve', S, ['Most roots a quadratic equation can have', 'Bilangan maksimum punca persamaan kuadratik'], ['2', '2'], null),
  f('m4c1f_44', 'qsolve', S, ['First step before factorising', 'Langkah pertama sebelum memfaktorkan'], ['Make one side 0', 'Jadikan satu belah 0'], null),
  f('m4c1f_45', 'qsolve', S, ['If (x − p)(x − q) = 0, then …', 'Jika (x − p)(x − q) = 0, maka …'], ['x = p or x = q', 'x = p atau x = q'], null),
  f('m4c1f_46', 'qsolve', S, ['Roots of (x + 3)(x − 5) = 0', 'Punca bagi (x + 3)(x − 5) = 0'], ['x = −3 or x = 5', 'x = −3 atau x = 5'], ['Signs flip: +3 in the bracket gives −3.', 'Tanda bertukar: +3 dalam kurungan memberi −3.']),
  f('m4c1f_47', 'qsolve', S, ['Roots of (2x − 1)(x + 4) = 0', 'Punca bagi (2x − 1)(x + 4) = 0'], ['x = ½ or x = −4', 'x = ½ atau x = −4'], null),
  f('m4c1f_48', 'qsolve', S, ['Solve x² − 16 = 0', 'Selesaikan x² − 16 = 0'], ['x = 4 or x = −4', 'x = 4 atau x = −4'], ['Difference of squares: (x − 4)(x + 4).', 'Beza dua kuasa dua: (x − 4)(x + 4).']),
  f('m4c1f_49', 'qsolve', S, ['Solve x² = 5x', 'Selesaikan x² = 5x'], ['x = 0 or x = 5', 'x = 0 atau x = 5'], ['Never divide by x: you lose x = 0.', 'Jangan bahagi dengan x: x = 0 hilang.']),
  f('m4c1f_50', 'qsolve', S, ['Factorise x² − 7x + 12', 'Faktorkan x² − 7x + 12'], ['(x − 3)(x − 4)', '(x − 3)(x − 4)'], ['−3 × −4 = 12 and −3 + −4 = −7.', '−3 × −4 = 12 dan −3 + −4 = −7.']),
  f('m4c1f_51', 'qsolve', S, ['Factorise x² + 2x − 15', 'Faktorkan x² + 2x − 15'], ['(x + 5)(x − 3)', '(x + 5)(x − 3)'], null),
  f('m4c1f_52', 'qsolve', S, ['How to check a root', 'Cara menyemak punca'], ['Substitute it\nThe left side must equal 0', 'Gantikan nilai itu\nSebelah kiri mesti sama dengan 0'], null),

  /* ---------- Forming equations ---------- */
  f('m4c1f_53', 'qform', F, ['Area of a rectangle, length (x + 3), width x', 'Luas segi empat tepat, panjang (x + 3), lebar x'], ['x(x + 3) = x² + 3x', 'x(x + 3) = x² + 3x'], null),
  f('m4c1f_54', 'qform', F, ['Two consecutive integers', 'Dua integer berturutan'], ['x and x + 1', 'x dan x + 1'], null),
  f('m4c1f_55', 'qform', F, ['Two consecutive even (or odd) numbers', 'Dua nombor genap (atau ganjil) berturutan'], ['x and x + 2', 'x dan x + 2'], null),
  f('m4c1f_56', 'qform', F, ['Frame of even width x around an a × b photo: outside size', 'Bingkai lebar x di sekeliling foto a × b: saiz luar'], ['(a + 2x) by (b + 2x)', '(a + 2x) kali (b + 2x)'], ['The frame is on BOTH sides.', 'Bingkai ada pada KEDUA-DUA sisi.']),
  f('m4c1f_57', 'qform', F, ['Right-angled triangle: which rule?', 'Segi tiga bersudut tegak: petua mana?'], ['Pythagoras\nshorter² + shorter² = hypotenuse²', 'Pythagoras\npendek² + pendek² = hipotenus²'], null),
  f('m4c1f_58', 'qform', F, ['Area of a triangle', 'Luas segi tiga'], ['½ × base × height', '½ × tapak × tinggi'], null),
  f('m4c1f_59', 'qform', F, ['A length works out as −6 or 4. Which is the answer?', 'Panjang didapati −6 atau 4. Yang manakah jawapannya?'], ['4\nA length cannot be negative', '4\nPanjang tidak boleh negatif'], null),
  f('m4c1f_60', 'qform', F, ['A ball\'s height h = −5t² + 20t. When does it land?', 'Tinggi bola h = −5t² + 20t. Bilakah ia mendarat?'], ['When h = 0\nt = 4 s', 'Apabila h = 0\nt = 4 s'], ['t = 0 is the moment it is kicked.', 't = 0 ialah ketika ia ditendang.']),
  f('m4c1f_61', 'qform', F, ['When is a thrown object highest?', 'Bilakah objek yang dilontar paling tinggi?'], ['At the axis of symmetry', 'Pada paksi simetri'], ['Halfway between the two times h = 0.', 'Di tengah-tengah antara dua masa h = 0.']),
  f('m4c1f_62', 'qform', F, ['"The product of two numbers"', '"Hasil darab dua nombor"'], ['Multiply them', 'Darabkan'], null),
  f('m4c1f_63', 'qform', F, ['Last step of a word problem', 'Langkah terakhir masalah bercerita'], ['Reject the answer that makes no sense\nAnswer the question asked', 'Tolak jawapan yang tidak munasabah\nJawab soalan yang ditanya'], ['Asked for the length? Give the length, not x.', 'Ditanya panjang? Beri panjang, bukan x.']),
  f('m4c1f_64', 'qform', F, ['Square of side (x + 2) has area 49. Find x.', 'Segi empat sama sisi (x + 2) luasnya 49. Cari x.'], ['x + 2 = 7\nx = 5', 'x + 2 = 7\nx = 5'], null),
]

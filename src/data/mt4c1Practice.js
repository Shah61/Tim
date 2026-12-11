import { L } from './dsl.js'
import { mq, quadFig } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 1 · Subtopic practice
   1.1 Quadratic Functions and Equations · m4c1_15 – m4c1_29 (15 questions)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.quad.func')
const TABLE1 = L('Table 1', 'Jadual 1')
const OR = (a, b) => [`${a} or ${b}`, `${a} atau ${b}`]

export const MT4C1_PRACTICE = Object.fromEntries([
  q('m4c1_15', '1.1', 'refresh', ['1.1 Not Quadratic', '1.1 Bukan Kuadratik'],
    ['Which of the following is **not** a quadratic expression?', 'Antara berikut, yang manakah **bukan** ungkapan kuadratik?'],
    ['3x² + 2/x', '7 − x²', '½x² + x', '4x(x − 1)'],
    [
      ['Every power of x must be a whole number, and the highest must be 2.', 'Setiap kuasa x mesti nombor bulat, dan yang tertinggi mesti 2.'],
      ['2/x is 2x⁻¹: a negative power. Expand 4x(x − 1) before you decide.', '2/x ialah 2x⁻¹: kuasa negatif. Kembangkan 4x(x − 1) sebelum membuat keputusan.'],
    ],
    ['**3x² + 2/x** has the term 2x⁻¹, so it is not quadratic. 7 − x² and ½x² + x are quadratic (a fraction coefficient is fine), and 4x(x − 1) = 4x² − 4x.', '**3x² + 2/x** ada sebutan 2x⁻¹, maka bukan kuadratik. 7 − x² dan ½x² + x ialah kuadratik (pekali pecahan dibenarkan), dan 4x(x − 1) = 4x² − 4x.']),

  q('m4c1_16', '1.1', 'refresh', ['1.1 Values of a, b and c', '1.1 Nilai a, b dan c'],
    ['For `f(x) = 3 − 4x + 2x²`, state the values of a, b and c in the general form `ax² + bx + c`.', 'Bagi `f(x) = 3 − 4x + 2x²`, nyatakan nilai a, b dan c dalam bentuk am `ax² + bx + c`.'],
    ['a = 2, b = −4, c = 3', 'a = 3, b = −4, c = 2', 'a = 2, b = 4, c = 3', 'a = −4, b = 2, c = 3'],
    [
      ['Rewrite it in order: x² term, then x term, then the constant.', 'Tulis semula mengikut susunan: sebutan x², sebutan x, kemudian pemalar.'],
      ['2x² − 4x + 3: the sign belongs to the number.', '2x² − 4x + 3: tanda ialah sebahagian daripada nombor.'],
    ],
    ['In order it is 2x² − 4x + 3, so **a = 2, b = −4, c = 3**. a is the x² coefficient, not the first number written, and b keeps its minus sign.', 'Mengikut susunan ia ialah 2x² − 4x + 3, maka **a = 2, b = −4, c = 3**. a ialah pekali x², bukan nombor pertama yang ditulis, dan b mengekalkan tanda negatif.']),

  q('m4c1_17', '1.1', 'refresh', ['1.1 Many-to-one Relation', '1.1 Hubungan Banyak kepada Satu'],
    ['**Table 1** shows some values of `f(x) = x²`. What type of relation is a quadratic function?', '**Jadual 1** menunjukkan beberapa nilai `f(x) = x²`. Apakah jenis hubungan bagi fungsi kuadratik?'],
    [['Many-to-one', 'Banyak kepada satu'], ['One-to-one', 'Satu kepada satu'], ['One-to-many', 'Satu kepada banyak'], ['Many-to-many', 'Banyak kepada banyak']],
    [
      ['Look at x = −2 and x = 2. What do they map to?', 'Lihat x = −2 dan x = 2. Kepada apa ia dipetakan?'],
      ['Two different x-values give the same f(x).', 'Dua nilai x yang berbeza memberi f(x) yang sama.'],
    ],
    ['−2 and 2 both map to 4, and −1 and 1 both map to 1, so it is **many-to-one**. Each x still has only one image, so it is never one-to-many.', '−2 dan 2 kedua-duanya dipetakan kepada 4, dan −1 serta 1 kepada 1, maka ia **banyak kepada satu**. Setiap x tetap ada satu imej sahaja, jadi ia bukan satu kepada banyak.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['x', '−2', '−1', '0', '1', '2'], rows: [['f(x)', '4', '1', '0', '1', '4']] } }),

  q('m4c1_18', '1.1', 'refresh', ['1.1 Minimum Point', '1.1 Titik Minimum'],
    ['**Diagram 1** shows the graph of `y = x² − 4`. State its **minimum point**.', '**Rajah 1** menunjukkan graf `y = x² − 4`. Nyatakan **titik minimum**nya.'],
    ['(0, −4)', '(−4, 0)', '(2, 0)', '(0, 4)'],
    [
      ['The minimum point is the lowest point of the ∪ shape.', 'Titik minimum ialah titik terendah bentuk ∪.'],
      ['It sits on the y-axis, so x = 0. Put x = 0 into the function.', 'Ia terletak pada paksi-y, maka x = 0. Gantikan x = 0 ke dalam fungsi.'],
    ],
    ['At x = 0, y = −4, so the minimum point is **(0, −4)**. (2, 0) is a root, (−4, 0) swaps the coordinates, and (0, 4) drops the minus sign.', 'Pada x = 0, y = −4, maka titik minimum ialah **(0, −4)**. (2, 0) ialah punca, (−4, 0) menukar koordinat, dan (0, 4) tertinggal tanda negatif.'],
    { figure: quadFig(1, 0, -4, { x: [-3, 3], y: [-5, 6], yt: [-4, -2, 2, 4] }) }),

  q('m4c1_19', '1.1', 'advance', ['1.1 Axis from Two Points', '1.1 Paksi daripada Dua Titik'],
    ['**Diagram 1** shows a quadratic graph passing through (−1, 7) and (5, 7). Find the equation of its axis of symmetry.', '**Rajah 1** menunjukkan graf kuadratik yang melalui (−1, 7) dan (5, 7). Cari persamaan paksi simetrinya.'],
    ['x = 2', 'x = 3', 'x = 7', 'y = 7'],
    [
      ['The two points have the same y-value, so they are mirror images.', 'Kedua-dua titik mempunyai nilai y yang sama, maka ia imej cermin.'],
      ['The axis is halfway between their x-values: (−1 + 5) ÷ 2.', 'Paksi berada di tengah-tengah nilai x: (−1 + 5) ÷ 2.'],
    ],
    ['(−1 + 5) ÷ 2 = **2**, so the axis is x = 2. x = 3 forgets the negative sign of −1; y = 7 is a horizontal line through the two points, not the axis.', '(−1 + 5) ÷ 2 = **2**, maka paksinya x = 2. x = 3 terlupa tanda negatif −1; y = 7 ialah garis mengufuk melalui dua titik itu, bukan paksi.'],
    { figure: quadFig(1, -4, 2, { x: [-2, 6], y: [-3, 9], yt: [-2, 2, 4, 6, 8], marks: [{ x: -1, y: 7, label: '(−1, 7)', dx: -8, dy: 4, anchor: 'end' }, { x: 5, y: 7, label: '(5, 7)', dx: 7, dy: 4 }] }) }),

  q('m4c1_20', '1.1', 'refresh', ['1.1 Widest Graph', '1.1 Graf Paling Lebar'],
    ['Which of these graphs is the **widest**?', 'Antara graf berikut, yang manakah paling **lebar**?'],
    ['y = ¼x²', 'y = x²', 'y = 2x²', 'y = 5x²'],
    [
      ['The size of a controls how quickly the curve rises.', 'Saiz a menentukan betapa cepat lengkung naik.'],
      ['A smaller |a| rises more slowly, so the curve is wider.', '|a| yang lebih kecil naik lebih perlahan, maka lengkung lebih lebar.'],
    ],
    ['**y = ¼x²** has the smallest a, so it rises slowest and is widest. y = 5x² is the narrowest.', '**y = ¼x²** mempunyai a paling kecil, maka ia naik paling perlahan dan paling lebar. y = 5x² paling sempit.']),

  q('m4c1_21', '1.1', 'advance', ['1.1 Signs of a, b and c', '1.1 Tanda a, b dan c'],
    ['**Diagram 1** shows the graph of `y = ax² + bx + c`. Its minimum point is to the **right** of the y-axis, and it cuts the y-axis **below** the origin. Which is true?', '**Rajah 1** menunjukkan graf `y = ax² + bx + c`. Titik minimumnya di sebelah **kanan** paksi-y, dan ia memotong paksi-y di **bawah** asalan. Yang manakah benar?'],
    ['a > 0, b < 0, c < 0', 'a > 0, b > 0, c < 0', 'a < 0, b < 0, c > 0', 'a > 0, b < 0, c > 0'],
    [
      ['∪ shape means a > 0. The y-intercept is c.', 'Bentuk ∪ bermaksud a > 0. Pintasan-y ialah c.'],
      ['If the axis is to the right of the y-axis, a and b have opposite signs.', 'Jika paksi di sebelah kanan paksi-y, a dan b berlainan tanda.'],
    ],
    ['∪ gives a > 0; the axis on the right means b has the opposite sign, so b < 0; the curve cuts below O, so c < 0: **a > 0, b < 0, c < 0**. If b > 0 the axis would be on the left.', '∪ memberi a > 0; paksi di kanan bermaksud b berlainan tanda, maka b < 0; lengkung memotong di bawah O, maka c < 0: **a > 0, b < 0, c < 0**. Jika b > 0 paksi akan berada di kiri.'],
    { figure: quadFig(1, -2, -3, { x: [-2, 4], y: [-5, 5], xt: [], yt: [] }) }),

  q('m4c1_22', '1.1', 'advance', ['1.1 Consecutive Integers', '1.1 Integer Berturutan'],
    ['The product of two consecutive positive integers is 132. If the smaller integer is x, which equation is formed?', 'Hasil darab dua integer positif berturutan ialah 132. Jika integer yang lebih kecil ialah x, persamaan manakah yang terbentuk?'],
    ['x² + x − 132 = 0', 'x² + 2x − 132 = 0', '2x + 1 = 132', 'x² − 132 = 0'],
    [
      ['The next integer is x + 1.', 'Integer seterusnya ialah x + 1.'],
      ['x(x + 1) = 132, then make the right side 0.', 'x(x + 1) = 132, kemudian jadikan sebelah kanan 0.'],
    ],
    ['x(x + 1) = 132 → **x² + x − 132 = 0** (x = 11, so 11 × 12). +2x treats the next integer as x + 2; 2x + 1 adds the integers instead of multiplying.', 'x(x + 1) = 132 → **x² + x − 132 = 0** (x = 11, maka 11 × 12). +2x menganggap integer seterusnya x + 2; 2x + 1 menambah integer, bukan mendarab.']),

  q('m4c1_23', '1.1', 'refresh', ['1.1 Checking a Root', '1.1 Menyemak Punca'],
    ['Which value is a root of `x² + 2x − 15 = 0`?', 'Nilai manakah ialah punca bagi `x² + 2x − 15 = 0`?'],
    ['3', '−3', '5', '15'],
    [
      ['A root makes the left side equal to 0. Try each value.', 'Punca menjadikan sebelah kiri sama dengan 0. Cuba setiap nilai.'],
      ['3² + 2(3) − 15 = 9 + 6 − 15.', '3² + 2(3) − 15 = 9 + 6 − 15.'],
    ],
    ['9 + 6 − 15 = 0, so **3** is a root (the other is −5, from (x − 3)(x + 5)). −3 gives −18, 5 gives 20, and 15 is just the constant.', '9 + 6 − 15 = 0, maka **3** ialah punca (yang satu lagi −5, daripada (x − 3)(x + 5)). −3 memberi −18, 5 memberi 20, dan 15 hanya pemalar.']),

  q('m4c1_24', '1.1', 'advance', ['1.1 Do Not Divide by x', '1.1 Jangan Bahagi dengan x'],
    ['Solve `3x² = 12x`.', 'Selesaikan `3x² = 12x`.'],
    [OR('x = 0', 'x = 4'), ['x = 4 only', 'x = 4 sahaja'], OR('x = 0', 'x = −4'), OR('x = 2', 'x = −2')],
    [
      ['Bring everything to one side: 3x² − 12x = 0.', 'Bawa semua ke satu belah: 3x² − 12x = 0.'],
      ['Factor out 3x: 3x(x − 4) = 0. Each factor can be 0.', 'Faktorkan 3x: 3x(x − 4) = 0. Setiap faktor boleh menjadi 0.'],
    ],
    ['3x(x − 4) = 0 gives **x = 0 or x = 4**. Dividing both sides by x loses the root x = 0, which is why "x = 4 only" is wrong.', '3x(x − 4) = 0 memberi **x = 0 atau x = 4**. Membahagi kedua-dua belah dengan x menghilangkan punca x = 0, sebab itu "x = 4 sahaja" salah.'],
    { work: [{ expr: '3x² − 12x = 0' }, { label: L('Common factor', 'Faktor sepunya'), expr: '3x(x − 4) = 0' }, { expr: L('x = 0 or x = 4', 'x = 0 atau x = 4') }] }),

  q('m4c1_25', '1.1', 'advance', ['1.1 Difference of Squares', '1.1 Beza Dua Kuasa Dua'],
    ['**Diagram 1** shows the graph of `y = 2x² − 18`. Solve `2x² − 18 = 0`.', '**Rajah 1** menunjukkan graf `y = 2x² − 18`. Selesaikan `2x² − 18 = 0`.'],
    [OR('x = 3', 'x = −3'), ['x = 3 only', 'x = 3 sahaja'], OR('x = 9', 'x = −9'), 'x = 18'],
    [
      ['Divide by 2: x² − 9 = 0.', 'Bahagi dengan 2: x² − 9 = 0.'],
      ['x² − 9 = (x − 3)(x + 3). The graph crosses the x-axis twice.', 'x² − 9 = (x − 3)(x + 3). Graf memotong paksi-x dua kali.'],
    ],
    ['(x − 3)(x + 3) = 0, so **x = 3 or x = −3**, the two crossings on the graph. Forgetting −3 misses one root; ±9 forgets to take the square root.', '(x − 3)(x + 3) = 0, maka **x = 3 atau x = −3**, dua titik persilangan pada graf. Terlupa −3 tertinggal satu punca; ±9 lupa mengambil punca kuasa dua.'],
    { figure: quadFig(2, 0, -18, { x: [-4, 4], y: [-20, 14], yt: [-18, -12, -6, 6, 12] }), work: [{ expr: 'x² − 9 = 0' }, { expr: '(x − 3)(x + 3) = 0' }, { expr: L('x = 3 or x = −3', 'x = 3 atau x = −3') }] }),

  q('m4c1_26', '1.1', 'advance', ['1.1 Sketching Facts', '1.1 Fakta untuk Melakar'],
    ['To sketch `y = x² + 2x − 8`, which roots and y-intercept are correct?', 'Untuk melakar `y = x² + 2x − 8`, punca dan pintasan-y manakah yang betul?'],
    [['roots −4 and 2; y-intercept −8', 'punca −4 dan 2; pintasan-y −8'], ['roots 4 and −2; y-intercept −8', 'punca 4 dan −2; pintasan-y −8'], ['roots −4 and 2; y-intercept 8', 'punca −4 dan 2; pintasan-y 8'], ['roots 2 and 4; y-intercept −8', 'punca 2 dan 4; pintasan-y −8']],
    [
      ['Factorise: two numbers that multiply to −8 and add to +2.', 'Faktorkan: dua nombor yang hasil darabnya −8 dan hasil tambahnya +2.'],
      ['(x + 4)(x − 2) = 0. The y-intercept is c.', '(x + 4)(x − 2) = 0. Pintasan-y ialah c.'],
    ],
    ['(x + 4)(x − 2) = 0 gives **roots −4 and 2**, and c = −8 is the y-intercept. Reading the roots straight off the brackets (+4 → 4) flips their signs.', '(x + 4)(x − 2) = 0 memberi **punca −4 dan 2**, dan c = −8 ialah pintasan-y. Membaca punca terus daripada kurungan (+4 → 4) menterbalikkan tandanya.']),

  q('m4c1_27', '1.1', 'advance', ['1.1 Garden Problem', '1.1 Masalah Taman'],
    ['**Diagram 1** shows a rectangular garden. Its length is 3 m more than its width, x m, and its area is 40 m². Find the width.', '**Rajah 1** menunjukkan sebuah taman segi empat tepat. Panjangnya 3 m lebih daripada lebarnya, x m, dan luasnya 40 m². Cari lebar taman itu.'],
    [['5 m', '5 m'], ['8 m', '8 m'], ['3 m', '3 m'], ['10 m', '10 m']],
    [
      ['x(x + 3) = 40, so x² + 3x − 40 = 0.', 'x(x + 3) = 40, maka x² + 3x − 40 = 0.'],
      ['(x + 8)(x − 5) = 0. A width cannot be negative.', '(x + 8)(x − 5) = 0. Lebar tidak boleh negatif.'],
    ],
    ['x = −8 or x = 5, so the width is **5 m** (length 8 m, and 5 × 8 = 40). 8 m is the length, not the width.', 'x = −8 atau x = 5, maka lebarnya **5 m** (panjang 8 m, dan 5 × 8 = 40). 8 m ialah panjang, bukan lebar.'],
    {
      figure: { kind: 'dims', shape: 'rect', w: '(x + 3) m', h: 'x m', inside: L('Area = 40 m²', 'Luas = 40 m²') },
      work: [{ expr: 'x(x + 3) = 40' }, { expr: 'x² + 3x − 40 = 0' }, { expr: '(x + 8)(x − 5) = 0' }, { label: L('Width > 0', 'Lebar > 0'), expr: 'x = 5' }],
    }),

  q('m4c1_28', '1.1', 'advance', ['1.1 Path Around a Pool', '1.1 Laluan Mengelilingi Kolam'],
    ['**Diagram 1** shows a 10 m by 6 m pool with a path of even width x m around it. The total area of pool and path is 96 m². Find x.', '**Rajah 1** menunjukkan kolam 10 m kali 6 m dengan laluan selebar x m di sekelilingnya. Jumlah luas kolam dan laluan ialah 96 m². Cari x.'],
    [['1 m', '1 m'], ['9 m', '9 m'], ['2 m', '2 m'], ['3 m', '3 m']],
    [
      ['The outside is (10 + 2x) by (6 + 2x).', 'Bahagian luar ialah (10 + 2x) kali (6 + 2x).'],
      ['This becomes x² + 8x − 9 = 0 = (x + 9)(x − 1).', 'Ini menjadi x² + 8x − 9 = 0 = (x + 9)(x − 1).'],
    ],
    ['x = −9 or x = 1, and a width is positive, so **x = 1 m** (12 × 8 = 96). 9 comes from reading the factor (x + 9) as +9.', 'x = −9 atau x = 1, dan lebar positif, maka **x = 1 m** (12 × 8 = 96). 9 datang daripada membaca faktor (x + 9) sebagai +9.'],
    {
      figure: { kind: 'dims', shape: 'frame', w: '10 m', h: '6 m', border: 'x m', inside: L('Pool', 'Kolam') },
      work: [{ expr: '(10 + 2x)(6 + 2x) = 96' }, { expr: '60 + 32x + 4x² = 96' }, { expr: 'x² + 8x − 9 = 0' }, { expr: '(x + 9)(x − 1) = 0' }, { expr: 'x = 1' }],
    }),

  q('m4c1_29', '1.1', 'advance', ['1.1 Highest Point', '1.1 Titik Tertinggi'],
    ['A stone is thrown upwards. Its height, h m, after t seconds is `h = −t² + 6t`, shown in **Diagram 1**. What is the **maximum height**?', 'Seketul batu dilontar ke atas. Tingginya, h m, selepas t saat ialah `h = −t² + 6t`, seperti dalam **Rajah 1**. Berapakah **tinggi maksimum**?'],
    [['9 m', '9 m'], ['6 m', '6 m'], ['3 m', '3 m'], ['18 m', '18 m']],
    [
      ['The stone is highest at the axis of symmetry, halfway between t = 0 and t = 6.', 'Batu paling tinggi pada paksi simetri, di tengah-tengah antara t = 0 dan t = 6.'],
      ['At t = 3: h = −9 + 18.', 'Pada t = 3: h = −9 + 18.'],
    ],
    ['At t = 3, h = −9 + 18 = **9 m**. 3 is the time, not the height; 6 is when it lands; 18 forgets the −t² term.', 'Pada t = 3, h = −9 + 18 = **9 m**. 3 ialah masa, bukan tinggi; 6 ialah masa mendarat; 18 terlupa sebutan −t².'],
    {
      figure: { kind: 'cartesian', x: { min: 0, max: 6.5, ticks: [1, 2, 3, 4, 5, 6], label: 't' }, y: { min: 0, max: 10.5, ticks: [3, 6, 9], label: 'h' }, curves: [{ quad: [-1, 6, 0] }] },
      work: [{ label: L('Axis', 'Paksi'), expr: 't = (0 + 6) ÷ 2 = 3' }, { expr: 'h = −(3)² + 6(3)' }, { expr: 'h = 9' }],
    }),
])

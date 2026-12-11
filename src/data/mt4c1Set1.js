import { L } from './dsl.js'
import { mq, quadFig } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 1
   QUADRATIC FUNCTIONS AND EQUATIONS IN ONE VARIABLE
   Objective Set 1: whole chapter (1.1), SPM Paper 1 style · m4c1_1 – m4c1_14
   Correct answer written FIRST; mt4c1.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.quad.func')
const TABLE1 = L('Table 1', 'Jadual 1')

export const MT4C1_SET1 = Object.fromEntries([
  q('m4c1_1', '1.1', 'refresh', ['1.1 Quadratic Expression', '1.1 Ungkapan Kuadratik'],
    ['**Table 1** shows four expressions. Which is a **quadratic expression in one variable**?', '**Jadual 1** menunjukkan empat ungkapan. Yang manakah **ungkapan kuadratik dalam satu pemboleh ubah**?'],
    ['P', 'Q', 'R', 'S'],
    [
      ['A quadratic expression has one variable, and its highest power is 2.', 'Ungkapan kuadratik mempunyai satu pemboleh ubah, dan kuasa tertingginya ialah 2.'],
      ['Every power must be a whole number. 2/x² means 2x⁻², and x² + 3xy has two variables.', 'Setiap kuasa mesti nombor bulat. 2/x² bermaksud 2x⁻², dan x² + 3xy ada dua pemboleh ubah.'],
    ],
    ['P = 3x² − 5x + 2 has one variable and highest power **2**. Q has power 3, R has a negative power (2x⁻²), and S has two variables (x and y).', 'P = 3x² − 5x + 2 ada satu pemboleh ubah dan kuasa tertinggi **2**. Q ada kuasa 3, R ada kuasa negatif (2x⁻²), dan S ada dua pemboleh ubah (x dan y).'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Label', 'Label'), L('Expression', 'Ungkapan')], rows: [['P', '3x² − 5x + 2'], ['Q', '4x³ + 2x'], ['R', '2/x² + 7'], ['S', 'x² + 3xy']] } }),

  q('m4c1_2', '1.1', 'refresh', ['1.1 Maximum Point', '1.1 Titik Maksimum'],
    ['**Diagram 1** shows the graph of `f(x) = −x² + 2x + 3`. State the coordinates of the **maximum point** M.', '**Rajah 1** menunjukkan graf `f(x) = −x² + 2x + 3`. Nyatakan koordinat **titik maksimum** M.'],
    ['(1, 4)', '(4, 1)', '(3, 0)', '(0, 3)'],
    [
      ['The maximum point is the highest point of the curve.', 'Titik maksimum ialah titik tertinggi pada lengkung.'],
      ['Read across first (x), then up (y).', 'Baca melintang dahulu (x), kemudian ke atas (y).'],
    ],
    ['The curve turns at x = 1, where y = −1 + 2 + 3 = 4, so M is **(1, 4)**. (4, 1) swaps x and y; (3, 0) is a root and (0, 3) is the y-intercept.', 'Lengkung berpusing pada x = 1, di mana y = −1 + 2 + 3 = 4, maka M ialah **(1, 4)**. (4, 1) menukar x dan y; (3, 0) ialah punca dan (0, 3) ialah pintasan-y.'],
    { figure: quadFig(-1, 2, 3, { x: [-2, 4], y: [-5, 5], yt: [-4, -2, 2, 4], marks: [{ x: 1, y: 4, label: 'M' }] }) }),

  q('m4c1_3', '1.1', 'refresh', ['1.1 Axis of Symmetry', '1.1 Paksi Simetri'],
    ['**Diagram 1** shows the graph of `y = x² − 6x + 5`, which cuts the x-axis at (1, 0) and (5, 0). Find the equation of the **axis of symmetry**.', '**Rajah 1** menunjukkan graf `y = x² − 6x + 5`, yang memotong paksi-x pada (1, 0) dan (5, 0). Cari persamaan **paksi simetri**.'],
    ['x = 3', 'x = −3', 'y = 3', 'x = 5'],
    [
      ['The axis of symmetry is a vertical line exactly halfway between the two roots.', 'Paksi simetri ialah garis mencancang tepat di tengah-tengah antara dua punca.'],
      ['Halfway between 1 and 5 is (1 + 5) ÷ 2.', 'Tengah-tengah antara 1 dan 5 ialah (1 + 5) ÷ 2.'],
    ],
    ['(1 + 5) ÷ 2 = 3, so the axis is **x = 3**. It is a vertical line, so it is written x = …, not y = ….', '(1 + 5) ÷ 2 = 3, maka paksinya **x = 3**. Ia garis mencancang, jadi ditulis x = …, bukan y = ….'],
    { figure: quadFig(1, -6, 5, { x: [-1, 7], y: [-5, 7], yt: [-4, -2, 2, 4, 6], xt: [-1, 2, 3, 4, 6, 7], marks: [{ x: 1, y: 0, label: '(1, 0)', dx: 0, dy: 15, anchor: 'middle' }, { x: 5, y: 0, label: '(5, 0)', dx: 0, dy: 15, anchor: 'middle' }] }) }),

  q('m4c1_4', '1.1', 'advance', ['1.1 Effect of a', '1.1 Kesan a'],
    ['In **Diagram 1**, the solid curve is `y = x²`. The dashed curve is **narrower** and also opens upwards. Which could be its equation?', 'Dalam **Rajah 1**, lengkung padu ialah `y = x²`. Lengkung putus-putus lebih **sempit** dan juga terbuka ke atas. Yang manakah mungkin persamaannya?'],
    ['y = 3x²', 'y = ⅓x²', 'y = −3x²', 'y = x² + 3'],
    [
      ['Opens upwards means a > 0.', 'Terbuka ke atas bermaksud a > 0.'],
      ['A bigger value of a makes the graph narrower; a fraction makes it wider.', 'Nilai a yang lebih besar menjadikan graf lebih sempit; pecahan menjadikannya lebih lebar.'],
    ],
    ['**y = 3x²**: a = 3 > 1, so it opens up and is narrower. ⅓x² is wider, −3x² opens downwards, and x² + 3 is the same width moved up 3 units.', '**y = 3x²**: a = 3 > 1, maka terbuka ke atas dan lebih sempit. ⅓x² lebih lebar, −3x² terbuka ke bawah, dan x² + 3 sama lebar tetapi beranjak 3 unit ke atas.'],
    { figure: quadFig(1, 0, 0, { x: [-3, 3], y: [-1, 9], yt: [2, 4, 6, 8], extra: [{ quad: [3, 0, 0], dash: true }] }) }),

  q('m4c1_5', '1.1', 'advance', ['1.1 Function from a Graph', '1.1 Fungsi daripada Graf'],
    ['**Diagram 1** shows a quadratic graph that cuts the x-axis at 2 and 3, and the y-axis at 6. Which function does it show?', '**Rajah 1** menunjukkan graf kuadratik yang memotong paksi-x pada 2 dan 3, dan paksi-y pada 6. Fungsi manakah yang ditunjukkan?'],
    ['y = x² − 5x + 6', 'y = x² + 5x + 6', 'y = x² − 5x − 6', 'y = −x² + 5x + 6'],
    [
      ['Roots 2 and 3 give the factors (x − 2)(x − 3).', 'Punca 2 dan 3 memberi faktor (x − 2)(x − 3).'],
      ['Expand: (x − 2)(x − 3) = x² − 5x + 6. Check c = 6 matches the y-intercept.', 'Kembangkan: (x − 2)(x − 3) = x² − 5x + 6. Semak c = 6 sama dengan pintasan-y.'],
    ],
    ['(x − 2)(x − 3) = **x² − 5x + 6**: the curve opens up (a > 0) and c = 6. +5x would give roots −2 and −3; −6 would cross the y-axis below 0; −x² would open downwards.', '(x − 2)(x − 3) = **x² − 5x + 6**: lengkung terbuka ke atas (a > 0) dan c = 6. +5x memberi punca −2 dan −3; −6 memotong paksi-y di bawah 0; −x² terbuka ke bawah.'],
    { figure: quadFig(1, -5, 6, { x: [-1, 5], y: [-1, 8], yt: [2, 4, 6], marks: [{ x: 2, y: 0 }, { x: 3, y: 0 }, { x: 0, y: 6 }] }), work: [{ expr: '(x − 2)(x − 3)' }, { expr: 'x² − 3x − 2x + 6' }, { expr: 'x² − 5x + 6' }] }),

  q('m4c1_6', '1.1', 'refresh', ['1.1 Shape of the Graph', '1.1 Bentuk Graf'],
    ['Given `f(x) = −2x² + 3x + 1`. Which statement about the graph of f is **true**?', 'Diberi `f(x) = −2x² + 3x + 1`. Pernyataan manakah tentang graf f adalah **benar**?'],
    [['It has a maximum point.', 'Ia mempunyai titik maksimum.'], ['It has a minimum point.', 'Ia mempunyai titik minimum.'], ['Its axis of symmetry is the y-axis.', 'Paksi simetrinya ialah paksi-y.'], ['It cuts the y-axis at −1.', 'Ia memotong paksi-y pada −1.']],
    [
      ['Look at the sign of a, the number in front of x².', 'Lihat tanda a, nombor di hadapan x².'],
      ['a < 0 gives a ∩ shape, which has a highest point.', 'a < 0 memberi bentuk ∩, yang mempunyai titik tertinggi.'],
    ],
    ['a = −2 < 0, so the graph is ∩-shaped with a **maximum point**. b = 3 ≠ 0, so the axis is not the y-axis, and c = 1 gives the y-intercept 1, not −1.', 'a = −2 < 0, maka graf berbentuk ∩ dengan **titik maksimum**. b = 3 ≠ 0, maka paksinya bukan paksi-y, dan c = 1 memberi pintasan-y 1, bukan −1.']),

  q('m4c1_7', '1.1', 'advance', ['1.1 Forming an Equation', '1.1 Membentuk Persamaan'],
    ['**Diagram 1** shows a rectangle of length (x + 4) cm and width x cm. Its area is 45 cm². Which quadratic equation is formed?', '**Rajah 1** menunjukkan segi empat tepat dengan panjang (x + 4) cm dan lebar x cm. Luasnya 45 cm². Persamaan kuadratik manakah yang terbentuk?'],
    ['x² + 4x − 45 = 0', 'x² + 4x + 45 = 0', 'x² + 4 − 45 = 0', '2x + 4 − 45 = 0'],
    [
      ['Area = length × width = x(x + 4).', 'Luas = panjang × lebar = x(x + 4).'],
      ['x(x + 4) = 45 becomes x² + 4x = 45. Move 45 across to make one side 0.', 'x(x + 4) = 45 menjadi x² + 4x = 45. Pindahkan 45 supaya satu belah menjadi 0.'],
    ],
    ['x(x + 4) = 45 → x² + 4x = 45 → **x² + 4x − 45 = 0**. +45 forgets to change the sign; x² + 4 multiplies only x by x; 2x + 4 is the perimeter idea, not area.', 'x(x + 4) = 45 → x² + 4x = 45 → **x² + 4x − 45 = 0**. +45 lupa menukar tanda; x² + 4 hanya mendarab x dengan x; 2x + 4 ialah idea perimeter, bukan luas.'],
    { figure: { kind: 'dims', shape: 'rect', w: '(x + 4) cm', h: 'x cm', inside: L('Area = 45 cm²', 'Luas = 45 cm²') }, work: [{ label: L('Area', 'Luas'), expr: 'x(x + 4) = 45' }, { expr: 'x² + 4x = 45' }, { expr: 'x² + 4x − 45 = 0' }] }),

  q('m4c1_8', '1.1', 'refresh', ['1.1 Roots from a Graph', '1.1 Punca daripada Graf'],
    ['**Diagram 1** shows the graph of `y = x² − x − 6`. What are the **roots** of `x² − x − 6 = 0`?', '**Rajah 1** menunjukkan graf `y = x² − x − 6`. Apakah **punca-punca** bagi `x² − x − 6 = 0`?'],
    [['x = −2 and x = 3', 'x = −2 dan x = 3'], ['x = 2 and x = −3', 'x = 2 dan x = −3'], 'x = −6', ['x = 0 and x = −6', 'x = 0 dan x = −6']],
    [
      ['The roots are where the graph cuts the x-axis (y = 0).', 'Punca ialah tempat graf memotong paksi-x (y = 0).'],
      ['Read the two x-values where the curve meets the x-axis.', 'Baca dua nilai x di mana lengkung bertemu paksi-x.'],
    ],
    ['The curve meets the x-axis at **x = −2 and x = 3**. Check: (x + 2)(x − 3) = x² − x − 6. −6 is the y-intercept, not a root, and the signs in "2 and −3" are swapped.', 'Lengkung bertemu paksi-x pada **x = −2 dan x = 3**. Semak: (x + 2)(x − 3) = x² − x − 6. −6 ialah pintasan-y, bukan punca, dan tanda dalam "2 dan −3" tertukar.'],
    { figure: quadFig(1, -1, -6, { x: [-3, 4], y: [-7, 6], yt: [-6, -4, -2, 2, 4] }) }),

  q('m4c1_9', '1.1', 'advance', ['1.1 Solving by Factorisation', '1.1 Menyelesaikan dengan Pemfaktoran'],
    ['Solve `2x² − 7x + 3 = 0`.', 'Selesaikan `2x² − 7x + 3 = 0`.'],
    [['x = ½ or x = 3', 'x = ½ atau x = 3'], ['x = −½ or x = −3', 'x = −½ atau x = −3'], ['x = 2 or x = 3', 'x = 2 atau x = 3'], ['x = 1 or x = 6', 'x = 1 atau x = 6']],
    [
      ['Find two brackets: (2x − ?)(x − ?). The two numbers multiply to 3.', 'Cari dua kurungan: (2x − ?)(x − ?). Dua nombor itu didarab menjadi 3.'],
      ['(2x − 1)(x − 3) = 2x² − 6x − x + 3 = 2x² − 7x + 3.', '(2x − 1)(x − 3) = 2x² − 6x − x + 3 = 2x² − 7x + 3.'],
    ],
    ['(2x − 1)(x − 3) = 0, so 2x − 1 = 0 or x − 3 = 0, giving **x = ½ or x = 3**. The negative pair comes from wrong signs; "x = 2" forgets to divide 1 by 2.', '(2x − 1)(x − 3) = 0, maka 2x − 1 = 0 atau x − 3 = 0, memberi **x = ½ atau x = 3**. Pasangan negatif datang daripada tanda yang salah; "x = 2" lupa membahagi 1 dengan 2.'],
    { work: [{ label: L('Factorise', 'Faktorkan'), expr: '(2x − 1)(x − 3) = 0' }, { expr: L('2x − 1 = 0 or x − 3 = 0', '2x − 1 = 0 atau x − 3 = 0') }, { expr: L('x = ½ or x = 3', 'x = ½ atau x = 3') }] }),

  q('m4c1_10', '1.1', 'advance', ['1.1 Roots from a Table', '1.1 Punca daripada Jadual'],
    ['**Table 1** shows values of x and y for `y = x² − 2x − 3`. What are the roots of `x² − 2x − 3 = 0`?', '**Jadual 1** menunjukkan nilai x dan y bagi `y = x² − 2x − 3`. Apakah punca-punca bagi `x² − 2x − 3 = 0`?'],
    [['x = −1 and x = 3', 'x = −1 dan x = 3'], ['x = 1 and x = −4', 'x = 1 dan x = −4'], ['x = 0 and x = −3', 'x = 0 dan x = −3'], ['x = −2 and x = 4', 'x = −2 dan x = 4']],
    [
      ['A root makes y = 0.', 'Punca menjadikan y = 0.'],
      ['Find the columns where y is 0.', 'Cari lajur di mana y ialah 0.'],
    ],
    ['y = 0 when **x = −1 and x = 3**. (1, −4) is the minimum point, (0, −3) is the y-intercept, and x = −2 and 4 give y = 5.', 'y = 0 apabila **x = −1 dan x = 3**. (1, −4) ialah titik minimum, (0, −3) ialah pintasan-y, dan x = −2 dan 4 memberi y = 5.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['x', '−2', '−1', '0', '1', '2', '3', '4'], rows: [['y', '5', '0', '−3', '−4', '−3', '0', '5']] } }),

  q('m4c1_11', '1.1', 'advance', ['1.1 Identifying a Function', '1.1 Mengenal Pasti Fungsi'],
    ['**Diagram 1** shows the graph of a quadratic function with roots −2 and 4 and y-intercept 8. Which is the function?', '**Rajah 1** menunjukkan graf fungsi kuadratik dengan punca −2 dan 4 serta pintasan-y 8. Yang manakah fungsi itu?'],
    ['f(x) = −x² + 2x + 8', 'f(x) = x² − 2x − 8', 'f(x) = −x² − 2x + 8', 'f(x) = −x² + 2x − 8'],
    [
      ['The graph opens downwards, so a is negative.', 'Graf terbuka ke bawah, maka a negatif.'],
      ['−(x + 2)(x − 4) = −(x² − 2x − 8).', '−(x + 2)(x − 4) = −(x² − 2x − 8).'],
    ],
    ['−(x + 2)(x − 4) = **−x² + 2x + 8**: a < 0 (∩ shape) and c = 8. x² − 2x − 8 opens upwards; −2x would give roots 2 and −4; −8 would cut the y-axis at −8.', '−(x + 2)(x − 4) = **−x² + 2x + 8**: a < 0 (bentuk ∩) dan c = 8. x² − 2x − 8 terbuka ke atas; −2x memberi punca 2 dan −4; −8 memotong paksi-y pada −8.'],
    { figure: quadFig(-1, 2, 8, { x: [-3, 5], y: [-4, 10], yt: [2, 4, 6, 8], marks: [{ x: -2, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 8 }] }), work: [{ expr: '−(x + 2)(x − 4)' }, { expr: '−(x² − 2x − 8)' }, { expr: '−x² + 2x + 8' }] }),

  q('m4c1_12', '1.1', 'advance', ['1.1 Right-angled Triangle', '1.1 Segi Tiga Bersudut Tegak'],
    ['**Diagram 1** shows a right-angled triangle with sides x cm and (x + 7) cm, and hypotenuse 13 cm. Find the value of x.', '**Rajah 1** menunjukkan segi tiga bersudut tegak dengan sisi x cm dan (x + 7) cm, dan hipotenus 13 cm. Cari nilai x.'],
    ['5', '12', '6', '7'],
    [
      ['Pythagoras: x² + (x + 7)² = 13².', 'Pythagoras: x² + (x + 7)² = 13².'],
      ['This simplifies to x² + 7x − 60 = 0 = (x + 12)(x − 5).', 'Ini dipermudah menjadi x² + 7x − 60 = 0 = (x + 12)(x − 5).'],
    ],
    ['x = −12 or x = 5. A length cannot be negative, so **x = 5** (sides 5, 12, 13). 12 is the other side (x + 7), not x.', 'x = −12 atau x = 5. Panjang tidak boleh negatif, maka **x = 5** (sisi 5, 12, 13). 12 ialah sisi yang satu lagi (x + 7), bukan x.'],
    {
      figure: { kind: 'dims', shape: 'tri', base: '(x + 7) cm', height: 'x cm', hyp: '13 cm' },
      work: [{ label: L('Pythagoras', 'Pythagoras'), expr: 'x² + (x + 7)² = 169' }, { expr: '2x² + 14x + 49 = 169' }, { expr: 'x² + 7x − 60 = 0' }, { expr: '(x + 12)(x − 5) = 0' }, { label: L('Length > 0', 'Panjang > 0'), expr: 'x = 5' }],
    }),

  q('m4c1_13', '1.1', 'advance', ['1.1 Frame of Even Width', '1.1 Bingkai Lebar Seragam'],
    ['**Diagram 1** shows a 20 cm by 12 cm photo in a frame of even width x cm. The total area of photo and frame is 384 cm². Find x.', '**Rajah 1** menunjukkan foto 20 cm kali 12 cm dalam bingkai yang lebarnya seragam x cm. Jumlah luas foto dan bingkai ialah 384 cm². Cari x.'],
    ['2', '18', '4', '6'],
    [
      ['The outside measures (20 + 2x) by (12 + 2x): the frame is on both sides.', 'Bahagian luar berukuran (20 + 2x) kali (12 + 2x): bingkai ada pada kedua-dua sisi.'],
      ['(20 + 2x)(12 + 2x) = 384 simplifies to x² + 16x − 36 = 0.', '(20 + 2x)(12 + 2x) = 384 dipermudah menjadi x² + 16x − 36 = 0.'],
    ],
    ['(x + 18)(x − 2) = 0 gives x = −18 or x = 2. Width must be positive, so **x = 2**. Using (20 + x)(12 + x) adds the frame on one side only.', '(x + 18)(x − 2) = 0 memberi x = −18 atau x = 2. Lebar mesti positif, maka **x = 2**. Menggunakan (20 + x)(12 + x) menambah bingkai pada satu sisi sahaja.'],
    {
      figure: { kind: 'dims', shape: 'frame', w: '20 cm', h: '12 cm', border: 'x cm', inside: L('Photo', 'Foto') },
      work: [{ expr: '(20 + 2x)(12 + 2x) = 384' }, { expr: '240 + 64x + 4x² = 384' }, { expr: '4x² + 64x − 144 = 0' }, { expr: 'x² + 16x − 36 = 0' }, { expr: '(x + 18)(x − 2) = 0' }, { expr: 'x = 2' }],
    }),

  q('m4c1_14', '1.1', 'advance', ['1.1 Height of a Ball', '1.1 Tinggi Bola'],
    ['The height, h m, of a ball t seconds after it is kicked is `h = −5t² + 20t`. **Diagram 1** shows the graph. After how many seconds does the ball land?', 'Tinggi, h m, sebiji bola t saat selepas ditendang ialah `h = −5t² + 20t`. **Rajah 1** menunjukkan grafnya. Selepas berapa saat bola itu mendarat?'],
    [['4 s', '4 s'], ['2 s', '2 s'], ['20 s', '20 s'], ['5 s', '5 s']],
    [
      ['Landing means the height is 0: −5t² + 20t = 0.', 'Mendarat bermaksud tinggi 0: −5t² + 20t = 0.'],
      ['Factorise: −5t(t − 4) = 0.', 'Faktorkan: −5t(t − 4) = 0.'],
    ],
    ['−5t(t − 4) = 0 gives t = 0 (the kick) or **t = 4 s** (landing). 2 s is when it is highest; 20 is the coefficient of t.', '−5t(t − 4) = 0 memberi t = 0 (tendangan) atau **t = 4 s** (mendarat). 2 s ialah masa paling tinggi; 20 ialah pekali t.'],
    {
      figure: { kind: 'cartesian', x: { min: 0, max: 5, ticks: [1, 2, 3, 4, 5], label: 't' }, y: { min: 0, max: 24, ticks: [5, 10, 15, 20], label: 'h' }, curves: [{ quad: [-5, 20, 0] }] },
      work: [{ expr: '−5t² + 20t = 0' }, { expr: '−5t(t − 4) = 0' }, { expr: L('t = 0 or t = 4', 't = 0 atau t = 4') }],
    }),
])

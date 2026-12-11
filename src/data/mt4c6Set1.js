import { mq } from './mtq.js'
import { ineqFig } from './mt4c6Fig.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 6: LINEAR INEQUALITIES IN TWO VARIABLES
   Objective Set 1: whole chapter (6.1 – 6.2), SPM Paper 1 style · m4c6_1 – m4c6_14
   Correct answer written FIRST; mt4c6.js spreads it across A–D.
   Shaded regions are computed from the rules in mt4c6Fig.js.
   ================================================================ */

const q = mq('f4.ineq')

/* the triangle y ≤ 2x, y ≤ −x + 6, y ≥ 0 */
export const TRI = ineqFig({ x: [-1, 7], y: [-1, 5], rules: [['y', '<=', 2, 0], ['y', '<=', -1, 6], ['y', '>=', 0, 0]], labels: [['y = 2x', [1.1, 4.4]], ['y = −x + 6', [5.6, 1.9]]] })
/* y > x (dashed), y ≤ 4, x ≥ 0 */
const WEDGE = ineqFig({ x: [-1, 6], y: [-1, 6], rules: [['y', '>', 1, 0], ['y', '<=', 0, 4], ['x', '>=', 0]], labels: [['y = x', [5, 5.6]], ['y = 4', [5.2, 4.4]]] })
/* two crossing lines y = x and y = −x + 4, four regions */
const CROSS = ineqFig({ x: [-1, 5], y: [-1, 6], rules: [['y', '>=', 1, 0], ['y', '<=', -1, 4]], shade: false, labels: [['y = x', [4.3, 5.3]], ['y = −x + 4', [4.1, 0.9]]], notes: [['I', [2, 4.6]], ['II', [0.1, 2]], ['III', [3.9, 2.3]], ['IV', [2, 0.8]]] })

export const MT4C6_SET1 = Object.fromEntries([
  q('m4c6_1', '6.1', 'refresh', ['6.1 Writing an Inequality', '6.1 Menulis Ketaksamaan'],
    ['A bakery makes x buns and y cakes a day. It can make **at most** 50 items a day. Which inequality shows this?', 'Sebuah kedai roti membuat x roti dan y kek sehari. Ia boleh membuat **paling banyak** 50 item sehari. Ketaksamaan manakah yang menunjukkan situasi ini?'],
    ['x + y ≤ 50', 'x + y ≥ 50', 'x + y < 50', 'x + y > 50'],
    [['"At most 50" means 50 or fewer.', '"Paling banyak 50" bermaksud 50 atau kurang.'], ['50 itself is allowed, so the sign includes "equal to".', '50 sendiri dibenarkan, maka simbolnya termasuk "sama dengan".']],
    ['At most 50 allows exactly 50: **x + y ≤ 50**. `x + y < 50` would forbid exactly 50.', 'Paling banyak 50 membenarkan tepat 50: **x + y ≤ 50**. `x + y < 50` tidak membenarkan tepat 50.']),

  q('m4c6_2', '6.1', 'refresh', ['6.1 Testing a Point', '6.1 Menguji Titik'],
    ['Which point satisfies the inequality `y > 2x − 1`?', 'Titik manakah yang memuaskan ketaksamaan `y > 2x − 1`?'],
    ['(0, 0)', '(2, 3)', '(3, 4)', '(1, 1)'],
    [['Put each x into 2x − 1 and compare with y.', 'Gantikan setiap x ke dalam 2x − 1 dan bandingkan dengan y.'], ['"Greater than" means y must be strictly bigger.', '"Lebih besar daripada" bermaksud y mesti lebih besar, bukan sama.']],
    ['(0, 0): 0 > −1 ✓. (2, 3) and (1, 1) give y equal to 2x − 1, which is not enough, and (3, 4) gives 4 > 5 ✗. Answer: **(0, 0)**.', '(0, 0): 0 > −1 ✓. (2, 3) dan (1, 1) memberi y sama dengan 2x − 1, yang tidak mencukupi, dan (3, 4) memberi 4 > 5 ✗. Jawapan: **(0, 0)**.']),

  q('m4c6_3', '6.1', 'refresh', ['6.1 Region below a Solid Line', '6.1 Rantau di bawah Garis Padu'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['y ≤ x + 2', 'y ≥ x + 2', 'y < x + 2', 'y > x + 2'],
    [['The region is below the line, so y is smaller.', 'Rantau di bawah garis, maka y lebih kecil.'], ['A solid line means points on the line are included.', 'Garis padu bermaksud titik pada garis termasuk.']],
    ['Below the line and including it: **y ≤ x + 2**. A dashed line would give `y < x + 2`.', 'Di bawah garis dan termasuk garis: **y ≤ x + 2**. Garis putus-putus akan memberi `y < x + 2`.'],
    { figure: ineqFig({ x: [-4, 4], y: [-2, 6], rules: [['y', '<=', 1, 2]], labels: [['y = x + 2', [2.2, 5.6]]] }) }),

  q('m4c6_4', '6.1', 'refresh', ['6.1 Region above a Dashed Line', '6.1 Rantau di atas Garis Putus-putus'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['y > −x + 4', 'y ≥ −x + 4', 'y < −x + 4', 'y ≤ −x + 4'],
    [['The region is above the line.', 'Rantau di atas garis.'], ['The line is dashed, so it is not included.', 'Garis putus-putus, maka ia tidak termasuk.']],
    ['Above a dashed line: **y > −x + 4**. `y ≥ −x + 4` needs a solid line.', 'Di atas garis putus-putus: **y > −x + 4**. `y ≥ −x + 4` memerlukan garis padu.'],
    { figure: ineqFig({ x: [-1, 6], y: [-1, 6], rules: [['y', '>', -1, 4]], labels: [['y = −x + 4', [1.4, 1.3]]] }) }),

  q('m4c6_5', '6.1', 'refresh', ['6.1 Dashed or Solid', '6.1 Putus-putus atau Padu'],
    ['When the region `y < 3x` is drawn, how is the line `y = 3x` drawn, and why?', 'Apabila rantau `y < 3x` dilukis, bagaimanakah garis `y = 3x` dilukis, dan mengapa?'],
    [['Dashed, because points on the line are not in the region', 'Putus-putus, kerana titik pada garis tidak berada dalam rantau'], ['Solid, because points on the line are in the region', 'Padu, kerana titik pada garis berada dalam rantau'], ['Dashed, because the region is below the line', 'Putus-putus, kerana rantau di bawah garis'], ['Solid, because the gradient is positive', 'Padu, kerana kecerunan positif']],
    [['< and > leave out the line itself.', '< dan > tidak termasuk garis itu sendiri.'], ['Which side is shaded does not decide the line style.', 'Bahagian yang berlorek tidak menentukan jenis garis.']],
    ['`<` excludes the points where y = 3x, so the line is **dashed because those points are not in the region**. Above or below has nothing to do with it.', '`<` tidak termasuk titik di mana y = 3x, maka garis **putus-putus kerana titik itu tidak berada dalam rantau**. Atas atau bawah tiada kaitan.']),

  q('m4c6_6', '6.2', 'advance', ['6.2 Inequalities of a Region', '6.2 Ketaksamaan bagi Rantau'],
    ['Which three inequalities define the **shaded region** in **Diagram 1**?', 'Tiga ketaksamaan manakah yang mentakrifkan **rantau berlorek** dalam **Rajah 1**?'],
    [['y ≤ 2x, y ≤ −x + 6, y ≥ 0', 'y ≤ 2x, y ≤ −x + 6, y ≥ 0'], ['y ≥ 2x, y ≤ −x + 6, y ≥ 0', 'y ≥ 2x, y ≤ −x + 6, y ≥ 0'], ['y ≤ 2x, y ≥ −x + 6, y ≥ 0', 'y ≤ 2x, y ≥ −x + 6, y ≥ 0'], ['y < 2x, y < −x + 6, y > 0', 'y < 2x, y < −x + 6, y > 0']],
    [['The region is below both sloping lines and above the x-axis.', 'Rantau di bawah kedua-dua garis condong dan di atas paksi-x.'], ['All the lines are solid.', 'Semua garis adalah padu.']],
    ['Below `y = 2x`, below `y = −x + 6` and on or above the x-axis, all solid: **y ≤ 2x, y ≤ −x + 6, y ≥ 0**. The strict version would need dashed lines.', 'Di bawah `y = 2x`, di bawah `y = −x + 6` dan pada atau di atas paksi-x, semuanya padu: **y ≤ 2x, y ≤ −x + 6, y ≥ 0**. Versi tegas memerlukan garis putus-putus.'],
    { figure: TRI }),

  q('m4c6_7', '6.2', 'refresh', ['6.2 Point in a Region', '6.2 Titik dalam Rantau'],
    ['Which point lies in the **shaded region** of **Diagram 1**?', 'Titik manakah terletak dalam **rantau berlorek** pada **Rajah 1**?'],
    ['(2, 1)', '(1, 3)', '(5, 2)', '(3, 4)'],
    [['The region is y ≤ 2x, y ≤ −x + 6, y ≥ 0.', 'Rantau ialah y ≤ 2x, y ≤ −x + 6, y ≥ 0.'], ['Check every inequality for each point.', 'Semak setiap ketaksamaan untuk setiap titik.']],
    ['(2, 1): 1 ≤ 4, 1 ≤ 4, 1 ≥ 0 ✓. (1, 3) fails y ≤ 2x; (5, 2) and (3, 4) fail y ≤ −x + 6. Answer: **(2, 1)**.', '(2, 1): 1 ≤ 4, 1 ≤ 4, 1 ≥ 0 ✓. (1, 3) gagal y ≤ 2x; (5, 2) dan (3, 4) gagal y ≤ −x + 6. Jawapan: **(2, 1)**.'],
    { figure: TRI }),

  q('m4c6_8', '6.2', 'advance', ['6.2 A Dashed Boundary', '6.2 Sempadan Putus-putus'],
    ['**Diagram 1** shows the region `y > x`, `y ≤ 4` and `x ≥ 0`. Which point lies in the **shaded region**?', '**Rajah 1** menunjukkan rantau `y > x`, `y ≤ 4` dan `x ≥ 0`. Titik manakah terletak dalam **rantau berlorek**?'],
    ['(1, 3)', '(3, 3)', '(2, 5)', '(4, 4)'],
    [['Points on the dashed line y = x are NOT included.', 'Titik pada garis putus-putus y = x TIDAK termasuk.'], ['Points on the solid line y = 4 are included.', 'Titik pada garis padu y = 4 termasuk.']],
    ['(1, 3): 3 > 1, 3 ≤ 4, 1 ≥ 0 ✓. (3, 3) and (4, 4) sit on the dashed line, and (2, 5) is above y = 4. Answer: **(1, 3)**.', '(1, 3): 3 > 1, 3 ≤ 4, 1 ≥ 0 ✓. (3, 3) dan (4, 4) terletak pada garis putus-putus, dan (2, 5) di atas y = 4. Jawapan: **(1, 3)**.'],
    { figure: WEDGE }),

  q('m4c6_9', '6.1', 'refresh', ['6.1 Spending Limit', '6.1 Had Perbelanjaan'],
    ['Ali has RM20. A pen costs RM2 and a book costs RM5. He buys x pens and y books. Which inequality shows what he can afford?', 'Ali mempunyai RM20. Sebatang pen berharga RM2 dan sebuah buku berharga RM5. Dia membeli x batang pen dan y buah buku. Ketaksamaan manakah yang menunjukkan apa yang mampu dibelinya?'],
    ['2x + 5y ≤ 20', '5x + 2y ≤ 20', '2x + 5y ≥ 20', 'x + y ≤ 20'],
    [['Cost of pens = 2x, cost of books = 5y.', 'Kos pen = 2x, kos buku = 5y.'], ['The total cannot go over RM20.', 'Jumlah tidak boleh melebihi RM20.']],
    ['Total cost 2x + 5y must not exceed 20: **2x + 5y ≤ 20**. 5x + 2y swaps the prices.', 'Jumlah kos 2x + 5y tidak boleh melebihi 20: **2x + 5y ≤ 20**. 5x + 2y menukar harga.']),

  q('m4c6_10', '6.2', 'advance', ['6.2 A System from a Situation', '6.2 Sistem daripada Situasi'],
    ['A hall holds **at most** 100 people. The number of adults, x, is **at least twice** the number of children, y. Which system of inequalities fits?', 'Sebuah dewan memuatkan **paling banyak** 100 orang. Bilangan orang dewasa, x, ialah **sekurang-kurangnya dua kali** bilangan kanak-kanak, y. Sistem ketaksamaan manakah yang sesuai?'],
    [['x + y ≤ 100, x ≥ 2y', 'x + y ≤ 100, x ≥ 2y'], ['x + y ≤ 100, y ≥ 2x', 'x + y ≤ 100, y ≥ 2x'], ['x + y ≥ 100, x ≥ 2y', 'x + y ≥ 100, x ≥ 2y'], ['x + y < 100, x > 2y', 'x + y < 100, x > 2y']],
    [['"At most" gives ≤ and "at least" gives ≥.', '"Paling banyak" memberi ≤ dan "sekurang-kurangnya" memberi ≥.'], ['Adults are compared with twice the children: x against 2y.', 'Orang dewasa dibandingkan dengan dua kali kanak-kanak: x dengan 2y.']],
    ['**x + y ≤ 100** and **x ≥ 2y**. `y ≥ 2x` would say the children are at least twice the adults.', '**x + y ≤ 100** dan **x ≥ 2y**. `y ≥ 2x` bermaksud kanak-kanak sekurang-kurangnya dua kali orang dewasa.']),

  q('m4c6_11', '6.2', 'advance', ['6.2 Choosing a Region', '6.2 Memilih Rantau'],
    ['**Diagram 1** shows the lines `y = x` and `y = −x + 4` dividing the plane into regions I, II, III and IV. Which region satisfies `y ≥ x` and `y ≤ −x + 4`?', '**Rajah 1** menunjukkan garis `y = x` dan `y = −x + 4` yang membahagikan satah kepada rantau I, II, III dan IV. Rantau manakah memuaskan `y ≥ x` dan `y ≤ −x + 4`?'],
    ['II', 'I', 'III', 'IV'],
    [['y ≥ x is above the line y = x.', 'y ≥ x ialah di atas garis y = x.'], ['y ≤ −x + 4 is below the line y = −x + 4. Test a point such as (0, 2).', 'y ≤ −x + 4 ialah di bawah garis y = −x + 4. Uji titik seperti (0, 2).']],
    ['(0, 2) in region II gives 2 ≥ 0 ✓ and 2 ≤ 4 ✓, so the answer is **II**. Region I is above both lines and IV is below both.', '(0, 2) dalam rantau II memberi 2 ≥ 0 ✓ dan 2 ≤ 4 ✓, maka jawapannya **II**. Rantau I di atas kedua-dua garis dan IV di bawah kedua-duanya.'],
    { figure: CROSS }),

  q('m4c6_12', '6.1', 'advance', ['6.1 Line through Two Points', '6.1 Garis melalui Dua Titik'],
    ['The solid line in **Diagram 1** passes through (0, 4) and (2, 0). Which inequality describes the **shaded region**?', 'Garis padu dalam **Rajah 1** melalui (0, 4) dan (2, 0). Ketaksamaan manakah yang menerangkan **rantau berlorek**?'],
    ['y ≤ −2x + 4', 'y ≥ −2x + 4', 'y ≤ −x + 4', 'y ≤ −2x + 2'],
    [['Gradient = (0 − 4) ÷ (2 − 0) = −2, y-intercept = 4.', 'Kecerunan = (0 − 4) ÷ (2 − 0) = −2, pintasan-y = 4.'], ['The origin is shaded: 0 ≤ 4 is true.', 'Asalan berlorek: 0 ≤ 4 adalah benar.']],
    ['The line is `y = −2x + 4` and the shaded side holds the origin, so the region is **y ≤ −2x + 4**. `y ≤ −x + 4` uses the wrong gradient.', 'Garis ialah `y = −2x + 4` dan bahagian berlorek mengandungi asalan, maka rantau ialah **y ≤ −2x + 4**. `y ≤ −x + 4` menggunakan kecerunan yang salah.'],
    { figure: ineqFig({ x: [-2, 4], y: [-2, 6], rules: [['y', '<=', -2, 4]], marks: [{ x: 0, y: 4, label: '(0, 4)', dx: 7, dy: -4 }, { x: 2, y: 0, label: '(2, 0)', dx: 6, dy: -7 }] }) }),

  q('m4c6_13', '6.2', 'advance', ['6.2 Solid and Dashed Together', '6.2 Padu dan Putus-putus Bersama'],
    ['Which inequalities define the **shaded region** in **Diagram 1**?', 'Ketaksamaan manakah yang mentakrifkan **rantau berlorek** dalam **Rajah 1**?'],
    [['x ≥ 1, y ≥ x, y < 5', 'x ≥ 1, y ≥ x, y < 5'], ['x ≥ 1, y ≥ x, y ≤ 5', 'x ≥ 1, y ≥ x, y ≤ 5'], ['x ≤ 1, y ≥ x, y < 5', 'x ≤ 1, y ≥ x, y < 5'], ['x ≥ 1, y ≤ x, y < 5', 'x ≥ 1, y ≤ x, y < 5']],
    [['The region is right of x = 1, above y = x and below y = 5.', 'Rantau di kanan x = 1, di atas y = x dan di bawah y = 5.'], ['Check which line is dashed.', 'Semak garis mana yang putus-putus.']],
    ['Right of x = 1 (solid), above y = x (solid) and below the dashed y = 5: **x ≥ 1, y ≥ x, y < 5**. `y ≤ 5` needs a solid top line.', 'Di kanan x = 1 (padu), di atas y = x (padu) dan di bawah y = 5 yang putus-putus: **x ≥ 1, y ≥ x, y < 5**. `y ≤ 5` memerlukan garis atas yang padu.'],
    { figure: ineqFig({ x: [-1, 6], y: [-1, 6], rules: [['x', '>=', 1], ['y', '>=', 1, 0], ['y', '<', 0, 5]], labels: [['x = 1', [1.7, 0.3]], ['y = x', [5.3, 4.4]], ['y = 5', [4.6, 5.4]]] }) }),

  q('m4c6_14', '6.2', 'advance', ['6.2 Production Problem', '6.2 Masalah Pengeluaran'],
    ['A workshop makes x chairs and y tables a day under three conditions: `x + y ≤ 10`, `y ≥ 2` and `x ≥ y`. Which combination is possible?', 'Sebuah bengkel membuat x kerusi dan y meja sehari dengan tiga syarat: `x + y ≤ 10`, `y ≥ 2` dan `x ≥ y`. Gabungan manakah yang mungkin?'],
    [['6 chairs and 3 tables', '6 kerusi dan 3 meja'], ['4 chairs and 5 tables', '4 kerusi dan 5 meja'], ['8 chairs and 1 table', '8 kerusi dan 1 meja'], ['7 chairs and 4 tables', '7 kerusi dan 4 meja']],
    [['Test each pair (x, y) in all three inequalities.', 'Uji setiap pasangan (x, y) dalam ketiga-tiga ketaksamaan.'], ['One failure rules it out.', 'Satu kegagalan sudah menolaknya.']],
    ['(6, 3): 9 ≤ 10, 3 ≥ 2, 6 ≥ 3 ✓ — **6 chairs and 3 tables**. (4, 5) fails x ≥ y; (8, 1) fails y ≥ 2; (7, 4) makes 11 items.', '(6, 3): 9 ≤ 10, 3 ≥ 2, 6 ≥ 3 ✓ — **6 kerusi dan 3 meja**. (4, 5) gagal x ≥ y; (8, 1) gagal y ≥ 2; (7, 4) menjadikan 11 item.']),
])

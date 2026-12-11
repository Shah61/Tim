import { mq } from './mtq.js'
import { ineqFig } from './mt4c6Fig.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 6 · Subtopic practice
   6.1 Linear inequalities in two variables (m4c6_15 – 29) · 6.2 Systems of linear inequalities (m4c6_30 – 44)
   Practice only: never in an objective set.
   ================================================================ */

const q = mq('f4.ineq')

const STEEP = ineqFig({ x: [-3, 3], y: [-2, 6], rules: [['y', '>', 2, 0]], labels: [['y = 2x', [2.3, 3.1]]] })
const VERT = ineqFig({ x: [-2, 5], y: [-2, 5], rules: [['x', '<=', 3]], labels: [['x = 3', [3.65, 4.4]]] })
const HORIZ = ineqFig({ x: [-3, 4], y: [-3, 4], rules: [['y', '>', 0, -1]], labels: [['y = −1', [2.9, -1.6]]] })
const SUM5 = ineqFig({ x: [-1, 6], y: [-1, 6], rules: [['y', '>=', -1, 5]], labels: [['x + y = 5', [1.5, 2.5]]] })
const AWAY = ineqFig({ x: [-1, 5], y: [-1, 7], rules: [['y', '>', -2, 6]], marks: [{ x: 0, y: 6, label: '(0, 6)', dx: 7, dy: -2 }, { x: 3, y: 0, label: '(3, 0)', dx: -6, dy: -8, anchor: 'end' }] })
const TRI2 = ineqFig({ x: [-1, 6], y: [-1, 6], rules: [['y', '>=', 1, 0], ['y', '<=', 0, 4], ['x', '>=', 0]], labels: [['y = x', [5.2, 4.6]], ['y = 4', [4.8, 3.5]]] })
const SLANT = ineqFig({ x: [-3, 4], y: [-1, 7], rules: [['y', '<', 1, 3], ['y', '>=', 0, 1], ['x', '<=', 3]], labels: [['y = x + 3', [0.9, 5.5]], ['y = 1', [-2.3, 1.45]], ['x = 3', [3.55, 0.3]]] })
const CROSS2 = ineqFig({ x: [-1, 7], y: [-1, 8], rules: [['y', '<=', 2, 0], ['y', '>=', -1, 6]], shade: false, labels: [['y = 2x', [3.9, 7.4]], ['x + y = 6', [6.2, 0.6]]], notes: [['I', [2.3, 6.3]], ['II', [0.5, 3.4]], ['III', [5, 3.2]], ['IV', [2, 1.2]]] })
const BAND = ineqFig({ x: [-3, 4], y: [-4, 5], rules: [['y', '<=', 1, 1], ['y', '>', 1, -2]], labels: [['y = x + 1', [-1.1, 2.4]], ['y = x − 2', [2.2, -1.3]]] })
const LATTICE = ineqFig({ x: [-1, 5], y: [-1, 5], rules: [['x', '>=', 1], ['y', '>=', 0, 1], ['y', '<=', -1, 4]], labels: [['x + y = 4', [3.8, 1.5]]] })

export const MT4C6_PRACTICE = Object.fromEntries([
  /* ===================== 6.1 Linear inequalities in two variables ===================== */
  q('m4c6_15', '6.1', 'refresh', ['6.1 "More Than"', '6.1 "Lebih Daripada"'],
    ['The sum of x and y is **more than** 12. Which inequality shows this?', 'Hasil tambah x dan y **lebih daripada** 12. Ketaksamaan manakah yang menunjukkan ini?'],
    ['x + y > 12', 'x + y ≥ 12', 'x + y < 12', 'xy > 12'],
    [['"More than" does not include 12 itself.', '"Lebih daripada" tidak termasuk 12.'], ['"Sum" means add.', '"Hasil tambah" bermaksud tambah.']],
    ['**x + y > 12**. `≥` would also allow exactly 12, and xy is a product.', '**x + y > 12**. `≥` turut membenarkan tepat 12, dan xy ialah hasil darab.']),

  q('m4c6_16', '6.1', 'refresh', ['6.1 "At Least Three Times"', '6.1 "Sekurang-kurangnya Tiga Kali"'],
    ['y is **at least three times** x. Which inequality shows this?', 'y ialah **sekurang-kurangnya tiga kali** x. Ketaksamaan manakah yang menunjukkan ini?'],
    ['y ≥ 3x', 'y ≤ 3x', 'x ≥ 3y', 'y > 3x'],
    [['Three times x is 3x.', 'Tiga kali x ialah 3x.'], ['"At least" gives ≥.', '"Sekurang-kurangnya" memberi ≥.']],
    ['y is 3x or more: **y ≥ 3x**. `x ≥ 3y` swaps the roles.', 'y ialah 3x atau lebih: **y ≥ 3x**. `x ≥ 3y` menukar peranan.']),

  q('m4c6_17', '6.1', 'refresh', ['6.1 Ticket Budget', '6.1 Bajet Tiket'],
    ['An adult ticket costs RM15 and a child ticket costs RM8. A family buys x adult and y child tickets and spends **not more than** RM200. Which inequality fits?', 'Tiket dewasa berharga RM15 dan tiket kanak-kanak RM8. Sebuah keluarga membeli x tiket dewasa dan y tiket kanak-kanak dan berbelanja **tidak lebih daripada** RM200. Ketaksamaan manakah yang sesuai?'],
    ['15x + 8y ≤ 200', '8x + 15y ≤ 200', '15x + 8y ≥ 200', '15x + 8y < 200'],
    [['Cost = 15x + 8y.', 'Kos = 15x + 8y.'], ['"Not more than" allows exactly RM200.', '"Tidak lebih daripada" membenarkan tepat RM200.']],
    ['**15x + 8y ≤ 200**. 8x + 15y gives the adults the child price.', '**15x + 8y ≤ 200**. 8x + 15y memberi harga kanak-kanak kepada orang dewasa.']),

  q('m4c6_18', '6.1', 'refresh', ['6.1 Testing Points', '6.1 Menguji Titik'],
    ['Which point satisfies `3x + 2y ≥ 12`?', 'Titik manakah yang memuaskan `3x + 2y ≥ 12`?'],
    ['(2, 3)', '(1, 4)', '(0, 5)', '(3, 1)'],
    [['Work out 3x + 2y for each point.', 'Kira 3x + 2y bagi setiap titik.'], ['≥ 12 allows exactly 12.', '≥ 12 membenarkan tepat 12.']],
    ['(2, 3): 6 + 6 = 12 ≥ 12 ✓. The others give 11, 10 and 11. Answer: **(2, 3)**.', '(2, 3): 6 + 6 = 12 ≥ 12 ✓. Yang lain memberi 11, 10 dan 11. Jawapan: **(2, 3)**.']),

  q('m4c6_19', '6.1', 'refresh', ['6.1 Point Not in the Region', '6.1 Titik di Luar Rantau'],
    ['Which point does **not** satisfy `y ≤ 2x + 3`?', 'Titik manakah yang **tidak** memuaskan `y ≤ 2x + 3`?'],
    ['(1, 6)', '(0, 3)', '(2, 5)', '(−1, 0)'],
    [['Find 2x + 3 for each point and compare with y.', 'Cari 2x + 3 bagi setiap titik dan bandingkan dengan y.'], ['(0, 3) lies on the line, which is included.', '(0, 3) terletak pada garis, yang termasuk.']],
    ['(1, 6): 2(1) + 3 = 5, and 6 ≤ 5 is false — **(1, 6)**. (0, 3) is on the solid line, so it counts.', '(1, 6): 2(1) + 3 = 5, dan 6 ≤ 5 palsu — **(1, 6)**. (0, 3) pada garis padu, maka ia dikira.']),

  q('m4c6_20', '6.1', 'refresh', ['6.1 Reading a Region', '6.1 Membaca Rantau'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['y > 2x', 'y < 2x', 'y ≥ 2x', 'x > 2y'],
    [['The shading is above the line y = 2x.', 'Lorekan di atas garis y = 2x.'], ['The line is dashed.', 'Garis putus-putus.']],
    ['Above a dashed line: **y > 2x**.', 'Di atas garis putus-putus: **y > 2x**.'],
    { figure: STEEP }),

  q('m4c6_21', '6.1', 'refresh', ['6.1 Vertical Boundary', '6.1 Sempadan Mencancang'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['x ≤ 3', 'x ≥ 3', 'y ≤ 3', 'x < 3'],
    [['The line is vertical, so the inequality is about x.', 'Garis mencancang, maka ketaksamaan tentang x.'], ['Left of the line means smaller x; the line is solid.', 'Di kiri garis bermaksud x lebih kecil; garis padu.']],
    ['Left of the solid line x = 3: **x ≤ 3**. `y ≤ 3` would be below a horizontal line.', 'Di kiri garis padu x = 3: **x ≤ 3**. `y ≤ 3` ialah di bawah garis mengufuk.'],
    { figure: VERT }),

  q('m4c6_22', '6.1', 'refresh', ['6.1 Horizontal Boundary', '6.1 Sempadan Mengufuk'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['y > −1', 'y ≥ −1', 'y < −1', 'x > −1'],
    [['The line is horizontal: y = −1.', 'Garis mengufuk: y = −1.'], ['Shaded above, line dashed.', 'Berlorek di atas, garis putus-putus.']],
    ['Above the dashed line y = −1: **y > −1**.', 'Di atas garis putus-putus y = −1: **y > −1**.'],
    { figure: HORIZ }),

  q('m4c6_23', '6.1', 'advance', ['6.1 Region Away from the Origin', '6.1 Rantau Jauh dari Asalan'],
    ['Which inequality does the **shaded region** in **Diagram 1** represent?', 'Ketaksamaan manakah yang diwakili oleh **rantau berlorek** dalam **Rajah 1**?'],
    ['x + y ≥ 5', 'x + y ≤ 5', 'x + y > 5', 'x + y < 5'],
    [['Test the origin: 0 + 0 = 0.', 'Uji asalan: 0 + 0 = 0.'], ['The origin is NOT shaded, and the line is solid.', 'Asalan TIDAK berlorek, dan garis padu.']],
    ['The origin (0 < 5) is unshaded, so the region is the other side, line included: **x + y ≥ 5**.', 'Asalan (0 < 5) tidak berlorek, maka rantau ialah bahagian lain, termasuk garis: **x + y ≥ 5**.'],
    { figure: SUM5 }),

  q('m4c6_24', '6.1', 'refresh', ['6.1 Which Line Is Solid?', '6.1 Garis Mana yang Padu?'],
    ['For which inequality is the boundary line drawn **solid**?', 'Bagi ketaksamaan manakah garis sempadan dilukis **padu**?'],
    ['y ≥ 4x', 'y > 4x', 'y < 4x', 'x > 4'],
    [['Solid lines go with ≤ and ≥.', 'Garis padu digunakan dengan ≤ dan ≥.'], ['< and > use dashed lines.', '< dan > menggunakan garis putus-putus.']],
    ['Only **y ≥ 4x** includes its line, so only its boundary is solid.', 'Hanya **y ≥ 4x** termasuk garisnya, maka hanya sempadannya padu.']),

  q('m4c6_25', '6.1', 'advance', ['6.1 The Test Point', '6.1 Titik Ujian'],
    ['To shade `y > 3x + 2`, a pupil tests the point (0, 0). What should the pupil conclude?', 'Untuk melorek `y > 3x + 2`, seorang murid menguji titik (0, 0). Apakah kesimpulan murid itu?'],
    [['0 > 2 is false, so shade the side without the origin', '0 > 2 palsu, maka lorek bahagian tanpa asalan'], ['0 > 2 is false, so shade the side with the origin', '0 > 2 palsu, maka lorek bahagian dengan asalan'], ['0 > 2 is true, so shade the side with the origin', '0 > 2 benar, maka lorek bahagian dengan asalan'], ['(0, 0) cannot be used as a test point', '(0, 0) tidak boleh digunakan sebagai titik ujian']],
    [['Substitute x = 0 and y = 0.', 'Gantikan x = 0 dan y = 0.'], ['If the test point fails, shade the other side.', 'Jika titik ujian gagal, lorek bahagian lain.']],
    ['0 > 3(0) + 2 means 0 > 2, which is false, so **shade the side without the origin**. (0, 0) works as a test point whenever the line misses it.', '0 > 3(0) + 2 bermaksud 0 > 2, iaitu palsu, maka **lorek bahagian tanpa asalan**. (0, 0) boleh digunakan sebagai titik ujian selagi garis tidak melaluinya.']),

  q('m4c6_26', '6.1', 'advance', ['6.1 Finding the Line', '6.1 Mencari Garis'],
    ['The dashed line in **Diagram 1** passes through (0, 6) and (3, 0). Which inequality describes the **shaded region**?', 'Garis putus-putus dalam **Rajah 1** melalui (0, 6) dan (3, 0). Ketaksamaan manakah yang menerangkan **rantau berlorek**?'],
    ['y > −2x + 6', 'y < −2x + 6', 'y ≥ −2x + 6', 'y > −2x + 3'],
    [['Gradient = (0 − 6) ÷ (3 − 0) = −2; y-intercept = 6.', 'Kecerunan = (0 − 6) ÷ (3 − 0) = −2; pintasan-y = 6.'], ['The shading is above the line, and the line is dashed.', 'Lorekan di atas garis, dan garis putus-putus.']],
    ['The line is `y = −2x + 6`; above it with a dashed line gives **y > −2x + 6**. −2x + 3 uses the x-intercept as the y-intercept.', 'Garis ialah `y = −2x + 6`; di atasnya dengan garis putus-putus memberi **y > −2x + 6**. −2x + 3 menggunakan pintasan-x sebagai pintasan-y.'],
    { figure: AWAY }),

  q('m4c6_27', '6.1', 'advance', ['6.1 Rearranging', '6.1 Menyusun Semula'],
    ['Which inequality is the same as `2y − x ≥ 4`?', 'Ketaksamaan manakah yang sama dengan `2y − x ≥ 4`?'],
    ['y ≥ ½x + 2', 'y ≤ ½x + 2', 'y ≥ 2x + 4', 'y ≥ x + 4'],
    [['Add x to both sides: 2y ≥ x + 4.', 'Tambah x pada kedua-dua belah: 2y ≥ x + 4.'], ['Divide by 2. Dividing by a positive number keeps the sign.', 'Bahagi dengan 2. Membahagi dengan nombor positif mengekalkan simbol.']],
    ['2y ≥ x + 4, so **y ≥ ½x + 2**. The sign only flips when you multiply or divide by a negative number.', '2y ≥ x + 4, maka **y ≥ ½x + 2**. Simbol hanya bertukar apabila mendarab atau membahagi dengan nombor negatif.']),

  q('m4c6_28', '6.1', 'advance', ['6.1 Dividing by a Negative', '6.1 Membahagi dengan Negatif'],
    ['Which inequality is the same as `−y < x − 3`?', 'Ketaksamaan manakah yang sama dengan `−y < x − 3`?'],
    ['y > −x + 3', 'y < −x + 3', 'y > x − 3', 'y < x + 3'],
    [['Multiply both sides by −1.', 'Darab kedua-dua belah dengan −1.'], ['Multiplying by a negative number reverses the sign.', 'Mendarab dengan nombor negatif menterbalikkan simbol.']],
    ['× (−1): y > −(x − 3) = −x + 3, so **y > −x + 3**. Keeping `<` forgets to reverse the sign.', '× (−1): y > −(x − 3) = −x + 3, maka **y > −x + 3**. Mengekalkan `<` terlupa menterbalikkan simbol.']),

  q('m4c6_29', '6.1', 'refresh', ['6.1 Lift Load', '6.1 Muatan Lif'],
    ['A lift carries **at most** 600 kg. An adult weighs 75 kg and a child 40 kg. Which inequality shows x adults and y children in the lift?', 'Sebuah lif membawa **paling banyak** 600 kg. Seorang dewasa berjisim 75 kg dan seorang kanak-kanak 40 kg. Ketaksamaan manakah yang menunjukkan x orang dewasa dan y kanak-kanak dalam lif?'],
    ['75x + 40y ≤ 600', '75x + 40y ≥ 600', '40x + 75y ≤ 600', 'x + y ≤ 600'],
    [['Total mass = 75x + 40y.', 'Jumlah jisim = 75x + 40y.'], ['"At most" gives ≤.', '"Paling banyak" memberi ≤.']],
    ['**75x + 40y ≤ 600**. x + y ≤ 600 counts people, not kilograms.', '**75x + 40y ≤ 600**. x + y ≤ 600 membilang orang, bukan kilogram.']),

  /* ===================== 6.2 Systems of linear inequalities ===================== */
  q('m4c6_30', '6.2', 'refresh', ['6.2 Inequalities of a Triangle', '6.2 Ketaksamaan bagi Segi Tiga'],
    ['Which inequalities define the **shaded region** in **Diagram 1**?', 'Ketaksamaan manakah yang mentakrifkan **rantau berlorek** dalam **Rajah 1**?'],
    [['y ≥ x, y ≤ 4, x ≥ 0', 'y ≥ x, y ≤ 4, x ≥ 0'], ['y ≤ x, y ≤ 4, x ≥ 0', 'y ≤ x, y ≤ 4, x ≥ 0'], ['y ≥ x, y ≥ 4, x ≥ 0', 'y ≥ x, y ≥ 4, x ≥ 0'], ['y ≥ x, y ≤ 4, x ≤ 0', 'y ≥ x, y ≤ 4, x ≤ 0']],
    [['The region is above y = x and below y = 4.', 'Rantau di atas y = x dan di bawah y = 4.'], ['It is also to the right of the y-axis.', 'Ia juga di kanan paksi-y.']],
    ['Above y = x, below y = 4 and right of the y-axis, all solid: **y ≥ x, y ≤ 4, x ≥ 0**.', 'Di atas y = x, di bawah y = 4 dan di kanan paksi-y, semuanya padu: **y ≥ x, y ≤ 4, x ≥ 0**.'],
    { figure: TRI2 }),

  q('m4c6_31', '6.2', 'refresh', ['6.2 Point in a Triangle', '6.2 Titik dalam Segi Tiga'],
    ['Which point lies in the **shaded region** of **Diagram 1**?', 'Titik manakah terletak dalam **rantau berlorek** pada **Rajah 1**?'],
    ['(1, 3)', '(3, 2)', '(−1, 2)', '(2, 5)'],
    [['The region is y ≥ x, y ≤ 4, x ≥ 0.', 'Rantau ialah y ≥ x, y ≤ 4, x ≥ 0.'], ['Check each inequality in turn.', 'Semak setiap ketaksamaan satu demi satu.']],
    ['(1, 3): 3 ≥ 1, 3 ≤ 4, 1 ≥ 0 ✓ — **(1, 3)**. (3, 2) is below y = x, (−1, 2) is left of the y-axis, (2, 5) is above y = 4.', '(1, 3): 3 ≥ 1, 3 ≤ 4, 1 ≥ 0 ✓ — **(1, 3)**. (3, 2) di bawah y = x, (−1, 2) di kiri paksi-y, (2, 5) di atas y = 4.'],
    { figure: TRI2 }),

  q('m4c6_32', '6.2', 'advance', ['6.2 Mixed Boundaries', '6.2 Sempadan Bercampur'],
    ['Which inequalities define the **shaded region** in **Diagram 1**?', 'Ketaksamaan manakah yang mentakrifkan **rantau berlorek** dalam **Rajah 1**?'],
    [['y < x + 3, y ≥ 1, x ≤ 3', 'y < x + 3, y ≥ 1, x ≤ 3'], ['y ≤ x + 3, y ≥ 1, x ≤ 3', 'y ≤ x + 3, y ≥ 1, x ≤ 3'], ['y > x + 3, y ≥ 1, x ≤ 3', 'y > x + 3, y ≥ 1, x ≤ 3'], ['y < x + 3, y ≤ 1, x ≥ 3', 'y < x + 3, y ≤ 1, x ≥ 3']],
    [['Below the dashed line y = x + 3.', 'Di bawah garis putus-putus y = x + 3.'], ['Above the solid line y = 1, left of the solid line x = 3.', 'Di atas garis padu y = 1, di kiri garis padu x = 3.']],
    ['**y < x + 3, y ≥ 1, x ≤ 3**. Only the sloping line is dashed, so only it takes a strict sign.', '**y < x + 3, y ≥ 1, x ≤ 3**. Hanya garis condong putus-putus, maka hanya ia menggunakan simbol tegas.'],
    { figure: SLANT }),

  q('m4c6_33', '6.2', 'advance', ['6.2 A Corner on a Dashed Line', '6.2 Bucu pada Garis Putus-putus'],
    ['In **Diagram 1**, is the corner point (3, 6) part of the shaded region?', 'Dalam **Rajah 1**, adakah titik bucu (3, 6) sebahagian daripada rantau berlorek?'],
    [['No: it lies on the dashed line y = x + 3', 'Tidak: ia terletak pada garis putus-putus y = x + 3'], ['Yes: every corner is part of the region', 'Ya: setiap bucu sebahagian daripada rantau'], ['Yes: it satisfies x ≤ 3', 'Ya: ia memuaskan x ≤ 3'], ['No: it does not satisfy y ≥ 1', 'Tidak: ia tidak memuaskan y ≥ 1']],
    [['Check y < x + 3 at (3, 6).', 'Semak y < x + 3 pada (3, 6).'], ['6 < 6?', '6 < 6?']],
    ['6 < 3 + 3 is false: (3, 6) is on the dashed line, so **it is not in the region**, even though it meets x ≤ 3 and y ≥ 1.', '6 < 3 + 3 palsu: (3, 6) pada garis putus-putus, maka **ia tidak dalam rantau**, walaupun ia memenuhi x ≤ 3 dan y ≥ 1.'],
    { figure: SLANT }),

  q('m4c6_34', '6.2', 'advance', ['6.2 Choosing a Region', '6.2 Memilih Rantau'],
    ['**Diagram 1** shows the lines `y = 2x` and `x + y = 6`. Which region satisfies `y ≤ 2x` and `x + y ≥ 6`?', '**Rajah 1** menunjukkan garis `y = 2x` dan `x + y = 6`. Rantau manakah memuaskan `y ≤ 2x` dan `x + y ≥ 6`?'],
    ['III', 'I', 'II', 'IV'],
    [['y ≤ 2x is below (to the right of) the steep line.', 'y ≤ 2x ialah di bawah (di kanan) garis curam.'], ['x + y ≥ 6 is above the line x + y = 6. Test (5, 3).', 'x + y ≥ 6 ialah di atas garis x + y = 6. Uji (5, 3).']],
    ['(5, 3): 3 ≤ 10 ✓ and 8 ≥ 6 ✓, so the answer is **III**. Region IV is y ≤ 2x and x + y ≤ 6.', '(5, 3): 3 ≤ 10 ✓ dan 8 ≥ 6 ✓, maka jawapannya **III**. Rantau IV ialah y ≤ 2x dan x + y ≤ 6.'],
    { figure: CROSS2 }),

  q('m4c6_35', '6.2', 'refresh', ['6.2 First Quadrant', '6.2 Sukuan Pertama'],
    ['Which region satisfies both `x ≥ 0` and `y ≥ 0`?', 'Rantau manakah memuaskan kedua-dua `x ≥ 0` dan `y ≥ 0`?'],
    [['The first quadrant, axes included', 'Sukuan pertama, termasuk paksi'], ['The second quadrant', 'Sukuan kedua'], ['The third quadrant', 'Sukuan ketiga'], ['Only the origin', 'Asalan sahaja']],
    [['x ≥ 0 is right of the y-axis.', 'x ≥ 0 ialah di kanan paksi-y.'], ['y ≥ 0 is above the x-axis.', 'y ≥ 0 ialah di atas paksi-x.']],
    ['Right and above: **the first quadrant, with the axes included**. Real quantities (items, people) usually need these two.', 'Kanan dan atas: **sukuan pertama, termasuk paksi**. Kuantiti sebenar (item, orang) biasanya memerlukan kedua-duanya.']),

  q('m4c6_36', '6.2', 'refresh', ['6.2 Team Rules', '6.2 Peraturan Pasukan'],
    ['A team has x boys and y girls. It has **at most 12** members and **at least 4** girls. Which system fits?', 'Sebuah pasukan mempunyai x lelaki dan y perempuan. Ia mempunyai **paling banyak 12** ahli dan **sekurang-kurangnya 4** perempuan. Sistem manakah yang sesuai?'],
    [['x + y ≤ 12, y ≥ 4', 'x + y ≤ 12, y ≥ 4'], ['x + y ≥ 12, y ≥ 4', 'x + y ≥ 12, y ≥ 4'], ['x + y ≤ 12, x ≥ 4', 'x + y ≤ 12, x ≥ 4'], ['x + y < 12, y > 4', 'x + y < 12, y > 4']],
    [['Members = x + y, and "at most" gives ≤.', 'Ahli = x + y, dan "paling banyak" memberi ≤.'], ['Girls are y, and "at least" gives ≥.', 'Perempuan ialah y, dan "sekurang-kurangnya" memberi ≥.']],
    ['**x + y ≤ 12, y ≥ 4**. `x ≥ 4` puts the condition on the boys.', '**x + y ≤ 12, y ≥ 4**. `x ≥ 4` meletakkan syarat pada lelaki.']),

  q('m4c6_37', '6.2', 'advance', ['6.2 Two Conditions', '6.2 Dua Syarat'],
    ['A class has **at least 3** boys (x), and the number of girls (y) is **fewer than twice** the number of boys. Which system fits?', 'Sebuah kelas mempunyai **sekurang-kurangnya 3** lelaki (x), dan bilangan perempuan (y) **kurang daripada dua kali** bilangan lelaki. Sistem manakah yang sesuai?'],
    [['x ≥ 3, y < 2x', 'x ≥ 3, y < 2x'], ['x ≥ 3, y > 2x', 'x ≥ 3, y > 2x'], ['x > 3, y ≤ 2x', 'x > 3, y ≤ 2x'], ['y ≥ 3, x < 2y', 'y ≥ 3, x < 2y']],
    [['"At least 3 boys": x ≥ 3.', '"Sekurang-kurangnya 3 lelaki": x ≥ 3.'], ['"Fewer than twice the boys": y < 2x.', '"Kurang daripada dua kali lelaki": y < 2x.']],
    ['**x ≥ 3, y < 2x**. "Fewer than" is strict, and "at least" is not.', '**x ≥ 3, y < 2x**. "Kurang daripada" adalah tegas, dan "sekurang-kurangnya" tidak.']),

  q('m4c6_38', '6.2', 'advance', ['6.2 Possible Combination', '6.2 Gabungan yang Mungkin'],
    ['The conditions are `x + y ≤ 8`, `x ≥ 2` and `y ≥ x`. Which (x, y) satisfies all three?', 'Syaratnya ialah `x + y ≤ 8`, `x ≥ 2` dan `y ≥ x`. (x, y) manakah yang memuaskan ketiga-tiganya?'],
    ['(3, 4)', '(1, 5)', '(4, 3)', '(4, 5)'],
    [['Test each pair in all three.', 'Uji setiap pasangan dalam ketiga-tiganya.'], ['One failure is enough to reject it.', 'Satu kegagalan sudah cukup untuk menolaknya.']],
    ['(3, 4): 7 ≤ 8, 3 ≥ 2, 4 ≥ 3 ✓ — **(3, 4)**. (1, 5) fails x ≥ 2; (4, 3) fails y ≥ x; (4, 5) gives 9 > 8.', '(3, 4): 7 ≤ 8, 3 ≥ 2, 4 ≥ 3 ✓ — **(3, 4)**. (1, 5) gagal x ≥ 2; (4, 3) gagal y ≥ x; (4, 5) memberi 9 > 8.']),

  q('m4c6_39', '6.2', 'advance', ['6.2 Greatest Value', '6.2 Nilai Terbesar'],
    ['For points in the **shaded region** of **Diagram 1**, what is the **greatest** value of `x + y`?', 'Bagi titik dalam **rantau berlorek** pada **Rajah 1**, apakah nilai **terbesar** bagi `x + y`?'],
    ['8', '4', '6', '16'],
    [['The greatest value is at a corner of the region.', 'Nilai terbesar berada di bucu rantau.'], ['The corners are (0, 0), (0, 4) and (4, 4).', 'Bucunya ialah (0, 0), (0, 4) dan (4, 4).']],
    ['x + y at the corners: 0, 4 and 8. The greatest is **8**, at (4, 4). 16 multiplies instead of adding.', 'x + y pada bucu: 0, 4 dan 8. Yang terbesar ialah **8**, pada (4, 4). 16 mendarab, bukan menambah.'],
    { figure: TRI2 }),

  q('m4c6_40', '6.2', 'advance', ['6.2 Whole-number Points', '6.2 Titik Nombor Bulat'],
    ['**Diagram 1** shows the region `x ≥ 1`, `y ≥ 1`, `x + y ≤ 4`. How many points with **whole-number** coordinates lie in it?', '**Rajah 1** menunjukkan rantau `x ≥ 1`, `y ≥ 1`, `x + y ≤ 4`. Berapakah bilangan titik dengan koordinat **nombor bulat** dalam rantau itu?'],
    ['6', '3', '9', '10'],
    [['x = 1: y = 1, 2, 3.', 'x = 1: y = 1, 2, 3.'], ['x = 2: y = 1, 2. x = 3: y = 1.', 'x = 2: y = 1, 2. x = 3: y = 1.']],
    ['3 + 2 + 1 = **6** points, counting those on the solid edges. 3 counts only the points with x = 1.', '3 + 2 + 1 = **6** titik, termasuk yang pada sisi padu. 3 hanya mengira titik dengan x = 1.'],
    { figure: LATTICE }),

  q('m4c6_41', '6.2', 'advance', ['6.2 Between Parallel Lines', '6.2 Antara Garis Selari'],
    ['Which inequalities define the **shaded region** in **Diagram 1**?', 'Ketaksamaan manakah yang mentakrifkan **rantau berlorek** dalam **Rajah 1**?'],
    [['y ≤ x + 1 and y > x − 2', 'y ≤ x + 1 dan y > x − 2'], ['y ≥ x + 1 and y < x − 2', 'y ≥ x + 1 dan y < x − 2'], ['y ≤ x + 1 and y ≥ x − 2', 'y ≤ x + 1 dan y ≥ x − 2'], ['y < x + 1 and y > x − 2', 'y < x + 1 dan y > x − 2']],
    [['The band is below the upper line and above the lower line.', 'Jalur di bawah garis atas dan di atas garis bawah.'], ['The upper line is solid; the lower line is dashed.', 'Garis atas padu; garis bawah putus-putus.']],
    ['Below the solid `y = x + 1` and above the dashed `y = x − 2`: **y ≤ x + 1 and y > x − 2**.', 'Di bawah `y = x + 1` yang padu dan di atas `y = x − 2` yang putus-putus: **y ≤ x + 1 dan y > x − 2**.'],
    { figure: BAND }),

  q('m4c6_42', '6.2', 'refresh', ['6.2 Points on a Dashed Line', '6.2 Titik pada Garis Putus-putus'],
    ['A point lies exactly on a **dashed** boundary line of a region. Which statement is true?', 'Sebuah titik terletak tepat pada garis sempadan **putus-putus** suatu rantau. Pernyataan manakah yang benar?'],
    [['It is not in the region', 'Ia tidak berada dalam rantau'], ['It is in the region', 'Ia berada dalam rantau'], ['It is in the region only if it is a corner', 'Ia berada dalam rantau hanya jika ia bucu'], ['It depends on the gradient of the line', 'Ia bergantung pada kecerunan garis']],
    [['Dashed lines come from < or >.', 'Garis putus-putus datang daripada < atau >.'], ['Those signs leave out equality.', 'Simbol itu tidak termasuk kesamaan.']],
    ['A dashed line marks a strict inequality, so **the point is not in the region** — corner or not.', 'Garis putus-putus menandakan ketaksamaan tegas, maka **titik itu tidak berada dalam rantau** — bucu atau tidak.']),

  q('m4c6_43', '6.2', 'advance', ['6.2 Another Region', '6.2 Rantau Lain'],
    ['Using **Diagram 1**, which region satisfies `y ≥ 2x` and `x + y ≤ 6`?', 'Menggunakan **Rajah 1**, rantau manakah memuaskan `y ≥ 2x` dan `x + y ≤ 6`?'],
    ['II', 'I', 'III', 'IV'],
    [['y ≥ 2x is above (left of) the steep line.', 'y ≥ 2x ialah di atas (di kiri) garis curam.'], ['x + y ≤ 6 is below the other line. Test (0.5, 3).', 'x + y ≤ 6 ialah di bawah garis lain. Uji (0.5, 3).']],
    ['(0.5, 3): 3 ≥ 1 ✓ and 3.5 ≤ 6 ✓, so the answer is **II**. Region I is above both lines.', '(0.5, 3): 3 ≥ 1 ✓ dan 3.5 ≤ 6 ✓, maka jawapannya **II**. Rantau I di atas kedua-dua garis.'],
    { figure: CROSS2 }),

  q('m4c6_44', '6.2', 'advance', ['6.2 Shape of a Region', '6.2 Bentuk Rantau'],
    ['The region `y ≤ 6`, `y ≥ x` and `y ≥ −x` is shaded. What shape is it?', 'Rantau `y ≤ 6`, `y ≥ x` dan `y ≥ −x` dilorek. Apakah bentuknya?'],
    [['A triangle with corners (0, 0), (6, 6) and (−6, 6)', 'Segi tiga dengan bucu (0, 0), (6, 6) dan (−6, 6)'], ['A triangle with corners (0, 0), (6, 0) and (0, 6)', 'Segi tiga dengan bucu (0, 0), (6, 0) dan (0, 6)'], ['A square with side 6', 'Segi empat sama bersisi 6'], ['A region with no end', 'Rantau tanpa penghujung']],
    [['y = x and y = −x meet at the origin.', 'y = x dan y = −x bertemu di asalan.'], ['Each meets y = 6 at x = 6 and x = −6.', 'Setiap satu bertemu y = 6 pada x = 6 dan x = −6.']],
    ['The three lines close off **a triangle with corners (0, 0), (6, 6) and (−6, 6)**. The line y = 6 stops it going on forever.', 'Tiga garis itu membentuk **segi tiga dengan bucu (0, 0), (6, 6) dan (−6, 6)**. Garis y = 6 menghalangnya berterusan.']),
])

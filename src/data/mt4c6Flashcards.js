import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 6: LINEAR INEQUALITIES IN TWO VARIABLES
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c6f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C6_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'iword', label: L('Words to symbols', 'Perkataan kepada simbol') },
  { id: 'iline', label: L('Dashed or solid', 'Putus-putus atau padu') },
  { id: 'iside', label: L('Which side?', 'Bahagian mana?') },
  { id: 'isys', label: L('Systems & regions', 'Sistem & rantau') },
  { id: 'isolve', label: L('Problems', 'Masalah') },
]

const W = ['6.1 Writing Inequalities', '6.1 Menulis Ketaksamaan']
const D = ['6.1 Boundary Lines', '6.1 Garis Sempadan']
const S = ['6.1 Regions', '6.1 Rantau']
const Y = ['6.2 Systems', '6.2 Sistem']
const P = ['6.2 Problem Solving', '6.2 Penyelesaian Masalah']

export const MT4C6_FLASHCARDS = [
  /* ---------- Words to symbols ---------- */
  f('m4c6f_1', 'iword', W, ['What is a linear inequality in two variables?', 'Apakah ketaksamaan linear dalam dua pemboleh ubah?'], ['A relation such as ax + by < c\nusing <, >, ≤ or ≥', 'Hubungan seperti ax + by < c\nmenggunakan <, >, ≤ atau ≥'], null),
  f('m4c6f_2', 'iword', W, ['"At most 50"', '"Paling banyak 50"'], ['≤ 50', '≤ 50'], null),
  f('m4c6f_3', 'iword', W, ['"At least 50"', '"Sekurang-kurangnya 50"'], ['≥ 50', '≥ 50'], null),
  f('m4c6f_4', 'iword', W, ['"More than 50"', '"Lebih daripada 50"'], ['> 50', '> 50'], null),
  f('m4c6f_5', 'iword', W, ['"Less than 50"', '"Kurang daripada 50"'], ['< 50', '< 50'], null),
  f('m4c6f_6', 'iword', W, ['"Not more than 50"', '"Tidak lebih daripada 50"'], ['≤ 50', '≤ 50'], null),
  f('m4c6f_7', 'iword', W, ['"Not less than 50"', '"Tidak kurang daripada 50"'], ['≥ 50', '≥ 50'], null),
  f('m4c6f_8', 'iword', W, ['"Maximum of 50"', '"Maksimum 50"'], ['≤ 50', '≤ 50'], null),
  f('m4c6f_9', 'iword', W, ['"Minimum of 50"', '"Minimum 50"'], ['≥ 50', '≥ 50'], null),
  f('m4c6f_10', 'iword', W, ['"y is at least twice x"', '"y sekurang-kurangnya dua kali x"'], ['y ≥ 2x', 'y ≥ 2x'], null),
  f('m4c6f_11', 'iword', W, ['"y exceeds x by more than 3"', '"y melebihi x lebih daripada 3"'], ['y − x > 3', 'y − x > 3'], null),
  f('m4c6f_12', 'iword', W, ['Pens RM2 (x), books RM5 (y), budget RM20', 'Pen RM2 (x), buku RM5 (y), bajet RM20'], ['2x + 5y ≤ 20', '2x + 5y ≤ 20'], null),

  /* ---------- Dashed or solid ---------- */
  f('m4c6f_13', 'iline', D, ['Line style for < or >', 'Jenis garis untuk < atau >'], ['Dashed', 'Putus-putus'], ['Points on the line are left out.', 'Titik pada garis tidak termasuk.']),
  f('m4c6f_14', 'iline', D, ['Line style for ≤ or ≥', 'Jenis garis untuk ≤ atau ≥'], ['Solid', 'Padu'], ['Points on the line are included.', 'Titik pada garis termasuk.']),
  f('m4c6f_15', 'iline', D, ['What is the boundary line of y < 3x + 1?', 'Apakah garis sempadan bagi y < 3x + 1?'], ['y = 3x + 1\ndrawn dashed', 'y = 3x + 1\ndilukis putus-putus'], null),
  f('m4c6f_16', 'iline', D, ['Is a point on a dashed line in the region?', 'Adakah titik pada garis putus-putus dalam rantau?'], ['No', 'Tidak'], null),
  f('m4c6f_17', 'iline', D, ['Is a point on a solid line in the region?', 'Adakah titik pada garis padu dalam rantau?'], ['Yes, if it meets the other conditions', 'Ya, jika ia memenuhi syarat lain'], null),
  f('m4c6f_18', 'iline', D, ['Boundary of x ≥ 2', 'Sempadan bagi x ≥ 2'], ['The vertical line x = 2, solid', 'Garis mencancang x = 2, padu'], null),
  f('m4c6f_19', 'iline', D, ['Boundary of y > −1', 'Sempadan bagi y > −1'], ['The horizontal line y = −1, dashed', 'Garis mengufuk y = −1, putus-putus'], null),
  f('m4c6f_20', 'iline', D, ['Does the shaded side decide the line style?', 'Adakah bahagian berlorek menentukan jenis garis?'], ['No\nOnly the sign does', 'Tidak\nHanya simbol yang menentukan'], null),
  f('m4c6f_21', 'iline', D, ['Line through (0, 4) and (2, 0)', 'Garis melalui (0, 4) dan (2, 0)'], ['y = −2x + 4', 'y = −2x + 4'], ['Gradient −4 ÷ 2 = −2, y-intercept 4.', 'Kecerunan −4 ÷ 2 = −2, pintasan-y 4.']),
  f('m4c6f_22', 'iline', D, ['Line through (0, 6) and (3, 0)', 'Garis melalui (0, 6) dan (3, 0)'], ['y = −2x + 6', 'y = −2x + 6'], null),
  f('m4c6f_23', 'iline', D, ['Quick way to draw x + y = 5', 'Cara cepat melukis x + y = 5'], ['Join the intercepts\n(5, 0) and (0, 5)', 'Sambung pintasan\n(5, 0) dan (0, 5)'], null),
  f('m4c6f_24', 'iline', D, ['Line for the x-axis', 'Garis bagi paksi-x'], ['y = 0', 'y = 0'], null),

  /* ---------- Which side? ---------- */
  f('m4c6f_25', 'iside', S, ['y > mx + c: which side?', 'y > mx + c: bahagian mana?'], ['Above the line', 'Di atas garis'], null),
  f('m4c6f_26', 'iside', S, ['y < mx + c: which side?', 'y < mx + c: bahagian mana?'], ['Below the line', 'Di bawah garis'], null),
  f('m4c6f_27', 'iside', S, ['x > k: which side?', 'x > k: bahagian mana?'], ['Right of the vertical line x = k', 'Kanan garis mencancang x = k'], null),
  f('m4c6f_28', 'iside', S, ['x < k: which side?', 'x < k: bahagian mana?'], ['Left of the vertical line x = k', 'Kiri garis mencancang x = k'], null),
  f('m4c6f_29', 'iside', S, ['The test-point method', 'Kaedah titik ujian'], ['Put a point (often the origin) into the inequality\nTrue: shade its side\nFalse: shade the other side', 'Gantikan satu titik (biasanya asalan) ke dalam ketaksamaan\nBenar: lorek bahagiannya\nPalsu: lorek bahagian lain'], null),
  f('m4c6f_30', 'iside', S, ['When can\'t you use (0, 0) as a test point?', 'Bila (0, 0) tidak boleh digunakan sebagai titik ujian?'], ['When the line passes through the origin', 'Apabila garis melalui asalan'], null),
  f('m4c6f_31', 'iside', S, ['x + y ≥ 5: does the origin lie in it?', 'x + y ≥ 5: adakah asalan di dalamnya?'], ['No\n0 ≥ 5 is false', 'Tidak\n0 ≥ 5 palsu'], null),
  f('m4c6f_32', 'iside', S, ['Before reading the side, write the inequality as …', 'Sebelum membaca bahagian, tulis ketaksamaan sebagai …'], ['y on its own: y > …, y ≤ …', 'y sahaja di sebelah kiri: y > …, y ≤ …'], null),
  f('m4c6f_33', 'iside', S, ['Multiplying or dividing by a negative number', 'Mendarab atau membahagi dengan nombor negatif'], ['Reverses the sign\n< becomes >', 'Menterbalikkan simbol\n< menjadi >'], null),
  f('m4c6f_34', 'iside', S, ['−y < x − 3 as y …', '−y < x − 3 sebagai y …'], ['y > −x + 3', 'y > −x + 3'], null),
  f('m4c6f_35', 'iside', S, ['2y − x ≥ 4 as y …', '2y − x ≥ 4 sebagai y …'], ['y ≥ ½x + 2', 'y ≥ ½x + 2'], null),
  f('m4c6f_36', 'iside', S, ['Does (2, 3) satisfy y > 2x − 1?', 'Adakah (2, 3) memuaskan y > 2x − 1?'], ['No\n3 > 3 is false', 'Tidak\n3 > 3 palsu'], null),

  /* ---------- Systems & regions ---------- */
  f('m4c6f_37', 'isys', Y, ['What is a system of linear inequalities?', 'Apakah sistem ketaksamaan linear?'], ['Two or more inequalities that must all hold together', 'Dua atau lebih ketaksamaan yang mesti dipenuhi serentak'], null),
  f('m4c6f_38', 'isys', Y, ['Region of a system', 'Rantau bagi suatu sistem'], ['Where all the shaded regions overlap', 'Di mana semua rantau berlorek bertindih'], null),
  f('m4c6f_39', 'isys', Y, ['x ≥ 0 and y ≥ 0 together', 'x ≥ 0 dan y ≥ 0 bersama'], ['The first quadrant, axes included', 'Sukuan pertama, termasuk paksi'], null),
  f('m4c6f_40', 'isys', Y, ['Is a point in a system\'s region?', 'Adakah titik dalam rantau suatu sistem?'], ['Check it in every inequality\nOne failure = outside', 'Semak dalam setiap ketaksamaan\nSatu gagal = di luar'], null),
  f('m4c6f_41', 'isys', Y, ['Corners of y ≤ 2x, y ≤ −x + 6, y ≥ 0', 'Bucu y ≤ 2x, y ≤ −x + 6, y ≥ 0'], ['(0, 0), (6, 0), (2, 4)', '(0, 0), (6, 0), (2, 4)'], null),
  f('m4c6f_42', 'isys', Y, ['How to find a corner of a region', 'Cara mencari bucu rantau'], ['Solve the two boundary equations simultaneously', 'Selesaikan dua persamaan sempadan secara serentak'], null),
  f('m4c6f_43', 'isys', Y, ['y = 2x meets y = −x + 6 at …', 'y = 2x bertemu y = −x + 6 di …'], ['(2, 4)', '(2, 4)'], ['2x = −x + 6, so x = 2.', '2x = −x + 6, maka x = 2.']),
  f('m4c6f_44', 'isys', Y, ['Region between two parallel lines', 'Rantau antara dua garis selari'], ['Below the upper line\nand above the lower line', 'Di bawah garis atas\ndan di atas garis bawah'], null),
  f('m4c6f_45', 'isys', Y, ['A corner on a dashed line is …', 'Bucu pada garis putus-putus …'], ['Not part of the region', 'Bukan sebahagian daripada rantau'], null),
  f('m4c6f_46', 'isys', Y, ['Reading a region: three steps', 'Membaca rantau: tiga langkah'], ['1. Name each boundary line\n2. Pick the side\n3. Solid or dashed for the sign', '1. Namakan setiap garis sempadan\n2. Pilih bahagian\n3. Padu atau putus-putus untuk simbol'], null),
  f('m4c6f_47', 'isys', Y, ['Shape of y ≤ 6, y ≥ x, y ≥ −x', 'Bentuk y ≤ 6, y ≥ x, y ≥ −x'], ['Triangle (0, 0), (6, 6), (−6, 6)', 'Segi tiga (0, 0), (6, 6), (−6, 6)'], null),
  f('m4c6f_48', 'isys', Y, ['Region with no closing line', 'Rantau tanpa garis penutup'], ['It goes on without end (unbounded)', 'Ia berterusan tanpa penghujung (tak terbatas)'], null),

  /* ---------- Problems ---------- */
  f('m4c6f_49', 'isolve', P, ['First step in a word problem', 'Langkah pertama dalam masalah berayat'], ['Say what x and y stand for', 'Nyatakan apa yang diwakili x dan y'], null),
  f('m4c6f_50', 'isolve', P, ['Hall: at most 100 people', 'Dewan: paling banyak 100 orang'], ['x + y ≤ 100', 'x + y ≤ 100'], null),
  f('m4c6f_51', 'isolve', P, ['Adults (x) at least twice children (y)', 'Dewasa (x) sekurang-kurangnya dua kali kanak-kanak (y)'], ['x ≥ 2y', 'x ≥ 2y'], null),
  f('m4c6f_52', 'isolve', P, ['Lift: adults 75 kg, children 40 kg, at most 600 kg', 'Lif: dewasa 75 kg, kanak-kanak 40 kg, paling banyak 600 kg'], ['75x + 40y ≤ 600', '75x + 40y ≤ 600'], null),
  f('m4c6f_53', 'isolve', P, ['Why add x ≥ 0 and y ≥ 0 in a real problem?', 'Mengapa tambah x ≥ 0 dan y ≥ 0 dalam masalah sebenar?'], ['You cannot have a negative number of items', 'Tidak boleh ada bilangan item yang negatif'], null),
  f('m4c6f_54', 'isolve', P, ['Where is the greatest or least value of x + y?', 'Di manakah nilai terbesar atau terkecil x + y?'], ['At a corner of the region', 'Di bucu rantau'], null),
  f('m4c6f_55', 'isolve', P, ['Corners (0, 0), (0, 4), (4, 4): greatest x + y?', 'Bucu (0, 0), (0, 4), (4, 4): x + y terbesar?'], ['8 at (4, 4)', '8 pada (4, 4)'], null),
  f('m4c6f_56', 'isolve', P, ['Whole-number points in x ≥ 1, y ≥ 1, x + y ≤ 4', 'Titik nombor bulat dalam x ≥ 1, y ≥ 1, x + y ≤ 4'], ['6', '6'], null),
  f('m4c6f_57', 'isolve', P, ['Checking a combination such as (6, 3)', 'Menyemak gabungan seperti (6, 3)'], ['Substitute into every inequality', 'Gantikan ke dalam setiap ketaksamaan'], null),
  f('m4c6f_58', 'isolve', P, ['Common slip with "at most"', 'Kesilapan biasa dengan "paling banyak"'], ['Writing < instead of ≤', 'Menulis < dan bukan ≤'], null),
  f('m4c6f_59', 'isolve', P, ['Common slip with dashed lines', 'Kesilapan biasa dengan garis putus-putus'], ['Counting points on the line as inside', 'Mengira titik pada garis sebagai di dalam'], null),
  f('m4c6f_60', 'isolve', P, ['Common slip when rearranging', 'Kesilapan biasa semasa menyusun semula'], ['Forgetting to reverse the sign after dividing by a negative', 'Terlupa menterbalikkan simbol selepas membahagi dengan negatif'], null),
]

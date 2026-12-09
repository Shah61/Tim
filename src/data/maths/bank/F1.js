import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/F1.js'

/* Tingkatan 1 · KSSM Matematik */
const stem = { kind: 'stemleaf', rows: [[2, [3, 5, 8]], [3, [0, 1, 1, 6, 9]], [4, [2, 4, 7]], [5, [0, 3]]], head: [L('Stem', 'Batang'), L('Leaf', 'Daun')], key: L('Key: 2 | 3 means 23', 'Kekunci: 2 | 3 bermaksud 23') }

export default [
  // ---- Bab 1 · Nombor nisbah
  q('F1-1-01', {
    sk: '1.1', p: ['Which integer does point P represent?', 'Integer manakah yang diwakili oleh titik P?'],
    fig: { kind: 'numline', from: -5, to: 5, step: 1, points: [{ at: -3, label: 'P', color: 0 }] },
    a: '−3', o: [['3', 'sign'], ['−2', 'count'], ['−4', 'count']],
    h: ['Left of zero means negative.', 'Di sebelah kiri sifar bermaksud negatif.'],
    w: ['P is 3 units to the left of 0: −3.', 'P berada 3 unit di kiri 0: −3.'],
  }),
  q('F1-1-02', {
    sk: '1.2', p: ['Calculate.', 'Hitung.'], m: '(−8) + 5 − (−6)',
    a: '3', o: [['−9', 'sign'], ['19', 'sign'], ['−3', 'read']],
    h: ['Subtracting a negative is the same as adding.', 'Menolak nombor negatif sama dengan menambah.'],
    w: ['−8 + 5 = −3. −3 − (−6) = −3 + 6 = 3.', '−8 + 5 = −3. −3 − (−6) = −3 + 6 = 3.'],
  }),
  q('F1-1-03', {
    sk: '1.2', p: ['Calculate.', 'Hitung.'], m: '(−12) × (−3) ÷ (−4)',
    a: '−9', o: [['9', 'sign'], ['−36', 'read'], ['−1', 'bodmas']],
    h: ['Count the negative signs: an odd number of them gives a negative answer.', 'Kira tanda negatif: bilangan ganjil memberi jawapan negatif.'],
    w: ['(−12) × (−3) = 36. 36 ÷ (−4) = −9.', '(−12) × (−3) = 36. 36 ÷ (−4) = −9.'],
  }),
  q('F1-1-04', {
    sk: '1.2', p: ['A freezer is at −18 °C. The kitchen is at 27 °C. What is the difference in temperature?', 'Suhu sebuah peti sejuk beku ialah −18 °C. Suhu dapur ialah 27 °C. Berapakah beza suhu?'],
    fig: { kind: 'numline', from: -20, to: 30, step: 5, every: 2, points: [{ at: -18, label: '−18', color: 1 }, { at: 27, label: '27', color: 0 }], jumps: [{ from: -18, to: 27, label: '?', color: 3 }] },
    a: '45 °C', o: [['9 °C', 'sign'], ['−45 °C', 'sign'], ['−9 °C', 'sign']],
    h: ['Count from −18 up to 0, then from 0 up to 27.', 'Kira dari −18 hingga 0, kemudian dari 0 hingga 27.'],
    w: ['27 − (−18) = 27 + 18 = 45 °C.', '27 − (−18) = 27 + 18 = 45 °C.'],
  }),
  q('F1-1-05', {
    sk: '1.3', p: ['Calculate.', 'Hitung.'], m: '−{3}/{4} + {5}/{6}',
    a: '{1}/{12}', o: [['−{1}/{12}', 'sign'], ['{2}/{10}', 'denom'], ['−{19}/{12}', 'sign']],
    h: ['Common denominator 12.', 'Penyebut sepunya 12.'],
    w: ['−{9}/{12} + {10}/{12} = {1}/{12}.', '−{9}/{12} + {10}/{12} = {1}/{12}.'],
  }),
  q('F1-1-06', {
    sk: '1.5', p: ['Which number is the greatest?', 'Nombor manakah paling besar?'],
    a: '−{1}/{3}', o: [['−0.5', 'sign'], ['−0.65', 'sign'], ['−{3}/{4}', 'sign']],
    h: ['For negative numbers, the one closest to zero is the greatest.', 'Bagi nombor negatif, yang paling hampir dengan sifar paling besar.'],
    w: ['−{1}/{3} ≈ −0.33 is closest to 0, so it is greatest. −{3}/{4} = −0.75 is the smallest.', '−{1}/{3} ≈ −0.33 paling hampir dengan 0, jadi paling besar. −{3}/{4} = −0.75 paling kecil.'],
  }),

  // ---- Bab 2 · Faktor dan gandaan
  q('F1-2-01', {
    sk: '2.1', p: ['Find the HCF of 24 and 36.', 'Cari FSTB bagi 24 dan 36.'],
    a: '12', o: [['6', 'fact'], ['72', 'fact'], ['4', 'fact']],
    h: ['List the factors of each, then find the largest one they share.', 'Senaraikan faktor setiap nombor, kemudian cari yang terbesar dikongsi.'],
    w: ['24 = 2³ × 3, 36 = 2² × 3². HCF = 2² × 3 = 12. (72 is the LCM.)', '24 = 2³ × 3, 36 = 2² × 3². FSTB = 2² × 3 = 12. (72 ialah GSTK.)'],
  }),
  q('F1-2-02', {
    sk: '2.2', p: ['Bus A leaves the terminal every 12 minutes and bus B every 18 minutes. They both leave at 7:00 a.m. When do they next leave together?', 'Bas A bertolak dari terminal setiap 12 minit dan bas B setiap 18 minit. Kedua-duanya bertolak pada 7:00 a.m. Bilakah mereka bertolak bersama lagi?'],
    a: '7:36 a.m.', o: [['7:06 a.m.', 'fact'], ['10:36 a.m.', 'fact'], ['7:30 a.m.', 'op']],
    h: ['You need the LCM of 12 and 18.', 'Anda perlukan GSTK bagi 12 dan 18.'],
    w: ['LCM(12, 18) = 36 minutes. 7:00 + 36 min = 7:36 a.m. (12 × 18 = 216 min is a common multiple, but not the lowest.)', 'GSTK(12, 18) = 36 minit. 7:00 + 36 min = 7:36 a.m.'],
  }),
  q('F1-2-03', {
    sk: '2.1', p: ['Which is 60 written as a product of prime factors?', 'Yang manakah 60 ditulis sebagai hasil darab faktor perdana?'],
    a: '2² × 3 × 5', o: [['2² × 15', 'fact'], ['4 × 3 × 5', 'fact'], ['2 × 30', 'fact']],
    h: ['Every factor in the answer must be prime.', 'Setiap faktor dalam jawapan mesti nombor perdana.'],
    w: ['60 = 2 × 2 × 3 × 5 = 2² × 3 × 5. 15, 4 and 30 are not prime.', '60 = 2 × 2 × 3 × 5 = 2² × 3 × 5. 15, 4 dan 30 bukan perdana.'],
  }),
  q('F1-2-04', {
    sk: '2.2', p: ['Find the LCM of 6 and 8.', 'Cari GSTK bagi 6 dan 8.'],
    a: '24', o: [['48', 'fact'], ['2', 'fact'], ['14', 'op']],
    h: ['Multiples of 8: 8, 16, 24, … Which is also a multiple of 6?', 'Gandaan 8: 8, 16, 24, … Yang manakah juga gandaan 6?'],
    w: ['24 is the first number in both lists. (48 = 6 × 8 is common but not lowest; 2 is the HCF.)', '24 ialah nombor pertama dalam kedua-dua senarai. (48 sepunya tetapi bukan terkecil; 2 ialah FSTB.)'],
  }),

  // ---- Bab 3 · Kuasa dua, punca kuasa dua, kuasa tiga dan punca kuasa tiga
  q('F1-3-01', {
    sk: '3.1', p: ['Find the value.', 'Cari nilainya.'], m: '√(0.49)',
    a: '0.7', o: [['0.07', 'dec'], ['0.245', 'op'], ['7', 'dec']],
    h: ['Which number times itself gives 0.49?', 'Nombor manakah didarab dengan dirinya memberi 0.49?'],
    w: ['0.7 × 0.7 = 0.49, so √(0.49) = 0.7.', '0.7 × 0.7 = 0.49, jadi √(0.49) = 0.7.'],
  }),
  q('F1-3-02', {
    sk: '3.2', p: ['Find the value.', 'Cari nilainya.'], m: '∛(−64)',
    a: '−4', o: [['4', 'sign'], ['−8', 'index'], ['−21.3', 'op']],
    h: ['(−4) × (−4) × (−4) = ?', '(−4) × (−4) × (−4) = ?'],
    w: ['(−4)³ = −64, so the cube root is −4. Cube roots of negatives are negative.', '(−4)³ = −64, jadi punca kuasa tiga ialah −4.'],
  }),
  q('F1-3-03', {
    sk: '3.1', p: ['A square vegetable plot has an area of 169 m². What is its perimeter?', 'Sebuah batas sayur berbentuk segi empat sama mempunyai luas 169 m². Berapakah perimeternya?'],
    a: '52 m', o: [['13 m', 'read'], ['42.25 m', 'perim'], ['676 m', 'perim']],
    h: ['Side = √169.', 'Sisi = √169.'],
    w: ['Side = 13 m. Perimeter = 4 × 13 = 52 m.', 'Sisi = 13 m. Perimeter = 4 × 13 = 52 m.'],
  }),
  q('F1-3-04', {
    sk: '3.1', p: ['√50 lies between which two whole numbers?', '√50 terletak di antara dua nombor bulat yang manakah?'],
    a: ['7 and 8', '7 dan 8'], o: [[['25 and 26', '25 dan 26'], 'op'], [['6 and 7', '6 dan 7'], 'fact'], [['49 and 51', '49 dan 51'], 'read']],
    h: ['Which perfect squares are just below and just above 50?', 'Kuasa dua sempurna manakah tepat di bawah dan di atas 50?'],
    w: ['49 < 50 < 64, so 7 < √50 < 8.', '49 < 50 < 64, jadi 7 < √50 < 8.'],
  }),

  // ---- Bab 4 · Nisbah, kadar dan kadaran
  q('F1-4-01', {
    sk: '4.1', p: ['Given a : b = 2 : 3 and b : c = 4 : 5, find a : b : c.', 'Diberi a : b = 2 : 3 dan b : c = 4 : 5, cari a : b : c.'],
    a: '8 : 12 : 15', o: [['2 : 3 : 5', 'ratio'], ['2 : 12 : 5', 'ratio'], ['8 : 3 : 15', 'ratio']],
    h: ['Make the b parts the same: the LCM of 3 and 4 is 12.', 'Samakan bahagian b: GSTK bagi 3 dan 4 ialah 12.'],
    w: ['a : b = 8 : 12 and b : c = 12 : 15, so a : b : c = 8 : 12 : 15.', 'a : b = 8 : 12 dan b : c = 12 : 15, jadi a : b : c = 8 : 12 : 15.'],
  }),
  q('F1-4-02', {
    sk: '4.2', p: ['Convert 72 km/h to m/s.', 'Tukar 72 km/j kepada m/s.'],
    a: '20 m/s', o: [['72 000 m/s', 'unit'], ['1.2 m/s', 'unit'], ['259.2 m/s', 'inv']],
    h: ['1 km = 1000 m and 1 h = 3600 s.', '1 km = 1000 m dan 1 j = 3600 s.'],
    w: ['72 × 1000 ÷ 3600 = 20 m/s.', '72 × 1000 ÷ 3600 = 20 m/s.'],
  }),
  q('F1-4-03', {
    sk: '4.3', p: ['The graph shows the cost of prawns at a wet market. How much do 5 kg cost?', 'Graf menunjukkan harga udang di pasar basah. Berapakah harga 5 kg?'],
    fig: {
      kind: 'plot', x: [0, 6, 1], y: [0, 30, 5], xlabel: L('Mass (kg)', 'Jisim (kg)'), ylabel: L('Cost (RM)', 'Kos (RM)'),
      lines: [{ pts: [[0, 0], [6, 27]], color: 0 }],
      points: [{ at: [2, 9], label: '(2, 9)', pos: 'se' }, { at: [4, 18], label: '(4, 18)', pos: 'se' }],
    },
    a: 'RM22.50', o: [['RM22', 'graph'], ['RM25', 'prop'], ['RM20', 'scale']],
    h: ['Find the cost of 1 kg from a marked point.', 'Cari harga 1 kg daripada titik yang ditanda.'],
    w: ['RM9 for 2 kg is RM4.50 per kg. 5 × RM4.50 = RM22.50.', 'RM9 untuk 2 kg ialah RM4.50 sekilogram. 5 × RM4.50 = RM22.50.'],
  }),
  q('F1-4-04', {
    sk: '4.5', p: ['The ratio of boys to girls in a class is 7 : 5. What percentage of the class are girls?', 'Nisbah murid lelaki kepada perempuan dalam sebuah kelas ialah 7 : 5. Berapakah peratus murid perempuan?'],
    a: '41.7%', o: [['71.4%', 'ratio'], ['58.3%', 'compl'], ['50%', 'ratio']],
    h: ['Girls are 5 parts out of 7 + 5 = 12 parts.', 'Perempuan ialah 5 bahagian daripada 7 + 5 = 12 bahagian.'],
    w: ['{5}/{12} × 100% ≈ 41.7%.', '{5}/{12} × 100% ≈ 41.7%.'],
  }),

  // ---- Bab 5 · Ungkapan algebra
  q('F1-5-01', {
    sk: '5.2', p: ['Simplify.', 'Permudahkan.'], m: '3x + 5y − x + 2y',
    a: '2x + 7y', o: [['9xy', 'alg'], ['4x + 7y', 'sign'], ['2x + 3y', 'sign']],
    h: ['Collect the x terms and the y terms separately.', 'Kumpulkan sebutan x dan sebutan y secara berasingan.'],
    w: ['3x − x = 2x, 5y + 2y = 7y: 2x + 7y. x and y are unlike terms, so they cannot be combined.', '3x − x = 2x, 5y + 2y = 7y: 2x + 7y. x dan y sebutan tidak serupa.'],
  }),
  q('F1-5-02', {
    sk: '5.1', p: ['Find the value of 2p² − 3q when p = −2 and q = 4.', 'Cari nilai 2p² − 3q apabila p = −2 dan q = 4.'],
    a: '−4', o: [['−20', 'sign'], ['4', 'index'], ['20', 'sign']],
    h: ['(−2)² = 4, not −4.', '(−2)² = 4, bukan −4.'],
    w: ['2(4) − 3(4) = 8 − 12 = −4.', '2(4) − 3(4) = 8 − 12 = −4.'],
  }),
  q('F1-5-03', {
    sk: '5.2', p: ['Simplify.', 'Permudahkan.'], m: '(3a)(−4ab)',
    a: '−12a²b', o: [['−12ab', 'index'], ['12a²b', 'sign'], ['−a²b', 'alg']],
    h: ['Multiply the numbers, then the letters: a × a = a².', 'Darab nombor, kemudian huruf: a × a = a².'],
    w: ['3 × (−4) = −12 and a × ab = a²b: −12a²b.', '3 × (−4) = −12 dan a × ab = a²b: −12a²b.'],
  }),
  q('F1-5-04', {
    sk: '5.1', p: ['A kuih costs x sen and a drink costs 50 sen more. Write an expression for the cost of 3 kuih and 2 drinks.', 'Sebiji kuih berharga x sen dan segelas minuman 50 sen lebih mahal. Tulis ungkapan bagi harga 3 biji kuih dan 2 gelas minuman.'],
    a: '5x + 100', o: [['5x + 50', 'expand'], ['3x + 2x + 50', 'expand'], ['6x + 100', 'alg']],
    h: ['A drink costs (x + 50) sen. 2 drinks: 2(x + 50).', 'Minuman berharga (x + 50) sen. 2 gelas: 2(x + 50).'],
    w: ['3x + 2(x + 50) = 3x + 2x + 100 = 5x + 100.', '3x + 2(x + 50) = 3x + 2x + 100 = 5x + 100.'],
  }),

  // ---- Bab 6 · Persamaan linear
  q('F1-6-01', {
    sk: '6.1', p: ['Solve.', 'Selesaikan.'], m: '3x − 7 = 11',
    a: 'x = 6', o: [['x = {4}/{3}', 'solve'], ['x = 18', 'solve'], ['x = −6', 'sign']],
    h: ['Add 7 to both sides first.', 'Tambah 7 pada kedua-dua belah dahulu.'],
    w: ['3x = 18, so x = 6. Check: 3(6) − 7 = 11.', '3x = 18, jadi x = 6. Semak: 3(6) − 7 = 11.'],
  }),
  q('F1-6-02', {
    sk: '6.1', p: ['Solve.', 'Selesaikan.'], m: '{x}/{4} + 3 = 5',
    a: 'x = 8', o: [['x = 32', 'solve'], ['x = 2', 'solve'], ['x = 0.5', 'solve']],
    h: ['Subtract 3, then multiply by 4.', 'Tolak 3, kemudian darab 4.'],
    w: ['{x}/{4} = 2, so x = 8.', '{x}/{4} = 2, jadi x = 8.'],
  }),
  q('F1-6-03', {
    sk: '6.3', p: ['The graphs of x + y = 10 and x − y = 4 are drawn. What is the solution of the simultaneous equations?', 'Graf x + y = 10 dan x − y = 4 dilukis. Apakah penyelesaian persamaan serentak itu?'],
    fig: {
      kind: 'plot', x: [0, 10, 1], y: [0, 10, 1],
      lines: [{ pts: [[0, 10], [10, 0]], color: 1, label: 'x + y = 10', t: 0.12 }, { pts: [[4, 0], [10, 6]], color: 0, label: 'x − y = 4', t: 0.95, side: 1 }],
      points: [{ at: [7, 3], color: 3, r: 0.17 }],
    },
    a: 'x = 7, y = 3', o: [['x = 3, y = 7', 'coord'], ['x = 10, y = 4', 'read'], ['x = 5, y = 5', 'graph']],
    h: ['The solution is where the two lines cross.', 'Penyelesaian ialah titik persilangan dua garis.'],
    w: ['They cross at (7, 3). Check: 7 + 3 = 10 and 7 − 3 = 4.', 'Garis bersilang di (7, 3). Semak: 7 + 3 = 10 dan 7 − 3 = 4.'],
  }),
  q('F1-6-04', {
    sk: '6.3', p: ['Encik Ali is 3 times as old as his son. Their ages add up to 48. How old is the son?', 'Umur Encik Ali 3 kali umur anaknya. Jumlah umur mereka ialah 48 tahun. Berapakah umur anaknya?'],
    a: '12', o: [['16', 'solve'], ['36', 'read'], ['24', 'solve']],
    h: ['Let the son be x. Then x + 3x = 48.', 'Katakan umur anak x. Maka x + 3x = 48.'],
    w: ['4x = 48, x = 12. (36 is Encik Ali’s age.)', '4x = 48, x = 12. (36 ialah umur Encik Ali.)'],
  }),

  // ---- Bab 7 · Ketaksamaan linear
  q('F1-7-01', {
    sk: '7.1', p: ['Which inequality does the number line show?', 'Ketaksamaan manakah yang ditunjukkan oleh garis nombor?'],
    fig: { kind: 'numline', from: -4, to: 4, step: 1, rays: [{ from: -1, dir: 1, color: 1 }] },
    a: 'x ≥ −1', o: [['x > −1', 'ineq'], ['x ≤ −1', 'ineq'], ['x < −1', 'ineq']],
    h: ['A filled dot means the number itself is included.', 'Bulatan penuh bermaksud nombor itu termasuk.'],
    w: ['Filled dot at −1 and the arrow points right: x ≥ −1.', 'Bulatan penuh di −1 dan anak panah ke kanan: x ≥ −1.'],
  }),
  q('F1-7-02', {
    sk: '7.2', p: ['Solve.', 'Selesaikan.'], m: '5 − 2x > 11',
    a: 'x < −3', o: [['x > −3', 'ineq'], ['x < 3', 'sign'], ['x > 3', 'ineq']],
    h: ['Dividing by a negative number flips the inequality sign.', 'Membahagi dengan nombor negatif menyongsangkan tanda ketaksamaan.'],
    w: ['−2x > 6. Divide by −2 and flip: x < −3.', '−2x > 6. Bahagi dengan −2 dan songsangkan: x < −3.'],
  }),
  q('F1-7-03', {
    sk: '7.2', p: ['How many integers satisfy −2 < x ≤ 3?', 'Berapakah integer yang memuaskan −2 < x ≤ 3?'],
    fig: { kind: 'numline', from: -4, to: 5, step: 1, rays: [{ from: -2, to: 3, open: true, open_to: false, color: 2 }] },
    a: '5', o: [['6', 'ineq'], ['4', 'ineq'], ['3', 'sign']],
    h: ['−2 is not included (open dot); 3 is included.', '−2 tidak termasuk (bulatan kosong); 3 termasuk.'],
    w: ['−1, 0, 1, 2, 3: five integers.', '−1, 0, 1, 2, 3: lima integer.'],
  }),

  // ---- Bab 8 · Garis dan sudut
  q('F1-8-01', {
    sk: '8.2', p: ['AOB is a straight line. Find x.', 'AOB ialah garis lurus. Cari x.'],
    fig: { kind: 'geo', P: { A: [-4, 0], O: [0, 0], B: [4, 0], C: [-1.75, 3.03] }, segs: [{ v: 'AB' }, { v: 'OC' }], angles: [{ v: 'BOC', label: '3x + 30°', color: 1, r: 0.9 }, { v: 'COA', label: '2x', color: 0, r: 0.8 }], dots: ['O'] },
    a: '30°', o: [['36°', 'angle'], ['42°', 'angle'], ['60°', 'read']],
    h: ['Angles on a straight line add up to 180°.', 'Sudut pada garis lurus berjumlah 180°.'],
    w: ['2x + 3x + 30° = 180°, so 5x = 150° and x = 30°.', '2x + 3x + 30° = 180°, jadi 5x = 150° dan x = 30°.'],
  }),
  q('F1-8-02', {
    sk: '8.3', p: ['PQ is parallel to RS. Find y.', 'PQ selari dengan RS. Cari y.'],
    fig: {
      kind: 'geo', P: { P: [-3.5, 0], Q: [5, 0], R: [-3.5, 3], S: [5, 3], X: [0, 0], Y: [1.4, 3], T: [-0.47, -1], U: [1.87, 4] },
      segs: [{ v: 'PQ' }, { v: 'RS' }, { v: 'TU', color: 4 }], par: [{ v: 'PQ' }, { v: 'RS' }],
      angles: [{ v: 'QXY', label: '65°', color: 1 }, { v: 'SYX', label: 'y', color: 0 }], hide: ['X', 'Y', 'T', 'U'],
    },
    a: '115°', o: [['65°', 'angle'], ['25°', 'angle'], ['295°', 'angle']],
    h: ['These angles are between the parallel lines, on the same side of the transversal.', 'Sudut-sudut ini di antara garis selari, pada sisi yang sama garis rentas lintang.'],
    w: ['Co-interior angles add up to 180°: y = 180° − 65° = 115°.', 'Sudut pedalaman berjumlah 180°: y = 180° − 65° = 115°.'],
  }),
  q('F1-8-03', {
    sk: '8.2', p: ['Two straight lines cross. One pair of vertically opposite angles is 2y + 15° and 85°. Find y.', 'Dua garis lurus bersilang. Sepasang sudut bertentang bucu ialah 2y + 15° dan 85°. Cari y.'],
    a: '35°', o: [['50°', 'angle'], ['40°', 'solve'], ['82.5°', 'angle']],
    h: ['Vertically opposite angles are equal.', 'Sudut bertentang bucu adalah sama.'],
    w: ['2y + 15° = 85°, so 2y = 70° and y = 35°.', '2y + 15° = 85°, jadi 2y = 70° dan y = 35°.'],
  }),
  q('F1-8-04', {
    sk: '8.3', p: ['From the top of a tower, the angle of depression of a car is 40°. What is the angle of elevation of the tower top from the car?', 'Dari puncak sebuah menara, sudut tunduk sebuah kereta ialah 40°. Berapakah sudut dongakan puncak menara dari kereta?'],
    fig: { kind: 'geo', P: { T: [0, 4], G: [0, 0], C: [4.77, 0], H: [4.4, 4] }, segs: [{ v: 'TG' }, { v: 'GC', color: 4 }, { v: 'TC', dash: true }, { v: 'TH', dash: true, color: 4 }], angles: [{ v: 'HTC', label: '40°', color: 1 }, { v: 'TCG', label: '?', color: 0 }], hide: ['G', 'H'], namepos: { T: 'nw', C: 'se' } },
    a: '40°', o: [['50°', 'angle'], ['140°', 'angle'], ['80°', 'angle']],
    h: ['The horizontal at the top is parallel to the ground.', 'Garis mengufuk di puncak selari dengan tanah.'],
    w: ['They are alternate angles between parallel lines, so the angle of elevation is also 40°.', 'Kedua-duanya sudut selang-seli antara garis selari, jadi sudut dongakan juga 40°.'],
  }),

  // ---- Bab 9 · Poligon asas
  q('F1-9-01', {
    sk: '9.2', p: ['The triangle is isosceles. Find x.', 'Segi tiga itu sama kaki. Cari x.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [4, 0], C: [2, 5.5] }, polys: [{ v: 'ABC', color: 2 }], marks: [{ v: 'AC' }, { v: 'BC' }], angles: [{ v: 'ACB', label: '40°', color: 1 }, { v: 'BAC', label: 'x', color: 0 }] },
    a: '70°', o: [['140°', 'angle'], ['40°', 'sym'], ['50°', 'angle']],
    h: ['The two base angles are equal.', 'Dua sudut tapak adalah sama.'],
    w: ['(180° − 40°) ÷ 2 = 70°.', '(180° − 40°) ÷ 2 = 70°.'],
  }),
  q('F1-9-02', {
    sk: '9.2', p: ['BCD is a straight line. Find the exterior angle x.', 'BCD ialah garis lurus. Cari sudut peluaran x.'],
    fig: { kind: 'geo', P: { A: [1.5, 3.6], B: [0, 0], C: [4.2, 0], D: [7, 0] }, polys: [{ v: 'ABC', color: 1 }], segs: [{ v: 'CD' }], angles: [{ v: 'CBA', label: '67°', color: 2 }, { v: 'BAC', label: '60°', color: 3 }, { v: 'DCA', label: 'x', color: 0 }] },
    a: '127°', o: [['53°', 'angle'], ['60°', 'read'], ['134°', 'angle']],
    h: ['An exterior angle equals the sum of the two opposite interior angles.', 'Sudut peluaran sama dengan hasil tambah dua sudut pedalaman bertentangan.'],
    w: ['x = 67° + 60° = 127°. (53° is the interior angle at C.)', 'x = 67° + 60° = 127°. (53° ialah sudut pedalaman di C.)'],
  }),
  q('F1-9-03', {
    sk: '9.3', p: ['Which quadrilateral has diagonals that bisect each other at right angles, but angles that are not all 90°?', 'Sisi empat manakah mempunyai pepenjuru yang membahagi dua sama satu sama lain pada sudut tegak, tetapi sudutnya tidak semua 90°?'],
    a: ['Rhombus', 'Rombus'], o: [[['Rectangle', 'Segi empat tepat'], 'shape'], [['Kite', 'Lelayang'], 'shape'], [['Trapezium', 'Trapezium'], 'shape']],
    h: ['A kite’s diagonals are perpendicular, but only one is bisected.', 'Pepenjuru lelayang serenjang, tetapi hanya satu dibahagi dua sama.'],
    w: ['A rhombus: diagonals bisect each other at 90°. A rectangle’s diagonals are not perpendicular.', 'Rombus: pepenjuru membahagi dua sama pada 90°. Pepenjuru segi empat tepat tidak serenjang.'],
  }),
  q('F1-9-04', {
    sk: '9.3', p: ['ABCD is a kite. Find x.', 'ABCD ialah lelayang. Cari x.'],
    fig: { kind: 'geo', P: { A: [0, 3], B: [1.8, 0.8], C: [0, -3.5], D: [-1.8, 0.8] }, polys: [{ v: 'ABCD', color: 4 }], marks: [{ v: 'AB' }, { v: 'AD' }], angles: [{ v: 'DAB', label: '80°', color: 1 }, { v: 'BCD', label: '46°', color: 2 }, { v: 'ABC', label: 'x', color: 0 }] },
    a: '117°', o: [['234°', 'angle'], ['54°', 'angle'], ['107°', 'fact']],
    h: ['Angles in a quadrilateral add up to 360°, and a kite’s two side angles are equal.', 'Jumlah sudut sisi empat ialah 360°, dan dua sudut sisi lelayang adalah sama.'],
    w: ['2x = 360° − 80° − 46° = 234°, so x = 117°.', '2x = 360° − 80° − 46° = 234°, jadi x = 117°.'],
  }),

  // ---- Bab 10 · Perimeter dan luas
  q('F1-10-01', {
    sk: '10.2', p: ['Find the area of the trapezium.', 'Cari luas trapezium itu.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [10, 0], C: [7.5, 5], D: [1.5, 5], H: [1.5, 0] }, polys: [{ v: 'ABCD', color: 1 }], segs: [{ v: 'DH', dash: true, label: '5 cm', side: 1 }], sides: [{ v: 'AB', label: '10 cm' }, { v: 'DC', label: '6 cm' }], angles: [{ v: 'DHB', right: true }], par: [{ v: 'AB' }, { v: 'DC' }] },
    a: '40 cm²', o: [['80 cm²', 'area'], ['300 cm²', 'area'], ['21 cm', 'perim']],
    h: ['Area = ½ × (sum of parallel sides) × height.', 'Luas = ½ × (hasil tambah sisi selari) × tinggi.'],
    w: ['½ × (6 + 10) × 5 = 40 cm².', '½ × (6 + 10) × 5 = 40 cm².'],
  }),
  q('F1-10-02', {
    sk: '10.2', p: ['A wau (kite) has diagonals of 80 cm and 120 cm. What is its area?', 'Sebuah wau mempunyai pepenjuru 80 cm dan 120 cm. Berapakah luasnya?'],
    a: '4800 cm²', o: [['9600 cm²', 'area'], ['200 cm²', 'op'], ['400 cm', 'perim']],
    h: ['Kite area = ½ × d₁ × d₂.', 'Luas lelayang = ½ × d₁ × d₂.'],
    w: ['½ × 80 × 120 = 4800 cm².', '½ × 80 × 120 = 4800 cm².'],
  }),
  q('F1-10-03', {
    sk: '10.2', p: ['Find the area of the parallelogram.', 'Cari luas segi empat selari itu.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [9, 0], C: [12, 4], D: [3, 4], H: [3, 0] }, polys: [{ v: 'ABCD', color: 2 }], segs: [{ v: 'DH', dash: true, label: '4 cm', side: 1 }], sides: [{ v: 'AB', label: '9 cm' }, { v: 'BC', label: '5 cm' }], angles: [{ v: 'DHB', right: true }] },
    a: '36 cm²', o: [['45 cm²', 'area'], ['28 cm', 'perim'], ['18 cm²', 'area']],
    h: ['Use the perpendicular height, not the slanted side.', 'Guna tinggi serenjang, bukan sisi condong.'],
    w: ['Area = base × height = 9 × 4 = 36 cm².', 'Luas = tapak × tinggi = 9 × 4 = 36 cm².'],
  }),
  q('F1-10-04', {
    sk: '10.2', p: ['Each square on the grid is 1 cm². Find the area of the triangle.', 'Setiap petak pada grid ialah 1 cm². Cari luas segi tiga itu.'],
    fig: { kind: 'geo', names: false, grid: true, sub: 1, P: { A: [0, 0], B: [6, 0], C: [4, 4] }, polys: [{ v: 'ABC', color: 0 }] },
    a: '12 cm²', o: [['24 cm²', 'area'], ['10 cm²', 'count'], ['8 cm²', 'area']],
    h: ['Base 6, height 4. Area = ½ × base × height.', 'Tapak 6, tinggi 4. Luas = ½ × tapak × tinggi.'],
    w: ['½ × 6 × 4 = 12 cm².', '½ × 6 × 4 = 12 cm².'],
  }),

  // ---- Bab 11 · Pengenalan set
  q('F1-11-01', {
    sk: '11.2', p: ['Which statement is true for the Venn diagram?', 'Pernyataan manakah benar bagi gambar rajah Venn itu?'],
    fig: { kind: 'venn', layout: 'subset', sets: [{ name: 'A' }, { name: 'B' }], items: { A: ['1', '4', '9'], AB: ['2', '6'], '': ['3', '5'] } },
    a: 'B ⊂ A', o: [['A ⊂ B', 'set'], ['A = B', 'set'], ['n(B) = 5', 'set']],
    h: ['Every element of the inner set is also in the outer set.', 'Setiap unsur set dalam juga berada dalam set luar.'],
    w: ['B sits entirely inside A, so B is a subset of A: B ⊂ A. n(B) = 2.', 'B berada sepenuhnya di dalam A, jadi B ialah subset A: B ⊂ A. n(B) = 2.'],
  }),
  q('F1-11-02', {
    sk: '11.2', p: ['What does the shaded region represent?', 'Apakah yang diwakili oleh rantau berlorek?'],
    fig: { kind: 'venn', layout: 1, sets: [{ name: 'P' }], shade: [''] },
    a: "P'", o: [['P', 'set'], ['ξ', 'set'], ['∅', 'set']],
    h: ['The shading is outside P but inside the universal set.', 'Lorekan di luar P tetapi di dalam set semesta.'],
    w: ["Everything in ξ that is not in P is the complement, P'.", "Semua unsur dalam ξ yang bukan dalam P ialah pelengkap, P'."],
  }),
  q('F1-11-03', {
    sk: '11.1', p: ['P = {prime numbers less than 12}. Find n(P).', 'P = {nombor perdana kurang daripada 12}. Cari n(P).'],
    a: '5', o: [['6', 'set'], ['4', 'set'], ['11', 'set']],
    h: ['List them. Is 1 prime?', 'Senaraikan. Adakah 1 nombor perdana?'],
    w: ['P = {2, 3, 5, 7, 11}, so n(P) = 5. 1 is not prime.', 'P = {2, 3, 5, 7, 11}, jadi n(P) = 5. 1 bukan perdana.'],
  }),
  q('F1-11-04', {
    sk: '11.2', p: ['ξ = {integers from 1 to 10} and A is shown. Find n(A\').', 'ξ = {integer dari 1 hingga 10} dan A ditunjukkan. Cari n(A\').'],
    fig: { kind: 'venn', layout: 1, sets: [{ name: 'A' }], items: { A: ['2', '3', '5', '7'], '': ['1', '4', '6', '8', '9', '10'] } },
    a: '6', o: [['4', 'set'], ['10', 'set'], ['14', 'set']],
    h: ["A' is everything in ξ that is NOT in A.", "A' ialah semua dalam ξ yang BUKAN dalam A."],
    w: ["A' = {1, 4, 6, 8, 9, 10}, so n(A') = 6.", "A' = {1, 4, 6, 8, 9, 10}, jadi n(A') = 6."],
  }),

  // ---- Bab 12 · Pengendalian data
  q('F1-12-01', {
    sk: '12.1', p: ['The stem-and-leaf plot shows the masses (kg) of some pupils. How many pupils are heavier than 35 kg?', 'Plot batang-dan-daun menunjukkan jisim (kg) beberapa orang murid. Berapa orang murid lebih berat daripada 35 kg?'],
    fig: stem, a: '7', o: [['5', 'data'], ['8', 'data'], ['6', 'data']],
    h: ['Count 36 and 39 in the 3-row, then every value in the 4- and 5-rows.', 'Kira 36 dan 39 dalam baris 3, kemudian semua nilai dalam baris 4 dan 5.'],
    w: ['36, 39, 42, 44, 47, 50, 53: 7 pupils.', '36, 39, 42, 44, 47, 50, 53: 7 orang murid.'],
  }),
  q('F1-12-02', {
    sk: '12.1', p: ['The line graph shows monthly rainfall in a town. Between which two months did rainfall rise the most?', 'Graf garis menunjukkan taburan hujan bulanan di sebuah bandar. Antara dua bulan manakah hujan paling banyak meningkat?'],
    fig: {
      kind: 'plot', x: [0, 6, 1], y: [0, 250, 50], xticks: false, xlabel: L('Month', 'Bulan'), ylabel: L('Rainfall (mm)', 'Taburan hujan (mm)'),
      xcats: [L('Jan', 'Jan'), L('Feb', 'Feb'), L('Mar', 'Mac'), L('Apr', 'Apr'), L('May', 'Mei'), L('Jun', 'Jun')], catw: 1,
      lines: [{ pts: [[0.5, 180], [1.5, 120], [2.5, 160], [3.5, 230], [4.5, 210], [5.5, 150]], color: 1 }],
      points: [[0.5, 180], [1.5, 120], [2.5, 160], [3.5, 230], [4.5, 210], [5.5, 150]].map((at) => ({ at, color: 1 })),
    },
    a: ['March to April', 'Mac ke April'], o: [[['January to February', 'Januari ke Februari'], 'graph'], [['February to March', 'Februari ke Mac'], 'graph'], [['April to May', 'April ke Mei'], 'graph']],
    h: ['Find the steepest upward segment.', 'Cari bahagian yang paling curam ke atas.'],
    w: ['March 160 mm → April 230 mm is a rise of 70 mm, the biggest. January to February is a big drop, not a rise.', 'Mac 160 mm → April 230 mm ialah kenaikan 70 mm, paling besar. Januari ke Februari ialah penurunan.'],
  }),
  q('F1-12-03', {
    sk: '12.1', p: ['The dot plot shows how many siblings pupils in a class have. How many pupils have more than 4 siblings?', 'Plot titik menunjukkan bilangan adik-beradik murid dalam sebuah kelas. Berapa orang murid mempunyai lebih daripada 4 adik-beradik?'],
    fig: { kind: 'dotplot', from: 1, to: 8, step: 1, data: { 2: 2, 3: 4, 4: 6, 5: 3, 6: 1, 8: 1 }, xlabel: L('Number of siblings', 'Bilangan adik-beradik') },
    a: '5', o: [['11', 'ineq'], ['3', 'data'], ['6', 'read']],
    h: ['“More than 4” starts at 5.', '“Lebih daripada 4” bermula dengan 5.'],
    w: ['3 pupils at 5, 1 at 6, 1 at 8: 5 pupils.', '3 orang pada 5, 1 pada 6, 1 pada 8: 5 orang murid.'],
  }),
  q('F1-12-04', {
    sk: '12.1', p: ['Which chart is best for showing each part of a whole as a share?', 'Carta manakah paling sesuai untuk menunjukkan setiap bahagian daripada keseluruhan?'],
    a: ['Pie chart', 'Carta pai'], o: [[['Line graph', 'Graf garis'], 'data'], [['Stem-and-leaf plot', 'Plot batang-dan-daun'], 'data'], [['Dot plot', 'Plot titik'], 'data']],
    h: ['Which chart is drawn as one whole circle?', 'Carta manakah dilukis sebagai satu bulatan penuh?'],
    w: ['A pie chart splits one whole into sectors. Line graphs show change over time.', 'Carta pai membahagikan satu keseluruhan kepada sektor. Graf garis menunjukkan perubahan mengikut masa.'],
  }),

  // ---- Bab 13 · Teorem Pythagoras
  q('F1-13-01', {
    sk: '13.1', p: ['Find the length of AC.', 'Cari panjang AC.'],
    fig: { kind: 'geo', P: { A: [0, 0], B: [6, 0], C: [6, 4.5] }, polys: [{ v: 'ABC', color: 1 }], sides: [{ v: 'AB', label: '8 cm' }, { v: 'BC', label: '6 cm' }], angles: [{ v: 'ABC', right: true }] },
    a: '10 cm', o: [['14 cm', 'pyth'], ['100 cm', 'pyth'], ['5.29 cm', 'pyth']],
    h: ['AC is the hypotenuse: AC² = 8² + 6².', 'AC ialah hipotenus: AC² = 8² + 6².'],
    w: ['AC² = 64 + 36 = 100, so AC = 10 cm.', 'AC² = 64 + 36 = 100, jadi AC = 10 cm.'],
  }),
  q('F1-13-02', {
    sk: '13.1', p: ['A 5 m ladder leans against a wall. Its foot is 3 m from the wall. How high up the wall does it reach?', 'Sebuah tangga 5 m disandarkan pada dinding. Kakinya 3 m dari dinding. Berapa tinggikah tangga itu mencapai dinding?'],
    fig: { kind: 'geo', names: false, P: { O: [0, 0], T: [0, 4], F: [3, 0], K: [0, 4.6], W: [-0.5, 4.6], Z: [-0.5, 0] }, polys: [{ v: 'ZOKW', color: 3, tile: true }], segs: [{ v: 'FT', color: 0, r: 0.09, label: '5 m' }, { v: 'OF', label: '3 m', color: 4 }], angles: [{ v: 'TOF', right: true }], texts: [{ at: [0.35, 2.2], s: 'h', pos: 'e' }] },
    a: '4 m', o: [['5.83 m', 'pyth'], ['2 m', 'pyth'], ['16 m', 'pyth']],
    h: ['The ladder is the hypotenuse: h² = 5² − 3².', 'Tangga ialah hipotenus: h² = 5² − 3².'],
    w: ['h² = 25 − 9 = 16, h = 4 m.', 'h² = 25 − 9 = 16, h = 4 m.'],
  }),
  q('F1-13-03', {
    sk: '13.2', p: ['A triangle has sides 7 cm, 24 cm and 25 cm. Is it a right-angled triangle?', 'Sebuah segi tiga mempunyai sisi 7 cm, 24 cm dan 25 cm. Adakah ia segi tiga bersudut tegak?'],
    a: ['Yes, because 7² + 24² = 25²', 'Ya, kerana 7² + 24² = 25²'], o: [[['No, because 7 + 24 ≠ 25', 'Tidak, kerana 7 + 24 ≠ 25'], 'pyth'], [['Yes, because 7 + 24 > 25', 'Ya, kerana 7 + 24 > 25'], 'pyth'], [['No, because 25² − 24² ≠ 7', 'Tidak, kerana 25² − 24² ≠ 7'], 'pyth']],
    h: ['Check whether the square of the longest side equals the sum of the other two squares.', 'Semak sama ada kuasa dua sisi terpanjang sama dengan hasil tambah kuasa dua dua sisi lain.'],
    w: ['49 + 576 = 625 = 25², so by the converse of Pythagoras it is right-angled.', '49 + 576 = 625 = 25², jadi melalui akas teorem Pythagoras ia bersudut tegak.'],
  }),
  q('F1-13-04', {
    sk: '13.1', p: ['Find x.', 'Cari x.'],
    fig: { kind: 'geo', P: { A: [0, 4.5], B: [0, 0], C: [6, 0], D: [8.4, 3.2] }, polys: [{ v: 'ABC', color: 1 }, { v: 'ACD', color: 2 }], sides: [{ v: 'AB', label: '9 cm' }, { v: 'BC', label: '12 cm' }, { v: 'CD', label: '8 cm' }, { v: 'DA', label: 'x' }], angles: [{ v: 'ABC', right: true }, { v: 'ACD', right: true }] },
    a: '17 cm', o: [['15 cm', 'read'], ['12.7 cm', 'pyth'], ['23 cm', 'pyth']],
    h: ['Find AC from triangle ABC first.', 'Cari AC daripada segi tiga ABC dahulu.'],
    w: ['AC² = 9² + 12² = 225, AC = 15. x² = 15² + 8² = 289, x = 17 cm.', 'AC² = 9² + 12² = 225, AC = 15. x² = 15² + 8² = 289, x = 17 cm.'],
  }),
  ...KBAT,
]

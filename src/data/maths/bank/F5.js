import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/F5.js'

/* Tingkatan 5 · KSSM Matematik
   Matrices are written [a, b; c, d] — rows split by “;” — and MathText draws them. */
const hist = {
  kind: 'plot', x: [39.5, 64.5, 5], y: [0, 14, 2], xlabel: L('Mass (kg)', 'Jisim (kg)'), ylabel: L('Frequency', 'Kekerapan'),
  bars: [[39.5, 3], [44.5, 7], [49.5, 12], [54.5, 6], [59.5, 2]].map(([x0, h]) => ({ x0, x1: x0 + 5, h, color: 1 })),
}
const ogive = {
  kind: 'plot', x: [39.5, 64.5, 5], y: [0, 32, 4], xlabel: L('Mass (kg)', 'Jisim (kg)'), ylabel: L('Cumulative frequency', 'Kekerapan longgokan'),
  curves: [],
  lines: [{ pts: [[39.5, 0], [44.5, 3], [49.5, 10], [54.5, 22], [59.5, 28], [64.5, 30]], color: 4 }],
  points: [[39.5, 0], [44.5, 3], [49.5, 10], [54.5, 22], [59.5, 28], [64.5, 30]].map((at) => ({ at, color: 4 })),
  guides: [{ pts: [[39.5, 15], [51.58, 15], [51.58, 0]] }],
}

export default [
  // ---- Bab 1 · Ubahan
  q('F5-1-01', {
    sk: '1.1', p: ['y varies directly as x, and y = 12 when x = 4. Find y when x = 7.', 'y berubah secara langsung dengan x, dan y = 12 apabila x = 4. Cari y apabila x = 7.'],
    a: '21', o: [['15', 'vary'], ['{48}/{7}', 'vary'], ['28', 'vary']],
    h: ['y = kx. Find k first.', 'y = kx. Cari k dahulu.'],
    w: ['k = 12 ÷ 4 = 3, so y = 3 × 7 = 21.', 'k = 12 ÷ 4 = 3, jadi y = 3 × 7 = 21.'],
  }),
  q('F5-1-02', {
    sk: '1.2', p: ['y varies inversely as x², and y = 8 when x = 2. Find y when x = 4.', 'y berubah secara songsang dengan x², dan y = 8 apabila x = 2. Cari y apabila x = 4.'],
    a: '2', o: [['4', 'vary'], ['32', 'vary'], ['16', 'vary']],
    h: ['y = {k}/{x²}.', 'y = {k}/{x²}.'],
    w: ['k = 8 × 2² = 32, so y = {32}/{16} = 2. (Inverse with x instead of x² gives 4.)', 'k = 8 × 2² = 32, jadi y = {32}/{16} = 2.'],
  }),
  q('F5-1-03', {
    sk: '1.1', p: ['Which graph shows that y varies directly as x?', 'Graf manakah menunjukkan y berubah secara langsung dengan x?'],
    fig: {
      kind: 'plot', x: [0, 5, 1], y: [0, 12, 2],
      curves: [
        { fn: '2*x', range: [0, 5], color: 0, label: 'A', at: [5.12, 10], pos: 'e' },
        { fn: '2*x + 3', range: [0, 4.5], color: 1, label: 'B', at: [4.62, 12], pos: 'e' },
        { fn: '6/x', range: [0.5, 5], color: 2, label: 'C', at: [5.12, 1.2], pos: 'e' },
        { fn: 'x**2', range: [0, 3.46], color: 4, label: 'D', at: [3.58, 12], pos: 'e' },
      ],
    },
    all: ['A', 'B', 'C', 'D'], a: 'A', mis: { B: 'vary', C: 'vary', D: 'vary' },
    h: ['Direct variation y = kx is a straight line through the origin.', 'Ubahan langsung y = kx ialah garis lurus melalui asalan.'],
    w: ['A is straight and passes through (0, 0). B is straight but starts at 3; C is inverse; D is y ∝ x².', 'A lurus dan melalui (0, 0). B lurus tetapi bermula pada 3; C songsang; D ialah y ∝ x².'],
  }),
  q('F5-1-04', {
    sk: '1.3', p: ['P varies directly as Q and inversely as √R. P = 6 when Q = 3 and R = 4. Find P when Q = 5 and R = 25.', 'P berubah secara langsung dengan Q dan secara songsang dengan √R. P = 6 apabila Q = 3 dan R = 4. Cari P apabila Q = 5 dan R = 25.'],
    a: '4', o: [['1.6', 'vary'], ['25', 'vary'], ['10', 'vary']],
    h: ['P = {kQ}/{√(R)}.', 'P = {kQ}/{√(R)}.'],
    w: ['6 = {3k}/{2}, so k = 4. P = {4 × 5}/{5} = 4.', '6 = {3k}/{2}, jadi k = 4. P = {4 × 5}/{5} = 4.'],
  }),

  // ---- Bab 2 · Matriks
  q('F5-2-01', {
    sk: '2.2', p: ['Calculate A + B.', 'Hitung A + B.'], m: 'A = [2, −1; 3, 4],  B = [0, 5; −2, 1]',
    a: '[2, 4; 1, 5]', o: [['[2, 6; 5, 5]', 'sign'], ['[2, 4; 5, 3]', 'matrix'], ['[0, −5; −6, 4]', 'matrix']],
    h: ['Add the entries in matching positions.', 'Tambah unsur pada kedudukan yang sepadan.'],
    w: ['[2 + 0, −1 + 5; 3 + (−2), 4 + 1] = [2, 4; 1, 5].', '[2 + 0, −1 + 5; 3 + (−2), 4 + 1] = [2, 4; 1, 5].'],
  }),
  q('F5-2-02', {
    sk: '2.2', p: ['Calculate the product.', 'Hitung hasil darab.'], m: '[1, 2; 3, 4] [2; 1]',
    a: '[4; 10]', o: [['[4, 10]', 'matrix'], ['[2, 2; 3, 4]', 'matrix'], ['[5; 11]', 'matrix']],
    h: ['Row × column: multiply in pairs and add.', 'Baris × lajur: darab berpasangan dan tambah.'],
    w: ['Row 1: 1(2) + 2(1) = 4. Row 2: 3(2) + 4(1) = 10. A 2 × 2 times a 2 × 1 gives a 2 × 1 matrix.', 'Baris 1: 1(2) + 2(1) = 4. Baris 2: 3(2) + 4(1) = 10. Matriks 2 × 2 darab 2 × 1 memberi matriks 2 × 1.'],
  }),
  q('F5-2-03', {
    sk: '2.2', p: ['Find the determinant of the matrix.', 'Cari penentu bagi matriks itu.'], m: '[3, 2; 5, 4]',
    a: '2', o: [['22', 'matrix'], ['−2', 'sign'], ['7', 'matrix']],
    h: ['For [a, b; c, d] the determinant is ad − bc.', 'Bagi [a, b; c, d] penentunya ialah ad − bc.'],
    w: ['3 × 4 − 2 × 5 = 12 − 10 = 2.', '3 × 4 − 2 × 5 = 12 − 10 = 2.'],
  }),
  q('F5-2-04', {
    sk: '2.2', p: ['Calculate.', 'Hitung.'], m: '3[2, −1; 0, 4]',
    a: '[6, −3; 0, 12]', o: [['[6, −1; 0, 4]', 'matrix'], ['[5, 2; 3, 7]', 'matrix'], ['[6, 3; 0, 12]', 'sign']],
    h: ['A scalar multiplies every entry.', 'Skalar mendarab setiap unsur.'],
    w: ['Each entry × 3: [6, −3; 0, 12].', 'Setiap unsur × 3: [6, −3; 0, 12].'],
  }),
  q('F5-2-05', {
    sk: '2.2', p: ['Use matrices to solve 2x + y = 7 and x − y = 2.', 'Guna matriks untuk menyelesaikan 2x + y = 7 dan x − y = 2.'], m: '[2, 1; 1, −1] [x; y] = [7; 2]',
    a: 'x = 3, y = 1', o: [['x = 1, y = 3', 'coord'], ['x = 3, y = −1', 'sign'], ['x = 7, y = 2', 'read']],
    h: ['Determinant = 2(−1) − 1(1) = −3. Multiply both sides by the inverse.', 'Penentu = 2(−1) − 1(1) = −3. Darab kedua-dua belah dengan songsang.'],
    w: ['[x; y] = −{1}/{3}[−1, −1; −1, 2][7; 2] = −{1}/{3}[−9; −3] = [3; 1].', '[x; y] = −{1}/{3}[−1, −1; −1, 2][7; 2] = −{1}/{3}[−9; −3] = [3; 1].'],
  }),

  // ---- Bab 3 · Matematik pengguna: insurans
  q('F5-3-01', {
    sk: '3.1', p: ['Ahmad’s car insurance has a deductible of RM500. His car suffers RM3200 of damage. How much does the insurer pay?', 'Insurans kereta Ahmad mempunyai deduktibel RM500. Keretanya mengalami kerosakan RM3200. Berapakah bayaran syarikat insurans?'],
    a: 'RM2700', o: [['RM3200', 'tax'], ['RM3700', 'tax'], ['RM500', 'read']],
    h: ['The policyholder pays the deductible first.', 'Pemegang polisi membayar deduktibel dahulu.'],
    w: ['RM3200 − RM500 = RM2700.', 'RM3200 − RM500 = RM2700.'],
  }),
  q('F5-3-02', {
    sk: '3.1', p: ['A medical policy has a RM300 deductible and 80/20 co-insurance. The hospital bill is RM5300. How much does the insurer pay?', 'Polisi perubatan mempunyai deduktibel RM300 dan ko-insurans 80/20. Bil hospital ialah RM5300. Berapakah bayaran syarikat insurans?'],
    a: 'RM4000', o: [['RM4240', 'tax'], ['RM1000', 'tax'], ['RM5000', 'tax']],
    h: ['Take away the deductible, then the insurer pays 80% of the rest.', 'Tolak deduktibel, kemudian syarikat insurans membayar 80% baki.'],
    w: ['80% × (5300 − 300) = 80% × 5000 = RM4000. (The patient pays 300 + 1000 = RM1300.)', '80% × (5300 − 300) = 80% × 5000 = RM4000. (Pesakit membayar 300 + 1000 = RM1300.)'],
  }),
  q('F5-3-03', {
    sk: '3.1', p: ['A house worth RM300 000 is insured for RM180 000. The fire policy requires cover of 80% of its value. A fire causes RM60 000 of loss. How much is paid?', 'Sebuah rumah bernilai RM300 000 diinsuranskan sebanyak RM180 000. Polisi kebakaran memerlukan perlindungan 80% daripada nilainya. Kebakaran menyebabkan kerugian RM60 000. Berapakah bayaran pampasan?'],
    a: 'RM45 000', o: [['RM60 000', 'tax'], ['RM36 000', 'tax'], ['RM48 000', 'tax']],
    h: ['Required cover = 80% × 300 000 = 240 000. Pay (cover ÷ required) × loss.', 'Perlindungan diperlukan = 80% × 300 000 = 240 000. Bayar (perlindungan ÷ diperlukan) × kerugian.'],
    w: ['{180 000}/{240 000} × 60 000 = RM45 000. The house was under-insured, so the payout is reduced.', '{180 000}/{240 000} × 60 000 = RM45 000. Rumah itu terkurang insurans, jadi pampasan dikurangkan.'],
  }),
  q('F5-3-04', {
    sk: '3.1', p: ['Which motor insurance cover is the minimum required by law for every vehicle in Malaysia?', 'Perlindungan insurans motor manakah minimum yang diwajibkan oleh undang-undang bagi setiap kenderaan di Malaysia?'],
    a: ['Third party', 'Pihak ketiga'], o: [[['Comprehensive', 'Komprehensif'], 'tax'], [['Third party, fire and theft', 'Pihak ketiga, kebakaran dan kecurian'], 'tax'], [['Personal accident', 'Kemalangan diri'], 'tax']],
    h: ['The law protects other road users first.', 'Undang-undang melindungi pengguna jalan lain dahulu.'],
    w: ['Third-party cover (for injury to others) is compulsory; the other covers are optional extras.', 'Perlindungan pihak ketiga (kecederaan kepada orang lain) wajib; perlindungan lain ialah tambahan pilihan.'],
  }),

  // ---- Bab 4 · Matematik pengguna: percukaian
  q('F5-4-01', {
    sk: '4.1', p: ['Puan Lim earns RM60 000 a year and claims RM18 000 in tax reliefs. What is her chargeable income?', 'Puan Lim berpendapatan RM60 000 setahun dan menuntut pelepasan cukai RM18 000. Berapakah pendapatan bercukainya?'],
    a: 'RM42 000', o: [['RM78 000', 'op'], ['RM60 000', 'tax'], ['RM18 000', 'read']],
    h: ['Chargeable income = annual income − reliefs (and exemptions).', 'Pendapatan bercukai = pendapatan tahunan − pelepasan (dan pengecualian).'],
    w: ['RM60 000 − RM18 000 = RM42 000.', 'RM60 000 − RM18 000 = RM42 000.'],
  }),
  q('F5-4-02', {
    sk: '4.1', p: ['From the tax table: on the first RM35 000 the tax is RM600, and the next RM15 000 is taxed at 6%. Find the tax on a chargeable income of RM42 000.', 'Daripada jadual cukai: cukai atas RM35 000 pertama ialah RM600, dan RM15 000 berikutnya dikenakan 6%. Cari cukai bagi pendapatan bercukai RM42 000.'],
    a: 'RM1020', o: [['RM2520', 'tax'], ['RM420', 'read'], ['RM1500', 'tax']],
    h: ['Only the part above RM35 000 is taxed at 6%.', 'Hanya bahagian melebihi RM35 000 dikenakan 6%.'],
    w: ['RM600 + 6% × (42 000 − 35 000) = 600 + 420 = RM1020. 6% of the whole RM42 000 would be wrong.', 'RM600 + 6% × (42 000 − 35 000) = 600 + 420 = RM1020.'],
  }),
  q('F5-4-03', {
    sk: '4.1', p: ['A television costs RM2000 before a 10% sales tax. What is the price including tax?', 'Sebuah televisyen berharga RM2000 sebelum cukai jualan 10%. Berapakah harga termasuk cukai?'],
    a: 'RM2200', o: [['RM200', 'read'], ['RM2010', 'pct'], ['RM1800', 'sign']],
    h: ['Tax = 10% of RM2000, then add it on.', 'Cukai = 10% daripada RM2000, kemudian tambah.'],
    w: ['RM2000 + RM200 = RM2200.', 'RM2000 + RM200 = RM2200.'],
  }),
  q('F5-4-04', {
    sk: '4.1', p: ['A house has an annual value of RM24 000. The local council charges assessment tax (cukai taksiran) at 4%. How much is paid in each of the two half-yearly instalments?', 'Sebuah rumah mempunyai nilai tahunan RM24 000. Majlis tempatan mengenakan cukai taksiran 4%. Berapakah bayaran bagi setiap ansuran setengah tahun?'],
    a: 'RM480', o: [['RM960', 'read'], ['RM12 000', 'tax'], ['RM2000', 'tax']],
    h: ['4% of the annual value gives the yearly tax. It is paid in two halves.', '4% daripada nilai tahunan memberi cukai setahun. Ia dibayar dua kali.'],
    w: ['4% × RM24 000 = RM960 a year, so RM480 each half-year.', '4% × RM24 000 = RM960 setahun, jadi RM480 setiap setengah tahun.'],
  }),

  // ---- Bab 5 · Kekongruenan, pembesaran dan gabungan penjelmaan
  q('F5-5-01', {
    sk: '5.2', p: ['Triangle Q is the image of triangle P under an enlargement with centre O. Find the scale factor.', 'Segi tiga Q ialah imej segi tiga P di bawah pembesaran berpusat O. Cari faktor skala.'],
    fig: { kind: 'plot', x: [0, 7, 1], y: [0, 7, 1], shapes: [{ pts: [[1, 1], [2, 1], [1, 2]], color: 1, name: 'P' }, { pts: [[3, 3], [6, 3], [3, 6]], color: 0, name: 'Q', ghost: true }], guides: [{ pts: [[0, 0], [6, 3]] }, { pts: [[0, 0], [3, 6]] }, { pts: [[0, 0], [3, 3]] }] },
    a: '3', o: [['{1}/{3}', 'inv'], ['9', 'transform'], ['2', 'transform']],
    h: ['Compare a side of Q with the matching side of P.', 'Bandingkan satu sisi Q dengan sisi sepadan P.'],
    w: ['P’s base is 1 unit, Q’s base is 3 units: k = 3. (9 is the area ratio.)', 'Tapak P 1 unit, tapak Q 3 unit: k = 3. (9 ialah nisbah luas.)'],
  }),
  q('F5-5-02', {
    sk: '5.2', p: ['A shape of area 5 cm² is enlarged with scale factor 3. Find the area of the image.', 'Satu bentuk berluas 5 cm² dibesarkan dengan faktor skala 3. Cari luas imej.'],
    a: '45 cm²', o: [['15 cm²', 'transform'], ['25 cm²', 'transform'], ['135 cm²', 'transform']],
    h: ['Area of image = k² × area of object.', 'Luas imej = k² × luas objek.'],
    w: ['3² × 5 = 45 cm².', '3² × 5 = 45 cm².'],
  }),
  q('F5-5-03', {
    sk: '5.1', p: ['Which condition does NOT prove that two triangles are congruent?', 'Syarat manakah TIDAK membuktikan dua segi tiga kongruen?'],
    a: 'AAA', o: [['SSS', 'shape'], ['SAS', 'shape'], ['ASA', 'shape']],
    h: ['Can two triangles have the same angles but different sizes?', 'Bolehkah dua segi tiga mempunyai sudut yang sama tetapi saiz berbeza?'],
    w: ['Equal angles only prove the triangles are similar; one could be an enlargement of the other.', 'Sudut sama hanya membuktikan segi tiga serupa; satu mungkin pembesaran yang lain.'],
  }),
  q('F5-5-04', {
    sk: '5.4', p: ['Which regular polygon CANNOT tessellate on its own?', 'Poligon sekata manakah TIDAK boleh menghasilkan teselasi sendirian?'],
    a: ['Regular pentagon', 'Pentagon sekata'], o: [[['Equilateral triangle', 'Segi tiga sama sisi'], 'shape'], [['Square', 'Segi empat sama'], 'shape'], [['Regular hexagon', 'Heksagon sekata'], 'shape']],
    h: ['The angles meeting at a point must add up to 360°.', 'Sudut yang bertemu pada satu titik mesti berjumlah 360°.'],
    w: ['A pentagon’s angle is 108°, and 360 ÷ 108 is not a whole number. 60°, 90° and 120° all divide 360°.', 'Sudut pentagon ialah 108°, dan 360 ÷ 108 bukan nombor bulat.'],
  }),
  q('F5-5-05', {
    sk: '5.3', p: ['A is a reflection in the y-axis. B is a translation 3 units right and 2 units up. Find the image of (2, 1) under the combined transformation AB.', 'A ialah pantulan pada paksi-y. B ialah translasi 3 unit ke kanan dan 2 unit ke atas. Cari imej (2, 1) di bawah gabungan penjelmaan AB.'],
    a: '(−5, 3)', o: [['(1, 3)', 'transform'], ['(5, 3)', 'transform'], ['(−5, 1)', 'transform']],
    h: ['AB means do B first, then A.', 'AB bermaksud lakukan B dahulu, kemudian A.'],
    w: ['B: (2, 1) → (5, 3). Then A: (5, 3) → (−5, 3). Doing A first gives (1, 3).', 'B: (2, 1) → (5, 3). Kemudian A: (5, 3) → (−5, 3). Melakukan A dahulu memberi (1, 3).'],
  }),

  // ---- Bab 6 · Nisbah dan graf fungsi trigonometri
  q('F5-6-01', {
    sk: '6.1', p: ['Find the value of sin 210°.', 'Cari nilai sin 210°.'],
    a: '−0.5', o: [['0.5', 'sign'], ['−0.866', 'trig'], ['0.866', 'trig']],
    h: ['210° is in the third quadrant, where sine is negative. The reference angle is 30°.', '210° dalam sukuan ketiga, di mana sinus negatif. Sudut rujukan ialah 30°.'],
    w: ['sin 210° = −sin 30° = −0.5.', 'sin 210° = −sin 30° = −0.5.'],
  }),
  q('F5-6-02', {
    sk: '6.2', p: ['The graph of y = sin x is drawn for 0° ≤ x ≤ 360°. How many solutions does sin x = 0.5 have in this range?', 'Graf y = sin x dilukis bagi 0° ≤ x ≤ 360°. Berapakah bilangan penyelesaian sin x = 0.5 dalam julat ini?'],
    fig: { kind: 'plot', x: [0, 360, 90], y: [-1.5, 1.5, 0.5], xticks: true, curves: [{ fn: 'sin(x)', range: [0, 360], color: 1, label: 'y = sin x', at: [100, 1.25], pos: 'e' }], lines: [{ abc: [0, 1, -0.5], color: 0, dash: true, label: 'y = 0.5', at: [300, 0.6], pos: 'n' }] },
    a: '2', o: [['1', 'graph'], ['4', 'graph'], ['0', 'graph']],
    h: ['Count where the dashed line meets the curve.', 'Kira titik garis putus-putus bertemu lengkung.'],
    w: ['It meets the curve twice: x = 30° and x = 150°.', 'Ia bertemu lengkung dua kali: x = 30° dan x = 150°.'],
  }),
  q('F5-6-03', {
    sk: '6.2', p: ['Which equation does the graph show?', 'Persamaan manakah ditunjukkan oleh graf itu?'],
    fig: { kind: 'plot', x: [0, 360, 90], y: [-2.5, 2.5, 0.5], curves: [{ fn: 'cos(2*x)', range: [0, 360], color: 4 }] },
    a: 'y = cos 2x', o: [['y = 2 cos x', 'trig'], ['y = cos x', 'trig'], ['y = sin 2x', 'trig']],
    h: ['Check the height (amplitude) and how often it repeats (period).', 'Semak ketinggian (amplitud) dan berapa kerap ia berulang (kala).'],
    w: ['It starts at 1 (cosine), has amplitude 1, and repeats every 180°: y = cos 2x.', 'Ia bermula pada 1 (kosinus), amplitud 1, dan berulang setiap 180°: y = kos 2x.'],
  }),
  q('F5-6-04', {
    sk: '6.1', p: ['Given sin θ = −0.6 and 180° ≤ θ ≤ 270°, find θ.', 'Diberi sin θ = −0.6 dan 180° ≤ θ ≤ 270°, cari θ.'],
    a: '216.87°', o: [['323.13°', 'trig'], ['143.13°', 'trig'], ['36.87°', 'trig']],
    h: ['The reference angle is sin⁻¹ 0.6 = 36.87°. Which quadrant is θ in?', 'Sudut rujukan ialah sin⁻¹ 0.6 = 36.87°. Dalam sukuan manakah θ?'],
    w: ['Third quadrant: θ = 180° + 36.87° = 216.87°.', 'Sukuan ketiga: θ = 180° + 36.87° = 216.87°.'],
  }),

  // ---- Bab 7 · Sukatan serakan data terkumpul
  q('F5-7-01', {
    sk: '7.1', p: ['The histogram shows the masses of 30 pupils. What is the modal class?', 'Histogram menunjukkan jisim 30 orang murid. Apakah kelas mod?'],
    fig: hist, a: '50 – 54', o: [['55 – 59', 'data'], ['45 – 49', 'data'], ['12', 'read']],
    h: ['The modal class has the tallest bar.', 'Kelas mod mempunyai palang paling tinggi.'],
    w: ['The tallest bar is from 49.5 to 54.5: the class 50 – 54 kg (frequency 12).', 'Palang tertinggi dari 49.5 hingga 54.5: kelas 50 – 54 kg (kekerapan 12).'],
  }),
  q('F5-7-02', {
    sk: '7.2', p: ['Using the same data, estimate the mean mass.', 'Menggunakan data yang sama, anggarkan min jisim.'],
    fig: hist, a: '51.5 kg', o: [['52 kg', 'avg'], ['309 kg', 'avg'], ['6 kg', 'avg']],
    h: ['Use the midpoints 42, 47, 52, 57, 62.', 'Guna titik tengah 42, 47, 52, 57, 62.'],
    w: ['Σfx = 126 + 329 + 624 + 342 + 124 = 1545. 1545 ÷ 30 = 51.5 kg.', 'Σfx = 126 + 329 + 624 + 342 + 124 = 1545. 1545 ÷ 30 = 51.5 kg.'],
  }),
  q('F5-7-03', {
    sk: '7.2', p: ['The ogive shows the same data. Use it to estimate the median.', 'Ogif menunjukkan data yang sama. Gunakannya untuk menganggar median.'],
    fig: ogive, a: ['about 51.6 kg', 'kira-kira 51.6 kg'], o: [[['about 15 kg', 'kira-kira 15 kg'], 'graph'], [['about 54.5 kg', 'kira-kira 54.5 kg'], 'graph'], [['about 47 kg', 'kira-kira 47 kg'], 'disp']],
    h: ['The median is at cumulative frequency 30 ÷ 2 = 15. Read across, then down.', 'Median pada kekerapan longgokan 30 ÷ 2 = 15. Baca melintang, kemudian ke bawah.'],
    w: ['From 15 across to the curve and down: about 51.6 kg.', 'Dari 15 melintang ke lengkung dan ke bawah: kira-kira 51.6 kg.'],
  }),

  // ---- Bab 8 · Pemodelan matematik
  q('F5-8-01', {
    sk: '8.1', p: ['What is the first step of mathematical modelling?', 'Apakah langkah pertama pemodelan matematik?'],
    a: ['Identify and define the problem', 'Mengenal pasti dan mendefinisikan masalah'], o: [[['Verify and interpret the solution', 'Mengesahkan dan mentafsir penyelesaian'], 'read'], [['Solve the mathematical problem', 'Menyelesaikan masalah matematik'], 'read'], [['Refine the model', 'Memurnikan model'], 'read']],
    h: ['You cannot build a model before you know what the problem is.', 'Anda tidak boleh membina model sebelum mengetahui masalahnya.'],
    w: ['Identify the problem, make assumptions and choose variables, apply maths, verify, refine, then report.', 'Kenal pasti masalah, buat andaian dan pilih pemboleh ubah, aplikasi matematik, sahkan, murnikan, kemudian laporkan.'],
  }),
  q('F5-8-02', {
    sk: '8.1', p: ['A town has 50 000 people and grows by 3% a year. Which model gives the population P after t years?', 'Sebuah pekan mempunyai 50 000 penduduk dan bertambah 3% setahun. Model manakah memberi populasi P selepas t tahun?'],
    a: 'P = 50 000(1.03)ᵗ', o: [['P = 50 000 + 1.03t', 'alg'], ['P = 50 000(0.03)ᵗ', 'interest'], ['P = 50 000 × 3t', 'alg']],
    h: ['Each year the population is multiplied by 1 + 3% = 1.03.', 'Setiap tahun populasi didarab dengan 1 + 3% = 1.03.'],
    w: ['Repeated growth by 3%: P = 50 000(1.03)ᵗ, an exponential model.', 'Pertumbuhan berulang 3%: P = 50 000(1.03)ᵗ, model eksponen.'],
  }),
  q('F5-8-03', {
    sk: '8.1', p: ['A print shop’s costs are plotted below and fit a straight line. Predict the cost of printing 450 pages.', 'Kos sebuah kedai cetak diplot di bawah dan mengikut garis lurus. Ramalkan kos mencetak 450 halaman.'],
    fig: { kind: 'plot', x: [0, 500, 100], y: [0, 70, 10], xlabel: L('Pages', 'Halaman'), ylabel: L('Cost (RM)', 'Kos (RM)'), lines: [{ abc: [0.1, -1, 20], color: 2, dash: true }], points: [[100, 30], [200, 40], [300, 50]].map((at) => ({ at, color: 2, label: `(${at[0]}, ${at[1]})`, pos: 'se' })) },
    a: 'RM65', o: [['RM45', 'graph'], ['RM70', 'graph'], ['RM55', 'read']],
    h: ['Find the gradient and the y-intercept: C = mn + c.', 'Cari kecerunan dan pintasan-y: C = mn + c.'],
    w: ['m = 10 ÷ 100 = 0.1, c = 20, so C = 0.1n + 20. C = 0.1(450) + 20 = RM65.', 'm = 10 ÷ 100 = 0.1, c = 20, jadi C = 0.1n + 20. C = 0.1(450) + 20 = RM65.'],
  }),
  ...KBAT,
]

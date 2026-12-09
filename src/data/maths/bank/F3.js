import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/F3.js'

/* Tingkatan 3 · KSSM Matematik */
const P = (deg, r = 3) => [+(r * Math.cos((deg * Math.PI) / 180)).toFixed(3), +(r * Math.sin((deg * Math.PI) / 180)).toFixed(3)]

export default [
  // ---- Bab 1 · Indeks
  q('F3-1-01', {
    sk: '1.2', p: ['Simplify.', 'Permudahkan.'], m: 'a³ × a⁵ ÷ a²',
    a: 'a⁶', o: [['a¹³', 'index'], ['a⁴', 'index'], ['a¹⁰', 'index']],
    h: ['Multiplying: add the indices. Dividing: subtract them.', 'Darab: tambah indeks. Bahagi: tolak indeks.'],
    w: ['a³⁺⁵⁻² = a⁶.', 'a³⁺⁵⁻² = a⁶.'],
  }),
  q('F3-1-02', {
    sk: '1.2', p: ['Simplify.', 'Permudahkan.'], m: '(2x³)²',
    a: '4x⁶', o: [['2x⁶', 'index'], ['4x⁵', 'index'], ['2x⁵', 'index']],
    h: ['Square the 2 as well as the x³.', 'Kuasa duakan 2 dan juga x³.'],
    w: ['2² × (x³)² = 4x⁶.', '2² × (x³)² = 4x⁶.'],
  }),
  q('F3-1-03', {
    sk: '1.2', p: ['Find the value.', 'Cari nilainya.'], m: '5⁻² × 125',
    a: '5', o: [['−1250', 'index'], ['{1}/{5}', 'index'], ['3125', 'index']],
    h: ['5⁻² = {1}/{5²} = {1}/{25}. A negative index is not a negative number.', '5⁻² = {1}/{5²} = {1}/{25}. Indeks negatif bukan nombor negatif.'],
    w: ['{125}/{25} = 5.', '{125}/{25} = 5.'],
  }),
  q('F3-1-04', {
    sk: '1.2', p: ['Solve.', 'Selesaikan.'], m: '2ˣ⁺¹ = 32',
    a: 'x = 4', o: [['x = 5', 'index'], ['x = 15', 'index'], ['x = 16', 'index']],
    h: ['Write 32 as a power of 2.', 'Tulis 32 sebagai kuasa 2.'],
    w: ['32 = 2⁵, so x + 1 = 5 and x = 4.', '32 = 2⁵, jadi x + 1 = 5 dan x = 4.'],
  }),

  // ---- Bab 2 · Bentuk piawai
  q('F3-2-01', {
    sk: '2.1', p: ['Round 0.0040582 to 3 significant figures.', 'Bundarkan 0.0040582 kepada 3 angka bererti.'],
    a: '0.00406', o: [['0.004', 'sf'], ['0.00405', 'round'], ['0.0041', 'sf']],
    h: ['Leading zeros are not significant. Start counting at the 4.', 'Sifar di hadapan bukan angka bererti. Mula mengira pada 4.'],
    w: ['4, 0, 5 are the first three significant figures; the next digit is 8, so round up: 0.00406.', '4, 0, 5 ialah tiga angka bererti pertama; digit seterusnya 8, jadi bundarkan ke atas: 0.00406.'],
  }),
  q('F3-2-02', {
    sk: '2.2', p: ['Write 0.000072 in standard form.', 'Tulis 0.000072 dalam bentuk piawai.'],
    a: '7.2 × 10⁻⁵', o: [['7.2 × 10⁵', 'sign'], ['72 × 10⁻⁶', 'sf'], ['7.2 × 10⁻⁴', 'sf']],
    h: ['A × 10ⁿ with 1 ≤ A < 10. Count how far the point moves.', 'A × 10ⁿ dengan 1 ≤ A < 10. Kira berapa jauh titik bergerak.'],
    w: ['The point moves 5 places right to give 7.2, so 7.2 × 10⁻⁵.', 'Titik bergerak 5 tempat ke kanan untuk mendapat 7.2, jadi 7.2 × 10⁻⁵.'],
  }),
  q('F3-2-03', {
    sk: '2.2', p: ['Calculate and give the answer in standard form.', 'Hitung dan beri jawapan dalam bentuk piawai.'], m: '(3.2 × 10⁴) × (5 × 10³)',
    a: '1.6 × 10⁸', o: [['16 × 10⁷', 'sf'], ['1.6 × 10¹²', 'index'], ['8.2 × 10⁷', 'op']],
    h: ['Multiply 3.2 × 5, add the indices, then adjust.', 'Darab 3.2 × 5, tambah indeks, kemudian laraskan.'],
    w: ['16 × 10⁷ = 1.6 × 10⁸. (16 × 10⁷ is not in standard form.)', '16 × 10⁷ = 1.6 × 10⁸. (16 × 10⁷ bukan bentuk piawai.)'],
  }),
  q('F3-2-04', {
    sk: '2.1', p: ['How many significant figures are there in 30.050?', 'Berapakah bilangan angka bererti dalam 30.050?'],
    a: '5', o: [['3', 'sf'], ['4', 'sf'], ['2', 'sf']],
    h: ['Zeros between non-zero digits count. A trailing zero after the decimal point also counts.', 'Sifar di antara digit bukan sifar dikira. Sifar di hujung selepas titik perpuluhan juga dikira.'],
    w: ['3, 0, 0, 5, 0 are all significant: 5 s.f.', '3, 0, 0, 5, 0 semuanya bererti: 5 a.b.'],
  }),

  // ---- Bab 3 · Matematik pengguna: simpanan dan pelaburan, kredit dan hutang
  q('F3-3-01', {
    sk: '3.1', p: ['Puan Aida saves RM5000 at 4% a year, compounded annually. How much is in the account after 2 years?', 'Puan Aida menyimpan RM5000 dengan kadar 4% setahun, dikompaun setiap tahun. Berapakah jumlah dalam akaun selepas 2 tahun?'],
    fig: { kind: 'bar', cats: [L('Now', 'Kini'), L('Year 1', 'Tahun 1'), L('Year 2', 'Tahun 2')], values: [5000, 5200, 5408], max: 6000, step: 1000, ylabel: 'RM', showValues: true },
    a: 'RM5408', o: [['RM5400', 'interest'], ['RM408', 'read'], ['RM5416', 'interest']],
    h: ['MV = P(1 + r)ᵗ = 5000 × 1.04².', 'NM = P(1 + r)ᵗ = 5000 × 1.04².'],
    w: ['5000 × 1.0816 = RM5408. Simple interest would give only RM5400.', '5000 × 1.0816 = RM5408. Faedah mudah hanya memberi RM5400.'],
  }),
  q('F3-3-02', {
    sk: '3.1', p: ['RM10 000 is invested at 6% a year, compounded quarterly. Find its value after 1 year.', 'RM10 000 dilaburkan pada kadar 6% setahun, dikompaun setiap suku tahun. Cari nilainya selepas 1 tahun.'],
    a: 'RM10 613.64', o: [['RM10 600.00', 'interest'], ['RM12 624.77', 'interest'], ['RM10 150.00', 'interest']],
    h: ['Each quarter earns 6% ÷ 4 = 1.5%, four times.', 'Setiap suku tahun mendapat 6% ÷ 4 = 1.5%, sebanyak empat kali.'],
    w: ['10 000 × (1 + {0.06}/{4})⁴ = 10 000 × 1.015⁴ ≈ RM10 613.64.', '10 000 × (1 + {0.06}/{4})⁴ = 10 000 × 1.015⁴ ≈ RM10 613.64.'],
  }),
  q('F3-3-03', {
    sk: '3.1', p: ['Kumar buys shares for RM2000, receives RM100 in dividends, then sells them for RM2300. What is his return on investment (ROI)?', 'Kumar membeli saham bernilai RM2000, menerima dividen RM100, kemudian menjualnya pada harga RM2300. Berapakah pulangan pelaburannya (ROI)?'],
    a: '20%', o: [['15%', 'interest'], ['5%', 'interest'], ['17.4%', 'pct']],
    h: ['ROI = total return ÷ initial investment × 100%.', 'ROI = jumlah pulangan ÷ pelaburan awal × 100%.'],
    w: ['Return = RM100 + RM300 = RM400. RM400 ÷ RM2000 = 20%.', 'Pulangan = RM100 + RM300 = RM400. RM400 ÷ RM2000 = 20%.'],
  }),
  q('F3-3-04', {
    sk: '3.2', p: ['A credit card statement shows RM2400 owing. The minimum payment is 5% of the balance or RM50, whichever is higher. What is the minimum payment?', 'Penyata kad kredit menunjukkan hutang RM2400. Bayaran minimum ialah 5% daripada baki atau RM50, mengikut mana yang lebih tinggi. Berapakah bayaran minimum?'],
    a: 'RM120', o: [['RM50', 'read'], ['RM2280', 'op'], ['RM12', 'pct']],
    h: ['5% of RM2400 first, then compare with RM50.', '5% daripada RM2400 dahulu, kemudian bandingkan dengan RM50.'],
    w: ['5% of RM2400 = RM120, which is more than RM50. Paying only this leaves RM2280 earning interest.', '5% daripada RM2400 = RM120, lebih daripada RM50. Membayar ini sahaja meninggalkan RM2280 yang dikenakan faedah.'],
  }),
  q('F3-3-05', {
    sk: '3.2', p: ['A personal loan of RM20 000 has a flat interest rate of 5% a year for 5 years. Find the monthly instalment.', 'Pinjaman peribadi RM20 000 dikenakan kadar faedah sama rata 5% setahun selama 5 tahun. Cari ansuran bulanan.'],
    a: 'RM416.67', o: [['RM333.33', 'interest'], ['RM350.00', 'interest'], ['RM5000.00', 'read']],
    h: ['Total repayment = principal + 20 000 × 5% × 5. Then divide by 60 months.', 'Jumlah bayaran = prinsipal + 20 000 × 5% × 5. Kemudian bahagi dengan 60 bulan.'],
    w: ['Interest = RM5000. (20 000 + 5000) ÷ 60 = RM416.67.', 'Faedah = RM5000. (20 000 + 5000) ÷ 60 = RM416.67.'],
  }),

  // ---- Bab 4 · Lukisan berskala
  q('F3-4-01', {
    sk: '4.1', p: ['A map has a scale of 1 : 50 000. Two towns are 6 cm apart on the map. What is the actual distance?', 'Sebuah peta berskala 1 : 50 000. Dua pekan berjarak 6 cm pada peta. Berapakah jarak sebenar?'],
    a: '3 km', o: [['300 m', 'unit'], ['30 km', 'unit'], ['0.3 km', 'unit']],
    h: ['6 × 50 000 cm, then convert to km (100 000 cm = 1 km).', '6 × 50 000 cm, kemudian tukar kepada km (100 000 cm = 1 km).'],
    w: ['300 000 cm = 3000 m = 3 km.', '300 000 cm = 3000 m = 3 km.'],
  }),
  q('F3-4-02', {
    sk: '4.1', p: ['The plan of a classroom is drawn to a scale of 1 : 200. How long is the actual room?', 'Pelan sebuah bilik darjah dilukis dengan skala 1 : 200. Berapakah panjang sebenar bilik itu?'],
    fig: { kind: 'geo', names: false, grid: true, P: { A: [0, 0], B: [4.5, 0], C: [4.5, 3], D: [0, 3] }, polys: [{ v: 'ABCD', color: 1 }], sides: [{ v: 'AB', label: '4.5 cm' }, { v: 'BC', label: '3 cm' }] },
    a: '9 m', o: [['900 m', 'unit'], ['2.25 m', 'inv'], ['6 m', 'read']],
    h: ['Actual = drawing × 200.', 'Sebenar = lukisan × 200.'],
    w: ['4.5 × 200 = 900 cm = 9 m.', '4.5 × 200 = 900 cm = 9 m.'],
  }),
  q('F3-4-03', {
    sk: '4.1', p: ['A 12 m bus is drawn 3 cm long. What is the scale?', 'Sebuah bas 12 m dilukis sepanjang 3 cm. Apakah skalanya?'],
    a: '1 : 400', o: [['1 : 4', 'unit'], ['4 : 1', 'ratio'], ['1 : 40', 'unit']],
    h: ['Change 12 m to cm first.', 'Tukar 12 m kepada cm dahulu.'],
    w: ['3 cm : 1200 cm = 1 : 400.', '3 cm : 1200 cm = 1 : 400.'],
  }),

  // ---- Bab 5 · Nisbah trigonometri
  q('F3-5-01', {
    sk: '5.1', p: ['Find sin θ.', 'Cari sin θ.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [6, 0], C: [6, 2.5] }, polys: [{ v: 'ABC', color: 2 }], sides: [{ v: 'AB', label: '12 cm' }, { v: 'BC', label: '5 cm' }, { v: 'CA', label: '13 cm' }], angles: [{ v: 'ABC', right: true }, { v: 'BAC', label: 'θ', r: 1.1 }] },
    a: '{5}/{13}', o: [['{12}/{13}', 'trig'], ['{5}/{12}', 'trig'], ['{13}/{5}', 'inv']],
    h: ['sin θ = opposite ÷ hypotenuse.', 'sin θ = sisi bertentangan ÷ hipotenus.'],
    w: ['Opposite θ is 5, the hypotenuse is 13: {5}/{13}. ({12}/{13} is cos θ.)', 'Bertentangan θ ialah 5, hipotenus 13: {5}/{13}. ({12}/{13} ialah kos θ.)'],
  }),
  q('F3-5-02', {
    sk: '5.1', p: ['Find x, correct to 2 decimal places.', 'Cari x, betul kepada 2 tempat perpuluhan.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [5.4, 0], C: [5.4, 3.78] }, polys: [{ v: 'ABC', color: 1 }], sides: [{ v: 'CA', label: '20 cm' }, { v: 'BC', label: 'x' }], angles: [{ v: 'ABC', right: true }, { v: 'BAC', label: '35°', r: 1.0 }] },
    a: '11.47 cm', o: [['16.38 cm', 'trig'], ['14.00 cm', 'trig'], ['34.87 cm', 'trig']],
    h: ['x is opposite 35°, and 20 cm is the hypotenuse: use sine.', 'x bertentangan 35°, dan 20 cm hipotenus: guna sinus.'],
    w: ['x = 20 sin 35° = 20 × 0.5736 ≈ 11.47 cm.', 'x = 20 sin 35° = 20 × 0.5736 ≈ 11.47 cm.'],
  }),
  q('F3-5-03', {
    sk: '5.1', p: ['Siti stands 30 m from the base of a tower. The angle of elevation of the top is 50°. How tall is the tower? (Ignore Siti’s height.)', 'Siti berdiri 30 m dari kaki sebuah menara. Sudut dongakan puncaknya ialah 50°. Berapakah tinggi menara itu? (Abaikan tinggi Siti.)'],
    fig: { kind: 'geo', names: false, P: { S: [0, 0], B: [4.5, 0], T: [4.5, 5.36], W: [5.1, 0], X: [5.1, 5.36] }, polys: [{ v: 'BWXT', color: 4, tile: true }], segs: [{ v: 'SB', label: '30 m' }, { v: 'ST', dash: true }], angles: [{ v: 'BST', label: '50°', r: 1.0 }, { v: 'SBT', right: true }], texts: [{ at: [4.2, 2.7], s: 'h', pos: 'w' }] },
    a: '35.75 m', o: [['22.98 m', 'trig'], ['19.28 m', 'trig'], ['25.17 m', 'trig']],
    h: ['Height is opposite 50°, 30 m is adjacent: use tangent.', 'Tinggi bertentangan 50°, 30 m bersebelahan: guna tangen.'],
    w: ['h = 30 tan 50° = 30 × 1.1918 ≈ 35.75 m.', 'h = 30 tan 50° = 30 × 1.1918 ≈ 35.75 m.'],
  }),
  q('F3-5-04', {
    sk: '5.1', p: ['θ is an acute angle and tan θ = {3}/{4}. Find cos θ.', 'θ ialah sudut tirus dan tan θ = {3}/{4}. Cari kos θ.'],
    a: '{4}/{5}', o: [['{3}/{5}', 'trig'], ['{4}/{3}', 'inv'], ['{5}/{4}', 'inv']],
    h: ['Draw a right triangle with opposite 3 and adjacent 4. The hypotenuse is 5.', 'Lukis segi tiga bersudut tegak dengan bertentangan 3 dan bersebelahan 4. Hipotenus 5.'],
    w: ['cos θ = adjacent ÷ hypotenuse = {4}/{5}.', 'kos θ = bersebelahan ÷ hipotenus = {4}/{5}.'],
  }),
  q('F3-5-05', {
    sk: '5.1', p: ['Find the exact value.', 'Cari nilai tepat.'], m: '2 sin 30° + tan 45°',
    a: '2', o: [['1.5', 'trig'], ['√(3) + 1', 'trig'], ['3', 'trig']],
    h: ['sin 30° = {1}/{2} and tan 45° = 1.', 'sin 30° = {1}/{2} dan tan 45° = 1.'],
    w: ['2 × {1}/{2} + 1 = 2.', '2 × {1}/{2} + 1 = 2.'],
  }),

  // ---- Bab 6 · Sudut dan tangen bagi bulatan
  q('F3-6-01', {
    sk: '6.1', p: ['O is the centre of the circle. Find x.', 'O ialah pusat bulatan. Cari x.'],
    fig: { kind: 'geo', P: { O: [0, 0], A: P(215), B: P(325), C: P(90) }, circles: [{ c: 'O', r: 3, color: 1 }], segs: [{ v: 'OA' }, { v: 'OB' }, { v: 'CA', color: 0 }, { v: 'CB', color: 0 }], angles: [{ v: 'AOB', label: '110°', color: 2 }, { v: 'ACB', label: 'x', color: 0, r: 0.9 }], dots: ['O'], namepos: { O: 'n' } },
    a: '55°', o: [['110°', 'circle'], ['220°', 'circle'], ['70°', 'angle']],
    h: ['The angle at the centre is twice the angle at the circumference.', 'Sudut di pusat ialah dua kali sudut di lilitan.'],
    w: ['x = 110° ÷ 2 = 55°.', 'x = 110° ÷ 2 = 55°.'],
  }),
  q('F3-6-02', {
    sk: '6.2', p: ['ABCD is a cyclic quadrilateral. Find y.', 'ABCD ialah sisi empat kitaran. Cari y.'],
    fig: { kind: 'geo', P: { A: P(100), B: P(210), C: P(312), D: P(30) }, circles: [{ c: [0, 0], r: 3, color: 1 }], polys: [{ v: 'ABCD', color: 3 }], angles: [{ v: 'ABC', label: '74°', color: 2 }, { v: 'CDA', label: 'y', color: 0 }] },
    a: '106°', o: [['74°', 'circle'], ['286°', 'angle'], ['16°', 'angle']],
    h: ['Opposite angles of a cyclic quadrilateral add up to 180°.', 'Sudut bertentangan sisi empat kitaran berjumlah 180°.'],
    w: ['y = 180° − 74° = 106°.', 'y = 180° − 74° = 106°.'],
  }),
  q('F3-6-03', {
    sk: '6.3', p: ['PT is a tangent to the circle at T. OT = 5 cm and OP = 13 cm. Find PT.', 'PT ialah tangen kepada bulatan di T. OT = 5 cm dan OP = 13 cm. Cari PT.'],
    fig: { kind: 'geo', P: { O: [0, 0], P: [6.5, 0], T: [0.962, 2.308], E: [-0.7, 3.0] }, circles: [{ c: 'O', r: 2.5, color: 1 }], segs: [{ v: 'OT', label: '5 cm' }, { v: 'OP', dash: true, label: '13 cm', side: -1 }, { v: 'EP', color: 0 }], angles: [{ v: 'OTP', right: true }], dots: ['O'], hide: ['E'], namepos: { T: 'n', O: 'sw' } },
    a: '12 cm', o: [['8 cm', 'pyth'], ['13.93 cm', 'pyth'], ['18 cm', 'op']],
    h: ['A tangent meets the radius at 90°, so triangle OTP is right-angled at T.', 'Tangen bertemu jejari pada 90°, jadi segi tiga OTP bersudut tegak di T.'],
    w: ['PT² = 13² − 5² = 144, PT = 12 cm.', 'PT² = 13² − 5² = 144, PT = 12 cm.'],
  }),
  q('F3-6-04', {
    sk: '6.4', p: ['The line through A is a tangent to the circle. Find x.', 'Garis yang melalui A ialah tangen kepada bulatan. Cari x.'],
    fig: { kind: 'geo', P: { A: P(270), B: P(38), C: P(150), E: [4.6, -3], F: [-4, -3] }, circles: [{ c: [0, 0], r: 3, color: 1 }], segs: [{ v: 'FE', color: 0 }, { v: 'AB' }, { v: 'AC' }, { v: 'CB' }], angles: [{ v: 'EAB', label: '64°', color: 2 }, { v: 'ACB', label: 'x', color: 3, r: 0.9 }], hide: ['E', 'F'], namepos: { A: 's' } },
    a: '64°', o: [['26°', 'angle'], ['128°', 'circle'], ['116°', 'circle']],
    h: ['Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.', 'Teorem tembereng selang-seli: sudut antara tangen dan perentas sama dengan sudut dalam tembereng selang-seli.'],
    w: ['x = 64°.', 'x = 64°.'],
  }),

  // ---- Bab 7 · Pelan dan dongakan
  q('F3-7-01', {
    sk: '7.2', p: ['The solid is built from unit cubes. How many squares does its FRONT elevation show?', 'Pepejal itu dibina daripada kubus unit. Berapakah bilangan petak dalam dongakan DEPAN?'],
    fig: { kind: 'cubes', grid: [[1, 1, 1], [3, 2, 0]], color: 2, swing: 0.3, texts: [{ at: [0, -1.9], s: L('front', 'depan') }] },
    a: '6', o: [['5', 'shape'], ['8', 'vol'], ['4', 'shape']],
    h: ['Looking from the front you see the tallest stack in each column.', 'Dari depan anda melihat timbunan tertinggi dalam setiap lajur.'],
    w: ['Columns show heights 3, 2 and 1: 3 + 2 + 1 = 6 squares. (The plan has 5 squares; there are 8 cubes.)', 'Lajur menunjukkan ketinggian 3, 2 dan 1: 3 + 2 + 1 = 6 petak. (Pelan ada 5 petak; terdapat 8 kubus.)'],
  }),
  q('F3-7-02', {
    sk: '7.2', p: ['What is the plan (view from above) of a square-based pyramid?', 'Apakah pelan (pandangan dari atas) bagi sebuah piramid tapak segi empat sama?'],
    fig: { kind: 'solid', shapes: [{ type: 'pyramid', color: 0 }], swing: 0.3 },
    a: ['A square with both diagonals', 'Segi empat sama dengan kedua-dua pepenjuru'], o: [[['A triangle', 'Segi tiga'], 'shape'], [['A square only', 'Segi empat sama sahaja'], 'shape'], [['A circle with a dot', 'Bulatan dengan satu titik'], 'shape']],
    h: ['From above you see the square base and the edges rising to the apex.', 'Dari atas anda melihat tapak segi empat sama dan tepi yang naik ke puncak.'],
    w: ['The four sloping edges meet at the centre, so the plan is a square with its diagonals. A triangle is the front elevation.', 'Empat tepi condong bertemu di tengah, jadi pelannya segi empat sama dengan pepenjuru. Segi tiga ialah dongakan depan.'],
  }),
  q('F3-7-03', {
    sk: '7.1', p: ['A cylinder stands upright on a table. What is its plan?', 'Sebuah silinder berdiri tegak di atas meja. Apakah pelannya?'],
    a: ['A circle', 'Bulatan'], o: [[['A rectangle', 'Segi empat tepat'], 'shape'], [['A square', 'Segi empat sama'], 'shape'], [['An oval', 'Bujur'], 'shape']],
    h: ['Look straight down from above.', 'Lihat terus ke bawah dari atas.'],
    w: ['From directly above, an upright cylinder looks like a circle. Its front elevation is a rectangle.', 'Dari atas, silinder tegak kelihatan seperti bulatan. Dongakan depannya segi empat tepat.'],
  }),

  // ---- Bab 8 · Lokus dalam dua dimensi
  q('F3-8-01', {
    sk: '8.2', p: ['ABCD is a square. Describe the locus of points inside it that are equidistant from AB and AD.', 'ABCD ialah segi empat sama. Huraikan lokus titik di dalamnya yang sama jarak dari AB dan AD.'],
    fig: { kind: 'geo', P: { A: [0, 0], B: [4, 0], C: [4, 4], D: [0, 4] }, polys: [{ v: 'ABCD', color: 1 }], namepos: { A: 'sw', B: 'se', C: 'ne', D: 'nw' } },
    a: ['The diagonal AC', 'Pepenjuru AC'], o: [[['The diagonal BD', 'Pepenjuru BD'], 'shape'], [['The perpendicular bisector of AB', 'Pembahagi dua sama serenjang AB'], 'shape'], [['A circle centred at A', 'Bulatan berpusat A'], 'shape']],
    h: ['AB and AD meet at A. Which line bisects the angle between them?', 'AB dan AD bertemu di A. Garis manakah membahagi dua sama sudut antaranya?'],
    w: ['Points equidistant from two meeting lines lie on the angle bisector: in a square, that is the diagonal AC.', 'Titik yang sama jarak dari dua garis bersilang terletak pada pembahagi dua sama sudut: dalam segi empat sama, itu pepenjuru AC.'],
  }),
  q('F3-8-02', {
    sk: '8.2', p: ['What is the locus of points that are equidistant from two fixed points P and Q?', 'Apakah lokus titik yang sama jarak dari dua titik tetap P dan Q?'],
    a: ['The perpendicular bisector of PQ', 'Pembahagi dua sama serenjang PQ'], o: [[['The line PQ', 'Garis PQ'], 'shape'], [['A circle through P and Q', 'Bulatan melalui P dan Q'], 'shape'], [['The midpoint of PQ only', 'Titik tengah PQ sahaja'], 'shape']],
    h: ['The midpoint works. Are there others above and below it?', 'Titik tengah memenuhi syarat. Adakah titik lain di atas dan di bawahnya?'],
    w: ['Every point on the line through the midpoint at 90° to PQ is the same distance from P and Q.', 'Setiap titik pada garis yang melalui titik tengah dan berserenjang dengan PQ sama jarak dari P dan Q.'],
  }),
  q('F3-8-03', {
    sk: '8.2', p: ['PQ = 6 cm. How many points are 5 cm from P and also 5 cm from Q?', 'PQ = 6 cm. Berapakah titik yang berjarak 5 cm dari P dan juga 5 cm dari Q?'],
    fig: { kind: 'geo', P: { P: [-1.5, 0], Q: [1.5, 0] }, circles: [{ c: 'P', r: 2.5, dash: true, color: 1 }, { c: 'Q', r: 2.5, dash: true, color: 0 }], segs: [{ v: 'PQ', label: '6 cm', side: -1 }], dots: ['P', 'Q'], namepos: { P: 'w', Q: 'e' } },
    a: '2', o: [['1', 'shape'], ['0', 'shape'], ['4', 'shape']],
    h: ['Each locus is a circle of radius 5 cm.', 'Setiap lokus ialah bulatan berjejari 5 cm.'],
    w: ['The two circles cross at two points (one above PQ, one below), because 5 + 5 > 6.', 'Dua bulatan bersilang pada dua titik (satu di atas PQ, satu di bawah), kerana 5 + 5 > 6.'],
  }),

  // ---- Bab 9 · Garis lurus
  q('F3-9-01', {
    sk: '9.1', p: ['Find the gradient and the y-intercept of the line 3y = 6x − 9.', 'Cari kecerunan dan pintasan-y bagi garis 3y = 6x − 9.'],
    a: ['m = 2, c = −3', 'm = 2, c = −3'], o: [['m = 6, c = −9', 'grad'], ['m = 2, c = −9', 'grad'], ['m = −3, c = 2', 'grad']],
    h: ['Write it as y = mx + c by dividing everything by 3.', 'Tulis dalam bentuk y = mx + c dengan membahagi semua dengan 3.'],
    w: ['y = 2x − 3, so m = 2 and c = −3.', 'y = 2x − 3, jadi m = 2 dan c = −3.'],
  }),
  q('F3-9-02', {
    sk: '9.1', p: ['Find the equation of the straight line.', 'Cari persamaan garis lurus itu.'],
    fig: { kind: 'plot', x: [-1, 4, 1], y: [-5, 4, 1], lines: [{ abc: [2, 1, -2], color: 1 }], points: [{ at: [0, 2], label: '(0, 2)', pos: 'e', color: 1 }, { at: [3, -4], label: '(3, −4)', pos: 'e', color: 1 }] },
    a: 'y = −2x + 2', o: [['y = 2x + 2', 'sign'], ['y = −{1}/{2}x + 2', 'grad'], ['y = −2x + 1', 'graph']],
    h: ['c is where the line crosses the y-axis. m = rise ÷ run.', 'c ialah tempat garis bersilang paksi-y. m = naik ÷ larian.'],
    w: ['c = 2, m = {−4 − 2}/{3 − 0} = −2: y = −2x + 2.', 'c = 2, m = {−4 − 2}/{3 − 0} = −2: y = −2x + 2.'],
  }),
  q('F3-9-03', {
    sk: '9.1', p: ['Find the point of intersection of the two lines.', 'Cari titik persilangan dua garis itu.'],
    fig: { kind: 'plot', x: [-1, 6, 1], y: [-1, 8, 1], lines: [{ abc: [2, -1, 1], color: 1, label: 'y = 2x + 1', t: 0.85 }, { abc: [1, 1, -7], color: 0, label: 'y = −x + 7', t: 0.3, side: -1 }] },
    a: '(2, 5)', o: [['(5, 2)', 'coord'], ['(0, 1)', 'graph'], ['(7, 0)', 'graph']],
    h: ['Solve 2x + 1 = −x + 7.', 'Selesaikan 2x + 1 = −x + 7.'],
    w: ['3x = 6, x = 2, y = 5. The lines cross at (2, 5).', '3x = 6, x = 2, y = 5. Garis bersilang di (2, 5).'],
  }),
  q('F3-9-04', {
    sk: '9.1', p: ['Find the equation of the line parallel to y = 3x − 5 that passes through (2, 4).', 'Cari persamaan garis yang selari dengan y = 3x − 5 dan melalui (2, 4).'],
    a: 'y = 3x − 2', o: [['y = 3x + 4', 'graph'], ['y = −{1}/{3}x + {14}/{3}', 'grad'], ['y = 4x − 2', 'grad']],
    h: ['Parallel lines have the same gradient, 3. Then find c.', 'Garis selari mempunyai kecerunan yang sama, 3. Kemudian cari c.'],
    w: ['4 = 3(2) + c, so c = −2: y = 3x − 2.', '4 = 3(2) + c, jadi c = −2: y = 3x − 2.'],
  }),
  q('F3-9-05', {
    sk: '9.1', p: ['Find the x-intercept of the line 2x + 5y = 10.', 'Cari pintasan-x bagi garis 2x + 5y = 10.'],
    a: '5', o: [['2', 'graph'], ['10', 'graph'], ['−5', 'sign']],
    h: ['The x-intercept is where y = 0.', 'Pintasan-x ialah apabila y = 0.'],
    w: ['2x = 10, x = 5. (2 is the y-intercept.)', '2x = 10, x = 5. (2 ialah pintasan-y.)'],
  }),
  ...KBAT,
]

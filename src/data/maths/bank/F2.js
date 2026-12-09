import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/F2.js'

/* Tingkatan 2 · KSSM Matematik */
const quad = {
  kind: 'plot', x: [-2, 4, 1], y: [-4, 5, 1],
  curves: [{ fn: 'x**2 - 2*x - 3', range: [-1.9, 3.9], color: 1, label: 'y = x² − 2x − 3', t: 0.9 }],
}
const goals = { kind: 'bar', cats: ['0', '1', '2', '3'], values: [3, 5, 8, 4], max: 10, step: 2, xlabel: L('Goals in a match', 'Gol dalam satu perlawanan'), ylabel: L('Matches', 'Perlawanan'), showValues: true }

export default [
  // ---- Bab 1 · Pola dan jujukan
  q('F2-1-01', {
    sk: '1.1', p: ['How many squares are in Pattern 4?', 'Berapakah bilangan petak dalam Pola 4?'],
    fig: { kind: 'pattern', type: 'squares', shape: 'square', terms: [1, 4, 9, '?'], labels: [L('Pattern 1', 'Pola 1'), L('Pattern 2', 'Pola 2'), L('Pattern 3', 'Pola 3'), L('Pattern 4', 'Pola 4')] },
    a: '16', o: [['15', 'pattern'], ['12', 'pattern'], ['25', 'pattern']],
    h: ['Each pattern is a square: 1 × 1, 2 × 2, 3 × 3, …', 'Setiap pola ialah segi empat sama: 1 × 1, 2 × 2, 3 × 3, …'],
    w: ['Pattern 4 is 4 × 4 = 16. The differences 3, 5, 7 grow by 2.', 'Pola 4 ialah 4 × 4 = 16. Beza 3, 5, 7 bertambah 2.'],
  }),
  q('F2-1-02', {
    sk: '1.3', p: ['Find the nth term of the sequence.', 'Cari sebutan ke-n bagi jujukan itu.'], m: '5, 9, 13, 17, …',
    a: 'Tₙ = 4n + 1', o: [['Tₙ = n + 4', 'pattern'], ['Tₙ = 4n + 5', 'pattern'], ['Tₙ = 5n + 4', 'pattern']],
    h: ['The common difference is 4, so start with 4n. What must you add?', 'Beza sepunya ialah 4, jadi mula dengan 4n. Apa yang perlu ditambah?'],
    w: ['4n gives 4, 8, 12, … Each term is 1 more: Tₙ = 4n + 1. Check: T₁ = 5.', '4n memberi 4, 8, 12, … Setiap sebutan 1 lebih: Tₙ = 4n + 1. Semak: T₁ = 5.'],
  }),
  q('F2-1-03', {
    sk: '1.3', p: ['Find the 20th term of the sequence.', 'Cari sebutan ke-20 bagi jujukan itu.'], m: '3, 7, 11, 15, …',
    a: '79', o: [['83', 'pattern'], ['80', 'pattern'], ['76', 'pattern']],
    h: ['Tₙ = 4n − 1.', 'Tₙ = 4n − 1.'],
    w: ['T₂₀ = 4(20) − 1 = 79.', 'T₂₀ = 4(20) − 1 = 79.'],
  }),
  q('F2-1-04', {
    sk: '1.1', p: ['What is the next number in this Fibonacci sequence?', 'Apakah nombor seterusnya dalam jujukan Fibonacci ini?'], m: '1, 1, 2, 3, 5, 8, …',
    a: '13', o: [['11', 'pattern'], ['16', 'pattern'], ['12', 'pattern']],
    h: ['Each term is the sum of the two before it.', 'Setiap sebutan ialah hasil tambah dua sebutan sebelumnya.'],
    w: ['5 + 8 = 13.', '5 + 8 = 13.'],
  }),

  // ---- Bab 2 · Pemfaktoran dan pecahan algebra
  q('F2-2-01', {
    sk: '2.1', p: ['Expand.', 'Kembangkan.'], m: '(2x − 3)(x + 4)',
    a: '2x² + 5x − 12', o: [['2x² − 12', 'expand'], ['2x² + 11x − 12', 'sign'], ['2x² + 5x + 12', 'sign']],
    h: ['Multiply every term in the first bracket by every term in the second.', 'Darab setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua.'],
    w: ['2x² + 8x − 3x − 12 = 2x² + 5x − 12.', '2x² + 8x − 3x − 12 = 2x² + 5x − 12.'],
  }),
  q('F2-2-02', {
    sk: '2.2', p: ['Factorise completely.', 'Faktorkan selengkapnya.'], m: 'x² − 9',
    a: '(x + 3)(x − 3)', o: [['(x − 3)²', 'expand'], ['(x + 9)(x − 1)', 'expand'], ['x(x − 9)', 'expand']],
    h: ['Difference of two squares: a² − b² = (a + b)(a − b).', 'Beza dua kuasa dua: a² − b² = (a + b)(a − b).'],
    w: ['x² − 3² = (x + 3)(x − 3).', 'x² − 3² = (x + 3)(x − 3).'],
  }),
  q('F2-2-03', {
    sk: '2.2', p: ['Factorise completely.', 'Faktorkan selengkapnya.'], m: '6xy − 9y',
    a: '3y(2x − 3)', o: [['3(2xy − 3y)', 'expand'], ['3y(2x − 9)', 'expand'], ['6y(x − 3)', 'expand']],
    h: ['The HCF of 6xy and 9y is 3y.', 'FSTB bagi 6xy dan 9y ialah 3y.'],
    w: ['6xy ÷ 3y = 2x and 9y ÷ 3y = 3: 3y(2x − 3). 3(2xy − 3y) still has a common y.', '6xy ÷ 3y = 2x dan 9y ÷ 3y = 3: 3y(2x − 3). 3(2xy − 3y) masih ada faktor sepunya y.'],
  }),
  q('F2-2-04', {
    sk: '2.2', p: ['Factorise.', 'Faktorkan.'], m: 'x² − 5x + 6',
    a: '(x − 2)(x − 3)', o: [['(x + 2)(x + 3)', 'sign'], ['(x − 1)(x − 6)', 'fact'], ['(x − 6)(x + 1)', 'sign']],
    h: ['Find two numbers that multiply to +6 and add to −5.', 'Cari dua nombor yang hasil darabnya +6 dan hasil tambahnya −5.'],
    w: ['−2 × −3 = 6 and −2 + (−3) = −5, so (x − 2)(x − 3).', '−2 × −3 = 6 dan −2 + (−3) = −5, jadi (x − 2)(x − 3).'],
  }),
  q('F2-2-05', {
    sk: '2.3', p: ['Simplify.', 'Permudahkan.'], m: '{x² − 4}/{3x + 6}',
    a: '{x − 2}/{3}', o: [['{x − 4}/{3x + 6}', 'expand'], ['{x − 2}/{3x}', 'expand'], ['{x² − 2}/{3x + 3}', 'alg']],
    h: ['Factorise the top and the bottom, then cancel a common factor.', 'Faktorkan pengangka dan penyebut, kemudian batalkan faktor sepunya.'],
    w: ['{(x + 2)(x − 2)}/{3(x + 2)} = {x − 2}/{3}.', '{(x + 2)(x − 2)}/{3(x + 2)} = {x − 2}/{3}.'],
  }),

  // ---- Bab 3 · Rumus algebra
  q('F2-3-01', {
    sk: '3.1', p: ['Make r the subject of the formula A = πr².', 'Jadikan r perkara rumus bagi A = πj².'], m: 'A = πr²',
    a: 'r = √({A}/{π})', o: [['r = {A}/{2π}', 'solve'], ['r = √(A) − π', 'solve'], ['r = {A²}/{π}', 'index']],
    h: ['Divide by π first, then take the square root.', 'Bahagi dengan π dahulu, kemudian ambil punca kuasa dua.'],
    w: ['r² = {A}/{π}, so r = √({A}/{π}).', 'r² = {A}/{π}, jadi r = √({A}/{π}).'],
  }),
  q('F2-3-02', {
    sk: '3.1', p: ['Given v = u + at. Find t when v = 30, u = 10 and a = 4.', 'Diberi v = u + at. Cari t apabila v = 30, u = 10 dan a = 4.'],
    a: 't = 5', o: [['t = 10', 'solve'], ['t = 80', 'solve'], ['t = 4.5', 'solve']],
    h: ['t = {v − u}/{a}.', 't = {v − u}/{a}.'],
    w: ['t = {30 − 10}/{4} = {20}/{4} = 5.', 't = {30 − 10}/{4} = {20}/{4} = 5.'],
  }),
  q('F2-3-03', {
    sk: '3.1', p: ['A taxi charges RM4 to start plus RM1.50 per km. Which formula gives the fare F (RM) for d km?', 'Sebuah teksi mengenakan RM4 permulaan dan RM1.50 sekilometer. Rumus manakah memberi tambang F (RM) bagi d km?'],
    a: 'F = 4 + 1.5d', o: [['F = 1.5 + 4d', 'alg'], ['F = 5.5d', 'alg'], ['F = 4d + 1.5d', 'alg']],
    h: ['Which part changes with distance?', 'Bahagian manakah berubah mengikut jarak?'],
    w: ['RM4 is fixed; RM1.50 is paid for each km: F = 4 + 1.5d.', 'RM4 tetap; RM1.50 dibayar bagi setiap km: F = 4 + 1.5d.'],
  }),

  // ---- Bab 4 · Poligon
  q('F2-4-01', {
    sk: '4.2', p: ['Find the sum of the interior angles of an octagon.', 'Cari hasil tambah sudut pedalaman sebuah oktagon.'],
    a: '1080°', o: [['1440°', 'angle'], ['900°', 'angle'], ['135°', 'read']],
    h: ['Sum = (n − 2) × 180°.', 'Hasil tambah = (n − 2) × 180°.'],
    w: ['(8 − 2) × 180° = 1080°. (135° is one angle of a REGULAR octagon.)', '(8 − 2) × 180° = 1080°. (135° ialah satu sudut oktagon SEKATA.)'],
  }),
  q('F2-4-02', {
    sk: '4.2', p: ['Each exterior angle of a regular polygon is 24°. How many sides does it have?', 'Setiap sudut peluaran sebuah poligon sekata ialah 24°. Berapakah bilangan sisinya?'],
    a: '15', o: [['7.5', 'angle'], ['156', 'angle'], ['13', 'angle']],
    h: ['Exterior angles of any polygon add up to 360°.', 'Hasil tambah sudut peluaran mana-mana poligon ialah 360°.'],
    w: ['360° ÷ 24° = 15 sides.', '360° ÷ 24° = 15 sisi.'],
  }),
  q('F2-4-03', {
    sk: '4.2', p: ['Find x.', 'Cari x.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [4.6, 0], C: [5.6, 3.2], D: [2.4, 5.2], E: [-0.9, 3.1] }, polys: [{ v: 'ABCDE', color: 2 }], angles: [{ v: 'EAB', label: '105°', color: 1 }, { v: 'ABC', label: '108°', color: 1 }, { v: 'BCD', label: '104°', color: 1 }, { v: 'CDE', label: '117°', color: 1 }, { v: 'DEA', label: 'x', color: 0 }] },
    a: '106°', o: [['74°', 'angle'], ['286°', 'angle'], ['108°', 'shape']],
    h: ['A pentagon’s angles add up to (5 − 2) × 180° = 540°.', 'Hasil tambah sudut pentagon ialah (5 − 2) × 180° = 540°.'],
    w: ['540° − (105° + 108° + 104° + 117°) = 540° − 434° = 106°.', '540° − (105° + 108° + 104° + 117°) = 540° − 434° = 106°.'],
  }),

  // ---- Bab 5 · Bulatan
  q('F2-5-01', {
    sk: '5.3', p: ['A bicycle wheel has a diameter of 70 cm. Find its circumference. (Use π = {22}/{7})', 'Sebuah roda basikal berdiameter 70 cm. Cari lilitannya. (Guna π = {22}/{7})'],
    a: '220 cm', o: [['440 cm', 'circle'], ['3850 cm', 'area'], ['110 cm', 'circle']],
    h: ['Circumference = πd.', 'Lilitan = πd.'],
    w: ['{22}/{7} × 70 = 220 cm.', '{22}/{7} × 70 = 220 cm.'],
  }),
  q('F2-5-02', {
    sk: '5.3', p: ['O is the centre. Find the length of arc AB. (Use π = {22}/{7})', 'O ialah pusat. Cari panjang lengkok AB. (Guna π = {22}/{7})'],
    fig: { kind: 'geo', P: { O: [0, 0], A: [4, 0], B: [0, 4] }, sectors: [{ c: 'O', r: 4, a0: 0, a1: 90, color: 1 }], circles: [{ c: 'O', r: 4, dash: true, color: 4 }], segs: [{ v: 'OA', label: '14 cm', side: -1 }], angles: [{ v: 'AOB', right: true }], arcs: [{ c: 'O', r: 4, a0: 0, a1: 90, color: 0 }], dots: ['O'], namepos: { O: 'sw' } },
    a: '22 cm', o: [['88 cm', 'circle'], ['154 cm', 'area'], ['44 cm', 'circle']],
    h: ['Arc length = {θ}/{360°} × 2πr.', 'Panjang lengkok = {θ}/{360°} × 2πj.'],
    w: ['{90}/{360} × 2 × {22}/{7} × 14 = {1}/{4} × 88 = 22 cm.', '{90}/{360} × 2 × {22}/{7} × 14 = {1}/{4} × 88 = 22 cm.'],
  }),
  q('F2-5-03', {
    sk: '5.3', p: ['Find the area of a sector with radius 7 cm and angle 60°. (Use π = {22}/{7})', 'Cari luas sektor berjejari 7 cm dan bersudut 60°. (Guna π = {22}/{7})'],
    a: '25.67 cm²', o: [['7.33 cm²', 'area'], ['154 cm²', 'area'], ['51.33 cm²', 'circle']],
    h: ['Sector area = {θ}/{360°} × πr².', 'Luas sektor = {θ}/{360°} × πj².'],
    w: ['{60}/{360} × {22}/{7} × 49 = {1}/{6} × 154 ≈ 25.67 cm².', '{60}/{360} × {22}/{7} × 49 = {1}/{6} × 154 ≈ 25.67 cm².'],
  }),
  q('F2-5-04', {
    sk: '5.2', p: ['O is the centre. Chord AB is 16 cm and OM = 6 cm. Find the radius.', 'O ialah pusat. Perentas AB ialah 16 cm dan OM = 6 cm. Cari jejari.'],
    fig: { kind: 'geo', P: { O: [0, 0], A: [-4, -3], B: [4, -3], M: [0, -3] }, circles: [{ c: 'O', r: 5, color: 1 }], segs: [{ v: 'AB', color: 0, label: '16 cm', side: -1 }, { v: 'OM', dash: true, label: '6 cm', side: 1 }, { v: 'OB', color: 2 }], angles: [{ v: 'OMB', right: true }], dots: ['O'], namepos: { O: 'n', M: 'nw' } },
    a: '10 cm', o: [['8 cm', 'read'], ['17.09 cm', 'pyth'], ['22 cm', 'pyth']],
    h: ['The perpendicular from the centre bisects the chord, so MB = 8 cm.', 'Garis serenjang dari pusat membahagi dua sama perentas, jadi MB = 8 cm.'],
    w: ['OB² = 6² + 8² = 100, OB = 10 cm.', 'OB² = 6² + 8² = 100, OB = 10 cm.'],
  }),

  // ---- Bab 6 · Bentuk geometri tiga dimensi
  q('F2-6-01', {
    sk: '6.3', p: ['Find the total surface area of the cuboid.', 'Cari jumlah luas permukaan kuboid itu.'],
    fig: { kind: 'solid', shapes: [{ type: 'cuboid', dims: [3.6, 2.4, 1.8], dimlabels: ['5 cm', '4 cm', '3 cm'], color: 0 }] },
    a: '94 cm²', o: [['60 cm²', 'vol'], ['47 cm²', 'area'], ['120 cm²', 'area']],
    h: ['Three pairs of faces: 2(lw + lh + wh).', 'Tiga pasang muka: 2(pl + pt + lt).'],
    w: ['2(5 × 4 + 5 × 3 + 4 × 3) = 2(20 + 15 + 12) = 94 cm².', '2(5 × 4 + 5 × 3 + 4 × 3) = 2(20 + 15 + 12) = 94 cm².'],
  }),
  q('F2-6-02', {
    sk: '6.4', p: ['Find the volume of the cylinder. (Use π = {22}/{7})', 'Cari isi padu silinder itu. (Guna π = {22}/{7})'],
    fig: { kind: 'solid', shapes: [{ type: 'cylinder', dims: [1.2, 3.2], dimlabels: ['14 cm', '', '10 cm'], color: 1 }] },
    a: '1540 cm³', o: [['6160 cm³', 'vol'], ['440 cm³', 'circle'], ['154 cm³', 'vol']],
    h: ['The diameter is 14 cm, so r = 7 cm. V = πr²h.', 'Diameter 14 cm, jadi j = 7 cm. I = πj²t.'],
    w: ['{22}/{7} × 7² × 10 = 154 × 10 = 1540 cm³. (Using 14 as the radius gives 6160.)', '{22}/{7} × 7² × 10 = 154 × 10 = 1540 cm³.'],
  }),
  q('F2-6-03', {
    sk: '6.4', p: ['A cone has radius 3 cm and height 7 cm. Find its volume. (Use π = {22}/{7})', 'Sebuah kon berjejari 3 cm dan tinggi 7 cm. Cari isi padunya. (Guna π = {22}/{7})'],
    fig: { kind: 'solid', shapes: [{ type: 'cone', color: 2 }], swing: 0.3 },
    a: '66 cm³', o: [['198 cm³', 'vol'], ['22 cm³', 'vol'], ['132 cm³', 'vol']],
    h: ['V = {1}/{3}πr²h.', 'I = {1}/{3}πj²t.'],
    w: ['{1}/{3} × {22}/{7} × 9 × 7 = 66 cm³. Forgetting the {1}/{3} gives 198.', '{1}/{3} × {22}/{7} × 9 × 7 = 66 cm³. Terlupa {1}/{3} memberi 198.'],
  }),
  q('F2-6-04', {
    sk: '6.1', p: ['How many edges does a pentagonal prism have?', 'Berapakah bilangan tepi sebuah prisma pentagon?'],
    a: '15', o: [['10', 'shape'], ['7', 'shape'], ['12', 'shape']],
    h: ['Two pentagons (5 edges each) plus the edges joining them.', 'Dua pentagon (5 tepi setiap satu) dan tepi yang menyambungnya.'],
    w: ['5 + 5 + 5 = 15 edges. (It has 7 faces and 10 vertices.)', '5 + 5 + 5 = 15 tepi. (Ia ada 7 muka dan 10 bucu.)'],
  }),

  // ---- Bab 7 · Koordinat
  q('F2-7-01', {
    sk: '7.1', p: ['Find the distance between A and B.', 'Cari jarak antara A dan B.'],
    fig: { kind: 'plot', x: [-3, 5, 1], y: [-1, 10, 1], lines: [{ pts: [[-2, 1], [4, 9]], color: 1 }], guides: [{ pts: [[-2, 1], [4, 1], [4, 9]] }], points: [{ at: [-2, 1], label: 'A(−2, 1)', pos: 'nw', color: 1 }, { at: [4, 9], label: 'B(4, 9)', pos: 'nw', color: 1 }] },
    a: '10 units', o: [['14 units', 'pyth'], ['100 units', 'pyth'], ['8 units', 'coord']],
    h: ['Horizontal 6, vertical 8. Use Pythagoras.', 'Mengufuk 6, mencancang 8. Guna Pythagoras.'],
    w: ['√(6² + 8²) = √100 = 10 units.', '√(6² + 8²) = √100 = 10 unit.'],
  }),
  q('F2-7-02', {
    sk: '7.2', p: ['Find the midpoint of P(−3, 4) and Q(5, −2).', 'Cari titik tengah bagi P(−3, 4) dan Q(5, −2).'],
    a: '(1, 1)', o: [['(4, −3)', 'coord'], ['(2, 2)', 'coord'], ['(1, 3)', 'sign']],
    h: ['Average the x-coordinates, then the y-coordinates.', 'Purata koordinat-x, kemudian koordinat-y.'],
    w: ['({−3 + 5}/{2}, {4 + (−2)}/{2}) = (1, 1).', '({−3 + 5}/{2}, {4 + (−2)}/{2}) = (1, 1).'],
  }),
  q('F2-7-03', {
    sk: '7.3', p: ['ABCD is a parallelogram. Find the coordinates of D.', 'ABCD ialah segi empat selari. Cari koordinat D.'],
    fig: { kind: 'plot', x: [0, 7, 1], y: [0, 5, 1], lines: [{ pts: [[1, 1], [5, 1], [6, 4]], color: 2 }], points: [{ at: [1, 1], label: 'A', pos: 'sw', color: 2 }, { at: [5, 1], label: 'B', pos: 'se', color: 2 }, { at: [6, 4], label: 'C', pos: 'ne', color: 2 }] },
    a: '(2, 4)', o: [['(4, 2)', 'coord'], ['(10, 4)', 'shape'], ['(0, 4)', 'shape']],
    h: ['Going from B to C is 1 right, 3 up. Do the same from A.', 'Dari B ke C ialah 1 ke kanan, 3 ke atas. Lakukan yang sama dari A.'],
    w: ['A(1, 1) + (1, 3) = D(2, 4).', 'A(1, 1) + (1, 3) = D(2, 4).'],
  }),

  // ---- Bab 8 · Graf fungsi
  q('F2-8-01', {
    sk: '8.1', p: ['Which set of ordered pairs is a function?', 'Set pasangan bertertib manakah ialah fungsi?'],
    a: '{(1, 2), (2, 4), (3, 6)}', o: [['{(1, 2), (1, 3), (2, 4)}', 'graph'], ['{(2, 1), (2, 2), (2, 3)}', 'graph'], ['{(0, 1), (0, −1), (1, 0)}', 'graph']],
    h: ['In a function, each input has exactly one output.', 'Dalam fungsi, setiap input mempunyai tepat satu output.'],
    w: ['Only the first has each x used once. In the others an x value (1, 2 or 0) is paired with two outputs.', 'Hanya yang pertama setiap x digunakan sekali. Dalam yang lain satu nilai x dipadankan dengan dua output.'],
  }),
  q('F2-8-02', {
    sk: '8.2', p: ['From the graph, find the values of x when y = 0.', 'Daripada graf, cari nilai x apabila y = 0.'],
    fig: quad, a: ['x = −1 and x = 3', 'x = −1 dan x = 3'], o: [[['x = 1 and x = −3', 'x = 1 dan x = −3'], 'sign'], [['x = 1 only', 'x = 1 sahaja'], 'graph'], [['x = −3 only', 'x = −3 sahaja'], 'graph']],
    h: ['y = 0 is where the curve crosses the x-axis.', 'y = 0 ialah tempat lengkung bersilang paksi-x.'],
    w: ['The curve meets the x-axis at x = −1 and x = 3. (−3 is the y-intercept; x = 1 is the lowest point.)', 'Lengkung bertemu paksi-x pada x = −1 dan x = 3.'],
  }),
  q('F2-8-03', {
    sk: '8.2', p: ['From the graph, find y when x = 2.', 'Daripada graf, cari y apabila x = 2.'],
    fig: quad, a: '−3', o: [['3', 'sign'], ['−4', 'graph'], ['5', 'graph']],
    h: ['Go up or down from x = 2 to the curve, then across to the y-axis.', 'Gerak dari x = 2 ke lengkung, kemudian melintang ke paksi-y.'],
    w: ['At x = 2: 4 − 4 − 3 = −3.', 'Pada x = 2: 4 − 4 − 3 = −3.'],
  }),
  q('F2-8-04', {
    sk: '8.2', p: ['Which equation could this graph show?', 'Persamaan manakah mungkin ditunjukkan oleh graf ini?'],
    fig: { kind: 'plot', x: [-3, 3, 1], y: [-8, 8, 2], curves: [{ fn: 'x**3', range: [-2, 2], color: 4 }] },
    a: 'y = x³', o: [['y = x²', 'graph'], ['y = 2x', 'graph'], ['y = {1}/{x}', 'graph']],
    h: ['It rises, flattens through the origin, then rises again.', 'Ia naik, mendatar melalui asalan, kemudian naik semula.'],
    w: ['A cubic: through (0, 0), (2, 8) and (−2, −8). y = x² would be U-shaped.', 'Kubik: melalui (0, 0), (2, 8) dan (−2, −8). y = x² berbentuk U.'],
  }),

  // ---- Bab 9 · Laju dan pecutan
  q('F2-9-01', {
    sk: '9.1', p: ['A car travels 150 km from Kuala Lumpur to Seremban and back in 2 h 30 min. What is its average speed?', 'Sebuah kereta bergerak sejauh 150 km pergi dan balik dari Kuala Lumpur ke Seremban dalam 2 j 30 min. Berapakah laju puratanya?'],
    a: '60 km/h', o: [['75 km/h', 'dur'], ['65.2 km/h', 'dur'], ['375 km/h', 'op']],
    h: ['2 h 30 min = 2.5 h, not 2.3 h.', '2 j 30 min = 2.5 j, bukan 2.3 j.'],
    w: ['150 ÷ 2.5 = 60 km/h.', '150 ÷ 2.5 = 60 km/j.'],
  }),
  q('F2-9-02', {
    sk: '9.2', p: ['A motorcycle speeds up from 10 m/s to 30 m/s in 5 s. Find its acceleration.', 'Sebuah motosikal memecut daripada 10 m/s kepada 30 m/s dalam 5 s. Cari pecutannya.'],
    a: '4 m/s²', o: [['6 m/s²', 'motion'], ['8 m/s²', 'motion'], ['20 m/s²', 'read']],
    h: ['Acceleration = change in speed ÷ time.', 'Pecutan = perubahan laju ÷ masa.'],
    w: ['(30 − 10) ÷ 5 = 4 m/s².', '(30 − 10) ÷ 5 = 4 m/s².'],
  }),
  q('F2-9-03', {
    sk: '9.2', p: ['A bus slows from 20 m/s to 5 m/s in 3 s. Find its acceleration.', 'Sebuah bas memperlahan daripada 20 m/s kepada 5 m/s dalam 3 s. Cari pecutannya.'],
    a: '−5 m/s²', o: [['5 m/s²', 'sign'], ['−8.33 m/s²', 'motion'], ['15 m/s²', 'read']],
    h: ['Final speed − initial speed. Slowing down gives a negative value.', 'Laju akhir − laju awal. Memperlahan memberi nilai negatif.'],
    w: ['(5 − 20) ÷ 3 = −5 m/s² (a deceleration of 5 m/s²).', '(5 − 20) ÷ 3 = −5 m/s² (nyahpecutan 5 m/s²).'],
  }),

  // ---- Bab 10 · Kecerunan garis lurus
  q('F2-10-01', {
    sk: '10.1', p: ['Find the gradient of the line.', 'Cari kecerunan garis itu.'],
    fig: { kind: 'plot', x: [0, 5, 1], y: [0, 9, 1], lines: [{ abc: [2, -1, 0], color: 0 }], guides: [{ pts: [[1, 2], [4, 2], [4, 8]] }], points: [{ at: [1, 2], label: '(1, 2)', pos: 'se', color: 0 }, { at: [4, 8], label: '(4, 8)', pos: 'se', color: 0 }] },
    a: '2', o: [['{1}/{2}', 'grad'], ['−2', 'sign'], ['6', 'grad']],
    h: ['Gradient = vertical change ÷ horizontal change.', 'Kecerunan = jarak mencancang ÷ jarak mengufuk.'],
    w: ['{8 − 2}/{4 − 1} = {6}/{3} = 2.', '{8 − 2}/{4 − 1} = {6}/{3} = 2.'],
  }),
  q('F2-10-02', {
    sk: '10.1', p: ['Find the gradient of the line.', 'Cari kecerunan garis itu.'],
    fig: { kind: 'plot', x: [0, 5, 1], y: [0, 7, 1], lines: [{ pts: [[0, 6], [4, 0]], color: 1 }], points: [{ at: [0, 6], label: '(0, 6)', pos: 'e', color: 1 }, { at: [4, 0], label: '(4, 0)', pos: 'ne', color: 1 }] },
    a: '−{3}/{2}', o: [['{3}/{2}', 'sign'], ['−{2}/{3}', 'grad'], ['6', 'read']],
    h: ['The line goes down from left to right, so the gradient is negative.', 'Garis menurun dari kiri ke kanan, jadi kecerunan negatif.'],
    w: ['{0 − 6}/{4 − 0} = −{6}/{4} = −{3}/{2}. (Also −y-intercept ÷ x-intercept.)', '{0 − 6}/{4 − 0} = −{6}/{4} = −{3}/{2}.'],
  }),
  q('F2-10-03', {
    sk: '10.1', p: ['A wheelchair ramp rises 1.2 m over a horizontal distance of 4.8 m. What is its gradient?', 'Sebuah tanjakan kerusi roda naik 1.2 m bagi jarak mengufuk 4.8 m. Berapakah kecerunannya?'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [8, 0], C: [8, 2] }, polys: [{ v: 'ABC', color: 3, tile: true }], sides: [{ v: 'AB', label: '4.8 m' }, { v: 'BC', label: '1.2 m' }], angles: [{ v: 'ABC', right: true }] },
    a: '0.25', o: [['4', 'grad'], ['6', 'op'], ['3.6', 'op']],
    h: ['Rise ÷ run.', 'Naik ÷ larian.'],
    w: ['1.2 ÷ 4.8 = 0.25.', '1.2 ÷ 4.8 = 0.25.'],
  }),

  // ---- Bab 11 · Penjelmaan isometri
  q('F2-11-01', {
    sk: '11.2', p: ['Triangle A is mapped onto triangle B. Describe the transformation.', 'Segi tiga A dipetakan kepada segi tiga B. Huraikan penjelmaan itu.'],
    fig: { kind: 'plot', x: [0, 9, 1], y: [0, 7, 1], shapes: [{ pts: [[1, 1], [3, 1], [1, 3]], color: 1, ghost: true, name: 'A' }, { pts: [[6, 3], [8, 3], [6, 5]], color: 0, name: 'B' }], arrows: [{ pts: [[1, 1], [6, 3]], color: 4 }] },
    a: ['Translation 5 units right, 2 units up', 'Translasi 5 unit ke kanan, 2 unit ke atas'], o: [[['Translation 2 units right, 5 units up', 'Translasi 2 unit ke kanan, 5 unit ke atas'], 'coord'], [['Reflection in a vertical line', 'Pantulan pada garis mencancang'], 'transform'], [['Rotation 90° clockwise', 'Putaran 90° ikut arah jam'], 'transform']],
    h: ['Pick one corner and count how it moves.', 'Pilih satu bucu dan kira pergerakannya.'],
    w: ['Every point moves (5, 2): 5 right and 2 up, and the shape keeps its orientation, so it is a translation.', 'Setiap titik bergerak (5, 2): 5 ke kanan dan 2 ke atas, dan orientasi kekal, jadi ia translasi.'],
  }),
  q('F2-11-02', {
    sk: '11.3', p: ['Find the image of the point (5, −2) under a reflection in the x-axis.', 'Cari imej titik (5, −2) di bawah pantulan pada paksi-x.'],
    a: '(5, 2)', o: [['(−5, −2)', 'transform'], ['(−5, 2)', 'transform'], ['(−2, 5)', 'transform']],
    h: ['Reflecting in the x-axis keeps x and changes the sign of y.', 'Pantulan pada paksi-x mengekalkan x dan menukar tanda y.'],
    w: ['(5, −2) → (5, 2).', '(5, −2) → (5, 2).'],
  }),
  q('F2-11-03', {
    sk: '11.4', p: ['Shape P is mapped onto shape Q. Describe the transformation.', 'Bentuk P dipetakan kepada bentuk Q. Huraikan penjelmaan itu.'],
    fig: { kind: 'plot', x: [-5, 5, 1], y: [-1, 5, 1], shapes: [{ pts: [[1, 1], [4, 1], [1, 3]], color: 1, name: 'P' }, { pts: [[-1, 1], [-1, 4], [-3, 1]], color: 0, name: 'Q' }], points: [{ at: [0, 0], color: 4 }] },
    a: ['Rotation 90° anticlockwise about the origin', 'Putaran 90° lawan arah jam pada asalan'], o: [[['Rotation 90° clockwise about the origin', 'Putaran 90° ikut arah jam pada asalan'], 'transform'], [['Reflection in the y-axis', 'Pantulan pada paksi-y'], 'transform'], [['Rotation 180° about the origin', 'Putaran 180° pada asalan'], 'transform']],
    h: ['Track the corner (4, 1). Where does it go?', 'Jejaki bucu (4, 1). Ke mana ia pergi?'],
    w: ['(x, y) → (−y, x): (4, 1) → (−1, 4) and (1, 3) → (−3, 1). That is 90° anticlockwise about O. A reflection would flip the shape.', '(x, y) → (−y, x): (4, 1) → (−1, 4) dan (1, 3) → (−3, 1). Itu putaran 90° lawan arah jam pada O.'],
  }),
  q('F2-11-04', {
    sk: '11.6', p: ['What is the order of rotational symmetry of a regular pentagon?', 'Apakah peringkat simetri putaran sebuah pentagon sekata?'],
    a: '5', o: [['1', 'sym'], ['10', 'sym'], ['72', 'sym']],
    h: ['How many times does it fit onto itself in one full turn?', 'Berapa kali ia sepadan dengan dirinya dalam satu pusingan penuh?'],
    w: ['It matches itself every 72°, so 5 times in a full turn: order 5.', 'Ia sepadan setiap 72°, jadi 5 kali dalam satu pusingan: peringkat 5.'],
  }),

  // ---- Bab 12 · Sukatan kecenderungan memusat
  q('F2-12-01', {
    sk: '12.1', p: ['The bar chart shows goals scored in 20 school football matches. Find the mean number of goals.', 'Carta palang menunjukkan gol dalam 20 perlawanan bola sepak sekolah. Cari min bilangan gol.'],
    fig: goals, a: '1.65', o: [['2', 'avg'], ['5', 'avg'], ['8.25', 'avg']],
    h: ['Mean = Σfx ÷ Σf.', 'Min = Σfx ÷ Σf.'],
    w: ['Σfx = 0(3) + 1(5) + 2(8) + 3(4) = 33. 33 ÷ 20 = 1.65.', 'Σfx = 0(3) + 1(5) + 2(8) + 3(4) = 33. 33 ÷ 20 = 1.65.'],
  }),
  q('F2-12-02', {
    sk: '12.1', p: ['The dot plot shows the number of books 20 pupils read. Find the median.', 'Plot titik menunjukkan bilangan buku yang dibaca oleh 20 orang murid. Cari median.'],
    fig: { kind: 'dotplot', from: 1, to: 5, step: 1, data: { 1: 3, 2: 5, 3: 2, 4: 4, 5: 6 }, xlabel: L('Books read', 'Buku dibaca'), color: 2 },
    a: '3.5', o: [['5', 'avg'], ['3', 'avg'], ['4', 'avg']],
    h: ['20 values: the median is between the 10th and 11th.', '20 nilai: median di antara nilai ke-10 dan ke-11.'],
    w: ['Counting up: 1s end at 3, 2s at 8, 3s at 10, 4s at 14. 10th = 3, 11th = 4, median = 3.5. (5 is the mode.)', 'Kiraan: 1 hingga ke-3, 2 hingga ke-8, 3 hingga ke-10, 4 hingga ke-14. Ke-10 = 3, ke-11 = 4, median = 3.5. (5 ialah mod.)'],
  }),
  q('F2-12-03', {
    sk: '12.1', p: ['The mean of 5 numbers is 12. One number is removed and the mean of the rest becomes 11. Which number was removed?', 'Min bagi 5 nombor ialah 12. Satu nombor dikeluarkan dan min nombor yang tinggal menjadi 11. Nombor manakah dikeluarkan?'],
    a: '16', o: [['1', 'avg'], ['12', 'avg'], ['23', 'avg']],
    h: ['Total before = 5 × 12. Total after = 4 × 11.', 'Jumlah asal = 5 × 12. Jumlah baharu = 4 × 11.'],
    w: ['60 − 44 = 16.', '60 − 44 = 16.'],
  }),
  q('F2-12-04', {
    sk: '12.1', p: ['Every value in a data set is increased by 3. What happens to the mean?', 'Setiap nilai dalam satu set data ditambah 3. Apakah yang berlaku kepada min?'],
    a: ['It increases by 3', 'Ia bertambah 3'], o: [[['It stays the same', 'Ia tidak berubah'], 'avg'], [['It is multiplied by 3', 'Ia didarab 3'], 'avg'], [['It increases by 3 × n', 'Ia bertambah 3 × n'], 'avg']],
    h: ['The total goes up by 3n, then you divide by n.', 'Jumlah bertambah 3n, kemudian dibahagi dengan n.'],
    w: ['New mean = (Σx + 3n) ÷ n = old mean + 3.', 'Min baharu = (Σx + 3n) ÷ n = min asal + 3.'],
  }),

  // ---- Bab 13 · Kebarangkalian mudah
  q('F2-13-01', {
    sk: '13.2', p: ['The spinner has 8 equal sectors. Find the probability of landing on green.', 'Pemutar mempunyai 8 sektor sama besar. Cari kebarangkalian berhenti pada hijau.'],
    fig: { kind: 'pie', show: 'none', parts: ['#F2603F', '#2F86E0', '#1D8A69', '#F2603F', '#FFB938', '#F2603F', '#1D8A69', '#2F86E0'].map((color) => ({ v: 1, color })) },
    a: '{1}/{4}', o: [['{2}/{6}', 'prob'], ['{1}/{8}', 'prob'], ['{1}/{3}', 'prob']],
    h: ['Count the green sectors out of all 8.', 'Kira sektor hijau daripada kesemua 8.'],
    w: ['2 green out of 8: {2}/{8} = {1}/{4}.', '2 hijau daripada 8: {2}/{8} = {1}/{4}.'],
  }),
  q('F2-13-02', {
    sk: '13.1', p: ['A coin is tossed 50 times and lands heads 28 times. What is the experimental probability of heads?', 'Sekeping syiling dilambung 50 kali dan mendapat kepala 28 kali. Berapakah kebarangkalian eksperimen mendapat kepala?'],
    a: '{14}/{25}', o: [['{1}/{2}', 'prob'], ['{28}/{22}', 'prob'], ['{11}/{25}', 'compl']],
    h: ['Experimental probability = times it happened ÷ number of trials.', 'Kebarangkalian eksperimen = kekerapan berlaku ÷ bilangan cubaan.'],
    w: ['{28}/{50} = {14}/{25}. ({1}/{2} is the theoretical probability.)', '{28}/{50} = {14}/{25}. ({1}/{2} ialah kebarangkalian teori.)'],
  }),
  q('F2-13-03', {
    sk: '13.3', p: ['The probability that it rains tomorrow is 0.35. What is the probability that it does not rain?', 'Kebarangkalian hujan esok ialah 0.35. Berapakah kebarangkalian tidak hujan?'],
    a: '0.65', o: [['0.35', 'prob'], ['−0.35', 'prob'], ['0.75', 'fact']],
    h: ["P(A') = 1 − P(A).", "P(A') = 1 − P(A)."],
    w: ['1 − 0.35 = 0.65.', '1 − 0.35 = 0.65.'],
  }),
  q('F2-13-04', {
    sk: '13.4', p: ['A box has 4 red pens, 6 blue pens and some green pens. The probability of picking a green pen is {1}/{3}. How many green pens are there?', 'Sebuah kotak ada 4 batang pen merah, 6 batang pen biru dan beberapa batang pen hijau. Kebarangkalian memilih pen hijau ialah {1}/{3}. Berapa batang pen hijau?'],
    a: '5', o: [['3', 'prob'], ['15', 'prob'], ['10', 'prob']],
    h: ['Let the number of green pens be x. Then {x}/{10 + x} = {1}/{3}.', 'Katakan bilangan pen hijau x. Maka {x}/{10 + x} = {1}/{3}.'],
    w: ['3x = 10 + x, 2x = 10, x = 5. Check: {5}/{15} = {1}/{3}.', '3x = 10 + x, 2x = 10, x = 5. Semak: {5}/{15} = {1}/{3}.'],
  }),
  ...KBAT,
]

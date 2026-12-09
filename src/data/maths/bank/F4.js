import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/F4.js'

/* Tingkatan 4 · KSSM Matematik */
const para = {
  kind: 'plot', x: [-2, 4, 1], y: [-5, 5, 1],
  curves: [{ fn: '-x**2 + 2*x + 3', range: [-1.8, 3.8], color: 0, label: 'f(x) = −x² + 2x + 3', at: [2.2, 4.6], pos: 'e' }],
}
const dt = {
  kind: 'plot', x: [0, 3, 0.5], y: [0, 70, 10], xlabel: L('Time (h)', 'Masa (j)'), ylabel: L('Distance (km)', 'Jarak (km)'),
  lines: [{ pts: [[0, 0], [1, 60], [1.5, 60], [2.5, 0]], color: 1 }],
  points: [[0, 0], [1, 60], [1.5, 60], [2.5, 0]].map((at) => ({ at, color: 1 })),
}
const vt = {
  kind: 'plot', x: [0, 45, 5], y: [0, 25, 5], xlabel: L('Time (s)', 'Masa (s)'), ylabel: L('Speed (m/s)', 'Laju (m/s)'),
  regions: [{ poly: [[0, 0], [10, 20], [30, 20], [40, 0]], color: 1, alpha: 0.35 }],
  lines: [{ pts: [[0, 0], [10, 20], [30, 20], [40, 0]], color: 1 }],
}
const tree = {
  kind: 'tree', outcomes: L('Outcome', 'Kesudahan'), branches: [
    { l: L('R', 'M'), p: '{3}/{5}', children: [{ l: L('R', 'M'), p: '{2}/{4}', out: L('RR', 'MM') }, { l: L('Y', 'K'), p: '{2}/{4}', out: L('RY', 'MK') }] },
    { l: L('Y', 'K'), p: '{2}/{5}', children: [{ l: L('R', 'M'), p: '{3}/{4}', out: L('YR', 'KM') }, { l: L('Y', 'K'), p: '{1}/{4}', out: L('YY', 'KK') }] },
  ],
}
const roads = {
  kind: 'network', nodes: { A: [0, 0], B: [3, 1.8], C: [3, -1.8], D: [6.5, 1.8], E: [6.5, -1.8], F: [9.5, 0] },
  edges: [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'E', 9], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]],
}

export default [
  // ---- Bab 1 · Fungsi dan persamaan kuadratik dalam satu pemboleh ubah
  q('F4-1-01', {
    sk: '1.1', p: ['Find the axis of symmetry of the graph.', 'Cari paksi simetri graf itu.'],
    fig: para, a: 'x = 1', o: [['x = 4', 'graph'], ['x = 3', 'graph'], ['x = −1', 'graph']],
    h: ['It is the vertical line through the highest point.', 'Ia garis mencancang yang melalui titik tertinggi.'],
    w: ['The roots are −1 and 3; halfway between them is x = 1.', 'Punca ialah −1 dan 3; titik tengahnya ialah x = 1.'],
  }),
  q('F4-1-02', {
    sk: '1.1', p: ['What is the maximum value of f(x)?', 'Apakah nilai maksimum f(x)?'],
    fig: para, a: '4', o: [['1', 'graph'], ['3', 'graph'], ['5', 'scale']],
    h: ['Read the y-value of the turning point.', 'Baca nilai-y bagi titik pusingan.'],
    w: ['The turning point is (1, 4), so the maximum value is 4. (1 is where it happens; 3 is the y-intercept.)', 'Titik pusingan ialah (1, 4), jadi nilai maksimum ialah 4.'],
  }),
  q('F4-1-03', {
    sk: '1.1', p: ['Solve.', 'Selesaikan.'], m: 'x² − x − 12 = 0',
    a: ['x = 4 or x = −3', 'x = 4 atau x = −3'], o: [[['x = −4 or x = 3', 'x = −4 atau x = 3'], 'sign'], [['x = 12 or x = −1', 'x = 12 atau x = −1'], 'fact'], [['x = 6 or x = −2', 'x = 6 atau x = −2'], 'fact']],
    h: ['Two numbers that multiply to −12 and add to −1.', 'Dua nombor dengan hasil darab −12 dan hasil tambah −1.'],
    w: ['(x − 4)(x + 3) = 0, so x = 4 or x = −3.', '(x − 4)(x + 3) = 0, jadi x = 4 atau x = −3.'],
  }),
  q('F4-1-04', {
    sk: '1.1', p: ['The graph of f(x) = ax² + bx + c is ∩-shaped and cuts the y-axis at 2. Which is true?', 'Graf f(x) = ax² + bx + c berbentuk ∩ dan memotong paksi-y pada 2. Yang manakah benar?'],
    a: 'a < 0, c = 2', o: [['a > 0, c = 2', 'graph'], ['a < 0, c = −2', 'graph'], ['a > 0, b = 2', 'graph']],
    h: ['a decides which way it opens; c is the y-intercept.', 'a menentukan arah bukaan; c ialah pintasan-y.'],
    w: ['A ∩ shape (maximum point) means a < 0. f(0) = c = 2.', 'Bentuk ∩ (titik maksimum) bermaksud a < 0. f(0) = c = 2.'],
  }),
  q('F4-1-05', {
    sk: '1.1', p: ['The curve y = x² + k passes through (2, 7). Find k.', 'Lengkung y = x² + k melalui (2, 7). Cari k.'],
    a: '3', o: [['5', 'index'], ['11', 'sign'], ['−3', 'sign']],
    h: ['Substitute x = 2 and y = 7.', 'Gantikan x = 2 dan y = 7.'],
    w: ['7 = 4 + k, so k = 3.', '7 = 4 + k, jadi k = 3.'],
  }),

  // ---- Bab 2 · Asas nombor
  q('F4-2-01', {
    sk: '2.1', p: ['Convert 1011₂ to base 10.', 'Tukar 1011₂ kepada asas 10.'],
    a: '11', o: [['1011', 'base'], ['13', 'base'], ['3', 'base']],
    h: ['Place values in base 2: 8, 4, 2, 1.', 'Nilai tempat dalam asas 2: 8, 4, 2, 1.'],
    w: ['1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 11.', '1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 11.'],
  }),
  q('F4-2-02', {
    sk: '2.1', p: ['Convert 47₁₀ to base 5.', 'Tukar 47₁₀ kepada asas 5.'],
    a: '142₅', o: [['241₅', 'base'], ['92₅', 'base'], ['1422₅', 'base']],
    h: ['Divide by 5 repeatedly and read the remainders from the bottom up.', 'Bahagi dengan 5 berulang kali dan baca baki dari bawah ke atas.'],
    w: ['47 = 1 × 25 + 4 × 5 + 2, so 142₅. (Reading the remainders top-down gives 241₅.)', '47 = 1 × 25 + 4 × 5 + 2, jadi 142₅.'],
  }),
  q('F4-2-03', {
    sk: '2.1', p: ['Calculate.', 'Hitung.'], m: '101₂ + 111₂',
    a: '1100₂', o: [['212₂', 'base'], ['1010₂', 'base'], ['1110₂', 'base']],
    h: ['In base 2, 1 + 1 = 10₂: write 0, carry 1.', 'Dalam asas 2, 1 + 1 = 10₂: tulis 0, bawa 1.'],
    w: ['5 + 7 = 12 = 1100₂. (The digit 2 cannot appear in base 2.)', '5 + 7 = 12 = 1100₂. (Digit 2 tidak wujud dalam asas 2.)'],
  }),
  q('F4-2-04', {
    sk: '2.1', p: ['What is the value of the digit 3 in 2304₅, in base 10?', 'Apakah nilai digit 3 dalam 2304₅, dalam asas 10?'],
    a: '75', o: [['300', 'base'], ['15', 'base'], ['125', 'base']],
    h: ['The places in base 5 are 125, 25, 5, 1.', 'Tempat dalam asas 5 ialah 125, 25, 5, 1.'],
    w: ['3 is in the 5² = 25 place: 3 × 25 = 75.', '3 berada di tempat 5² = 25: 3 × 25 = 75.'],
  }),

  // ---- Bab 3 · Penaakulan logik
  q('F4-3-01', {
    sk: '3.1', p: ['Which of these is a statement?', 'Yang manakah pernyataan?'],
    a: ['15 is a multiple of 4.', '15 ialah gandaan 4.'], o: [[['Solve 2x = 6.', 'Selesaikan 2x = 6.'], 'logic'], [['Is 9 a square number?', 'Adakah 9 nombor kuasa dua?'], 'logic'], ['x + 3 = 5', 'logic']],
    h: ['A statement is either true or false — it does not have to be true.', 'Pernyataan sama ada benar atau palsu — ia tidak semestinya benar.'],
    w: ['“15 is a multiple of 4” is a false statement. A command, a question and an open sentence with an unknown are not statements.', '“15 ialah gandaan 4” ialah pernyataan palsu. Arahan, soalan dan ayat terbuka bukan pernyataan.'],
  }),
  q('F4-3-02', {
    sk: '3.1', p: ['What is the negation of “All squares are rectangles”?', 'Apakah penafian bagi “Semua segi empat sama ialah segi empat tepat”?'],
    a: ['Not all squares are rectangles.', 'Bukan semua segi empat sama ialah segi empat tepat.'], o: [[['All squares are not rectangles.', 'Semua segi empat sama bukan segi empat tepat.'], 'logic'], [['All rectangles are squares.', 'Semua segi empat tepat ialah segi empat sama.'], 'logic'], [['Some squares are rectangles.', 'Sebilangan segi empat sama ialah segi empat tepat.'], 'logic']],
    h: ['Put “not” in front of the whole statement.', 'Letakkan “bukan” di hadapan seluruh pernyataan.'],
    w: ['The negation of “All A are B” is “Not all A are B”. Here the original is true, so its negation is false.', 'Penafian “Semua A ialah B” ialah “Bukan semua A ialah B”.'],
  }),
  q('F4-3-03', {
    sk: '3.1', p: ['Write the converse of “If x = 3, then x² = 9” and state its truth value.', 'Tulis akas bagi “Jika x = 3, maka x² = 9” dan nyatakan nilai kebenarannya.'],
    a: ['If x² = 9, then x = 3. False.', 'Jika x² = 9, maka x = 3. Palsu.'], o: [[['If x² = 9, then x = 3. True.', 'Jika x² = 9, maka x = 3. Benar.'], 'logic'], [['If x ≠ 3, then x² ≠ 9. True.', 'Jika x ≠ 3, maka x² ≠ 9. Benar.'], 'logic'], [['If x² ≠ 9, then x ≠ 3. True.', 'Jika x² ≠ 9, maka x ≠ 3. Benar.'], 'logic']],
    h: ['The converse swaps the antecedent and the consequent.', 'Akas menukar antejadian dengan akibat.'],
    w: ['Converse: “If x² = 9, then x = 3.” False, because x could be −3.', 'Akas: “Jika x² = 9, maka x = 3.” Palsu, kerana x boleh jadi −3.'],
  }),
  q('F4-3-04', {
    sk: '3.2', p: ['Complete the argument. Premise 1: If a polygon is a hexagon, then it has 6 sides. Premise 2: ______. Conclusion: Polygon P has 6 sides.', 'Lengkapkan hujah. Premis 1: Jika sebuah poligon ialah heksagon, maka ia mempunyai 6 sisi. Premis 2: ______. Kesimpulan: Poligon P mempunyai 6 sisi.'],
    a: ['P is a hexagon.', 'P ialah heksagon.'], o: [[['P has 6 sides.', 'P mempunyai 6 sisi.'], 'logic'], [['P is not a hexagon.', 'P bukan heksagon.'], 'logic'], [['All polygons have 6 sides.', 'Semua poligon mempunyai 6 sisi.'], 'logic']],
    h: ['Form I: If p, then q. p is true. So q is true.', 'Bentuk I: Jika p, maka q. p benar. Maka q benar.'],
    w: ['Premise 2 must state p: “P is a hexagon.” Then the conclusion follows.', 'Premis 2 mesti menyatakan p: “P ialah heksagon.” Maka kesimpulan menyusul.'],
  }),
  q('F4-3-05', {
    sk: '3.2', p: ['1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², … so 1 + 3 + 5 + … + (2n − 1) = n². What kind of argument is this?', '1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², … maka 1 + 3 + 5 + … + (2n − 1) = n². Apakah jenis hujah ini?'],
    a: ['Inductive', 'Induktif'], o: [[['Deductive', 'Deduktif'], 'logic'], [['Not an argument', 'Bukan hujah'], 'logic'], [['A negation', 'Penafian'], 'logic']],
    h: ['Is it going from specific cases to a general rule, or the other way?', 'Adakah ia daripada kes khusus kepada peraturan umum, atau sebaliknya?'],
    w: ['Specific examples lead to a general conclusion: inductive.', 'Contoh khusus membawa kepada kesimpulan umum: induktif.'],
  }),

  // ---- Bab 4 · Operasi set
  q('F4-4-01', {
    sk: '4.1', p: ['Which set does the shaded region represent?', 'Set manakah diwakili oleh rantau berlorek?'],
    fig: { kind: 'venn', sets: [{ name: 'P' }, { name: 'Q' }], shade: ['AB'] },
    a: 'P ∩ Q', o: [['P ∪ Q', 'set'], ["P' ∩ Q", 'set'], ["(P ∩ Q)'", 'set']],
    h: ['Only the overlap is shaded.', 'Hanya kawasan bertindih dilorek.'],
    w: ['Elements in both P and Q: the intersection P ∩ Q.', 'Unsur dalam P dan Q: persilangan P ∩ Q.'],
  }),
  q('F4-4-02', {
    sk: '4.3', p: ['Which set does the shaded region represent?', 'Set manakah diwakili oleh rantau berlorek?'],
    fig: { kind: 'venn', sets: [{ name: 'P' }, { name: 'Q' }], shade: ['A'] },
    a: "P ∩ Q'", o: [['P', 'set'], ["P' ∩ Q", 'set'], ["(P ∪ Q)'", 'set']],
    h: ['The shaded part is in P but not in Q.', 'Bahagian berlorek dalam P tetapi bukan dalam Q.'],
    w: ["In P and in Q': P ∩ Q'. Just P would include the overlap.", "Dalam P dan dalam Q': P ∩ Q'. P sahaja termasuk kawasan bertindih."],
  }),
  q('F4-4-03', {
    sk: '4.3', p: ['Which set does the shaded region represent?', 'Set manakah diwakili oleh rantau berlorek?'],
    fig: { kind: 'venn', sets: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], shade: ['A', 'AB', 'B'] },
    a: "(A ∪ B) ∩ C'", o: [['A ∪ B', 'set'], ["A ∩ B ∩ C'", 'set'], ["(A ∪ B)'", 'set']],
    h: ['The shading covers A and B, but stops at C.', 'Lorekan meliputi A dan B, tetapi berhenti di C.'],
    w: ["Everything in A or B, except what is also in C: (A ∪ B) ∩ C'.", "Semua dalam A atau B, kecuali yang juga dalam C: (A ∪ B) ∩ C'."],
  }),
  q('F4-4-04', {
    sk: '4.3', p: ['Use the Venn diagram. Find n((A ∪ B)\').', 'Guna gambar rajah Venn. Cari n((A ∪ B)\').'],
    fig: { kind: 'venn', sets: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], items: { A: ['1', '4'], AB: ['2'], ABC: ['6'], B: ['3'], C: ['5', '7'], '': ['9'] } },
    a: '3', o: [['5', 'set'], ['1', 'set'], ['2', 'set']],
    h: ["(A ∪ B)' is everything outside both A and B — C-only elements count too.", "(A ∪ B)' ialah semua di luar A dan B — unsur C sahaja juga dikira."],
    w: ["(A ∪ B)' = {5, 7, 9}, so n = 3.", "(A ∪ B)' = {5, 7, 9}, jadi n = 3."],
  }),
  q('F4-4-05', {
    sk: '4.2', p: ['In a class of 40 pupils, 25 play football, 18 play badminton and 7 play neither. How many play both?', 'Dalam sebuah kelas 40 orang murid, 25 orang bermain bola sepak, 18 orang bermain badminton dan 7 orang tidak bermain kedua-duanya. Berapa orang bermain kedua-duanya?'],
    fig: { kind: 'venn', sets: [{ name: 'F' }, { name: 'B' }], items: { A: ['25 − x'], AB: ['x'], B: ['18 − x'], '': ['7'] } },
    a: '10', o: [['3', 'set'], ['8', 'set'], ['15', 'set']],
    h: ['Everyone is counted once: (25 − x) + x + (18 − x) + 7 = 40.', 'Setiap orang dikira sekali: (25 − x) + x + (18 − x) + 7 = 40.'],
    w: ['50 − x = 40, so x = 10.', '50 − x = 40, jadi x = 10.'],
  }),

  // ---- Bab 5 · Rangkaian dalam teori graf
  q('F4-5-01', {
    sk: '5.1', p: ['Find the sum of the degrees of all the vertices.', 'Cari hasil tambah darjah semua bucu.'],
    fig: { kind: 'network', nodes: { P: [0, 0], Q: [3, 1.5], R: [6, 0], S: [3, -2] }, edges: [['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'P'], ['Q', 'S'], ['P', 'Q']] },
    a: '12', o: [['6', 'network'], ['4', 'network'], ['10', 'network']],
    h: ['Sum of degrees = 2 × number of edges. Count both P–Q edges.', 'Hasil tambah darjah = 2 × bilangan tepi. Kira kedua-dua tepi P–Q.'],
    w: ['There are 6 edges, so the sum of degrees is 12. (P 3, Q 4, R 2, S 3.)', 'Terdapat 6 tepi, jadi hasil tambah darjah ialah 12. (P 3, Q 4, R 2, S 3.)'],
  }),
  q('F4-5-02', {
    sk: '5.1', p: ['The network shows roads between towns (in km). Find the shortest distance from A to F.', 'Rangkaian menunjukkan jalan antara pekan (dalam km). Cari jarak terpendek dari A ke F.'],
    fig: roads, a: '13 km', o: [['15 km', 'network'], ['14 km', 'network'], ['11 km', 'network']],
    h: ['The route with the fewest roads is not always the shortest.', 'Laluan dengan jalan paling sedikit tidak semestinya terpendek.'],
    w: ['A → C → B → D → E → F = 2 + 1 + 5 + 2 + 3 = 13 km. A → B → D → F is only 3 roads but 15 km.', 'A → C → B → D → E → F = 2 + 1 + 5 + 2 + 3 = 13 km. A → B → D → F hanya 3 jalan tetapi 15 km.'],
  }),
  q('F4-5-03', {
    sk: '5.1', p: ['A tree is a connected graph with no cycles. How many edges does a tree with 7 vertices have?', 'Pokok ialah graf terkait tanpa kitaran. Berapakah bilangan tepi pokok yang mempunyai 7 bucu?'],
    a: '6', o: [['7', 'network'], ['14', 'network'], ['21', 'network']],
    h: ['Try small trees: 2 vertices need 1 edge, 3 vertices need 2 edges…', 'Cuba pokok kecil: 2 bucu perlu 1 tepi, 3 bucu perlu 2 tepi…'],
    w: ['A tree with v vertices has v − 1 edges: 7 − 1 = 6.', 'Pokok dengan v bucu mempunyai v − 1 tepi: 7 − 1 = 6.'],
  }),

  // ---- Bab 6 · Ketaksamaan linear dalam dua pemboleh ubah
  q('F4-6-01', {
    sk: '6.1', p: ['Which inequality describes the shaded region?', 'Ketaksamaan manakah memerihalkan rantau berlorek?'],
    fig: { kind: 'plot', x: [-1, 5, 1], y: [-1, 5, 1], regions: [{ half: [[1, -1, 0, '<=']], color: 1, alpha: 0.4 }], lines: [{ abc: [1, -1, 0], color: 1, label: 'y = x', t: 0.92 }] },
    a: 'y ≥ x', o: [['y ≤ x', 'ineq'], ['y > x', 'ineq'], ['x ≥ y', 'ineq']],
    h: ['Test a point in the shaded region, such as (0, 3). Solid line means “or equal to”.', 'Uji satu titik dalam rantau berlorek, contohnya (0, 3). Garis padu bermaksud “atau sama dengan”.'],
    w: ['(0, 3): 3 ≥ 0 is true, and the line is solid: y ≥ x.', '(0, 3): 3 ≥ 0 benar, dan garisnya padu: y ≥ x.'],
  }),
  q('F4-6-02', {
    sk: '6.2', p: ['Which point lies in the shaded region?', 'Titik manakah terletak dalam rantau berlorek?'],
    fig: { kind: 'plot', x: [-1, 5, 1], y: [-1, 6, 1], regions: [{ poly: [[0, 0], [4, 4], [0, 4]], color: 3, alpha: 0.45 }], lines: [{ abc: [1, -1, 0], color: 1, label: 'y = x', t: 0.9 }, { abc: [0, 1, -4], color: 0, label: 'y = 4', at: [1.2, 4.1], pos: 'n' }] },
    a: '(1, 3)', o: [['(3, 1)', 'ineq'], ['(2, 5)', 'ineq'], ['(−1, 2)', 'ineq']],
    h: ['The region is y ≥ x, y ≤ 4 and x ≥ 0.', 'Rantau ialah y ≥ x, y ≤ 4 dan x ≥ 0.'],
    w: ['(1, 3): 3 ≥ 1, 3 ≤ 4, 1 ≥ 0 — all true. (3, 1) is below y = x; (2, 5) is above y = 4; (−1, 2) has x < 0.', '(1, 3): 3 ≥ 1, 3 ≤ 4, 1 ≥ 0 — semua benar.'],
  }),
  q('F4-6-03', {
    sk: '6.1', p: ['Which point satisfies 2x + y < 6?', 'Titik manakah memuaskan 2x + y < 6?'],
    a: '(1, 3)', o: [['(2, 2)', 'ineq'], ['(3, 1)', 'ineq'], ['(0, 7)', 'ineq']],
    h: ['Substitute each point. “<” does not include equal to.', 'Gantikan setiap titik. “<” tidak termasuk sama dengan.'],
    w: ['2(1) + 3 = 5 < 6 ✓. (2, 2) gives exactly 6, which is on the line, not below it.', '2(1) + 3 = 5 < 6 ✓. (2, 2) memberi tepat 6, iaitu pada garis.'],
  }),
  q('F4-6-04', {
    sk: '6.1', p: ['A van can carry at most 20 boxes. It carries x boxes of mangoes and y boxes of durians. Which inequality fits?', 'Sebuah van boleh membawa paling banyak 20 kotak. Ia membawa x kotak mangga dan y kotak durian. Ketaksamaan manakah sesuai?'],
    a: 'x + y ≤ 20', o: [['x + y ≥ 20', 'ineq'], ['x + y < 20', 'ineq'], ['xy ≤ 20', 'alg']],
    h: ['“At most 20” means 20 or fewer.', '“Paling banyak 20” bermaksud 20 atau kurang.'],
    w: ['Total boxes x + y can be 20 or less: x + y ≤ 20.', 'Jumlah kotak x + y boleh 20 atau kurang: x + y ≤ 20.'],
  }),

  // ---- Bab 7 · Graf gerakan
  q('F4-7-01', {
    sk: '7.1', p: ['The distance-time graph shows a car’s journey. How long was the car stationary?', 'Graf jarak-masa menunjukkan perjalanan sebuah kereta. Berapa lamakah kereta itu pegun?'],
    fig: dt, a: ['30 minutes', '30 minit'], o: [[['1 hour', '1 jam'], 'motion'], [['60 minutes', '60 minit'], 'motion'], [['1.5 hours', '1.5 jam'], 'motion']],
    h: ['Stationary means distance does not change: a horizontal line.', 'Pegun bermaksud jarak tidak berubah: garis mengufuk.'],
    w: ['From 1 h to 1.5 h the line is flat: 0.5 h = 30 minutes.', 'Dari 1 j hingga 1.5 j garis mendatar: 0.5 j = 30 minit.'],
  }),
  q('F4-7-02', {
    sk: '7.1', p: ['What is the car’s speed on the return journey?', 'Berapakah laju kereta dalam perjalanan pulang?'],
    fig: dt, a: '60 km/h', o: [['24 km/h', 'motion'], ['40 km/h', 'motion'], ['−60 km/h', 'sign']],
    h: ['Speed = distance ÷ time for the last section.', 'Laju = jarak ÷ masa bagi bahagian terakhir.'],
    w: ['60 km in 1 h (1.5 h → 2.5 h): 60 km/h. (The gradient is −60; speed is its size.)', '60 km dalam 1 j (1.5 j → 2.5 j): 60 km/j.'],
  }),
  q('F4-7-03', {
    sk: '7.2', p: ['The speed-time graph shows a train between two stations. Find the total distance travelled.', 'Graf laju-masa menunjukkan sebuah kereta api antara dua stesen. Cari jumlah jarak yang dilalui.'],
    fig: vt, a: '600 m', o: [['800 m', 'motion'], ['400 m', 'motion'], ['20 m', 'read']],
    h: ['Distance = area under a speed-time graph.', 'Jarak = luas di bawah graf laju-masa.'],
    w: ['Trapezium: ½ × (40 + 20) × 20 = 600 m.', 'Trapezium: ½ × (40 + 20) × 20 = 600 m.'],
  }),
  q('F4-7-04', {
    sk: '7.2', p: ['Find the acceleration in the first 10 seconds.', 'Cari pecutan dalam 10 saat pertama.'],
    fig: vt, a: '2 m/s²', o: [['0.5 m/s²', 'grad'], ['20 m/s²', 'read'], ['200 m/s²', 'motion']],
    h: ['Acceleration = gradient of a speed-time graph.', 'Pecutan = kecerunan graf laju-masa.'],
    w: ['{20 − 0}/{10 − 0} = 2 m/s².', '{20 − 0}/{10 − 0} = 2 m/s².'],
  }),

  // ---- Bab 8 · Sukatan serakan data tak terkumpul
  q('F4-8-01', {
    sk: '8.2', p: ['Find the interquartile range from the box plot.', 'Cari julat antara kuartil daripada plot kotak.'],
    fig: { kind: 'boxplot', from: 10, to: 50, step: 5, q: [14, 22, 30, 38, 47] },
    a: '16', o: [['33', 'disp'], ['30', 'disp'], ['8', 'disp']],
    h: ['IQR = Q3 − Q1: the two ends of the box.', 'JAK = Q3 − Q1: dua hujung kotak.'],
    w: ['38 − 22 = 16. (33 is the range; 30 is the median.)', '38 − 22 = 16. (33 ialah julat; 30 ialah median.)'],
  }),
  q('F4-8-02', {
    sk: '8.2', p: ['Find the variance of the data.', 'Cari varians bagi data itu.'], m: '2, 4, 6, 8',
    a: '5', o: [['20', 'disp'], ['2.24', 'disp'], ['6.67', 'disp']],
    h: ['σ² = {Σ(x − x̄)²}/{N}. The mean is 5.', 'σ² = {Σ(x − x̄)²}/{N}. Min ialah 5.'],
    w: ['(9 + 1 + 1 + 9) ÷ 4 = 5. (√5 ≈ 2.24 is the standard deviation.)', '(9 + 1 + 1 + 9) ÷ 4 = 5. (√5 ≈ 2.24 ialah sisihan piawai.)'],
  }),
  q('F4-8-03', {
    sk: '8.2', p: ['Two classes have the same mean mark. Class A has standard deviation 3.2 and class B has 7.5. Which is true?', 'Dua kelas mempunyai min markah yang sama. Kelas A mempunyai sisihan piawai 3.2 dan kelas B 7.5. Yang manakah benar?'],
    a: ['Class A’s marks are more consistent', 'Markah kelas A lebih konsisten'], o: [[['Class B’s marks are more consistent', 'Markah kelas B lebih konsisten'], 'disp'], [['Class B did better overall', 'Kelas B lebih baik secara keseluruhan'], 'disp'], [['Both are equally spread out', 'Kedua-duanya sama tersebar'], 'disp']],
    h: ['A smaller standard deviation means values sit closer to the mean.', 'Sisihan piawai lebih kecil bermaksud nilai lebih hampir dengan min.'],
    w: ['A’s marks are less spread out, so more consistent. Same mean means neither did better on average.', 'Markah A kurang tersebar, jadi lebih konsisten. Min sama bermaksud tiada kelas lebih baik secara purata.'],
  }),
  q('F4-8-04', {
    sk: '8.2', p: ['Find the range of the data.', 'Cari julat data itu.'], m: '12, 7, 15, 9, 20, 11',
    a: '13', o: [['8', 'disp'], ['20', 'disp'], ['9', 'disp']],
    h: ['Range = largest − smallest, not last − first.', 'Julat = terbesar − terkecil, bukan terakhir − pertama.'],
    w: ['20 − 7 = 13.', '20 − 7 = 13.'],
  }),

  // ---- Bab 9 · Kebarangkalian peristiwa bergabung
  q('F4-9-01', {
    sk: '9.2', p: ['A bag has 3 red (R) and 2 yellow (Y) marbles. Two are taken without replacement. Find the probability that both are red.', 'Sebuah beg ada 3 guli merah (M) dan 2 guli kuning (K). Dua biji diambil tanpa pengembalian. Cari kebarangkalian kedua-duanya merah.'],
    fig: tree, a: '{3}/{10}', o: [['{9}/{25}', 'prob'], ['{5}/{9}', 'prob'], ['{1}/{2}', 'prob']],
    h: ['Multiply along the branches.', 'Darab sepanjang cabang.'],
    w: ['{3}/{5} × {2}/{4} = {6}/{20} = {3}/{10}. ({9}/{25} would be with replacement.)', '{3}/{5} × {2}/{4} = {6}/{20} = {3}/{10}. ({9}/{25} jika dengan pengembalian.)'],
  }),
  q('F4-9-02', {
    sk: '9.3', p: ['Using the same tree diagram, find the probability that the two marbles are different colours.', 'Menggunakan gambar rajah pokok yang sama, cari kebarangkalian dua guli itu berlainan warna.'],
    fig: tree, a: '{3}/{5}', o: [['{3}/{10}', 'prob'], ['{12}/{25}', 'prob'], ['{2}/{5}', 'compl']],
    h: ['Two outcomes give different colours. Add them.', 'Dua kesudahan memberi warna berlainan. Tambahkan.'],
    w: ['{3}/{5} × {2}/{4} + {2}/{5} × {3}/{4} = {6}/{20} + {6}/{20} = {3}/{5}.', '{3}/{5} × {2}/{4} + {2}/{5} × {3}/{4} = {6}/{20} + {6}/{20} = {3}/{5}.'],
  }),
  q('F4-9-03', {
    sk: '9.2', p: ['A and B are independent events with P(A) = 0.3 and P(B) = 0.5. Find P(A ∩ B).', 'A dan B ialah peristiwa tak bersandar dengan P(A) = 0.3 dan P(B) = 0.5. Cari P(A ∩ B).'],
    a: '0.15', o: [['0.8', 'prob'], ['0.2', 'prob'], ['0.35', 'prob']],
    h: ['For independent events, multiply.', 'Bagi peristiwa tak bersandar, darab.'],
    w: ['0.3 × 0.5 = 0.15.', '0.3 × 0.5 = 0.15.'],
  }),
  q('F4-9-04', {
    sk: '9.3', p: ['A fair dice is rolled once. Find the probability of an even number or a 5.', 'Sebiji dadu adil dilambung sekali. Cari kebarangkalian mendapat nombor genap atau 5.'],
    a: '{2}/{3}', o: [['{1}/{12}', 'prob'], ['{1}/{2}', 'read'], ['{5}/{6}', 'prob']],
    h: ['These events cannot happen together, so add.', 'Peristiwa ini tidak boleh berlaku serentak, jadi tambah.'],
    w: ['{3}/{6} + {1}/{6} = {4}/{6} = {2}/{3}.', '{3}/{6} + {1}/{6} = {4}/{6} = {2}/{3}.'],
  }),

  // ---- Bab 10 · Matematik pengguna: pengurusan kewangan
  q('F4-10-01', {
    sk: '10.1', p: ['Which financial goal is SMART (specific, measurable, attainable, realistic, time-bound)?', 'Matlamat kewangan manakah SMART (spesifik, boleh diukur, boleh dicapai, realistik, tempoh masa)?'],
    a: ['Save RM100 a month for 12 months to buy a RM1200 laptop', 'Simpan RM100 sebulan selama 12 bulan untuk membeli komputer riba RM1200'], o: [[['Save as much as possible', 'Simpan sebanyak mungkin'], 'money'], [['Become rich one day', 'Menjadi kaya suatu hari nanti'], 'money'], [['Save RM5000 next month from a RM800 allowance', 'Simpan RM5000 bulan depan daripada elaun RM800'], 'money']],
    h: ['A SMART goal has an amount, a time and a realistic plan.', 'Matlamat SMART ada jumlah, tempoh dan rancangan yang realistik.'],
    w: ['Only the laptop goal is specific, measurable, attainable and time-bound. RM5000 from RM800 is not realistic.', 'Hanya matlamat komputer riba yang spesifik, boleh diukur, boleh dicapai dan bertempoh.'],
  }),
  q('F4-10-02', {
    sk: '10.1', p: ['Encik Faizal earns RM4200 a month. The pie chart shows his budget. How much does he put into savings and his emergency fund altogether?', 'Encik Faizal berpendapatan RM4200 sebulan. Carta pai menunjukkan bajetnya. Berapakah jumlah untuk simpanan dan dana kecemasan?'],
    fig: { kind: 'pie', show: 'pct', start: 324, cx: -2.2, parts: [{ v: 45, label: L('Fixed\nexpenses', 'Perbelanjaan\ntetap') }, { v: 35, label: L('Variable\nexpenses', 'Perbelanjaan\ntidak tetap') }, { v: 10, label: L('Savings', 'Simpanan') }, { v: 10, label: L('Emergency fund', 'Dana kecemasan') }] },
    a: 'RM840', o: [['RM420', 'pct'], ['RM20', 'pct'], ['RM1470', 'data']],
    h: ['10% + 10% = 20% of RM4200.', '10% + 10% = 20% daripada RM4200.'],
    w: ['20% × RM4200 = RM840.', '20% × RM4200 = RM840.'],
  }),
  q('F4-10-03', {
    sk: '10.1', p: ['Which is a fixed expense?', 'Yang manakah perbelanjaan tetap?'],
    a: ['Monthly car loan instalment', 'Ansuran bulanan pinjaman kereta'], o: [[['Groceries', 'Barang dapur'], 'money'], [['Electricity bill', 'Bil elektrik'], 'money'], [['Eating out', 'Makan di luar'], 'money']],
    h: ['A fixed expense is the same amount every month.', 'Perbelanjaan tetap sama banyak setiap bulan.'],
    w: ['A loan instalment does not change. Groceries, electricity and eating out vary month to month.', 'Ansuran pinjaman tidak berubah. Barang dapur, elektrik dan makan di luar berubah setiap bulan.'],
  }),
  q('F4-10-04', {
    sk: '10.1', p: ['Monthly income RM3500, fixed expenses RM1800, variable expenses RM1200. What is the monthly cash flow?', 'Pendapatan bulanan RM3500, perbelanjaan tetap RM1800, perbelanjaan tidak tetap RM1200. Berapakah aliran tunai bulanan?'],
    a: ['RM500 surplus', 'Lebihan RM500'], o: [[['RM500 deficit', 'Kurangan RM500'], 'sign'], [['RM1700 surplus', 'Lebihan RM1700'], 'read'], [['RM2300 surplus', 'Lebihan RM2300'], 'read']],
    h: ['Cash flow = income − all expenses.', 'Aliran tunai = pendapatan − semua perbelanjaan.'],
    w: ['3500 − 1800 − 1200 = RM500, a positive (surplus) cash flow.', '3500 − 1800 − 1200 = RM500, aliran tunai positif (lebihan).'],
  }),
  ...KBAT,
]

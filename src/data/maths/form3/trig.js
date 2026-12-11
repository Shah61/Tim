import { L } from '../../dsl.js'
import { step, table, poolsFor } from './shared.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 3 · BAB 5: TRIGONOMETRIC RATIOS (NISBAH TRIGONOMETRI)
   Subtopic 5.1: Sine, Cosine and Tangent of Acute Angles in Right-angled Triangles
   - Objective Set 1: m3c5_1 – m3c5_14 (14 questions, 11 diagrams/tables)
   - Subtopic 5.1 Practice: m3c5_15 – m3c5_29 (15 questions, 10 diagrams/tables)
   Every question has **bold** keywords, `guide`, `rule`, and animated `work` (jalan kerja).
   ================================================================ */

const tri = (cfg) => ({ kind: 'trig', ...cfg })

// Smooth 0°–90° sine & cosine graph for teaching how trig values change with angle θ
const trigGraph = (marks) => ({
  kind: 'cartesian',
  w: 310, h: 210,
  x: { min: 0, max: 90, ticks: [30, 45, 60, 90], label: 'θ°' },
  y: { min: 0, max: 1.15, ticks: [0.5, 1], label: 'y' },
  curves: [
    { pts: [0, 15, 30, 45, 60, 75, 90].map((d) => [d, Math.round(Math.sin(d * Math.PI / 180) * 100) / 100]), color: '#14966A', label: 'sin θ', at: [74, 1.06] },
    { pts: [0, 15, 30, 45, 60, 75, 90].map((d) => [d, Math.round(Math.cos(d * Math.PI / 180) * 100) / 100]), color: '#2364AA', label: 'cos θ', at: [76, 0.42] },
  ],
  marks,
})

const OBJECTIVE = [
  // 1. Identify Opposite, Adjacent, Hypotenuse relative to angle at top
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'x', at: 'top', opp: 'QR', adj: 'PQ', hyp: 'PR', highlight: ['opp'], ratio: L('Opposite to x = QR', 'Sisi bertentangan x = QR') }),
    prompt: [
      'In the right-angled triangle PQR in **Diagram 1**, identify the **opposite side** with respect to angle **`x`**.',
      'Dalam segi tiga bersudut tegak PQR pada **Rajah 1**, kenal pasti **sisi bertentangan** bagi sudut **`x`**.',
    ],
    options: ['QR', 'PQ', 'PR', 'PQ + QR'],
    hints: [
      ['The opposite side is directly across from the given angle `x` — it does not touch vertex P.', 'Sisi bertentangan berada tepat di hadapan sudut `x` — ia tidak menyentuh bucu P.'],
      ['PR is the hypotenuse (opposite 90°). Between PQ and QR, which side is across from P?', 'PR ialah hipotenus (bertentangan 90°). Antara PQ dan QR, sisi manakah di hadapan P?'],
    ],
    guide: [
      'Stand at angle x (vertex P) and look straight across the triangle. The side facing you is QR.',
      'Berdiri di sudut x (bucu P) dan pandang lurus merentasi segi tiga. Sisi yang menghadap anda ialah QR.',
    ],
    rule: ['Opposite side = side facing the given acute angle', 'Sisi bertentangan = sisi yang menghadap sudut tirus'],
    work: [
      step('Locate angle x at vertex P', 'Kenal pasti sudut x di bucu P', ['Adjacent = PQ, Hypotenuse = PR', 'Bersebelahan = PQ, Hipotenus = PR']),
      step('Read the side directly across from P', 'Baca sisi tepat di hadapan P', ['Opposite = QR', 'Bertentangan = QR']),
    ],
    why: [
      '**QR** faces angle `x` directly, so QR is the opposite side. PQ is the adjacent side and PR is the hypotenuse.',
      '**QR** menghadap sudut `x` secara terus, maka QR ialah sisi bertentangan. PQ ialah sisi bersebelahan dan PR ialah hipotenus.',
    ],
  },

  // 2. Find sin θ (3-4-5 triangle)
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['A', 'B', 'C'], angle: 'θ', opp: '3 cm', adj: '4 cm', hyp: '5 cm', highlight: ['opp', 'hyp'], ratio: 'sin θ = O / H = 3 / 5' }),
    prompt: [
      'In **Diagram 1**, ABC is a right-angled triangle. Find the value of **`sin θ`**.',
      'Dalam **Rajah 1**, ABC ialah segi tiga bersudut tegak. Cari nilai **`sin θ`**.',
    ],
    options: ['{3}/{5}', '{4}/{5}', '{3}/{4}', '{5}/{3}'],
    hints: [
      ['Remember SOH: `sin θ = Opposite / Hypotenuse`.', 'Ingat SOH: `sin θ = Sisi bertentangan / Hipotenus`.'],
      ['Opposite to `θ` is `3 cm` and the hypotenuse is `5 cm`.', 'Sisi bertentangan `θ` ialah `3 cm` dan hipotenus ialah `5 cm`.'],
    ],
    guide: [
      'Keyword is sin θ. Use SOH: divide the side opposite θ (3 cm) by the hypotenuse (5 cm).',
      'Kata kuncinya ialah sin θ. Guna SOH: bahagi sisi bertentangan θ (3 cm) dengan hipotenus (5 cm).',
    ],
    rule: ['sin θ = {Opposite}/{Hypotenuse}', 'sin θ = {Sisi bertentangan}/{Hipotenus}'],
    work: [
      step('Identify Opposite and Hypotenuse', 'Kenal pasti Bertentangan dan Hipotenus', ['O = 3 cm,  H = 5 cm', 'T = 3 cm,  H = 5 cm']),
      step('Substitute into sin θ = O / H', 'Gantikan ke dalam sin θ = T / H', 'sin θ = {3}/{5}'),
    ],
    why: [
      '`sin θ = {3}/{5}`. `{4}/{5}` is `cos θ`, `{3}/{4}` is `tan θ`, and `{5}/{3}` is upside down (sine of an acute angle is always less than 1).',
      '`sin θ = {3}/{5}`. `{4}/{5}` ialah `cos θ`, `{3}/{4}` ialah `tan θ`, dan `{5}/{3}` terbalik (sinus sudut tirus sentiasa kurang daripada 1).',
    ],
  },

  // 3. Find cos θ (5-12-13 triangle)
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: '5 cm', adj: '12 cm', hyp: '13 cm', highlight: ['adj', 'hyp'], ratio: 'cos θ = A / H = 12 / 13' }),
    prompt: [
      '**Diagram 1** shows a right-angled triangle PQR. State the value of **`cos θ`**.',
      '**Rajah 1** menunjukkan segi tiga bersudut tegak PQR. Nyatakan nilai **`cos θ`**.',
    ],
    options: ['{12}/{13}', '{5}/{13}', '{5}/{12}', '{13}/{12}'],
    hints: [
      ['Remember CAH: `cos θ = Adjacent / Hypotenuse`.', 'Ingat CAH: `cos θ = Sisi bersebelahan / Hipotenus`.'],
      ['Adjacent to `θ` is `12 cm` and hypotenuse is `13 cm`.', 'Sisi bersebelahan `θ` ialah `12 cm` dan hipotenus ialah `13 cm`.'],
    ],
    guide: [
      'Keyword is cos θ. Use CAH: divide the adjacent side next to θ (12 cm) by the hypotenuse (13 cm).',
      'Kata kuncinya ialah cos θ. Guna CAH: bahagi sisi bersebelahan θ (12 cm) dengan hipotenus (13 cm).',
    ],
    rule: ['cos θ = {Adjacent}/{Hypotenuse}', 'kos θ = {Sisi bersebelahan}/{Hipotenus}'],
    work: [
      step('Identify Adjacent and Hypotenuse', 'Kenal pasti Bersebelahan dan Hipotenus', ['A = 12 cm,  H = 13 cm', 'S = 12 cm,  H = 13 cm']),
      step('Substitute into cos θ = A / H', 'Gantikan ke dalam kos θ = S / H', 'cos θ = {12}/{13}'),
    ],
    why: [
      '`cos θ = {12}/{13}`. `{5}/{13}` is `sin θ` and `{5}/{12}` is `tan θ`.',
      '`kos θ = {12}/{13}`. `{5}/{13}` ialah `sin θ` dan `{5}/{12}` ialah `tan θ`.',
    ],
  },

  // 4. Find tan θ (angle at top!)
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['K', 'L', 'M'], angle: 'y', at: 'top', opp: '8 cm', adj: '6 cm', hyp: '10 cm', highlight: ['opp', 'adj'], ratio: 'tan y = O / A = 8 / 6 = 4 / 3' }),
    prompt: [
      'In **Diagram 1**, find the value of **`tan y`** in its simplest form.',
      'Dalam **Rajah 1**, cari nilai **`tan y`** dalam bentuk termudah.',
    ],
    options: ['{4}/{3}', '{3}/{4}', '{4}/{5}', '{3}/{5}'],
    hints: [
      ['Angle `y` is at the top corner K, so the opposite side is the base LM (`8 cm`).', 'Sudut `y` berada di bucu atas K, maka sisi bertentangan ialah tapak LM (`8 cm`).'],
      ['`tan y = Opposite / Adjacent = {8}/{6}`. Simplify the fraction.', '`tan y = Bertentangan / Bersebelahan = {8}/{6}`. Permudahkan pecahan.'],
    ],
    guide: [
      'Watch where angle y sits (top corner K): Opposite is 8 cm and Adjacent is 6 cm. Use TOA and simplify 8/6.',
      'Perhatikan kedudukan sudut y (bucu atas K): Bertentangan ialah 8 cm dan Bersebelahan ialah 6 cm. Guna TOA dan permudahkan 8/6.',
    ],
    rule: ['tan y = {Opposite}/{Adjacent}', 'tan y = {Sisi bertentangan}/{Sisi bersebelahan}'],
    work: [
      step('Read O and A for angle y', 'Baca T dan S bagi sudut y', ['O = 8 cm,  A = 6 cm', 'T = 8 cm,  S = 6 cm']),
      step('Write tan y = O / A', 'Tulis tan y = T / S', 'tan y = {8}/{6}'),
      step('Simplify by dividing by 2', 'Permudahkan dengan membahagi 2', 'tan y = {4}/{3}'),
    ],
    why: [
      '`tan y = {8}/{6} = {4}/{3}`. `{3}/{4}` swapped opposite and adjacent because angle `y` is at the top.',
      '`tan y = {8}/{6} = {4}/{3}`. `{3}/{4}` menukar sisi bertentangan dan bersebelahan kerana sudut `y` berada di atas.',
    ],
  },

  // 5. Pythagoras + sin θ
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['A', 'B', 'C'], angle: 'θ', opp: '9 cm', adj: '12 cm', hyp: 'AC = ?', highlight: ['opp', 'hyp'], ratio: 'AC = 15 cm → sin θ = 3 / 5' }),
    prompt: [
      'In **Diagram 1**, AB = **9 cm** and BC = **12 cm**. Calculate the value of **`sin θ`**.',
      'Dalam **Rajah 1**, AB = **9 cm** dan BC = **12 cm**. Hitung nilai **`sin θ`**.',
    ],
    options: ['{3}/{5}', '{4}/{5}', '{3}/{4}', '{9}/{12}'],
    hints: [
      ['Find the hypotenuse AC first using Pythagoras’ theorem: `AC = √(9² + 12²)`.', 'Cari hipotenus AC dahulu menggunakan teorem Pythagoras: `AC = √(9² + 12²)`.'],
      ['`AC = 15 cm`, so `sin θ = {9}/{15}`. Simplify!', '`AC = 15 cm`, maka `sin θ = {9}/{15}`. Permudahkan!'],
    ],
    guide: [
      'To find sin θ we need the hypotenuse AC. Use Pythagoras’ theorem on 9 and 12 first, then divide O by H.',
      'Untuk mencari sin θ kita perlukan hipotenus AC. Guna teorem Pythagoras bagi 9 dan 12 dahulu, kemudian bahagi T dengan H.',
    ],
    rule: ['c = √(a² + b²),  sin θ = {O}/{H}', 'c = √(a² + b²),  sin θ = {T}/{H}'],
    work: [
      step('Find hypotenuse AC', 'Cari hipotenus AC', 'AC = √(9² + 12²) = √(225) = 15 cm'),
      step('Substitute into sin θ = O / H', 'Gantikan ke dalam sin θ = T / H', 'sin θ = {9}/{15}'),
      step('Simplify', 'Permudahkan', 'sin θ = {3}/{5}'),
    ],
    why: [
      '`AC = 15 cm`, so `sin θ = {9}/{15} = {3}/{5}`. `{3}/{4}` is `tan θ` (`9/12`), not `sin θ`.',
      '`AC = 15 cm`, maka `sin θ = {9}/{15} = {3}/{5}`. `{3}/{4}` ialah `tan θ` (`9/12`), bukan `sin θ`.',
    ],
  },

  // 6. Find missing side given cos θ
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: 'PQ', adj: 'x cm', hyp: '20 cm', highlight: ['adj', 'hyp'], ratio: 'cos θ = x / 20 = 3 / 5' }),
    prompt: [
      'In **Diagram 1**, given **`cos θ = {3}/{5}`** and PR = **20 cm**, find the length of QR (`x`).',
      'Dalam **Rajah 1**, diberi **`kos θ = {3}/{5}`** dan PR = **20 cm**, cari panjang QR (`x`).',
    ],
    options: ['12 cm', '16 cm', '15 cm', '33.3 cm'],
    hints: [
      ['Write `cos θ = {x}/{20}` and equate it to `{3}/{5}`.', 'Tulis `kos θ = {x}/{20}` dan samakan dengan `{3}/{5}`.'],
      ['Multiply both sides by 20: `x = {3}/{5} × 20`.', 'Darab kedua-dua belah dengan 20: `x = {3}/{5} × 20`.'],
    ],
    guide: [
      'cos θ connects Adjacent (x) and Hypotenuse (20). Set x / 20 equal to 3 / 5 and solve for x.',
      'kos θ menghubungkan Bersebelahan (x) dan Hipotenus (20). Samakan x / 20 dengan 3 / 5 dan selesaikan x.',
    ],
    rule: ['cos θ = {Adjacent}/{Hypotenuse}', 'kos θ = {Sisi bersebelahan}/{Hipotenus}'],
    work: [
      step('Set up the equation', 'Bentuk persamaan', '{x}/{20} = {3}/{5}'),
      step('Multiply both sides by 20', 'Darab kedua-dua belah dengan 20', 'x = {3}/{5} × 20'),
      step('Calculate', 'Hitung', 'x = 12 cm'),
    ],
    why: [
      '`x = {3}/{5} × 20 = 12 cm`. `16 cm` is the opposite side PQ, not the adjacent side QR.',
      '`x = {3}/{5} × 20 = 12 cm`. `16 cm` ialah sisi bertentangan PQ, bukan sisi bersebelahan QR.',
    ],
  },

  // 7. Combined right-angled triangle with midpoint S
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: '8 cm', hyp: 'PR', split: { label: 'S', left: '6 cm', right: '9 cm', inner: '10 cm' }, highlight: ['opp', 'adj'], ratio: 'QR = 6 + 9 = 15 → tan θ = 8 / 15' }),
    prompt: [
      'In **Diagram 1**, QSR is a straight line with **QS = 6 cm**, **SR = 9 cm**, and **PQ = 8 cm**. Find **`tan θ`**.',
      'Dalam **Rajah 1**, QSR ialah garis lurus dengan **QS = 6 cm**, **SR = 9 cm**, dan **PQ = 8 cm**. Cari **`tan θ`**.',
    ],
    options: ['{8}/{15}', '{8}/{9}', '{4}/{3}', '{15}/{8}'],
    hints: [
      ['Angle `θ` belongs to the large right-angled triangle PQR (not PSR).', 'Sudut `θ` berada dalam segi tiga bersudut tegak besar PQR (bukan PSR).'],
      ['The full adjacent side is `QR = 6 + 9 = 15 cm`, and opposite is `PQ = 8 cm`.', 'Sisi bersebelahan penuh ialah `QR = 6 + 9 = 15 cm`, dan bertentangan ialah `PQ = 8 cm`.'],
    ],
    guide: [
      'Only △PQR has a right angle! Add QS + SR = 6 + 9 = 15 cm to get the adjacent side QR, then compute tan θ = PQ / QR.',
      'Hanya △PQR mempunyai sudut tegak! Tambah QS + SR = 6 + 9 = 15 cm untuk sisi bersebelahan QR, kemudian hitung tan θ = PQ / QR.',
    ],
    rule: ['tan θ = {PQ}/{QR}', 'tan θ = {PQ}/{QR}'],
    work: [
      step('Find full base QR', 'Cari tapak penuh QR', 'QR = 6 + 9 = 15 cm'),
      step('Use TOA in right-angled △PQR', 'Guna TOA dalam △PQR bersudut tegak', 'tan θ = {8}/{15}'),
    ],
    why: [
      '`tan θ = {8}/{15}`. `{8}/{9}` mistakenly used only SR (△PSR is not right-angled!), and `{4}/{3}` used QS instead of QR.',
      '`tan θ = {8}/{15}`. `{8}/{9}` tersilap menggunakan SR sahaja (△PSR bukan bersudut tegak!), dan `{4}/{3}` menggunakan QS dan bukan QR.',
    ],
  },

  // 8. Animated Graph: Effect of changing angle θ from 0° to 90°
  {
    sp: 1, tag: 'refresh',
    figure: trigGraph([{ x: 45, y: 0.71, label: '45°', dx: 6, dy: -8 }]),
    prompt: [
      '**Diagram 1** shows the graphs of **`sin θ`** and **`cos θ`** for `0° ≤ θ ≤ 90°`. As angle **`θ` increases** from `0°` to `90°`, what happens to **`cos θ`**?',
      '**Rajah 1** menunjukkan graf **`sin θ`** dan **`kos θ`** bagi `0° ≤ θ ≤ 90°`. Apabila sudut **`θ` bertambah** dari `0°` ke `90°`, apakah yang berlaku kepada **`kos θ`**?',
    ],
    options: [
      ['cos θ decreases from 1 to 0', 'kos θ berkurang daripada 1 kepada 0'],
      ['cos θ increases from 0 to 1', 'kos θ bertambah daripada 0 kepada 1'],
      ['cos θ stays constant at 0.5', 'kos θ kekal malar pada 0.5'],
      ['cos θ increases from 0 to infinity', 'kos θ bertambah daripada 0 kepada infiniti'],
    ],
    hints: [
      ['Follow the blue `cos θ` curve from left (`0°`) to right (`90°`).', 'Ikuti lengkung biru `kos θ` dari kiri (`0°`) ke kanan (`90°`).'],
      ['At `0°`, `cos 0° = 1`; at `90°`, `cos 90° = 0`.', 'Pada `0°`, `kos 0° = 1`; pada `90°`, `kos 90° = 0`.'],
    ],
    guide: [
      'Watch the blue curve cos θ on the graph: it starts high at 1 (when θ = 0°) and falls smoothly down to 0 (at θ = 90°).',
      'Perhatikan lengkung biru kos θ pada graf: ia bermula tinggi pada 1 (apabila θ = 0°) dan menurun ke 0 (pada θ = 90°).',
    ],
    rule: ['0° → 90°: sin θ ↑ (0→1),  cos θ ↓ (1→0),  tan θ ↑ (0→∞)', '0° → 90°: sin θ ↑ (0→1),  kos θ ↓ (1→0),  tan θ ↑ (0→∞)'],
    work: [
      step('Read cos θ at θ = 0°', 'Baca kos θ pada θ = 0°', 'cos 0° = 1'),
      step('Read cos θ at θ = 90°', 'Baca kos θ pada θ = 90°', 'cos 90° = 0'),
      step('State the trend', 'Nyatakan corak', ['Decreases from 1 to 0', 'Berkurang daripada 1 kepada 0']),
    ],
    why: [
      'As `θ` increases from `0°` to `90°`, **`cos θ` decreases from 1 to 0**. `sin θ` increases from 0 to 1, and `tan θ` increases towards infinity.',
      'Apabila `θ` bertambah dari `0°` ke `90°`, **`kos θ` berkurang daripada 1 kepada 0**. `sin θ` bertambah dari 0 ke 1, dan `tan θ` bertambah menuju infiniti.',
    ],
  },

  // 9. Special angles: 2 sin 30° + cos 60°
  {
    sp: 1, tag: 'advance',
    prompt: [
      'Without using a calculator, find the exact value of **`2 sin 30° + cos 60°`**.',
      'Tanpa menggunakan kalkulator, cari nilai tepat bagi **`2 sin 30° + kos 60°`**.',
    ],
    options: ['{3}/{2}', '1', '2', '{1}/{2}'],
    hints: [
      ['Recall the special-angle values: `sin 30° = {1}/{2}` and `cos 60° = {1}/{2}`.', 'Ingat nilai sudut khas: `sin 30° = {1}/{2}` dan `kos 60° = {1}/{2}`.'],
      ['Compute `2({1}/{2}) + {1}/{2}`.', 'Hitung `2({1}/{2}) + {1}/{2}`.'],
    ],
    guide: [
      'Replace the special angles with their exact fractions: sin 30° = 1/2 and cos 60° = 1/2, then simplify.',
      'Gantikan sudut khas dengan pecahan tepatnya: sin 30° = 1/2 dan kos 60° = 1/2, kemudian permudahkan.',
    ],
    rule: ['sin 30° = {1}/{2},  cos 60° = {1}/{2}', 'sin 30° = {1}/{2},  kos 60° = {1}/{2}'],
    work: [
      step('Substitute special values', 'Gantikan nilai sudut khas', '2({1}/{2}) + {1}/{2}'),
      step('Multiply first', 'Darab dahulu', '1 + {1}/{2}'),
      step('Add fractions', 'Tambah pecahan', '{3}/{2}'),
    ],
    why: [
      '`2({1}/{2}) + {1}/{2} = 1 + {1}/{2} = {3}/{2}`. `1` forgot the coefficient 2 in front of `sin 30°`.',
      '`2({1}/{2}) + {1}/{2} = 1 + {1}/{2} = {3}/{2}`. `1` terlupa pekali 2 di hadapan `sin 30°`.',
    ],
  },

  // 10. Special angles with surds: 2 sin 60° × tan 30°
  {
    sp: 1, tag: 'advance',
    figure: table(
      [['Angle θ', 'Sudut θ'], '30°', '45°', '60°'],
      ['sin θ', '{1}/{2}', '{1}/{√(2)}', '{√(3)}/{2}'],
      ['cos θ', '{√(3)}/{2}', '{1}/{√(2)}', '{1}/{2}'],
      ['tan θ', '{1}/{√(3)}', '1', '√(3)'],
    ),
    prompt: [
      'Using **Table 1**, calculate the exact value of **`2 sin 60° × tan 30°`**.',
      'Menggunakan **Jadual 1**, hitung nilai tepat bagi **`2 sin 60° × tan 30°`**.',
    ],
    options: ['1', '√(3)', '3', '{1}/{2}'],
    hints: [
      ['Read from the table: `sin 60° = {√(3)}/{2}` and `tan 30° = {1}/{√(3)}`.', 'Baca daripada jadual: `sin 60° = {√(3)}/{2}` dan `tan 30° = {1}/{√(3)}`.'],
      ['Both the 2s and the `√(3)`s cancel out!', 'Kedua-dua nombor 2 dan `√(3)` saling membatalkan!'],
    ],
    guide: [
      'Read sin 60° = √3/2 and tan 30° = 1/√3 from Table 1. Multiply 2 × (√3/2) × (1/√3) and cancel.',
      'Baca sin 60° = √3/2 dan tan 30° = 1/√3 daripada Jadual 1. Darab 2 × (√3/2) × (1/√3) dan mansuhkan.',
    ],
    rule: ['sin 60° = {√(3)}/{2},  tan 30° = {1}/{√(3)}', 'sin 60° = {√(3)}/{2},  tan 30° = {1}/{√(3)}'],
    work: [
      step('Substitute exact values', 'Gantikan nilai tepat', '2 × {√(3)}/{2} × {1}/{√(3)}'),
      step('Cancel 2 and √(3)', 'Mansuhkan 2 dan √(3)', '√(3) × {1}/{√(3)} = 1'),
    ],
    why: [
      '`2 × {√(3)}/{2} × {1}/{√(3)} = 1`. `3` used `tan 60° = √(3)` instead of `tan 30°`.',
      '`2 × {√(3)}/{2} × {1}/{√(3)} = 1`. `3` menggunakan `tan 60° = √(3)` dan bukannya `tan 30°`.',
    ],
  },

  // 11. Convert decimal degrees to degrees and minutes
  {
    sp: 1, tag: 'refresh',
    prompt: [
      'Convert **`32.4°`** into **degrees and minutes**.',
      'Tukarkan **`32.4°`** kepada **darjah dan minit**.',
    ],
    options: ['32° 24′', '32° 40′', '32° 4′', '32° 15′'],
    hints: [
      ['Keep the whole degrees (`32°`), and convert only the decimal part `0.4°`.', 'Kekalkan darjah bulat (`32°`), dan tukarkan bahagian perpuluhan `0.4°` sahaja.'],
      ['Remember `1° = 60′`, so multiply `0.4 × 60`.', 'Ingat `1° = 60′`, maka darab `0.4 × 60`.'],
    ],
    guide: [
      '1 degree equals 60 minutes (not 100!). Multiply the decimal part 0.4 by 60 to get the minutes.',
      '1 darjah bersamaan 60 minit (bukan 100!). Darab bahagian perpuluhan 0.4 dengan 60 untuk mendapat minit.',
    ],
    rule: ['1° = 60′', '1° = 60′'],
    work: [
      step('Split whole degrees and decimal', 'Asingkan darjah bulat dan perpuluhan', '32.4° = 32° + 0.4°'),
      step('Multiply decimal by 60′', 'Darab perpuluhan dengan 60′', '0.4 × 60′ = 24′'),
      step('Combine', 'Gabungkan', '32° 24′'),
    ],
    why: [
      '`0.4 × 60′ = 24′`, so **`32° 24′`**. `32° 40′` mistakenly assumed `1° = 100′`.',
      '`0.4 × 60′ = 24′`, maka **`32° 24′`**. `32° 40′` tersilap menganggap `1° = 100′`.',
    ],
  },

  // 12. Convert degrees & minutes to decimal degrees
  {
    sp: 1, tag: 'refresh',
    prompt: [
      'Express **`48° 18′`** in **degrees** (as a decimal).',
      'Ungkapkan **`48° 18′`** dalam **darjah** (sebagai perpuluhan).',
    ],
    options: ['48.3°', '48.18°', '48.6°', '48.2°'],
    hints: [
      ['Divide the minutes (`18′`) by `60` to turn them into degrees.', 'Bahagi minit (`18′`) dengan `60` untuk menukarnya kepada darjah.'],
      ['`{18}/{60} = 0.3`. Add it to 48°.', '`{18}/{60} = 0.3`. Tambahkannya kepada 48°.'],
    ],
    guide: [
      'To go from minutes back to degrees, divide by 60: 18 ÷ 60 = 0.3, then add 48.',
      'Untuk menukar minit kembali kepada darjah, bahagi dengan 60: 18 ÷ 60 = 0.3, kemudian tambah 48.',
    ],
    rule: ['x′ = {x}/{60}°', 'x′ = {x}/{60}°'],
    work: [
      step('Divide 18′ by 60', 'Bahagi 18′ dengan 60', '{18}/{60} = 0.3°'),
      step('Add to 48°', 'Tambah kepada 48°', '48° + 0.3° = 48.3°'),
    ],
    why: [
      '`48 + {18}/{60} = 48.3°`. `48.18°` just put a decimal point before 18 without dividing by 60.',
      '`48 + {18}/{60} = 48.3°`. `48.18°` hanya meletakkan titik perpuluhan sebelum 18 tanpa membahagi dengan 60.',
    ],
  },

  // 13. Find angle θ from tan θ = 1
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['A', 'B', 'C'], angle: 'θ', opp: '7 cm', adj: '7 cm', hyp: 'AC', highlight: ['opp', 'adj'], ratio: 'tan θ = 7 / 7 = 1 → θ = 45°' }),
    prompt: [
      'In **Diagram 1**, AB = **7 cm** and BC = **7 cm**. Find the size of angle **`θ`**.',
      'Dalam **Rajah 1**, AB = **7 cm** dan BC = **7 cm**. Cari saiz sudut **`θ`**.',
    ],
    options: ['45°', '30°', '60°', '90°'],
    hints: [
      ['Find `tan θ = Opposite / Adjacent = {7}/{7} = 1`.', 'Cari `tan θ = Bertentangan / Bersebelahan = {7}/{7} = 1`.'],
      ['Which acute angle has `tan θ = 1` (also an isosceles right-angled triangle)?', 'Sudut tirus manakah yang mempunyai `tan θ = 1` (juga segi tiga bersudut tegak sama kaki)?'],
    ],
    guide: [
      'Both opposite and adjacent sides are 7 cm, so tan θ = 7/7 = 1. Recall tan 45° = 1.',
      'Kedua-dua sisi bertentangan dan bersebelahan ialah 7 cm, maka tan θ = 7/7 = 1. Ingat tan 45° = 1.',
    ],
    rule: ['tan θ = {O}/{A},  tan 45° = 1', 'tan θ = {T}/{S},  tan 45° = 1'],
    work: [
      step('Compute tan θ', 'Hitung tan θ', 'tan θ = {7}/{7} = 1'),
      step('Use inverse tangent', 'Guna tangen songsang', 'θ = tan⁻¹(1) = 45°'),
    ],
    why: [
      '`tan θ = 1 → θ = 45°`. Both acute angles in an isosceles right-angled triangle are 45°.',
      '`tan θ = 1 → θ = 45°`. Kedua-dua sudut tirus dalam segi tiga bersudut tegak sama kaki ialah 45°.',
    ],
  },

  // 14. Problem solving: Ladder against a wall (sin 30° = 0.5)
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['T', 'W', 'F'], angle: '30°', opp: 'h m', adj: 'WF', hyp: '6 m', highlight: ['opp', 'hyp'], ratio: 'sin 30° = h / 6 = 0.5' }),
    prompt: [
      '**Diagram 1** shows a **6 m** ladder leaning against a vertical wall, making an angle of **30°** with the ground. Find the **height**, `h`, of the top of the ladder from the ground.',
      '**Rajah 1** menunjukkan tangga **6 m** bersandar pada dinding tegak, membentuk sudut **30°** dengan tanah. Cari **tinggi**, `h`, hujung atas tangga dari tanah.',
    ],
    options: ['3 m', '5.2 m', '12 m', '4.5 m'],
    hints: [
      ['The ladder (`6 m`) is the hypotenuse, and the height `h` is opposite `30°`.', 'Tangga (`6 m`) ialah hipotenus, dan tinggi `h` bertentangan dengan `30°`.'],
      ['Use `sin 30° = {h}/{6}`, where `sin 30° = 0.5`.', 'Guna `sin 30° = {h}/{6}`, dengan `sin 30° = 0.5`.'],
    ],
    guide: [
      'We know the Hypotenuse (6 m) and want the Opposite side (h) for 30°. That’s SOH: sin 30° = h / 6.',
      'Kita tahu Hipotenus (6 m) dan mahu Sisi Bertentangan (h) bagi 30°. Itu ialah SOH: sin 30° = h / 6.',
    ],
    rule: ['sin 30° = {h}/{6} = {1}/{2}', 'sin 30° = {h}/{6} = {1}/{2}'],
    work: [
      step('Choose sine (O and H)', 'Pilih sinus (T dan H)', 'sin 30° = {h}/{6}'),
      step('Substitute sin 30° = {1}/{2}', 'Gantikan sin 30° = {1}/{2}', '{1}/{2} = {h}/{6}'),
      step('Solve for h', 'Selesaikan h', 'h = 6 × {1}/{2} = 3 m'),
    ],
    why: [
      '`h = 6 × sin 30° = 6 × 0.5 = 3 m`. `5.2 m` used `cos 30°` (the horizontal distance from the wall), and `12 m` divided by 0.5.',
      '`h = 6 × sin 30° = 6 × 0.5 = 3 m`. `5.2 m` menggunakan `kos 30°` (jarak mengufuk dari dinding), dan `12 m` membahagi dengan 0.5.',
    ],
  },
]

const PRACTICE = [
  // 15. Identify hypotenuse
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['X', 'Y', 'Z'], angle: 'θ', opp: 'XY', adj: 'YZ', hyp: 'XZ', highlight: ['hyp'], ratio: L('Hypotenuse = XZ (opposite 90°)', 'Hipotenus = XZ (bertentangan 90°)') }),
    prompt: [
      'In **Diagram 1**, which side is the **hypotenuse** of right-angled triangle XYZ?',
      'Dalam **Rajah 1**, sisi manakah ialah **hipotenus** bagi segi tiga bersudut tegak XYZ?',
    ],
    options: ['XZ', 'XY', 'YZ', 'XY + YZ'],
    hints: [
      ['The hypotenuse is always the longest side.', 'Hipotenus sentiasa merupakan sisi yang paling panjang.'],
      ['It lies directly opposite the `90°` angle at Y.', 'Ia terletak tepat di hadapan sudut `90°` di Y.'],
    ],
    guide: [
      'Look across from the right-angle square at Y. The longest side facing 90° is XZ.',
      'Pandang ke seberang tanda sudut tegak di Y. Sisi terpanjang yang menghadap 90° ialah XZ.',
    ],
    rule: ['Hypotenuse = longest side, opposite 90°', 'Hipotenus = sisi terpanjang, bertentangan 90°'],
    work: [
      step('Spot the 90° corner', 'Kenal pasti bucu 90°', ['Right angle is at Y', 'Sudut tegak di Y']),
      step('Read the side opposite Y', 'Baca sisi di hadapan Y', ['Hypotenuse = XZ', 'Hipotenus = XZ']),
    ],
    why: [
      '**XZ** is opposite the right angle Y and is the longest side, so it is the hypotenuse.',
      '**XZ** bertentangan dengan sudut tegak Y dan merupakan sisi terpanjang, maka ia ialah hipotenus.',
    ],
  },

  // 16. Identify adjacent side
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['D', 'E', 'F'], angle: 'α', opp: 'DE', adj: 'EF', hyp: 'DF', highlight: ['adj'], ratio: L('Adjacent to α = EF', 'Sisi bersebelahan α = EF') }),
    prompt: [
      'In **Diagram 1**, name the **adjacent side** with respect to angle **`α`**.',
      'Dalam **Rajah 1**, namakan **sisi bersebelahan** bagi sudut **`α`**.',
    ],
    options: ['EF', 'DE', 'DF', 'DE + EF'],
    hints: [
      ['Two sides meet at angle `α` (vertex F): DF and EF.', 'Dua sisi bertemu di sudut `α` (bucu F): DF dan EF.'],
      ['DF is the hypotenuse, so the other side next to `α` is the adjacent side.', 'DF ialah hipotenus, maka sisi satu lagi di sebelah `α` ialah sisi bersebelahan.'],
    ],
    guide: [
      'The adjacent side touches angle α and the 90° corner E. That side is EF.',
      'Sisi bersebelahan menyentuh sudut α dan bucu 90° di E. Sisi itu ialah EF.',
    ],
    rule: ['Adjacent side joins the acute angle and 90°', 'Sisi bersebelahan menyambung sudut tirus dan 90°'],
    work: [
      step('Exclude the hypotenuse DF', 'Keluarkan hipotenus DF', ['DF is opposite 90°', 'DF bertentangan 90°']),
      step('Pick the side touching angle α', 'Pilih sisi yang menyentuh sudut α', ['Adjacent = EF', 'Bersebelahan = EF']),
    ],
    why: [
      '**EF** connects angle `α` to the right angle E, so EF is the adjacent side. DE is the opposite side.',
      '**EF** menyambungkan sudut `α` kepada sudut tegak E, maka EF ialah sisi bersebelahan. DE ialah sisi bertentangan.',
    ],
  },

  // 17. Find sin θ (8-15-17 triangle)
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: '8 cm', adj: '15 cm', hyp: '17 cm', highlight: ['opp', 'hyp'], ratio: 'sin θ = 8 / 17' }),
    prompt: [
      'Based on **Diagram 1**, state the value of **`sin θ`**.',
      'Berdasarkan **Rajah 1**, nyatakan nilai **`sin θ`**.',
    ],
    options: ['{8}/{17}', '{15}/{17}', '{8}/{15}', '{17}/{8}'],
    hints: [
      ['`sin θ = Opposite / Hypotenuse`.', '`sin θ = Bertentangan / Hipotenus`.'],
      ['Opposite is `8 cm` and hypotenuse is `17 cm`.', 'Bertentangan ialah `8 cm` dan hipotenus ialah `17 cm`.'],
    ],
    guide: [
      'Use SOH: Opposite (8 cm) divided by Hypotenuse (17 cm).',
      'Guna SOH: Bertentangan (8 cm) dibahagi Hipotenus (17 cm).',
    ],
    rule: ['sin θ = {O}/{H}', 'sin θ = {T}/{H}'],
    work: [
      step('Identify O and H', 'Kenal pasti T dan H', ['O = 8 cm,  H = 17 cm', 'T = 8 cm,  H = 17 cm']),
      step('Form the ratio', 'Bentuk nisbah', 'sin θ = {8}/{17}'),
    ],
    why: [
      '`sin θ = {8}/{17}`. `{15}/{17}` is `cos θ` and `{8}/{15}` is `tan θ`.',
      '`sin θ = {8}/{17}`. `{15}/{17}` ialah `kos θ` dan `{8}/{15}` ialah `tan θ`.',
    ],
  },

  // 18. Find cos θ (angle at top, 7-24-25)
  {
    sp: 1, tag: 'refresh',
    figure: tri({ v: ['A', 'B', 'C'], angle: 'x', at: 'top', opp: '24 cm', adj: '7 cm', hyp: '25 cm', highlight: ['adj', 'hyp'], ratio: 'cos x = 7 / 25' }),
    prompt: [
      'In **Diagram 1**, angle **`x`** is at vertex A. Find **`cos x`**.',
      'Dalam **Rajah 1**, sudut **`x`** berada di bucu A. Cari **`kos x`**.',
    ],
    options: ['{7}/{25}', '{24}/{25}', '{24}/{7}', '{7}/{24}'],
    hints: [
      ['Look carefully at vertex A: which side is adjacent to `x`?', 'Lihat bucu A dengan teliti: sisi manakah bersebelahan `x`?'],
      ['Adjacent to `x` is AB (`7 cm`) and hypotenuse is AC (`25 cm`).', 'Bersebelahan `x` ialah AB (`7 cm`) dan hipotenus ialah AC (`25 cm`).'],
    ],
    guide: [
      'Since x is at top corner A, Adjacent is AB = 7 cm and Hypotenuse is AC = 25 cm. Use CAH.',
      'Kerana x berada di bucu atas A, Bersebelahan ialah AB = 7 cm dan Hipotenus ialah AC = 25 cm. Guna CAH.',
    ],
    rule: ['cos x = {Adjacent}/{Hypotenuse}', 'kos x = {Bersebelahan}/{Hipotenus}'],
    work: [
      step('Read A and H for angle x', 'Baca S dan H bagi sudut x', ['A = 7 cm,  H = 25 cm', 'S = 7 cm,  H = 25 cm']),
      step('Write cos x', 'Tulis kos x', 'cos x = {7}/{25}'),
    ],
    why: [
      '`cos x = {7}/{25}`. `{24}/{25}` is `sin x` (using the opposite side BC).',
      '`kos x = {7}/{25}`. `{24}/{25}` ialah `sin x` (menggunakan sisi bertentangan BC).',
    ],
  },

  // 19. Pythagoras + cos θ (missing adjacent)
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: '6 cm', adj: 'QR = ?', hyp: '10 cm', highlight: ['adj', 'hyp'], ratio: 'QR = 8 cm → cos θ = 4 / 5' }),
    prompt: [
      'In **Diagram 1**, PQ = **6 cm** and PR = **10 cm**. Find **`cos θ`** in simplest form.',
      'Dalam **Rajah 1**, PQ = **6 cm** dan PR = **10 cm**. Cari **`kos θ`** dalam bentuk termudah.',
    ],
    options: ['{4}/{5}', '{3}/{5}', '{3}/{4}', '{4}/{3}'],
    hints: [
      ['Find the missing adjacent side QR using `QR = √(10² − 6²)`.', 'Cari sisi bersebelahan QR menggunakan `QR = √(10² − 6²)`.'],
      ['`QR = 8 cm`, so `cos θ = {8}/{10}`. Simplify!', '`QR = 8 cm`, maka `kos θ = {8}/{10}`. Permudahkan!'],
    ],
    guide: [
      'We know Hypotenuse (10) and Opposite (6). Subtract squares under the root to find Adjacent QR, then form cos θ = QR / PR.',
      'Kita tahu Hipotenus (10) dan Bertentangan (6). Tolak kuasa dua di bawah punca untuk cari Bersebelahan QR, kemudian bentuk kos θ = QR / PR.',
    ],
    rule: ['QR = √(PR² − PQ²),  cos θ = {QR}/{PR}', 'QR = √(PR² − PQ²),  kos θ = {QR}/{PR}'],
    work: [
      step('Find adjacent side QR', 'Cari sisi bersebelahan QR', 'QR = √(10² − 6²) = √(64) = 8 cm'),
      step('Write cos θ = A / H', 'Tulis kos θ = S / H', 'cos θ = {8}/{10} = {4}/{5}'),
    ],
    why: [
      '`QR = 8 cm`, so `cos θ = {8}/{10} = {4}/{5}`. `{3}/{5}` is `sin θ`.',
      '`QR = 8 cm`, maka `kos θ = {8}/{10} = {4}/{5}`. `{3}/{5}` ialah `sin θ`.',
    ],
  },

  // 20. Given sin θ = 5/13, find tan θ
  {
    sp: 1, tag: 'advance',
    prompt: [
      'In a right-angled triangle, **`sin θ = {5}/{13}`**. Find the value of **`tan θ`**.',
      'Dalam sebuah segi tiga bersudut tegak, **`sin θ = {5}/{13}`**. Cari nilai **`tan θ`**.',
    ],
    options: ['{5}/{12}', '{12}/{13}', '{12}/{5}', '{5}/{8}'],
    hints: [
      ['From `sin θ = {5}/{13}`, take `Opposite = 5` and `Hypotenuse = 13`.', 'Daripada `sin θ = {5}/{13}`, ambil `Bertentangan = 5` dan `Hipotenus = 13`.'],
      ['Find `Adjacent = √(13² − 5²) = 12`, then write `tan θ = O / A`.', 'Cari `Bersebelahan = √(13² − 5²) = 12`, kemudian tulis `tan θ = T / S`.'],
    ],
    guide: [
      'Label a sketch triangle with O = 5 and H = 13. Use Pythagoras to get A = 12, then read tan θ = O / A.',
      'Labelkan lakaran segi tiga dengan T = 5 dan H = 13. Guna Pythagoras untuk mendapat S = 12, kemudian baca tan θ = T / S.',
    ],
    rule: ['A = √(H² − O²),  tan θ = {O}/{A}', 'S = √(H² − T²),  tan θ = {T}/{S}'],
    work: [
      step('Read O and H from sin θ', 'Baca T dan H daripada sin θ', ['O = 5,  H = 13', 'T = 5,  H = 13']),
      step('Find Adjacent by Pythagoras', 'Cari Bersebelahan dengan Pythagoras', 'A = √(13² − 5²) = √(144) = 12'),
      step('Form tan θ = O / A', 'Bentuk tan θ = T / S', 'tan θ = {5}/{12}'),
    ],
    why: [
      '`A = 12`, so `tan θ = {5}/{12}`. `{12}/{13}` is `cos θ` and `{12}/{5}` is upside down.',
      '`S = 12`, maka `tan θ = {5}/{12}`. `{12}/{13}` ialah `kos θ` dan `{12}/{5}` terbalik.',
    ],
  },

  // 21. Find hypotenuse given sin θ
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['K', 'L', 'M'], angle: 'θ', opp: '12 cm', adj: 'LM', hyp: 'p cm', highlight: ['opp', 'hyp'], ratio: 'sin θ = 12 / p = 4 / 5' }),
    prompt: [
      'In **Diagram 1**, given **`sin θ = {4}/{5}`** and KL = **12 cm**, calculate the length of KM (`p`).',
      'Dalam **Rajah 1**, diberi **`sin θ = {4}/{5}`** dan KL = **12 cm**, hitung panjang KM (`p`).',
    ],
    options: ['15 cm', '9.6 cm', '9 cm', '20 cm'],
    hints: [
      ['Write `{12}/{p} = {4}/{5}`.', 'Tulis `{12}/{p} = {4}/{5}`.'],
      ['Cross-multiply: `4p = 60`, so `p = 60 ÷ 4`.', 'Darab silang: `4p = 60`, maka `p = 60 ÷ 4`.'],
    ],
    guide: [
      'Opposite is 12 cm and Hypotenuse is p. Equate 12 / p = 4 / 5 and solve for p (remember hypotenuse must be longer than 12 cm!).',
      'Bertentangan ialah 12 cm dan Hipotenus ialah p. Samakan 12 / p = 4 / 5 dan selesaikan p (ingat hipotenus mesti lebih panjang daripada 12 cm!).',
    ],
    rule: ['sin θ = {12}/{p} = {4}/{5}', 'sin θ = {12}/{p} = {4}/{5}'],
    work: [
      step('Equate the ratios', 'Samakan nisbah', '{12}/{p} = {4}/{5}'),
      step('Cross-multiply', 'Darab silang', '4p = 12 × 5 = 60'),
      step('Divide by 4', 'Bahagi dengan 4', 'p = {60}/{4} = 15 cm'),
    ],
    why: [
      '`p = {60}/{4} = 15 cm`. `9.6 cm` multiplied `12 × {4}/{5}` instead of dividing — impossible since the hypotenuse must be the longest side!',
      '`p = {60}/{4} = 15 cm`. `9.6 cm` mendarab `12 × {4}/{5}` dan bukannya membahagi — mustahil kerana hipotenus mesti sisi terpanjang!',
    ],
  },

  // 22. Find opposite side given tan θ
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['A', 'B', 'C'], angle: 'θ', opp: 'h cm', adj: '16 cm', hyp: 'AC', highlight: ['opp', 'adj'], ratio: 'tan θ = h / 16 = 3 / 4' }),
    prompt: [
      'In **Diagram 1**, BC = **16 cm** and **`tan θ = {3}/{4}`**. Find the length of AB (`h`).',
      'Dalam **Rajah 1**, BC = **16 cm** dan **`tan θ = {3}/{4}`**. Cari panjang AB (`h`).',
    ],
    options: ['12 cm', '21.3 cm', '20 cm', '9 cm'],
    hints: [
      ['Set up `tan θ = {h}/{16} = {3}/{4}`.', 'Bentuk `tan θ = {h}/{16} = {3}/{4}`.'],
      ['Multiply both sides by 16: `h = {3}/{4} × 16`.', 'Darab kedua-dua belah dengan 16: `h = {3}/{4} × 16`.'],
    ],
    guide: [
      'tan θ links Opposite (h) and Adjacent (16). Solve h / 16 = 3 / 4 by multiplying by 16.',
      'tan θ menghubungkan Bertentangan (h) dan Bersebelahan (16). Selesaikan h / 16 = 3 / 4 dengan mendarab 16.',
    ],
    rule: ['tan θ = {Opposite}/{Adjacent}', 'tan θ = {Bertentangan}/{Bersebelahan}'],
    work: [
      step('Write the ratio equation', 'Tulis persamaan nisbah', '{h}/{16} = {3}/{4}'),
      step('Multiply by 16', 'Darab dengan 16', 'h = {3}/{4} × 16 = 12 cm'),
    ],
    why: [
      '`h = {3}/{4} × 16 = 12 cm`. `20 cm` is the hypotenuse AC, not AB.',
      '`h = {3}/{4} × 16 = 12 cm`. `20 cm` ialah hipotenus AC, bukan AB.',
    ],
  },

  // 23. Combined triangle with midpoint (find cos θ)
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['P', 'Q', 'R'], angle: 'θ', opp: '12 cm', hyp: '20 cm', split: { label: 'M', left: '8 cm', right: '8 cm' }, highlight: ['adj', 'hyp'], ratio: 'QR = 16 cm → cos θ = 4 / 5' }),
    prompt: [
      'In **Diagram 1**, **M is the midpoint** of QR, **QM = 8 cm**, and **PR = 20 cm**. Find **`cos θ`**.',
      'Dalam **Rajah 1**, **M ialah titik tengah** bagi QR, **QM = 8 cm**, dan **PR = 20 cm**. Cari **`kos θ`**.',
    ],
    options: ['{4}/{5}', '{2}/{5}', '{3}/{5}', '{3}/{4}'],
    hints: [
      ['Because M is the midpoint of QR, `QR = 2 × 8 = 16 cm`.', 'Kerana M ialah titik tengah QR, `QR = 2 × 8 = 16 cm`.'],
      ['Now use `cos θ = {QR}/{PR} = {16}/{20}` and simplify.', 'Sekarang guna `kos θ = {QR}/{PR} = {16}/{20}` dan permudahkan.'],
    ],
    guide: [
      'Keyword "midpoint" means QR = 2 × 8 = 16 cm. Then cos θ = Adjacent / Hypotenuse = 16 / 20.',
      'Kata kunci "titik tengah" bermaksud QR = 2 × 8 = 16 cm. Maka kos θ = Bersebelahan / Hipotenus = 16 / 20.',
    ],
    rule: ['QR = 2 × QM,  cos θ = {QR}/{PR}', 'QR = 2 × QM,  kos θ = {QR}/{PR}'],
    work: [
      step('Double QM to get QR', 'Gandakan QM untuk mendapat QR', 'QR = 2 × 8 = 16 cm'),
      step('Substitute into cos θ = A / H', 'Gantikan ke dalam kos θ = S / H', 'cos θ = {16}/{20} = {4}/{5}'),
    ],
    why: [
      '`QR = 16 cm`, so `cos θ = {16}/{20} = {4}/{5}`. `{2}/{5}` used half the base (`8/20`).',
      '`QR = 16 cm`, maka `kos θ = {16}/{20} = {4}/{5}`. `{2}/{5}` menggunakan separuh tapak (`8/20`).',
    ],
  },

  // 24. Graph: when is sin θ = cos θ?
  {
    sp: 1, tag: 'refresh',
    figure: trigGraph([{ x: 45, y: 0.71, label: 'θ = ?', dx: 8, dy: -8 }]),
    prompt: [
      '**Diagram 1** shows the graphs of **`sin θ`** and **`cos θ`** meeting at one point for `0° ≤ θ ≤ 90°`. At what angle **`θ`** is **`sin θ = cos θ`**?',
      '**Rajah 1** menunjukkan graf **`sin θ`** dan **`kos θ`** bersilang pada satu titik bagi `0° ≤ θ ≤ 90°`. Pada sudut **`θ`** berapakah **`sin θ = kos θ`**?',
    ],
    options: ['45°', '30°', '60°', '90°'],
    hints: [
      ['Look at the intersection point of the green and blue curves in Diagram 1.', 'Lihat titik persilangan lengkung hijau dan biru dalam Rajah 1.'],
      ['At `45°`, both `sin 45°` and `cos 45°` equal `{1}/{√(2)} ≈ 0.707`.', 'Pada `45°`, kedua-dua `sin 45°` dan `kos 45°` bersamaan `{1}/{√(2)} ≈ 0.707`.'],
    ],
    guide: [
      'Where the two curves cross on the graph, sin θ and cos θ have the exact same value — directly above θ = 45°.',
      'Di tempat kedua-dua lengkung bersilang pada graf, sin θ dan kos θ mempunyai nilai yang sama tepat — tepat di atas θ = 45°.',
    ],
    rule: ['sin 45° = cos 45° = {1}/{√(2)}', 'sin 45° = kos 45° = {1}/{√(2)}'],
    work: [
      step('Find the intersection on the graph', 'Cari persilangan pada graf', 'sin θ = cos θ'),
      step('Read the angle on the θ-axis', 'Baca sudut pada paksi-θ', 'θ = 45°'),
    ],
    why: [
      'The curves intersect at **45°**, where `sin 45° = cos 45° = {1}/{√(2)}`.',
      'Lengkung-lengkung itu bersilang pada **45°**, di mana `sin 45° = kos 45° = {1}/{√(2)}`.',
    ],
  },

  // 25. Special angles: 4 cos 60° − tan 45°
  {
    sp: 1, tag: 'advance',
    prompt: [
      'Without using a calculator, evaluate **`4 cos 60° − tan 45°`**.',
      'Tanpa menggunakan kalkulator, nilaikan **`4 kos 60° − tan 45°`**.',
    ],
    options: ['1', '3', '2', '0'],
    hints: [
      ['Recall `cos 60° = {1}/{2}` and `tan 45° = 1`.', 'Ingat `kos 60° = {1}/{2}` dan `tan 45° = 1`.'],
      ['Evaluate `4({1}/{2}) − 1`.', 'Nilaikan `4({1}/{2}) − 1`.'],
    ],
    guide: [
      'Plug in cos 60° = 1/2 and tan 45° = 1, then multiply before subtracting.',
      'Masukkan kos 60° = 1/2 dan tan 45° = 1, kemudian darab sebelum menolak.',
    ],
    rule: ['cos 60° = {1}/{2},  tan 45° = 1', 'kos 60° = {1}/{2},  tan 45° = 1'],
    work: [
      step('Substitute exact values', 'Gantikan nilai tepat', '4({1}/{2}) − 1'),
      step('Simplify', 'Permudahkan', '2 − 1 = 1'),
    ],
    why: [
      '`4({1}/{2}) − 1 = 2 − 1 = 1`. `3` subtracted 1 from 4 before multiplying by `{1}/{2}`.',
      '`4({1}/{2}) − 1 = 2 − 1 = 1`. `3` menolak 1 daripada 4 sebelum mendarab dengan `{1}/{2}`.',
    ],
  },

  // 26. Special angles: (sin 45°)² + (cos 45°)²
  {
    sp: 1, tag: 'advance',
    prompt: [
      'Find the exact value of **`(sin 45°)² + (cos 45°)²`**.',
      'Cari nilai tepat bagi **`(sin 45°)² + (kos 45°)²`**.',
    ],
    options: ['1', '{1}/{2}', '2', '√(2)'],
    hints: [
      ['Both `sin 45°` and `cos 45°` equal `{1}/{√(2)}`.', 'Kedua-dua `sin 45°` dan `kos 45°` bersamaan `{1}/{√(2)}`.'],
      ['Squaring `{1}/{√(2)}` gives `{1}/{2}`. Add `{1}/{2} + {1}/{2}`.', 'Mengkuasaduakan `{1}/{√(2)}` memberi `{1}/{2}`. Tambah `{1}/{2} + {1}/{2}`.'],
    ],
    guide: [
      'Substitute 1/√2 for both sin 45° and cos 45°, square each term to get 1/2, then add them.',
      'Gantikan 1/√2 bagi kedua-dua sin 45° dan kos 45°, kuasa duakan setiap sebutan untuk mendapat 1/2, kemudian tambahkan.',
    ],
    rule: ['({1}/{√(2)})² = {1}/{2}', '({1}/{√(2)})² = {1}/{2}'],
    work: [
      step('Substitute sin 45° and cos 45°', 'Gantikan sin 45° dan kos 45°', '({1}/{√(2)})² + ({1}/{√(2)})²'),
      step('Square each fraction', 'Kuasa duakan setiap pecahan', '{1}/{2} + {1}/{2}'),
      step('Add', 'Tambah', '1'),
    ],
    why: [
      '`({1}/{√(2)})² = {1}/{2}`, so `{1}/{2} + {1}/{2} = 1`. `{1}/{2}` forgot to add both squared terms.',
      '`({1}/{√(2)})² = {1}/{2}`, maka `{1}/{2} + {1}/{2} = 1`. `{1}/{2}` terlupa menambah kedua-dua sebutan kuasa dua.',
    ],
  },

  // 27. Convert degrees & minutes (25.75°)
  {
    sp: 1, tag: 'refresh',
    prompt: [
      'Convert **`25.75°`** to **degrees and minutes**.',
      'Tukarkan **`25.75°`** kepada **darjah dan minit**.',
    ],
    options: ['25° 45′', '25° 75′', '25° 30′', '26° 15′'],
    hints: [
      ['Multiply the decimal part `0.75` by `60′`.', 'Darab bahagian perpuluhan `0.75` dengan `60′`.'],
      ['`0.75` is `{3}/{4}` of 60 minutes.', '`0.75` ialah `{3}/{4}` daripada 60 minit.'],
    ],
    guide: [
      'Keep 25° and convert 0.75° to minutes by multiplying by 60.',
      'Kekalkan 25° dan tukar 0.75° kepada minit dengan mendarab 60.',
    ],
    rule: ['1° = 60′', '1° = 60′'],
    work: [
      step('Convert 0.75° to minutes', 'Tukar 0.75° kepada minit', '0.75 × 60′ = 45′'),
      step('Combine with 25°', 'Gabungkan dengan 25°', '25° 45′'),
    ],
    why: [
      '`0.75 × 60′ = 45′`, so **`25° 45′`**. Minutes can never be `75′` because `60′ = 1°`.',
      '`0.75 × 60′ = 45′`, maka **`25° 45′`**. Minit tidak boleh jadi `75′` kerana `60′ = 1°`.',
    ],
  },

  // 28. Convert degrees & minutes to decimal (64° 42')
  {
    sp: 1, tag: 'refresh',
    prompt: [
      'Write **`64° 42′`** in **degrees**.',
      'Tulis **`64° 42′`** dalam **darjah**.',
    ],
    options: ['64.7°', '64.42°', '64.6°', '64.8°'],
    hints: [
      ['Divide `42` by `60`.', 'Bahagi `42` dengan `60`.'],
      ['`{42}/{60} = {7}/{10} = 0.7`.', '`{42}/{60} = {7}/{10} = 0.7`.'],
    ],
    guide: [
      'Divide 42 minutes by 60 to convert to decimal degrees, then add 64.',
      'Bahagi 42 minit dengan 60 untuk menukar kepada darjah perpuluhan, kemudian tambah 64.',
    ],
    rule: ['Degrees = d + {m}/{60}', 'Darjah = d + {m}/{60}'],
    work: [
      step('Divide 42′ by 60', 'Bahagi 42′ dengan 60', '{42}/{60} = 0.7°'),
      step('Add to 64°', 'Tambah kepada 64°', '64 + 0.7 = 64.7°'),
    ],
    why: [
      '`64 + {42}/{60} = 64.7°`. `64.42°` did not divide by 60.',
      '`64 + {42}/{60} = 64.7°`. `64.42°` tidak membahagi dengan 60.',
    ],
  },

  // 29. Problem solving: Flagpole shadow (tan 45° / 60°)
  {
    sp: 1, tag: 'advance',
    figure: tri({ v: ['T', 'B', 'S'], angle: '60°', opp: 'h m', adj: '10 m', hyp: 'TS', highlight: ['opp', 'adj'], ratio: 'tan 60° = h / 10 = √3' }),
    prompt: [
      '**Diagram 1** shows a vertical flagpole TB casting a shadow BS of length **10 m**. Given the angle at S is **60°**, find the **exact height**, `h`, of the flagpole.',
      '**Rajah 1** menunjukkan tiang bendera tegak TB menghasilkan bayang-bayang BS sepanjang **10 m**. Diberi sudut di S ialah **60°**, cari **tinggi tepat**, `h`, tiang bendera itu.',
    ],
    options: ['10√(3) m', '{10}/{√(3)} m', '5 m', '20 m'],
    hints: [
      ['Height `h` is opposite `60°` and the shadow `10 m` is adjacent to `60°`.', 'Tinggi `h` bertentangan `60°` dan bayang `10 m` bersebelahan `60°`.'],
      ['Use `tan 60° = {h}/{10}`, where `tan 60° = √(3)`.', 'Guna `tan 60° = {h}/{10}`, dengan `tan 60° = √(3)`.'],
    ],
    guide: [
      'Opposite (h) and Adjacent (10 m) point to TOA: tan 60° = h / 10. Recall tan 60° = √3 and multiply by 10.',
      'Bertentangan (h) dan Bersebelahan (10 m) merujuk kepada TOA: tan 60° = h / 10. Ingat tan 60° = √3 dan darab dengan 10.',
    ],
    rule: ['tan 60° = {h}/{10} = √(3)', 'tan 60° = {h}/{10} = √(3)'],
    work: [
      step('Choose tangent (O and A)', 'Pilih tangen (T dan S)', 'tan 60° = {h}/{10}'),
      step('Substitute tan 60° = √(3)', 'Gantikan tan 60° = √(3)', '√(3) = {h}/{10}'),
      step('Multiply by 10', 'Darab dengan 10', 'h = 10√(3) m'),
    ],
    why: [
      '`h = 10 × tan 60° = 10√(3) m`. `{10}/{√(3)} m` used `tan 30°`, and `20 m` is the hypotenuse TS.',
      '`h = 10 × tan 60° = 10√(3) m`. `{10}/{√(3)} m` menggunakan `tan 30°`, dan `20 m` ialah hipotenus TS.',
    ],
  },
]

const pools = poolsFor(5, OBJECTIVE, PRACTICE)
export const MT3C5_QUESTIONS = pools.questions
export const MT3C5_QIDS = pools.qids
export const MT3C5_SETS = pools.sets
export const MT3C5_PRACTICE_QIDS = pools.practiceQids

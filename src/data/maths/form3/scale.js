import { L } from '../../dsl.js'
import { step, table, poolsFor } from './shared.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 3 · BAB 4: SCALE DRAWINGS (LUKISAN BERSKALA)
   Subtopic 4.1: Scale Drawings (Lukisan Berskala)
   - Objective Set 1: m3c4_1 – m3c4_14 (14 questions, 11 diagrams/tables)
   - Subtopic 4.1 Practice: m3c4_15 – m3c4_29 (15 questions, 10 diagrams/tables)
   Every question has **bold** keywords, `guide`, `rule`, and animated `work` (jalan kerja).
   ================================================================ */

const pair = (obj, draw, scale) => ({ kind: 'scaledraw', mode: 'pair', obj, draw, scale })
const grid = (cols, rows, pts, gridLabel, extra = {}) => ({ kind: 'scaledraw', mode: 'grid', cols, rows, pts, gridLabel, ...extra })
const map = (pts, segs, scaleBar) => ({ kind: 'scaledraw', mode: 'map', pts, segs, scaleBar })

const OBJECTIVE = [
  // 1. Scale meaning: enlargement vs reduction
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '4 cm', h: '2 cm', size: 'small' }, { w: '8 cm', h: '4 cm', size: 'big' }, '1 : {1}/{2}'),
    prompt: [
      '**Diagram 1** shows an object and its **scale drawing** using the scale **1 : {1}/{2}**. Which statement is **true**?',
      '**Rajah 1** menunjukkan satu objek dan **lukisan berskalanya** menggunakan skala **1 : {1}/{2}**. Pernyataan manakah yang **benar**?',
    ],
    options: [
      ['The scale drawing is larger than the object', 'Lukisan berskala lebih besar daripada objek'],
      ['The scale drawing is smaller than the object', 'Lukisan berskala lebih kecil daripada objek'],
      ['The scale drawing is the same size as the object', 'Lukisan berskala sama saiz dengan objek'],
      ['The angles of the object are doubled', 'Sudut-sudut objek digandakan dua'],
    ],
    hints: [
      ['Compare `n` with 1 in the scale `1 : n`.', 'Bandingkan `n` dengan 1 dalam skala `1 : n`.'],
      ['Here `n = {1}/{2} < 1`, so 1 cm on the drawing represents only 0.5 cm on the object.', 'Di sini `n = {1}/{2} < 1`, maka 1 cm pada lukisan mewakili 0.5 cm sahaja pada objek.'],
    ],
    guide: [
      'The keyword is the scale 1 : 1/2. Because n < 1, each 1 unit on the drawing represents less than 1 unit on the object — an enlargement.',
      'Kata kuncinya ialah skala 1 : 1/2. Kerana n < 1, setiap 1 unit pada lukisan mewakili kurang daripada 1 unit pada objek — satu pembesaran.',
    ],
    rule: ['Scale 1 : n → n < 1 (larger), n = 1 (same), n > 1 (smaller)', 'Skala 1 : n → n < 1 (lebih besar), n = 1 (sama), n > 1 (lebih kecil)'],
    work: [
      step('Read n from 1 : n', 'Baca n daripada 1 : n', 'n = {1}/{2}'),
      step('Compare n with 1', 'Bandingkan n dengan 1', ['{1}/{2} < 1 → enlargement', '{1}/{2} < 1 → pembesaran']),
      step('Check the side lengths', 'Semak panjang sisi', '4 cm × 2 = 8 cm'),
    ],
    why: [
      'When `n < 1`, the drawing is **larger** than the object. Angles never change in a scale drawing, and `n > 1` would be a reduction.',
      'Apabila `n < 1`, lukisan adalah **lebih besar** daripada objek. Sudut tidak pernah berubah dalam lukisan berskala, dan `n > 1` ialah pengecilan.',
    ],
  },

  // 2. Find scale 1 : n (reduction, same units)
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '18 cm', h: '12 cm' }, { w: '6 cm', h: '4 cm', size: 'small' }, '1 : n'),
    prompt: [
      '**Diagram 1** shows a rectangular object of length **18 cm** and its scale drawing of length **6 cm**. State the **scale** used in the form **1 : n**.',
      '**Rajah 1** menunjukkan objek segi empat tepat berukuran panjang **18 cm** dan lukisan berskalanya berukuran panjang **6 cm**. Nyatakan **skala** yang digunakan dalam bentuk **1 : n**.',
    ],
    options: ['1 : 3', '3 : 1', '1 : {1}/{3}', '1 : 12'],
    hints: [
      ['Scale = drawing length : object length.', 'Skala = panjang lukisan : panjang objek.'],
      ['Simplify `6 : 18` by dividing both sides by 6.', 'Permudahkan `6 : 18` dengan membahagi kedua-dua belah dengan 6.'],
    ],
    guide: [
      'Put the drawing measurement first (6 cm) and the object measurement second (18 cm), then divide both by 6 to get 1 : n.',
      'Letakkan ukuran lukisan dahulu (6 cm) dan ukuran objek kedua (18 cm), kemudian bahagi kedua-duanya dengan 6 untuk mendapat 1 : n.',
    ],
    rule: ['Scale = Drawing : Object = 1 : n', 'Skala = Lukisan : Objek = 1 : n'],
    work: [
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '6 cm : 18 cm'),
      step('Divide both sides by 6', 'Bahagi kedua-dua belah dengan 6', '{6}/{6} : {18}/{6}'),
      step('Write in the form 1 : n', 'Tulis dalam bentuk 1 : n', '1 : 3'),
    ],
    why: [
      '`6 : 18 = 1 : 3`. Writing `3 : 1` puts object first by mistake, and `1 : {1}/{3}` would mean the drawing is larger than the object.',
      '`6 : 18 = 1 : 3`. Menulis `3 : 1` meletakkan objek di hadapan secara silap, manakala `1 : {1}/{3}` bermaksud lukisan lebih besar daripada objek.',
    ],
  },

  // 3. Find scale 1 : 1/n (enlargement)
  {
    sp: 1, tag: 'refresh',
    figure: pair({ shape: 'tri', w: '3 cm', h: '2 cm', size: 'small' }, { shape: 'tri', w: '12 cm', h: '8 cm', size: 'big' }, '1 : n'),
    prompt: [
      'In **Diagram 1**, a triangle of base **3 cm** is drawn with a base of **12 cm**. Find the **scale** in the form **1 : n**.',
      'Dalam **Rajah 1**, sebuah segi tiga bertapak **3 cm** dilukis dengan tapak **12 cm**. Cari **skala** dalam bentuk **1 : n**.',
    ],
    options: ['1 : {1}/{4}', '1 : 4', '4 : 1', '1 : {1}/{3}'],
    hints: [
      ['Always write Drawing : Object first, even for an enlargement.', 'Sentiasa tulis Lukisan : Objek dahulu, walaupun untuk pembesaran.'],
      ['Divide both parts of `12 : 3` by 12 so the left side becomes 1.', 'Bahagi kedua-dua bahagian `12 : 3` dengan 12 supaya sebelah kiri menjadi 1.'],
    ],
    guide: [
      'Drawing is 12 cm and object is 3 cm. Divide both sides of 12 : 3 by 12 so the scale starts with 1.',
      'Lukisan ialah 12 cm dan objek ialah 3 cm. Bahagi kedua-dua belah 12 : 3 dengan 12 supaya skala bermula dengan 1.',
    ],
    rule: ['Scale = Drawing : Object = 1 : {Object}/{Drawing}', 'Skala = Lukisan : Objek = 1 : {Objek}/{Lukisan}'],
    work: [
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '12 cm : 3 cm'),
      step('Divide both sides by 12', 'Bahagi kedua-dua belah dengan 12', '{12}/{12} : {3}/{12}'),
      step('Simplify the fraction', 'Permudahkan pecahan', '1 : {1}/{4}'),
    ],
    why: [
      '`12 : 3 = 1 : {3}/{12} = 1 : {1}/{4}`. `1 : 4` is a reduction, and `4 : 1` is not in the required `1 : n` form.',
      '`12 : 3 = 1 : {3}/{12} = 1 : {1}/{4}`. `1 : 4` ialah pengecilan, dan `4 : 1` bukan dalam bentuk `1 : n` yang diminta.',
    ],
  },

  // 4. Find scale with m -> cm unit conversion
  {
    sp: 1, tag: 'advance',
    figure: pair({ w: '15 m', h: '9 m', title: L('Hall', 'Dewan') }, { w: '5 cm', h: '3 cm', size: 'small', title: L('Plan', 'Pelan') }, '1 : n'),
    prompt: [
      '**Diagram 1** shows a hall of length **15 m** represented by **5 cm** on a plan. Determine the **scale** of the plan.',
      '**Rajah 1** menunjukkan sebuah dewan sepanjang **15 m** yang diwakili oleh **5 cm** pada pelan. Tentukan **skala** pelan tersebut.',
    ],
    options: ['1 : 300', '1 : 3', '1 : 30', '1 : 3000'],
    hints: [
      ['Both measurements must be in the same unit before simplifying.', 'Kedua-dua ukuran mesti dalam unit yang sama sebelum dipermudahkan.'],
      ['Convert `15 m` to cm (`1 m = 100 cm`), then simplify `5 : 1500`.', 'Tukar `15 m` kepada cm (`1 m = 100 cm`), kemudian permudahkan `5 : 1500`.'],
    ],
    guide: [
      'Notice the different units: 5 cm on the plan and 15 m in reality. Convert 15 m to cm first (× 100), then divide by 5.',
      'Perhatikan unit berbeza: 5 cm pada pelan dan 15 m sebenar. Tukar 15 m kepada cm dahulu (× 100), kemudian bahagi dengan 5.',
    ],
    rule: ['1 m = 100 cm,  Scale = Drawing : Object', '1 m = 100 cm,  Skala = Lukisan : Objek'],
    work: [
      step('Convert 15 m to cm', 'Tukar 15 m kepada cm', '15 m = 15 × 100 = 1500 cm'),
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '5 cm : 1500 cm'),
      step('Divide both sides by 5', 'Bahagi kedua-dua belah dengan 5', '1 : 300'),
    ],
    why: [
      '`15 m = 1500 cm`, so `5 : 1500 = 1 : 300`. `1 : 3` forgets to convert metres to centimetres.',
      '`15 m = 1500 cm`, maka `5 : 1500 = 1 : 300`. `1 : 3` terlupa menukar meter kepada sentimeter.',
    ],
  },

  // 5. Map scale (cm to km)
  {
    sp: 1, tag: 'advance',
    figure: map(
      [{ id: 'P', x: 56, y: 74, name: 'P' }, { id: 'Q', x: 268, y: 74, name: 'Q' }],
      [{ from: 'P', to: 'Q', label: L('4 cm (2 km actual)', '4 cm (2 km sebenar)') }],
      L('Scale 1 : n', 'Skala 1 : n'),
    ),
    prompt: [
      'On the map in **Diagram 1**, the distance between towns **P** and **Q** is **4 cm**. If the actual distance is **2 km**, find the **scale** of the map.',
      'Pada peta dalam **Rajah 1**, jarak antara bandar **P** dan **Q** ialah **4 cm**. Jika jarak sebenar ialah **2 km**, cari **skala** peta itu.',
    ],
    options: ['1 : 50 000', '1 : 5000', '1 : 500', '1 : 200 000'],
    hints: [
      ['Remember `1 km = 1000 m = 100 000 cm`.', 'Ingat `1 km = 1000 m = 100 000 cm`.'],
      ['Convert `2 km` to `200 000 cm`, then divide `4 : 200 000` by 4.', 'Tukar `2 km` kepada `200 000 cm`, kemudian bahagi `4 : 200 000` dengan 4.'],
    ],
    guide: [
      'Map distance is 4 cm and actual distance is 2 km. Convert km to cm by multiplying by 100 000, then simplify.',
      'Jarak peta ialah 4 cm dan jarak sebenar ialah 2 km. Tukar km kepada cm dengan mendarab 100 000, kemudian permudahkan.',
    ],
    rule: ['1 km = 100 000 cm', '1 km = 100 000 cm'],
    work: [
      step('Convert 2 km to cm', 'Tukar 2 km kepada cm', '2 km = 2 × 100 000 = 200 000 cm'),
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '4 : 200 000'),
      step('Divide both sides by 4', 'Bahagi kedua-dua belah dengan 4', '1 : 50 000'),
    ],
    why: [
      '`2 km = 200 000 cm`, and `4 : 200 000 = 1 : 50 000`. `1 : 500` only multiplied by 1000 instead of 100 000.',
      '`2 km = 200 000 cm`, dan `4 : 200 000 = 1 : 50 000`. `1 : 500` hanya mendarab dengan 1000 dan bukan 100 000.',
    ],
  },

  // 6. Find drawing length (reduction)
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '24 m', h: '16 m', title: L('Field', 'Padang') }, { w: 'x cm', h: '4 cm', size: 'small', title: L('Drawing', 'Lukisan') }, '1 : 400'),
    prompt: [
      'A rectangular field of length **24 m** is drawn using a scale of **1 : 400**. Find the **length on the drawing**, `x`, in **cm**.',
      'Sebuah padang segi empat tepat sepanjang **24 m** dilukis menggunakan skala **1 : 400**. Cari **panjang pada lukisan**, `x`, dalam **cm**.',
    ],
    options: ['6 cm', '9.6 cm', '60 cm', '0.06 cm'],
    hints: [
      ['Convert `24 m` to centimetres first.', 'Tukar `24 m` kepada sentimeter dahulu.'],
      ['Drawing length = Actual length ÷ 400.', 'Panjang lukisan = Panjang sebenar ÷ 400.'],
    ],
    guide: [
      'Scale 1 : 400 means 1 cm on the drawing equals 400 cm in reality. Convert 24 m to cm, then divide by 400.',
      'Skala 1 : 400 bermaksud 1 cm pada lukisan bersamaan 400 cm sebenar. Tukar 24 m kepada cm, kemudian bahagi dengan 400.',
    ],
    rule: ['Drawing length = {Actual length}/{n}', 'Panjang lukisan = {Panjang sebenar}/{n}'],
    work: [
      step('Convert 24 m to cm', 'Tukar 24 m kepada cm', '24 m = 2400 cm'),
      step('Divide by n = 400', 'Bahagi dengan n = 400', 'x = {2400}/{400}'),
      step('Simplify', 'Permudahkan', 'x = 6 cm'),
    ],
    why: [
      '`2400 ÷ 400 = 6 cm`. `0.06 cm` forgot to convert m to cm, and `60 cm` divided by 40 instead of 400.',
      '`2400 ÷ 400 = 6 cm`. `0.06 cm` terlupa menukar m kepada cm, dan `60 cm` membahagi dengan 40 dan bukan 400.',
    ],
  },

  // 7. Find drawing length (enlargement 1 : 1/n)
  {
    sp: 1, tag: 'advance',
    prompt: [
      'A microchip part is **1.5 cm** long. It is drawn to a scale of **1 : {1}/{5}**. Calculate the **length of the part on the scale drawing**.',
      'Suatu komponen mikrocip panjangnya **1.5 cm**. Ia dilukis dengan skala **1 : {1}/{5}**. Hitung **panjang komponen pada lukisan berskala**.',
    ],
    options: ['7.5 cm', '0.3 cm', '6.5 cm', '15 cm'],
    hints: [
      ['Scale `1 : {1}/{5}` is an enlargement, so the drawing must be larger than 1.5 cm.', 'Skala `1 : {1}/{5}` ialah pembesaran, maka lukisan mesti lebih besar daripada 1.5 cm.'],
      ['Divide by `{1}/{5}`, which is the same as multiplying by 5.', 'Bahagi dengan `{1}/{5}`, sama seperti mendarab dengan 5.'],
    ],
    guide: [
      'With scale 1 : 1/5, the drawing is 5 times larger than the object. Multiply 1.5 cm by 5.',
      'Dengan skala 1 : 1/5, lukisan adalah 5 kali lebih besar daripada objek. Darab 1.5 cm dengan 5.',
    ],
    rule: ['Drawing = Actual ÷ {1}/{5} = Actual × 5', 'Lukisan = Sebenar ÷ {1}/{5} = Sebenar × 5'],
    work: [
      step('Use the scale ratio', 'Gunakan nisbah skala', '{Drawing}/{1.5} = {1}/{{1}/{5}}'),
      step('Multiply by 5', 'Darab dengan 5', ['Drawing = 1.5 × 5', 'Lukisan = 1.5 × 5']),
      step('Calculate', 'Hitung', '7.5 cm'),
    ],
    why: [
      '`1.5 × 5 = 7.5 cm`. `0.3 cm` divided by 5 instead of multiplying (treating an enlargement as a reduction).',
      '`1.5 × 5 = 7.5 cm`. `0.3 cm` membahagi dengan 5 dan bukannya mendarab (menganggap pembesaran sebagai pengecilan).',
    ],
  },

  // 8. Find actual length in metres from plan
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: 'L m', h: '8 m', title: L('Room', 'Bilik') }, { w: '7.5 cm', h: '4 cm', size: 'small', title: L('Floor plan', 'Pelan lantai') }, '1 : 200'),
    prompt: [
      '**Diagram 1** shows a floor plan drawn to a scale of **1 : 200**. If the length of the room on the plan is **7.5 cm**, find its **actual length**, `L`, in **metres**.',
      '**Rajah 1** menunjukkan pelan lantai yang dilukis dengan skala **1 : 200**. Jika panjang bilik pada pelan ialah **7.5 cm**, cari **panjang sebenarnya**, `L`, dalam **meter**.',
    ],
    options: ['15 m', '150 m', '1.5 m', '37.5 m'],
    hints: [
      ['Actual length = drawing length × 200 (this gives cm).', 'Panjang sebenar = panjang lukisan × 200 (ini dalam cm).'],
      ['Divide the answer in cm by 100 to convert to metres.', 'Bahagi jawapan dalam cm dengan 100 untuk menukar kepada meter.'],
    ],
    guide: [
      'Scale 1 : 200 means multiply 7.5 cm by 200 to get the actual length in cm, then divide by 100 for metres.',
      'Skala 1 : 200 bermaksud darab 7.5 cm dengan 200 untuk mendapat panjang sebenar dalam cm, kemudian bahagi 100 untuk meter.',
    ],
    rule: ['Actual length = Drawing × n', 'Panjang sebenar = Lukisan × n'],
    work: [
      step('Multiply drawing length by 200', 'Darab panjang lukisan dengan 200', 'L = 7.5 × 200 = 1500 cm'),
      step('Convert cm to metres (÷ 100)', 'Tukar cm kepada meter (÷ 100)', 'L = {1500}/{100} = 15 m'),
    ],
    why: [
      '`7.5 × 200 = 1500 cm = 15 m`. `150 m` only divided by 10, and `1.5 m` divided by 1000.',
      '`7.5 × 200 = 1500 cm = 15 m`. `150 m` hanya membahagi dengan 10, dan `1.5 m` membahagi dengan 1000.',
    ],
  },

  // 9. Find actual distance in km from a map
  {
    sp: 1, tag: 'advance',
    figure: map(
      [{ id: 'A', x: 50, y: 98, name: 'A' }, { id: 'B', x: 165, y: 42, name: 'B' }, { id: 'C', x: 280, y: 92, name: 'C' }],
      [{ from: 'A', to: 'B', label: '3 cm' }, { from: 'B', to: 'C', label: '5 cm' }],
      L('Scale 1 : 250 000', 'Skala 1 : 250 000'),
    ),
    prompt: [
      'On the map in **Diagram 1** (scale **1 : 250 000**), the route from **A to B** is **3 cm** and **B to C** is **5 cm**. Find the **total actual distance** from A to C via B, in **km**.',
      'Pada peta dalam **Rajah 1** (skala **1 : 250 000**), laluan dari **A ke B** ialah **3 cm** dan **B ke C** ialah **5 cm**. Cari **jumlah jarak sebenar** dari A ke C melalui B, dalam **km**.',
    ],
    options: ['20 km', '200 km', '2 km', '12.5 km'],
    hints: [
      ['First add the two map lengths: `3 + 5 = 8 cm`.', 'Mula-mula tambah kedua-dua panjang peta: `3 + 5 = 8 cm`.'],
      ['Multiply by 250 000 to get cm, then divide by 100 000 to get km.', 'Darab dengan 250 000 untuk cm, kemudian bahagi dengan 100 000 untuk km.'],
    ],
    guide: [
      'Total map distance is 3 + 5 = 8 cm. Since 1 : 250 000 means 1 cm = 2.5 km, multiply 8 by 2.5 km.',
      'Jumlah jarak peta ialah 3 + 5 = 8 cm. Kerana 1 : 250 000 bermaksud 1 cm = 2.5 km, darab 8 dengan 2.5 km.',
    ],
    rule: ['1 : 250 000 → 1 cm = 2.5 km', '1 : 250 000 → 1 cm = 2.5 km'],
    work: [
      step('Find total map length', 'Cari jumlah panjang peta', '3 + 5 = 8 cm'),
      step('Multiply by 250 000', 'Darab dengan 250 000', '8 × 250 000 = 2 000 000 cm'),
      step('Convert cm to km (÷ 100 000)', 'Tukar cm kepada km (÷ 100 000)', '{2 000 000}/{100 000} = 20 km'),
    ],
    why: [
      '`8 × 2.5 km = 20 km`. `12.5 km` only used the 5 cm segment B to C.',
      '`8 × 2.5 km = 20 km`. `12.5 km` hanya menggunakan segmen 5 cm dari B ke C.',
    ],
  },

  // 10. Grid drawing: determine scale from grid
  {
    sp: 1, tag: 'refresh',
    figure: grid(8, 5, [[1, 1], [5, 1], [5, 4], [1, 4]], L('1 unit = 1 cm', '1 unit = 1 cm'), {
      label: L('Scale drawing on 1 cm grid', 'Lukisan berskala pada grid 1 cm'),
      note: L('Actual length = 20 cm', 'Panjang sebenar = 20 cm'),
    }),
    prompt: [
      '**Diagram 1** shows a scale drawing of a rectangle on a **1 cm × 1 cm grid**. If the **actual length** of the rectangle is **20 cm**, find the **scale** used.',
      '**Rajah 1** menunjukkan lukisan berskala sebuah segi empat tepat pada **grid 1 cm × 1 cm**. Jika **panjang sebenar** segi empat tepat itu ialah **20 cm**, cari **skala** yang digunakan.',
    ],
    options: ['1 : 5', '1 : 4', '1 : 20', '1 : {1}/{5}'],
    hints: [
      ['Count the horizontal grid squares along the length of the rectangle.', 'Kira petak grid mengufuk sepanjang panjang segi empat tepat itu.'],
      ['The drawing is 4 squares = 4 cm long, and the object is 20 cm long.', 'Lukisan itu ialah 4 petak = 4 cm panjang, dan objek ialah 20 cm panjang.'],
    ],
    guide: [
      'Count the grid squares for the length: 4 squares × 1 cm = 4 cm. Compare 4 cm (drawing) to 20 cm (actual).',
      'Kira petak grid bagi panjang: 4 petak × 1 cm = 4 cm. Bandingkan 4 cm (lukisan) dengan 20 cm (sebenar).',
    ],
    rule: ['Scale = Drawing length : Actual length', 'Skala = Panjang lukisan : Panjang sebenar'],
    work: [
      step('Read drawing length from the grid', 'Baca panjang lukisan daripada grid', ['4 squares × 1 cm = 4 cm', '4 petak × 1 cm = 4 cm']),
      step('Write Drawing : Actual', 'Tulis Lukisan : Sebenar', '4 cm : 20 cm'),
      step('Divide both sides by 4', 'Bahagi kedua-dua belah dengan 4', '1 : 5'),
    ],
    why: [
      '`4 : 20 = 1 : 5`. `1 : 4` mistakes the number of squares (4) for the scale factor.',
      '`4 : 20 = 1 : 5`. `1 : 4` tersilap menganggap bilangan petak (4) sebagai faktor skala.',
    ],
  },

  // 11. Grid size conversion
  {
    sp: 1, tag: 'advance',
    figure: grid(8, 4, [[1, 1], [7, 1], [7, 3], [1, 3]], L('Grid: 1 cm × 1 cm', 'Grid: 1 cm × 1 cm'), {
      label: L('Object P (6 cm × 2 cm)', 'Objek P (6 cm × 2 cm)'),
    }),
    prompt: [
      'Object **P** on the **1 cm grid** in **Diagram 1** has length **6 cm**. It is redrawn to a scale of **1 : 2** on a **0.5 cm grid**. How many **grid squares** long is the drawing?',
      'Objek **P** pada **grid 1 cm** dalam **Rajah 1** mempunyai panjang **6 cm**. Ia dilukis semula dengan skala **1 : 2** pada **grid 0.5 cm**. Berapakah **bilangan petak grid** panjang lukisan itu?',
    ],
    options: ['6 squares', '3 squares', '12 squares', '1.5 squares'],
    hints: [
      ['First find the drawing length in cm using the scale `1 : 2`.', 'Mula-mula cari panjang lukisan dalam cm menggunakan skala `1 : 2`.'],
      ['Then divide that cm length by `0.5 cm` per grid square.', 'Kemudian bahagi panjang dalam cm itu dengan `0.5 cm` setiap petak grid.'],
    ],
    guide: [
      'Two steps: scale 1 : 2 halves 6 cm to 3 cm, then each grid square is only 0.5 cm, so divide 3 by 0.5.',
      'Dua langkah: skala 1 : 2 menyeparuhkan 6 cm kepada 3 cm, kemudian setiap petak grid ialah 0.5 cm, maka bahagi 3 dengan 0.5.',
    ],
    rule: ['Grid squares = {Drawing length}/{Grid size}', 'Bilangan petak = {Panjang lukisan}/{Saiz grid}'],
    work: [
      step('Find drawing length (scale 1 : 2)', 'Cari panjang lukisan (skala 1 : 2)', '6 cm ÷ 2 = 3 cm'),
      step('Divide by grid size 0.5 cm', 'Bahagi dengan saiz grid 0.5 cm', '{3}/{0.5} = 6'),
    ],
    why: [
      '`3 cm ÷ 0.5 cm = 6` squares. `3 squares` forgot that the new grid has 0.5 cm squares instead of 1 cm squares.',
      '`3 cm ÷ 0.5 cm = 6` petak. `3 petak` terlupa bahawa grid baharu bersaiz 0.5 cm dan bukan 1 cm.',
    ],
  },

  // 12. Perimeter with scale drawing
  {
    sp: 1, tag: 'advance',
    figure: table(
      [['Quantity', 'Kuantiti'], ['Scale drawing', 'Lukisan berskala'], ['Object', 'Objek']],
      [['Length', 'Panjang'], '5 cm', '?'],
      [['Width', 'Lebar'], '3 cm', '?'],
      [['Scale', 'Skala'], '1 : 400', '—'],
    ),
    prompt: [
      '**Table 1** gives the dimensions of a rectangular garden on a scale drawing with scale **1 : 400**. Find the **actual perimeter** of the garden, in **m**.',
      '**Jadual 1** memberikan dimensi sebuah taman segi empat tepat pada lukisan berskala dengan skala **1 : 400**. Cari **perimeter sebenar** taman itu, dalam **m**.',
    ],
    options: ['64 m', '32 m', '16 m', '6400 m'],
    hints: [
      ['Find the perimeter on the drawing first: `2(5 + 3) = 16 cm`.', 'Cari perimeter pada lukisan dahulu: `2(5 + 3) = 16 cm`.'],
      ['Multiply by 400 to get cm, then divide by 100 to convert to metres.', 'Darab dengan 400 untuk cm, kemudian bahagi 100 untuk menukar kepada meter.'],
    ],
    guide: [
      'Perimeter scales by the same factor n as length. Find drawing perimeter (16 cm), multiply by 400, then convert to metres.',
      'Perimeter berskala dengan faktor n yang sama seperti panjang. Cari perimeter lukisan (16 cm), darab 400, kemudian tukar kepada meter.',
    ],
    rule: ['Actual perimeter = Drawing perimeter × n', 'Perimeter sebenar = Perimeter lukisan × n'],
    work: [
      step('Perimeter on the drawing', 'Perimeter pada lukisan', '2 × (5 + 3) = 16 cm'),
      step('Multiply by n = 400', 'Darab dengan n = 400', '16 × 400 = 6400 cm'),
      step('Convert cm to m', 'Tukar cm kepada m', '{6400}/{100} = 64 m'),
    ],
    why: [
      '`16 × 400 = 6400 cm = 64 m`. `32 m` used `5 + 3 = 8 cm` (half the perimeter), and `6400 m` forgot to convert cm to m.',
      '`16 × 400 = 6400 cm = 64 m`. `32 m` menggunakan `5 + 3 = 8 cm` (separuh perimeter), dan `6400 m` terlupa menukar cm kepada m.',
    ],
  },

  // 13. Area with scale drawing (n² trap!)
  {
    sp: 1, tag: 'advance',
    figure: pair({ w: 'Actual', h: 'Area = ?', title: L('Room', 'Bilik') }, { w: '4 cm', h: '3 cm', size: 'small', title: L('Plan', 'Pelan') }, '1 : 500'),
    prompt: [
      'On a plan of scale **1 : 500** (**Diagram 1**), a room measures **4 cm by 3 cm**. Calculate the **actual area** of the room, in **m²**.',
      'Pada pelan berskala **1 : 500** (**Rajah 1**), sebuah bilik berukuran **4 cm × 3 cm**. Hitung **luas sebenar** bilik itu, dalam **m²**.',
    ],
    options: ['300 m²', '60 m²', '30 m²', '3000 m²'],
    hints: [
      ['Convert each side to actual metres first: `1 cm` represents `500 cm = 5 m`.', 'Tukar setiap sisi kepada meter sebenar dahulu: `1 cm` mewakili `500 cm = 5 m`.'],
      ['Actual length = `4 × 5 = 20 m`, actual width = `3 × 5 = 15 m`. Multiply them.', 'Panjang sebenar = `4 × 5 = 20 m`, lebar sebenar = `3 × 5 = 15 m`. Darabkan.'],
    ],
    guide: [
      'Be careful: area scales by n², not n! The safest method is to convert both 4 cm and 3 cm to actual metres first, then multiply.',
      'Berhati-hati: luas berskala dengan n², bukan n! Cara paling selamat ialah tukar kedua-dua 4 cm dan 3 cm kepada meter sebenar dahulu, kemudian darab.',
    ],
    rule: ['Actual area = Actual length × Actual width', 'Luas sebenar = Panjang sebenar × Lebar sebenar'],
    work: [
      step('Scale in metres: 1 cm → 5 m', 'Skala dalam meter: 1 cm → 5 m', '500 cm = 5 m'),
      step('Find actual length and width', 'Cari panjang dan lebar sebenar', ['20 m and 15 m', '20 m dan 15 m']),
      step('Multiply to get area', 'Darab untuk mendapat luas', '20 × 15 = 300 m²'),
    ],
    why: [
      '`20 m × 15 m = 300 m²`. `60 m²` only multiplied the drawing area (`12 cm²`) by `5` instead of `5² = 25`.',
      '`20 m × 15 m = 300 m²`. `60 m²` hanya mendarab luas lukisan (`12 cm²`) dengan `5` dan bukannya `5² = 25`.',
    ],
  },

  // 14. Problem solving: map + speed/time
  {
    sp: 1, tag: 'advance',
    prompt: [
      'On a map with scale **1 : 400 000**, the road from Town X to Town Y is **15 cm** long. A car travels at **80 km/h**. How long does the **journey** take?',
      'Pada peta berskala **1 : 400 000**, jalan dari Bandar X ke Bandar Y ialah **15 cm**. Sebuah kereta memandu pada laju **80 km/j**. Berapa lamakah **perjalanan** itu?',
    ],
    options: [
      ['45 minutes', '45 minit'],
      ['1 hour 20 minutes', '1 jam 20 minit'],
      ['30 minutes', '30 minit'],
      ['1 hour 15 minutes', '1 jam 15 minit'],
    ],
    hints: [
      ['Find the actual distance in km: `1 cm` on the map = `4 km`.', 'Cari jarak sebenar dalam km: `1 cm` pada peta = `4 km`.'],
      ['Distance = `15 × 4 = 60 km`. Then `Time = Distance ÷ Speed`.', 'Jarak = `15 × 4 = 60 km`. Kemudian `Masa = Jarak ÷ Laju`.'],
    ],
    guide: [
      'First convert the map length (15 cm) to actual km using 1 : 400 000 (1 cm = 4 km), then divide distance by speed 80 km/h.',
      'Mula-mula tukar panjang peta (15 cm) kepada km sebenar menggunakan 1 : 400 000 (1 cm = 4 km), kemudian bahagi jarak dengan laju 80 km/j.',
    ],
    rule: ['Time = {Distance}/{Speed}', 'Masa = {Jarak}/{Laju}'],
    work: [
      step('Convert scale: 1 cm → km', 'Tukar skala: 1 cm → km', '400 000 cm = 4 km'),
      step('Find actual distance', 'Cari jarak sebenar', '15 × 4 = 60 km'),
      step('Divide distance by speed', 'Bahagi jarak dengan laju', ['{60}/{80} = {3}/{4} h = 45 min', '{60}/{80} = {3}/{4} jam = 45 minit']),
    ],
    why: [
      '`60 km ÷ 80 km/h = 0.75 h = 45 minutes`. `1 hour 20 minutes` divided speed by distance (`80 ÷ 60`) upside down.',
      '`60 km ÷ 80 km/j = 0.75 jam = 45 minit`. `1 jam 20 minit` membahagi laju dengan jarak (`80 ÷ 60`) secara terbalik.',
    ],
  },
]

const PRACTICE = [
  // 15. Identify scale type (1 : 1)
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '5 cm', h: '3 cm', size: 'small' }, { w: '5 cm', h: '3 cm', size: 'small' }, '1 : 1'),
    prompt: [
      '**Diagram 1** shows an object and its scale drawing. What does a scale of **1 : 1** mean?',
      '**Rajah 1** menunjukkan satu objek dan lukisan berskalanya. Apakah maksud skala **1 : 1**?',
    ],
    options: [
      ['The drawing is the exact same size as the object', 'Lukisan sama saiz tepat dengan objek'],
      ['The drawing is twice the size of the object', 'Lukisan dua kali saiz objek'],
      ['The drawing is half the size of the object', 'Lukisan separuh saiz objek'],
      ['The drawing is 100 times smaller than the object', 'Lukisan 100 kali lebih kecil daripada objek'],
    ],
    hints: [
      ['Compare `n = 1` with 1 in `1 : n`.', 'Bandingkan `n = 1` dengan 1 dalam `1 : n`.'],
      ['1 cm on the drawing represents 1 cm on the object.', '1 cm pada lukisan mewakili 1 cm pada objek.'],
    ],
    guide: [
      'When n = 1, drawing length equals object length — full size (no enlargement or reduction).',
      'Apabila n = 1, panjang lukisan sama dengan panjang objek — saiz penuh (tiada pembesaran atau pengecilan).',
    ],
    rule: ['Scale 1 : 1 → Drawing = Object', 'Skala 1 : 1 → Lukisan = Objek'],
    work: [
      step('Read the ratio', 'Baca nisbah', ['1 cm drawing : 1 cm object', '1 cm lukisan : 1 cm objek']),
      step('Compare sizes', 'Bandingkan saiz', ['5 cm = 5 cm (same size)', '5 cm = 5 cm (sama saiz)']),
    ],
    why: [
      'A `1 : 1` scale means every 1 unit on the drawing equals 1 unit on the object, so both have the exact same size.',
      'Skala `1 : 1` bermaksud setiap 1 unit pada lukisan bersamaan 1 unit pada objek, jadi kedua-duanya sama saiz tepat.',
    ],
  },

  // 16. Simple reduction scale
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '20 cm', h: '10 cm' }, { w: '4 cm', h: '2 cm', size: 'small' }, '1 : n'),
    prompt: [
      'In **Diagram 1**, a rectangle of length **20 cm** is drawn with length **4 cm**. State the **scale** in the form **1 : n**.',
      'Dalam **Rajah 1**, sebuah segi empat tepat panjang **20 cm** dilukis dengan panjang **4 cm**. Nyatakan **skala** dalam bentuk **1 : n**.',
    ],
    options: ['1 : 5', '5 : 1', '1 : {1}/{5}', '1 : 16'],
    hints: [
      ['Write `Drawing : Object = 4 : 20`.', 'Tulis `Lukisan : Objek = 4 : 20`.'],
      ['Divide both numbers by 4.', 'Bahagi kedua-dua nombor dengan 4.'],
    ],
    guide: [
      'Put drawing (4 cm) first and object (20 cm) second, then divide both by 4.',
      'Letak lukisan (4 cm) dahulu dan objek (20 cm) kedua, kemudian bahagi kedua-duanya dengan 4.',
    ],
    rule: ['Scale = Drawing : Object', 'Skala = Lukisan : Objek'],
    work: [
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '4 : 20'),
      step('Divide by 4', 'Bahagi dengan 4', '1 : 5'),
    ],
    why: [
      '`4 : 20 = 1 : 5`. `1 : 16` subtracted 4 from 20 instead of dividing.',
      '`4 : 20 = 1 : 5`. `1 : 16` menolak 4 daripada 20 dan bukannya membahagi.',
    ],
  },

  // 17. Enlargement scale 1 : 1/3
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '2.5 cm', h: '2 cm', size: 'small' }, { w: '7.5 cm', h: '6 cm', size: 'big' }, '1 : n'),
    prompt: [
      '**Diagram 1** shows a small badge of width **2.5 cm** enlarged to **7.5 cm**. Express the **scale** in the form **1 : n**.',
      '**Rajah 1** menunjukkan lencana kecil berlebar **2.5 cm** dibesarkan kepada **7.5 cm**. Ungkapkan **skala** dalam bentuk **1 : n**.',
    ],
    options: ['1 : {1}/{3}', '1 : 3', '3 : 1', '1 : {1}/{2}'],
    hints: [
      ['Drawing : Object = `7.5 : 2.5`.', 'Lukisan : Objek = `7.5 : 2.5`.'],
      ['Divide both sides by `7.5`. Notice `2.5 / 7.5 = 1/3`.', 'Bahagi kedua-dua belah dengan `7.5`. Perhatikan `2.5 / 7.5 = 1/3`.'],
    ],
    guide: [
      'Because the drawing (7.5 cm) is larger than the object (2.5 cm), n must be a fraction less than 1.',
      'Kerana lukisan (7.5 cm) lebih besar daripada objek (2.5 cm), n mestilah pecahan kurang daripada 1.',
    ],
    rule: ['Scale = 1 : {Object}/{Drawing}', 'Skala = 1 : {Objek}/{Lukisan}'],
    work: [
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '7.5 : 2.5'),
      step('Divide both sides by 7.5', 'Bahagi kedua-dua belah dengan 7.5', '1 : {2.5}/{7.5}'),
      step('Simplify', 'Permudahkan', '1 : {1}/{3}'),
    ],
    why: [
      '`7.5 : 2.5 = 1 : {1}/{3}`. `1 : 3` would shrink the badge instead of enlarging it.',
      '`7.5 : 2.5 = 1 : {1}/{3}`. `1 : 3` akan mengecilkan lencana dan bukannya membesarkannya.',
    ],
  },

  // 18. Scale with mm and cm
  {
    sp: 1, tag: 'advance',
    prompt: [
      'A tiny screw of actual length **8 mm** is drawn with length **4 cm**. Find the **scale** used in the form **1 : n**.',
      'Sebatang skru halus sepanjang **8 mm** dilukis dengan panjang **4 cm**. Cari **skala** yang digunakan dalam bentuk **1 : n**.',
    ],
    options: ['1 : {1}/{5}', '1 : 5', '1 : 2', '1 : {1}/{2}'],
    hints: [
      ['Convert `4 cm` to mm (`1 cm = 10 mm`).', 'Tukar `4 cm` kepada mm (`1 cm = 10 mm`).'],
      ['Simplify `40 mm : 8 mm` by dividing both by 40.', 'Permudahkan `40 mm : 8 mm` dengan membahagi kedua-duanya dengan 40.'],
    ],
    guide: [
      'Match the units first: 4 cm = 40 mm. Then Drawing : Object = 40 : 8, and divide by 40.',
      'Samakan unit dahulu: 4 cm = 40 mm. Maka Lukisan : Objek = 40 : 8, dan bahagi dengan 40.',
    ],
    rule: ['1 cm = 10 mm', '1 cm = 10 mm'],
    work: [
      step('Convert 4 cm to mm', 'Tukar 4 cm kepada mm', '4 cm = 40 mm'),
      step('Write Drawing : Object', 'Tulis Lukisan : Objek', '40 : 8'),
      step('Divide by 40', 'Bahagi dengan 40', '1 : {8}/{40} = 1 : {1}/{5}'),
    ],
    why: [
      '`40 : 8 = 1 : {1}/{5}`. `1 : 2` ignored the different units (`4` vs `8`).',
      '`40 : 8 = 1 : {1}/{5}`. `1 : 2` mengabaikan unit yang berbeza (`4` vs `8`).',
    ],
  },

  // 19. Scale with cm and m
  {
    sp: 1, tag: 'refresh',
    figure: pair({ w: '12 m', h: '8 m', title: L('Classroom', 'Bilik darjah') }, { w: '6 cm', h: '4 cm', size: 'small', title: L('Plan', 'Pelan') }, '1 : n'),
    prompt: [
      'In **Diagram 1**, a classroom wall of **12 m** is drawn as **6 cm** on a plan. Find the **scale** of the plan.',
      'Dalam **Rajah 1**, dinding bilik darjah sepanjang **12 m** dilukis sebagai **6 cm** pada pelan. Cari **skala** pelan itu.',
    ],
    options: ['1 : 200', '1 : 2', '1 : 20', '1 : 2000'],
    hints: [
      ['Convert `12 m` to `1200 cm`.', 'Tukar `12 m` kepada `1200 cm`.'],
      ['Divide `6 : 1200` by 6.', 'Bahagi `6 : 1200` dengan 6.'],
    ],
    guide: [
      'Change 12 m into centimetres (1200 cm) so both sides share cm, then simplify 6 : 1200.',
      'Tukar 12 m kepada sentimeter (1200 cm) supaya kedua-dua belah dalam cm, kemudian permudahkan 6 : 1200.',
    ],
    rule: ['1 m = 100 cm', '1 m = 100 cm'],
    work: [
      step('Convert 12 m to cm', 'Tukar 12 m kepada cm', '12 × 100 = 1200 cm'),
      step('Simplify 6 : 1200', 'Permudahkan 6 : 1200', '1 : 200'),
    ],
    why: [
      '`6 : 1200 = 1 : 200`. `1 : 2` did not convert metres to centimetres.',
      '`6 : 1200 = 1 : 200`. `1 : 2` tidak menukar meter kepada sentimeter.',
    ],
  },

  // 20. Map scale from table
  {
    sp: 1, tag: 'advance',
    figure: table(
      [['Map', 'Peta'], ['Map length', 'Panjang peta'], ['Actual distance', 'Jarak sebenar']],
      ['P', '5 cm', '15 km'],
    ),
    prompt: [
      'Based on **Table 1**, **5 cm** on Map P represents an actual distance of **15 km**. Find the **scale** of Map P.',
      'Berdasarkan **Jadual 1**, **5 cm** pada Peta P mewakili jarak sebenar **15 km**. Cari **skala** Peta P.',
    ],
    options: ['1 : 300 000', '1 : 30 000', '1 : 3000', '1 : 3 000 000'],
    hints: [
      ['First find what `1 cm` represents in km: `15 ÷ 5 = 3 km`.', 'Mula-mula cari apa yang diwakili `1 cm` dalam km: `15 ÷ 5 = 3 km`.'],
      ['Convert `3 km` to cm by multiplying by `100 000`.', 'Tukar `3 km` kepada cm dengan mendarab `100 000`.'],
    ],
    guide: [
      '5 cm → 15 km means 1 cm → 3 km. Since 1 km = 100 000 cm, 3 km = 300 000 cm.',
      '5 cm → 15 km bermaksud 1 cm → 3 km. Kerana 1 km = 100 000 cm, 3 km = 300 000 cm.',
    ],
    rule: ['1 km = 100 000 cm', '1 km = 100 000 cm'],
    work: [
      step('Find km per 1 cm', 'Cari km bagi setiap 1 cm', '15 ÷ 5 = 3 km'),
      step('Convert 3 km to cm', 'Tukar 3 km kepada cm', '3 × 100 000 = 300 000 cm'),
      step('Write the scale', 'Tulis skala', '1 : 300 000'),
    ],
    why: [
      '`1 cm = 3 km = 300 000 cm`, giving `1 : 300 000`. `1 : 3000` converted to metres instead of centimetres.',
      '`1 cm = 3 km = 300 000 cm`, memberi `1 : 300 000`. `1 : 3000` menukar kepada meter dan bukan sentimeter.',
    ],
  },

  // 21. Find drawing length (reduction, same units)
  {
    sp: 1, tag: 'refresh',
    figure: pair({ shape: 'tri', w: '36 cm', h: '27 cm' }, { shape: 'tri', w: 'y cm', h: '9 cm', size: 'small' }, '1 : 3'),
    prompt: [
      '**Diagram 1** shows a triangle drawn to a scale of **1 : 3**. If the actual base is **36 cm**, find `y`.',
      '**Rajah 1** menunjukkan sebuah segi tiga yang dilukis dengan skala **1 : 3**. Jika tapak sebenar ialah **36 cm**, cari `y`.',
    ],
    options: ['12 cm', '108 cm', '9 cm', '18 cm'],
    hints: [
      ['Scale `1 : 3` is a reduction, so divide the actual length by 3.', 'Skala `1 : 3` ialah pengecilan, maka bahagi panjang sebenar dengan 3.'],
      ['Compute `36 ÷ 3`.', 'Hitung `36 ÷ 3`.'],
    ],
    guide: [
      'Every 3 cm on the object becomes 1 cm on the drawing. Divide 36 cm by 3.',
      'Setiap 3 cm pada objek menjadi 1 cm pada lukisan. Bahagi 36 cm dengan 3.',
    ],
    rule: ['Drawing = {Object}/{n}', 'Lukisan = {Objek}/{n}'],
    work: [
      step('Divide actual base by 3', 'Bahagi tapak sebenar dengan 3', 'y = {36}/{3}'),
      step('Calculate', 'Hitung', 'y = 12 cm'),
    ],
    why: [
      '`36 ÷ 3 = 12 cm`. `108 cm` multiplied by 3 instead of dividing.',
      '`36 ÷ 3 = 12 cm`. `108 cm` mendarab dengan 3 dan bukannya membahagi.',
    ],
  },

  // 22. Find drawing length in cm from km on a map
  {
    sp: 1, tag: 'advance',
    prompt: [
      'The actual distance between two bridges is **12 km**. What is their distance on a map with scale **1 : 200 000**, in **cm**?',
      'Jarak sebenar antara dua buah jambatan ialah **12 km**. Berapakah jaraknya pada peta berskala **1 : 200 000**, dalam **cm**?',
    ],
    options: ['6 cm', '24 cm', '0.6 cm', '60 cm'],
    hints: [
      ['On a `1 : 200 000` map, `1 cm` represents `2 km`.', 'Pada peta `1 : 200 000`, `1 cm` mewakili `2 km`.'],
      ['Divide `12 km` by `2 km/cm`.', 'Bahagi `12 km` dengan `2 km/cm`.'],
    ],
    guide: [
      'Convert 200 000 cm to 2 km so the scale reads 1 cm = 2 km, then divide 12 km by 2.',
      'Tukar 200 000 cm kepada 2 km supaya skala dibaca 1 cm = 2 km, kemudian bahagi 12 km dengan 2.',
    ],
    rule: ['Map length = {Actual distance}/{Scale km per cm}', 'Panjang peta = {Jarak sebenar}/{km per cm}'],
    work: [
      step('Convert 200 000 cm to km', 'Tukar 200 000 cm kepada km', '{200 000}/{100 000} = 2 km'),
      step('Divide 12 km by 2 km', 'Bahagi 12 km dengan 2 km', '{12}/{2} = 6 cm'),
    ],
    why: [
      '`12 ÷ 2 = 6 cm`. `24 cm` multiplied by 2 instead of dividing.',
      '`12 ÷ 2 = 6 cm`. `24 cm` mendarab dengan 2 dan bukannya membahagi.',
    ],
  },

  // 23. Find actual length from enlargement drawing
  {
    sp: 1, tag: 'advance',
    figure: pair({ w: 'p cm', h: '1.5 cm', size: 'small', title: L('Insect', 'Serangga') }, { w: '12 cm', h: '6 cm', size: 'big', title: L('Drawing', 'Lukisan') }, '1 : {1}/{4}'),
    prompt: [
      '**Diagram 1** shows a drawing of an insect using the scale **1 : {1}/{4}**. If the drawing is **12 cm** long, find the **actual length**, `p`, of the insect.',
      '**Rajah 1** menunjukkan lukisan seekor serangga menggunakan skala **1 : {1}/{4}**. Jika panjang lukisan ialah **12 cm**, cari **panjang sebenar**, `p`, serangga itu.',
    ],
    options: ['3 cm', '48 cm', '4 cm', '8 cm'],
    hints: [
      ['Scale `1 : {1}/{4}` means the drawing is 4 times larger than the insect.', 'Skala `1 : {1}/{4}` bermaksud lukisan 4 kali lebih besar daripada serangga.'],
      ['Multiply the drawing length by `{1}/{4}` (divide by 4).', 'Darab panjang lukisan dengan `{1}/{4}` (bahagi dengan 4).'],
    ],
    guide: [
      'Actual length = Drawing length × n. Here n = 1/4, so multiply 12 cm by 1/4.',
      'Panjang sebenar = Panjang lukisan × n. Di sini n = 1/4, maka darab 12 cm dengan 1/4.',
    ],
    rule: ['Actual = Drawing × n', 'Sebenar = Lukisan × n'],
    work: [
      step('Multiply drawing length by n = {1}/{4}', 'Darab panjang lukisan dengan n = {1}/{4}', 'p = 12 × {1}/{4}'),
      step('Simplify', 'Permudahkan', 'p = 3 cm'),
    ],
    why: [
      '`12 × {1}/{4} = 3 cm`. `48 cm` multiplied by 4, making the insect larger than its enlarged drawing!',
      '`12 × {1}/{4} = 3 cm`. `48 cm` mendarab dengan 4, menjadikan serangga lebih besar daripada lukisan pembesarannya!',
    ],
  },

  // 24. Find actual distance on a map
  {
    sp: 1, tag: 'refresh',
    figure: map(
      [{ id: 'J', x: 64, y: 68, name: 'J' }, { id: 'K', x: 264, y: 68, name: 'K' }],
      [{ from: 'J', to: 'K', label: '7 cm' }],
      L('Scale 1 : 50 000', 'Skala 1 : 50 000'),
    ),
    prompt: [
      'On the map in **Diagram 1** (scale **1 : 50 000**), the distance between J and K is **7 cm**. Find the **actual distance**, in **km**.',
      'Pada peta dalam **Rajah 1** (skala **1 : 50 000**), jarak antara J dan K ialah **7 cm**. Cari **jarak sebenar**, dalam **km**.',
    ],
    options: ['3.5 km', '35 km', '0.35 km', '350 km'],
    hints: [
      ['Multiply `7 cm × 50 000 = 350 000 cm`.', 'Darab `7 cm × 50 000 = 350 000 cm`.'],
      ['Divide by `100 000` to convert cm to km.', 'Bahagi dengan `100 000` untuk menukar cm kepada km.'],
    ],
    guide: [
      'Multiply 7 cm by 50 000 to get cm, then divide by 100 000 (shift decimal 5 places left) to get km.',
      'Darab 7 cm dengan 50 000 untuk mendapat cm, kemudian bahagi dengan 100 000 (anjak titik perpuluhan 5 tempat ke kiri) untuk km.',
    ],
    rule: ['Actual = Drawing × n,  1 km = 100 000 cm', 'Sebenar = Lukisan × n,  1 km = 100 000 cm'],
    work: [
      step('Multiply by 50 000', 'Darab dengan 50 000', '7 × 50 000 = 350 000 cm'),
      step('Convert cm to km (÷ 100 000)', 'Tukar cm kepada km (÷ 100 000)', '{350 000}/{100 000} = 3.5 km'),
    ],
    why: [
      '`350 000 ÷ 100 000 = 3.5 km`. `35 km` divided by 10 000 instead of 100 000.',
      '`350 000 ÷ 100 000 = 3.5 km`. `35 km` membahagi dengan 10 000 dan bukan 100 000.',
    ],
  },

  // 25. Grid enlargement
  {
    sp: 1, tag: 'refresh',
    figure: grid(8, 5, [[1, 1], [4, 1], [4, 3], [1, 3]], L('1 unit = 1 cm', '1 unit = 1 cm'), {
      label: L('Object (3 cm × 2 cm)', 'Objek (3 cm × 2 cm)'),
    }),
    prompt: [
      'The rectangle in **Diagram 1** measures **3 cm × 2 cm**. If it is redrawn on a **1 cm grid** using a scale of **1 : {1}/{2}**, what are the **new dimensions**?',
      'Segi empat tepat dalam **Rajah 1** berukuran **3 cm × 2 cm**. Jika dilukis semula pada **grid 1 cm** menggunakan skala **1 : {1}/{2}**, apakah **dimensi baharunya**?',
    ],
    options: ['6 cm × 4 cm', '1.5 cm × 1 cm', '5 cm × 4 cm', '9 cm × 4 cm'],
    hints: [
      ['Scale `1 : {1}/{2}` doubles every side length.', 'Skala `1 : {1}/{2}` menggandakan dua setiap panjang sisi.'],
      ['Multiply both 3 cm and 2 cm by 2.', 'Darab kedua-dua 3 cm dan 2 cm dengan 2.'],
    ],
    guide: [
      'Scale 1 : 1/2 is an enlargement by factor 2. Multiply both length and width by 2.',
      'Skala 1 : 1/2 ialah pembesaran dengan faktor 2. Darab kedua-dua panjang dan lebar dengan 2.',
    ],
    rule: ['Drawing side = Object side × 2', 'Sisi lukisan = Sisi objek × 2'],
    work: [
      step('Double the length', 'Gandakan panjang', '3 × 2 = 6 cm'),
      step('Double the width', 'Gandakan lebar', '2 × 2 = 4 cm'),
    ],
    why: [
      '`6 cm × 4 cm`. `1.5 cm × 1 cm` halved the sides (that would be `1 : 2`), and `5 cm × 4 cm` added 2 instead of multiplying.',
      '`6 cm × 4 cm`. `1.5 cm × 1 cm` menyeparuhkan sisi (itu ialah `1 : 2`), dan `5 cm × 4 cm` menambah 2 dan bukan mendarab.',
    ],
  },

  // 26. Grid size change (2 cm grid)
  {
    sp: 1, tag: 'advance',
    figure: grid(6, 4, [[1, 1], [5, 1], [5, 3], [1, 3]], L('Grid: 2 cm × 2 cm', 'Grid: 2 cm × 2 cm'), {
      label: L('Drawing on 2 cm grid', 'Lukisan pada grid 2 cm'),
    }),
    prompt: [
      '**Diagram 1** shows a scale drawing on a **2 cm × 2 cm grid** using scale **1 : 100**. What is the **actual length** of the longer side, in **m**?',
      '**Rajah 1** menunjukkan lukisan berskala pada **grid 2 cm × 2 cm** menggunakan skala **1 : 100**. Berapakah **panjang sebenar** sisi yang lebih panjang, dalam **m**?',
    ],
    options: ['8 m', '4 m', '16 m', '800 m'],
    hints: [
      ['The longer side spans 4 grid squares, and each square is `2 cm`.', 'Sisi yang lebih panjang merangkumi 4 petak grid, dan setiap petak ialah `2 cm`.'],
      ['Drawing length = `4 × 2 = 8 cm`. Now multiply by 100 and convert to metres.', 'Panjang lukisan = `4 × 2 = 8 cm`. Sekarang darab dengan 100 dan tukar kepada meter.'],
    ],
    guide: [
      'Read the grid carefully: 4 squares × 2 cm = 8 cm on the drawing. With scale 1 : 100, 1 cm = 1 m, so 8 cm = 8 m.',
      'Baca grid dengan teliti: 4 petak × 2 cm = 8 cm pada lukisan. Dengan skala 1 : 100, 1 cm = 1 m, maka 8 cm = 8 m.',
    ],
    rule: ['Drawing length = squares × grid size', 'Panjang lukisan = petak × saiz grid'],
    work: [
      step('Find drawing length in cm', 'Cari panjang lukisan dalam cm', '4 × 2 cm = 8 cm'),
      step('Apply scale 1 : 100', 'Gunakan skala 1 : 100', '8 × 100 = 800 cm = 8 m'),
    ],
    why: [
      '`4 × 2 cm = 8 cm → 800 cm = 8 m`. `4 m` forgot that each grid square is 2 cm wide.',
      '`4 × 2 cm = 8 cm → 800 cm = 8 m`. `4 m` terlupa bahawa setiap petak grid berlebar 2 cm.',
    ],
  },

  // 27. Angles in scale drawing
  {
    sp: 1, tag: 'refresh',
    figure: pair({ shape: 'tri', w: '9 cm', h: '12 cm' }, { shape: 'tri', w: '3 cm', h: '4 cm', size: 'small' }, '1 : 3'),
    prompt: [
      'An object triangle has an interior angle of **60°**. It is redrawn using a scale of **1 : 3** (**Diagram 1**). What is the size of the **corresponding angle** on the scale drawing?',
      'Sebuah segi tiga objek mempunyai sudut pedalaman **60°**. Ia dilukis semula menggunakan skala **1 : 3** (**Rajah 1**). Berapakah saiz **sudut sepadan** pada lukisan berskala?',
    ],
    options: ['60°', '20°', '180°', '30°'],
    hints: [
      ['A scale drawing is geometrically similar to the object.', 'Lukisan berskala adalah serupa secara geometri dengan objek.'],
      ['Lengths change by the scale factor, but what happens to angles?', 'Panjang berubah mengikut faktor skala, tetapi apa berlaku kepada sudut?'],
    ],
    guide: [
      'Scale drawings preserve shape — all corresponding angles stay exactly the same!',
      'Lukisan berskala mengekalkan bentuk — semua sudut sepadan kekal sama tepat!',
    ],
    rule: ['Corresponding angles are always equal', 'Sudut sepadan sentiasa sama'],
    work: [
      step('Identify the property of scale drawings', 'Kenal pasti sifat lukisan berskala', ['Lengths scale, angles do not change', 'Panjang berubah skala, sudut tidak berubah']),
      step('State the angle', 'Nyatakan sudut', '60°'),
    ],
    why: [
      'Angles never change in a scale drawing, so the angle stays **60°**. `20°` wrongly divided 60° by 3.',
      'Sudut tidak pernah berubah dalam lukisan berskala, maka sudut kekal **60°**. `20°` tersilap membahagi 60° dengan 3.',
    ],
  },

  // 28. Area of a square on a plan
  {
    sp: 1, tag: 'advance',
    prompt: [
      'A square park has an **actual area** of **1600 m²**. It is drawn on a map with scale **1 : 500**. Find the **side length** of the park on the map, in **cm**.',
      'Sebuah taman berbentuk segi empat sama mempunyai **luas sebenar** **1600 m²**. Ia dilukis pada peta berskala **1 : 500**. Cari **panjang sisi** taman itu pada peta, dalam **cm**.',
    ],
    options: ['8 cm', '3.2 cm', '4 cm', '16 cm'],
    hints: [
      ['First find the actual side of the square: `√(1600) = 40 m`.', 'Mula-mula cari sisi sebenar segi empat sama: `√(1600) = 40 m`.'],
      ['Convert `40 m` to `4000 cm`, then divide by `500`.', 'Tukar `40 m` kepada `4000 cm`, kemudian bahagi dengan `500`.'],
    ],
    guide: [
      'Work from area to side length first (√1600 = 40 m), convert 40 m to 4000 cm, then divide by 500.',
      'Cari panjang sisi daripada luas dahulu (√1600 = 40 m), tukar 40 m kepada 4000 cm, kemudian bahagi dengan 500.',
    ],
    rule: ['Side = √(Area),  Drawing = {Actual}/{n}', 'Sisi = √(Luas),  Lukisan = {Sebenar}/{n}'],
    work: [
      step('Find actual side length', 'Cari panjang sisi sebenar', '√(1600) = 40 m'),
      step('Convert 40 m to cm', 'Tukar 40 m kepada cm', '40 × 100 = 4000 cm'),
      step('Divide by n = 500', 'Bahagi dengan n = 500', '{4000}/{500} = 8 cm'),
    ],
    why: [
      '`√(1600) = 40 m = 4000 cm`, and `4000 ÷ 500 = 8 cm`. `3.2 cm` divided area 1600 directly by 500.',
      '`√(1600) = 40 m = 4000 cm`, dan `4000 ÷ 500 = 8 cm`. `3.2 cm` membahagi luas 1600 terus dengan 500.',
    ],
  },

  // 29. Comparing two scales (which gives a larger drawing?)
  {
    sp: 1, tag: 'advance',
    figure: table(
      [['Plan', 'Pelan'], ['P', 'P'], ['Q', 'Q'], ['R', 'R'], ['S', 'S']],
      [['Scale', 'Skala'], '1 : 50', '1 : 200', '1 : 100', '1 : 500'],
    ),
    prompt: [
      '**Table 1** shows four different scales used to draw the same house. Which plan produces the **largest** drawing of the house?',
      '**Jadual 1** menunjukkan empat skala berbeza yang digunakan untuk melukis rumah yang sama. Pelan manakah menghasilkan lukisan rumah yang **paling besar**?',
    ],
    options: ['P', 'S', 'Q', 'R'],
    hints: [
      ['Compare how many cm of the house each `1 cm` on the drawing represents.', 'Bandingkan berapa cm rumah yang diwakili oleh setiap `1 cm` pada lukisan.'],
      ['A smaller `n` means less shrinking — so the drawing comes out bigger.', '`n` yang lebih kecil bermaksud pengecilan yang lebih sedikit — jadi lukisan menjadi lebih besar.'],
    ],
    guide: [
      'In 1 : n, dividing by a smaller n leaves a larger drawing. Compare 50, 100, 200 and 500.',
      'Dalam 1 : n, membahagi dengan n yang lebih kecil menghasilkan lukisan lebih besar. Bandingkan 50, 100, 200 dan 500.',
    ],
    rule: ['Smaller n in 1 : n → Larger drawing', 'Nilai n lebih kecil dalam 1 : n → Lukisan lebih besar'],
    work: [
      step('Test with a 1000 cm wall', 'Uji dengan dinding 1000 cm', 'P: {1000}/{50} = 20 cm'),
      step('Compare with S', 'Bandingkan dengan S', 'S: {1000}/{500} = 2 cm'),
      step('Pick the largest drawing', 'Pilih lukisan terbesar', 'P (1 : 50)'),
    ],
    why: [
      'Plan **P** (`1 : 50`) shrinks the house by only 50 times, producing the largest drawing. Plan **S** (`1 : 500`) produces the smallest.',
      'Pelan **P** (`1 : 50`) hanya mengecilkan rumah 50 kali, menghasilkan lukisan paling besar. Pelan **S** (`1 : 500`) menghasilkan yang paling kecil.',
    ],
  },
]

const pools = poolsFor(4, OBJECTIVE, PRACTICE)
export const MT3C4_QUESTIONS = pools.questions
export const MT3C4_QIDS = pools.qids
export const MT3C4_SETS = pools.sets
export const MT3C4_PRACTICE_QIDS = pools.practiceQids

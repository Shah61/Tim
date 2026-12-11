// KSSR Matematik Tahun 5 (Semakan 2017) — Upper-Primary Studio activities.
// Covers all 8 chapters and every single content standard (38 standards: 1.1 – 8.3).
const task = (sk, id, kind, model, title, ask, hint, why) => ({ sk, id, kind, ...model, title, ask, hint, why })

export const activities = [
  /* ===================== TOPIC 1: WHOLE NUMBERS & BASIC OPERATIONS ===================== */
  task('1.1', 'num1m', 'place6', { num: 482915, hi: 0, choices: [40000, 400000, 4000], goal: 400000 },
    ['Numbers to 1 000 000', 'Nombor hingga 1 000 000'],
    ['Examine the 6-digit place-value table for 482 915. What is the digit value of 4?', 'Teliti jadual nilai tempat 6 digit bagi 482 915. Apakah nilai digit bagi 4?'],
    ['4 sits in the Hundred Thousands (Ratus Ribu) column.', '4 berada di lajur Ratus Ribu.'],
    ['4 × 100 000 = 400 000.', '4 × 100 000 = 400 000.']),

  task('1.2', 'primes5', 'sort', { items: ['13', '15', '19', '21'], labels: [['Prime', 'Nombor perdana'], ['Not prime', 'Bukan perdana']], map: { '13': 0, '19': 0, '15': 1, '21': 1 }, goal: 4 },
    ['Prime numbers', 'Nombor perdana'],
    ['Classify each number as Prime (only 2 factors: 1 and itself) or Not prime.', 'Kelaskan setiap nombor kepada Nombor perdana (hanya 2 faktor) atau Bukan perdana.'],
    ['Check divisibility by 3: 15 = 3 × 5 and 21 = 3 × 7.', 'Semak kebolehbahagian dengan 3: 15 = 3 × 5 dan 21 = 3 × 7.'],
    ['13 and 19 are prime; 15 and 21 are divisible by 3.', '13 dan 19 ialah nombor perdana; 15 dan 21 boleh dibahagi dengan 3.']),

  task('1.3', 'est5', 'sequence', { values: ['Jar A: 120 000', '→', 'Jar B (quarter):', null], goal: '30 000', choices: ['30 000', '60 000', '240 000'] },
    ['Estimation', 'Penganggaran'],
    ['Tank A holds 120 000 mℓ. Tank B is a quarter full. Estimate Tank B.', 'Tangki A berisi 120 000 mℓ. Tangki B suku penuh. Anggarkan Tangki B.'],
    ['Divide 120 000 by 4.', 'Bahagi 120 000 dengan 4.'],
    ['120 000 ÷ 4 = 30 000 mℓ.', '120 000 ÷ 4 = 30 000 mℓ.']),

  task('1.4', 'round100k', 'round', { start: 300000, step: 10000, at: 360000, goal: 400000, choices: [300000, 400000] },
    ['Nearest hundred thousand', 'Ratus ribu terdekat'],
    ['Round 360 000 to the nearest hundred thousand.', 'Bundarkan 360 000 kepada ratus ribu terdekat.'],
    ['The ten-thousands digit is 6 (≥ 5), past the midpoint 350 000.', 'Digit puluh ribu ialah 6 (≥ 5), melepasi titik tengah 350 000.'],
    ['360 000 rounds up to 400 000.', '360 000 dibundarkan kepada 400 000.']),

  task('1.5', 'patdiv', 'sequence', { values: [800, 400, 200, null, 50], goal: 100, choices: [150, 100, 75] },
    ['Division pattern', 'Pola pembahagian'],
    ['Find the missing number in this decreasing pattern.', 'Cari nombor yang hilang dalam pola menurun ini.'],
    ['Each term is divided by 2: 800 → 400 → 200.', 'Setiap sebutan dibahagi dengan 2: 800 → 400 → 200.'],
    ['200 ÷ 2 = 100, and 100 ÷ 2 = 50.', '200 ÷ 2 = 100, dan 100 ÷ 2 = 50.']),

  task('1.6', 'ops5', 'lazim', { op: '×', a: 2450, b: 100, goal: 245000 },
    ['Multiply by 100', 'Darab dengan 100'],
    ['A warehouse ships 100 pallets of 2 450 tiles each. Find the total tiles.', 'Gudang menghantar 100 palet berisi 2 450 jubin setiap satu. Cari jumlah jubin.'],
    ['Multiplying by 100 appends two zeros.', 'Mendarab dengan 100 menambah dua sifar di belakang.'],
    ['2 450 × 100 = 245 000 tiles.', '2 450 × 100 = 245 000 keping jubin.']),

  task('1.7', 'brackets5', 'sequence', { values: ['(45 + 15)', '×', '4', '=', null], goal: 240, choices: [105, 240, 180] },
    ['Mixed ops with brackets', 'Operasi bergabung bertanda kurung'],
    ['Evaluate (45 + 15) × 4 by solving inside the brackets first.', 'Nilaikan (45 + 15) × 4 dengan menyelesaikan dalam kurungan dahulu.'],
    ['Brackets first: 45 + 15 = 60. Then multiply 60 × 4.', 'Kurungan dahulu: 45 + 15 = 60. Kemudian darab 60 × 4.'],
    ['60 × 4 = 240. Without brackets, 45 + 15 × 4 would be 105.', '60 × 4 = 240. Tanpa kurungan, 45 + 15 × 4 ialah 105.']),

  task('1.8', 'anu5', 'anu', { left: 'k × 8 = 96   →   k = ', right: '', goal: 12 },
    ['Unknown in multiplication', 'Anu dalam pendaraban'],
    ['Find the value of k if k × 8 = 96.', 'Cari nilai k jika k × 8 = 96.'],
    ['Undo multiplication by dividing: k = 96 ÷ 8.', 'Songsangkan pendaraban dengan membahagi: k = 96 ÷ 8.'],
    ['k = 96 ÷ 8 = 12. Check: 12 × 8 = 96.', 'k = 96 ÷ 8 = 12. Semak: 12 × 8 = 96.']),

  task('1.9', 'prob5', 'lazim', { op: '−', a: 125000, b: 48500, goal: 76500 },
    ['Population difference', 'Beza populasi'],
    ['Town A has 125 000 people and Town B has 48 500. Find the difference.', 'Bandar A ada 125 000 penduduk dan Bandar B ada 48 500. Cari bezanya.'],
    ['Subtract 125 000 − 48 500 with regrouping.', 'Tolak 125 000 − 48 500 dengan pengumpulan semula.'],
    ['125 000 − 48 500 = 76 500 people.', '125 000 − 48 500 = 76 500 orang penduduk.']),

  /* ===================== TOPIC 2: FRACTIONS, DECIMALS & PERCENTAGES ===================== */
  task('2.1', 'mulfrac', 'sequence', { values: ['1 1/2', '×', '20', '=', null], goal: 30, choices: [15, 25, 30] },
    ['Multiply mixed numbers', 'Darab nombor bercampur'],
    ['Calculate 1 1/2 × 20.', 'Hitung 1 1/2 × 20.'],
    ['Convert 1 1/2 to improper fraction 3/2, then compute (3/2) × 20.', 'Tukar 1 1/2 kepada pecahan tak wajar 3/2, kemudian hitung (3/2) × 20.'],
    ['3/2 × 20 = 3 × 10 = 30.', '3/2 × 20 = 3 × 10 = 30.']),

  task('2.2', 'decshift', 'sequence', { values: ['3.456', '×', '100', '=', null], goal: '345.6', choices: ['34.56', '345.6', '3456'] },
    ['Multiply decimals by 100', 'Darab perpuluhan dengan 100'],
    ['Calculate 3.456 × 100.', 'Hitung 3.456 × 100.'],
    ['Multiplying by 100 moves the decimal point 2 places to the right.', 'Mendarab dengan 100 menggerakkan titik perpuluhan 2 tempat ke kanan.'],
    ['3.456 × 100 = 345.6.', '3.456 × 100 = 345.6.']),

  task('2.3', 'pctover100', 'sequence', { values: ['120%', 'of', '50', '=', null], goal: 60, choices: [50, 60, 70] },
    ['Percentages beyond 100%', 'Peratusan melebihi 100%'],
    ['A runner increased her target to 120% of 50 km. Calculate 120% of 50.', 'Seorang pelari menaikkan sasaran kepada 120% daripada 50 km. Hitung 120% daripada 50.'],
    ['120% = 100% + 20%. 100% of 50 is 50, and 20% of 50 is 10.', '120% = 100% + 20%. 100% daripada 50 ialah 50, dan 20% ialah 10.'],
    ['120/100 × 50 = 60 km.', '120/100 × 50 = 60 km.']),

  task('2.4', 'fdpprob5', 'sequence', { values: ['1.35', '=', null, '%'], goal: 135, choices: [13.5, 135, 1350] },
    ['Decimal to percentage', 'Perpuluhan kepada peratus'],
    ['Express the decimal 1.35 as a percentage.', 'Ungkapkan perpuluhan 1.35 sebagai peratusan.'],
    ['Multiply by 100%: 1.35 × 100%.', 'Darab dengan 100%: 1.35 × 100%.'],
    ['1.35 × 100% = 135%.', '1.35 × 100% = 135%.']),

  /* ===================== TOPIC 3: MONEY ===================== */
  task('3.1', 'money5ops', 'lazim', { op: '+', a: 145000, b: 85500, prefix: 'RM', goal: 230500 },
    ['Add money to RM1M', 'Tambah wang hingga RM1 juta'],
    ['A school raised RM145 000 and received a RM85 500 grant. Find the total fund.', 'Sekolah mengumpul RM145 000 dan menerima geran RM85 500. Cari jumlah dana.'],
    ['Add 145 000 + 85 500 carefully.', 'Tambah 145 000 + 85 500 dengan teliti.'],
    ['RM145 000 + RM85 500 = RM230 500.', 'RM145 000 + RM85 500 = RM230 500.']),

  task('3.2', 'moneymix5', 'sequence', { values: ['(RM400 − RM150)', '×', '3', '=', null], goal: 'RM750', choices: ['RM250', 'RM750', 'RM1 050'] },
    ['Mixed money with brackets', 'Operasi bergabung wang'],
    ['Evaluate (RM400 − RM150) × 3.', 'Nilaikan (RM400 − RM150) × 3.'],
    ['Solve inside brackets first: 400 − 150 = 250, then multiply by 3.', 'Selesaikan dalam kurungan dahulu: 400 − 150 = 250, kemudian darab 3.'],
    ['RM250 × 3 = RM750.', 'RM250 × 3 = RM750.']),

  task('3.3', 'interest5', 'tablepick', {
    head: [['Principal', 'Prinsipal'], ['Rate/yr', 'Kadar/thn'], ['Simple interest (1 yr)', 'Faedah mudah (1 thn)']],
    rows: [['RM4 000', '3%', '?']],
    choices: ['RM12', 'RM120', 'RM1 200'],
    goal: 1,
  },
    ['Simple interest', 'Faedah mudah'],
    ['RM4 000 is saved at 3% simple interest per year. Calculate the interest earned in 1 year.', 'RM4 000 disimpan pada kadar faedah mudah 3% setahun. Hitung faedah dalam 1 tahun.'],
    ['3% of RM4 000 = (3 / 100) × 4 000.', '3% daripada RM4 000 = (3 / 100) × 4 000.'],
    ['3 × 40 = RM120 interest in Year 1.', '3 × 40 = RM120 faedah pada Tahun 1.']),

  task('3.4', 'creditdebt', 'tablepick', {
    head: [['Option', 'Pilihan'], ['Total paid', 'Jumlah dibayar']],
    rows: [[['Cash', 'Tunai'], 'RM1 200'], [['Credit (12 × RM115)', 'Kredit (12 × RM115)'], 'RM1 380']],
    choices: ['RM180 extra', 'RM115 extra', 'RM1 200 extra'],
    goal: 0,
  },
    ['Credit & debt', 'Kredit & hutang'],
    ['Buying a laptop on credit costs RM1 380 instead of RM1 200 cash. How much extra is paid?', 'Membeli komputer riba secara kredit berharga RM1 380 berbanding RM1 200 tunai. Berapa lebihan dibayar?'],
    ['Subtract the cash price from the credit total: 1 380 − 1 200.', 'Tolak harga tunai daripada jumlah kredit: 1 380 − 1 200.'],
    ['RM1 380 − RM1 200 = RM180 extra (interest/finance charge).', 'RM1 380 − RM1 200 = RM180 lebihan (caj faedah).']),

  task('3.5', 'moneyprob5', 'lazim', { op: '÷', a: 4500, b: 9, prefix: 'RM', goal: 500 },
    ['Equal sponsorship', 'Tajaan sama rata'],
    ['RM4 500 is shared equally among 9 school clubs. How much does each club get?', 'RM4 500 dibahagi sama rata kepada 9 kelab sekolah. Berapa setiap kelab dapat?'],
    ['Use 45 ÷ 9 = 5, then attach the two zeros.', 'Guna 45 ÷ 9 = 5, kemudian sertakan dua sifar.'],
    ['RM4 500 ÷ 9 = RM500 per club.', 'RM4 500 ÷ 9 = RM500 setiap kelab.']),

  /* ===================== TOPIC 4: TIME ===================== */
  task('4.1', 'dur5', 'sequence', { values: ['12 May', '→', '19 May', 'Duration:', null], goal: '7 days', choices: ['6 days', '7 days', '8 days'] },
    ['Duration in days', 'Tempoh dalam hari'],
    ['A book fair runs from 12 May morning to 19 May morning. How many days is that?', 'Pesta buku berlangsung dari pagi 12 Mei hingga pagi 19 Mei. Berapa hari tempohnya?'],
    ['Subtract 19 − 12.', 'Tolak 19 − 12.'],
    ['19 − 12 = 7 days (1 full week).', '19 − 12 = 7 hari (1 minggu penuh).']),

  task('4.2', 'convtime5', 'sequence', { values: ['0.5 day', '=', null, 'hours'], goal: 12, choices: [6, 12, 30] },
    ['Decimal time conversion', 'Tukar masa perpuluhan'],
    ['Convert 0.5 day into hours (1 day = 24 hours).', 'Tukarkan 0.5 hari kepada jam (1 hari = 24 jam).'],
    ['0.5 × 24 hours = half of 24.', '0.5 × 24 jam = separuh daripada 24.'],
    ['0.5 × 24 = 12 hours.', '0.5 × 24 = 12 jam.']),

  task('4.3', 'timeops5', 'sequence', { values: ['3/4 hour', '+', '25 min', '=', null], goal: '70 min', choices: ['55 min', '70 min', '85 min'] },
    ['Add fractional time', 'Tambah pecahan masa'],
    ['Calculate 3/4 hour + 25 minutes, in minutes.', 'Hitung 3/4 jam + 25 minit, dalam minit.'],
    ['Convert 3/4 hour = 45 minutes first, then add 25.', 'Tukar 3/4 jam = 45 minit dahulu, kemudian tambah 25.'],
    ['45 min + 25 min = 70 minutes (1 h 10 min).', '45 min + 25 min = 70 minit (1 jam 10 minit).']),

  task('4.4', 'timeprob5', 'sequence', { values: ['1.5 centuries', '=', null, 'years'], goal: 150, choices: [15, 105, 150] },
    ['Centuries to years', 'Abad kepada tahun'],
    ['A heritage building is 1.5 centuries old. How many years old is it?', 'Sebuah bangunan warisan berusia 1.5 abad. Berapa tahunkah usianya?'],
    ['1 century = 100 years, so multiply 1.5 × 100.', '1 abad = 100 tahun, maka darab 1.5 × 100.'],
    ['1.5 × 100 = 150 years old.', '1.5 × 100 = 150 tahun.']),

  /* ===================== TOPIC 5: MEASUREMENT ===================== */
  task('5.1', 'len5', 'sequence', { values: ['2.4 km', '=', null, 'm'], goal: 2400, choices: [240, 2400, 2040] },
    ['Decimal km to m', 'Perpuluhan km kepada m'],
    ['Convert 2.4 km into metres.', 'Tukarkan 2.4 km kepada meter.'],
    ['Multiply by 1 000 (shift decimal point 3 places right).', 'Darab dengan 1 000 (anjak titik perpuluhan 3 tempat ke kanan).'],
    ['2.4 × 1 000 = 2 400 m.', '2.4 × 1 000 = 2 400 m.']),

  task('5.2', 'mass5', 'sequence', { values: ['3/5 kg', '=', null, 'g'], goal: 600, choices: [350, 600, 750] },
    ['Fraction kg to g', 'Pecahan kg kepada g'],
    ['Convert 3/5 kg of sugar into grams.', 'Tukarkan 3/5 kg gula kepada gram.'],
    ['1/5 of 1 000 g = 200 g. Multiply by 3.', '1/5 daripada 1 000 g = 200 g. Darab dengan 3.'],
    ['3/5 × 1 000 g = 600 g.', '3/5 × 1 000 g = 600 g.']),

  task('5.3', 'vol5', 'sequence', { values: ['1 1/4 ℓ', '=', null, 'mℓ'], goal: 1250, choices: [1140, 1250, 1400] },
    ['Mixed number ℓ to mℓ', 'Nombor bercampur ℓ kepada mℓ'],
    ['Express 1 1/4 ℓ in millilitres.', 'Nyatakan 1 1/4 ℓ dalam mililiter.'],
    ['1 ℓ = 1 000 mℓ and 1/4 ℓ = 250 mℓ.', '1 ℓ = 1 000 mℓ dan 1/4 ℓ = 250 mℓ.'],
    ['1 000 + 250 = 1 250 mℓ.', '1 000 + 250 = 1 250 mℓ.']),

  task('5.4', 'measprob5', 'sequence', { values: ['1.8 m', '÷', '6', '=', null], goal: '30 cm', choices: ['3 cm', '30 cm', '300 cm'] },
    ['Cutting a plank', 'Memotong papan'],
    ['A 1.8 m wooden plank is cut into 6 equal pieces. Find each piece in cm.', 'Papan sepanjang 1.8 m dipotong kepada 6 bahagian sama. Cari panjang setiap satu dalam cm.'],
    ['Convert 1.8 m = 180 cm first, then divide by 6.', 'Tukar 1.8 m = 180 cm dahulu, kemudian bahagi dengan 6.'],
    ['180 cm ÷ 6 = 30 cm.', '180 cm ÷ 6 = 30 cm.']),

  /* ===================== TOPIC 6: SPACE ===================== */
  task('6.1', 'poly5', 'tablepick', {
    head: [['Polygon', 'Poligon'], ['Sides', 'Sisi'], ['Axes of symmetry', 'Paksi simetri']],
    rows: [[['Regular pentagon', 'Pentagon sekata'], '5', '5'], [['Regular octagon', 'Oktagon sekata'], '8', '?']],
    choices: ['4', '8', '16'],
    goal: 1,
  },
    ['Regular polygons', 'Poligon sekata'],
    ['How many axes of symmetry does a regular octagon (8 equal sides) have?', 'Berapakah paksi simetri bagi oktagon sekata (8 sisi sama panjang)?'],
    ['For any regular polygon, axes of symmetry = number of sides.', 'Bagi sebarang poligon sekata, bilangan paksi simetri = bilangan sisi.'],
    ['A regular octagon has 8 axes of symmetry.', 'Oktagon sekata mempunyai 8 paksi simetri.']),

  task('6.2', 'intangle5', 'geom5', { show: 'hex', choices: ['90°', '108°', '120°'], goal: 2 },
    ['Interior angles', 'Sudut pedalaman'],
    ['Each interior angle of a regular hexagon (6 equal sides) measures:', 'Setiap sudut pedalaman bagi heksagon sekata (6 sisi sama) berukuran:'],
    ['Equilateral triangle = 60°, square = 90°, pentagon = 108°, hexagon = ?.', 'Segi tiga sama sisi = 60°, segi empat sama = 90°, pentagon = 108°, heksagon = ?.'],
    ['Every interior angle of a regular hexagon is 120°.', 'Setiap sudut pedalaman heksagon sekata ialah 120°.']),

  task('6.3', 'combarea', 'geom5', { show: 'lshape', choices: ['36 cm²', '44 cm²', '60 cm²'], goal: 1 },
    ['Area of combined shapes', 'Luas gabungan bentuk'],
    ['Find the TOTAL AREA of this combined shape (8 cm × 4 cm rectangle + 4 cm × 3 cm extension).', 'Cari JUMLAH LUAS gabungan bentuk ini (segi empat tepat 8 cm × 4 cm + sambungan 4 cm × 3 cm).'],
    ['Split into two rectangles: (8 × 4) + (4 × 3).', 'Bahagikan kepada dua segi empat tepat: (8 × 4) + (4 × 3).'],
    ['32 cm² + 12 cm² = 44 cm².', '32 cm² + 12 cm² = 44 cm².']),

  task('6.4', 'combvol', 'geom5', { show: 'twoblock', choices: ['48 cm³', '72 cm³', '96 cm³'], goal: 1 },
    ['Volume of combined solids', 'Isi padu gabungan pepejal'],
    ['A 3 cm cube (27 cm³) sits beside a cuboid of 5 cm × 3 cm × 3 cm (45 cm³). Total volume?', 'Kubus 3 cm (27 cm³) bersebelahan kuboid 5 cm × 3 cm × 3 cm (45 cm³). Jumlah isi padu?'],
    ['Add both volumes: 27 + 45.', 'Tambah kedua-dua isi padu: 27 + 45.'],
    ['27 cm³ + 45 cm³ = 72 cm³.', '27 cm³ + 45 cm³ = 72 cm³.']),

  task('6.5', 'spaceprob5', 'sequence', { values: ['Square (side 6 cm)', '→', 'Perimeter:', null], goal: '24 cm', choices: ['12 cm', '24 cm', '36 cm'] },
    ['Perimeter check', 'Semak perimeter'],
    ['Find the perimeter of a square with side 6 cm.', 'Cari perimeter sebuah segi empat sama bersisi 6 cm.'],
    ['Perimeter = 4 × side (36 cm² would be the area!).', 'Perimeter = 4 × sisi (36 cm² ialah luas!).'],
    ['4 × 6 cm = 24 cm.', '4 × 6 cm = 24 cm.']),

  /* ===================== TOPIC 7: COORDINATES, RATIO & PROPORTION ===================== */
  task('7.1', 'dist5', 'sequence', { values: ['A(1, 2)', '→', 'B(6, 5)', 'Horizontal:', null], goal: '5 units', choices: ['3 units', '5 units', '7 units'] },
    ['Horizontal distance', 'Jarak mengufuk'],
    ['Find the HORIZONTAL distance from point A(1, 2) to point B(6, 5).', 'Cari jarak MENGUFUK dari titik A(1, 2) ke titik B(6, 5).'],
    ['Horizontal distance is the difference in x-coordinates: 6 − 1.', 'Jarak mengufuk ialah beza koordinat-x: 6 − 1.'],
    ['6 − 1 = 5 units horizontally (and 5 − 2 = 3 units vertically).', '6 − 1 = 5 unit mengufuk (dan 5 − 2 = 3 unit mencancang).']),

  task('7.2', 'ratio5', 'sequence', { values: ['Boys : Girls = 2 : 5', '→', 'Boys = 10, Girls =', null], goal: 25, choices: [15, 20, 25] },
    ['Ratio a : b', 'Nisbah a : b'],
    ['The ratio of boys to girls is 2 : 5. If there are 10 boys, how many girls are there?', 'Nisbah lelaki kepada perempuan ialah 2 : 5. Jika ada 10 lelaki, berapa orang perempuan?'],
    ['2 parts = 10, so 1 part = 5. Now find 5 parts!', '2 bahagian = 10, maka 1 bahagian = 5. Sekarang cari 5 bahagian!'],
    ['5 × 5 = 25 girls.', '5 × 5 = 25 orang perempuan.']),

  task('7.3', 'prop5', 'sequence', { values: ['5 pens = RM15', '→', '8 pens =', null], goal: 'RM24', choices: ['RM20', 'RM24', 'RM30'] },
    ['Proportion', 'Kadaran'],
    ['5 gel pens cost RM15. Calculate the cost of 8 gel pens.', '5 batang pen gel berharga RM15. Hitung harga 8 batang pen gel.'],
    ['1 pen = RM15 ÷ 5 = RM3. Then 8 × RM3.', '1 pen = RM15 ÷ 5 = RM3. Kemudian 8 × RM3.'],
    ['8 × RM3 = RM24.', '8 × RM3 = RM24.']),

  task('7.4', 'coordprob5', 'sequence', { values: ['P(2, 1) + 4 right, 3 up', '=', null], goal: '(6, 4)', choices: ['(5, 5)', '(6, 4)', '(4, 6)'] },
    ['Move on a grid', 'Pergerakan pada grid'],
    ['Start at P(2, 1). Move 4 units right and 3 units up. What are the new coordinates?', 'Mula di P(2, 1). Gerak 4 unit ke kanan dan 3 unit ke atas. Apakah koordinat baharunya?'],
    ['Add 4 to x (2 + 4 = 6) and add 3 to y (1 + 3 = 4).', 'Tambah 4 pada x (2 + 4 = 6) dan tambah 3 pada y (1 + 3 = 4).'],
    ['New position is (6, 4).', 'Kedudukan baharu ialah (6, 4).']),

  /* ===================== TOPIC 8: DATA HANDLING ===================== */
  task('8.1', 'pie5', 'tablepick', {
    head: [['Club', 'Kelab'], ['Percentage', 'Peratus']],
    rows: [[['Science', 'Sains'], '40%'], [['Art', 'Seni'], '35%'], [['Music', 'Muzik'], '?']],
    choices: ['15%', '25%', '35%'],
    goal: 1,
  },
    ['Pie chart percentages', 'Peratusan carta pai'],
    ['A full pie chart totals 100%. Science is 40% and Art is 35%. Find Music.', 'Carta pai penuh berjumlah 100%. Sains ialah 40% dan Seni ialah 35%. Cari Muzik.'],
    ['Subtract 40% + 35% = 75% from 100%.', 'Tolak 40% + 35% = 75% daripada 100%.'],
    ['100% − 75% = 25% chose Music.', '100% − 75% = 25% memilih Muzik.']),

  task('8.2', 'stats5', 'sequence', { values: ['Data: 4, 6, 6, 8, 11', '→', 'Mean =', null], goal: 7, choices: [6, 7, 8] },
    ['Mode, Median, Mean & Range', 'Mod, Median, Min & Julat'],
    ['Find the MEAN (average) of the five scores: 4, 6, 6, 8, 11.', 'Cari MIN (purata) bagi lima markah ini: 4, 6, 6, 8, 11.'],
    ['Add all 5 numbers (4+6+6+8+11 = 35), then divide by 5.', 'Tambah semua 5 nombor (4+6+6+8+11 = 35), kemudian bahagi dengan 5.'],
    ['Mean = 35 ÷ 5 = 7. (Mode = 6, Median = 6, Range = 11 − 4 = 7.)', 'Min = 35 ÷ 5 = 7. (Mod = 6, Median = 6, Julat = 11 − 4 = 7.)']),

  task('8.3', 'dataprob5', 'sequence', { values: ['Data: 12, 18, 15, 29, 14', '→', 'Range =', null], goal: 17, choices: [12, 17, 29] },
    ['Find the range', 'Cari julat'],
    ['Find the RANGE of the daily temperatures (°C): 12, 18, 15, 29, 14.', 'Cari JULAT bagi data ini: 12, 18, 15, 29, 14.'],
    ['Range = Maximum value − Minimum value = 29 − 12.', 'Julat = Nilai maksimum − Nilai minimum = 29 − 12.'],
    ['29 − 12 = 17.', '29 − 12 = 17.']),
]

export const tasksFor = (chapter) => activities.filter((a) => Number(a.sk[0]) === chapter)

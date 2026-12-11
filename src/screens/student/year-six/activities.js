// KSSR Matematik Tahun 6 (Semakan 2017) — Exam-Ready Upper-Primary Studio activities.
// Covers all 8 chapters and every single content standard (25 standards: 1.1 – 8.3).
const task = (sk, id, kind, model, title, ask, hint, why) => ({ sk, id, kind, ...model, title, ask, hint, why })

export const activities = [
  /* ===================== TOPIC 1: WHOLE NUMBERS & BASIC OPERATIONS ===================== */
  task('1.1', 'num10m', 'sequence', { values: ['3 450 000', '=', null, 'million'], goal: '3.45', choices: ['0.345', '3.45', '34.5'] },
    ['Numbers up to 10 000 000', 'Nombor hingga 10 000 000'],
    ['Express 3 450 000 as a decimal of a million.', 'Nyatakan 3 450 000 sebagai perpuluhan juta.'],
    ['Divide by 1 000 000 (shift decimal point 6 places left).', 'Bahagi dengan 1 000 000 (anjak titik perpuluhan 6 tempat ke kiri).'],
    ['3 450 000 ÷ 1 000 000 = 3.45 million.', '3 450 000 ÷ 1 000 000 = 3.45 juta.']),

  task('1.2', 'fracmil', 'sequence', { values: ['3/4 million', '=', null], goal: '750 000', choices: ['250 000', '750 000', '75 000'] },
    ['Fractions of a million', 'Pecahan juta'],
    ['Convert 3/4 million into a whole number.', 'Tukarkan 3/4 juta kepada nombor bulat.'],
    ['1/4 of 1 000 000 is 250 000. Multiply by 3.', '1/4 daripada 1 000 000 ialah 250 000. Darab dengan 3.'],
    ['3/4 × 1 000 000 = 750 000.', '3/4 × 1 000 000 = 750 000.']),

  task('1.3', 'primecomp', 'sort', { items: ['17', '24', '29', '33'], labels: [['Prime', 'Perdana'], ['Composite', 'Gubahan']], map: { '17': 0, '29': 0, '24': 1, '33': 1 }, goal: 4 },
    ['Prime vs Composite', 'Nombor perdana vs Gubahan'],
    ['Classify each number as Prime (2 factors) or Composite (more than 2 factors).', 'Kelaskan setiap nombor kepada Nombor perdana atau Nombor gubahan.'],
    ['24 = 4 × 6 and 33 = 3 × 11, so both are composite.', '24 = 4 × 6 dan 33 = 3 × 11, maka kedua-duanya nombor gubahan.'],
    ['17 and 29 are prime; 24 and 33 are composite. (Note: 1 is neither!)', '17 dan 29 ialah perdana; 24 dan 33 ialah gubahan. (Nota: 1 bukan kedua-duanya!)']),

  task('1.4', 'milprob', 'sequence', { values: ['1.2 million', '+', '3/5 million', '=', null], goal: '1 800 000', choices: ['1 500 000', '1 800 000', '2 000 000'] },
    ['Operations with millions', 'Operasi melibatkan juta'],
    ['A city printed 1.2 million leaflets in January and 3/5 million in February. Total leaflets?', 'Sebuah bandar mencetak 1.2 juta risalah pada Januari dan 3/5 juta pada Februari. Jumlah risalah?'],
    ['1.2 million = 1 200 000 and 3/5 million = 600 000.', '1.2 juta = 1 200 000 dan 3/5 juta = 600 000.'],
    ['1 200 000 + 600 000 = 1 800 000 leaflets.', '1 200 000 + 600 000 = 1 800 000 helai risalah.']),

  /* ===================== TOPIC 2: FRACTIONS, DECIMALS & PERCENTAGES ===================== */
  task('2.1', 'divfrac', 'sequence', { values: ['3/4', '÷', '1/2', '=', null], goal: '1 1/2', choices: ['3/8', '1 1/2', '2/3'] },
    ['Dividing fractions', 'Pembahagian pecahan'],
    ['Calculate 3/4 ÷ 1/2 (remember: keep, change ÷ to ×, flip the second fraction).', 'Hitung 3/4 ÷ 1/2 (ingat: kekalkan, tukar ÷ kepada ×, songsangkan pecahan kedua).'],
    ['3/4 × 2/1 = 6/4 = 3/2 = 1 1/2.', '3/4 × 2/1 = 6/4 = 3/2 = 1 1/2.'],
    ['There are 1 1/2 halves inside 3/4. (3/8 multiplied without flipping!)', 'Terdapat 1 1/2 separuh di dalam 3/4. (3/8 mendarab tanpa menyongsangkan!)']),

  task('2.2', 'muldec', 'sequence', { values: ['2.4', '×', '1.5', '=', null], goal: '3.6', choices: ['0.36', '3.6', '36'] },
    ['Multiply decimals', 'Darab perpuluhan'],
    ['Calculate 2.4 × 1.5.', 'Hitung 2.4 × 1.5.'],
    ['Compute 24 × 15 = 360, then place 2 decimal places → 3.60.', 'Hitung 24 × 15 = 360, kemudian letakkan 2 tempat perpuluhan → 3.60.'],
    ['2.4 × 1.5 = 3.6.', '2.4 × 1.5 = 3.6.']),

  task('2.3', 'pctdisc', 'sequence', { values: ['RM200', '− 15% discount', '=', null], goal: 'RM170', choices: ['RM170', 'RM185', 'RM30'] },
    ['Percentage discount', 'Peratusan diskaun'],
    ['A bicycle priced at RM200 has a 15% discount. Find the selling price after discount.', 'Basikal berharga RM200 diberi diskaun 15%. Cari harga jualan selepas diskaun.'],
    ['Discount = 15% of RM200 = RM30. Subtract RM30 from RM200.', 'Diskaun = 15% daripada RM200 = RM30. Tolak RM30 daripada RM200.'],
    ['RM200 − RM30 = RM170.', 'RM200 − RM30 = RM170.']),

  task('2.4', 'mixfdp', 'sequence', { values: ['2.5', '+', '1/2 × 4', '=', null], goal: '4.5', choices: ['4.5', '6', '12'] },
    ['Mixed operations (FDP)', 'Operasi bergabung'],
    ['Solve 2.5 + 1/2 × 4 following order of operations.', 'Selesaikan 2.5 + 1/2 × 4 mengikut tertib operasi.'],
    ['Multiply first: 1/2 × 4 = 2. Then add 2.5 + 2.', 'Darab dahulu: 1/2 × 4 = 2. Kemudian tambah 2.5 + 2.'],
    ['2.5 + 2 = 4.5.', '2.5 + 2 = 4.5.']),

  task('2.5', 'fdpprob6', 'sequence', { values: ['4.8 ℓ', '÷', '0.6 ℓ', '=', null, 'cups'], goal: 8, choices: [0.8, 8, 80] },
    ['Dividing decimals', 'Bahagi perpuluhan'],
    ['4.8 ℓ of juice is poured into 0.6 ℓ cups. How many cups are filled?', '4.8 ℓ jus dituang ke dalam cawan 0.6 ℓ. Berapa cawan dapat diisi?'],
    ['Multiply both by 10 to remove decimals: 48 ÷ 6.', 'Darab kedua-duanya dengan 10: 48 ÷ 6.'],
    ['4.8 ÷ 0.6 = 48 ÷ 6 = 8 cups.', '4.8 ÷ 0.6 = 48 ÷ 6 = 8 cawan.']),

  /* ===================== TOPIC 3: MONEY ===================== */
  task('3.1', 'profit6', 'tablepick', {
    head: [['Cost price', 'Harga kos'], ['Selling price', 'Harga jual'], ['Profit %', '% Untung']],
    rows: [['RM80', 'RM100', '?']],
    choices: ['20%', '25%', '80%'],
    goal: 1,
  },
    ['Cost, profit & %', 'Kos, untung & %'],
    ['A jacket bought at RM80 is sold for RM100. Calculate the percentage profit.', 'Jaket dibeli pada harga RM80 dan dijual pada RM100. Hitung peratus keuntungan.'],
    ['Profit = RM20. Percentage profit = (Profit / Cost price) × 100% = (20 / 80) × 100%.', 'Untung = RM20. % Untung = (Untung / Harga kos) × 100% = (20 / 80) × 100%.'],
    ['20/80 = 1/4 = 25% profit (always divide by cost price, not selling price!).', '20/80 = 1/4 = 25% untung (sentiasa bahagi dengan harga kos!).']),

  task('3.2', 'takaful6', 'tablepick', {
    head: [['Purpose', 'Tujuan'], ['Example', 'Contoh']],
    rows: [[['Financial protection against risk', 'Perlindungan kewangan terhadap risiko'], ['Medical / Motor / Education', 'Perubatan / Motor / Pendidikan']]],
    choices: [['Insurance / Takaful', 'Insurans / Takaful'], ['Service tax', 'Cukai perkhidmatan'], ['Rebate', 'Rebat']],
    goal: 0,
  },
    ['Insurance & Takaful', 'Insurans & Takaful'],
    ['Which financial product protects families from unexpected medical or accident costs?', 'Produk kewangan manakah melindungi keluarga daripada kos perubatan atau kemalangan luar jangka?'],
    ['Think of risk protection with monthly premiums or contributions.', 'Fikirkan perlindungan risiko dengan bayaran premium atau sumbangan bulanan.'],
    ['Insurance and Takaful provide financial protection against unforeseen risks.', 'Insurans dan Takaful menyediakan perlindungan kewangan terhadap risiko luar jangka.']),

  task('3.3', 'tax6', 'sequence', { values: ['Bill RM150', '+ 6% service tax', '=', null], goal: 'RM159', choices: ['RM156', 'RM159', 'RM165'] },
    ['Service tax', 'Cukai perkhidmatan'],
    ['A restaurant bill is RM150 before 6% service tax. Find the final amount to pay.', 'Bil restoran ialah RM150 sebelum cukai perkhidmatan 6%. Cari jumlah bayaran akhir.'],
    ['6% of RM150 = (6 / 100) × 150 = RM9. Add RM9 to RM150.', '6% daripada RM150 = (6 / 100) × 150 = RM9. Tambah RM9 pada RM150.'],
    ['RM150 + RM9 = RM159.', 'RM150 + RM9 = RM159.']),

  /* ===================== TOPIC 4: TIME ===================== */
  task('4.1', 'timezone', 'tablepick', {
    head: [['City', 'Bandar'], ['Time Zone', 'Zon Masa'], ['Local Time', 'Waktu Tempatan']],
    rows: [['Kuala Lumpur', 'GMT +8', '20:00'], ['London', 'GMT +0', '?']],
    choices: ['12:00 (same day)', '04:00 (next day)', '16:00 (same day)'],
    goal: 0,
  },
    ['World time zones', 'Zon masa dunia'],
    ['Kuala Lumpur (GMT+8) is 8 hours ahead of London (GMT+0). If KL is 20:00, what time is London?', 'Kuala Lumpur (GMT+8) mendahului London (GMT+0) sebanyak 8 jam. Jika KL jam 20:00, pukul berapa di London?'],
    ['London is behind KL, so subtract 8 hours from 20:00.', 'London ketinggalan di belakang KL, maka tolak 8 jam daripada 20:00.'],
    ['20:00 − 8 hours = 12:00 noon on the same day.', '20:00 − 8 jam = 12:00 tengah hari pada hari sama.']),

  task('4.2', 'tzprob', 'tablepick', {
    head: [['City', 'Bandar'], ['Offset', 'Beza'], ['Time', 'Masa']],
    rows: [['Kuala Lumpur', 'GMT +8', '09:30'], ['Tokyo', 'GMT +9', '?']],
    choices: ['08:30', '10:30', '11:30'],
    goal: 1,
  },
    ['Ahead in time', 'Mendahului masa'],
    ['Tokyo (GMT+9) is 1 hour ahead of Kuala Lumpur (GMT+8). When KL is 09:30, find Tokyo’s time.', 'Tokyo (GMT+9) mendahului KL (GMT+8) sebanyak 1 jam. Apabila KL 09:30, cari waktu Tokyo.'],
    ['Since Tokyo is further east (+9 > +8), add 1 hour to 09:30.', 'Kerana Tokyo lebih ke timur (+9 > +8), tambah 1 jam kepada 09:30.'],
    ['09:30 + 1 hour = 10:30 in Tokyo.', '09:30 + 1 jam = 10:30 di Tokyo.']),

  /* ===================== TOPIC 5: MEASUREMENT ===================== */
  task('5.1', 'meas6', 'sequence', { values: ['3.5 kg', '→', '5 equal bags:', null], goal: '700 g', choices: ['70 g', '700 g', '7 kg'] },
    ['Combined measurement problem', 'Masalah sukatan'],
    ['3.5 kg of coffee beans are packed equally into 5 bags. Find the mass of 1 bag in grams.', '3.5 kg biji kopi dibungkus sama berat ke dalam 5 beg. Cari jisim 1 beg dalam gram.'],
    ['Convert 3.5 kg = 3 500 g first, then divide by 5.', 'Tukar 3.5 kg = 3 500 g dahulu, kemudian bahagi dengan 5.'],
    ['3 500 g ÷ 5 = 700 g per bag.', '3 500 g ÷ 5 = 700 g setiap beg.']),

  /* ===================== TOPIC 6: SPACE ===================== */
  task('6.1', 'poly6', 'tablepick', {
    head: [['Regular Polygon', 'Poligon Sekata'], ['Interior Angle', 'Sudut Pedalaman']],
    rows: [[['Equilateral triangle', 'Segi tiga sama sisi'], '60°'], [['Square', 'Segi empat sama'], '90°'], [['Regular pentagon', 'Pentagon sekata'], '?']],
    choices: ['100°', '108°', '120°'],
    goal: 1,
  },
    ['Angles in regular polygons', 'Sudut poligon sekata'],
    ['What is the size of each interior angle of a regular pentagon (5 equal sides)?', 'Berapakah saiz setiap sudut pedalaman bagi pentagon sekata (5 sisi sama)?'],
    ['Sum of interior angles of a pentagon is 540°. Divide 540° by 5.', 'Hasil tambah sudut pedalaman pentagon ialah 540°. Bahagi 540° dengan 5.'],
    ['540° ÷ 5 = 108°.', '540° ÷ 5 = 108°.']),

  task('6.2', 'circle6', 'geom6', { show: 'circle', choices: ['7 cm', '14 cm', '28 cm'], goal: 1 },
    ['Parts of a circle', 'Bahagian bulatan'],
    ['This circle has centre O and radius r = 7 cm. What is the length of its DIAMETER?', 'Bulatan ini berpusat O dan berjejari r = 7 cm. Berapakah panjang DIAMETERNYA?'],
    ['Diameter passes through the centre O and equals 2 × radius.', 'Diameter melalui pusat O dan bersamaan 2 × jejari.'],
    ['Diameter = 2 × 7 cm = 14 cm.', 'Diameter = 2 × 7 cm = 14 cm.']),

  task('6.3', 'spaceprob6', 'sequence', { values: ['Diameter = 24 cm', '→', 'Radius =', null], goal: '12 cm', choices: ['6 cm', '12 cm', '48 cm'] },
    ['Diameter to radius', 'Diameter kepada jejari'],
    ['A circular pizza pan has a diameter of 24 cm. Find its radius.', 'Loyang piza bulat berdiameter 24 cm. Cari jejarinya.'],
    ['Radius is half the diameter: 24 ÷ 2.', 'Jejari ialah separuh daripada diameter: 24 ÷ 2.'],
    ['24 cm ÷ 2 = 12 cm.', '24 cm ÷ 2 = 12 cm.']),

  /* ===================== TOPIC 7: COORDINATES, RATIO & PROPORTION ===================== */
  task('7.1', 'dist6', 'sequence', { values: ['Scale: 1 unit = 5 km', '→', '4 units =', null], goal: '20 km', choices: ['9 km', '20 km', '25 km'] },
    ['Grid distance with scale', 'Jarak grid berskala'],
    ['On a grid map, 1 unit represents 5 km. Two towns are 4 units apart horizontally. Actual distance?', 'Pada peta grid, 1 unit mewakili 5 km. Dua bandar berjarak 4 unit mengufuk. Jarak sebenar?'],
    ['Multiply 4 units × 5 km per unit.', 'Darab 4 unit × 5 km setiap unit.'],
    ['4 × 5 km = 20 km.', '4 × 5 km = 20 km.']),

  task('7.2', 'simpleratio', 'sequence', { values: ['12 : 18', '(simplest form) =', null], goal: '2 : 3', choices: ['2 : 3', '3 : 4', '4 : 6'] },
    ['Ratio in simplest form', 'Nisbah dalam bentuk termudah'],
    ['Simplify the ratio 12 : 18 to its lowest terms.', 'Permudahkan nisbah 12 : 18 kepada bentuk termudah.'],
    ['Divide both 12 and 18 by their highest common factor, 6.', 'Bahagi kedua-dua 12 dan 18 dengan FSTB iaitu 6.'],
    ['12 ÷ 6 : 18 ÷ 6 = 2 : 3.', '12 ÷ 6 : 18 ÷ 6 = 2 : 3.']),

  task('7.3', 'prop6', 'sequence', { values: ['3 workers = 120 boxes', '→', '5 workers =', null], goal: '200 boxes', choices: ['150 boxes', '200 boxes', '240 boxes'] },
    ['Proportion', 'Kadaran'],
    ['3 workers pack 120 boxes in an hour. At the same rate, how many boxes do 5 workers pack?', '3 pekerja membungkus 120 kotak sejam. Pada kadar sama, berapa kotak dibungkus 5 pekerja?'],
    ['1 worker packs 120 ÷ 3 = 40 boxes. Multiply 5 × 40.', '1 pekerja membungkus 120 ÷ 3 = 40 kotak. Darab 5 × 40.'],
    ['5 × 40 = 200 boxes.', '5 × 40 = 200 kotak.']),

  task('7.4', 'ratioprob6', 'sequence', { values: ['Total RM60, ratio 1 : 2', '→', 'Larger share =', null], goal: 'RM40', choices: ['RM20', 'RM30', 'RM40'] },
    ['Sharing in a ratio', 'Pembahagian mengikut nisbah'],
    ['RM60 is shared between Ali and Bala in the ratio 1 : 2. Find Bala’s larger share.', 'RM60 dikongsi antara Ali dan Bala mengikut nisbah 1 : 2. Cari bahagian Bala yang lebih besar.'],
    ['Total parts = 1 + 2 = 3 parts. 1 part = RM60 ÷ 3 = RM20. Bala gets 2 parts.', 'Jumlah bahagian = 1 + 2 = 3. 1 bahagian = RM60 ÷ 3 = RM20. Bala dapat 2 bahagian.'],
    ['2 × RM20 = RM40 for Bala (and RM20 for Ali).', '2 × RM20 = RM40 untuk Bala (dan RM20 untuk Ali).']),

  /* ===================== TOPIC 8: DATA HANDLING & LIKELIHOOD ===================== */
  task('8.1', 'pieangle6', 'geom6', { show: 'pie90', choices: ['10 pupils', '20 pupils', '40 pupils'], goal: 0 },
    ['Pie chart angles (45°, 90°, 180°)', 'Sudut carta pai (45°, 90°, 180°)'],
    ['A pie chart represents 40 pupils. The Chess sector has an angle of 90°. How many pupils chose Chess?', 'Carta pai mewakili 40 murid. Sektor Catur bersudut 90°. Berapa murid memilih Catur?'],
    ['90° out of 360° is 1/4 of the circle. Find 1/4 of 40.', '90° daripada 360° ialah 1/4 bulatan. Cari 1/4 daripada 40.'],
    ['90°/360° × 40 = 1/4 × 40 = 10 pupils.', '90°/360° × 40 = 1/4 × 40 = 10 orang murid.']),

  task('8.2', 'likelihood', 'sequence', {
    values: ['Roll a fair 6-sided die', '→', 'Getting a 7:'],
    goal: 0,
    choices: [['Impossible', 'Mustahil'], ['Equally likely', 'Sama kemungkinan'], ['Certain', 'Pasti']],
  },
    ['Likelihood', 'Kebolehjadian'],
    ['What is the likelihood of rolling the number 7 on a standard 6-sided die (1 to 6)?', 'Apakah kebolehjadian mendapat nombor 7 apabila melambung dadu 6 muka (1 hingga 6)?'],
    ['A standard die only has faces 1, 2, 3, 4, 5 and 6 — never 7!', 'Dadu biasa hanya ada muka 1, 2, 3, 4, 5 dan 6 — tiada 7!'],
    ['Getting a 7 is Impossible (cannot happen).', 'Mendapat nombor 7 ialah Mustahil (tidak boleh berlaku).']),

  task('8.3', 'dataprob6', 'sequence', { values: ['180° sector out of 60 pupils', '=', null], goal: '30 pupils', choices: ['15 pupils', '30 pupils', '45 pupils'] },
    ['Half-circle sector', 'Sektor separuh bulatan'],
    ['In a survey of 60 pupils, the Football sector on a pie chart is 180°. How many pupils chose Football?', 'Dalam tinjauan 60 murid, sektor Bola sepak pada carta pai ialah 180°. Berapa murid memilih Bola sepak?'],
    ['180° is exactly half of 360°.', '180° ialah tepat separuh daripada 360°.'],
    ['180°/360° × 60 = 1/2 × 60 = 30 pupils.', '180°/360° × 60 = 1/2 × 60 = 30 orang murid.']),
]

export const tasksFor = (chapter) => activities.filter((a) => Number(a.sk[0]) === chapter)

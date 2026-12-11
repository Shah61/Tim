// KSSR Matematik Tahun 4 (Semakan 2017) — Upper-Primary Studio activities.
// Covers all 8 chapters and every single content standard (41 standards: 1.1 – 8.2).
// Challenging, multi-step where appropriate, clean workbook presentation.
const task = (sk, id, kind, model, title, ask, hint, why) => ({ sk, id, kind, ...model, title, ask, hint, why })

export const activities = [
  /* ===================== TOPIC 1: WHOLE NUMBERS & BASIC OPERATIONS ===================== */
  task('1.1', 'pv5digit', 'place5', { num: 68425, hi: 0, choices: [6000, 60000, 600], goal: 60000 },
    ['Numbers to 100 000', 'Nombor hingga 100 000'],
    ['Examine the 5-digit place-value table for 68 425. What is the digit value of 6?', 'Teliti jadual nilai tempat 5 digit bagi 68 425. Apakah nilai digit bagi 6?'],
    ['6 sits in the Ten Thousands (Puluh Ribu) column: 6 × 10 000.', '6 berada di lajur Puluh Ribu: 6 × 10 000.'],
    ['6 in the ten thousands place has a digit value of 60 000.', '6 di tempat puluh ribu mempunyai nilai digit 60 000.']),

  task('1.2', 'oddeven', 'sort', { items: ['4 218', '7 035', '19 402', '63 119'], labels: [['Even', 'Genap'], ['Odd', 'Ganjil']], map: { '4 218': 0, '19 402': 0, '7 035': 1, '63 119': 1 }, goal: 4 },
    ['Odd & even numbers', 'Nombor ganjil & genap'],
    ['Classify each number as Even or Odd by checking its ones digit.', 'Kelaskan setiap nombor sebagai Genap atau Ganjil berdasarkan digit sa.'],
    ['Numbers ending in 0, 2, 4, 6, 8 are Even; 1, 3, 5, 7, 9 are Odd.', 'Nombor berakhir dengan 0, 2, 4, 6, 8 ialah Genap; 1, 3, 5, 7, 9 ialah Ganjil.'],
    ['4 218 and 19 402 are even; 7 035 and 63 119 are odd.', '4 218 dan 19 402 ialah genap; 7 035 dan 63 119 ialah ganjil.']),

  task('1.3', 'est100k', 'sequence', { values: ['Box A: 20 000', '→', 'Box B (half):', null], goal: '10 000', choices: ['5 000', '10 000', '40 000'] },
    ['Estimation', 'Penganggaran'],
    ['Box A contains 20 000 paper clips. Box B is half full. Estimate the quantity in Box B.', 'Kotak A berisi 20 000 klip kertas. Kotak B separuh penuh. Anggarkan kuantiti Kotak B.'],
    ['Divide the reference quantity 20 000 by 2.', 'Bahagi kuantiti rujukan 20 000 dengan 2.'],
    ['Half of 20 000 is approximately 10 000 paper clips.', 'Separuh daripada 20 000 ialah kira-kira 10 000 klip kertas.']),

  task('1.4', 'round10k', 'round', { start: 40000, step: 1000, at: 47000, goal: 50000, choices: [40000, 50000] },
    ['Nearest ten thousand', 'Puluh ribu terdekat'],
    ['Round 47 000 to the nearest ten thousand using the number line.', 'Bundarkan 47 000 kepada puluh ribu terdekat menggunakan garis nombor.'],
    ['Compare 47 000 with the midpoint 45 000 — it is past halfway!', 'Bandingkan 47 000 dengan titik tengah 45 000 — ia melepasi separuh!'],
    ['Since the thousands digit is 7 (≥ 5), 47 000 rounds up to 50 000.', 'Kerana digit ribu ialah 7 (≥ 5), 47 000 dibundarkan kepada 50 000.']),

  task('1.5', 'patmul', 'sequence', { values: [12, 24, 48, null, 192], goal: 96, choices: [60, 96, 108] },
    ['Multiplicative pattern', 'Pola pendaraban'],
    ['Identify the rule and find the missing term in this number pattern.', 'Kenal pasti pola dan cari sebutan yang hilang dalam pola nombor ini.'],
    ['Each term is multiplied by 2: 12 × 2 = 24, 24 × 2 = 48.', 'Setiap sebutan didarab dengan 2: 12 × 2 = 24, 24 × 2 = 48.'],
    ['48 × 2 = 96, and 96 × 2 = 192.', '48 × 2 = 96, dan 96 × 2 = 192.']),

  task('1.6', 'basic5d', 'lazim', { op: '+', a: 34650, b: 12840, goal: 47490 },
    ['5-digit addition', 'Penambahan 5 digit'],
    ['A factory produced 34 650 masks in Week 1 and 12 840 in Week 2. Find the total.', 'Sebuah kilang menghasilkan 34 650 pelitup pada Minggu 1 dan 12 840 pada Minggu 2. Cari jumlah.'],
    ['Add column by column from right to left. Regroup 6 + 8 = 14 hundreds (write 4, carry 1).', 'Tambah dari kanan ke kiri. Kumpul semula 6 + 8 = 14 ratus (tulis 4, bawa 1).'],
    ['34 650 + 12 840 = 47 490 masks in total.', '34 650 + 12 840 = 47 490 keping kesemuanya.']),

  task('1.7', 'mixedorder', 'sequence', { values: ['120', '+', '15 × 4', '=', null], goal: 180, choices: [180, 540, 139] },
    ['Mixed operations', 'Operasi bergabung'],
    ['Calculate 120 + 15 × 4 carefully using the correct order of operations.', 'Hitung 120 + 15 × 4 dengan teliti mengikut tertib operasi yang betul.'],
    ['Multiply first (15 × 4 = 60), then add 120!', 'Darab dahulu (15 × 4 = 60), kemudian tambah 120!'],
    ['15 × 4 = 60, then 120 + 60 = 180. Adding first would wrongly give 540.', '15 × 4 = 60, kemudian 120 + 60 = 180. Menambah dahulu akan memberi 540 (salah).']),

  task('1.8', 'anu4', 'anu', { left: 'p − 18 = 45   →   p = ', right: '', goal: 63 },
    ['Solve for unknown', 'Selesaikan nilai anu'],
    ['A basket had p mangoes. After selling 18, 45 mangoes remained. Find p.', 'Sebakul mangga ada p biji. Selepas menjual 18 biji, tinggal 45 biji. Cari p.'],
    ['Use the inverse operation: add 45 + 18 to find the starting total.', 'Guna operasi songsang: tambah 45 + 18 untuk mencari jumlah asal.'],
    ['p = 45 + 18 = 63. Check: 63 − 18 = 45.', 'p = 45 + 18 = 63. Semak: 63 − 18 = 45.']),

  task('1.9', 'prob100k', 'lazim', { op: '÷', a: 480, b: 6, goal: 80 },
    ['Multi-step division', 'Penyelesaian bahagi'],
    ['480 notebooks are packed equally into 6 cartons. How many notebooks are in each carton?', '480 buah buku nota dibungkus sama banyak ke dalam 6 kotak. Berapakah buku dalam setiap kotak?'],
    ['Use the basic fact 48 ÷ 6 = 8, then attach the zero.', 'Guna fakta asas 48 ÷ 6 = 8, kemudian sertakan sifar.'],
    ['480 ÷ 6 = 80 notebooks per carton.', '480 ÷ 6 = 80 buah buku setiap kotak.']),

  /* ===================== TOPIC 2: FRACTIONS, DECIMALS & PERCENTAGES ===================== */
  task('2.1', 'fracqty', 'sequence', { values: ['3/5', 'of', '40', '=', null], goal: 24, choices: [15, 24, 32] },
    ['Fraction of a quantity', 'Pecahan daripada kuantiti'],
    ['3/5 of the 40 pupils in Year 4 Arif joined the Robotics Club. How many pupils joined?', '3/5 daripada 40 murid Tahun 4 Arif menyertai Kelab Robotik. Berapa orang murid menyertai?'],
    ['First find 1/5 of 40 (40 ÷ 5 = 8), then multiply by 3.', 'Mula-mula cari 1/5 daripada 40 (40 ÷ 5 = 8), kemudian darab dengan 3.'],
    ['(40 ÷ 5) × 3 = 8 × 3 = 24 pupils.', '(40 ÷ 5) × 3 = 8 × 3 = 24 orang murid.']),

  task('2.1', 'impropermixed', 'sequence', { values: ['11/4', '=', null], goal: '2 3/4', choices: ['2 1/4', '2 3/4', '3 1/4'] },
    ['Improper → Mixed', 'Pecahan tak wajar → Nombor bercampur'],
    ['Convert the improper fraction 11/4 into a mixed number.', 'Tukarkan pecahan tak wajar 11/4 kepada nombor bercampur.'],
    ['Divide 11 by 4: 11 ÷ 4 = 2 remainder 3.', 'Bahagi 11 dengan 4: 11 ÷ 4 = 2 baki 3.'],
    ['Quotient 2 is the whole number, remainder 3 stays over 4: 2 3/4.', 'Hasil bahagi 2 ialah nombor bulat, baki 3 kekal per 4: 2 3/4.']),

  task('2.2', 'dec3dp', 'lazim', { op: '+', a: '2.345', b: '1.428', goal: '3.773', dot: true },
    ['Decimals (3 d.p.)', 'Perpuluhan (3 tempat)'],
    ['Calculate 2.345 + 1.428 by aligning the decimal points.', 'Hitung 2.345 + 1.428 dengan meluruskan titik perpuluhan.'],
    ['Thousandths: 5 + 8 = 13 (write 3, carry 1). Hundredths: 4 + 2 + 1 = 7.', 'Perseribu: 5 + 8 = 13 (tulis 3, bawa 1). Perseratus: 4 + 2 + 1 = 7.'],
    ['2.345 + 1.428 = 3.773.', '2.345 + 1.428 = 3.773.']),

  task('2.3', 'pctofqty', 'sequence', { values: ['25%', 'of', '80', '=', null], goal: 20, choices: [16, 20, 25] },
    ['Percentage of quantity', 'Peratusan daripada kuantiti'],
    ['Calculate 25% of 80 marbles.', 'Hitung 25% daripada 80 biji guli.'],
    ['25% = 25/100 = 1/4. Divide 80 by 4!', '25% = 25/100 = 1/4. Bahagi 80 dengan 4!'],
    ['25/100 × 80 = 1/4 × 80 = 20 marbles.', '25/100 × 80 = 1/4 × 80 = 20 biji guli.']),

  task('2.4', 'fdpprob', 'sequence', { values: ['3/4', '=', null, '%'], goal: 75, choices: [34, 70, 75] },
    ['Fraction to percentage', 'Pecahan kepada peratus'],
    ['3/4 of a water tank is full. Express this amount as a percentage.', '3/4 daripada tangki air telah penuh. Nyatakan jumlah ini dalam peratus.'],
    ['Multiply 3/4 × 100% (or scale denominator 4 × 25 = 100, so 3 × 25 = ?).', 'Darab 3/4 × 100% (atau darab penyebut 4 × 25 = 100, maka 3 × 25 = ?).'],
    ['3/4 = 75/100 = 75%.', '3/4 = 75/100 = 75%.']),

  /* ===================== TOPIC 3: MONEY ===================== */
  task('3.1', 'money4ops', 'lazim', { op: '×', a: 1250, b: 4, prefix: 'RM', goal: 5000 },
    ['Multiply money', 'Darab wang'],
    ['A tablet costs RM1 250. Calculate the cost of 4 tablets for the computer lab.', 'Sebuah tablet berharga RM1 250. Hitung harga 4 buah tablet untuk makmal komputer.'],
    ['Multiply 1 250 × 4 (1 000 × 4 = 4 000, 250 × 4 = 1 000).', 'Darab 1 250 × 4 (1 000 × 4 = 4 000, 250 × 4 = 1 000).'],
    ['4 × RM1 250 = RM5 000.', '4 × RM1 250 = RM5 000.']),

  task('3.2', 'moneymix', 'sequence', { values: ['RM2 400', '+', 'RM800', '÷', '4', '=', null], goal: 'RM2 600', choices: ['RM800', 'RM2 600', 'RM3 000'] },
    ['Mixed money operations', 'Operasi bergabung wang'],
    ['Compute RM2 400 + RM800 ÷ 4 following the order of operations.', 'Hitung RM2 400 + RM800 ÷ 4 mengikut tertib operasi.'],
    ['Divide first: RM800 ÷ 4 = RM200. Then add RM2 400.', 'Bahagi dahulu: RM800 ÷ 4 = RM200. Kemudian tambah RM2 400.'],
    ['RM2 400 + RM200 = RM2 600.', 'RM2 400 + RM200 = RM2 600.']),

  task('3.3', 'budget4', 'tablepick', {
    head: [['Item', 'Perkara'], ['Amount', 'Jumlah']],
    rows: [[['Weekly allowance', 'Elaun mingguan'], 'RM30'], [['Food & transport', 'Makanan & tambang'], 'RM18'], [['Stationery', 'Alat tulis'], 'RM5']],
    choices: ['RM7', 'RM12', 'RM23'],
    goal: 0,
  },
    ['Financial management', 'Pengurusan kewangan'],
    ['Based on the weekly budget table, how much money is left for savings?', 'Berdasarkan jadual bajet mingguan ini, berapakah baki untuk simpanan?'],
    ['Add expenses (RM18 + RM5 = RM23), then subtract from RM30.', 'Tambah perbelanjaan (RM18 + RM5 = RM23), kemudian tolak daripada RM30.'],
    ['RM30 − (RM18 + RM5) = RM30 − RM23 = RM7 saved.', 'RM30 − (RM18 + RM5) = RM30 − RM23 = RM7 disimpan.']),

  task('3.4', 'smartbuy', 'tablepick', {
    head: [['Pack', 'Pek'], ['Quantity', 'Kuantiti'], ['Price', 'Harga']],
    rows: [['A', ['4 pens', '4 pen'], 'RM12'], ['B', ['6 pens', '6 pen'], 'RM15']],
    choices: [['Pack A (RM3.00/pen)', 'Pek A (RM3.00/pen)'], ['Pack B (RM2.50/pen)', 'Pek B (RM2.50/pen)']],
    goal: 1,
  },
    ['Smart financial decision', 'Keputusan kewangan bijak'],
    ['Compare the unit price of Pack A and Pack B. Which pack is better value?', 'Bandingkan harga seunit Pek A dan Pek B. Pek manakah lebih berbaloi?'],
    ['Pack A: RM12 ÷ 4 = RM3.00 each. Pack B: RM15 ÷ 6 = RM2.50 each.', 'Pek A: RM12 ÷ 4 = RM3.00 sebatang. Pek B: RM15 ÷ 6 = RM2.50 sebatang.'],
    ['Pack B costs RM2.50 per pen — RM0.50 cheaper per pen than Pack A.', 'Pek B berharga RM2.50 sebatang — RM0.50 lebih murah daripada Pek A.']),

  task('3.5', 'worldcurr', 'tablepick', {
    head: [['Country', 'Negara'], ['Currency', 'Mata wang']],
    rows: [[['Japan', 'Jepun'], 'Yen (JPY)'], [['United Kingdom', 'United Kingdom'], 'Pound (GBP)'], [['United States', 'Amerika Syarikat'], '?']],
    choices: ['Dollar (USD)', 'Euro (EUR)', 'Ringgit (MYR)'],
    goal: 0,
  },
    ['World currencies', 'Mata wang utama dunia'],
    ['Complete the world currency table for the United States.', 'Lengkapkan jadual mata wang utama dunia bagi Amerika Syarikat.'],
    ['Europe uses Euro and Malaysia uses Ringgit. What does the US use?', 'Eropah guna Euro dan Malaysia guna Ringgit. Apa yang digunakan di AS?'],
    ['The United States uses the US Dollar (USD).', 'Amerika Syarikat menggunakan Dolar AS (USD).']),

  task('3.6', 'payinst', 'sort', { items: ['e-Wallet', 'Coins', 'Debit card', 'RM50 note'], labels: [['Cash', 'Tunai'], ['Cashless', 'Tanpa tunai']], map: { Coins: 0, 'RM50 note': 0, 'e-Wallet': 1, 'Debit card': 1 }, goal: 4 },
    ['Payment instruments', 'Instrumen pembayaran'],
    ['Classify each payment instrument into Cash or Cashless.', 'Kelaskan setiap instrumen pembayaran kepada Tunai atau Tanpa tunai.'],
    ['Notes and coins are Cash; cards and e-wallets are Cashless.', 'Wang kertas dan syiling ialah Tunai; kad dan e-dompet ialah Tanpa tunai.'],
    ['Modern payment instruments include debit cards, e-wallets and online banking.', 'Instrumen pembayaran moden termasuk kad debit, e-dompet dan perbankan internet.']),

  task('3.7', 'moneyprob4', 'lazim', { op: '−', a: 15000, b: 8450, prefix: 'RM', goal: 6550 },
    ['Savings goal', 'Sasaran simpanan'],
    ['A family saved RM15 000 and spent RM8 450 on house repairs. Find the remaining balance.', 'Sebuah keluarga menyimpan RM15 000 dan membelanjakan RM8 450 untuk membaiki rumah. Cari baki.'],
    ['Subtract 15 000 − 8 450 carefully with regrouping.', 'Tolak 15 000 − 8 450 dengan teliti menggunakan pengumpulan semula.'],
    ['RM15 000 − RM8 450 = RM6 550 left.', 'RM15 000 − RM8 450 = RM6 550 berbaki.']),

  /* ===================== TOPIC 4: TIME ===================== */
  task('4.1', 'clock24', 'time24', { prompt12: '2:35 p.m.', goal: '1435' },
    ['12-hour → 24-hour', 'Sistem 12 jam → 24 jam'],
    ['Convert 2:35 p.m. into the 24-hour system (4 digits, e.g. 0915).', 'Tukarkan 2:35 p.m. kepada sistem 24 jam (4 digit, cth. 0915).'],
    ['For p.m. times (from 1:00 p.m. onwards), add 12 to the hour: 2 + 12 = 14.', 'Bagi waktu p.m. (mulai 1:00 p.m.), tambah 12 pada jam: 2 + 12 = 14.'],
    ['2:35 p.m. = 1435 hours (Jam 1435).', '2:35 p.m. = Jam 1435.']),

  task('4.2', 'duration4', 'sequence', { values: ['0845', '→', '1115', 'Duration:', null], goal: '2 h 30 min', choices: ['2 h 30 min', '3 h 30 min', '2 h 15 min'] },
    ['Calculate duration', 'Hitung tempoh masa'],
    ['A science workshop starts at 0845 and ends at 1115. Find the duration.', 'Bengkel sains bermula jam 0845 dan tamat jam 1115. Cari tempoh masanya.'],
    ['From 0845 to 1045 is 2 hours; from 1045 to 1115 is 30 minutes.', 'Dari 0845 ke 1045 ialah 2 jam; dari 1045 ke 1115 ialah 30 minit.'],
    ['Total duration = 2 hours 30 minutes.', 'Jumlah tempoh = 2 jam 30 minit.']),

  task('4.3', 'esttime4', 'sequence', { values: ['1 km walk: 12 min', '→', '3 km walk:', null], goal: '36 min', choices: ['15 min', '36 min', '60 min'] },
    ['Estimating time', 'Menganggar masa'],
    ['Walking 1 km takes about 12 minutes. Estimate the time to walk 3 km at the same pace.', 'Berjalan 1 km mengambil kira-kira 12 minit. Anggarkan masa berjalan 3 km pada kadar sama.'],
    ['Multiply 3 × 12 minutes.', 'Darab 3 × 12 minit.'],
    ['3 × 12 = 36 minutes.', '3 × 12 = 36 minit.']),

  task('4.4', 'century', 'sequence', { values: ['2 centuries 4 decades', '=', null, 'years'], goal: 240, choices: [24, 240, 2040] },
    ['Decade & century', 'Dekad & abad'],
    ['Convert 2 centuries 4 decades into years (1 century = 100 yr, 1 decade = 10 yr).', 'Tukarkan 2 abad 4 dekad kepada tahun (1 abad = 100 tahun, 1 dekad = 10 tahun).'],
    ['2 centuries = 200 years; 4 decades = 40 years.', '2 abad = 200 tahun; 4 dekad = 40 tahun.'],
    ['200 + 40 = 240 years.', '200 + 40 = 240 tahun.']),

  task('4.5', 'timeops4', 'sequence', { values: ['2 days 14 h', '+', '1 day 12 h', '=', null], goal: '4 days 2 h', choices: ['3 days 26 h', '4 days 2 h', '3 days 2 h'] },
    ['Add days & hours', 'Tambah hari & jam'],
    ['Add 2 days 14 hours + 1 day 12 hours (remember 24 hours = 1 day).', 'Tambah 2 hari 14 jam + 1 hari 12 jam (ingat 24 jam = 1 hari).'],
    ['14 h + 12 h = 26 h = 1 day 2 h. Carry 1 day to 2 + 1 = 3 days!', '14 jam + 12 jam = 26 jam = 1 hari 2 jam. Bawa 1 hari ke 2 + 1 = 3 hari!'],
    ['3 days + 1 day 2 h = 4 days 2 hours.', '3 hari + 1 hari 2 jam = 4 hari 2 jam.']),

  task('4.6', 'timeprob4', 'lazim', { op: '×', a: 15, b: 5, suffix: ' min', goal: 75 },
    ['Time problem', 'Masalah masa'],
    ['A bus arrives every 15 minutes. How many minutes pass across 5 intervals?', 'Bas tiba setiap 15 minit. Berapa minit berlalu bagi 5 selang masa?'],
    ['Multiply 15 × 5.', 'Darab 15 × 5.'],
    ['5 × 15 = 75 minutes (1 hour 15 minutes).', '5 × 15 = 75 minit (1 jam 15 minit).']),

  /* ===================== TOPIC 5: MEASUREMENT ===================== */
  task('5.1', 'kmconv', 'sequence', { values: ['4 km 350 m', '=', null, 'm'], goal: 4350, choices: [435, 4350, 40350] },
    ['Kilometres & metres', 'Kilometer & meter'],
    ['A cycling track is 4 km 350 m long. Convert to metres (1 km = 1 000 m).', 'Laluan basikal sepanjang 4 km 350 m. Tukar kepada meter (1 km = 1 000 m).'],
    ['4 km = 4 000 m, then add 350 m.', '4 km = 4 000 m, kemudian tambah 350 m.'],
    ['4 000 m + 350 m = 4 350 m.', '4 000 m + 350 m = 4 350 m.']),

  task('5.2', 'mass4', 'sequence', { values: ['5 kg 400 g', '−', '2 kg 150 g', '=', null], goal: '3 kg 250 g', choices: ['3 kg 250 g', '3 kg 350 g', '7 kg 550 g'] },
    ['Subtract mass', 'Tolak jisim'],
    ['A sack of rice weighs 5 kg 400 g. After using 2 kg 150 g, what mass remains?', 'Seguni beras berjisim 5 kg 400 g. Selepas guna 2 kg 150 g, berapakah baki jisim?'],
    ['Subtract kg from kg (5 − 2) and g from g (400 − 150).', 'Tolak kg daripada kg (5 − 2) dan g daripada g (400 − 150).'],
    ['5 kg 400 g − 2 kg 150 g = 3 kg 250 g.', '5 kg 400 g − 2 kg 150 g = 3 kg 250 g.']),

  task('5.3', 'vol4', 'sequence', { values: ['4 × 750 mℓ', '=', null], goal: '3 ℓ', choices: ['300 mℓ', '3 ℓ', '30 ℓ'] },
    ['Multiply liquid volume', 'Darab isi padu cecair'],
    ['4 bottles each hold 750 mℓ of mineral water. Find the total volume in litres.', '4 botol masing-masing berisi 750 mℓ air mineral. Cari jumlah isi padu dalam liter.'],
    ['4 × 750 mℓ = 3 000 mℓ. Divide by 1 000 to convert to litres.', '4 × 750 mℓ = 3 000 mℓ. Bahagi dengan 1 000 untuk menukar kepada liter.'],
    ['3 000 mℓ = 3 ℓ.', '3 000 mℓ = 3 ℓ.']),

  task('5.4', 'measprob4', 'lazim', { op: '÷', a: 96, b: 8, suffix: ' mm', goal: 12 },
    ['Length problem (mm)', 'Masalah panjang (mm)'],
    ['A 96 mm wire is cut into 8 equal pieces. Find the length of each piece in mm.', 'Dawai sepanjang 96 mm dipotong kepada 8 bahagian sama panjang. Cari panjang setiap bahagian (mm).'],
    ['Divide 96 ÷ 8.', 'Bahagi 96 ÷ 8.'],
    ['96 mm ÷ 8 = 12 mm per piece.', '96 mm ÷ 8 = 12 mm setiap bahagian.']),

  /* ===================== TOPIC 6: SPACE ===================== */
  task('6.1', 'angle120', 'angle', { start: 30, goal: 120, kindLabel: ['Obtuse angle', 'Sudut cakah'] },
    ['Build an angle', 'Bina sudut'],
    ['Rotate the ray on the protractor to form an obtuse angle of 120°.', 'Putar sinar pada protraktor untuk membentuk sudut cakah 120°.'],
    ['An obtuse angle is between 90° and 180°. Step up to 120°.', 'Sudut cakah adalah antara 90° hingga 180°. Naikkan kepada 120°.'],
    ['120° is an obtuse angle (greater than a 90° right angle).', '120° ialah sudut cakah (lebih besar daripada sudut tegak 90°).']),

  task('6.2', 'lines4', 'geom', { show: 'perp', choices: [['Parallel lines (∥)', 'Garis selari (∥)'], ['Perpendicular lines (⊥)', 'Garis serenjang (⊥)']], goal: 1 },
    ['Parallel & perpendicular', 'Garis selari & serenjang'],
    ['These two lines meet at a 90° right angle. What type of lines are they?', 'Kedua-dua garis ini bersilang pada sudut tegak 90°. Apakah jenis garis ini?'],
    ['Parallel lines never meet; perpendicular lines cross at 90°.', 'Garis selari tidak pernah bertemu; garis serenjang bersilang pada 90°.'],
    ['Lines intersecting at 90° are perpendicular lines (⊥).', 'Garis yang bersilang pada 90° ialah garis serenjang (⊥).']),

  task('6.3', 'area4', 'geom', { show: 'rect', w: '9 cm', h: '5 cm', choices: ['28 cm²', '45 cm²', '14 cm²'], goal: 1 },
    ['Perimeter & Area', 'Perimeter & Luas'],
    ['Calculate the AREA of this 9 cm by 5 cm rectangle.', 'Hitung LUAS segi empat tepat berukuran 9 cm × 5 cm ini.'],
    ['Area of a rectangle = Length × Width (28 cm would be the perimeter!).', 'Luas segi empat tepat = Panjang × Lebar (28 cm ialah perimeter!).'],
    ['Area = 9 cm × 5 cm = 45 cm².', 'Luas = 9 cm × 5 cm = 45 cm².']),

  task('6.4', 'volcuboid', 'geom', { show: 'cuboid', l: '5 cm', w: '3 cm', h: '4 cm', choices: ['12 cm³', '60 cm³', '32 cm³'], goal: 1 },
    ['Volume of a cuboid', 'Isi padu kuboid'],
    ['Find the VOLUME of this cuboid (Length = 5 cm, Width = 3 cm, Height = 4 cm).', 'Cari ISI PADU kuboid ini (Panjang = 5 cm, Lebar = 3 cm, Tinggi = 4 cm).'],
    ['Volume = Length × Width × Height = 5 × 3 × 4.', 'Isi padu = Panjang × Lebar × Tinggi = 5 × 3 × 4.'],
    ['5 × 3 × 4 = 60 cm³.', '5 × 3 × 4 = 60 cm³.']),

  task('6.5', 'spaceprob4', 'geom', { show: 'tri', w: '8 cm', h: '6 cm', choices: ['24 cm²', '48 cm²', '14 cm²'], goal: 0 },
    ['Area of a triangle', 'Luas segi tiga'],
    ['Find the AREA of this right-angled triangle (base = 8 cm, height = 6 cm).', 'Cari LUAS segi tiga bersudut tegak ini (tapak = 8 cm, tinggi = 6 cm).'],
    ['Area of triangle = 1/2 × base × height = 1/2 × 8 × 6.', 'Luas segi tiga = 1/2 × tapak × tinggi = 1/2 × 8 × 6.'],
    ['1/2 × 8 × 6 = 24 cm². (48 cm² forgets to divide by 2!)', '1/2 × 8 × 6 = 24 cm². (48 cm² terlupa membahagi dengan 2!)']),

  /* ===================== TOPIC 7: COORDINATES, RATIO & PROPORTION ===================== */
  task('7.1', 'coord4', 'coordxy', { goal: '(3, 4)', mark: '(1, 2)' },
    ['Cartesian coordinates', 'Koordinat Cartes'],
    ['Plot point P at coordinate (3, 4) on the Cartesian plane.', 'Plot titik P pada koordinat (3, 4) di atas satah Cartes.'],
    ['Read x first (3 units right from 0), then y (4 units up).', 'Baca x dahulu (3 unit ke kanan dari 0), kemudian y (4 unit ke atas).'],
    ['x = 3, y = 4 locates point (3, 4) in the first quadrant.', 'x = 3, y = 4 meletakkan titik (3, 4) pada sukuan pertama.']),

  task('7.2', 'ratio4', 'sequence', { values: ['1 red : 4 blue', '→', '3 red :', null, 'blue'], goal: 12, choices: [7, 12, 16] },
    ['Ratio (1 : n)', 'Nisbah (1 : n)'],
    ['Paint is mixed in the ratio 1 : 4 (red to blue). How many litres of blue match 3 litres of red?', 'Cat dicampur dengan nisbah 1 : 4 (merah kepada biru). Berapa liter biru bagi 3 liter merah?'],
    ['Multiply both sides of 1 : 4 by 3.', 'Darab kedua-dua belah nisbah 1 : 4 dengan 3.'],
    ['1 × 3 : 4 × 3 = 3 : 12, so 12 litres of blue paint.', '1 × 3 : 4 × 3 = 3 : 12, maka 12 liter cat biru.']),

  task('7.3', 'unitary4', 'tablepick', {
    head: [['Step', 'Langkah'], ['Calculation', 'Pengiraan']],
    rows: [[['3 books', '3 buku'], 'RM24'], [['1 book', '1 buku'], 'RM24 ÷ 3 = RM8'], [['5 books', '5 buku'], '5 × RM8 = ?']],
    choices: ['RM32', 'RM40', 'RM48'],
    goal: 1,
  },
    ['Unitary method', 'Kaedah unitari'],
    ['3 books cost RM24. Use the unitary method table to find the cost of 5 books.', '3 buah buku berharga RM24. Guna jadual kaedah unitari untuk cari harga 5 buah buku.'],
    ['First find the cost of 1 book (RM8), then multiply by 5.', 'Mula-mula cari harga 1 buku (RM8), kemudian darab dengan 5.'],
    ['5 × RM8 = RM40.', '5 × RM8 = RM40.']),

  task('7.4', 'propprob4', 'sequence', { values: ['4 kg apples = RM28', '→', '7 kg =', null], goal: 'RM49', choices: ['RM42', 'RM49', 'RM56'] },
    ['Proportion problem', 'Masalah kadaran'],
    ['4 kg of apples cost RM28. Find the cost of 7 kg of apples.', '4 kg epal berharga RM28. Cari harga bagi 7 kg epal.'],
    ['1 kg = RM28 ÷ 4 = RM7. Now multiply RM7 × 7.', '1 kg = RM28 ÷ 4 = RM7. Sekarang darab RM7 × 7.'],
    ['7 × RM7 = RM49.', '7 × RM7 = RM49.']),

  /* ===================== TOPIC 8: DATA HANDLING ===================== */
  task('8.1', 'scaledbar', 'bar4', { cats: ['4A', '4B', '4C'], vals: [25, 40, 30], unit: ['books', 'buku'], choices: ['4A', '4B', '4C'], goal: 1 },
    ['Scaled bar chart', 'Carta palang berskala'],
    ['The bar chart uses a scale of 10 books per line. Which class read the MOST books?', 'Carta palang ini menggunakan skala 10 buku setiap garisan. Kelas manakah membaca PALING BANYAK?'],
    ['Compare the bar heights: 4A = 25, 4B = 40, 4C = 30.', 'Bandingkan ketinggian palang: 4A = 25, 4B = 40, 4C = 30.'],
    ['Class 4B read 40 books — the tallest bar on the chart.', 'Kelas 4B membaca 40 buah buku — palang tertinggi pada carta.']),

  task('8.2', 'dataprob4', 'bar4', { cats: [['Mon', 'Isn'], ['Tue', 'Sel'], ['Wed', 'Rab']], vals: [15, 25, 20], unit: ['cakes', 'kek'], choices: ['50', '60', '70'], goal: 1 },
    ['Data problem solving', 'Penyelesaian data'],
    ['The bar chart shows cakes sold over 3 days (15, 25 and 20). Find the TOTAL cakes sold.', 'Carta palang menunjukkan kek dijual selama 3 hari (15, 25 dan 20). Cari JUMLAH kek dijual.'],
    ['Add all three bars: 15 + 25 + 20.', 'Tambah ketiga-tiga palang: 15 + 25 + 20.'],
    ['15 + 25 = 40, and 40 + 20 = 60 cakes sold in total.', '15 + 25 = 40, dan 40 + 20 = 60 biji kek dijual kesemuanya.']),
]

export const tasksFor = (chapter) => activities.filter((a) => Number(a.sk[0]) === chapter)

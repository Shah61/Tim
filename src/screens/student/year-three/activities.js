// KSSR Matematik Tahun 3 (Semakan 2017) — Detailed, unique & interactive textbook activities.
// Covers all 9 chapters and every single content standard (51 standards: 1.1 – 9.4).
const task = (sk, id, kind, model, title, ask, hint, why) => ({ sk, id, kind, ...model, title, ask, hint, why })

export const activities = [
  /* ===================== TOPIC 1: WHOLE NUMBERS UP TO 10 000 ===================== */
  task('1.1', 'build3425', 'blocks4', { goal: 3425 },
    ['Build 4-digit numbers', 'Bina nombor 4 digit'],
    ['A school library has 3 425 books. Build 3 425 using thousands, hundreds, tens and ones.', 'Perpustakaan sekolah ada 3 425 buah buku. Bina 3 425 menggunakan ribu, ratus, puluh dan sa.'],
    ['Tap +1000 three times, +100 four times, +10 twice and +1 five times.', 'Ketik +1000 tiga kali, +100 empat kali, +10 dua kali dan +1 lima kali.'],
    ['3 000 + 400 + 20 + 5 = 3 425 books.', '3 000 + 400 + 20 + 5 = 3 425 buah buku.']),

  task('1.2', 'write4082', 'digits', { word: ['four thousand and eighty-two', 'empat ribu lapan puluh dua'], goal: 4082 },
    ['Write in numerals', 'Tulis dalam angka'],
    ['Read the number card carefully and type the 4-digit numeral.', 'Baca kad nombor ini dengan teliti dan taip angka 4 digitnya.'],
    ['There are 4 thousands, 0 hundreds, 8 tens and 2 ones. Keep 0 in the hundreds place!', 'Ada 4 ribu, 0 ratus, 8 puluh dan 2 sa. Kekalkan 0 di tempat ratus!'],
    ['4 000 + 0 + 80 + 2 = 4 082. Dropping the zero would give 482.', '4 000 + 0 + 80 + 2 = 4 082. Jika sifar digugurkan ia menjadi 482.']),

  task('1.3', 'seq1000', 'sequence', { values: [2450, 3450, null, 5450], goal: 4450, choices: [3550, 4450, 4550] },
    ['Count in thousands', 'Bilang seribu-seribu'],
    ['These marathon bib numbers increase in thousands. Find the missing number.', 'Nombor bib maraton ini bertambah seribu-seribu. Cari nombor yang hilang.'],
    ['Look at the thousands digit: 2, 3, ___, 5. The last three digits stay 450.', 'Lihat digit ribu: 2, 3, ___, 5. Tiga digit terakhir kekal 450.'],
    ['3 450 + 1 000 = 4 450, followed by 5 450.', '3 450 + 1 000 = 4 450, diikuti oleh 5 450.']),

  task('1.4', 'pv7639', 'place4', { num: 7639, hi: 0, choices: [70, 700, 7000], goal: 7000 },
    ['Place & digit value', 'Nilai tempat & nilai digit'],
    ['Look at the 4-column place-value chart for 7 639. What is the digit value of 7?', 'Lihat carta nilai tempat 4 lajur bagi 7 639. Apakah nilai digit bagi 7?'],
    ['Check which column 7 sits in: Thousands, Hundreds, Tens or Ones?', 'Semak lajur kedudukan digit 7: Ribu, Ratus, Puluh atau Sa?'],
    ['7 is in the thousands place, so its digit value is 7 000.', '7 berada di tempat ribu, maka nilai digitnya ialah 7 000.']),

  task('1.5', 'est2000', 'estimate', { ref: 1000, ratio: 2, goal: 2000, choices: [500, 1000, 2000] },
    ['Estimate beads', 'Anggar manik'],
    ['Container A holds 1 000 beads. Container B is twice as full. Estimate Container B.', 'Bekas A berisi 1 000 biji manik. Bekas B dua kali lebih penuh. Anggarkan Bekas B.'],
    ['Double the reference amount of 1 000 beads.', 'Gandakan dua kuantiti rujukan 1 000 biji manik.'],
    ['Twice 1 000 is about 2 000 beads.', 'Dua kali 1 000 ialah kira-kira 2 000 biji manik.']),

  task('1.6', 'round1000', 'round', { start: 6000, step: 100, at: 6300, goal: 6000, choices: [6000, 7000] },
    ['Nearest thousand', 'Ribu terdekat'],
    ['Round 6 300 to the nearest thousand using the number line.', 'Bundarkan 6 300 kepada ribu terdekat menggunakan garis nombor.'],
    ['Compare 6 300 with the midpoint 6 500. Is it closer to 6 000 or 7 000?', 'Bandingkan 6 300 dengan titik tengah 6 500. Lebih dekat dengan 6 000 atau 7 000?'],
    ['6 300 is below 6 500 (only 300 away from 6 000), so it rounds down to 6 000.', '6 300 kurang daripada 6 500 (hanya 300 dari 6 000), maka dibundarkan kepada 6 000.']),

  task('1.7', 'pat100', 'sequence', { values: [5800, 5700, 5600, null], goal: 5500, choices: [5400, 5500, 5650] },
    ['Descending pattern', 'Pola menurun'],
    ['This number pattern decreases in hundreds. What number comes next?', 'Pola nombor ini menurun seratus-seratus. Apakah nombor seterusnya?'],
    ['Subtract 100 from 5 600.', 'Tolak 100 daripada 5 600.'],
    ['5 800, 5 700, 5 600, 5 500 — each step subtracts 100.', '5 800, 5 700, 5 600, 5 500 — setiap langkah menolak 100.']),

  task('1.8', 'prob10000', 'compare', { nums: [8419, 8491], goal: 1 },
    ['Highest attendance', 'Kehadiran tertinggi'],
    ['Saturday had 8 419 visitors and Sunday had 8 491 visitors. Tap the busier day.', 'Hari Sabtu ada 8 419 pengunjung dan Ahad ada 8 491 pengunjung. Ketik hari lebih ramai.'],
    ['Thousands (8) and hundreds (4) match — compare the tens digit (1 vs 9)!', 'Ribu (8) dan ratus (4) sama — bandingkan digit puluh (1 vs 9)!'],
    ['9 tens > 1 ten, so 8 491 (Sunday) had more visitors.', '9 puluh > 1 puluh, maka 8 491 (Ahad) mempunyai lebih ramai pengunjung.']),

  /* ===================== TOPIC 2: BASIC OPERATIONS ===================== */
  task('2.1', 'add4d', 'lazim', { op: '+', a: 2345, b: 1482, carry: '1', goal: 3827 },
    ['Add within 10 000', 'Tambah dalam 10 000'],
    ['A bakery sold 2 345 buns in May and 1 482 buns in June. Add them in vertical form.', 'Kedai roti menjual 2 345 roti pada Mei dan 1 482 pada Jun. Tambah dalam bentuk lazim.'],
    ['Ones: 5+2=7. Tens: 4+8=12 (write 2, carry 1). Hundreds: 3+4+1=8. Thousands: 2+1=3.', 'Sa: 5+2=7. Puluh: 4+8=12 (tulis 2, bawa 1). Ratus: 3+4+1=8. Ribu: 2+1=3.'],
    ['2 345 + 1 482 = 3 827 buns sold in total.', '2 345 + 1 482 = 3 827 biji roti dijual kesemuanya.']),

  task('2.2', 'sub4d', 'lazim', { op: '−', a: 5640, b: 2315, goal: 3325 },
    ['Subtract within 10 000', 'Tolak dalam 10 000'],
    ['A stadium has 5 640 seats. 2 315 seats are taken. How many seats are empty?', 'Sebuah stadium ada 5 640 tempat duduk. 2 315 telah diisi. Berapa tempat duduk kosong?'],
    ['Regroup 4 tens into 3 tens + 10 ones so you can do 10 − 5 = 5.', 'Kumpul semula 4 puluh kepada 3 puluh + 10 sa supaya boleh buat 10 − 5 = 5.'],
    ['5 640 − 2 315 = 3 325 empty seats.', '5 640 − 2 315 = 3 325 tempat duduk kosong.']),

  task('2.3', 'mul3d', 'lazim', { op: '×', a: 124, b: 3, goal: 372 },
    ['Vertical multiplication', 'Darab bentuk lazim'],
    ['Each box holds 124 crayons. Calculate the total crayons in 3 boxes (124 × 3).', 'Setiap kotak berisi 124 krayon. Hitung jumlah krayon dalam 3 kotak (124 × 3).'],
    ['Multiply from the right: 4×3=12 (write 2, carry 1), 2×3+1=7, 1×3=3.', 'Darab dari kanan: 4×3=12 (tulis 2, bawa 1), 2×3+1=7, 1×3=3.'],
    ['124 × 3 = 372 crayons altogether.', '124 × 3 = 372 batang krayon kesemuanya.']),

  task('2.4', 'divlong', 'lazim', { op: '÷', a: 84, b: 4, goal: 21 },
    ['Long division (⟌)', 'Bahagi bentuk lazim (⟌)'],
    ['84 pupils are split equally into 4 sports houses. Solve 84 ÷ 4 using the division bracket.', '84 murid dibahagi sama rata kepada 4 rumah sukan. Selesaikan 84 ÷ 4 menggunakan bentuk lazim.'],
    ['Divide tens first: 8 ÷ 4 = 2. Then divide ones: 4 ÷ 4 = 1.', 'Bahagi puluh dahulu: 8 ÷ 4 = 2. Kemudian bahagi sa: 4 ÷ 4 = 1.'],
    ['84 ÷ 4 = 21 pupils in each sports house.', '84 ÷ 4 = 21 orang murid dalam setiap rumah sukan.']),

  task('2.5', 'mixedop', 'sequence', { values: ['350', '+', '120', '−', '70', '=', null], goal: 400, choices: [300, 400, 540] },
    ['Mixed operations', 'Operasi bergabung'],
    ['Solve from left to right: 350 + 120 − 70.', 'Selesaikan dari kiri ke kanan: 350 + 120 − 70.'],
    ['First add 350 + 120 = 470, then subtract 70.', 'Mula-mula tambah 350 + 120 = 470, kemudian tolak 70.'],
    ['350 + 120 = 470, and 470 − 70 = 400.', '350 + 120 = 470, dan 470 − 70 = 400.']),

  task('2.6', 'unknownbox', 'anu', { left: '14 + ', right: ' = 30', goal: 16 },
    ['Find the unknown (□)', 'Cari nilai anu (□)'],
    ['Aina has 14 stickers. After buying □ more stickers, she has 30. Find □.', 'Aina ada 14 pelekat. Selepas membeli □ pelekat lagi, dia ada 30. Cari □.'],
    ['Subtract 14 from 30 to find the missing number inside □.', 'Tolak 14 daripada 30 untuk mencari nombor hilang di dalam □.'],
    ['14 + 16 = 30, so the unknown □ = 16.', '14 + 16 = 30, maka nilai anu □ = 16.']),

  task('2.7', 'opprob', 'lazim', { op: '×', a: 25, b: 10, goal: 250 },
    ['Multiply by 10', 'Darab dengan 10'],
    ['10 classes each collect 25 recyclable bottles. Find the total bottles (25 × 10).', '10 buah kelas masing-masing mengumpul 25 botol kitar semula. Cari jumlah botol (25 × 10).'],
    ['Multiplying a whole number by 10 shifts digits left and adds one zero.', 'Mendarab nombor bulat dengan 10 menambah satu sifar di belakang.'],
    ['25 × 10 = 250 bottles collected.', '25 × 10 = 250 botol dikumpul.']),

  /* ===================== TOPIC 3: FRACTIONS, DECIMALS & PERCENTAGES ===================== */
  task('3.1', 'equivfrac', 'frac', { parts: 6, goal: 3, ref: '1/2' },
    ['Equivalent fractions', 'Pecahan setara'],
    ['Shade the 6-part bar so it equals 1/2 (an equivalent fraction).', 'Lorekkan jalur 6 bahagian ini supaya setara dengan 1/2.'],
    ['Half of 6 equal parts is 3 parts: 1/2 = 3/6.', 'Separuh daripada 6 bahagian sama besar ialah 3 bahagian: 1/2 = 3/6.'],
    ['3/6 covers the exact same half as 1/2.', '3/6 meliputi separuh yang sama tepat dengan 1/2.']),

  task('3.2', 'dec035', 'grid100', { mode: 'dec', goal: 35 },
    ['Hundredths grid', 'Grid perseratus'],
    ['Shade 0.35 on the 100-square grid (each row is 0.10, each square is 0.01).', 'Lorekkan 0.35 pada petak 100 (setiap baris ialah 0.10, setiap petak ialah 0.01).'],
    ['Use +10 three times (0.30), then +1 five times (0.05).', 'Guna +10 tiga kali (0.30), kemudian +1 lima kali (0.05).'],
    ['35 out of 100 squares = 35/100 = 0.35.', '35 daripada 100 petak = 35/100 = 0.35.']),

  task('3.3', 'pct45', 'grid100', { mode: 'pct', goal: 45 },
    ['Percentages (%)', 'Peratus (%)'],
    ['45% of the garden is planted with roses. Shade 45% on the 100-square grid.', '45% taman ditanam dengan bunga ros. Lorekkan 45% pada petak 100.'],
    ['Percent means "out of 100". Shade 4 full rows (40) plus 5 squares.', 'Peratus bermaksud "daripada 100". Lorek 4 baris penuh (40) tambah 5 petak.'],
    ['45 squares out of 100 represents 45%.', '45 petak daripada 100 mewakili 45%.']),

  task('3.4', 'fdplink', 'sequence', { values: ['25/100', '=', '0.25', '=', null], goal: '25%', choices: ['2.5%', '25%', '75%'] },
    ['Fraction, decimal, %', 'Pecahan, perpuluhan, %'],
    ['Match 25/100 and 0.25 to its percentage.', 'Padankan 25/100 dan 0.25 dengan peratusannya.'],
    ['25 out of 100 is written with the % symbol as 25%.', '25 daripada 100 ditulis dengan simbol % sebagai 25%.'],
    ['25/100 = 0.25 = 25% — three ways to write the same value!', '25/100 = 0.25 = 25% — tiga cara menulis nilai yang sama!']),

  task('3.5', 'fracprob', 'frac', { parts: 8, goal: 5, ref: '2/8 + 3/8' },
    ['Adding like fractions', 'Tambah pecahan penyebut sama'],
    ['Siti ate 2/8 of a pie and Danial ate 3/8. Shade the total fraction eaten.', 'Siti makan 2/8 pai dan Danial makan 3/8. Lorek jumlah pecahan yang dimakan.'],
    ['Keep the denominator 8 and add the numerators: 2 + 3 = 5.', 'Kekalkan penyebut 8 dan tambah pengangka: 2 + 3 = 5.'],
    ['2/8 + 3/8 = 5/8 of the pie was eaten.', '2/8 + 3/8 = 5/8 daripada pai telah dimakan.']),

  /* ===================== TOPIC 4: MONEY ===================== */
  task('4.1', 'addrmsen', 'lazim', { op: '+', a: '24.50', b: '13.25', prefix: 'RM', goal: '37.75', dot: true },
    ['Add RM & sen', 'Tambah RM & sen'],
    ['A school bag is RM24.50 and a pencil case is RM13.25. Find the total (keep the dot).', 'Beg sekolah RM24.50 dan kotak pensel RM13.25. Cari jumlahnya (kekalkan titik).'],
    ['Line up the decimal points: 50 sen + 25 sen = 75 sen, RM24 + RM13 = RM37.', 'Susun titik perpuluhan sebaris: 50 sen + 25 sen = 75 sen, RM24 + RM13 = RM37.'],
    ['RM24.50 + RM13.25 = RM37.75.', 'RM24.50 + RM13.25 = RM37.75.']),

  task('4.2', 'subrmsen', 'lazim', { op: '−', a: '50.00', b: '18.50', prefix: 'RM', goal: '31.50', dot: true },
    ['Subtract RM & sen', 'Tolak RM & sen'],
    ['You pay RM50.00 for a RM18.50 football. Calculate your change.', 'Kamu bayar RM50.00 untuk bola RM18.50. Hitung baki wang kamu.'],
    ['50.00 − 18.50: subtract 18 first (32.00), then subtract 0.50.', '50.00 − 18.50: tolak 18 dahulu (32.00), kemudian tolak 0.50.'],
    ['RM50.00 − RM18.50 = RM31.50 change.', 'RM50.00 − RM18.50 = RM31.50 baki.']),

  task('4.3', 'mixmoney', 'sequence', { values: ['RM40', '+', 'RM15', '−', 'RM20', '=', null], goal: 'RM35', choices: ['RM25', 'RM35', 'RM75'] },
    ['Mixed money ops', 'Operasi bergabung wang'],
    ['Farah has RM40, receives RM15 angpau, then spends RM20. How much is left?', 'Farah ada RM40, terima RM15, kemudian belanja RM20. Berapakah baki?'],
    ['Add RM40 + RM15 = RM55, then subtract RM20.', 'Tambah RM40 + RM15 = RM55, kemudian tolak RM20.'],
    ['RM40 + RM15 − RM20 = RM35 left.', 'RM40 + RM15 − RM20 = RM35 tinggal.']),

  task('4.4', 'mulrm', 'lazim', { op: '×', a: 16, b: 4, prefix: 'RM', goal: 64 },
    ['Multiply money', 'Darab wang'],
    ['1 storybook costs RM16. Calculate the cost of 4 storybooks.', '1 buku cerita berharga RM16. Hitung harga 4 buah buku cerita.'],
    ['Multiply 6 × 4 = 24 (write 4, carry 2), then 1 × 4 + 2 = 6.', 'Darab 6 × 4 = 24 (tulis 4, bawa 2), kemudian 1 × 4 + 2 = 6.'],
    ['4 × RM16 = RM64.', '4 × RM16 = RM64.']),

  task('4.5', 'divrm', 'lazim', { op: '÷', a: 96, b: 3, prefix: 'RM', goal: 32 },
    ['Divide money', 'Bahagi wang'],
    ['RM96 prize money is shared equally among 3 winners. How much does each get?', 'Hadiah RM96 dibahagi sama rata kepada 3 pemenang. Berapa seorang dapat?'],
    ['9 ÷ 3 = 3, and 6 ÷ 3 = 2.', '9 ÷ 3 = 3, dan 6 ÷ 3 = 2.'],
    ['RM96 ÷ 3 = RM32 per winner.', 'RM96 ÷ 3 = RM32 seorang pemenang.']),

  task('4.6', 'aseancurr', 'currency', { country: ['Thailand', 'Thailand'], flag: '🇹🇭', choices: [['Baht', 'Baht'], ['Rupiah', 'Rupiah'], ['Peso', 'Peso']], goal: 0 },
    ['ASEAN currencies', 'Mata wang ASEAN'],
    ['Which ASEAN currency is used in Thailand?', 'Apakah mata wang negara ASEAN yang digunakan di Thailand?'],
    ['Indonesia uses Rupiah, the Philippines uses Peso — what about Thailand?', 'Indonesia guna Rupiah, Filipina guna Peso — bagaimana dengan Thailand?'],
    ['Thailand uses the Baht (THB). Malaysia uses Ringgit (MYR).', 'Thailand menggunakan Baht (THB). Malaysia menggunakan Ringgit (MYR).']),

  task('4.7', 'needswants', 'sort', { items: ['rice', 'toy', 'shoes', 'game'], labels: [['Needs', 'Keperluan'], ['Wants', 'Kehendak']], map: { rice: 0, shoes: 0, toy: 1, game: 1 }, goal: 4 },
    ['Needs vs Wants', 'Keperluan vs Kehendak'],
    ['Sort each item into Needs (essential) or Wants (nice to have).', 'Asingkan setiap barang kepada Keperluan (penting) atau Kehendak (ingin dimiliki).'],
    ['Food and school shoes are Needs; toys and video games are Wants.', 'Makanan dan kasut sekolah ialah Keperluan; mainan dan permainan ialah Kehendak.'],
    ['Knowing Needs vs Wants helps us save money wisely!', 'Membezakan Keperluan dan Kehendak membantu kita menabung dengan bijak!']),

  task('4.8', 'moneyprob', 'lazim', { op: '−', a: 100, b: 68, prefix: 'RM', goal: 32 },
    ['Budget problem', 'Masalah bajet'],
    ['Dad has RM100 and buys groceries worth RM68. How much money is left (RM)?', 'Ayah ada RM100 dan membeli barangan bernilai RM68. Berapa baki wang (RM)?'],
    ['Count on from 68 to 100: +2 to 70, +30 to 100.', 'Bilang naik dari 68 ke 100: +2 ke 70, +30 ke 100.'],
    ['RM100 − RM68 = RM32 remaining.', 'RM100 − RM68 = RM32 berbaki.']),

  /* ===================== TOPIC 5: TIME ===================== */
  task('5.1', 'schedule3', 'tablepick', {
    head: [['Time', 'Masa'], ['Activity', 'Aktiviti']],
    rows: [['8:00 a.m.', ['Assembly', 'Perhimpunan']], ['8:30 a.m.', ['Mathematics', 'Matematik']], ['9:30 a.m.', ['Recess', 'Rehat']]],
    choices: [['30 minutes', '30 minit'], ['60 minutes', '60 minit'], ['90 minutes', '90 minit']],
    goal: 1,
  },
    ['Read a timetable', 'Baca jadual waktu'],
    ['Look at the school timetable. How long is the Mathematics lesson?', 'Lihat jadual waktu sekolah ini. Berapa lamakah kelas Matematik?'],
    ['Mathematics starts at 8:30 a.m. and ends at 9:30 a.m.', 'Matematik bermula 8:30 pagi dan tamat 9:30 pagi.'],
    ['From 8:30 a.m. to 9:30 a.m. is 1 hour = 60 minutes.', 'Dari 8:30 pagi hingga 9:30 pagi ialah 1 jam = 60 minit.']),

  task('5.2', 'minsec', 'sequence', { values: ['3 min', '=', null, 's'], goal: 180, choices: [30, 120, 180] },
    ['Minutes to seconds', 'Minit kepada saat'],
    ['Convert 3 minutes into seconds (1 minute = 60 seconds).', 'Tukarkan 3 minit kepada saat (1 minit = 60 saat).'],
    ['Multiply 3 × 60 seconds.', 'Darab 3 × 60 saat.'],
    ['3 × 60 = 180 seconds.', '3 × 60 = 180 saat.']),

  task('5.3', 'calmay', 'calgrid', { month: ['May', 'Mei'], days: 31, mark: 5, goal: 19 },
    ['Calendar explorer', 'Teroka kalendar'],
    ['Sports Day is on 5 May (highlighted). The Science Fair is 2 weeks later. Tap its date!', 'Hari Sukan pada 5 Mei (diserlahkan). Pameran Sains 2 minggu kemudian. Ketik tarikhnya!'],
    ['1 week = 7 days, so 2 weeks = 14 days. Add 5 + 14 (jump 2 rows down!).', '1 minggu = 7 hari, maka 2 minggu = 14 hari. Tambah 5 + 14 (turun 2 baris!).'],
    ['5 + 14 = 19 May — exactly two rows below 5 May on the calendar.', '5 + 14 = 19 Mei — tepat dua baris di bawah 5 Mei pada kalendar.']),

  task('5.4', 'addtime', 'lazim', { op: '+', a: 25, b: 30, suffix: ' min', goal: 55 },
    ['Add time', 'Tambah masa'],
    ['Ravi reads for 25 minutes and draws for 30 minutes. Find the total time (minutes).', 'Ravi membaca 25 minit dan melukis 30 minit. Cari jumlah masa (minit).'],
    ['Add 25 + 30 in vertical form.', 'Tambah 25 + 30 dalam bentuk lazim.'],
    ['25 min + 30 min = 55 minutes.', '25 min + 30 min = 55 minit.']),

  task('5.5', 'subtime', 'lazim', { op: '−', a: 48, b: 15, suffix: ' min', goal: 33 },
    ['Subtract time', 'Tolak masa'],
    ['A cartoon is 48 minutes long. 15 minutes have passed. How many minutes remain?', 'Kartun berdurasi 48 minit. 15 minit telah berlalu. Berapa minit lagi?'],
    ['Subtract 48 − 15.', 'Tolak 48 − 15.'],
    ['48 − 15 = 33 minutes remaining.', '48 − 15 = 33 minit lagi.']),

  task('5.7', 'multime', 'lazim', { op: '×', a: 12, b: 4, suffix: ' min', goal: 48 },
    ['Multiply time', 'Darab masa'],
    ['Each badminton match lasts 12 minutes. How long do 4 matches take (minutes)?', 'Setiap perlawanan badminton mengambil 12 minit. Berapa lama 4 perlawanan (minit)?'],
    ['Multiply 12 × 4.', 'Darab 12 × 4.'],
    ['4 × 12 minutes = 48 minutes.', '4 × 12 minit = 48 minit.']),

  task('5.8', 'divtime', 'lazim', { op: '÷', a: 60, b: 5, suffix: ' min', goal: 12 },
    ['Divide time', 'Bahagi masa'],
    ['60 minutes of piano practice is split equally across 5 songs. Minutes per song?', '60 minit latihan piano dibahagi sama rata bagi 5 lagu. Minit bagi setiap lagu?'],
    ['Solve 60 ÷ 5.', 'Selesaikan 60 ÷ 5.'],
    ['60 ÷ 5 = 12 minutes per song.', '60 ÷ 5 = 12 minit bagi setiap lagu.']),

  task('5.9', 'timeprob', 'sequence', { values: ['2 h', '+', '3 h', '=', null], goal: '5 h', choices: ['4 h', '5 h', '6 h'] },
    ['Journey time', 'Masa perjalanan'],
    ['A bus ride takes 2 hours to Ipoh and 3 more hours to Penang. Total journey time?', 'Bas mengambil 2 jam ke Ipoh dan 3 jam lagi ke Pulau Pinang. Jumlah masa perjalanan?'],
    ['Add the two durations: 2 hours + 3 hours.', 'Tambah kedua-dua tempoh: 2 jam + 3 jam.'],
    ['2 h + 3 h = 5 hours in total.', '2 jam + 3 jam = 5 jam kesemuanya.']),

  /* ===================== TOPIC 6: MEASUREMENT ===================== */
  task('6.1', 'convlength', 'sequence', { values: ['2 m 45 cm', '=', null, 'cm'], goal: 245, choices: [2045, 245, 65] },
    ['Metres & centimetres', 'Meter & sentimeter'],
    ['A jump rope is 2 m 45 cm long. Convert its length to cm (1 m = 100 cm).', 'Tali lompat panjangnya 2 m 45 cm. Tukarkan panjangnya kepada cm (1 m = 100 cm).'],
    ['2 m = 200 cm. Add 200 cm + 45 cm.', '2 m = 200 cm. Tambah 200 cm + 45 cm.'],
    ['200 cm + 45 cm = 245 cm.', '200 cm + 45 cm = 245 cm.']),

  task('6.2', 'convmass', 'sequence', { values: ['3 kg 200 g', '=', null, 'g'], goal: 3200, choices: [320, 3200, 3020] },
    ['Kilograms & grams', 'Kilogram & gram'],
    ['A watermelon has a mass of 3 kg 200 g. Express its mass in grams (1 kg = 1 000 g).', 'Sebiji tembikai berjisim 3 kg 200 g. Nyatakan jisimnya dalam gram (1 kg = 1 000 g).'],
    ['3 kg = 3 000 g. Add 200 g.', '3 kg = 3 000 g. Tambah 200 g.'],
    ['3 000 g + 200 g = 3 200 g.', '3 000 g + 200 g = 3 200 g.']),

  task('6.3', 'convvol', 'sequence', { values: ['1 ℓ 500 mℓ', '=', null, 'mℓ'], goal: 1500, choices: [150, 1050, 1500] },
    ['Litres & millilitres', 'Liter & mililiter'],
    ['A jug holds 1 ℓ 500 mℓ of orange juice. Convert to millilitres (1 ℓ = 1 000 mℓ).', 'Sebuah jag berisi 1 ℓ 500 mℓ jus oren. Tukar kepada mililiter (1 ℓ = 1 000 mℓ).'],
    ['1 ℓ = 1 000 mℓ. Add 500 mℓ.', '1 ℓ = 1 000 mℓ. Tambah 500 mℓ.'],
    ['1 000 mℓ + 500 mℓ = 1 500 mℓ.', '1 000 mℓ + 500 mℓ = 1 500 mℓ.']),

  task('6.4', 'measprob', 'lazim', { op: '−', a: 850, b: 320, suffix: ' g', goal: 530 },
    ['Baking flour', 'Tepung kek'],
    ['Mum has 850 g of flour and uses 320 g for cupcakes. How many grams are left?', 'Ibu ada 850 g tepung dan guna 320 g untuk kek cawan. Berapa gram yang tinggal?'],
    ['Subtract 850 − 320 in vertical form.', 'Tolak 850 − 320 dalam bentuk lazim.'],
    ['850 g − 320 g = 530 g of flour left.', '850 g − 320 g = 530 g tepung yang tinggal.']),

  /* ===================== TOPIC 7: SPACE ===================== */
  task('7.1', 'prismid', 'poly', { show: 'triprism', choices: [['Triangular prism', 'Prisma segi tiga'], ['Square prism', 'Prisma segi empat sama'], ['Cylinder', 'Silinder']], goal: 0 },
    ['Name the prism', 'Namakan prisma'],
    ['This prism has 2 identical triangular bases and 3 rectangular faces. Name it!', 'Prisma ini ada 2 tapak segi tiga sama dan 3 muka segi empat tepat. Namakannya!'],
    ['A prism is named after the shape of its two identical opposite bases.', 'Prisma dinamakan mengikut bentuk dua tapaknya yang sama.'],
    ['Because its two opposite bases are triangles, it is a triangular prism.', 'Kerana dua tapak bertentangannya berbentuk segi tiga, ia ialah prisma segi tiga.']),

  task('7.2', 'prismornot', 'sort', { items: ['cube', 'sphere', 'triprism', 'cone'], labels: [['Prism', 'Prisma'], ['Non-prism', 'Bukan prisma']], map: { cube: 0, triprism: 0, sphere: 1, cone: 1 }, goal: 4 },
    ['Prism or Non-prism?', 'Prisma atau Bukan prisma?'],
    ['Sort each 3D shape: Prisms have flat faces only and a uniform cross-section.', 'Asingkan setiap bentuk 3D: Prisma hanya ada permukaan rata dan keratan rentas seragam.'],
    ['Cubes and triangular prisms are prisms; spheres and cones have curved faces (non-prisms).', 'Kubus dan prisma segi tiga ialah prisma; sfera dan kon ada permukaan melengkung (bukan prisma).'],
    ['Prisms never have curved surfaces!', 'Prisma tidak pernah mempunyai permukaan melengkung!']),

  task('7.3', 'hexagon', 'poly', { show: 'hexagon', choices: [['Pentagon (5)', 'Pentagon (5)'], ['Hexagon (6)', 'Heksagon (6)'], ['Octagon (8)', 'Oktagon (8)']], goal: 1 },
    ['Regular polygons', 'Poligon sekata'],
    ['Count the equal straight sides of this honeycomb shape. Which regular polygon is it?', 'Kira sisi lurus sama panjang bentuk sarang lebah ini. Poligon sekata apakah ini?'],
    ['Count around the shape: 1, 2, 3, 4, 5, 6 equal sides!', 'Kira sekeliling bentuk: 1, 2, 3, 4, 5, 6 sisi sama panjang!'],
    ['A 6-sided regular polygon is called a hexagon.', 'Poligon sekata 6 sisi dipanggil heksagon.']),

  task('7.4', 'symmetry', 'sym', { shape: 'square', max: 4, goal: 4 },
    ['Axes of symmetry', 'Paksi simetri'],
    ['Tap "+ Fold line" to draw ALL axes of symmetry on this square.', 'Ketik "+ Garis lipatan" untuk melukis SEMUA paksi simetri pada segi empat sama ini.'],
    ['A square folds evenly vertically, horizontally, and along both diagonals.', 'Segi empat sama boleh dilipat sama rata menegak, mengufuk, dan kedua-dua pepenjuru.'],
    ['A square has 4 axes of symmetry (2 straight + 2 diagonal).', 'Segi empat sama mempunyai 4 paksi simetri (2 lurus + 2 pepenjuru).']),

  task('7.5', 'spaceprob', 'poly', { show: 'pentagon', choices: [['5 vertices', '5 bucu'], ['6 vertices', '6 bucu'], ['8 vertices', '8 bucu']], goal: 0 },
    ['Polygon corners', 'Bucu poligon'],
    ['How many vertices (corners) does this regular pentagon have?', 'Berapakah bilangan bucu bagi pentagon sekata ini?'],
    ['In any regular polygon, the number of vertices equals the number of sides.', 'Bagi sebarang poligon sekata, bilangan bucu sama dengan bilangan sisi.'],
    ['A pentagon has 5 sides and 5 vertices.', 'Pentagon mempunyai 5 sisi dan 5 bucu.']),

  /* ===================== TOPIC 8: COORDINATES ===================== */
  task('8.1', 'coordmap', 'coord', { target: ['Lighthouse', 'Rumah api'], clue: 'C4', goal: 'C4', items: { A2: '🌴', B5: '⛵', C4: '🗼', E1: '🏕️' } },
    ['Find the coordinates', 'Cari koordinat'],
    ['Tap the Lighthouse (🗼) on the grid at column C, row 4 (C4).', 'Ketik Rumah Api (🗼) pada grid di lajur C, baris 4 (C4).'],
    ['Move right along the bottom letters to C, then go up to row 4.', 'Gerak ke kanan mengikut huruf di bawah ke C, kemudian naik ke baris 4.'],
    ['Column C and row 4 meet at coordinate C4!', 'Lajur C dan baris 4 bertemu pada koordinat C4!']),

  task('8.2', 'coordmove', 'coord', { target: ['Treasure', 'Harta karun'], clue: 'D3', goal: 'D3', items: { B3: '🧭', D3: '💎', D5: '🌋' } },
    ['Treasure steps', 'Langkah harta karun'],
    ['Start at the compass (B3). Move 2 squares to the RIGHT to find the treasure!', 'Mula di kompas (B3). Gerak 2 petak ke KANAN untuk jumpa harta karun!'],
    ['Moving 2 squares right from B takes you B → C → D, staying on row 3.', 'Bergerak 2 petak ke kanan dari B membawa kamu B → C → D, kekal di baris 3.'],
    ['2 squares right from B3 lands on D3 (💎)!', '2 petak ke kanan dari B3 mendarat di D3 (💎)!']),

  /* ===================== TOPIC 9: DATA HANDLING ===================== */
  task('9.1', 'sortpet', 'sort', { items: ['cat', 'fish', 'cat', 'cat'], labels: [['Cats', 'Kucing'], ['Fish', 'Ikan']], map: { cat: 0, fish: 1 }, goal: 4 },
    ['Classify pets', 'Kelaskan haiwan'],
    ['Sort the class pet survey cards into Cats and Fish.', 'Asingkan kad tinjauan haiwan kelas kepada Kucing dan Ikan.'],
    ['Tap Cats for 🐱 and Fish for 🐟.', 'Ketik Kucing untuk 🐱 dan Ikan untuk 🐟.'],
    ['3 pupils chose Cats and 1 pupil chose Fish.', '3 murid memilih Kucing dan 1 murid memilih Ikan.']),

  task('9.2', 'piechart', 'pie', { slices: [{ label: ['Bus', 'Bas'], v: 10, color: '#4b8fe2' }, { label: ['Car', 'Kereta'], v: 6, color: '#48b885' }, { label: ['Walk', 'Jalan kaki'], v: 4, color: '#f6b243' }], choices: [['Bus', 'Bas'], ['Car', 'Kereta'], ['Walk', 'Jalan kaki']], goal: 0 },
    ['Read a pie chart', 'Baca carta pai'],
    ['This pie chart shows how 20 pupils travel to school. Which transport is the MOST popular?', 'Carta pai ini menunjukkan cara 20 murid ke sekolah. Pengangkutan manakah PALING popular?'],
    ['Look for the largest coloured slice in the pie chart.', 'Cari sektor berwarna yang paling besar dalam carta pai.'],
    ['Bus has the largest slice (10 pupils — half the circle!).', 'Bas mempunyai sektor terbesar (10 murid — separuh bulatan!).']),

  task('9.3', 'piebarlink', 'pie', { slices: [{ label: ['Apple', 'Epal'], v: 8, color: '#ee5849' }, { label: ['Mango', 'Mangga'], v: 4, color: '#f6b243' }, { label: ['Grape', 'Anggur'], v: 4, color: '#8d6ce8' }], choices: ['12', '16', '20'], goal: 1 },
    ['Total from pie chart', 'Jumlah carta pai'],
    ['The pie chart shows favourite fruits: Apple (8), Mango (4) and Grape (4). Find the TOTAL pupils.', 'Carta pai menunjukkan buah kegemaran: Epal (8), Mangga (4) dan Anggur (4). Cari JUMLAH murid.'],
    ['Add all three slices together: 8 + 4 + 4.', 'Tambah ketiga-tiga sektor bersama: 8 + 4 + 4.'],
    ['8 + 4 + 4 = 16 pupils surveyed in total.', '8 + 4 + 4 = 16 orang murid ditinjau kesemuanya.']),

  task('9.4', 'dataproblem', 'pie', { slices: [{ label: ['Football', 'Bola sepak'], v: 9, color: '#2fa36b' }, { label: ['Badminton', 'Badminton'], v: 6, color: '#4b8fe2' }, { label: ['Chess', 'Catur'], v: 3, color: '#eb9334' }], choices: ['3', '6', '12'], goal: 1 },
    ['Compare pie slices', 'Banding sektor pai'],
    ['How many MORE pupils chose Football (9) than Chess (3)?', 'Berapa LEBIH RAMAI murid memilih Bola sepak (9) berbanding Catur (3)?'],
    ['Subtract Chess (3) from Football (9): 9 − 3.', 'Tolak Catur (3) daripada Bola sepak (9): 9 − 3.'],
    ['9 − 3 = 6 more pupils chose Football than Chess.', '9 − 3 = 6 orang murid lebih ramai memilih Bola sepak berbanding Catur.']),
]

export const tasksFor = (chapter) => activities.filter((a) => Number(a.sk[0]) === chapter)

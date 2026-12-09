import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T5.js'

/* Tahun 5 · KSSR Matematik (Semakan 2017) */
const spend = {
  kind: 'pie', parts: [
    { v: 40, label: L('Food', 'Makanan') },
    { v: 25, label: L('Transport', 'Pengangkutan') },
    { v: 20, label: L('Savings', 'Simpanan') },
    { v: 15, label: L('Others', 'Lain-lain') },
  ], show: 'pct',
}
const marks = { kind: 'bar', cats: ['Ain', 'Bala', 'Cheng', 'Dina', 'Eric'], values: [72, 85, 64, 85, 79], max: 100, step: 10, ylabel: L('Marks', 'Markah') }
const map = {
  kind: 'plot', x: [0, 9, 1], y: [0, 7, 1], xlabel: 'km', ylabel: 'km',
  points: [
    { at: [1, 2], label: L('Home', 'Rumah'), color: 1 },
    { at: [7, 2], label: L('Clinic', 'Klinik'), color: 0 },
    { at: [7, 6], label: L('Park', 'Taman'), color: 2 },
  ],
  guides: [{ pts: [[1, 2], [7, 2]] }, { pts: [[7, 2], [7, 6]] }],
}

export default [
  // ---- Bab 1 · Nombor bulat dan operasi asas
  q('T5-1-01', {
    sk: '1.1', p: ['What is the value of the digit 6 in 864 105?', 'Apakah nilai digit 6 dalam 864 105?'],
    a: '60 000', o: [['600 000', 'place'], ['6000', 'place'], ['6', 'place']],
    h: ['Name the places from the right: ones, tens, hundreds, thousands, ten thousands…', 'Namakan tempat dari kanan: sa, puluh, ratus, ribu, puluh ribu…'],
    w: ['6 is in the ten thousands place: 60 000.', '6 di tempat puluh ribu: 60 000.'],
  }),
  q('T5-1-02', {
    sk: '1.2', p: ['Which number is a prime number?', 'Nombor manakah nombor perdana?'],
    a: '41', o: [['51', 'fact'], ['39', 'fact'], ['57', 'fact']],
    h: ['A prime has exactly two factors: 1 and itself. Try dividing by 3 and 7.', 'Nombor perdana ada tepat dua faktor: 1 dan dirinya. Cuba bahagi dengan 3 dan 7.'],
    w: ['51 = 3 × 17, 39 = 3 × 13, 57 = 3 × 19. Only 41 has no factors other than 1 and 41.', '51 = 3 × 17, 39 = 3 × 13, 57 = 3 × 19. Hanya 41 tiada faktor selain 1 dan 41.'],
  }),
  q('T5-1-03', {
    sk: '1.4', p: ['Round 349 999 to the nearest hundred thousand.', 'Bundarkan 349 999 kepada ratus ribu yang terdekat.'],
    fig: { kind: 'numline', from: 300000, to: 400000, step: 10000, every: 5, points: [{ at: 349999, label: '349 999', color: 0 }] },
    a: '300 000', o: [['400 000', 'round'], ['350 000', 'round'], ['340 000', 'round']],
    h: ['Look only at the ten thousands digit.', 'Lihat digit puluh ribu sahaja.'],
    w: ['The ten thousands digit is 4 (less than 5), so it rounds down to 300 000, even though it is very close to the middle.', 'Digit puluh ribu ialah 4 (kurang daripada 5), jadi dibundarkan ke bawah kepada 300 000, walaupun sangat hampir dengan titik tengah.'],
  }),
  q('T5-1-04', {
    sk: '1.7', p: ['Calculate.', 'Hitung.'], m: '45 000 − (12 500 + 8000) ÷ 5',
    a: '40 900', o: [['4900', 'bodmas'], ['34 100', 'bodmas'], ['41 900', 'regroup']],
    h: ['Brackets first, then ÷, then −.', 'Kurungan dahulu, kemudian ÷, kemudian −.'],
    w: ['12 500 + 8000 = 20 500. 20 500 ÷ 5 = 4100. 45 000 − 4100 = 40 900.', '12 500 + 8000 = 20 500. 20 500 ÷ 5 = 4100. 45 000 − 4100 = 40 900.'],
  }),
  q('T5-1-05', {
    sk: '1.5', p: ['Find the missing number.', 'Cari nombor yang tertinggal.'], m: '62 500, 125 000, 250 000, ☐',
    a: '500 000', o: [['375 000', 'pattern'], ['312 500', 'pattern'], ['1 000 000', 'pattern']],
    h: ['The numbers are not going up by the same amount. Try multiplying.', 'Nombor tidak bertambah sama banyak. Cuba darab.'],
    w: ['Each number is doubled: 250 000 × 2 = 500 000.', 'Setiap nombor digandakan: 250 000 × 2 = 500 000.'],
  }),
  q('T5-1-06', {
    sk: '1.9', p: ['A stadium has 87 500 seats. 64 238 tickets are sold. How many seats are still empty?', 'Sebuah stadium ada 87 500 tempat duduk. 64 238 tiket telah dijual. Berapa tempat duduk masih kosong?'],
    a: '23 262', o: [['23 372', 'regroup'], ['151 738', 'op'], ['24 262', 'regroup']],
    h: ['Seats minus tickets sold.', 'Tempat duduk tolak tiket dijual.'],
    w: ['87 500 − 64 238 = 23 262. Check: 23 262 + 64 238 = 87 500.', '87 500 − 64 238 = 23 262. Semak: 23 262 + 64 238 = 87 500.'],
  }),

  // ---- Bab 2 · Pecahan, perpuluhan dan peratus
  q('T5-2-01', {
    sk: '2.1', p: ['Multiply.', 'Darab.'], m: '{2}/{3} × {9}/{10}',
    a: '{3}/{5}', o: [['{11}/{13}', 'denom'], ['{20}/{27}', 'inv'], ['{18}/{13}', 'frac']],
    h: ['Multiply tops together and bottoms together, then simplify.', 'Darab pengangka dengan pengangka dan penyebut dengan penyebut, kemudian permudahkan.'],
    w: ['{2 × 9}/{3 × 10} = {18}/{30} = {3}/{5}.', '{2 × 9}/{3 × 10} = {18}/{30} = {3}/{5}.'],
  }),
  q('T5-2-02', {
    sk: '2.1', p: ['The bar is {3}/{4} shaded. What is {2}/{3} of the shaded part, as a fraction of the whole bar?', 'Bar ini {3}/{4} berlorek. Berapakah {2}/{3} daripada bahagian berlorek, sebagai pecahan seluruh bar?'],
    fig: { kind: 'frac', items: [{ shape: 'bar', n: 4, shaded: 3, color: 1 }], size: 5 },
    a: '{1}/{2}', o: [['{5}/{7}', 'denom'], ['{2}/{3}', 'read'], ['{1}/{4}', 'compl']],
    h: ['“Of” means multiply: {2}/{3} × {3}/{4}.', '“Daripada” bermaksud darab: {2}/{3} × {3}/{4}.'],
    w: ['{2}/{3} × {3}/{4} = {6}/{12} = {1}/{2}. Two of the three shaded quarters is half the bar.', '{2}/{3} × {3}/{4} = {6}/{12} = {1}/{2}. Dua daripada tiga suku berlorek ialah separuh bar.'],
  }),
  q('T5-2-03', {
    sk: '2.2', p: ['Multiply.', 'Darab.'], m: '3.46 × 100',
    a: '346', o: [['34.6', 'dec'], ['3460', 'dec'], ['300.46', 'place']],
    h: ['× 100 moves every digit two places to the left.', '× 100 menggerakkan setiap digit dua tempat ke kiri.'],
    w: ['3.46 × 100 = 346.', '3.46 × 100 = 346.'],
  }),
  q('T5-2-04', {
    sk: '2.3', p: ['Last year a kedai runcit sold 400 packets of milk a month. This year it sells 150% of that. How many packets a month now?', 'Tahun lalu sebuah kedai runcit menjual 400 kotak susu sebulan. Tahun ini ia menjual 150% daripada jumlah itu. Berapa kotak sebulan sekarang?'],
    a: '600', o: [['550', 'pct'], ['200', 'pct'], ['60 000', 'pct']],
    h: ['150% = 100% + 50%.', '150% = 100% + 50%.'],
    w: ['100% of 400 = 400 and 50% = 200. 400 + 200 = 600.', '100% daripada 400 = 400 dan 50% = 200. 400 + 200 = 600.'],
  }),
  q('T5-2-05', {
    sk: '2.3', p: ['What percentage of the grid is shaded?', 'Berapakah peratus grid yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'grid', rows: 4, cols: 5, shaded: 7, color: 4 }], size: 4.4 },
    a: '35%', o: [['7%', 'pct'], ['65%', 'compl'], ['70%', 'pct']],
    h: ['First write it as a fraction of 20 squares.', 'Tulis dahulu sebagai pecahan daripada 20 petak.'],
    w: ['{7}/{20} = {35}/{100} = 35%.', '{7}/{20} = {35}/{100} = 35%.'],
  }),
  q('T5-2-06', {
    sk: '2.4', p: ['A 2-litre bottle of syrup is poured into cups of 0.25 ℓ. How many cups are filled?', 'Sebotol sirap 2 liter dituang ke dalam cawan 0.25 ℓ. Berapa cawan dapat diisi?'],
    a: '8', o: [['0.5', 'op'], ['4', 'dec'], ['80', 'dec']],
    h: ['How many quarters are in 1? In 2?', 'Berapa suku dalam 1? Dalam 2?'],
    w: ['2 ÷ 0.25 = 8 cups (4 cups in each litre).', '2 ÷ 0.25 = 8 cawan (4 cawan setiap liter).'],
  }),

  // ---- Bab 3 · Wang
  q('T5-3-01', {
    sk: '3.3', p: ['Siti saves RM2000 in a bank at 3% simple interest a year. How much interest does she get after 1 year?', 'Siti menyimpan RM2000 di bank dengan faedah mudah 3% setahun. Berapakah faedah selepas 1 tahun?'],
    a: 'RM60', o: [['RM600', 'pct'], ['RM6', 'pct'], ['RM2060', 'interest']],
    h: ['Interest = 3% of RM2000.', 'Faedah = 3% daripada RM2000.'],
    w: ['{3}/{100} × RM2000 = RM60. (RM2060 is the total in the account, not the interest.)', '{3}/{100} × RM2000 = RM60. (RM2060 ialah jumlah dalam akaun, bukan faedah.)'],
  }),
  q('T5-3-02', {
    sk: '3.3', p: ['RM1000 earns 10% compound interest a year. How much is in the account after 2 years?', 'RM1000 mendapat faedah kompaun 10% setahun. Berapakah jumlah dalam akaun selepas 2 tahun?'],
    fig: { kind: 'bar', cats: [L('Start', 'Mula'), L('Year 1', 'Tahun 1'), L('Year 2', 'Tahun 2')], values: [1000, 1100, 1210], max: 1400, step: 200, ylabel: 'RM', showValues: true },
    a: 'RM1210', o: [['RM1200', 'interest'], ['RM1100', 'read'], ['RM1020', 'pct']],
    h: ['Year 2 earns interest on RM1100, not on RM1000.', 'Tahun 2 mendapat faedah atas RM1100, bukan RM1000.'],
    w: ['Year 1: RM1000 + RM100 = RM1100. Year 2: RM1100 + RM110 = RM1210. Simple interest would give only RM1200.', 'Tahun 1: RM1000 + RM100 = RM1100. Tahun 2: RM1100 + RM110 = RM1210. Faedah mudah hanya memberi RM1200.'],
  }),
  q('T5-3-03', {
    sk: '3.2', p: ['Calculate.', 'Hitung.'], m: 'RM250 − RM12.50 × 6',
    a: 'RM175', o: [['RM1425', 'bodmas'], ['RM237.50', 'read'], ['RM185', 'fact']],
    h: ['Multiply before you subtract.', 'Darab sebelum tolak.'],
    w: ['RM12.50 × 6 = RM75. RM250 − RM75 = RM175.', 'RM12.50 × 6 = RM75. RM250 − RM75 = RM175.'],
  }),
  q('T5-3-04', {
    sk: '3.4', p: ['Which habit helps you avoid bad debt?', 'Tabiat manakah membantu mengelakkan hutang lapuk?'],
    a: ['Pay the full credit card bill every month', 'Bayar penuh bil kad kredit setiap bulan'], o: [[['Pay only the minimum amount', 'Bayar jumlah minimum sahaja'], 'interest'], [['Borrow to pay another loan', 'Pinjam untuk membayar pinjaman lain'], 'interest'], [['Skip a payment when busy', 'Langkau bayaran apabila sibuk'], 'interest']],
    h: ['Interest grows on whatever you have not paid back.', 'Faedah bertambah atas baki yang belum dibayar.'],
    w: ['Paying in full means no interest piles up. Minimum payments leave a balance that keeps earning interest for the bank.', 'Membayar penuh bermakna tiada faedah terkumpul. Bayaran minimum meninggalkan baki yang terus dikenakan faedah.'],
  }),
  q('T5-3-05', {
    sk: '3.5', p: ['Encik Lim buys 3 kg of chicken at RM9.80 per kg and 2 kg of fish at RM15.50 per kg. He pays RM100. What is his change?', 'Encik Lim membeli 3 kg ayam pada harga RM9.80 sekilogram dan 2 kg ikan pada harga RM15.50 sekilogram. Dia membayar RM100. Berapakah bakinya?'],
    a: 'RM39.60', o: [['RM74.70', 'op'], ['RM60.40', 'read'], ['RM40.60', 'regroup']],
    h: ['Total cost: 3 × RM9.80 + 2 × RM15.50.', 'Jumlah kos: 3 × RM9.80 + 2 × RM15.50.'],
    w: ['RM29.40 + RM31.00 = RM60.40. RM100 − RM60.40 = RM39.60.', 'RM29.40 + RM31.00 = RM60.40. RM100 − RM60.40 = RM39.60.'],
  }),

  // ---- Bab 4 · Masa dan waktu
  q('T5-4-01', {
    sk: '4.2', p: ['{3}/{4} hour = ? minutes', '{3}/{4} jam = ? minit'],
    a: '45', o: [['75', 'unit'], ['34', 'frac'], ['15', 'compl']],
    h: ['Find {1}/{4} of 60 first.', 'Cari {1}/{4} daripada 60 dahulu.'],
    w: ['{1}/{4} of 60 = 15, so {3}/{4} = 45 minutes.', '{1}/{4} daripada 60 = 15, jadi {3}/{4} = 45 minit.'],
  }),
  q('T5-4-02', {
    sk: '4.2', p: ['2.5 days = ? hours', '2.5 hari = ? jam'],
    a: '60', o: [['50', 'unit'], ['250', 'unit'], ['48', 'dec']],
    h: ['1 day = 24 hours. Half a day = 12 hours.', '1 hari = 24 jam. Setengah hari = 12 jam.'],
    w: ['24 + 24 + 12 = 60 hours.', '24 + 24 + 12 = 60 jam.'],
  }),
  q('T5-4-03', {
    sk: '4.1', p: ['A train leaves Johor Bahru at the first time and reaches Gemas at the second. How long is the journey?', 'Sebuah kereta api bertolak dari Johor Bahru pada masa pertama dan tiba di Gemas pada masa kedua. Berapa lamakah perjalanan itu?'],
    fig: { kind: 'digital', times: ['08:50', '13:25'], labels: [L('Leaves', 'Bertolak'), L('Arrives', 'Tiba')] },
    a: ['4 h 35 min', '4 j 35 min'], o: [[['5 h 35 min', '5 j 35 min'], 'dur'], [['4 h 75 min', '4 j 75 min'], 'dur'], [['5 h 25 min', '5 j 25 min'], 'dur']],
    h: ['08:50 → 09:00 → 13:00 → 13:25.', '08:50 → 09:00 → 13:00 → 13:25.'],
    w: ['10 min + 4 h + 25 min = 4 h 35 min.', '10 min + 4 j + 25 min = 4 j 35 min.'],
  }),
  q('T5-4-04', {
    sk: '4.3', p: ['A cake takes 1 h 40 min to bake. Mak bakes 3 cakes, one after another. How long altogether?', 'Sebiji kek mengambil masa 1 j 40 min untuk dibakar. Mak membakar 3 biji kek, satu demi satu. Berapa lamakah semuanya?'],
    a: ['5 h', '5 j'], o: [[['3 h 120 min', '3 j 120 min'], 'unit'], [['4 h 20 min', '4 j 20 min'], 'regroup'], [['3 h 40 min', '3 j 40 min'], 'op']],
    h: ['100 minutes in 1 hour 40 minutes.', '1 jam 40 minit ialah 100 minit.'],
    w: ['3 × 1 h 40 min = 3 h 120 min = 3 h + 2 h = 5 h.', '3 × 1 j 40 min = 3 j 120 min = 3 j + 2 j = 5 j.'],
  }),
  q('T5-4-05', {
    sk: '4.2', p: ['How many months are there in 3 {1}/{2} years?', 'Berapa bulan dalam 3 {1}/{2} tahun?'],
    a: '42', o: [['36', 'frac'], ['35', 'unit'], ['48', 'fact']],
    h: ['1 year = 12 months. Half a year = 6 months.', '1 tahun = 12 bulan. Setengah tahun = 6 bulan.'],
    w: ['3 × 12 = 36, plus 6 = 42 months.', '3 × 12 = 36, tambah 6 = 42 bulan.'],
  }),

  // ---- Bab 5 · Ukuran dan sukatan
  q('T5-5-01', {
    sk: '5.1', p: ['Convert to metres.', 'Tukar kepada meter.'], m: '{3}/{5} km',
    a: '600 m', o: [['60 m', 'unit'], ['35 m', 'frac'], ['6000 m', 'unit']],
    h: ['{1}/{5} km = 1000 ÷ 5 m.', '{1}/{5} km = 1000 ÷ 5 m.'],
    w: ['{1}/{5} of 1000 m = 200 m, so {3}/{5} km = 600 m.', '{1}/{5} daripada 1000 m = 200 m, jadi {3}/{5} km = 600 m.'],
  }),
  q('T5-5-02', {
    sk: '5.2', p: ['A bag of rice weighs 5 kg. How much do 0.6 of the bag weigh, in grams?', 'Sebungkus beras berjisim 5 kg. Berapakah jisim 0.6 daripada bungkusan itu, dalam gram?'],
    a: '3000 g', o: [['300 g', 'unit'], ['30 g', 'unit'], ['5600 g', 'op']],
    h: ['0.6 × 5 kg, then change to grams.', '0.6 × 5 kg, kemudian tukar kepada gram.'],
    w: ['0.6 × 5 = 3 kg = 3000 g.', '0.6 × 5 = 3 kg = 3000 g.'],
  }),
  q('T5-5-03', {
    sk: '5.3', p: ['How much water must be added to fill the bottle to 2 ℓ?', 'Berapakah isi padu air perlu ditambah untuk memenuhkan botol hingga 2 ℓ?'],
    fig: { kind: 'beaker', max: 2000, step: 500, minor: 5, value: 1400, unit: 'mℓ', liquid: '#7FC8F0' },
    a: '600 mℓ', o: [['1400 mℓ', 'read'], ['500 mℓ', 'scale'], ['3400 mℓ', 'op']],
    h: ['Read the water level first. 2 ℓ = 2000 mℓ.', 'Baca aras air dahulu. 2 ℓ = 2000 mℓ.'],
    w: ['The water is at 1400 mℓ. 2000 − 1400 = 600 mℓ more.', 'Air pada 1400 mℓ. 2000 − 1400 = 600 mℓ lagi.'],
  }),
  q('T5-5-04', {
    sk: '5.4', p: ['A ribbon 4.5 m long is cut into 6 equal pieces. How long is each piece, in cm?', 'Seutas reben 4.5 m dipotong kepada 6 bahagian sama panjang. Berapakah panjang setiap bahagian, dalam cm?'],
    a: '75 cm', o: [['0.75 cm', 'unit'], ['27 cm', 'op'], ['7.5 cm', 'unit']],
    h: ['4.5 m = 450 cm.', '4.5 m = 450 cm.'],
    w: ['450 ÷ 6 = 75 cm.', '450 ÷ 6 = 75 cm.'],
  }),

  // ---- Bab 6 · Ruang
  q('T5-6-01', {
    sk: '6.2', p: ['Find the value of x.', 'Cari nilai x.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [6, 0], C: [2.2, 3.6] }, polys: [{ v: 'ABC', color: 1 }], angles: [{ v: 'BAC', label: '58°' }, { v: 'CBA', label: '45°', color: 2 }, { v: 'ACB', label: 'x', color: 0 }] },
    a: '77°', o: [['103°', 'angle'], ['257°', 'angle'], ['87°', 'fact']],
    h: ['The angles in a triangle add up to 180°.', 'Jumlah sudut dalam segi tiga ialah 180°.'],
    w: ['180° − 58° − 45° = 77°.', '180° − 58° − 45° = 77°.'],
  }),
  q('T5-6-02', {
    sk: '6.2', p: ['Find the value of y in the parallelogram.', 'Cari nilai y dalam segi empat selari itu.'],
    fig: { kind: 'geo', names: false, P: { A: [0, 0], B: [5, 0], C: [7, 3], D: [2, 3] }, polys: [{ v: 'ABCD', color: 2 }], par: [{ v: 'AB' }, { v: 'DC' }], angles: [{ v: 'BAD', label: '56°', color: 3 }, { v: 'ADC', label: 'y', color: 0 }] },
    a: '124°', o: [['56°', 'angle'], ['34°', 'angle'], ['304°', 'angle']],
    h: ['Neighbouring angles in a parallelogram add up to 180°.', 'Sudut bersebelahan dalam segi empat selari berjumlah 180°.'],
    w: ['56° and y are neighbours between the parallel sides, so y = 180° − 56° = 124°.', '56° dan y bersebelahan antara sisi selari, jadi y = 180° − 56° = 124°.'],
  }),
  q('T5-6-03', {
    sk: '6.3', p: ['Find the area of the shape.', 'Cari luas bentuk itu.'],
    fig: { kind: 'geo', names: false, grid: true, P: { A: [0, 0], B: [8, 0], C: [8, 3], D: [3, 3], E: [3, 6], F: [0, 6] }, polys: [{ v: 'ABCDEF', color: 1 }], sides: [{ v: 'AB', label: '8 cm' }, { v: 'BC', label: '3 cm' }, { v: 'EF', label: '3 cm' }, { v: 'FA', label: '6 cm' }] },
    a: '33 cm²', o: [['48 cm²', 'area'], ['28 cm', 'perim'], ['42 cm²', 'area']],
    h: ['Split the L-shape into two rectangles.', 'Bahagikan bentuk L kepada dua segi empat tepat.'],
    w: ['Bottom: 8 × 3 = 24 cm². Top: 3 × 3 = 9 cm². Total 33 cm².', 'Bawah: 8 × 3 = 24 cm². Atas: 3 × 3 = 9 cm². Jumlah 33 cm².'],
  }),
  q('T5-6-04', {
    sk: '6.3', p: ['What is the perimeter of the same shape?', 'Berapakah perimeter bentuk yang sama?'],
    fig: { kind: 'geo', names: false, grid: true, P: { A: [0, 0], B: [8, 0], C: [8, 3], D: [3, 3], E: [3, 6], F: [0, 6] }, polys: [{ v: 'ABCDEF', color: 1 }], sides: [{ v: 'AB', label: '8 cm' }, { v: 'BC', label: '3 cm' }, { v: 'EF', label: '3 cm' }, { v: 'FA', label: '6 cm' }] },
    a: '28 cm', o: [['20 cm', 'perim'], ['33 cm', 'perim'], ['22 cm', 'perim']],
    h: ['Two sides have no labels. Work them out from the others.', 'Dua sisi tiada label. Cari daripada sisi lain.'],
    w: ['CD = 8 − 3 = 5 cm, DE = 6 − 3 = 3 cm. 8 + 3 + 5 + 3 + 3 + 6 = 28 cm.', 'CD = 8 − 3 = 5 cm, DE = 6 − 3 = 3 cm. 8 + 3 + 5 + 3 + 3 + 6 = 28 cm.'],
  }),
  q('T5-6-05', {
    sk: '6.4', p: ['Each cube is 1 cm³. What is the volume of the solid?', 'Setiap kubus ialah 1 cm³. Berapakah isi padu pepejal itu?'],
    fig: { kind: 'cubes', grid: [[3, 3, 1, 1], [3, 3, 1, 1]], layers: [1, 2, 3], color: 1 },
    a: '16 cm³', o: [['12 cm³', 'count'], ['8 cm³', 'vol'], ['24 cm³', 'vol']],
    h: ['Split it into a tall block and a low block.', 'Bahagikan kepada blok tinggi dan blok rendah.'],
    w: ['Tall part: 2 × 2 × 3 = 12. Low part: 2 × 2 × 1 = 4. Total 16 cm³.', 'Bahagian tinggi: 2 × 2 × 3 = 12. Bahagian rendah: 2 × 2 × 1 = 4. Jumlah 16 cm³.'],
  }),

  // ---- Bab 7 · Koordinat, nisbah dan kadaran
  q('T5-7-01', {
    sk: '7.1', p: ['Each unit on the map is 1 km. What is the horizontal distance from the home to the clinic?', 'Setiap unit pada peta ialah 1 km. Berapakah jarak mengufuk dari rumah ke klinik?'],
    fig: map, a: '6 km', o: [['8 km', 'coord'], ['7 km', 'read'], ['2 km', 'coord']],
    h: ['Subtract the x-coordinates.', 'Tolak koordinat-x.'],
    w: ['Home (1, 2), clinic (7, 2): 7 − 1 = 6 km.', 'Rumah (1, 2), klinik (7, 2): 7 − 1 = 6 km.'],
  }),
  q('T5-7-02', {
    sk: '7.1', p: ['Farid walks from home to the clinic, then straight up to the park. How far does he walk?', 'Farid berjalan dari rumah ke klinik, kemudian terus ke taman. Berapakah jarak yang dilaluinya?'],
    fig: map, a: '10 km', o: [['6 km', 'read'], ['4 km', 'read'], ['13 km', 'coord']],
    h: ['Horizontal distance + vertical distance.', 'Jarak mengufuk + jarak mencancang.'],
    w: ['Home → clinic 6 km, clinic → park 6 − 2 = 4 km. 6 + 4 = 10 km.', 'Rumah → klinik 6 km, klinik → taman 6 − 2 = 4 km. 6 + 4 = 10 km.'],
  }),
  q('T5-7-03', {
    sk: '7.2', p: ['There are 12 red marbles and 18 blue marbles. What is the ratio of red to blue?', 'Ada 12 biji guli merah dan 18 biji guli biru. Apakah nisbah merah kepada biru?'],
    fig: { kind: 'count', groups: [{ n: 12, icon: 'marble', cols: 6, color: 0 }, { n: 18, icon: 'marble', cols: 6, color: 1 }], s: 0.62, gap: 0.8 },
    a: '2 : 3', o: [['3 : 2', 'ratio'], ['12 : 30', 'ratio'], ['2 : 5', 'ratio']],
    h: ['Write 12 : 18, then divide both by their HCF.', 'Tulis 12 : 18, kemudian bahagi kedua-duanya dengan FSTB.'],
    w: ['12 : 18 = 2 : 3 (divide both by 6).', '12 : 18 = 2 : 3 (bahagi kedua-duanya dengan 6).'],
  }),
  q('T5-7-04', {
    sk: '7.3', p: ['5 exercise books cost RM9. How much do 8 books cost?', '5 buah buku latihan berharga RM9. Berapakah harga 8 buah buku?'],
    a: 'RM14.40', o: [['RM12', 'prop'], ['RM72', 'op'], ['RM14', 'dec']],
    h: ['Find the price of 1 book first.', 'Cari harga sebuah buku dahulu.'],
    w: ['1 book = RM9 ÷ 5 = RM1.80. 8 books = 8 × RM1.80 = RM14.40.', '1 buku = RM9 ÷ 5 = RM1.80. 8 buku = 8 × RM1.80 = RM14.40.'],
  }),
  q('T5-7-05', {
    sk: '7.2', p: ['The ratio of boys to girls in a choir is 3 : 5. There are 15 boys. How many girls are there?', 'Nisbah murid lelaki kepada perempuan dalam kumpulan koir ialah 3 : 5. Ada 15 orang lelaki. Berapa orang perempuan?'],
    a: '25', o: [['9', 'inv'], ['17', 'prop'], ['40', 'read']],
    h: ['3 parts = 15, so 1 part = ?', '3 bahagian = 15, jadi 1 bahagian = ?'],
    w: ['1 part = 15 ÷ 3 = 5. Girls = 5 × 5 = 25.', '1 bahagian = 15 ÷ 3 = 5. Perempuan = 5 × 5 = 25.'],
  }),

  // ---- Bab 8 · Pengurusan data
  q('T5-8-01', {
    sk: '8.1', p: ['The pie chart shows how Encik Hafiz spends his RM3000 salary. How much does he spend on transport?', 'Carta pai menunjukkan cara Encik Hafiz membelanjakan gajinya sebanyak RM3000. Berapakah perbelanjaan untuk pengangkutan?'],
    fig: spend, a: 'RM750', o: [['RM25', 'pct'], ['RM1200', 'data'], ['RM7500', 'pct']],
    h: ['Transport is 25% of RM3000.', 'Pengangkutan ialah 25% daripada RM3000.'],
    w: ['25% = {1}/{4}. RM3000 ÷ 4 = RM750.', '25% = {1}/{4}. RM3000 ÷ 4 = RM750.'],
  }),
  q('T5-8-02', {
    sk: '8.1', p: ['How much more does he spend on food than he saves?', 'Berapa lebih perbelanjaan makanan berbanding simpanan?'],
    fig: spend, a: 'RM600', o: [['RM20', 'pct'], ['RM1200', 'read'], ['RM1800', 'op']],
    h: ['40% − 20% = 20% of RM3000.', '40% − 20% = 20% daripada RM3000.'],
    w: ['Food RM1200, savings RM600: RM1200 − RM600 = RM600.', 'Makanan RM1200, simpanan RM600: RM1200 − RM600 = RM600.'],
  }),
  q('T5-8-03', {
    sk: '8.2', p: ['The bar chart shows five pupils’ test marks. What is the mode?', 'Carta palang menunjukkan markah ujian lima orang murid. Apakah mod?'],
    fig: marks, a: '85', o: [['79', 'avg'], ['77', 'avg'], ['21', 'disp']],
    h: ['The mode is the mark that appears most often.', 'Mod ialah markah yang paling kerap muncul.'],
    w: ['Bala and Dina both scored 85, so the mode is 85.', 'Bala dan Dina sama-sama mendapat 85, jadi mod ialah 85.'],
  }),
  q('T5-8-04', {
    sk: '8.2', p: ['What is the median mark?', 'Apakah median markah?'],
    fig: marks, a: '79', o: [['64', 'avg'], ['85', 'avg'], ['77', 'avg']],
    h: ['Arrange the marks in order, then take the middle one.', 'Susun markah mengikut tertib, kemudian ambil yang tengah.'],
    w: ['64, 72, 79, 85, 85: the middle mark is 79. (Cheng’s 64 is in the middle of the chart, but not of the sorted list.)', '64, 72, 79, 85, 85: markah tengah ialah 79. (64 Cheng berada di tengah carta, tetapi bukan di tengah senarai tersusun.)'],
  }),
  q('T5-8-05', {
    sk: '8.2', p: ['What is the mean mark?', 'Apakah min markah?'],
    fig: marks, a: '77', o: [['79', 'avg'], ['385', 'avg'], ['75', 'fact']],
    h: ['Add all the marks, then divide by how many pupils.', 'Tambah semua markah, kemudian bahagi dengan bilangan murid.'],
    w: ['72 + 85 + 64 + 85 + 79 = 385. 385 ÷ 5 = 77.', '72 + 85 + 64 + 85 + 79 = 385. 385 ÷ 5 = 77.'],
  }),
  q('T5-8-06', {
    sk: '8.2', p: ['What is the range of the marks?', 'Apakah julat markah?'],
    fig: marks, a: '21', o: [['85', 'disp'], ['64', 'disp'], ['13', 'disp']],
    h: ['Range = highest − lowest.', 'Julat = tertinggi − terendah.'],
    w: ['85 − 64 = 21.', '85 − 64 = 21.'],
  }),
  ...KBAT,
]

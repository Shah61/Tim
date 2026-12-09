import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T3.js'

/* Tahun 3 · KSSR Matematik (Semakan 2017) */
const fruitPie = {
  kind: 'pie', parts: [
    { v: 50, label: L('Mango', 'Mangga') },
    { v: 25, label: L('Durian', 'Durian') },
    { v: 25, label: L('Rambutan', 'Rambutan') },
  ], show: 'none',
}
const grid = (pts) => ({
  kind: 'plot', x: [0, 6, 1], y: [0, 5, 1],
  points: pts,
})

export default [
  // ---- Bab 1 · Nombor bulat hingga 10 000
  q('T3-1-01', {
    sk: '1.4', p: ['What number do the blocks show?', 'Apakah nombor yang ditunjukkan oleh blok?'],
    fig: { kind: 'blocks', th: 2, h: 0, t: 5, o: 4 },
    a: '2054', o: [['254', 'zero'], ['2504', 'place'], ['2540', 'place']],
    h: ['The big cubes are thousands. Are there any hundreds?', 'Kiub besar ialah ribu. Adakah ratus?'],
    w: ['2 thousands, 0 hundreds, 5 tens, 4 ones: 2054.', '2 ribu, 0 ratus, 5 puluh, 4 sa: 2054.'],
  }),
  q('T3-1-02', {
    sk: '1.2', p: ['Write “seven thousand and thirty” in numerals.', 'Tulis “tujuh ribu tiga puluh” dalam angka.'],
    a: '7030', o: [['730', 'zero'], ['7300', 'place'], ['70 030', 'zero']],
    h: ['No hundreds and no ones: hold those places with 0.', 'Tiada ratus dan tiada sa: isi tempat itu dengan 0.'],
    w: ['7 thousands, 0 hundreds, 3 tens, 0 ones: 7030.', '7 ribu, 0 ratus, 3 puluh, 0 sa: 7030.'],
  }),
  q('T3-1-03', {
    sk: '1.6', p: ['Round 6481 to the nearest thousand.', 'Bundarkan 6481 kepada ribu yang terdekat.'],
    fig: { kind: 'numline', from: 6000, to: 7000, step: 100, every: 5, points: [{ at: 6481, label: '6481', color: 0 }] },
    a: '6000', o: [['7000', 'round'], ['6500', 'round'], ['6400', 'round']],
    h: ['Look at the hundreds digit.', 'Lihat digit ratus.'],
    w: ['The hundreds digit is 4 (less than 5), so 6481 rounds down to 6000.', 'Digit ratus ialah 4 (kurang daripada 5), jadi 6481 dibundarkan ke bawah kepada 6000.'],
  }),
  q('T3-1-04', {
    sk: '1.4', p: ['What is the value of the digit 5 in 5326?', 'Apakah nilai digit 5 dalam 5326?'],
    a: '5000', o: [['5', 'place'], ['500', 'place'], ['50', 'place']],
    h: ['Count places from the right: ones, tens, hundreds, thousands.', 'Kira tempat dari kanan: sa, puluh, ratus, ribu.'],
    w: ['The 5 is in the thousands place: 5000.', 'Digit 5 di tempat ribu: 5000.'],
  }),
  q('T3-1-05', {
    sk: '1.7', p: ['Find the missing number.', 'Cari nombor yang tertinggal.'], m: '8500, 8000, 7500, ☐, 6500',
    a: '7000', o: [['7250', 'pattern'], ['6000', 'pattern'], ['7400', 'pattern']],
    h: ['How much does it go down each time?', 'Berapakah ia berkurang setiap kali?'],
    w: ['It counts back 500 each time: 7500 − 500 = 7000.', 'Pola menurun 500 setiap kali: 7500 − 500 = 7000.'],
  }),
  q('T3-1-06', {
    sk: '1.5', p: ['A box holds about 100 marbles. Estimate how many marbles are in 9 such boxes.', 'Sebuah kotak berisi kira-kira 100 biji guli. Anggarkan bilangan guli dalam 9 kotak.'],
    a: ['about 900', 'kira-kira 900'], o: [[['about 90', 'kira-kira 90'], 'place'], [['about 9000', 'kira-kira 9000'], 'place'], [['about 109', 'kira-kira 109'], 'op']],
    h: ['9 boxes of about 100.', '9 kotak kira-kira 100.'],
    w: ['9 × 100 = 900, so about 900 marbles.', '9 × 100 = 900, jadi kira-kira 900 biji guli.'],
  }),

  // ---- Bab 2 · Operasi asas
  q('T3-2-01', {
    sk: '2.1', p: ['Add.', 'Tambah.'], m: '3478 + 2645',
    a: '6123', o: [['5013', 'regroup'], ['6113', 'regroup'], ['51 113', 'place']],
    h: ['Carry each time a column makes 10 or more.', 'Bawa setiap kali satu lajur menjadi 10 atau lebih.'],
    w: ['8 + 5 = 13 (3, carry 1); 7 + 4 + 1 = 12 (2, carry 1); 4 + 6 + 1 = 11 (1, carry 1); 3 + 2 + 1 = 6. So 6123.', '8 + 5 = 13 (3, bawa 1); 7 + 4 + 1 = 12 (2, bawa 1); 4 + 6 + 1 = 11 (1, bawa 1); 3 + 2 + 1 = 6. Jadi 6123.'],
  }),
  q('T3-2-02', {
    sk: '2.2', p: ['Subtract.', 'Tolak.'], m: '5000 − 1287',
    a: '3713', o: [['4287', 'regroup'], ['3823', 'regroup'], ['6287', 'op']],
    h: ['5000 = 4 thousands, 9 hundreds, 9 tens, 10 ones.', '5000 = 4 ribu, 9 ratus, 9 puluh, 10 sa.'],
    w: ['10 − 7 = 3, 9 − 8 = 1, 9 − 2 = 7, 4 − 1 = 3: 3713. Check: 3713 + 1287 = 5000.', '10 − 7 = 3, 9 − 8 = 1, 9 − 2 = 7, 4 − 1 = 3: 3713. Semak: 3713 + 1287 = 5000.'],
  }),
  q('T3-2-03', {
    sk: '2.3', p: ['Multiply.', 'Darab.'], m: '426 × 7',
    a: '2982', o: [['2842', 'regroup'], ['2882', 'regroup'], ['433', 'op']],
    h: ['Multiply the ones, tens and hundreds, carrying as you go.', 'Darab sa, puluh dan ratus, bawa setiap kali.'],
    w: ['6 × 7 = 42 (2, carry 4); 2 × 7 + 4 = 18 (8, carry 1); 4 × 7 + 1 = 29. So 2982.', '6 × 7 = 42 (2, bawa 4); 2 × 7 + 4 = 18 (8, bawa 1); 4 × 7 + 1 = 29. Jadi 2982.'],
  }),
  q('T3-2-04', {
    sk: '2.4', p: ['Divide.', 'Bahagi.'], m: '1824 ÷ 6',
    a: '304', o: [['34', 'zero'], ['340', 'zero'], ['314', 'fact']],
    h: ['6 does not go into 2 tens. Write 0 in the tens place.', '6 tidak boleh membahagi 2 puluh. Tulis 0 di tempat puluh.'],
    w: ['18 hundreds ÷ 6 = 3 hundreds; 2 tens ÷ 6 = 0 tens r 2; 24 ones ÷ 6 = 4. So 304.', '18 ratus ÷ 6 = 3 ratus; 2 puluh ÷ 6 = 0 puluh baki 2; 24 sa ÷ 6 = 4. Jadi 304.'],
  }),
  q('T3-2-05', {
    sk: '2.6', p: ['Find the value of ☐.', 'Cari nilai ☐.'], m: '☐ + 1350 = 4000',
    a: '2650', o: [['5350', 'op'], ['3750', 'regroup'], ['2750', 'regroup']],
    h: ['Undo the addition: subtract 1350 from 4000.', 'Songsangkan tambah: tolak 1350 daripada 4000.'],
    w: ['4000 − 1350 = 2650.', '4000 − 1350 = 2650.'],
  }),
  q('T3-2-06', {
    sk: '2.7', p: ['A school has 1245 pupils. 380 go home early for a match and 96 more go to the library. How many stay in class?', 'Sebuah sekolah ada 1245 orang murid. 380 orang pulang awal untuk perlawanan dan 96 orang lagi ke perpustakaan. Berapa orang tinggal di kelas?'],
    a: '769', o: [['865', 'read'], ['1721', 'op'], ['779', 'regroup']],
    h: ['Take away both groups.', 'Tolak kedua-dua kumpulan.'],
    w: ['1245 − 380 = 865, then 865 − 96 = 769.', '1245 − 380 = 865, kemudian 865 − 96 = 769.'],
  }),

  // ---- Bab 3 · Pecahan, perpuluhan dan peratus
  q('T3-3-01', {
    sk: '3.1', p: ['Which fraction is equal to {1}/{2}?', 'Pecahan manakah setara dengan {1}/{2}?'],
    fig: { kind: 'frac', items: [{ shape: 'rect', n: 2, shaded: 1, label: '{1}/{2}' }, { shape: 'rect', n: 8, shaded: 4, label: '?', color: 1 }], size: 3.6 },
    a: '{4}/{8}', o: [['{1}/{8}', 'frac'], ['{2}/{8}', 'frac'], ['{4}/{4}', 'denom']],
    h: ['Both bars are the same size. Count the shaded parts in the second bar.', 'Kedua-dua bar sama saiz. Kira bahagian berlorek dalam bar kedua.'],
    w: ['Half of 8 parts is 4 parts: {1}/{2} = {4}/{8}.', 'Separuh daripada 8 bahagian ialah 4: {1}/{2} = {4}/{8}.'],
  }),
  q('T3-3-02', {
    sk: '3.1', p: ['Add.', 'Tambah.'], m: '{2}/{9} + {5}/{9}',
    a: '{7}/{9}', o: [['{7}/{18}', 'denom'], ['{10}/{9}', 'op'], ['{3}/{9}', 'op']],
    h: ['Same denominator: add only the top numbers.', 'Penyebut sama: tambah pengangka sahaja.'],
    w: ['2 ninths + 5 ninths = 7 ninths = {7}/{9}.', '2 persembilan + 5 persembilan = 7 persembilan = {7}/{9}.'],
  }),
  q('T3-3-03', {
    sk: '3.2', p: ['What decimal is shaded?', 'Apakah nombor perpuluhan yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'grid', rows: 10, cols: 10, shaded: 35, color: 2 }], size: 4.2 },
    a: '0.35', o: [['3.5', 'dec'], ['0.035', 'dec'], ['0.65', 'compl']],
    h: ['The grid has 100 squares. Each is 0.01.', 'Grid ada 100 petak. Setiap petak 0.01.'],
    w: ['35 of 100 squares: 35 hundredths = 0.35.', '35 daripada 100 petak: 35 perseratus = 0.35.'],
  }),
  q('T3-3-04', {
    sk: '3.3', p: ['What percentage of the grid is shaded?', 'Berapakah peratus grid yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'grid', rows: 10, cols: 10, shaded: 42, color: 0 }], size: 4.2 },
    a: '42%', o: [['58%', 'compl'], ['4.2%', 'pct'], ['0.42%', 'pct']],
    h: ['Per cent means “out of 100”.', 'Peratus bermaksud “daripada 100”.'],
    w: ['42 of the 100 squares are shaded: 42%.', '42 daripada 100 petak berlorek: 42%.'],
  }),
  q('T3-3-05', {
    sk: '3.4', p: ['Which is the same as 0.25?', 'Yang manakah sama dengan 0.25?'],
    a: '25%', o: [['2.5%', 'pct'], ['250%', 'pct'], ['{2}/{5}', 'dec']],
    h: ['0.25 is 25 hundredths.', '0.25 ialah 25 perseratus.'],
    w: ['25 hundredths = {25}/{100} = 25%.', '25 perseratus = {25}/{100} = 25%.'],
  }),
  q('T3-3-06', {
    sk: '3.5', p: ['Puan Lee bakes 24 tarts. {1}/{4} of them are pineapple tarts. How many pineapple tarts are there?', 'Puan Lee membakar 24 biji tart. {1}/{4} daripadanya tart nenas. Berapa biji tart nenas?'],
    fig: { kind: 'count', groups: [0, 1, 2, 3].map((i) => ({ n: 6, icon: 'cookie', cols: 3, ring: true, color: i === 0 ? 3 : undefined })), s: 0.7, gap: 0.4 },
    a: '6', o: [['4', 'frac'], ['18', 'compl'], ['96', 'op']],
    h: ['{1}/{4} means split into 4 equal groups and take one.', '{1}/{4} bermaksud bahagi kepada 4 kumpulan sama dan ambil satu.'],
    w: ['24 ÷ 4 = 6 tarts in each quarter.', '24 ÷ 4 = 6 biji dalam setiap suku.'],
  }),

  // ---- Bab 4 · Wang
  q('T3-4-01', {
    sk: '4.1', p: ['How much money is there?', 'Berapakah jumlah wang ini?'],
    fig: { kind: 'money', items: ['RM100', 'RM50', 'RM10', 'RM1', '50s', '10s', '5s'] },
    a: 'RM161.65', o: [['RM161.56', 'money'], ['RM166.15', 'money'], ['RM16.165', 'money']],
    h: ['Notes first, then coins. 100 sen = RM1.', 'Wang kertas dahulu, kemudian syiling. 100 sen = RM1.'],
    w: ['RM100 + RM50 + RM10 + RM1 = RM161. 50 + 10 + 5 = 65 sen. Total RM161.65.', 'RM100 + RM50 + RM10 + RM1 = RM161. 50 + 10 + 5 = 65 sen. Jumlah RM161.65.'],
  }),
  q('T3-4-02', {
    sk: '4.2', p: ['Subtract.', 'Tolak.'], m: 'RM1000 − RM456.80',
    a: 'RM543.20', o: [['RM544.20', 'regroup'], ['RM656.80', 'regroup'], ['RM1456.80', 'op']],
    h: ['Write RM1000 as RM1000.00 and line up the points.', 'Tulis RM1000 sebagai RM1000.00 dan selaraskan titik.'],
    w: ['RM1000.00 − RM456.80 = RM543.20. Check: RM543.20 + RM456.80 = RM1000.', 'RM1000.00 − RM456.80 = RM543.20. Semak: RM543.20 + RM456.80 = RM1000.'],
  }),
  q('T3-4-03', {
    sk: '4.4', p: ['A bicycle helmet costs RM85.50. How much do 4 helmets cost?', 'Sebuah topi keledar basikal berharga RM85.50. Berapakah harga 4 buah topi keledar?'],
    a: 'RM342', o: [['RM340.20', 'dec'], ['RM89.50', 'op'], ['RM322', 'regroup']],
    h: ['4 × RM85 and 4 × 50 sen.', '4 × RM85 dan 4 × 50 sen.'],
    w: ['4 × RM85 = RM340; 4 × 50 sen = RM2. Total RM342.', '4 × RM85 = RM340; 4 × 50 sen = RM2. Jumlah RM342.'],
  }),
  q('T3-4-04', {
    sk: '4.6', p: ['Which country uses the baht?', 'Negara manakah menggunakan baht?'],
    a: ['Thailand', 'Thailand'], o: [[['Indonesia', 'Indonesia'], 'money'], [['Singapore', 'Singapura'], 'money'], [['Philippines', 'Filipina'], 'money']],
    h: ['Our neighbour to the north.', 'Jiran kita di utara.'],
    w: ['Thailand uses the baht. Indonesia uses the rupiah, Singapore the dollar, the Philippines the peso.', 'Thailand menggunakan baht. Indonesia rupiah, Singapura dolar, Filipina peso.'],
  }),
  q('T3-4-05', {
    sk: '4.5', p: ['RM96.60 is shared equally among 3 brothers. How much does each get?', 'RM96.60 dikongsi sama banyak antara 3 orang adik-beradik. Berapakah setiap orang dapat?'],
    a: 'RM32.20', o: [['RM32.02', 'dec'], ['RM289.80', 'op'], ['RM30.20', 'fact']],
    h: ['Divide ringgit and sen by 3.', 'Bahagi ringgit dan sen dengan 3.'],
    w: ['RM96 ÷ 3 = RM32; 60 sen ÷ 3 = 20 sen. Each gets RM32.20.', 'RM96 ÷ 3 = RM32; 60 sen ÷ 3 = 20 sen. Setiap orang dapat RM32.20.'],
  }),
  q('T3-4-06', {
    sk: '4.7', p: ['Which is the best habit for saving money?', 'Apakah tabiat terbaik untuk menyimpan wang?'],
    a: ['Save part of your money first, then spend the rest', 'Simpan sebahagian wang dahulu, kemudian belanjakan bakinya'], o: [[['Spend first, save what is left', 'Belanja dahulu, simpan apa yang tinggal'], 'money'], [['Borrow to buy things you want', 'Pinjam untuk membeli barang yang diingini'], 'money'], [['Keep all money in your pocket', 'Simpan semua wang dalam poket'], 'money']],
    h: ['Pay yourself first.', 'Bayar diri sendiri dahulu.'],
    w: ['Putting savings aside first means you always save something.', 'Mengasingkan simpanan dahulu memastikan anda sentiasa menyimpan.'],
  }),

  // ---- Bab 5 · Masa dan waktu
  q('T3-5-01', {
    sk: '5.1', p: ['What time does the clock show?', 'Pukul berapakah yang ditunjukkan oleh jam?'],
    fig: { kind: 'clock', h: 7, m: 22 },
    a: '7:22', o: [['8:22', 'time'], ['4:37', 'time'], ['7:27', 'time']],
    h: ['Count fives to the 4 (20), then 2 small marks.', 'Kira gandaan 5 hingga 4 (20), kemudian 2 tanda kecil.'],
    w: ['Short hand just past 7: hour 7. Long hand: 20 + 2 = 22 minutes. 7:22.', 'Jarum pendek baru melepasi 7: jam 7. Jarum panjang: 20 + 2 = 22 minit. Pukul 7:22.'],
  }),
  q('T3-5-02', {
    sk: '5.2', p: ['3 hours 15 minutes = ? minutes', '3 jam 15 minit = ? minit'],
    a: '195', o: [['315', 'unit'], ['45', 'unit'], ['185', 'fact']],
    h: ['Each hour is 60 minutes.', 'Setiap jam ialah 60 minit.'],
    w: ['3 × 60 = 180, and 180 + 15 = 195 minutes.', '3 × 60 = 180, dan 180 + 15 = 195 minit.'],
  }),
  q('T3-5-03', {
    sk: '5.4', p: ['Add.', 'Tambah.'], m: ['2 h 45 min + 1 h 30 min', '2 j 45 min + 1 j 30 min'],
    a: ['4 h 15 min', '4 j 15 min'], o: [[['3 h 75 min', '3 j 75 min'], 'unit'], [['3 h 15 min', '3 j 15 min'], 'regroup'], [['4 h 75 min', '4 j 75 min'], 'unit']],
    h: ['75 minutes is more than an hour.', '75 minit lebih daripada sejam.'],
    w: ['3 h 75 min = 3 h + 1 h 15 min = 4 h 15 min.', '3 j 75 min = 3 j + 1 j 15 min = 4 j 15 min.'],
  }),
  q('T3-5-04', {
    sk: '5.3', p: ['How many days are there in April?', 'Berapakah bilangan hari dalam bulan April?'],
    a: '30', o: [['31', 'unit'], ['28', 'unit'], ['29', 'unit']],
    h: ['“30 days have September, April, June and November.”', '“30 hari: April, Jun, September dan November.”'],
    w: ['April has 30 days.', 'April ada 30 hari.'],
  }),
  q('T3-5-05', {
    sk: '5.8', p: ['A 2-hour lesson is split into 4 equal parts. How long is each part?', 'Satu pelajaran 2 jam dibahagi kepada 4 bahagian sama. Berapa lamakah setiap bahagian?'],
    a: ['30 minutes', '30 minit'], o: [[['50 minutes', '50 minit'], 'unit'], [['2 minutes', '2 minit'], 'op'], [['8 hours', '8 jam'], 'op']],
    h: ['Change 2 hours to minutes first.', 'Tukar 2 jam kepada minit dahulu.'],
    w: ['2 hours = 120 minutes. 120 ÷ 4 = 30 minutes.', '2 jam = 120 minit. 120 ÷ 4 = 30 minit.'],
  }),
  q('T3-5-06', {
    sk: '5.9', p: ['Hafiz starts revising at the first time and stops at the second. How long does he revise?', 'Hafiz mula mengulang kaji pada masa pertama dan berhenti pada masa kedua. Berapa lamakah dia mengulang kaji?'],
    fig: { kind: 'clock', clocks: [{ h: 8, m: 40, label: L('Start', 'Mula') }, { h: 10, m: 5, label: L('End', 'Tamat') }], arrow: true },
    a: ['1 h 25 min', '1 j 25 min'], o: [[['2 h 35 min', '2 j 35 min'], 'dur'], [['1 h 65 min', '1 j 65 min'], 'unit'], [['2 h 25 min', '2 j 25 min'], 'dur']],
    h: ['8:40 → 9:00 is 20 minutes. Keep counting.', '8:40 → 9:00 ialah 20 minit. Teruskan mengira.'],
    w: ['8:40 → 9:00 is 20 min, 9:00 → 10:00 is 1 h, 10:00 → 10:05 is 5 min. Total 1 h 25 min.', '8:40 → 9:00 ialah 20 min, 9:00 → 10:00 ialah 1 j, 10:00 → 10:05 ialah 5 min. Jumlah 1 j 25 min.'],
  }),

  // ---- Bab 6 · Ukuran dan sukatan
  q('T3-6-01', {
    sk: '6.1', p: ['2 m 35 cm = ? cm', '2 m 35 cm = ? cm'],
    a: '235', o: [['2035', 'unit'], ['37', 'unit'], ['2350', 'unit']],
    h: ['1 m = 100 cm.', '1 m = 100 cm.'],
    w: ['2 m = 200 cm. 200 + 35 = 235 cm.', '2 m = 200 cm. 200 + 35 = 235 cm.'],
  }),
  q('T3-6-02', {
    sk: '6.2', p: ['What is the mass of the durian?', 'Berapakah jisim durian itu?'],
    fig: { kind: 'dial', max: 3, step: 1, minor: 5, value: 1.6, unit: 'kg', item: 'durian' },
    a: '1 kg 600 g', o: [['1 kg 300 g', 'scale'], ['1 kg 6 g', 'unit'], ['2 kg 600 g', 'scale']],
    h: ['Each small mark is 200 g.', 'Setiap tanda kecil ialah 200 g.'],
    w: ['The needle is 3 small marks past 1 kg: 1 kg + 3 × 200 g = 1 kg 600 g.', 'Jarum 3 tanda kecil selepas 1 kg: 1 kg + 3 × 200 g = 1 kg 600 g.'],
  }),
  q('T3-6-03', {
    sk: '6.3', p: ['How much water is in the jug?', 'Berapakah isi padu air dalam jag?'],
    fig: { kind: 'beaker', max: 2000, step: 500, minor: 5, value: 1300, unit: 'mℓ' },
    a: '1300 mℓ', o: [['1030 mℓ', 'scale'], ['1600 mℓ', 'scale'], ['1150 mℓ', 'scale']],
    h: ['Each small line is 100 mℓ.', 'Setiap garis kecil ialah 100 mℓ.'],
    w: ['The water is 3 small lines above 1000 mℓ: 1300 mℓ (1 ℓ 300 mℓ).', 'Air 3 garis kecil di atas 1000 mℓ: 1300 mℓ (1 ℓ 300 mℓ).'],
  }),
  q('T3-6-04', {
    sk: '6.3', p: ['4 ℓ 50 mℓ = ? mℓ', '4 ℓ 50 mℓ = ? mℓ'],
    a: '4050', o: [['450', 'unit'], ['4500', 'unit'], ['54', 'unit']],
    h: ['1 ℓ = 1000 mℓ. Keep the zero.', '1 ℓ = 1000 mℓ. Kekalkan sifar.'],
    w: ['4 ℓ = 4000 mℓ. 4000 + 50 = 4050 mℓ.', '4 ℓ = 4000 mℓ. 4000 + 50 = 4050 mℓ.'],
  }),
  q('T3-6-05', {
    sk: '6.4', p: ['A bag of rice weighs 5 kg. Mak uses 1 kg 250 g. How much rice is left?', 'Sebungkus beras berjisim 5 kg. Mak menggunakan 1 kg 250 g. Berapakah baki beras?'],
    a: '3 kg 750 g', o: [['4 kg 250 g', 'regroup'], ['3 kg 250 g', 'regroup'], ['6 kg 250 g', 'op']],
    h: ['5 kg = 4 kg 1000 g.', '5 kg = 4 kg 1000 g.'],
    w: ['4 kg 1000 g − 1 kg 250 g = 3 kg 750 g.', '4 kg 1000 g − 1 kg 250 g = 3 kg 750 g.'],
  }),

  // ---- Bab 7 · Ruang
  q('T3-7-01', {
    sk: '7.2', p: ['Which shape is NOT a prism?', 'Bentuk manakah BUKAN prisma?'],
    fig: { kind: 'solid', shapes: [{ type: 'cuboid', label: 'A', color: 1 }, { type: 'prism', label: 'B', color: 2 }, { type: 'pyramid', label: 'C', color: 0 }, { type: 'cube', label: 'D', color: 3 }], swing: 0.3 },
    all: ['A', 'B', 'C', 'D'], a: 'C', mis: { A: 'shape', B: 'shape', D: 'shape' },
    h: ['A prism has the same cross-section all the way along.', 'Prisma mempunyai keratan rentas yang sama sepanjangnya.'],
    w: ['C is a pyramid: it comes to a point. A, B and D keep the same shape from end to end.', 'C ialah piramid: ia meruncing ke satu bucu. A, B dan D mengekalkan bentuk yang sama dari hujung ke hujung.'],
  }),
  q('T3-7-02', {
    sk: '7.1', p: ['How many faces does a triangular prism have?', 'Berapakah bilangan muka prisma segi tiga?'],
    fig: { kind: 'solid', shapes: [{ type: 'prism', color: 2 }], swing: 0.4 },
    a: '5', o: [['3', 'shape'], ['6', 'shape'], ['9', 'shape']],
    h: ['2 triangles + the rectangles round the side.', '2 segi tiga + segi empat tepat di sisi.'],
    w: ['2 triangular faces + 3 rectangular faces = 5 faces.', '2 muka segi tiga + 3 muka segi empat tepat = 5 muka.'],
  }),
  q('T3-7-03', {
    sk: '7.4', p: ['Which shape has the dashed line as a line of symmetry?', 'Bentuk manakah mempunyai garis putus-putus sebagai paksi simetri?'],
    fig: {
      kind: 'geo', names: false, margin: 1.0,
      P: { a1: [0, 0], a2: [3, 0], a3: [3, 2], a4: [0, 2], b1: [4.5, 0], b2: [7.5, 0], b3: [6.6, 2.4], c1: [9, 0], c2: [12, 0], c3: [10.5, 2.6] },
      polys: [{ v: ['a1', 'a2', 'a3', 'a4'], color: 1 }, { v: ['b1', 'b2', 'b3'], color: 0 }, { v: ['c1', 'c2', 'c3'], color: 2 }],
      extent: [[-0.5, -1.7], [12.2, 3.3]],
      segs: [{ v: [[-0.45, 2.3], [3.45, -0.3]], dash: true, color: 4 }, { v: [[6, -0.6], [6, 3]], dash: true, color: 4 }, { v: [[10.5, -0.6], [10.5, 3.2]], dash: true, color: 4 }],
      texts: [{ at: [1.5, -1.2], s: 'A', upright: true }, { at: [6, -1.2], s: 'B', upright: true }, { at: [10.5, -1.2], s: 'C', upright: true }],
    },
    all: ['A', 'B', 'C'], a: 'C', mis: { A: 'sym', B: 'sym' },
    h: ['Fold along the line in your head. Do the halves match exactly?', 'Lipat pada garis itu dalam fikiran. Adakah dua bahagian sama tepat?'],
    w: ['C is an isosceles triangle split down its middle: the halves match. A diagonal does not fold a rectangle onto itself, and B is lopsided.', 'C ialah segi tiga sama kaki dibelah di tengah: dua bahagian sepadan. Pepenjuru tidak melipat segi empat tepat tepat, dan B tidak seimbang.'],
  }),
  q('T3-7-04', {
    sk: '7.3', p: ['A regular polygon has all sides equal. Which of these is a regular polygon?', 'Poligon sekata mempunyai semua sisi sama panjang. Yang manakah poligon sekata?'],
    a: ['Square', 'Segi empat sama'], o: [[['Rectangle', 'Segi empat tepat'], 'shape'], [['Kite', 'Lelayang'], 'shape'], [['Right-angled triangle', 'Segi tiga bersudut tegak'], 'shape']],
    h: ['Sides AND angles must all be equal.', 'Sisi DAN sudut mesti semuanya sama.'],
    w: ['A square has 4 equal sides and 4 equal angles. A rectangle’s sides are not all equal.', 'Segi empat sama ada 4 sisi sama dan 4 sudut sama. Sisi segi empat tepat tidak semuanya sama.'],
  }),
  q('T3-7-05', {
    sk: '7.4', p: ['How many lines of symmetry does a square have?', 'Berapakah bilangan paksi simetri bagi segi empat sama?'],
    a: '4', o: [['2', 'sym'], ['1', 'sym'], ['8', 'sym']],
    h: ['Don’t forget the two diagonals.', 'Jangan lupa dua pepenjuru.'],
    w: ['1 across, 1 down, and 2 diagonals: 4 lines of symmetry.', '1 melintang, 1 menegak, dan 2 pepenjuru: 4 paksi simetri.'],
  }),

  // ---- Bab 8 · Koordinat
  q('T3-8-01', {
    sk: '8.1', p: ['What are the coordinates of point K?', 'Apakah koordinat titik K?'],
    fig: grid([{ at: [4, 2], label: 'K', color: 3 }]),
    a: '(4, 2)', o: [['(2, 4)', 'coord'], ['(4, 4)', 'coord'], ['(3, 2)', 'count']],
    h: ['Go along the bottom first, then up.', 'Gerak mengufuk dahulu, kemudian ke atas.'],
    w: ['4 along, 2 up: (4, 2).', '4 ke kanan, 2 ke atas: (4, 2).'],
  }),
  q('T3-8-02', {
    sk: '8.1', p: ['Which point is at (1, 3)?', 'Titik manakah berada di (1, 3)?'],
    fig: grid([{ at: [1, 3], label: 'P', color: 0 }, { at: [3, 1], label: 'Q', color: 1 }, { at: [3, 3], label: 'R', color: 2 }, { at: [1, 1], label: 'S', color: 4 }]),
    all: ['P', 'Q', 'R', 'S'], a: 'P', mis: { Q: 'coord', R: 'coord', S: 'coord' },
    h: ['First number: across. Second number: up.', 'Nombor pertama: mengufuk. Nombor kedua: ke atas.'],
    w: ['1 across and 3 up lands on P. Q is (3, 1) — the numbers swapped.', '1 ke kanan dan 3 ke atas ialah P. Q ialah (3, 1) — nombor tertukar.'],
  }),
  q('T3-8-03', {
    sk: '8.2', p: ['Ali walks from the school at (1, 1) to the shop at (5, 4). How many units does he walk to the right?', 'Ali berjalan dari sekolah di (1, 1) ke kedai di (5, 4). Berapa unit dia berjalan ke kanan?'],
    fig: grid([{ at: [1, 1], label: L('School', 'Sekolah'), color: 1 }, { at: [5, 4], label: L('Shop', 'Kedai'), color: 0 }]),
    a: '4', o: [['3', 'coord'], ['5', 'read'], ['7', 'op']],
    h: ['Compare the first numbers.', 'Bandingkan nombor pertama.'],
    w: ['From x = 1 to x = 5 is 5 − 1 = 4 units to the right.', 'Dari x = 1 ke x = 5 ialah 5 − 1 = 4 unit ke kanan.'],
  }),

  // ---- Bab 9 · Pengurusan data
  q('T3-9-01', {
    sk: '9.2', p: ['The pie chart shows the fruit sold at a stall. Which fruit sold the most?', 'Carta pai menunjukkan buah yang dijual di sebuah gerai. Buah manakah paling banyak dijual?'],
    fig: fruitPie, a: ['Mango', 'Mangga'], o: [[['Durian', 'Durian'], 'data'], [['Rambutan', 'Rambutan'], 'data'], [['All the same', 'Semua sama'], 'data']],
    h: ['The biggest slice.', 'Sektor paling besar.'],
    w: ['Mango takes half the circle, the biggest part.', 'Mangga mengambil separuh bulatan, bahagian terbesar.'],
  }),
  q('T3-9-02', {
    sk: '9.2', p: ['What fraction of the fruit sold was durian?', 'Berapakah pecahan buah yang dijual ialah durian?'],
    fig: fruitPie, a: '{1}/{4}', o: [['{1}/{2}', 'data'], ['{1}/{3}', 'frac'], ['{3}/{4}', 'compl']],
    h: ['How many durian slices fit in the whole circle?', 'Berapa banyak sektor durian muat dalam seluruh bulatan?'],
    w: ['The durian slice is a quarter of the circle: {1}/{4}.', 'Sektor durian ialah suku bulatan: {1}/{4}.'],
  }),
  q('T3-9-03', {
    sk: '9.3', p: ['The pictograph shows durians sold. How many more durians did Ah Kow sell than Rahim?', 'Piktograf menunjukkan durian yang dijual. Berapa biji lebih durian dijual oleh Ah Kow berbanding Rahim?'],
    fig: { kind: 'picto', icon: 'durian', rows: [{ label: 'Rahim', n: 3 }, { label: 'Ah Kow', n: 5 }, { label: 'Muthu', n: 4 }], key: L('= 10 durians', '= 10 biji durian') },
    a: '20', o: [['2', 'data'], ['50', 'read'], ['80', 'op']],
    h: ['Each picture stands for 10 durians.', 'Setiap gambar mewakili 10 biji durian.'],
    w: ['Ah Kow 5 × 10 = 50, Rahim 3 × 10 = 30. 50 − 30 = 20.', 'Ah Kow 5 × 10 = 50, Rahim 3 × 10 = 30. 50 − 30 = 20.'],
  }),
  q('T3-9-04', {
    sk: '9.3', p: ['The bar chart shows how pupils come to school. How many pupils were asked altogether?', 'Carta palang menunjukkan cara murid ke sekolah. Berapakah jumlah murid yang ditanya?'],
    fig: { kind: 'bar', cats: [L('Walk', 'Jalan kaki'), L('Bus', 'Bas'), L('Car', 'Kereta'), L('Bicycle', 'Basikal')], values: [12, 25, 30, 8], max: 35, step: 5, ylabel: L('Pupils', 'Murid') },
    a: '75', o: [['67', 'data'], ['30', 'read'], ['65', 'regroup']],
    h: ['Read all four bars and add.', 'Baca keempat-empat palang dan tambah.'],
    w: ['12 + 25 + 30 + 8 = 75 pupils.', '12 + 25 + 30 + 8 = 75 orang murid.'],
  }),
  ...KBAT,
]

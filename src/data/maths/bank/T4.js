import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T4.js'

/* Tahun 4 · KSSR Matematik (Semakan 2017) */
const loans = {
  kind: 'bar', cats: [L('Jan', 'Jan'), L('Feb', 'Feb'), L('Mar', 'Mac'), L('Apr', 'Apr')],
  series: [{ name: L('Boys', 'Lelaki'), values: [24, 30, 18, 36] }, { name: L('Girls', 'Perempuan'), values: [28, 22, 34, 30] }],
  max: 40, step: 5, ylabel: L('Books borrowed', 'Buku dipinjam'),
}
const town = {
  kind: 'plot', x: [0, 8, 1], y: [0, 6, 1],
  points: [
    { at: [6, 4], label: L('Mosque', 'Masjid'), color: 2 },
    { at: [2, 5], label: L('School', 'Sekolah'), color: 1 },
    { at: [3, 1], label: L('Market', 'Pasar'), color: 0 },
  ],
}

export default [
  // ---- Bab 1 · Nombor bulat dan operasi asas
  q('T4-1-01', {
    sk: '1.1', p: ['Write “forty-five thousand and six” in numerals.', 'Tulis “empat puluh lima ribu enam” dalam angka.'],
    a: '45 006', o: [['4506', 'zero'], ['45 060', 'place'], ['450 006', 'zero']],
    h: ['Forty-five thousand is 45 000. Then add 6 ones.', 'Empat puluh lima ribu ialah 45 000. Kemudian tambah 6 sa.'],
    w: ['45 000 + 6 = 45 006. The hundreds and tens are 0.', '45 000 + 6 = 45 006. Ratus dan puluh ialah 0.'],
  }),
  q('T4-1-02', {
    sk: '1.2', p: ['Which is an even number?', 'Yang manakah nombor genap?'],
    a: '71 004', o: [['30 517', 'place'], ['46 823', 'place'], ['52 309', 'place']],
    h: ['Only the ones digit decides odd or even.', 'Hanya digit sa menentukan ganjil atau genap.'],
    w: ['71 004 ends in 4, which is even. The others end in 7, 3 and 9.', '71 004 berakhir dengan 4, iaitu genap. Yang lain berakhir dengan 7, 3 dan 9.'],
  }),
  q('T4-1-03', {
    sk: '1.4', p: ['Round 76 512 to the nearest ten thousand.', 'Bundarkan 76 512 kepada puluh ribu yang terdekat.'],
    a: '80 000', o: [['70 000', 'round'], ['77 000', 'round'], ['76 000', 'round']],
    h: ['Look at the thousands digit.', 'Lihat digit ribu.'],
    w: ['The thousands digit is 6 (5 or more), so round up: 80 000.', 'Digit ribu ialah 6 (5 atau lebih), jadi bundarkan ke atas: 80 000.'],
  }),
  q('T4-1-04', {
    sk: '1.1', p: ['What number goes in the green box?', 'Apakah nombor dalam kotak hijau?'],
    fig: { kind: 'numline', from: 40000, to: 60000, step: 2000, every: 5, boxes: [{ at: 54000 }] },
    a: '54 000', o: [['52 000', 'scale'], ['57 000', 'scale'], ['45 000', 'count']],
    h: ['How many steps from 40 000 to 50 000? So what is one step?', 'Berapa langkah dari 40 000 ke 50 000? Jadi berapa satu langkah?'],
    w: ['5 steps make 10 000, so each step is 2000. Two steps past 50 000 is 54 000.', '5 langkah ialah 10 000, jadi setiap langkah 2000. Dua langkah selepas 50 000 ialah 54 000.'],
  }),
  q('T4-1-05', {
    sk: '1.5', p: ['Find the next number.', 'Cari nombor seterusnya.'], m: '12 500, 15 000, 17 500, …',
    a: '20 000', o: [['19 500', 'pattern'], ['18 000', 'pattern'], ['17 750', 'pattern']],
    h: ['Find the difference between neighbours.', 'Cari beza antara nombor bersebelahan.'],
    w: ['Each number is 2500 more: 17 500 + 2500 = 20 000.', 'Setiap nombor bertambah 2500: 17 500 + 2500 = 20 000.'],
  }),
  q('T4-1-06', {
    sk: '1.7', p: ['Calculate.', 'Hitung.'], m: '8000 − 2500 + 1200',
    a: '6700', o: [['4300', 'bodmas'], ['11 700', 'op'], ['5500', 'read']],
    h: ['With + and − only, work from left to right.', 'Bagi + dan − sahaja, kira dari kiri ke kanan.'],
    w: ['8000 − 2500 = 5500, then 5500 + 1200 = 6700. Adding 2500 + 1200 first gives the wrong 4300.', '8000 − 2500 = 5500, kemudian 5500 + 1200 = 6700. Menambah 2500 + 1200 dahulu memberi jawapan salah 4300.'],
  }),
  q('T4-1-07', {
    sk: '1.8', p: ['Find the value of ☐.', 'Cari nilai ☐.'], m: '☐ × 8 = 4000',
    a: '500', o: [['32 000', 'op'], ['50', 'zero'], ['5000', 'zero']],
    h: ['Undo × 8 by dividing by 8.', 'Songsangkan × 8 dengan bahagi 8.'],
    w: ['4000 ÷ 8 = 500. Check: 500 × 8 = 4000.', '4000 ÷ 8 = 500. Semak: 500 × 8 = 4000.'],
  }),
  q('T4-1-08', {
    sk: '1.9', p: ['A factory makes 12 450 pens a day. How many pens does it make in 4 days?', 'Sebuah kilang membuat 12 450 batang pen sehari. Berapa batang pen dibuat dalam 4 hari?'],
    a: '49 800', o: [['48 800', 'regroup'], ['12 454', 'op'], ['48 600', 'fact']],
    h: ['4 days of 12 450: multiply.', '4 hari sebanyak 12 450: darab.'],
    w: ['12 450 × 4 = 49 800.', '12 450 × 4 = 49 800.'],
  }),

  // ---- Bab 2 · Pecahan, perpuluhan dan peratus
  q('T4-2-01', {
    sk: '2.1', p: ['What mixed number is shaded?', 'Apakah nombor bercampur yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'circle', n: 4, shaded: 4 }, { shape: 'circle', n: 4, shaded: 4 }, { shape: 'circle', n: 4, shaded: 3 }], size: 3.4 },
    a: '2 {3}/{4}', o: [['{3}/{4}', 'frac'], ['{11}/{12}', 'denom'], ['3 {1}/{4}', 'count']],
    h: ['Count the whole circles first, then the part of the last one.', 'Kira bulatan penuh dahulu, kemudian bahagian bulatan terakhir.'],
    w: ['2 whole circles and {3}/{4} of another: 2 {3}/{4}.', '2 bulatan penuh dan {3}/{4} bulatan lagi: 2 {3}/{4}.'],
  }),
  q('T4-2-02', {
    sk: '2.1', p: ['Write as a mixed number.', 'Tulis sebagai nombor bercampur.'], m: '{7}/{3}',
    a: '2 {1}/{3}', o: [['2 {1}/{7}', 'frac'], ['1 {4}/{3}', 'frac'], ['3 {1}/{3}', 'fact']],
    h: ['How many whole 3s are in 7? What is left?', 'Berapa kali 3 dalam 7? Berapa bakinya?'],
    w: ['7 ÷ 3 = 2 remainder 1, so {7}/{3} = 2 {1}/{3}.', '7 ÷ 3 = 2 baki 1, jadi {7}/{3} = 2 {1}/{3}.'],
  }),
  q('T4-2-03', {
    sk: '2.1', p: ['Find {3}/{5} of 40.', 'Cari {3}/{5} daripada 40.'],
    a: '24', o: [['8', 'frac'], ['16', 'compl'], ['200', 'op']],
    h: ['Find {1}/{5} first.', 'Cari {1}/{5} dahulu.'],
    w: ['{1}/{5} of 40 = 8, so {3}/{5} = 3 × 8 = 24.', '{1}/{5} daripada 40 = 8, jadi {3}/{5} = 3 × 8 = 24.'],
  }),
  q('T4-2-04', {
    sk: '2.2', p: ['What is the value of the digit 7 in 2.574?', 'Apakah nilai digit 7 dalam 2.574?'],
    a: '0.07', o: [['7', 'place'], ['0.7', 'dec'], ['0.007', 'dec']],
    h: ['After the point: tenths, hundredths, thousandths.', 'Selepas titik: persepuluh, perseratus, perseribu.'],
    w: ['7 is in the hundredths place: 0.07.', '7 di tempat perseratus: 0.07.'],
  }),
  q('T4-2-05', {
    sk: '2.2', p: ['What decimal goes in the green box?', 'Apakah nombor perpuluhan dalam kotak hijau?'],
    fig: { kind: 'numline', from: 1.2, to: 1.3, step: 0.01, every: 10, boxes: [{ at: 1.27 }] },
    a: '1.27', o: [['1.7', 'dec'], ['1.207', 'dec'], ['1.37', 'scale']],
    h: ['1.2 to 1.3 is split into 10 steps. Each step is 0.01.', '1.2 hingga 1.3 dibahagi kepada 10 langkah. Setiap langkah 0.01.'],
    w: ['7 steps of 0.01 past 1.20 is 1.27.', '7 langkah 0.01 selepas 1.20 ialah 1.27.'],
  }),
  q('T4-2-06', {
    sk: '2.3', p: ['Express {3}/{5} as a percentage.', 'Ungkapkan {3}/{5} sebagai peratus.'],
    a: '60%', o: [['35%', 'pct'], ['40%', 'compl'], ['3.5%', 'pct']],
    h: ['Make the denominator 100.', 'Jadikan penyebut 100.'],
    w: ['{3}/{5} = {60}/{100} = 60%.', '{3}/{5} = {60}/{100} = 60%.'],
  }),
  q('T4-2-07', {
    sk: '2.4', p: ['Aminah has 2.5 kg of flour. She uses 0.75 kg for a cake. How much flour is left?', 'Aminah ada 2.5 kg tepung. Dia menggunakan 0.75 kg untuk sebiji kek. Berapakah baki tepung?'],
    a: '1.75 kg', o: [['2.25 kg', 'dec'], ['3.25 kg', 'op'], ['1.85 kg', 'regroup']],
    h: ['Write 2.5 as 2.50 so the places line up.', 'Tulis 2.5 sebagai 2.50 supaya tempat selaras.'],
    w: ['2.50 − 0.75 = 1.75 kg.', '2.50 − 0.75 = 1.75 kg.'],
  }),

  // ---- Bab 3 · Wang
  q('T4-3-01', {
    sk: '3.2', p: ['Ah Meng buys 3 shirts at RM24.90 each. He pays with a RM100 note. How much change does he get?', 'Ah Meng membeli 3 helai baju berharga RM24.90 sehelai. Dia membayar dengan sekeping wang RM100. Berapakah baki wangnya?'],
    fig: { kind: 'money', items: ['RM100'] },
    a: 'RM25.30', o: [['RM75.10', 'op'], ['RM74.70', 'read'], ['RM26.30', 'regroup']],
    h: ['Find the total cost first.', 'Cari jumlah harga dahulu.'],
    w: ['3 × RM24.90 = RM74.70. RM100 − RM74.70 = RM25.30.', '3 × RM24.90 = RM74.70. RM100 − RM74.70 = RM25.30.'],
  }),
  q('T4-3-02', {
    sk: '3.1', p: ['Add.', 'Tambah.'], m: 'RM12 450 + RM8765.50',
    a: 'RM21 215.50', o: [['RM20 215.50', 'regroup'], ['RM21 215.05', 'money'], ['RM3684.50', 'op']],
    h: ['Line up the decimal points.', 'Selaraskan titik perpuluhan.'],
    w: ['RM12 450.00 + RM8765.50 = RM21 215.50.', 'RM12 450.00 + RM8765.50 = RM21 215.50.'],
  }),
  q('T4-3-03', {
    sk: '3.4', p: ['Which of these is a NEED, not a want?', 'Yang manakah KEPERLUAN, bukan kehendak?'],
    a: ['School shoes', 'Kasut sekolah'], o: [[['A new game console', 'Konsol permainan baharu'], 'money'], [['Branded headphones', 'Fon kepala berjenama'], 'money'], [['A third pencil case', 'Kotak pensel ketiga'], 'money']],
    h: ['A need is something you cannot do without.', 'Keperluan ialah sesuatu yang mesti ada.'],
    w: ['You need shoes for school. The others are nice to have: wants.', 'Kasut sekolah diperlukan. Yang lain hanyalah kehendak.'],
  }),
  q('T4-3-04', {
    sk: '3.5', p: ['Suppose RM1 = 7 baht. How many baht do you get for RM20?', 'Katakan RM1 = 7 baht. Berapakah baht yang diperoleh bagi RM20?'],
    a: ['140 baht', '140 baht'], o: [[['27 baht', '27 baht'], 'op'], [['13 baht', '13 baht'], 'op'], [['1400 baht', '1400 baht'], 'zero']],
    h: ['Each ringgit becomes 7 baht.', 'Setiap ringgit menjadi 7 baht.'],
    w: ['20 × 7 = 140 baht.', '20 × 7 = 140 baht.'],
  }),
  q('T4-3-05', {
    sk: '3.6', p: ['Which payment lets you buy now and pay the bank back later?', 'Kaedah bayaran manakah membolehkan anda membeli sekarang dan membayar bank kemudian?'],
    a: ['Credit card', 'Kad kredit'], o: [[['Debit card', 'Kad debit'], 'money'], [['Cash', 'Wang tunai'], 'money'], [['Prepaid e-wallet', 'e-dompet prabayar'], 'money']],
    h: ['Which one is a kind of borrowing?', 'Yang manakah sejenis pinjaman?'],
    w: ['A credit card borrows from the bank; you must repay it, sometimes with interest. Debit cards and e-wallets use money you already have.', 'Kad kredit meminjam daripada bank; anda mesti membayar balik, kadang-kadang dengan faedah. Kad debit dan e-dompet menggunakan wang sedia ada.'],
  }),
  q('T4-3-06', {
    sk: '3.3', p: ['Meow saves RM15 every week. How many weeks does she need to save RM240?', 'Meow menyimpan RM15 setiap minggu. Berapa minggu dia perlu menyimpan untuk mendapat RM240?'],
    a: '16', o: [['255', 'op'], ['225', 'op'], ['14', 'fact']],
    h: ['How many 15s make 240?', 'Berapa kali 15 menjadi 240?'],
    w: ['240 ÷ 15 = 16 weeks. Check: 16 × 15 = 240.', '240 ÷ 15 = 16 minggu. Semak: 16 × 15 = 240.'],
  }),

  // ---- Bab 4 · Masa dan waktu
  q('T4-4-01', {
    sk: '4.1', p: ['The clock uses the 24-hour system. What is the time in the 12-hour system?', 'Jam ini menggunakan sistem 24 jam. Apakah waktu itu dalam sistem 12 jam?'],
    fig: { kind: 'digital', t: '15:45' },
    a: '3:45 p.m.', o: [['5:45 p.m.', 'time'], ['3:45 a.m.', 'time'], ['1:45 p.m.', 'time']],
    h: ['Hours after 12 in the afternoon: subtract 12.', 'Jam selepas 12 tengah hari: tolak 12.'],
    w: ['15 − 12 = 3, and it is afternoon: 3:45 p.m.', '15 − 12 = 3, dan waktu petang: 3:45 p.m.'],
  }),
  q('T4-4-02', {
    sk: '4.1', p: ['Write 9:20 p.m. in the 24-hour system.', 'Tulis 9:20 p.m. dalam sistem 24 jam.'],
    a: '21:20', o: [['09:20', 'time'], ['19:20', 'time'], ['20:20', 'time']],
    h: ['p.m. times: add 12 to the hour.', 'Waktu p.m.: tambah 12 kepada jam.'],
    w: ['9 + 12 = 21, so 21:20.', '9 + 12 = 21, jadi 21:20.'],
  }),
  q('T4-4-03', {
    sk: '4.2', p: ['A night bus leaves Kuala Lumpur and reaches Kota Bharu the next morning. How long is the journey?', 'Sebuah bas malam bertolak dari Kuala Lumpur dan tiba di Kota Bharu keesokan pagi. Berapa lamakah perjalanan itu?'],
    fig: { kind: 'digital', times: ['22:30', '06:15'], labels: [L('Leaves', 'Bertolak'), L('Arrives', 'Tiba')] },
    a: ['7 h 45 min', '7 j 45 min'], o: [[['16 h 15 min', '16 j 15 min'], 'dur'], [['8 h 45 min', '8 j 45 min'], 'dur'], [['8 h 15 min', '8 j 15 min'], 'regroup']],
    h: ['Count to midnight first, then on to 06:15.', 'Kira hingga tengah malam dahulu, kemudian ke 06:15.'],
    w: ['22:30 → 24:00 is 1 h 30 min. 00:00 → 06:15 is 6 h 15 min. Total 7 h 45 min.', '22:30 → 24:00 ialah 1 j 30 min. 00:00 → 06:15 ialah 6 j 15 min. Jumlah 7 j 45 min.'],
  }),
  q('T4-4-04', {
    sk: '4.4', p: ['How many years are there in 3 decades?', 'Berapa tahun dalam 3 dekad?'],
    a: '30', o: [['300', 'unit'], ['3000', 'unit'], ['13', 'op']],
    h: ['1 decade = 10 years. 1 century = 100 years.', '1 dekad = 10 tahun. 1 abad = 100 tahun.'],
    w: ['3 × 10 = 30 years.', '3 × 10 = 30 tahun.'],
  }),
  q('T4-4-05', {
    sk: '4.5', p: ['Multiply.', 'Darab.'], m: ['4 h 25 min × 3', '4 j 25 min × 3'],
    a: ['13 h 15 min', '13 j 15 min'], o: [[['12 h 75 min', '12 j 75 min'], 'unit'], [['12 h 15 min', '12 j 15 min'], 'regroup'], [['7 h 25 min', '7 j 25 min'], 'op']],
    h: ['Multiply hours and minutes, then change 60 minutes into 1 hour.', 'Darab jam dan minit, kemudian tukar 60 minit kepada 1 jam.'],
    w: ['12 h 75 min = 12 h + 1 h 15 min = 13 h 15 min.', '12 j 75 min = 12 j + 1 j 15 min = 13 j 15 min.'],
  }),

  // ---- Bab 5 · Ukuran dan sukatan
  q('T4-5-01', {
    sk: '5.1', p: ['How long is the pencil in millimetres?', 'Berapakah panjang pensel itu dalam milimeter?'],
    fig: { kind: 'ruler', cm: 10, from: 0, to: 6.4, mm: true },
    a: '64 mm', o: [['6.4 mm', 'unit'], ['640 mm', 'unit'], ['74 mm', 'scale']],
    h: ['1 cm = 10 mm. Count the small marks past 6.', '1 cm = 10 mm. Kira tanda kecil selepas 6.'],
    w: ['6 cm 4 mm = 60 mm + 4 mm = 64 mm.', '6 cm 4 mm = 60 mm + 4 mm = 64 mm.'],
  }),
  q('T4-5-02', {
    sk: '5.1', p: ['3 km 45 m = ? m', '3 km 45 m = ? m'],
    a: '3045', o: [['345', 'zero'], ['3450', 'unit'], ['30 045', 'unit']],
    h: ['1 km = 1000 m.', '1 km = 1000 m.'],
    w: ['3 km = 3000 m. 3000 + 45 = 3045 m.', '3 km = 3000 m. 3000 + 45 = 3045 m.'],
  }),
  q('T4-5-03', {
    sk: '5.2', p: ['What is the mass of the apples, in grams?', 'Berapakah jisim epal itu, dalam gram?'],
    fig: { kind: 'dial', max: 2, step: 0.5, minor: 5, value: 1.3, unit: 'kg', item: 'apple', color: 3 },
    a: '1300 g', o: [['1030 g', 'unit'], ['1.3 g', 'unit'], ['1600 g', 'scale']],
    h: ['Between 1 and 1.5 there are 5 small steps. Each is 0.1 kg = 100 g.', 'Antara 1 dan 1.5 ada 5 langkah kecil. Setiap satu 0.1 kg = 100 g.'],
    w: ['The needle is at 1.3 kg = 1300 g.', 'Jarum pada 1.3 kg = 1300 g.'],
  }),
  q('T4-5-04', {
    sk: '5.3', p: ['1.5 ℓ = ? mℓ', '1.5 ℓ = ? mℓ'],
    a: '1500', o: [['150', 'unit'], ['15', 'unit'], ['1050', 'dec']],
    h: ['1 ℓ = 1000 mℓ.', '1 ℓ = 1000 mℓ.'],
    w: ['1.5 × 1000 = 1500 mℓ.', '1.5 × 1000 = 1500 mℓ.'],
  }),
  q('T4-5-05', {
    sk: '5.4', p: ['Ipoh to Kuala Lumpur is about 205 km. Encik Rahman drives there and back. How far does he drive?', 'Jarak Ipoh ke Kuala Lumpur kira-kira 205 km. Encik Rahman memandu pergi dan balik. Berapakah jarak yang dipandunya?'],
    a: '410 km', o: [['205 km', 'read'], ['102.5 km', 'op'], ['400 km', 'round']],
    h: ['“There and back” is the trip twice.', '“Pergi dan balik” ialah dua kali perjalanan.'],
    w: ['205 × 2 = 410 km.', '205 × 2 = 410 km.'],
  }),

  // ---- Bab 6 · Ruang
  q('T4-6-01', {
    sk: '6.1', p: ['Which angle is obtuse?', 'Sudut manakah sudut cakah?'],
    fig: {
      kind: 'geo', names: false, margin: 1.0,
      P: { a: [2.4, 0], b: [0, 0], c: [1.55, 1.85], d: [6.4, 0], e: [4, 0], f: [4, 2.4], g: [10.4, 0], h: [8, 0], i: [6.8, 2.08] },
      segs: [{ v: 'ba' }, { v: 'bc' }, { v: 'ed' }, { v: 'ef' }, { v: 'hg' }, { v: 'hi' }],
      angles: [{ v: 'abc', color: 1 }, { v: 'def', right: true, color: 2 }, { v: 'ghi', color: 0 }],
      dots: ['b', 'e', 'h'],
      extent: [[0, -1.3], [10.4, 2.4]],
      texts: [{ at: [1.2, -0.9], s: 'A', upright: true }, { at: [5.2, -0.9], s: 'B', upright: true }, { at: [9.2, -0.9], s: 'C', upright: true }],
    },
    all: ['A', 'B', 'C'], a: 'C', mis: { A: 'angle', B: 'angle' },
    h: ['Obtuse means more than a right angle but less than a straight line.', 'Cakah bermaksud lebih daripada sudut tegak tetapi kurang daripada garis lurus.'],
    w: ['A is acute (less than 90°), B is a right angle (90°), C opens wider than 90°: obtuse.', 'A sudut tirus (kurang 90°), B sudut tegak (90°), C lebih luas daripada 90°: cakah.'],
  }),
  q('T4-6-02', {
    sk: '6.2', p: ['Which pair of lines is perpendicular?', 'Pasangan garis manakah serenjang?'],
    fig: {
      kind: 'geo', names: false, margin: 1.0,
      P: { a1: [0, 0.4], a2: [3, 0.4], a3: [0, 1.8], a4: [3, 1.8], b1: [4.3, 1.1], b2: [7.3, 1.1], b3: [5.8, -0.2], b4: [5.8, 2.4], bx: [5.8, 1.1], c1: [8.6, 0], c2: [11.6, 2.2], c3: [8.6, 2.2], c4: [11.6, 1.2] },
      segs: [{ v: ['a1', 'a2'], color: 1 }, { v: ['a3', 'a4'], color: 1 }, { v: ['b1', 'b2'], color: 2 }, { v: ['b3', 'b4'], color: 2 }, { v: ['c1', 'c2'], color: 0 }, { v: ['c3', 'c4'], color: 0 }],
      angles: [{ v: ['b2', 'bx', 'b4'], right: true, color: 2 }],
      extent: [[0, -1.4], [11.6, 2.4]],
      texts: [{ at: [1.5, -0.9], s: 'A', upright: true }, { at: [5.8, -0.9], s: 'B', upright: true }, { at: [10.1, -0.9], s: 'C', upright: true }],
    },
    all: ['A', 'B', 'C'], a: 'B', mis: { A: 'angle', C: 'angle' },
    h: ['Perpendicular lines meet at a right angle.', 'Garis serenjang bertemu pada sudut tegak.'],
    w: ['B meets at 90°. A is a pair of parallel lines; C meets at a slant.', 'B bertemu pada 90°. A ialah sepasang garis selari; C bersilang secara condong.'],
  }),
  q('T4-6-03', {
    sk: '6.3', p: ['Find the perimeter of the rectangle.', 'Cari perimeter segi empat tepat itu.'],
    fig: { kind: 'geo', names: false, grid: true, P: { A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3] }, polys: [{ v: 'ABCD', color: 1 }], sides: [{ v: 'AB', label: '5 cm' }, { v: 'BC', label: '3 cm' }] },
    a: '16 cm', o: [['15 cm', 'perim'], ['8 cm', 'perim'], ['30 cm', 'perim']],
    h: ['Perimeter is the distance all the way round.', 'Perimeter ialah jarak sekeliling.'],
    w: ['5 + 3 + 5 + 3 = 16 cm.', '5 + 3 + 5 + 3 = 16 cm.'],
  }),
  q('T4-6-04', {
    sk: '6.3', p: ['A rectangular mat is 7 m long and 4 m wide. What is its area?', 'Sehelai tikar segi empat tepat panjangnya 7 m dan lebarnya 4 m. Berapakah luasnya?'],
    a: '28 m²', o: [['22 m²', 'perim'], ['11 m²', 'area'], ['28 m', 'unit']],
    h: ['Area of a rectangle = length × width.', 'Luas segi empat tepat = panjang × lebar.'],
    w: ['7 × 4 = 28 m². Area is in square units.', '7 × 4 = 28 m². Luas dalam unit persegi.'],
  }),
  q('T4-6-05', {
    sk: '6.4', p: ['Each cube is 1 cm³. What is the volume of the cuboid?', 'Setiap kubus ialah 1 cm³. Berapakah isi padu kuboid itu?'],
    fig: { kind: 'cubes', grid: [[2, 2, 2], [2, 2, 2]], color: 1 },
    a: '12 cm³', o: [['6 cm³', 'vol'], ['8 cm³', 'count'], ['10 cm³', 'count']],
    h: ['Count one layer, then count the layers.', 'Kira satu lapisan, kemudian kira lapisan.'],
    w: ['Each layer has 3 × 2 = 6 cubes; 2 layers: 12 cm³.', 'Setiap lapisan ada 3 × 2 = 6 kubus; 2 lapisan: 12 cm³.'],
  }),
  q('T4-6-06', {
    sk: '6.4', p: ['Find the volume of the box.', 'Cari isi padu kotak itu.'],
    fig: { kind: 'solid', shapes: [{ type: 'cuboid', dims: [4, 2, 1.6], dimlabels: ['8 cm', '4 cm', '3 cm'], color: 1 }] },
    a: '96 cm³', o: [['15 cm³', 'op'], ['32 cm³', 'vol'], ['96 cm²', 'unit']],
    h: ['Volume = length × width × height.', 'Isi padu = panjang × lebar × tinggi.'],
    w: ['8 × 4 × 3 = 96 cm³.', '8 × 4 × 3 = 96 cm³.'],
  }),

  // ---- Bab 7 · Koordinat, nisbah dan kadaran
  q('T4-7-01', {
    sk: '7.1', p: ['What are the coordinates of the mosque?', 'Apakah koordinat masjid?'],
    fig: town, a: '(6, 4)', o: [['(4, 6)', 'coord'], ['(6, 5)', 'scale'], ['(5, 4)', 'count']],
    h: ['Horizontal distance first, then vertical.', 'Jarak mengufuk dahulu, kemudian mencancang.'],
    w: ['6 units along, 4 units up: (6, 4).', '6 unit ke kanan, 4 unit ke atas: (6, 4).'],
  }),
  q('T4-7-02', {
    sk: '7.1', p: ['Which place is at (2, 5)?', 'Tempat manakah berada di (2, 5)?'],
    fig: town, a: ['School', 'Sekolah'], o: [[['Market', 'Pasar'], 'coord'], [['Mosque', 'Masjid'], 'coord']],
    h: ['2 along, then 5 up.', '2 ke kanan, kemudian 5 ke atas.'],
    w: ['Going 2 along and 5 up lands on the school.', '2 ke kanan dan 5 ke atas ialah sekolah.'],
  }),
  q('T4-7-03', {
    sk: '7.2', p: ['A tricycle has 3 wheels. What is the ratio of tricycles to wheels?', 'Sebuah basikal roda tiga ada 3 roda. Apakah nisbah basikal kepada roda?'],
    a: '1 : 3', o: [['3 : 1', 'ratio'], ['1 : 4', 'ratio'], ['3 : 3', 'ratio']],
    h: ['Keep the order the question uses: tricycles first.', 'Ikut tertib dalam soalan: basikal dahulu.'],
    w: ['1 tricycle for every 3 wheels: 1 : 3.', '1 basikal bagi setiap 3 roda: 1 : 3.'],
  }),
  q('T4-7-04', {
    sk: '7.3', p: ['1 kg of prawns costs RM28. How much do 4 kg cost?', '1 kg udang berharga RM28. Berapakah harga 4 kg?'],
    a: 'RM112', o: [['RM32', 'op'], ['RM7', 'op'], ['RM102', 'regroup']],
    h: ['Unitary method: 1 kg costs RM28, so 4 kg is 4 times that.', 'Kaedah unitari: 1 kg RM28, jadi 4 kg ialah 4 kali ganda.'],
    w: ['4 × RM28 = RM112.', '4 × RM28 = RM112.'],
  }),
  q('T4-7-05', {
    sk: '7.2', p: ['On a plan, 1 cm stands for 100 cm. A classroom is 9 cm long on the plan. How long is the real classroom?', 'Pada pelan, 1 cm mewakili 100 cm. Panjang bilik darjah pada pelan ialah 9 cm. Berapakah panjang sebenar?'],
    a: '900 cm', o: [['109 cm', 'op'], ['90 cm', 'zero'], ['9000 cm', 'zero']],
    h: ['Ratio 1 : 100 means every 1 cm is 100 cm.', 'Nisbah 1 : 100 bermaksud setiap 1 cm ialah 100 cm.'],
    w: ['9 × 100 = 900 cm (that is 9 m).', '9 × 100 = 900 cm (iaitu 9 m).'],
  }),

  // ---- Bab 8 · Pengurusan data
  q('T4-8-01', {
    sk: '8.1', p: ['The bar chart shows books borrowed from the library. In which month did the girls borrow the most books?', 'Carta palang menunjukkan buku yang dipinjam dari perpustakaan. Pada bulan apakah murid perempuan meminjam paling banyak buku?'],
    fig: loans, a: ['March', 'Mac'], o: [[['April', 'April'], 'data'], [['January', 'Januari'], 'data'], [['February', 'Februari'], 'data']],
    h: ['Look only at the girls’ bars (check the key).', 'Lihat palang murid perempuan sahaja (rujuk petunjuk).'],
    w: ['The girls’ tallest bar is March: 34 books. April’s tallest bar belongs to the boys.', 'Palang perempuan paling tinggi ialah Mac: 34 buah buku. Palang tertinggi April ialah lelaki.'],
  }),
  q('T4-8-02', {
    sk: '8.1', p: ['How many books were borrowed altogether in January?', 'Berapakah jumlah buku yang dipinjam pada bulan Januari?'],
    fig: loans, a: '52', o: [['28', 'read'], ['4', 'op'], ['50', 'data']],
    h: ['Add the boys’ and the girls’ bars.', 'Tambah palang lelaki dan perempuan.'],
    w: ['24 + 28 = 52 books.', '24 + 28 = 52 buah buku.'],
  }),
  q('T4-8-03', {
    sk: '8.2', p: ['In March, how many more books did the girls borrow than the boys?', 'Pada bulan Mac, berapa buah buku lebih yang dipinjam oleh perempuan berbanding lelaki?'],
    fig: loans, a: '16', o: [['52', 'op'], ['14', 'data'], ['34', 'read']],
    h: ['Difference: bigger minus smaller.', 'Beza: besar tolak kecil.'],
    w: ['34 − 18 = 16.', '34 − 18 = 16.'],
  }),
  q('T4-8-04', {
    sk: '8.1', p: ['The pictograph shows eggs collected at four farms. How many eggs were collected altogether?', 'Piktograf menunjukkan telur yang dikutip di empat ladang. Berapakah jumlah telur yang dikutip?'],
    fig: { kind: 'picto', icon: 'egg', rows: [{ label: 'Ladang A', n: 4 }, { label: 'Ladang B', n: 6 }, { label: 'Ladang C', n: 3 }, { label: 'Ladang D', n: 5 }], key: L('= 50 eggs', '= 50 biji telur') },
    a: '900', o: [['18', 'data'], ['850', 'count'], ['1000', 'count']],
    h: ['Count all the pictures, then use the key.', 'Kira semua gambar, kemudian guna petunjuk.'],
    w: ['4 + 6 + 3 + 5 = 18 pictures. 18 × 50 = 900 eggs.', '4 + 6 + 3 + 5 = 18 gambar. 18 × 50 = 900 biji telur.'],
  }),
  ...KBAT,
]

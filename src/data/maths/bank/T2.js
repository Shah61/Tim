import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T2.js'

/* Tahun 2 · KSSR Matematik (Semakan 2017) */
const sq = (x, y) => [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]
const net = (cells, ox, oy, tag, color) => cells.map(([cx, cy], i) => ({ v: sq(ox + cx * 1.06, oy + cy * 1.06).map((p, j) => `${tag}${i}_${j}`), color, tile: true, _pts: sq(ox + cx * 1.06, oy + cy * 1.06) }))
function nets(list) {
  const P = {}
  const polys = []
  list.forEach(({ cells, ox, oy, tag, color }) => {
    net(cells, ox, oy, tag, color).forEach((pg) => {
      pg._pts.forEach((p, j) => { P[pg.v[j]] = p })
      polys.push({ v: pg.v, color: pg.color, tile: true })
    })
  })
  return { P, polys }
}
const cubeNets = nets([
  { cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], ox: 0, oy: 0, tag: 'a', color: 1 },
  { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], ox: 5.4, oy: 0.53, tag: 'b', color: 2 },
  { cells: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2]], ox: 9.6, oy: 0, tag: 'c', color: 0 },
])

const books = { kind: 'bar', cats: ['Aina', 'Ben', 'Chong', 'Devi'], values: [6, 9, 4, 7], max: 10, step: 1, yl: 2, ylabel: L('Books read', 'Bilangan buku') }

export default [
  // ---- Bab 1 · Nombor bulat hingga 1000
  q('T2-1-01', {
    sk: '1.4', p: ['What number do the blocks show?', 'Apakah nombor yang ditunjukkan oleh blok?'],
    fig: { kind: 'blocks', h: 3, t: 4, o: 7 },
    a: '347', o: [['3047', 'zero'], ['743', 'place'], ['14', 'op']],
    h: ['Flats are hundreds, rods are tens, cubes are ones.', 'Kepingan ialah ratus, rod ialah puluh, kiub ialah sa.'],
    w: ['3 hundreds, 4 tens and 7 ones: 300 + 40 + 7 = 347.', '3 ratus, 4 puluh dan 7 sa: 300 + 40 + 7 = 347.'],
  }),
  q('T2-1-02', {
    sk: '1.2', p: ['Write “six hundred and five” in numerals.', 'Tulis “enam ratus lima” dalam angka.'],
    a: '605', o: [['65', 'zero'], ['6005', 'zero'], ['650', 'place']],
    h: ['There are no tens. Hold the tens place with a 0.', 'Tiada puluh. Isi tempat puluh dengan 0.'],
    w: ['6 hundreds, 0 tens, 5 ones: 605.', '6 ratus, 0 puluh, 5 sa: 605.'],
  }),
  q('T2-1-03', {
    sk: '1.3', p: ['What number goes in the green box?', 'Apakah nombor dalam kotak hijau?'],
    fig: { kind: 'numline', from: 400, to: 500, step: 10, hide: [470], boxes: [{ at: 470 }], every: 2 },
    a: '470', o: [['47', 'place'], ['480', 'order'], ['460', 'order']],
    h: ['Each small step is 10. Count on from 400.', 'Setiap langkah kecil ialah 10. Kira dari 400.'],
    w: ['400, 410, 420, … the box is the 7th step: 470.', '400, 410, 420, … kotak itu langkah ke-7: 470.'],
  }),
  q('T2-1-04', {
    sk: '1.6', p: ['Round 652 to the nearest hundred.', 'Bundarkan 652 kepada ratus yang terdekat.'],
    a: '700', o: [['600', 'round'], ['650', 'round'], ['660', 'round']],
    h: ['Look at the tens digit. 5 or more rounds up.', 'Lihat digit puluh. 5 atau lebih, bundarkan ke atas.'],
    w: ['The tens digit is 5, so 652 rounds up to 700.', 'Digit puluh ialah 5, jadi 652 dibundarkan kepada 700.'],
  }),
  q('T2-1-05', {
    sk: '1.4', p: ['What is the value of the digit 8 in 384?', 'Apakah nilai digit 8 dalam 384?'],
    a: '80', o: [['8', 'place'], ['800', 'place'], ['4', 'read']],
    h: ['Which place is the 8 in: hundreds, tens or ones?', 'Digit 8 di tempat apa: ratus, puluh atau sa?'],
    w: ['8 is in the tens place, so it is worth 8 tens = 80.', '8 berada di tempat puluh, jadi nilainya 8 puluh = 80.'],
  }),
  q('T2-1-06', {
    sk: '1.7', p: ['What comes next?', 'Apakah nombor seterusnya?'], m: '120, 220, 320, …',
    a: '420', o: [['330', 'pattern'], ['400', 'pattern'], ['321', 'pattern']],
    h: ['Which digit changes each time?', 'Digit manakah yang berubah setiap kali?'],
    w: ['The pattern adds 100 each time: 320 + 100 = 420.', 'Pola bertambah 100 setiap kali: 320 + 100 = 420.'],
  }),

  // ---- Bab 2 · Operasi asas
  q('T2-2-01', {
    sk: '2.1', p: ['Add.', 'Tambah.'], m: '365 + 278',
    a: '643', o: [['533', 'regroup'], ['5313', 'place'], ['633', 'regroup']],
    h: ['5 + 8 = 13: write 3, carry 1. Then add the tens.', '5 + 8 = 13: tulis 3, bawa 1. Kemudian tambah puluh.'],
    w: ['Ones 13 → 3 carry 1; tens 6 + 7 + 1 = 14 → 4 carry 1; hundreds 3 + 2 + 1 = 6. So 643.', 'Sa 13 → 3 bawa 1; puluh 6 + 7 + 1 = 14 → 4 bawa 1; ratus 3 + 2 + 1 = 6. Jadi 643.'],
  }),
  q('T2-2-02', {
    sk: '2.2', p: ['Subtract.', 'Tolak.'], m: '702 − 356',
    a: '346', o: [['454', 'regroup'], ['446', 'regroup'], ['1058', 'op']],
    h: ['There are no tens in 702. Borrow from the hundreds first.', 'Tiada puluh dalam 702. Pinjam daripada ratus dahulu.'],
    w: ['702 = 6 hundreds, 9 tens, 12 ones. 12 − 6 = 6, 9 − 5 = 4, 6 − 3 = 3: 346.', '702 = 6 ratus, 9 puluh, 12 sa. 12 − 6 = 6, 9 − 5 = 4, 6 − 3 = 3: 346.'],
  }),
  q('T2-2-03', {
    sk: '2.3', p: ['3 groups of 4 balloons. How many balloons?', '3 kumpulan dengan 4 biji belon. Berapa biji belon semuanya?'],
    fig: { kind: 'count', groups: [0, 1, 2].map(() => ({ n: 4, icon: 'balloon', cols: 2, ring: true })), ops: ['+', '+'] },
    a: '12', o: [['7', 'op'], ['34', 'place'], ['16', 'fact']],
    h: ['3 groups of 4 is 3 × 4.', '3 kumpulan 4 ialah 3 × 4.'],
    w: ['4 + 4 + 4 = 3 × 4 = 12.', '4 + 4 + 4 = 3 × 4 = 12.'],
  }),
  q('T2-2-04', {
    sk: '2.3', p: ['Multiply.', 'Darab.'], m: '6 × 10',
    a: '60', o: [['16', 'op'], ['600', 'zero'], ['610', 'place']],
    h: ['Multiplying by 10 moves each digit one place to the left.', 'Darab 10 menggerakkan setiap digit satu tempat ke kiri.'],
    w: ['6 tens = 60.', '6 puluh = 60.'],
  }),
  q('T2-2-05', {
    sk: '2.4', p: ['15 cookies are shared equally among 3 friends. How many cookies does each friend get?', '15 keping biskut dikongsi sama banyak antara 3 orang kawan. Berapa keping setiap orang dapat?'],
    fig: { kind: 'count', groups: [0, 1, 2].map(() => ({ n: 5, icon: 'cookie', cols: 5, ring: true })), s: 0.82, gap: 0.5 },
    a: '5', o: [['12', 'op'], ['45', 'op'], ['3', 'read']],
    h: ['Share them one by one into 3 groups.', 'Agihkan satu demi satu kepada 3 kumpulan.'],
    w: ['15 ÷ 3 = 5, because 3 × 5 = 15.', '15 ÷ 3 = 5, kerana 3 × 5 = 15.'],
  }),
  q('T2-2-06', {
    sk: '2.5', p: ['A box holds 5 mangoes. Pak Ali has 8 boxes. How many mangoes does he have?', 'Sebuah kotak berisi 5 biji mangga. Pak Ali ada 8 kotak. Berapa biji mangga semuanya?'],
    a: '40', o: [['13', 'op'], ['35', 'fact'], ['45', 'fact']],
    h: ['8 boxes of 5 is 8 × 5.', '8 kotak 5 biji ialah 8 × 5.'],
    w: ['8 × 5 = 40.', '8 × 5 = 40.'],
  }),

  // ---- Bab 3 · Pecahan dan perpuluhan
  q('T2-3-01', {
    sk: '3.1', p: ['What fraction of the bar is shaded?', 'Apakah pecahan bar yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'bar', n: 8, shaded: 3 }], size: 4.6 },
    a: '{3}/{8}', o: [['{5}/{8}', 'compl'], ['{3}/{5}', 'frac'], ['{8}/{3}', 'inv']],
    h: ['Count all the equal parts first. That is the bottom number.', 'Kira semua bahagian sama dahulu. Itulah nombor bawah.'],
    w: ['8 equal parts, 3 shaded: {3}/{8}.', '8 bahagian sama, 3 berlorek: {3}/{8}.'],
  }),
  q('T2-3-02', {
    sk: '3.3', p: ['Which fraction is the same as 0.7?', 'Pecahan manakah sama dengan 0.7?'],
    a: '{7}/{10}', o: [['{7}/{100}', 'dec'], ['{1}/{7}', 'inv'], ['{0}/{7}', 'dec']],
    h: ['The first place after the point is tenths.', 'Tempat pertama selepas titik ialah persepuluh.'],
    w: ['0.7 is seven tenths: {7}/{10}.', '0.7 ialah tujuh persepuluh: {7}/{10}.'],
  }),
  q('T2-3-03', {
    sk: '3.2', p: ['What decimal does the green box show?', 'Apakah nombor perpuluhan di kotak hijau?'],
    fig: { kind: 'numline', from: 0, to: 1, step: 0.1, every: 10, boxes: [{ at: 0.4 }] },
    a: '0.4', o: [['4', 'dec'], ['0.04', 'dec'], ['0.5', 'count']],
    h: ['0 to 1 is cut into 10 equal steps. Each step is 0.1.', '0 hingga 1 dibahagi kepada 10 langkah sama. Setiap langkah 0.1.'],
    w: ['The box is 4 steps from 0: 4 tenths = 0.4.', 'Kotak itu 4 langkah dari 0: 4 persepuluh = 0.4.'],
  }),
  q('T2-3-04', {
    sk: '3.2', p: ['What decimal is shaded?', 'Apakah nombor perpuluhan yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'bar', n: 10, shaded: 6, color: 2 }], size: 4.6 },
    a: '0.6', o: [['0.4', 'compl'], ['6', 'dec'], ['0.06', 'dec']],
    h: ['10 equal parts: each part is 0.1.', '10 bahagian sama: setiap bahagian 0.1.'],
    w: ['6 of the 10 parts are shaded: 6 tenths = 0.6.', '6 daripada 10 bahagian berlorek: 6 persepuluh = 0.6.'],
  }),
  q('T2-3-05', {
    sk: '3.1', p: ['Which is greater?', 'Yang manakah lebih besar?'], m: '{3}/{5}  or  {4}/{5}',
    a: '{4}/{5}', o: [['{3}/{5}', 'frac'], [['They are equal', 'Sama besar'], 'frac']],
    h: ['Same bottom number means same-sized parts.', 'Penyebut sama bermaksud bahagian sama saiz.'],
    w: ['Both are fifths, and 4 fifths is more than 3 fifths.', 'Kedua-duanya perlima, dan 4 perlima lebih daripada 3 perlima.'],
  }),
  q('T2-3-06', {
    sk: '3.4', p: ['Mak cuts a kek lapis into 8 equal slices. The family eats 5 slices. What fraction of the cake was eaten?', 'Mak memotong kek lapis kepada 8 potong sama besar. Keluarga makan 5 potong. Berapakah pecahan kek yang dimakan?'],
    a: '{5}/{8}', o: [['{3}/{8}', 'compl'], ['{5}/{3}', 'frac'], ['{8}/{5}', 'inv']],
    h: ['Eaten slices over all slices.', 'Potongan dimakan per semua potongan.'],
    w: ['5 of 8 equal slices: {5}/{8}.', '5 daripada 8 potongan sama: {5}/{8}.'],
  }),

  // ---- Bab 4 · Wang
  q('T2-4-01', {
    sk: '4.1', p: ['How much money is there?', 'Berapakah jumlah wang ini?'],
    fig: { kind: 'money', items: ['RM50', 'RM20', 'RM5', '50s', '20s'] },
    a: 'RM75.70', o: [['RM75.07', 'money'], ['RM77', 'money'], ['RM5.97', 'count']],
    h: ['Add the notes first, then the coins.', 'Tambah wang kertas dahulu, kemudian syiling.'],
    w: ['RM50 + RM20 + RM5 = RM75. 50 sen + 20 sen = 70 sen. Total RM75.70.', 'RM50 + RM20 + RM5 = RM75. 50 sen + 20 sen = 70 sen. Jumlah RM75.70.'],
  }),
  q('T2-4-02', {
    sk: '4.2', p: ['Add.', 'Tambah.'], m: 'RM45 + RM38',
    a: 'RM83', o: [['RM73', 'regroup'], ['RM713', 'place'], ['RM7', 'op']],
    h: ['5 + 8 = 13. Carry the 1.', '5 + 8 = 13. Bawa 1.'],
    w: ['RM45 + RM38 = RM83.', 'RM45 + RM38 = RM83.'],
  }),
  q('T2-4-03', {
    sk: '4.4', p: ['Mak Cik Siti sells nasi lemak at RM4 a packet. She sells 7 packets. How much money does she get?', 'Mak Cik Siti menjual nasi lemak RM4 sebungkus. Dia menjual 7 bungkus. Berapakah wang yang diterimanya?'],
    a: 'RM28', o: [['RM11', 'op'], ['RM24', 'fact'], ['RM32', 'fact']],
    h: ['7 packets at RM4 each: 7 × RM4.', '7 bungkus RM4 setiap satu: 7 × RM4.'],
    w: ['7 × RM4 = RM28.', '7 × RM4 = RM28.'],
  }),
  q('T2-4-04', {
    sk: '4.5', p: ['RM36 is shared equally among 4 children. How much does each child get?', 'RM36 dikongsi sama banyak antara 4 orang kanak-kanak. Berapakah setiap orang dapat?'],
    a: 'RM9', o: [['RM32', 'op'], ['RM144', 'op'], ['RM8', 'fact']],
    h: ['Shared equally means divide.', 'Dikongsi sama banyak bermaksud bahagi.'],
    w: ['RM36 ÷ 4 = RM9, because 4 × 9 = 36.', 'RM36 ÷ 4 = RM9, kerana 4 × 9 = 36.'],
  }),
  q('T2-4-05', {
    sk: '4.3', p: ['Ravi pays RM50 for a baju costing RM27.50. How much change does he get?', 'Ravi membayar RM50 untuk sehelai baju berharga RM27.50. Berapakah baki wangnya?'],
    a: 'RM22.50', o: [['RM23.50', 'regroup'], ['RM77.50', 'op'], ['RM32.50', 'regroup']],
    h: ['RM50 is RM50.00. Subtract RM27.50.', 'RM50 ialah RM50.00. Tolak RM27.50.'],
    w: ['RM50.00 − RM27.50 = RM22.50.', 'RM50.00 − RM27.50 = RM22.50.'],
  }),
  q('T2-4-06', {
    sk: '4.6', p: ['Lina saves RM2 every week. How much has she saved after 9 weeks?', 'Lina menyimpan RM2 setiap minggu. Berapakah simpanannya selepas 9 minggu?'],
    a: 'RM18', o: [['RM11', 'op'], ['RM16', 'fact'], ['RM20', 'fact']],
    h: ['9 weeks of RM2: 9 × RM2.', '9 minggu RM2: 9 × RM2.'],
    w: ['9 × RM2 = RM18.', '9 × RM2 = RM18.'],
  }),

  // ---- Bab 5 · Masa dan waktu
  q('T2-5-01', {
    sk: '5.1', p: ['What time does the clock show?', 'Pukul berapakah yang ditunjukkan oleh jam?'],
    fig: { kind: 'clock', h: 4, m: 25 },
    a: '4:25', o: [['5:25', 'time'], ['4:05', 'time'], ['5:20', 'time']],
    h: ['Count the minutes in fives from 12.', 'Kira minit dalam gandaan 5 dari 12.'],
    w: ['The short hand is between 4 and 5, so the hour is 4. The long hand is on 5: 25 minutes. 4:25.', 'Jarum pendek antara 4 dan 5, jadi jam 4. Jarum panjang pada 5: 25 minit. Pukul 4:25.'],
  }),
  q('T2-5-02', {
    sk: '5.1', p: ['What time does the clock show?', 'Pukul berapakah yang ditunjukkan oleh jam?'],
    fig: { kind: 'clock', h: 9, m: 50 },
    a: '9:50', o: [['10:50', 'time'], ['9:10', 'time'], ['10:45', 'time']],
    h: ['The hour hand has not reached 10 yet.', 'Jarum jam belum sampai ke 10.'],
    w: ['Short hand almost at 10 but not there: still 9. Long hand on 10: 50 minutes. 9:50.', 'Jarum pendek hampir ke 10 tetapi belum sampai: masih 9. Jarum panjang pada 10: 50 minit. Pukul 9:50.'],
  }),
  q('T2-5-03', {
    sk: '5.2', p: ['1 hour = ? minutes', '1 jam = ? minit'],
    a: '60', o: [['100', 'unit'], ['24', 'unit'], ['30', 'unit']],
    h: ['The long hand goes once round the clock in 1 hour.', 'Jarum panjang berpusing sekali dalam 1 jam.'],
    w: ['Once round is 60 minutes, so 1 hour = 60 minutes.', 'Sekali pusingan ialah 60 minit, jadi 1 jam = 60 minit.'],
  }),
  q('T2-5-04', {
    sk: '5.2', p: ['2 days = ? hours', '2 hari = ? jam'],
    a: '48', o: [['24', 'op'], ['14', 'unit'], ['120', 'unit']],
    h: ['1 day has 24 hours.', '1 hari ada 24 jam.'],
    w: ['24 + 24 = 48 hours.', '24 + 24 = 48 jam.'],
  }),
  q('T2-5-05', {
    sk: '5.3', p: ['A cartoon starts at 2 o’clock and ends at 4 o’clock. How long is it?', 'Kartun bermula pukul 2 dan tamat pukul 4. Berapa lamakah kartun itu?'],
    fig: { kind: 'clock', clocks: [{ h: 2, m: 0, label: L('Start', 'Mula') }, { h: 4, m: 0, label: L('End', 'Tamat') }], arrow: true },
    a: ['2 hours', '2 jam'], o: [[['6 hours', '6 jam'], 'op'], [['4 hours', '4 jam'], 'read'], [['1 hour', '1 jam'], 'dur']],
    h: ['Count the hours from 2 to 4.', 'Kira jam dari 2 hingga 4.'],
    w: ['2 → 3 → 4 is 2 hours.', '2 → 3 → 4 ialah 2 jam.'],
  }),
  q('T2-5-06', {
    sk: '5.2', p: ['How many days are there in 1 week?', 'Berapakah bilangan hari dalam 1 minggu?'],
    a: '7', o: [['5', 'read'], ['12', 'unit'], ['30', 'unit']],
    h: ['Monday to Sunday.', 'Isnin hingga Ahad.'],
    w: ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday: 7 days.', 'Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu, Ahad: 7 hari.'],
  }),

  // ---- Bab 6 · Ukuran dan sukatan
  q('T2-6-01', {
    sk: '6.1', p: ['How long is the pencil?', 'Berapakah panjang pensel itu?'],
    fig: { kind: 'ruler', cm: 10, from: 0, to: 7, mm: false },
    a: '7 cm', o: [['8 cm', 'scale'], ['6 cm', 'scale'], ['70 cm', 'unit']],
    h: ['The pencil starts at 0. Where does it end?', 'Pensel bermula di 0. Di manakah ia berakhir?'],
    w: ['From 0 to 7 on the ruler: 7 cm.', 'Dari 0 hingga 7 pada pembaris: 7 cm.'],
  }),
  q('T2-6-02', {
    sk: '6.2', p: ['What is the mass of the durian?', 'Berapakah jisim durian itu?'],
    fig: { kind: 'dial', max: 5, step: 1, minor: 2, value: 3, unit: 'kg', item: 'durian' },
    a: '3 kg', o: [['4 kg', 'scale'], ['2 kg', 'scale'], ['300 g', 'unit']],
    h: ['Read the number the red needle points to.', 'Baca nombor yang ditunjuk oleh jarum merah.'],
    w: ['The needle points at 3, and the unit is kg: 3 kg.', 'Jarum menunjuk 3, dan unitnya kg: 3 kg.'],
  }),
  q('T2-6-03', {
    sk: '6.3', p: ['How much water is in the measuring cylinder?', 'Berapakah isi padu air dalam silinder penyukat?'],
    fig: { kind: 'beaker', max: 1000, step: 200, minor: 2, value: 600, unit: 'mℓ' },
    a: '600 mℓ', o: [['500 mℓ', 'scale'], ['700 mℓ', 'scale'], ['6 mℓ', 'unit']],
    h: ['Each small line is 100 mℓ.', 'Setiap garis kecil ialah 100 mℓ.'],
    w: ['The water reaches the 600 line: 600 mℓ.', 'Air sampai ke garis 600: 600 mℓ.'],
  }),
  q('T2-6-04', {
    sk: '6.1', p: ['1 m = ? cm', '1 m = ? cm'],
    a: '100', o: [['10', 'unit'], ['1000', 'unit'], ['60', 'unit']],
    h: ['A metre ruler has 100 centimetre marks.', 'Pembaris satu meter ada 100 tanda sentimeter.'],
    w: ['1 m = 100 cm.', '1 m = 100 cm.'],
  }),
  q('T2-6-05', {
    sk: '6.2', p: ['2 kg = ? g', '2 kg = ? g'],
    a: '2000', o: [['200', 'unit'], ['20', 'unit'], ['2100', 'unit']],
    h: ['1 kg = 1000 g.', '1 kg = 1000 g.'],
    w: ['2 × 1000 g = 2000 g.', '2 × 1000 g = 2000 g.'],
  }),
  q('T2-6-06', {
    sk: '6.4', p: ['A ribbon is 85 cm long. Siti cuts off 38 cm. How long is the ribbon now?', 'Seutas reben panjangnya 85 cm. Siti memotong 38 cm. Berapakah panjang reben sekarang?'],
    a: '47 cm', o: [['53 cm', 'regroup'], ['123 cm', 'op'], ['57 cm', 'regroup']],
    h: ['Cut off means subtract.', 'Memotong bermaksud tolak.'],
    w: ['85 − 38 = 47 cm.', '85 − 38 = 47 cm.'],
  }),

  // ---- Bab 7 · Ruang
  q('T2-7-01', {
    sk: '7.1', p: ['What is this shape called?', 'Apakah nama bentuk ini?'],
    fig: { kind: 'solid', shapes: [{ type: 'cuboid', dims: [3.4, 1.7, 1.5], color: 3 }], swing: 0.4 },
    a: ['Cuboid', 'Kuboid'], o: [[['Cube', 'Kubus'], 'shape'], [['Cylinder', 'Silinder'], 'shape'], [['Prism', 'Prisma'], 'shape']],
    h: ['Are all the faces squares?', 'Adakah semua muka segi empat sama?'],
    w: ['It has 6 rectangular faces, not all squares: a cuboid.', 'Ia ada 6 muka segi empat tepat, tidak semua segi empat sama: kuboid.'],
  }),
  q('T2-7-02', {
    sk: '7.1', p: ['Which net folds up into a cube?', 'Bentangan manakah boleh dilipat menjadi kubus?'],
    fig: { kind: 'geo', names: false, margin: 1.0, ...cubeNets, texts: [{ at: [2.1, -0.9], s: 'A', upright: true }, { at: [7.0, -0.9], s: 'B', upright: true }, { at: [11.7, -0.9], s: 'C', upright: true }] },
    all: ['A', 'B', 'C'], a: 'A', mis: { B: 'shape', C: 'shape' },
    h: ['Imagine folding the squares up around the middle square.', 'Bayangkan melipat petak di sekeliling petak tengah.'],
    w: ['A folds into a box with no gaps or overlaps. B and C leave a face missing and overlap another.', 'A boleh dilipat menjadi kotak tanpa ruang atau bertindih. B dan C ada muka yang tiada dan bertindih.'],
  }),
  q('T2-7-03', {
    sk: '7.1', p: ['How many faces does a cube have?', 'Berapakah bilangan muka sebuah kubus?'],
    fig: { kind: 'solid', shapes: [{ type: 'cube', color: 0 }], swing: 0.4 },
    a: '6', o: [['3', 'shape'], ['8', 'shape'], ['12', 'shape']],
    h: ['Think of a dice: top, bottom, front, back, left, right.', 'Fikirkan dadu: atas, bawah, depan, belakang, kiri, kanan.'],
    w: ['A cube has 6 square faces (8 corners and 12 edges).', 'Kubus ada 6 muka segi empat sama (8 bucu dan 12 tepi).'],
  }),
  q('T2-7-04', {
    sk: '7.2', p: ['How many sides does a hexagon have?', 'Berapakah bilangan sisi bagi sebuah heksagon?'],
    a: '6', o: [['5', 'shape'], ['8', 'shape'], ['4', 'shape']],
    h: ['“Hexa” means six.', '“Heksa” bermaksud enam.'],
    w: ['A hexagon has 6 sides and 6 corners, like a honeycomb cell.', 'Heksagon ada 6 sisi dan 6 bucu, seperti petak sarang lebah.'],
  }),
  q('T2-7-05', {
    sk: '7.1', p: ['This net folds into a 3D shape. Which one?', 'Bentangan ini dilipat menjadi satu bentuk 3D. Bentuk apakah itu?'],
    fig: { kind: 'geo', names: false, margin: 1.0, P: { a: [0, 0], b: [6.28, 0], c: [6.28, 3], d: [0, 3] }, polys: [{ v: 'abcd', tile: true, color: 1 }], circles: [{ c: [3.14, 4.05], r: 1.0, fill: true, color: 3 }, { c: [3.14, -1.05], r: 1.0, fill: true, color: 3 }] },
    a: ['Cylinder', 'Silinder'], o: [[['Cone', 'Kon'], 'shape'], [['Cuboid', 'Kuboid'], 'shape'], [['Sphere', 'Sfera'], 'shape']],
    h: ['Roll the rectangle into a tube. What closes the ends?', 'Gulung segi empat tepat menjadi tiub. Apa yang menutup hujungnya?'],
    w: ['A rectangle rolled into a tube with two circles for the ends is a cylinder.', 'Segi empat tepat digulung menjadi tiub dengan dua bulatan sebagai penutup ialah silinder.'],
  }),

  // ---- Bab 8 · Pengurusan data
  q('T2-8-01', {
    sk: '8.2', p: ['The bar chart shows the books four friends read. Who read the most books?', 'Carta palang menunjukkan bilangan buku yang dibaca oleh empat sahabat. Siapakah membaca paling banyak?'],
    fig: books, a: 'Ben', o: [['Devi', 'data'], ['Aina', 'data'], ['Chong', 'data']],
    h: ['Find the tallest bar.', 'Cari palang yang paling tinggi.'],
    w: ['Ben’s bar is the tallest: 9 books.', 'Palang Ben paling tinggi: 9 buah buku.'],
  }),
  q('T2-8-02', {
    sk: '8.2', p: ['How many books did Chong and Devi read altogether?', 'Berapakah jumlah buku yang dibaca oleh Chong dan Devi?'],
    fig: books, a: '11', o: [['3', 'op'], ['10', 'data'], ['12', 'data']],
    h: ['Read each bar against the numbers on the side.', 'Baca setiap palang berpandukan nombor di tepi.'],
    w: ['Chong 4 + Devi 7 = 11.', 'Chong 4 + Devi 7 = 11.'],
  }),
  q('T2-8-03', {
    sk: '8.3', p: ['How many more books did Ben read than Aina?', 'Berapa buah buku lebih banyak dibaca oleh Ben berbanding Aina?'],
    fig: books, a: '3', o: [['15', 'op'], ['9', 'read'], ['2', 'data']],
    h: ['“How many more” means find the difference.', '“Berapa lebih” bermaksud cari beza.'],
    w: ['9 − 6 = 3.', '9 − 6 = 3.'],
  }),
  q('T2-8-04', {
    sk: '8.1', p: ['Mr Tan wants to know how pupils travel to school. What should he do first?', 'Cikgu Tan ingin tahu cara murid pergi ke sekolah. Apakah yang perlu dilakukan dahulu?'],
    a: ['Ask each pupil and record the answers', 'Tanya setiap murid dan rekod jawapan'], o: [[['Draw the bar chart first', 'Lukis carta palang dahulu'], 'read'], [['Count the cars outside', 'Kira kereta di luar'], 'read'], [['Guess the most common way', 'Teka cara yang paling biasa'], 'read']],
    h: ['A chart needs data. Where does data come from?', 'Carta memerlukan data. Dari mana data diperoleh?'],
    w: ['Collect the data first; then sort it and draw the chart.', 'Kumpul data dahulu; kemudian isih dan lukis carta.'],
  }),
  q('T2-8-05', {
    sk: '8.2', p: ['How many books did the four friends read in total?', 'Berapakah jumlah buku yang dibaca oleh empat sahabat itu?'],
    fig: books, a: '26', o: [['25', 'data'], ['9', 'read'], ['4', 'read']],
    h: ['Read all four bars and add.', 'Baca keempat-empat palang dan tambah.'],
    w: ['6 + 9 + 4 + 7 = 26.', '6 + 9 + 4 + 7 = 26.'],
  }),
  ...KBAT,
]

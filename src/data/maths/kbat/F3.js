import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tingkatan 3 · KBAT */
export default [
  q('F3-2-K1', {
    sk: '2.2',
    ctx: [
      ['A scientist puts 3 × 10⁴ bacteria into a dish at 8:00 a.m.', 'Seorang saintis memasukkan 3 × 10⁴ bakteria ke dalam sebuah piring pada pukul 8:00 pagi.'],
      ['The number of bacteria doubles every 20 minutes.', 'Bilangan bakteria itu berganda setiap 20 minit.'],
      ['She counts them again at 10:00 a.m.', 'Dia mengira bakteria itu semula pada pukul 10:00 pagi.'],
    ],
    p: ['How many bacteria are there at 10:00 a.m.? Give your answer in standard form.', 'Berapakah bilangan bakteria pada pukul 10:00 pagi? Beri jawapan dalam bentuk piawai.'],
    a: '1.92 × 10⁶', o: [['1.2 × 10⁵', 'read', 2], ['3.6 × 10⁵', 'index', null], ['1.92 × 10⁵', 'sf', null]],
    h: [['How many 20-minute periods are there from 8:00 a.m. to 10:00 a.m.?', 'Berapakah tempoh 20 minit dari pukul 8:00 pagi hingga 10:00 pagi?'], ['Doubling 6 times means multiplying by 2⁶, not by 2 × 6.', 'Berganda 6 kali bermaksud didarab dengan 2⁶, bukan 2 × 6.']],
    w: [
      ['From 8:00 a.m. to 10:00 a.m. is 120 minutes, which is 120 ÷ 20 = 6 doublings.', 'Dari 8:00 pagi hingga 10:00 pagi ialah 120 minit, iaitu 120 ÷ 20 = 6 kali berganda.'],
      ['Number: 3 × 10⁴ × 2⁶ = 3 × 10⁴ × 64 = 192 × 10⁴.', 'Bilangan: 3 × 10⁴ × 2⁶ = 3 × 10⁴ × 64 = 192 × 10⁴.'],
      ['In standard form: 192 × 10⁴ = 1.92 × 10⁶.', 'Dalam bentuk piawai: 192 × 10⁴ = 1.92 × 10⁶.'],
    ],
  }),
  q('F3-3-K1', {
    sk: '3.2',
    ctx: [
      ['Encik Faiz’s credit card statement is shown.', 'Penyata kad kredit Encik Faiz ditunjukkan.'],
      ['He pays only the minimum payment by the due date.', 'Dia membayar bayaran minimum sahaja sebelum tarikh akhir.'],
      ['The bank charges 1.5% interest on the amount still unpaid.', 'Bank mengenakan faedah 1.5% ke atas jumlah yang belum dibayar.'],
      ['He makes no new purchases with the card.', 'Dia tidak membuat pembelian baharu dengan kad itu.'],
    ],
    p: ['What is the balance on his next statement?', 'Berapakah baki pada penyata seterusnya?'],
    fig: {
      kind: 'card', level: 'secondary', cards: [{
        title: L('Credit card statement', 'Penyata kad kredit'), color: 1, size: 0.42,
        rows: [[L('Balance', 'Baki'), 'RM3 200.00'], [L('Minimum payment', 'Bayaran minimum'), L('5% of the balance', '5% daripada baki')], [L('Interest', 'Faedah'), L('1.5% of the unpaid amount', '1.5% daripada jumlah belum bayar')], [L('Due date', 'Tarikh akhir'), L('15 May', '15 Mei')]],
        hl: [0],
      }],
    },
    a: 'RM3 085.60', o: [['RM3 088.00', 'interest', 3], ['RM3 040.00', 'step', 3], ['RM3 248.00', 'read', 2]],
    h: [['Work out the minimum payment first.', 'Kira bayaran minimum dahulu.'], ['The interest is on what is still unpaid, not on the whole balance.', 'Faedah dikenakan ke atas jumlah yang belum dibayar, bukan ke atas seluruh baki.']],
    w: [
      ['Minimum payment: 5% × RM3 200 = RM160. Unpaid: RM3 200 − RM160 = RM3 040.', 'Bayaran minimum: 5% × RM3 200 = RM160. Belum dibayar: RM3 200 − RM160 = RM3 040.'],
      ['Interest: 1.5% × RM3 040 = RM45.60.', 'Faedah: 1.5% × RM3 040 = RM45.60.'],
      ['Next balance: RM3 040 + RM45.60 = RM3 085.60.', 'Baki seterusnya: RM3 040 + RM45.60 = RM3 085.60.'],
    ],
  }),
  q('F3-4-K1', {
    sk: '4.1',
    ctx: [
      ['The plan of a house is drawn to a scale of 1 : 200.', 'Pelan sebuah rumah dilukis mengikut skala 1 : 200.'],
      ['Puan Rina wants new flooring in the living room only.', 'Puan Rina ingin memasang lantai baharu di ruang tamu sahaja.'],
      ['Flooring costs RM45 per square metre.', 'Kos lantai ialah RM45 bagi setiap meter persegi.'],
    ],
    p: ['How much will the flooring cost?', 'Berapakah kos lantai itu?'],
    fig: {
      kind: 'plan', level: 'secondary',
      areas: [
        { rect: [0, 0, 3, 2], fill: 'wood', label: L('Living room', 'Ruang tamu'), size: 0.36 },
        { rect: [3, 0, 5, 2], fill: 'tiles', label: L('Kitchen', 'Dapur'), size: 0.36 },
        { rect: [0, 2, 3, 4], fill: 'carpet', label: L('Bedroom', 'Bilik tidur'), size: 0.36 },
        { rect: [3, 2, 5, 4], fill: 'tiles', label: L('Bathroom', 'Bilik air'), size: 0.36 },
      ],
      walls: [{ pts: [[0, 0], [5, 0], [5, 4], [0, 4]], closed: true }, { pts: [[3, 0], [3, 4]], r: 0.07 }, { pts: [[0, 2], [5, 2]], r: 0.07 }],
      dims: [
        { a: [0, 0], b: [3, 0], label: '3 cm', side: -1, off: 0.35 }, { a: [3, 0], b: [5, 0], label: '2 cm', side: -1, off: 0.35 },
        { a: [0, 0], b: [0, 2], label: '2 cm', side: 1, off: 0.35 }, { a: [5, 2], b: [5, 4], label: '2 cm', side: -1, off: 0.35 },
      ],
      note: { title: L('Plan', 'Pelan'), rows: [[L('Scale', 'Skala'), '1 : 200']], color: 0 },
    },
    a: 'RM1 080', o: [['RM720', 'pick', 2], ['RM270', 'scale', 1], ['RM5.40', 'area', null]],
    h: [['Change each length on the plan to real metres using the scale.', 'Tukar setiap panjang pada pelan kepada meter sebenar menggunakan skala.'], ['Find the real area of the living room, then multiply by RM45.', 'Cari luas sebenar ruang tamu, kemudian darab dengan RM45.']],
    w: [
      ['On the plan the living room is 3 cm by 2 cm. Real size: 3 × 200 = 600 cm = 6 m and 2 × 200 = 400 cm = 4 m.', 'Pada pelan, ruang tamu berukuran 3 cm kali 2 cm. Ukuran sebenar: 3 × 200 = 600 cm = 6 m dan 2 × 200 = 400 cm = 4 m.'],
      ['Real area: 6 m × 4 m = 24 m².', 'Luas sebenar: 6 m × 4 m = 24 m².'],
      ['Cost: 24 × RM45 = RM1 080.', 'Kos: 24 × RM45 = RM1 080.'],
    ],
  }),
  q('F3-5-K1', {
    sk: '5.1',
    ctx: [
      ['The school hall stage is 90 cm higher than the floor.', 'Pentas dewan sekolah 90 cm lebih tinggi daripada lantai.'],
      ['A ramp is built from the floor up to the stage for wheelchair users.', 'Sebuah tanjakan dibina dari lantai ke pentas untuk pengguna kerusi roda.'],
      ['The ramp must not make an angle of more than 6° with the floor.', 'Tanjakan itu tidak boleh membentuk sudut lebih daripada 6° dengan lantai.'],
    ],
    p: ['What is the shortest horizontal distance, in metres, that the ramp can cover along the floor?', 'Berapakah jarak mengufuk terpendek, dalam meter, yang boleh diliputi oleh tanjakan itu di sepanjang lantai?'],
    fig: {
      kind: 'geo', names: false, P: { A: [0, 0], B: [8, 0], C: [8, 1.6] },
      polys: [{ v: 'ABC', color: 1 }],
      sides: [{ v: 'BC', label: '90 cm' }, { v: 'AB', label: L('horizontal distance', 'jarak mengufuk') }],
      angles: [{ v: 'ABC', right: true }, { v: 'BAC', label: '6°', r: 1.6 }],
      texts: [{ at: [2.2, 1.5], s: L('Not drawn to scale', 'Tidak dilukis mengikut skala'), size: 0.34 }],
    },
    a: '8.56 m', o: [['8.61 m', 'trig', 'q'], ['0.09 m', 'inv', null], ['856.29 m', 'unit', 1]],
    h: [['The height is opposite the 6° angle, and the horizontal distance is next to it.', 'Tinggi ialah sisi bertentangan dengan sudut 6°, dan jarak mengufuk ialah sisi bersebelahan.'], ['Change 90 cm to metres first.', 'Tukar 90 cm kepada meter dahulu.']],
    w: [
      ['90 cm = 0.9 m. tan 6° = {opposite}/{adjacent} = {0.9}/{d}.', '90 cm = 0.9 m. tan 6° = {bertentangan}/{bersebelahan} = {0.9}/{d}.'],
      ['d = {0.9}/{tan 6°} = {0.9}/{0.1051}.', 'd = {0.9}/{tan 6°} = {0.9}/{0.1051}.'],
      ['d = 8.56 m.', 'd = 8.56 m.'],
    ],
  }),
  q('F3-7-K1', {
    sk: '7.2',
    ctx: [
      ['Aisyah builds a solid from identical cubes, as shown.', 'Aisyah membina sebuah pepejal daripada kubus yang serupa, seperti yang ditunjukkan.'],
      ['Some cubes are hidden behind the others, but every stack stands on the table with no gaps.', 'Sesetengah kubus tersembunyi di belakang kubus lain, tetapi setiap timbunan berdiri di atas meja tanpa ruang kosong.'],
      ['She wants to add more cubes to make a solid cube that measures 3 cubes on every side.', 'Dia ingin menambah kubus untuk membentuk sebuah kubus pejal yang berukuran 3 kubus pada setiap sisi.'],
    ],
    p: ['How many more cubes does she need?', 'Berapa banyak lagi kubus yang diperlukannya?'],
    fig: { kind: 'cubes', grid: [[3, 2, 1], [2, 2, 1], [1, 1, 0]], color: 1 },
    a: '14', o: [['13', 'read', 'q'], ['15', 'count', 2], ['27', 'step', 1]],
    h: [['Count the cubes stack by stack, including the hidden ones.', 'Kira kubus timbunan demi timbunan, termasuk yang tersembunyi.'], ['A 3 × 3 × 3 cube has 27 small cubes.', 'Kubus 3 × 3 × 3 mempunyai 27 kubus kecil.']],
    w: [
      ['Stacks: 3 + 2 + 1 + 2 + 2 + 1 + 1 + 1 + 0 = 13 cubes.', 'Timbunan: 3 + 2 + 1 + 2 + 2 + 1 + 1 + 1 + 0 = 13 kubus.'],
      ['A 3 × 3 × 3 cube needs 27 cubes.', 'Kubus 3 × 3 × 3 memerlukan 27 kubus.'],
      ['She needs 27 − 13 = 14 more cubes.', 'Dia memerlukan 27 − 13 = 14 lagi kubus.'],
    ],
  }),
]

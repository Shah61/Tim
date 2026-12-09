import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 4 · KBAT */
export default [
  q('T4-3-K1', {
    sk: '3.7',
    ctx: [
      ['Aina saves RM15 every week for 8 weeks.', 'Aina menyimpan RM15 setiap minggu selama 8 minggu.'],
      ['She uses her savings to buy a helmet and a lamp for her bicycle.', 'Dia menggunakan simpanannya untuk membeli topi keledar dan lampu untuk basikalnya.'],
      ['The shop gives RM10 off when you spend more than RM80.', 'Kedai itu memberi potongan RM10 jika anda berbelanja lebih daripada RM80.'],
    ],
    p: ['How much of her savings does Aina have left?', 'Berapakah baki simpanan Aina?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#6C63D9',
      items: [
        { obj: 'helmet', n: 2, s: 0.95, name: L('Helmet', 'Topi keledar'), tag: 'RM65.00' },
        { obj: 'lamp', n: 3, s: 0.8, name: L('Lamp', 'Lampu'), tag: 'RM24.90' },
        { obj: 'bell', n: 4, s: 0.7, name: L('Bell', 'Loceng'), tag: 'RM12.50' },
      ],
      sign: { title: L('SPECIAL OFFER', 'TAWARAN ISTIMEWA'), lines: [L('Spend more than RM80, get RM10 off', 'Belanja lebih RM80, dapat potongan RM10')], color: 1 },
    },
    a: 'RM40.10', o: [['RM30.10', 'cond', 3], ['RM79.90', 'read', 'q'], ['RM42.50', 'pick', 2]],
    h: [['First work out how much Aina saved.', 'Mula-mula kira jumlah simpanan Aina.'], ['Check whether the helmet and the lamp together come to more than RM80.', 'Semak sama ada harga topi keledar dan lampu melebihi RM80.']],
    w: [
      ['Savings: 8 × RM15 = RM120.', 'Simpanan: 8 × RM15 = RM120.'],
      ['Helmet + lamp = RM65.00 + RM24.90 = RM89.90. That is more than RM80, so she pays RM89.90 − RM10 = RM79.90.', 'Topi keledar + lampu = RM65.00 + RM24.90 = RM89.90. Jumlah ini melebihi RM80, jadi dia membayar RM89.90 − RM10 = RM79.90.'],
      ['Left: RM120 − RM79.90 = RM40.10.', 'Baki: RM120 − RM79.90 = RM40.10.'],
    ],
  }),
  q('T4-4-K1', {
    sk: '4.6',
    ctx: [
      ['Farah is taking the morning ETS train from KL Sentral to Ipoh on Friday.', 'Farah akan menaiki kereta api ETS waktu pagi dari KL Sentral ke Ipoh pada hari Jumaat.'],
      ['The timetable shows the usual times from Monday to Thursday.', 'Jadual menunjukkan waktu biasa dari hari Isnin hingga Khamis.'],
      ['On Fridays, every train leaves 25 minutes later, but the journey takes the same time.', 'Pada hari Jumaat, setiap kereta api bertolak 25 minit lebih lewat, tetapi tempoh perjalanannya sama.'],
    ],
    p: ['At what time does Farah arrive in Ipoh? Give your answer in the 12-hour system.', 'Pukul berapakah Farah tiba di Ipoh? Beri jawapan dalam sistem 12 jam.'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('ETS: KL Sentral – Ipoh (Mon – Thu)', 'ETS: KL Sentral – Ipoh (Isnin – Khamis)'), color: 1, size: 0.44,
        head: [L('Train', 'Kereta api'), L('Departs', 'Bertolak'), L('Arrives', 'Tiba')],
        rows: [[L('Morning', 'Pagi'), '0815', '1042'], [L('Afternoon', 'Petang'), '1330', '1557']],
      }],
    },
    a: ['11:07 a.m.', '11:07 pagi'], o: [[['10:42 a.m.', '10:42 pagi'], 'cond', 3], [['11:07 p.m.', '11:07 malam'], 'time', 'q'], [['2 hours 27 minutes', '2 jam 27 minit'], 'read', 'q']],
    h: [['How long does the morning train take from 0815 to 1042?', 'Berapa lamakah perjalanan kereta api pagi dari 0815 hingga 1042?'], ['On Friday it leaves 25 minutes later, so it also arrives 25 minutes later.', 'Pada hari Jumaat ia bertolak 25 minit lewat, jadi ia juga tiba 25 minit lewat.']],
    w: [
      ['The usual journey from 0815 to 1042 takes 2 hours 27 minutes.', 'Perjalanan biasa dari 0815 hingga 1042 mengambil masa 2 jam 27 minit.'],
      ['On Friday it leaves at 0840 and arrives 25 minutes later than usual: 1042 + 25 minutes = 1107.', 'Pada hari Jumaat ia bertolak pada 0840 dan tiba 25 minit lewat daripada biasa: 1042 + 25 minit = 1107.'],
      ['1107 in the 12-hour system is 11:07 a.m.', '1107 dalam sistem 12 jam ialah 11:07 pagi.'],
    ],
  }),
  q('T4-5-K1', {
    sk: '5.4',
    ctx: [
      ['A water tank holds 24 ℓ when it is full.', 'Sebuah tangki air memuatkan 24 ℓ apabila penuh.'],
      ['Right now the tank is only {3}/{4} full.', 'Sekarang tangki itu hanya {3}/{4} penuh.'],
      ['Rina fills 500 mℓ bottles from the tank until the tank is empty.', 'Rina mengisi botol 500 mℓ daripada tangki itu sehingga tangki itu kosong.'],
    ],
    p: ['How many bottles can Rina fill?', 'Berapakah bilangan botol yang dapat diisi oleh Rina?'],
    fig: {
      kind: 'tank', level: 'primary',
      items: [
        { type: 'cuboid', size: [4.4, 3.0, 3.2], fill: 0.75, labels: { top: L('Full: 24 ℓ', 'Penuh: 24 ℓ') } },
        { type: 'bottle', size: [0.4, 1.45], n: 3, fill: 0.9, name: L('500 mℓ each', '500 mℓ setiap botol') },
      ],
    },
    a: '36', o: [['48', 'cond', 2], ['12', 'compl', 2], ['360', 'unit', 3]],
    h: [['How many litres of water are in the tank now?', 'Berapa liter air di dalam tangki sekarang?'], ['Change litres to millilitres before you divide.', 'Tukar liter kepada mililiter sebelum membahagi.']],
    w: [
      ['Water in the tank: {3}/{4} × 24 ℓ = 18 ℓ.', 'Air di dalam tangki: {3}/{4} × 24 ℓ = 18 ℓ.'],
      ['18 ℓ = 18 000 mℓ.', '18 ℓ = 18 000 mℓ.'],
      ['Bottles: 18 000 ÷ 500 = 36.', 'Botol: 18 000 ÷ 500 = 36.'],
    ],
  }),
  q('T4-6-K1', {
    sk: '6.5',
    ctx: [
      ['The plan shows a classroom that is 8 m long and 6 m wide.', 'Pelan menunjukkan sebuah bilik darjah yang panjangnya 8 m dan lebarnya 6 m.'],
      ['A cupboard, 2 m by 1 m, stands in one corner and will not be moved.', 'Sebuah almari berukuran 2 m kali 1 m terletak di satu sudut dan tidak akan dialihkan.'],
      ['The rest of the floor will be covered with carpet.', 'Bahagian lantai yang lain akan ditutup dengan permaidani.'],
      ['Carpet costs RM15 per square metre.', 'Harga permaidani ialah RM15 bagi setiap meter persegi.'],
    ],
    p: ['How much will the carpet cost?', 'Berapakah kos permaidani itu?'],
    fig: {
      kind: 'plan', level: 'primary',
      areas: [{ rect: [0, 0, 8, 6], fill: 'floor', tile: 1 }, { rect: [0, 5, 2, 6], fill: 'cupboard', label: L('Cupboard', 'Almari'), h: 0.45, size: 0.34 }],
      walls: [{ pts: [[0, 0], [8, 0], [8, 6], [0, 6]], closed: true }],
      dims: [
        { a: [0, 0], b: [8, 0], label: '8 m', side: -1 }, { a: [8, 0], b: [8, 6], label: '6 m', side: -1 },
        { a: [0, 6], b: [2, 6], label: '2 m', side: 1, off: 0.5 }, { a: [0, 5], b: [0, 6], label: '1 m', side: 1, off: 0.5 },
      ],
      note: { title: L('Carpet', 'Permaidani'), rows: [['1 m²', 'RM15']], color: 2 },
    },
    a: 'RM690', o: [['RM720', 'cond', 2], ['RM420', 'perim', 4], ['RM46', 'step', 4]],
    h: [['Find the floor area, then take away the part under the cupboard.', 'Cari luas lantai, kemudian tolak bahagian di bawah almari.'], ['Multiply the carpet area by RM15.', 'Darabkan luas permaidani dengan RM15.']],
    w: [
      ['Floor area: 8 m × 6 m = 48 m².', 'Luas lantai: 8 m × 6 m = 48 m².'],
      ['Without the cupboard: 48 m² − (2 m × 1 m) = 46 m².', 'Tanpa almari: 48 m² − (2 m × 1 m) = 46 m².'],
      ['Cost: 46 × RM15 = RM690.', 'Kos: 46 × RM15 = RM690.'],
    ],
  }),
  q('T4-7-K1', {
    sk: '7.3',
    ctx: [
      ['Mak’s recipe card shows what she needs to make 12 kuih bahulu.', 'Kad resipi Mak menunjukkan bahan yang diperlukan untuk membuat 12 biji kuih bahulu.'],
      ['For a school event, she wants to make 30 kuih bahulu.', 'Untuk satu majlis sekolah, dia ingin membuat 30 biji kuih bahulu.'],
      ['She keeps every ingredient in the same proportion.', 'Dia mengekalkan setiap bahan dalam kadaran yang sama.'],
    ],
    p: ['How much sugar does she need?', 'Berapakah gula yang diperlukannya?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('Kuih bahulu (makes 12)', 'Kuih bahulu (12 biji)'), color: 3, size: 0.46,
        rows: [[L('Flour', 'Tepung'), '240 g'], [L('Sugar', 'Gula'), '150 g'], [L('Eggs', 'Telur'), '4']],
      }],
    },
    a: '375 g', o: [['600 g', 'pick', 'fig'], ['60 g', 'inv', null], ['168 g', 'prop', null]],
    h: [['How much sugar does one kuih need?', 'Berapakah gula yang diperlukan untuk sebiji kuih?']],
    w: [
      ['One kuih needs 150 g ÷ 12 = 12.5 g of sugar.', 'Sebiji kuih memerlukan 150 g ÷ 12 = 12.5 g gula.'],
      ['30 kuih need 30 × 12.5 g = 375 g of sugar.', '30 biji kuih memerlukan 30 × 12.5 g = 375 g gula.'],
    ],
  }),
]

import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tingkatan 2 · KBAT */
export default [
  q('F2-5-K1', {
    sk: '5.3',
    ctx: [
      ['A circular flower bed in a park has a diameter of 7 m.', 'Sebuah batas bunga berbentuk bulatan di sebuah taman mempunyai diameter 7 m.'],
      ['A path 1 m wide is built all the way round the flower bed.', 'Sebuah laluan selebar 1 m dibina di sekeliling batas bunga itu.'],
      ['Paving the path costs RM35 per square metre.', 'Kos menurap laluan itu ialah RM35 bagi setiap meter persegi.'],
      ['Use π = {22}/{7}.', 'Gunakan π = {22}/{7}.'],
    ],
    p: ['How much does it cost to pave the path?', 'Berapakah kos untuk menurap laluan itu?'],
    fig: {
      kind: 'plan', level: 'secondary',
      areas: [
        { rect: [-6, -6, 6, 6], fill: 'grass' },
        { circle: [0, 0, 4.5], fill: 'path' },
        { circle: [0, 0, 3.5], fill: 'flowers' },
      ],
      dims: [{ a: [-3.5, 0], b: [3.5, 0], label: '7 m', side: 1, off: 0.0 }],
      labels: [{ at: [0, -5.3], s: L('Path, 1 m wide', 'Laluan, 1 m lebar') }],
    },
    a: 'RM880', o: [['RM2 227.50', 'step', 2], ['RM1 650', 'circle', 1], ['RM412.50', 'read', 2]],
    h: [['The path is the big circle take away the flower bed.', 'Laluan ialah bulatan besar tolak batas bunga.'], ['The radius of the big circle is 3.5 m + 1 m.', 'Jejari bulatan besar ialah 3.5 m + 1 m.']],
    w: [
      ['Radius of the bed: 7 ÷ 2 = 3.5 m. Radius with the path: 3.5 + 1 = 4.5 m.', 'Jejari batas: 7 ÷ 2 = 3.5 m. Jejari bersama laluan: 3.5 + 1 = 4.5 m.'],
      ['Path area: {22}/{7} × (4.5² − 3.5²) = {22}/{7} × 8 = {176}/{7} m².', 'Luas laluan: {22}/{7} × (4.5² − 3.5²) = {22}/{7} × 8 = {176}/{7} m².'],
      ['Cost: {176}/{7} × RM35 = RM880.', 'Kos: {176}/{7} × RM35 = RM880.'],
    ],
  }),
  q('F2-6-K1', {
    sk: '6.4',
    ctx: [
      ['A cylindrical water tank has a radius of 0.7 m and a height of 1.5 m.', 'Sebuah tangki air berbentuk silinder mempunyai jejari 0.7 m dan tinggi 1.5 m.'],
      ['The tank is 80% full.', 'Tangki itu 80% penuh.'],
      ['A family uses 180 ℓ of water a day, and no more water is added.', 'Sebuah keluarga menggunakan 180 ℓ air sehari, dan tiada air ditambah lagi.'],
      ['Use π = {22}/{7} and 1 m³ = 1 000 ℓ.', 'Gunakan π = {22}/{7} dan 1 m³ = 1 000 ℓ.'],
    ],
    p: ['For how many full days can the family use the water in the tank?', 'Berapa hari penuhkah keluarga itu boleh menggunakan air di dalam tangki?'],
    fig: {
      kind: 'tank', level: 'secondary', gap: 1.6,
      items: [
        { type: 'cylinder', size: [1.4, 3.0], fill: 0.8, labels: { r: '0.7 m', h: '1.5 m' } },
        { type: 'pail', size: [0.6, 0.95], fill: 0.7, name: L('180 ℓ a day', '180 ℓ sehari') },
      ],
    },
    a: '10', o: [['12', 'cond', 2], ['11', 'whole', 'q'], ['1', 'unit', 4]],
    h: [['Volume of a cylinder = πr²h.', 'Isi padu silinder = πj²t.'], ['Only 80% of the tank has water. Change m³ to litres.', 'Hanya 80% tangki berisi air. Tukar m³ kepada liter.']],
    w: [
      ['Volume: {22}/{7} × 0.7² × 1.5 = 2.31 m³ = 2 310 ℓ.', 'Isi padu: {22}/{7} × 0.7² × 1.5 = 2.31 m³ = 2 310 ℓ.'],
      ['Water: 80% × 2 310 ℓ = 1 848 ℓ.', 'Air: 80% × 2 310 ℓ = 1 848 ℓ.'],
      ['1 848 ÷ 180 = 10.3, so the water lasts 10 full days.', '1 848 ÷ 180 = 10.3, jadi air itu cukup untuk 10 hari penuh.'],
    ],
  }),
  q('F2-9-K1', {
    sk: '9.1',
    ctx: [
      ['Puan Aida will drive from Seremban to Melaka along the highway.', 'Puan Aida akan memandu dari Seremban ke Melaka melalui lebuh raya.'],
      ['She drives at an average speed of 64 km/h.', 'Dia memandu dengan laju purata 64 km/j.'],
      ['She will stop at the R&R for 20 minutes on the way.', 'Dia akan berhenti di R&R selama 20 minit dalam perjalanan.'],
      ['She must reach Melaka by 11:00 a.m.', 'Dia mesti tiba di Melaka sebelum pukul 11:00 pagi.'],
    ],
    p: ['What is the latest time she can leave Seremban?', 'Pukul berapakah paling lewat dia boleh bertolak dari Seremban?'],
    fig: {
      kind: 'map', level: 'secondary', icon: 1.0,
      places: {
        S: { at: [0, 6.4], icon: 'town', label: 'Seremban', pos: 'n', d: 0.95 },
        M: { at: [4.6, 0], icon: 'town', label: 'Melaka', pos: 's', d: 0.95 },
        R: { at: [3.35, 3.65], icon: 'rnr', label: 'R&R', pos: 'e', d: 0.8, s: 0.8 },
      },
      roads: [
        { from: 'S', to: 'M', via: [[2.6, 3.3]], style: 'highway', label: L('Highway 96 km', 'Lebuh raya 96 km'), t: 0.25, side: 1, off: 0.5 },
        { from: 'S', to: 'M', via: [[-1.6, 3.8], [0.2, 0.9]], style: 'road', label: L('Coastal road 112 km', 'Jalan pesisir 112 km'), t: 0.5, side: -1, off: 0.45 },
      ],
    },
    a: ['9:10 a.m.', '9:10 pagi'], o: [[['9:30 a.m.', '9:30 pagi'], 'cond', 3], [['8:50 a.m.', '8:50 pagi'], 'dur', null], [['8:55 a.m.', '8:55 pagi'], 'pick', 1]],
    h: [['Driving time = distance ÷ speed. Use the highway distance.', 'Masa memandu = jarak ÷ laju. Gunakan jarak lebuh raya.'], ['Add the stop, then count back from 11:00 a.m.', 'Tambah masa berhenti, kemudian kira ke belakang dari 11:00 pagi.']],
    w: [
      ['Driving time: 96 ÷ 64 = 1.5 hours = 1 hour 30 minutes.', 'Masa memandu: 96 ÷ 64 = 1.5 jam = 1 jam 30 minit.'],
      ['With the stop: 1 hour 30 minutes + 20 minutes = 1 hour 50 minutes.', 'Dengan masa berhenti: 1 jam 30 minit + 20 minit = 1 jam 50 minit.'],
      ['Latest start: 11:00 a.m. − 1 hour 50 minutes = 9:10 a.m.', 'Paling lewat bertolak: 11:00 pagi − 1 jam 50 minit = 9:10 pagi.'],
    ],
  }),
  q('F2-12-K1', {
    sk: '12.2',
    ctx: [
      ['The dot plot shows how many books each member of a reading club read in the school holidays.', 'Plot titik menunjukkan bilangan buku yang dibaca oleh setiap ahli kelab membaca semasa cuti sekolah.'],
      ['Members who read more than the mean number of books get a badge.', 'Ahli yang membaca lebih daripada min bilangan buku akan mendapat lencana.'],
    ],
    p: ['How many members get a badge?', 'Berapakah bilangan ahli yang mendapat lencana?'],
    fig: { kind: 'dotplot', from: 1, to: 9, step: 1, data: { 1: 1, 2: 2, 3: 3, 4: 2, 5: 1, 7: 2, 9: 1 }, xlabel: L('Books read', 'Buku dibaca'), color: 1 },
    a: '4', o: [['6', 'avg', 2], ['3', 'data', 'fig'], ['8', 'read', 2]],
    h: [['Each dot is one member. Count the members and add up all the books.', 'Setiap titik ialah seorang ahli. Kira bilangan ahli dan jumlahkan semua buku.'], ['“More than the mean” does not include members exactly at the mean or below it.', '“Lebih daripada min” tidak termasuk ahli yang sama dengan min atau kurang daripadanya.']],
    w: [
      ['Members: 1 + 2 + 3 + 2 + 1 + 2 + 1 = 12. Books: 1 + 4 + 9 + 8 + 5 + 14 + 9 = 50.', 'Ahli: 1 + 2 + 3 + 2 + 1 + 2 + 1 = 12. Buku: 1 + 4 + 9 + 8 + 5 + 14 + 9 = 50.'],
      ['Mean: 50 ÷ 12 = 4.17 books.', 'Min: 50 ÷ 12 = 4.17 buah buku.'],
      ['More than 4.17 means 5, 7 or 9 books: 1 + 2 + 1 = 4 members.', 'Lebih daripada 4.17 bermaksud 5, 7 atau 9 buah buku: 1 + 2 + 1 = 4 orang ahli.'],
    ],
  }),
  q('F2-13-K1', {
    sk: '13.3',
    ctx: [
      ['A lucky-draw box has 40 cards, and 5 of them say PRIZE.', 'Sebuah kotak cabutan bertuah mengandungi 40 keping kad, dan 5 daripadanya bertulis HADIAH.'],
      ['So far, 8 cards have been drawn, and none of them was a PRIZE card.', 'Setakat ini, 8 keping kad telah dicabut, dan tiada satu pun kad HADIAH.'],
      ['Cards that are drawn are not put back into the box.', 'Kad yang dicabut tidak dimasukkan semula ke dalam kotak.'],
      ['Mei draws the next card.', 'Mei mencabut kad seterusnya.'],
    ],
    p: ['What is the probability that Mei draws a PRIZE card?', 'Apakah kebarangkalian Mei mencabut kad HADIAH?'],
    fig: {
      kind: 'stall', level: 'secondary', cloth: '#6C63D9', tagz: 1.5,
      items: [
        { obj: 'box', n: 1, s: 1.2, col: '#E0559A', name: L('Lucky draw', 'Cabutan bertuah'), tag: L('40 cards', '40 kad'), sub: L('at the start', 'pada mulanya') },
        { obj: 'card', n: 8, s: 1.0, col: '#FFFDF6', name: L('Drawn so far', 'Sudah dicabut'), tag: L('8 cards', '8 kad'), sub: L('no PRIZE', 'tiada HADIAH') },
      ],
      sign: { title: L('LUCKY DRAW', 'CABUTAN BERTUAH'), lines: [L('5 PRIZE cards inside!', '5 kad HADIAH di dalam!')], color: 4 },
    },
    a: '{5}/{32}', o: [['{1}/{8}', 'cond', 3], ['{1}/{7}', 'pick', 1], ['{27}/{32}', 'compl', 'q']],
    h: [['How many cards are left in the box now?', 'Berapa keping kad yang tinggal di dalam kotak sekarang?'], ['How many PRIZE cards are still in the box?', 'Berapa keping kad HADIAH yang masih ada di dalam kotak?']],
    w: [
      ['Cards left: 40 − 8 = 32.', 'Kad yang tinggal: 40 − 8 = 32.'],
      ['None of the 8 was a PRIZE card, so all 5 PRIZE cards are still in the box.', 'Tiada satu pun daripada 8 kad itu kad HADIAH, jadi kelima-lima kad HADIAH masih di dalam kotak.'],
      ['P(PRIZE) = {5}/{32}.', 'P(HADIAH) = {5}/{32}.'],
    ],
  }),
]

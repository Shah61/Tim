import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 3 · KBAT */
export default [
  q('T3-4-K1', {
    sk: '4.8',
    ctx: [
      ['Puan Lee needs 6 bottles of cooking oil for a kenduri.', 'Puan Lee memerlukan 6 botol minyak masak untuk sebuah kenduri.'],
      ['At Kedai Jaya, each bottle costs RM8.50.', 'Di Kedai Jaya, harga sebotol minyak masak ialah RM8.50.'],
      ['This week, the shop has a “Buy 2, free 1” offer on cooking oil.', 'Minggu ini, kedai itu ada tawaran “Beli 2, percuma 1” untuk minyak masak.'],
    ],
    p: ['How much does Puan Lee pay for the 6 bottles?', 'Berapakah yang perlu dibayar oleh Puan Lee untuk 6 botol itu?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#1D8A69',
      items: [
        { obj: 'bottle', n: 6, s: 0.72, cols: 3, tw: 3.6, col: '#FFD24A', name: L('Cooking oil', 'Minyak masak'), tag: 'RM8.50', sub: L('a bottle', 'sebotol') },
        { obj: 'bun', n: 4, s: 0.85, name: L('Bread', 'Roti'), tag: 'RM3.20', sub: L('a loaf', 'sebuku') },
        { obj: 'egg', n: 6, s: 0.6, cols: 3, name: L('Eggs', 'Telur'), tag: 'RM6.90', sub: L('10 eggs', '10 biji') },
      ],
      sign: { title: L('THIS WEEK', 'MINGGU INI'), lines: [L('Cooking oil: Buy 2, free 1', 'Minyak masak: Beli 2, percuma 1')], color: 0 },
    },
    a: 'RM34.00', o: [['RM51.00', 'cond', 3], ['RM42.50', 'count', 3], ['RM25.50', 'read', 3]],
    h: [['“Buy 2, free 1” means you pay for 2 bottles out of every 3.', '“Beli 2, percuma 1” bermaksud anda membayar 2 botol bagi setiap 3 botol.'], ['How many groups of 3 bottles are there in 6 bottles?', 'Berapakah kumpulan 3 botol dalam 6 botol?']],
    w: [
      ['For every 3 bottles, she pays for 2.', 'Bagi setiap 3 botol, dia membayar 2 botol.'],
      ['6 bottles is 2 groups of 3, so she pays for 2 × 2 = 4 bottles.', '6 botol ialah 2 kumpulan 3 botol, jadi dia membayar 2 × 2 = 4 botol.'],
      ['4 × RM8.50 = RM34.00.', '4 × RM8.50 = RM34.00.'],
    ],
  }),
  q('T3-5-K1', {
    sk: '5.9',
    ctx: [
      ['Rahim wants to take a bus from Kuala Lumpur to Ipoh.', 'Rahim ingin menaiki bas dari Kuala Lumpur ke Ipoh.'],
      ['He reaches the bus station at 9:00 a.m.', 'Dia tiba di stesen bas pada pukul 9:00 pagi.'],
      ['Every bus takes 2 hours 30 minutes to reach Ipoh.', 'Setiap bas mengambil masa 2 jam 30 minit untuk tiba di Ipoh.'],
    ],
    p: ['What is the earliest time Rahim can arrive in Ipoh?', 'Pukul berapakah paling awal Rahim boleh tiba di Ipoh?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('Bus: Kuala Lumpur – Ipoh', 'Bas: Kuala Lumpur – Ipoh'), color: 1, size: 0.44,
        head: [L('Bus', 'Bas'), L('Leaves at', 'Bertolak')],
        rows: [['A', L('8:45 a.m.', '8:45 pagi')], ['B', L('10:15 a.m.', '10:15 pagi')], ['C', L('11:30 a.m.', '11:30 pagi')], ['D', L('1:00 p.m.', '1:00 petang')]],
      }],
    },
    a: ['12:45 p.m.', '12:45 tengah hari'], o: [[['11:15 a.m.', '11:15 pagi'], 'cond', 2], [['2:00 p.m.', '2:00 petang'], 'pick', 'fig'], [['12:45 a.m.', '12:45 tengah malam'], 'time', null]],
    h: [['Which buses has Rahim already missed when he arrives at 9:00 a.m.?', 'Bas manakah yang sudah terlepas apabila Rahim tiba pada pukul 9:00 pagi?'], ['Add 2 hours 30 minutes to the time the next bus leaves.', 'Tambah 2 jam 30 minit kepada waktu bas seterusnya bertolak.']],
    w: [
      ['Rahim arrives at 9:00 a.m., so he misses the 8:45 a.m. bus.', 'Rahim tiba pada pukul 9:00 pagi, jadi dia terlepas bas 8:45 pagi.'],
      ['The next bus leaves at 10:15 a.m.', 'Bas seterusnya bertolak pada pukul 10:15 pagi.'],
      ['10:15 a.m. + 2 hours 30 minutes = 12:45 p.m.', '10:15 pagi + 2 jam 30 minit = 12:45 tengah hari.'],
    ],
  }),
  q('T3-6-K1', {
    sk: '6.4',
    ctx: [
      ['Pak Ali puts 6 mangoes into a basket and weighs them.', 'Pak Ali memasukkan 6 biji mangga ke dalam sebuah bakul dan menimbangnya.'],
      ['The scale shows the mass of the basket with the mangoes in it.', 'Penimbang menunjukkan jisim bakul bersama mangga di dalamnya.'],
      ['The empty basket has a mass of 600 g.', 'Jisim bakul kosong ialah 600 g.'],
      ['All the mangoes have the same mass.', 'Semua mangga itu mempunyai jisim yang sama.'],
    ],
    p: ['What is the mass of one mango?', 'Berapakah jisim sebiji mangga?'],
    fig: { kind: 'dial', max: 5, step: 1, minor: 10, value: 2.4, unit: 'kg', item: 'basket' },
    a: '300 g', o: [['400 g', 'cond', 3], ['500 g', 'op', 3], ['1 800 g', 'step', 1]],
    h: [['Read the scale in kilograms and grams, then change it to grams.', 'Baca penimbang dalam kilogram dan gram, kemudian tukar kepada gram.'], ['The scale includes the basket. Take the basket away first.', 'Penimbang termasuk bakul. Tolak jisim bakul dahulu.']],
    w: [
      ['The scale shows 2 kg 400 g = 2 400 g.', 'Penimbang menunjukkan 2 kg 400 g = 2 400 g.'],
      ['Mangoes only: 2 400 g − 600 g = 1 800 g.', 'Mangga sahaja: 2 400 g − 600 g = 1 800 g.'],
      ['One mango: 1 800 g ÷ 6 = 300 g.', 'Sebiji mangga: 1 800 g ÷ 6 = 300 g.'],
    ],
  }),
  q('T3-8-K1', {
    sk: '8.2',
    ctx: [
      ['The grid map shows some places in Taman Ceria.', 'Peta grid menunjukkan beberapa tempat di Taman Ceria.'],
      ['Ali starts at his house at (1, 2).', 'Ali bermula di rumahnya di (1, 2).'],
      ['He walks 4 units to the right and 3 units up to buy bread.', 'Dia berjalan 4 unit ke kanan dan 3 unit ke atas untuk membeli roti.'],
      ['Then he walks 2 units down to the place where he returns a book.', 'Kemudian dia berjalan 2 unit ke bawah ke tempat dia memulangkan buku.'],
    ],
    p: ['What are the coordinates of the place where Ali returns the book?', 'Apakah koordinat tempat Ali memulangkan buku?'],
    fig: {
      kind: 'map', level: 'primary', grid: { x: [0, 7], y: [0, 6] },
      places: {
        H: { at: [1, 2], icon: 'house', label: L('Ali’s house', 'Rumah Ali'), pos: 's', s: 0.9 },
        K: { at: [5, 5], icon: 'shop', label: L('Bakery', 'Kedai roti'), pos: 'e', s: 0.9 },
        P: { at: [5, 3], icon: 'office', label: L('Library', 'Perpustakaan'), pos: 'e', s: 0.9 },
        M: { at: [3, 5], icon: 'mosque', label: L('Mosque', 'Masjid'), pos: 'w', s: 0.9 },
        S: { at: [6, 1], icon: 'school', label: L('School', 'Sekolah'), pos: 'n', s: 0.8 },
        T: { at: [2, 4], icon: 'tree' },
      },
    },
    a: '(5, 3)', o: [['(3, 5)', 'coord', null], ['(5, 5)', 'step', 4], ['(4, 3)', 'read', 2]],
    h: [['Start at (1, 2). Moving right changes the first number; moving up or down changes the second.', 'Mula di (1, 2). Bergerak ke kanan mengubah nombor pertama; bergerak ke atas atau ke bawah mengubah nombor kedua.']],
    w: [
      ['Start at (1, 2).', 'Mula di (1, 2).'],
      ['4 right and 3 up: (1 + 4, 2 + 3) = (5, 5), the bakery.', '4 ke kanan dan 3 ke atas: (1 + 4, 2 + 3) = (5, 5), iaitu kedai roti.'],
      ['2 down: (5, 5 − 2) = (5, 3), the library.', '2 ke bawah: (5, 5 − 2) = (5, 3), iaitu perpustakaan.'],
    ],
  }),
  q('T3-9-K1', {
    sk: '9.4',
    ctx: [
      ['The bar chart shows the number of durians Pak Mat sold over four days.', 'Carta palang menunjukkan bilangan durian yang dijual oleh Pak Mat dalam empat hari.'],
      ['He sells each durian for RM12.', 'Dia menjual setiap biji durian dengan harga RM12.'],
      ['On Sunday only, he lowers the price to RM10 each.', 'Pada hari Ahad sahaja, dia menurunkan harga kepada RM10 sebiji.'],
    ],
    p: ['How much money does Pak Mat get on Saturday and Sunday altogether?', 'Berapakah jumlah wang yang diperoleh Pak Mat pada hari Sabtu dan Ahad?'],
    fig: {
      kind: 'bar', level: 'primary', cats: [L('Thu', 'Kha'), L('Fri', 'Jum'), L('Sat', 'Sab'), L('Sun', 'Ahd')], values: [15, 20, 35, 30], max: 40, step: 5,
      ylabel: L('Durians sold', 'Durian dijual'), color: 2,
    },
    a: 'RM720', o: [['RM780', 'cond', 3], ['RM420', 'step', 'q'], ['RM650', 'pick', 2]],
    h: [['Read Saturday’s and Sunday’s bars.', 'Baca palang hari Sabtu dan Ahad.'], ['Saturday and Sunday have different prices.', 'Hari Sabtu dan Ahad mempunyai harga yang berbeza.']],
    w: [
      ['Saturday: 35 × RM12 = RM420.', 'Sabtu: 35 × RM12 = RM420.'],
      ['Sunday: 30 × RM10 = RM300.', 'Ahad: 30 × RM10 = RM300.'],
      ['Altogether: RM420 + RM300 = RM720.', 'Jumlah: RM420 + RM300 = RM720.'],
    ],
  }),
]

import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 6 · KBAT */
export default [
  q('T6-3-K1', {
    sk: '3.3',
    ctx: [
      ['Encik Lim buys 50 batik shirts at RM18 each.', 'Encik Lim membeli 50 helai baju batik dengan harga RM18 sehelai.'],
      ['He sells 40 of them at RM30 each.', 'Dia menjual 40 helai daripadanya dengan harga RM30 sehelai.'],
      ['He sells the rest at a 25% discount on the RM30 price.', 'Dia menjual baki baju itu dengan diskaun 25% daripada harga RM30.'],
    ],
    p: ['How much profit does Encik Lim make?', 'Berapakah keuntungan Encik Lim?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#FFB938',
      items: [
        { obj: 'shirt', n: 5, stack: true, s: 1.2, col: '#2F86E0', tw: 3.4, name: L('Batik shirt', 'Baju batik'), tag: 'RM30' },
        { obj: 'shirt', n: 3, stack: true, s: 1.2, col: '#E0559A', tw: 3.4, name: L('Last 10 shirts', '10 helai terakhir'), tag: L('25% off', 'Diskaun 25%'), tagc: '#FFE0D6' },
      ],
      sign: { title: 'BATIK LIM', lines: [L('Last 10 shirts: 25% off', '10 helai terakhir: diskaun 25%')], color: 4 },
    },
    a: 'RM525', o: [['RM600', 'cond', 3], ['RM1 425', 'read', 'q'], ['RM375', 'pct', 3]],
    h: [['Profit = total sales − total cost.', 'Untung = jumlah jualan − jumlah kos.'], ['How many shirts are sold at the discount, and what is the discounted price?', 'Berapa helai baju dijual dengan diskaun, dan berapakah harga selepas diskaun?']],
    w: [
      ['Cost: 50 × RM18 = RM900.', 'Kos: 50 × RM18 = RM900.'],
      ['Sales: 40 × RM30 = RM1 200, and the other 10 sell at RM30 − 25% × RM30 = RM22.50, giving 10 × RM22.50 = RM225.', 'Jualan: 40 × RM30 = RM1 200, dan 10 helai lagi dijual pada RM30 − 25% × RM30 = RM22.50, iaitu 10 × RM22.50 = RM225.'],
      ['Profit: RM1 200 + RM225 − RM900 = RM525.', 'Untung: RM1 200 + RM225 − RM900 = RM525.'],
    ],
  }),
  q('T6-4-K1', {
    sk: '4.2',
    ctx: [
      ['A flight leaves KLIA at 23:45 Malaysian time on 3 March.', 'Sebuah penerbangan berlepas dari KLIA pada pukul 23:45 waktu Malaysia pada 3 Mac.'],
      ['The flight to London takes 13 hours 30 minutes.', 'Penerbangan ke London mengambil masa 13 jam 30 minit.'],
      ['In March, London time is 8 hours behind Malaysian time.', 'Pada bulan Mac, waktu London ialah 8 jam di belakang waktu Malaysia.'],
    ],
    p: ['What is the local time and date in London when the plane lands?', 'Apakah waktu dan tarikh tempatan di London apabila kapal terbang itu mendarat?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('Boarding pass · Flight 88', 'Pas masuk · Penerbangan 88'), color: 1, size: 0.42, align: ['l', 'l'],
        rows: [[L('From', 'Dari'), 'KLIA, Kuala Lumpur'], [L('To', 'Ke'), 'London'], [L('Departs', 'Berlepas'), L('23:45, 3 March', '23:45, 3 Mac')], [L('Flight time', 'Masa penerbangan'), L('13 h 30 min', '13 j 30 min')]],
      }],
    },
    a: ['05:15, 4 March', '05:15, 4 Mac'], o: [[['13:15, 4 March', '13:15, 4 Mac'], 'cond', 3], [['21:15, 4 March', '21:15, 4 Mac'], 'sign', 3], [['05:15, 3 March', '05:15, 3 Mac'], 'dur', null]],
    h: [['Find the landing time in Malaysian time first.', 'Cari waktu mendarat mengikut waktu Malaysia dahulu.'], ['“Behind” means London’s clock shows an earlier time.', '“Di belakang” bermaksud jam di London menunjukkan waktu yang lebih awal.']],
    w: [
      ['In Malaysian time it lands at 23:45 + 13 h 30 min = 13:15 on 4 March.', 'Mengikut waktu Malaysia ia mendarat pada 23:45 + 13 j 30 min = 13:15 pada 4 Mac.'],
      ['London is 8 hours behind: 13:15 − 8 hours = 05:15.', 'London 8 jam di belakang: 13:15 − 8 jam = 05:15.'],
      ['It lands at 05:15 on 4 March, London time.', 'Ia mendarat pada 05:15, 4 Mac, waktu London.'],
    ],
  }),
  q('T6-5-K1', {
    sk: '5.1',
    ctx: [
      ['Tank A is a cuboid 80 cm long, 50 cm wide and 60 cm high.', 'Tangki A berbentuk kuboid dengan panjang 80 cm, lebar 50 cm dan tinggi 60 cm.'],
      ['Tank A is full of water.', 'Tangki A penuh dengan air.'],
      ['Water is pumped from tank A into tank B, an empty cube with sides of 60 cm, until tank B is full.', 'Air dipam dari tangki A ke dalam tangki B, iaitu sebuah kubus kosong bersisi 60 cm, sehingga tangki B penuh.'],
    ],
    p: ['How deep is the water left in tank A?', 'Berapakah kedalaman air yang tinggal di dalam tangki A?'],
    fig: {
      kind: 'tank', level: 'primary', gap: 2.6,
      items: [
        { type: 'cuboid', size: [5.2, 3.2, 3.9], fill: 1.0, name: 'A', labels: { l: '80 cm', w: '50 cm', h: '60 cm' } },
        { type: 'cuboid', size: [3.9, 3.9, 3.9], fill: 0, name: 'B', labels: { l: '60 cm' } },
      ],
      pipes: [{ pts: [[-2.2, 0, 3.9], [-2.2, 0, 4.8], [3.0, 0, 4.8], [3.0, 0, 3.7]], label: L('pump', 'pam'), at: [0.4, 0, 5.35] }],
    },
    a: '6 cm', o: [['54 cm', 'read', 'q'], ['24 ℓ', 'read', 'q'], ['8 cm', 'pick', 1]],
    h: [['Find the volume of each tank.', 'Cari isi padu setiap tangki.'], ['The water left in A sits on A’s base, which is 80 cm by 50 cm.', 'Air yang tinggal dalam A berada di atas tapak A, iaitu 80 cm kali 50 cm.']],
    w: [
      ['Tank A: 80 × 50 × 60 = 240 000 cm³. Tank B: 60 × 60 × 60 = 216 000 cm³.', 'Tangki A: 80 × 50 × 60 = 240 000 cm³. Tangki B: 60 × 60 × 60 = 216 000 cm³.'],
      ['Water left in A: 240 000 − 216 000 = 24 000 cm³.', 'Air yang tinggal dalam A: 240 000 − 216 000 = 24 000 cm³.'],
      ['Depth: 24 000 ÷ (80 × 50) = 24 000 ÷ 4 000 = 6 cm.', 'Kedalaman: 24 000 ÷ (80 × 50) = 24 000 ÷ 4 000 = 6 cm.'],
    ],
  }),
  q('T6-7-K1', {
    sk: '7.4',
    ctx: [
      ['Aina, Mei Ling and Kavin buy a present and a card for their teacher.', 'Aina, Mei Ling dan Kavin membeli hadiah dan kad untuk guru mereka.'],
      ['They share the cost of the present in the ratio 2 : 3 : 4.', 'Mereka berkongsi kos hadiah itu mengikut nisbah 2 : 3 : 4.'],
      ['Mei Ling also pays for the card by herself.', 'Mei Ling juga membayar kad itu seorang diri.'],
    ],
    p: ['How much does Mei Ling pay altogether?', 'Berapakah jumlah yang dibayar oleh Mei Ling?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#E0559A', tagz: 1.45,
      items: [
        { obj: 'box', n: 1, s: 1.15, col: '#2F86E0', name: L('Present', 'Hadiah'), tag: 'RM99' },
        { obj: 'card', n: 3, s: 1.0, col: '#FFE070', name: L('Card', 'Kad'), tag: 'RM9' },
        { obj: 'jar', n: 2, s: 0.9, name: L('Flowers', 'Bunga'), tag: 'RM15' },
      ],
    },
    a: 'RM42', o: [['RM33', 'step', 3], ['RM36', 'cond', 3], ['RM44', 'ratio', 2]],
    h: [['Mei Ling is the second name, so her share is 3 parts of 2 + 3 + 4.', 'Mei Ling ialah nama kedua, jadi bahagiannya ialah 3 daripada 2 + 3 + 4 bahagian.'], ['Only the present is shared; the card is extra.', 'Hanya hadiah yang dikongsi; kad itu tambahan.']],
    w: [
      ['The present is shared in 2 + 3 + 4 = 9 parts: RM99 ÷ 9 = RM11 a part.', 'Hadiah dikongsi kepada 2 + 3 + 4 = 9 bahagian: RM99 ÷ 9 = RM11 sebahagian.'],
      ['Mei Ling’s share is 3 parts: 3 × RM11 = RM33.', 'Bahagian Mei Ling ialah 3 bahagian: 3 × RM11 = RM33.'],
      ['With the card: RM33 + RM9 = RM42.', 'Dengan kad: RM33 + RM9 = RM42.'],
    ],
  }),
  q('T6-8-K1', {
    sk: '8.3',
    ctx: [
      ['The pie chart shows the favourite drinks of 240 pupils.', 'Carta pai menunjukkan minuman kegemaran 240 orang murid.'],
      ['On sports day, the canteen will make a chocolate drink for every pupil who chose it.', 'Pada hari sukan, kantin akan menyediakan minuman coklat untuk setiap murid yang memilihnya.'],
      ['One packet of chocolate powder makes enough for 12 pupils.', 'Sepeket serbuk coklat mencukupi untuk 12 orang murid.'],
    ],
    p: ['How many packets of chocolate powder does the canteen need?', 'Berapakah bilangan peket serbuk coklat yang diperlukan oleh kantin?'],
    fig: {
      kind: 'pie', show: 'deg', start: 90, parts: [
        { v: 180, label: L('Chocolate', 'Coklat'), color: '#8A5A2E' }, { v: 90, label: L('Tea', 'Teh'), color: '#FFB938' },
        { v: 45, label: L('Syrup', 'Sirap'), color: '#E0559A' }, { v: 45, label: L('Orange', 'Oren'), color: '#FF9F2E' },
      ],
    },
    a: '10', o: [['20', 'step', 2], ['120', 'read', 'q'], ['5', 'pick', 'fig']],
    h: [['What fraction of 360° is the chocolate part?', 'Apakah pecahan 360° bagi bahagian coklat?']],
    w: [
      ['Chocolate is 180° of 360°, which is half of the pupils: 240 ÷ 2 = 120 pupils.', 'Coklat ialah 180° daripada 360°, iaitu separuh daripada murid: 240 ÷ 2 = 120 orang murid.'],
      ['Packets: 120 ÷ 12 = 10.', 'Peket: 120 ÷ 12 = 10.'],
    ],
  }),
]

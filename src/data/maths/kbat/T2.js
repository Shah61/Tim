import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 2 · KBAT */
export default [
  q('T2-2-K1', {
    sk: '2.5',
    ctx: [
      ['Cikgu Lim has 6 boxes of crayons, with 8 crayons in each box.', 'Cikgu Lim ada 6 kotak krayon, dengan 8 batang krayon dalam setiap kotak.'],
      ['She shares all the crayons equally among 4 groups.', 'Dia membahagikan semua krayon itu sama banyak kepada 4 kumpulan.'],
      ['Each group then gives 2 crayons back to keep in the class box.', 'Setiap kumpulan kemudian memulangkan 2 batang krayon untuk disimpan di dalam kotak kelas.'],
    ],
    p: ['How many crayons does each group keep?', 'Berapakah bilangan krayon yang disimpan oleh setiap kumpulan?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#B85FD0', tagz: 1.05,
      items: [
        { obj: 'crayons', n: 6, s: 0.72, cols: 3, tw: 4.0, name: L('Crayons', 'Krayon'), tag: L('8 in a box', '8 sekotak'), tagc: '#FFFFFF' },
        { obj: 'crayons', n: 0, tw: 2.1, name: L('Group 1', 'Kumpulan 1') },
        { obj: 'crayons', n: 0, tw: 2.1, name: L('Group 2', 'Kumpulan 2') },
        { obj: 'crayons', n: 0, tw: 2.1, name: L('Group 3', 'Kumpulan 3') },
        { obj: 'crayons', n: 0, tw: 2.1, name: L('Group 4', 'Kumpulan 4') },
      ],
    },
    a: '10', o: [['12', 'step', 3], ['14', 'op', 3], ['22', 'pick', 2]],
    h: [['First find how many crayons there are altogether.', 'Mula-mula cari jumlah semua krayon.'], ['Share them among 4 groups, then take away the 2 that each group gives back.', 'Bahagikan kepada 4 kumpulan, kemudian tolak 2 batang yang dipulangkan oleh setiap kumpulan.']],
    w: [
      ['Total crayons: 6 × 8 = 48.', 'Jumlah krayon: 6 × 8 = 48.'],
      ['Each group gets 48 ÷ 4 = 12.', 'Setiap kumpulan mendapat 48 ÷ 4 = 12.'],
      ['After giving 2 back: 12 − 2 = 10.', 'Selepas memulangkan 2 batang: 12 − 2 = 10.'],
    ],
  }),
  q('T2-4-K1', {
    sk: '4.7',
    ctx: [
      ['Puan Ani buys breakfast for her family at a stall.', 'Puan Ani membeli sarapan untuk keluarganya di sebuah gerai.'],
      ['She buys 3 packets of nasi lemak and 2 cups of teh tarik.', 'Dia membeli 3 bungkus nasi lemak dan 2 cawan teh tarik.'],
      ['She pays with a RM20 note.', 'Dia membayar dengan sekeping wang kertas RM20.'],
    ],
    p: ['How much change does Puan Ani get?', 'Berapakah baki wang yang diterima oleh Puan Ani?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#F2603F',
      items: [
        { obj: 'packet', n: 4, s: 0.85, name: 'Nasi lemak', tag: 'RM2.50', sub: L('a packet', 'sebungkus') },
        { obj: 'cup', n: 3, s: 0.85, name: 'Teh tarik', tag: 'RM1.80', sub: L('a cup', 'secawan') },
        { obj: 'kuih', n: 4, s: 0.85, name: 'Kuih lapis', tag: '60 sen', sub: L('a piece', 'sepotong') },
      ],
    },
    a: 'RM8.90', o: [['RM10.70', 'read', 2], ['RM11.10', 'read', 'q'], ['RM9.90', 'regroup', null]],
    h: [['Multiply each price by how many she buys.', 'Darabkan setiap harga dengan bilangan yang dibeli.'], ['Add the two amounts, then take the total away from RM20.', 'Tambah kedua-dua jumlah, kemudian tolak jumlahnya daripada RM20.']],
    w: [
      ['3 × RM2.50 = RM7.50 and 2 × RM1.80 = RM3.60.', '3 × RM2.50 = RM7.50 dan 2 × RM1.80 = RM3.60.'],
      ['Total = RM7.50 + RM3.60 = RM11.10.', 'Jumlah = RM7.50 + RM3.60 = RM11.10.'],
      ['Change = RM20 − RM11.10 = RM8.90.', 'Baki = RM20 − RM11.10 = RM8.90.'],
    ],
  }),
  q('T2-5-K1', {
    sk: '5.3',
    ctx: [
      ['The clock shows the time Aina starts her homework.', 'Jam menunjukkan waktu Aina mula membuat kerja rumah.'],
      ['She does homework for 2 hours.', 'Dia membuat kerja rumah selama 2 jam.'],
      ['Then she helps her mother in the kitchen for 1 hour, and after that they have dinner.', 'Kemudian dia membantu ibunya di dapur selama 1 jam, dan selepas itu mereka makan malam.'],
    ],
    p: ['At what time does Aina have dinner?', 'Pukul berapakah Aina makan malam?'],
    fig: { kind: 'clock', h: 3, m: 30 },
    a: ['6:30', 'pukul 6:30'], o: [[['5:30', 'pukul 5:30'], 'step', 3], [['6:00', 'pukul 6:00'], 'time', 'fig'], [['7:30', 'pukul 7:30'], 'time', 'fig']],
    h: [['Read the clock carefully: the short hand is between two numbers.', 'Baca jam dengan teliti: jarum pendek berada di antara dua nombor.'], ['Add 2 hours, then add 1 more hour.', 'Tambah 2 jam, kemudian tambah 1 jam lagi.']],
    w: [
      ['The clock shows half past 3, which is 3:30.', 'Jam menunjukkan pukul 3 setengah, iaitu pukul 3:30.'],
      ['2 hours later it is 5:30, and 1 hour after that it is 6:30.', '2 jam kemudian pukul 5:30, dan 1 jam selepas itu pukul 6:30.'],
      ['Aina has dinner at 6:30.', 'Aina makan malam pada pukul 6:30.'],
    ],
  }),
  q('T2-6-K1', {
    sk: '6.4',
    ctx: [
      ['Mak makes 2 ℓ of orange juice in a jug.', 'Mak membuat 2 ℓ jus oren di dalam sebuah jag.'],
      ['She fills 4 glasses from the jug, with 250 mℓ in each glass.', 'Dia mengisi 4 gelas daripada jag itu, dengan 250 mℓ dalam setiap gelas.'],
      ['Then she adds 500 mℓ of cold water to the jug.', 'Kemudian dia menambah 500 mℓ air sejuk ke dalam jag itu.'],
    ],
    p: ['How much drink is in the jug now?', 'Berapakah isi padu minuman di dalam jag sekarang?'],
    fig: {
      kind: 'tank', level: 'primary', gap: 1.0,
      items: [
        { type: 'jug', size: [1.0, 2.6], fill: 0.8, liquid: '#FFA43A', name: L('Jug: 2 ℓ', 'Jag: 2 ℓ') },
        { type: 'glass', size: [0.42, 1.15], n: 4, fill: 0.82, liquid: '#FFA43A', name: L('250 mℓ each', '250 mℓ setiap gelas') },
        { type: 'bottle', size: [0.42, 1.35], fill: 0.92, liquid: '#CFEAFB', name: L('Water: 500 mℓ', 'Air: 500 mℓ') },
      ],
    },
    a: '1 500 mℓ', o: [['1 000 mℓ', 'step', 3], ['2 250 mℓ', 'read', 2], ['500 mℓ', 'op', 3]],
    h: [['Change 2 ℓ into mℓ first.', 'Tukar 2 ℓ kepada mℓ dahulu.'], ['Four glasses of 250 mℓ is 4 × 250 mℓ.', 'Empat gelas 250 mℓ ialah 4 × 250 mℓ.']],
    w: [
      ['2 ℓ = 2 000 mℓ.', '2 ℓ = 2 000 mℓ.'],
      ['The 4 glasses take 4 × 250 mℓ = 1 000 mℓ, so 2 000 − 1 000 = 1 000 mℓ is left.', '4 gelas mengambil 4 × 250 mℓ = 1 000 mℓ, jadi tinggal 2 000 − 1 000 = 1 000 mℓ.'],
      ['Add the water: 1 000 + 500 = 1 500 mℓ.', 'Tambah air: 1 000 + 500 = 1 500 mℓ.'],
    ],
  }),
  q('T2-8-K1', {
    sk: '8.3',
    ctx: [
      ['The bar chart shows the number of books four pupils read in March.', 'Carta palang menunjukkan bilangan buku yang dibaca oleh empat orang murid pada bulan Mac.'],
      ['The library gives 2 stars for every book a pupil reads.', 'Perpustakaan memberi 2 bintang bagi setiap buku yang dibaca oleh seorang murid.'],
    ],
    p: ['How many more stars did Hana get than Ali?', 'Berapa banyak lagi bintang yang diperoleh Hana berbanding Ali?'],
    fig: { kind: 'bar', level: 'primary', cats: ['Ali', 'Hana', 'Siti', 'Bala'], values: [15, 25, 30, 20], max: 35, step: 5, ylabel: L('Books', 'Buku') },
    a: '20', o: [['10', 'step', 2], ['80', 'op', 'q'], ['30', 'pick', 'fig']],
    h: [['Read Hana’s and Ali’s bars carefully against the scale.', 'Baca palang Hana dan Ali dengan teliti berdasarkan skala.'], ['Each book is worth 2 stars.', 'Setiap buku bernilai 2 bintang.']],
    w: [
      ['From the chart, Hana read 25 books and Ali read 15 books.', 'Daripada carta, Hana membaca 25 buah buku dan Ali membaca 15 buah buku.'],
      ['Hana read 25 − 15 = 10 more books.', 'Hana membaca 25 − 15 = 10 buah buku lebih.'],
      ['Each book is 2 stars, so Hana got 10 × 2 = 20 more stars.', 'Setiap buku bernilai 2 bintang, jadi Hana mendapat 10 × 2 = 20 bintang lebih.'],
    ],
  }),
]

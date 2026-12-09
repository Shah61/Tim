import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 5 · KBAT */
export default [
  q('T5-3-K1', {
    sk: '3.5',
    ctx: [
      ['Puan Siti shops at Kedai Runcit Maju and gets the bill shown.', 'Puan Siti membeli-belah di Kedai Runcit Maju dan menerima bil yang ditunjukkan.'],
      ['Members get 10% off the total if the total is more than RM100.', 'Ahli mendapat diskaun 10% daripada jumlah jika jumlahnya melebihi RM100.'],
      ['Puan Siti is a member.', 'Puan Siti ialah seorang ahli.'],
    ],
    p: ['How much does Puan Siti pay?', 'Berapakah yang dibayar oleh Puan Siti?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: 'Kedai Runcit Maju', color: 2, size: 0.42,
        head: [L('Item', 'Barang'), L('Qty', 'Kuantiti'), L('Price each', 'Harga seunit')],
        rows: [[L('Rice 10 kg', 'Beras 10 kg'), '2', 'RM32.50'], [L('Cooking oil 5 kg', 'Minyak masak 5 kg'), '1', 'RM29.90'], [L('Sugar 1 kg', 'Gula 1 kg'), '4', 'RM2.85']],
        foot: L('Members: 10% off when the total is over RM100', 'Ahli: diskaun 10% jika jumlah melebihi RM100'),
      }],
    },
    a: 'RM95.67', o: [['RM106.30', 'cond', 2], ['RM10.63', 'read', 'q'], ['RM73.80', 'pick', 'fig']],
    h: [['Multiply each price by its quantity, then add.', 'Darabkan setiap harga dengan kuantitinya, kemudian tambah.'], ['Is the total more than RM100? If so, take 10% off.', 'Adakah jumlahnya melebihi RM100? Jika ya, tolak 10%.']],
    w: [
      ['Total: 2 × RM32.50 + RM29.90 + 4 × RM2.85 = RM65.00 + RM29.90 + RM11.40 = RM106.30.', 'Jumlah: 2 × RM32.50 + RM29.90 + 4 × RM2.85 = RM65.00 + RM29.90 + RM11.40 = RM106.30.'],
      ['RM106.30 is more than RM100, so the discount is 10% × RM106.30 = RM10.63.', 'RM106.30 melebihi RM100, jadi diskaunnya ialah 10% × RM106.30 = RM10.63.'],
      ['She pays RM106.30 − RM10.63 = RM95.67.', 'Dia membayar RM106.30 − RM10.63 = RM95.67.'],
    ],
  }),
  q('T5-4-K1', {
    sk: '4.4',
    ctx: [
      ['A school camp starts on Friday, 12 July at 2:30 p.m.', 'Sebuah perkhemahan sekolah bermula pada hari Jumaat, 12 Julai pukul 2:30 petang.'],
      ['The camp lasts for 2 days and 20 hours.', 'Perkhemahan itu berlangsung selama 2 hari 20 jam.'],
    ],
    p: ['When does the camp end?', 'Bilakah perkhemahan itu tamat?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('July 2024', 'Julai 2024'), color: 0, size: 0.4, align: ['c', 'c', 'c', 'c', 'c', 'c', 'c'],
        head: [L('Mon', 'Isn'), L('Tue', 'Sel'), L('Wed', 'Rab'), L('Thu', 'Kha'), L('Fri', 'Jum'), L('Sat', 'Sab'), L('Sun', 'Ahd')],
        rows: [['1', '2', '3', '4', '5', '6', '7'], ['8', '9', '10', '11', '12', '13', '14'], ['15', '16', '17', '18', '19', '20', '21']],
      }],
    },
    a: ['Monday, 15 July, 10:30 a.m.', 'Isnin, 15 Julai, 10:30 pagi'],
    o: [[['Sunday, 14 July, 2:30 p.m.', 'Ahad, 14 Julai, 2:30 petang'], 'step', 2], [['Monday, 15 July, 10:30 p.m.', 'Isnin, 15 Julai, 10:30 malam'], 'time', null], [['Sunday, 14 July, 10:30 a.m.', 'Ahad, 14 Julai, 10:30 pagi'], 'dur', null]],
    h: [['Add the 2 days first, then add the 20 hours.', 'Tambah 2 hari dahulu, kemudian tambah 20 jam.'], ['Going past midnight moves you to the next day.', 'Melepasi tengah malam membawa anda ke hari berikutnya.']],
    w: [
      ['2 days after Friday 12 July, 2:30 p.m. is Sunday 14 July, 2:30 p.m.', '2 hari selepas Jumaat 12 Julai, 2:30 petang ialah Ahad 14 Julai, 2:30 petang.'],
      ['Add 20 hours: 2:30 p.m. + 20 hours = 10:30 a.m. the next day.', 'Tambah 20 jam: 2:30 petang + 20 jam = 10:30 pagi keesokan harinya.'],
      ['The camp ends on Monday, 15 July, at 10:30 a.m.', 'Perkhemahan tamat pada hari Isnin, 15 Julai, pukul 10:30 pagi.'],
    ],
  }),
  q('T5-5-K1', {
    sk: '5.4',
    ctx: [
      ['A glass tank is 50 cm long, 40 cm wide and 30 cm high.', 'Sebuah tangki kaca berukuran 50 cm panjang, 40 cm lebar dan 30 cm tinggi.'],
      ['The water in it is 20 cm deep.', 'Kedalaman air di dalamnya ialah 20 cm.'],
      ['Ali pours in another 8 ℓ of water, and none spills.', 'Ali menuang 8 ℓ air lagi, dan tiada air yang tumpah.'],
      ['Remember that 1 ℓ = 1 000 cm³.', 'Ingat bahawa 1 ℓ = 1 000 cm³.'],
    ],
    p: ['How deep is the water now?', 'Berapakah kedalaman air sekarang?'],
    fig: {
      kind: 'tank', level: 'primary',
      items: [
        { type: 'cuboid', size: [5, 4, 3], fill: 0.667, labels: { l: '50 cm', w: '40 cm', h: '30 cm', water: '20 cm' } },
        { type: 'jug', size: [0.85, 2.3], fill: 0.85, name: '8 ℓ' },
      ],
    },
    a: '24 cm', o: [['28 cm', 'unit', 3], ['4 cm', 'read', 'q'], ['32 cm', 'pick', 1]],
    h: [['Find the area of the base of the tank.', 'Cari luas tapak tangki itu.'], ['Change 8 ℓ to cm³, then find how much the water rises.', 'Tukar 8 ℓ kepada cm³, kemudian cari berapa banyak paras air naik.']],
    w: [
      ['Base area: 50 cm × 40 cm = 2 000 cm².', 'Luas tapak: 50 cm × 40 cm = 2 000 cm².'],
      ['8 ℓ = 8 000 cm³, which raises the water by 8 000 ÷ 2 000 = 4 cm.', '8 ℓ = 8 000 cm³, yang menaikkan paras air sebanyak 8 000 ÷ 2 000 = 4 cm.'],
      ['New depth: 20 cm + 4 cm = 24 cm.', 'Kedalaman baharu: 20 cm + 4 cm = 24 cm.'],
    ],
  }),
  q('T5-6-K1', {
    sk: '6.5',
    ctx: [
      ['The plan shows the shape of Pak Hassan’s garden.', 'Pelan menunjukkan bentuk kebun Pak Hassan.'],
      ['He wants to cover the garden with grass turf, except for the fish pond.', 'Dia ingin menutup kebun itu dengan rumput karpet, kecuali kolam ikan.'],
      ['Grass turf costs RM12 per square metre.', 'Harga rumput karpet ialah RM12 bagi setiap meter persegi.'],
    ],
    p: ['How much does the grass turf cost?', 'Berapakah kos rumput karpet itu?'],
    fig: {
      kind: 'plan', level: 'primary',
      areas: [
        { pts: [[0, 0], [12, 0], [12, 5], [8, 5], [8, 8], [0, 8]], fill: 'grass' },
        { rect: [2, 2, 5, 4], fill: 'pond', label: L('Pond', 'Kolam'), size: 0.34 },
      ],
      dims: [
        { a: [0, 0], b: [12, 0], label: '12 m', side: -1 }, { a: [0, 0], b: [0, 8], label: '8 m', side: 1 },
        { a: [12, 0], b: [12, 5], label: '5 m', side: -1 }, { a: [0, 8], b: [8, 8], label: '8 m', side: 1 },
        { a: [2, 2], b: [5, 2], label: '3 m', side: -1, off: 0.45, size: 0.34 }, { a: [5, 2], b: [5, 4], label: '2 m', side: -1, off: 0.45, size: 0.34 },
      ],
    },
    a: 'RM936', o: [['RM1 008', 'cond', 2], ['RM1 152', 'area', 'fig'], ['RM480', 'perim', 3]],
    h: [['Split the garden into rectangles, or take a corner away from a big rectangle.', 'Bahagikan kebun kepada beberapa segi empat tepat, atau tolak satu bucu daripada segi empat tepat yang besar.'], ['Remember to take the pond away.', 'Ingat untuk menolak kolam.']],
    w: [
      ['The missing corner is (12 − 8) m by (8 − 5) m = 4 m by 3 m, so the garden is 12 × 8 − 4 × 3 = 96 − 12 = 84 m².', 'Bucu yang tiada berukuran (12 − 8) m kali (8 − 5) m = 4 m kali 3 m, jadi luas kebun ialah 12 × 8 − 4 × 3 = 96 − 12 = 84 m².'],
      ['Without the pond: 84 m² − (3 m × 2 m) = 78 m².', 'Tanpa kolam: 84 m² − (3 m × 2 m) = 78 m².'],
      ['Cost: 78 × RM12 = RM936.', 'Kos: 78 × RM12 = RM936.'],
    ],
  }),
  q('T5-8-K1', {
    sk: '8.3',
    ctx: [
      ['The bar chart shows Mira’s marks in five quizzes.', 'Carta palang menunjukkan markah Mira dalam lima kuiz.'],
      ['There will be one more quiz, quiz 6.', 'Akan ada satu lagi kuiz, iaitu kuiz 6.'],
      ['Pupils whose mean mark for all six quizzes is at least 80 get a prize.', 'Murid yang min markahnya bagi keenam-enam kuiz sekurang-kurangnya 80 akan mendapat hadiah.'],
    ],
    p: ['What is the lowest mark Mira needs in quiz 6 to get a prize?', 'Berapakah markah paling rendah yang perlu Mira dapat dalam kuiz 6 untuk mendapat hadiah?'],
    fig: {
      kind: 'bar', level: 'primary', cats: [L('Quiz 1', 'Kuiz 1'), L('Quiz 2', 'Kuiz 2'), L('Quiz 3', 'Kuiz 3'), L('Quiz 4', 'Kuiz 4'), L('Quiz 5', 'Kuiz 5')],
      values: [72, 85, 78, 90, 70], max: 100, step: 10, ylabel: L('Marks', 'Markah'), color: 4, showValues: true,
    },
    a: '85', o: [['80', 'avg', 3], ['79', 'read', 'q'], ['95', 'pick', 'fig']],
    h: [['A mean of 80 over six quizzes means a total of 6 × 80.', 'Min 80 bagi enam kuiz bermaksud jumlah 6 × 80.']],
    w: [
      ['Total of the five quizzes: 72 + 85 + 78 + 90 + 70 = 395.', 'Jumlah lima kuiz: 72 + 85 + 78 + 90 + 70 = 395.'],
      ['A mean of 80 over six quizzes needs a total of 6 × 80 = 480.', 'Min 80 bagi enam kuiz memerlukan jumlah 6 × 80 = 480.'],
      ['Quiz 6: 480 − 395 = 85.', 'Kuiz 6: 480 − 395 = 85.'],
    ],
  }),
]

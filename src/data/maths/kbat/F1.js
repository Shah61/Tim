import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tingkatan 1 · KBAT */
export default [
  q('F1-4-K1', {
    sk: '4.4',
    ctx: [
      ['Encik Rahman drives from Kuala Lumpur to Penang through Ipoh, and then drives home the same way.', 'Encik Rahman memandu dari Kuala Lumpur ke Pulau Pinang melalui Ipoh, kemudian memandu pulang melalui jalan yang sama.'],
      ['His car uses 7 ℓ of petrol for every 100 km.', 'Keretanya menggunakan 7 ℓ petrol bagi setiap 100 km.'],
      ['His car takes RON95 petrol.', 'Keretanya menggunakan petrol RON95.'],
    ],
    p: ['How much does he spend on petrol for the whole trip?', 'Berapakah perbelanjaannya untuk petrol bagi seluruh perjalanan itu?'],
    fig: {
      kind: 'map', level: 'secondary', icon: 1.1,
      places: {
        K: { at: [3.2, 0], icon: 'town', label: 'Kuala Lumpur', pos: 'e', d: 0.9 },
        I: { at: [1.2, 4.2], icon: 'town', label: 'Ipoh', pos: 'e', d: 0.9 },
        P: { at: [-0.6, 8.0], icon: 'town', label: L('Penang', 'Pulau Pinang'), pos: 'e', d: 0.9 },
      },
      roads: [
        { from: 'K', to: 'I', style: 'highway', label: '205 km', side: -1, off: 0.55 },
        { from: 'I', to: 'P', style: 'highway', label: '145 km', side: -1, off: 0.55 },
      ],
      note: { title: L('Petrol (per litre)', 'Petrol (seliter)'), rows: [['RON95', 'RM2.05'], ['RON97', 'RM3.47'], ['Diesel', 'RM2.95']], color: 0 },
    },
    a: 'RM100.45', o: [['RM50.23', 'cond', 1], ['RM170.03', 'pick', 3], ['RM205.00', 'inv', 2]],
    h: [['Work out the total distance there and back.', 'Kira jumlah jarak pergi dan balik.'], ['7 ℓ for every 100 km: how many litres for the whole distance?', '7 ℓ bagi setiap 100 km: berapa liter bagi seluruh jarak?']],
    w: [
      ['One way: 205 km + 145 km = 350 km. There and back: 2 × 350 km = 700 km.', 'Sehala: 205 km + 145 km = 350 km. Pergi dan balik: 2 × 350 km = 700 km.'],
      ['Petrol used: 700 ÷ 100 × 7 ℓ = 49 ℓ.', 'Petrol digunakan: 700 ÷ 100 × 7 ℓ = 49 ℓ.'],
      ['Cost of RON95: 49 × RM2.05 = RM100.45.', 'Kos RON95: 49 × RM2.05 = RM100.45.'],
    ],
  }),
  q('F1-6-K1', {
    sk: '6.3',
    ctx: [
      ['At Mak Jah’s stall, a bag of kuih costs RM1.50 more than a cup of soya milk.', 'Di gerai Mak Jah, sebungkus kuih berharga RM1.50 lebih daripada secawan air soya.'],
      ['Zara buys 3 bags of kuih and 2 cups of soya milk.', 'Zara membeli 3 bungkus kuih dan 2 cawan air soya.'],
      ['She pays RM13.00 altogether.', 'Dia membayar RM13.00 kesemuanya.'],
      ['Her brother buys 2 bags of kuih and 3 cups of soya milk.', 'Abangnya membeli 2 bungkus kuih dan 3 cawan air soya.'],
    ],
    p: ['How much does her brother pay?', 'Berapakah yang dibayar oleh abangnya?'],
    fig: {
      kind: 'stall', level: 'secondary', cloth: '#1D8A69',
      items: [
        { obj: 'kuih', n: 4, s: 0.85, name: L('Kuih (a bag)', 'Kuih (sebungkus)'), tag: 'RM ?' },
        { obj: 'cup', n: 3, s: 0.85, drink: '#F3E6C4', name: L('Soya milk (a cup)', 'Air soya (secawan)'), tag: 'RM ?' },
      ],
      sign: { title: L('MAK JAH’S STALL', 'GERAI MAK JAH'), lines: [L('Kuih: RM1.50 more than soya', 'Kuih: RM1.50 lebih daripada soya')], color: 2 },
    },
    a: 'RM11.50', o: [['RM13.00', 'read', 4], ['RM14.50', 'solve', 1], ['RM3.20', 'step', 'q']],
    h: [['Let a cup of soya milk cost RMx. Then a bag of kuih costs RM(x + 1.50).', 'Biar secawan air soya berharga RMx. Maka sebungkus kuih berharga RM(x + 1.50).'], ['Use Zara’s total to write an equation, then use the prices for her brother’s order.', 'Gunakan jumlah Zara untuk membentuk persamaan, kemudian gunakan harga itu untuk pesanan abangnya.']],
    w: [
      ['Let a cup cost RMx, so a bag costs RM(x + 1.50). Zara: 3(x + 1.50) + 2x = 13.', 'Biar secawan berharga RMx, jadi sebungkus berharga RM(x + 1.50). Zara: 3(x + 1.50) + 2x = 13.'],
      ['5x + 4.50 = 13, so 5x = 8.50 and x = 1.70. A cup costs RM1.70 and a bag costs RM3.20.', '5x + 4.50 = 13, jadi 5x = 8.50 dan x = 1.70. Secawan berharga RM1.70 dan sebungkus berharga RM3.20.'],
      ['Her brother pays 2 × RM3.20 + 3 × RM1.70 = RM6.40 + RM5.10 = RM11.50.', 'Abangnya membayar 2 × RM3.20 + 3 × RM1.70 = RM6.40 + RM5.10 = RM11.50.'],
    ],
  }),
  q('F1-10-K1', {
    sk: '10.3',
    ctx: [
      ['Encik Daud wants to fence his rectangular vegetable garden, which is 16 m long and 10 m wide.', 'Encik Daud ingin memagar kebun sayurnya yang berbentuk segi empat tepat, berukuran 16 m panjang dan 10 m lebar.'],
      ['He leaves a 3 m gap for a gate, and the gap needs no fencing.', 'Dia meninggalkan ruang 3 m untuk pintu pagar, dan ruang itu tidak perlu dipagar.'],
      ['Fencing is sold only in whole rolls of 10 m, at RM45 a roll.', 'Pagar hanya dijual dalam gulung penuh 10 m, dengan harga RM45 segulung.'],
    ],
    p: ['What is the least he must spend on fencing?', 'Berapakah perbelanjaan paling sedikit yang perlu dibuatnya untuk pagar?'],
    fig: {
      kind: 'plan', level: 'secondary',
      areas: [{ rect: [0, 0, 16, 10], fill: 'soil' }, { rect: [2, 2, 14, 3.2], fill: 'veg' }, { rect: [2, 4.6, 14, 5.8], fill: 'veg' }, { rect: [2, 7.2, 14, 8.4], fill: 'veg' }],
      fences: [{ pts: [[3, 0], [0, 0], [0, 10], [16, 10], [16, 0], [6, 0]] }],
      gates: [{ a: [3, 0], b: [6, 0], label: L('Gate 3 m', 'Pintu pagar 3 m') }],
      dims: [{ a: [0, 10], b: [16, 10], label: '16 m', side: 1 }, { a: [16, 0], b: [16, 10], label: '10 m', side: -1 }],
      note: { title: L('Fencing', 'Pagar'), rows: [[L('1 roll = 10 m', '1 gulung = 10 m'), 'RM45']], color: 3, below: true },
    },
    a: 'RM225', o: [['RM270', 'cond', 2], ['RM220.50', 'whole', 3], ['RM7 200', 'perim', null]],
    h: [['Find the perimeter, then take away the gate.', 'Cari perimeter, kemudian tolak pintu pagar.'], ['You cannot buy part of a roll.', 'Anda tidak boleh membeli sebahagian gulung.']],
    w: [
      ['Perimeter: 2 × (16 + 10) = 52 m. Without the gate: 52 − 3 = 49 m.', 'Perimeter: 2 × (16 + 10) = 52 m. Tanpa pintu pagar: 52 − 3 = 49 m.'],
      ['49 ÷ 10 = 4.9 rolls, so he must buy 5 whole rolls.', '49 ÷ 10 = 4.9 gulung, jadi dia perlu membeli 5 gulung penuh.'],
      ['Cost: 5 × RM45 = RM225.', 'Kos: 5 × RM45 = RM225.'],
    ],
  }),
  q('F1-12-K1', {
    sk: '12.1',
    ctx: [
      ['The pie chart shows how 480 pupils travel to school.', 'Carta pai menunjukkan cara 480 orang murid pergi ke sekolah.'],
      ['The school gives a reflective cap to every pupil who walks or cycles to school.', 'Sekolah memberi sebuah topi reflektif kepada setiap murid yang berjalan kaki atau berbasikal ke sekolah.'],
      ['The caps come in boxes of 12, and the school can only buy full boxes.', 'Topi itu dijual dalam kotak berisi 12, dan sekolah hanya boleh membeli kotak penuh.'],
    ],
    p: ['What is the smallest number of boxes the school must buy?', 'Berapakah bilangan kotak paling sedikit yang perlu dibeli oleh sekolah?'],
    fig: {
      kind: 'pie', show: 'deg', start: 90, parts: [
        { v: 120, label: L('Bus', 'Bas'), color: '#2F86E0' }, { v: 90, label: L('Car', 'Kereta'), color: '#B85FD0' },
        { v: 90, label: L('Walk', 'Berjalan kaki'), color: '#1D8A69' }, { v: 60, label: L('Bicycle', 'Basikal'), color: '#FFB938' },
      ],
    },
    a: '17', o: [['16', 'whole', 3], ['10', 'pick', 2], ['200', 'read', 'q']],
    h: [['Find how many pupils walk and how many cycle.', 'Cari bilangan murid yang berjalan kaki dan yang berbasikal.'], ['A box that is only partly used must still be bought.', 'Kotak yang hanya digunakan sebahagian tetap perlu dibeli.']],
    w: [
      ['Walk: {90}/{360} × 480 = 120 pupils. Cycle: {60}/{360} × 480 = 80 pupils.', 'Berjalan kaki: {90}/{360} × 480 = 120 orang. Berbasikal: {60}/{360} × 480 = 80 orang.'],
      ['Caps needed: 120 + 80 = 200.', 'Topi diperlukan: 120 + 80 = 200.'],
      ['200 ÷ 12 = 16.7, so 16 boxes are not enough. The school must buy 17 boxes.', '200 ÷ 12 = 16.7, jadi 16 kotak tidak mencukupi. Sekolah perlu membeli 17 kotak.'],
    ],
  }),
  q('F1-13-K1', {
    sk: '13.2',
    ctx: [
      ['PQRS is a rectangular field, 80 m long and 60 m wide.', 'PQRS ialah sebuah padang berbentuk segi empat tepat, 80 m panjang dan 60 m lebar.'],
      ['Aiman walks from P to Q and then from Q to R, along the edge of the field.', 'Aiman berjalan dari P ke Q dan kemudian dari Q ke R, di sepanjang tepi padang.'],
      ['Bala walks in a straight line across the field from P to R.', 'Bala berjalan dalam garis lurus merentasi padang dari P ke R.'],
      ['They start together and both walk at 1.25 m per second.', 'Mereka bermula serentak dan kedua-duanya berjalan dengan laju 1.25 m sesaat.'],
    ],
    p: ['How many seconds earlier does Bala reach R than Aiman?', 'Berapa saat lebih awal Bala tiba di R berbanding Aiman?'],
    fig: {
      kind: 'plan', level: 'secondary',
      areas: [{ rect: [0, 0, 80, 60], fill: 'grass' }],
      paths: [
        { pts: [[2.5, 2.5], [77.5, 2.5], [77.5, 57.5]], color: 0, label: 'Aiman', t: 0.3, tint: true },
        { pts: [[2.5, 2.5], [77.5, 57.5]], color: 1, dash: true, label: 'Bala', t: 0.45, tint: true },
      ],
      dims: [{ a: [0, 0], b: [80, 0], label: '80 m', side: -1 }, { a: [80, 0], b: [80, 60], label: '60 m', side: -1 }],
      labels: [{ at: [-3.5, -3.5], s: 'P' }, { at: [83.5, -3.5], s: 'Q' }, { at: [83.5, 63.5], s: 'R' }, { at: [-3.5, 63.5], s: 'S' }],
    },
    a: '32 s', o: [['80 s', 'read', 'q'], ['40 s', 'step', 4], ['69.7 s', 'pyth', null]],
    h: [['Bala walks along the diagonal PR. Use Pythagoras’ theorem.', 'Bala berjalan di sepanjang pepenjuru PR. Gunakan teorem Pythagoras.'], ['Time = distance ÷ speed, for each of them.', 'Masa = jarak ÷ laju, bagi setiap seorang.']],
    w: [
      ['Aiman: 80 + 60 = 140 m. Bala: PR = √(80² + 60²) = √(10 000) = 100 m.', 'Aiman: 80 + 60 = 140 m. Bala: PR = √(80² + 60²) = √(10 000) = 100 m.'],
      ['Times: Aiman 140 ÷ 1.25 = 112 s, Bala 100 ÷ 1.25 = 80 s.', 'Masa: Aiman 140 ÷ 1.25 = 112 s, Bala 100 ÷ 1.25 = 80 s.'],
      ['Bala is 112 − 80 = 32 s earlier.', 'Bala tiba 112 − 80 = 32 s lebih awal.'],
    ],
  }),
]

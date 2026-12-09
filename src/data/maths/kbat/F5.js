import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tingkatan 5 · KBAT */
export default [
  q('F5-1-K1', {
    sk: '1.1',
    ctx: [
      ['At Pizza Ria, the price of a pizza varies directly as the square of its diameter.', 'Di Pizza Ria, harga sebiji piza berubah secara langsung dengan kuasa dua diameternya.'],
      ['A pizza with a diameter of 20 cm costs RM16.', 'Piza berdiameter 20 cm berharga RM16.'],
    ],
    p: ['How much does a pizza with a diameter of 30 cm cost?', 'Berapakah harga piza berdiameter 30 cm?'],
    fig: {
      kind: 'stall', level: 'secondary', cloth: '#F2603F', tray: 3.4,
      items: [
        { obj: 'pizza', n: 1, s: 1.9, tray: false, name: '20 cm', tag: 'RM16' },
        { obj: 'pizza', n: 1, s: 2.85, tray: false, name: '30 cm', tag: 'RM ?' },
      ],
      sign: { title: 'PIZZA RIA', lines: [L('Price varies as (diameter)²', 'Harga berubah dengan (diameter)²')], color: 0 },
    },
    a: 'RM36', o: [['RM24', 'vary', 1], ['RM10.67', 'inv', 1], ['RM54', 'index', 1]],
    h: [['Write P = kd², then find k using the 20 cm pizza.', 'Tulis P = kd², kemudian cari k menggunakan piza 20 cm.']],
    w: [
      ['P = kd². 16 = k × 20², so k = {16}/{400} = 0.04.', 'P = kd². 16 = k × 20², jadi k = {16}/{400} = 0.04.'],
      ['For 30 cm: P = 0.04 × 30² = 0.04 × 900.', 'Bagi 30 cm: P = 0.04 × 30² = 0.04 × 900.'],
      ['P = RM36.', 'P = RM36.'],
    ],
  }),
  q('F5-3-K1', {
    sk: '3.1',
    ctx: [
      ['Encik Zul has a medical insurance policy with the terms shown.', 'Encik Zul mempunyai polisi insurans perubatan dengan terma yang ditunjukkan.'],
      ['He stays in hospital and receives the bill shown.', 'Dia dimasukkan ke hospital dan menerima bil yang ditunjukkan.'],
      ['The co-payment is worked out after the deductible is taken off the bill.', 'Ko-insurans dikira selepas deduktibel ditolak daripada bil.'],
    ],
    p: ['How much must Encik Zul pay himself?', 'Berapakah yang perlu dibayar sendiri oleh Encik Zul?'],
    fig: {
      kind: 'card', level: 'secondary', cards: [
        { title: L('Hospital bill', 'Bil hospital'), color: 4, size: 0.4, rows: [[L('Ward', 'Wad'), 'RM2 400'], [L('Surgery', 'Pembedahan'), 'RM4 800'], [L('Medicine', 'Ubat'), 'RM1 300'], [L('Total', 'Jumlah'), 'RM8 500']], hl: [3] },
        { title: L('Insurance policy', 'Polisi insurans'), color: 1, size: 0.4, rows: [[L('Deductible', 'Deduktibel'), 'RM500'], [L('Co-payment', 'Ko-insurans'), '20%'], [L('Yearly limit', 'Had tahunan'), 'RM100 000']] },
      ],
    },
    a: 'RM2 100', o: [['RM1 600', 'step', 'fig'], ['RM6 400', 'read', 'q'], ['RM2 200', 'tax', 3]],
    h: [['He pays the deductible first.', 'Dia membayar deduktibel dahulu.'], ['Then he pays 20% of what is left of the bill.', 'Kemudian dia membayar 20% daripada baki bil.']],
    w: [
      ['After the deductible: RM8 500 − RM500 = RM8 000.', 'Selepas deduktibel: RM8 500 − RM500 = RM8 000.'],
      ['His co-payment: 20% × RM8 000 = RM1 600.', 'Ko-insurans yang dibayarnya: 20% × RM8 000 = RM1 600.'],
      ['He pays RM500 + RM1 600 = RM2 100.', 'Dia membayar RM500 + RM1 600 = RM2 100.'],
    ],
  }),
  q('F5-4-K1', {
    sk: '4.1',
    ctx: [
      ['Cik Hana’s yearly income is RM78 000.', 'Pendapatan tahunan Cik Hana ialah RM78 000.'],
      ['She claims tax reliefs of RM9 000 for herself, RM4 000 for EPF and RM2 500 for lifestyle.', 'Dia menuntut pelepasan cukai RM9 000 untuk diri sendiri, RM4 000 untuk KWSP dan RM2 500 untuk gaya hidup.'],
      ['Her tax is worked out from the table, using her chargeable income.', 'Cukainya dikira daripada jadual, menggunakan pendapatan bercukainya.'],
    ],
    p: ['How much income tax must she pay?', 'Berapakah cukai pendapatan yang perlu dibayarnya?'],
    fig: {
      kind: 'card', level: 'secondary', cards: [{
        title: L('Income tax rates', 'Kadar cukai pendapatan'), color: 2, size: 0.36, align: ['l', 'l', 'r'],
        head: [L('Chargeable income', 'Pendapatan bercukai'), L('Calculation', 'Pengiraan'), L('Tax (RM)', 'Cukai (RM)')],
        rows: [
          ['RM35 001 – RM50 000', L('First 35 000', '35 000 pertama'), '600'], ['', L('Next 15 000 at 6%', '15 000 berikutnya, 6%'), '900'],
          ['RM50 001 – RM70 000', L('First 50 000', '50 000 pertama'), '1 500'], ['', L('Next 20 000 at 11%', '20 000 berikutnya, 11%'), '2 200'],
          ['RM70 001 – RM100 000', L('First 70 000', '70 000 pertama'), '3 700'], ['', L('Next 30 000 at 19%', '30 000 berikutnya, 19%'), '5 700'],
        ],
      }],
    },
    a: 'RM2 875', o: [['RM5 220', 'cond', 2], ['RM6 875', 'tax', 'fig'], ['RM2 250', 'pick', 'fig']],
    h: [['Chargeable income = income − reliefs.', 'Pendapatan bercukai = pendapatan − pelepasan.'], ['Find the band it falls in, then add the tax on the part above the start of the band.', 'Cari banjarannya, kemudian tambah cukai bagi bahagian yang melebihi permulaan banjaran itu.']],
    w: [
      ['Reliefs: 9 000 + 4 000 + 2 500 = RM15 500. Chargeable income: 78 000 − 15 500 = RM62 500.', 'Pelepasan: 9 000 + 4 000 + 2 500 = RM15 500. Pendapatan bercukai: 78 000 − 15 500 = RM62 500.'],
      ['RM62 500 is in the RM50 001 – RM70 000 band: tax on the first 50 000 is RM1 500, and the next 12 500 is taxed at 11%: 11% × 12 500 = RM1 375.', 'RM62 500 berada dalam banjaran RM50 001 – RM70 000: cukai bagi 50 000 pertama ialah RM1 500, dan 12 500 berikutnya dicukai 11%: 11% × 12 500 = RM1 375.'],
      ['Tax: RM1 500 + RM1 375 = RM2 875.', 'Cukai: RM1 500 + RM1 375 = RM2 875.'],
    ],
  }),
  q('F5-7-K1', {
    sk: '7.2',
    ctx: [
      ['The table shows how many hours 40 pupils spent on a community project in one term.', 'Jadual menunjukkan bilangan jam yang diluangkan oleh 40 orang murid untuk projek komuniti dalam satu penggal.'],
      ['The hours are grouped into classes, such as 1 – 5 hours.', 'Bilangan jam dikumpulkan dalam kelas, seperti 1 – 5 jam.'],
      ['To estimate the mean, use the midpoint of each class.', 'Untuk menganggar min, gunakan titik tengah setiap kelas.'],
    ],
    p: ['Estimate the mean number of hours a pupil spent on the project.', 'Anggarkan min bilangan jam yang diluangkan oleh seorang murid untuk projek itu.'],
    fig: {
      kind: 'card', level: 'secondary', cards: [{
        title: L('Hours on the project', 'Jam untuk projek'), color: 1, size: 0.42, align: ['c', 'c'],
        head: [L('Hours', 'Jam'), L('Pupils', 'Murid')],
        rows: [['1 – 5', '4'], ['6 – 10', '10'], ['11 – 15', '14'], ['16 – 20', '8'], ['21 – 25', '4']],
      }],
    },
    a: '12.75', o: [['14.75', 'data', 3], ['102', 'avg', null], ['8', 'read', 'q']],
    h: [['The midpoints are 3, 8, 13, 18 and 23.', 'Titik tengahnya ialah 3, 8, 13, 18 dan 23.'], ['Mean = Σfx ÷ Σf.', 'Min = Σfx ÷ Σf.']],
    w: [
      ['Midpoints: 3, 8, 13, 18, 23.', 'Titik tengah: 3, 8, 13, 18, 23.'],
      ['Σfx = 4 × 3 + 10 × 8 + 14 × 13 + 8 × 18 + 4 × 23 = 12 + 80 + 182 + 144 + 92 = 510.', 'Σfx = 4 × 3 + 10 × 8 + 14 × 13 + 8 × 18 + 4 × 23 = 12 + 80 + 182 + 144 + 92 = 510.'],
      ['Mean: 510 ÷ 40 = 12.75 hours.', 'Min: 510 ÷ 40 = 12.75 jam.'],
    ],
  }),
  q('F5-8-K1', {
    sk: '8.1',
    ctx: [
      ['Ravi is choosing between two monthly phone plans.', 'Ravi sedang memilih antara dua pelan telefon bulanan.'],
      ['Plan A costs RM30 a month plus 10 sen for every minute of calls.', 'Pelan A berharga RM30 sebulan ditambah 10 sen bagi setiap minit panggilan.'],
      ['Plan B costs RM50 a month plus 5 sen for every minute of calls.', 'Pelan B berharga RM50 sebulan ditambah 5 sen bagi setiap minit panggilan.'],
      ['Ravi makes about 7 hours of calls each month.', 'Ravi membuat panggilan selama kira-kira 7 jam setiap bulan.'],
    ],
    p: ['Which plan is cheaper for Ravi, and by how much a month?', 'Pelan manakah yang lebih murah bagi Ravi, dan sebanyak berapa sebulan?'],
    fig: {
      kind: 'card', level: 'secondary', cards: [
        { title: L('Plan A', 'Pelan A'), color: 0, size: 0.42, rows: [[L('Monthly fee', 'Yuran bulanan'), 'RM30'], [L('Calls', 'Panggilan'), L('10 sen a minute', '10 sen seminit')]] },
        { title: L('Plan B', 'Pelan B'), color: 1, size: 0.42, rows: [[L('Monthly fee', 'Yuran bulanan'), 'RM50'], [L('Calls', 'Panggilan'), L('5 sen a minute', '5 sen seminit')]] },
      ],
    },
    a: ['Plan B, by RM1', 'Pelan B, sebanyak RM1'],
    o: [[['Plan A, by RM1', 'Pelan A, sebanyak RM1'], 'read', 'q'], [['Plan B, by RM15', 'Pelan B, sebanyak RM15'], 'unit', 4], [['Plan A, by RM20', 'Pelan A, sebanyak RM20'], 'step', 4]],
    h: [['Change 7 hours to minutes.', 'Tukar 7 jam kepada minit.'], ['Write the cost of each plan as fee + rate × minutes.', 'Tulis kos setiap pelan sebagai yuran + kadar × minit.']],
    w: [
      ['7 hours = 7 × 60 = 420 minutes.', '7 jam = 7 × 60 = 420 minit.'],
      ['Plan A: RM30 + 420 × RM0.10 = RM72. Plan B: RM50 + 420 × RM0.05 = RM71.', 'Pelan A: RM30 + 420 × RM0.10 = RM72. Pelan B: RM50 + 420 × RM0.05 = RM71.'],
      ['Plan B is cheaper by RM72 − RM71 = RM1 a month.', 'Pelan B lebih murah sebanyak RM72 − RM71 = RM1 sebulan.'],
    ],
  }),
]

import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tingkatan 4 · KBAT */
export default [
  q('F4-4-K1', {
    sk: '4.2',
    ctx: [
      ['There are 40 pupils in Form 4 Bestari.', 'Terdapat 40 orang murid dalam kelas 4 Bestari.'],
      ['25 pupils play football and 18 pupils play badminton.', '25 orang murid bermain bola sepak dan 18 orang murid bermain badminton.'],
      ['7 pupils play neither game.', '7 orang murid tidak bermain kedua-dua permainan itu.'],
    ],
    p: ['How many pupils play exactly one of the two games?', 'Berapakah bilangan murid yang bermain tepat satu daripada dua permainan itu?'],
    a: '23', o: [['10', 'read', 'q'], ['33', 'read', 'q'], ['43', 'set', 3]],
    h: [['How many pupils play at least one game?', 'Berapakah bilangan murid yang bermain sekurang-kurangnya satu permainan?'], ['Find how many play both, then take them away.', 'Cari bilangan yang bermain kedua-duanya, kemudian tolak mereka.']],
    w: [
      ['At least one game: 40 − 7 = 33 pupils.', 'Sekurang-kurangnya satu permainan: 40 − 7 = 33 orang.'],
      ['Both games: 25 + 18 − 33 = 10 pupils.', 'Kedua-dua permainan: 25 + 18 − 33 = 10 orang.'],
      ['Exactly one game: 33 − 10 = 23 pupils.', 'Tepat satu permainan: 33 − 10 = 23 orang.'],
    ],
  }),
  q('F4-5-K1', {
    sk: '5.2',
    ctx: [
      ['The map shows the roads between six villages, A to F, with their lengths.', 'Peta menunjukkan jalan di antara enam buah kampung, A hingga F, beserta panjangnya.'],
      ['Amir is cycling from village A to village F.', 'Amir berbasikal dari kampung A ke kampung F.'],
      ['The road between B and D is closed for repairs.', 'Jalan di antara B dan D ditutup untuk kerja pembaikan.'],
    ],
    p: ['What is the shortest distance Amir can cycle?', 'Berapakah jarak terpendek yang boleh dikayuh oleh Amir?'],
    fig: {
      kind: 'map', level: 'secondary', icon: 0.9,
      places: {
        A: { at: [0, 0], icon: 'house', label: 'A', pos: 'w', d: 0.7 }, B: { at: [3, 2.2], icon: 'house', label: 'B', pos: 'n', d: 0.7 },
        C: { at: [3, -2.2], icon: 'house', label: 'C', pos: 's', d: 0.7 }, D: { at: [6.6, 2.2], icon: 'house', label: 'D', pos: 'n', d: 0.7 },
        E: { at: [6.6, -2.2], icon: 'house', label: 'E', pos: 's', d: 0.7 }, F: { at: [9.6, 0], icon: 'house', label: 'F', pos: 'e', d: 0.7 },
      },
      roads: [
        { from: 'A', to: 'B', label: '4 km', side: 1 }, { from: 'A', to: 'C', label: '2 km', side: -1 },
        { from: 'B', to: 'C', label: '1 km', side: 1 }, { from: 'B', to: 'D', label: '5 km', side: 1, closed: true, t: 0.3, ct: 0.6 },
        { from: 'C', to: 'E', label: '9 km', side: -1 }, { from: 'D', to: 'E', label: '2 km', side: -1 },
        { from: 'D', to: 'F', label: '6 km', side: 1 }, { from: 'E', to: 'F', label: '3 km', side: -1 },
      ],
    },
    a: '14 km', o: [['13 km', 'cond', 3], ['19 km', 'network', null], ['17 km', 'network', null]],
    h: [['Cross out the closed road first.', 'Pangkah jalan yang ditutup dahulu.'], ['List the routes from A to F that are left, and add up each one.', 'Senaraikan laluan dari A ke F yang tinggal, dan jumlahkan setiap satu.']],
    w: [
      ['Without B–D, the routes are A–C–E–F, A–B–C–E–F and A–C–E–D–F.', 'Tanpa B–D, laluannya ialah A–C–E–F, A–B–C–E–F dan A–C–E–D–F.'],
      ['Lengths: 2 + 9 + 3 = 14 km, 4 + 1 + 9 + 3 = 17 km, 2 + 9 + 2 + 6 = 19 km.', 'Panjang: 2 + 9 + 3 = 14 km, 4 + 1 + 9 + 3 = 17 km, 2 + 9 + 2 + 6 = 19 km.'],
      ['The shortest is A–C–E–F, 14 km.', 'Yang terpendek ialah A–C–E–F, 14 km.'],
    ],
  }),
  q('F4-7-K1', {
    sk: '7.1',
    ctx: [
      ['The distance–time graph shows two cars, A and B, leaving the same town along the same road.', 'Graf jarak–masa menunjukkan dua buah kereta, A dan B, yang bertolak dari bandar yang sama di sepanjang jalan yang sama.'],
      ['Car B leaves the town later than car A.', 'Kereta B bertolak dari bandar itu lebih lewat daripada kereta A.'],
      ['Car B catches up with car A where the two lines cross.', 'Kereta B memintas kereta A di tempat dua garis itu bersilang.'],
    ],
    p: ['How long after car B leaves does it catch up with car A?', 'Berapa lama selepas kereta B bertolak barulah ia memintas kereta A?'],
    fig: {
      kind: 'plot', x: [0, 3, 0.5], y: [0, 180, 30], xlabel: L('Time (h)', 'Masa (j)'), ylabel: L('Distance (km)', 'Jarak (km)'),
      lines: [{ pts: [[0, 0], [3, 180]], color: 0, label: 'A', t: 0.85 }, { pts: [[0.5, 0], [2.5, 180]], color: 1, label: 'B', t: 0.9 }],
      points: [{ at: [1.5, 90], color: 2 }],
    },
    a: ['1 hour', '1 jam'], o: [[['1.5 hours', '1.5 jam'], 'motion', 2], [['30 minutes', '30 minit'], 'pick', 'fig'], [['90 km', '90 km'], 'read', 'q']],
    h: [['Read the time where the lines cross, and the time car B starts.', 'Baca masa di tempat garis bersilang, dan masa kereta B bermula.']],
    w: [
      ['Car B starts at 0.5 h.', 'Kereta B bermula pada 0.5 j.'],
      ['The lines cross at 1.5 h.', 'Garis-garis itu bersilang pada 1.5 j.'],
      ['Car B catches up 1.5 − 0.5 = 1 hour after it leaves.', 'Kereta B memintas 1.5 − 0.5 = 1 jam selepas ia bertolak.'],
    ],
  }),
  q('F4-9-K1', {
    sk: '9.2',
    ctx: [
      ['On her way to school, Nurul passes two sets of traffic lights, P and Q.', 'Dalam perjalanan ke sekolah, Nurul melalui dua set lampu isyarat, P dan Q.'],
      ['The probability that light P is red when she reaches it is 0.4.', 'Kebarangkalian lampu P merah apabila dia tiba ialah 0.4.'],
      ['The probability that light Q is red when she reaches it is 0.3.', 'Kebarangkalian lampu Q merah apabila dia tiba ialah 0.3.'],
      ['The two lights work independently of each other.', 'Kedua-dua lampu itu berfungsi secara tidak bersandar antara satu sama lain.'],
    ],
    p: ['What is the probability that she has to stop at exactly one of the lights?', 'Apakah kebarangkalian dia perlu berhenti di tepat satu daripada lampu itu?'],
    fig: {
      kind: 'map', level: 'secondary', icon: 1.0,
      places: {
        H: { at: [0, 0], icon: 'house', label: L('Home', 'Rumah'), pos: 's', d: 0.85 },
        P: { at: [3.4, 0.6], icon: 'lights', label: L('P: red 0.4', 'P: merah 0.4'), pos: 'n', d: 0.95, on: 'r' },
        Q: { at: [6.95, 1.1], icon: 'lights', label: L('Q: red 0.3', 'Q: merah 0.3'), pos: 'e', d: 0.6, on: 'r' },
        S: { at: [9.6, 2.2], icon: 'school', label: L('School', 'Sekolah'), pos: 'n', d: 0.95 },
      },
      roads: [{ from: 'H', to: 'S', via: [[6.4, 0], [6.4, 2.2]] }],
    },
    a: '0.46', o: [['0.12', 'read', 'q'], ['0.70', 'prob', 4], ['0.28', 'step', 'q']],
    h: [['“Exactly one” is red at P only, or red at Q only.', '“Tepat satu” ialah merah di P sahaja, atau merah di Q sahaja.'], ['For independent events, multiply. For either-or outcomes, add.', 'Bagi peristiwa tidak bersandar, darab. Bagi kesudahan sama ada-atau, tambah.']],
    w: [
      ['Red at P only: 0.4 × (1 − 0.3) = 0.4 × 0.7 = 0.28.', 'Merah di P sahaja: 0.4 × (1 − 0.3) = 0.4 × 0.7 = 0.28.'],
      ['Red at Q only: (1 − 0.4) × 0.3 = 0.6 × 0.3 = 0.18.', 'Merah di Q sahaja: (1 − 0.4) × 0.3 = 0.6 × 0.3 = 0.18.'],
      ['Exactly one: 0.28 + 0.18 = 0.46.', 'Tepat satu: 0.28 + 0.18 = 0.46.'],
    ],
  }),
  q('F4-10-K1', {
    sk: '10.1',
    ctx: [
      ['Kak Lina earns RM3 500 a month. Her monthly budget is shown.', 'Kak Lina berpendapatan RM3 500 sebulan. Belanjawan bulanannya ditunjukkan.'],
      ['She wants to save RM6 000 in the next 12 months for a laptop.', 'Dia ingin menyimpan RM6 000 dalam 12 bulan akan datang untuk membeli komputer riba.'],
      ['She can only cut her variable expenses.', 'Dia hanya boleh mengurangkan perbelanjaan tidak tetapnya.'],
    ],
    p: ['By how much must she cut her variable expenses each month?', 'Berapakah jumlah perbelanjaan tidak tetap yang perlu dikurangkannya setiap bulan?'],
    fig: {
      kind: 'card', level: 'secondary', cards: [
        { title: L('Fixed expenses', 'Perbelanjaan tetap'), color: 1, size: 0.4, rows: [[L('Rent', 'Sewa'), 'RM900'], [L('Motorcycle loan', 'Pinjaman motosikal'), 'RM250'], [L('Insurance', 'Insurans'), 'RM150'], ['PTPTN', 'RM200']] },
        { title: L('Variable expenses', 'Perbelanjaan tidak tetap'), color: 3, size: 0.4, rows: [[L('Food', 'Makanan'), 'RM1 000'], [L('Transport', 'Pengangkutan'), 'RM300'], [L('Entertainment', 'Hiburan'), 'RM280'], [L('Others', 'Lain-lain'), 'RM120']] },
      ],
    },
    a: 'RM200', o: [['RM500', 'step', 2], ['RM300', 'read', 'q'], ['RM800', 'op', null]],
    h: [['How much does she need to save each month?', 'Berapakah yang perlu disimpannya setiap bulan?'], ['How much is left each month after all her expenses now?', 'Berapakah baki setiap bulan selepas semua perbelanjaannya sekarang?']],
    w: [
      ['Expenses: fixed RM900 + RM250 + RM150 + RM200 = RM1 500, variable RM1 000 + RM300 + RM280 + RM120 = RM1 700. Left now: RM3 500 − RM3 200 = RM300.', 'Perbelanjaan: tetap RM900 + RM250 + RM150 + RM200 = RM1 500, tidak tetap RM1 000 + RM300 + RM280 + RM120 = RM1 700. Baki sekarang: RM3 500 − RM3 200 = RM300.'],
      ['She needs RM6 000 ÷ 12 = RM500 a month.', 'Dia memerlukan RM6 000 ÷ 12 = RM500 sebulan.'],
      ['She must cut RM500 − RM300 = RM200 a month.', 'Dia perlu mengurangkan RM500 − RM300 = RM200 sebulan.'],
    ],
  }),
]

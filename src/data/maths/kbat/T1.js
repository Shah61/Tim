import { L } from '../../dsl.js'
import { q } from '../qdsl.js'

/* Tahun 1 · KBAT: read the whole story, then answer */
export default [
  q('T1-1-K1', {
    sk: '1.9',
    ctx: [
      ['Cikgu Ros writes three clues about a secret number on a card.', 'Cikgu Ros menulis tiga petunjuk tentang satu nombor rahsia pada sekeping kad.'],
      ['The secret number must fit every clue on the card.', 'Nombor rahsia itu mesti memenuhi setiap petunjuk pada kad.'],
    ],
    p: ['What is the secret number?', 'Apakah nombor rahsia itu?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('Guess my number!', 'Teka nombor saya!'), color: 4, align: ['l'], size: 0.42,
        rows: [
          [L('1.  I am between 40 and 60.', '1.  Saya di antara 40 dan 60.')],
          [L('2.  My tens digit is 1 more than my ones digit.', '2.  Digit puluh saya 1 lebih daripada digit sa saya.')],
          [L('3.  I am an even number.', '3.  Saya nombor genap.')],
        ],
      }],
    },
    a: '54', o: [['43', 'cond', 'fig'], ['45', 'place', 'fig'], ['76', 'cond', 'fig']],
    h: [['List the numbers between 40 and 60 whose tens digit is 1 more than the ones digit.', 'Senaraikan nombor di antara 40 dan 60 yang digit puluhnya 1 lebih daripada digit sa.'], ['Then check which of them is even.', 'Kemudian semak yang mana satu nombor genap.']],
    w: [
      ['Between 40 and 60, the tens digit is 1 more than the ones digit in 43 and 54.', 'Di antara 40 dan 60, digit puluh 1 lebih daripada digit sa bagi 43 dan 54.'],
      ['43 is odd, but 54 is even.', '43 nombor ganjil, tetapi 54 nombor genap.'],
      ['The secret number is 54.', 'Nombor rahsia itu ialah 54.'],
    ],
  }),
  q('T1-2-K1', {
    sk: '2.4',
    ctx: [
      ['A school bus leaves the school with 45 pupils on board.', 'Sebuah bas sekolah bertolak dari sekolah dengan 45 orang murid di dalamnya.'],
      ['At the first stop, 12 pupils get off and 8 pupils get on.', 'Di perhentian pertama, 12 orang murid turun dan 8 orang murid naik.'],
      ['At the second stop, 15 pupils get on and nobody gets off.', 'Di perhentian kedua, 15 orang murid naik dan tiada murid yang turun.'],
    ],
    p: ['How many pupils are on the bus when it reaches Taman Melati?', 'Berapakah bilangan murid di dalam bas apabila bas itu tiba di Taman Melati?'],
    fig: {
      kind: 'map', level: 'primary',
      places: {
        S: { at: [0, 0], icon: 'school', label: L('School', 'Sekolah') },
        bus: { at: [1.7, 0.57], icon: 'bus', angle: 18.4 },
        A: { at: [4.6, 1.53], icon: 'stop', label: L('Stop 1', 'Perhentian 1'), pos: 'n' },
        B: { at: [9.2, 0], icon: 'stop', label: L('Stop 2', 'Perhentian 2') },
        T: { at: [13.4, 1.2], icon: 'town', label: 'Taman Melati' },
        t1: { at: [7, 2.6], icon: 'tree' }, t2: { at: [11, -1.3], icon: 'tree' }, t3: { at: [2.4, -1.4], icon: 'tree' },
      },
      roads: [{ from: 'S', to: 'A' }, { from: 'A', to: 'B' }, { from: 'B', to: 'T' }],
      labels: [
        { at: [4.6, 0.1], s: L('12 get off, 8 get on', '12 turun, 8 naik') },
        { at: [9.2, 1.45], s: L('15 get on', '15 naik') },
      ],
    },
    a: '56', o: [['80', 'op', 2], ['41', 'step', 3], ['40', 'op', 2]],
    h: [['Work it out stop by stop. Getting off means take away; getting on means add.', 'Kira satu perhentian demi satu. Turun bermaksud tolak; naik bermaksud tambah.']],
    w: [
      ['After the first stop: 45 − 12 + 8 = 41.', 'Selepas perhentian pertama: 45 − 12 + 8 = 41.'],
      ['After the second stop: 41 + 15 = 56.', 'Selepas perhentian kedua: 41 + 15 = 56.'],
      ['56 pupils reach Taman Melati.', 'Seramai 56 orang murid tiba di Taman Melati.'],
    ],
  }),
  q('T1-4-K1', {
    sk: '4.3',
    ctx: [
      ['Mira takes RM10 to the school co-operative shop.', 'Mira membawa RM10 ke kedai koperasi sekolah.'],
      ['She buys one book and one ball for her little brother.', 'Dia membeli sebuah buku dan sebiji bola untuk adiknya.'],
      ['Today, the shop gives RM1 off to anyone who buys two things.', 'Hari ini, kedai itu memberi potongan RM1 kepada sesiapa yang membeli dua barang.'],
    ],
    p: ['How much money does Mira have left?', 'Berapakah baki wang Mira?'],
    fig: {
      kind: 'stall', level: 'primary', cloth: '#2F86E0',
      items: [
        { obj: 'book', n: 3, stack: true, s: 0.95, col: '#E0559A', name: L('Book', 'Buku'), tag: 'RM4' },
        { obj: 'ball', n: 3, s: 0.8, col: '#FFB938', name: L('Ball', 'Bola'), tag: 'RM5' },
        { obj: 'pencil', n: 3, s: 0.95, cols: 3, name: L('Pencil', 'Pensel'), tag: 'RM2' },
      ],
      sign: { title: L('TODAY ONLY', 'HARI INI SAHAJA'), lines: [L('RM1 off when you buy 2 things', 'Potongan RM1 jika beli 2 barang')], color: 0 },
    },
    a: 'RM2', o: [['RM1', 'cond', 3], ['RM8', 'read', 'q'], ['RM5', 'pick', 2]],
    h: [['Find the prices of the book and the ball on the tags.', 'Cari harga buku dan bola pada tanda harga.'], ['Take away the RM1 off, then find what is left from RM10.', 'Tolak potongan RM1, kemudian cari baki daripada RM10.']],
    w: [
      ['Book + ball = RM4 + RM5 = RM9.', 'Buku + bola = RM4 + RM5 = RM9.'],
      ['With RM1 off, Mira pays RM9 − RM1 = RM8.', 'Dengan potongan RM1, Mira membayar RM9 − RM1 = RM8.'],
      ['Money left = RM10 − RM8 = RM2.', 'Baki wang = RM10 − RM8 = RM2.'],
    ],
  }),
  q('T1-5-K1', {
    sk: '5.3',
    ctx: [
      ['The card shows Aiman’s activities for one week.', 'Kad menunjukkan aktiviti Aiman untuk satu minggu.'],
      ['Today is Tuesday.', 'Hari ini hari Selasa.'],
      ['It rained, so this week’s football is moved to the day after its usual day.', 'Hujan turun, jadi bola sepak minggu ini dipindahkan ke hari selepas hari biasanya.'],
    ],
    p: ['How many days from today until football this week?', 'Berapa hari lagi dari hari ini sehingga bola sepak minggu ini?'],
    fig: {
      kind: 'card', level: 'primary', cards: [{
        title: L('Aiman’s week', 'Minggu Aiman'), color: 2, align: ['l', 'l'], size: 0.44,
        rows: [
          [L('Monday', 'Isnin'), L('Swimming', 'Berenang')],
          [L('Wednesday', 'Rabu'), L('Library', 'Perpustakaan')],
          [L('Thursday', 'Khamis'), L('Football', 'Bola sepak')],
          [L('Saturday', 'Sabtu'), L('Visit Grandma', 'Melawat nenek')],
        ],
      }],
    },
    a: ['3 days', '3 hari'], o: [[['2 days', '2 hari'], 'cond', 3], [['4 days', '4 hari'], 'count', 'q'], [['1 day', '1 hari'], 'pick', 'fig']],
    h: [['Find football on the card, then move it one day later.', 'Cari bola sepak pada kad, kemudian pindahkan sehari kemudian.'], ['Count on from Tuesday, but do not count today.', 'Kira dari hari Selasa, tetapi jangan kira hari ini.']],
    w: [
      ['Football is usually on Thursday, so this week it is on Friday.', 'Bola sepak biasanya pada hari Khamis, jadi minggu ini pada hari Jumaat.'],
      ['From Tuesday: Wednesday (1), Thursday (2), Friday (3).', 'Dari Selasa: Rabu (1), Khamis (2), Jumaat (3).'],
      ['Football is in 3 days.', 'Bola sepak 3 hari lagi.'],
    ],
  }),
  q('T1-6-K1', {
    sk: '6.2',
    ctx: [
      ['Adik uses two balances to compare fruits and eggs.', 'Adik menggunakan dua neraca untuk membandingkan buah-buahan dan telur.'],
      ['On the first balance, 1 durian balances 4 apples.', 'Pada neraca pertama, 1 biji durian seimbang dengan 4 biji epal.'],
      ['On the second balance, 1 apple balances 3 eggs.', 'Pada neraca kedua, 1 biji epal seimbang dengan 3 biji telur.'],
    ],
    p: ['How many eggs will balance 1 durian?', 'Berapakah bilangan telur yang akan seimbang dengan 1 biji durian?'],
    fig: {
      kind: 'balances', pairs: [
        { left: [{ icon: 'durian' }], right: [{ icon: 'apple', n: 4 }], caption: L('Balance 1', 'Neraca 1') },
        { left: [{ icon: 'apple' }], right: [{ icon: 'egg', n: 3 }], caption: L('Balance 2', 'Neraca 2') },
      ],
    },
    a: '12', o: [['7', 'op', 3], ['4', 'read', 'q'], ['3', 'step', 2]],
    h: [['Each apple can be swapped for 3 eggs.', 'Setiap biji epal boleh ditukar dengan 3 biji telur.'], ['The durian balances 4 apples, so swap all 4 apples.', 'Durian seimbang dengan 4 biji epal, jadi tukar keempat-empat biji epal itu.']],
    w: [
      ['1 durian balances 4 apples.', '1 biji durian seimbang dengan 4 biji epal.'],
      ['Each apple balances 3 eggs: 3 + 3 + 3 + 3 = 12.', 'Setiap biji epal seimbang dengan 3 biji telur: 3 + 3 + 3 + 3 = 12.'],
      ['1 durian balances 12 eggs.', '1 biji durian seimbang dengan 12 biji telur.'],
    ],
  }),
]

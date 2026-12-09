import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T6.js'

/* Tahun 6 · KSSR Matematik (Semakan 2017) */
const recess = {
  kind: 'pie', show: 'deg', parts: [
    { v: 40, label: L('Reading', 'Membaca') },
    { v: 20, label: L('Football', 'Bola sepak') },
    { v: 10, label: L('Badminton', 'Badminton') },
    { v: 10, label: L('Chess', 'Catur') },
  ],
}
const hex = { A: [3, 0], B: [1.5, 2.598], C: [-1.5, 2.598], D: [-3, 0], E: [-1.5, -2.598], F: [1.5, -2.598] }
const LIKELY = {
  imp: ['Impossible', 'Mustahil'],
  less: ['Less likely', 'Kurang berkemungkinan'],
  eq: ['Equally likely', 'Sama berkemungkinan'],
  more: ['More likely', 'Lebih berkemungkinan'],
  sure: ['Certain', 'Pasti'],
}

export default [
  // ---- Bab 1 · Nombor bulat dan operasi asas
  q('T6-1-01', {
    sk: '1.1', p: ['Write 2.45 million as a whole number.', 'Tulis 2.45 juta sebagai nombor bulat.'],
    a: '2 450 000', o: [['245 000', 'dec'], ['2 045 000', 'zero'], ['24 500 000', 'dec']],
    h: ['1 million = 1 000 000. Multiply 2.45 by it.', '1 juta = 1 000 000. Darab 2.45 dengannya.'],
    w: ['2.45 × 1 000 000 = 2 450 000.', '2.45 × 1 000 000 = 2 450 000.'],
  }),
  q('T6-1-02', {
    sk: '1.2', p: ['What is {3}/{4} of a million?', 'Berapakah {3}/{4} daripada sejuta?'],
    a: '750 000', o: [['75 000', 'zero'], ['250 000', 'compl'], ['7 500 000', 'place']],
    h: ['{1}/{4} of 1 000 000 is 250 000.', '{1}/{4} daripada 1 000 000 ialah 250 000.'],
    w: ['3 × 250 000 = 750 000.', '3 × 250 000 = 750 000.'],
  }),
  q('T6-1-03', {
    sk: '1.3', p: ['Which is a composite number?', 'Yang manakah nombor gubahan?'],
    a: '51', o: [['47', 'fact'], ['53', 'fact'], ['59', 'fact']],
    h: ['A composite number has more than two factors. Try dividing by 3.', 'Nombor gubahan ada lebih daripada dua faktor. Cuba bahagi dengan 3.'],
    w: ['51 = 3 × 17, so it has factors 1, 3, 17, 51. 47, 53 and 59 are prime.', '51 = 3 × 17, jadi faktornya 1, 3, 17, 51. 47, 53 dan 59 ialah nombor perdana.'],
  }),
  q('T6-1-04', {
    sk: '1.1', p: ['Write 6 348 271 in millions, correct to one decimal place.', 'Tulis 6 348 271 dalam juta, betul kepada satu tempat perpuluhan.'],
    a: ['6.3 million', '6.3 juta'], o: [[['6.4 million', '6.4 juta'], 'round'], [['63 million', '63 juta'], 'dec'], [['6.35 million', '6.35 juta'], 'round']],
    h: ['6 348 271 = 6.348271 million. Round to one decimal place.', '6 348 271 = 6.348271 juta. Bundarkan kepada satu tempat perpuluhan.'],
    w: ['The second decimal digit is 4, so 6.348… rounds to 6.3 million.', 'Digit perpuluhan kedua ialah 4, jadi 6.348… dibundarkan kepada 6.3 juta.'],
  }),
  q('T6-1-05', {
    sk: '1.2', p: ['Add.', 'Tambah.'], m: ['1.2 million + 850 000', '1.2 juta + 850 000'],
    a: '2 050 000', o: [['2 005 000', 'zero'], ['9 700 000', 'place'], ['1 285 000', 'place']],
    h: ['Write 1.2 million in full first.', 'Tulis 1.2 juta secara penuh dahulu.'],
    w: ['1 200 000 + 850 000 = 2 050 000 (2.05 million).', '1 200 000 + 850 000 = 2 050 000 (2.05 juta).'],
  }),
  q('T6-1-06', {
    sk: '1.4', p: ['A state has 3.6 million people. {1}/{4} of them are children. How many children are there?', 'Sebuah negeri mempunyai 3.6 juta penduduk. {1}/{4} daripadanya kanak-kanak. Berapa orang kanak-kanak?'],
    a: '900 000', o: [['90 000', 'zero'], ['2 700 000', 'compl'], ['9 000 000', 'place']],
    h: ['3.6 million = 3 600 000. Divide by 4.', '3.6 juta = 3 600 000. Bahagi dengan 4.'],
    w: ['3 600 000 ÷ 4 = 900 000.', '3 600 000 ÷ 4 = 900 000.'],
  }),

  // ---- Bab 2 · Pecahan, perpuluhan dan peratus
  q('T6-2-01', {
    sk: '2.1', p: ['Divide.', 'Bahagi.'], m: '{3}/{4} ÷ 6',
    a: '{1}/{8}', o: [['{9}/{2}', 'op'], ['{8}/{1}', 'inv'], ['{1}/{4}', 'frac']],
    h: ['÷ 6 is the same as × {1}/{6}.', '÷ 6 sama dengan × {1}/{6}.'],
    w: ['{3}/{4} × {1}/{6} = {3}/{24} = {1}/{8}.', '{3}/{4} × {1}/{6} = {3}/{24} = {1}/{8}.'],
  }),
  q('T6-2-02', {
    sk: '2.1', p: ['Divide.', 'Bahagi.'], m: '2 {2}/{5} ÷ 4',
    a: '{3}/{5}', o: [['2 {1}/{10}', 'frac'], ['9 {3}/{5}', 'op'], ['{5}/{3}', 'inv']],
    h: ['Change to an improper fraction first.', 'Tukar kepada pecahan tak wajar dahulu.'],
    w: ['2 {2}/{5} = {12}/{5}. {12}/{5} ÷ 4 = {12}/{20} = {3}/{5}.', '2 {2}/{5} = {12}/{5}. {12}/{5} ÷ 4 = {12}/{20} = {3}/{5}.'],
  }),
  q('T6-2-03', {
    sk: '2.2', p: ['Multiply.', 'Darab.'], m: '0.36 × 0.5',
    a: '0.18', o: [['1.8', 'dec'], ['0.018', 'dec'], ['0.72', 'op']],
    h: ['36 × 5 = 180. Count the decimal places: 2 + 1 = 3.', '36 × 5 = 180. Kira tempat perpuluhan: 2 + 1 = 3.'],
    w: ['0.180 = 0.18. (Multiplying by 0.5 halves it.)', '0.180 = 0.18. (Darab 0.5 bermaksud separuh.)'],
  }),
  q('T6-2-04', {
    sk: '2.2', p: ['Divide.', 'Bahagi.'], m: '4.8 ÷ 0.6',
    a: '8', o: [['0.8', 'dec'], ['80', 'dec'], ['2.88', 'op']],
    h: ['Multiply both by 10: 48 ÷ 6.', 'Darab kedua-duanya dengan 10: 48 ÷ 6.'],
    w: ['4.8 ÷ 0.6 = 48 ÷ 6 = 8.', '4.8 ÷ 0.6 = 48 ÷ 6 = 8.'],
  }),
  q('T6-2-05', {
    sk: '2.3', p: ['A school bag’s price rose from RM40 to RM50. What is the percentage increase?', 'Harga sebuah beg sekolah naik daripada RM40 kepada RM50. Berapakah peratus kenaikan?'],
    a: '25%', o: [['20%', 'pct'], ['10%', 'pct'], ['125%', 'pct']],
    h: ['Increase ÷ ORIGINAL price × 100%.', 'Kenaikan ÷ harga ASAL × 100%.'],
    w: ['RM10 ÷ RM40 × 100% = 25%. (Dividing by RM50 gives 20%, the wrong base.)', 'RM10 ÷ RM40 × 100% = 25%. (Membahagi dengan RM50 memberi 20%, asas yang salah.)'],
  }),
  q('T6-2-06', {
    sk: '2.4', p: ['Calculate.', 'Hitung.'], m: '2.4 + {3}/{5} × 2',
    a: '3.6', o: [['6', 'bodmas'], ['3', 'read'], ['4.8', 'bodmas']],
    h: ['Multiply first. {3}/{5} = 0.6.', 'Darab dahulu. {3}/{5} = 0.6.'],
    w: ['0.6 × 2 = 1.2. 2.4 + 1.2 = 3.6.', '0.6 × 2 = 1.2. 2.4 + 1.2 = 3.6.'],
  }),

  // ---- Bab 3 · Wang
  q('T6-3-01', {
    sk: '3.1', p: ['A trader buys a fan for RM80 and sells it for RM104. What is the percentage profit?', 'Seorang peniaga membeli sebuah kipas dengan harga RM80 dan menjualnya RM104. Berapakah peratus keuntungan?'],
    a: '30%', o: [['24%', 'pct'], ['23%', 'pct'], ['130%', 'pct']],
    h: ['Profit ÷ COST price × 100%.', 'Untung ÷ harga KOS × 100%.'],
    w: ['Profit = RM24. RM24 ÷ RM80 × 100% = 30%.', 'Untung = RM24. RM24 ÷ RM80 × 100% = 30%.'],
  }),
  q('T6-3-02', {
    sk: '3.1', p: ['Shoes priced at RM120 have a 15% discount. What is the price after the discount?', 'Kasut berharga RM120 diberi diskaun 15%. Berapakah harga selepas diskaun?'],
    a: 'RM102', o: [['RM18', 'read'], ['RM105', 'pct'], ['RM138', 'op']],
    h: ['Find 15% of RM120, then take it away.', 'Cari 15% daripada RM120, kemudian tolak.'],
    w: ['15% of RM120 = RM18. RM120 − RM18 = RM102.', '15% daripada RM120 = RM18. RM120 − RM18 = RM102.'],
  }),
  q('T6-3-03', {
    sk: '3.1', p: ['A restaurant bill is RM50 before a 6% service tax. How much is paid?', 'Bil sebuah restoran ialah RM50 sebelum cukai perkhidmatan 6%. Berapakah jumlah bayaran?'],
    a: 'RM53', o: [['RM56', 'pct'], ['RM3', 'read'], ['RM47', 'op']],
    h: ['6% of RM50 = ?', '6% daripada RM50 = ?'],
    w: ['6% of RM50 = RM3. RM50 + RM3 = RM53.', '6% daripada RM50 = RM3. RM50 + RM3 = RM53.'],
  }),
  q('T6-3-04', {
    sk: '3.1', p: ['Puan Mala borrows RM5000 at 4% simple interest a year for 3 years. How much interest does she pay?', 'Puan Mala meminjam RM5000 dengan faedah mudah 4% setahun selama 3 tahun. Berapakah faedah yang dibayar?'],
    a: 'RM600', o: [['RM200', 'interest'], ['RM5600', 'read'], ['RM60', 'pct']],
    h: ['Interest for 1 year × 3.', 'Faedah setahun × 3.'],
    w: ['4% of RM5000 = RM200 a year. 3 × RM200 = RM600.', '4% daripada RM5000 = RM200 setahun. 3 × RM200 = RM600.'],
  }),
  q('T6-3-05', {
    sk: '3.2', p: ['What is the money you pay regularly to an insurance company for protection called?', 'Apakah nama wang yang dibayar secara berkala kepada syarikat insurans untuk perlindungan?'],
    a: ['Premium', 'Premium'], o: [[['Claim', 'Tuntutan'], 'tax'], [['Dividend', 'Dividen'], 'tax'], [['Discount', 'Diskaun'], 'tax']],
    h: ['A claim is what the company pays YOU when something happens.', 'Tuntutan ialah wang yang dibayar syarikat KEPADA ANDA apabila berlaku sesuatu.'],
    w: ['You pay a premium (in takaful, a contribution). If a loss happens, you make a claim.', 'Anda membayar premium (dalam takaful, caruman). Jika berlaku kerugian, anda membuat tuntutan.'],
  }),

  // ---- Bab 4 · Masa dan waktu
  q('T6-4-01', {
    sk: '4.1', p: ['Malaysia is 8 hours ahead of London (GMT). It is 3:00 p.m. in Kuala Lumpur. What time is it in London?', 'Malaysia 8 jam lebih awal daripada London (GMT). Waktu di Kuala Lumpur ialah 3:00 p.m. Pukul berapakah di London?'],
    fig: { kind: 'clock', h: 3, m: 0, label: 'Kuala Lumpur' },
    a: '7:00 a.m.', o: [['11:00 p.m.', 'time'], ['7:00 p.m.', 'time'], ['5:00 a.m.', 'time']],
    h: ['Ahead means Malaysia’s clock shows a later time. Go back 8 hours.', 'Lebih awal bermaksud jam Malaysia menunjukkan waktu kemudian. Undur 8 jam.'],
    w: ['3:00 p.m. − 8 h = 7:00 a.m. the same day.', '3:00 p.m. − 8 j = 7:00 a.m. hari yang sama.'],
  }),
  q('T6-4-02', {
    sk: '4.1', p: ['Tokyo is 1 hour ahead of Malaysia. A flight leaves KLIA at 23:30 Malaysian time and takes 7 hours. What is the local time in Tokyo when it lands?', 'Tokyo 1 jam lebih awal daripada Malaysia. Sebuah pesawat berlepas dari KLIA pada 23:30 waktu Malaysia dan mengambil masa 7 jam. Pukul berapakah waktu tempatan di Tokyo semasa mendarat?'],
    fig: { kind: 'digital', times: ['23:30', '--:--'], labels: [L('KLIA (leaves)', 'KLIA (berlepas)'), L('Tokyo (lands)', 'Tokyo (mendarat)')] },
    a: '07:30', o: [['06:30', 'time'], ['05:30', 'time'], ['31:30', 'time']],
    h: ['Add the flight time, then change to Tokyo time.', 'Tambah masa penerbangan, kemudian tukar kepada waktu Tokyo.'],
    w: ['23:30 + 7 h = 06:30 Malaysian time (next day). Tokyo is 1 h ahead: 07:30.', '23:30 + 7 j = 06:30 waktu Malaysia (keesokan hari). Tokyo 1 j lebih awal: 07:30.'],
  }),
  q('T6-4-03', {
    sk: '4.1', p: ['World time zones are measured from which line of longitude?', 'Zon waktu dunia diukur dari garis bujur yang manakah?'],
    a: ['Greenwich Meridian (0°)', 'Meridian Greenwich (0°)'], o: [[['The Equator', 'Khatulistiwa'], 'read'], [['Tropic of Cancer', 'Garisan Sartan'], 'read'], [['Longitude 100° E', 'Garis bujur 100° T'], 'read']],
    h: ['The Equator is a line of latitude, not longitude.', 'Khatulistiwa ialah garis lintang, bukan garis bujur.'],
    w: ['Time zones are counted from the Greenwich Meridian, 0°. Each 15° of longitude is about 1 hour.', 'Zon waktu dikira dari Meridian Greenwich, 0°. Setiap 15° garis bujur kira-kira 1 jam.'],
  }),

  // ---- Bab 5 · Ukuran dan sukatan
  q('T6-5-01', {
    sk: '5.1', p: ['24.5 ℓ of water exactly fills 7 identical bottles. What is the volume of one bottle, in mℓ?', '24.5 ℓ air memenuhi tepat 7 botol yang sama. Berapakah isi padu sebuah botol, dalam mℓ?'],
    a: '3500 mℓ', o: [['350 mℓ', 'unit'], ['3.5 mℓ', 'unit'], ['171 500 mℓ', 'op']],
    h: ['24.5 ℓ = 24 500 mℓ.', '24.5 ℓ = 24 500 mℓ.'],
    w: ['24 500 ÷ 7 = 3500 mℓ (3.5 ℓ).', '24 500 ÷ 7 = 3500 mℓ (3.5 ℓ).'],
  }),
  q('T6-5-02', {
    sk: '5.1', p: ['Four parcels weigh 8.6 kg in total. Three of them weigh 1.85 kg each. How heavy is the fourth?', 'Empat bungkusan berjisim 8.6 kg semuanya. Tiga daripadanya berjisim 1.85 kg setiap satu. Berapakah jisim bungkusan keempat?'],
    a: '3.05 kg', o: [['3.5 kg', 'dec'], ['6.75 kg', 'read'], ['2.95 kg', 'regroup']],
    h: ['3 × 1.85 kg first.', '3 × 1.85 kg dahulu.'],
    w: ['3 × 1.85 = 5.55 kg. 8.6 − 5.55 = 3.05 kg.', '3 × 1.85 = 5.55 kg. 8.6 − 5.55 = 3.05 kg.'],
  }),
  q('T6-5-03', {
    sk: '5.1', p: ['A trader weighs some durians. How many more kilograms are needed to make 5 kg?', 'Seorang peniaga menimbang beberapa biji durian. Berapa kilogram lagi diperlukan untuk menjadikannya 5 kg?'],
    fig: { kind: 'dial', max: 4, step: 1, minor: 4, value: 2.75, unit: 'kg', item: 'durian' },
    a: '2.25 kg', o: [['2.75 kg', 'read'], ['3.25 kg', 'regroup'], ['2.5 kg', 'scale']],
    h: ['Each small mark is 0.25 kg.', 'Setiap tanda kecil ialah 0.25 kg.'],
    w: ['The scale shows 2.75 kg. 5 − 2.75 = 2.25 kg.', 'Skala menunjukkan 2.75 kg. 5 − 2.75 = 2.25 kg.'],
  }),
  q('T6-5-04', {
    sk: '5.1', p: ['A rope is 12 m long. {2}/{5} of it is used for a tent and then 1.8 m for a flag. How much rope is left?', 'Seutas tali panjangnya 12 m. {2}/{5} daripadanya digunakan untuk khemah dan 1.8 m untuk bendera. Berapakah baki tali?'],
    a: '5.4 m', o: [['6.6 m', 'read'], ['8.4 m', 'compl'], ['3 m', 'frac']],
    h: ['{2}/{5} of 12 m = 4.8 m.', '{2}/{5} daripada 12 m = 4.8 m.'],
    w: ['12 − 4.8 − 1.8 = 5.4 m.', '12 − 4.8 − 1.8 = 5.4 m.'],
  }),

  // ---- Bab 6 · Ruang
  q('T6-6-01', {
    sk: '6.1', p: ['The shape is a regular hexagon. Find x.', 'Bentuk itu heksagon sekata. Cari x.'],
    fig: { kind: 'geo', names: false, P: hex, polys: [{ v: 'ABCDEF', color: 3 }], angles: [{ v: 'FAB', label: 'x', color: 0 }], marks: [{ v: 'AB' }, { v: 'BC' }, { v: 'CD' }, { v: 'DE' }, { v: 'EF' }, { v: 'FA' }] },
    a: '120°', o: [['60°', 'angle'], ['108°', 'shape'], ['720°', 'angle']],
    h: ['Split the hexagon into 4 triangles from one corner: sum of angles = 4 × 180°.', 'Bahagikan heksagon kepada 4 segi tiga dari satu bucu: jumlah sudut = 4 × 180°.'],
    w: ['Sum = 720°. 720° ÷ 6 = 120°.', 'Jumlah = 720°. 720° ÷ 6 = 120°.'],
  }),
  q('T6-6-02', {
    sk: '6.2', p: ['O is the centre of the circle. Which line is a diameter?', 'O ialah pusat bulatan. Garis manakah diameter?'],
    fig: { kind: 'geo', P: { O: [0, 0], B: [-3, 0], C: [3, 0], D: [-1.5, 2.598], E: [2.121, -2.121], F: [-2.121, -2.121] }, circles: [{ c: 'O', r: 3, color: 1 }], segs: [{ v: 'BC', color: 0 }, { v: 'OD', color: 2 }, { v: 'EF', color: 4 }], dots: ['O'], namepos: { O: 's', B: 'w', C: 'e' } },
    a: 'BC', o: [['OD', 'circle'], ['EF', 'circle']],
    h: ['A diameter goes straight through the centre.', 'Diameter melalui pusat bulatan.'],
    w: ['BC passes through O from edge to edge: a diameter. OD is a radius; EF is a chord.', 'BC melalui O dari tepi ke tepi: diameter. OD ialah jejari; EF ialah perentas.'],
  }),
  q('T6-6-03', {
    sk: '6.2', p: ['The diameter of a bicycle wheel is 64 cm. What is its radius?', 'Diameter sebuah roda basikal ialah 64 cm. Berapakah jejarinya?'],
    a: '32 cm', o: [['128 cm', 'circle'], ['64 cm', 'read'], ['16 cm', 'circle']],
    h: ['Radius = diameter ÷ 2.', 'Jejari = diameter ÷ 2.'],
    w: ['64 ÷ 2 = 32 cm.', '64 ÷ 2 = 32 cm.'],
  }),
  q('T6-6-04', {
    sk: '6.3', p: ['PQRS is a square and RST is an equilateral triangle. Find angle QRT.', 'PQRS ialah segi empat sama dan RST ialah segi tiga sama sisi. Cari sudut QRT.'],
    fig: { kind: 'geo', P: { P: [0, 0], Q: [3, 0], R: [3, 3], S: [0, 3], T: [1.5, 5.598] }, polys: [{ v: 'PQRS', color: 1 }, { v: 'SRT', color: 2 }], angles: [{ v: 'QRT', label: '?', color: 0, r: 0.5 }], marks: [{ v: 'RT' }, { v: 'TS' }, { v: 'SR' }] },
    a: '150°', o: [['120°', 'angle'], ['60°', 'angle'], ['90°', 'angle']],
    h: ['Angle QRS is 90° (square) and angle SRT is 60° (equilateral).', 'Sudut QRS ialah 90° (segi empat sama) dan sudut SRT ialah 60° (sama sisi).'],
    w: ['90° + 60° = 150°.', '90° + 60° = 150°.'],
  }),

  // ---- Bab 7 · Koordinat, nisbah dan kadaran
  q('T6-7-01', {
    sk: '7.1', p: ['On the map, 1 unit is 50 m. How far is the surau from the canteen?', 'Pada peta, 1 unit ialah 50 m. Berapakah jarak surau dari kantin?'],
    fig: { kind: 'plot', x: [0, 6, 1], y: [0, 5, 1], points: [{ at: [2, 4], label: 'Surau', color: 2 }, { at: [2, 1], label: L('Canteen', 'Kantin'), color: 0 }], guides: [{ pts: [[2, 1], [2, 4]] }] },
    a: '150 m', o: [['3 m', 'scale'], ['200 m', 'count'], ['250 m', 'coord']],
    h: ['Count the units between them, then × 50 m.', 'Kira unit antara keduanya, kemudian × 50 m.'],
    w: ['4 − 1 = 3 units. 3 × 50 m = 150 m.', '4 − 1 = 3 unit. 3 × 50 m = 150 m.'],
  }),
  q('T6-7-02', {
    sk: '7.2', p: ['Write 45 : 60 in its simplest form.', 'Tulis 45 : 60 dalam bentuk termudah.'],
    a: '3 : 4', o: [['4 : 3', 'ratio'], ['9 : 12', 'ratio'], ['3 : 7', 'ratio']],
    h: ['Divide both by their highest common factor, 15.', 'Bahagi kedua-duanya dengan faktor sepunya terbesar, 15.'],
    w: ['45 ÷ 15 = 3, 60 ÷ 15 = 4: 3 : 4. (9 : 12 can still be simplified.)', '45 ÷ 15 = 3, 60 ÷ 15 = 4: 3 : 4. (9 : 12 masih boleh dipermudahkan.)'],
  }),
  q('T6-7-03', {
    sk: '7.3', p: ['A kuih recipe uses flour and sugar in the ratio 5 : 2. Mak uses 350 g of flour. How much sugar does she need?', 'Resipi kuih menggunakan tepung dan gula dalam nisbah 5 : 2. Mak menggunakan 350 g tepung. Berapakah gula yang diperlukan?'],
    a: '140 g', o: [['875 g', 'inv'], ['70 g', 'prop'], ['490 g', 'read']],
    h: ['5 parts = 350 g. Find 1 part.', '5 bahagian = 350 g. Cari 1 bahagian.'],
    w: ['1 part = 70 g. Sugar = 2 parts = 140 g.', '1 bahagian = 70 g. Gula = 2 bahagian = 140 g.'],
  }),
  q('T6-7-04', {
    sk: '7.3', p: ['A car uses 6 ℓ of petrol to travel 75 km. How far can it travel on 10 ℓ?', 'Sebuah kereta menggunakan 6 ℓ petrol untuk perjalanan 75 km. Berapa jauhkah ia boleh bergerak dengan 10 ℓ?'],
    a: '125 km', o: [['79 km', 'op'], ['45 km', 'inv'], ['120 km', 'prop']],
    h: ['Distance for 1 ℓ: 75 ÷ 6.', 'Jarak bagi 1 ℓ: 75 ÷ 6.'],
    w: ['75 ÷ 6 = 12.5 km per ℓ. 12.5 × 10 = 125 km.', '75 ÷ 6 = 12.5 km per ℓ. 12.5 × 10 = 125 km.'],
  }),

  // ---- Bab 8 · Pengurusan data dan kebolehjadian
  q('T6-8-01', {
    sk: '8.1', p: ['The pie chart shows what 80 pupils do at recess. How many pupils play badminton?', 'Carta pai menunjukkan aktiviti 80 orang murid semasa rehat. Berapa orang murid bermain badminton?'],
    fig: recess, a: '10', o: [['45', 'read'], ['20', 'data'], ['8', 'frac']],
    h: ['45° is {1}/{8} of the full 360°.', '45° ialah {1}/{8} daripada 360°.'],
    w: ['{1}/{8} × 80 = 10 pupils.', '{1}/{8} × 80 = 10 orang murid.'],
  }),
  q('T6-8-02', {
    sk: '8.1', p: ['What fraction of the pupils play football?', 'Berapakah pecahan murid yang bermain bola sepak?'],
    fig: recess, a: '{1}/{4}', o: [['{1}/{8}', 'data'], ['{9}/{10}', 'frac'], ['{1}/{2}', 'data']],
    h: ['90° out of 360°.', '90° daripada 360°.'],
    w: ['{90}/{360} = {1}/{4}.', '{90}/{360} = {1}/{4}.'],
  }),
  q('T6-8-03', {
    sk: '8.2', p: ['Mei takes one marble from the bag without looking. How likely is it to be blue?', 'Mei mengambil sebiji guli dari beg tanpa melihat. Apakah kebolehjadian guli itu biru?'],
    fig: { kind: 'count', groups: [{ n: 7, icon: 'marble', cols: 4, color: 0 }, { n: 1, icon: 'marble', color: 1 }], gap: 0.9 },
    a: LIKELY.less, o: [[LIKELY.imp, 'prob'], [LIKELY.eq, 'prob'], [LIKELY.more, 'prob']],
    h: ['Compare the number of blue marbles with the others.', 'Bandingkan bilangan guli biru dengan yang lain.'],
    w: ['Only 1 of 8 marbles is blue, so blue is less likely (but not impossible).', 'Hanya 1 daripada 8 guli biru, jadi biru kurang berkemungkinan (tetapi tidak mustahil).'],
  }),
  q('T6-8-04', {
    sk: '8.2', p: ['A normal dice is rolled. How likely is it to show a number less than 7?', 'Sebiji dadu biasa dilambung. Apakah kebolehjadian mendapat nombor kurang daripada 7?'],
    a: LIKELY.sure, o: [[LIKELY.more, 'prob'], [LIKELY.eq, 'prob'], [LIKELY.imp, 'prob']],
    h: ['What numbers are on a dice?', 'Apakah nombor pada dadu?'],
    w: ['Every face (1 to 6) is less than 7, so it is certain.', 'Setiap muka (1 hingga 6) kurang daripada 7, jadi ia pasti.'],
  }),
  q('T6-8-05', {
    sk: '8.2', p: ['The spinner is spun once. Compare landing on red with NOT landing on red.', 'Pemutar diputar sekali. Bandingkan berhenti pada merah dengan TIDAK berhenti pada merah.'],
    fig: { kind: 'pie', show: 'none', parts: [{ v: 1, label: L('Red', 'Merah'), color: '#F2603F' }, { v: 1, label: L('Blue', 'Biru'), color: '#2F86E0' }, { v: 1, label: L('Red', 'Merah'), color: '#F2603F' }, { v: 1, label: L('Green', 'Hijau'), color: '#1D8A69' }] },
    a: LIKELY.eq, o: [[LIKELY.more, 'prob'], [LIKELY.less, 'prob'], [LIKELY.sure, 'prob']],
    h: ['How many of the 4 equal parts are red?', 'Berapa daripada 4 bahagian sama berwarna merah?'],
    w: ['2 parts are red and 2 are not, so the two are equally likely.', '2 bahagian merah dan 2 bukan merah, jadi kedua-duanya sama berkemungkinan.'],
  }),
  ...KBAT,
]

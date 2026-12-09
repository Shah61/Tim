import { L } from '../../dsl.js'
import { q } from '../qdsl.js'
import KBAT from '../kbat/T1.js'

/* Tahun 1 · KSSR Matematik (Semakan 2017) */
export default [
  // ---- Bab 1 · Nombor bulat hingga 100
  q('T1-1-01', {
    sk: '1.1', p: ['Count the rambutans. How many are there?', 'Kira buah rambutan. Berapa biji semuanya?'],
    fig: { kind: 'count', groups: [{ n: 8, icon: 'rambutan', cols: 4 }] },
    a: '8', o: [['7', 'count'], ['9', 'count'], ['6', 'count']],
    h: ['Touch each rambutan once as you count.', 'Sentuh setiap rambutan sekali semasa mengira.'],
    w: ['4 on top and 4 below. 4 + 4 = 8.', '4 di atas dan 4 di bawah. 4 + 4 = 8.'],
  }),
  q('T1-1-02', {
    sk: '1.3', p: ['Which number is “forty-seven”?', 'Nombor manakah ialah “empat puluh tujuh”?'],
    a: '47', o: [['74', 'place'], ['407', 'zero'], ['40', 'read']],
    h: ['“Forty” is 4 tens. “Seven” is 7 ones.', '“Empat puluh” ialah 4 puluh. “Tujuh” ialah 7 sa.'],
    w: ['4 tens and 7 ones make 47.', '4 puluh dan 7 sa menjadi 47.'],
  }),
  q('T1-1-03', {
    sk: '1.4', p: ['What number goes in the green box?', 'Apakah nombor dalam kotak hijau?'],
    fig: { kind: 'numline', from: 30, to: 40, step: 1, hide: [36], boxes: [{ at: 36 }] },
    a: '36', o: [['35', 'order'], ['37', 'order'], ['46', 'place']],
    h: ['Count on from 30: 31, 32, 33…', 'Kira dari 30: 31, 32, 33…'],
    w: ['The box sits between 35 and 37, so it is 36.', 'Kotak itu di antara 35 dan 37, jadi nombornya 36.'],
  }),
  q('T1-1-04', {
    sk: '1.5', p: ['What number do the blocks show?', 'Apakah nombor yang ditunjukkan oleh blok?'],
    fig: { kind: 'blocks', t: 6, o: 3 },
    a: '63', o: [['36', 'place'], ['9', 'op'], ['603', 'zero']],
    h: ['Each long rod is 10. Each small cube is 1.', 'Setiap rod panjang ialah 10. Setiap kiub kecil ialah 1.'],
    w: ['6 tens = 60 and 3 ones = 3. 60 + 3 = 63.', '6 puluh = 60 dan 3 sa = 3. 60 + 3 = 63.'],
  }),
  q('T1-1-05', {
    sk: '1.7', p: ['Round 46 to the nearest ten.', 'Bundarkan 46 kepada puluh yang terdekat.'],
    fig: { kind: 'numline', from: 40, to: 50, step: 1, points: [{ at: 46, label: '46', color: 0 }] },
    a: '50', o: [['40', 'round'], ['45', 'round'], ['47', 'read']],
    h: ['Is 46 closer to 40 or to 50?', 'Adakah 46 lebih dekat dengan 40 atau 50?'],
    w: ['46 is 4 away from 50 and 6 away from 40, so it rounds to 50.', '46 berjarak 4 dari 50 dan 6 dari 40, jadi dibundarkan kepada 50.'],
  }),
  q('T1-1-06', {
    sk: '1.8', p: ['What comes next?', 'Apakah nombor seterusnya?'], m: '15, 20, 25, 30, …',
    a: '35', o: [['31', 'pattern'], ['40', 'pattern'], ['33', 'pattern']],
    h: ['How much does each number grow by?', 'Setiap nombor bertambah berapa?'],
    w: ['The numbers go up in fives. 30 + 5 = 35.', 'Nombor bertambah 5 setiap kali. 30 + 5 = 35.'],
  }),

  // ---- Bab 2 · Operasi asas
  q('T1-2-01', {
    sk: '2.1', p: ['How many apples are there altogether?', 'Berapakah jumlah epal semuanya?'],
    fig: { kind: 'count', groups: [{ n: 5, icon: 'apple', cols: 5, ring: true }, { n: 3, icon: 'apple', cols: 3, ring: true }], ops: ['+'] },
    a: '8', o: [['7', 'count'], ['2', 'op'], ['53', 'place']],
    h: ['Start at 5 and count on 3 more.', 'Mula dari 5 dan kira 3 lagi.'],
    w: ['5 + 3 = 8.', '5 + 3 = 8.'],
  }),
  q('T1-2-02', {
    sk: '2.1', p: ['Add.', 'Tambah.'], m: '47 + 25',
    a: '72', o: [['62', 'regroup'], ['612', 'place'], ['22', 'op']],
    h: ['7 + 5 = 12. Write 2 and carry 1 ten.', '7 + 5 = 12. Tulis 2 dan bawa 1 puluh.'],
    w: ['Ones: 7 + 5 = 12. Tens: 4 + 2 + 1 = 7. So 72.', 'Sa: 7 + 5 = 12. Puluh: 4 + 2 + 1 = 7. Jadi 72.'],
  }),
  q('T1-2-03', {
    sk: '2.2', p: ['Subtract.', 'Tolak.'], m: '63 − 28',
    a: '35', o: [['45', 'regroup'], ['91', 'op'], ['25', 'regroup']],
    h: ['You cannot take 8 from 3. Borrow 1 ten first.', 'Tidak boleh tolak 8 daripada 3. Pinjam 1 puluh dahulu.'],
    w: ['13 − 8 = 5 and 5 − 2 = 3, so 35.', '13 − 8 = 5 dan 5 − 2 = 3, jadi 35.'],
  }),
  q('T1-2-04', {
    sk: '2.5', p: ['There are 4 bags with 5 sweets in each. How many sweets?', 'Ada 4 beg dengan 5 biji gula-gula setiap satu. Berapa biji semuanya?'],
    fig: { kind: 'count', groups: [1, 2, 3, 4].map(() => ({ n: 5, icon: 'sweet', cols: 5, ring: true })), gap: 0.5 },
    a: '20', o: [['9', 'op'], ['15', 'count'], ['25', 'count']],
    h: ['Add 5 four times: 5, 10, 15, …', 'Tambah 5 empat kali: 5, 10, 15, …'],
    w: ['5 + 5 + 5 + 5 = 20.', '5 + 5 + 5 + 5 = 20.'],
  }),
  q('T1-2-05', {
    sk: '2.6', p: ['Mei Ling has 20 kuih. She gives 5 to each friend until none are left. How many friends get kuih?', 'Mei Ling ada 20 biji kuih. Dia beri 5 biji kepada setiap kawan sehingga habis. Berapa orang kawan dapat kuih?'],
    fig: { kind: 'numline', from: 0, to: 20, step: 1, every: 5, jumps: [{ from: 20, to: 15, label: '−5' }, { from: 15, to: 10, label: '−5' }, { from: 10, to: 5, label: '−5' }, { from: 5, to: 0, label: '−5' }] },
    a: '4', o: [['5', 'count'], ['15', 'op'], ['25', 'op']],
    h: ['Count the jumps of 5 back to 0.', 'Kira lompatan 5 ke belakang hingga 0.'],
    w: ['20 − 5 − 5 − 5 − 5 = 0. That is 4 jumps, so 4 friends.', '20 − 5 − 5 − 5 − 5 = 0. Ada 4 lompatan, jadi 4 orang kawan.'],
  }),
  q('T1-2-06', {
    sk: '2.4', p: ['Ahmad has 36 marbles. Ravi gives him 18 more. How many marbles does Ahmad have now?', 'Ahmad ada 36 biji guli. Ravi memberinya 18 biji lagi. Berapa biji guli Ahmad sekarang?'],
    a: '54', o: [['44', 'regroup'], ['18', 'op'], ['414', 'place']],
    h: ['“Gives him more” means add.', '“Memberi lagi” bermaksud tambah.'],
    w: ['36 + 18: 6 + 8 = 14, carry 1; 3 + 1 + 1 = 5. So 54.', '36 + 18: 6 + 8 = 14, bawa 1; 3 + 1 + 1 = 5. Jadi 54.'],
  }),

  // ---- Bab 3 · Pecahan
  q('T1-3-01', {
    sk: '3.1', p: ['Which shape is one half (½) shaded?', 'Bentuk manakah berlorek separuh (½)?'],
    fig: { kind: 'frac', items: [{ shape: 'circle', n: 2, shaded: 1, label: 'A' }, { shape: 'rect', n: 4, shaded: 1, label: 'B' }, { shape: 'circle', n: 4, shaded: 3, label: 'C' }, { shape: 'rect', n: 3, shaded: 1, label: 'D' }] },
    all: ['A', 'B', 'C', 'D'], a: 'A', mis: { B: 'frac', C: 'compl', D: 'frac' },
    h: ['Half means 2 equal parts with 1 shaded.', 'Separuh bermaksud 2 bahagian sama dengan 1 berlorek.'],
    w: ['A has 2 equal parts and 1 is shaded: that is ½.', 'A ada 2 bahagian sama dan 1 berlorek: itulah ½.'],
  }),
  q('T1-3-02', {
    sk: '3.1', p: ['What fraction is shaded?', 'Apakah pecahan yang berlorek?'],
    fig: { kind: 'frac', items: [{ shape: 'square', rows: 2, cols: 2, shaded: [0] }], size: 3.2 },
    a: '{1}/{4}', o: [['{1}/{2}', 'frac'], ['{3}/{4}', 'compl'], ['{4}/{1}', 'inv']],
    h: ['How many equal parts? How many are shaded?', 'Berapa bahagian sama? Berapa yang berlorek?'],
    w: ['4 equal parts, 1 shaded: one quarter, {1}/{4}.', '4 bahagian sama, 1 berlorek: suku, {1}/{4}.'],
  }),
  q('T1-3-03', {
    sk: '3.1', p: ['Half of these durians go to Atuk. How many durians does Atuk get?', 'Separuh daripada durian ini untuk Atuk. Berapa biji durian Atuk dapat?'],
    fig: { kind: 'count', groups: [{ n: 4, icon: 'durian', cols: 2, ring: true }, { n: 4, icon: 'durian', cols: 2, ring: true }], s: 1.1 },
    a: '4', o: [['2', 'frac'], ['8', 'read'], ['16', 'op']],
    h: ['Split the durians into 2 equal groups.', 'Bahagikan durian kepada 2 kumpulan sama banyak.'],
    w: ['8 split into 2 equal groups is 4 and 4.', '8 dibahagi kepada 2 kumpulan sama ialah 4 dan 4.'],
  }),
  q('T1-3-04', {
    sk: '3.2', p: ['A roti canai is cut into 4 equal pieces. Aina eats 1 piece. What fraction is left?', 'Sekeping roti canai dipotong kepada 4 bahagian sama. Aina makan 1 bahagian. Berapakah pecahan yang tinggal?'],
    fig: { kind: 'frac', items: [{ shape: 'circle', n: 4, shaded: [1, 2, 3], color: 3 }], size: 3.2 },
    a: '{3}/{4}', o: [['{1}/{4}', 'compl'], ['{1}/{2}', 'frac'], ['{4}/{3}', 'inv']],
    h: ['4 pieces take away 1 piece.', '4 bahagian tolak 1 bahagian.'],
    w: ['3 of the 4 equal pieces are left: {3}/{4}.', '3 daripada 4 bahagian sama yang tinggal: {3}/{4}.'],
  }),
  q('T1-3-05', {
    sk: '3.1', p: ['Same cake. Which is bigger: one half or one quarter?', 'Kek yang sama. Yang mana lebih besar: separuh atau suku?'],
    fig: { kind: 'frac', items: [{ shape: 'circle', n: 2, shaded: 1, label: '½' }, { shape: 'circle', n: 4, shaded: 1, label: '¼' }] },
    a: ['One half', 'Separuh'], o: [[['One quarter', 'Suku'], 'frac'], [['They are the same', 'Sama besar'], 'frac']],
    h: ['Look at the shaded parts in the picture.', 'Lihat bahagian berlorek dalam gambar.'],
    w: ['Cutting into fewer parts makes each part bigger, so ½ is bigger than ¼.', 'Dipotong kepada lebih sedikit bahagian, setiap bahagian lebih besar. Jadi ½ lebih besar daripada ¼.'],
  }),

  // ---- Bab 4 · Wang
  q('T1-4-01', {
    sk: '4.1', p: ['How much money is there?', 'Berapakah jumlah wang ini?'],
    fig: { kind: 'money', items: ['50s', '20s', '20s', '10s'] },
    a: 'RM1', o: [['90 sen', 'money'], ['4 sen', 'count'], ['80 sen', 'money']],
    h: ['Add the coins: 50 + 20 + 20 + 10.', 'Tambah syiling: 50 + 20 + 20 + 10.'],
    w: ['50 + 20 + 20 + 10 = 100 sen, and 100 sen = RM1.', '50 + 20 + 20 + 10 = 100 sen, dan 100 sen = RM1.'],
  }),
  q('T1-4-02', {
    sk: '4.1', p: ['How much money is there?', 'Berapakah jumlah wang ini?'],
    fig: { kind: 'money', items: ['RM5', 'RM1', 'RM1', 'RM1'] },
    a: 'RM8', o: [['RM4', 'count'], ['RM7', 'money'], ['RM10', 'money']],
    h: ['Start with RM5, then count on the RM1 notes.', 'Mula dengan RM5, kemudian kira wang kertas RM1.'],
    w: ['RM5 + RM1 + RM1 + RM1 = RM8.', 'RM5 + RM1 + RM1 + RM1 = RM8.'],
  }),
  q('T1-4-03', {
    sk: '4.1', p: ['Which coins make 50 sen?', 'Syiling manakah berjumlah 50 sen?'],
    a: '20 sen + 20 sen + 10 sen', o: [['20 sen + 20 sen + 5 sen', 'fact'], ['10 sen + 10 sen + 20 sen', 'fact'], ['50 sen + 10 sen', 'money']],
    h: ['Add each group. Which one gives exactly 50?', 'Tambah setiap kumpulan. Yang mana tepat 50?'],
    w: ['20 + 20 + 10 = 50.', '20 + 20 + 10 = 50.'],
  }),
  q('T1-4-04', {
    sk: '4.3', p: ['Siti has RM10. She buys a storybook for RM6. How much money is left?', 'Siti ada RM10. Dia membeli buku cerita berharga RM6. Berapakah baki wangnya?'],
    a: 'RM4', o: [['RM16', 'op'], ['RM6', 'read'], ['RM3', 'fact']],
    h: ['“Left” means take away.', '“Baki” bermaksud tolak.'],
    w: ['RM10 − RM6 = RM4.', 'RM10 − RM6 = RM4.'],
  }),
  q('T1-4-05', {
    sk: '4.2', p: ['Which is a good way to save money?', 'Manakah cara yang baik untuk menyimpan wang?'],
    a: ['Put some pocket money into a tabung every week', 'Masukkan sedikit wang saku ke dalam tabung setiap minggu'],
    o: [[['Spend all of it at the canteen', 'Belanjakan semuanya di kantin'], 'read'], [['Keep it loose in your pocket', 'Simpan di dalam poket begitu sahaja'], 'read'], [['Buy a new toy every day', 'Beli mainan baharu setiap hari'], 'read']],
    h: ['Saving means keeping some money for later.', 'Menyimpan bermaksud mengasingkan sedikit wang untuk kemudian.'],
    w: ['A little every week adds up, and a tabung keeps it safe.', 'Sedikit setiap minggu lama-lama menjadi banyak, dan tabung menyimpannya dengan selamat.'],
  }),

  // ---- Bab 5 · Masa dan waktu
  q('T1-5-01', {
    sk: '5.2', p: ['What time does the clock show?', 'Pukul berapakah yang ditunjukkan oleh jam?'],
    fig: { kind: 'clock', h: 3, m: 0 },
    a: ['3 o’clock', 'Pukul 3'], o: [[['12:15', 'Pukul 12:15'], 'time'], [['9 o’clock', 'Pukul 9'], 'time'], [['4 o’clock', 'Pukul 4'], 'time']],
    h: ['The short hand shows the hour.', 'Jarum pendek menunjukkan jam.'],
    w: ['The short hand is on 3 and the long hand is on 12: 3 o’clock.', 'Jarum pendek pada 3 dan jarum panjang pada 12: pukul 3.'],
  }),
  q('T1-5-02', {
    sk: '5.2', p: ['What time does the clock show?', 'Pukul berapakah yang ditunjukkan oleh jam?'],
    fig: { kind: 'clock', h: 7, m: 30 },
    a: ['Half past 7', 'Pukul 7:30'], o: [[['Half past 8', 'Pukul 8:30'], 'time'], [['7 o’clock', 'Pukul 7'], 'time'], [['6:30', 'Pukul 6:30'], 'time']],
    h: ['The long hand on 6 means half past.', 'Jarum panjang pada 6 bermaksud setengah jam.'],
    w: ['The short hand has just passed 7, the long hand is on 6: half past 7.', 'Jarum pendek baru melepasi 7, jarum panjang pada 6: pukul 7:30.'],
  }),
  q('T1-5-03', {
    sk: '5.2', p: ['School starts at this time. What time is it?', 'Sekolah bermula pada waktu ini. Pukul berapakah?'],
    fig: { kind: 'clock', h: 7, m: 15 },
    a: ['Quarter past 7', 'Pukul 7:15'], o: [[['Quarter to 7', 'Pukul 6:45'], 'time'], [['3:35', 'Pukul 3:35'], 'time'], [['7:03', 'Pukul 7:03'], 'time']],
    h: ['The long hand on 3 means a quarter past.', 'Jarum panjang pada 3 bermaksud suku jam selepas.'],
    w: ['Long hand on 3 is 15 minutes past. Short hand just past 7: 7:15.', 'Jarum panjang pada 3 ialah 15 minit. Jarum pendek baru lepas 7: pukul 7:15.'],
  }),
  q('T1-5-04', {
    sk: '5.1', p: ['Which day comes after Wednesday?', 'Hari apakah selepas hari Rabu?'],
    a: ['Thursday', 'Khamis'], o: [[['Tuesday', 'Selasa'], 'order'], [['Friday', 'Jumaat'], 'order'], [['Sunday', 'Ahad'], 'order']],
    h: ['Say the days in order from Monday.', 'Sebut nama hari mengikut urutan dari Isnin.'],
    w: ['Monday, Tuesday, Wednesday, Thursday… so Thursday.', 'Isnin, Selasa, Rabu, Khamis… jadi Khamis.'],
  }),
  q('T1-5-05', {
    sk: '5.1', p: ['How many months are there in one year?', 'Berapakah bilangan bulan dalam setahun?'],
    a: '12', o: [['7', 'read'], ['10', 'fact'], ['30', 'read']],
    h: ['January is the first month. December is the last.', 'Januari ialah bulan pertama. Disember ialah bulan terakhir.'],
    w: ['January to December is 12 months.', 'Januari hingga Disember ialah 12 bulan.'],
  }),

  // ---- Bab 6 · Ukuran dan sukatan (unit bukan piawai)
  q('T1-6-01', {
    sk: '6.1', p: ['Which side is heavier?', 'Sebelah manakah lebih berat?'],
    fig: { kind: 'balance', left: [{ icon: 'apple', n: 3 }], right: [{ icon: 'durian', n: 1 }], tilt: 1 },
    a: ['The durian', 'Durian'], o: [[['The apples', 'Epal'], 'scale'], [['Both are the same', 'Sama berat'], 'scale']],
    h: ['The heavier side goes down.', 'Sebelah yang lebih berat akan turun.'],
    w: ['The durian side is lower, so the durian is heavier than the 3 apples.', 'Sebelah durian lebih rendah, jadi durian lebih berat daripada 3 biji epal.'],
  }),
  q('T1-6-02', {
    sk: '6.1', p: ['The scale is level. The ball is as heavy as how many cubes?', 'Neraca seimbang. Bola itu sama berat dengan berapa biji kiub?'],
    fig: { kind: 'balance', left: [{ icon: 'ball', n: 1 }], right: [{ icon: 'cube', n: 4, color: 2 }], tilt: 0 },
    a: '4', o: [['3', 'count'], ['5', 'count'], ['1', 'read']],
    h: ['Level means both sides are equal.', 'Seimbang bermaksud kedua-dua belah sama berat.'],
    w: ['The 4 cubes balance the ball, so the ball weighs the same as 4 cubes.', '4 biji kiub mengimbangi bola, jadi bola sama berat dengan 4 biji kiub.'],
  }),
  q('T1-6-03', {
    sk: '6.2', p: ['A table is 8 hand spans long. A bench is 5 hand spans long. How much longer is the table?', 'Panjang meja ialah 8 jengkal. Panjang bangku ialah 5 jengkal. Berapa jengkal meja lebih panjang?'],
    a: ['3 hand spans', '3 jengkal'], o: [[['13 hand spans', '13 jengkal'], 'op'], [['8 hand spans', '8 jengkal'], 'read'], [['5 hand spans', '5 jengkal'], 'read']],
    h: ['“How much longer” means find the difference.', '“Berapa lebih panjang” bermaksud cari beza.'],
    w: ['8 − 5 = 3 hand spans.', '8 − 5 = 3 jengkal.'],
  }),
  q('T1-6-04', {
    sk: '6.1', p: ['Ali walks across the classroom in 12 steps. Abu walks the same way in 15 steps. Why?', 'Ali melintasi bilik darjah dengan 12 langkah. Abu melalui jalan yang sama dengan 15 langkah. Mengapa?'],
    a: ['Abu’s steps are shorter', 'Langkah Abu lebih pendek'], o: [[['Abu’s steps are longer', 'Langkah Abu lebih panjang'], 'unit'], [['The classroom got longer', 'Bilik darjah bertambah panjang'], 'read'], [['Ali walked faster', 'Ali berjalan lebih laju'], 'read']],
    h: ['Smaller units mean you need more of them.', 'Unit yang lebih kecil memerlukan lebih banyak bilangan.'],
    w: ['Shorter steps cover less floor each time, so Abu needs more of them.', 'Langkah yang lebih pendek meliputi jarak yang kurang setiap kali, jadi Abu perlukan lebih banyak langkah.'],
  }),
  q('T1-6-05', {
    sk: '6.1', p: ['Which jug holds the most water? Jug A fills 6 cups, jug B fills 9 cups, jug C fills 4 cups.', 'Jag manakah boleh mengisi air paling banyak? Jag A memenuhi 6 cawan, jag B 9 cawan, jag C 4 cawan.'],
    a: ['Jug B', 'Jag B'], o: [[['Jug A', 'Jag A'], 'read'], [['Jug C', 'Jag C'], 'order']],
    h: ['The jug that fills the most cups holds the most.', 'Jag yang memenuhi paling banyak cawan mengisi paling banyak.'],
    w: ['9 cups is the most, so jug B holds the most.', '9 cawan paling banyak, jadi jag B mengisi paling banyak.'],
  }),

  // ---- Bab 7 · Ruang
  q('T1-7-01', {
    sk: '7.1', p: ['Which shape is a cylinder?', 'Bentuk manakah silinder?'],
    fig: { kind: 'solid', shapes: [{ type: 'cube', label: 'A', color: 0 }, { type: 'cylinder', label: 'B', color: 1 }, { type: 'cone', label: 'C', color: 2 }, { type: 'sphere', label: 'D', color: 3 }] },
    all: ['A', 'B', 'C', 'D'], a: 'B', mis: { A: 'shape', C: 'shape', D: 'shape' },
    h: ['A cylinder has two flat circles and a curved side, like a tin of milo.', 'Silinder ada dua bulatan rata dan satu permukaan melengkung, seperti tin milo.'],
    w: ['B has a flat circle at the top and bottom and a curved side: a cylinder.', 'B ada bulatan rata di atas dan bawah serta permukaan melengkung: silinder.'],
  }),
  q('T1-7-02', {
    sk: '7.1', p: ['What is this shape called?', 'Apakah nama bentuk ini?'],
    fig: { kind: 'solid', shapes: [{ type: 'cone', color: 2, dims: [1.4, 3.0] }] },
    a: ['Cone', 'Kon'], o: [[['Pyramid', 'Piramid'], 'shape'], [['Cylinder', 'Silinder'], 'shape'], [['Sphere', 'Sfera'], 'shape']],
    h: ['It has one flat circle and one point on top.', 'Ia ada satu bulatan rata dan satu bucu di atas.'],
    w: ['A round base and one point at the top make a cone, like an ice-cream cone.', 'Tapak bulat dan satu bucu di atas menjadikannya kon, seperti kon aiskrim.'],
  }),
  q('T1-7-03', {
    sk: '7.2', p: ['Which shape has exactly 3 sides?', 'Bentuk manakah mempunyai tepat 3 sisi?'],
    fig: {
      kind: 'geo', names: false, margin: 1.0, P: { a1: [0, 0], a2: [3, 0], a3: [1.5, 2.6], b1: [4.5, 0], b2: [7, 0], b3: [7, 2.5], b4: [4.5, 2.5], c1: [8.5, 0], c2: [12.5, 0], c3: [12.5, 2.2], c4: [8.5, 2.2] },
      polys: [{ v: ['a1', 'a2', 'a3'], tile: true, color: 0 }, { v: ['b1', 'b2', 'b3', 'b4'], tile: true, color: 1 }, { v: ['c1', 'c2', 'c3', 'c4'], tile: true, color: 2 }],
      circles: [{ c: [15.5, 1.3], r: 1.3, color: 3, fill: true }],
      texts: [{ at: [1.5, -0.8], s: 'A', upright: true }, { at: [5.75, -0.8], s: 'B', upright: true }, { at: [10.5, -0.8], s: 'C', upright: true }, { at: [15.5, -0.8], s: 'D', upright: true }],
    },
    all: ['A', 'B', 'C', 'D'], a: 'A', mis: { B: 'shape', C: 'shape', D: 'shape' },
    h: ['Count the straight sides of each shape.', 'Kira sisi lurus setiap bentuk.'],
    w: ['A triangle has 3 sides. B is a square, C a rectangle, D a circle.', 'Segi tiga ada 3 sisi. B segi empat sama, C segi empat tepat, D bulatan.'],
  }),
  q('T1-7-04', {
    sk: '7.2', p: ['How many corners does a rectangle have?', 'Berapakah bilangan bucu bagi sebuah segi empat tepat?'],
    a: '4', o: [['3', 'shape'], ['2', 'shape'], ['0', 'shape']],
    h: ['Picture a door or a book. Touch each corner.', 'Bayangkan pintu atau buku. Sentuh setiap bucu.'],
    w: ['A rectangle has 4 sides and 4 corners.', 'Segi empat tepat ada 4 sisi dan 4 bucu.'],
  }),
  q('T1-7-05', {
    sk: '7.3', p: ['Which shape can roll and can also be stacked?', 'Bentuk manakah boleh bergolek dan juga boleh disusun bertindan?'],
    a: ['Cylinder', 'Silinder'], o: [[['Sphere', 'Sfera'], 'shape'], [['Cube', 'Kubus'], 'shape'], [['Cone', 'Kon'], 'shape']],
    h: ['To stack, it needs a flat face. To roll, a curved one.', 'Untuk disusun, perlu permukaan rata. Untuk bergolek, perlu permukaan melengkung.'],
    w: ['A cylinder has flat ends for stacking and a curved side for rolling.', 'Silinder ada hujung rata untuk disusun dan sisi melengkung untuk bergolek.'],
  }),

  // ---- Bab 8 · Pengurusan data
  q('T1-8-01', {
    sk: '8.2', p: ['The pictograph shows the fruit pupils like best. Which fruit is liked by the most pupils?', 'Piktograf menunjukkan buah kegemaran murid. Buah manakah paling digemari?'],
    fig: { kind: 'picto', icon: 'durian', rows: [{ label: L('Durian', 'Durian'), n: 5, icon: 'durian' }, { label: L('Rambutan', 'Rambutan'), n: 3, icon: 'rambutan' }, { label: L('Apple', 'Epal'), n: 4, icon: 'apple' }], key: L('1 picture = 1 pupil', '1 gambar = 1 murid') },
    a: 'Durian', o: [[['Apple', 'Epal'], 'data'], ['Rambutan', 'data']],
    h: ['Find the longest row.', 'Cari baris yang paling panjang.'],
    w: ['Durian has 5 pictures, the most.', 'Durian ada 5 gambar, paling banyak.'],
  }),
  q('T1-8-02', {
    sk: '8.2', p: ['Look at the same pictograph. How many pupils like apples?', 'Lihat piktograf yang sama. Berapa orang murid suka epal?'],
    fig: { kind: 'picto', icon: 'durian', rows: [{ label: L('Durian', 'Durian'), n: 5, icon: 'durian' }, { label: L('Rambutan', 'Rambutan'), n: 3, icon: 'rambutan' }, { label: L('Apple', 'Epal'), n: 4, icon: 'apple' }], key: L('1 picture = 1 pupil', '1 gambar = 1 murid') },
    a: '4', o: [['3', 'data'], ['5', 'data'], ['12', 'op']],
    h: ['Count the apples in the apple row.', 'Kira gambar epal dalam baris epal.'],
    w: ['There are 4 apples, and each picture is 1 pupil: 4 pupils.', 'Ada 4 gambar epal, setiap gambar 1 murid: 4 orang.'],
  }),
  q('T1-8-03', {
    sk: '8.3', p: ['How many more pupils like durian than rambutan?', 'Berapa orang lebih ramai murid suka durian daripada rambutan?'],
    fig: { kind: 'picto', icon: 'durian', rows: [{ label: L('Durian', 'Durian'), n: 5, icon: 'durian' }, { label: L('Rambutan', 'Rambutan'), n: 3, icon: 'rambutan' }, { label: L('Apple', 'Epal'), n: 4, icon: 'apple' }], key: L('1 picture = 1 pupil', '1 gambar = 1 murid') },
    a: '2', o: [['8', 'op'], ['5', 'read'], ['3', 'read']],
    h: ['Line the rows up. How many durians have no rambutan under them?', 'Bandingkan baris. Berapa durian tiada pasangan rambutan?'],
    w: ['5 − 3 = 2.', '5 − 3 = 2.'],
  }),
  q('T1-8-04', {
    sk: '8.1', p: ['The toys are sorted into groups. Which group has the fewest?', 'Mainan diisih mengikut kumpulan. Kumpulan manakah paling sedikit?'],
    fig: { kind: 'count', groups: [{ n: 4, icon: 'star', cols: 2, ring: true }, { n: 3, icon: 'ball', cols: 2, ring: true }, { n: 5, icon: 'car', cols: 3, ring: true }], s: 0.95 },
    a: ['Balls', 'Bola'], o: [[['Stars', 'Bintang'], 'count'], [['Cars', 'Kereta'], 'order']],
    h: ['Count each group.', 'Kira setiap kumpulan.'],
    w: ['Stars 4, balls 3, cars 5. The fewest is 3 balls.', 'Bintang 4, bola 3, kereta 5. Paling sedikit ialah 3 bola.'],
  }),
  q('T1-8-05', {
    sk: '8.1', p: ['Aina asks 10 friends their favourite colour. What is the best way to keep the answers?', 'Aina bertanya 10 orang kawan tentang warna kegemaran mereka. Apakah cara terbaik untuk merekod jawapan?'],
    a: ['Tick each answer in a table', 'Tanda setiap jawapan dalam jadual'], o: [[['Try to remember them all', 'Cuba ingat semuanya'], 'read'], [['Ask only one friend', 'Tanya seorang kawan sahaja'], 'read'], [['Guess the answers', 'Teka jawapan'], 'read']],
    h: ['Data must be recorded so we can count it later.', 'Data perlu direkod supaya boleh dikira kemudian.'],
    w: ['A table with a tick for each answer keeps every answer safe for counting.', 'Jadual dengan tanda bagi setiap jawapan menyimpan semua jawapan untuk dikira.'],
  }),
  ...KBAT,
]

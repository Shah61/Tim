// KSSR Matematik Tahun 2 (Semakan 2017) — Textbook-aligned interactive activities.
// Covers all 8 chapters and every single content standard (1.1 – 8.3).
const task = (sk, id, kind, model, title, ask, hint, why) => ({ sk, id, kind, ...model, title, ask, hint, why })

export const activities = [
  /* ===================== TOPIC 1: WHOLE NUMBERS UP TO 1000 ===================== */
  task('1.1', 'blocks243', 'blocks', { goal: 243 },
    ['Build with blocks', 'Bina dengan blok'],
    ['Build 243 using hundreds, tens and ones.', 'Bina 243 menggunakan ratus, puluh dan sa.'],
    ['Use 2 hundred-flats, 4 ten-rods and 3 one-cubes.', 'Guna 2 petak ratus, 4 rod puluh dan 3 kiub sa.'],
    ['200 + 40 + 3 = 243.', '200 + 40 + 3 = 243.']),

  task('1.1', 'compare3', 'compare', { nums: [462, 426], goal: 0 },
    ['Which is larger?', 'Mana lebih besar?'],
    ['Compare the two numbers. Tap the larger number.', 'Bandingkan dua nombor ini. Ketik nombor yang lebih besar.'],
    ['Both have 4 hundreds. Now compare the tens digit: 6 tens vs 2 tens.', 'Kedua-duanya ada 4 ratus. Sekarang bandingkan digit puluh: 6 puluh vs 2 puluh.'],
    ['6 tens is more than 2 tens, so 462 is larger than 426.', '6 puluh lebih besar daripada 2 puluh, maka 462 lebih besar daripada 426.']),

  task('1.2', 'write305', 'digits', { word: ['three hundred and five', 'tiga ratus lima'], goal: 305 },
    ['Write in numerals', 'Tulis dalam angka'],
    ['Type this number in numerals.', 'Taip nombor ini dalam angka.'],
    ['There are 3 hundreds, 0 tens and 5 ones. Keep 0 in the tens place!', 'Ada 3 ratus, 0 puluh dan 5 sa. Letakkan 0 di tempat puluh!'],
    ['3 hundreds, 0 tens and 5 ones is written as 305.', '3 ratus, 0 puluh dan 5 sa ditulis sebagai 305.']),

  task('1.2', 'write748', 'digits', { word: ['seven hundred and forty-eight', 'tujuh ratus empat puluh lapan'], goal: 748 },
    ['Three-digit number', 'Nombor tiga digit'],
    ['Type this number in numerals.', 'Taip nombor ini dalam angka.'],
    ['Type hundreds first (7), then tens (4), then ones (8).', 'Taip ratus dahulu (7), kemudian puluh (4), kemudian sa (8).'],
    ['700 + 40 + 8 = 748.', '700 + 40 + 8 = 748.']),

  task('1.3', 'seq100', 'sequence', { values: [320, 420, null, 620], goal: 520, choices: [430, 520, 530] },
    ['Count in hundreds', 'Bilang seratus-seratus'],
    ['Complete the number sequence.', 'Lengkapkan rangkaian nombor ini.'],
    ['Only the hundreds digit increases by 1 each step.', 'Hanya digit ratus bertambah 1 setiap langkah.'],
    ['320, 420, 520, 620 — we add 100 each time.', '320, 420, 520, 620 — kita tambah 100 setiap kali.']),

  task('1.4', 'placeval', 'place', { num: 684, hi: 1, choices: [8, 80, 800], goal: 80 },
    ['Digit value', 'Nilai digit'],
    ['What is the digit value of the highlighted digit in 684?', 'Apakah nilai digit bagi digit yang diserlahkan dalam 684?'],
    ['Look at its column in the place-value chart: Hundreds, Tens or Ones?', 'Lihat lajurnya dalam carta nilai tempat: Ratus, Puluh atau Sa?'],
    ['8 is in the tens place, so its digit value is 80.', '8 berada di tempat puluh, maka nilai digitnya ialah 80.']),

  task('1.5', 'estimatejar', 'estimate', { ref: 100, ratio: 0.5, goal: 50, choices: [50, 100, 200] },
    ['Estimate marbles', 'Anggar guli'],
    ['Jar A has 100 marbles. Estimate the marbles in Jar B.', 'Balang A ada 100 biji guli. Anggarkan guli dalam Balang B.'],
    ['Jar B is about half as full as Jar A.', 'Balang B adalah kira-kira separuh penuh berbanding Balang A.'],
    ['Half of 100 is about 50 marbles.', 'Separuh daripada 100 ialah kira-kira 50 biji guli.']),

  task('1.6', 'round100', 'round', { start: 300, step: 10, at: 370, goal: 400, choices: [300, 400] },
    ['Nearest hundred', 'Ratus terdekat'],
    ['Round 370 to the nearest hundred.', 'Bundarkan 370 kepada ratus terdekat.'],
    ['Check which side of the midpoint 350 the dot is on.', 'Semak titik berada di sebelah mana titik tengah 350.'],
    ['370 is closer to 400 than 300, so it rounds up to 400.', '370 lebih dekat dengan 400 berbanding 300, maka dibundarkan kepada 400.']),

  task('1.7', 'pattern5', 'sequence', { values: [215, 220, 225, null], goal: 230, choices: [226, 230, 235] },
    ['Number pattern', 'Pola nombor'],
    ['Find the missing number in this pattern.', 'Cari nombor yang hilang dalam pola ini.'],
    ['Look at the jump from 215 to 220: it increases by 5.', 'Lihat lompatan dari 215 ke 220: ia bertambah 5.'],
    ['Add 5 each time: 225 + 5 = 230.', 'Tambah 5 setiap kali: 225 + 5 = 230.']),

  task('1.8', 'clues1000', 'digits', { word: ['4 hundreds, 9 tens, 2 ones', '4 ratus, 9 puluh, 2 sa'], goal: 492 },
    ['Mystery number', 'Nombor misteri'],
    ['A storybook has 4 hundreds, 9 tens and 2 ones pages. Type the number.', 'Sebuah buku cerita ada 4 ratus, 9 puluh dan 2 sa muka surat. Taip nombornya.'],
    ['Combine 400 + 90 + 2.', 'Gabungkan 400 + 90 + 2.'],
    ['400 + 90 + 2 = 492 pages.', '400 + 90 + 2 = 492 muka surat.']),

  /* ===================== TOPIC 2: BASIC OPERATIONS ===================== */
  task('2.1', 'add3digit', 'lazim', { op: '+', a: 235, b: 148, goal: 383 },
    ['Vertical addition', 'Tambah bentuk lazim'],
    ['Add 235 + 148 using standard written form.', 'Tambah 235 + 148 dalam bentuk lazim.'],
    ['Start from the ones: 5 + 8 = 13 (write 3, carry 1 ten).', 'Mula dari sa: 5 + 8 = 13 (tulis 3, kumpul semula 1 puluh).'],
    ['Ones: 13 → 3 (carry 1). Tens: 3 + 4 + 1 = 8. Hundreds: 2 + 1 = 3. Total = 383.', 'Sa: 13 → 3 (bawa 1). Puluh: 3 + 4 + 1 = 8. Ratus: 2 + 1 = 3. Jumlah = 383.']),

  task('2.2', 'sub3digit', 'lazim', { op: '−', a: 546, b: 214, goal: 332 },
    ['Vertical subtraction', 'Tolak bentuk lazim'],
    ['Subtract 546 − 214 in standard written form.', 'Tolak 546 − 214 dalam bentuk lazim.'],
    ['Subtract column by column from right to left: ones, tens, then hundreds.', 'Tolak lajur demi lajur dari kanan ke kiri: sa, puluh, kemudian ratus.'],
    ['6 − 4 = 2, 4 − 1 = 3, 5 − 2 = 3. The answer is 332.', '6 − 4 = 2, 4 − 1 = 3, 5 − 2 = 3. Jawapannya 332.']),

  task('2.3', 'mulgroups', 'groups', { rows: 3, cols: 4, goal: 12, choices: [7, 12, 16] },
    ['Equal groups', 'Kumpulan sama banyak'],
    ['3 groups of 4 apples. What is 3 × 4?', '3 kumpulan berisi 4 biji epal. Berapakah 3 × 4?'],
    ['Count in fours: 4, 8, 12.', 'Bilang empat-empat: 4, 8, 12.'],
    ['3 × 4 = 4 + 4 + 4 = 12.', '3 × 4 = 4 + 4 + 4 = 12.']),

  task('2.3', 'mul10', 'jump', { start: 0, step: 10, goal: 60 },
    ['Multiply by 10', 'Darab dengan 10'],
    ['Show 6 × 10 by hopping 6 times in tens.', 'Tunjukkan 6 × 10 dengan melompat 6 kali secara sepuluh-sepuluh.'],
    ['Each hop adds 10. Make 6 hops from 0.', 'Setiap lompatan menambah 10. Buat 6 lompatan dari 0.'],
    ['6 hops of 10 land on 60, so 6 × 10 = 60.', '6 lompatan sepuluh mendarat di 60, maka 6 × 10 = 60.']),

  task('2.4', 'divshare', 'share', { total: 12, bags: 3, goal: 4 },
    ['Share equally', 'Kongsi sama rata'],
    ['Share 12 apples equally into 3 baskets. Tap how many go in ONE basket.', 'Agihkan 12 biji epal sama rata ke dalam 3 bakul. Ketik bilangan dalam SATU bakul.'],
    ['12 ÷ 3 means split 12 into 3 equal groups.', '12 ÷ 3 bermaksud bahagikan 12 kepada 3 kumpulan sama banyak.'],
    ['12 ÷ 3 = 4 apples in each basket.', '12 ÷ 3 = 4 biji epal dalam setiap bakul.']),

  task('2.4', 'div10', 'sequence', { values: [70, '÷', 10, null], goal: 7, choices: [6, 7, 10] },
    ['Divide by 10', 'Bahagi dengan 10'],
    ['Find the answer to 70 ÷ 10.', 'Cari jawapan bagi 70 ÷ 10.'],
    ['How many tens make 70?', 'Berapa puluh membentuk 70?'],
    ['7 × 10 = 70, so 70 ÷ 10 = 7.', '7 × 10 = 70, maka 70 ÷ 10 = 7.']),

  task('2.5', 'opstory', 'lazim', { op: '+', a: 125, b: 140, goal: 265 },
    ['Library books', 'Buku perpustakaan'],
    ['A shelf has 125 Malay books and 140 English books. Find the total.', 'Sebuah rak ada 125 buku BM dan 140 buku BI. Cari jumlahnya.'],
    ['Add 125 and 140 in vertical form.', 'Tambah 125 dan 140 dalam bentuk lazim.'],
    ['125 + 140 = 265 books altogether.', '125 + 140 = 265 buah buku kesemuanya.']),

  /* ===================== TOPIC 3: FRACTIONS AND DECIMALS ===================== */
  task('3.1', 'frac35', 'frac', { parts: 5, goal: 3 },
    ['Proper fractions', 'Pecahan wajar'],
    ['Shade 3/5 of the fraction strip.', 'Lorekkan 3/5 daripada jalur pecahan ini.'],
    ['The strip has 5 equal parts. Tap 3 of them.', 'Jalur ini ada 5 bahagian sama besar. Ketik 3 bahagian.'],
    ['3 out of 5 equal parts is three-fifths (3/5).', '3 daripada 5 bahagian sama besar ialah tiga perlima (3/5).']),

  task('3.1', 'frac58', 'frac', { parts: 8, goal: 5 },
    ['Eighths bar', 'Jalur perlapan'],
    ['Shade 5/8 of the chocolate bar.', 'Lorekkan 5/8 daripada bar coklat ini.'],
    ['Count 5 equal pieces out of 8.', 'Kira 5 bahagian sama besar daripada 8.'],
    ['5 shaded parts out of 8 make 5/8.', '5 bahagian berlorek daripada 8 ialah 5/8.']),

  task('3.2', 'dec04', 'tenths', { parts: 10, goal: 4 },
    ['Tenths as decimals', 'Persepuluh sebagai perpuluhan'],
    ['Shade 0.4 on the tenths grid.', 'Lorekkan 0.4 pada grid persepuluh.'],
    ['Each square is 0.1 (one tenth). Shade 4 squares.', 'Setiap petak ialah 0.1 (satu persepuluh). Lorekkan 4 petak.'],
    ['4 tenths = 4/10 = 0.4.', '4 persepuluh = 4/10 = 0.4.']),

  task('3.2', 'dec07', 'tenths', { parts: 10, goal: 7 },
    ['Shade 0.7', 'Lorek 0.7'],
    ['Shade 0.7 on the tenths grid.', 'Lorekkan 0.7 pada grid persepuluh.'],
    ['0.7 means 7 tenths out of 10.', '0.7 bermaksud 7 persepuluh daripada 10.'],
    ['7 squares out of 10 represent 0.7.', '7 petak daripada 10 mewakili 0.7.']),

  task('3.3', 'fracdec', 'fracline', { mark: 6, choices: ['0.4', '0.6', '0.8'], goal: 1 },
    ['Fractions & decimals', 'Pecahan & perpuluhan'],
    ['Look at the number line. What decimal equals 6/10?', 'Lihat garis nombor ini. Apakah perpuluhan yang sama dengan 6/10?'],
    ['Count 6 tenths from 0: 0.1, 0.2, 0.3, 0.4, 0.5, …', 'Bilang 6 persepuluh dari 0: 0.1, 0.2, 0.3, 0.4, 0.5, …'],
    ['6/10 is in the exact same spot as 0.6.', '6/10 berada di tempat yang sama tepat dengan 0.6.']),

  task('3.4', 'cakestory', 'frac', { parts: 6, goal: 2 },
    ['Sharing cake', 'Kongsi kek'],
    ['A cake is cut into 6 equal slices. Ali eats 2 slices. Shade the fraction Ali ate.', 'Sebiji kek dipotong kepada 6 bahagian sama besar. Ali makan 2 bahagian. Lorek pecahan yang Ali makan.'],
    ['Tap 2 out of the 6 equal parts.', 'Ketik 2 daripada 6 bahagian yang sama besar.'],
    ['Ali ate 2 out of 6 slices, which is 2/6.', 'Ali makan 2 daripada 6 bahagian, iaitu 2/6.']),

  /* ===================== TOPIC 4: MONEY ===================== */
  task('4.1', 'notes75', 'cash', { goal: 75, coins: [1, 5, 10, 20, 50], notes: true },
    ['Ringgit notes', 'Wang kertas Ringgit'],
    ['Make RM75 using Malaysian ringgit notes.', 'Bina RM75 menggunakan wang kertas Malaysia.'],
    ['Start with RM50, then add RM20 and RM5.', 'Mula dengan RM50, kemudian tambah RM20 dan RM5.'],
    ['RM50 + RM20 + RM5 = RM75.', 'RM50 + RM20 + RM5 = RM75.']),

  task('4.2', 'addmoney', 'lazim', { op: '+', a: 34, b: 25, prefix: 'RM', goal: 59 },
    ['Adding money', 'Tambah wang'],
    ['A bag costs RM34 and a bottle costs RM25. Find the total cost (RM).', 'Sebuah beg berharga RM34 dan botol berharga RM25. Cari jumlah harga (RM).'],
    ['Add RM34 + RM25 in vertical form.', 'Tambah RM34 + RM25 dalam bentuk lazim.'],
    ['RM34 + RM25 = RM59.', 'RM34 + RM25 = RM59.']),

  task('4.3', 'submoney', 'lazim', { op: '−', a: 50, b: 18, prefix: 'RM', goal: 32 },
    ['Finding change', 'Cari baki wang'],
    ['You pay RM50 for a RM18 toy. How much change (RM) do you get?', 'Kamu bayar RM50 untuk mainan RM18. Berapakah baki (RM) yang diterima?'],
    ['Subtract 50 − 18. Regroup 1 ten as 10 ones.', 'Tolak 50 − 18. Kumpul semula 1 puluh kepada 10 sa.'],
    ['RM50 − RM18 = RM32 change.', 'RM50 − RM18 = RM32 baki.']),

  task('4.4', 'mulmoney', 'groups', { rows: 4, cols: 6, unit: 'RM1', goal: 24, choices: [10, 24, 28] },
    ['Multiplying money', 'Darab wang'],
    ['1 notebook costs RM6. How much do 4 notebooks cost?', '1 buku nota berharga RM6. Berapakah harga 4 buah buku nota?'],
    ['Multiply 4 × RM6 (count in sixes: 6, 12, 18, …).', 'Darab 4 × RM6 (bilang enam-enam: 6, 12, 18, …).'],
    ['4 × RM6 = RM24.', '4 × RM6 = RM24.']),

  task('4.5', 'divmoney', 'sequence', { values: ['RM30', '÷', 5, null], goal: 6, choices: [5, 6, 8] },
    ['Dividing money', 'Bahagi wang'],
    ['Share RM30 equally among 5 friends. How many ringgit does each get?', 'Agihkan RM30 sama rata kepada 5 rakan. Berapa ringgit setiap seorang dapat?'],
    ['Think: 5 × ? = 30.', 'Fikir: 5 × ? = 30.'],
    ['RM30 ÷ 5 = RM6 each.', 'RM30 ÷ 5 = RM6 setiap seorang.']),

  task('4.6', 'tabung', 'cash', { goal: 35, coins: [5, 10, 20], notes: true },
    ['My savings box', 'Tabung simpanan'],
    ['You had RM20 in your tabung and saved RM15 more. Put the total in the wallet.', 'Kamu ada RM20 dalam tabung dan simpan RM15 lagi. Masukkan jumlahnya.'],
    ['Add RM20 + RM15 = RM35.', 'Tambah RM20 + RM15 = RM35.'],
    ['RM20 + RM15 = RM35 saved!', 'RM20 + RM15 = RM35 disimpan!']),

  task('4.7', 'shopstory', 'lazim', { op: '+', a: 42, b: 36, prefix: 'RM', goal: 78 },
    ['At the bookshop', 'Di kedai buku'],
    ['A dictionary is RM42 and a colouring set is RM36. Find the total (RM).', 'Kamus berharga RM42 dan set mewarna RM36. Cari jumlahnya (RM).'],
    ['Add the ones (2 + 6) and tens (4 + 3).', 'Tambah sa (2 + 6) dan puluh (4 + 3).'],
    ['RM42 + RM36 = RM78.', 'RM42 + RM36 = RM78.']),

  /* ===================== TOPIC 5: TIME ===================== */
  task('5.1', 'clock325', 'clock', { start: 180, goal: 205 },
    ['5-minute steps', 'Senggatan 5 minit'],
    ['Set the clock to 3:25.', 'Tetapkan jam pada pukul 3:25.'],
    ['Each number on the clock is 5 minutes. 5 × 5 = 25, so point the long hand to 5.', 'Setiap nombor pada jam ialah 5 minit. 5 × 5 = 25, maka jarum panjang ke 5.'],
    ['Short hand past 3, long hand on 5 shows 3:25.', 'Jarum pendek melepasi 3, jarum panjang pada 5 menunjukkan 3:25.']),

  task('5.1', 'clock840', 'clock', { start: 480, goal: 520 },
    ['Read the clock', 'Baca jam'],
    ['Set the clock to 8:40.', 'Tetapkan jam pada pukul 8:40.'],
    ['Count in fives around the clock: 8 × 5 = 40 minutes.', 'Bilang lima-lima pada muka jam: 8 × 5 = 40 minit.'],
    ['At 8:40, the minute hand points to 8.', 'Pada 8:40, jarum minit menunjuk ke 8.']),

  task('5.2', 'timeconv', 'calendar', { before: ['1 hour', '1 jam'], choices: [['24 minutes', '24 minit'], ['60 minutes', '60 minit'], ['100 minutes', '100 minit']], goal: 1 },
    ['Hours & minutes', 'Jam & minit'],
    ['1 hour equals how many minutes?', '1 jam bersamaan berapa minit?'],
    ['One full round of the minute hand has 60 small ticks.', 'Satu pusingan penuh jarum minit ada 60 senggatan kecil.'],
    ['1 hour = 60 minutes (and 1 day = 24 hours).', '1 jam = 60 minit (dan 1 hari = 24 jam).']),

  task('5.3', 'schedule', 'clock', { start: 540, goal: 560 },
    ['Recess time', 'Waktu rehat'],
    ['Recess starts at 9:00 and lasts 20 minutes. Set the clock to when recess ends.', 'Rehat bermula 9:00 selama 20 minit. Tetapkan jam pada waktu tamat rehat.'],
    ['Add four 5-minute steps from 9:00.', 'Tambah empat langkah 5 minit daripada 9:00.'],
    ['9:00 + 20 minutes = 9:20.', '9:00 + 20 minit = 9:20.']),

  /* ===================== TOPIC 6: MEASUREMENT ===================== */
  task('6.1', 'ruler9', 'ruler', { goal: 9, max: 12 },
    ['Measure in cm', 'Ukur dalam cm'],
    ['Slide the marker to measure the length of the pencil in cm.', 'Gerakkan penanda untuk mengukur panjang pensel dalam cm.'],
    ['Start at 0 cm and read the mark at the tip of the pencil.', 'Mula di 0 cm dan baca senggatan pada hujung pensel.'],
    ['The pencil runs from 0 cm to 9 cm, so it is 9 cm long.', 'Pensel bermula dari 0 cm ke 9 cm, maka panjangnya 9 cm.']),

  task('6.2', 'scale400', 'scale', { goal: 400, step: 100, max: 1000, unit: 'g' },
    ['Weighing scale', 'Alat penimbang'],
    ['Read the weighing scale! Set the mass of the apples to 400 g.', 'Baca penimbang! Tetapkan jisim epal kepada 400 g.'],
    ['Each big mark on this scale is 100 g. Tap +100 g four times.', 'Setiap senggatan besar ialah 100 g. Ketik +100 g empat kali.'],
    ['Four 100 g marks make 400 g.', 'Empat senggatan 100 g menjadi 400 g.']),

  task('6.3', 'beaker300', 'beaker', { goal: 300, step: 100, max: 500 },
    ['Measuring cylinder', 'Silinder penyukat'],
    ['Pour water up to the 300 mℓ mark.', 'Tuang air sehingga aras 300 mℓ.'],
    ['Each pour adds 100 mℓ. Stop at the red line.', 'Setiap tuangan menambah 100 mℓ. Berhenti pada garis merah.'],
    ['Three pours of 100 mℓ reach 300 mℓ.', 'Tiga tuangan 100 mℓ mencapai 300 mℓ.']),

  task('6.4', 'measurestory', 'lazim', { op: '+', a: 15, b: 12, suffix: ' cm', goal: 27 },
    ['Two ribbons', 'Dua reben'],
    ['A red ribbon is 15 cm and a blue ribbon is 12 cm. Find the total length (cm).', 'Reben merah 15 cm dan reben biru 12 cm. Cari jumlah panjang (cm).'],
    ['Add 15 cm + 12 cm.', 'Tambah 15 cm + 12 cm.'],
    ['15 cm + 12 cm = 27 cm.', '15 cm + 12 cm = 27 cm.']),

  /* ===================== TOPIC 7: SPACE ===================== */
  task('7.1', 'cubenet', 'net', { net: 'cube', choices: ['cube', 'cone', 'cylinder'], goal: 0 },
    ['3D shape nets', 'Bentangan 3D'],
    ['Look at this net with 6 equal squares. Which 3D shape does it fold into?', 'Lihat bentangan dengan 6 segi empat sama ini. Bentuk 3D apakah yang terhasil?'],
    ['Count the faces: 6 equal square faces fold into a cube.', 'Kira permukaannya: 6 segi empat sama membentuk kubus.'],
    ['A cube has 6 equal square faces, 12 edges and 8 vertices.', 'Kubus mempunyai 6 permukaan segi empat sama, 12 tepi dan 8 bucu.']),

  task('7.1', 'pyramidnet', 'net', { net: 'pyramid', choices: ['cuboid', 'pyramid', 'cylinder'], goal: 1 },
    ['Square pyramid net', 'Bentangan piramid'],
    ['This net has 1 square base and 4 triangles. Which 3D shape is it?', 'Bentangan ini ada 1 tapak segi empat sama dan 4 segi tiga. Bentuk 3D apakah ini?'],
    ['The 4 triangles fold up to meet at one sharp vertex on top.', '4 segi tiga melipat ke atas bertemu pada satu bucu tajam.'],
    ['1 square face + 4 triangular faces make a square-based pyramid.', '1 muka segi empat sama + 4 muka segi tiga membentuk piramid bertapak segi empat sama.']),

  task('7.2', 'shape2d', 'shape', { choices: ['square', 'rectangle', 'triangle', 'circle'], goal: 1 },
    ['2D shape clues', 'Ciri bentuk 2D'],
    ['I have 4 straight sides (2 long, 2 short) and 4 corners. Tap my shape!', 'Saya ada 4 sisi lurus (2 panjang, 2 pendek) dan 4 bucu. Ketik bentuk saya!'],
    ['Opposite sides are equal, but not all four sides are the same length.', 'Sisi bertentangan sama panjang, tetapi bukan keempat-empatnya sama.'],
    ['A rectangle has 2 long sides, 2 short sides and 4 corners.', 'Segi empat tepat ada 2 sisi panjang, 2 sisi pendek dan 4 bucu.']),

  task('7.3', 'spaceclue', 'shape', { choices: ['cube', 'cylinder', 'cone', 'sphere'], goal: 1 },
    ['Mystery 3D shape', 'Bentuk 3D misteri'],
    ['I have 2 flat circular faces and 1 curved face. Which 3D shape am I?', 'Saya ada 2 permukaan rata berbentuk bulatan dan 1 permukaan melengkung. Siapakah saya?'],
    ['Think of a drink tin or a battery.', 'Bayangkan tin minuman atau bateri.'],
    ['A cylinder has 2 flat circular faces and 1 curved face.', 'Silinder mempunyai 2 permukaan rata bulat dan 1 permukaan melengkung.']),

  /* ===================== TOPIC 8: DATA HANDLING ===================== */
  task('8.1', 'tallysort', 'tally', { items: ['apple', 'star', 'apple', 'apple', 'star', 'apple'], goal: 6 },
    ['Tally chart', 'Jadual gundal'],
    ['Sort every sticker into the tally table.', 'Asingkan setiap pelekat ke dalam jadual gundal.'],
    ['Tap the matching row for each sticker shown.', 'Ketik baris yang sepadan bagi setiap pelekat yang ditunjukkan.'],
    ['4 apples and 2 stars — tally marks make counting easy!', '4 epal dan 2 bintang — tanda gundal memudahkan pengiraan!']),

  task('8.2', 'barchart', 'bar', { cats: [['Cats', 'Kucing'], ['Fish', 'Ikan'], ['Birds', 'Burung']], fixed: [4, 2], max: 6, step: 1, goal: 5 },
    ['Build a bar chart', 'Bina carta palang'],
    ['5 pupils like Birds. Raise the Birds bar to 5.', '5 orang murid suka Burung. Naikkan palang Burung kepada 5.'],
    ['Tap + until the Birds bar aligns with 5 on the scale.', 'Ketik + sehingga palang Burung sejajar dengan 5 pada skala.'],
    ['The Birds bar reaches 5, making it the tallest bar on the chart.', 'Palang Burung mencapai 5, menjadikannya palang tertinggi pada carta.']),

  task('8.3', 'barread', 'barread', { cats: [['Red', 'Merah'], ['Blue', 'Biru'], ['Green', 'Hijau']], vals: [6, 8, 4], choices: [2, 4, 14], goal: 4 },
    ['Read a bar chart', 'Baca carta palang'],
    ['Look at the bar chart. How many MORE pupils chose Blue than Green?', 'Lihat carta palang ini. Berapa LEBIH RAMAI murid memilih Biru berbanding Hijau?'],
    ['Blue = 8 and Green = 4. Find the difference: 8 − 4.', 'Biru = 8 dan Hijau = 4. Cari beza: 8 − 4.'],
    ['8 − 4 = 4 more pupils chose Blue than Green.', '8 − 4 = 4 orang murid lebih ramai memilih Biru berbanding Hijau.']),
]

export const tasksFor = (chapter) => activities.filter((a) => Number(a.sk[0]) === chapter)

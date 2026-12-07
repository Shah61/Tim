import { L, ai, probe, opt, choices, diag, rootmap, node, visual, twin, resolve } from '../dsl.js'

/* ================================================================
   PACK: Upper primary — Tahun 4, KSSR Mathematics
   Current class topic: Pecahan — pecahan daripada suatu kuantiti
   ================================================================ */

const mis = {
  fracstop: { name: L('Stopping after finding one part', 'Berhenti selepas mencari satu bahagian'), root: 'p.frac.concept' },
  frachalf: { name: L('Treating every fraction as “half”', 'Menganggap semua pecahan sebagai “separuh”'), root: 'p.frac.concept' },
  fracinv: { name: L('Mixing up the top and bottom numbers', 'Tertukar pengangka dan penyebut'), root: 'p.frac.concept' },
  multfact: { name: L('Times-table facts (6–9)', 'Fakta sifir (6–9)'), root: 'p.mul' },
  fracpic: { name: L('Reading fraction pictures', 'Membaca gambar pecahan'), root: 'p.frac.concept' },
}

const skills = {
  'p.mul': { name: L('Times tables 6–9', 'Sifir 6–9'), where: L('Year 3–4', 'Tahun 3–4'), subj: 'mt' },
  'p.div': { name: L('Division', 'Bahagi'), where: L('Year 4 · Ch 1', 'Tahun 4 · Bab 1'), subj: 'mt' },
  'p.frac.concept': { name: L('What fractions mean', 'Maksud pecahan'), where: L('Year 3 · Fractions', 'Tahun 3 · Pecahan'), subj: 'mt' },
  'p.frac.qty': { name: L('Fraction of a quantity', 'Pecahan daripada kuantiti'), where: L('Year 4 · Ch 2', 'Tahun 4 · Bab 2'), subj: 'mt' },
  'p.frac.eq': { name: L('Equivalent fractions', 'Pecahan setara'), where: L('Year 4 · Ch 2', 'Tahun 4 · Bab 2'), subj: 'mt' },
  'p.dec': { name: L('Decimals', 'Perpuluhan'), where: L('Year 4 · Ch 2', 'Tahun 4 · Bab 2'), subj: 'mt' },
  'p.money': { name: L('Money', 'Wang'), where: L('Year 4 · Ch 3', 'Tahun 4 · Bab 3'), subj: 'mt' },
  'p.time': { name: L('Time', 'Masa dan waktu'), where: L('Year 4 · Ch 4', 'Tahun 4 · Bab 4'), subj: 'mt' },
  'p.meas': { name: L('Measurement', 'Ukuran dan sukatan'), where: L('Year 4 · Ch 5', 'Tahun 4 · Bab 5'), subj: 'mt' },
  'p.add': { name: L('Add & subtract to 100 000', 'Tambah & tolak hingga 100 000'), where: L('Year 4 · Ch 1', 'Tahun 4 · Bab 1'), subj: 'mt' },
}

const questions = {
  p1: {
    id: 'p1', subj: 'mt', skill: 'p.mul', sp: 'SP 1.4', tag: 'refresh', topic: L('Times tables', 'Sifir'),
    prompt: L('What is', 'Berapakah'), math: '7 × 8',
    options: [{ id: 'a', text: '56', correct: true }, { id: 'b', text: '54', mis: 'multfact' }, { id: 'c', text: '48', mis: 'multfact' }, { id: 'd', text: '63', mis: 'multfact' }],
    hints: [L('7 × 8 is the same as 8 × 7.', '7 × 8 sama dengan 8 × 7.'), L('Try 7 × 4 = 28, then double it!', 'Cuba 7 × 4 = 28, kemudian gandakan!')],
    why: L('7 × 4 = 28, and double 28 is 56. Trick: 5, 6, 7, 8 → 56 = 7 × 8!', '7 × 4 = 28, dan dua kali 28 ialah 56. Helah: 5, 6, 7, 8 → 56 = 7 × 8!'),
    steps: [['7 × 4 = 28'], ['28 + 28 = 56', L('Double it', 'Gandakan')], ['7 × 8 = 56']],
    twin: { prompt: L('What is', 'Berapakah'), math: '6 × 8', options: [{ text: '48', correct: true }, { text: '46' }, { text: '54' }, { text: '42' }] },
    check: { prompt: L('And', 'Dan'), math: '8 × 7', options: [{ text: '56', correct: true }, { text: '54' }] },
  },
  p2: {
    id: 'p2', subj: 'mt', skill: 'p.frac.concept', sp: 'SP 2.1.1', tag: 'advance', topic: L('Fractions', 'Pecahan'),
    prompt: L('Which picture shows ¾ shaded?', 'Gambar manakah menunjukkan ¾ berlorek?'),
    visualOptions: true,
    options: [
      { id: 'a', text: '¾', bar: { parts: 4, shaded: 3 }, correct: true },
      { id: 'b', text: '¼', bar: { parts: 4, shaded: 1 }, mis: 'fracinv' },
      { id: 'c', text: '3/5', bar: { parts: 5, shaded: 3 }, mis: 'fracpic' },
      { id: 'd', text: '4/6', bar: { parts: 6, shaded: 4 }, mis: 'fracpic' },
    ],
    hints: [L('The bottom number tells how many equal parts.', 'Nombor bawah memberitahu berapa bahagian sama.'), L('Find the bar with 4 equal parts. Then count the shaded ones.', 'Cari bar dengan 4 bahagian sama. Kemudian kira yang berlorek.')],
    why: L('¾ means 4 equal parts, with 3 of them shaded.', '¾ bermaksud 4 bahagian sama, dengan 3 daripadanya berlorek.'),
    steps: [[L('Bottom number 4 → 4 equal parts', 'Penyebut 4 → 4 bahagian sama')], [L('Top number 3 → shade 3 parts', 'Pengangka 3 → lorek 3 bahagian')]],
    twin: { prompt: L('Which picture shows ⅔ shaded?', 'Gambar manakah menunjukkan ⅔ berlorek?'), visualOptions: true, options: [{ text: '⅔', bar: { parts: 3, shaded: 2 }, correct: true }, { text: '⅓', bar: { parts: 3, shaded: 1 } }, { text: '2/5', bar: { parts: 5, shaded: 2 } }] },
  },
  p3: {
    id: 'p3', subj: 'mt', skill: 'p.frac.qty', sp: 'SP 2.2.1', tag: 'advance', key: true, topic: L('Fraction of a quantity', 'Pecahan daripada kuantiti'),
    prompt: L('Ali has 18 marbles. He gives ⅔ of them to Ah Kow. How many marbles does he give?', 'Ali ada 18 biji guli. Dia memberi ⅔ daripadanya kepada Ah Kow. Berapa biji guli yang diberi?'),
    picture: { emoji: '🔵', n: 18 },
    options: [{ id: 'a', text: '12', correct: true }, { id: 'b', text: '6', mis: 'fracstop' }, { id: 'c', text: '9', mis: 'frachalf' }, { id: 'd', text: '27', mis: 'fracinv' }],
    hints: [L('Split the 18 marbles into 3 equal groups.', 'Bahagikan 18 biji guli kepada 3 kumpulan sama.'), L('Each group has 6. How many groups does Ali give?', 'Setiap kumpulan ada 6. Berapa kumpulan Ali beri?'), L('2 groups of 6 = ?', '2 kumpulan 6 = ?')],
    why: L('18 ÷ 3 = 6 marbles in each group. ⅔ means 2 groups: 2 × 6 = 12.', '18 ÷ 3 = 6 biji setiap kumpulan. ⅔ bermaksud 2 kumpulan: 2 × 6 = 12.'),
    steps: [['18 ÷ 3 = 6', L('Divide by the bottom number', 'Bahagi dengan penyebut')], ['6 × 2 = 12', L('Multiply by the top number', 'Darab dengan pengangka')]],
    twin: { prompt: L('Siti has 15 sweets. She gives ⅔ to her little brother. How many sweets does she give?', 'Siti ada 15 biji gula-gula. Dia beri ⅔ kepada adiknya. Berapa biji yang diberi?'), picture: { emoji: '🍬', n: 15 }, options: [{ text: '10', correct: true }, { text: '5' }, { text: '13' }, { text: '30' }] },
    check: { prompt: L('Quick one: ⅓ of 12 = ?', 'Soalan pantas: ⅓ daripada 12 = ?'), options: [{ text: '4', correct: true }, { text: '3' }, { text: '36' }] },
    flow: 'fraction',
  },
  p4: {
    id: 'p4', subj: 'mt', skill: 'p.frac.qty', sp: 'SP 2.2.1', tag: 'repair', topic: L('Fraction of a quantity', 'Pecahan daripada kuantiti'),
    prompt: L('What is ½ of 14?', 'Berapakah ½ daripada 14?'),
    options: [{ id: 'a', text: '7', correct: true }, { id: 'b', text: '28', mis: 'fracinv' }, { id: 'c', text: '12', mis: 'frachalf' }, { id: 'd', text: '6', mis: 'fracstop' }],
    hints: [L('Half means 2 equal groups.', 'Separuh bermaksud 2 kumpulan sama.')],
    why: L('½ of 14 → 14 ÷ 2 = 7.', '½ daripada 14 → 14 ÷ 2 = 7.'),
    steps: [['14 ÷ 2 = 7'], ['7 × 1 = 7']],
    twin: { prompt: L('What is ½ of 18?', 'Berapakah ½ daripada 18?'), options: [{ text: '9', correct: true }, { text: '36' }, { text: '16' }] },
  },
  p5: {
    id: 'p5', subj: 'mt', skill: 'p.money', sp: 'SP 3.1.2', tag: 'advance', topic: L('Money', 'Wang'),
    prompt: L('Hana has RM24. She spends ¼ of it on a storybook. How much does the book cost?', 'Hana ada RM24. Dia belanja ¼ daripadanya untuk buku cerita. Berapakah harga buku itu?'),
    options: [{ id: 'a', text: 'RM6', correct: true }, { id: 'b', text: 'RM4', mis: 'fracinv' }, { id: 'c', text: 'RM20', mis: 'fracinv' }, { id: 'd', text: 'RM18', mis: 'fracstop' }],
    hints: [L('Split RM24 into 4 equal parts.', 'Bahagikan RM24 kepada 4 bahagian sama.')],
    why: L('RM24 ÷ 4 = RM6. ¼ is one part, so the book costs RM6.', 'RM24 ÷ 4 = RM6. ¼ ialah satu bahagian, jadi buku itu RM6.'),
    steps: [['RM24 ÷ 4 = RM6'], ['RM6 × 1 = RM6']],
    twin: { prompt: L('Ravi has RM30. He saves ⅓ of it. How much does he save?', 'Ravi ada RM30. Dia simpan ⅓ daripadanya. Berapa yang disimpan?'), options: [{ text: 'RM10', correct: true }, { text: 'RM3' }, { text: 'RM20' }, { text: 'RM90' }] },
  },
  ps1: {
    id: 'ps1', subj: 'sn', skill: 'ps.plant', sp: 'SP 6.1', tag: 'advance', topic: L('Living things', 'Benda hidup'),
    prompt: L('What do plants need to make their own food?', 'Apakah yang diperlukan tumbuhan untuk membuat makanan sendiri?'),
    options: [{ id: 'a', text: L('Sunlight, water & air', 'Cahaya matahari, air & udara'), correct: true }, { id: 'b', text: L('Only soil', 'Tanah sahaja') }, { id: 'c', text: L('Sugar & salt', 'Gula & garam') }, { id: 'd', text: L('Darkness', 'Kegelapan') }],
    hints: [L('Leaves are like tiny kitchens that need light.', 'Daun seperti dapur kecil yang perlukan cahaya.')],
    why: L('Plants use sunlight, water and carbon dioxide from the air to make food (photosynthesis).', 'Tumbuhan menggunakan cahaya matahari, air dan karbon dioksida untuk membuat makanan (fotosintesis).'),
    steps: [[L('Sunlight ☀️ + water 💧 + air 🌬️', 'Cahaya ☀️ + air 💧 + udara 🌬️')], [L('→ food for the plant', '→ makanan tumbuhan')]],
    twin: { prompt: L('Which part of the plant makes food?', 'Bahagian tumbuhan manakah membuat makanan?'), options: [{ text: L('Leaf', 'Daun'), correct: true }, { text: L('Root', 'Akar') }] },
  },
  pe1: {
    id: 'pe1', subj: 'bi', skill: 'pe.grammar', sp: 'Grammar', tag: 'advance', topic: L('There is / There are'),
    prompt: L('“There ___ three durians on the table.”'),
    options: [{ id: 'a', text: 'are', correct: true }, { id: 'b', text: 'is' }, { id: 'c', text: 'am' }, { id: 'd', text: 'be' }],
    hints: [L('Three durians — one or many?')],
    why: L('More than one thing → “there are”.'),
    steps: [[L('three durians = many')], [L('many → are ✓')]],
    twin: { prompt: L('“There ___ a cat under the chair.”'), options: [{ text: 'is', correct: true }, { text: 'are' }] },
  },
}

/* ---------------- Tutor flows ---------------- */
function flowFraction(q, o) {
  const T = twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })
  const twinHelp = [
    ai('Almost! Split 15 into 3 equal groups first. How many in each group? Then take 2 groups.', 'Hampir! Bahagikan 15 kepada 3 kumpulan sama dulu. Berapa dalam setiap kumpulan? Kemudian ambil 2 kumpulan.'),
    visual('groups', { total: 15, groups: 3, take: 2, emoji: '🍬' }),
    { type: 'twinRetry' },
  ]

  if (o.mis === 'fracstop') {
    return {
      start: [
        ai('Hmm, **6**! I think you’re halfway there. 🌱', 'Hmm, **6**! Kancil rasa kamu dah separuh jalan. 🌱'),
        ai('Let’s find out together. Can you colour **⅔** of this bar?', 'Jom cari sama-sama. Boleh kamu warnakan **⅔** daripada bar ini?'),
        { type: 'shade', parts: 3, target: 2, next: { correct: 'conceptOK', wrong: 'conceptGap' }, diagnostic: true },
      ],
      conceptOK: [
        ai('Perfect! You know exactly what ⅔ means. 🎉 So each part is 18 ÷ 3 = **6** marbles. That’s the 6 you found!', 'Tepat sekali! Kamu tahu maksud ⅔. 🎉 Jadi setiap bahagian ialah 18 ÷ 3 = **6** biji. Itulah 6 yang kamu jumpa!'),
        visual('groups', { total: 18, groups: 3, take: 1, emoji: '🔵' }),
        ai('But Ali gives **2** parts, not 1. What is 2 groups of 6?', 'Tapi Ali beri **2** bahagian, bukan 1. Berapakah 2 kumpulan 6?'),
        probe(L('Calculate:', 'Kira:'), [opt('12', true), opt('8'), opt('62')], { correct: 'stoppedEarly', wrong: 'multGap' }, { math: '6 × 2', diagnostic: true }),
      ],
      stoppedEarly: [
        diag('slip', L('You understand fractions AND times tables', 'Kamu faham pecahan DAN sifir'),
          L('You just stopped one step early. That’s the easiest kind of mistake to fix!', 'Kamu cuma berhenti satu langkah terlalu awal. Ini jenis silap paling mudah dibaiki!')),
        visual('groups', { total: 18, groups: 3, take: 2, emoji: '🔵' }),
        ai('Kancil’s trick: **Divide first, then multiply.** Divide by the bottom number. Multiply by the top number.', 'Helah Kancil: **Bahagi dulu, kemudian darab.** Bahagi dengan nombor bawah. Darab dengan nombor atas.'),
        choices([L('Got it! 👍', 'Faham! 👍'), 'twin']),
      ],
      multGap: [
        ai('Your fraction thinking is spot on! 👏 The tricky part is actually the multiplication.', 'Pemikiran pecahan kamu tepat! 👏 Bahagian yang sukar sebenarnya ialah darab.'),
        diag('root', L('Fractions ✓ · Times table of 6 needs practice', 'Pecahan ✓ · Sifir 6 perlu latihan'),
          L('This is different from a fraction problem — and that’s why Kancil asked. I’ll add a 2-minute times-table warm-up to tomorrow’s session.', 'Ini berbeza daripada masalah pecahan — sebab itu Kancil bertanya. Saya akan tambah 2 minit latihan sifir dalam sesi esok.')),
        visual('array', { rows: 2, cols: 6 }),
        ai('Count the dots: 2 rows of 6 makes **12**. So ⅔ of 18 is 12!', 'Kira titik: 2 baris 6 menjadi **12**. Jadi ⅔ daripada 18 ialah 12!'),
        choices([L('Got it! 👍', 'Faham! 👍'), 'twinMul']),
      ],
      conceptGap: [
        ai('Good try! Let’s look closer. The **bottom number (3)** tells us how many equal groups. The **top number (2)** tells us how many groups we take.', 'Cubaan yang baik! Jom lihat lebih dekat. **Nombor bawah (3)** memberitahu berapa kumpulan sama. **Nombor atas (2)** memberitahu berapa kumpulan kita ambil.'),
        diag('concept', L('Still building: what the top number means', 'Sedang membina: maksud nombor atas'), L('This is the idea underneath the whole topic, so it’s worth 2 minutes.', 'Ini idea asas untuk seluruh topik, jadi berbaloi 2 minit.')),
        rootmap([
          node(L('Fraction of a quantity', 'Pecahan daripada kuantiti'), L('Year 4 · SP 2.2.1', 'Tahun 4 · SP 2.2.1'), 'here'),
          node(L('What fractions mean', 'Maksud pecahan'), L('Year 3 · Fractions', 'Tahun 3 · Pecahan'), 'root'),
        ], L('The tricky part starts in Year 3.', 'Bahagian sukar bermula di Tahun 3.')),
        visual('groups', { total: 18, groups: 3, take: 2, emoji: '🔵' }),
        ai('Let’s try colouring again:', 'Jom cuba warnakan sekali lagi:'),
        { type: 'shade', parts: 3, target: 2, next: { correct: 'twinConcept', wrong: 'twinConcept' } },
      ],
      twin: [ai('Now you try one!', 'Sekarang kamu cuba!'), T],
      twinMul: [ai('Now you try one!', 'Sekarang kamu cuba!'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveMul', wrong: 'twinHelp' })],
      twinConcept: [ai('Yes! Now try one on your own:', 'Ya! Sekarang cuba sendiri:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveConcept', wrong: 'twinHelp' })],
      twinHelp,
      resolve: [resolve({ mis: 'fracstop', path: 'p3-stop', skills: [{ id: 'p.frac.qty', delta: 18 }], recheck: L('Thursday', 'Khamis'), sticker: '🦋' })],
      resolveMul: [resolve({ mis: 'multfact', path: 'p3-mult', skills: [{ id: 'p.frac.qty', delta: 14 }, { id: 'p.mul', delta: 6 }], recheck: L('tomorrow', 'esok'), sticker: '🦋', note: L('Times-table warm-up added to tomorrow', 'Latihan sifir ditambah untuk esok') })],
      resolveConcept: [resolve({ mis: 'fracstop', path: 'p3-concept', rootFixed: true, skills: [{ id: 'p.frac.concept', delta: 16 }, { id: 'p.frac.qty', delta: 14 }], recheck: L('Thursday', 'Khamis'), sticker: '🦋' })],
    }
  }

  if (o.mis === 'frachalf') {
    return {
      start: [
        ai('You found **half** of 18 — that’s 9. But this question is about **⅔**, not ½.', 'Kamu cari **separuh** daripada 18 — iaitu 9. Tapi soalan ini tentang **⅔**, bukan ½.'),
        ai('Can you colour ⅔ of this bar?', 'Boleh kamu warnakan ⅔ daripada bar ini?'),
        { type: 'shade', parts: 3, target: 2, next: { correct: 'ok', wrong: 'ok' }, diagnostic: true },
      ],
      ok: [
        diag('concept', L('Each fraction splits into its own number of groups', 'Setiap pecahan membahagi kepada bilangan kumpulannya sendiri'), L('½ → 2 groups. ⅓ → 3 groups. ¼ → 4 groups. The bottom number decides!', '½ → 2 kumpulan. ⅓ → 3 kumpulan. ¼ → 4 kumpulan. Nombor bawah yang menentukan!')),
        visual('groups', { total: 18, groups: 3, take: 2, emoji: '🔵' }),
        choices([L('Got it! 👍', 'Faham! 👍'), 'twin']),
      ],
      twin: [ai('Your turn:', 'Giliran kamu:'), T],
      twinHelp,
      resolve: [resolve({ mis: 'frachalf', path: 'p3-half', skills: [{ id: 'p.frac.qty', delta: 16 }], recheck: L('Thursday', 'Khamis'), sticker: '🦋' })],
    }
  }

  // fracinv (27)
  return {
    start: [
      ai('You got **27** — that’s bigger than 18! 🤔 Can Ali give away more marbles than he has?', 'Kamu dapat **27** — lebih besar daripada 18! 🤔 Bolehkah Ali beri lebih banyak guli daripada yang dia ada?'),
      probe(L('If you give away part of something, you get…', 'Jika kamu beri sebahagian daripada sesuatu, kamu dapat…'), [opt(L('Less than you started with', 'Kurang daripada asal'), true), opt(L('More than you started with', 'Lebih daripada asal'))], { correct: 'ok', wrong: 'ok' }, { diagnostic: true }),
    ],
    ok: [
      diag('concept', L('Top and bottom numbers got swapped', 'Nombor atas dan bawah tertukar'), L('You divided by 2 and multiplied by 3. It’s the other way: **divide by the bottom (3), multiply by the top (2)**.', 'Kamu bahagi dengan 2 dan darab dengan 3. Sepatutnya terbalik: **bahagi dengan bawah (3), darab dengan atas (2)**.')),
      visual('groups', { total: 18, groups: 3, take: 2, emoji: '🔵' }),
      choices([L('Got it! 👍', 'Faham! 👍'), 'twin']),
    ],
    twin: [ai('Your turn:', 'Giliran kamu:'), T],
    twinHelp,
    resolve: [resolve({ mis: 'fracinv', path: 'p3-inv', skills: [{ id: 'p.frac.qty', delta: 16 }, { id: 'p.frac.concept', delta: 6 }], recheck: L('Thursday', 'Khamis'), sticker: '🦋' })],
  }
}

const warmup = {
  start: 'w2',
  items: {
    w1: { level: 1, skill: 'p.mul', math: '4 × 5', prompt: L('What is', 'Berapakah'), options: [{ text: '20', correct: true }, { text: '9' }, { text: '25' }, { text: '45' }], up: 'w2', down: 'w5' },
    w2: { level: 2, skill: 'p.mul', math: '6 × 7', prompt: L('What is', 'Berapakah'), options: [{ text: '42', correct: true }, { text: '36' }, { text: '48' }, { text: '13' }], up: 'w3', down: 'w1' },
    w3: { level: 2, skill: 'p.frac.concept', math: '½ of 10', prompt: L('What is', 'Berapakah'), options: [{ text: '5', correct: true }, { text: '20' }, { text: '2' }], up: 'w4', down: 'w1' },
    w4: { level: 3, skill: 'p.frac.qty', math: '¾ of 12', prompt: L('What is', 'Berapakah'), options: [{ text: '9', correct: true }, { text: '3' }, { text: '16' }, { text: '4' }], up: 'w3', down: 'w2' },
    w5: { level: 1, skill: 'p.add', math: '35 + 27', prompt: L('What is', 'Berapakah'), options: [{ text: '62', correct: true }, { text: '52' }, { text: '512' }], up: 'w2', down: 'w1' },
  },
}

const map = {
  height: 640,
  sections: [
    { y: 18, label: L('Year 3 · foundations', 'Tahun 3 · asas') },
    { y: 270, label: L('Year 4 · this year', 'Tahun 4 · tahun ini') },
  ],
  nodes: [
    { id: 'p.mul', x: 80, y: 110 },
    { id: 'p.frac.concept', x: 220, y: 140 },
    { id: 'p.add', x: 312, y: 70 },
    { id: 'p.div', x: 76, y: 350 },
    { id: 'p.frac.qty', x: 170, y: 430 },
    { id: 'p.frac.eq', x: 300, y: 360 },
    { id: 'p.dec', x: 300, y: 500 },
    { id: 'p.money', x: 90, y: 560 },
    { id: 'p.time', x: 236, y: 590 },
  ],
  edges: [
    ['p.mul', 'p.div'], ['p.mul', 'p.frac.qty'], ['p.frac.concept', 'p.frac.qty'], ['p.frac.concept', 'p.frac.eq'], ['p.div', 'p.frac.qty'],
    ['p.frac.eq', 'p.dec'], ['p.frac.qty', 'p.money'], ['p.add', 'p.money'], ['p.add', 'p.time'],
  ],
  current: 'p.frac.qty',
  next: 'p.frac.eq',
  root: 'p.mul',
}

const T = (id, ch, en, ms, m, extra = {}) => ({ id, ch, name: L(en, ms), mastery: m, ...extra })
const subjects = [
  {
    id: 'mt', mastery: 63, trend: +6, current: L('Ch 2 · Fractions', 'Bab 2 · Pecahan'), map: true,
    topics: [
      T('t1', 1, 'Whole Numbers & Operations', 'Nombor Bulat dan Operasi', 74, { status: 'done', tp: 4 }),
      T('t2', 2, 'Fractions, Decimals & Percentages', 'Pecahan, Perpuluhan dan Peratus', 51, {
        status: 'current', featured: true, tp: 3,
        sps: [
          { code: '2.1.1', skill: 'p.frac.concept', name: L('Name & represent fractions', 'Menamakan & mewakilkan pecahan') },
          { code: '2.1.2', skill: 'p.frac.eq', name: L('Equivalent fractions', 'Pecahan setara') },
          { code: '2.2.1', skill: 'p.frac.qty', name: L('Fraction of a quantity', 'Pecahan daripada kuantiti') },
          { code: '2.3.1', skill: 'p.dec', name: L('Decimals to 3 places', 'Perpuluhan hingga 3 tempat') },
        ],
        qs: ['p2', 'p3', 'p4'], lesson: 'fraction',
      }),
      T('t3', 3, 'Money', 'Wang', 78, { status: 'next' }),
      T('t4', 4, 'Time', 'Masa dan Waktu', 0, { status: 'upcoming' }),
      T('t5', 5, 'Measurement', 'Ukuran dan Sukatan', 0, { status: 'upcoming' }),
      T('t6', 6, 'Space', 'Ruang', 0, { status: 'upcoming' }),
      T('t7', 7, 'Coordinates, Ratio & Proportion', 'Koordinat, Nisbah dan Kadaran', 0, { status: 'upcoming' }),
      T('t8', 8, 'Data Handling', 'Pengurusan Data', 0, { status: 'upcoming' }),
    ],
  },
  { id: 'sn', mastery: 72, trend: +2, current: L('Living things', 'Benda hidup'), topics: [T('s1', 1, 'Living things', 'Benda hidup', 72, { status: 'current', featured: true, tp: 4, qs: ['ps1'] })] },
  { id: 'bm', mastery: 79, trend: +1, current: L('Membaca & memahami', 'Membaca & memahami'), topics: [T('b1', 1, 'Membaca & memahami', 'Membaca & memahami', 79, { status: 'current', tp: 4 })] },
  { id: 'bi', mastery: 68, trend: +4, current: L('There is / There are'), topics: [T('e1', 1, 'There is / There are', 'There is / There are', 68, { status: 'current', featured: true, tp: 4, qs: ['pe1'] })] },
  { id: 'sj', mastery: 70, trend: 0, current: L('Prehistoric times', 'Zaman prasejarah'), topics: [T('h1', 1, 'Prehistoric times', 'Zaman prasejarah', 70, { status: 'current', tp: 4 })] },
  { id: 'pi', mastery: 82, trend: +1, current: L('Akhlak', 'Akhlak'), topics: [T('p1', 1, 'Akhlak', 'Akhlak', 82, { status: 'current', tp: 5 })] },
  { id: 'rbt', mastery: 75, trend: +3, current: L('Simple machines', 'Mesin ringkas'), topics: [T('r1', 1, 'Simple machines', 'Mesin ringkas', 75, { status: 'current', tp: 4 })] },
]

const lessons = {
  fraction: {
    title: L('Fraction of a quantity', 'Pecahan daripada kuantiti'),
    minutes: 3,
    cards: [
      { kind: 'hook', title: L('Sharing kuih fairly', 'Berkongsi kuih dengan adil'), body: L('Mak bought 12 kuih lapis for 3 friends. To share fairly, every friend gets the same amount.', 'Mak beli 12 keping kuih lapis untuk 3 orang kawan. Untuk berkongsi secara adil, setiap kawan dapat sama banyak.'), visual: 'kuih' },
      { kind: 'idea', title: L('Bottom number = how many groups', 'Nombor bawah = berapa kumpulan'), body: L('⅓ of 12 → split 12 into **3 equal groups**. Each group has 4.', '⅓ daripada 12 → bahagi 12 kepada **3 kumpulan sama**. Setiap kumpulan ada 4.'), groups: { total: 12, groups: 3, take: 1, emoji: '🍰' } },
      { kind: 'idea', title: L('Top number = how many groups you take', 'Nombor atas = berapa kumpulan diambil'), body: L('⅔ of 12 → take **2** of those groups: 4 + 4 = 8.', '⅔ daripada 12 → ambil **2** kumpulan: 4 + 4 = 8.'), groups: { total: 12, groups: 3, take: 2, emoji: '🍰' } },
      { kind: 'trap', title: L('Kancil’s trick', 'Helah Kancil'), body: L('**Divide first, then multiply.** Divide by the bottom, multiply by the top.', '**Bahagi dulu, kemudian darab.** Bahagi dengan bawah, darab dengan atas.'), visual: 'divmul' },
      { kind: 'check', title: L('Your turn', 'Giliran kamu'), q: { prompt: L('¾ of 8 = ?', '¾ daripada 8 = ?'), options: [{ text: '6', correct: true }, { text: '2' }, { text: '4' }] } },
    ],
  },
}

export default {
  id: 'primary',
  mis,
  skills,
  questions,
  subjects,
  lessons,
  warmup,
  map,
  session: {
    items: ['p1', 'p2', 'p3', 'p4', 'p5'],
    minutes: 10,
    reasons: [
      { tag: 'refresh', text: L('Warm-up: times table of 7 & 8', 'Memanaskan badan: sifir 7 & 8') },
      { tag: 'repair', text: L('Yesterday’s tricky one: half of 14', 'Soalan sukar semalam: separuh daripada 14') },
      { tag: 'advance', text: L('Cikgu Ravi’s topic: fractions of a quantity', 'Topik Cikgu Ravi: pecahan daripada kuantiti') },
    ],
  },
  thenNow: [
    { ago: L('4 weeks ago', '4 minggu lalu'), skill: L('Times tables', 'Sifir'), then: L('7 × 8 took you 14 seconds', '7 × 8 ambil masa 14 saat'), thenMath: '14s', now: L('Now you answer in 3 seconds', 'Kini kamu jawab dalam 3 saat'), nowStat: '3s' },
    { ago: L('2 weeks ago', '2 minggu lalu'), skill: L('Fractions', 'Pecahan'), then: L('You thought ¼ was bigger than ½', 'Kamu fikir ¼ lebih besar daripada ½'), thenMath: '¼ > ½', now: L('You compared 8 fractions correctly this week', 'Kamu bandingkan 8 pecahan dengan betul minggu ini'), nowStat: '8/8' },
  ],
  flows: { fraction: flowFraction },
  trend: [48, 50, 49, 53, 56, 57, 60, 63],
  fading: [
    { skill: 'p.mul', strength: 58 },
    { skill: 'p.frac.eq', strength: 64 },
  ],
  exam: { name: L('UASA Mathematics', 'UASA Matematik'), days: 34, readiness: 71 },
  mission: { goal: 120, label: L('4 Cempaka: fix 120 mistakes together this month', '4 Cempaka: baiki 120 kesilapan bersama bulan ini') },
  teacherTask: { from: 'Cikgu Ravi', title: L('Fractions practice', 'Latihan pecahan'), due: L('Due Friday', 'Hantar Jumaat'), total: 8, done: 2 },
  seed: () => ({
    skills: { 'p.mul': 62, 'p.div': 70, 'p.frac.concept': 66, 'p.frac.qty': 45, 'p.frac.eq': 58, 'p.dec': 51, 'p.money': 78, 'p.time': 0, 'p.add': 84, 'p.meas': 0, 'ps.plant': 72, 'pe.grammar': 68 },
    mis: { fracstop: 'active', multfact: 'checking', fracinv: 'fixed' },
    sessionDone: false, sessionsCompleted: 17, answered: 268, firstTry: 189,
    calib: { sureRight: 52, sureWrong: 12, unsureRight: 17, unsureWrong: 19 },
    rhythm: [true, false, true, true, false, false, false],
    minutes: 156,
    mistakes: [{ qid: 'p4', mis: 'fracinv', skill: 'p.frac.qty', at: Date.now() - 86400000, status: 'new' }],
    fixedToday: [], paths: [], stickers: ['🌺', '🐢', '🐅'], lastSession: null, classMission: 97,
    hintsUsed: 44, independence: 64,
  }),
}

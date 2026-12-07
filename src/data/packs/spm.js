import { L, ai, probe, opt, choices, diag, rootmap, node, steps, visual, twin, resolve, compare } from '../dsl.js'

/* ================================================================
   PACK: Upper secondary — Tingkatan 5, SPM revision
   Focus: KSSM Mathematics Form 4 · Ch 1 Quadratic Functions & Equations
   ================================================================ */

const mis = {
  rootsign: { name: L('Reading roots straight off the brackets', 'Membaca punca terus daripada kurungan'), root: 'f1.le' },
  factorpair: { name: L('Choosing the wrong factor pair', 'Memilih pasangan faktor yang salah'), root: 'f4.quad.factor' },
  expandsign: { name: L('Sign errors when expanding brackets', 'Silap tanda semasa mengembangkan kurungan'), root: 'f1.int' },
  transpose: { name: L('Sign kept when moving a term across "="', 'Tanda tidak ditukar apabila memindahkan sebutan'), root: 'f1.le' },
  productsign: { name: L('Sign of the constant term', 'Tanda sebutan pemalar'), root: 'f1.int' },
}

const skills = {
  'f1.int': { name: L('Integers', 'Integer'), where: L('Form 1 · Ch 1', 'T1 · Bab 1'), subj: 'mt' },
  'f1.le': { name: L('Linear equations', 'Persamaan linear'), where: L('Form 1 · Ch 6', 'T1 · Bab 6'), subj: 'mt' },
  'f2.fact': { name: L('Factorisation', 'Pemfaktoran'), where: L('Form 2 · Ch 2', 'T2 · Bab 2'), subj: 'mt' },
  'f4.quad.factor': { name: L('Factorising quadratics', 'Pemfaktoran kuadratik'), where: L('Form 4 · Ch 1', 'T4 · Bab 1'), subj: 'mt' },
  'f4.quad.roots': { name: L('Roots of quadratic equations', 'Punca persamaan kuadratik'), where: L('Form 4 · SP 1.2', 'T4 · SP 1.2'), subj: 'mt' },
  'f4.quad.func': { name: L('Quadratic functions & graphs', 'Fungsi & graf kuadratik'), where: L('Form 4 · SP 1.1', 'T4 · SP 1.1'), subj: 'mt' },
  'f4.base': { name: L('Number bases', 'Asas nombor'), where: L('Form 4 · Ch 2', 'T4 · Bab 2'), subj: 'mt' },
  'f4.logic': { name: L('Logical reasoning', 'Penaakulan logik'), where: L('Form 4 · Ch 3', 'T4 · Bab 3'), subj: 'mt' },
  'f4.sets': { name: L('Operations on sets', 'Operasi set'), where: L('Form 4 · Ch 4', 'T4 · Bab 4'), subj: 'mt' },
  'f4.graph': { name: L('Graphs of motion', 'Graf gerakan'), where: L('Form 4 · Ch 7', 'T4 · Bab 7'), subj: 'mt' },
  'f5.var': { name: L('Variation', 'Ubahan'), where: L('Form 5 · Ch 1', 'T5 · Bab 1'), subj: 'mt' },
  'f5.mat': { name: L('Matrices', 'Matriks'), where: L('Form 5 · Ch 2', 'T5 · Bab 2'), subj: 'mt' },
  'fz.vec': { name: L('Scalars & vectors', 'Skalar & vektor'), where: L('Form 4 Physics', 'Fizik T4'), subj: 'fz' },
  'fz.motion': { name: L('Linear motion', 'Gerakan linear'), where: L('Form 4 Physics', 'Fizik T4'), subj: 'fz' },
}

const questions = {
  s1: {
    id: 's1', subj: 'mt', skill: 'f1.le', sp: 'T1 · SP 6.2', tag: 'refresh', topic: L('Linear equations', 'Persamaan linear'),
    prompt: L('Solve:', 'Selesaikan:'), math: '2x − 7 = −1',
    options: [{ id: 'a', text: 'x = 3', correct: true }, { id: 'b', text: 'x = −4', mis: 'transpose' }, { id: 'c', text: 'x = 4', mis: 'transpose' }, { id: 'd', text: 'x = −3', mis: 'transpose' }],
    hints: [L('Add 7 to both sides first.', 'Tambah 7 pada kedua-dua belah dahulu.')],
    why: L('2x = −1 + 7 = 6, so x = 3.', '2x = −1 + 7 = 6, jadi x = 3.'),
    steps: [['2x − 7 = −1'], ['2x = 6', L('+7 both sides', '+7 kedua-dua belah')], ['x = 3']],
    pick: { at: 1, options: ['2x = 6', '2x = −8'], correct: 0 },
    twin: { prompt: L('Solve:', 'Selesaikan:'), math: '3x + 5 = −4', options: [{ text: 'x = −3', correct: true }, { text: 'x = 3' }, { text: 'x = −1/3' }] },
  },
  s2: {
    id: 's2', subj: 'mt', skill: 'f4.quad.roots', sp: 'SP 1.2.4', tag: 'advance', key: true, topic: L('Quadratic equations', 'Persamaan kuadratik'),
    prompt: L('Solve the quadratic equation.', 'Selesaikan persamaan kuadratik.'), math: 'x² − 5x + 6 = 0',
    options: [{ id: 'a', text: 'x = 2,  x = 3', correct: true }, { id: 'b', text: 'x = −2,  x = −3', mis: 'rootsign' }, { id: 'c', text: 'x = 1,  x = 6', mis: 'factorpair' }, { id: 'd', text: 'x = −1,  x = 6', mis: 'factorpair' }],
    hints: [L('Find two numbers that multiply to +6 and add to −5.', 'Cari dua nombor yang hasil darabnya +6 dan hasil tambahnya −5.'), L('(x − 2)(x − 3) = 0', '(x − 2)(x − 3) = 0'), L('Set each bracket equal to 0.', 'Samakan setiap kurungan dengan 0.')],
    why: L('x² − 5x + 6 = (x − 2)(x − 3) = 0, so x = 2 or x = 3.', 'x² − 5x + 6 = (x − 2)(x − 3) = 0, jadi x = 2 atau x = 3.'),
    steps: [['x² − 5x + 6 = 0'], ['(x − 2)(x − 3) = 0', L('Factorise', 'Faktorkan')], ['x − 2 = 0  or  x − 3 = 0', L('Each bracket = 0', 'Setiap kurungan = 0')], ['x = 2,  x = 3']],
    twin: { prompt: L('Solve the quadratic equation.', 'Selesaikan persamaan kuadratik.'), math: 'x² − 7x + 10 = 0', options: [{ text: 'x = 2,  x = 5', correct: true }, { text: 'x = −2,  x = −5' }, { text: 'x = 1,  x = 10' }, { text: 'x = −1,  x = 10' }] },
    check: { prompt: L('If (x − 4)(x + 1) = 0, the roots are…', 'Jika (x − 4)(x + 1) = 0, puncanya ialah…'), options: [{ text: '4 and −1', correct: true }, { text: '−4 and 1' }] },
    flow: 'roots',
  },
  s3: {
    id: 's3', subj: 'mt', skill: 'f4.quad.roots', sp: 'SP 1.2.5', tag: 'advance', topic: L('Quadratic equations', 'Persamaan kuadratik'),
    prompt: L('A quadratic equation has roots 4 and −1. Which is the equation?', 'Suatu persamaan kuadratik mempunyai punca 4 dan −1. Manakah persamaannya?'),
    options: [{ id: 'a', text: 'x² − 3x − 4 = 0', correct: true }, { id: 'b', text: 'x² + 3x − 4 = 0', mis: 'rootsign' }, { id: 'c', text: 'x² − 3x + 4 = 0', mis: 'productsign' }, { id: 'd', text: 'x² + 5x − 4 = 0', mis: 'expandsign' }],
    hints: [L('Roots 4 and −1 come from (x − 4)(x + 1) = 0.', 'Punca 4 dan −1 datang daripada (x − 4)(x + 1) = 0.'), L('Now expand carefully.', 'Sekarang kembangkan dengan teliti.')],
    why: L('(x − 4)(x + 1) = x² + x − 4x − 4 = x² − 3x − 4.', '(x − 4)(x + 1) = x² + x − 4x − 4 = x² − 3x − 4.'),
    steps: [['(x − 4)(x + 1) = 0', L('Roots → brackets (flip the signs)', 'Punca → kurungan (tukar tanda)')], ['x² + x − 4x − 4 = 0', L('Expand', 'Kembangkan')], ['x² − 3x − 4 = 0']],
    twin: { prompt: L('Roots 3 and −2. Which equation?', 'Punca 3 dan −2. Manakah persamaannya?'), options: [{ text: 'x² − x − 6 = 0', correct: true }, { text: 'x² + x − 6 = 0' }, { text: 'x² − x + 6 = 0' }] },
  },
  s4: {
    id: 's4', subj: 'mt', skill: 'f4.quad.factor', sp: 'SP 1.2.2', tag: 'repair', topic: L('Expanding brackets', 'Kembangan'),
    prompt: L('Expand:', 'Kembangkan:'), math: '(x − 3)(x + 2)',
    options: [{ id: 'a', text: 'x² − x − 6', correct: true }, { id: 'b', text: 'x² + x − 6', mis: 'expandsign' }, { id: 'c', text: 'x² − 5x − 6', mis: 'expandsign' }, { id: 'd', text: 'x² − 6', mis: 'expandsign' }],
    hints: [L('Multiply each term in the first bracket by each term in the second.', 'Darab setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua.')],
    why: L('x·x + 2x − 3x − 6 = x² − x − 6.', 'x·x + 2x − 3x − 6 = x² − x − 6.'),
    steps: [['x² + 2x − 3x − 6', L('Four products', 'Empat hasil darab')], ['x² − x − 6', L('Combine like terms', 'Gabung sebutan serupa')]],
    pick: { at: 1, options: ['x² − x − 6', 'x² + x − 6'], correct: 0 },
    twin: { prompt: L('Expand:', 'Kembangkan:'), math: '(x + 4)(x − 1)', options: [{ text: 'x² + 3x − 4', correct: true }, { text: 'x² − 3x − 4' }, { text: 'x² + 5x − 4' }] },
  },
  f1: {
    id: 'f1', subj: 'fz', skill: 'fz.vec', sp: 'SP 2.1', tag: 'refresh', topic: L('Linear motion', 'Gerakan linear'),
    prompt: L('Which of these is a vector quantity?', 'Antara berikut, yang manakah kuantiti vektor?'),
    options: [{ id: 'a', text: L('Velocity', 'Halaju'), correct: true }, { id: 'b', text: L('Speed', 'Laju') }, { id: 'c', text: L('Distance', 'Jarak') }, { id: 'd', text: L('Time', 'Masa') }],
    hints: [L('A vector needs a direction as well as a size.', 'Vektor perlukan arah dan magnitud.')],
    why: L('Velocity = speed in a stated direction, so it’s a vector.', 'Halaju = laju dalam arah tertentu, jadi ia vektor.'),
    steps: [[L('Scalar: size only (speed, distance, time)', 'Skalar: magnitud sahaja (laju, jarak, masa)')], [L('Vector: size + direction (velocity) ✓', 'Vektor: magnitud + arah (halaju) ✓')]],
    twin: { prompt: L('Which is a scalar?', 'Yang manakah skalar?'), options: [{ text: L('Mass', 'Jisim'), correct: true }, { text: L('Displacement', 'Sesaran') }, { text: L('Force', 'Daya') }] },
  },
  f2: {
    id: 'f2', subj: 'fz', skill: 'fz.motion', sp: 'SP 2.1.3', tag: 'advance', topic: L('Linear motion', 'Gerakan linear'),
    prompt: L('A car accelerates from rest to 20 m/s in 5 s. What is its acceleration?', 'Sebuah kereta memecut dari pegun hingga 20 m/s dalam 5 s. Berapakah pecutannya?'),
    options: [{ id: 'a', text: '4 m s⁻²', correct: true }, { id: 'b', text: '100 m s⁻²' }, { id: 'c', text: '0.25 m s⁻²' }, { id: 'd', text: '15 m s⁻²' }],
    hints: [L('a = (v − u) / t', 'a = (v − u) / t')],
    why: L('a = (20 − 0) / 5 = 4 m s⁻².', 'a = (20 − 0) / 5 = 4 m s⁻².'),
    steps: [['a = {v − u}/{t}'], ['a = {20 − 0}/{5}'], ['a = 4 m s⁻²']],
    twin: { prompt: L('From 10 m/s to 30 m/s in 4 s. Acceleration?', 'Dari 10 m/s ke 30 m/s dalam 4 s. Pecutan?'), options: [{ text: '5 m s⁻²', correct: true }, { text: '10 m s⁻²' }, { text: '7.5 m s⁻²' }] },
  },
}

function flowRoots(q, o) {
  const T = twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })
  const twinHelp = [
    ai('Check by substituting: if x = 2, then 4 − 14 + 10 = 0 ✓. Which option survives that test?', 'Semak dengan menggantikan: jika x = 2, maka 4 − 14 + 10 = 0 ✓. Pilihan mana yang lulus ujian itu?'),
    { type: 'twinRetry' },
  ]
  const solveSteps = steps(L('Solve each bracket — don’t read it off', 'Selesaikan setiap kurungan — jangan baca terus'), [
    ['(x − 2)(x − 3) = 0'],
    ['x − 2 = 0   or   x − 3 = 0', L('Zero-product rule', 'Petua hasil darab sifar')],
    ['x = 2   or   x = 3', L('+2 / +3 both sides', '+2 / +3 kedua-dua belah')],
  ], { at: 2, options: ['x = 2   or   x = 3', 'x = −2   or   x = −3'], correct: 0 })

  if (o.mis === 'rootsign') {
    return {
      start: [
        ai('You factorised it correctly as `(x − 2)(x − 3)` — I can tell because 2 and 3 are the right numbers. 👌 It’s the last step: reading the roots.', 'Kamu faktorkan dengan betul sebagai `(x − 2)(x − 3)` — saya tahu kerana 2 dan 3 nombor yang betul. 👌 Silapnya pada langkah terakhir: membaca punca.'),
        probe(L('Quick one:', 'Soalan pantas:'), [opt('x = 2', true), opt('x = −2')], { correct: 'slip', wrong: 'root' }, { math: 'x − 2 = 0', diagnostic: true }),
      ],
      slip: [
        diag('slip', L('Exam-pressure shortcut, not a gap', 'Jalan pintas tekanan peperiksaan, bukan jurang'), L('You can solve x − 2 = 0. But under time pressure you’re reading roots straight off the brackets. You’ve done this 3 times this month.', 'Kamu boleh selesaikan x − 2 = 0. Tapi di bawah tekanan masa kamu membaca punca terus dari kurungan. Ini berlaku 3 kali bulan ini.')),
        solveSteps,
        ai('In SPM Paper 2 this slip costs 1–2 marks every time. Writing the extra line takes 4 seconds. Worth it. ✍️', 'Dalam Kertas 2 SPM, silap ini kos 1–2 markah setiap kali. Menulis satu baris tambahan ambil 4 saat. Berbaloi. ✍️'),
        choices(['Ready 💪', 'twin']),
      ],
      root: [
        ai('Got it — so the real issue is solving simple linear equations with a negative. That’s a **Form 1** skill hiding inside an SPM question.', 'Faham — jadi isu sebenar ialah menyelesaikan persamaan linear mudah dengan nombor negatif. Itu kemahiran **Tingkatan 1** yang tersembunyi dalam soalan SPM.'),
        rootmap([
          node(L('Roots of quadratic equations', 'Punca persamaan kuadratik'), L('Form 4 · SP 1.2.4', 'T4 · SP 1.2.4'), 'here'),
          node(L('Factorisation', 'Pemfaktoran'), L('Form 2 · Ch 2', 'T2 · Bab 2'), 'link'),
          node(L('Linear equations', 'Persamaan linear'), L('Form 1 · Ch 6', 'T1 · Bab 6'), 'root'),
        ], L('Shows up in SPM — starts in Form 1.', 'Muncul dalam SPM — bermula di Tingkatan 1.')),
        visual('balance', { eq: 'root' }),
        probe(L('Try:', 'Cuba:'), [opt('x = 5', true), opt('x = −5')], { correct: 'bridge', wrong: 'bridge' }, { math: 'x − 5 = 0' }),
      ],
      bridge: [solveSteps, choices(['Ready 💪', 'twinRoot'])],
      twin: [ai('Exam-style, your turn:', 'Gaya peperiksaan, giliran kamu:'), T],
      twinRoot: [ai('Exam-style, your turn:', 'Gaya peperiksaan, giliran kamu:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveRoot', wrong: 'twinHelpRoot' })],
      twinHelp,
      twinHelpRoot: [twinHelp[0], { type: 'twinRetry', correct: 'resolveRoot' }],
      resolve: [resolve({ mis: 'rootsign', path: 's2-slip', skills: [{ id: 'f4.quad.roots', delta: 16 }], recheck: L('Friday', 'Jumaat'), marks: 2 })],
      resolveRoot: [resolve({ mis: 'rootsign', path: 's2-root', rootFixed: true, skills: [{ id: 'f1.le', delta: 14 }, { id: 'f4.quad.roots', delta: 14 }], recheck: L('Friday', 'Jumaat'), marks: 2 })],
    }
  }
  return {
    start: [
      ai('Your roots multiply to 6 ✓ — but do they **add** to −5? That’s the second condition.', 'Punca kamu hasil darabnya 6 ✓ — tapi adakah hasil tambahnya **−5**? Itu syarat kedua.'),
      probe(L('Two numbers: product +6, sum −5. Which pair?', 'Dua nombor: hasil darab +6, hasil tambah −5. Pasangan mana?'), [opt('−2 and −3', true), opt('−1 and −6'), opt('2 and 3')], { correct: 'ok', wrong: 'ok' }, { diagnostic: true }),
    ],
    ok: [
      compare(
        { label: '−1, −6', expr: '−1 × −6 = 6', calc: '−1 + (−6) = −7', ok: false },
        { label: '−2, −3', expr: '−2 × −3 = 6', calc: '−2 + (−3) = −5', ok: true },
        L('Both multiply to 6 — only one adds to −5.', 'Kedua-duanya hasil darab 6 — hanya satu hasil tambah −5.'),
      ),
      diag('slip', L('Check both conditions: product AND sum', 'Semak kedua-dua syarat: hasil darab DAN hasil tambah'), L('Write the pair, then tick ✓ product, ✓ sum before you move on.', 'Tulis pasangan, kemudian tanda ✓ hasil darab, ✓ hasil tambah sebelum teruskan.')),
      solveSteps,
      choices(['Ready 💪', 'twin']),
    ],
    twin: [ai('Your turn:', 'Giliran kamu:'), T],
    twinHelp,
    resolve: [resolve({ mis: 'factorpair', path: 's2-pair', skills: [{ id: 'f4.quad.factor', delta: 12 }, { id: 'f4.quad.roots', delta: 10 }], recheck: L('Friday', 'Jumaat'), marks: 2 })],
  }
}

const warmup = {
  start: 'w2',
  items: {
    w1: { level: 1, skill: 'f1.le', math: '3x = −12', prompt: L('Solve:', 'Selesaikan:'), options: [{ text: 'x = −4', correct: true }, { text: 'x = 4' }, { text: 'x = −36' }], up: 'w2', down: 'w1b' },
    w1b: { level: 1, skill: 'f1.int', math: '−4 × −5', prompt: L('Calculate:', 'Hitung:'), options: [{ text: '20', correct: true }, { text: '−20' }, { text: '−9' }], up: 'w1', down: 'w1' },
    w2: { level: 2, skill: 'f4.quad.factor', math: 'x² + 5x + 6', prompt: L('Factorise:', 'Faktorkan:'), options: [{ text: '(x + 2)(x + 3)', correct: true }, { text: '(x + 1)(x + 6)' }, { text: '(x − 2)(x − 3)' }], up: 'w3', down: 'w1' },
    w3: { level: 3, skill: 'f4.quad.roots', math: 'x² − 9 = 0', prompt: L('Solve:', 'Selesaikan:'), options: [{ text: 'x = ±3', correct: true }, { text: 'x = 3' }, { text: 'x = 9' }], up: 'w4', down: 'w2' },
    w4: { level: 3, skill: 'f5.mat', math: '2 × [1  3]', prompt: L('Calculate:', 'Hitung:'), options: [{ text: '[2  6]', correct: true }, { text: '[2  3]' }, { text: '[3  5]' }], up: 'w3', down: 'w2' },
  },
}

const map = {
  height: 820,
  sections: [
    { y: 18, label: L('Form 1–2 · roots', 'Tingkatan 1–2 · akar') },
    { y: 270, label: L('Form 4', 'Tingkatan 4') },
    { y: 620, label: L('Form 5', 'Tingkatan 5') },
  ],
  nodes: [
    { id: 'f1.int', x: 80, y: 100 },
    { id: 'f1.le', x: 200, y: 150 },
    { id: 'f2.fact', x: 300, y: 90 },
    { id: 'f4.quad.factor', x: 260, y: 350 },
    { id: 'f4.quad.roots', x: 150, y: 430 },
    { id: 'f4.quad.func', x: 70, y: 540 },
    { id: 'f4.sets', x: 300, y: 500 },
    { id: 'f4.logic', x: 70, y: 330 },
    { id: 'f5.var', x: 120, y: 720 },
    { id: 'f5.mat', x: 270, y: 740 },
  ],
  edges: [['f1.int', 'f1.le'], ['f1.int', 'f2.fact'], ['f2.fact', 'f4.quad.factor'], ['f1.le', 'f4.quad.roots'], ['f4.quad.factor', 'f4.quad.roots'], ['f4.quad.roots', 'f4.quad.func'], ['f4.quad.func', 'f5.var'], ['f4.sets', 'f5.mat']],
  current: 'f4.quad.roots',
  next: 'f4.quad.func',
  root: 'f1.le',
}

const T = (id, ch, en, ms, m, extra = {}) => ({ id, ch, name: L(en, ms), mastery: m, ...extra })
const subjects = [
  {
    id: 'mt', mastery: 64, trend: +5, current: L('SPM revision · Quadratics', 'Ulang kaji SPM · Kuadratik'), map: true, grade: { now: 'B+', target: 'A−', confidence: 0.72 },
    topics: [
      T('t1', 1, 'F4 · Quadratic Functions & Equations', 'T4 · Fungsi dan Persamaan Kuadratik', 55, {
        status: 'current', featured: true, tp: 3,
        sps: [
          { code: '1.1', skill: 'f4.quad.func', name: L('Quadratic functions', 'Fungsi kuadratik') },
          { code: '1.2.2', skill: 'f4.quad.factor', name: L('Factorisation', 'Pemfaktoran') },
          { code: '1.2.4', skill: 'f4.quad.roots', name: L('Roots of quadratic equations', 'Punca persamaan kuadratik') },
        ],
        qs: ['s2', 's3', 's4'],
      }),
      T('t2', 2, 'F4 · Number Bases', 'T4 · Asas Nombor', 82, { status: 'done', tp: 5 }),
      T('t3', 3, 'F4 · Logical Reasoning', 'T4 · Penaakulan Logik', 68, { status: 'done', tp: 4 }),
      T('t4', 4, 'F4 · Operations on Sets', 'T4 · Operasi Set', 75, { status: 'done', tp: 4 }),
      T('t5', 5, 'F5 · Variation', 'T5 · Ubahan', 61, { status: 'done', tp: 4 }),
      T('t6', 6, 'F5 · Matrices', 'T5 · Matriks', 55, { status: 'gap', tp: 3 }),
      T('t7', 7, 'F5 · Consumer Mathematics: Insurance & Taxation', 'T5 · Matematik Pengguna: Insurans & Percukaian', 70, { status: 'done', tp: 4 }),
    ],
  },
  { id: 'amt', mastery: 57, trend: +4, current: L('Functions & quadratics', 'Fungsi & kuadratik'), grade: { now: 'C+', target: 'B', confidence: 0.6 }, topics: [T('a1', 1, 'Functions', 'Fungsi', 57, { status: 'current', tp: 3 })] },
  { id: 'fz', mastery: 62, trend: +3, current: L('Force & motion', 'Daya & gerakan'), grade: { now: 'B', target: 'A−', confidence: 0.66 }, topics: [T('f1', 2, 'Force and Motion I', 'Daya dan Gerakan I', 62, { status: 'current', featured: true, tp: 4, qs: ['f1', 'f2'] })] },
  { id: 'km', mastery: 66, trend: +1, current: L('Stoichiometry', 'Stoikiometri'), grade: { now: 'B', target: 'A−', confidence: 0.64 }, topics: [T('k1', 3, 'Mole concept', 'Konsep mol', 66, { status: 'current', tp: 4 })] },
  { id: 'bio', mastery: 71, trend: +2, current: L('Cell division', 'Pembahagian sel'), grade: { now: 'A−', target: 'A', confidence: 0.7 }, topics: [T('o1', 5, 'Cell division', 'Pembahagian sel', 71, { status: 'current', tp: 4 })] },
  { id: 'sj', mastery: 73, trend: +2, current: L('Must-pass · Federation of Malaysia', 'Wajib lulus · Pembentukan Malaysia'), grade: { now: 'B+', target: 'A−', confidence: 0.8 }, mustPass: true, topics: [T('h1', 8, 'Formation of Malaysia', 'Pembentukan Malaysia', 73, { status: 'current', tp: 4 })] },
  { id: 'bm', mastery: 78, trend: +1, current: L('Must-pass · Karangan', 'Wajib lulus · Karangan'), grade: { now: 'A−', target: 'A', confidence: 0.78 }, mustPass: true, topics: [T('b1', 1, 'Karangan', 'Karangan', 78, { status: 'current', tp: 5 })] },
  { id: 'bi', mastery: 84, trend: 0, current: L('Paper 2 · Reading', 'Kertas 2 · Bacaan'), grade: { now: 'A', target: 'A+', confidence: 0.75 }, topics: [T('e1', 1, 'Reading comprehension', 'Reading comprehension', 84, { status: 'current', tp: 5 })] },
]

export default {
  id: 'spm',
  mis,
  skills,
  questions,
  subjects,
  lessons: {},
  warmup,
  map,
  session: {
    items: ['s1', 's2', 's3', 's4'],
    minutes: 12,
    reasons: [
      { tag: 'refresh', text: L('Form 1 skill your SPM answers depend on', 'Kemahiran T1 yang diperlukan dalam jawapan SPM') },
      { tag: 'advance', text: L('Highest-yield SPM topic for your grade target', 'Topik SPM paling bernilai untuk sasaran gred kamu') },
      { tag: 'repair', text: L('Repeat slip: expanding brackets', 'Silap berulang: kembangan kurungan') },
    ],
  },
  thenNow: [
    { ago: L('6 weeks ago', '6 minggu lalu'), skill: L('Quadratics', 'Kuadratik'), then: L('Predicted grade: C+', 'Ramalan gred: C+'), thenMath: 'C+', now: L('Predicted grade now: B+ (A− in reach)', 'Ramalan gred kini: B+ (A− boleh dicapai)'), nowStat: 'B+' },
    { ago: L('4 weeks ago', '4 minggu lalu'), skill: L('Expanding brackets', 'Kembangan'), then: L('Sign errors in 4 of 10 expansions', 'Silap tanda dalam 4 daripada 10 kembangan'), thenMath: '4/10', now: L('1 sign error in your last 15', '1 silap tanda dalam 15 terakhir'), nowStat: '1/15' },
  ],
  flows: { roots: flowRoots },
  trend: [49, 51, 54, 55, 57, 60, 62, 64],
  fading: [{ skill: 'f5.mat', strength: 55 }, { skill: 'f4.logic', strength: 63 }],
  exam: { name: L('SPM', 'SPM'), days: 97, readiness: 66, spm: true },
  mission: { goal: 200, label: L('5 Sains 1: fix 200 misconceptions before SPM', '5 Sains 1: baiki 200 salah faham sebelum SPM') },
  teacherTask: { from: 'Pn. Lee', title: L('SPM Paper 2 · Quadratics drill', 'SPM Kertas 2 · Latih tubi kuadratik'), due: L('Due Monday', 'Hantar Isnin'), total: 12, done: 5 },
  seed: () => ({
    skills: { 'f1.int': 78, 'f1.le': 64, 'f2.fact': 72, 'f4.quad.factor': 70, 'f4.quad.roots': 46, 'f4.quad.func': 58, 'f4.base': 82, 'f4.logic': 68, 'f4.sets': 75, 'f4.graph': 66, 'f5.var': 61, 'f5.mat': 55, 'fz.vec': 70, 'fz.motion': 58 },
    mis: { rootsign: 'active', expandsign: 'checking', factorpair: 'fixed' },
    sessionDone: false, sessionsCompleted: 41, answered: 860, firstTry: 602,
    calib: { sureRight: 61, sureWrong: 11, unsureRight: 12, unsureWrong: 16 },
    rhythm: [true, true, true, true, false, false, false],
    minutes: 512, mistakes: [{ qid: 's4', mis: 'expandsign', skill: 'f4.quad.factor', at: Date.now() - 2 * 86400000, status: 'fixing' }],
    fixedToday: [], paths: [], stickers: [], lastSession: null, classMission: 171,
    hintsUsed: 51, independence: 79,
  }),
}

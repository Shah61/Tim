import { L, ai, probe, opt, choices, diag, visual, twin, resolve } from '../dsl.js'

/* ================================================================
   PACK: Early primary — Tahun 1–3 ("Tunas" mode)
   Picture-first, read-aloud, big targets, no confidence buttons.
   ================================================================ */

const mis = {
  count: { name: L('Counting each object once', 'Mengira setiap objek sekali'), root: 't.count' },
  add: { name: L('Adding two groups', 'Menambah dua kumpulan'), root: 't.count' },
  sub: { name: L('Taking away', 'Mengambil keluar'), root: 't.count' },
  syl: { name: L('Hearing the first syllable', 'Mendengar suku kata pertama'), root: 't.syl' },
  shape: { name: L('Naming shapes', 'Menamakan bentuk'), root: 't.shape' },
}

const skills = {
  't.count': { name: L('Counting to 20', 'Membilang hingga 20'), where: L('Year 1', 'Tahun 1'), subj: 'mt' },
  't.add': { name: L('Adding within 10', 'Tambah dalam lingkungan 10'), where: L('Year 1', 'Tahun 1'), subj: 'mt' },
  't.sub': { name: L('Taking away within 10', 'Tolak dalam lingkungan 10'), where: L('Year 1', 'Tahun 1'), subj: 'mt' },
  't.shape': { name: L('Shapes', 'Bentuk'), where: L('Year 1', 'Tahun 1'), subj: 'mt' },
  't.money': { name: L('Money', 'Wang'), where: L('Year 2', 'Tahun 2'), subj: 'mt' },
  't.syl': { name: L('Syllables (suku kata)', 'Suku kata'), where: L('Year 1', 'Tahun 1'), subj: 'bm' },
  't.word': { name: L('Reading words', 'Membaca perkataan'), where: L('Year 1', 'Tahun 1'), subj: 'bm' },
  't.abc': { name: L('Phonics', 'Fonik'), where: L('Year 1', 'Tahun 1'), subj: 'bi' },
}

const questions = {
  t1: {
    id: 't1', subj: 'mt', skill: 't.count', sp: 'SP 1.1.1', tag: 'refresh', topic: L('Counting', 'Membilang'),
    prompt: L('How many rambutans?', 'Berapa biji rambutan?'),
    say: L('How many rambutans are there?', 'Ada berapa biji rambutan?'),
    picture: { kind: 'rambutan', n: 7 },
    options: [{ id: 'a', text: '6', mis: 'count' }, { id: 'b', text: '7', correct: true }, { id: 'c', text: '8', mis: 'count' }, { id: 'd', text: '5', mis: 'count' }],
    why: L('1, 2, 3, 4, 5, 6, 7 — seven rambutans!', '1, 2, 3, 4, 5, 6, 7 — tujuh biji rambutan!'),
    twin: { prompt: L('How many stars?', 'Berapa bintang?'), say: L('How many stars?', 'Ada berapa bintang?'), picture: { emoji: '⭐', n: 5 }, options: [{ text: '5', correct: true }, { text: '4' }, { text: '6' }] },
    flow: 'count',
  },
  t2: {
    id: 't2', subj: 'mt', skill: 't.add', sp: 'SP 2.1.1', tag: 'advance', topic: L('Adding', 'Tambah'),
    prompt: L('3 balloons and 4 more balloons. How many altogether?', '3 biji belon dan 4 biji lagi. Berapa semuanya?'),
    say: L('Three balloons and four more balloons. How many altogether?', 'Tiga biji belon dan empat biji lagi. Berapa semuanya?'),
    math: '3 + 4',
    picture: { emoji: '🎈', groups: [3, 4] },
    options: [{ id: 'a', text: '7', correct: true }, { id: 'b', text: '6', mis: 'add' }, { id: 'c', text: '8', mis: 'add' }, { id: 'd', text: '34', mis: 'add' }],
    why: L('3 + 4 = 7. Count on from 3: 4, 5, 6, 7!', '3 + 4 = 7. Kira dari 3: 4, 5, 6, 7!'),
    twin: { prompt: L('2 fish and 5 more fish. How many?', '2 ekor ikan dan 5 ekor lagi. Berapa semuanya?'), say: L('Two fish and five more fish. How many altogether?', 'Dua ekor ikan dan lima ekor lagi. Berapa semuanya?'), math: '2 + 5', picture: { emoji: '🐟', groups: [2, 5] }, options: [{ text: '7', correct: true }, { text: '6' }, { text: '25' }] },
    flow: 'count',
  },
  t3: {
    id: 't3', subj: 'bm', skill: 't.syl', sp: 'SP 2.1.2', tag: 'advance', topic: L('Syllables', 'Suku kata'),
    prompt: L('“bola” — which syllable comes first?', '“bola” — suku kata pertama ialah?'),
    say: L('Bola. Which syllable comes first?', 'Bola. Apakah suku kata pertama?'),
    word: { emoji: '⚽', text: 'bola', parts: ['bo', 'la'] },
    options: [{ id: 'a', text: 'ba', mis: 'syl' }, { id: 'b', text: 'bo', correct: true }, { id: 'c', text: 'bi', mis: 'syl' }, { id: 'd', text: 'bu', mis: 'syl' }],
    why: L('bo — la. The first syllable is “bo”!', 'bo — la. Suku kata pertama ialah “bo”!'),
    twin: { prompt: L('“buku” — which syllable comes first?', '“buku” — suku kata pertama ialah?'), say: L('Buku. Which syllable comes first?', 'Buku. Apakah suku kata pertama?'), word: { emoji: '📘', text: 'buku', parts: ['bu', 'ku'] }, options: [{ text: 'bu', correct: true }, { text: 'ba' }, { text: 'ku' }] },
    flow: 'syllable',
  },
  t4: {
    id: 't4', subj: 'mt', skill: 't.sub', sp: 'SP 2.2.1', tag: 'advance', topic: L('Taking away', 'Tolak'),
    prompt: L('There are 9 fish. 3 swim away. How many are left?', 'Ada 9 ekor ikan. 3 ekor berenang pergi. Berapa yang tinggal?'),
    say: L('There are nine fish. Three swim away. How many are left?', 'Ada sembilan ekor ikan. Tiga ekor berenang pergi. Berapa ekor yang tinggal?'),
    math: '9 − 3',
    picture: { emoji: '🐟', n: 9, away: 3 },
    options: [{ id: 'a', text: '6', correct: true }, { id: 'b', text: '12', mis: 'sub' }, { id: 'c', text: '5', mis: 'sub' }, { id: 'd', text: '7', mis: 'sub' }],
    why: L('9 take away 3 leaves 6 fish.', '9 tolak 3 tinggal 6 ekor ikan.'),
    twin: { prompt: L('8 birds. 2 fly away. How many are left?', '8 ekor burung. 2 ekor terbang. Berapa yang tinggal?'), say: L('Eight birds. Two fly away. How many are left?', 'Lapan ekor burung. Dua ekor terbang. Berapa yang tinggal?'), math: '8 − 2', picture: { emoji: '🐦', n: 8, away: 2 }, options: [{ text: '6', correct: true }, { text: '10' }, { text: '5' }] },
    flow: 'count',
  },
  t5: {
    id: 't5', subj: 'mt', skill: 't.shape', sp: 'SP 6.1.1', tag: 'refresh', topic: L('Shapes', 'Bentuk'),
    prompt: L('Which one is a circle?', 'Yang manakah bulatan?'),
    say: L('Which one is a circle?', 'Yang manakah bulatan?'),
    shapeOptions: true,
    options: [{ id: 'a', text: L('square', 'segi empat sama'), shape: 'square', mis: 'shape' }, { id: 'b', text: L('circle', 'bulatan'), shape: 'circle', correct: true }, { id: 'c', text: L('triangle', 'segi tiga'), shape: 'triangle', mis: 'shape' }, { id: 'd', text: L('rectangle', 'segi empat tepat'), shape: 'rect', mis: 'shape' }],
    why: L('A circle is round all the way — no corners!', 'Bulatan bulat sepenuhnya — tiada bucu!'),
    twin: { prompt: L('Which one is a triangle?', 'Yang manakah segi tiga?'), say: L('Which one is a triangle?', 'Yang manakah segi tiga?'), shapeOptions: true, options: [{ text: L('triangle', 'segi tiga'), shape: 'triangle', correct: true }, { text: L('circle', 'bulatan'), shape: 'circle' }, { text: L('square', 'segi empat sama'), shape: 'square' }] },
    flow: 'shape',
  },
}

function flowCount(q) {
  const pic = q.picture
  const isAdd = !!pic.groups
  const isSub = !!pic.away
  return {
    start: [
      ai('Good try! Let’s count together. 🌱 Tap each one!', 'Cubaan yang bagus! Jom kira sama-sama. 🌱 Tekan setiap satu!', { speak: true }),
      { type: 'count', picture: pic, next: 'counted' },
    ],
    counted: [
      isSub
        ? ai(`Now cross out the ${pic.away} that went away…`, `Sekarang pangkah ${pic.away} yang sudah pergi…`, { speak: true })
        : ai('Great counting! 🎉', 'Pandai mengira! 🎉', { speak: true }),
      ...(isSub ? [visual('takeaway', { picture: pic })] : []),
      ...(isAdd ? [visual('countOn', { a: pic.groups[0], b: pic.groups[1], emoji: pic.emoji })] : []),
      ai('Now you try this one!', 'Sekarang cuba yang ini!', { speak: true }),
      twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'help' }),
    ],
    help: [ai('Point and count slowly, one by one. ☝️', 'Tunjuk dan kira perlahan-lahan, satu demi satu. ☝️', { speak: true }), { type: 'twinRetry' }],
    resolve: [resolve({ mis: q.options.find((o) => o.mis)?.mis, path: q.id, skills: [{ id: q.skill, delta: 14 }], sticker: '🐢', recheck: L('tomorrow', 'esok') })],
  }
}

function flowSyllable(q) {
  return {
    start: [
      ai('Listen carefully! 👂', 'Dengar baik-baik! 👂', { speak: true }),
      visual('syllables', { word: q.word }),
      ai('Tap each part to hear it. Which sound comes first?', 'Tekan setiap bahagian untuk dengar. Bunyi mana yang dahulu?', { speak: true }),
      choices([L('“bo”!', '“bo”!'), 'twinIntro']),
    ],
    twinIntro: [ai('Yes! Bo-la. 🎉 Now this one:', 'Ya! Bo-la. 🎉 Sekarang yang ini:', { speak: true }), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'help' })],
    help: [ai('Say it slowly: bu… ku. Which part came first?', 'Sebut perlahan-lahan: bu… ku. Bahagian mana yang dahulu?', { speak: true }), { type: 'twinRetry' }],
    resolve: [resolve({ mis: 'syl', path: 't3', skills: [{ id: 't.syl', delta: 15 }], sticker: '🌺', recheck: L('tomorrow', 'esok') })],
  }
}

function flowShape(q) {
  return {
    start: [
      ai('Let’s look at the corners! A circle has **no corners** — it’s round all the way. 🔵', 'Jom lihat bucunya! Bulatan **tiada bucu** — ia bulat sepenuhnya. 🔵', { speak: true }),
      visual('shapes'),
      ai('Now find the triangle — it has 3 corners!', 'Sekarang cari segi tiga — ia ada 3 bucu!', { speak: true }),
      twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'help' }),
    ],
    help: [ai('Count the corners: 1, 2, 3. Three corners = triangle!', 'Kira bucu: 1, 2, 3. Tiga bucu = segi tiga!', { speak: true }), { type: 'twinRetry' }],
    resolve: [resolve({ mis: 'shape', path: 't5', skills: [{ id: 't.shape', delta: 12 }], sticker: '🐅', recheck: L('tomorrow', 'esok') })],
  }
}

const warmup = {
  start: 'w1',
  items: {
    w1: { level: 1, skill: 't.count', prompt: L('How many?', 'Berapa?'), picture: { emoji: '🍎', n: 4 }, options: [{ text: '4', correct: true }, { text: '3' }, { text: '5' }], up: 'w2', down: 'w3' },
    w2: { level: 2, skill: 't.add', prompt: L('How many altogether?', 'Berapa semuanya?'), math: '2 + 3', picture: { emoji: '🐥', groups: [2, 3] }, options: [{ text: '5', correct: true }, { text: '4' }, { text: '23' }], up: 'w3', down: 'w1' },
    w3: { level: 2, skill: 't.syl', prompt: L('“mata” — first syllable?', '“mata” — suku kata pertama?'), word: { emoji: '👁️', text: 'mata', parts: ['ma', 'ta'] }, options: [{ text: 'ma', correct: true }, { text: 'ta' }, { text: 'mi' }], up: 'w2', down: 'w1' },
  },
}

const map = {
  height: 520,
  sections: [{ y: 18, label: L('Year 1–2 · building blocks', 'Tahun 1–2 · asas') }],
  nodes: [
    { id: 't.count', x: 90, y: 110 },
    { id: 't.add', x: 70, y: 260 },
    { id: 't.sub', x: 200, y: 300 },
    { id: 't.shape', x: 290, y: 120 },
    { id: 't.money', x: 150, y: 440 },
  ],
  edges: [['t.count', 't.add'], ['t.count', 't.sub'], ['t.add', 't.money'], ['t.sub', 't.money']],
  current: 't.sub',
  next: 't.money',
  root: 't.count',
}

const T = (id, ch, en, ms, m, extra = {}) => ({ id, ch, name: L(en, ms), mastery: m, ...extra })
const subjects = [
  {
    id: 'mt', mastery: 66, trend: +5, current: L('Taking away', 'Tolak'), map: true,
    topics: [
      T('t1', 1, 'Numbers to 100', 'Nombor hingga 100', 80, { status: 'done', tp: 4 }),
      T('t2', 2, 'Adding & taking away', 'Tambah dan tolak', 58, { status: 'current', featured: true, tp: 3, qs: ['t1', 't2', 't4'], sps: [{ code: '2.1', skill: 't.add', name: L('Adding within 10', 'Tambah dalam lingkungan 10') }, { code: '2.2', skill: 't.sub', name: L('Taking away within 10', 'Tolak dalam lingkungan 10') }] }),
      T('t3', 3, 'Money', 'Wang', 0, { status: 'next' }),
      T('t6', 6, 'Shapes', 'Bentuk', 75, { status: 'done', featured: true, tp: 4, qs: ['t5'] }),
    ],
  },
  { id: 'bm', mastery: 61, trend: +4, current: L('Suku kata', 'Suku kata'), topics: [T('b1', 1, 'Suku kata', 'Suku kata', 58, { status: 'current', featured: true, tp: 3, qs: ['t3'] })] },
  { id: 'bi', mastery: 70, trend: +2, current: L('Phonics: a–m'), topics: [T('e1', 1, 'Phonics', 'Fonik', 70, { status: 'current', tp: 4 })] },
  { id: 'sn', mastery: 74, trend: +1, current: L('My senses', 'Deria saya'), topics: [T('s1', 1, 'My senses', 'Deria saya', 74, { status: 'current', tp: 4 })] },
]

export default {
  id: 'tunas',
  mis,
  skills,
  questions,
  subjects,
  lessons: {},
  warmup,
  map,
  session: {
    items: ['t1', 't2', 't3', 't4', 't5'],
    minutes: 8,
    reasons: [
      { tag: 'refresh', text: L('Counting warm-up', 'Memanaskan badan: membilang') },
      { tag: 'advance', text: L('Cikgu Lina’s topic: taking away', 'Topik Cikgu Lina: tolak') },
      { tag: 'repair', text: L('Suku kata practice', 'Latihan suku kata') },
    ],
  },
  thenNow: [
    { ago: L('3 weeks ago', '3 minggu lalu'), skill: L('Counting', 'Membilang'), then: L('You counted to 10', 'Kamu kira hingga 10'), thenMath: '10', now: L('Now you count to 20!', 'Kini kamu kira hingga 20!'), nowStat: '20' },
  ],
  flows: { count: flowCount, syllable: flowSyllable, shape: flowShape },
  trend: [52, 54, 57, 58, 60, 61, 64, 66],
  fading: [{ skill: 't.syl', strength: 60 }],
  exam: null,
  mission: { goal: 80, label: L('2 Melur: collect 80 stars together', '2 Melur: kumpul 80 bintang bersama') },
  teacherTask: { from: 'Cikgu Lina', title: L('Taking away with pictures', 'Tolak dengan gambar'), due: L('Due Friday', 'Hantar Jumaat'), total: 5, done: 1 },
  seed: () => ({
    skills: { 't.count': 80, 't.add': 64, 't.sub': 52, 't.shape': 75, 't.money': 0, 't.syl': 58, 't.word': 50, 't.abc': 70 },
    mis: { count: 'fixed', sub: 'active', syl: 'active' },
    sessionDone: false, sessionsCompleted: 11, answered: 96, firstTry: 70,
    calib: { sureRight: 40, sureWrong: 6, unsureRight: 12, unsureWrong: 10 },
    rhythm: [true, true, false, true, false, false, false],
    minutes: 74, mistakes: [], fixedToday: [], paths: [], stickers: ['🌺', '🐢'], lastSession: null, classMission: 61,
    hintsUsed: 12, independence: 70,
  }),
}

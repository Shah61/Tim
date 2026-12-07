import { L, ai, probe, opt, choices, diag, rootmap, node, steps, visual, compare, twin, resolve, insight } from '../dsl.js'

/* ================================================================
   PACK: Lower secondary — Tingkatan 2, KSSM Mathematics
   Current class topic: Bab 3 Rumus Algebra (Algebraic Formulae)
   ================================================================ */

const mis = {
  negdiv: { name: L('Sign rule for dividing negatives', 'Peraturan tanda pembahagian nombor negatif'), root: 'f1.int.div' },
  negcoef: { name: L('Sign dropped when dividing by a negative coefficient', 'Tanda hilang apabila membahagi dengan pekali negatif'), root: 'f1.int.div' },
  transpose: { name: L('Sign kept when moving a term across "="', 'Tanda tidak ditukar apabila memindahkan sebutan merentasi "="'), root: 'f1.le' },
  partdiv: { name: L('Dividing only part of an expression', 'Membahagi sebahagian ungkapan sahaja'), root: 'f1.alg' },
  subsign: { name: L('Sign lost when substituting a negative value', 'Tanda hilang semasa menggantikan nilai negatif'), root: 'f1.int' },
  negmul: { name: L('Sign rule for multiplying negatives', 'Peraturan tanda pendaraban nombor negatif'), root: 'f1.int' },
  invorder: { name: L('Undoing operations in the wrong order', 'Menyongsangkan operasi dalam susunan yang salah'), root: 'f1.le' },
  partroot: { name: L('Square-rooting only part of an expression', 'Punca kuasa dua sebahagian ungkapan sahaja'), root: 'f1.alg' },
  opswap: { name: L('Using the wrong operation', 'Menggunakan operasi yang salah'), root: 'f1.int' },
}

const skills = {
  'f1.int': { name: L('Integers', 'Integer'), where: L('Form 1 · Ch 1', 'T1 · Bab 1'), subj: 'mt' },
  'f1.int.div': { name: L('Dividing negative numbers', 'Pembahagian nombor negatif'), where: L('Form 1 · SP 1.2.4', 'T1 · SP 1.2.4'), subj: 'mt', parent: 'f1.int' },
  'f1.ratio': { name: L('Ratios, rates & proportions', 'Nisbah, kadar & kadaran'), where: L('Form 1 · Ch 4', 'T1 · Bab 4'), subj: 'mt' },
  'f1.alg': { name: L('Algebraic expressions', 'Ungkapan algebra'), where: L('Form 1 · Ch 5', 'T1 · Bab 5'), subj: 'mt' },
  'f1.le': { name: L('Linear equations', 'Persamaan linear'), where: L('Form 1 · Ch 6', 'T1 · Bab 6'), subj: 'mt' },
  'f1.ineq': { name: L('Linear inequalities', 'Ketaksamaan linear'), where: L('Form 1 · Ch 7', 'T1 · Bab 7'), subj: 'mt' },
  'f1.ang': { name: L('Lines & angles', 'Garis & sudut'), where: L('Form 1 · Ch 8', 'T1 · Bab 8'), subj: 'mt' },
  'f1.poly': { name: L('Basic polygons', 'Poligon asas'), where: L('Form 1 · Ch 9', 'T1 · Bab 9'), subj: 'mt' },
  'f1.pyth': { name: L('Pythagoras theorem', 'Teorem Pythagoras'), where: L('Form 1 · Ch 13', 'T1 · Bab 13'), subj: 'mt' },
  'f2.pat': { name: L('Patterns & sequences', 'Pola & jujukan'), where: L('Form 2 · Ch 1', 'T2 · Bab 1'), subj: 'mt' },
  'f2.fact': { name: L('Factorisation & algebraic fractions', 'Pemfaktoran & pecahan algebra'), where: L('Form 2 · Ch 2', 'T2 · Bab 2'), subj: 'mt' },
  'f2.af': { name: L('Algebraic formulae', 'Rumus algebra'), where: L('Form 2 · Ch 3', 'T2 · Bab 3'), subj: 'mt' },
  'f2.af.311': { name: L('Forming formulae', 'Membentuk rumus'), where: 'SP 3.1.1', subj: 'mt', parent: 'f2.af' },
  'f2.af.312': { name: L('Changing the subject of a formula', 'Menukar perkara rumus'), where: 'SP 3.1.2', subj: 'mt', parent: 'f2.af' },
  'f2.af.313': { name: L('Finding the value of a variable', 'Mencari nilai pemboleh ubah'), where: 'SP 3.1.3', subj: 'mt', parent: 'f2.af' },
  'f2.poly': { name: L('Polygons', 'Poligon'), where: L('Form 2 · Ch 4', 'T2 · Bab 4'), subj: 'mt' },
  'f2.circ': { name: L('Circles', 'Bulatan'), where: L('Form 2 · Ch 5', 'T2 · Bab 5'), subj: 'mt' },
  'f2.graph': { name: L('Graphs of functions', 'Graf fungsi'), where: L('Form 2 · Ch 8', 'T2 · Bab 8'), subj: 'mt' },
  'f2.grad': { name: L('Gradient of a straight line', 'Kecerunan garis lurus'), where: L('Form 2 · Ch 10', 'T2 · Bab 10'), subj: 'mt' },
}

/* ---------------- Questions ---------------- */
const questions = {
  l1: {
    id: 'l1', subj: 'mt', skill: 'f1.int.div', sp: 'T1 · SP 1.2.4', tag: 'refresh',
    topic: L('Integers', 'Integer'),
    prompt: L('Calculate:', 'Hitung:'),
    math: '−12 ÷ (−3)',
    options: [
      { id: 'a', text: '4', correct: true },
      { id: 'b', text: '−4', mis: 'negdiv' },
      { id: 'c', text: '−15', mis: 'opswap' },
      { id: 'd', text: '36', mis: 'opswap' },
    ],
    hints: [
      L("Ignore the signs for a moment. What's 12 ÷ 3?", 'Abaikan tanda dahulu. Berapakah 12 ÷ 3?'),
      L('Now count the minus signs. There are two of them…', 'Sekarang kira tanda negatif. Ada dua…'),
      L('Negative ÷ negative gives a positive answer.', 'Negatif ÷ negatif memberi jawapan positif.'),
    ],
    why: L('12 ÷ 3 = 4, and a negative divided by a negative is positive.', '12 ÷ 3 = 4, dan negatif dibahagi negatif ialah positif.'),
    steps: [['12 ÷ 3 = 4', L('Size first', 'Saiz dahulu')], ['(−) ÷ (−) = (+)', L('Then the sign', 'Kemudian tanda')], ['−12 ÷ (−3) = 4']],
    twin: { prompt: L('Calculate:', 'Hitung:'), math: '−20 ÷ (−5)', options: [{ text: '4', correct: true }, { text: '−4' }, { text: '−25' }, { text: '15' }] },
    check: { prompt: L('Lock it in — what about this one?', 'Kukuhkan — bagaimana dengan ini?'), math: '18 ÷ (−6)', options: [{ text: '−3', correct: true }, { text: '3' }] },
    flow: 'negdiv',
  },
  l2: {
    id: 'l2', subj: 'mt', skill: 'f2.af.313', sp: 'SP 3.1.3', tag: 'advance',
    topic: L('Algebraic Formulae', 'Rumus Algebra'),
    prompt: L('Given p = 3q + 4, find the value of p when q = −2.', 'Diberi p = 3q + 4, cari nilai p apabila q = −2.'),
    math: 'p = 3q + 4',
    options: [
      { id: 'a', text: '−2', correct: true },
      { id: 'b', text: '10', mis: 'subsign' },
      { id: 'c', text: '−10', mis: 'negmul' },
      { id: 'd', text: '2', mis: 'negmul' },
    ],
    hints: [
      L('Replace q with (−2) — keep the brackets!', 'Gantikan q dengan (−2) — kekalkan kurungan!'),
      L('What is 3 × (−2)?', 'Berapakah 3 × (−2)?'),
      L('Now −6 + 4 = ?', 'Sekarang −6 + 4 = ?'),
    ],
    why: L('p = 3(−2) + 4 = −6 + 4 = −2. Brackets keep the negative sign safe.', 'p = 3(−2) + 4 = −6 + 4 = −2. Kurungan menjaga tanda negatif.'),
    steps: [['p = 3(−2) + 4', L('Substitute with brackets', 'Ganti dengan kurungan')], ['p = −6 + 4', L('Positive × negative = negative', 'Positif × negatif = negatif')], ['p = −2']],
    pick: { at: 1, options: ['p = −6 + 4', 'p = 6 + 4'], correct: 0 },
    twin: { prompt: L('Given p = 2q − 1, find p when q = −3.', 'Diberi p = 2q − 1, cari p apabila q = −3.'), math: 'p = 2q − 1', options: [{ text: '−7', correct: true }, { text: '5' }, { text: '−5' }, { text: '7' }] },
    check: { prompt: L('Quick check: 4 × (−3) = ?', 'Semakan pantas: 4 × (−3) = ?'), options: [{ text: '−12', correct: true }, { text: '12' }] },
  },
  l3: {
    id: 'l3', subj: 'mt', skill: 'f2.af.312', sp: 'SP 3.1.2', tag: 'advance', key: true,
    topic: L('Algebraic Formulae', 'Rumus Algebra'),
    prompt: L('Make x the subject of the formula.', 'Ungkapkan x sebagai perkara rumus.'),
    math: 'y = 5 − 2x',
    options: [
      { id: 'a', text: 'x = {5 − y}/{2}', correct: true },
      { id: 'b', text: 'x = {y − 5}/{2}', mis: 'negcoef' },
      { id: 'c', text: 'x = {5 + y}/{2}', mis: 'transpose' },
      { id: 'd', text: 'x = 5 − {y}/{2}', mis: 'partdiv' },
    ],
    hints: [
      L("What's being done to x? It's multiplied by −2, and 5 is added.", 'Apa yang dibuat pada x? Ia didarab dengan −2, kemudian ditambah 5.'),
      L('Undo in reverse order: get the x-term alone first.', 'Songsangkan mengikut susunan terbalik: asingkan sebutan x dahulu.'),
      L('y − 5 = −2x. Now divide both sides by −2 — sign included!', 'y − 5 = −2x. Sekarang bahagi kedua-dua belah dengan −2 — termasuk tandanya!'),
    ],
    why: L('y − 5 = −2x, so x = (y − 5) ÷ (−2), which tidies to (5 − y) ÷ 2.', 'y − 5 = −2x, jadi x = (y − 5) ÷ (−2), yang boleh ditulis (5 − y) ÷ 2.'),
    steps: [['y = 5 − 2x'], ['y − 5 = −2x', L('Subtract 5 from both sides', 'Tolak 5 daripada kedua-dua belah')], ['x = {y − 5}/{−2}', L('Divide both sides by −2', 'Bahagi kedua-dua belah dengan −2')], ['x = {5 − y}/{2}', L('Tidy the signs', 'Kemaskan tanda')]],
    twin: {
      prompt: L('Make x the subject of the formula.', 'Ungkapkan x sebagai perkara rumus.'),
      math: 'p = 8 − 3x',
      options: [{ text: 'x = {8 − p}/{3}', correct: true }, { text: 'x = {p − 8}/{3}' }, { text: 'x = {8 + p}/{3}' }, { text: 'x = 8 − {p}/{3}' }],
    },
    check: { prompt: L('Which is the same as (y − 5) ÷ (−2)?', 'Yang manakah sama dengan (y − 5) ÷ (−2)?'), options: [{ text: '{5 − y}/{2}', correct: true }, { text: '{y − 5}/{2}' }] },
    flow: 'subject',
  },
  l4: {
    id: 'l4', subj: 'mt', skill: 'f1.le', sp: 'T1 · SP 6.2.1', tag: 'repair',
    topic: L('Linear Equations', 'Persamaan Linear'),
    prompt: L('Solve the equation.', 'Selesaikan persamaan.'),
    math: '7 − x = 10',
    options: [
      { id: 'a', text: 'x = −3', correct: true },
      { id: 'b', text: 'x = 3', mis: 'negcoef' },
      { id: 'c', text: 'x = 17', mis: 'transpose' },
      { id: 'd', text: 'x = −17', mis: 'transpose' },
    ],
    hints: [
      L('Get the x-term on its own first.', 'Asingkan sebutan x dahulu.'),
      L('7 − x = 10 → −x = 3', '7 − x = 10 → −x = 3'),
      L('If −x = 3, then x is the opposite of 3.', 'Jika −x = 3, maka x ialah lawan bagi 3.'),
    ],
    why: L('−x = 10 − 7 = 3, so x = −3. Check: 7 − (−3) = 10 ✓', '−x = 10 − 7 = 3, jadi x = −3. Semak: 7 − (−3) = 10 ✓'),
    steps: [['7 − x = 10'], ['−x = 10 − 7', L('Subtract 7 from both sides', 'Tolak 7 daripada kedua-dua belah')], ['−x = 3'], ['x = −3', L('Multiply both sides by −1', 'Darab kedua-dua belah dengan −1')]],
    pick: { at: 3, options: ['x = −3', 'x = 3'], correct: 0 },
    twin: { prompt: L('Solve the equation.', 'Selesaikan persamaan.'), math: '9 − x = 4', options: [{ text: 'x = 5', correct: true }, { text: 'x = −5' }, { text: 'x = 13' }, { text: 'x = −13' }] },
    check: { prompt: L('If −x = 8, then x = ?', 'Jika −x = 8, maka x = ?'), options: [{ text: '−8', correct: true }, { text: '8' }] },
  },
  l5: {
    id: 'l5', subj: 'mt', skill: 'f2.af.312', sp: 'SP 3.1.2', tag: 'advance',
    topic: L('Algebraic Formulae', 'Rumus Algebra'),
    prompt: L('Make r the subject of the formula.', 'Ungkapkan r sebagai perkara rumus.'),
    math: 'A = πr²',
    options: [
      { id: 'a', text: 'r = √({A}/{π})', correct: true },
      { id: 'b', text: 'r = {A}/{π²}', mis: 'invorder' },
      { id: 'c', text: 'r = {√A}/{π}', mis: 'partroot' },
      { id: 'd', text: 'r = ({A}/{π})²', mis: 'invorder' },
    ],
    hints: [
      L('r is squared, then multiplied by π. Undo the last thing first.', 'r dikuasaduakan, kemudian didarab π. Songsangkan operasi terakhir dahulu.'),
      L('Divide both sides by π: A/π = r²', 'Bahagi kedua-dua belah dengan π: A/π = r²'),
      L('The opposite of squaring is square-rooting — the whole side.', 'Songsang kuasa dua ialah punca kuasa dua — seluruh sebelah.'),
    ],
    why: L('Divide by π first: r² = A/π. Then square-root the whole side: r = √(A/π).', 'Bahagi dengan π dahulu: r² = A/π. Kemudian punca kuasa dua seluruhnya: r = √(A/π).'),
    steps: [['A = πr²'], ['{A}/{π} = r²', L('Divide both sides by π', 'Bahagi kedua-dua belah dengan π')], ['r = √({A}/{π})', L('Square-root both sides', 'Punca kuasa dua kedua-dua belah')]],
    pick: { at: 2, options: ['r = √({A}/{π})', 'r = {√A}/{π}'], correct: 0 },
    twin: { prompt: L('Make h the subject of the formula.', 'Ungkapkan h sebagai perkara rumus.'), math: 'V = 3h²', options: [{ text: 'h = √({V}/{3})', correct: true }, { text: 'h = {V}/{9}' }, { text: 'h = {√V}/{3}' }, { text: 'h = ({V}/{3})²' }] },
    check: { prompt: L('Which comes first when undoing A = πr²?', 'Yang mana dahulu untuk menyongsangkan A = πr²?'), options: [{ text: L('Divide by π', 'Bahagi dengan π'), correct: true }, { text: L('Square-root', 'Punca kuasa dua') }] },
  },

  /* ---- other subjects (quick practice) ---- */
  sn1: {
    id: 'sn1', subj: 'sn', skill: 'sn.nutri', sp: 'SP 3.1.1', tag: 'advance', topic: L('Nutrition', 'Nutrisi'),
    prompt: L('Which class of food is the main source of energy for the body?', 'Kelas makanan manakah sumber tenaga utama badan?'),
    options: [{ id: 'a', text: L('Carbohydrates', 'Karbohidrat'), correct: true }, { id: 'b', text: 'Protein', mis: 'nutri' }, { id: 'c', text: L('Vitamins', 'Vitamin'), mis: 'nutri' }, { id: 'd', text: L('Fibre', 'Pelawas'), mis: 'nutri' }],
    hints: [L('Think about what athletes eat before a race.', 'Fikirkan apa yang atlet makan sebelum perlumbaan.'), L('Rice, bread and noodles belong to this class.', 'Nasi, roti dan mi tergolong dalam kelas ini.')],
    why: L('Carbohydrates (rice, bread, noodles) are broken down into glucose — the body’s main fuel.', 'Karbohidrat (nasi, roti, mi) dicernakan menjadi glukosa — bahan api utama badan.'),
    steps: [[L('Protein → growth & repair', 'Protein → pertumbesaran & pembaikan')], [L('Vitamins → protect health', 'Vitamin → menjaga kesihatan')], [L('Carbohydrates → energy ✓', 'Karbohidrat → tenaga ✓')]],
    twin: { prompt: L('Which food is richest in carbohydrates?', 'Makanan manakah paling kaya dengan karbohidrat?'), options: [{ text: L('Rice', 'Nasi'), correct: true }, { text: L('Fish', 'Ikan') }, { text: L('Spinach', 'Bayam') }, { text: L('Eggs', 'Telur') }] },
  },
  sn2: {
    id: 'sn2', subj: 'sn', skill: 'sn.digest', sp: 'SP 3.3.2', tag: 'advance', topic: L('Nutrition', 'Nutrisi'),
    prompt: L('Where is most digested food absorbed into the blood?', 'Di manakah kebanyakan makanan tercerna diserap ke dalam darah?'),
    options: [{ id: 'a', text: L('Small intestine', 'Usus kecil'), correct: true }, { id: 'b', text: L('Stomach', 'Perut') }, { id: 'c', text: L('Large intestine', 'Usus besar') }, { id: 'd', text: L('Oesophagus', 'Esofagus') }],
    hints: [L('This organ has millions of tiny finger-like villi.', 'Organ ini mempunyai berjuta-juta vilus kecil.')],
    why: L('The small intestine’s villi give a huge surface area for absorption.', 'Vilus pada usus kecil memberi luas permukaan yang besar untuk penyerapan.'),
    steps: [[L('Stomach → digests protein', 'Perut → mencerna protein')], [L('Small intestine → absorbs nutrients ✓', 'Usus kecil → menyerap nutrien ✓')], [L('Large intestine → absorbs water', 'Usus besar → menyerap air')]],
    twin: { prompt: L('What do villi increase?', 'Apakah yang ditingkatkan oleh vilus?'), options: [{ text: L('Surface area for absorption', 'Luas permukaan untuk penyerapan'), correct: true }, { text: L('Speed of chewing', 'Kelajuan mengunyah') }] },
  },
  sn3: {
    id: 'sn3', subj: 'sn', skill: 'sn.vit', sp: 'SP 3.1.3', tag: 'refresh', topic: L('Nutrition', 'Nutrisi'),
    prompt: L('A lack of vitamin C can cause…', 'Kekurangan vitamin C boleh menyebabkan…'),
    options: [{ id: 'a', text: L('Scurvy', 'Skurvi'), correct: true }, { id: 'b', text: L('Rickets', 'Riket') }, { id: 'c', text: 'Beriberi' }, { id: 'd', text: L('Night blindness', 'Rabun malam') }],
    hints: [L('Sailors long ago got this — until they brought limes on board.', 'Kelasi zaman dahulu mendapat penyakit ini — sehingga mereka membawa limau.')],
    why: L('Vitamin C keeps gums and skin healthy; without it you get scurvy (bleeding gums).', 'Vitamin C menjaga gusi dan kulit; tanpanya berlaku skurvi (gusi berdarah).'),
    steps: [[L('Vitamin A → night blindness', 'Vitamin A → rabun malam')], [L('Vitamin B1 → beriberi', 'Vitamin B1 → beriberi')], [L('Vitamin C → scurvy ✓', 'Vitamin C → skurvi ✓')], [L('Vitamin D → rickets', 'Vitamin D → riket')]],
    twin: { prompt: L('Which fruit is a good source of vitamin C?', 'Buah manakah sumber vitamin C yang baik?'), options: [{ text: L('Guava', 'Jambu batu'), correct: true }, { text: L('Bread', 'Roti') }] },
  },
  bi1: {
    id: 'bi1', subj: 'bi', skill: 'bi.tense', sp: 'Grammar · 3.1', tag: 'advance', topic: L('Present perfect tense'),
    prompt: L('Choose the correct answer: “She ___ her homework already.”'),
    options: [{ id: 'a', text: 'has finished', correct: true }, { id: 'b', text: 'finished' }, { id: 'c', text: 'have finished' }, { id: 'd', text: 'is finish' }],
    hints: [L('“Already” is a clue — it links the past to now.')],
    why: L('“Already” signals the present perfect: has/have + past participle. “She” takes “has”.'),
    steps: [[L('Signal word: already → present perfect')], [L('Subject “she” → has')], [L('has + finished ✓')]],
    twin: { prompt: L('“They ___ never ___ snow.”'), options: [{ text: 'have / seen', correct: true }, { text: 'has / saw' }, { text: 'have / saw' }] },
  },
  bi2: {
    id: 'bi2', subj: 'bi', skill: 'bi.vocab', sp: 'Reading · 3.2', tag: 'refresh', topic: L('Vocabulary'),
    prompt: L('“Ah Meng was reluctant to sing on stage.” Reluctant means…'),
    options: [{ id: 'a', text: 'unwilling', correct: true }, { id: 'b', text: 'excited' }, { id: 'c', text: 'tired' }, { id: 'd', text: 'proud' }],
    hints: [L('Imagine being pushed on stage when you don’t want to be.')],
    why: L('Reluctant = unwilling or hesitant to do something.'),
    steps: [[L('Context: being asked to sing on stage')], [L('Reluctant → not wanting to')]],
    twin: { prompt: L('Which word is closest to “hesitant”?'), options: [{ text: 'unsure', correct: true }, { text: 'certain' }] },
  },
  sj1: {
    id: 'sj1', subj: 'sj', skill: 'sj.melaka', sp: 'SP 5.1', tag: 'advance', topic: L('Melaka Sultanate', 'Kesultanan Melayu Melaka'),
    prompt: L('Who founded the Melaka Sultanate?', 'Siapakah pengasas Kesultanan Melayu Melaka?'),
    options: [{ id: 'a', text: 'Parameswara', correct: true }, { id: 'b', text: 'Sultan Mansur Shah' }, { id: 'c', text: 'Tun Perak' }, { id: 'd', text: 'Hang Tuah' }],
    hints: [L('He was a prince from Palembang who arrived around 1400.', 'Baginda seorang putera dari Palembang yang tiba sekitar tahun 1400.')],
    why: L('Parameswara founded Melaka around 1400 after leaving Temasik.', 'Parameswara mengasaskan Melaka sekitar tahun 1400 selepas meninggalkan Temasik.'),
    steps: [[L('Palembang → Temasik → Melaka', 'Palembang → Temasik → Melaka')], [L('Founder: Parameswara ✓', 'Pengasas: Parameswara ✓')]],
    twin: { prompt: L('Tun Perak is best known as…', 'Tun Perak terkenal sebagai…'), options: [{ text: L('Bendahara of Melaka', 'Bendahara Melaka'), correct: true }, { text: L('Founder of Melaka', 'Pengasas Melaka') }] },
  },
  sj2: {
    id: 'sj2', subj: 'sj', skill: 'sj.port', sp: 'SP 5.2', tag: 'advance', topic: L('Melaka Sultanate', 'Kesultanan Melayu Melaka'),
    prompt: L('Why did Melaka grow into a great trading port?', 'Mengapakah Melaka berkembang menjadi pelabuhan perdagangan yang terkenal?'),
    options: [{ id: 'a', text: L('Strategic location on the Straits of Melaka', 'Kedudukan strategik di Selat Melaka'), correct: true }, { id: 'b', text: L('It had many factories', 'Mempunyai banyak kilang') }, { id: 'c', text: L('Cold climate all year', 'Iklim sejuk sepanjang tahun') }, { id: 'd', text: L('It was far from the sea', 'Terletak jauh dari laut') }],
    hints: [L('Think about the monsoon winds and ships waiting for them.', 'Fikirkan angin monsun dan kapal yang menunggunya.')],
    why: L('Melaka sat on the main sea route between India and China, sheltered from monsoon winds.', 'Melaka terletak di laluan laut utama antara India dan China serta terlindung daripada angin monsun.'),
    steps: [[L('Between India & China trade routes', 'Antara laluan perdagangan India & China')], [L('Sheltered harbour, monsoon stopover', 'Pelabuhan terlindung, persinggahan monsun')]],
    twin: { prompt: L('Which winds did traders depend on?', 'Angin apakah yang menjadi pergantungan pedagang?'), options: [{ text: L('Monsoon winds', 'Angin monsun'), correct: true }, { text: L('Sea breeze only', 'Bayu laut sahaja') }] },
  },
  bm1: {
    id: 'bm1', subj: 'bm', skill: 'bm.peri', sp: 'SP 5.2.1', tag: 'advance', topic: L('Peribahasa', 'Peribahasa'),
    prompt: L("Apakah maksud peribahasa 'bagai kacang lupakan kulit'?", "Apakah maksud peribahasa 'bagai kacang lupakan kulit'?"),
    options: [{ id: 'a', text: L('Orang yang lupa asal usulnya'), correct: true }, { id: 'b', text: L('Orang yang sangat rajin') }, { id: 'c', text: L('Orang yang suka makan kacang') }, { id: 'd', text: L('Orang yang mudah marah') }],
    hints: [L('Kacang tumbuh daripada kulitnya. Apa jadi jika kacang “lupa”?')],
    why: L('Peribahasa ini menggambarkan orang yang lupa asal usul atau jasa orang yang membantunya.'),
    steps: [[L('Kacang ↔ kulit = diri ↔ asal usul')], [L('Lupakan kulit = lupa asal usul ✓')]],
    twin: { prompt: L("Peribahasa manakah bermaksud bekerjasama?"), options: [{ text: L('Berat sama dipikul, ringan sama dijinjing'), correct: true }, { text: L('Seperti katak di bawah tempurung') }] },
  },
  bm2: {
    id: 'bm2', subj: 'bm', skill: 'bm.majmuk', sp: 'SP 5.1.3', tag: 'refresh', topic: L('Kata majmuk'),
    prompt: L('Kata majmuk manakah dieja dengan betul?'),
    options: [{ id: 'a', text: 'tanggungjawab', correct: true }, { id: 'b', text: 'jawatan kuasa' }, { id: 'c', text: 'warga negara' }, { id: 'd', text: 'mata hari' }],
    hints: [L('Sesetengah kata majmuk sudah “mantap” — dieja sebagai satu perkataan.')],
    why: L('Tanggungjawab ialah kata majmuk mantap. Yang lain sepatutnya: jawatankuasa, warganegara, matahari.'),
    steps: [[L('Kata majmuk mantap dieja bercantum')], [L('tanggungjawab ✓ · jawatankuasa · warganegara · matahari')]],
    twin: { prompt: L('Ejaan yang betul ialah…'), options: [{ text: 'setiausaha', correct: true }, { text: 'setia usaha' }] },
  },
}

/* ---------------- Tutor flows ---------------- */
const SUBJ_STEPS_PICK = { at: 2, options: ['x = {y − 5}/{2}', 'x = {y − 5}/{−2}'], correct: 1 }

const subjectSteps = steps(
  L('Watch the minus travel with the 2', 'Lihat tanda negatif bergerak bersama 2'),
  [
    ['y = 5 − 2x', L('Start', 'Mula')],
    ['y − 5 = −2x', L('Subtract 5 from both sides', 'Tolak 5 daripada kedua-dua belah')],
    ['x = {y − 5}/{−2}', L('Divide both sides by −2 — sign and all', 'Bahagi kedua-dua belah dengan −2 — bersama tandanya')],
    ['x = {5 − y}/{2}', L('Multiply top & bottom by −1 to tidy', 'Darab atas & bawah dengan −1 untuk kemaskan')],
  ],
  SUBJ_STEPS_PICK,
)

const subjectTwin = (q, resolveNode = 'resolve') =>
  twin({ ...q.twin, twinOf: q.id }, { correct: resolveNode, wrong: 'twinHelp' })

const twinHelp = (extraEn, extraMs) => [
  ai(extraEn || 'So close! Plug a number in to check: if x = 1, then p = 8 − 3(1) = 5. Which option gives x = 1 when p = 5?',
    extraMs || 'Hampir! Masukkan nombor untuk semak: jika x = 1, maka p = 8 − 3(1) = 5. Pilihan manakah memberi x = 1 apabila p = 5?'),
  { type: 'twinRetry' },
]

function flowSubject(q, o) {
  const T = subjectTwin(q)
  const resolveSlip = resolve({
    mis: o.mis, path: `l3-${o.id}-slip`,
    skills: [{ id: 'f2.af.312', delta: 17 }, { id: 'f2.af', delta: 6 }],
    recheck: L('Thursday', 'Khamis'),
  })
  const resolveRoot = resolve({
    mis: o.mis, path: `l3-${o.id}-root`, rootFixed: true,
    skills: [{ id: 'f1.int.div', delta: 22 }, { id: 'f1.int', delta: 8 }, { id: 'f2.af.312', delta: 15 }, { id: 'f2.af', delta: 5 }],
    recheck: L('Thursday', 'Khamis'),
  })

  if (o.mis === 'negcoef') {
    return {
      start: [
        ai('You picked `x = (y − 5)/2`. Good news first: you moved the 5 correctly — that’s the harder half. 👀 Something happened to the **−2** though.',
          'Kamu pilih `x = (y − 5)/2`. Berita baik dulu: kamu pindahkan 5 dengan betul — itu separuh yang lebih susah. 👀 Tapi ada sesuatu berlaku pada **−2**.'),
        ai('Before I explain anything, one quick question so I know what to focus on:', 'Sebelum saya terangkan, satu soalan pantas supaya saya tahu apa yang perlu difokuskan:'),
        probe(L('Calculate:', 'Hitung:'), [opt('3', true), opt('−3'), opt('12'), opt('−12')], { correct: 'slip', wrong: 'root' }, { math: '−6 ÷ (−2)', diagnostic: true }),
      ],
      slip: [
        ai('Yes — **3**. So negative numbers on their own aren’t the problem. 💡 The slip happens when the negative is **glued to x**.',
          'Ya — **3**. Jadi nombor negatif sendiri bukan masalahnya. 💡 Silapnya berlaku apabila negatif itu **melekat pada x**.'),
        diag('slip', L('Application slip — not a missing foundation', 'Silap aplikasi — bukan asas yang tiada'),
          L('You know the sign rules, but while rearranging you divided by 2 instead of −2. Two different students can pick the same wrong answer for different reasons — yours is a quick fix.',
            'Kamu tahu peraturan tanda, tetapi semasa menyusun semula kamu bahagi dengan 2, bukan −2. Dua murid boleh pilih jawapan salah yang sama atas sebab berbeza — yang kamu ini mudah dibaiki.')),
        subjectSteps,
        ai('Notice: `(y − 5)/(−2)` and `(5 − y)/2` are the same thing — the minus just moved upstairs. Ready to try one on your own?',
          'Perhatikan: `(y − 5)/(−2)` dan `(5 − y)/2` adalah sama — tanda negatif cuma naik ke atas. Sedia cuba sendiri?'),
        choices(['Ready 💪', 'twin'], [L('Explain it differently', 'Terangkan cara lain'), 'alt']),
      ],
      alt: [
        ai('Let’s test with real numbers. Say x = 1. Then y = 5 − 2(1) = **3**.', 'Jom uji dengan nombor sebenar. Katakan x = 1. Maka y = 5 − 2(1) = **3**.'),
        compare(
          { label: L('Your answer', 'Jawapan kamu'), expr: '{y − 5}/{2}', calc: '{3 − 5}/{2} = −1', ok: false },
          { label: L('Correct', 'Betul'), expr: '{5 − y}/{2}', calc: '{5 − 3}/{2} = 1', ok: true },
          L('Only one gives back x = 1.', 'Hanya satu yang memberi semula x = 1.'),
        ),
        ai('Plugging a number back in takes 10 seconds and catches sign slips in any exam. Keep that trick. 😉', 'Masukkan semula nombor ambil 10 saat dan boleh tangkap silap tanda dalam mana-mana peperiksaan. Simpan helah ini. 😉'),
        choices(['Ready 💪', 'twin']),
      ],
      root: [
        ai('Ah — there it is, and it’s not really about this chapter. A negative divided by a negative is **positive**.',
          'Ah — itu dia, dan ia sebenarnya bukan tentang bab ini. Negatif dibahagi negatif ialah **positif**.'),
        rootmap(
          [
            node('Algebraic formulae', 'Form 2 · Ch 3 · SP 3.1.2', 'here'),
            node('Linear equations', 'Form 1 · Ch 6', 'link'),
            node('Dividing negative numbers', 'Form 1 · Ch 1 · SP 1.2.4', 'root'),
          ].map((n, i) => (i === 0 ? { ...n, label: L('Algebraic formulae', 'Rumus algebra'), sub: L('Form 2 · Ch 3 · SP 3.1.2', 'T2 · Bab 3 · SP 3.1.2') } : i === 1 ? { ...n, label: L('Linear equations', 'Persamaan linear'), sub: L('Form 1 · Ch 6', 'T1 · Bab 6') } : { ...n, label: L('Dividing negative numbers', 'Pembahagian nombor negatif'), sub: L('Form 1 · Ch 1 · SP 1.2.4', 'T1 · Bab 1 · SP 1.2.4') })),
          L('The struggle shows up here in Form 2 — but it starts in Form 1.', 'Kesukaran muncul di Tingkatan 2 — tetapi puncanya di Tingkatan 1.'),
        ),
        ai('Let’s fix the root first. 3 minutes, promise. Think about money at the kantin:', 'Jom baiki puncanya dulu. 3 minit sahaja, janji. Bayangkan duit di kantin:'),
        visual('debt'),
        visual('signs'),
        probe(L('Your turn:', 'Giliran kamu:'), [opt('2', true), opt('−2'), opt('−50')], { correct: 'root2', wrong: 'rootAgain' }, { math: '−10 ÷ (−5)' }),
      ],
      rootAgain: [
        ai('Close! Do the size first: 10 ÷ 5 = 2. Then the signs: two negatives → **positive**. So the answer is 2.', 'Hampir! Kira saiznya dulu: 10 ÷ 5 = 2. Kemudian tanda: dua negatif → **positif**. Jadi jawapannya 2.'),
        probe(L('One more like it:', 'Satu lagi:'), [opt('3', true), opt('−3')], { correct: 'root2', wrong: 'root2' }, { math: '−12 ÷ (−4)' }),
      ],
      root2: [
        ai('Now flip it — a positive divided by a **negative**?', 'Sekarang terbalikkan — positif dibahagi **negatif**?'),
        probe(L('Calculate:', 'Hitung:'), [opt('−3', true, L('Yes! One minus sign → negative.', 'Ya! Satu tanda negatif → negatif.')), opt('3', false, L('Only one minus sign this time → the answer is negative: −3.', 'Kali ini hanya satu tanda negatif → jawapannya negatif: −3.'))], { correct: 'bridge', wrong: 'bridge' }, { math: '12 ÷ (−4)' }),
      ],
      bridge: [
        ai('Root fixed. 🔧 Now let’s climb back up to the original question with your new superpower:', 'Punca sudah dibaiki. 🔧 Sekarang jom naik semula ke soalan asal dengan kuasa baharu kamu:'),
        subjectSteps,
        choices(['Ready 💪', 'twinRoot'], [L('Explain it differently', 'Terangkan cara lain'), 'alt']),
      ],
      twin: [ai('Your turn. Same idea, new numbers:', 'Giliran kamu. Idea sama, nombor baharu:'), T],
      twinRoot: [ai('Your turn. Same idea, new numbers:', 'Giliran kamu. Idea sama, nombor baharu:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveRoot', wrong: 'twinHelpRoot' })],
      twinHelp: twinHelp(),
      twinHelpRoot: [...twinHelp().slice(0, 1), { type: 'twinRetry', correct: 'resolveRoot' }],
      resolve: [resolveSlip],
      resolveRoot: [resolveRoot],
    }
  }

  if (o.mis === 'transpose') {
    return {
      start: [
        ai('You picked `x = (5 + y)/2`. You divided by 2 at the end 👍 — but look closely at what happened to **y** when it crossed the equals sign.',
          'Kamu pilih `x = (5 + y)/2`. Kamu bahagi dengan 2 di akhir 👍 — tapi lihat apa yang berlaku pada **y** apabila ia melintasi tanda sama dengan.'),
        ai('Quick check first:', 'Semakan pantas dulu:'),
        probe(L('Solve:', 'Selesaikan:'), [opt('a = 5', true), opt('a = 19'), opt('a = −5')], { correct: 'slip', wrong: 'root' }, { math: 'a + 7 = 12', diagnostic: true }),
      ],
      slip: [
        ai('Right, 5. You change signs correctly in simple equations. The tricky part here is that **y** is the one moving — from the *left* side.',
          'Betul, 5. Kamu tukar tanda dengan betul dalam persamaan mudah. Yang mengelirukan di sini ialah **y** yang bergerak — dari sebelah *kiri*.'),
        diag('slip', L('“Moving across” is where signs get lost', '“Pindah ke sebelah” ialah tempat tanda hilang'),
          L('Instead of “moving” terms, do the same thing to both sides. It’s slower for 2 seconds and right every time.', 'Daripada “memindahkan” sebutan, lakukan perkara sama pada kedua-dua belah. Lambat 2 saat, tapi betul setiap kali.')),
        visual('balance', { eq: 'subject' }),
        ai('Pro tip from Kancil: say “do the same to both sides” instead of “move it across”.', 'Tip daripada Kancil: sebut “buat perkara sama pada kedua-dua belah”, bukan “pindah ke sebelah”.'),
        choices(['Ready 💪', 'twin']),
      ],
      root: [
        ai('Interesting — so the rule for moving terms isn’t solid yet. That’s from **Form 1 Linear Equations**. Let’s patch it.', 'Menarik — jadi peraturan memindahkan sebutan belum kukuh. Itu daripada **Persamaan Linear Tingkatan 1**. Jom tampal.'),
        rootmap([
          node(L('Algebraic formulae', 'Rumus algebra'), L('Form 2 · Ch 3 · SP 3.1.2', 'T2 · Bab 3 · SP 3.1.2'), 'here'),
          node(L('Linear equations: inverse operations', 'Persamaan linear: operasi songsang'), L('Form 1 · Ch 6 · SP 6.2.1', 'T1 · Bab 6 · SP 6.2.1'), 'root'),
        ], L('The struggle shows up here — but it starts in Form 1.', 'Kesukaran muncul di sini — tetapi puncanya di Tingkatan 1.')),
        visual('balance', { eq: 'simple' }),
        probe(L('Try it:', 'Cuba:'), [opt('b = 13', true), opt('b = 5')], { correct: 'bridge', wrong: 'bridge' }, { math: 'b − 4 = 9' }),
      ],
      bridge: [
        ai('Same balance idea works for formulas:', 'Idea neraca yang sama berfungsi untuk rumus:'),
        visual('balance', { eq: 'subject' }),
        choices(['Ready 💪', 'twinRoot']),
      ],
      twin: [ai('Your turn:', 'Giliran kamu:'), T],
      twinRoot: [ai('Your turn:', 'Giliran kamu:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveRoot', wrong: 'twinHelpRoot' })],
      twinHelp: twinHelp(),
      twinHelpRoot: [...twinHelp().slice(0, 1), { type: 'twinRetry', correct: 'resolveRoot' }],
      resolve: [resolveSlip],
      resolveRoot: [resolve({ mis: o.mis, path: `l3-c-root`, rootFixed: true, skills: [{ id: 'f1.le', delta: 14 }, { id: 'f2.af.312', delta: 15 }], recheck: L('Thursday', 'Khamis') })],
    }
  }

  // partdiv
  return {
    start: [
      ai('You picked `x = 5 − y/2`. Your first moves were right — the issue is in the very last step.', 'Kamu pilih `x = 5 − y/2`. Langkah awal kamu betul — masalahnya pada langkah terakhir.'),
      ai('Let me ask you something:', 'Saya nak tanya sesuatu:'),
      probe(L('Are these two the same?', 'Adakah kedua-dua ini sama?'), [opt(L('Same', 'Sama')), opt(L('Different', 'Berbeza'), true)], { correct: 'compare', wrong: 'compare' }, { math: '{5 − y}/{2}   vs   5 − {y}/{2}', diagnostic: true }),
    ],
    compare: [
      ai('Let’s check with y = 1:', 'Jom semak dengan y = 1:'),
      compare(
        { label: L('Whole side ÷ 2', 'Seluruh sebelah ÷ 2'), expr: '{5 − y}/{2}', calc: '{5 − 1}/{2} = 2', ok: true },
        { label: L('Only y ÷ 2', 'Hanya y ÷ 2'), expr: '5 − {y}/{2}', calc: '5 − {1}/{2} = 4.5', ok: false },
        L('Different answers — so they’re not the same expression.', 'Jawapan berbeza — jadi ia bukan ungkapan yang sama.'),
      ),
      diag('concept', L('The fraction bar is an invisible bracket', 'Garis pecahan ialah kurungan halimunan'),
        L('When you divide a side by 2, everything on that side gets divided — not just the last term.', 'Apabila kamu bahagi satu sebelah dengan 2, semua pada sebelah itu dibahagi — bukan sebutan terakhir sahaja.')),
      subjectSteps,
      choices(['Ready 💪', 'twin']),
    ],
    twin: [ai('Your turn:', 'Giliran kamu:'), T],
    twinHelp: twinHelp(),
    resolve: [resolve({ mis: o.mis, path: 'l3-d', skills: [{ id: 'f2.af.312', delta: 16 }, { id: 'f1.alg', delta: 5 }], recheck: L('Thursday', 'Khamis') })],
  }
}

function flowNegdiv(q, o) {
  return {
    start: [
      o.mis === 'negdiv'
        ? ai('You got the size right — 12 ÷ 3 = 4 ✓. Only the sign slipped.', 'Saiznya betul — 12 ÷ 3 = 4 ✓. Cuma tandanya tergelincir.')
        : ai('Looks like a different operation sneaked in. This one is **division**: −12 ÷ (−3).', 'Nampaknya operasi lain tercelah masuk. Ini soalan **bahagi**: −12 ÷ (−3).'),
      ai('Here’s a way to think about negative division that sticks:', 'Ini cara berfikir tentang pembahagian negatif yang mudah diingat:'),
      visual('debt', { a: 12, b: 3 }),
      visual('signs'),
      probe(L('Try this one:', 'Cuba yang ini:'), [opt('5', true), opt('−5')], { correct: 'twin', wrong: 'again' }, { math: '−20 ÷ (−4)' }),
    ],
    again: [
      ai('Size first: 20 ÷ 4 = 5. Signs: negative ÷ negative → **positive**. So it’s 5.', 'Saiz dulu: 20 ÷ 4 = 5. Tanda: negatif ÷ negatif → **positif**. Jadi 5.'),
      { type: 'goto', node: 'twin' },
    ],
    twin: [ai('Now a fresh one:', 'Sekarang soalan baharu:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })],
    twinHelp: [ai('Count the minus signs: two of them → positive. 20 ÷ 5 = 4.', 'Kira tanda negatif: ada dua → positif. 20 ÷ 5 = 4.'), { type: 'twinRetry' }],
    resolve: [resolve({ mis: o.mis || 'negdiv', path: 'l1', skills: [{ id: 'f1.int.div', delta: 20 }, { id: 'f1.int', delta: 6 }], recheck: L('Friday', 'Jumaat') })],
  }
}

/* ---------------- Diagnostic warm-up (adaptive) ---------------- */
const warmup = {
  start: 'w3',
  items: {
    w1: { level: 1, skill: 'f1.int', math: '−8 + 3', prompt: L('Calculate:', 'Hitung:'), options: [{ text: '−5', correct: true }, { text: '5' }, { text: '−11' }, { text: '11' }], up: 'w2', down: 'w5' },
    w2: { level: 2, skill: 'f1.int.div', math: '−15 ÷ (−3)', prompt: L('Calculate:', 'Hitung:'), options: [{ text: '5', correct: true }, { text: '−5' }, { text: '−18' }, { text: '45' }], up: 'w4', down: 'w1' },
    w3: { level: 2, skill: 'f1.le', math: '2x + 3 = 11', prompt: L('Solve:', 'Selesaikan:'), options: [{ text: 'x = 4', correct: true }, { text: 'x = 7' }, { text: 'x = 5.5' }, { text: 'x = 16' }], up: 'w6', down: 'w2' },
    w4: { level: 3, skill: 'f2.af.312', math: 'v = u + at', prompt: L('Make t the subject:', 'Jadikan t perkara rumus:'), options: [{ text: 't = {v − u}/{a}', correct: true }, { text: 't = {v + u}/{a}' }, { text: 't = v − {u}/{a}' }, { text: 't = a(v − u)' }], up: 'w2', down: 'w1' },
    w5: { level: 1, skill: 'f1.alg', math: '3a + 2b − a', prompt: L('Simplify:', 'Permudahkan:'), options: [{ text: '2a + 2b', correct: true }, { text: '4ab' }, { text: '3a + b' }, { text: '5ab − a' }], up: 'w2', down: 'w1' },
    w6: { level: 3, skill: 'f2.af.313', math: 'm = 2n − 5,  n = −1', prompt: L('Find m:', 'Cari m:'), options: [{ text: '−7', correct: true }, { text: '−3' }, { text: '7' }, { text: '3' }], up: 'w4', down: 'w2' },
  },
}

/* ---------------- Map layout (Understanding Map) ---------------- */
const map = {
  height: 860,
  sections: [
    { y: 18, label: L('Form 1 · foundations', 'Tingkatan 1 · asas') },
    { y: 430, label: L('Form 2 · this year', 'Tingkatan 2 · tahun ini') },
  ],
  nodes: [
    { id: 'f1.int', x: 72, y: 100 },
    { id: 'f1.alg', x: 196, y: 150 },
    { id: 'f1.ang', x: 312, y: 96 },
    { id: 'f1.le', x: 112, y: 250 },
    { id: 'f1.ineq', x: 246, y: 268 },
    { id: 'f1.poly', x: 318, y: 210 },
    { id: 'f1.pyth', x: 62, y: 360 },
    { id: 'f1.ratio', x: 196, y: 368 },
    { id: 'f2.pat', x: 70, y: 500 },
    { id: 'f2.fact', x: 210, y: 490 },
    { id: 'f2.af', x: 150, y: 610 },
    { id: 'f2.poly', x: 308, y: 600 },
    { id: 'f2.circ', x: 300, y: 730 },
    { id: 'f2.graph', x: 74, y: 730 },
    { id: 'f2.grad', x: 186, y: 816 },
  ],
  edges: [
    ['f1.int', 'f1.alg'], ['f1.int', 'f1.le'], ['f1.alg', 'f1.le'], ['f1.le', 'f1.ineq'], ['f1.ang', 'f1.poly'],
    ['f1.alg', 'f2.fact'], ['f1.le', 'f2.af'], ['f2.fact', 'f2.af'], ['f2.pat', 'f2.af'], ['f1.poly', 'f2.poly'],
    ['f1.pyth', 'f2.circ'], ['f2.af', 'f2.graph'], ['f2.graph', 'f2.grad'], ['f1.ratio', 'f2.graph'],
  ],
  current: 'f2.af',
  next: 'f2.poly',
  root: 'f1.int',
}

/* ---------------- Subjects & topics ---------------- */
const T = (id, ch, en, ms, m, extra = {}) => ({ id, ch, name: L(en, ms), mastery: m, ...extra })

const subjects = [
  {
    id: 'mt', mastery: 61, trend: +7, current: L('Ch 3 · Algebraic Formulae', 'Bab 3 · Rumus Algebra'), map: true,
    topics: [
      T('t1', 1, 'Patterns & Sequences', 'Pola dan Jujukan', 86, { status: 'done', tp: 5 }),
      T('t2', 2, 'Factorisation & Algebraic Fractions', 'Pemfaktoran dan Pecahan Algebra', 71, { status: 'done', tp: 4 }),
      T('t3', 3, 'Algebraic Formulae', 'Rumus Algebra', 52, {
        status: 'current', featured: true, tp: 3,
        sps: [
          { code: '3.1.1', skill: 'f2.af.311', name: L('Form a formula from a situation', 'Membentuk rumus berdasarkan situasi') },
          { code: '3.1.2', skill: 'f2.af.312', name: L('Change the subject of a formula', 'Menukar perkara rumus') },
          { code: '3.1.3', skill: 'f2.af.313', name: L('Find the value of a variable', 'Menentukan nilai pemboleh ubah') },
          { code: '3.1.4', skill: null, name: L('Solve problems involving formulae', 'Menyelesaikan masalah melibatkan rumus'), m: 38 },
        ],
        qs: ['l2', 'l3', 'l5'],
        lesson: 'subject',
      }),
      T('t4', 4, 'Polygons', 'Poligon', 0, { status: 'next' }),
      T('t5', 5, 'Circles', 'Bulatan', 0, { status: 'upcoming' }),
      T('t6', 6, 'Three-Dimensional Geometrical Shapes', 'Bentuk Geometri Tiga Dimensi', 0, { status: 'upcoming' }),
      T('t7', 7, 'Coordinates', 'Koordinat', 0, { status: 'upcoming' }),
      T('t8', 8, 'Graphs of Functions', 'Graf Fungsi', 0, { status: 'upcoming' }),
      T('t9', 9, 'Speed and Acceleration', 'Laju dan Pecutan', 0, { status: 'upcoming' }),
      T('t10', 10, 'Gradient of a Straight Line', 'Kecerunan Garis Lurus', 0, { status: 'upcoming' }),
      T('t11', 11, 'Isometric Transformations', 'Transformasi Isometri', 0, { status: 'upcoming' }),
      T('t12', 12, 'Measures of Central Tendency', 'Sukatan Kecenderungan Memusat', 0, { status: 'upcoming' }),
      T('t13', 13, 'Simple Probability', 'Kebarangkalian Mudah', 0, { status: 'upcoming' }),
    ],
  },
  {
    id: 'sn', mastery: 66, trend: +3, current: L('Ch 3 · Nutrition', 'Bab 3 · Nutrisi'),
    topics: [
      T('s1', 1, 'Biodiversity', 'Biodiversiti', 78, { status: 'done', tp: 4 }),
      T('s2', 2, 'Ecosystem', 'Ekosistem', 72, { status: 'done', tp: 4 }),
      T('s3', 3, 'Nutrition', 'Nutrisi', 58, { status: 'current', featured: true, tp: 3, qs: ['sn1', 'sn2', 'sn3'] }),
      T('s4', 4, 'Human Health', 'Kesihatan Manusia', 0, { status: 'next' }),
      T('s5', 5, 'Water and Solution', 'Air dan Larutan', 0, { status: 'upcoming' }),
      T('s6', 6, 'Acid and Alkali', 'Asid dan Alkali', 0, { status: 'upcoming' }),
    ],
  },
  {
    id: 'bm', mastery: 74, trend: +2, current: L('Peribahasa & kata majmuk', 'Peribahasa & kata majmuk'),
    topics: [
      T('b1', 1, 'Tatabahasa: kata majmuk', 'Tatabahasa: kata majmuk', 70, { status: 'current', featured: true, tp: 4, qs: ['bm2', 'bm1'] }),
      T('b2', 2, 'Peribahasa', 'Peribahasa', 76, { status: 'current', featured: true, tp: 4, qs: ['bm1'] }),
      T('b3', 3, 'Penulisan: karangan fakta', 'Penulisan: karangan fakta', 68, { status: 'done', tp: 4 }),
      T('b4', 4, 'KOMSAS: puisi tradisional', 'KOMSAS: puisi tradisional', 0, { status: 'upcoming' }),
    ],
  },
  {
    id: 'bi', mastery: 81, trend: +1, current: L('Unit 3 · Present perfect', 'Unit 3 · Present perfect'),
    topics: [
      T('e1', 1, 'Present perfect tense', 'Present perfect tense', 79, { status: 'current', featured: true, tp: 5, qs: ['bi1', 'bi2'] }),
      T('e2', 2, 'Reading for detail', 'Reading for detail', 84, { status: 'done', tp: 5 }),
      T('e3', 3, 'Informal email writing', 'Informal email writing', 0, { status: 'upcoming' }),
    ],
  },
  {
    id: 'sj', mastery: 58, trend: -2, current: L('Ch 5 · Melaka Sultanate', 'Bab 5 · Kesultanan Melayu Melaka'),
    topics: [
      T('h1', 4, 'Kingdoms of the Malay world', 'Kerajaan Alam Melayu', 63, { status: 'done', tp: 3 }),
      T('h2', 5, 'Melaka Sultanate', 'Kesultanan Melayu Melaka', 52, { status: 'current', featured: true, tp: 3, qs: ['sj1', 'sj2'] }),
      T('h3', 6, 'Johor-Riau Sultanate', 'Kesultanan Johor-Riau', 0, { status: 'upcoming' }),
    ],
  },
  { id: 'gg', mastery: 70, trend: 0, current: L('Topographic maps', 'Peta topografi'), topics: [T('g1', 1, 'Topographic maps', 'Peta topografi', 70, { status: 'current', tp: 4 })] },
  { id: 'pi', mastery: 85, trend: +1, current: L('Akhlak Islamiah', 'Akhlak Islamiah'), topics: [T('p1', 1, 'Akhlak Islamiah', 'Akhlak Islamiah', 85, { status: 'current', tp: 5 })] },
  { id: 'rbt', mastery: 77, trend: +4, current: L('Food technology', 'Teknologi makanan'), topics: [T('r1', 1, 'Food technology', 'Teknologi makanan', 77, { status: 'current', tp: 4 })] },
  { id: 'ask', mastery: 69, trend: +5, current: L('Algorithms', 'Algoritma'), topics: [T('a1', 1, 'Algorithms', 'Algoritma', 69, { status: 'current', tp: 4 })] },
]

/* ---------------- Lesson (micro-lesson cards) ---------------- */
const lessons = {
  subject: {
    title: L('Changing the subject of a formula', 'Menukar perkara rumus'),
    minutes: 4,
    cards: [
      { kind: 'hook', title: L('Formulas are machines', 'Rumus ialah mesin'), body: L('`y = 5 − 2x` is a machine: put in x, it gives you y. Changing the subject means building the **reverse machine** — put in y, get x.', '`y = 5 − 2x` ialah mesin: masukkan x, ia beri y. Menukar perkara rumus bermaksud membina **mesin terbalik** — masukkan y, dapat x.'), visual: 'machine' },
      { kind: 'idea', title: L('Undo in reverse order', 'Songsangkan mengikut susunan terbalik'), body: L('Getting dressed: socks, then shoes. Undressing: shoes first, then socks. Formulas work the same way.', 'Berpakaian: stokin, kemudian kasut. Menanggalkan: kasut dahulu, kemudian stokin. Rumus juga begitu.'), visual: 'socks' },
      { kind: 'example', title: L('Worked example', 'Contoh'), body: L('Make x the subject of `y = 5 − 2x`', 'Jadikan x perkara rumus bagi `y = 5 − 2x`'), steps: [['y = 5 − 2x'], ['y − 5 = −2x', L('− 5 both sides', '− 5 kedua-dua belah')], ['x = {y − 5}/{−2}', L('÷ (−2) both sides', '÷ (−2) kedua-dua belah')], ['x = {5 − y}/{2}', L('tidy signs', 'kemaskan tanda')]] },
      { kind: 'trap', title: L('The trap 11 of your classmates fell into', 'Perangkap yang 11 rakan sekelas kamu terjatuh'), body: L('Dividing by **2** instead of **−2**. The minus sign belongs to the number in front of x — it travels with it.', 'Membahagi dengan **2**, bukan **−2**. Tanda negatif milik nombor di hadapan x — ia bergerak bersamanya.'), visual: 'glue' },
      { kind: 'check', title: L('Quick check', 'Semakan pantas'), q: { prompt: L('Make x the subject: y = 3x + 6', 'Jadikan x perkara rumus: y = 3x + 6'), options: [{ text: 'x = {y − 6}/{3}', correct: true }, { text: 'x = {y + 6}/{3}' }, { text: 'x = y − 2' }] } },
    ],
  },
}

/* ---------------- Daily session & student context ---------------- */
const session = {
  items: ['l1', 'l2', 'l3', 'l4', 'l5'],
  minutes: 12,
  reasons: [
    { tag: 'repair', text: L('Yesterday’s slip: solving 7 − x = 10', 'Silap semalam: menyelesaikan 7 − x = 10') },
    { tag: 'refresh', text: L('Fading memory: dividing negatives (Form 1)', 'Ingatan pudar: pembahagian negatif (T1)') },
    { tag: 'advance', text: L('Cikgu Farah’s topic this week: SP 3.1.2–3.1.3', 'Topik Cikgu Farah minggu ini: SP 3.1.2–3.1.3') },
  ],
}

const thenNow = [
  { ago: L('5 weeks ago', '5 minggu lalu'), skill: L('Integers', 'Integer'), then: L('You answered −3 − 5 = −2', 'Kamu jawab −3 − 5 = −2'), thenMath: '−3 − 5 = −2', now: L('Your last 9 integer subtractions: all correct', '9 soalan penolakan integer terakhir: semuanya betul'), nowStat: '9/9' },
  { ago: L('3 weeks ago', '3 minggu lalu'), skill: L('Linear equations', 'Persamaan linear'), then: L('You needed 3 hints for 2x + 5 = 13', 'Kamu perlukan 3 petunjuk untuk 2x + 5 = 13'), thenMath: '2x + 5 = 13', now: L('Solved 4 equations this week with zero hints', 'Selesaikan 4 persamaan minggu ini tanpa petunjuk'), nowStat: L('0 hints', '0 petunjuk') },
  { ago: L('2 weeks ago', '2 minggu lalu'), skill: L('Forming formulae', 'Membentuk rumus'), then: L('Forming formulae: 38%', 'Membentuk rumus: 38%'), thenMath: '38%', now: L('Now 70% — TP3 → TP4', 'Kini 70% — TP3 → TP4'), nowStat: '70%' },
]

export default {
  id: 'lower',
  mis,
  skills,
  questions,
  subjects,
  lessons,
  warmup,
  map,
  session,
  thenNow,
  flows: { subject: flowSubject, negdiv: flowNegdiv },
  trend: [41, 44, 47, 46, 52, 55, 58, 61],
  fading: [
    { skill: 'f1.int.div', strength: 54 },
    { skill: 'f1.ineq', strength: 61 },
    { skill: 'f1.pyth', strength: 66 },
  ],
  exam: { name: L('UASA Mathematics', 'UASA Matematik'), days: 34, readiness: 68 },
  mission: { goal: 150, label: L('2 Amanah: fix 150 misconceptions together this month', '2 Amanah: baiki 150 salah faham bersama bulan ini') },
  teacherTask: { from: 'Cikgu Farah', title: L('Adaptive practice: Algebraic Formulae', 'Latihan adaptif: Rumus Algebra'), due: L('Due Thursday', 'Hantar Khamis'), total: 10, done: 3 },
  seed: () => ({
    skills: {
      'f1.int': 62, 'f1.int.div': 41, 'f1.ratio': 70, 'f1.alg': 74, 'f1.le': 63, 'f1.ineq': 58, 'f1.ang': 81, 'f1.poly': 77, 'f1.pyth': 69,
      'f2.pat': 86, 'f2.fact': 71, 'f2.af': 52, 'f2.af.311': 70, 'f2.af.312': 44, 'f2.af.313': 58,
      'f2.poly': 0, 'f2.circ': 0, 'f2.graph': 0, 'f2.grad': 0,
      'sn.nutri': 60, 'sn.digest': 55, 'sn.vit': 62, 'bi.tense': 79, 'bi.vocab': 84, 'sj.melaka': 52, 'sj.port': 50, 'bm.peri': 76, 'bm.majmuk': 70,
    },
    mis: { negcoef: 'active', negdiv: 'active', transpose: 'fixed', subsign: 'checking', partdiv: 'fixed' },
    sessionDone: false, sessionsCompleted: 23, answered: 412, firstTry: 287,
    calib: { sureRight: 58, sureWrong: 9, unsureRight: 14, unsureWrong: 19 },
    rhythm: [true, true, false, true, false, false, false],
    minutes: 214, mistakes: [
      { qid: 'l4', mis: 'negcoef', skill: 'f1.le', at: Date.now() - 86400000, status: 'new' },
      { qid: 'l2', mis: 'subsign', skill: 'f2.af.313', at: Date.now() - 3 * 86400000, status: 'fixing' },
    ],
    fixedToday: [], paths: [], stickers: [], lastSession: null, classMission: 128,
    hintsUsed: 38, independence: 72,
  }),
}

import { L, ai, probe, opt, choices, diag, rootmap, node, steps, visual, twin, resolve, compare } from '../dsl.js'
import { KIMIA_CHAPTERS } from '../kimiaSyllabus.js'
import { MATHS_CHAPTERS } from '../mathsSyllabus.js'
import { MT4C1_QUESTIONS } from '../mt4c1.js'
import { MT4C2_QUESTIONS } from '../mt4c2.js'
import { MT4C3_QUESTIONS } from '../mt4c3.js'
import { MT4C4_QUESTIONS } from '../mt4c4.js'
import { MT4C5_QUESTIONS } from '../mt4c5.js'
import { MT4C6_QUESTIONS } from '../mt4c6.js'
import { MT4C7_QUESTIONS } from '../mt4c7.js'
import { MT4C8_QUESTIONS } from '../mt4c8.js'
import { MT4C9_QUESTIONS } from '../mt4c9.js'
import { MT4C10_QUESTIONS } from '../mt4c10.js'
import { BAB1_QUESTIONS } from '../introChemistry.js'
import { BAB2_QUESTIONS } from '../matterAtom.js'
import { BAB3_QUESTIONS } from '../moleConcept.js'
import { BAB4_QUESTIONS } from '../periodicTable.js'
import { BAB5_QUESTIONS } from '../chemicalBond.js'
import { BAB6_MIS, BAB6_QUESTIONS, BAB6_SALTS_LESSON } from '../acidBaseSalt.js'
import { BAB7_QUESTIONS } from '../rateOfReaction.js'
import { BAB8_QUESTIONS } from '../manufacturedSubstances.js'
import { BAB9_QUESTIONS } from '../redoxEquilibrium.js'
import { BAB10_QUESTIONS } from '../carbonCompounds.js'
import { BAB11_QUESTIONS } from '../thermochemistry.js'
import { BAB12_QUESTIONS } from '../polymer.js'
import { BAB13_QUESTIONS } from '../consumerChemistry.js'

/* ================================================================
   PACK: Upper secondary — Tingkatan 5, SPM revision
   - Primary focus from main: KSSM Mathematics Form 4 · Ch 1 Quadratics (plus full multi-subject SPM grid)
   - Complete KSSM Chemistry (Kimia, 13 chapters · 66 subtopics · Objective sets, Subtopic practice, Flash cards & Speed quizzes)
   ================================================================ */

const mis = {
  rootsign: { name: L('Reading roots straight off the brackets', 'Membaca punca terus daripada kurungan'), root: 'f1.le' },
  factorpair: { name: L('Choosing the wrong factor pair', 'Memilih pasangan faktor yang salah'), root: 'f4.quad.factor' },
  expandsign: { name: L('Sign errors when expanding brackets', 'Silap tanda semasa mengembangkan kurungan'), root: 'f1.int' },
  transpose: { name: L('Sign kept when moving a term across "="', 'Tanda tidak ditukar apabila memindahkan sebutan'), root: 'f1.le' },
  productsign: { name: L('Sign of the constant term', 'Tanda sebutan pemalar'), root: 'f1.int' },
  moleratio: { name: L('Skipping mole ratio from the balanced chemical equation', 'Mengabaikan nisbah mol daripada persamaan kimia seimbang'), root: 'km.f4.c3' },
  redoxcell: { name: L('Mixing up anode/cathode polarity between voltaic & electrolytic cells', 'Keliru kutub anod/katod antara sel kimia & sel elektrolisis'), root: 'km.f5.c1' },
  thermosign: { name: L('Reversing the ± sign of ΔH for exothermic vs endothermic reactions', 'Terbalik tanda ± ΔH bagi tindak balas eksotermik vs endotermik'), root: 'km.f5.c3' },
  acidstrength: { name: L('Confusing acid strength (degree of ionisation) with molar concentration', 'Keliru kekuatan asid (darjah pengionan) dengan kepekatan molar'), root: 'km.f4.c6' },
  ioncharge: { name: L('Swapping or dropping ion charges when writing chemical formulae', 'Tersilap cas ion semasa menulis formula kimia'), root: 'km.f4.c5' },
  ...BAB6_MIS,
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
  'f4.network': { name: L('Network in graph theory', 'Rangkaian dalam teori graf'), where: L('Form 4 · Ch 5', 'T4 · Bab 5'), subj: 'mt' },
  'f4.ineq': { name: L('Linear inequalities in two variables', 'Ketaksamaan linear dalam dua pemboleh ubah'), where: L('Form 4 · Ch 6', 'T4 · Bab 6'), subj: 'mt' },
  'f4.disp': { name: L('Measures of dispersion', 'Sukatan serakan'), where: L('Form 4 · Ch 8', 'T4 · Bab 8'), subj: 'mt' },
  'f4.prob': { name: L('Probability of combined events', 'Kebarangkalian peristiwa bergabung'), where: L('Form 4 · Ch 9', 'T4 · Bab 9'), subj: 'mt' },
  'f4.fin': { name: L('Financial management', 'Pengurusan kewangan'), where: L('Form 4 · Ch 10', 'T4 · Bab 10'), subj: 'mt' },
  'f4.graph': { name: L('Graphs of motion', 'Graf gerakan'), where: L('Form 4 · Ch 7', 'T4 · Bab 7'), subj: 'mt' },
  'f5.var': { name: L('Variation', 'Ubahan'), where: L('Form 5 · Ch 1', 'T5 · Bab 1'), subj: 'mt' },
  'f5.mat': { name: L('Matrices', 'Matriks'), where: L('Form 5 · Ch 2', 'T5 · Bab 2'), subj: 'mt' },
  'fz.vec': { name: L('Scalars & vectors', 'Skalar & vektor'), where: L('Form 4 Physics', 'Fizik T4'), subj: 'fz' },
  'fz.motion': { name: L('Linear motion', 'Gerakan linear'), where: L('Form 4 Physics', 'Fizik T4'), subj: 'fz' },
  'km.f4.c1': { name: L('Intro to Chemistry', 'Pengenalan Kimia'), where: L('Form 4 · Ch 1', 'T4 · Bab 1'), subj: 'km' },
  'km.f4.c2': { name: L('Atomic Structure', 'Struktur Atom'), where: L('Form 4 · Ch 2', 'T4 · Bab 2'), subj: 'km' },
  'km.f4.c3': { name: L('Mole & Equations', 'Konsep Mol & Persamaan'), where: L('Form 4 · Ch 3', 'T4 · Bab 3'), subj: 'km' },
  'km.f4.c4': { name: L('Periodic Table', 'Jadual Berkala'), where: L('Form 4 · Ch 4', 'T4 · Bab 4'), subj: 'km' },
  'km.f4.c5': { name: L('Chemical Bonding', 'Ikatan Kimia'), where: L('Form 4 · Ch 5', 'T4 · Bab 5'), subj: 'km' },
  'km.f4.c6': { name: L('Acids, Bases & Salts', 'Asid, Bes & Garam'), where: L('Form 4 · Ch 6', 'T4 · Bab 6'), subj: 'km' },
  'km.f4.c7': { name: L('Rate of Reaction', 'Kadar Tindak Balas'), where: L('Form 4 · Ch 7', 'T4 · Bab 7'), subj: 'km' },
  'km.f4.c8': { name: L('Manufactured Substances', 'Bahan Buatan Industri'), where: L('Form 4 · Ch 8', 'T4 · Bab 8'), subj: 'km' },
  'km.f5.c1': { name: L('Redox Equilibrium', 'Keseimbangan Redoks'), where: L('Form 5 · Ch 1', 'T5 · Bab 1'), subj: 'km' },
  'km.f5.c2': { name: L('Carbon Compounds', 'Sebatian Karbon'), where: L('Form 5 · Ch 2', 'T5 · Bab 2'), subj: 'km' },
  'km.f5.c3': { name: L('Thermochemistry', 'Termokimia'), where: L('Form 5 · Ch 3', 'T5 · Bab 3'), subj: 'km' },
  'km.f5.c4': { name: L('Polymers', 'Polimer'), where: L('Form 5 · Ch 4', 'T5 · Bab 4'), subj: 'km' },
  'km.f5.c5': { name: L('Consumer & Industrial', 'Kimia Konsumer & Industri'), where: L('Form 5 · Ch 5', 'T5 · Bab 5'), subj: 'km' },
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
  ...BAB1_QUESTIONS,
  ...BAB2_QUESTIONS,
  ...BAB3_QUESTIONS,
  ...BAB4_QUESTIONS,
  ...BAB5_QUESTIONS,
  ...BAB6_QUESTIONS,
  ...BAB7_QUESTIONS,
  ...BAB8_QUESTIONS,
  ...BAB9_QUESTIONS,
  ...BAB10_QUESTIONS,
  ...BAB11_QUESTIONS,
  ...BAB12_QUESTIONS,
  ...BAB13_QUESTIONS,
  ...MT4C1_QUESTIONS,
  ...MT4C2_QUESTIONS,
  ...MT4C3_QUESTIONS,
  ...MT4C4_QUESTIONS,
  ...MT4C5_QUESTIONS,
  ...MT4C6_QUESTIONS,
  ...MT4C7_QUESTIONS,
  ...MT4C8_QUESTIONS,
  ...MT4C9_QUESTIONS,
  ...MT4C10_QUESTIONS,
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

/* ---------------- Micro-lessons (4-min story cards for Chemistry chapters) ---------------- */
const lessons = {
  salts: BAB6_SALTS_LESSON,
  mole: {
    title: L('Mole Concept & Stoichiometry', 'Konsep Mol & Stoikiometri'),
    minutes: 4,
    cards: [
      { kind: 'hook', title: L('1 mole is just the chemist’s dozen', '1 mol hanyalah "sedozen" bagi ahli kimia'), body: L('1 dozen eggs = 12 eggs. **1 mole** of particles = `6.02 × 10²³` particles — chosen so that 1 mol of Carbon-12 weighs exactly **12 g**!', '1 dozen telur = 12 biji. **1 mol** zarah = `6.02 × 10²³` zarah — dipilih supaya 1 mol Karbon-12 berjisim tepat **12 g**!') },
      { kind: 'idea', title: L('The 3 bridges through Moles (n)', '3 jambatan melalui Bilangan Mol (n)'), body: L('Convert everything to **moles (n)** first: from mass `n = m / MM`, from gas volume `n = V / 24 dm³` (room) or `22.4 dm³` (STP), from solution `n = M × V / 1000`.', 'Tukarkan semua maklumat kepada **mol (n)** dahulu: jisim `n = m / JM`, isi padu gas `n = V / 24 dm³` (bilik) atau `22.4 dm³` (STP), larutan `n = MV / 1000`.') },
      { kind: 'example', title: L('Worked example', 'Contoh pengiraan'), body: L('Volume of H₂ (room conditions) when `4.8 g` of Mg (`JAR = 24`) reacts with excess HCl:', 'Isi padu H₂ (keadaan bilik) apabila `4.8 g` Mg (`JAR = 24`) bertindak balas dengan HCl berlebihan:'), steps: [['n(Mg) = {4.8}/{24} = 0.20 mol', L('Mass → moles', 'Jisim → mol')], ['Mg + 2HCl → MgCl₂ + H₂', L('Ratio Mg : H₂ = 1 : 1', 'Nisbah Mg : H₂ = 1 : 1')], ['V(H₂) = 0.20 × 24 = 4.8 dm³', L('Moles → gas volume', 'Mol → isi padu gas')]] },
      { kind: 'trap', title: L('The #1 SPM Paper 2 trap', 'Perangkap #1 Kertas 2 SPM'), body: L('Don’t multiply by the `2` in `2HCl` when the question asks for `H₂`! Circle **only** the given substance and target substance in your balanced equation.', 'Jangan darab dengan `2` pada `2HCl` apabila soalan meminta `H₂`! Bulatkan **hanya** bahan yang diberi dan bahan yang ditanya dalam persamaan.') },
      { kind: 'check', title: L('Quick check', 'Semakan pantas'), q: { prompt: L('0.5 mol of N₂ reacts with excess H₂: N₂ + 3H₂ → 2NH₃. Moles of NH₃ formed?', '0.5 mol N₂ bertindak balas dengan H₂ berlebihan: N₂ + 3H₂ → 2NH₃. Mol NH₃ terhasil?'), options: [{ text: '1.0 mol', correct: true }, { text: '0.5 mol' }, { text: '1.5 mol' }] } },
    ],
  },
  acid: {
    title: L('Strong vs Concentrated Acids & Salts', 'Kekuatan vs Kepekatan Asid & Garam'),
    minutes: 4,
    cards: [
      { kind: 'hook', title: L('Strong ≠ Concentrated!', 'Kuat ≠ Pekat!'), body: L('**Strength** = % of acid molecules that ionise in water (`HCl` → 100%, `CH₃COOH` → partial). **Concentration** = how many moles are dissolved per `dm³`.', '**Kekuatan** = darjah pengionan dalam air (`HCl` → lengkap, `CH₃COOH` → separa). **Kepekatan** = bilangan mol terlarut per `dm³`.') },
      { kind: 'idea', title: L('Water unlocks H⁺ and OH⁻', 'Air membebaskan ion H⁺ dan OH⁻'), body: L('Dry glacial ethanoic acid or HCl in methylbenzene stays as **neutral molecules** — no free `H⁺` ions, so pH paper and metals don’t react until water is added!', 'Asid etanoik glasial kering atau HCl dalam metilbenzena kekal sebagai **molekul neutral** — tiada ion `H⁺` bebas sehingga air ditambah!') },
      { kind: 'example', title: L('Choosing the right salt recipe (6.9)', 'Memilih kaedah penyediaan garam (6.9)'), body: L('3 pathways for every SPM salt question:', '3 kaedah utama bagi setiap soalan garam SPM:'), steps: [[L('Insoluble salt (PbSO₄, AgCl, BaSO₄, CaCO₃)', 'Garam tak terlarutkan (PbSO₄, AgCl, BaSO₄)'), L('Double decomposition / precipitation', 'Penguraian ganda dua / pemendakan')], [L('Soluble Na⁺ / K⁺ / NH₄⁺ salt', 'Garam terlarutkan Na⁺ / K⁺ / NH₄⁺'), L('Acid + alkali titration', 'Pentitratan asid + alkali')], [L('Other soluble salt (CuSO₄, Zn(NO₃)₂)', 'Garam terlarutkan lain (CuSO₄, Zn(NO₃)₂)'), L('Acid + excess metal / oxide / carbonate', 'Asid + logam / oksida / karbonat berlebihan')]] },
      { kind: 'trap', title: L('Copper + dilute acid trap', 'Perangkap Kuprum + asid cair'), body: L('Never prepare `CuSO₄` using copper metal + dilute `H₂SO₄` — copper is **less electropositive than H**, so it won’t react! Use excess `CuO` or `CuCO₃` instead.', 'Jangan sediakan `CuSO₄` guna logam kuprum + `H₂SO₄` cair — kuprum kurang elektropositif daripada H! Gunakan `CuO` atau `CuCO₃` berlebihan.') },
      { kind: 'check', title: L('Quick check', 'Semakan pantas'), q: { prompt: L('Best reagents to prepare soluble CuSO₄?', 'Bahan terbaik untuk menyediakan garam terlarutkan CuSO₄?'), options: [{ text: 'CuO(s) + H₂SO₄(aq)', correct: true }, { text: 'Cu(s) + H₂SO₄(aq)' }, { text: 'CuCl₂(aq) + Na₂SO₄(aq)' }] } },
    ],
  },
  redox: {
    title: L('Redox Equilibrium & E° Series', 'Keseimbangan Redoks & Siri E°'),
    minutes: 4,
    cards: [
      { kind: 'hook', title: L('OIL RIG + AN OX / RED CAT', 'OIL RIG + ANOD Pengoksidaan / KATOD Penurunan'), body: L('**Oxidation** = Loss of `e⁻` (oxidation number ↑), **always at the Anode**. **Reduction** = Gain of `e⁻` (oxidation number ↓), **always at the Cathode**.', '**Pengoksidaan** = Hilang `e⁻` (nombor pengoksidaan ↑), **sentiasa di Anod**. **Penurunan** = Terima `e⁻` (nombor pengoksidaan ↓), **sentiasa di Katod**.') },
      { kind: 'idea', title: L('Reading Standard Electrode Potential (E°)', 'Membaca Keupayaan Elektrod Piawai (E°)'), body: L('More **negative E°** → loves donating electrons → **stronger reducing agent** (undergoes oxidation). More **positive E°** → loves accepting electrons → **stronger oxidising agent** (undergoes reduction).', 'Nilai **E° lebih negatif** → mudah menderma elektron → **agen penurunan lebih kuat**. Nilai **E° lebih positif** → mudah menerima elektron → **agen pengoksidaan lebih kuat**.') },
      { kind: 'example', title: L('Calculating E°_cell', 'Menghitung voltan sel E°_sel'), body: L('Daniell cell with `Zn²⁺/Zn (−0.76 V)` and `Cu²⁺/Cu (+0.34 V)`:', 'Sel Daniell dengan `Zn²⁺/Zn (−0.76 V)` dan `Cu²⁺/Cu (+0.34 V)`:'), steps: [['Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', L('Anode on left, Cathode on right', 'Anod di kiri, Katod di kanan')], ['E°_cell = E°(cathode) − E°(anode)'], ['E°_cell = (+0.34) − (−0.76) = +1.10 V']] },
      { kind: 'trap', title: L('3 factors in aqueous electrolysis (1.4)', '3 faktor pemilihan nyahcas elektrolisis (1.4)'), body: L('At the **anode**, check in this order: **(1)** Active metal anode (Cu/Ag dissolves!) → **(2)** High halide concentration (`Cl⁻/Br⁻/I⁻`) → **(3)** E° value (`OH⁻ → O₂ + H₂O`).', 'Di **anod**, semak mengikut urutan: **(1)** Elektrod logam aktif (Cu/Ag melarut!) → **(2)** Kepekatan halida pekat (`Cl⁻/Br⁻/I⁻`) → **(3)** Nilai E° (`OH⁻` dinyahcas).') },
      { kind: 'check', title: L('Quick check', 'Semakan pantas'), q: { prompt: L('In a voltaic cell, the electrode with more negative E° acts as the…', 'Dalam sel kimia, elektrod dengan nilai E° lebih negatif bertindak sebagai…'), options: [{ text: 'Anode (− terminal)', correct: true }, { text: 'Cathode (+ terminal)' }, { text: 'Anode (+ terminal)' }] } },
    ],
  },
  thermo: {
    title: L('Thermochemistry & ΔH Calculations', 'Termokimia & Pengiraan ΔH'),
    minutes: 4,
    cards: [
      { kind: 'hook', title: L('Who is the thermometer measuring?', 'Siapa yang diukur oleh termometer?'), body: L('The thermometer sits in the **water (surroundings)**! When a reaction releases heat (**exothermic**), the water warms up (`T ↑`) while the chemicals lose energy (`ΔH < 0`).', 'Termometer berada di dalam **air (persekitaran)**! Apabila tindak balas membebaskan haba (**eksotermik**), air menjadi panas (`T ↑`) manakala bahan kimia kehilangan tenaga (`ΔH < 0`).') },
      { kind: 'idea', title: L('The 3-line calorimetry recipe', '3 langkah pengiraan kalorimetri'), body: L('1) Heat change `Q = mcθ` (`c = 4.2 J g⁻¹ °C⁻¹`). 2) Moles reacted `n = MV / 1000` (or `m / MM`). 3) `ΔH = −(Q / n) ÷ 1000 kJ mol⁻¹` (with `−` or `+` sign!).', '1) Perubahan haba `Q = mcθ` (`c = 4.2 J g⁻¹ °C⁻¹`). 2) Bilangan mol `n = MV / 1000`. 3) `ΔH = ±(Q / n) ÷ 1000 kJ mol⁻¹` (wajib tulis tanda `−` atau `+`!).') },
      { kind: 'example', title: L('Heat of neutralisation', 'Haba peneutralan'), body: L('50 cm³ 1.0 M HCl + 50 cm³ 1.0 M NaOH, ΔT = +6.8 °C:', '50 cm³ 1.0 M HCl + 50 cm³ 1.0 M NaOH, ΔT = +6.8 °C:'), steps: [['Q = (50 + 50)(4.2)(6.8) = 2856 J', L('Total solution mass = 100 g', 'Jumlah jisim larutan = 100 g')], ['n(H₂O) = {1.0 × 50}/{1000} = 0.05 mol'], ['ΔH = −{2.856}/{0.05} = −57.12 kJ mol⁻¹']] },
      { kind: 'trap', title: L('Marks lost on missing ± sign or units', 'Hilang markah kerana tertinggal tanda ± atau unit'), body: L('In SPM Kimia, writing `57.1 kJ` without `−` and `mol⁻¹` loses the final mark! Always state `−` for temperature rise and `+` for temperature drop.', 'Dalam SPM Kimia, menulis `57.1 kJ` tanpa tanda `−` dan `mol⁻¹` hilang markah akhir! Sentiasa tulis `−` jika suhu naik dan `+` jika suhu turun.') },
      { kind: 'check', title: L('Quick check', 'Semakan pantas'), q: { prompt: L('In an endothermic energy level diagram, the energy level of products is…', 'Dalam gambar rajah aras tenaga endotermik, aras tenaga hasil adalah…'), options: [{ text: 'Higher than reactants (ΔH > 0)', correct: true }, { text: 'Lower than reactants (ΔH < 0)' }] } },
    ],
  },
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

const kimiaMap = {
  height: 820,
  sections: [
    { y: 18, label: L('Form 4 · Atomic & Mole Foundations', 'Tingkatan 4 · Asas Atom & Mol') },
    { y: 295, label: L('Form 4 · Bonding, Reactions & Industry', 'Tingkatan 4 · Ikatan, Tindak Balas & Industri') },
    { y: 575, label: L('Form 5 · Redox, Organic, Heat & Polymers', 'Tingkatan 5 · Redoks, Organik, Haba & Polimer') },
  ],
  nodes: [
    { id: 'km.f4.c1', x: 74, y: 88 },
    { id: 'km.f4.c2', x: 196, y: 92 },
    { id: 'km.f4.c4', x: 312, y: 158 },
    { id: 'km.f4.c3', x: 118, y: 204 },
    { id: 'km.f4.c5', x: 242, y: 358 },
    { id: 'km.f4.c6', x: 94, y: 400 },
    { id: 'km.f4.c7', x: 190, y: 492 },
    { id: 'km.f4.c8', x: 316, y: 468 },
    { id: 'km.f5.c1', x: 88, y: 648 },
    { id: 'km.f5.c3', x: 204, y: 652 },
    { id: 'km.f5.c2', x: 308, y: 636 },
    { id: 'km.f5.c4', x: 296, y: 762 },
    { id: 'km.f5.c5', x: 156, y: 774 },
  ],
  edges: [
    ['km.f4.c1', 'km.f4.c2'],
    ['km.f4.c2', 'km.f4.c3'],
    ['km.f4.c2', 'km.f4.c4'],
    ['km.f4.c4', 'km.f4.c5'],
    ['km.f4.c3', 'km.f4.c6'],
    ['km.f4.c5', 'km.f4.c6'],
    ['km.f4.c3', 'km.f4.c7'],
    ['km.f4.c5', 'km.f4.c8'],
    ['km.f4.c3', 'km.f5.c1'],
    ['km.f4.c6', 'km.f5.c1'],
    ['km.f4.c3', 'km.f5.c3'],
    ['km.f4.c6', 'km.f5.c3'],
    ['km.f4.c5', 'km.f5.c2'],
    ['km.f5.c2', 'km.f5.c4'],
    ['km.f5.c2', 'km.f5.c5'],
    ['km.f5.c3', 'km.f5.c5'],
  ],
  current: 'km.f5.c1',
  next: 'km.f5.c3',
  root: 'km.f4.c3',
}

const T = (id, ch, en, ms, m, extra = {}) => ({ id, ch, name: L(en, ms), mastery: m, ...extra })
const subjects = [
  {
    id: 'mt', mastery: 64, trend: +5, current: L('SPM revision · Quadratics', 'Ulang kaji SPM · Kuadratik'), map: true, grade: { now: 'B+', target: 'A−', confidence: 0.72 },
    // Every KSSM Form 4 and Form 5 chapter; Ch 1–3 of Form 4 have full chapter practice.
    topics: MATHS_CHAPTERS,
  },
  { id: 'amt', mastery: 57, trend: +4, current: L('Functions & quadratics', 'Fungsi & kuadratik'), grade: { now: 'C+', target: 'B', confidence: 0.6 }, topics: [T('a1', 1, 'Functions', 'Fungsi', 57, { status: 'current', tp: 3 })] },
  { id: 'fz', mastery: 62, trend: +3, current: L('Force & motion', 'Daya & gerakan'), grade: { now: 'B', target: 'A−', confidence: 0.66 }, topics: [T('f1', 2, 'Force and Motion I', 'Daya dan Gerakan I', 62, { status: 'current', featured: true, tp: 4, qs: ['f1', 'f2'] })] },
  {
    id: 'km',
    mastery: 68,
    trend: +6,
    current: L('Acid, Base and Salt · Redox Equilibrium', 'Asid, Bes dan Garam · Keseimbangan Redoks'),
    map: kimiaMap,
    grade: { now: 'B+', target: 'A', confidence: 0.78 },
    topics: KIMIA_CHAPTERS,
  },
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
  lessons,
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
    skills: {
      'f1.int': 78, 'f1.le': 64, 'f2.fact': 72, 'f4.quad.factor': 70, 'f4.quad.roots': 46, 'f4.quad.func': 58,
      'f4.base': 82, 'f4.logic': 68, 'f4.sets': 75, 'f4.network': 72, 'f4.ineq': 66, 'f4.disp': 70, 'f4.prob': 64, 'f4.fin': 74, 'f4.graph': 66, 'f5.var': 61, 'f5.mat': 55,
      'fz.vec': 70, 'fz.motion': 58,
      'km.f4.c1': 88, 'km.f4.c2': 82, 'km.f4.c3': 52, 'km.f4.c4': 76, 'km.f4.c5': 74, 'km.f4.c6': 63, 'km.f4.c7': 70, 'km.f4.c8': 79,
      'km.f5.c1': 56, 'km.f5.c2': 62, 'km.f5.c3': 58, 'km.f5.c4': 68, 'km.f5.c5': 72,
    },
    mis: { rootsign: 'active', expandsign: 'checking', factorpair: 'fixed', saltsolubility: 'active', heatcolour: 'active', iontest: 'checking', acidstrength: 'checking', ioncharge: 'fixed' },
    sessionDone: false, sessionsCompleted: 41, answered: 860, firstTry: 602,
    rhythm: [true, true, true, true, false, false, false],
    minutes: 512, mistakes: [{ qid: 's4', mis: 'expandsign', skill: 'f4.quad.factor', at: Date.now() - 2 * 86400000, status: 'fixing' }],
    fixedToday: [], paths: [], stickers: [], lastSession: null, classMission: 171,
    hintsUsed: 51, independence: 79,
  }),
}

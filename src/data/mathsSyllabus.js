import { L } from './dsl.js'
import { MT4C1_QIDS, MT4C1_SETS, MT4C1_PRACTICE_QIDS } from './mt4c1.js'
import { MT4C1_FLASHCARDS, MT4C1_DECKS } from './mt4c1Flashcards.js'
import { MT4C1_SPEED, MT4C1_SPEED_SETS } from './mt4c1Speed.js'
import { MT4C2_QIDS, MT4C2_SETS, MT4C2_PRACTICE_QIDS } from './mt4c2.js'
import { MT4C2_FLASHCARDS, MT4C2_DECKS } from './mt4c2Flashcards.js'
import { MT4C2_SPEED, MT4C2_SPEED_SETS } from './mt4c2Speed.js'
import { MT4C3_QIDS, MT4C3_SETS, MT4C3_PRACTICE_QIDS } from './mt4c3.js'
import { MT4C3_FLASHCARDS, MT4C3_DECKS } from './mt4c3Flashcards.js'
import { MT4C3_SPEED, MT4C3_SPEED_SETS } from './mt4c3Speed.js'
import { MT4C4_QIDS, MT4C4_SETS, MT4C4_PRACTICE_QIDS } from './mt4c4.js'
import { MT4C4_FLASHCARDS, MT4C4_DECKS } from './mt4c4Flashcards.js'
import { MT4C4_SPEED, MT4C4_SPEED_SETS } from './mt4c4Speed.js'
import { MT4C5_QIDS, MT4C5_SETS, MT4C5_PRACTICE_QIDS } from './mt4c5.js'
import { MT4C5_FLASHCARDS, MT4C5_DECKS } from './mt4c5Flashcards.js'
import { MT4C5_SPEED, MT4C5_SPEED_SETS } from './mt4c5Speed.js'
import { MT4C6_QIDS, MT4C6_SETS, MT4C6_PRACTICE_QIDS } from './mt4c6.js'
import { MT4C6_FLASHCARDS, MT4C6_DECKS } from './mt4c6Flashcards.js'
import { MT4C6_SPEED, MT4C6_SPEED_SETS } from './mt4c6Speed.js'
import { MT4C7_QIDS, MT4C7_SETS, MT4C7_PRACTICE_QIDS } from './mt4c7.js'
import { MT4C7_FLASHCARDS, MT4C7_DECKS } from './mt4c7Flashcards.js'
import { MT4C7_SPEED, MT4C7_SPEED_SETS } from './mt4c7Speed.js'
import { MT4C8_QIDS, MT4C8_SETS, MT4C8_PRACTICE_QIDS } from './mt4c8.js'
import { MT4C8_FLASHCARDS, MT4C8_DECKS } from './mt4c8Flashcards.js'
import { MT4C8_SPEED, MT4C8_SPEED_SETS } from './mt4c8Speed.js'
import { MT4C9_QIDS, MT4C9_SETS, MT4C9_PRACTICE_QIDS } from './mt4c9.js'
import { MT4C9_FLASHCARDS, MT4C9_DECKS } from './mt4c9Flashcards.js'
import { MT4C9_SPEED, MT4C9_SPEED_SETS } from './mt4c9Speed.js'
import { MT4C10_QIDS, MT4C10_SETS, MT4C10_PRACTICE_QIDS } from './mt4c10.js'
import { MT4C10_FLASHCARDS, MT4C10_DECKS } from './mt4c10Flashcards.js'
import { MT4C10_SPEED, MT4C10_SPEED_SETS } from './mt4c10Speed.js'

/* ================================================================
   KSSM MATEMATIK · TINGKATAN 4 & 5 (SPM)
   Every chapter of both forms. Chapters with practice follow docs/CHAPTER_PRACTICE_STANDARD.md
   and use the same layout as Kimia: Objective sheet, subtopic sheets, flash cards, speed quiz.
   Only chapters with practice carry `sps`, so the rest open the short chapter sheet instead.
   ================================================================ */

const sp = (code, en, ms, skill) => ({ code, skill, name: L(en, ms) })
const ch = (id, form, n, en, ms, mastery, status, extra = {}) => ({ id, form, ch: n, name: L(en, ms), mastery, status, ...extra })
const practice = (sets, practiceQids, cards, decks, speedSets, speedItems, qids, title, blurb) => ({
  objectiveSets: sets,
  practiceQids,
  flashcards: { cards, decks, start: 'all' },
  speed: { title: L(...title), blurb: L(...blurb), sets: speedSets, items: speedItems },
  qs: qids,
})

export const MATHS_CHAPTERS = [
  /* ===================== TINGKATAN 4 ===================== */
  ch('mf4-1', 4, 1, 'Quadratic Functions and Equations in One Variable', 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', 55, 'current', {
    skill: 'f4.quad.func', tp: 3, featured: true,
    overview: L('Quadratic expressions, the shape of the graph, the effects of a, b and c, roots, and quadratic equations from real situations.', 'Ungkapan kuadratik, bentuk graf, kesan a, b dan c, punca, dan persamaan kuadratik daripada situasi sebenar.'),
    sps: [sp('1.1', 'Quadratic Functions and Equations', 'Fungsi dan Persamaan Kuadratik', 'f4.quad.func')],
    ...practice(MT4C1_SETS, MT4C1_PRACTICE_QIDS, MT4C1_FLASHCARDS, MT4C1_DECKS, MT4C1_SPEED_SETS, MT4C1_SPEED, MT4C1_QIDS,
      ['Quadratics speed quiz', 'Kuiz pantas kuadratik'], ['Spot quadratics, max or min, roots, axis and intercept', 'Kenal pasti kuadratik, maks atau min, punca, paksi dan pintasan']),
  }),
  ch('mf4-2', 4, 2, 'Number Bases', 'Asas Nombor', 82, 'done', {
    skill: 'f4.base', tp: 5,
    overview: L('Place value and digit value in bases 2 to 9, converting between bases, and adding and subtracting in a base.', 'Nilai tempat dan nilai digit dalam asas 2 hingga 9, penukaran antara asas, serta penambahan dan penolakan dalam suatu asas.'),
    sps: [sp('2.1', 'Number Bases', 'Asas Nombor', 'f4.base')],
    ...practice(MT4C2_SETS, MT4C2_PRACTICE_QIDS, MT4C2_FLASHCARDS, MT4C2_DECKS, MT4C2_SPEED_SETS, MT4C2_SPEED, MT4C2_QIDS,
      ['Number bases speed quiz', 'Kuiz pantas asas nombor'], ['To and from base ten, valid digits, base 2 ↔ base 8', 'Ke dan dari asas sepuluh, digit sah, asas 2 ↔ asas 8']),
  }),
  ch('mf4-3', 4, 3, 'Logical Reasoning', 'Penaakulan Logik', 68, 'done', {
    skill: 'f4.logic', tp: 4,
    overview: L('Statements, negation, compound statements, implications and their converse, inverse and contrapositive; deductive and inductive arguments.', 'Pernyataan, penafian, pernyataan majmuk, implikasi serta akas, songsangan dan kontrapositif; hujah deduktif dan induktif.'),
    sps: [sp('3.1', 'Statements', 'Pernyataan', 'f4.logic'), sp('3.2', 'Arguments', 'Hujah', 'f4.logic')],
    ...practice(MT4C3_SETS, MT4C3_PRACTICE_QIDS, MT4C3_FLASHCARDS, MT4C3_DECKS, MT4C3_SPEED_SETS, MT4C3_SPEED, MT4C3_QIDS,
      ['Logic speed quiz', 'Kuiz pantas logik'], ['Statements, truth values, related implications and argument forms', 'Pernyataan, nilai kebenaran, implikasi berkaitan dan bentuk hujah']),
  }),
  ch('mf4-4', 4, 4, 'Operations on Sets', 'Operasi Set', 75, 'done', {
    skill: 'f4.sets', tp: 4,
    overview: L('Intersection, union and complement of sets, combined operations, shading regions in Venn diagrams and counting problems.', 'Persilangan, kesatuan dan pelengkap set, operasi gabungan, melorek rantau dalam gambar rajah Venn dan masalah membilang.'),
    sps: [sp('4.1', 'Intersection of Sets', 'Persilangan Set', 'f4.sets'), sp('4.2', 'Union of Sets', 'Kesatuan Set', 'f4.sets'), sp('4.3', 'Combined Operations on Sets', 'Gabungan Operasi Set', 'f4.sets')],
    ...practice(MT4C4_SETS, MT4C4_PRACTICE_QIDS, MT4C4_FLASHCARDS, MT4C4_DECKS, MT4C4_SPEED_SETS, MT4C4_SPEED, MT4C4_QIDS,
      ['Sets speed quiz', 'Kuiz pantas set'], ['Intersections, unions, complements and regions', 'Persilangan, kesatuan, pelengkap dan rantau']),
  }),
  ch('mf4-5', 4, 5, 'Network in Graph Theory', 'Rangkaian dalam Teori Graf', 72, 'done', {
    skill: 'f4.network', tp: 4,
    overview: L('Vertices, edges and degree; simple, directed and weighted graphs; trees and subgraphs; shortest routes and minimum spanning trees.', 'Bucu, tepi dan darjah; graf mudah, terarah dan berpemberat; pokok dan subgraf; laluan terpendek dan pokok rentang minimum.'),
    sps: [sp('5.1', 'Network', 'Rangkaian', 'f4.network')],
    ...practice(MT4C5_SETS, MT4C5_PRACTICE_QIDS, MT4C5_FLASHCARDS, MT4C5_DECKS, MT4C5_SPEED_SETS, MT4C5_SPEED, MT4C5_QIDS,
      ['Networks speed quiz', 'Kuiz pantas rangkaian'], ['Degrees, trees, kinds of graph and shortest routes', 'Darjah, pokok, jenis graf dan laluan terpendek']),
  }),
  ch('mf4-6', 4, 6, 'Linear Inequalities in Two Variables', 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', 66, 'done', {
    skill: 'f4.ineq', tp: 4,
    overview: L('Writing linear inequalities from situations, dashed and solid boundaries, shading regions, and systems of linear inequalities.', 'Menulis ketaksamaan linear daripada situasi, sempadan putus-putus dan padu, melorek rantau, dan sistem ketaksamaan linear.'),
    sps: [sp('6.1', 'Linear Inequalities in Two Variables', 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', 'f4.ineq'), sp('6.2', 'Systems of Linear Inequalities', 'Sistem Ketaksamaan Linear', 'f4.ineq')],
    ...practice(MT4C6_SETS, MT4C6_PRACTICE_QIDS, MT4C6_FLASHCARDS, MT4C6_DECKS, MT4C6_SPEED_SETS, MT4C6_SPEED, MT4C6_QIDS,
      ['Inequalities speed quiz', 'Kuiz pantas ketaksamaan'], ['Signs, test points, line styles and rearranging', 'Simbol, titik ujian, jenis garis dan susun semula']),
  }),
  ch('mf4-7', 4, 7, 'Graphs of Motion', 'Graf Gerakan', 66, 'done', {
    skill: 'f4.graph', tp: 4,
    overview: L('Distance-time and speed-time graphs: speed and acceleration as gradients, distance as the area under a speed-time graph, and average speed.', 'Graf jarak-masa dan graf laju-masa: laju dan pecutan sebagai kecerunan, jarak sebagai luas di bawah graf laju-masa, dan laju purata.'),
    sps: [sp('7.1', 'Distance-Time Graphs', 'Graf Jarak-Masa', 'f4.graph'), sp('7.2', 'Speed-Time Graphs', 'Graf Laju-Masa', 'f4.graph')],
    ...practice(MT4C7_SETS, MT4C7_PRACTICE_QIDS, MT4C7_FLASHCARDS, MT4C7_DECKS, MT4C7_SPEED_SETS, MT4C7_SPEED, MT4C7_QIDS,
      ['Motion speed quiz', 'Kuiz pantas gerakan'], ['Units, speed, rate of change of speed and reading graphs', 'Unit, laju, kadar perubahan laju dan membaca graf']),
  }),
  ch('mf4-8', 4, 8, 'Measures of Dispersion for Ungrouped Data', 'Sukatan Serakan Data Tak Terkumpul', 70, 'done', {
    skill: 'f4.disp', tp: 4,
    overview: L('Dot plots and stem-and-leaf plots, range and interquartile range, variance and standard deviation, box plots, outliers and the effect of changing data.', 'Plot titik dan plot batang-dan-daun, julat dan julat antara kuartil, varians dan sisihan piawai, plot kotak, pencilan dan kesan perubahan data.'),
    sps: [sp('8.1', 'Dispersion', 'Serakan', 'f4.disp'), sp('8.2', 'Measures of Dispersion', 'Sukatan Serakan', 'f4.disp')],
    ...practice(MT4C8_SETS, MT4C8_PRACTICE_QIDS, MT4C8_FLASHCARDS, MT4C8_DECKS, MT4C8_SPEED_SETS, MT4C8_SPEED, MT4C8_QIDS,
      ['Dispersion speed quiz', 'Kuiz pantas serakan'], ['Range, interquartile range, variance and changing data', 'Julat, julat antara kuartil, varians dan perubahan data']),
  }),
  ch('mf4-9', 4, 9, 'Probability of Combined Events', 'Kebarangkalian Peristiwa Bergabung', 64, 'done', {
    skill: 'f4.prob', tp: 4,
    overview: L('Sample spaces of combined events, dependent and independent events, tree diagrams, mutually exclusive events and solving probability problems.', 'Ruang sampel peristiwa bergabung, peristiwa bersandar dan tak bersandar, gambar rajah pokok, peristiwa saling eksklusif dan penyelesaian masalah kebarangkalian.'),
    sps: [sp('9.1', 'Combined Events', 'Peristiwa Bergabung', 'f4.prob'), sp('9.2', 'Dependent and Independent Events', 'Peristiwa Bersandar dan Peristiwa Tak Bersandar', 'f4.prob'), sp('9.3', 'Mutually Exclusive and Non-Mutually Exclusive Events', 'Peristiwa Saling Eksklusif dan Peristiwa Tidak Saling Eksklusif', 'f4.prob'), sp('9.4', 'Application of Probability of Combined Events', 'Aplikasi Kebarangkalian Peristiwa Bergabung', 'f4.prob')],
    ...practice(MT4C9_SETS, MT4C9_PRACTICE_QIDS, MT4C9_FLASHCARDS, MT4C9_DECKS, MT4C9_SPEED_SETS, MT4C9_SPEED, MT4C9_QIDS,
      ['Probability speed quiz', 'Kuiz pantas kebarangkalian'], ['Outcomes, and, or, and dependent events', 'Kesudahan, dan, atau, serta peristiwa bersandar']),
  }),
  ch('mf4-10', 4, 10, 'Consumer Mathematics: Financial Management', 'Matematik Pengguna: Pengurusan Kewangan', 74, 'done', {
    skill: 'f4.fin', tp: 4,
    overview: L('The financial management process, SMART goals, active and passive income, fixed and variable expenses, personal budgets, cash flow and checking whether a plan is achievable.', 'Proses pengurusan kewangan, matlamat SMART, pendapatan aktif dan pasif, perbelanjaan tetap dan tidak tetap, bajet peribadi, aliran tunai dan menilai kebolehlaksanaan pelan.'),
    sps: [sp('10.1', 'Financial Planning and Management', 'Perancangan dan Pengurusan Kewangan', 'f4.fin')],
    ...practice(MT4C10_SETS, MT4C10_PRACTICE_QIDS, MT4C10_FLASHCARDS, MT4C10_DECKS, MT4C10_SPEED_SETS, MT4C10_SPEED, MT4C10_QIDS,
      ['Money speed quiz', 'Kuiz pantas kewangan'], ['Fixed or variable, active or passive, cash flow and saving targets', 'Tetap atau tidak tetap, aktif atau pasif, aliran tunai dan sasaran simpanan']),
  }),

  /* ===================== TINGKATAN 5 ===================== */
  ch('mf5-1', 5, 1, 'Variation', 'Ubahan', 61, 'done', { skill: 'f5.var', tp: 4 }),
  ch('mf5-2', 5, 2, 'Matrices', 'Matriks', 55, 'gap', { skill: 'f5.mat', tp: 3 }),
  ch('mf5-3', 5, 3, 'Consumer Mathematics: Insurance', 'Matematik Pengguna: Insurans', 70, 'done', { tp: 4 }),
  ch('mf5-4', 5, 4, 'Consumer Mathematics: Taxation', 'Matematik Pengguna: Percukaian', 68, 'done', { tp: 4 }),
  ch('mf5-5', 5, 5, 'Congruency, Enlargement and Combined Transformations', 'Kekongruenan, Pembesaran dan Gabungan Transformasi', 0, 'next'),
  ch('mf5-6', 5, 6, 'Ratios and Graphs of Trigonometric Functions', 'Nisbah dan Graf Fungsi Trigonometri', 0, 'upcoming'),
  ch('mf5-7', 5, 7, 'Measures of Dispersion for Grouped Data', 'Sukatan Serakan Data Terkumpul', 0, 'upcoming'),
  ch('mf5-8', 5, 8, 'Mathematical Modeling', 'Pemodelan Matematik', 0, 'upcoming'),
]

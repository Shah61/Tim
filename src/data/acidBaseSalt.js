import { L } from './dsl.js'
import { BAB6_QUESTIONS } from './bab6Questions.js'
import { BAB6_PRACTICE } from './bab6Practice.js'
import { BAB6_PRACTICE_EXTRA } from './bab6PracticeExtra.js'

// Extra subtopic-practice questions (6.1 – 6.8, top-up for 6.9 – 6.11) live in their own file; merge them in.
Object.assign(BAB6_QUESTIONS, BAB6_PRACTICE, BAB6_PRACTICE_EXTRA)

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 6: ASID, BES DAN GARAM
   Thorough Textbook Content (6.1 – 6.11):
   - Objective MCQs: Set 1 + subtopic practice (bab6Questions.js, bab6Practice.js) (in bab6Questions.js)
   - Quick flash cards (one idea per card) + Salt Speed Quiz tables
   - Concise Salts Properties Notes Deck
   ================================================================ */

export const BAB6_MIS = {
  saltsolubility: {
    name: L('Salt solubility exceptions (PAH for Cl⁻, PBC for SO₄²⁻, ANaK for CO₃²⁻)', 'Kekecualian keterlarutan garam (PAH bagi Cl⁻, PBC bagi SO₄²⁻, ANaK bagi CO₃²⁻)'),
    root: 'km.f4.c6',
  },
  saltprep: {
    name: L('Choosing between titration, excess solid + acid, and precipitation', 'Memilih antara pentitratan, pepejal berlebihan + asid, dan pemendakan'),
    root: 'km.f4.c6',
  },
  heatcolour: {
    name: L('Metal oxide colours (ZnO vs PbO vs CuO) & nitrate/carbonate heating', 'Warna baki oksida logam (ZnO vs PbO vs CuO) & pemanasan garam'),
    root: 'km.f4.c6',
  },
  iontest: {
    name: L('Qualitative analysis reagents for cations (NaOH, NH₃, KI, Nessler) & anions', 'Ujian pengesahan kation (NaOH, NH₃, KI, Nessler) & anion'),
    root: 'km.f4.c6',
  },
  waterion: {
    name: L('Role of water in ionising acids/alkalis to form free H⁺ or OH⁻ ions', 'Peranan air mengionkan asid/alkali membentuk ion H⁺ atau OH⁻ bebas'),
    root: 'km.f4.c6',
  },
}

const QID_LIST = Object.keys(BAB6_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB6_QIDS = QID_LIST

/* Two separate pools — a question is in ONE of them, never both:
   - Objective sets: whole-chapter, SPM-paper style (mostly with diagrams). Add Set 2, Set 3 … here.
   - Subtopic practice: drills for one subtopic at a time (6.1 – 6.11). */
const SET1 = ['b6_1', 'b6_18', 'b6_4', 'b6_5', 'b6_17', 'b6_6', 'b6_7', 'b6_8', 'b6_11', 'b6_22', 'b6_12', 'b6_13', 'b6_14', 'b6_15']
export const BAB6_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: SET1 },
]
const IN_SETS = new Set(BAB6_SETS.flatMap((s) => s.qids))
export const BAB6_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

export { BAB6_QUESTIONS }

// The questions are authored with the right answer first; spread it evenly across A–D
// so students can't learn "it's always A". Option ids are kept, so tutor flows still match.
for (const [key, q] of Object.entries(BAB6_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

/* ================================================================
   QUICK FLASHCARD QUIZ DECKS — BAB 6 (Especially Salts Properties!)
   ================================================================ */
export const BAB6_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'props', label: L('Salt properties', 'Sifat garam') },
  { id: 'solubility', label: L('Solubility & prep', 'Keterlarutan & penyediaan') },
  { id: 'heat', label: L('Heat & colours', 'Haba & warna') },
  { id: 'ions', label: L('Ion tests', 'Ujian ion') },
  { id: 'acids', label: L('Gases & acids', 'Gas & asid') },
]

/* One idea per card: one chemical, one test, one rule. Short answers a student can read in a glance.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu]. */
const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

export const BAB6_FLASHCARDS = [
  /* ---------- Salt properties (6.8) ---------- */
  f('p1', 'props', ['6.8 Salts', '6.8 Garam'],
    ['What is a salt?', 'Apakah garam?'],
    ['An ionic compound formed when the H⁺ ion of an acid is replaced by a metal ion or NH₄⁺', 'Sebatian ion yang terbentuk apabila ion H⁺ asid digantikan oleh ion logam atau NH₄⁺'],
    ['HCl becomes NaCl when H⁺ is replaced by Na⁺.', 'HCl menjadi NaCl apabila H⁺ digantikan oleh Na⁺.']),
  f('p2', 'props', ['6.8 Crystals', '6.8 Hablur'],
    ['What shape do salt crystals have?', 'Apakah bentuk hablur garam?'],
    ['A fixed geometric shape with flat faces, straight edges and sharp angles', 'Bentuk geometri tetap dengan permukaan rata, sisi lurus dan bucu tajam'],
    ['Cooling slowly gives bigger crystals.', 'Penyejukan perlahan menghasilkan hablur lebih besar.']),
  f('p3', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is copper(II) carbonate, CuCO₃?', 'Apakah warna kuprum(II) karbonat, CuCO₃?'],
    ['Green', 'Hijau'],
    ['Heat it and it turns into black CuO.', 'Apabila dipanaskan ia menjadi CuO hitam.']),
  f('p4', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is copper(II) sulphate solution, CuSO₄(aq)?', 'Apakah warna larutan kuprum(II) sulfat, CuSO₄(ak)?'],
    ['Blue', 'Biru'],
    ['All Cu²⁺ solutions are blue.', 'Semua larutan Cu²⁺ berwarna biru.']),
  f('p5', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is copper(II) oxide, CuO?', 'Apakah warna kuprum(II) oksida, CuO?'],
    ['Black', 'Hitam'],
    ['Black when hot, black when cold.', 'Hitam ketika panas dan sejuk.']),
  f('p6', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is an iron(II), Fe²⁺, solution?', 'Apakah warna larutan ferum(II), Fe²⁺?'],
    ['Pale green', 'Hijau pucat'],
    ['Left in air, Fe²⁺ slowly oxidises to brown Fe³⁺.', 'Jika dibiarkan, Fe²⁺ teroksida perlahan-lahan kepada Fe³⁺ perang.']),
  f('p7', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is an iron(III), Fe³⁺, solution?', 'Apakah warna larutan ferum(III), Fe³⁺?'],
    ['Yellowish-brown', 'Perang kekuningan'],
    null),
  f('p8', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is lead(II) iodide, PbI₂?', 'Apakah warna plumbum(II) iodida, PbI₂?'],
    ['Yellow', 'Kuning'],
    ['A yellow precipitate in SPM is almost always PbI₂.', 'Mendakan kuning dalam SPM hampir selalu PbI₂.']),
  f('p9', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is silver chloride, AgCl?', 'Apakah warna argentum klorida, AgCl?'],
    ['White', 'Putih'],
    null),
  f('p10', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is lead(II) chloride, PbCl₂?', 'Apakah warna plumbum(II) klorida, PbCl₂?'],
    ['White', 'Putih'],
    null),
  f('p11', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is barium sulphate, BaSO₄?', 'Apakah warna barium sulfat, BaSO₄?'],
    ['White', 'Putih'],
    null),
  f('p12', 'props', ['6.8 Colours', '6.8 Warna'],
    ['What colour is a zinc sulphate, ZnSO₄, solution?', 'Apakah warna larutan zink sulfat, ZnSO₄?'],
    ['Colourless', 'Tidak berwarna'],
    ['Only transition-metal ions like Cu²⁺, Fe²⁺ and Fe³⁺ give colour.', 'Hanya ion logam peralihan seperti Cu²⁺, Fe²⁺ dan Fe³⁺ memberi warna.']),
  f('p13', 'props', ['6.8 Uses', '6.8 Kegunaan'],
    ['What is calcium sulphate, CaSO₄, used for in medicine?', 'Apakah kegunaan kalsium sulfat, CaSO₄, dalam perubatan?'],
    ['Plaster of Paris for casts on broken bones', 'Plaster of Paris untuk simen tulang patah'],
    null),
  f('p14', 'props', ['6.8 Uses', '6.8 Kegunaan'],
    ['What is iron(II) sulphate, FeSO₄, used for in medicine?', 'Apakah kegunaan ferum(II) sulfat, FeSO₄, dalam perubatan?'],
    ['Iron pills for anaemia', 'Pil zat besi untuk anemia'],
    null),
  f('p15', 'props', ['6.8 Uses', '6.8 Kegunaan'],
    ['What is barium sulphate, BaSO₄, used for in medicine?', 'Apakah kegunaan barium sulfat, BaSO₄, dalam perubatan?'],
    ['Barium meal for X-rays of the stomach', 'Hidangan barium untuk sinar-X perut'],
    ['It is safe to swallow only because it is insoluble.', 'Ia selamat ditelan hanya kerana ia tak larut.']),
  f('p16', 'props', ['6.8 Uses', '6.8 Kegunaan'],
    ['What is magnesium sulphate, MgSO₄, used for in medicine?', 'Apakah kegunaan magnesium sulfat, MgSO₄, dalam perubatan?'],
    ['Epsom salt, a laxative', 'Garam Epsom, sejenis julap'],
    null),

  /* ---------- Solubility & preparation (6.9) ---------- */
  f('s1', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is lead(II) nitrate, Pb(NO₃)₂, soluble in water?', 'Adakah plumbum(II) nitrat, Pb(NO₃)₂, larut dalam air?'],
    ['Soluble', 'Larut'],
    ['Every nitrate salt is soluble.', 'Semua garam nitrat larut.']),
  f('s2', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is potassium sulphate, K₂SO₄, soluble in water?', 'Adakah kalium sulfat, K₂SO₄, larut dalam air?'],
    ['Soluble', 'Larut'],
    ['Every Na⁺, K⁺ and NH₄⁺ salt is soluble.', 'Semua garam Na⁺, K⁺ dan NH₄⁺ larut.']),
  f('s3', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is silver chloride, AgCl, soluble in water?', 'Adakah argentum klorida, AgCl, larut dalam air?'],
    ['Insoluble', 'Tak larut'],
    ['Insoluble chlorides: PbCl₂, AgCl and Hg₂Cl₂ (remember "PAH").', 'Klorida tak larut: PbCl₂, AgCl dan Hg₂Cl₂ (ingat "PAH").']),
  f('s4', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is lead(II) chloride, PbCl₂, soluble in water?', 'Adakah plumbum(II) klorida, PbCl₂, larut dalam air?'],
    ['Insoluble in cold water\nSoluble in hot water', 'Tak larut dalam air sejuk\nLarut dalam air panas'],
    ['PbI₂ behaves the same way.', 'PbI₂ juga berkelakuan sama.']),
  f('s5', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is copper(II) chloride, CuCl₂, soluble in water?', 'Adakah kuprum(II) klorida, CuCl₂, larut dalam air?'],
    ['Soluble', 'Larut'],
    ['Most chlorides dissolve. Only PbCl₂, AgCl and Hg₂Cl₂ do not.', 'Kebanyakan klorida larut. Hanya PbCl₂, AgCl dan Hg₂Cl₂ tidak.']),
  f('s6', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is barium sulphate, BaSO₄, soluble in water?', 'Adakah barium sulfat, BaSO₄, larut dalam air?'],
    ['Insoluble', 'Tak larut'],
    ['Insoluble sulphates: PbSO₄, BaSO₄ and CaSO₄ ("Pakcik Bakar Cendol").', 'Sulfat tak larut: PbSO₄, BaSO₄ dan CaSO₄ ("Pakcik Bakar Cendol").']),
  f('s7', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is copper(II) sulphate, CuSO₄, soluble in water?', 'Adakah kuprum(II) sulfat, CuSO₄, larut dalam air?'],
    ['Soluble', 'Larut'],
    null),
  f('s8', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is calcium carbonate, CaCO₃, soluble in water?', 'Adakah kalsium karbonat, CaCO₃, larut dalam air?'],
    ['Insoluble', 'Tak larut'],
    ['Only Na₂CO₃, K₂CO₃ and (NH₄)₂CO₃ dissolve.', 'Hanya Na₂CO₃, K₂CO₃ dan (NH₄)₂CO₃ larut.']),
  f('s9', 'solubility', ['6.9 Solubility', '6.9 Keterlarutan'],
    ['Is sodium carbonate, Na₂CO₃, soluble in water?', 'Adakah natrium karbonat, Na₂CO₃, larut dalam air?'],
    ['Soluble', 'Larut'],
    null),
  f('s10', 'solubility', ['6.9 Preparation', '6.9 Penyediaan'],
    ['How do you prepare an insoluble salt such as lead(II) sulphate, PbSO₄?', 'Bagaimanakah menyediakan garam tak larut seperti plumbum(II) sulfat, PbSO₄?'],
    ['Precipitation: mix two solutions, then filter, rinse and dry', 'Pemendakan: campurkan dua larutan, kemudian turas, bilas dan keringkan'],
    ['For PbSO₄: Pb(NO₃)₂(aq) + Na₂SO₄(aq).', 'Untuk PbSO₄: Pb(NO₃)₂(ak) + Na₂SO₄(ak).']),
  f('s11', 'solubility', ['6.9 Preparation', '6.9 Penyediaan'],
    ['How do you prepare sodium chloride, NaCl?', 'Bagaimanakah menyediakan natrium klorida, NaCl?'],
    ['Titration: acid + alkali', 'Pentitratan: asid + alkali'],
    ['Use titration for Na⁺, K⁺ and NH₄⁺ salts.', 'Gunakan pentitratan untuk garam Na⁺, K⁺ dan NH₄⁺.']),
  f('s12', 'solubility', ['6.9 Preparation', '6.9 Penyediaan'],
    ['How do you prepare copper(II) sulphate, CuSO₄?', 'Bagaimanakah menyediakan kuprum(II) sulfat, CuSO₄?'],
    ['Add excess CuO to warm dilute H₂SO₄, then filter', 'Tambah CuO berlebihan ke dalam H₂SO₄ cair yang suam, kemudian turas'],
    ['Copper metal does not react with dilute acid.', 'Logam kuprum tidak bertindak balas dengan asid cair.']),
  f('s13', 'solubility', ['6.9 Preparation', '6.9 Penyediaan'],
    ['Why is the metal oxide added in excess?', 'Mengapakah oksida logam ditambah secara berlebihan?'],
    ['So that all the acid reacts', 'Supaya semua asid bertindak balas'],
    ['The leftover solid is removed by filtering.', 'Baki pepejal disingkirkan dengan penurasan.']),
  f('s14', 'solubility', ['6.9 Crystals', '6.9 Hablur'],
    ['The salt solution has been heated until saturated. What next?', 'Larutan garam telah dipanaskan hingga tepu. Apakah langkah seterusnya?'],
    ['Cool it\nFilter the crystals\nRinse with a little cold distilled water\nDry between filter papers', 'Sejukkan\nTuras hablur\nBilas dengan sedikit air suling sejuk\nKeringkan di antara kertas turas'],
    ['Never heat to dryness.', 'Jangan panaskan hingga kering.']),
  f('s15', 'solubility', ['6.9 Ionic equations', '6.9 Persamaan ion'],
    ['Ionic equation for making silver chloride, AgCl?', 'Persamaan ion untuk menghasilkan argentum klorida, AgCl?'],
    ['Ag⁺ + Cl⁻ → AgCl', 'Ag⁺ + Cl⁻ → AgCl'],
    ['Na⁺ and NO₃⁻ are spectator ions.', 'Na⁺ dan NO₃⁻ ialah ion pemerhati.']),
  f('s16', 'solubility', ['6.9 Ionic equations', '6.9 Persamaan ion'],
    ['Ionic equation for making lead(II) iodide, PbI₂?', 'Persamaan ion untuk menghasilkan plumbum(II) iodida, PbI₂?'],
    ['Pb²⁺ + 2I⁻ → PbI₂', 'Pb²⁺ + 2I⁻ → PbI₂'],
    ['Pb²⁺ is +2, so it needs two I⁻ ions.', 'Pb²⁺ bercas +2, jadi ia memerlukan dua ion I⁻.']),

  /* ---------- Heat & colours (6.10) ---------- */
  f('h1', 'heat', ['6.10 Oxides', '6.10 Oksida'],
    ['Zinc oxide, ZnO: what colour is it?', 'Zink oksida, ZnO: apakah warnanya?'],
    ['Hot: yellow\nCold: white', 'Panas: kuning\nSejuk: putih'],
    null),
  f('h2', 'heat', ['6.10 Oxides', '6.10 Oksida'],
    ['Lead(II) oxide, PbO: what colour is it?', 'Plumbum(II) oksida, PbO: apakah warnanya?'],
    ['Hot: brown\nCold: yellow', 'Panas: perang\nSejuk: kuning'],
    null),
  f('h3', 'heat', ['6.10 Oxides', '6.10 Oksida'],
    ['Magnesium oxide, MgO: what colour is it?', 'Magnesium oksida, MgO: apakah warnanya?'],
    ['White, both hot and cold', 'Putih, ketika panas dan sejuk'],
    ['CaO is the same.', 'CaO juga sama.']),
  f('h4', 'heat', ['6.10 Carbonates', '6.10 Karbonat'],
    ['Which gas is given off when calcium carbonate, CaCO₃, is heated?', 'Gas apakah terbebas apabila kalsium karbonat, CaCO₃, dipanaskan?'],
    ['Carbon dioxide, CO₂', 'Karbon dioksida, CO₂'],
    ['CaCO₃ → CaO + CO₂', 'CaCO₃ → CaO + CO₂']),
  f('h5', 'heat', ['6.10 Carbonates', '6.10 Karbonat'],
    ['Does sodium carbonate, Na₂CO₃, decompose when heated?', 'Adakah natrium karbonat, Na₂CO₃, terurai apabila dipanaskan?'],
    ['No', 'Tidak'],
    ['K₂CO₃ does not decompose either.', 'K₂CO₃ juga tidak terurai.']),
  f('h6', 'heat', ['6.10 Carbonates', '6.10 Karbonat'],
    ['Copper(II) carbonate, CuCO₃, is heated. What colour change do you see?', 'Kuprum(II) karbonat, CuCO₃, dipanaskan. Apakah perubahan warnanya?'],
    ['Green → black', 'Hijau → hitam'],
    ['The black solid is CuO.', 'Pepejal hitam itu ialah CuO.']),
  f('h7', 'heat', ['6.10 Nitrates', '6.10 Nitrat'],
    ['Which gases come off when copper(II) nitrate, Cu(NO₃)₂, is heated?', 'Gas apakah terbebas apabila kuprum(II) nitrat, Cu(NO₃)₂, dipanaskan?'],
    ['Brown nitrogen dioxide, NO₂, and oxygen, O₂', 'Nitrogen dioksida, NO₂, yang perang dan oksigen, O₂'],
    ['2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂', '2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂']),
  f('h8', 'heat', ['6.10 Nitrates', '6.10 Nitrat'],
    ['Which gas comes off when potassium nitrate, KNO₃, is heated?', 'Gas apakah terbebas apabila kalium nitrat, KNO₃, dipanaskan?'],
    ['Oxygen, O₂, only', 'Oksigen, O₂, sahaja'],
    ['NaNO₃ is the same. No brown gas.', 'NaNO₃ juga sama. Tiada gas perang.']),
  f('h9', 'heat', ['6.10 Nitrates', '6.10 Nitrat'],
    ['Lead(II) nitrate, Pb(NO₃)₂, is heated. What is left behind?', 'Plumbum(II) nitrat, Pb(NO₃)₂, dipanaskan. Apakah baki yang tinggal?'],
    ['Lead(II) oxide, PbO', 'Plumbum(II) oksida, PbO'],
    ['Brown when hot, yellow when cold.', 'Perang ketika panas, kuning ketika sejuk.']),
  f('h10', 'heat', ['6.10 Ammonium salts', '6.10 Garam ammonium'],
    ['Ammonium chloride, NH₄Cl, is heated. What happens?', 'Ammonium klorida, NH₄Cl, dipanaskan. Apakah yang berlaku?'],
    ['It breaks into NH₃ and HCl gases, which join again as a white solid at the cool part', 'Ia terurai kepada gas NH₃ dan HCl, yang bergabung semula sebagai pepejal putih di bahagian sejuk'],
    null),
  f('h11', 'heat', ['6.10 Ammonium salts', '6.10 Garam ammonium'],
    ['Ammonium nitrate, NH₄NO₃, is heated. What forms?', 'Ammonium nitrat, NH₄NO₃, dipanaskan. Apakah yang terhasil?'],
    ['Dinitrogen monoxide, N₂O, and water', 'Dinitrogen monoksida, N₂O, dan air'],
    ['No metal oxide and no brown gas.', 'Tiada oksida logam dan tiada gas perang.']),

  /* ---------- Ion tests (6.11) ---------- */
  f('i1', 'ions', ['6.11 Anions', '6.11 Anion'],
    ['How do you test for the chloride ion, Cl⁻?', 'Bagaimanakah menguji ion klorida, Cl⁻?'],
    ['Add dilute HNO₃, then AgNO₃(aq)\nWhite precipitate forms', 'Tambah HNO₃ cair, kemudian AgNO₃(ak)\nMendakan putih terbentuk'],
    ['The white precipitate is AgCl.', 'Mendakan putih itu ialah AgCl.']),
  f('i2', 'ions', ['6.11 Anions', '6.11 Anion'],
    ['How do you test for the sulphate ion, SO₄²⁻?', 'Bagaimanakah menguji ion sulfat, SO₄²⁻?'],
    ['Add dilute HCl, then BaCl₂(aq)\nWhite precipitate forms', 'Tambah HCl cair, kemudian BaCl₂(ak)\nMendakan putih terbentuk'],
    ['The white precipitate is BaSO₄.', 'Mendakan putih itu ialah BaSO₄.']),
  f('i3', 'ions', ['6.11 Anions', '6.11 Anion'],
    ['How do you test for the nitrate ion, NO₃⁻?', 'Bagaimanakah menguji ion nitrat, NO₃⁻?'],
    ['Brown ring test: dilute H₂SO₄ + FeSO₄(aq), then pour concentrated H₂SO₄ slowly down the side', 'Ujian cincin perang: H₂SO₄ cair + FeSO₄(ak), kemudian tuang H₂SO₄ pekat perlahan-lahan di tepi tabung'],
    ['A brown ring forms where the two layers meet.', 'Cincin perang terbentuk di antara dua lapisan.']),
  f('i4', 'ions', ['6.11 Anions', '6.11 Anion'],
    ['How do you test for the carbonate ion, CO₃²⁻?', 'Bagaimanakah menguji ion karbonat, CO₃²⁻?'],
    ['Add dilute acid\nThe gas turns limewater chalky', 'Tambah asid cair\nGas itu mengeruhkan air kapur'],
    ['Do this test first. Carbonate can spoil the Cl⁻ and SO₄²⁻ tests.', 'Buat ujian ini dahulu. Karbonat boleh mengganggu ujian Cl⁻ dan SO₄²⁻.']),
  f('i5', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Zn²⁺: what happens with excess NaOH(aq) and excess NH₃(aq)?', 'Zn²⁺: apakah berlaku dengan NaOH(ak) dan NH₃(ak) berlebihan?'],
    ['White precipitate that dissolves in both', 'Mendakan putih yang larut dalam kedua-duanya'],
    ['Zn²⁺ is the only cation that does this.', 'Hanya Zn²⁺ berkelakuan begini.']),
  f('i6', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Al³⁺: what happens with NaOH(aq) until excess?', 'Al³⁺: apakah berlaku dengan NaOH(ak) hingga berlebihan?'],
    ['White precipitate that dissolves in excess', 'Mendakan putih yang larut dalam berlebihan'],
    ['With NH₃(aq), the white precipitate stays.', 'Dengan NH₃(ak), mendakan putih itu kekal.']),
  f('i7', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Pb²⁺: what happens when KI(aq) is added?', 'Pb²⁺: apakah berlaku apabila KI(ak) ditambah?'],
    ['Yellow precipitate', 'Mendakan kuning'],
    ['This is how you tell Pb²⁺ apart from Al³⁺.', 'Inilah cara membezakan Pb²⁺ daripada Al³⁺.']),
  f('i8', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Mg²⁺: what happens with NH₃(aq) until excess?', 'Mg²⁺: apakah berlaku dengan NH₃(ak) hingga berlebihan?'],
    ['White precipitate that does not dissolve', 'Mendakan putih yang tidak larut'],
    null),
  f('i9', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Ca²⁺: what happens with NH₃(aq)?', 'Ca²⁺: apakah berlaku dengan NH₃(ak)?'],
    ['No precipitate', 'Tiada mendakan'],
    ['This is how you tell Ca²⁺ apart from Mg²⁺.', 'Inilah cara membezakan Ca²⁺ daripada Mg²⁺.']),
  f('i10', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Cu²⁺: what happens with NaOH(aq) until excess?', 'Cu²⁺: apakah berlaku dengan NaOH(ak) hingga berlebihan?'],
    ['Blue precipitate that does not dissolve', 'Mendakan biru yang tidak larut'],
    null),
  f('i11', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Cu²⁺: what happens with NH₃(aq) until excess?', 'Cu²⁺: apakah berlaku dengan NH₃(ak) hingga berlebihan?'],
    ['Blue precipitate that dissolves into a dark blue solution', 'Mendakan biru yang larut menjadi larutan biru tua'],
    null),
  f('i12', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Fe²⁺: what happens with NaOH(aq)?', 'Fe²⁺: apakah berlaku dengan NaOH(ak)?'],
    ['Dirty green precipitate', 'Mendakan hijau kotor'],
    ['It does not dissolve in excess.', 'Ia tidak larut dalam berlebihan.']),
  f('i13', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Fe³⁺: what happens with NaOH(aq)?', 'Fe³⁺: apakah berlaku dengan NaOH(ak)?'],
    ['Reddish-brown precipitate', 'Mendakan perang kemerahan'],
    ['It does not dissolve in excess.', 'Ia tidak larut dalam berlebihan.']),
  f('i14', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Fe³⁺: what happens with KSCN(aq)?', 'Fe³⁺: apakah berlaku dengan KSCN(ak)?'],
    ['Blood-red solution', 'Larutan merah darah'],
    null),
  f('i15', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['Fe²⁺: what happens with potassium hexacyanoferrate(III), K₃[Fe(CN)₆]?', 'Fe²⁺: apakah berlaku dengan kalium heksasianoferat(III), K₃[Fe(CN)₆]?'],
    ['Dark blue precipitate', 'Mendakan biru tua'],
    null),
  f('i16', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['NH₄⁺: what happens with Nessler reagent?', 'NH₄⁺: apakah berlaku dengan reagen Nessler?'],
    ['Brown precipitate', 'Mendakan perang'],
    null),
  f('i17', 'ions', ['6.11 Cations', '6.11 Kation'],
    ['NH₄⁺ is warmed with NaOH(aq). What do you observe?', 'NH₄⁺ dipanaskan dengan NaOH(ak). Apakah pemerhatiannya?'],
    ['A pungent gas turns moist red litmus blue', 'Gas berbau sengit menukar litmus merah lembap kepada biru'],
    ['The gas is ammonia, NH₃.', 'Gas itu ialah ammonia, NH₃.']),

  /* ---------- Gases & acids (6.1 – 6.7, gas tests) ---------- */
  f('a1', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for oxygen, O₂?', 'Bagaimanakah menguji oksigen, O₂?'],
    ['It relights a glowing splinter', 'Ia menyalakan semula kayu uji berbara'],
    ['Glowing for O₂, lighted for H₂.', 'Berbara untuk O₂, menyala untuk H₂.']),
  f('a2', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for hydrogen, H₂?', 'Bagaimanakah menguji hidrogen, H₂?'],
    ['"Pop" sound with a lighted splinter', 'Bunyi "pop" dengan kayu uji menyala'],
    null),
  f('a3', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for carbon dioxide, CO₂?', 'Bagaimanakah menguji karbon dioksida, CO₂?'],
    ['It turns limewater chalky', 'Ia mengeruhkan air kapur'],
    null),
  f('a4', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for ammonia, NH₃?', 'Bagaimanakah menguji ammonia, NH₃?'],
    ['It turns moist red litmus blue', 'Ia menukar litmus merah lembap kepada biru'],
    ['NH₃ is the only common alkaline gas.', 'NH₃ satu-satunya gas beralkali yang biasa.']),
  f('a5', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for chlorine, Cl₂?', 'Bagaimanakah menguji klorin, Cl₂?'],
    ['Moist blue litmus turns red, then white (bleached)', 'Litmus biru lembap menjadi merah, kemudian putih (dilunturkan)'],
    null),
  f('a6', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for sulphur dioxide, SO₂?', 'Bagaimanakah menguji sulfur dioksida, SO₂?'],
    ['Purple acidified KMnO₄ turns colourless', 'KMnO₄ berasid ungu menjadi tidak berwarna'],
    null),
  f('a7', 'acids', ['Gas tests', 'Ujian gas'],
    ['How do you test for hydrogen chloride, HCl, gas?', 'Bagaimanakah menguji gas hidrogen klorida, HCl?'],
    ['White fumes with ammonia gas', 'Wasap putih dengan gas ammonia'],
    ['The white fumes are NH₄Cl.', 'Wasap putih itu ialah NH₄Cl.']),
  f('a8', 'acids', ['6.3 Strength', '6.3 Kekuatan'],
    ['What does a strong acid mean?', 'Apakah maksud asid kuat?'],
    ['It ionises completely in water', 'Ia mengion dengan lengkap dalam air'],
    ['Strong is about ionisation, not concentration.', 'Kuat merujuk kepada pengionan, bukan kepekatan.']),
  f('a9', 'acids', ['6.5 Concentration', '6.5 Kepekatan'],
    ['What does a concentrated acid mean?', 'Apakah maksud asid pekat?'],
    ['A lot of acid dissolved in each dm³', 'Banyak asid terlarut dalam setiap dm³'],
    ['10 mol dm⁻³ CH₃COOH is concentrated but still weak.', 'CH₃COOH 10 mol dm⁻³ pekat tetapi tetap lemah.']),
  f('a10', 'acids', ['6.1 Basicity', '6.1 Kebesan'],
    ['Is sulphuric acid, H₂SO₄, monoprotic, diprotic or triprotic?', 'Adakah asid sulfurik, H₂SO₄, monobes, dwibes atau tribes?'],
    ['Diprotic', 'Dwibes'],
    ['One molecule gives two H⁺ ions.', 'Satu molekul menghasilkan dua ion H⁺.']),
  f('a11', 'acids', ['6.1 Basicity', '6.1 Kebesan'],
    ['Is ethanoic acid, CH₃COOH, monoprotic, diprotic or triprotic?', 'Adakah asid etanoik, CH₃COOH, monobes, dwibes atau tribes?'],
    ['Monoprotic', 'Monobes'],
    ['It has 4 H atoms, but only one ionises.', 'Ia ada 4 atom H, tetapi hanya satu mengion.']),
  f('a12', 'acids', ['6.1 Basicity', '6.1 Kebesan'],
    ['Is phosphoric acid, H₃PO₄, monoprotic, diprotic or triprotic?', 'Adakah asid fosforik, H₃PO₄, monobes, dwibes atau tribes?'],
    ['Triprotic', 'Tribes'],
    null),
  f('a13', 'acids', ['6.1 Role of water', '6.1 Peranan air'],
    ['Why does glacial ethanoic acid not change dry blue litmus?', 'Mengapakah asid etanoik glasial tidak menukar litmus biru kering?'],
    ['No water, so no H⁺ ions', 'Tiada air, jadi tiada ion H⁺'],
    null),
  f('a14', 'acids', ['6.7 Indicators', '6.7 Penunjuk'],
    ['Phenolphthalein: what colour is it?', 'Fenolftalein: apakah warnanya?'],
    ['In acid: colourless\nIn alkali: pink', 'Dalam asid: tidak berwarna\nDalam alkali: merah jambu'],
    null),
  f('a15', 'acids', ['6.7 Indicators', '6.7 Penunjuk'],
    ['Methyl orange: what colour is it?', 'Metil jingga: apakah warnanya?'],
    ['In acid: red\nIn alkali: yellow', 'Dalam asid: merah\nDalam alkali: kuning'],
    ['Orange at the end point.', 'Jingga pada takat akhir.']),
  f('a16', 'acids', ['6.4 Acid reactions', '6.4 Tindak balas asid'],
    ['Acid + metal carbonate gives…?', 'Asid + karbonat logam menghasilkan…?'],
    ['Salt + water + carbon dioxide', 'Garam + air + karbon dioksida'],
    null),
  f('a17', 'acids', ['6.4 Acid reactions', '6.4 Tindak balas asid'],
    ['Acid + reactive metal gives…?', 'Asid + logam reaktif menghasilkan…?'],
    ['Salt + hydrogen', 'Garam + hidrogen'],
    ['Cu, Ag and Au do not react with dilute acid.', 'Cu, Ag dan Au tidak bertindak balas dengan asid cair.']),
  f('a18', 'acids', ['6.4 Acid reactions', '6.4 Tindak balas asid'],
    ['Acid + base gives…?', 'Asid + bes menghasilkan…?'],
    ['Salt + water', 'Garam + air'],
    null),
  f('a19', 'acids', ['6.2 Formula', '6.2 Rumus'],
    ['Formula for pH?', 'Rumus untuk pH?'],
    ['pH = −log[H⁺]', 'pH = −log[H⁺]'],
    null),
  f('a20', 'acids', ['6.6 Formula', '6.6 Rumus'],
    ['Formula for dilution?', 'Rumus untuk pencairan?'],
    ['M₁V₁ = M₂V₂', 'M₁V₁ = M₂V₂'],
    null),
  f('a21', 'acids', ['6.5 Formula', '6.5 Rumus'],
    ['Formula for moles in a solution (V in cm³)?', 'Rumus untuk bilangan mol dalam larutan (V dalam cm³)?'],
    ['n = MV ÷ 1000', 'n = MV ÷ 1000'],
    null),
]

/* ================================================================
   CONCISE NOTES LESSON — BAB 6 SALTS MASTERCLASS
   ================================================================ */
export const BAB6_SALTS_LESSON = {
  title: L('Acid, Base & Salt Masterclass', 'Nota Padat Asid, Bes & Garam'),
  minutes: 4,
  cards: [
    {
      kind: 'hook',
      title: L('1. Water & Acid Strength (6.1–6.3)', '1. Peranan Air & Kekuatan Asid (6.1–6.3)'),
      body: L(
        'Acids & alkalis **must have water** to ionise into free `H⁺` or `OH⁻` ions. **Strong** = 100% ionised (`HCl`, `H₂SO₄`, `NaOH`); **Weak** = partially ionised (`CH₃COOH`, `NH₃`).',
        'Asid & alkali **wajib ada air** untuk mengion kepada `H⁺` atau `OH⁻` bebas. **Kuat** = mengion 100% (`HCl`, `H₂SO₄`, `NaOH`); **Lemah** = mengion separa (`CH₃COOH`, `NH₃`).',
      ),
    },
    {
      kind: 'idea',
      title: L('2. Salt Solubility Cheat-Code (6.9)', '2. Kod Pantas Keterlarutan Garam (6.9)'),
      steps: [
        [L('NO₃⁻ & Na⁺ / K⁺ / NH₄⁺ (ANaK)', 'NO₃⁻ & Na⁺ / K⁺ / NH₄⁺ (ANaK)'), L('100% Soluble — zero exceptions', '100% Larut — tiada kekecualian')],
        [L('Cl⁻ (Chloride)', 'Cl⁻ (Klorida)'), L('All soluble EXCEPT PbCl₂, AgCl, Hg₂Cl₂ (PAH)', 'Semua larut KECUALI PbCl₂, AgCl, Hg₂Cl₂ (PAH)')],
        [L('SO₄²⁻ (Sulphate)', 'SO₄²⁻ (Sulfat)'), L('All soluble EXCEPT PbSO₄, BaSO₄, CaSO₄ (PBC)', 'Semua larut KECUALI PbSO₄, BaSO₄, CaSO₄ (PBC)')],
        [L('CO₃²⁻ (Carbonate)', 'CO₃²⁻ (Karbonat)'), L('All INSOLUBLE except Na⁺, K⁺, NH₄⁺', 'Semua TAK LARUT kecuali Na⁺, K⁺, NH₄⁺')],
      ],
    },
    {
      kind: 'example',
      title: L('3. Choosing Salt Preparation (6.9)', '3. Memilih Kaedah Penyediaan Garam (6.9)'),
      steps: [
        [L('Insoluble salt (PbSO₄, AgCl, PbI₂)', 'Garam tak terlarutkan (PbSO₄, AgCl, PbI₂)'), L('Precipitation (mix 2 aqueous solutions)', 'Pemendakan (campur 2 larutan akueus)')],
        [L('Soluble Na⁺ / K⁺ / NH₄⁺ salt', 'Garam terlarutkan Na⁺ / K⁺ / NH₄⁺'), L('Titration (Acid + Alkali + indicator)', 'Pentitratan (Asid + Alkali + penunjuk)')],
        [L('Other soluble salt (CuSO₄, Zn(NO₃)₂)', 'Garam terlarutkan lain (CuSO₄, Zn(NO₃)₂)'), L('Acid + Excess Metal / Oxide / Carbonate', 'Asid + Logam / Oksida / Karbonat berlebihan')],
      ],
    },
    {
      kind: 'trap',
      title: L('4. Oxide Colours & Ion Traps (6.10–6.11)', '4. Warna Oksida & Ujian Ion (6.10–6.11)'),
      body: L(
        '• **ZnO**: Yellow (hot) → White (cold)\n• **PbO**: Brown (hot) → Yellow (cold) · **CuO**: Black\n• **Zn²⁺**: White ppt soluble in **both** excess `NaOH` & `NH₃`\n• **Pb²⁺ vs Al³⁺**: Add `KI(aq)` → **Pb²⁺ gives bright yellow PbI₂**!',
        '• **ZnO**: Kuning (panas) → Putih (sejuk)\n• **PbO**: Perang (panas) → Kuning (sejuk) · **CuO**: Hitam\n• **Zn²⁺**: Mendakan putih larut dalam **kedua-dua** `NaOH` & `NH₃` berlebihan\n• **Pb²⁺ vs Al³⁺**: Tambah `KI(ak)` → **Pb²⁺ beri mendakan kuning PbI₂**!',
      ),
    },
    {
      kind: 'check',
      title: L('Quick check', 'Semakan pantas'),
      q: {
        prompt: L('Residue is BROWN when hot and YELLOW when cold. Which oxide is it?', 'Baki pemanasan PERANG ketika panas dan KUNING ketika sejuk. Oksida apakah itu?'),
        options: [{ text: 'PbO', correct: true }, { text: 'ZnO' }, { text: 'CuO' }],
      },
    },
  ],
}

/* ================================================================
   SALT SPEED QUIZ — rapid-fire one-tap questions on salt properties.
   Built from small fact tables so every item is consistent with the
   rules in the flash cards and notes.
   ================================================================ */

export const BAB6_SPEED_SETS = [
  { id: 'mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'sol', label: L('Soluble or not?', 'Larut atau tidak?'), sub: L('Solubility rules', 'Peraturan keterlarutan') },
  { id: 'colour', label: L('Name the colour', 'Teka warna'), sub: L('Salts, oxides, precipitates', 'Garam, oksida, mendakan') },
  { id: 'heat', label: L('Heat it', 'Panaskan'), sub: L('What gas comes off?', 'Gas apa terbebas?') },
  { id: 'ion', label: L('Ion tests', 'Ujian ion'), sub: L('NaOH(aq) & NH₃(aq)', 'NaOH(ak) & NH₃(ak)') },
]

/* --- solubility table: [formula, en, ms, soluble, reason key] --- */
const SOL_WHY = {
  no3: L('All nitrates are soluble.', 'Semua nitrat larut.'),
  anak: L('All Na⁺, K⁺ and NH₄⁺ salts are soluble.', 'Semua garam Na⁺, K⁺ dan NH₄⁺ larut.'),
  cl: L('Chlorides are soluble except PbCl₂, AgCl, Hg₂Cl₂ (PAH).', 'Klorida larut kecuali PbCl₂, AgCl, Hg₂Cl₂ (PAH).'),
  so4: L('Sulphates are soluble except PbSO₄, BaSO₄, CaSO₄ (PBC).', 'Sulfat larut kecuali PbSO₄, BaSO₄, CaSO₄ (PBC).'),
  co3: L('Carbonates are insoluble except Na₂CO₃, K₂CO₃, (NH₄)₂CO₃.', 'Karbonat tak larut kecuali Na₂CO₃, K₂CO₃, (NH₄)₂CO₃.'),
  i: L('PbI₂ is an insoluble yellow salt (like PbCl₂ it dissolves in hot water).', 'PbI₂ ialah garam kuning tak larut (seperti PbCl₂ ia larut dalam air panas).'),
}
const SOL = [
  ['Pb(NO₃)₂', 'Lead(II) nitrate', 'Plumbum(II) nitrat', true, 'no3'],
  ['AgNO₃', 'Silver nitrate', 'Argentum nitrat', true, 'no3'],
  ['Ba(NO₃)₂', 'Barium nitrate', 'Barium nitrat', true, 'no3'],
  ['Na₂CO₃', 'Sodium carbonate', 'Natrium karbonat', true, 'anak'],
  ['(NH₄)₂CO₃', 'Ammonium carbonate', 'Ammonium karbonat', true, 'anak'],
  ['K₂SO₄', 'Potassium sulphate', 'Kalium sulfat', true, 'anak'],
  ['ZnCl₂', 'Zinc chloride', 'Zink klorida', true, 'cl'],
  ['BaCl₂', 'Barium chloride', 'Barium klorida', true, 'cl'],
  ['CuCl₂', 'Copper(II) chloride', 'Kuprum(II) klorida', true, 'cl'],
  ['PbCl₂', 'Lead(II) chloride', 'Plumbum(II) klorida', false, 'cl'],
  ['AgCl', 'Silver chloride', 'Argentum klorida', false, 'cl'],
  ['CuSO₄', 'Copper(II) sulphate', 'Kuprum(II) sulfat', true, 'so4'],
  ['MgSO₄', 'Magnesium sulphate', 'Magnesium sulfat', true, 'so4'],
  ['ZnSO₄', 'Zinc sulphate', 'Zink sulfat', true, 'so4'],
  ['BaSO₄', 'Barium sulphate', 'Barium sulfat', false, 'so4'],
  ['PbSO₄', 'Lead(II) sulphate', 'Plumbum(II) sulfat', false, 'so4'],
  ['CaSO₄', 'Calcium sulphate', 'Kalsium sulfat', false, 'so4'],
  ['CaCO₃', 'Calcium carbonate', 'Kalsium karbonat', false, 'co3'],
  ['CuCO₃', 'Copper(II) carbonate', 'Kuprum(II) karbonat', false, 'co3'],
  ['ZnCO₃', 'Zinc carbonate', 'Zink karbonat', false, 'co3'],
  ['MgCO₃', 'Magnesium carbonate', 'Magnesium karbonat', false, 'co3'],
  ['PbCO₃', 'Lead(II) carbonate', 'Plumbum(II) karbonat', false, 'co3'],
  ['PbI₂', 'Lead(II) iodide', 'Plumbum(II) iodida', false, 'i'],
]
const SOL_CHOICES = [L('Soluble', 'Larut'), L('Insoluble', 'Tak larut')]

/* --- colour table: [substance en, substance ms, colour key, why en, why ms] --- */
const COL = {
  white: L('White', 'Putih'),
  blue: L('Blue', 'Biru'),
  green: L('Green', 'Hijau'),
  palegreen: L('Pale green', 'Hijau pucat'),
  yellow: L('Yellow', 'Kuning'),
  black: L('Black', 'Hitam'),
  brown: L('Brown', 'Perang'),
  redbrown: L('Reddish-brown', 'Perang kemerahan'),
  dirtygreen: L('Dirty green', 'Hijau kotor'),
  darkblue: L('Dark blue', 'Biru tua'),
}
const COLOURS = [
  ['CuSO₄·5H₂O crystals', 'Hablur CuSO₄·5H₂O', 'blue', 'Hydrated Cu²⁺ salts are blue.', 'Garam Cu²⁺ terhidrat berwarna biru.'],
  ['Copper(II) carbonate, CuCO₃', 'Kuprum(II) karbonat, CuCO₃', 'green', 'CuCO₃ is the classic green solid.', 'CuCO₃ ialah pepejal hijau.'],
  ['Copper(II) oxide, CuO', 'Kuprum(II) oksida, CuO', 'black', 'CuO is black — the residue from heating CuCO₃ or Cu(NO₃)₂.', 'CuO hitam — baki pemanasan CuCO₃ atau Cu(NO₃)₂.'],
  ['FeSO₄ solution (Fe²⁺)', 'Larutan FeSO₄ (Fe²⁺)', 'palegreen', 'Fe²⁺ ions are pale green.', 'Ion Fe²⁺ berwarna hijau pucat.'],
  ['FeCl₃ solution (Fe³⁺)', 'Larutan FeCl₃ (Fe³⁺)', 'brown', 'Fe³⁺ ions are yellowish-brown.', 'Ion Fe³⁺ berwarna perang kekuningan.'],
  ['Lead(II) iodide precipitate, PbI₂', 'Mendakan plumbum(II) iodida, PbI₂', 'yellow', 'PbI₂ is the bright yellow precipitate.', 'PbI₂ ialah mendakan kuning terang.'],
  ['Silver chloride precipitate, AgCl', 'Mendakan argentum klorida, AgCl', 'white', 'AgCl is a white precipitate.', 'AgCl ialah mendakan putih.'],
  ['Barium sulphate precipitate, BaSO₄', 'Mendakan barium sulfat, BaSO₄', 'white', 'BaSO₄ is a white precipitate.', 'BaSO₄ ialah mendakan putih.'],
  ['Zinc oxide when HOT', 'Zink oksida ketika PANAS', 'yellow', 'ZnO: yellow hot, white cold.', 'ZnO: kuning panas, putih sejuk.'],
  ['Zinc oxide when COLD', 'Zink oksida ketika SEJUK', 'white', 'ZnO: yellow hot, white cold.', 'ZnO: kuning panas, putih sejuk.'],
  ['Lead(II) oxide when HOT', 'Plumbum(II) oksida ketika PANAS', 'brown', 'PbO: brown hot, yellow cold.', 'PbO: perang panas, kuning sejuk.'],
  ['Lead(II) oxide when COLD', 'Plumbum(II) oksida ketika SEJUK', 'yellow', 'PbO: brown hot, yellow cold.', 'PbO: perang panas, kuning sejuk.'],
  ['Iron(III) oxide, Fe₂O₃', 'Ferum(III) oksida, Fe₂O₃', 'redbrown', 'Fe₂O₃ is reddish-brown (like rust).', 'Fe₂O₃ perang kemerahan (seperti karat).'],
  ['Fe²⁺ + NaOH(aq) precipitate', 'Mendakan Fe²⁺ + NaOH(ak)', 'dirtygreen', 'Fe(OH)₂ is a dirty green precipitate.', 'Fe(OH)₂ ialah mendakan hijau kotor.'],
  ['Fe³⁺ + NaOH(aq) precipitate', 'Mendakan Fe³⁺ + NaOH(ak)', 'redbrown', 'Fe(OH)₃ is a reddish-brown precipitate.', 'Fe(OH)₃ ialah mendakan perang kemerahan.'],
  ['Cu²⁺ + NaOH(aq) precipitate', 'Mendakan Cu²⁺ + NaOH(ak)', 'blue', 'Cu(OH)₂ is a blue precipitate.', 'Cu(OH)₂ ialah mendakan biru.'],
  ['Cu²⁺ + excess NH₃(aq)', 'Cu²⁺ + NH₃(ak) berlebihan', 'darkblue', 'The blue ppt dissolves into a dark blue solution.', 'Mendakan biru larut menjadi larutan biru tua.'],
  ['Magnesium oxide, MgO', 'Magnesium oksida, MgO', 'white', 'MgO is white, hot or cold.', 'MgO putih, panas atau sejuk.'],
]
// Distractors are picked from colours that look plausible next to the answer.
const COLOUR_POOL = ['white', 'yellow', 'brown', 'blue', 'green', 'black', 'redbrown', 'palegreen', 'dirtygreen', 'darkblue']

/* --- heating table: [formula, en, ms, outcome key, equation] --- */
const HEAT_CHOICES = {
  co2: L('CO₂ only', 'CO₂ sahaja'),
  no2o2: L('Brown NO₂ + O₂', 'NO₂ perang + O₂'),
  o2: L('O₂ only', 'O₂ sahaja'),
  none: L('Does not decompose', 'Tidak terurai'),
}
const HEAT = [
  ['CaCO₃', 'Calcium carbonate', 'Kalsium karbonat', 'co2', 'CaCO₃ → CaO + CO₂'],
  ['ZnCO₃', 'Zinc carbonate', 'Zink karbonat', 'co2', 'ZnCO₃ → ZnO + CO₂'],
  ['CuCO₃', 'Copper(II) carbonate', 'Kuprum(II) karbonat', 'co2', 'CuCO₃ → CuO + CO₂'],
  ['PbCO₃', 'Lead(II) carbonate', 'Plumbum(II) karbonat', 'co2', 'PbCO₃ → PbO + CO₂'],
  ['Na₂CO₃', 'Sodium carbonate', 'Natrium karbonat', 'none', 'Na₂CO₃ and K₂CO₃ are stable to heat.'],
  ['K₂CO₃', 'Potassium carbonate', 'Kalium karbonat', 'none', 'Na₂CO₃ and K₂CO₃ are stable to heat.'],
  ['Pb(NO₃)₂', 'Lead(II) nitrate', 'Plumbum(II) nitrat', 'no2o2', '2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂'],
  ['Cu(NO₃)₂', 'Copper(II) nitrate', 'Kuprum(II) nitrat', 'no2o2', '2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂'],
  ['Zn(NO₃)₂', 'Zinc nitrate', 'Zink nitrat', 'no2o2', '2Zn(NO₃)₂ → 2ZnO + 4NO₂ + O₂'],
  ['Mg(NO₃)₂', 'Magnesium nitrate', 'Magnesium nitrat', 'no2o2', '2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂'],
  ['KNO₃', 'Potassium nitrate', 'Kalium nitrat', 'o2', '2KNO₃ → 2KNO₂ + O₂'],
  ['NaNO₃', 'Sodium nitrate', 'Natrium nitrat', 'o2', '2NaNO₃ → 2NaNO₂ + O₂'],
]

/* --- cation tests: [ion, en, ms, NaOH result, NH₃ result] --- */
const ION_CHOICES = {
  none: L('No precipitate', 'Tiada mendakan'),
  wsol: L('White ppt, dissolves in excess', 'Mendakan putih, larut dalam berlebihan'),
  wins: L('White ppt, insoluble in excess', 'Mendakan putih, tak larut dalam berlebihan'),
  col: L('Coloured ppt, insoluble in excess', 'Mendakan berwarna, tak larut dalam berlebihan'),
}
const IONS = [
  ['NH₄⁺', 'none', 'none'],
  ['Ca²⁺', 'wins', 'none'],
  ['Mg²⁺', 'wins', 'wins'],
  ['Al³⁺', 'wsol', 'wins'],
  ['Zn²⁺', 'wsol', 'wsol'],
  ['Pb²⁺', 'wsol', 'wins'],
  ['Fe²⁺', 'col', 'col'],
  ['Fe³⁺', 'col', 'col'],
  ['Cu²⁺', 'col', null], // Cu²⁺ + excess NH₃ dissolves (dark blue) — asked in the colour set instead
]
const ION_NOTE = {
  'NH₄⁺': L('NH₄⁺ gives no ppt — warm it with NaOH to release NH₃.', 'NH₄⁺ tiada mendakan — panaskan dengan NaOH untuk membebaskan NH₃.'),
  'Ca²⁺': L('Ca²⁺: white ppt with NaOH, NO ppt with NH₃.', 'Ca²⁺: mendakan putih dengan NaOH, TIADA mendakan dengan NH₃.'),
  'Mg²⁺': L('Mg²⁺: white ppt with both, insoluble in excess.', 'Mg²⁺: mendakan putih dengan kedua-duanya, tak larut dalam berlebihan.'),
  'Al³⁺': L('Al³⁺: dissolves in excess NaOH only.', 'Al³⁺: larut dalam NaOH berlebihan sahaja.'),
  'Zn²⁺': L('Zn²⁺: the only one that dissolves in BOTH excess NaOH and NH₃.', 'Zn²⁺: satu-satunya yang larut dalam KEDUA-DUA NaOH dan NH₃ berlebihan.'),
  'Pb²⁺': L('Pb²⁺: like Al³⁺ — confirm with KI(aq) (yellow PbI₂).', 'Pb²⁺: seperti Al³⁺ — sahkan dengan KI(ak) (PbI₂ kuning).'),
  'Fe²⁺': L('Fe²⁺: dirty green ppt, insoluble in excess.', 'Fe²⁺: mendakan hijau kotor, tak larut dalam berlebihan.'),
  'Fe³⁺': L('Fe³⁺: reddish-brown ppt, insoluble in excess.', 'Fe³⁺: mendakan perang kemerahan, tak larut dalam berlebihan.'),
  'Cu²⁺': L('Cu²⁺: blue ppt, insoluble in excess NaOH.', 'Cu²⁺: mendakan biru, tak larut dalam NaOH berlebihan.'),
}

const keyed = (obj) => Object.entries(obj).map(([key, label]) => ({ key, label }))

export const BAB6_SPEED = [
  ...SOL.map(([f, en, ms, ok, why]) => ({
    id: 'sol_' + f,
    set: 'sol',
    prompt: L(`${en}, ${f}`, `${ms}, ${f}`),
    ask: L('Soluble in water?', 'Larut dalam air?'),
    choices: SOL_CHOICES.map((label, i) => ({ key: i === 0 ? 'y' : 'n', label })),
    answer: ok ? 'y' : 'n',
    why: SOL_WHY[why],
    fixed: true,
  })),
  ...COLOURS.map(([en, ms, c, wen, wms], i) => {
    const others = COLOUR_POOL.filter((k) => k !== c)
    const pick = [0, 3, 6].map((o) => others[(i + o) % others.length])
    return {
      id: 'col_' + i,
      set: 'colour',
      prompt: L(en, ms),
      ask: L('What colour?', 'Apakah warnanya?'),
      choices: [c, ...pick].map((k) => ({ key: k, label: COL[k] })),
      answer: c,
      why: L(wen, wms),
    }
  }),
  ...HEAT.map(([f, en, ms, out, eq]) => ({
    id: 'heat_' + f,
    set: 'heat',
    prompt: L(`${en}, ${f}, is heated strongly`, `${ms}, ${f}, dipanaskan dengan kuat`),
    ask: L('What gas is given off?', 'Gas apakah terbebas?'),
    choices: keyed(HEAT_CHOICES),
    answer: out,
    why: L(eq, eq),
    fixed: true,
  })),
  ...IONS.flatMap(([ion, naoh, nh3]) => [
    {
      id: 'ion_naoh_' + ion,
      set: 'ion',
      prompt: L(`NaOH(aq) added until excess to ${ion}(aq)`, `NaOH(ak) ditambah hingga berlebihan kepada ${ion}(ak)`),
      ask: L('What do you see?', 'Apakah pemerhatian?'),
      choices: keyed(ION_CHOICES),
      answer: naoh,
      why: ION_NOTE[ion],
      fixed: true,
    },
    ...(nh3 ? [{
      id: 'ion_nh3_' + ion,
      set: 'ion',
      prompt: L(`NH₃(aq) added until excess to ${ion}(aq)`, `NH₃(ak) ditambah hingga berlebihan kepada ${ion}(ak)`),
      ask: L('What do you see?', 'Apakah pemerhatian?'),
      choices: keyed(ION_CHOICES),
      answer: nh3,
      why: ION_NOTE[ion],
      fixed: true,
    }] : []),
  ]),
]

import { L, ai, probe, opt, choices, diag, rootmap, node, steps, twin, resolve, compare } from '../dsl.js'
import { KIMIA_CHAPTERS } from '../kimiaSyllabus.js'
import { BAB3_QUESTIONS } from '../moleConcept.js'
import { BAB4_QUESTIONS } from '../periodicTable.js'
import { BAB5_QUESTIONS } from '../chemicalBond.js'
import { BAB2_QUESTIONS } from '../matterAtom.js'
import { BAB7_QUESTIONS } from '../rateOfReaction.js'
import { BAB6_MIS, BAB6_QUESTIONS, BAB6_SALTS_LESSON } from '../acidBaseSalt.js'
import { BAB9_QUESTIONS } from '../redoxEquilibrium.js'
import { BAB10_QUESTIONS } from '../carbonCompounds.js'
import { BAB11_QUESTIONS } from '../thermochemistry.js'

/* ================================================================
   PACK: KSSM Kimia (Tingkatan 4 & Tingkatan 5 · SPM Chemistry)
   Complete 13-Chapter / 66-Subtopic Malaysian KSSM Kimia Experience
   ================================================================ */

const mis = {
  moleratio: {
    name: L('Skipping mole ratio from the balanced chemical equation', 'Mengabaikan nisbah mol daripada persamaan kimia seimbang'),
    root: 'km.f4.c3',
  },
  redoxcell: {
    name: L('Mixing up anode/cathode polarity between voltaic & electrolytic cells', 'Keliru kutub anod/katod antara sel kimia & sel elektrolisis'),
    root: 'km.f5.c1',
  },
  thermosign: {
    name: L('Reversing the ± sign of ΔH for exothermic vs endothermic reactions', 'Terbalik tanda ± ΔH bagi tindak balas eksotermik vs endotermik'),
    root: 'km.f5.c3',
  },
  acidstrength: {
    name: L('Confusing acid strength (degree of ionisation) with molar concentration', 'Keliru kekuatan asid (darjah pengionan) dengan kepekatan molar'),
    root: 'km.f4.c6',
  },
  ioncharge: {
    name: L('Swapping or dropping ion charges when writing chemical formulae', 'Tersilap cas ion semasa menulis formula kimia'),
    root: 'km.f4.c5',
  },
  ...BAB6_MIS,
}

const skills = {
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
  /* --- Form 4 · Bab 1 --- */
  k_f4_1: {
    id: 'k_f4_1', subj: 'km', skill: 'km.f4.c1', sp: 'T4 · SK 1.3', tag: 'refresh',
    topic: L('F4 Ch 1 · Introduction to Chemistry', 'T4 Bab 1 · Pengenalan kepada Kimia'),
    prompt: L('Concentrated nitric acid releases pungent, toxic brown fumes. Where must it be handled in the laboratory?', 'Asid nitrik pekat membebaskan wasap perang yang tajam dan beracun. Di manakah ia mesti dikendalikan di dalam makmal?'),
    options: [
      { id: 'a', text: L('Inside a fume chamber', 'Di dalam kebuk wasap'), correct: true },
      { id: 'b', text: L('On an open bench near a window', 'Di atas meja makmal berhampiran tingkap') },
      { id: 'c', text: L('Under a safety shower', 'Di bawah pancuran keselamatan') },
      { id: 'd', text: L('Inside a desiccator', 'Di dalam balang pengering') },
    ],
    hints: [L('Toxic or irritating gases/vapours need active exhaust extraction.', 'Gas atau wasap beracun memerlukan sistem penyedutan udara khas.')],
    why: L('A fume chamber draws toxic/pungent vapours (like NO₂, Cl₂, Br₂, concentrated HCl/HNO₃) away from students.', 'Kebuk wasap menyedut wasap beracun atau merengsa (seperti NO₂, Cl₂, Br₂, asid pekat) keluar supaya tidak dihidu.'),
    steps: [[L('Toxic / volatile vapour identified', 'Bahan membebaskan wasap beracun / meruap')], [L('Handle inside fume chamber ✓', 'Kendalikan di dalam kebuk wasap ✓')]],
    twin: {
      prompt: L('Bromine liquid is volatile and toxic. Where should experiments using bromine vapour be carried out?', 'Cecair bromin mudah meruap dan beracun. Di manakah eksperimen menggunakan wap bromin patut dijalankan?'),
      options: [{ text: L('Fume chamber', 'Kebuk wasap'), correct: true }, { text: L('Open laboratory bench', 'Meja makmal terbuka') }, { text: L('Eye wash station', 'Stesen pencuci mata') }],
    },
  },

  /* --- Form 4 · Bab 2 --- */
  k_f4_2: {
    id: 'k_f4_2', subj: 'km', skill: 'km.f4.c2', sp: 'T4 · SK 2.3', tag: 'refresh',
    topic: L('F4 Ch 2 · Matter & Atomic Structure', 'T4 Bab 2 · Jirim dan Struktur Atom'),
    prompt: L('Atom X has proton number 17 and nucleon number 37. What is its electron arrangement and number of neutrons?', 'Atom X mempunyai nombor proton 17 dan nombor nukleon 37. Apakah susunan elektron dan bilangan neutronnya?'),
    options: [
      { id: 'a', text: L('2.8.7  ·  20 neutrons', '2.8.7  ·  20 neutron'), correct: true },
      { id: 'b', text: L('2.8.7  ·  17 neutrons', '2.8.7  ·  17 neutron') },
      { id: 'c', text: L('2.8.8.2  ·  20 neutrons', '2.8.8.2  ·  20 neutron') },
      { id: 'd', text: L('2.8.7  ·  37 neutrons', '2.8.7  ·  37 neutron') },
    ],
    hints: [L('Neutral atom: electrons = protons = 17. Neutrons = A − Z.', 'Atom neutral: elektron = proton = 17. Neutron = A − Z.')],
    why: L('17 electrons fill shells as 2.8.7; neutrons = 37 − 17 = 20.', '17 elektron mengisi petala sebagai 2.8.7; bilangan neutron = 37 − 17 = 20.'),
    steps: [['Z = 17 → 17 e⁻ → 2.8.7'], ['n = A − Z = 37 − 17 = 20']],
    twin: {
      prompt: L('Sodium-23 has proton number 11. How many neutrons and valence electrons does it have?', 'Natrium-23 mempunyai nombor proton 11. Berapakah bilangan neutron dan elektron valensnya?'),
      options: [{ text: L('12 neutrons · 1 valence e⁻', '12 neutron · 1 e⁻ valens'), correct: true }, { text: L('11 neutrons · 1 valence e⁻', '11 neutron · 1 e⁻ valens') }, { text: L('12 neutrons · 3 valence e⁻', '12 neutron · 3 e⁻ valens') }],
    },
  },

  /* --- Form 4 · Bab 3 (Featured diagnostic flow: Mole ratio) --- */
  k_mole_1: {
    id: 'k_mole_1', subj: 'km', skill: 'km.f4.c3', sp: 'T4 · SK 3.4', tag: 'repair', key: true,
    topic: L('F4 Ch 3 · Mole Concept & Equations', 'T4 Bab 3 · Konsep Mol & Persamaan Kimia'),
    prompt: L('0.20 mol of magnesium reacts completely with excess hydrochloric acid. What volume of H₂ gas is produced at room conditions? (Molar volume = 24 dm³ mol⁻¹)', '0.20 mol magnesium bertindak balas lengkap dengan asid hidroklorik berlebihan. Berapakah isi padu gas H₂ yang terhasil pada keadaan bilik? (Isi padu molar = 24 dm³ mol⁻¹)'),
    math: 'Mg + 2HCl → MgCl₂ + H₂',
    options: [
      { id: 'a', text: '4.8 dm³', correct: true },
      { id: 'b', text: '9.6 dm³', mis: 'moleratio' },
      { id: 'c', text: '2.4 dm³', mis: 'moleratio' },
      { id: 'd', text: '0.20 dm³', mis: 'moleratio' },
    ],
    hints: [
      L('Check the stoichiometric coefficients of Mg and H₂ in the balanced equation.', 'Semak pekali stoikiometri bagi Mg dan H₂ dalam persamaan seimbang.'),
      L('1 mol Mg produces 1 mol H₂ (the "2" in front of HCl does not double H₂!).', '1 mol Mg menghasilkan 1 mol H₂ (nombor "2" di depan HCl tidak menggandakan H₂!).'),
    ],
    why: L('Mole ratio Mg : H₂ = 1 : 1, so n(H₂) = 0.20 mol. Volume = 0.20 × 24 = 4.8 dm³.', 'Nisbah mol Mg : H₂ = 1 : 1, jadi n(H₂) = 0.20 mol. Isi padu = 0.20 × 24 = 4.8 dm³.'),
    steps: [
      ['n(Mg) = 0.20 mol'],
      ['Mg : H₂ = 1 : 1 → n(H₂) = 0.20 mol', L('From balanced equation', 'Daripada persamaan seimbang')],
      ['V(H₂) = 0.20 × 24 = 4.8 dm³'],
    ],
    twin: {
      prompt: L('0.10 mol of CaCO₃ reacts with excess HCl: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Volume of CO₂ at room conditions (24 dm³ mol⁻¹)?', '0.10 mol CaCO₃ bertindak balas dengan HCl berlebihan: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Isi padu CO₂ pada keadaan bilik (24 dm³ mol⁻¹)?'),
      options: [{ text: '2.4 dm³', correct: true }, { text: '4.8 dm³' }, { text: '1.2 dm³' }],
    },
    check: {
      prompt: L('In 2Al + 6HCl → 2AlCl₃ + 3H₂, 2 mol of Al gives how many moles of H₂?', 'Dalam 2Al + 6HCl → 2AlCl₃ + 3H₂, 2 mol Al menghasilkan berapa mol H₂?'),
      options: [{ text: '3 mol', correct: true }, { text: '2 mol' }],
    },
    flow: 'mole',
  },
  k_mole_2: {
    id: 'k_mole_2', subj: 'km', skill: 'km.f4.c3', sp: 'T4 · SK 3.4', tag: 'advance',
    topic: L('F4 Ch 3 · Stoichiometry', 'T4 Bab 3 · Stoikiometri'),
    prompt: L('How many moles of HCl are needed to completely neutralise 0.15 mol of Ba(OH)₂?', 'Berapakah bilangan mol HCl yang diperlukan untuk meneutralkan 0.15 mol Ba(OH)₂ dengan lengkap?'),
    math: 'Ba(OH)₂ + 2HCl → BaCl₂ + 2H₂O',
    options: [
      { id: 'a', text: '0.30 mol', correct: true },
      { id: 'b', text: '0.15 mol', mis: 'moleratio' },
      { id: 'c', text: '0.075 mol', mis: 'moleratio' },
      { id: 'd', text: '0.45 mol', mis: 'moleratio' },
    ],
    hints: [L('Mole ratio Ba(OH)₂ : HCl is 1 : 2.', 'Nisbah mol Ba(OH)₂ : HCl ialah 1 : 2.')],
    why: L('1 mol Ba(OH)₂ reacts with 2 mol HCl, so 0.15 × 2 = 0.30 mol HCl.', '1 mol Ba(OH)₂ bertindak balas dengan 2 mol HCl, jadi 0.15 × 2 = 0.30 mol HCl.'),
    steps: [['Ba(OH)₂ : HCl = 1 : 2'], ['n(HCl) = 2 × 0.15 = 0.30 mol']],
    twin: {
      prompt: L('How many moles of NaOH react with 0.25 mol of H₂SO₄ in H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O?', 'Berapa mol NaOH bertindak balas dengan 0.25 mol H₂SO₄ dalam H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O?'),
      options: [{ text: '0.50 mol', correct: true }, { text: '0.25 mol' }, { text: '0.125 mol' }],
    },
    flow: 'mole',
  },
  k_f4_3: {
    id: 'k_f4_3', subj: 'km', skill: 'km.f4.c3', sp: 'T4 · SK 3.3', tag: 'refresh',
    topic: L('F4 Ch 3 · Chemical Formulae', 'T4 Bab 3 · Formula Kimia'),
    prompt: L('Aluminium forms Al³⁺ ions and oxygen forms O²⁻ ions. What is the chemical formula of aluminium oxide?', 'Aluminium membentuk ion Al³⁺ dan oksigen membentuk ion O²⁻. Apakah formula kimia bagi aluminium oksida?'),
    options: [
      { id: 'a', text: 'Al₂O₃', correct: true },
      { id: 'b', text: 'Al₃O₂', mis: 'ioncharge' },
      { id: 'c', text: 'AlO', mis: 'ioncharge' },
      { id: 'd', text: 'Al₂O', mis: 'ioncharge' },
    ],
    hints: [L('Balance total positive charge (+3 × 2 = +6) with total negative charge (−2 × 3 = −6).', 'Imbangkan jumlah cas positif (+3 × 2 = +6) dengan jumlah cas negatif (−2 × 3 = −6).')],
    why: L('2 Al³⁺ (+6) balances 3 O²⁻ (−6), giving Al₂O₃.', '2 ion Al³⁺ (+6) mengimbangi 3 ion O²⁻ (−6), menghasilkan Al₂O₃.'),
    steps: [['Al³⁺   O²⁻'], ['2(+3) + 3(−2) = 0', L('Balance charges', 'Imbangkan cas')], ['Al₂O₃']],
    twin: {
      prompt: L('Formula of iron(III) chloride (Fe³⁺ and Cl⁻)?', 'Formula bagi ferum(III) klorida (Fe³⁺ dan Cl⁻)?'),
      options: [{ text: 'FeCl₃', correct: true }, { text: 'Fe₃Cl' }, { text: 'FeCl₂' }],
    },
  },

  /* --- Form 4 · Bab 4 --- */
  k_f4_4: {
    id: 'k_f4_4', subj: 'km', skill: 'km.f4.c4', sp: 'T4 · SK 4.6', tag: 'refresh',
    topic: L('F4 Ch 4 · Periodic Table', 'T4 Bab 4 · Jadual Berkala Unsur'),
    prompt: L('Which Period 3 oxide is amphoteric (reacts with BOTH acids and alkalis to form salt and water)?', 'Oksida Kala 3 yang manakah bersifat amfoterik (bertindak balas dengan KEDUA-DUA asid dan alkali membentuk garam dan air)?'),
    options: [
      { id: 'a', text: 'Al₂O₃', correct: true },
      { id: 'b', text: 'Na₂O' },
      { id: 'c', text: 'MgO' },
      { id: 'd', text: 'SO₂' },
    ],
    hints: [L('Across Period 3: basic oxides on the left, amphoteric in Group 13, acidic on the right.', 'Merentasi Kala 3: oksida bes di kiri, amfoterik di Kumpulan 13, oksida asid di kanan.')],
    why: L('Aluminium oxide (Al₂O₃) is amphoteric; Na₂O & MgO are basic, while SiO₂, P₄O₁₀ & SO₂ are acidic.', 'Aluminium oksida (Al₂O₃) bersifat amfoterik; Na₂O & MgO bersifat bes, manakala SiO₂, P₄O₁₀ & SO₂ bersifat asid.'),
    steps: [[L('Na₂O, MgO → Basic', 'Na₂O, MgO → Bes')], [L('Al₂O₃ → Amphoteric ✓', 'Al₂O₃ → Amfoterik ✓')], [L('SiO₂, P₄O₁₀, SO₂ → Acidic', 'SiO₂, P₄O₁₀, SO₂ → Asid')]],
    twin: {
      prompt: L('Why does reactivity increase going down Group 1 (Li → Na → K)?', 'Mengapakah kereaktifan bertambah apabila menuruni Kumpulan 1 (Li → Na → K)?'),
      options: [
        { text: L('Valence electron is further from nucleus and easier to donate', 'Elektron valens semakin jauh dari nukleus dan lebih mudah didermakan'), correct: true },
        { text: L('Nuclear attraction on the valence electron becomes stronger', 'Tarikan nukleus terhadap elektron valens semakin kuat') },
      ],
    },
  },

  /* --- Form 4 · Bab 5 --- */
  k_f4_5: {
    id: 'k_f4_5', subj: 'km', skill: 'km.f4.c5', sp: 'T4 · SK 5.5 & 5.7', tag: 'refresh',
    topic: L('F4 Ch 5 · Chemical Bond', 'T4 Bab 5 · Ikatan Kimia'),
    prompt: L('Why can solid sodium chloride (NaCl) NOT conduct electricity, whereas molten NaCl conducts electricity?', 'Mengapakah pepejal natrium klorida (NaCl) TIDAK mengkonduksikan elektrik, manakala leburan NaCl mengkonduksikan elektrik?'),
    options: [
      { id: 'a', text: L('Ions are fixed in lattice when solid, but free-moving ions exist when molten', 'Ion terikat pada kekisi dalam pepejal, tetapi ion bebas bergerak apabila lebur'), correct: true },
      { id: 'b', text: L('Molten NaCl contains delocalised free electrons', 'Leburan NaCl mengandungi elektron bebas yang dinyahsetempatkan'), mis: 'ioncharge' },
      { id: 'c', text: L('Solid NaCl consists of neutral covalent molecules', 'Pepejal NaCl terdiri daripada molekul kovalen neutral') },
      { id: 'd', text: L('Covalent bonds break upon melting to release electrons', 'Ikatan kovalen terputus apabila melebur lalu membebaskan elektron') },
    ],
    hints: [L('Metals conduct via delocalised electrons; electrolytes conduct via mobile IONS.', 'Logam mengkonduksi melalui elektron bebas; elektrolit mengkonduksi melalui ION yang bebas bergerak.')],
    why: L('In solid NaCl, Na⁺ and Cl⁻ ions are held in fixed lattice positions. Melting overcomes electrostatic forces so ions move freely to carry charge.', 'Dalam pepejal NaCl, ion Na⁺ dan Cl⁻ terikat tetap dalam struktur kekisi. Peleburan membolehkan ion bergerak bebas membawa cas.'),
    steps: [[L('Solid NaCl: ions fixed in lattice → no conduction', 'Pepejal NaCl: ion tetap dalam kekisi → tiada konduksi')], [L('Molten/aqueous NaCl: free-moving Na⁺ & Cl⁻ ions ✓', 'Leburan/akueus NaCl: ion Na⁺ & Cl⁻ bebas bergerak ✓')]],
    twin: {
      prompt: L('What type of bond is formed when NH₃ donates a lone pair of electrons to H⁺ to form NH₄⁺?', 'Apakah jenis ikatan yang terbentuk apabila NH₃ menyumbang sepasang elektron menyendiri kepada H⁺ membentuk NH₄⁺?'),
      options: [{ text: L('Dative bond', 'Ikatan datif'), correct: true }, { text: L('Ionic bond', 'Ikatan ion') }, { text: L('Metallic bond', 'Ikatan logam') }],
    },
  },

  /* --- Form 4 · Bab 6 --- */
  k_acid_1: {
    id: 'k_acid_1', subj: 'km', skill: 'km.f4.c6', sp: 'T4 · SK 6.3', tag: 'repair',
    topic: L('F4 Ch 6 · Acid, Base and Salt', 'T4 Bab 6 · Asid, Bes dan Garam'),
    prompt: L('0.1 mol dm⁻³ hydrochloric acid has pH 1, while 0.1 mol dm⁻³ ethanoic acid has pH 3. Both have the SAME concentration. Why is HCl’s pH lower?', '0.1 mol dm⁻³ asid hidroklorik mempunyai pH 1, manakala 0.1 mol dm⁻³ asid etanoik mempunyai pH 3. Kedua-duanya mempunyai kepekatan SAMA. Mengapa pH HCl lebih rendah?'),
    options: [
      { id: 'a', text: L('HCl ionises completely in water, giving a higher concentration of H⁺ ions', 'HCl mengion lengkap dalam air menghasilkan kepekatan ion H⁺ yang lebih tinggi'), correct: true },
      { id: 'b', text: L('HCl is more concentrated than ethanoic acid', 'HCl lebih pekat daripada asid etanoik'), mis: 'acidstrength' },
      { id: 'c', text: L('Ethanoic acid contains more H atoms per molecule so it is stronger', 'Asid etanoik mempunyai lebih banyak atom H maka ia lebih kuat'), mis: 'acidstrength' },
      { id: 'd', text: L('HCl is a diprotic acid while ethanoic acid is monoprotic', 'HCl ialah asid dwibes manakala asid etanoik asid monobes') },
    ],
    hints: [L('Strength ≠ concentration! Think about complete vs partial ionisation in water.', 'Kekuatan ≠ kepekatan! Fikirkan pengionan lengkap berbanding pengionan separa dalam air.')],
    why: L('HCl is a strong acid (100% ionised → [H⁺] = 0.1 mol dm⁻³, pH 1). CH₃COOH is a weak acid (partially ionised → much lower [H⁺]).', 'HCl ialah asid kuat (mengion lengkap → [H⁺] tinggi, pH 1). CH₃COOH ialah asid lemah (mengion separa → [H⁺] rendah).'),
    steps: [['HCl(aq) → H⁺ + Cl⁻  (100%)'], ['CH₃COOH(aq) ⇌ CH₃COO⁻ + H⁺  (partial / separa)'], [L('Higher [H⁺] → lower pH ✓', '[H⁺] lebih tinggi → nilai pH lebih rendah ✓')]],
    twin: {
      prompt: L('Why doesn’t dry glacial ethanoic acid turn dry blue litmus paper red?', 'Mengapakah asid etanoik glasial kering tidak menukarkan kertas litmus biru kering kepada merah?'),
      options: [
        { text: L('Without water it does not ionise, so no free H⁺ ions are present', 'Tanpa air ia tidak mengion, maka tiada ion H⁺ bebas hadir'), correct: true },
        { text: L('Glacial ethanoic acid is an alkali when dry', 'Asid etanoik glasial bersifat alkali apabila kering') },
      ],
    },
  },
  k_f4_6: {
    id: 'k_f4_6', subj: 'km', skill: 'km.f4.c6', sp: 'T4 · SK 6.9', tag: 'advance',
    topic: L('F4 Ch 6 · Preparation of Salts', 'T4 Bab 6 · Penyediaan Garam'),
    prompt: L('Lead(II) sulphate (PbSO₄) is an insoluble salt. Which method prepares pure PbSO₄?', 'Plumbum(II) sulfat (PbSO₄) ialah garam tak terlarutkan. Kaedah manakah menyediakan PbSO₄ tulen?'),
    options: [
      { id: 'a', text: L('Double decomposition (precipitation) of Pb(NO₃)₂(aq) + Na₂SO₄(aq)', 'Penguraian ganda dua (pemendakan) antara Pb(NO₃)₂(ak) + Na₂SO₄(ak)'), correct: true },
      { id: 'b', text: L('Titration of Pb(OH)₂ with dilute H₂SO₄ using phenolphthalein', 'Pentitratan Pb(OH)₂ dengan H₂SO₄ cair menggunakan fenolftalein') },
      { id: 'c', text: L('Adding excess lead metal directly into dilute H₂SO₄ and evaporating', 'Menambah logam plumbum berlebihan ke dalam H₂SO₄ cair dan menyejat') },
      { id: 'd', text: L('Heating solid PbO with solid Na₂SO₄', 'Memanaskan pepejal PbO dengan pepejal Na₂SO₄') },
    ],
    hints: [L('Insoluble salts are prepared by mixing two aqueous solutions that supply the cation and anion.', 'Garam tak terlarutkan disediakan melalui tindak balas pemendakan dua larutan akueus.')],
    why: L('Mixing aqueous Pb(NO₃)₂ and Na₂SO₄ precipitates insoluble PbSO₄: Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s).', 'Mencampurkan larutan Pb(NO₃)₂ dan Na₂SO₄ memendakkan PbSO₄: Pb²⁺(ak) + SO₄²⁻(ak) → PbSO₄(p).'),
    steps: [['Pb(NO₃)₂(aq) + Na₂SO₄(aq) → PbSO₄(s) + 2NaNO₃(aq)'], ['Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s)', L('Ionic equation', 'Persamaan ion')]],
    twin: {
      prompt: L('Which pair of aqueous solutions precipitates insoluble silver chloride (AgCl)?', 'Pasangan larutan akueus manakah memendakkan argentum klorida (AgCl) tak terlarutkan?'),
      options: [{ text: 'AgNO₃(aq) + NaCl(aq)', correct: true }, { text: 'Ag(s) + HCl(aq)' }, { text: 'Ag₂O(s) + KCl(aq)' }],
    },
  },

  /* --- Form 4 · Bab 7 --- */
  k_f4_7: {
    id: 'k_f4_7', subj: 'km', skill: 'km.f4.c7', sp: 'T4 · SK 7.4', tag: 'advance',
    topic: L('F4 Ch 7 · Rate of Reaction & Collision Theory', 'T4 Bab 7 · Kadar Tindak Balas & Teori Perlanggaran'),
    prompt: L('According to Collision Theory, how does a positive catalyst increase the rate of a chemical reaction?', 'Menurut Teori Perlanggaran, bagaimanakah mangkin positif meningkatkan kadar tindak balas kimia?'),
    options: [
      { id: 'a', text: L('Provides an alternative pathway with lower activation energy (E_a), increasing effective collision frequency', 'Menyediakan lintasan alternatif dengan tenaga pengaktifan (E_a) lebih rendah, meningkatkan frekuensi perlanggaran berkesan'), correct: true },
      { id: 'b', text: L('Increases the kinetic energy and speed of reactant particles', 'Meningkatkan tenaga kinetik dan kelajuan zarah bahan tindak balas') },
      { id: 'c', text: L('Increases the total volume/yield of product formed at the end', 'Menambahkan jumlah isi padu hasil akhir yang terbentuk') },
      { id: 'd', text: L('Makes ΔH of the reaction more negative', 'Menjadikan nilai ΔH tindak balas lebih negatif') },
    ],
    hints: [L('Only temperature changes kinetic energy; a catalyst lowers the hurdle (E_a) without changing ΔH or final yield.', 'Hanya suhu mengubah tenaga kinetik; mangkin merendahkan halangan (E_a) tanpa mengubah ΔH atau kuantiti hasil akhir.')],
    why: L('A catalyst offers an alternative pathway with lower E_a, so more colliding particles achieve E ≥ E_a, raising the frequency of effective collisions.', 'Mangkin menyediakan lintasan alternatif dengan E_a lebih rendah, jadi lebih banyak zarah mencapai E ≥ E_a lalu meningkatkan frekuensi perlanggaran berkesan.'),
    steps: [[L('Alternative pathway with lower E_a', 'Lintasan alternatif dengan E_a lebih rendah')], [L('More particles have energy ≥ E_a', 'Lebih banyak zarah mencapai tenaga ≥ E_a')], [L('Higher frequency of effective collisions ✓', 'Frekuensi perlanggaran berkesan meningkat ✓')]],
    twin: {
      prompt: L('Powdered CaCO₃ reacts faster with HCl than marble chips of equal mass because powder has…', 'Serbuk CaCO₃ bertindak balas lebih cepat dengan HCl berbanding ketulan marmar berjisim sama kerana serbuk mempunyai…'),
      options: [{ text: L('Larger total exposed surface area', 'Jumlah luas permukaan terdedah lebih besar'), correct: true }, { text: L('Lower activation energy', 'Tenaga pengaktifan lebih rendah') }],
    },
  },

  /* --- Form 4 · Bab 8 --- */
  k_f4_8: {
    id: 'k_f4_8', subj: 'km', skill: 'km.f4.c8', sp: 'T4 · SK 8.1 & 8.2', tag: 'refresh',
    topic: L('F4 Ch 8 · Manufactured Substances in Industry', 'T4 Bab 8 · Bahan Buatan dalam Industri'),
    prompt: L('Why is bronze (copper + tin alloy) harder than pure copper?', 'Mengapakah gangsa (aloi kuprum + stanum) lebih keras daripada kuprum tulen?'),
    options: [
      { id: 'a', text: L('Different-sized tin atoms disrupt the orderly layers, preventing copper atom layers from sliding easily', 'Atom stanum berlainan saiz mengganggu susunan teratur, menghalang lapisan atom kuprum daripada mudah menggelongsor'), correct: true },
      { id: 'b', text: L('Tin forms strong covalent bonds with copper atoms', 'Atom stanum membentuk ikatan kovalen kuat dengan atom kuprum') },
      { id: 'c', text: L('Pure copper has no metallic bonds between its atoms', 'Kuprum tulen tidak mempunyai ikatan logam antara atomnya') },
      { id: 'd', text: L('Tin removes all delocalised electrons from copper', 'Stanum menyingkirkan semua elektron bebas daripada kuprum') },
    ],
    hints: [L('Think about layers of identical spheres sliding vs foreign spheres jamming the layers.', 'Bayangkan lapisan sfera sama saiz yang mudah menggelongsor berbanding atom asing berbeza saiz yang menghalang gelongsoran.')],
    why: L('Foreign atoms of different size disrupt the orderly arrangement of pure metal atoms, reducing sliding of layers when force is applied.', 'Atom asing yang berlainan saiz mengganggu susunan teratur lapisan atom logam tulen dan menghalang lapisan atom daripada menggelongsor.'),
    steps: [[L('Pure metal: uniform atoms → layers slide easily', 'Logam tulen: saiz atom sama → lapisan mudah menggelongsor')], [L('Alloy: foreign atoms disrupt layers → harder ✓', 'Aloi: atom asing menghalang gelongsoran lapisan → lebih keras ✓')]],
    twin: {
      prompt: L('Which type of glass is used for laboratory beakers and test tubes because of its low thermal expansion (boron oxide)?', 'Jenis kaca manakah digunakan untuk bikar dan tabung uji makmal kerana tahan haba (mengandungi boron oksida)?'),
      options: [{ text: L('Borosilicate glass', 'Kaca borosilikat'), correct: true }, { text: L('Soda-lime glass', 'Kaca soda kapur') }, { text: L('Lead crystal glass', 'Kaca kristal plumbum') }],
    },
  },

  /* --- Form 5 · Bab 1 (Featured diagnostic flow: Redox & Cells) --- */
  k_redox_1: {
    id: 'k_redox_1', subj: 'km', skill: 'km.f5.c1', sp: 'T5 · SK 1.2 & 1.3', tag: 'advance', key: true,
    topic: L('F5 Ch 1 · Redox Equilibrium', 'T5 Bab 1 · Keseimbangan Redoks'),
    prompt: L('In a Zn–Cu Daniell voltaic cell, given Zn²⁺ + 2e⁻ ⇌ Zn (E° = −0.76 V) and Cu²⁺ + 2e⁻ ⇌ Cu (E° = +0.34 V), which statement is TRUE?', 'Dalam sel kimia Daniell Zn–Cu, diberi Zn²⁺ + 2e⁻ ⇌ Zn (E° = −0.76 V) dan Cu²⁺ + 2e⁻ ⇌ Cu (E° = +0.34 V), pernyataan manakah BENAR?'),
    options: [
      { id: 'a', text: L('Zinc is the negative terminal (anode) and undergoes oxidation; E°_cell = +1.10 V', 'Zink ialah terminal negatif (anod) dan mengalami pengoksidaan; E°_sel = +1.10 V'), correct: true },
      { id: 'b', text: L('Zinc is the positive terminal (anode) and undergoes oxidation; E°_cell = +1.10 V', 'Zink ialah terminal positif (anod) dan mengalami pengoksidaan; E°_sel = +1.10 V'), mis: 'redoxcell' },
      { id: 'c', text: L('Copper is the anode and undergoes oxidation; E°_cell = +0.42 V', 'Kuprum ialah anod dan mengalami pengoksidaan; E°_sel = +0.42 V'), mis: 'redoxcell' },
      { id: 'd', text: L('Zinc undergoes reduction; E°_cell = −1.10 V', 'Zink mengalami penurunan; E°_sel = −1.10 V'), mis: 'redoxcell' },
    ],
    hints: [
      L('More negative E° (−0.76 V) releases electrons more easily → oxidation.', 'Nilai E° lebih negatif (−0.76 V) lebih mudah melepaskan elektron → pengoksidaan.'),
      L('Oxidation ALWAYS occurs at the ANODE (AN OX). In a voltaic cell, the electron source is the negative terminal.', 'Pengoksidaan SENTIASA berlaku di ANOD. Dalam sel kimia, punca elektron ialah terminal negatif.'),
    ],
    why: L('Zn has more negative E° (−0.76 V), so Zn → Zn²⁺ + 2e⁻ (oxidation = anode = negative terminal in voltaic cell). E°_cell = (+0.34) − (−0.76) = +1.10 V.', 'Zn mempunyai E° lebih negatif (−0.76 V), maka Zn → Zn²⁺ + 2e⁻ (pengoksidaan = anod = terminal negatif sel kimia). E°_sel = (+0.34) − (−0.76) = +1.10 V.'),
    steps: [
      ['E°(Zn) = −0.76 V < E°(Cu) = +0.34 V'],
      ['Zn → Zn²⁺ + 2e⁻', L('Oxidation at Anode (negative terminal)', 'Pengoksidaan di Anod (terminal negatif)')],
      ['E°_cell = +0.34 − (−0.76) = +1.10 V'],
    ],
    twin: {
      prompt: L('Given Mg²⁺/Mg (E° = −2.38 V) and Ag⁺/Ag (E° = +0.80 V), what is E°_cell and which metal is the anode?', 'Diberi Mg²⁺/Mg (E° = −2.38 V) dan Ag⁺/Ag (E° = +0.80 V), berapakah E°_sel dan logam manakah anod?'),
      options: [
        { text: L('Mg is anode · E°_cell = +3.18 V', 'Mg ialah anod · E°_sel = +3.18 V'), correct: true },
        { text: L('Ag is anode · E°_cell = +1.58 V', 'Ag ialah anod · E°_sel = +1.58 V') },
        { text: L('Mg is cathode · E°_cell = +3.18 V', 'Mg ialah katod · E°_sel = +3.18 V') },
      ],
    },
    flow: 'redox',
  },
  k_redox_2: {
    id: 'k_redox_2', subj: 'km', skill: 'km.f5.c1', sp: 'T5 · SK 1.4', tag: 'advance',
    topic: L('F5 Ch 1 · Electrolytic Cell', 'T5 Bab 1 · Sel Elektrolisis'),
    prompt: L('During electrolysis of 1.0 mol dm⁻³ concentrated hydrochloric acid using carbon electrodes, which gas is discharged at the anode?', 'Semasa elektrolisis 1.0 mol dm⁻³ asid hidroklorik pekat menggunakan elektrod karbon, gas apakah yang dinyahcas di anod?'),
    options: [
      { id: 'a', text: L('Chlorine gas (Cl₂)', 'Gas klorin (Cl₂)'), correct: true },
      { id: 'b', text: L('Oxygen gas (O₂)', 'Gas oksigen (O₂)'), mis: 'redoxcell' },
      { id: 'c', text: L('Hydrogen gas (H₂)', 'Gas hidrogen (H₂)'), mis: 'redoxcell' },
      { id: 'd', text: L('Carbon dioxide (CO₂)', 'Karbon dioksida (CO₂)') },
    ],
    hints: [L('Anions Cl⁻ and OH⁻ move to the anode. High concentration of halide (Cl⁻) overrides the E° rule!', 'Anion Cl⁻ dan OH⁻ bergerak ke anod. Kepekatan ion halida (Cl⁻) yang tinggi mengatasi faktor E°!')],
    why: L('In concentrated halide solution (1.0 mol dm⁻³ HCl), Cl⁻ ions are selectively discharged at the anode instead of OH⁻: 2Cl⁻ → Cl₂ + 2e⁻.', 'Dalam larutan halida pekat (1.0 mol dm⁻³ HCl), ion Cl⁻ dipilih untuk dinyahcas di anod menghasilkan gas Cl₂: 2Cl⁻ → Cl₂ + 2e⁻.'),
    steps: [[L('Anions present: Cl⁻ and OH⁻', 'Anion hadir: Cl⁻ dan OH⁻')], [L('Concentrated halide → Cl⁻ selectively discharged', 'Halida pekat → ion Cl⁻ dipilih untuk dinyahcas')], ['2Cl⁻ → Cl₂ + 2e⁻']],
    twin: {
      prompt: L('If VERY DILUTE (0.0001 mol dm⁻³) HCl is electrolysed with carbon electrodes, what gas forms at the anode?', 'Jika HCl SANGAT CAIR (0.0001 mol dm⁻³) dielektrolisiskan dengan elektrod karbon, gas apa terhasil di anod?'),
      options: [{ text: L('Oxygen gas (O₂)', 'Gas oksigen (O₂)'), correct: true }, { text: L('Chlorine gas (Cl₂)', 'Gas klorin (Cl₂)') }],
    },
  },
  k_f5_1: {
    id: 'k_f5_1', subj: 'km', skill: 'km.f5.c1', sp: 'T5 · SK 1.1', tag: 'refresh',
    topic: L('F5 Ch 1 · Oxidation Number', 'T5 Bab 1 · Nombor Pengoksidaan'),
    prompt: L('What is the oxidation number of manganese (Mn) in potassium manganate(VII), KMnO₄?', 'Berapakah nombor pengoksidaan bagi mangan (Mn) dalam kalium manganat(VII), KMnO₄?'),
    options: [
      { id: 'a', text: '+7', correct: true },
      { id: 'b', text: '+6' },
      { id: 'c', text: '+4' },
      { id: 'd', text: '−7' },
    ],
    hints: [L('K is +1, each O is −2, and the neutral compound sums to 0.', 'K ialah +1, setiap O ialah −2, dan jumlah bagi sebatian neutral ialah 0.')],
    why: L('(+1) + x + 4(−2) = 0 → x − 7 = 0 → x = +7.', '(+1) + x + 4(−2) = 0 → x − 7 = 0 → x = +7.'),
    steps: [['(+1) + x + 4(−2) = 0'], ['x = +7']],
    twin: {
      prompt: L('Oxidation number of Cr in K₂Cr₂O₇?', 'Nombor pengoksidaan Cr dalam K₂Cr₂O₇?'),
      options: [{ text: '+6', correct: true }, { text: '+7' }, { text: '+3' }],
    },
  },

  /* --- Form 5 · Bab 2 --- */
  k_f5_2: {
    id: 'k_f5_2', subj: 'km', skill: 'km.f5.c2', sp: 'T5 · SK 2.3', tag: 'advance',
    topic: L('F5 Ch 2 · Carbon Compounds', 'T5 Bab 2 · Sebatian Karbon'),
    prompt: L('Which reagent distinguishes propene (an alkene, C₃H₆) from propane (an alkane, C₃H₈) immediately without UV light?', 'Reagen manakah membezakan propena (alkena, C₃H₆) daripada propana (alkana, C₃H₈) secara serta-merta tanpa cahaya UV?'),
    options: [
      { id: 'a', text: L('Liquid bromine / acidified KMnO₄ solution (decolourises)', 'Air bromin / larutan KMnO₄ berasid (warna dinyahwarnakan)'), correct: true },
      { id: 'b', text: L('Sodium hydroxide solution', 'Larutan natrium hidroksida') },
      { id: 'c', text: L('Blue litmus paper', 'Kertas litmus biru') },
      { id: 'd', text: L('Calcium carbonate chips', 'Ketulan kalsium karbonat') },
    ],
    hints: [L('Propene has a C=C double bond (unsaturated) that undergoes addition reactions!', 'Propena mempunyai ikatan ganda dua C=C (tak tepu) yang menjalani tindak balas penambahan!')],
    why: L('Unsaturated C=C in propene undergoes addition with brown bromine water (or purple acidified KMnO₄), turning it colourless immediately.', 'Ikatan ganda dua C=C dalam propena menjalani penambahan dengan air bromin perang (atau KMnO₄ berasid ungu) lalu menyahwarnakannya.'),
    steps: [[L('Propene: unsaturated C=C double bond', 'Propena: ikatan ganda dua C=C tak tepu')], ['C₃H₆ + Br₂ → C₃H₆Br₂  (brown → colourless / perang → tanpa warna)']],
    twin: {
      prompt: L('Heating ethanol with ethanoic acid and concentrated H₂SO₄ catalyst produces sweet-smelling…', 'Memanaskan etanol dengan asid etanoik dan mangkin H₂SO₄ pekat menghasilkan sebatian berbau wangi iaitu…'),
      options: [{ text: L('Ethyl ethanoate (ester)', 'Etil etanoat (ester)'), correct: true }, { text: L('Ethene', 'Etena') }, { text: L('Propanoic acid', 'Asid propanoik') }],
    },
  },

  /* --- Form 5 · Bab 3 --- */
  k_thermo_1: {
    id: 'k_thermo_1', subj: 'km', skill: 'km.f5.c3', sp: 'T5 · SK 3.1 & 3.2', tag: 'advance',
    topic: L('F5 Ch 3 · Thermochemistry', 'T5 Bab 3 · Termokimia'),
    prompt: L('50 cm³ of 1.0 mol dm⁻³ HCl reacts with 50 cm³ of 1.0 mol dm⁻³ NaOH. The temperature rises from 29.0 °C to 35.5 °C. What is the sign of ΔH and type of reaction?', '50 cm³ HCl 1.0 mol dm⁻³ bertindak balas dengan 50 cm³ NaOH 1.0 mol dm⁻³. Suhu meningkat daripada 29.0 °C kepada 35.5 °C. Apakah tanda ΔH dan jenis tindak balas ini?'),
    options: [
      { id: 'a', text: L('Exothermic · ΔH is negative (ΔH < 0)', 'Eksotermik · ΔH bertanda negatif (ΔH < 0)'), correct: true },
      { id: 'b', text: L('Exothermic · ΔH is positive (ΔH > 0)', 'Eksotermik · ΔH bertanda positif (ΔH > 0)'), mis: 'thermosign' },
      { id: 'c', text: L('Endothermic · ΔH is negative (ΔH < 0)', 'Endotermik · ΔH bertanda negatif (ΔH < 0)'), mis: 'thermosign' },
      { id: 'd', text: L('Endothermic · ΔH is positive (ΔH > 0)', 'Endotermik · ΔH bertanda positif (ΔH > 0)'), mis: 'thermosign' },
    ],
    hints: [L('Thermometer measures the SURROUNDINGS. Temperature rose → heat exited the chemical system into the solution.', 'Termometer mengukur PERSEKITARAN. Suhu meningkat → haba dibebaskan daripada sistem kimia ke dalam larutan.')],
    why: L('Neutralisation releases heat to the surroundings (temperature rises = exothermic), so products have less energy than reactants (ΔH < 0, negative).', 'Peneutralan membebaskan haba ke persekitaran (suhu naik = eksotermik), maka tenaga hasil lebih rendah daripada bahan tindak balas (ΔH negatif).'),
    steps: [
      [L('Thermometer rises (+6.5 °C) → heat released', 'Suhu naik (+6.5 °C) → haba dibebaskan')],
      [L('Exothermic: E(products) < E(reactants)', 'Eksotermik: Tenaga hasil < Tenaga bahan')],
      ['ΔH < 0  (≈ −57 kJ mol⁻¹)'],
    ],
    twin: {
      prompt: L('Dissolving solid NH₄NO₃ in water causes the beaker temperature to drop by 8 °C. This process is…', 'Melarutkan pepejal NH₄NO₃ dalam air menyebabkan suhu bikar turun sebanyak 8 °C. Proses ini ialah…'),
      options: [{ text: L('Endothermic · ΔH is positive (+)', 'Endotermik · ΔH bertanda positif (+)'), correct: true }, { text: L('Endothermic · ΔH is negative (−)', 'Endotermik · ΔH bertanda negatif (−)') }],
    },
  },
  k_f5_3: {
    id: 'k_f5_3', subj: 'km', skill: 'km.f5.c3', sp: 'T5 · SK 3.2', tag: 'advance',
    topic: L('F5 Ch 3 · Heat of Neutralisation', 'T5 Bab 3 · Haba Peneutralan'),
    prompt: L('Why is the heat of neutralisation between CH₃COOH and NaOH (−55 kJ mol⁻¹) slightly LESS exothermic than between HCl and NaOH (−57 kJ mol⁻¹)?', 'Mengapakah magnitud haba peneutralan antara CH₃COOH dan NaOH (−55 kJ mol⁻¹) sedikit LEBIH RENDAH berbanding antara HCl dan NaOH (−57 kJ mol⁻¹)?'),
    options: [
      { id: 'a', text: L('Part of the heat released is absorbed to completely ionise weak ethanoic acid molecules', 'Sebahagian haba yang terbebas diserap semula untuk mengionkan molekul asid etanoik lemah dengan lengkap'), correct: true },
      { id: 'b', text: L('NaOH is a weak alkali that only ionises partially', 'NaOH ialah alkali lemah yang mengion secara separa') },
      { id: 'c', text: L('Fewer moles of water are formed at the end', 'Bilangan mol air yang terbentuk pada akhir tindak balas lebih sedikit') },
      { id: 'd', text: L('Ethanoic acid does not react with NaOH', 'Asid etanoik tidak bertindak balas dengan NaOH') },
    ],
    hints: [L('Connect Form 4 Ch 6 (weak acids only partially ionised!) with Form 5 Thermochemistry.', 'Hubungkan Bab 6 T4 (asid lemah mengion separa!) dengan Termokimia T5.')],
    why: L('CH₃COOH is a weak acid; some heat energy is absorbed (endothermic) to break bonds and complete its ionisation during neutralisation.', 'CH₃COOH ialah asid lemah; sebahagian tenaga haba diserap untuk mengionkan molekul asid yang belum mengion sepenuhnya.'),
    steps: [[L('CH₃COOH is partially ionised in water', 'CH₃COOH mengion separa dalam air')], [L('Some heat absorbed to complete ionisation → |ΔH| slightly < 57 kJ mol⁻¹ ✓', 'Sebahagian haba diserap untuk melengkapkan pengionan → |ΔH| < 57 kJ mol⁻¹ ✓')]],
    twin: {
      prompt: L('Which pair gives |ΔH| ≈ 57 kJ mol⁻¹ per mole of water formed?', 'Pasangan manakah memberikan |ΔH| ≈ 57 kJ mol⁻¹ bagi setiap mol air terbentuk?'),
      options: [{ text: 'HNO₃ + KOH', correct: true }, { text: 'CH₃COOH + NH₃' }, { text: 'HCN + NaOH' }],
    },
  },

  /* --- Form 5 · Bab 4 --- */
  k_f5_4: {
    id: 'k_f5_4', subj: 'km', skill: 'km.f5.c4', sp: 'T5 · SK 4.2', tag: 'refresh',
    topic: L('F5 Ch 4 · Polymer & Natural Rubber', 'T5 Bab 4 · Polimer & Getah Asli'),
    prompt: L('How does vulcanisation (heating natural rubber with sulphur) make rubber stronger, more elastic and more heat-resistant?', 'Bagaimanakah pemvulkanan (memanaskan getah asli dengan sulfur) menjadikan getah lebih kuat, lebih kenyal dan tahan haba?'),
    options: [
      { id: 'a', text: L('Sulphur forms cross-links between rubber polymer chains, preventing chains from sliding permanently', 'Atom sulfur membentuk rangkai silang antara rantai polimer getah, menghalang rantai daripada menggelongsor secara kekal'), correct: true },
      { id: 'b', text: L('Sulphur breaks long polyisoprene chains into short monomers', 'Sulfur memutuskan rantai poliisoprena menjadi monomer pendek') },
      { id: 'c', text: L('Sulphur adds negative charges to the protein membrane of latex', 'Sulfur menambah cas negatif pada membran protein lateks') },
      { id: 'd', text: L('Sulphur converts rubber into a saturated alkane gas', 'Sulfur menukarkan getah kepada gas alkana tepu') },
    ],
    hints: [L('Sulphur reacts with C=C double bonds in polyisoprene chains to bridge adjacent chains together.', 'Sulfur bertindak balas pada ikatan ganda dua C=C poliisoprena untuk menghubungkan rantai bersebelahan.')],
    why: L('Sulphur cross-links tie adjacent polyisoprene chains together so they pull back into position when stretched and resist sliding.', 'Rangkai silang sulfur mengikat rantai polimer poliisoprena supaya kembali ke kedudukan asal selepas diregang.'),
    steps: [[L('C=C bonds in polyisoprene react with sulphur', 'Ikatan C=C dalam poliisoprena bertindak balas dengan sulfur')], [L('Sulphur cross-links prevent chain slippage ✓', 'Rangkai silang sulfur menghalang gelongsoran rantai ✓')]],
    twin: {
      prompt: L('Why is aqueous ammonia (NH₃) added to fresh field latex in rubber estates?', 'Mengapakah larutan ammonia (NH₃) ditambah ke dalam lateks segar di ladang getah?'),
      options: [
        { text: L('OH⁻ ions neutralise acid from bacteria to prevent coagulation', 'Ion OH⁻ meneutralkan asid daripada bakteria bagi mencegah penggumpalan'), correct: true },
        { text: L('To coagulate latex faster into solid rubber', 'Untuk menggumpalkan lateks dengan lebih cepat') },
      ],
    },
  },

  /* --- Form 5 · Bab 5 --- */
  k_f5_5: {
    id: 'k_f5_5', subj: 'km', skill: 'km.f5.c5', sp: 'T5 · SK 5.2', tag: 'refresh',
    topic: L('F5 Ch 5 · Consumer & Industrial Chemistry', 'T5 Bab 5 · Kimia Konsumer dan Industri'),
    prompt: L('Why are detergents more effective than soap when washing clothes in hard water (water containing Ca²⁺ and Mg²⁺ ions)?', 'Mengapakah detergen lebih berkesan daripada sabun apabila mencuci pakaian dalam air liat (mengandungi ion Ca²⁺ dan Mg²⁺)?'),
    options: [
      { id: 'a', text: L('Detergents form soluble salts with Ca²⁺ and Mg²⁺ (no scum), whereas soap forms insoluble scum', 'Detergen membentuk garam terlarutkan dengan Ca²⁺ dan Mg²⁺ (tiada kekat), manakala sabun membentuk kekat tak terlarutkan'), correct: true },
      { id: 'b', text: L('Detergent molecules have no hydrophobic hydrocarbon tail', 'Molekul detergen tidak mempunyai ekor hidrokarbon hidrofobik') },
      { id: 'c', text: L('Soap is acidic and destroys Ca²⁺ ions', 'Sabun bersifat asid dan memusnahkan ion Ca²⁺') },
      { id: 'd', text: L('Detergents are made by fermenting glucose', 'Detergen dihasilkan melalui penapaian glukosa') },
    ],
    hints: [L('Soap anions precipitate with Ca²⁺/Mg²⁺ as scum, wasting soap. Compare solubility of detergent’s Ca²⁺/Mg²⁺ salts.', 'Anion sabun membentuk mendakan kekat dengan Ca²⁺/Mg²⁺. Bandingkan keterlarutan garam Ca²⁺/Mg²⁺ bagi detergen.')],
    why: L('Calcium and magnesium salts of detergents remain soluble in water, so no scum forms and cleaning power is preserved.', 'Garam kalsium dan magnesium bagi detergen larut dalam air, maka tiada kekat terbentuk dan kuasa pencucian kekal tinggi.'),
    steps: [[L('Soap + Ca²⁺/Mg²⁺ → insoluble scum', 'Sabun + Ca²⁺/Mg²⁺ → mendakan kekat tak terlarutkan')], [L('Detergent + Ca²⁺/Mg²⁺ → soluble salt (no scum) ✓', 'Detergen + Ca²⁺/Mg²⁺ → garam terlarutkan (tiada kekat) ✓')]],
    twin: {
      prompt: L('What is the alkaline hydrolysis process used to make soap from palm oil and concentrated NaOH?', 'Apakah nama proses hidrolisis beralkali untuk membuat sabun daripada minyak sawit dan NaOH pekat?'),
      options: [{ text: L('Saponification', 'Saponifikasi'), correct: true }, { text: L('Esterification', 'Pengesteran') }, { text: L('Hydrogenation', 'Penghidrogenan') }],
    },
  },
  ...BAB3_QUESTIONS,
  ...BAB4_QUESTIONS,
  ...BAB5_QUESTIONS,
  ...BAB2_QUESTIONS,
  ...BAB7_QUESTIONS,
  ...BAB6_QUESTIONS,
  ...BAB9_QUESTIONS,
  ...BAB10_QUESTIONS,
  ...BAB11_QUESTIONS,
}

/* ---------------- Diagnostic Tutor Flows ---------------- */
function flowMole(q, o) {
  const T = twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })
  const twinHelp = [
    ai('Look at the numbers IN FRONT of CaCO₃ and CO₂ in `CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. Both have coefficient 1!', 'Lihat nombor DI HADAPAN CaCO₃ dan CO₂ dalam `CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. Kedua-duanya berpekali 1!'),
    { type: 'twinRetry' },
  ]
  const solveSteps = steps(L('3-step stoichiometry habit', 'Tabiat 3 langkah stoikiometri'), [
    ['n(Mg) = 0.20 mol', L('1. Moles of known substance', '1. Mol bahan yang diberi')],
    ['Mg : H₂ = 1 : 1 → n(H₂) = 0.20 mol', L('2. Compare coefficients of Mg & H₂ ONLY', '2. Bandingkan pekali Mg & H₂ SAHAJA')],
    ['V(H₂) = 0.20 × 24 = 4.8 dm³', L('3. Convert moles → volume', '3. Tukar mol → isi padu')],
  ], { at: 1, options: ['n(H₂) = 0.20 mol', 'n(H₂) = 0.40 mol'], correct: 0 })

  return {
    start: [
      ai('I see what happened — you spotted the `2` in `2HCl` and multiplied (or divided) by 2. Let’s check if that’s a quick reading slip or a mole-ratio gap.', 'Saya nampak apa yang berlaku — kamu ternampak nombor `2` pada `2HCl` lalu mendarab (atau membahagi) dengan 2. Jom semak sama ada ini tersilap baca atau jurang nisbah mol.'),
      probe(
        L('In `Mg + 2HCl → MgCl₂ + H₂`, 1 mol of Mg produces how many moles of H₂?', 'Dalam `Mg + 2HCl → MgCl₂ + H₂`, 1 mol Mg menghasilkan berapa mol H₂?'),
        [opt('1 mol H₂', true), opt('2 mol H₂')],
        { correct: 'slip', wrong: 'root' },
        { diagnostic: true },
      ),
    ],
    slip: [
      diag('slip', L('Coeffient distraction — not a concept gap', 'Terganggu oleh pekali bahan lain — bukan jurang konsep'), L('You know 1 Mg gives 1 H₂! The "2" belongs to excess HCl, not H₂. Circle ONLY the two substances asked in the question before calculating.', 'Kamu tahu 1 Mg menghasilkan 1 H₂! Nombor "2" milik HCl berlebihan, bukan H₂. Bulatkan HANYA dua bahan yang ditanya sebelum mengira.')),
      solveSteps,
      choices([L('Ready for a twin question 💪', 'Sedia untuk soalan kembar 💪'), 'twin']),
    ],
    root: [
      ai('Aha — let’s lock in **how balanced equations work** first. Every stoichiometry question in Form 4 AND Form 5 (Acids, Rate, Redox, Thermochemistry) sits on this Form 4 Chapter 3 skill!', 'Aha — jom kukuhkan **cara membaca persamaan seimbang** dahulu. Setiap pengiraan Kimia T4 DAN T5 (Asid, Kadar, Redoks, Termokimia) bergantung pada kemahiran Bab 3 Tingkatan 4 ini!'),
      rootmap([
        node(L('Gas volume & stoichiometry', 'Isi padu gas & stoikiometri'), L('Form 4 · SK 3.4', 'T4 · SK 3.4'), 'here'),
        node(L('Mole conversions (× 24 dm³)', 'Penukaran mol (× 24 dm³)'), L('Form 4 · SK 3.2', 'T4 · SK 3.2'), 'link'),
        node(L('Reading mole ratios from coefficients', 'Membaca nisbah mol daripada pekali'), L('Form 4 · Ch 3 Root', 'Asas T4 · Bab 3'), 'root'),
      ], L('Master this once → unlocks calculations across 5 chapters.', 'Kuasai sekali → membuka pengiraan dalam 5 bab lain.')),
      compare(
        { label: L('Mg : HCl', 'Mg : HCl'), expr: '1 Mg + 2 HCl', calc: L('Ratio = 1 : 2', 'Nisbah = 1 : 2'), ok: false },
        { label: L('Mg : H₂ (asked!)', 'Mg : H₂ (ditanya!)'), expr: '1 Mg → 1 H₂', calc: L('Ratio = 1 : 1 ✓', 'Nisbah = 1 : 1 ✓'), ok: true },
        L('Ignore coefficients of reactants in excess — match ONLY the given substance and target product.', 'Abaikan pekali bahan berlebihan — padankan HANYA bahan diberi dengan hasil yang dicari.'),
      ),
      solveSteps,
      choices([L('Got it — test me! 💪', 'Faham — uji saya! 💪'), 'twinRoot']),
    ],
    twin: [ai('Your turn on a similar KSSM question:', 'Giliran kamu untuk soalan KSSM serupa:'), T],
    twinRoot: [ai('Your turn on a similar KSSM question:', 'Giliran kamu untuk soalan KSSM serupa:'), twin({ ...q.twin, twinOf: q.id }, { correct: 'resolveRoot', wrong: 'twinHelpRoot' })],
    twinHelp,
    twinHelpRoot: [twinHelp[0], { type: 'twinRetry', correct: 'resolveRoot' }],
    resolve: [resolve({ mis: 'moleratio', path: 'km-mole-slip', skills: [{ id: 'km.f4.c3', delta: 15 }], recheck: L('Friday', 'Jumaat'), marks: 3 })],
    resolveRoot: [resolve({ mis: 'moleratio', path: 'km-mole-root', rootFixed: true, skills: [{ id: 'km.f4.c3', delta: 18 }, { id: 'km.f4.c6', delta: 6 }], recheck: L('Friday', 'Jumaat'), marks: 3 })],
  }
}

function flowRedox(q) {
  const T = twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })
  const twinHelp = [
    ai('More negative E° (−2.38 V for Mg) = oxidised = **Anode**. And `E°_cell = (+0.80) − (−2.38)`.', 'Nilai E° lebih negatif (−2.38 V bagi Mg) = dioksidakan = **Anod**. Dan `E°_sel = (+0.80) − (−2.38)`.'),
    { type: 'twinRetry' },
  ]
  return {
    start: [
      ai('Voltaic vs electrolytic cell terminals catch almost everyone in Form 5! Let’s check which rule tripped you up.', 'Terminal sel kimia vs sel elektrolisis memang memerangkap ramai murid Tingkatan 5! Jom semak bahagian mana yang mengelirukan.'),
      probe(
        L('At the ANODE of ANY cell (voltaic OR electrolytic), which process ALWAYS happens?', 'Di ANOD bagi MANA-MANA sel (sel kimia ATAU sel elektrolisis), proses apakah yang SENTIASA berlaku?'),
        [opt(L('Oxidation (loss of electrons)', 'Pengoksidaan (kehilangan elektron)'), true), opt(L('Reduction (gain of electrons)', 'Penurunan (penerimaan elektron)'))],
        { correct: 'polarity', wrong: 'anox' },
        { diagnostic: true },
      ),
    ],
    polarity: [
      diag('slip', L('AN OX is solid — it was just the +/- terminal sign!', 'Konsep ANOD = Pengoksidaan kukuh — cuma keliru tanda terminal +/-!'), L('In a **voltaic cell** (battery), the anode produces electrons so it is the **negative (−)** terminal. In an **electrolytic cell**, the anode is wired to the battery’s **positive (+)** terminal.', 'Dalam **sel kimia**, anod membebaskan elektron maka ia **terminal negatif (−)**. Dalam **sel elektrolisis**, anod disambung ke **terminal positif (+)** bateri.')),
      compare(
        { label: L('Electrolytic Cell', 'Sel Elektrolisis'), expr: L('Anode = (+)', 'Anod = (+)'), calc: L('Oxidation still at Anode', 'Pengoksidaan tetap di Anod'), ok: false },
        { label: L('Voltaic Cell (Daniell)', 'Sel Kimia (Daniell)'), expr: L('Anode = (−)', 'Anod = (−)'), calc: L('Zn releases e⁻ → (−) terminal', 'Zn bebas e⁻ → terminal (−)'), ok: true },
        L('AN OX & RED CAT never change — only the (+/-) sign flips between cell types!', 'ANOD = Pengoksidaan & KATOD = Penurunan tidak pernah berubah — hanya tanda (+/-) bertukar!'),
      ),
      choices([L('Try a twin question 💪', 'Cuba soalan kembar 💪'), 'twin']),
    ],
    anox: [
      rootmap([
        node(L('Voltaic cell E° & terminals', 'Voltan E° & terminal sel kimia'), L('Form 5 · SK 1.3', 'T5 · SK 1.3'), 'here'),
        node(L('Electron transfer in redox', 'Pemindahan elektron dalam redoks'), L('Form 5 · SK 1.1', 'T5 · SK 1.1'), 'link'),
        node(L('Ion formation (metals donate e⁻)', 'Pembentukan ion (logam derma e⁻)'), L('Form 4 · Ch 5 Bonding', 'T4 · Bab 5 Ikatan Kimia'), 'root'),
      ], L('More reactive metal donates electrons (Oxidation) → always the Anode.', 'Logam lebih reaktif menderma elektron (Pengoksidaan) → sentiasa Anod.')),
      steps(L('Lock in the 2 golden rules', 'Kunci 2 peraturan emas Redoks'), [
        [L('AN OX · RED CAT', 'ANOD = Pengoksidaan · KATOD = Penurunan'), L('True in EVERY electrochemical cell', 'Benar dalam SEMUA sel elektrokimia')],
        [L('More negative E° → Oxidation (Anode)', 'E° lebih negatif → Pengoksidaan (Anod)')],
        ['E°_cell = E°(cathode) − E°(anode) = +0.34 − (−0.76) = +1.10 V'],
      ]),
      choices([L('Got it — test me! 💪', 'Faham — uji saya! 💪'), 'twin']),
    ],
    twin: [ai('Exam-style twin question:', 'Soalan kembar gaya SPM:'), T],
    twinHelp,
    resolve: [resolve({ mis: 'redoxcell', path: 'km-redox', rootFixed: true, skills: [{ id: 'km.f5.c1', delta: 16 }], recheck: L('Monday', 'Isnin'), marks: 3 })],
  }
}

/* ---------------- Micro-lessons (4-min story cards) ---------------- */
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

/* ---------------- Adaptive Onboarding Warm-up (KSSM Kimia) ---------------- */
const warmup = {
  start: 'w2',
  items: {
    w1: {
      level: 1, skill: 'km.f4.c2',
      prompt: L('An atom has 11 protons and 12 neutrons. What is its electron arrangement?', 'Suatu atom mempunyai 11 proton dan 12 neutron. Apakah susunan elektronnya?'),
      options: [{ text: '2.8.1', correct: true }, { text: '2.8.2' }, { text: '2.8.8.5' }],
      up: 'w2', down: 'w1b',
    },
    w1b: {
      level: 1, skill: 'km.f4.c5',
      prompt: L('Ionic bonds are formed by electron transfer between…', 'Ikatan ion terbentuk melalui pemindahan elektron antara…'),
      options: [{ text: L('Metal and non-metal atoms', 'Atom logam dan bukan logam'), correct: true }, { text: L('Two non-metal atoms', 'Dua atom bukan logam') }],
      up: 'w1', down: 'w1',
    },
    w2: {
      level: 2, skill: 'km.f4.c3', math: 'n = {m}/{MM}',
      prompt: L('How many moles are in 12 g of Magnesium? (RAM: Mg = 24)', 'Berapakah bilangan mol dalam 12 g Magnesium? (JAR: Mg = 24)'),
      options: [{ text: '0.5 mol', correct: true }, { text: '2.0 mol' }, { text: '288 mol' }],
      up: 'w3', down: 'w1',
    },
    w3: {
      level: 3, skill: 'km.f4.c6',
      prompt: L('Which solution has the lowest pH at 0.1 mol dm⁻³?', 'Larutan manakah mempunyai nilai pH paling rendah pada kepekatan 0.1 mol dm⁻³?'),
      options: [{ text: 'H₂SO₄', correct: true }, { text: 'CH₃COOH' }, { text: 'NH₃' }],
      up: 'w4', down: 'w2',
    },
    w4: {
      level: 3, skill: 'km.f5.c1',
      prompt: L('In KMnO₄, what is the oxidation number of Mn?', 'Dalam KMnO₄, berapakah nombor pengoksidaan bagi Mn?'),
      options: [{ text: '+7', correct: true }, { text: '+6' }, { text: '+4' }],
      up: 'w3', down: 'w2',
    },
  },
}

/* ---------------- KSSM Kimia Understanding Map (Form 4 → Form 5) ---------------- */
const map = {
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

const subjects = [
  {
    id: 'km',
    mastery: 68,
    trend: +6,
    current: L('F5 Ch 1 · Redox Equilibrium & F4 Ch 3 · Mole Concept', 'T5 Bab 1 · Keseimbangan Redoks & T4 Bab 3 · Konsep Mol'),
    map: true,
    grade: { now: 'B+', target: 'A', confidence: 0.78 },
    topics: KIMIA_CHAPTERS,
  },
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
    items: ['b6_1', 'b6_4', 'b6_9', 'b6_10', 'b6_12', 'b6_15'],
    minutes: 8,
    reasons: [
      { tag: 'advance', text: L('Focus topic: Form 4 Ch 6 · Acid, Base and Salt', 'Topik fokus: T4 Bab 6 · Asid, Bes dan Garam') },
      { tag: 'repair', text: L('High-yield SPM Salts: Solubility, Preparation, Heat & Qualitative Analysis', 'Tumpuan Garam SPM: Keterlarutan, Penyediaan, Haba & Analisis Kualitatif') },
    ],
  },
  thenNow: [
    {
      ago: L('6 weeks ago', '6 minggu lalu'),
      skill: L('Kimia KSSM · Overall', 'Kimia KSSM · Keseluruhan'),
      then: L('Predicted grade: C+ (struggling on calculations)', 'Ramalan gred: C+ (lemah soalan pengiraan)'),
      thenMath: 'C+',
      now: L('Predicted grade now: B+ (A within reach)', 'Ramalan gred kini: B+ (A dalam jangkauan)'),
      nowStat: 'B+',
    },
    {
      ago: L('3 weeks ago', '3 minggu lalu'),
      skill: L('Chemical Formulae & Ions (F4 Ch 3 & 5)', 'Formula Kimia & Ion (T4 Bab 3 & 5)'),
      then: L('Swapped ion charges in 4 of 10 formulae', 'Tersilap cas ion dalam 4 daripada 10 formula'),
      thenMath: '4/10',
      now: L('14 consecutive ionic formulae balanced cleanly', '14 formula ion berturut-turut tepat'),
      nowStat: '14/14',
    },
    {
      ago: L('2 weeks ago', '2 minggu lalu'),
      skill: L('Salt Preparation & Qualitative Analysis (F4 Ch 6)', 'Penyediaan Garam & Analisis Kualitatif (T4 Bab 6)'),
      then: L('Mixed up soluble vs precipitation methods: 45%', 'Keliru kaedah garam terlarutkan vs pemendakan: 45%'),
      thenMath: '45%',
      now: L('Now 68% — TP3 → TP4', 'Kini 68% — TP3 → TP4'),
      nowStat: '68%',
    },
  ],
  flows: { mole: flowMole, redox: flowRedox },
  trend: [51, 54, 56, 59, 61, 64, 66, 68],
  fading: [
    { skill: 'km.f4.c6', strength: 58 },
    { skill: 'km.f4.c7', strength: 64 },
  ],
  exam: { name: L('SPM Kimia (4541)', 'SPM Kimia (4541)'), days: 92, readiness: 68, spm: true },
  mission: { goal: 200, label: L('5 Sains 1: fix 200 Kimia misconceptions before SPM', '5 Sains 1: baiki 200 salah faham Kimia sebelum SPM') },
  teacherTask: { from: 'Cikgu Farah', title: L('KSSM Kimia · Mole Concept & Redox Drill', 'Kimia KSSM · Latih Tubi Konsep Mol & Redoks'), due: L('Due Monday', 'Hantar Isnin'), total: 12, done: 5 },
  seed: () => ({
    skills: {
      'km.f4.c1': 88,
      'km.f4.c2': 82,
      'km.f4.c3': 52,
      'km.f4.c4': 76,
      'km.f4.c5': 74,
      'km.f4.c6': 63,
      'km.f4.c7': 70,
      'km.f4.c8': 79,
      'km.f5.c1': 56,
      'km.f5.c2': 62,
      'km.f5.c3': 58,
      'km.f5.c4': 68,
      'km.f5.c5': 72,
    },
    mis: { saltsolubility: 'active', heatcolour: 'active', iontest: 'checking', acidstrength: 'checking', ioncharge: 'fixed' },
    sessionDone: false,
    sessionsCompleted: 36,
    answered: 640,
    firstTry: 468,
    calib: { sureRight: 62, sureWrong: 10, unsureRight: 13, unsureWrong: 15 },
    rhythm: [true, true, true, true, false, false, false],
    minutes: 430,
    mistakes: [
      { qid: 'b6_9', mis: 'saltsolubility', skill: 'km.f4.c6', at: Date.now() - 86400000, status: 'new' },
      { qid: 'b6_12', mis: 'heatcolour', skill: 'km.f4.c6', at: Date.now() - 2 * 86400000, status: 'new' },
    ],
    fixedToday: [],
    paths: [],
    stickers: [],
    lastSession: null,
    classMission: 174,
    hintsUsed: 42,
    independence: 81,
  }),
}

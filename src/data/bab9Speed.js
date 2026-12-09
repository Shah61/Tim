import { L } from './dsl.js'

/* ================================================================
   REDOX SPEED QUIZ — KSSM KIMIA T5: BAB 1: REDOX EQUILIBRIUM
   Built from small tables so each item is one quick fact.
   Set ids carry the b9_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB9_SPEED_SETS = [
  { id: 'b9_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b9_oxno', label: L('Oxidation numbers', 'Nombor pengoksidaan'), sub: L('Find the number', 'Cari nombornya') },
  { id: 'b9_react', label: L('Will it react?', 'Adakah ia bertindak balas?'), sub: L('Use the E° values', 'Guna nilai E°') },
  { id: 'b9_prod', label: L('Electrolysis products', 'Hasil elektrolisis'), sub: L('What forms at each electrode?', 'Apakah terbentuk di setiap elektrod?') },
  { id: 'b9_rust', label: L('Faster or slower rusting?', 'Pengaratan cepat atau perlahan?'), sub: L('Protecting iron', 'Melindungi besi') },
]

const opts = (right, wrong) => [{ key: 'ok', label: right }, ...wrong.map((w, i) => ({ key: 'w' + i, label: w }))]

/* --- Oxidation numbers: [element en, element ms, formula, answer, wrong[], working] --- */
const OXNO = [
  ['S', 'S', 'SO₂', '+4', ['+2', '+6', '−2'], 'x + 2(−2) = 0'],
  ['S', 'S', 'H₂SO₄', '+6', ['+4', '+2', '−2'], '2(+1) + x + 4(−2) = 0'],
  ['C', 'C', 'CO₃²⁻', '+4', ['+6', '+2', '−2'], 'x + 3(−2) = −2'],
  ['N', 'N', 'NO₃⁻', '+5', ['+3', '+6', '−1'], 'x + 3(−2) = −1'],
  ['N', 'N', 'NH₃', '−3', ['+3', '0', '+1'], 'x + 3(+1) = 0'],
  ['Mn', 'Mn', 'KMnO₄', '+7', ['+4', '+2', '+6'], '+1 + x + 4(−2) = 0'],
  ['Mn', 'Mn', 'MnO₂', '+4', ['+2', '+7', '+3'], 'x + 2(−2) = 0'],
  ['Cr', 'Cr', 'Cr₂O₇²⁻', '+6', ['+12', '+7', '+3'], '2x + 7(−2) = −2'],
  ['Cl', 'Cl', 'KClO', '+1', ['−1', '+3', '+5'], '+1 + x + (−2) = 0'],
  ['Br', 'Br', 'BrO₃⁻', '+5', ['+3', '−1', '+6'], 'x + 3(−2) = −1'],
  ['H', 'H', 'NaH', '−1', ['+1', '0', '−2'], '+1 + x = 0'],
  ['O', 'O', 'H₂O₂', '−1', ['−2', '+1', '0'], '2(+1) + 2x = 0'],
  ['Fe', 'Fe', 'Fe₂O₃', '+3', ['+2', '+6', '0'], '2x + 3(−2) = 0'],
  ['Fe', 'Fe', 'FeSO₄', '+2', ['+3', '+6', '0'], 'x + (−2) = 0'],
  ['Cu', 'Cu', 'Cu₂O', '+1', ['+2', '0', '−1'], '2x + (−2) = 0'],
  ['Cl', 'Cl', 'Cl₂', '0', ['−1', '+1', '+2'], ['An element on its own is 0', 'Unsur bebas ialah 0']],
]

/* --- Will it react? [en, ms, yes, why en, why ms] --- */
const REACT = [
  ['Zn + CuSO₄(aq)', 'Zn + CuSO₄(ak)', true, 'Zn (−0.76 V) is more negative than Cu (+0.34 V).', 'Zn (−0.76 V) lebih negatif daripada Cu (+0.34 V).'],
  ['Cu + ZnSO₄(aq)', 'Cu + ZnSO₄(ak)', false, 'Cu (+0.34 V) cannot reduce Zn²⁺ (−0.76 V).', 'Cu (+0.34 V) tidak dapat menurunkan Zn²⁺ (−0.76 V).'],
  ['Cu + AgNO₃(aq)', 'Cu + AgNO₃(ak)', true, 'Ag⁺ (+0.80 V) is a stronger oxidising agent than Cu²⁺.', 'Ag⁺ (+0.80 V) agen pengoksidaan lebih kuat daripada Cu²⁺.'],
  ['Cu + Mg(NO₃)₂(aq)', 'Cu + Mg(NO₃)₂(ak)', false, 'Mg²⁺ (−2.38 V) is too weak an oxidising agent.', 'Mg²⁺ (−2.38 V) agen pengoksidaan terlalu lemah.'],
  ['Mg + FeSO₄(aq)', 'Mg + FeSO₄(ak)', true, 'Mg (−2.38 V) is more negative than Fe (−0.44 V).', 'Mg (−2.38 V) lebih negatif daripada Fe (−0.44 V).'],
  ['Fe + AgNO₃(aq)', 'Fe + AgNO₃(ak)', true, 'Fe (−0.44 V) reduces Ag⁺ (+0.80 V).', 'Fe (−0.44 V) menurunkan Ag⁺ (+0.80 V).'],
  ['Ag + CuSO₄(aq)', 'Ag + CuSO₄(ak)', false, 'Ag (+0.80 V) is more positive than Cu (+0.34 V).', 'Ag (+0.80 V) lebih positif daripada Cu (+0.34 V).'],
  ['Pb + CuSO₄(aq)', 'Pb + CuSO₄(ak)', true, 'Pb (−0.13 V) is more negative than Cu (+0.34 V).', 'Pb (−0.13 V) lebih negatif daripada Cu (+0.34 V).'],
  ['Pb + ZnSO₄(aq)', 'Pb + ZnSO₄(ak)', false, 'Pb (−0.13 V) is less negative than Zn (−0.76 V).', 'Pb (−0.13 V) kurang negatif daripada Zn (−0.76 V).'],
  ['Cl₂(aq) + KBr(aq)', 'Cl₂(ak) + KBr(ak)', true, 'Cl₂ (+1.36 V) is stronger than Br₂ (+1.07 V).', 'Cl₂ (+1.36 V) lebih kuat daripada Br₂ (+1.07 V).'],
  ['Br₂(aq) + KCl(aq)', 'Br₂(ak) + KCl(ak)', false, 'Br₂ (+1.07 V) is weaker than Cl₂ (+1.36 V).', 'Br₂ (+1.07 V) lebih lemah daripada Cl₂ (+1.36 V).'],
  ['Br₂(aq) + KI(aq)', 'Br₂(ak) + KI(ak)', true, 'Br₂ (+1.07 V) is stronger than I₂ (+0.54 V).', 'Br₂ (+1.07 V) lebih kuat daripada I₂ (+0.54 V).'],
  ['I₂(aq) + KBr(aq)', 'I₂(ak) + KBr(ak)', false, 'I₂ (+0.54 V) is the weakest of the three halogens.', 'I₂ (+0.54 V) paling lemah antara tiga halogen.'],
  ['Br₂ water + FeSO₄(aq)', 'Air Br₂ + FeSO₄(ak)', true, 'Br₂ (+1.07 V) beats Fe³⁺/Fe²⁺ (+0.77 V).', 'Br₂ (+1.07 V) mengatasi Fe³⁺/Fe²⁺ (+0.77 V).'],
  ['I₂(aq) + FeSO₄(aq)', 'I₂(ak) + FeSO₄(ak)', false, 'I₂ (+0.54 V) is below Fe³⁺/Fe²⁺ (+0.77 V).', 'I₂ (+0.54 V) di bawah Fe³⁺/Fe²⁺ (+0.77 V).'],
  ['Zn powder + FeCl₃(aq)', 'Serbuk Zn + FeCl₃(ak)', true, 'Zn (−0.76 V) reduces Fe³⁺ (+0.77 V) to Fe²⁺.', 'Zn (−0.76 V) menurunkan Fe³⁺ (+0.77 V) kepada Fe²⁺.'],
]
const YN = [
  { key: 'y', label: L('Reacts', 'Bertindak balas') },
  { key: 'n', label: L('No reaction', 'Tiada tindak balas') },
]

/* --- Electrolysis products: [en, ms, right, wrong[], why en, why ms] --- */
const PROD = [
  ['Molten PbBr₂: anode', 'Leburan PbBr₂: anod', ['Bromine', 'Bromin'], [['Oxygen', 'Oksigen'], ['Lead', 'Plumbum'], ['Hydrogen', 'Hidrogen']], '2Br⁻ → Br₂ + 2e⁻', '2Br⁻ → Br₂ + 2e⁻'],
  ['Molten PbBr₂: cathode', 'Leburan PbBr₂: katod', ['Lead', 'Plumbum'], [['Hydrogen', 'Hidrogen'], ['Bromine', 'Bromin'], ['Oxygen', 'Oksigen']], 'Pb²⁺ + 2e⁻ → Pb', 'Pb²⁺ + 2e⁻ → Pb'],
  ['CuSO₄(aq), carbon: anode', 'CuSO₄(ak), karbon: anod', ['Oxygen', 'Oksigen'], [['Sulphur dioxide', 'Sulfur dioksida'], ['Copper', 'Kuprum'], ['Hydrogen', 'Hidrogen']], 'OH⁻ is discharged, not SO₄²⁻.', 'OH⁻ dinyahcas, bukan SO₄²⁻.'],
  ['CuSO₄(aq), carbon: cathode', 'CuSO₄(ak), karbon: katod', ['Copper', 'Kuprum'], [['Hydrogen', 'Hidrogen'], ['Oxygen', 'Oksigen'], ['Sulphur', 'Sulfur']], 'Cu²⁺ (+0.34 V) beats H⁺ (0.00 V).', 'Cu²⁺ (+0.34 V) mengatasi H⁺ (0.00 V).'],
  ['CuSO₄(aq), copper: anode', 'CuSO₄(ak), kuprum: anod', ['Anode dissolves (Cu²⁺)', 'Anod melarut (Cu²⁺)'], [['Oxygen', 'Oksigen'], ['Copper deposit', 'Enapan kuprum'], ['Hydrogen', 'Hidrogen']], 'An active anode ionises: Cu → Cu²⁺ + 2e⁻.', 'Anod aktif mengion: Cu → Cu²⁺ + 2e⁻.'],
  ['HCl 1.0 mol dm⁻³, carbon: anode', 'HCl 1.0 mol dm⁻³, karbon: anod', ['Chlorine', 'Klorin'], [['Oxygen', 'Oksigen'], ['Hydrogen', 'Hidrogen'], ['Hydrogen chloride', 'Hidrogen klorida']], 'Cl⁻ is concentrated.', 'Cl⁻ pekat.'],
  ['HCl 0.0001 mol dm⁻³, carbon: anode', 'HCl 0.0001 mol dm⁻³, karbon: anod', ['Oxygen', 'Oksigen'], [['Chlorine', 'Klorin'], ['Hydrogen', 'Hidrogen'], ['Water', 'Air']], 'Cl⁻ is too dilute, so OH⁻ is discharged.', 'Cl⁻ terlalu cair, jadi OH⁻ dinyahcas.'],
  ['HCl(aq), carbon: cathode', 'HCl(ak), karbon: katod', ['Hydrogen', 'Hidrogen'], [['Chlorine', 'Klorin'], ['Oxygen', 'Oksigen'], ['Water', 'Air']], '2H⁺ + 2e⁻ → H₂', '2H⁺ + 2e⁻ → H₂'],
  ['NaCl(aq), carbon: cathode', 'NaCl(ak), karbon: katod', ['Hydrogen', 'Hidrogen'], [['Sodium', 'Natrium'], ['Chlorine', 'Klorin'], ['Oxygen', 'Oksigen']], 'H⁺ (0.00 V) beats Na⁺ (−2.71 V).', 'H⁺ (0.00 V) mengatasi Na⁺ (−2.71 V).'],
  ['KNO₃(aq), carbon: anode', 'KNO₃(ak), karbon: anod', ['Oxygen', 'Oksigen'], [['Nitrogen dioxide', 'Nitrogen dioksida'], ['Potassium', 'Kalium'], ['Hydrogen', 'Hidrogen']], 'OH⁻ is discharged, not NO₃⁻.', 'OH⁻ dinyahcas, bukan NO₃⁻.'],
  ['CuCl₂ 1.0 mol dm⁻³, carbon: anode', 'CuCl₂ 1.0 mol dm⁻³, karbon: anod', ['Chlorine', 'Klorin'], [['Oxygen', 'Oksigen'], ['Copper', 'Kuprum'], ['Hydrogen', 'Hidrogen']], 'Yellowish-green Cl₂: Cl⁻ is concentrated.', 'Cl₂ kuning kehijauan: Cl⁻ pekat.'],
  ['CuCl₂ 0.0001 mol dm⁻³, carbon: anode', 'CuCl₂ 0.0001 mol dm⁻³, karbon: anod', ['Oxygen', 'Oksigen'], [['Chlorine', 'Klorin'], ['Copper', 'Kuprum'], ['Hydrogen', 'Hidrogen']], 'Very dilute: OH⁻ is discharged.', 'Sangat cair: OH⁻ dinyahcas.'],
  ['Molten Al₂O₃: cathode', 'Leburan Al₂O₃: katod', ['Aluminium', 'Aluminium'], [['Oxygen', 'Oksigen'], ['Hydrogen', 'Hidrogen'], ['Carbon', 'Karbon']], 'Al³⁺ + 3e⁻ → Al', 'Al³⁺ + 3e⁻ → Al'],
  ['Molten Al₂O₃: anode', 'Leburan Al₂O₃: anod', ['Oxygen', 'Oksigen'], [['Aluminium', 'Aluminium'], ['Hydrogen', 'Hidrogen'], ['Fluorine', 'Fluorin']], '2O²⁻ → O₂ + 4e⁻', '2O²⁻ → O₂ + 4e⁻'],
]

/* --- Rusting: [en, ms, faster?, why en, why ms] --- */
const RUST = [
  ['Iron touching magnesium', 'Besi bersentuhan dengan magnesium', false, 'Mg is more electropositive, so Mg corrodes instead.', 'Mg lebih elektropositif, jadi Mg terkakis.'],
  ['Iron touching copper', 'Besi bersentuhan dengan kuprum', true, 'Iron is more electropositive than copper.', 'Ferum lebih elektropositif daripada kuprum.'],
  ['Iron touching zinc', 'Besi bersentuhan dengan zink', false, 'Zn is more electropositive than Fe.', 'Zn lebih elektropositif daripada Fe.'],
  ['Iron touching tin', 'Besi bersentuhan dengan stanum', true, 'Fe loses electrons to the less electropositive tin.', 'Fe kehilangan elektron kepada stanum yang kurang elektropositif.'],
  ['Iron touching aluminium', 'Besi bersentuhan dengan aluminium', false, 'Al is more electropositive than Fe.', 'Al lebih elektropositif daripada Fe.'],
  ['Iron touching lead', 'Besi bersentuhan dengan plumbum', true, 'Lead is less electropositive than iron.', 'Plumbum kurang elektropositif daripada ferum.'],
  ['Iron in salt water', 'Besi dalam air masin', true, 'Salt water is a better electrolyte.', 'Air masin elektrolit yang lebih baik.'],
  ['Iron in acid rain', 'Besi dalam hujan asid', true, 'Acid adds ions, so it is a better electrolyte.', 'Asid menambah ion, jadi elektrolit lebih baik.'],
  ['Painted iron gate', 'Pagar besi yang dicat', false, 'Paint keeps air and water away.', 'Cat menghalang udara dan air.'],
  ['Greased bicycle chain', 'Rantai basikal yang digris', false, 'Grease keeps air and water away.', 'Gris menghalang udara dan air.'],
  ['Galvanised iron, scratched', 'Besi tergalvani yang tercalar', false, 'The zinc is still sacrificed first.', 'Zink masih dikorbankan dahulu.'],
  ['Dented tin-plated can', 'Tin bersalut stanum yang kemik', true, 'Exposed iron loses electrons to tin.', 'Besi yang terdedah kehilangan elektron kepada stanum.'],
  ['Ship hull with magnesium blocks', 'Badan kapal dengan blok magnesium', false, 'Sacrificial protection.', 'Perlindungan korban.'],
  ['Stainless steel spoon', 'Sudu keluli nirkarat', false, 'Chromium and nickel stop rusting.', 'Kromium dan nikel menghalang pengaratan.'],
]
const FS = [
  { key: 'f', label: L('Faster', 'Lebih cepat') },
  { key: 's', label: L('Slower', 'Lebih perlahan') },
]

export const BAB9_SPEED = [
  ...OXNO.map(([en, ms, fml, ans, wrong, w], i) => ({
    id: 'b9s_oxno_' + i,
    set: 'b9_oxno',
    prompt: L(`${en} in ${fml}`, `${ms} dalam ${fml}`),
    ask: L('Oxidation number?', 'Nombor pengoksidaan?'),
    choices: opts(ans, wrong),
    answer: 'ok',
    why: Array.isArray(w) ? L(w[0], w[1]) : `${w} → x = ${ans}`,
  })),
  ...REACT.map(([en, ms, yes, wen, wms], i) => ({
    id: 'b9s_react_' + i,
    set: 'b9_react',
    prompt: L(en, ms),
    ask: L('Reaction or no reaction?', 'Bertindak balas atau tidak?'),
    choices: YN,
    answer: yes ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
  ...PROD.map(([en, ms, right, wrong, wen, wms], i) => ({
    id: 'b9s_prod_' + i,
    set: 'b9_prod',
    prompt: L(en, ms),
    ask: L('What is formed?', 'Apakah yang terbentuk?'),
    choices: opts(L(...right), wrong.map((x) => L(...x))),
    answer: 'ok',
    why: L(wen, wms),
  })),
  ...RUST.map(([en, ms, faster, wen, wms], i) => ({
    id: 'b9s_rust_' + i,
    set: 'b9_rust',
    prompt: L(en, ms),
    ask: L('Rusting faster or slower than plain iron?', 'Berkarat lebih cepat atau perlahan daripada besi biasa?'),
    choices: FS,
    answer: faster ? 'f' : 's',
    why: L(wen, wms),
    fixed: true,
  })),
]

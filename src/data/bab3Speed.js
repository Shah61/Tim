import { L } from './dsl.js'

/* ================================================================
   MOLE SPEED QUIZ — KSSM KIMIA T4 · BAB 3: THE MOLE CONCEPT, CHEMICAL FORMULA AND EQUATION
   Built from small tables so each item is one quick fact.
   Set ids carry the b3_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB3_SPEED_SETS = [
  { id: 'b3_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b3_rmm', label: L('Relative mass', 'Jisim relatif'), sub: L('Add up the RAMs', 'Tambah JAR') },
  { id: 'b3_conv', label: L('Mole maths', 'Kira mol'), sub: L('Mass, volume and particles', 'Jisim, isi padu dan zarah') },
  { id: 'b3_ion', label: L('Ionic formula', 'Formula ion'), sub: L('Balance the charges', 'Imbangkan cas') },
  { id: 'b3_bal', label: L('Balanced?', 'Seimbang?'), sub: L('Count the atoms', 'Kira atom') },
]

const opts = (right, wrong) => [{ key: 'ok', label: right }, ...wrong.map((w, i) => ({ key: 'w' + i, label: w }))]

/* --- Relative mass: [formula, value, 3 wrong, working] (RAM: H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32, Cl 35.5, K 39, Ca 40, Cu 64) --- */
const RMM = [
  ['H₂O', '18', ['17', '10', '20'], '2(1) + 16'],
  ['CO₂', '44', ['28', '40', '56'], '12 + 2(16)'],
  ['NH₃', '17', ['15', '18', '42'], '14 + 3(1)'],
  ['CH₄', '16', ['13', '17', '52'], '12 + 4(1)'],
  ['O₂', '32', ['16', '34', '18'], '2(16)'],
  ['NaCl', '58.5', ['58', '35.5', '81.5'], '23 + 35.5'],
  ['HCl', '36.5', ['35.5', '37', '71'], '1 + 35.5'],
  ['MgO', '40', ['24', '56', '32'], '24 + 16'],
  ['CaCO₃', '100', ['68', '84', '120'], '40 + 12 + 3(16)'],
  ['NaOH', '40', ['39', '24', '41'], '23 + 16 + 1'],
  ['H₂SO₄', '98', ['96', '50', '82'], '2(1) + 32 + 4(16)'],
  ['Ca(OH)₂', '74', ['57', '58', '90'], '40 + 2(16 + 1)'],
  ['CuSO₄', '160', ['112', '96', '176'], '64 + 32 + 4(16)'],
  ['Al₂O₃', '102', ['43', '75', '118'], '2(27) + 3(16)'],
  ['KNO₃', '101', ['85', '69', '117'], '39 + 14 + 3(16)'],
  ['C₂H₅OH', '46', ['45', '29', '62'], '2(12) + 6(1) + 16'],
]

/* --- Mole maths: [prompt en, prompt ms, ask key, answer, 3 wrong, working] --- */
const ASK = {
  mol: L('How many moles?', 'Berapa mol?'),
  mass: L('What is the mass?', 'Berapakah jisimnya?'),
  vol: L('What is the volume?', 'Berapakah isi padunya?'),
  num: L('How many particles?', 'Berapa zarah?'),
}
const CONV = [
  ['8 g of O₂ (O = 16)', '8 g O₂ (O = 16)', 'mol', '0.25 mol', ['0.5 mol', '4.0 mol', '0.125 mol'], '8 ÷ 32'],
  ['11 g of CO₂ (C = 12, O = 16)', '11 g CO₂ (C = 12, O = 16)', 'mol', '0.25 mol', ['0.5 mol', '4.0 mol', '2.5 mol'], '11 ÷ 44'],
  ['4.6 g of sodium (Na = 23)', '4.6 g natrium (Na = 23)', 'mol', '0.2 mol', ['2.0 mol', '5.0 mol', '0.1 mol'], '4.6 ÷ 23'],
  ['4 g of H₂ (H = 1)', '4 g H₂ (H = 1)', 'mol', '2 mol', ['4 mol', '1 mol', '0.5 mol'], '4 ÷ 2'],
  ['0.5 mol of H₂O (H = 1, O = 16)', '0.5 mol H₂O (H = 1, O = 16)', 'mass', '9 g', ['18 g', '36 g', '8.5 g'], '0.5 × 18'],
  ['0.1 mol of CaCO₃ (RFM = 100)', '0.1 mol CaCO₃ (JFR = 100)', 'mass', '10 g', ['1 g', '100 g', '1000 g'], '0.1 × 100'],
  ['0.2 mol of NH₃ (N = 14, H = 1)', '0.2 mol NH₃ (N = 14, H = 1)', 'mass', '3.4 g', ['34 g', '0.34 g', '85 g'], '0.2 × 17'],
  ['2 mol of gas at room conditions', '2 mol gas pada keadaan bilik', 'vol', '48 dm³', ['12 dm³', '24 dm³', '44.8 dm³'], '2 × 24'],
  ['0.5 mol of gas at STP', '0.5 mol gas pada STP', 'vol', '11.2 dm³', ['12 dm³', '22.4 dm³', '44.8 dm³'], '0.5 × 22.4'],
  ['3.2 g of O₂ at room conditions (O = 16)', '3.2 g O₂ pada keadaan bilik (O = 16)', 'vol', '2.4 dm³', ['4.8 dm³', '0.1 dm³', '76.8 dm³'], '3.2 ÷ 32 = 0.1 mol; 0.1 × 24'],
  ['6 dm³ of gas at room conditions', '6 dm³ gas pada keadaan bilik', 'mol', '0.25 mol', ['4 mol', '0.5 mol', '144 mol'], '6 ÷ 24'],
  ['120 cm³ of gas at room conditions', '120 cm³ gas pada keadaan bilik', 'mol', '0.005 mol', ['5 mol', '0.05 mol', '0.5 mol'], '120 cm³ = 0.12 dm³; 0.12 ÷ 24'],
  ['0.5 mol of atoms', '0.5 mol atom', 'num', '3.01 × 10²³', ['6.02 × 10²³', '1.204 × 10²⁴', '3.01 × 10²²'], '0.5 × 6.02 × 10²³'],
  ['2 mol of molecules', '2 mol molekul', 'num', '1.204 × 10²⁴', ['6.02 × 10²³', '3.01 × 10²³', '1.204 × 10²³'], '2 × 6.02 × 10²³'],
  ['1.204 × 10²⁴ molecules', '1.204 × 10²⁴ molekul', 'mol', '2 mol', ['0.5 mol', '20 mol', '0.2 mol'], '1.204 × 10²⁴ ÷ 6.02 × 10²³'],
]

/* --- Ionic formula: [name en, name ms, answer, 3 wrong, ions] --- */
const IONF = [
  ['Sodium oxide', 'Natrium oksida', 'Na₂O', ['NaO', 'NaO₂', 'Na₂O₂'], 'Na⁺ and O²⁻'],
  ['Magnesium chloride', 'Magnesium klorida', 'MgCl₂', ['MgCl', 'Mg₂Cl', 'MgCl₃'], 'Mg²⁺ and Cl⁻'],
  ['Aluminium chloride', 'Aluminium klorida', 'AlCl₃', ['AlCl', 'Al₃Cl', 'AlCl₂'], 'Al³⁺ and Cl⁻'],
  ['Magnesium oxide', 'Magnesium oksida', 'MgO', ['Mg₂O', 'MgO₂', 'Mg₂O₂'], 'Mg²⁺ and O²⁻'],
  ['Calcium nitrate', 'Kalsium nitrat', 'Ca(NO₃)₂', ['CaNO₃', 'Ca₂NO₃', 'Ca(NO₃)₃'], 'Ca²⁺ and NO₃⁻'],
  ['Potassium sulphate', 'Kalium sulfat', 'K₂SO₄', ['KSO₄', 'K(SO₄)₂', 'K₃SO₄'], 'K⁺ and SO₄²⁻'],
  ['Ammonium chloride', 'Ammonium klorida', 'NH₄Cl', ['(NH₄)₂Cl', 'NH₄Cl₂', 'NH₃Cl'], 'NH₄⁺ and Cl⁻'],
  ['Zinc hydroxide', 'Zink hidroksida', 'Zn(OH)₂', ['ZnOH', 'ZnOH₂', 'Zn₂OH'], 'Zn²⁺ and OH⁻'],
  ['Iron(III) oxide', 'Ferum(III) oksida', 'Fe₂O₃', ['FeO', 'Fe₃O₂', 'FeO₃'], 'Fe³⁺ and O²⁻'],
  ['Copper(II) sulphate', 'Kuprum(II) sulfat', 'CuSO₄', ['Cu₂SO₄', 'Cu(SO₄)₂', 'Cu₂(SO₄)₃'], 'Cu²⁺ and SO₄²⁻'],
  ['Aluminium sulphate', 'Aluminium sulfat', 'Al₂(SO₄)₃', ['Al₃(SO₄)₂', 'AlSO₄', 'Al(SO₄)₃'], 'Al³⁺ and SO₄²⁻'],
  ['Calcium carbonate', 'Kalsium karbonat', 'CaCO₃', ['Ca₂CO₃', 'Ca(CO₃)₂', 'Ca₂(CO₃)₃'], 'Ca²⁺ and CO₃²⁻'],
  ['Sodium carbonate', 'Natrium karbonat', 'Na₂CO₃', ['NaCO₃', 'Na(CO₃)₂', 'Na₃CO₃'], 'Na⁺ and CO₃²⁻'],
  ['Lead(II) nitrate', 'Plumbum(II) nitrat', 'Pb(NO₃)₂', ['PbNO₃', 'Pb₂NO₃', 'Pb(NO₃)₄'], 'Pb²⁺ and NO₃⁻'],
  ['Ammonium sulphate', 'Ammonium sulfat', '(NH₄)₂SO₄', ['NH₄SO₄', 'NH₄(SO₄)₂', '(NH₄)₃SO₄'], 'NH₄⁺ and SO₄²⁻'],
]

/* --- Balanced? [equation, balanced?, why en, why ms] --- */
const YES_NO = [
  { key: 'y', label: L('Balanced', 'Seimbang') },
  { key: 'n', label: L('Not balanced', 'Tidak seimbang') },
]
const BAL = [
  ['2H₂ + O₂ → 2H₂O', true, 'H: 4 = 4, O: 2 = 2.', 'H: 4 = 4, O: 2 = 2.'],
  ['H₂ + O₂ → H₂O', false, 'O: 2 on the left, 1 on the right.', 'O: 2 di kiri, 1 di kanan.'],
  ['N₂ + 3H₂ → 2NH₃', true, 'N: 2 = 2, H: 6 = 6.', 'N: 2 = 2, H: 6 = 6.'],
  ['N₂ + H₂ → 2NH₃', false, 'H: 2 on the left, 6 on the right.', 'H: 2 di kiri, 6 di kanan.'],
  ['2Mg + O₂ → 2MgO', true, 'Mg: 2 = 2, O: 2 = 2.', 'Mg: 2 = 2, O: 2 = 2.'],
  ['Mg + O₂ → MgO', false, 'O: 2 on the left, 1 on the right.', 'O: 2 di kiri, 1 di kanan.'],
  ['CH₄ + 2O₂ → CO₂ + 2H₂O', true, 'C: 1, H: 4, O: 4 on each side.', 'C: 1, H: 4, O: 4 di setiap sebelah.'],
  ['CH₄ + O₂ → CO₂ + 2H₂O', false, 'O: 2 on the left, 4 on the right.', 'O: 2 di kiri, 4 di kanan.'],
  ['2Na + Cl₂ → 2NaCl', true, 'Na: 2 = 2, Cl: 2 = 2.', 'Na: 2 = 2, Cl: 2 = 2.'],
  ['Na + Cl₂ → NaCl', false, 'Cl: 2 on the left, 1 on the right.', 'Cl: 2 di kiri, 1 di kanan.'],
  ['CaCO₃ → CaO + CO₂', true, 'Ca 1, C 1, O 3 on each side.', 'Ca 1, C 1, O 3 di setiap sebelah.'],
  ['2KClO₃ → 2KCl + 3O₂', true, 'K 2, Cl 2, O 6 on each side.', 'K 2, Cl 2, O 6 di setiap sebelah.'],
  ['2KClO₃ → 2KCl + O₂', false, 'O: 6 on the left, 2 on the right.', 'O: 6 di kiri, 2 di kanan.'],
  ['Zn + 2HCl → ZnCl₂ + H₂', true, 'H: 2 = 2, Cl: 2 = 2.', 'H: 2 = 2, Cl: 2 = 2.'],
  ['Zn + HCl → ZnCl₂ + H₂', false, 'Cl and H: 1 on the left, 2 on the right.', 'Cl dan H: 1 di kiri, 2 di kanan.'],
  ['4Al + 3O₂ → 2Al₂O₃', true, 'Al: 4 = 4, O: 6 = 6.', 'Al: 4 = 4, O: 6 = 6.'],
  ['2Al + 3O₂ → Al₂O₃', false, 'O: 6 on the left, 3 on the right.', 'O: 6 di kiri, 3 di kanan.'],
]

export const BAB3_SPEED = [
  ...RMM.map(([f, v, wrong, w]) => ({
    id: 'b3s_rmm_' + f,
    set: 'b3_rmm',
    prompt: f,
    ask: L('Relative molecular / formula mass?', 'Jisim molekul / formula relatif?'),
    choices: opts(v, wrong),
    answer: 'ok',
    why: L(`${w} = ${v}`, `${w} = ${v}`),
  })),
  ...CONV.map(([en, ms, ask, ans, wrong, w], i) => ({
    id: 'b3s_conv_' + i,
    set: 'b3_conv',
    prompt: L(en, ms),
    ask: ASK[ask],
    choices: opts(ans, wrong),
    answer: 'ok',
    why: L(`${w} = ${ans}`, `${w} = ${ans}`),
  })),
  ...IONF.map(([en, ms, ans, wrong, ions], i) => ({
    id: 'b3s_ion_' + i,
    set: 'b3_ion',
    prompt: L(en, ms),
    ask: L('Which formula?', 'Formula yang mana?'),
    choices: opts(ans, wrong),
    answer: 'ok',
    why: L(`${ions}: charges cancel in ${ans}.`, `${ions.replace(' and ', ' dan ')}: cas seimbang dalam ${ans}.`),
  })),
  ...BAL.map(([eq, yes, wen, wms], i) => ({
    id: 'b3s_bal_' + i,
    set: 'b3_bal',
    prompt: eq,
    ask: L('Is this equation balanced?', 'Adakah persamaan ini seimbang?'),
    choices: YES_NO,
    answer: yes ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
]

import { L } from './dsl.js'

/* ================================================================
   BOND SPEED QUIZ — KSSM KIMIA T4 · BAB 5: CHEMICAL BOND
   Built from small tables so each item is one quick fact.
   Set ids carry the b5_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB5_SPEED_SETS = [
  { id: 'b5_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b5_bond', label: L('Which bond?', 'Ikatan apa?'), sub: L('Ionic, covalent or metallic', 'Ion, kovalen atau logam') },
  { id: 'b5_ion', label: L('Ion charge', 'Cas ion'), sub: L('Which ion does it form?', 'Ion apa yang terbentuk?') },
  { id: 'b5_cond', label: L('Conducts?', 'Mengkonduksi?'), sub: L('Solid, molten or aqueous', 'Pepejal, leburan atau akueus') },
  { id: 'b5_hb', label: L('Hydrogen bond?', 'Ikatan hidrogen?'), sub: L('The F-O-N rule', 'Peraturan F-O-N') },
]

const YES_NO = [
  { key: 'y', label: L('Yes', 'Ya') },
  { key: 'n', label: L('No', 'Tidak') },
]

/* --- Which bond? [formula, en, ms, type] --- */
const BOND_CHOICES = [
  { key: 'ionic', label: L('Ionic', 'Ion') },
  { key: 'cov', label: L('Covalent', 'Kovalen') },
  { key: 'metal', label: L('Metallic', 'Logam') },
]
const BOND_WHY = {
  ionic: L('Metal + non-metal → electrons transferred → ionic.', 'Logam + bukan logam → elektron dipindahkan → ion.'),
  cov: L('Non-metals only → electrons shared → covalent.', 'Bukan logam sahaja → elektron dikongsi → kovalen.'),
  metal: L('A pure metal → positive ions in a sea of electrons → metallic.', 'Logam tulen → ion positif dalam lautan elektron → logam.'),
}
const BONDS = [
  ['NaCl', 'Sodium chloride', 'Natrium klorida', 'ionic'],
  ['MgO', 'Magnesium oxide', 'Magnesium oksida', 'ionic'],
  ['KBr', 'Potassium bromide', 'Kalium bromida', 'ionic'],
  ['CaCl₂', 'Calcium chloride', 'Kalsium klorida', 'ionic'],
  ['Na₂O', 'Sodium oxide', 'Natrium oksida', 'ionic'],
  ['LiF', 'Lithium fluoride', 'Litium fluorida', 'ionic'],
  ['Al₂O₃', 'Aluminium oxide', 'Aluminium oksida', 'ionic'],
  ['CO₂', 'Carbon dioxide', 'Karbon dioksida', 'cov'],
  ['H₂O', 'Water', 'Air', 'cov'],
  ['CH₄', 'Methane', 'Metana', 'cov'],
  ['NH₃', 'Ammonia', 'Ammonia', 'cov'],
  ['Cl₂', 'Chlorine', 'Klorin', 'cov'],
  ['HCl(g)', 'Hydrogen chloride gas', 'Gas hidrogen klorida', 'cov'],
  ['C', 'Diamond', 'Intan', 'cov'],
  ['SO₂', 'Sulphur dioxide', 'Sulfur dioksida', 'cov'],
  ['Cu', 'Copper', 'Kuprum', 'metal'],
  ['Fe', 'Iron', 'Ferum', 'metal'],
  ['Al', 'Aluminium', 'Aluminium', 'metal'],
  ['Mg', 'Magnesium', 'Magnesium', 'metal'],
  ['Zn', 'Zinc', 'Zink', 'metal'],
]

/* --- Ion charge: [symbol, en, ms, arrangement, charge key] --- */
const CHARGE = { p1: '⁺', p2: '²⁺', p3: '³⁺', n1: '⁻', n2: '²⁻', n3: '³⁻' }
const CHARGE_KEYS = Object.keys(CHARGE)
const IONS = [
  ['Na', 'Sodium', 'Natrium', '2.8.1', 'p1'],
  ['K', 'Potassium', 'Kalium', '2.8.8.1', 'p1'],
  ['Li', 'Lithium', 'Litium', '2.1', 'p1'],
  ['Mg', 'Magnesium', 'Magnesium', '2.8.2', 'p2'],
  ['Ca', 'Calcium', 'Kalsium', '2.8.8.2', 'p2'],
  ['Al', 'Aluminium', 'Aluminium', '2.8.3', 'p3'],
  ['O', 'Oxygen', 'Oksigen', '2.6', 'n2'],
  ['S', 'Sulphur', 'Sulfur', '2.8.6', 'n2'],
  ['F', 'Fluorine', 'Fluorin', '2.7', 'n1'],
  ['Cl', 'Chlorine', 'Klorin', '2.8.7', 'n1'],
  ['N', 'Nitrogen', 'Nitrogen', '2.5', 'n3'],
  ['Be', 'Beryllium', 'Berilium', '2.2', 'p2'],
]
const ionWhy = (arr, k) => {
  const n = Number(k[1])
  return k[0] === 'p'
    ? L(`${arr}: lose ${n} valence electron${n > 1 ? 's' : ''} to reach a stable arrangement.`, `${arr}: lepaskan ${n} elektron valens untuk mencapai susunan stabil.`)
    : L(`${arr}: gain ${n} electron${n > 1 ? 's' : ''} to reach an octet.`, `${arr}: terima ${n} elektron untuk mencapai oktet.`)
}

/* --- Conducts electricity? [en, ms, yes?, why en, why ms] --- */
const COND = [
  ['Solid sodium chloride', 'Pepejal natrium klorida', false, 'Ions are fixed in the lattice.', 'Ion tetap dalam kekisi.'],
  ['Molten sodium chloride', 'Leburan natrium klorida', true, 'Melting frees the ions to move.', 'Peleburan membebaskan ion untuk bergerak.'],
  ['Sodium chloride solution', 'Larutan natrium klorida', true, 'Dissolved ions move freely.', 'Ion terlarut bergerak bebas.'],
  ['Solid lead(II) bromide', 'Pepejal plumbum(II) bromida', false, 'Ions are fixed in the lattice.', 'Ion tetap dalam kekisi.'],
  ['Molten lead(II) bromide', 'Leburan plumbum(II) bromida', true, 'Free-moving Pb²⁺ and Br⁻ ions.', 'Ion Pb²⁺ dan Br⁻ bebas bergerak.'],
  ['Copper(II) sulphate solution', 'Larutan kuprum(II) sulfat', true, 'Free-moving Cu²⁺ and SO₄²⁻ ions.', 'Ion Cu²⁺ dan SO₄²⁻ bebas bergerak.'],
  ['Solid copper', 'Pepejal kuprum', true, 'Delocalised electrons carry the charge.', 'Elektron dinyahsetempatkan membawa cas.'],
  ['Mercury (liquid metal)', 'Merkuri (logam cecair)', true, 'A metal: delocalised electrons.', 'Logam: elektron dinyahsetempatkan.'],
  ['Graphite', 'Grafit', true, 'One delocalised electron per carbon moves along the layers.', 'Satu elektron dinyahsetempatkan bagi setiap karbon bergerak di sepanjang lapisan.'],
  ['Diamond', 'Intan', false, 'All 4 electrons of each carbon are in bonds.', 'Kesemua 4 elektron setiap karbon digunakan dalam ikatan.'],
  ['Molten naphthalene', 'Leburan naftalena', false, 'Neutral molecules, no ions.', 'Molekul neutral, tiada ion.'],
  ['Sugar solution', 'Larutan gula', false, 'Sugar dissolves as molecules, not ions.', 'Gula larut sebagai molekul, bukan ion.'],
  ['Ethanol', 'Etanol', false, 'Covalent molecules, no free ions.', 'Molekul kovalen, tiada ion bebas.'],
  ['Hydrogen chloride in water', 'Hidrogen klorida dalam air', true, 'HCl ionises in water into H⁺ and Cl⁻.', 'HCl mengion dalam air menjadi H⁺ dan Cl⁻.'],
  ['Hydrogen chloride in methylbenzene', 'Hidrogen klorida dalam metilbenzena', false, 'No water, so HCl stays as molecules.', 'Tiada air, jadi HCl kekal sebagai molekul.'],
]

/* --- Hydrogen bonds between molecules? [formula, en, ms, yes?, why en, why ms] --- */
const HB = [
  ['H₂O', 'Water', 'Air', true, 'H is bonded to O.', 'H terikat pada O.'],
  ['NH₃', 'Ammonia', 'Ammonia', true, 'H is bonded to N.', 'H terikat pada N.'],
  ['HF', 'Hydrogen fluoride', 'Hidrogen fluorida', true, 'H is bonded to F.', 'H terikat pada F.'],
  ['CH₃OH', 'Methanol', 'Metanol', true, 'The –OH group has H on O.', 'Kumpulan –OH mempunyai H pada O.'],
  ['C₂H₅OH', 'Ethanol', 'Etanol', true, 'The –OH group has H on O.', 'Kumpulan –OH mempunyai H pada O.'],
  ['CH₃COOH', 'Ethanoic acid', 'Asid etanoik', true, 'The –COOH group has H on O.', 'Kumpulan –COOH mempunyai H pada O.'],
  ['CH₄', 'Methane', 'Metana', false, 'H is bonded to C, not F, O or N.', 'H terikat pada C, bukan F, O atau N.'],
  ['HCl', 'Hydrogen chloride', 'Hidrogen klorida', false, 'Cl is not F, O or N.', 'Cl bukan F, O atau N.'],
  ['H₂S', 'Hydrogen sulphide', 'Hidrogen sulfida', false, 'S is not F, O or N.', 'S bukan F, O atau N.'],
  ['CCl₄', 'Tetrachloromethane', 'Tetraklorometana', false, 'No hydrogen at all.', 'Tiada hidrogen langsung.'],
  ['H₂', 'Hydrogen', 'Hidrogen', false, 'H is bonded to H, not F, O or N.', 'H terikat pada H, bukan F, O atau N.'],
  ['C₂H₆', 'Ethane', 'Etana', false, 'H is bonded to C only.', 'H terikat pada C sahaja.'],
]

export const BAB5_SPEED = [
  ...BONDS.map(([f, en, ms, type]) => ({
    id: 'b5s_bond_' + f,
    set: 'b5_bond',
    prompt: L(`${en}, ${f}`, `${ms}, ${f}`),
    ask: L('Which type of bond?', 'Jenis ikatan apa?'),
    choices: BOND_CHOICES,
    answer: type,
    why: BOND_WHY[type],
    fixed: true,
  })),
  ...IONS.map(([sym, en, ms, arr, k], i) => {
    const others = CHARGE_KEYS.filter((c) => c !== k)
    const pick = [0, 2, 4].map((o) => others[(i + o) % others.length])
    return {
      id: 'b5s_ion_' + sym,
      set: 'b5_ion',
      prompt: L(`${en}, ${sym} (${arr})`, `${ms}, ${sym} (${arr})`),
      ask: L('Which ion does it form?', 'Ion apakah yang terbentuk?'),
      choices: [k, ...pick].map((c) => ({ key: c, label: sym + CHARGE[c] })),
      answer: k,
      why: ionWhy(arr, k),
    }
  }),
  ...COND.map(([en, ms, yes, wen, wms], i) => ({
    id: 'b5s_cond_' + i,
    set: 'b5_cond',
    prompt: L(en, ms),
    ask: L('Conducts electricity?', 'Mengkonduksi elektrik?'),
    choices: YES_NO,
    answer: yes ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
  ...HB.map(([f, en, ms, yes, wen, wms]) => ({
    id: 'b5s_hb_' + f,
    set: 'b5_hb',
    prompt: L(`${en}, ${f}`, `${ms}, ${f}`),
    ask: L('Hydrogen bonds between its molecules?', 'Ikatan hidrogen antara molekulnya?'),
    choices: YES_NO,
    answer: yes ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
]

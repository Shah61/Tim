import { L } from './dsl.js'

/* ================================================================
   MATTER & ATOM SPEED QUIZ — KSSM KIMIA T4 · BAB 2: MATTER AND THE ATOMIC STRUCTURE
   Built from small tables so each item is one quick fact.
   Set ids carry the b2_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB2_SPEED_SETS = [
  { id: 'b2_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b2_state', label: L('Solid, liquid or gas?', 'Pepejal, cecair atau gas?'), sub: L('State at room temperature', 'Keadaan pada suhu bilik') },
  { id: 'b2_sci', label: L('Which scientist?', 'Ahli sains mana?'), sub: L('Atomic model history', 'Sejarah model atom') },
  { id: 'b2_count', label: L('Count the particles', 'Kira zarah'), sub: L('Protons, neutrons, electrons', 'Proton, neutron, elektron') },
  { id: 'b2_iso', label: L('Isotopes', 'Isotop'), sub: L('Spot them and their uses', 'Kenal pasti dan kegunaannya') },
]

const opts = (right, wrong) => [{ key: 'ok', label: right }, ...wrong.map((w, i) => ({ key: 'w' + i, label: w }))]

/* --- State at 25 °C: [en name, ms name, m.p., b.p., state] --- */
const STATE_CHOICES = [
  { key: 's', label: L('Solid', 'Pepejal') },
  { key: 'l', label: L('Liquid', 'Cecair') },
  { key: 'g', label: L('Gas', 'Gas') },
]
const STATE = [
  ['Ethanol', 'Etanol', '−117', '78', 'l'],
  ['Water', 'Air', '0', '100', 'l'],
  ['Oxygen', 'Oksigen', '−218', '−183', 'g'],
  ['Sodium chloride', 'Natrium klorida', '801', '1413', 's'],
  ['Naphthalene', 'Naftalena', '80', '218', 's'],
  ['Bromine', 'Bromin', '−7', '59', 'l'],
  ['Chlorine', 'Klorin', '−101', '−34', 'g'],
  ['Mercury', 'Merkuri', '−39', '357', 'l'],
  ['Iron', 'Besi', '1538', '2862', 's'],
  ['Nitrogen', 'Nitrogen', '−210', '−196', 'g'],
  ['Lauric acid', 'Asid laurik', '43', '299', 's'],
  ['Ammonia', 'Ammonia', '−78', '−33', 'g'],
  ['Ethanoic acid', 'Asid etanoik', '17', '118', 'l'],
  ['Sulphur', 'Sulfur', '115', '445', 's'],
  ['Methane', 'Metana', '−182', '−162', 'g'],
  ['Copper', 'Kuprum', '1085', '2562', 's'],
]
const STATE_WHY = {
  s: ['Its melting point is above 25 °C, so it is still solid.', 'Takat leburnya melebihi 25 °C, jadi masih pepejal.'],
  l: ['It has melted (m.p. below 25 °C) but not boiled (b.p. above 25 °C).', 'Ia telah melebur (takat lebur di bawah 25 °C) tetapi belum mendidih (takat didih melebihi 25 °C).'],
  g: ['Its boiling point is below 25 °C, so it is already a gas.', 'Takat didihnya di bawah 25 °C, jadi sudah menjadi gas.'],
}

/* --- Which scientist: [en, ms, right] --- */
const SCI = ['Dalton', 'Thomson', 'Rutherford', 'Bohr', 'Chadwick']
const SCI_NAME = { Dalton: 'John Dalton', Thomson: 'J.J. Thomson', Rutherford: 'Ernest Rutherford', Bohr: 'Niels Bohr', Chadwick: 'James Chadwick' }
const SCI_Q = [
  ['Discovered the electron', 'Menemui elektron', 'Thomson'],
  ['Discovered the neutron', 'Menemui neutron', 'Chadwick'],
  ['Discovered the nucleus', 'Menemui nukleus', 'Rutherford'],
  ['Discovered the proton in the nucleus', 'Menemui proton di dalam nukleus', 'Rutherford'],
  ['Electrons move in shells around the nucleus', 'Elektron bergerak di dalam petala di sekeliling nukleus', 'Bohr'],
  ['Atoms cannot be created, destroyed or divided', 'Atom tidak boleh dicipta, dimusnahkan atau dibahagi', 'Dalton'],
  ['The atom is a positive sphere with electrons in it', 'Atom ialah sfera bercas positif dengan elektron di dalamnya', 'Thomson'],
  ['Almost all the mass of an atom is in the nucleus', 'Hampir seluruh jisim atom bertumpu di nukleus', 'Rutherford'],
  ['The nucleus holds protons and neutrons', 'Nukleus mengandungi proton dan neutron', 'Chadwick'],
  ['Atoms of the same element are alike', 'Atom unsur yang sama adalah serupa', 'Dalton'],
  ['Matter is made of tiny spheres called atoms', 'Jirim terdiri daripada sfera kecil yang dipanggil atom', 'Dalton'],
  ['Neutrons make up almost half the mass of an atom', 'Neutron menyumbang hampir separuh jisim atom', 'Chadwick'],
  ['First model with a nucleus, but no shells yet', 'Model pertama dengan nukleus, tetapi belum ada petala', 'Rutherford'],
  ['First to find a particle smaller than the atom', 'Pertama menemui zarah yang lebih kecil daripada atom', 'Thomson'],
  ['Electron arrangements such as 2.8.1 come from his shells', 'Susunan elektron seperti 2.8.1 berasal daripada petalanya', 'Bohr'],
]

/* --- Count the particles: [en, ms, answer, wrong[], working] --- */
const COUNT = [
  ['Neutrons in ²³₁₁Na', 'Neutron dalam ²³₁₁Na', '12', ['11', '23', '34'], '23 − 11'],
  ['Electrons in ¹⁶₈O', 'Elektron dalam ¹⁶₈O', '8', ['16', '6', '10'], L('electrons = protons', 'elektron = proton')],
  ['Neutrons in ³⁵₁₇Cl', 'Neutron dalam ³⁵₁₇Cl', '18', ['17', '35', '52'], '35 − 17'],
  ['Electrons in Na⁺ (11 protons)', 'Elektron dalam Na⁺ (11 proton)', '10', ['11', '12', '9'], '11 − 1'],
  ['Electrons in O²⁻ (8 protons)', 'Elektron dalam O²⁻ (8 proton)', '10', ['8', '6', '16'], '8 + 2'],
  ['Electrons in Cl⁻ (17 protons)', 'Elektron dalam Cl⁻ (17 proton)', '18', ['17', '16', '35'], '17 + 1'],
  ['Electrons in Mg²⁺ (12 protons)', 'Elektron dalam Mg²⁺ (12 proton)', '10', ['12', '14', '24'], '12 − 2'],
  ['Nucleon number: 13 protons, 14 neutrons', 'Nombor nukleon: 13 proton, 14 neutron', '27', ['13', '14', '1'], '13 + 14'],
  ['Nucleon number: 19 protons, 20 neutrons', 'Nombor nukleon: 19 proton, 20 neutron', '39', ['19', '20', '1'], '19 + 20'],
  ['Neutrons in ⁴⁰₂₀Ca', 'Neutron dalam ⁴⁰₂₀Ca', '20', ['40', '18', '60'], '40 − 20'],
  ['Neutrons in ¹²₆C', 'Neutron dalam ¹²₆C', '6', ['12', '18', '4'], '12 − 6'],
  ['Valence electrons in ²⁷₁₃Al', 'Elektron valens dalam ²⁷₁₃Al', '3', ['13', '8', '5'], '2.8.3'],
  ['Valence electrons in ³²₁₆S', 'Elektron valens dalam ³²₁₆S', '6', ['16', '8', '2'], '2.8.6'],
  ['Valence electrons in ³⁹₁₉K', 'Elektron valens dalam ³⁹₁₉K', '1', ['19', '8', '9'], '2.8.8.1'],
  ['Protons in an atom with electron arrangement 2.8.7', 'Proton dalam atom dengan susunan elektron 2.8.7', '17', ['7', '15', '10'], '2 + 8 + 7'],
  ['Neutrons in ¹⁹⁵₇₈Pt', 'Neutron dalam ¹⁹⁵₇₈Pt', '117', ['78', '195', '273'], '195 − 78'],
]

/* --- Isotopes: uses, then "same element?" pairs --- */
const ISO_MS = { 'Cobalt-60': 'Kobalt-60', 'Iodine-131': 'Iodin-131', 'Phosphorus-32': 'Fosforus-32', 'Uranium-235': 'Uranium-235', 'Carbon-14': 'Karbon-14', 'Lead-210': 'Plumbum-210', 'Hydrogen-3': 'Hidrogen-3', 'Sodium-24': 'Natrium-24' }
const isoL = (n) => L(n, ISO_MS[n])
const USES = [
  ['Killing cancer cells in radiotherapy', 'Membunuh sel kanser dalam radioterapi', 'Cobalt-60', ['Carbon-14', 'Sodium-24', 'Lead-210']],
  ['Sterilising medical equipment', 'Mensterilkan alat perubatan', 'Cobalt-60', ['Phosphorus-32', 'Hydrogen-3', 'Carbon-14']],
  ['Treating hyperthyroidism', 'Merawat hipertiroidisme', 'Iodine-131', ['Cobalt-60', 'Sodium-24', 'Uranium-235']],
  ['Studying plant metabolism', 'Mengkaji metabolisme tumbuhan', 'Phosphorus-32', ['Iodine-131', 'Lead-210', 'Carbon-14']],
  ['Generating electricity in a nuclear power station', 'Menjana elektrik di penjana kuasa nuklear', 'Uranium-235', ['Cobalt-60', 'Hydrogen-3', 'Phosphorus-32']],
  ['Estimating the age of fossils', 'Menganggar umur fosil', 'Carbon-14', ['Lead-210', 'Iodine-131', 'Sodium-24']],
  ['Dating layers of sand and soil up to 80 years', 'Menentukan umur lapisan pasir dan tanah hingga 80 tahun', 'Lead-210', ['Carbon-14', 'Uranium-235', 'Cobalt-60']],
  ['Tracing sewage and liquid waste', 'Mengesan kumbahan dan bahan buangan cecair', 'Hydrogen-3', ['Phosphorus-32', 'Iodine-131', 'Carbon-14']],
  ['Detecting leaks in underground pipes', 'Mengesan kebocoran paip bawah tanah', 'Sodium-24', ['Hydrogen-3', 'Cobalt-60', 'Uranium-235']],
]
const PAIRS = [
  ['¹²₆C and ¹⁴₆C', '¹²₆C dan ¹⁴₆C', true, ['Same proton number (6), different neutrons.', 'Nombor proton sama (6), neutron berbeza.']],
  ['³⁵₁₇Cl and ³⁷₁₇Cl', '³⁵₁₇Cl dan ³⁷₁₇Cl', true, ['Both have 17 protons; 18 and 20 neutrons.', 'Kedua-duanya 17 proton; 18 dan 20 neutron.']],
  ['¹⁴₆C and ¹⁴₇N', '¹⁴₆C dan ¹⁴₇N', false, ['Same nucleon number, but different elements (6 vs 7 protons).', 'Nombor nukleon sama, tetapi unsur berbeza (6 lawan 7 proton).']],
  ['²⁴₁₂Mg and ²⁶₁₂Mg', '²⁴₁₂Mg dan ²⁶₁₂Mg', true, ['Both have 12 protons.', 'Kedua-duanya 12 proton.']],
  ['²³₁₁Na and ²⁴₁₂Mg', '²³₁₁Na dan ²⁴₁₂Mg', false, ['Different proton numbers, so different elements.', 'Nombor proton berbeza, jadi unsur berbeza.']],
  ['Na and Na⁺', 'Na dan Na⁺', false, ['They differ in electrons: an atom and its ion, not isotopes.', 'Bezanya bilangan elektron: atom dan ionnya, bukan isotop.']],
  ['¹₁H and ³₁H', '¹₁H dan ³₁H', true, ['Both hydrogen: 0 and 2 neutrons.', 'Kedua-duanya hidrogen: 0 dan 2 neutron.']],
]
const YN = [
  { key: 'y', label: L('Isotopes', 'Isotop') },
  { key: 'n', label: L('Not isotopes', 'Bukan isotop') },
]

export const BAB2_SPEED = [
  ...STATE.map(([en, ms, mp, bp, st], i) => ({
    id: 'b2s_state_' + i,
    set: 'b2_state',
    prompt: L(`${en}: m.p. ${mp} °C, b.p. ${bp} °C`, `${ms}: takat lebur ${mp} °C, takat didih ${bp} °C`),
    ask: L('State at room temperature (25 °C)?', 'Keadaan pada suhu bilik (25 °C)?'),
    choices: STATE_CHOICES,
    answer: st,
    why: L(...STATE_WHY[st]),
    fixed: true,
  })),
  ...SCI_Q.map(([en, ms, who], i) => ({
    id: 'b2s_sci_' + i,
    set: 'b2_sci',
    prompt: L(en, ms),
    ask: L('Which scientist?', 'Ahli sains yang mana?'),
    choices: opts(SCI_NAME[who], SCI.filter((s) => s !== who).slice(i % 2, (i % 2) + 3).map((s) => SCI_NAME[s])),
    answer: 'ok',
    why: L(`${SCI_NAME[who]}: ${en.toLowerCase()}.`, `${SCI_NAME[who]}: ${ms.toLowerCase()}.`),
  })),
  ...COUNT.map(([en, ms, ans, wrong, w], i) => ({
    id: 'b2s_count_' + i,
    set: 'b2_count',
    prompt: L(en, ms),
    ask: L('How many?', 'Berapa?'),
    choices: opts(ans, wrong),
    answer: 'ok',
    why: typeof w === 'string' ? `${w} = ${ans}` : L(`${w.en} = ${ans}`, `${w.ms} = ${ans}`),
  })),
  ...USES.map(([en, ms, right, wrong], i) => ({
    id: 'b2s_iso_' + i,
    set: 'b2_iso',
    prompt: L(en, ms),
    ask: L('Which isotope?', 'Isotop yang mana?'),
    choices: opts(isoL(right), wrong.map(isoL)),
    answer: 'ok',
    why: L(`${right}: ${en.toLowerCase()}.`, `${ISO_MS[right]}: ${ms.toLowerCase()}.`),
  })),
  ...PAIRS.map(([en, ms, yes, why], i) => ({
    id: 'b2s_pair_' + i,
    set: 'b2_iso',
    prompt: L(en, ms),
    ask: L('Isotopes of the same element?', 'Isotop bagi unsur yang sama?'),
    choices: YN,
    answer: yes ? 'y' : 'n',
    why: L(...why),
    fixed: true,
  })),
]

import { L } from './dsl.js'

/* ================================================================
   CONSUMER CHEMISTRY SPEED QUIZ — KSSM KIMIA T5: BAB 5: CONSUMER AND INDUSTRIAL CHEMISTRY
   Built from small tables so each item is one quick fact.
   Set ids carry the b13_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB13_SPEED_SETS = [
  { id: 'b13_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b13_add', label: L('Which additive type?', 'Jenis bahan tambah?'), sub: L('Food additives by function', 'Bahan tambah mengikut fungsi') },
  { id: 'b13_med', label: L('Which medicine type?', 'Jenis ubat?'), sub: L('Modern medicines', 'Ubat moden') },
  { id: 'b13_clean', label: L('Soap or detergent?', 'Sabun atau detergen?'), sub: L('Cleaning agents', 'Agen pencuci') },
  { id: 'b13_sat', label: L('Saturated or unsaturated?', 'Tepu atau tak tepu?'), sub: L('Oils, fats and fatty acids', 'Minyak, lemak dan asid lemak') },
]

/* --- Food additive type: [additive en, ms, key] --- */
const ADD = [
  ['Sodium nitrite', 'Natrium nitrit', 'pre'], ['Benzoic acid', 'Asid benzoik', 'pre'], ['Sulphur dioxide', 'Sulfur dioksida', 'pre'], ['Vinegar in pickles', 'Cuka dalam jeruk', 'pre'],
  ['Ascorbic acid', 'Asid askorbik', 'ant'], ['Tocopherol', 'Tokoferol', 'ant'], ['Citric acid', 'Asid sitrik', 'ant'],
  ['MSG', 'MSG', 'fla'], ['Aspartame', 'Aspartam', 'fla'], ['Stevia', 'Stevia', 'fla'], ['Ethyl butanoate', 'Etil butanoat', 'fla'],
  ['Lecithin', 'Lesitin', 'emu'], ['Mono- and diglycerides', 'Mono- dan digliserida', 'emu'],
  ['Pectin', 'Pektin', 'sta'], ['Agar', 'Agar', 'sta'],
  ['Starch', 'Kanji', 'thi'], ['Xanthan gum', 'Gam xantan', 'thi'], ['Gelatin', 'Gelatin', 'thi'],
  ['Caramel', 'Karamel', 'col'], ['Azo dye', 'Pewarna azo', 'col'],
]
const ADD_NAME = {
  pre: ['Preservative', 'Pengawet'], ant: ['Antioxidant', 'Pengantioksida'], fla: ['Flavouring', 'Perisa'],
  emu: ['Emulsifier', 'Pengemulsi'], sta: ['Stabiliser', 'Penstabil'], thi: ['Thickener', 'Pemekat'], col: ['Colouring', 'Pewarna'],
}
const ADD_KEYS = Object.keys(ADD_NAME)

/* --- Medicine type: [medicine en, ms, key] --- */
const MED = [
  ['Aspirin', 'Aspirin', 'ana'], ['Paracetamol', 'Parasetamol', 'ana'], ['Codeine', 'Kodeina', 'ana'],
  ['Penicillin', 'Penisilin', 'abx'], ['Streptomycin', 'Streptomisin', 'abx'],
  ['Iodine on a cut', 'Iodin pada luka', 'asp'], ['Hydrogen peroxide on a wound', 'Hidrogen peroksida pada luka', 'asp'], ['Boric acid', 'Asid borik', 'asp'],
  ['Haloperidol', 'Haloperidol', 'psy'], ['Chlorpromazine', 'Klorpromazin', 'psy'], ['Clozapine', 'Klozapin', 'psy'],
  ['Antihistamine', 'Antihistamin', 'all'],
  ['Prednisolone', 'Prednisolon', 'cor'], ['Betamethasone valerate', 'Betametason valerat', 'cor'],
]
const MED_NAME = {
  ana: ['Analgesic', 'Analgesik'], abx: ['Antibiotic', 'Antibiotik'], asp: ['Antiseptic', 'Antiseptik'],
  psy: ['Psychotic medicine', 'Ubat psikotik'], all: ['Antiallergy', 'Antialergi'], cor: ['Corticosteroid', 'Kortikosteroid'],
}
const MED_KEYS = Object.keys(MED_NAME)

/* --- Soap or detergent? [clue en, ms, key] --- */
const CLEAN = [
  ['Made from palm oil and NaOH', 'Dibuat daripada minyak sawit dan NaOH', 's'],
  ['Made from petroleum fractions', 'Dibuat daripada pecahan petroleum', 'd'],
  ['Anion ends in –COO⁻', 'Anion berakhir dengan –COO⁻', 's'],
  ['Anion ends in –OSO₃⁻', 'Anion berakhir dengan –OSO₃⁻', 'd'],
  ['Sodium palmitate', 'Natrium palmitat', 's'],
  ['Sodium laurate', 'Natrium laurat', 's'],
  ['Sodium alkyl sulphate', 'Natrium alkil sulfat', 'd'],
  ['Sodium alkylbenzene sulphonate', 'Natrium alkilbenzena sulfonat', 'd'],
  ['Forms scum in hard water', 'Membentuk kekat dalam air liat', 's'],
  ['Works well in hard water', 'Berkesan dalam air liat', 'd'],
  ['Not effective in acidic water', 'Tidak berkesan dalam air berasid', 's'],
  ['Made by sulphonation then neutralisation', 'Dibuat melalui pensulfonan kemudian peneutralan', 'd'],
  ['Made by saponification', 'Dibuat melalui saponifikasi', 's'],
]
const SD = [
  { key: 's', label: L('Soap', 'Sabun') },
  { key: 'd', label: L('Detergent', 'Detergen') },
]

/* --- Saturated or unsaturated? [clue en, ms, key] --- */
const SAT = [
  ['Palmitic acid', 'Asid palmitik', 's'], ['Lauric acid', 'Asid laurik', 's'], ['Stearic acid', 'Asid stearik', 's'],
  ['Oleic acid', 'Asid oleik', 'u'], ['Linoleic acid', 'Asid linoleik', 'u'], ['Linolenic acid', 'Asid linolenik', 'u'],
  ['Butter', 'Mentega', 's'], ['Margarine after hydrogenation', 'Marjerin selepas penghidrogenan', 's'],
  ['Olive oil', 'Minyak zaitun', 'u'], ['Has C=C in the chain', 'Ada C=C dalam rantai', 'u'],
  ['Only C–C single bonds', 'Hanya ikatan tunggal C–C', 's'], ['Liquid at room temperature', 'Cecair pada suhu bilik', 'u'],
  ['Goes rancid quickly in air', 'Cepat tengik di udara', 'u'],
]
const SU = [
  { key: 's', label: L('Saturated', 'Tepu') },
  { key: 'u', label: L('Unsaturated', 'Tak tepu') },
]

const pick = (keys, k, i) => {
  const others = keys.filter((x) => x !== k)
  return [k, ...[0, 2, 4].map((o) => others[(i + o) % others.length])]
}

export const BAB13_SPEED = [
  ...ADD.map(([en, ms, k], i) => ({
    id: 'b13s_add_' + i,
    set: 'b13_add',
    prompt: L(en, ms),
    ask: L('Which type of food additive?', 'Jenis bahan tambah makanan?'),
    choices: pick(ADD_KEYS, k, i).map((x) => ({ key: x, label: L(...ADD_NAME[x]) })),
    answer: k,
    why: L(...ADD_NAME[k]),
  })),
  ...MED.map(([en, ms, k], i) => ({
    id: 'b13s_med_' + i,
    set: 'b13_med',
    prompt: L(en, ms),
    ask: L('Which type of medicine?', 'Jenis ubat yang mana?'),
    choices: pick(MED_KEYS, k, i).map((x) => ({ key: x, label: L(...MED_NAME[x]) })),
    answer: k,
    why: L(...MED_NAME[k]),
  })),
  ...CLEAN.map(([en, ms, k], i) => ({
    id: 'b13s_clean_' + i,
    set: 'b13_clean',
    prompt: L(en, ms),
    ask: L('Soap or detergent?', 'Sabun atau detergen?'),
    choices: SD,
    answer: k,
    why: k === 's' ? L('Soap: a salt of a fatty acid, RCOO⁻.', 'Sabun: garam asid lemak, RCOO⁻.') : L('Detergent: a salt of a sulphonic acid, from petroleum.', 'Detergen: garam asid sulfonik, daripada petroleum.'),
    fixed: true,
  })),
  ...SAT.map(([en, ms, k], i) => ({
    id: 'b13s_sat_' + i,
    set: 'b13_sat',
    prompt: L(en, ms),
    ask: L('Saturated or unsaturated?', 'Tepu atau tak tepu?'),
    choices: SU,
    answer: k,
    why: k === 's' ? L('Saturated: only C–C single bonds.', 'Tepu: hanya ikatan tunggal C–C.') : L('Unsaturated: has C=C.', 'Tak tepu: ada C=C.'),
    fixed: true,
  })),
]

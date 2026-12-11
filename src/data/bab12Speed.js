import { L } from './dsl.js'

/* ================================================================
   POLYMER SPEED QUIZ — KSSM KIMIA T5: BAB 4: POLYMER
   Built from small tables so each item is one quick fact.
   Set ids carry the b12_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB12_SPEED_SETS = [
  { id: 'b12_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b12_type', label: L('Polymer type', 'Jenis polimer'), sub: L('Thermoplastic, thermoset or elastomer', 'Termoplastik, termoset atau elastomer') },
  { id: 'b12_mono', label: L('Name the monomer', 'Namakan monomer'), sub: L('From the polymer', 'Daripada polimer') },
  { id: 'b12_latex', label: L('Coagulate or not?', 'Menggumpal atau tidak?'), sub: L('What happens to latex', 'Apa berlaku pada lateks') },
  { id: 'b12_rub', label: L('Which rubber?', 'Getah mana?'), sub: L('Synthetic rubbers and their uses', 'Getah sintetik dan kegunaannya') },
]

/* --- Polymer type: [clue en, ms, key] --- */
const TYPE = [
  ['Polyethene', 'Polietena', 'tp'], ['PVC', 'PVC', 'tp'], ['Nylon', 'Nilon', 'tp'], ['Polystyrene', 'Polistirena', 'tp'],
  ['Melts when heated and can be remoulded', 'Melebur apabila dipanaskan dan boleh diacu semula', 'tp'],
  ['No cross-links between chains', 'Tiada rangkai silang antara rantai', 'tp'],
  ['Melamine', 'Melamina', 'ts'], ['Bakelite', 'Bakelit', 'ts'],
  ['Chars when heated', 'Hangus apabila dipanaskan', 'ts'],
  ['Many cross-links; cannot be recycled', 'Banyak rangkai silang; tidak boleh dikitar semula', 'ts'],
  ['Polyurethane', 'Poliuretana', 'el'], ['SBR', 'SBR', 'el'], ['Neoprene', 'Neoprena', 'el'],
  ['Stretches and springs back', 'Meregang dan kembali ke bentuk asal', 'el'],
  ['A few cross-links between coiled chains', 'Sedikit rangkai silang antara rantai berlingkar', 'el'],
]
const TYPES = [
  { key: 'tp', label: L('Thermoplastic', 'Termoplastik') },
  { key: 'ts', label: L('Thermoset', 'Termoset') },
  { key: 'el', label: L('Elastomer', 'Elastomer') },
]
const TYPE_WHY = {
  tp: ['Thermoplastic: no cross-links, remouldable.', 'Termoplastik: tiada rangkai silang, boleh diacu semula.'],
  ts: ['Thermoset: many cross-links, chars when heated.', 'Termoset: banyak rangkai silang, hangus apabila dipanaskan.'],
  el: ['Elastomer: a few cross-links, elastic.', 'Elastomer: sedikit rangkai silang, kenyal.'],
}

/* --- Name the monomer: [polymer en, ms, monomer key] --- */
const MONO = [
  ['Starch', 'Kanji', 'glu'], ['Cellulose', 'Selulosa', 'glu'], ['Protein', 'Protein', 'amino'],
  ['Natural rubber', 'Getah asli', 'iso'], ['Polyisoprene', 'Poliisoprena', 'iso'],
  ['Polyethene', 'Polietena', 'eth'], ['Polythene', 'Politena', 'eth'],
  ['Polypropene', 'Polipropena', 'prop'], ['PVC', 'PVC', 'vc'], ['Polyvinyl chloride', 'Polivinil klorida', 'vc'],
  ['Polystyrene', 'Polistirena', 'sty'], ['Polychloroethene', 'Polikloroetena', 'vc'],
]
const MONO_NAME = {
  glu: ['Glucose', 'Glukosa'], amino: ['Amino acids', 'Asid amino'], iso: ['Isoprene', 'Isoprena'],
  eth: ['Ethene', 'Etena'], prop: ['Propene', 'Propena'], vc: ['Chloroethene', 'Kloroetena'], sty: ['Styrene', 'Stirena'],
}
const MONO_KEYS = Object.keys(MONO_NAME)

/* --- Coagulate or not? [situation en, ms, coagulates?, why en, ms] --- */
const LATEX = [
  ['Add ethanoic acid', 'Tambah asid etanoik', true, 'H⁺ neutralises the negative charge.', 'H⁺ meneutralkan cas negatif.'],
  ['Add formic acid', 'Tambah asid formik', true, 'An acid: a coagulant.', 'Asid: bahan penggumpal.'],
  ['Add vinegar', 'Tambah cuka', true, 'Vinegar is ethanoic acid.', 'Cuka ialah asid etanoik.'],
  ['Left open to the air overnight', 'Dibiarkan terdedah semalaman', true, 'Bacteria make lactic acid.', 'Bakteria menghasilkan asid laktik.'],
  ['Bacteria grow in it', 'Bakteria membiak di dalamnya', true, 'Bacteria make lactic acid.', 'Bakteria menghasilkan asid laktik.'],
  ['Add dilute hydrochloric acid', 'Tambah asid hidroklorik cair', true, 'Any acid supplies H⁺.', 'Sebarang asid membekalkan H⁺.'],
  ['Add ammonia solution', 'Tambah larutan ammonia', false, 'OH⁻ neutralises acid from bacteria.', 'OH⁻ meneutralkan asid daripada bakteria.'],
  ['Add barium hydroxide', 'Tambah barium hidroksida', false, 'An alkali: an anticoagulant.', 'Alkali: bahan antigumpal.'],
  ['Add formaldehyde', 'Tambah formaldehid', false, 'An anticoagulant.', 'Bahan antigumpal.'],
  ['Membranes stay negatively charged', 'Membran kekal bercas negatif', false, 'Particles keep repelling.', 'Zarah terus saling menolak.'],
  ['Protein membranes are neutralised', 'Membran protein dineutralkan', true, 'Particles collide and clump.', 'Zarah berlanggar dan bergumpal.'],
  ['Particles collide and membranes break', 'Zarah berlanggar dan membran pecah', true, 'Rubber polymers join together.', 'Polimer getah bergabung.'],
  ['Fresh latex kept with ammonia for gloves', 'Lateks segar disimpan dengan ammonia untuk sarung tangan', false, 'Ammonia keeps latex liquid.', 'Ammonia mengekalkan lateks cecair.'],
]
const YN = [
  { key: 'y', label: L('Coagulates', 'Menggumpal') },
  { key: 'n', label: L('Stays liquid', 'Kekal cecair') },
]

/* --- Which rubber? [clue en, ms, key] --- */
const RUB = [
  ['Car tyres', 'Tayar kereta', 'sbr'], ['Shoe soles', 'Tapak kasut', 'sbr'], ['Abrasion resistant', 'Tahan pelelasan', 'sbr'],
  ['Petrol hose', 'Paip getah petrol', 'neo'], ['Machine belt', 'Tali sawat mesin', 'neo'], ['Polychloroprene', 'Polikloroprena', 'neo'], ['Does not burn easily', 'Tidak mudah terbakar', 'neo'],
  ['Medical implant', 'Implan perubatan', 'sil'], ['Baking mould', 'Acuan pembakar', 'sil'], ['Withstands very high temperature; inert', 'Tahan suhu sangat tinggi; lengai', 'sil'],
  ['Gloves for oil and solvents', 'Sarung tangan untuk minyak dan pelarut', 'nit'], ['Mechanic\'s gloves', 'Sarung tangan mekanik', 'nit'],
  ['Comes from latex', 'Datang daripada lateks', 'nat'], ['Becomes sticky when hot', 'Menjadi melekit apabila panas', 'nat'], ['Polyisoprene', 'Poliisoprena', 'nat'],
]
const RUBS = [
  { key: 'nat', label: L('Natural rubber', 'Getah asli') },
  { key: 'sbr', label: L('SBR', 'SBR') },
  { key: 'neo', label: L('Neoprene', 'Neoprena') },
  { key: 'sil', label: L('Silicone', 'Silikon') },
  { key: 'nit', label: L('Nitrile', 'Nitril') },
]
const RUB_WHY = {
  nat: ['Natural rubber: polyisoprene from latex.', 'Getah asli: poliisoprena daripada lateks.'],
  sbr: ['SBR resists abrasion and heat.', 'SBR tahan pelelasan dan haba.'],
  neo: ['Neoprene resists heat and oxidation, hard to burn.', 'Neoprena tahan haba dan pengoksidaan, sukar terbakar.'],
  sil: ['Silicone: high temperature, inert.', 'Silikon: suhu tinggi, lengai.'],
  nit: ['Nitrile resists oil and solvents.', 'Nitril tahan minyak dan pelarut.'],
}

export const BAB12_SPEED = [
  ...TYPE.map(([en, ms, k], i) => ({
    id: 'b12s_type_' + i,
    set: 'b12_type',
    prompt: L(en, ms),
    ask: L('Which type of polymer?', 'Jenis polimer yang mana?'),
    choices: TYPES,
    answer: k,
    why: L(...TYPE_WHY[k]),
    fixed: true,
  })),
  ...MONO.map(([en, ms, k], i) => ({
    id: 'b12s_mono_' + i,
    set: 'b12_mono',
    prompt: L(en, ms),
    ask: L('What is its monomer?', 'Apakah monomernya?'),
    choices: [k, ...MONO_KEYS.filter((x) => x !== k).slice(i % 4, (i % 4) + 3)].map((x) => ({ key: x, label: L(...MONO_NAME[x]) })),
    answer: k,
    why: L(...MONO_NAME[k]),
  })),
  ...LATEX.map(([en, ms, y, wen, wms], i) => ({
    id: 'b12s_latex_' + i,
    set: 'b12_latex',
    prompt: L(en, ms),
    ask: L('What happens to the latex?', 'Apakah yang berlaku kepada lateks?'),
    choices: YN,
    answer: y ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
  ...RUB.map(([en, ms, k], i) => ({
    id: 'b12s_rub_' + i,
    set: 'b12_rub',
    prompt: L(en, ms),
    ask: L('Which rubber?', 'Getah yang mana?'),
    choices: [k, ...RUBS.map((r) => r.key).filter((x) => x !== k).slice(i % 2, (i % 2) + 3)].map((x) => RUBS.find((r) => r.key === x)),
    answer: k,
    why: L(...RUB_WHY[k]),
  })),
]

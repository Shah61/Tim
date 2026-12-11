import { L } from './dsl.js'

/* ================================================================
   MATERIALS SPEED QUIZ — KSSM KIMIA T4: BAB 8: MANUFACTURED SUBSTANCES IN INDUSTRY
   Built from small tables so each item is one quick fact.
   Set ids carry the b8_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB8_SPEED_SETS = [
  { id: 'b8_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b8_alloy', label: L('Name the alloy', 'Namakan aloi'), sub: L('From its composition or use', 'Daripada komposisi atau kegunaan') },
  { id: 'b8_glass', label: L('Which glass?', 'Kaca mana?'), sub: L('Four types of glass', 'Empat jenis kaca') },
  { id: 'b8_kind', label: L('What kind of material?', 'Jenis bahan apa?'), sub: L('Alloy, glass, ceramic or composite', 'Aloi, kaca, seramik atau komposit') },
  { id: 'b8_part', label: L('Matrix or strengthening?', 'Matriks atau pengukuhan?'), sub: L('Inside composites', 'Di dalam komposit') },
]

/* --- Name the alloy: [clue en, ms, alloy key] --- */
const ALLOY = [
  ['90% Cu, 10% Sn', '90% Cu, 10% Sn', 'bronze'],
  ['70% Cu, 30% Zn', '70% Cu, 30% Zn', 'brass'],
  ['98% Fe, 0.2–2% C', '98% Fe, 0.2–2% C', 'steel'],
  ['73% Fe, 18% Cr, 8% Ni, 1% C', '73% Fe, 18% Cr, 8% Ni, 1% C', 'stainless'],
  ['93% Al, 3% Cu, 3% Mg, 1% Mn', '93% Al, 3% Cu, 3% Mg, 1% Mn', 'duralumin'],
  ['95% Sn, 3.5% Sb, 1.5% Cu', '95% Sn, 3.5% Sb, 1.5% Cu', 'pewter'],
  ['Olympic medals', 'Pingat Olimpik', 'bronze'],
  ['Tugu Negara', 'Tugu Negara', 'bronze'],
  ['House keys and door knobs', 'Kunci rumah dan tombol pintu', 'brass'],
  ['Trumpet', 'Trompet', 'brass'],
  ['Railway tracks', 'Landasan kereta api', 'steel'],
  ['Car body', 'Badan kereta', 'steel'],
  ['Kitchen sink', 'Singki dapur', 'stainless'],
  ['Surgical tools', 'Alatan pembedahan', 'stainless'],
  ['Aeroplane body', 'Badan kapal terbang', 'duralumin'],
  ['Racing bicycle', 'Basikal lumba', 'duralumin'],
  ['Souvenir from Kuala Lumpur', 'Cenderamata dari Kuala Lumpur', 'pewter'],
]
const ALLOY_NAME = {
  bronze: ['Bronze', 'Gangsa'], brass: ['Brass', 'Loyang'], steel: ['Steel', 'Keluli'],
  stainless: ['Stainless steel', 'Keluli nirkarat'], duralumin: ['Duralumin', 'Duralumin'], pewter: ['Pewter', 'Piuter'],
}
const ALLOY_KEYS = Object.keys(ALLOY_NAME)

/* --- Which glass? [clue en, ms, glass key] --- */
const GLASS = [
  ['Made of SiO₂ only', 'Diperbuat daripada SiO₂ sahaja', 'fs'],
  ['Telescope lens', 'Kanta teleskop', 'fs'],
  ['Melts at about 1800 °C', 'Melebur pada kira-kira 1800 °C', 'fs'],
  ['Hardly expands with big temperature changes', 'Hampir tidak mengembang dengan perubahan suhu besar', 'fs'],
  ['SiO₂ + Na₂CO₃ + CaCO₃', 'SiO₂ + Na₂CO₃ + CaCO₃', 'sl'],
  ['Bottles, jars and windows', 'Botol, balang dan tingkap', 'sl'],
  ['Melts at about 1000 °C', 'Melebur pada kira-kira 1000 °C', 'sl'],
  ['Cracks with sudden temperature change', 'Retak dengan perubahan suhu mendadak', 'sl'],
  ['Contains B₂O₃ and Al₂O₃', 'Mengandungi B₂O₃ dan Al₂O₃', 'bs'],
  ['Beakers and conical flasks', 'Bikar dan kelalang kon', 'bs'],
  ['From fridge straight into the oven', 'Dari peti sejuk terus ke ketuhar', 'bs'],
  ['Low coefficient of expansion', 'Pekali pengembangan rendah', 'bs'],
  ['Contains PbO', 'Mengandungi PbO', 'pb'],
  ['Prism', 'Prisma', 'pb'],
  ['High refractive index', 'Indeks pembiasan tinggi', 'pb'],
  ['Dense, heavy and sparkly', 'Tumpat, berat dan berkilauan', 'pb'],
]
const GLASSES = [
  { key: 'fs', label: L('Fused silica', 'Silika terlakur') },
  { key: 'sl', label: L('Soda-lime', 'Soda kapur') },
  { key: 'bs', label: L('Borosilicate', 'Borosilikat') },
  { key: 'pb', label: L('Lead glass', 'Kaca plumbum') },
]
const GLASS_WHY = {
  fs: ['Fused silica: pure SiO₂, very high melting point.', 'Silika terlakur: SiO₂ tulen, takat lebur sangat tinggi.'],
  sl: ['Soda-lime: low melting point, cheap, cracks with sudden heat.', 'Soda kapur: takat lebur rendah, murah, retak dengan haba mendadak.'],
  bs: ['Borosilicate: B₂O₃, resists heat.', 'Borosilikat: B₂O₃, tahan haba.'],
  pb: ['Lead glass: PbO, high refractive index.', 'Kaca plumbum: PbO, indeks pembiasan tinggi.'],
}

/* --- What kind of material? [item en, ms, kind] --- */
const KIND = [
  ['Bronze medal', 'Pingat gangsa', 'a'], ['Stainless steel spoon', 'Sudu keluli nirkarat', 'a'], ['Pewter tankard', 'Kole piuter', 'a'], ['Duralumin aircraft body', 'Badan kapal terbang duralumin', 'a'],
  ['Window pane', 'Kaca tingkap', 'g'], ['Pyrex beaker', 'Bikar pyrex', 'g'], ['Telescope lens', 'Kanta teleskop', 'g'], ['Glass prism', 'Prisma kaca', 'g'],
  ['Clay brick', 'Batu-bata tanah liat', 'c'], ['Silicon carbide brake disc', 'Cakera brek silikon karbida', 'c'], ['Zirconia dental implant', 'Implan gigi zirkonia', 'c'], ['Porcelain plate', 'Pinggan porselin', 'c'],
  ['Reinforced concrete beam', 'Rasuk konkrit diperkukuhkan', 'k'], ['Fibreglass helmet', 'Topi keledar kaca gentian', 'k'], ['Optical fibre cable', 'Kabel gentian optik', 'k'], ['Photochromic sunglasses', 'Cermin mata fotokromik', 'k'],
]
const KINDS = [
  { key: 'a', label: L('Alloy', 'Aloi') },
  { key: 'g', label: L('Glass', 'Kaca') },
  { key: 'c', label: L('Ceramic', 'Seramik') },
  { key: 'k', label: L('Composite', 'Komposit') },
]
const KIND_WHY = {
  a: ['A mixture based on a metal.', 'Campuran berasaskan logam.'],
  g: ['Made mainly from silica.', 'Diperbuat terutamanya daripada silika.'],
  c: ['Inorganic, non-metallic, hardened by heat.', 'Bukan organik, bukan logam, dikeraskan dengan haba.'],
  k: ['Matrix + strengthening substance.', 'Matriks + bahan pengukuhan.'],
}

/* --- Matrix or strengthening? [composite en, ms, part en, ms, isMatrix] --- */
const PART = [
  ['Reinforced concrete', 'Konkrit diperkukuhkan', 'Concrete', 'Konkrit', true],
  ['Reinforced concrete', 'Konkrit diperkukuhkan', 'Steel bars', 'Tetulang keluli', false],
  ['Reinforced concrete', 'Konkrit diperkukuhkan', 'Wire mesh', 'Jejaring dawai', false],
  ['Fibreglass', 'Kaca gentian', 'Plastic', 'Plastik', true],
  ['Fibreglass', 'Kaca gentian', 'Glass fibre', 'Gentian kaca', false],
  ['Optical fibre', 'Gentian optik', 'Silica glass core', 'Teras kaca silika', false],
  ['Optical fibre', 'Gentian optik', 'Cladding', 'Lapisan salutan', true],
  ['Optical fibre', 'Gentian optik', 'Plastic jacket', 'Jaket plastik', true],
  ['Photochromic glass', 'Kaca fotokromik', 'Glass', 'Kaca', true],
  ['Photochromic glass', 'Kaca fotokromik', 'Silver chloride', 'Argentum klorida', false],
  ['Photochromic glass', 'Kaca fotokromik', 'Copper(I) chloride', 'Kuprum(I) klorida', false],
  ['Wood', 'Kayu', 'Lignin', 'Lignin', true],
  ['Wood', 'Kayu', 'Cellulose fibre', 'Gentian selulosa', false],
  ['Teeth', 'Gigi', 'Collagen', 'Kolagen', true],
]
const MS = [
  { key: 'm', label: L('Matrix', 'Matriks') },
  { key: 's', label: L('Strengthening', 'Pengukuhan') },
]

export const BAB8_SPEED = [
  ...ALLOY.map(([en, ms, k], i) => ({
    id: 'b8s_alloy_' + i,
    set: 'b8_alloy',
    prompt: L(en, ms),
    ask: L('Which alloy?', 'Aloi yang mana?'),
    choices: [k, ...ALLOY_KEYS.filter((x) => x !== k).slice(i % 3, (i % 3) + 3)].map((x) => ({ key: x, label: L(...ALLOY_NAME[x]) })),
    answer: k,
    why: L(...ALLOY_NAME[k]),
  })),
  ...GLASS.map(([en, ms, k], i) => ({
    id: 'b8s_glass_' + i,
    set: 'b8_glass',
    prompt: L(en, ms),
    ask: L('Which type of glass?', 'Jenis kaca yang mana?'),
    choices: GLASSES,
    answer: k,
    why: L(...GLASS_WHY[k]),
    fixed: true,
  })),
  ...KIND.map(([en, ms, k], i) => ({
    id: 'b8s_kind_' + i,
    set: 'b8_kind',
    prompt: L(en, ms),
    ask: L('What kind of material?', 'Jenis bahan apa?'),
    choices: KINDS,
    answer: k,
    why: L(...KIND_WHY[k]),
    fixed: true,
  })),
  ...PART.map(([cen, cms, pen, pms, isM], i) => ({
    id: 'b8s_part_' + i,
    set: 'b8_part',
    prompt: L(`${cen}: ${pen}`, `${cms}: ${pms}`),
    ask: L('Matrix or strengthening substance?', 'Bahan matriks atau pengukuhan?'),
    choices: MS,
    answer: isM ? 'm' : 's',
    why: isM ? L('It surrounds and binds the other part.', 'Ia mengelilingi dan mengikat bahagian lain.') : L('It gives the extra strength or special property.', 'Ia memberi kekuatan tambahan atau sifat istimewa.'),
    fixed: true,
  })),
]

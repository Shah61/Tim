import { L } from './dsl.js'

/* ================================================================
   PERIODIC TABLE SPEED QUIZ — KSSM KIMIA T4 · BAB 4: THE PERIODIC TABLE OF ELEMENTS
   Built from small tables so each item is one quick fact.
   Set ids carry the b4_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB4_SPEED_SETS = [
  { id: 'b4_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b4_pos', label: L('Where is it?', 'Di mana?'), sub: L('Group and period from electrons', 'Kumpulan dan kala daripada elektron') },
  { id: 'b4_trend', label: L('Up or down?', 'Naik atau turun?'), sub: L('Trends in groups and periods', 'Corak dalam kumpulan dan kala') },
  { id: 'b4_family', label: L('Which family?', 'Keluarga mana?'), sub: L('Group 1, 17, 18 or transition', 'Kumpulan 1, 17, 18 atau peralihan') },
  { id: 'b4_ox', label: L('Oxide type', 'Jenis oksida'), sub: L('Acidic, basic or amphoteric', 'Berasid, bes atau amfoterik') },
]

/* --- Where is it? [symbol, arrangement] → group and period worked out below --- */
const POS = [
  ['Li', '2.1'], ['Be', '2.2'], ['C', '2.4'], ['N', '2.5'], ['O', '2.6'], ['F', '2.7'], ['Ne', '2.8'],
  ['Na', '2.8.1'], ['Mg', '2.8.2'], ['Al', '2.8.3'], ['Si', '2.8.4'], ['P', '2.8.5'], ['S', '2.8.6'],
  ['Cl', '2.8.7'], ['K', '2.8.8.1'], ['Ca', '2.8.8.2'],
]
const posOf = (arr) => {
  const sh = arr.split('.').map(Number)
  const v = sh[sh.length - 1]
  const p = sh.length
  const g = p === 1 ? (v === 2 ? 18 : 1) : v <= 2 ? v : v + 10
  return { g, p, v }
}
const posLabel = (g, p) => L(`Group ${g}, Period ${p}`, `Kumpulan ${g}, Kala ${p}`)

/* --- Up or down? [en, ms, answer key, why en, why ms] --- */
const TREND_CHOICES = [
  { key: 'up', label: L('Increases', 'Bertambah') },
  { key: 'down', label: L('Decreases', 'Berkurang') },
  { key: 'same', label: L('Stays the same', 'Tidak berubah') },
]
const TREND = [
  ['Atomic size down Group 18', 'Saiz atom menuruni Kumpulan 18', 'up', 'One more shell each step down.', 'Satu petala tambahan setiap langkah ke bawah.'],
  ['Boiling point down Group 18', 'Takat didih menuruni Kumpulan 18', 'up', 'Bigger atoms → stronger van der Waals forces.', 'Atom lebih besar → daya van der Waals lebih kuat.'],
  ['Density down Group 18', 'Ketumpatan menuruni Kumpulan 18', 'up', 'Mass rises faster than size.', 'Jisim bertambah lebih cepat daripada saiz.'],
  ['Reactivity down Group 1', 'Kereaktifan menuruni Kumpulan 1', 'up', 'The valence electron is lost more easily.', 'Elektron valens lebih mudah dilepaskan.'],
  ['Melting point down Group 1', 'Takat lebur menuruni Kumpulan 1', 'down', 'Metallic bonds get weaker.', 'Ikatan logam semakin lemah.'],
  ['Atomic size down Group 1', 'Saiz atom menuruni Kumpulan 1', 'up', 'More shells.', 'Lebih banyak petala.'],
  ['Valence electrons down Group 1', 'Elektron valens menuruni Kumpulan 1', 'same', 'Every Group 1 atom has 1.', 'Setiap atom Kumpulan 1 ada 1.'],
  ['Reactivity down Group 17', 'Kereaktifan menuruni Kumpulan 17', 'down', 'Bigger atom attracts an extra electron less.', 'Atom lebih besar kurang menarik elektron tambahan.'],
  ['Melting point down Group 17', 'Takat lebur menuruni Kumpulan 17', 'up', 'Bigger molecules, stronger forces between them.', 'Molekul lebih besar, daya antara molekul lebih kuat.'],
  ['Colour intensity down Group 17', 'Kepekatan warna menuruni Kumpulan 17', 'up', 'Pale yellow → greenish-yellow → reddish-brown → purplish-black.', 'Kuning pucat → kuning kehijauan → perang kemerahan → hitam keunguan.'],
  ['Atomic radius across Period 3', 'Jejari atom merentasi Kala 3', 'down', 'More protons pull the same 3 shells closer.', 'Lebih banyak proton menarik 3 petala yang sama lebih dekat.'],
  ['Electronegativity across Period 3', 'Keelektronegatifan merentasi Kala 3', 'up', 'Smaller atom, stronger nuclear pull.', 'Atom lebih kecil, tarikan nukleus lebih kuat.'],
  ['Metallic character across Period 3', 'Sifat logam merentasi Kala 3', 'down', 'Metal → metalloid → non-metal.', 'Logam → separa logam → bukan logam.'],
  ['Number of shells across Period 3', 'Bilangan petala merentasi Kala 3', 'same', 'All Period 3 atoms have 3 shells.', 'Semua atom Kala 3 ada 3 petala.'],
  ['Proton number across Period 3', 'Nombor proton merentasi Kala 3', 'up', 'It goes up by one each step.', 'Ia bertambah satu setiap langkah.'],
]

/* --- Which family? [en, ms, key, why en, why ms] --- */
const FAMILY_CHOICES = [
  { key: 'g1', label: L('Group 1', 'Kumpulan 1') },
  { key: 'g17', label: L('Group 17', 'Kumpulan 17') },
  { key: 'g18', label: L('Group 18', 'Kumpulan 18') },
  { key: 'tr', label: L('Transition', 'Peralihan') },
]
const FAMILY = [
  ['Soft metal stored in paraffin oil', 'Logam lembut disimpan dalam minyak parafin', 'g1', 'Alkali metals react with air and water.', 'Logam alkali bertindak balas dengan udara dan air.'],
  ['Exists as single atoms', 'Wujud sebagai atom tunggal', 'g18', 'Noble gases are monoatomic.', 'Gas adi wujud sebagai monoatom.'],
  ['Exists as diatomic molecules, X₂', 'Wujud sebagai molekul dwiatom, X₂', 'g17', 'Halogens share a pair of electrons.', 'Halogen berkongsi sepasang elektron.'],
  ['Forms coloured ions', 'Membentuk ion berwarna', 'tr', 'e.g. Cu²⁺ blue, Fe²⁺ pale green.', 'cth. Cu²⁺ biru, Fe²⁺ hijau pucat.'],
  ['Used as industrial catalysts', 'Digunakan sebagai mangkin industri', 'tr', 'e.g. Fe in Haber, V₂O₅ in Contact.', 'cth. Fe dalam Haber, V₂O₅ dalam Sentuh.'],
  ['Reacts with water to give an alkali and H₂', 'Bertindak balas dengan air menghasilkan alkali dan H₂', 'g1', '`2Na + 2H₂O → 2NaOH + H₂`', '`2Na + 2H₂O → 2NaOH + H₂`'],
  ['Has a full octet and is inert', 'Mempunyai oktet penuh dan lengai', 'g18', 'No need to gain, lose or share.', 'Tidak perlu menerima, melepas atau berkongsi.'],
  ['Gains one electron to form X⁻', 'Menerima satu elektron membentuk X⁻', 'g17', '7 valence electrons.', '7 elektron valens.'],
  ['Has more than one oxidation number', 'Mempunyai lebih daripada satu nombor pengoksidaan', 'tr', 'e.g. Fe²⁺ and Fe³⁺.', 'cth. Fe²⁺ dan Fe³⁺.'],
  ['Forms complex ions', 'Membentuk ion kompleks', 'tr', 'e.g. [Cu(NH₃)₄]²⁺.', 'cth. [Cu(NH₃)₄]²⁺.'],
  ['Loses one electron to form M⁺', 'Melepaskan satu elektron membentuk M⁺', 'g1', '1 valence electron.', '1 elektron valens.'],
  ['Used in advertising lights and balloons', 'Digunakan dalam lampu iklan dan belon', 'g18', 'Neon lights, helium balloons.', 'Lampu neon, belon helium.'],
  ['Dissolves in water to form a bleaching acid', 'Larut dalam air membentuk asid peluntur', 'g17', 'Chlorine forms HOCl.', 'Klorin membentuk HOCl.'],
  ['Hard, dense, high melting point', 'Keras, tumpat, takat lebur tinggi', 'tr', 'Unlike the soft Group 1 metals.', 'Tidak seperti logam Kumpulan 1 yang lembut.'],
  ['Burns with a yellow or lilac flame', 'Terbakar dengan nyalaan kuning atau ungu', 'g1', 'Na yellow, K lilac.', 'Na kuning, K ungu.'],
  ['Toxic vapour, handled in a fume chamber', 'Wap beracun, dikendalikan dalam kebuk wasap', 'g17', 'Cl₂ and Br₂ are toxic.', 'Cl₂ dan Br₂ beracun.'],
]

/* --- Oxide type: [formula, en, ms, key] --- */
const OX_CHOICES = [
  { key: 'acid', label: L('Acidic', 'Berasid') },
  { key: 'base', label: L('Basic', 'Bes') },
  { key: 'amph', label: L('Amphoteric', 'Amfoterik') },
]
const OX_WHY = {
  acid: L('Non-metal oxide: reacts with alkalis, pH below 7 in water.', 'Oksida bukan logam: bertindak balas dengan alkali, pH kurang 7 dalam air.'),
  base: L('Metal oxide: reacts with acids.', 'Oksida logam: bertindak balas dengan asid.'),
  amph: L('Reacts with both acids and alkalis.', 'Bertindak balas dengan asid dan alkali.'),
}
const OX = [
  ['Na₂O', 'Sodium oxide', 'Natrium oksida', 'base'],
  ['MgO', 'Magnesium oxide', 'Magnesium oksida', 'base'],
  ['K₂O', 'Potassium oxide', 'Kalium oksida', 'base'],
  ['CaO', 'Calcium oxide', 'Kalsium oksida', 'base'],
  ['Li₂O', 'Lithium oxide', 'Litium oksida', 'base'],
  ['CuO', 'Copper(II) oxide', 'Kuprum(II) oksida', 'base'],
  ['Al₂O₃', 'Aluminium oxide', 'Aluminium oksida', 'amph'],
  ['ZnO', 'Zinc oxide', 'Zink oksida', 'amph'],
  ['PbO', 'Lead(II) oxide', 'Plumbum(II) oksida', 'amph'],
  ['SiO₂', 'Silicon dioxide', 'Silikon dioksida', 'acid'],
  ['P₄O₁₀', 'Phosphorus(V) oxide', 'Fosforus(V) oksida', 'acid'],
  ['SO₂', 'Sulphur dioxide', 'Sulfur dioksida', 'acid'],
  ['SO₃', 'Sulphur trioxide', 'Sulfur trioksida', 'acid'],
  ['Cl₂O₇', 'Dichlorine heptoxide', 'Diklorin heptoksida', 'acid'],
  ['CO₂', 'Carbon dioxide', 'Karbon dioksida', 'acid'],
  ['NO₂', 'Nitrogen dioxide', 'Nitrogen dioksida', 'acid'],
]

export const BAB4_SPEED = [
  ...POS.map(([sym, arr]) => {
    const { g, p, v } = posOf(arr)
    // distractors: forgot the +10, one shell too many or too few, a neighbouring group
    const cands = [v >= 3 ? [v, p] : null, [g, p + 1], [g, p - 1], [g + 1, p], [g - 1, p], [g, p + 2]]
      .filter((c) => c && c[1] >= 1 && c[1] <= 7 && c[0] >= 1 && c[0] <= 18 && !(c[0] === g && c[1] === p))
    const choices = [{ key: 'ok', label: posLabel(g, p) }, ...cands.slice(0, 3).map(([wg, wp], i) => ({ key: 'w' + i, label: posLabel(wg, wp) }))]
    return {
      id: 'b4s_pos_' + sym,
      set: 'b4_pos',
      prompt: L(`Electron arrangement ${arr}`, `Susunan elektron ${arr}`),
      ask: L('Where is it in the Periodic Table?', 'Di manakah dalam Jadual Berkala?'),
      choices,
      answer: 'ok',
      why: v <= 2
        ? L(`${p} shells → Period ${p}; ${v} valence electron${v > 1 ? 's' : ''} → Group ${g}. (${sym})`, `${p} petala → Kala ${p}; ${v} elektron valens → Kumpulan ${g}. (${sym})`)
        : L(`${p} shells → Period ${p}; ${v} valence electrons + 10 → Group ${g}. (${sym})`, `${p} petala → Kala ${p}; ${v} elektron valens + 10 → Kumpulan ${g}. (${sym})`),
    }
  }),
  ...TREND.map(([en, ms, key, wen, wms], i) => ({
    id: 'b4s_trend_' + i,
    set: 'b4_trend',
    prompt: L(en, ms),
    ask: L('What happens?', 'Apakah yang berlaku?'),
    choices: TREND_CHOICES,
    answer: key,
    why: L(wen, wms),
    fixed: true,
  })),
  ...FAMILY.map(([en, ms, key, wen, wms], i) => ({
    id: 'b4s_fam_' + i,
    set: 'b4_family',
    prompt: L(en, ms),
    ask: L('Which family?', 'Keluarga mana?'),
    choices: FAMILY_CHOICES,
    answer: key,
    why: L(wen, wms),
    fixed: true,
  })),
  ...OX.map(([f, en, ms, key]) => ({
    id: 'b4s_ox_' + f,
    set: 'b4_ox',
    prompt: L(`${en}, ${f}`, `${ms}, ${f}`),
    ask: L('What type of oxide?', 'Jenis oksida apa?'),
    choices: OX_CHOICES,
    answer: key,
    why: OX_WHY[key],
    fixed: true,
  })),
]

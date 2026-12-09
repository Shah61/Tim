import { L } from './dsl.js'

/* ================================================================
   RATE OF REACTION SPEED QUIZ — KSSM KIMIA T4 · BAB 7: RATE OF REACTION
   Built from small tables so each item is one quick fact.
   Set ids carry the b7_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB7_SPEED_SETS = [
  { id: 'b7_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b7_fs', label: L('Fast or slow?', 'Cepat atau perlahan?'), sub: L('Everyday reactions', 'Tindak balas harian') },
  { id: 'b7_meas', label: L('What to measure', 'Apa yang diukur'), sub: L('Pick the observable change', 'Pilih perubahan yang diperhatikan') },
  { id: 'b7_up', label: L('Faster or slower?', 'Lebih cepat atau perlahan?'), sub: L('Change one factor', 'Ubah satu faktor') },
  { id: 'b7_calc', label: L('Rate sums', 'Kira kadar'), sub: L('Average rate and 1/time', 'Kadar purata dan 1/masa') },
]

const opts = (right, wrong) => [{ key: 'ok', label: right }, ...wrong.map((w, i) => ({ key: 'w' + i, label: w }))]

/* --- Fast or slow: [en, ms, fast?] --- */
const FS_CHOICES = [
  { key: 'f', label: L('Fast', 'Cepat') },
  { key: 's', label: L('Slow', 'Perlahan') },
]
const FS = [
  ['Striking a match', 'Nyalaan mancis', true],
  ['Burning fireworks', 'Pembakaran bunga api', true],
  ['Burning cooking gas', 'Pembakaran gas memasak', true],
  ['Explosion at an oil factory', 'Letupan di kilang minyak', true],
  ['Petrol burning in a car engine', 'Pembakaran petrol dalam enjin kereta', true],
  ['Reaction in an electric cell', 'Tindak balas dalam sel elektrik', true],
  ['AgNO₃ + NaCl forming a precipitate', 'AgNO₃ + NaCl membentuk mendakan', true],
  ['Rusting of an iron fence', 'Pengaratan pagar besi', false],
  ['Photosynthesis', 'Fotosintesis', false],
  ['Fermentation of glucose', 'Penapaian glukosa', false],
  ['Decay of a banana', 'Pereputan pisang', false],
  ['Corrosion of limestone rock', 'Kakisan batu kapur', false],
  ['Making tapai', 'Pembuatan tapai', false],
  ['Burning a magnesium ribbon', 'Pembakaran pita magnesium', true],
  ['Ripening of fruit', 'Pemasakan buah', false],
]

/* --- What to measure: [reaction, best change en, best change ms] --- */
const M = {
  gas: L('Volume of gas released', 'Isi padu gas terbebas'),
  mass: L('Decrease in mass', 'Pengurangan jisim'),
  ppt: L('Time for mark X to disappear', 'Masa untuk tanda X hilang'),
  pres: L('Change in pressure', 'Perubahan tekanan'),
  ph: L('Change in pH', 'Perubahan pH'),
}
const MEAS = [
  ['Mg + 2HCl → MgCl₂ + H₂', 'gas', ['ppt', 'pres', 'ph']],
  ['Zn + H₂SO₄ → ZnSO₄ + H₂', 'gas', ['ppt', 'ph', 'pres']],
  ['2H₂O₂ → 2H₂O + O₂', 'gas', ['ppt', 'ph', 'mass']],
  [L('CaCO₃ + 2HNO₃ → … + CO₂ (flask on a balance)', 'CaCO₃ + 2HNO₃ → … + CO₂ (kelalang di atas penimbang)'), 'mass', ['ppt', 'ph', 'pres']],
  ['Na₂S₂O₃ + H₂SO₄ → … + S + SO₂', 'ppt', ['mass', 'ph', 'pres']],
  ['AgNO₃ + NaCl → AgCl + NaNO₃', 'ppt', ['gas', 'mass', 'pres']],
  ['BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl', 'ppt', ['gas', 'mass', 'pres']],
  ['2SO₂(g) + O₂(g) → 2SO₃(g)', 'pres', ['ppt', 'mass', 'ph']],
  ['H⁺ + OH⁻ → H₂O', 'ph', ['gas', 'mass', 'pres']],
  ['NaOH + HCl → NaCl + H₂O', 'ph', ['gas', 'ppt', 'pres']],
  ['Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃', 'ppt', ['gas', 'mass', 'pres']],
  ['N₂(g) + 3H₂(g) → 2NH₃(g)', 'pres', ['ppt', 'mass', 'ph']],
  [L('CaCO₃ + 2HCl → … + CO₂ (gas syringe)', 'CaCO₃ + 2HCl → … + CO₂ (picagari gas)'), 'gas', ['ppt', 'ph', 'pres']],
]

/* --- Faster or slower: [change en, change ms, effect, why en, why ms] --- */
const UP_CHOICES = [
  { key: 'up', label: L('Faster', 'Lebih cepat') },
  { key: 'down', label: L('Slower', 'Lebih perlahan') },
  { key: 'same', label: L('No change', 'Tiada perubahan') },
]
const UP = [
  ['Marble chips → marble powder', 'Ketulan marmar → serbuk marmar', 'up', 'Larger total surface area.', 'Jumlah luas permukaan lebih besar.'],
  ['Acid 0.5 → 1.0 mol dm⁻³', 'Asid 0.5 → 1.0 mol dm⁻³', 'up', 'More particles per unit volume.', 'Lebih banyak zarah per unit isi padu.'],
  ['Add distilled water to the acid', 'Tambah air suling ke dalam asid', 'down', 'Concentration falls.', 'Kepekatan berkurang.'],
  ['Heat the mixture from 30 °C to 40 °C', 'Panaskan campuran dari 30 °C ke 40 °C', 'up', 'More particles overcome Eₐ (about 2× faster).', 'Lebih banyak zarah mengatasi Eₐ (kira-kira 2× lebih cepat).'],
  ['Cool the mixture in ice', 'Sejukkan campuran dalam ais', 'down', 'Particles have less kinetic energy.', 'Zarah mempunyai kurang tenaga kinetik.'],
  ['Add MnO₂ to H₂O₂', 'Tambah MnO₂ ke dalam H₂O₂', 'up', 'Catalyst: lower Eₐ pathway.', 'Mangkin: lintasan Eₐ lebih rendah.'],
  ['50 cm³ → 100 cm³ of the same acid', '50 cm³ → 100 cm³ asid yang sama', 'same', 'Same concentration, so same rate.', 'Kepekatan sama, jadi kadar sama.'],
  ['One big lump → many small pieces', 'Seketul besar → banyak cebisan kecil', 'up', 'More exposed surface.', 'Lebih banyak permukaan terdedah.'],
  ['Compress a gas mixture', 'Mampatkan campuran gas', 'up', 'Higher pressure = higher gas concentration.', 'Tekanan tinggi = kepekatan gas lebih tinggi.'],
  ['Raise pressure on Mg + HCl(aq)', 'Naikkan tekanan pada Mg + HCl(ak)', 'same', 'No gaseous reactant.', 'Tiada bahan tindak balas gas.'],
  ['Marble powder → marble chips', 'Serbuk marmar → ketulan marmar', 'down', 'Smaller total surface area.', 'Jumlah luas permukaan lebih kecil.'],
  ['Store food in a refrigerator', 'Simpan makanan dalam peti sejuk', 'down', 'Low temperature slows decay.', 'Suhu rendah melambatkan pereputan.'],
  ['Crush an antacid tablet', 'Hancurkan tablet antasid', 'up', 'Larger exposed surface area.', 'Luas permukaan terdedah lebih besar.'],
  ['1.0 → 0.1 mol dm⁻³ HCl', 'HCl 1.0 → 0.1 mol dm⁻³', 'down', 'Fewer H⁺ ions per unit volume.', 'Kurang ion H⁺ per unit isi padu.'],
  ['Leave out the MnO₂ catalyst', 'Tidak menggunakan mangkin MnO₂', 'down', 'Higher Eₐ path only.', 'Hanya lintasan Eₐ lebih tinggi.'],
  ['Thiosulphate at 55 °C instead of 40 °C', 'Tiosulfat pada 55 °C dan bukan 40 °C', 'up', 'More kinetic energy.', 'Lebih banyak tenaga kinetik.'],
]

/* --- Rate sums: [prompt en, prompt ms, answer, 3 wrong, working] --- */
const CALC = [
  ['60 cm³ of gas in 3 min', '60 cm³ gas dalam 3 minit', L('20 cm³ min⁻¹', '20 cm³ minit⁻¹'), [L('180 cm³ min⁻¹', '180 cm³ minit⁻¹'), L('0.05 cm³ min⁻¹', '0.05 cm³ minit⁻¹'), L('63 cm³ min⁻¹', '63 cm³ minit⁻¹')], '60 ÷ 3'],
  ['45 cm³ of gas in 30 s', '45 cm³ gas dalam 30 s', '1.5 cm³ s⁻¹', ['15 cm³ s⁻¹', '0.67 cm³ s⁻¹', '1350 cm³ s⁻¹'], '45 ÷ 30'],
  ['Mass falls by 2.4 g in 4 min', 'Jisim berkurang 2.4 g dalam 4 minit', L('0.6 g min⁻¹', '0.6 g minit⁻¹'), [L('9.6 g min⁻¹', '9.6 g minit⁻¹'), L('1.67 g min⁻¹', '1.67 g minit⁻¹'), L('6.4 g min⁻¹', '6.4 g minit⁻¹')], '2.4 ÷ 4'],
  ['Mark X disappears after 20 s', 'Tanda X hilang selepas 20 s', '0.05 s⁻¹', ['20 s⁻¹', '0.5 s⁻¹', '2.0 s⁻¹'], '1 ÷ 20'],
  ['Mark X disappears after 50 s', 'Tanda X hilang selepas 50 s', '0.02 s⁻¹', ['50 s⁻¹', '0.2 s⁻¹', '0.5 s⁻¹'], '1 ÷ 50'],
  ['Mark X disappears after 40 s', 'Tanda X hilang selepas 40 s', '0.025 s⁻¹', ['40 s⁻¹', '0.25 s⁻¹', '0.4 s⁻¹'], '1 ÷ 40'],
  ['Mark X disappears after 25 s', 'Tanda X hilang selepas 25 s', '0.04 s⁻¹', ['25 s⁻¹', '0.4 s⁻¹', '4.0 s⁻¹'], '1 ÷ 25'],
  ['36 cm³ of gas in 1.5 min', '36 cm³ gas dalam 1.5 minit', L('24 cm³ min⁻¹', '24 cm³ minit⁻¹'), [L('54 cm³ min⁻¹', '54 cm³ minit⁻¹'), L('2.4 cm³ min⁻¹', '2.4 cm³ minit⁻¹'), L('36 cm³ min⁻¹', '36 cm³ minit⁻¹')], '36 ÷ 1.5'],
  ['Mass falls by 4.0 g in 80 s', 'Jisim berkurang 4.0 g dalam 80 s', '0.05 g s⁻¹', ['20 g s⁻¹', '0.5 g s⁻¹', '320 g s⁻¹'], '4.0 ÷ 80'],
  ['V = 30 cm³ at 2 min, 48 cm³ at 4 min', 'V = 30 cm³ pada 2 minit, 48 cm³ pada 4 minit', L('9 cm³ min⁻¹', '9 cm³ minit⁻¹'), [L('12 cm³ min⁻¹', '12 cm³ minit⁻¹'), L('15 cm³ min⁻¹', '15 cm³ minit⁻¹'), L('18 cm³ min⁻¹', '18 cm³ minit⁻¹')], '(48 − 30) ÷ (4 − 2)'],
  ['V = 49 cm³ at 4 min, 53 cm³ at 5 min', 'V = 49 cm³ pada 4 minit, 53 cm³ pada 5 minit', L('4 cm³ min⁻¹', '4 cm³ minit⁻¹'), [L('10.6 cm³ min⁻¹', '10.6 cm³ minit⁻¹'), L('12.3 cm³ min⁻¹', '12.3 cm³ minit⁻¹'), L('102 cm³ min⁻¹', '102 cm³ minit⁻¹')], '(53 − 49) ÷ (5 − 4)'],
  ['70 cm³ in total; stops at 7 min (read to 10 min)', 'Jumlah 70 cm³; berhenti pada 7 minit (dibaca hingga 10 minit)', L('10 cm³ min⁻¹', '10 cm³ minit⁻¹'), [L('7 cm³ min⁻¹', '7 cm³ minit⁻¹'), L('70 cm³ min⁻¹', '70 cm³ minit⁻¹'), L('17 cm³ min⁻¹', '17 cm³ minit⁻¹')], '70 ÷ 7'],
  ['Tangent through (0, 10) and (4, 58)', 'Tangen melalui (0, 10) dan (4, 58)', L('12 cm³ min⁻¹', '12 cm³ minit⁻¹'), [L('14.5 cm³ min⁻¹', '14.5 cm³ minit⁻¹'), L('17 cm³ min⁻¹', '17 cm³ minit⁻¹'), L('48 cm³ min⁻¹', '48 cm³ minit⁻¹')], '(58 − 10) ÷ (4 − 0)'],
  ['Burette 50.00 → 32.00 cm³ in 2 min', 'Buret 50.00 → 32.00 cm³ dalam 2 minit', L('9 cm³ min⁻¹', '9 cm³ minit⁻¹'), [L('16 cm³ min⁻¹', '16 cm³ minit⁻¹'), L('25 cm³ min⁻¹', '25 cm³ minit⁻¹'), L('41 cm³ min⁻¹', '41 cm³ minit⁻¹')], '(50.00 − 32.00) ÷ 2'],
]

export const BAB7_SPEED = [
  ...FS.map(([en, ms, fast], i) => ({
    id: 'b7s_fs_' + i,
    set: 'b7_fs',
    prompt: L(en, ms),
    ask: L('Fast or slow reaction?', 'Tindak balas cepat atau perlahan?'),
    choices: FS_CHOICES,
    answer: fast ? 'f' : 's',
    why: fast ? L('Over in seconds.', 'Selesai dalam beberapa saat.') : L('Takes days, months or years.', 'Mengambil masa berhari-hari, berbulan-bulan atau bertahun-tahun.'),
    fixed: true,
  })),
  ...MEAS.map(([rx, right, wrong], i) => ({
    id: 'b7s_meas_' + i,
    set: 'b7_meas',
    prompt: rx,
    ask: L('What would you measure to find the rate?', 'Apakah yang diukur untuk menentukan kadar?'),
    choices: opts(M[right], wrong.map((k) => M[k])),
    answer: 'ok',
    why: M[right],
  })),
  ...UP.map(([en, ms, eff, wen, wms], i) => ({
    id: 'b7s_up_' + i,
    set: 'b7_up',
    prompt: L(en, ms),
    ask: L('What happens to the rate?', 'Apakah yang berlaku kepada kadar?'),
    choices: UP_CHOICES,
    answer: eff,
    why: L(wen, wms),
    fixed: true,
  })),
  ...CALC.map(([en, ms, ans, wrong, w], i) => ({
    id: 'b7s_calc_' + i,
    set: 'b7_calc',
    prompt: L(en, ms),
    ask: L('What is the rate?', 'Berapakah kadarnya?'),
    choices: opts(ans, wrong),
    answer: 'ok',
    why: typeof ans === 'string' ? `${w} = ${ans}` : L(`${w} = ${ans.en}`, `${w} = ${ans.ms}`),
  })),
]

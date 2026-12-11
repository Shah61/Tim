import { L } from './dsl.js'

/* ================================================================
   LAB SPEED QUIZ — KSSM KIMIA T4: BAB 1: INTRODUCTION TO CHEMISTRY
   Built from small tables so each item is one quick fact.
   Set ids carry the b1_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB1_SPEED_SETS = [
  { id: 'b1_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b1_field', label: L('Which field?', 'Bidang mana?'), sub: L('Food, medicine, farm or industry', 'Makanan, perubatan, pertanian atau industri') },
  { id: 'b1_var', label: L('Name the variable', 'Namakan pemboleh ubah'), sub: L('Manipulated, responding or fixed', 'Dimanipulasikan, bergerak balas atau dimalarkan') },
  { id: 'b1_safe', label: L('Which safety item?', 'Alat keselamatan mana?'), sub: L('Protect yourself', 'Lindungi diri') },
  { id: 'b1_store', label: L('Store or dispose', 'Simpan atau lupus'), sub: L('Handle chemicals safely', 'Kendalikan bahan kimia dengan selamat') },
]

const opts = (right, wrong) => [{ key: 'ok', label: L(...right) }, ...wrong.map((w, i) => ({ key: 'w' + i, label: L(...w) }))]

/* --- Which field? [chemical en, ms, field key] --- */
const FIELD = [
  ['Preservative', 'Pengawet', 'f'], ['Flavouring', 'Perisa', 'f'], ['Stabiliser', 'Penstabil', 'f'], ['Antioxidant', 'Pengantioksida', 'f'],
  ['Antibiotic', 'Antibiotik', 'm'], ['Antiseptic', 'Antiseptik', 'm'], ['Analgesic', 'Analgesik', 'm'], ['Chemotherapy drug', 'Ubat kemoterapi', 'm'],
  ['Herbicide', 'Herbisid', 'a'], ['Fungicide', 'Fungisid', 'a'], ['Fertiliser', 'Baja', 'a'], ['Pesticide', 'Pestisid', 'a'],
  ['Paint', 'Cat', 'i'], ['Ceramic', 'Seramik', 'i'], ['Alloy', 'Aloi', 'i'], ['Detergent', 'Detergen', 'i'],
]
const FIELDS = [
  { key: 'f', label: L('Food', 'Makanan') },
  { key: 'm', label: L('Medicine', 'Perubatan') },
  { key: 'a', label: L('Agriculture', 'Pertanian') },
  { key: 'i', label: L('Industry', 'Industri') },
]
const FIELD_WHY = { f: ['A food additive.', 'Bahan tambah makanan.'], m: ['Used to treat or prevent illness.', 'Digunakan untuk merawat atau mencegah penyakit.'], a: ['Used on crops and farms.', 'Digunakan pada tanaman dan ladang.'], i: ['Used to make goods in factories.', 'Digunakan untuk membuat barangan di kilang.'] }

/* --- Name the variable: [experiment en, ms, variable en, ms, type, why en, ms] --- */
const VAR = [
  ['Salt in water at 10, 30, 80 °C', 'Garam dalam air pada 10, 30, 80 °C', 'Temperature of water', 'Suhu air', 'm', 'It is changed on purpose.', 'Ia diubah dengan sengaja.'],
  ['Salt in water at 10, 30, 80 °C', 'Garam dalam air pada 10, 30, 80 °C', 'Amount of salt that dissolves', 'Amaun garam yang larut', 'r', 'It is what you observe.', 'Ia yang diperhatikan.'],
  ['Salt in water at 10, 30, 80 °C', 'Garam dalam air pada 10, 30, 80 °C', 'Volume of water', 'Isi padu air', 'x', 'Kept at 50.0 cm³.', 'Dikekalkan 50.0 cm³.'],
  ['Salt in water at 10, 30, 80 °C', 'Garam dalam air pada 10, 30, 80 °C', 'Mass of salt', 'Jisim garam', 'x', 'Kept at 40.0 g.', 'Dikekalkan 40.0 g.'],
  ['Ice with and without sugar', 'Ais dengan dan tanpa gula', 'Presence of sugar', 'Kehadiran gula', 'm', 'One beaker has sugar, one does not.', 'Satu bikar ada gula, satu tiada.'],
  ['Ice with and without sugar', 'Ais dengan dan tanpa gula', 'Time for the ice to melt', 'Masa untuk ais mencair', 'r', 'It is measured.', 'Ia diukur.'],
  ['Ice with and without sugar', 'Ais dengan dan tanpa gula', 'Mass of ice', 'Jisim ais', 'x', 'Same in both beakers.', 'Sama dalam kedua-dua bikar.'],
  ['Stainless steel vs iron in water', 'Keluli nirkarat lwn besi dalam air', 'Type of metal sheet', 'Jenis kepingan logam', 'm', 'It is changed on purpose.', 'Ia diubah dengan sengaja.'],
  ['Stainless steel vs iron in water', 'Keluli nirkarat lwn besi dalam air', 'Rusting of the sheet', 'Pengaratan kepingan', 'r', 'It is observed after a week.', 'Ia diperhatikan selepas seminggu.'],
  ['Stainless steel vs iron in water', 'Keluli nirkarat lwn besi dalam air', 'Volume of distilled water', 'Isi padu air suling', 'x', 'Kept at 80.0 cm³.', 'Dikekalkan 80.0 cm³.'],
  ['Sugar dissolving in hot and cold tea', 'Gula larut dalam teh panas dan sejuk', 'Temperature of the tea', 'Suhu teh', 'm', 'It is changed on purpose.', 'Ia diubah dengan sengaja.'],
  ['Sugar dissolving in hot and cold tea', 'Gula larut dalam teh panas dan sejuk', 'Time for the sugar to dissolve', 'Masa untuk gula larut', 'r', 'It is measured.', 'Ia diukur.'],
  ['Sugar dissolving in hot and cold tea', 'Gula larut dalam teh panas dan sejuk', 'Mass of sugar', 'Jisim gula', 'x', 'Kept the same for a fair test.', 'Dikekalkan sama untuk ujian adil.'],
  ['Bronze block vs copper block dent test', 'Ujian lekuk blok gangsa lwn blok kuprum', 'Type of block', 'Jenis blok', 'm', 'It is changed on purpose.', 'Ia diubah dengan sengaja.'],
  ['Bronze block vs copper block dent test', 'Ujian lekuk blok gangsa lwn blok kuprum', 'Diameter of the dent', 'Diameter lekuk', 'r', 'It is measured.', 'Ia diukur.'],
  ['Bronze block vs copper block dent test', 'Ujian lekuk blok gangsa lwn blok kuprum', 'Height the weight falls from', 'Ketinggian pemberat dijatuhkan', 'x', 'Kept at 50.0 cm.', 'Dikekalkan 50.0 cm.'],
]
const VARS = [
  { key: 'm', label: L('Manipulated', 'Dimanipulasikan') },
  { key: 'r', label: L('Responding', 'Bergerak balas') },
  { key: 'x', label: L('Fixed', 'Dimalarkan') },
]

/* --- Which safety item? [situation en, ms, right [en, ms], wrong [[en, ms] ×3]] --- */
const SAFE = [
  ['Experiment gives off bromine vapour', 'Eksperimen membebaskan wap bromin', ['Fume chamber', 'Kebuk wasap'], [['Eyewash', 'Eyewash'], ['Gloves', 'Sarung tangan'], ['Hand cleanser', 'Pencuci tangan']]],
  ['Acid splashes into an eye', 'Asid terpercik ke dalam mata', ['Eyewash', 'Eyewash'], [['Safety shower', 'Pancuran air'], ['Face mask', 'Topeng muka'], ['Fire extinguisher', 'Alat pemadam kebakaran']]],
  ['Clothes catch fire', 'Pakaian terbakar', ['Safety shower', 'Pancuran air'], [['Eyewash', 'Eyewash'], ['Fume chamber', 'Kebuk wasap'], ['Lab coat', 'Baju makmal']]],
  ['Fire on the bench', 'Api di atas meja', ['Fire extinguisher', 'Alat pemadam kebakaran'], [['Eyewash', 'Eyewash'], ['Gloves', 'Sarung tangan'], ['Goggles', 'Kaca mata keselamatan']]],
  ['Weighing an irritating powder', 'Menimbang serbuk yang merengsa', ['Face mask', 'Topeng muka'], [['Lab shoes', 'Kasut makmal'], ['Eyewash', 'Eyewash'], ['Fire extinguisher', 'Alat pemadam kebakaran']]],
  ['Heating a liquid that may spit', 'Memanaskan cecair yang mungkin terpercik', ['Goggles', 'Kaca mata keselamatan'], [['Face mask', 'Topeng muka'], ['Lab shoes', 'Kasut makmal'], ['Hand cleanser', 'Pencuci tangan']]],
  ['Handling a corrosive solution', 'Mengendalikan larutan mengakis', ['Gloves', 'Sarung tangan'], [['Face mask', 'Topeng muka'], ['Fire extinguisher', 'Alat pemadam kebakaran'], ['Eyewash', 'Eyewash']]],
  ['Protect clothes from a spill', 'Lindungi pakaian daripada tumpahan', ['Lab coat', 'Baju makmal'], [['Goggles', 'Kaca mata keselamatan'], ['Face mask', 'Topeng muka'], ['Eyewash', 'Eyewash']]],
  ['Broken glass on the floor', 'Kaca pecah di atas lantai', ['Lab shoes', 'Kasut makmal'], [['Goggles', 'Kaca mata keselamatan'], ['Face mask', 'Topeng muka'], ['Eyewash', 'Eyewash']]],
  ['Oily dirt on hands after work', 'Kotoran berminyak pada tangan selepas kerja', ['Hand cleanser', 'Pencuci tangan'], [['Safety shower', 'Pancuran air'], ['Eyewash', 'Eyewash'], ['Fume chamber', 'Kebuk wasap']]],
  ['Using ammonia solution', 'Menggunakan larutan ammonia', ['Fume chamber', 'Kebuk wasap'], [['Lab shoes', 'Kasut makmal'], ['Eyewash', 'Eyewash'], ['Hand cleanser', 'Pencuci tangan']]],
  ['Large acid spill on the body', 'Tumpahan asid yang banyak pada badan', ['Safety shower', 'Pancuran air'], [['Hand cleanser', 'Pencuci tangan'], ['Eyewash', 'Eyewash'], ['Fume chamber', 'Kebuk wasap']]],
  ['Full safety information on a chemical', 'Maklumat keselamatan lengkap bahan kimia', ['CSDS sheet', 'Helaian CSDS'], [['Bottle colour', 'Warna botol'], ['Price list', 'Senarai harga'], ['Lab timetable', 'Jadual waktu makmal']]],
  ['Spilt mercury', 'Tumpahan merkuri', ['Sulphur powder', 'Serbuk sulfur'], [['Sand', 'Pasir'], ['Water', 'Air'], ['Paper towel', 'Kertas tisu']]],
]

/* --- Store or dispose: [chemical en, ms, right [en, ms], wrong [[en, ms] ×3]] --- */
const STORE = [
  ['Store sodium', 'Simpan natrium', ['Under paraffin oil', 'Dalam minyak parafin'], [['In a dark bottle', 'Dalam botol gelap'], ['In water', 'Dalam air'], ['In an open dish', 'Dalam piring terbuka']]],
  ['Store potassium', 'Simpan kalium', ['Under paraffin oil', 'Dalam minyak parafin'], [['In water', 'Dalam air'], ['In a locked cabinet only', 'Dalam kabinet berkunci sahaja'], ['In a dark bottle', 'Dalam botol gelap']]],
  ['Store hydrogen peroxide', 'Simpan hidrogen peroksida', ['In a dark bottle', 'Dalam botol gelap'], [['Under paraffin oil', 'Dalam minyak parafin'], ['In a clear bottle in the sun', 'Dalam botol jernih di bawah matahari'], ['In an open beaker', 'Dalam bikar terbuka']]],
  ['Store silver nitrate solution', 'Simpan larutan argentum nitrat', ['In a dark bottle', 'Dalam botol gelap'], [['Under paraffin oil', 'Dalam minyak parafin'], ['In an open beaker', 'Dalam bikar terbuka'], ['Near the window', 'Berhampiran tingkap']]],
  ['Store concentrated nitric acid', 'Simpan asid nitrik pekat', ['In a dark bottle', 'Dalam botol gelap'], [['Under paraffin oil', 'Dalam minyak parafin'], ['In a plastic bag', 'Dalam beg plastik'], ['In an open beaker', 'Dalam bikar terbuka']]],
  ['Store hexane', 'Simpan heksana', ['Cool place away from heat', 'Tempat teduh jauh daripada haba'], [['Next to the Bunsen burner', 'Sebelah penunu Bunsen'], ['Under paraffin oil', 'Dalam minyak parafin'], ['In sunlight', 'Di bawah cahaya matahari']]],
  ['Store an alkali of pH 13', 'Simpan alkali pH 13', ['Locked special cabinet', 'Kabinet khas berkunci'], [['Under paraffin oil', 'Dalam minyak parafin'], ['Open shelf', 'Rak terbuka'], ['In the sink', 'Dalam singki']]],
  ['Store a toxic heavy-metal salt', 'Simpan garam logam berat toksik', ['Labelled container, locked room', 'Bekas berlabel, bilik berkunci'], [['Open shelf', 'Rak terbuka'], ['Under paraffin oil', 'Dalam minyak parafin'], ['In the sink', 'Dalam singki']]],
  ['Dispose of broken glass', 'Lupus kaca pecah', ['Special solid-waste container', 'Bekas khas sisa pepejal'], [['Sink', 'Singki'], ['Classroom bin', 'Tong sampah kelas'], ['Fume chamber', 'Kebuk wasap']]],
  ['Dispose of waste hexane', 'Lupus sisa heksana', ['Special glass or plastic container', 'Bekas khas kaca atau plastik'], [['Sink', 'Singki'], ['Drain outside', 'Longkang di luar'], ['Classroom bin', 'Tong sampah kelas']]],
  ['Dispose of strong acid', 'Lupus asid kuat', ['Closed, labelled container', 'Bekas bertutup berlabel'], [['Sink', 'Singki'], ['Classroom bin', 'Tong sampah kelas'], ['Drain outside', 'Longkang di luar']]],
  ['Dispose of dilute H₂O₂', 'Lupus H₂O₂ cair', ['Straight into the sink', 'Terus ke dalam singki'], [['Under paraffin oil', 'Dalam minyak parafin'], ['Locked cabinet', 'Kabinet berkunci'], ['Add sulphur powder', 'Tambah serbuk sulfur']]],
  ['Dispose of concentrated H₂O₂', 'Lupus H₂O₂ pekat', ['Dilute, add sodium sulphite', 'Cairkan, tambah natrium sulfit'], [['Pour straight into the sink', 'Tuang terus ke dalam singki'], ['Heat until it boils', 'Panaskan sehingga mendidih'], ['Add sand', 'Tambah pasir']]],
  ['Dispose of heavy-metal solution', 'Lupus larutan logam berat', ['Evaporate in a bag in the fume chamber', 'Sejat dalam beg di kebuk wasap'], [['Sink', 'Singki'], ['Classroom bin', 'Tong sampah kelas'], ['Drain outside', 'Longkang di luar']]],
]

export const BAB1_SPEED = [
  ...FIELD.map(([en, ms, k], i) => ({
    id: 'b1s_field_' + i,
    set: 'b1_field',
    prompt: L(en, ms),
    ask: L('Used mainly in which field?', 'Digunakan terutamanya dalam bidang mana?'),
    choices: FIELDS,
    answer: k,
    why: L(...FIELD_WHY[k]),
    fixed: true,
  })),
  ...VAR.map(([xen, xms, ven, vms, k, wen, wms], i) => ({
    id: 'b1s_var_' + i,
    set: 'b1_var',
    prompt: L(`${xen}: ${ven}`, `${xms}: ${vms}`),
    ask: L('Which kind of variable?', 'Jenis pemboleh ubah?'),
    choices: VARS,
    answer: k,
    why: L(wen, wms),
    fixed: true,
  })),
  ...SAFE.map(([en, ms, right, wrong], i) => ({
    id: 'b1s_safe_' + i,
    set: 'b1_safe',
    prompt: L(en, ms),
    ask: L('What do you use?', 'Apakah yang digunakan?'),
    choices: opts(right, wrong),
    answer: 'ok',
    why: L(right[0], right[1]),
  })),
  ...STORE.map(([en, ms, right, wrong], i) => ({
    id: 'b1s_store_' + i,
    set: 'b1_store',
    prompt: L(en, ms),
    ask: L('How?', 'Bagaimana?'),
    choices: opts(right, wrong),
    answer: 'ok',
    why: L(right[0], right[1]),
  })),
]

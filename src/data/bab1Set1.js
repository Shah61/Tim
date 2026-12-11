import { q, tbl } from './bab1q.js'

/* Bab 1 · Objective Set 1 (whole chapter, SPM style): b1_1 – b1_14. Never reused in subtopic practice. */

const SALT = {
  kind: 'dissolve',
  items: [
    { temp: '10.0 °C', left: 4, label: ['Beaker I', 'Bikar I'] },
    { temp: '30.0 °C', left: 2, label: ['Beaker II', 'Bikar II'] },
    { temp: '80.0 °C', left: 0, label: ['Beaker III', 'Bikar III'] },
  ],
}

export const BAB1_SET1 = Object.fromEntries([
  /* ---------- 1.1 Development in chemistry and its importance ---------- */
  q('b1_1', '1.1', 'refresh', ['1.1 Chemicals in daily life', '1.1 Bahan kimia dalam kehidupan harian'],
    ['**Table 1** shows some chemicals used in daily life. Which chemical is used in **agriculture**?', '**Jadual 1** menunjukkan beberapa bahan kimia yang digunakan dalam kehidupan harian. Bahan kimia manakah digunakan dalam **pertanian**?'],
    [['Pesticide', 'Pestisid'], ['Stabiliser', 'Penstabil'], ['Analgesic', 'Analgesik'], ['Polymer', 'Polimer']],
    [['Agriculture protects crops and helps them grow.', 'Pertanian melindungi tanaman dan membantu tanaman membesar.'], ['Pests attack crops. Which chemical kills them?', 'Perosak menyerang tanaman. Bahan kimia manakah membunuhnya?']],
    ['**Pesticide** kills pests that attack crops, so it is an agricultural chemical. A stabiliser is a **food** additive, an analgesic is a **medicine** and a polymer is an **industrial** chemical.', '**Pestisid** membunuh perosak yang menyerang tanaman, jadi ia bahan kimia pertanian. Penstabil ialah bahan tambah **makanan**, analgesik ialah **ubat** dan polimer ialah bahan kimia **industri**.'],
    { figure: tbl([['Chemical', 'Bahan kimia'], ['Description', 'Keterangan']], [
      [['Stabiliser', 'Penstabil'], ['Gives food a smooth, even texture', 'Memberi tekstur makanan yang seragam dan licin']],
      [['Analgesic', 'Analgesik'], ['Relieves pain', 'Melegakan kesakitan']],
      [['Pesticide', 'Pestisid'], ['Kills pests', 'Membunuh perosak']],
      [['Polymer', 'Polimer'], ['Used to make plastic goods', 'Digunakan untuk membuat barangan plastik']],
    ]) }),

  q('b1_2', '1.1', 'refresh', ['1.1 Meaning of chemistry', '1.1 Maksud kimia'],
    ['Which statement best describes **chemistry**?', 'Pernyataan manakah paling tepat menghuraikan **kimia**?'],
    [
      ['The study of the structure, properties, composition and interaction between matter', 'Kajian tentang struktur, sifat, komposisi dan interaksi antara jirim'],
      ['The study of living things and how they interact with their surroundings', 'Kajian tentang benda hidup dan interaksinya dengan persekitaran'],
      ['The study of the chemicals kept in the school laboratory only', 'Kajian tentang bahan kimia yang disimpan di dalam makmal sekolah sahaja'],
      ['The study of forces, motion and energy only', 'Kajian tentang daya, gerakan dan tenaga sahaja'],
    ],
    [['Chemistry is about matter: what it is made of and how it behaves.', 'Kimia berkaitan jirim: daripada apa ia terbina dan bagaimana ia berkelakuan.'], ['The definition has four parts: structure, properties, composition and interaction.', 'Takrifnya ada empat bahagian: struktur, sifat, komposisi dan interaksi.']],
    ['Chemistry studies the **structure, properties, composition and interaction** of matter. It is not limited to laboratory chemicals: salt and soap are chemistry too. Living things are biology; forces and motion are physics.', 'Kimia mengkaji **struktur, sifat, komposisi dan interaksi** jirim. Ia tidak terhad kepada bahan kimia makmal: garam dan sabun juga kimia. Benda hidup ialah biologi; daya dan gerakan ialah fizik.']),

  q('b1_3', '1.1', 'advance', ['1.1 Careers in chemistry', '1.1 Kerjaya dalam kimia'],
    ['**Table 1** shows some fields related to chemistry. A researcher wants to produce **oil palm trees with a higher oil content**. Which field is the researcher working in?', '**Jadual 1** menunjukkan beberapa bidang berkaitan kimia. Seorang penyelidik ingin menghasilkan **pokok kelapa sawit dengan kandungan minyak yang lebih tinggi**. Penyelidik itu bekerja dalam bidang yang manakah?'],
    [['Biotechnology', 'Bioteknologi'], ['Cosmetics', 'Kosmetik'], ['Green technology', 'Teknologi hijau'], ['Pharmaceuticals', 'Farmaseutikal']],
    [['The work changes a living plant so it produces more of something.', 'Kerja itu mengubah tumbuhan hidup supaya menghasilkan lebih banyak sesuatu.'], ['"Bio" means living things.', '"Bio" bermaksud benda hidup.']],
    ['Improving a living crop is **biotechnology** (careers: biotechnology researcher, biomedical engineer). Cosmetics makes beauty products, green technology reduces harm to the environment and pharmaceuticals makes medicines.', 'Memperbaik tanaman hidup ialah **bioteknologi** (kerjaya: penyelidik bioteknologi, jurutera bioperubatan). Kosmetik menghasilkan produk kecantikan, teknologi hijau mengurangkan kesan buruk kepada alam sekitar dan farmaseutikal menghasilkan ubat.'],
    { figure: tbl([['Field', 'Bidang'], ['Example careers', 'Contoh kerjaya']], [
      [['Pharmaceuticals', 'Farmaseutikal'], ['Pharmacist, doctor', 'Ahli farmasi, doktor']],
      [['Biotechnology', 'Bioteknologi'], ['Biotechnology researcher, biomedical engineer', 'Penyelidik bioteknologi, jurutera bioperubatan']],
      [['Cosmetics', 'Kosmetik'], ['Cosmetic chemist, cosmetic consultant', 'Ahli kimia kosmetik, pakar runding kosmetik']],
      [['Green technology', 'Teknologi hijau'], ['Green technology chemist, engineer', 'Ahli kimia teknologi hijau, jurutera']],
    ]) }),

  q('b1_4', '1.1', 'refresh', ['1.1 Development of chemical technology', '1.1 Perkembangan teknologi kimia'],
    ['**Table 1** shows three ways of preserving food. Which way uses the **newest** chemical technology?', '**Jadual 1** menunjukkan tiga cara mengawet makanan. Cara manakah menggunakan teknologi kimia yang **paling baharu**?'],
    [['Bread with nanocapsules', 'Roti dengan nanokapsul'], ['Fish preserved with salt', 'Ikan diawet dengan garam'], ['Fruit kept in sugar', 'Buah disimpan dalam gula'], ['Meat kept frozen', 'Daging disimpan beku']],
    [['Salting and sugaring have been used for centuries.', 'Penggaraman dan penggulaan telah digunakan sejak berabad-abad.'], ['Which method works at a scale of 10⁻⁹ m?', 'Kaedah manakah berfungsi pada skala 10⁻⁹ m?']],
    ['Food preservation developed from **salt or sugar**, to **freezing**, to **nanotechnology** (nanocapsules in bread). Nanocapsules are the most recent development.', 'Pengawetan makanan berkembang daripada **garam atau gula**, kepada **pembekuan**, kepada **nanoteknologi** (nanokapsul dalam roti). Nanokapsul ialah perkembangan yang paling baharu.'],
    { figure: tbl([['Method', 'Kaedah'], ['Example', 'Contoh']], [
      [['Salting or sugaring', 'Penggaraman atau penggulaan'], ['Salted fish, fruit in sugar', 'Ikan masin, buah dalam gula']],
      [['Freezing', 'Pembekuan'], ['Frozen meat', 'Daging beku']],
      [['Nanotechnology', 'Nanoteknologi'], ['Bread with nanocapsules', 'Roti dengan nanokapsul']],
    ]) }),

  q('b1_5', '1.1', 'refresh', ['1.1 Nanochemistry', '1.1 Nanokimia'],
    ['Nanochemistry studies the synthesis and properties of materials on a very small scale. How small is this scale?', 'Nanokimia mengkaji sintesis dan sifat bahan pada skala yang sangat kecil. Berapakah kecilnya skala ini?'],
    ['10⁻⁹ m', '10⁻³ m', '10⁻⁶ m', '10⁻¹² m'],
    [['"Nano" is the prefix for one billionth.', '"Nano" ialah awalan bagi satu per bilion.'], ['1 nm = 0.000 000 001 m.', '1 nm = 0.000 000 001 m.']],
    ['The nano scale is about **10⁻⁹ m** (1 nanometre). 10⁻³ m is a millimetre and 10⁻⁶ m is a micrometre; both are far too big.', 'Skala nano ialah kira-kira **10⁻⁹ m** (1 nanometer). 10⁻³ m ialah milimeter dan 10⁻⁶ m ialah mikrometer; kedua-duanya terlalu besar.']),

  /* ---------- 1.2 Scientific investigation in chemistry ---------- */
  q('b1_6', '1.2', 'advance', ['1.2 Hypothesis', '1.2 Hipotesis'],
    ['**Diagram 1** shows the results when 40.0 g of salt is stirred into 50.0 cm³ of water at three temperatures. Which **hypothesis** is being tested?', '**Rajah 1** menunjukkan keputusan apabila 40.0 g garam dikacau ke dalam 50.0 cm³ air pada tiga suhu. **Hipotesis** manakah yang diuji?'],
    [
      ['The higher the temperature of the water, the higher the solubility of salt', 'Semakin tinggi suhu air, semakin tinggi keterlarutan garam'],
      ['The longer the salt is stirred, the faster it dissolves', 'Semakin lama garam dikacau, semakin cepat ia larut'],
      ['The more salt is added, the higher the temperature of the water', 'Semakin banyak garam ditambah, semakin tinggi suhu air'],
      ['Salt dissolves in water', 'Garam larut di dalam air'],
    ],
    [['Only one thing changes between the beakers.', 'Hanya satu perkara berubah antara bikar-bikar itu.'], ['A hypothesis links the manipulated variable to the responding variable.', 'Hipotesis mengaitkan pemboleh ubah dimanipulasikan dengan pemboleh ubah bergerak balas.']],
    ['Only the **temperature** changes, and the amount that dissolves responds, so the hypothesis links temperature to **solubility**. Stirring time is kept the same, temperature is not caused by the salt, and "salt dissolves in water" relates no variables.', 'Hanya **suhu** berubah, dan amaun yang larut bergerak balas, jadi hipotesis mengaitkan suhu dengan **keterlarutan**. Masa mengacau dimalarkan, suhu tidak disebabkan oleh garam, dan "garam larut di dalam air" tidak mengaitkan pemboleh ubah.'],
    { figure: SALT }),

  q('b1_7', '1.2', 'refresh', ['1.2 Variables', '1.2 Pemboleh ubah'],
    ['Based on **Diagram 1**, what is the **manipulated variable** in this experiment?', 'Berdasarkan **Rajah 1**, apakah **pemboleh ubah dimanipulasikan** dalam eksperimen ini?'],
    [['Temperature of the water', 'Suhu air'], ['Solubility of the salt', 'Keterlarutan garam'], ['Volume of the water', 'Isi padu air'], ['Mass of the salt', 'Jisim garam']],
    [['The manipulated variable is what you change on purpose.', 'Pemboleh ubah dimanipulasikan ialah perkara yang anda ubah dengan sengaja.'], ['Compare the labels above Beakers I, II and III.', 'Bandingkan label di atas Bikar I, II dan III.']],
    ['The student **changes the temperature** (10.0, 30.0 and 80.0 °C), so it is manipulated. Solubility is the **responding** variable. Volume of water (50.0 cm³) and mass of salt (40.0 g) are **fixed**.', 'Murid **mengubah suhu** (10.0, 30.0 dan 80.0 °C), jadi ia dimanipulasikan. Keterlarutan ialah pemboleh ubah **bergerak balas**. Isi padu air (50.0 cm³) dan jisim garam (40.0 g) **dimalarkan**.'],
    { figure: SALT }),

  q('b1_8', '1.2', 'advance', ['1.2 Steps of the scientific method', '1.2 Langkah kaedah saintifik'],
    ['**Table 1** shows four steps of the scientific method. What is the correct **order** of the steps?', '**Jadual 1** menunjukkan empat langkah kaedah saintifik. Apakah **urutan** langkah yang betul?'],
    ['R → Q → P → S', 'Q → R → P → S', 'R → P → Q → S', 'P → R → Q → S'],
    [['The method always starts by using your senses.', 'Kaedah ini sentiasa bermula dengan menggunakan deria.'], ['Observe, then infer, then hypothesise, then control the variables.', 'Perhati, kemudian buat inferens, kemudian buat hipotesis, kemudian kawal pemboleh ubah.']],
    ['The order is **observation (R) → inference (Q) → hypothesis (P) → controlling variables (S)**. An inference explains an observation, so it cannot come first, and variables are controlled only after there is a hypothesis to test.', 'Urutannya **pemerhatian (R) → inferens (Q) → hipotesis (P) → mengawal pemboleh ubah (S)**. Inferens menerangkan pemerhatian, jadi ia tidak boleh didahulukan, dan pemboleh ubah dikawal hanya selepas ada hipotesis untuk diuji.'],
    { figure: tbl([['Step', 'Langkah'], ['Description', 'Keterangan']], [
      ['P', ['Making a hypothesis', 'Membuat hipotesis']],
      ['Q', ['Making an inference', 'Membuat inferens']],
      ['R', ['Making an observation', 'Membuat pemerhatian']],
      ['S', ['Controlling the variables', 'Mengawal pemboleh ubah']],
    ]) }),

  q('b1_9', '1.2', 'refresh', ['1.2 Inference', '1.2 Inferens'],
    ['Lumps of salt are left at the bottom of a beaker of cold water. A student says, "The salt did not dissolve completely **because the water is cold**." This statement is', 'Ketulan garam tertinggal di dasar bikar berisi air sejuk. Seorang murid berkata, "Garam tidak larut sepenuhnya **kerana air itu sejuk**." Pernyataan ini ialah'],
    [['an inference', 'inferens'], ['an observation', 'pemerhatian'], ['a conclusion', 'kesimpulan'], ['a manipulated variable', 'pemboleh ubah dimanipulasikan']],
    [['The student is giving a reason, not only describing what is seen.', 'Murid itu memberi sebab, bukan sekadar menerangkan apa yang dilihat.'], ['Explaining an event from data and past experience is ...', 'Menerangkan sesuatu peristiwa berdasarkan data dan pengalaman lalu ialah ...']],
    ['Giving a **reason** for what was seen is an **inference**. "Lumps are left at the bottom" would be the observation. A conclusion comes only after an experiment tests a hypothesis.', 'Memberi **sebab** bagi apa yang dilihat ialah **inferens**. "Ketulan tertinggal di dasar" ialah pemerhatian. Kesimpulan dibuat hanya selepas eksperimen menguji hipotesis.']),

  q('b1_10', '1.2', 'advance', ['1.2 Fixed variables', '1.2 Pemboleh ubah dimalarkan'],
    ['**Table 1** shows a plan to find out whether sugar increases the rate of melting of ice. Which variable must be **kept constant**?', '**Jadual 1** menunjukkan satu rancangan untuk mengetahui sama ada gula meningkatkan kadar pencairan ais. Pemboleh ubah manakah mesti **dimalarkan**?'],
    [['Mass of ice in each beaker', 'Jisim ais di dalam setiap bikar'], ['Presence of sugar', 'Kehadiran gula'], ['Time taken for the ice to melt', 'Masa yang diambil untuk ais mencair'], ['Rate of melting of ice', 'Kadar pencairan ais']],
    [['Two of the options are what you change and what you measure.', 'Dua daripada pilihan ialah perkara yang anda ubah dan yang anda ukur.'], ['A fair test keeps everything else the same.', 'Ujian adil mengekalkan semua perkara lain sama.']],
    ['The **mass of ice** must be the same in both beakers for a fair test. Sugar (added or not) is **manipulated**; the time to melt, and so the rate of melting, is **responding**.', '**Jisim ais** mesti sama dalam kedua-dua bikar supaya ujian adil. Gula (ditambah atau tidak) ialah **dimanipulasikan**; masa untuk mencair, dan oleh itu kadar pencairan, ialah **bergerak balas**.'],
    { figure: tbl([['Beaker', 'Bikar'], ['Contents', 'Kandungan'], ['Measured', 'Diukur']], [
      ['I', ['50 g of ice', '50 g ais'], ['Time for all the ice to melt', 'Masa untuk semua ais mencair']],
      ['II', ['50 g of ice + 5 g of sugar', '50 g ais + 5 g gula'], ['Time for all the ice to melt', 'Masa untuk semua ais mencair']],
    ]) }),

  /* ---------- 1.3 Apparatus and chemicals: use, management and handling ---------- */
  q('b1_11', '1.3', 'refresh', ['1.3 Hazard symbols', '1.3 Simbol bahaya'],
    ['**Diagram 1** shows the hazard symbol on a bottle of concentrated sulphuric acid. What does the symbol mean?', '**Rajah 1** menunjukkan simbol bahaya pada botol asid sulfurik pekat. Apakah maksud simbol itu?'],
    [['Corrosive', 'Mengakis'], ['Flammable', 'Mudah terbakar'], ['Toxic', 'Beracun'], ['Oxidising', 'Pengoksida']],
    [['Look at the drops falling onto a surface and a hand.', 'Lihat titisan yang jatuh ke atas permukaan dan tangan.'], ['The chemical eats away materials and skin.', 'Bahan kimia itu memakan bahan dan kulit.']],
    ['Liquid dripping onto a surface and a hand, which are eaten away, means **corrosive**. A flame means flammable, a skull means toxic and a flame over a circle means oxidising.', 'Cecair yang menitis ke atas permukaan dan tangan, yang terhakis, bermaksud **mengakis**. Nyalaan bermaksud mudah terbakar, tengkorak bermaksud beracun dan nyalaan di atas bulatan bermaksud pengoksida.'],
    { figure: { kind: 'hazard', items: [{ sym: 'corrosive', label: '' }] } }),

  q('b1_12', '1.3', 'advance', ['1.3 Storing chemicals', '1.3 Penyimpanan bahan kimia'],
    ['**Table 1** shows how some chemicals are stored in the laboratory. How should **hexane**, a volatile and flammable organic solvent, be stored?', '**Jadual 1** menunjukkan cara beberapa bahan kimia disimpan di dalam makmal. Bagaimanakah **heksana**, pelarut organik yang mudah meruap dan mudah terbakar, patut disimpan?'],
    [
      ['In a cool, shaded place away from sunlight and heat', 'Di tempat yang teduh, jauh daripada cahaya matahari dan haba'],
      ['Under paraffin oil', 'Di dalam minyak parafin'],
      ['In the locked cabinet for corrosive chemicals', 'Di dalam kabinet berkunci untuk bahan mengakis'],
      ['In an open beaker inside the fume chamber', 'Di dalam bikar terbuka di dalam kebuk wasap'],
    ],
    [['Hexane is a hydrocarbon. What could set it alight?', 'Heksana ialah hidrokarbon. Apakah yang boleh menyalakannya?'], ['Keep it away from sources of heat and light.', 'Jauhkannya daripada sumber haba dan cahaya.']],
    ['Volatile, flammable **hydrocarbons and organic solvents** are stored in a cool, shaded place **away from sunlight and heat**. Paraffin oil is for reactive metals, the locked cabinet is for corrosives (pH < 5 or > 9), and an open beaker lets the vapour escape.', '**Hidrokarbon dan pelarut organik** yang mudah meruap dan terbakar disimpan di tempat teduh **jauh daripada cahaya matahari dan haba**. Minyak parafin untuk logam reaktif, kabinet berkunci untuk bahan mengakis (pH < 5 atau > 9), dan bikar terbuka membiarkan wap terlepas.'],
    { figure: tbl([['Chemical', 'Bahan kimia'], ['Storage', 'Penyimpanan']], [
      [['Potassium', 'Kalium'], ['Under paraffin oil', 'Di dalam minyak parafin']],
      [['Silver nitrate solution', 'Larutan argentum nitrat'], ['In a dark bottle', 'Di dalam botol gelap']],
      [['Sodium hydroxide, pH 14', 'Natrium hidroksida, pH 14'], ['Locked cabinet', 'Kabinet berkunci']],
      [['Hexane', 'Heksana'], ['?', '?']],
    ]) }),

  q('b1_13', '1.3', 'refresh', ['1.3 Mercury spill', '1.3 Tumpahan merkuri'],
    ['A mercury thermometer breaks and mercury spills onto the bench. After telling the teacher and keeping everyone away, what should be **sprinkled over the spill**?', 'Sebatang termometer merkuri pecah dan merkuri tertumpah ke atas meja. Selepas memaklumkan guru dan menjauhkan semua orang, apakah yang patut **ditaburkan ke atas tumpahan itu**?'],
    [['Sulphur powder', 'Serbuk sulfur'], ['Sand', 'Pasir'], ['Water', 'Air'], ['Sodium hydroxide powder', 'Serbuk natrium hidroksida']],
    [['Mercury vapour is toxic, so the spill must be covered with something that reacts with it.', 'Wap merkuri beracun, jadi tumpahan mesti ditutup dengan bahan yang bertindak balas dengannya.'], ['It is a yellow non-metal powder.', 'Ia serbuk bukan logam berwarna kuning.']],
    ['**Sulphur powder** is sprinkled to cover a mercury spill, then the Fire and Rescue Department is called. Sand is used to stop other chemical spills from spreading, and water or alkali does not deal with mercury.', '**Serbuk sulfur** ditaburkan untuk menutup tumpahan merkuri, kemudian Jabatan Bomba dan Penyelamat dihubungi. Pasir digunakan untuk menyekat tumpahan bahan kimia lain daripada merebak, dan air atau alkali tidak menangani merkuri.']),

  q('b1_14', '1.3', 'advance', ['1.3 Hazard symbols', '1.3 Simbol bahaya'],
    ['**Diagram 1** shows four hazard symbols, P, Q, R and S. Which symbol should be on a bottle of **hexane**, a liquid that catches fire easily?', '**Rajah 1** menunjukkan empat simbol bahaya, P, Q, R dan S. Simbol manakah patut ada pada botol **heksana**, cecair yang mudah terbakar?'],
    ['P', 'Q', 'R', 'S'],
    [['"Catches fire easily" means flammable.', '"Mudah terbakar" bermaksud mudah menyala.'], ['Look for a plain flame on a line.', 'Cari nyalaan biasa di atas garisan.']],
    ['**P** is the flame symbol for **flammable** substances such as hexane and alcohol. Q (skull) is toxic, R is corrosive and S (tree and fish) is harmful to the environment.', '**P** ialah simbol nyalaan bagi bahan **mudah terbakar** seperti heksana dan alkohol. Q (tengkorak) ialah beracun, R ialah mengakis dan S (pokok dan ikan) ialah membahayakan persekitaran.'],
    { figure: { kind: 'hazard', items: [{ sym: 'flame', label: 'P' }, { sym: 'skull', label: 'Q' }, { sym: 'corrosive', label: 'R' }, { sym: 'env', label: 'S' }] } }),
])

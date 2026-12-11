import { q, tbl, CH } from './bab13q.js'

/* T5 Bab 5 · Objective Set 1 (whole chapter, SPM style): b13_1 – b13_14. Never reused in subtopic practice. */

export const BAB13_SET1 = Object.fromEntries([
  /* ---------- 5.1 Oils and fats ---------- */
  q('b13_1', '5.1', 'advance', ['5.1 Oils vs fats', '5.1 Minyak lwn lemak'],
    ['**Table 1** shows information about two substances, X and Y. Which statement is correct?', '**Jadual 1** menunjukkan maklumat tentang dua bahan, X dan Y. Pernyataan manakah betul?'],
    [
      ['X is an oil because it has a high percentage of unsaturated fatty acids', 'X ialah minyak kerana mempunyai peratusan asid lemak tak tepu yang tinggi'],
      ['X is a fat because it comes from a plant', 'X ialah lemak kerana berasal daripada tumbuhan'],
      ['Y is an oil because it has a high melting point', 'Y ialah minyak kerana mempunyai takat lebur tinggi'],
      ['Y has more C=C double bonds than X', 'Y mempunyai lebih banyak ikatan ganda dua C=C daripada X'],
    ],
    [['Oils are liquid at room temperature.', 'Minyak ialah cecair pada suhu bilik.'], ['Unsaturated means it has C=C.', 'Tak tepu bermaksud ada C=C.']],
    ['**X** is liquid, from a plant and mostly **unsaturated**, so it is an **oil** (like palm oil). **Y** is solid, from an animal, mostly saturated with a high melting point, so it is a **fat** (like butter) with **fewer** C=C.', '**X** cecair, daripada tumbuhan dan kebanyakannya **tak tepu**, jadi ia **minyak** (seperti minyak sawit). **Y** pepejal, daripada haiwan, kebanyakannya tepu dengan takat lebur tinggi, jadi ia **lemak** (seperti mentega) dengan **kurang** C=C.'],
    { figure: tbl([['', ''], ['X', 'X'], ['Y', 'Y']], [
      [['Source', 'Sumber'], ['Plant', 'Tumbuhan'], ['Animal', 'Haiwan']],
      [['State at room temperature', 'Keadaan pada suhu bilik'], ['Liquid', 'Cecair'], ['Solid', 'Pepejal']],
      [['Unsaturated fatty acids', 'Asid lemak tak tepu'], ['High %', '% tinggi'], ['Low %', '% rendah']],
    ]) }),

  q('b13_2', '5.1', 'refresh', ['5.1 Hydrogenation', '5.1 Penghidrogenan'],
    ['Margarine is made from vegetable oil by **hydrogenation**. Which conditions are used?', 'Marjerin dihasilkan daripada minyak sayuran melalui **penghidrogenan**. Apakah keadaan yang digunakan?'],
    [['Hydrogen gas is passed into hot oil with nickel as a catalyst', 'Gas hidrogen disalurkan ke dalam minyak panas dengan nikel sebagai mangkin'], ['Oxygen gas is passed into cold oil', 'Gas oksigen disalurkan ke dalam minyak sejuk'], ['The oil is boiled with concentrated sodium hydroxide', 'Minyak dididihkan dengan natrium hidroksida pekat'], ['The oil is mixed with sulphur and heated', 'Minyak dicampur dengan sulfur dan dipanaskan']],
    [['Hydrogen atoms are added across C=C.', 'Atom hidrogen ditambah merentasi C=C.'], ['A metal catalyst is needed.', 'Mangkin logam diperlukan.']],
    ['H₂ is passed into **hot oil** with **nickel** as a catalyst; the C=C bonds open and H atoms add on, so the oil becomes a saturated fat. Boiling with NaOH is saponification; sulphur is for vulcanising rubber.', 'H₂ disalurkan ke dalam **minyak panas** dengan **nikel** sebagai mangkin; ikatan C=C terbuka dan atom H ditambah, jadi minyak menjadi lemak tepu. Mendidih dengan NaOH ialah saponifikasi; sulfur untuk memvulkankan getah.']),

  q('b13_3', '5.1', 'advance', ['5.1 Unsaturated fatty acids', '5.1 Asid lemak tak tepu'],
    ['**Diagram 1** shows part of fatty acid P. An oil containing P **goes rancid more easily** in air. Why?', '**Rajah 1** menunjukkan sebahagian asid lemak P. Minyak yang mengandungi P **lebih mudah tengik** apabila terdedah kepada udara. Mengapa?'],
    [
      ['P is unsaturated; oxygen reacts with its C=C double bond', 'P tak tepu; oksigen bertindak balas dengan ikatan ganda dua C=C'],
      ['P is saturated, so it has no double bonds', 'P tepu, jadi tiada ikatan ganda dua'],
      ['P has a very high melting point', 'P mempunyai takat lebur sangat tinggi'],
      ['P contains nickel from hydrogenation', 'P mengandungi nikel daripada penghidrogenan'],
    ],
    [['Look for a double bond in the chain.', 'Cari ikatan ganda dua dalam rantai.'], ['C=C is the reactive part.', 'C=C ialah bahagian yang reaktif.']],
    ['P has a **C=C double bond**, so it is an **unsaturated** fatty acid. **Oxygen** in the air reacts at the C=C, so the oil is oxidised and goes rancid sooner. Saturated fats have no C=C and last longer.', 'P mempunyai **ikatan ganda dua C=C**, jadi ia asid lemak **tak tepu**. **Oksigen** di udara bertindak balas pada C=C, jadi minyak teroksida dan cepat tengik. Lemak tepu tiada C=C dan lebih tahan lama.'],
    { figure: { kind: 'struct', chain: [CH('H', 'H', { l: 'H' }), CH('H', 'H'), { t: 'H', bond: 2 }, { t: 'H' }, CH('H', 'H'), CH('H', 'H', { r: 'COOH' })] } }),

  /* ---------- 5.2 Cleaning agents ---------- */
  q('b13_4', '5.2', 'advance', ['5.2 Soap anion', '5.2 Anion sabun'],
    ['**Diagram 1** shows a soap anion. Which part **dissolves in grease**, and why?', '**Rajah 1** menunjukkan anion sabun. Bahagian manakah **larut dalam gris**, dan mengapa?'],
    [['P, because it is hydrophobic', 'P, kerana ia hidrofobik'], ['Q, because it is hydrophilic', 'Q, kerana ia hidrofilik'], ['P, because it is charged', 'P, kerana ia bercas'], ['Q, because it is a long hydrocarbon chain', 'Q, kerana ia rantai hidrokarbon panjang']],
    [['"Hydrophobic" means it avoids water.', '"Hidrofobik" bermaksud menolak air.'], ['The long hydrocarbon tail is like grease.', 'Ekor hidrokarbon panjang serupa dengan gris.']],
    ['**P** is the long hydrocarbon **tail**, which is **hydrophobic** and dissolves in grease. **Q** is the charged head (–COO⁻), which is hydrophilic and dissolves in water.', '**P** ialah **ekor** hidrokarbon panjang yang **hidrofobik** dan larut dalam gris. **Q** ialah kepala bercas (–COO⁻) yang hidrofilik dan larut dalam air.'],
    { figure: { kind: 'soap', view: 'ion', tags: ['P', 'Q'] } }),

  q('b13_5', '5.2', 'advance', ['5.2 Cleaning in hard water', '5.2 Pencucian dalam air liat'],
    ['**Table 1** shows the results of washing a greasy cloth in **hard water** with cleaning agents A and B. Why does B **not** remove the grease?', '**Jadual 1** menunjukkan keputusan mencuci kain bergris dalam **air liat** dengan agen pencuci A dan B. Mengapakah B **tidak** menanggalkan gris?'],
    [
      ['B is a soap; its anions react with Ca²⁺ and Mg²⁺ to form scum', 'B ialah sabun; anionnya bertindak balas dengan Ca²⁺ dan Mg²⁺ membentuk kekat'],
      ['B is a detergent that dissolves in grease completely', 'B ialah detergen yang larut sepenuhnya dalam gris'],
      ['B has no hydrophobic part', 'B tiada bahagian hidrofobik'],
      ['Hard water contains too many H⁺ ions', 'Air liat mengandungi terlalu banyak ion H⁺'],
    ],
    [['–COO⁻ is a soap anion; –OSO₃⁻ is a detergent anion.', '–COO⁻ ialah anion sabun; –OSO₃⁻ ialah anion detergen.'], ['Hard water has calcium and magnesium ions.', 'Air liat mengandungi ion kalsium dan magnesium.']],
    ['B (–COO⁻) is a **soap**. In hard water its anions combine with **Ca²⁺/Mg²⁺** to form insoluble **scum**, so fewer anions are left to clean. A (–OSO₃⁻) is a **detergent**, whose calcium and magnesium salts are soluble, so it still works.', 'B (–COO⁻) ialah **sabun**. Dalam air liat, anionnya bergabung dengan **Ca²⁺/Mg²⁺** membentuk **kekat** tak larut, jadi kurang anion untuk mencuci. A (–OSO₃⁻) ialah **detergen**, yang garam kalsium dan magnesiumnya larut, jadi ia masih berkesan.'],
    { figure: tbl([['Agent', 'Agen'], ['Anion formula', 'Formula anion'], ['Result in hard water', 'Keputusan dalam air liat']], [
      ['A', 'CH₃(CH₂)₁₁OSO₃⁻', ['Grease removed', 'Gris ditanggalkan']],
      ['B', 'CH₃(CH₂)₁₆COO⁻', ['Grease remains', 'Gris masih ada']],
    ]) }),

  q('b13_6', '5.2', 'refresh', ['5.2 Saponification', '5.2 Saponifikasi'],
    ['A student wants to prepare the soap **potassium palmitate** from palm oil. Which substance must be used?', 'Seorang murid ingin menyediakan sabun **kalium palmitat** daripada minyak sawit. Bahan manakah perlu digunakan?'],
    [['Concentrated potassium hydroxide', 'Kalium hidroksida pekat'], ['Concentrated sodium hydroxide', 'Natrium hidroksida pekat'], ['Concentrated sulphuric acid', 'Asid sulfurik pekat'], ['Potassium chloride solution', 'Larutan kalium klorida']],
    [['Saponification needs a concentrated alkali.', 'Saponifikasi memerlukan alkali pekat.'], ['The metal in the soap comes from the alkali.', 'Logam dalam sabun datang daripada alkali.']],
    ['Saponification is the **hydrolysis of oil by a concentrated alkali**: oil + alkali → soap + glycerol. To get a **potassium** soap, use **KOH**; NaOH gives sodium palmitate. Sulphuric acid is used to make detergents.', 'Saponifikasi ialah **hidrolisis minyak oleh alkali pekat**: minyak + alkali → sabun + gliserol. Untuk sabun **kalium**, gunakan **KOH**; NaOH menghasilkan natrium palmitat. Asid sulfurik digunakan untuk membuat detergen.']),

  /* ---------- 5.3 Food additives ---------- */
  q('b13_7', '5.3', 'advance', ['5.3 Food additives', '5.3 Bahan tambah makanan'],
    ['**Table 1** shows food additives in four products. Which row gives the **correct type** of additive?', '**Jadual 1** menunjukkan bahan tambah makanan dalam empat produk. Baris manakah memberi **jenis** bahan tambah yang **betul**?'],
    ['R', 'P', 'Q', 'S'],
    [['Lecithin helps oil and water mix.', 'Lesitin membantu minyak dan air bercampur.'], ['Pectin makes jam set.', 'Pektin menjadikan jem pekat.']],
    ['Only **R** is right: **lecithin** in chocolate is an **emulsifier**. Sodium nitrite in sausages is a **preservative** (not P), MSG is a **flavouring** (not Q), and pectin in jam is a **stabiliser** (not S).', 'Hanya **R** betul: **lesitin** dalam coklat ialah **pengemulsi**. Natrium nitrit dalam sosej ialah **pengawet** (bukan P), MSG ialah **perisa** (bukan Q), dan pektin dalam jem ialah **penstabil** (bukan S).'],
    { figure: tbl([['', ''], ['Food', 'Makanan'], ['Additive', 'Bahan tambah'], ['Type', 'Jenis']], [
      ['P', ['Sausage', 'Sosej'], ['Sodium nitrite', 'Natrium nitrit'], ['Colouring', 'Pewarna']],
      ['Q', ['Instant noodles', 'Mi segera'], ['MSG', 'MSG'], ['Antioxidant', 'Pengantioksida']],
      ['R', ['Chocolate', 'Coklat'], ['Lecithin', 'Lesitin'], ['Emulsifier', 'Pengemulsi']],
      ['S', ['Jam', 'Jem'], ['Pectin', 'Pektin'], ['Preservative', 'Pengawet']],
    ]) }),

  q('b13_8', '5.3', 'refresh', ['5.3 Antioxidants', '5.3 Pengantioksida'],
    ['**Tocopherol** (vitamin E) is added to margarine. What is its function?', '**Tokoferol** (vitamin E) ditambah ke dalam marjerin. Apakah fungsinya?'],
    [['To stop fats being oxidised and going rancid', 'Untuk menghalang lemak daripada teroksida dan menjadi tengik'], ['To make the margarine sweeter', 'Untuk menjadikan marjerin lebih manis'], ['To give the margarine a yellow colour', 'Untuk memberi warna kuning kepada marjerin'], ['To kill bacteria by drawing out water', 'Untuk membunuh bakteria dengan menarik keluar air']],
    [['It is an antioxidant.', 'Ia pengantioksida.'], ['Rancid fat has reacted with oxygen.', 'Lemak tengik telah bertindak balas dengan oksigen.']],
    ['Tocopherol is an **antioxidant**: it **prevents oxidation** of fats and oils, so the food does not go **rancid**. Ascorbic acid (vitamin C) and citric acid do the same job.', 'Tokoferol ialah **pengantioksida**: ia **menghalang pengoksidaan** lemak dan minyak, jadi makanan tidak menjadi **tengik**. Asid askorbik (vitamin C) dan asid sitrik berfungsi sama.']),

  /* ---------- 5.4 Medicines and cosmetics ---------- */
  q('b13_9', '5.4', 'advance', ['5.4 Antimicrobial medicines', '5.4 Ubat antimikrob'],
    ['**Table 1** describes two antimicrobial medicines, X and Y. What are X and Y?', '**Jadual 1** menghuraikan dua ubat antimikrob, X dan Y. Apakah X dan Y?'],
    [['X: antiseptic, Y: antibiotic', 'X: antiseptik, Y: antibiotik'], ['X: antibiotic, Y: antiseptic', 'X: antibiotik, Y: antiseptik'], ['X: disinfectant, Y: analgesic', 'X: disinfektan, Y: analgesik'], ['X: analgesic, Y: antihistamine', 'X: analgesik, Y: antihistamin']],
    [['One is only used on the outside of the body.', 'Satu hanya digunakan di luar badan.'], ['Tuberculosis is caused by bacteria inside the body.', 'Batuk kering disebabkan oleh bakteria di dalam badan.']],
    ['**X** is applied to wounds and must not be swallowed: an **antiseptic** (e.g. iodine, hydrogen peroxide). **Y** treats tuberculosis and pneumonia: an **antibiotic** (e.g. streptomycin, penicillin), which must be taken until the course is finished.', '**X** disapu pada luka dan tidak boleh ditelan: **antiseptik** (cth. iodin, hidrogen peroksida). **Y** merawat batuk kering dan radang paru-paru: **antibiotik** (cth. streptomisin, penisilin), yang mesti dihabiskan mengikut preskripsi.'],
    { figure: tbl([['Medicine', 'Ubat'], ['Description', 'Penerangan']], [
      ['X', ['Applied to cuts and wounds; must not be eaten', 'Disapu pada luka; tidak boleh dimakan']],
      ['Y', ['Used to treat tuberculosis and pneumonia', 'Digunakan untuk merawat batuk kering dan radang paru-paru']],
    ]) }),

  q('b13_10', '5.4', 'advance', ['5.4 Banned ingredients', '5.4 Bahan terlarang'],
    ['**Table 1** shows the ingredients of four skin creams. Which cream contains a **banned** ingredient that can damage the kidneys and nervous system?', '**Jadual 1** menunjukkan kandungan empat krim kulit. Krim manakah mengandungi bahan **terlarang** yang boleh merosakkan buah pinggang dan sistem saraf?'],
    ['S', 'P', 'Q', 'R'],
    [['This metal is found in some illegal whitening creams.', 'Logam ini terdapat dalam sesetengah krim pemutih haram.'], ['Glycerin and lecithin are safe base ingredients.', 'Gliserin dan lesitin ialah bahan asas yang selamat.']],
    ['**S** contains **mercury**, banned in cosmetics because it damages the **kidneys and nervous system**. Water, glycerin, lecithin, stearic acid, xanthan gum and essential oils are normal base ingredients.', '**S** mengandungi **merkuri**, yang dilarang dalam kosmetik kerana merosakkan **buah pinggang dan sistem saraf**. Air, gliserin, lesitin, asid stearik, gam xantan dan minyak pati ialah bahan asas biasa.'],
    { figure: tbl([['Cream', 'Krim'], ['Ingredients', 'Kandungan']], [
      ['P', ['Water, glycerin, essential oil', 'Air, gliserin, minyak pati']],
      ['Q', ['Water, lecithin, xanthan gum', 'Air, lesitin, gam xantan']],
      ['R', ['Water, stearic acid, glycerin', 'Air, asid stearik, gliserin']],
      ['S', ['Water, mercury compound, fragrance', 'Air, sebatian merkuri, pewangi']],
    ]) }),

  /* ---------- 5.5 Nanotechnology ---------- */
  q('b13_11', '5.5', 'advance', ['5.5 Nanoscale', '5.5 Skala nano'],
    ['**Table 1** shows the sizes of four objects. Which object is a **nanoparticle**?', '**Jadual 1** menunjukkan saiz empat objek. Objek manakah ialah **zarah nano**?'],
    [['Gold nanoparticle, 10 nm', 'Zarah nano emas, 10 nm'], ['Water molecule, 0.1 nm', 'Molekul air, 0.1 nm'], ['Red blood cell, 5 µm', 'Sel darah merah, 5 µm'], ['Human hair, 100 µm', 'Rambut manusia, 100 µm']],
    [['Nanoparticles are 1–100 nm.', 'Zarah nano bersaiz 1–100 nm.'], ['1 µm = 1000 nm.', '1 µm = 1000 nm.']],
    ['Nanoparticles are between **1 nm and 100 nm**. Only the gold particle (**10 nm**) fits. A water molecule (0.1 nm) is smaller; a red blood cell (5000 nm) and a hair (100 000 nm) are much bigger.', 'Zarah nano bersaiz antara **1 nm hingga 100 nm**. Hanya zarah emas (**10 nm**) memenuhi julat ini. Molekul air (0.1 nm) lebih kecil; sel darah merah (5000 nm) dan rambut (100 000 nm) jauh lebih besar.'],
    { figure: tbl([['Object', 'Objek'], ['Size', 'Saiz']], [
      [['Water molecule', 'Molekul air'], '0.1 nm'],
      [['Gold nanoparticle', 'Zarah nano emas'], '10 nm'],
      [['Red blood cell', 'Sel darah merah'], '5 µm'],
      [['Human hair', 'Rambut manusia'], '100 µm'],
    ]) }),

  q('b13_12', '5.5', 'advance', ['5.5 Graphene', '5.5 Grafena'],
    ['**Diagram 1** shows the structure of graphene. Which two properties make it suitable for **touch screens**?', '**Rajah 1** menunjukkan struktur grafena. Dua sifat manakah menjadikannya sesuai untuk **skrin sentuh**?'],
    [['Transparent and conducts electricity', 'Lut sinar dan mengkonduksikan elektrik'], ['Opaque and an insulator', 'Legap dan penebat'], ['Soft and soluble in water', 'Lembut dan larut dalam air'], ['Brittle and magnetic', 'Rapuh dan bermagnet']],
    [['You must see the display through it.', 'Anda mesti melihat paparan melaluinya.'], ['It must sense your finger electrically.', 'Ia mesti mengesan jari anda secara elektrik.']],
    ['Graphene is a single layer of carbon atoms that is **transparent** and an excellent **conductor of electricity** with very low resistance, so it suits touch screens and other electronics. It is also very strong, hard and elastic.', 'Grafena ialah satu lapisan atom karbon yang **lut sinar** dan **konduktor elektrik** yang sangat baik dengan rintangan sangat rendah, jadi sesuai untuk skrin sentuh dan elektronik lain. Ia juga sangat kuat, keras dan elastik.'],
    { figure: { kind: 'chains', items: [{ type: 'graphene', label: ['Graphene', 'Grafena'] }] } }),

  /* ---------- 5.6 Green technology ---------- */
  q('b13_13', '5.6', 'advance', ['5.6 Wastewater treatment', '5.6 Rawatan air sisa'],
    ['**Table 1** shows steps P, Q, R and S in treating industrial wastewater. What is the **correct order**?', '**Jadual 1** menunjukkan langkah P, Q, R dan S dalam rawatan air sisa industri. Apakah **urutan yang betul**?'],
    ['Q → S → P → R', 'Q → P → S → R', 'S → Q → P → R', 'Q → S → R → P'],
    [['Large solid waste must come out before electrocoagulation.', 'Sisa pepejal besar mesti dikeluarkan sebelum elektropenggumpalan.'], ['The clean effluent is released last.', 'Efluen yang bersih dilepaskan paling akhir.']],
    ['**Q** pump the wastewater in, **S** remove solid waste, **P** electrocoagulation makes the pollutants form flocs, **R** separate the sludge and release the treated effluent.', '**Q** air sisa dipam masuk, **S** asingkan sisa pepejal, **P** elektropenggumpalan menyebabkan bahan pencemar membentuk flok, **R** asingkan enapcemar dan lepaskan efluen yang telah dirawat.'],
    { figure: tbl([['Step', 'Langkah'], ['Process', 'Proses']], [
      ['P', ['Electrocoagulation: pollutants form flocs', 'Elektropenggumpalan: bahan pencemar membentuk flok']],
      ['Q', ['Wastewater is pumped in', 'Air sisa dipam masuk']],
      ['R', ['Sludge is separated and treated effluent is released', 'Enapcemar diasingkan dan efluen dirawat dilepaskan']],
      ['S', ['Solid waste is removed', 'Sisa pepejal diasingkan']],
    ]) }),

  q('b13_14', '5.6', 'refresh', ['5.6 Electrocoagulation', '5.6 Elektropenggumpalan'],
    ['**Electrocoagulation** is a green technology for treating wastewater. Which statement is correct?', '**Elektropenggumpalan** ialah teknologi hijau untuk merawat air sisa. Pernyataan manakah betul?'],
    [
      ['It uses electrolysis with carbon or copper electrodes, and the wastewater is the electrolyte', 'Ia menggunakan elektrolisis dengan elektrod karbon atau kuprum, dan air sisa ialah elektrolit'],
      ['It uses bacteria to digest heavy metals', 'Ia menggunakan bakteria untuk mencerna logam berat'],
      ['It burns the wastewater in an incinerator', 'Ia membakar air sisa di dalam insinerator'],
      ['It adds plastic to absorb the pollutants', 'Ia menambah plastik untuk menyerap bahan pencemar'],
    ],
    [['"Electro" tells you a current is used.', '"Elektro" memberitahu arus digunakan.'], ['Pollutants clump into flocs.', 'Bahan pencemar bergumpal menjadi flok.']],
    ['Electrocoagulation uses **electrolysis**: **carbon or copper electrodes** are placed in the wastewater, which acts as the **electrolyte**, and the pollutants form **flocs** that can be separated. Heavy metals are hard to break down biologically.', 'Elektropenggumpalan menggunakan **elektrolisis**: **elektrod karbon atau kuprum** diletakkan dalam air sisa, yang bertindak sebagai **elektrolit**, dan bahan pencemar membentuk **flok** yang boleh diasingkan. Logam berat sukar diuraikan secara biologi.']),
])

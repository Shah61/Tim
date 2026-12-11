import { q, tbl, CH } from './bab12q.js'

/* T5 Bab 4 · Objective Set 1 (whole chapter, SPM style): b12_1 – b12_14. Never reused in subtopic practice. */

export const BAB12_SET1 = Object.fromEntries([
  /* ---------- 4.1 Polymer ---------- */
  q('b12_1', '4.1', 'refresh', ['4.1 Polymers and monomers', '4.1 Polimer dan monomer'],
    ['**Table 1** shows four polymers and their monomers. Which pair is **correct**?', '**Jadual 1** menunjukkan empat polimer dan monomernya. Pasangan manakah **betul**?'],
    ['P', 'Q', 'R', 'S'],
    [['Starch and cellulose share the same monomer.', 'Kanji dan selulosa berkongsi monomer yang sama.'], ['Natural rubber is made from isoprene.', 'Getah asli terhasil daripada isoprena.']],
    ['Only **P** is right: **starch** is built from **glucose**. Protein is made from **amino acids**, natural rubber from **isoprene** and polystyrene from **styrene**.', 'Hanya **P** betul: **kanji** terbina daripada **glukosa**. Protein terhasil daripada **asid amino**, getah asli daripada **isoprena** dan polistirena daripada **stirena**.'],
    { figure: tbl([['', ''], ['Polymer', 'Polimer'], ['Monomer', 'Monomer']], [
      ['P', ['Starch', 'Kanji'], ['Glucose', 'Glukosa']],
      ['Q', ['Protein', 'Protein'], ['Glucose', 'Glukosa']],
      ['R', ['Natural rubber', 'Getah asli'], ['Styrene', 'Stirena']],
      ['S', ['Polystyrene', 'Polistirena'], ['Isoprene', 'Isoprena']],
    ]) }),

  q('b12_2', '4.1', 'advance', ['4.1 Types of polymer', '4.1 Jenis polimer'],
    ['**Diagram 1** shows the structures of three polymers, X, Y and Z. Which polymer **cannot be remoulded** after heating and chars instead?', '**Rajah 1** menunjukkan struktur tiga polimer, X, Y dan Z. Polimer manakah **tidak dapat diacu semula** selepas dipanaskan dan hangus?'],
    ['Y', 'X', 'Z', ['X and Z', 'X dan Z']],
    [['Look for the polymer with many cross-links.', 'Cari polimer yang mempunyai banyak rangkai silang.'], ['Many cross-links lock the chains in place.', 'Banyak rangkai silang mengunci rantai pada tempatnya.']],
    ['**Y** has **many cross-links**, so it is a **thermoset** (like melamine and bakelite): it decomposes or chars when heated and cannot be recycled. X (no cross-links) is a thermoplastic that can be remoulded; Z (a few cross-links) is an elastomer.', '**Y** mempunyai **banyak rangkai silang**, jadi ia **termoset** (seperti melamina dan bakelit): ia terurai atau hangus apabila dipanaskan dan tidak dapat dikitar semula. X (tiada rangkai silang) ialah termoplastik yang boleh diacu semula; Z (sedikit rangkai silang) ialah elastomer.'],
    { figure: { kind: 'chains', items: [{ type: 'linear', label: 'X' }, { type: 'thermoset', label: 'Y' }, { type: 'elastomer', label: 'Z' }] } }),

  q('b12_3', '4.1', 'advance', ['4.1 Addition polymerisation', '4.1 Pempolimeran penambahan'],
    ['**Diagram 1** shows the repeating unit of a polymer used to make **water pipes**. What is its monomer?', '**Rajah 1** menunjukkan unit ulangan suatu polimer yang digunakan untuk membuat **paip air**. Apakah monomernya?'],
    [['Chloroethene (vinyl chloride)', 'Kloroetena (vinil klorida)'], ['Ethene', 'Etena'], ['Propene', 'Propena'], ['Styrene', 'Stirena']],
    [['Put the C=C back between the two carbons.', 'Kembalikan C=C antara dua karbon.'], ['One H is replaced by Cl.', 'Satu H digantikan oleh Cl.']],
    ['Restoring the C=C gives **CH₂=CHCl, chloroethene (vinyl chloride)**, which forms **polyvinyl chloride (PVC)**: strong and hard, used for water pipes and electrical insulation. Ethene, propene and styrene have no Cl.', 'Mengembalikan C=C memberi **CH₂=CHCl, kloroetena (vinil klorida)**, yang membentuk **polivinil klorida (PVC)**: kuat dan keras, digunakan untuk paip air dan penebat elektrik. Etena, propena dan stirena tiada Cl.'],
    { figure: { kind: 'struct', polymer: true, chain: [CH('H', 'H'), CH('Cl', 'H')] } }),

  q('b12_4', '4.1', 'advance', ['4.1 Condensation polymerisation', '4.1 Pempolimeran kondensasi'],
    ['**Table 1** shows the monomers used to make two polymers. Which statement about **both reactions** is correct?', '**Jadual 1** menunjukkan monomer yang digunakan untuk menghasilkan dua polimer. Pernyataan manakah betul tentang **kedua-dua tindak balas**?'],
    [
      ['Each uses two different monomers and gives off a small molecule as well as the polymer', 'Setiap satu menggunakan dua monomer berbeza dan membebaskan molekul kecil selain polimer'],
      ['Each opens a C=C double bond in one monomer', 'Setiap satu membuka ikatan ganda dua C=C dalam satu monomer'],
      ['Each produces only the polymer and nothing else', 'Setiap satu menghasilkan polimer sahaja'],
      ['Each produces a natural polymer', 'Setiap satu menghasilkan polimer semula jadi'],
    ],
    [['Look at the last column.', 'Lihat lajur terakhir.'], ['This is condensation polymerisation.', 'Ini ialah pempolimeran kondensasi.']],
    ['Both are **condensation polymerisation**: at least **two different monomers**, each with two functional groups, join and give off **water** (Terylene) or **HCl** (nylon). Addition polymerisation opens C=C and gives only the polymer. Nylon and Terylene are synthetic.', 'Kedua-duanya **pempolimeran kondensasi**: sekurang-kurangnya **dua monomer berbeza**, setiap satu dengan dua kumpulan berfungsi, bergabung dan membebaskan **air** (terilena) atau **HCl** (nilon). Pempolimeran penambahan membuka C=C dan menghasilkan polimer sahaja. Nilon dan terilena ialah polimer sintetik.'],
    { figure: tbl([['Polymer', 'Polimer'], ['Monomers', 'Monomer'], ['Other product', 'Hasil lain']], [
      [['Terylene', 'Terilena'], ['1,2-ethanediol + terephthalic acid', '1,2-etanadiol + asid tereftalik'], ['Water', 'Air']],
      [['Nylon', 'Nilon'], ['1,6-hexanediamine + decanedioyl dichloride', '1,6-heksanadiamina + dekanadioil diklorida'], ['Hydrogen chloride', 'Hidrogen klorida']],
    ]) }),

  q('b12_5', '4.1', 'refresh', ['4.1 Making nylon', '4.1 Penghasilan nilon'],
    ['In the nylon activity, solution B (1,6-diaminohexane in water) is poured slowly onto solution A (decanedioyl dichloride in hexane). **Where does the nylon form?**', 'Dalam aktiviti nilon, larutan B (1,6-diaminoheksana dalam air) dituang perlahan-lahan ke atas larutan A (dekanadioil diklorida dalam heksana). **Di manakah nilon terbentuk?**'],
    [['At the surface between the two layers', 'Di permukaan antara dua lapisan'], ['At the bottom of the beaker', 'Di dasar bikar'], ['On the surface of the top layer, touching the air', 'Di permukaan lapisan atas, bersentuhan dengan udara'], ['Evenly throughout both solutions', 'Sekata di seluruh kedua-dua larutan']],
    [['The two monomers are in liquids that do not mix.', 'Dua monomer berada dalam cecair yang tidak bercampur.'], ['They can only meet where the liquids touch.', 'Ia hanya boleh bertemu di tempat cecair bersentuhan.']],
    ['The monomers meet only at the **interface between the two layers**, so the nylon forms there and is pulled out as a thread onto a glass rod. That is why B is poured slowly, to avoid mixing.', 'Monomer hanya bertemu di **permukaan antara dua lapisan**, jadi nilon terbentuk di situ dan ditarik keluar sebagai bebenang pada rod kaca. Sebab itu B dituang perlahan-lahan supaya tidak bercampur.']),

  /* ---------- 4.2 Natural rubber ---------- */
  q('b12_6', '4.2', 'advance', ['4.2 Latex', '4.2 Lateks'],
    ['**Diagram 1** shows rubber particles in fresh latex. Why do the particles **not** clump together?', '**Rajah 1** menunjukkan zarah getah dalam lateks segar. Mengapakah zarah-zarah itu **tidak** bergumpal?'],
    [
      ['Their protein membranes are negatively charged, so the particles repel each other', 'Membran proteinnya bercas negatif, jadi zarah-zarah menolak antara satu sama lain'],
      ['They are dissolved in water as ions', 'Ia terlarut dalam air sebagai ion'],
      ['They are held apart by sulphur cross-links', 'Ia dipisahkan oleh rangkai silang sulfur'],
      ['Their protein membranes are positively charged and attract water', 'Membran proteinnya bercas positif dan menarik air'],
    ],
    [['Look at the signs around each particle.', 'Lihat tanda di sekeliling setiap zarah.'], ['Like charges repel.', 'Cas yang sama menolak.']],
    ['Each rubber particle has a **negatively charged protein membrane**, so the particles **repel** when they come close and latex stays a liquid. Latex is a colloid, not a solution, and sulphur cross-links only form during vulcanisation.', 'Setiap zarah getah mempunyai **membran protein bercas negatif**, jadi zarah-zarah **menolak** apabila menghampiri antara satu sama lain dan lateks kekal cecair. Lateks ialah koloid, bukan larutan, dan rangkai silang sulfur hanya terbentuk semasa pemvulkanan.'],
    { figure: { kind: 'chains', items: [{ type: 'latex', label: ['Fresh latex', 'Lateks segar'] }] } }),

  q('b12_7', '4.2', 'advance', ['4.2 Coagulation of latex', '4.2 Penggumpalan lateks'],
    ['**Table 1** shows the results of Experiment 4A. What explains the observation in beaker **C** after a few hours?', '**Jadual 1** menunjukkan keputusan Eksperimen 4A. Apakah yang menerangkan pemerhatian dalam bikar **C** selepas beberapa jam?'],
    [
      ['Bacteria from the air produce lactic acid, which slowly coagulates the latex', 'Bakteria dari udara menghasilkan asid laktik yang menggumpalkan lateks secara perlahan'],
      ['Oxygen in the air forms sulphur cross-links', 'Oksigen di udara membentuk rangkai silang sulfur'],
      ['Ammonia from the air neutralises the latex', 'Ammonia dari udara meneutralkan lateks'],
      ['The water evaporates and leaves the rubber dissolved', 'Air tersejat dan meninggalkan getah terlarut'],
    ],
    [['Beaker C has nothing added.', 'Bikar C tiada apa-apa ditambah.'], ['What gets into latex left in the open?', 'Apakah yang memasuki lateks yang dibiarkan terdedah?']],
    ['Beaker C is the control. Bacteria from the air get into the latex and give off **lactic acid**, whose H⁺ ions neutralise the negative charges, so the latex **coagulates slowly**. Acid in A does this at once; ammonia in B stops it.', 'Bikar C ialah kawalan. Bakteria dari udara memasuki lateks dan merembeskan **asid laktik**, yang ion H⁺nya meneutralkan cas negatif, jadi lateks **menggumpal secara perlahan**. Asid dalam A berbuat demikian serta-merta; ammonia dalam B menghalangnya.'],
    { figure: tbl([['Beaker', 'Bikar'], ['Added to 20 cm³ latex', 'Ditambah kepada 20 cm³ lateks'], ['Observation', 'Pemerhatian']], [
      ['A', ['Ethanoic acid', 'Asid etanoik'], ['Coagulates at once', 'Menggumpal serta-merta']],
      ['B', ['Ammonia solution', 'Larutan ammonia'], ['Stays liquid', 'Kekal cecair']],
      ['C', ['Nothing', 'Tiada'], ['Coagulates slowly after a few hours', 'Menggumpal perlahan selepas beberapa jam']],
    ]) }),

  q('b12_8', '4.2', 'advance', ['4.2 Coagulation of latex', '4.2 Penggumpalan lateks'],
    ['**Table 1** shows four steps, P, Q, R and S, in the coagulation of latex by an acid. What is the **correct order**?', '**Jadual 1** menunjukkan empat langkah, P, Q, R dan S, dalam penggumpalan lateks oleh asid. Apakah **urutan yang betul**?'],
    ['R → P → S → Q', 'P → R → S → Q', 'R → S → P → Q', 'S → P → R → Q'],
    [['Start with what keeps fresh latex liquid.', 'Mula dengan apa yang mengekalkan lateks segar sebagai cecair.'], ['The membranes must lose their charge before the particles can collide.', 'Membran mesti hilang cas sebelum zarah boleh berlanggar.']],
    ['**R** negatively charged membranes keep the particles apart, **P** H⁺ from the acid neutralises the charge, **S** particles collide and the membranes break, **Q** the rubber polymers join and the latex coagulates.', '**R** membran bercas negatif memisahkan zarah, **P** H⁺ daripada asid meneutralkan cas, **S** zarah berlanggar dan membran pecah, **Q** polimer getah bergabung dan lateks menggumpal.'],
    { figure: tbl([['Step', 'Langkah'], ['What happens', 'Apa yang berlaku']], [
      ['P', ['H⁺ ions from the acid neutralise the negative charge on the protein membrane', 'Ion H⁺ daripada asid meneutralkan cas negatif pada membran protein']],
      ['Q', ['Rubber polymers combine and the latex coagulates', 'Polimer getah bergabung dan lateks menggumpal']],
      ['R', ['Negatively charged membranes make the particles repel', 'Membran bercas negatif menyebabkan zarah saling menolak']],
      ['S', ['Particles collide and the protein membranes break', 'Zarah berlanggar dan membran protein pecah']],
    ]) }),

  q('b12_9', '4.2', 'advance', ['4.2 Vulcanisation', '4.2 Pemvulkanan'],
    ['**Diagram 1** shows the chains of rubber before and after a process. Why is the rubber on the right **more elastic**?', '**Rajah 1** menunjukkan rantai getah sebelum dan selepas satu proses. Mengapakah getah di sebelah kanan **lebih kenyal**?'],
    [
      ['Sulphur cross-links stop the chains sliding, so they spring back after stretching', 'Rangkai silang sulfur menghalang rantai daripada menggelongsor, jadi ia kembali selepas diregang'],
      ['More C=C double bonds have formed', 'Lebih banyak ikatan ganda dua C=C terbentuk'],
      ['The chains have broken into monomers', 'Rantai telah terputus menjadi monomer'],
      ['Acid has neutralised the protein membranes', 'Asid telah meneutralkan membran protein'],
    ],
    [['The process is vulcanisation.', 'Proses itu ialah pemvulkanan.'], ['What joins neighbouring chains?', 'Apakah yang menyambungkan rantai bersebelahan?']],
    ['In **vulcanisation**, sulphur reacts at the C=C bonds and forms **sulphur cross-links** between chains. These stop the chains **sliding** past each other, so the rubber returns to its shape. The number of C=C bonds goes **down**, not up.', 'Dalam **pemvulkanan**, sulfur bertindak balas pada ikatan C=C dan membentuk **rangkai silang sulfur** antara rantai. Ini menghalang rantai daripada **menggelongsor**, jadi getah kembali ke bentuk asal. Bilangan ikatan C=C **berkurang**, bukan bertambah.'],
    { figure: { kind: 'chains', items: [{ type: 'linear', label: ['Before', 'Sebelum'] }, { type: 'vulcan', label: ['After', 'Selepas'] }] } }),

  q('b12_10', '4.2', 'advance', ['4.2 Elasticity experiment', '4.2 Eksperimen kekenyalan'],
    ['**Table 1** shows the lengths of two rubber strips in Experiment 4B. L₁ is the starting length, L₂ the length with a 50 g weight and L₃ the length after the weight is removed. Which conclusion is correct?', '**Jadual 1** menunjukkan panjang dua jalur getah dalam Eksperimen 4B. L₁ ialah panjang awal, L₂ panjang dengan pemberat 50 g dan L₃ panjang selepas pemberat dialihkan. Kesimpulan manakah betul?'],
    [
      ['Strip J is vulcanised because it returns to its original length', 'Jalur J tervulkan kerana ia kembali ke panjang asal'],
      ['Strip K is vulcanised because it stretches more', 'Jalur K tervulkan kerana ia meregang lebih banyak'],
      ['Strip K is more elastic because L₃ is longest', 'Jalur K lebih kenyal kerana L₃ paling panjang'],
      ['Both strips are equally elastic', 'Kedua-dua jalur sama kenyal']],
    [['Elastic means it goes back to its original shape.', 'Kenyal bermaksud kembali ke bentuk asal.'], ['Compare L₃ with L₁ for each strip.', 'Bandingkan L₃ dengan L₁ bagi setiap jalur.']],
    ['Strip J stretches less and goes back to **L₃ = L₁ = 5.0 cm**, so it is **more elastic**: it is the **vulcanised** rubber. Strip K stretches more and stays longer (6.8 cm), so its chains slid: it is unvulcanised.', 'Jalur J kurang meregang dan kembali ke **L₃ = L₁ = 5.0 cm**, jadi ia **lebih kenyal**: ia getah **tervulkan**. Jalur K meregang lebih banyak dan kekal lebih panjang (6.8 cm), jadi rantainya menggelongsor: ia tidak tervulkan.'],
    { figure: tbl([['Strip', 'Jalur'], ['L₁ (cm)', 'L₁ (cm)'], ['L₂ (cm)', 'L₂ (cm)'], ['L₃ (cm)', 'L₃ (cm)']], [
      ['J', '5.0', '7.5', '5.0'],
      ['K', '5.0', '9.0', '6.8'],
    ]) }),

  /* ---------- 4.3 Synthetic rubber ---------- */
  q('b12_11', '4.3', 'advance', ['4.3 Synthetic rubber', '4.3 Getah sintetik'],
    ['**Table 1** shows the properties of four synthetic rubbers, W, X, Y and Z. Which rubber is used to make **tyres and shoe soles**?', '**Jadual 1** menunjukkan sifat empat getah sintetik, W, X, Y dan Z. Getah manakah digunakan untuk membuat **tayar dan tapak kasut**?'],
    ['X', 'W', 'Y', 'Z'],
    [['Tyres and soles rub against the road all day.', 'Tayar dan tapak kasut bergeser dengan jalan sepanjang hari.'], ['Look for abrasion resistance.', 'Cari tahan pelelasan.']],
    ['**X** resists **abrasion** and high heat, so it is **styrene-butadiene rubber (SBR)**, used for tyres and shoe soles. W is neoprene (belts, petrol hoses), Y is silicone rubber (implants, cookware) and Z is nitrile or thiokol (oil-resistant).', '**X** tahan **pelelasan** dan haba tinggi, jadi ia **getah stirena-butadiena (SBR)**, digunakan untuk tayar dan tapak kasut. W ialah neoprena (tali sawat, paip petrol), Y getah silikon (implan, alatan memasak) dan Z getah nitril atau tiokol (tahan minyak).'],
    { figure: tbl([['Rubber', 'Getah'], ['Properties', 'Sifat']], [
      ['W', ['Heat and oxidation resistant; does not burn easily', 'Tahan haba dan pengoksidaan; tidak mudah terbakar']],
      ['X', ['Abrasion resistant; withstands high heat', 'Tahan pelelasan; tahan haba tinggi']],
      ['Y', ['Withstands very high temperatures; inert', 'Tahan suhu sangat tinggi; lengai']],
      ['Z', ['Resistant to oil and solvents', 'Tahan minyak dan pelarut']],
    ]) }),

  q('b12_12', '4.3', 'refresh', ['4.3 Synthetic rubber', '4.3 Getah sintetik'],
    ['Which statement about **synthetic rubber** is correct?', 'Pernyataan manakah betul tentang **getah sintetik**?'],
    [
      ['It is an elastomer made mostly from petroleum by-products', 'Ia elastomer yang kebanyakannya dihasilkan daripada produk sampingan petroleum'],
      ['It is collected from the bark of the Hevea tree', 'Ia dikumpulkan daripada kulit pokok Hevea'],
      ['It breaks down quickly in the soil', 'Ia terurai dengan cepat di dalam tanah'],
      ['It is easily oxidised and becomes sticky when hot', 'Ia mudah dioksidakan dan menjadi melekit apabila panas'],
    ],
    [['"Synthetic" means made by people in factories.', '"Sintetik" bermaksud dihasilkan oleh manusia di kilang.'], ['Its raw materials come from crude oil.', 'Bahan mentahnya datang daripada minyak mentah.']],
    ['Synthetic rubber is an **elastomer** made mostly from **petroleum by-products**. It resists heat and oxidation, and it **breaks down very slowly**. Latex from the Hevea tree, and getting sticky when hot, describe natural rubber.', 'Getah sintetik ialah **elastomer** yang kebanyakannya dihasilkan daripada **produk sampingan petroleum**. Ia tahan haba dan pengoksidaan, dan **terurai dengan sangat perlahan**. Lateks daripada pokok Hevea, dan menjadi melekit apabila panas, menghuraikan getah asli.']),

  q('b12_13', '4.3', 'refresh', ['4.3 Choosing a synthetic rubber', '4.3 Memilih getah sintetik'],
    ['A mechanic handles engine oil and petrol all day. Which **glove** gives the best protection?', 'Seorang mekanik mengendalikan minyak enjin dan petrol sepanjang hari. **Sarung tangan** manakah memberi perlindungan terbaik?'],
    [['Nitrile rubber glove', 'Sarung tangan getah nitril'], ['Natural rubber glove', 'Sarung tangan getah asli'], ['Silicone rubber glove', 'Sarung tangan getah silikon'], ['Unvulcanised latex glove', 'Sarung tangan lateks tidak tervulkan']],
    [['The glove must not be damaged by oil and solvents.', 'Sarung tangan tidak boleh rosak oleh minyak dan pelarut.'], ['Natural rubber reacts with organic solvents.', 'Getah asli bertindak balas dengan pelarut organik.']],
    ['**Nitrile rubber** resists **oil and solvents**, so it is used for gloves that handle petrol and oil. Natural rubber reacts with organic solvents; silicone rubber is chosen for high temperature, not oil.', '**Getah nitril** tahan **minyak dan pelarut**, jadi ia digunakan untuk sarung tangan yang mengendalikan petrol dan minyak. Getah asli bertindak balas dengan pelarut organik; getah silikon dipilih kerana tahan suhu tinggi, bukan minyak.']),

  q('b12_14', '4.3', 'advance', ['4.3 Natural vs synthetic rubber', '4.3 Getah asli lwn getah sintetik'],
    ['**Table 1** compares natural rubber and synthetic rubber. Which row is **correct**?', '**Jadual 1** membandingkan getah asli dan getah sintetik. Baris manakah **betul**?'],
    ['P', 'Q', 'R', 'S'],
    [['Natural rubber comes from a living tree.', 'Getah asli datang daripada pokok yang hidup.'], ['Synthetic rubber resists heat and solvents.', 'Getah sintetik tahan haba dan pelarut.']],
    ['Only **P** is right: natural rubber **biodegrades faster**, while synthetic rubber takes a very long time (old tyres). Synthetic rubber is the one that resists heat and solvents (not Q), can be mass-produced whatever the weather (not R), and comes from petroleum (not S).', 'Hanya **P** betul: getah asli **terurai lebih cepat secara biologi**, manakala getah sintetik mengambil masa sangat lama (tayar lama). Getah sintetik yang tahan haba dan pelarut (bukan Q), boleh dihasilkan secara besar-besaran tanpa bergantung pada cuaca (bukan R), dan berasal daripada petroleum (bukan S).'],
    { figure: tbl([['', ''], ['Natural rubber', 'Getah asli'], ['Synthetic rubber', 'Getah sintetik']], [
      ['P', ['Biodegrades faster', 'Terurai lebih cepat'], ['Biodegrades very slowly', 'Terurai sangat perlahan']],
      ['Q', ['Resists heat and solvents', 'Tahan haba dan pelarut'], ['Becomes sticky when hot', 'Menjadi melekit apabila panas']],
      ['R', ['Supply never depends on weather', 'Bekalan tidak bergantung pada cuaca'], ['Supply affected by tree disease', 'Bekalan terjejas oleh penyakit pokok']],
      ['S', ['Made from petroleum', 'Dihasilkan daripada petroleum'], ['Made from latex', 'Dihasilkan daripada lateks']],
    ]) }),
])

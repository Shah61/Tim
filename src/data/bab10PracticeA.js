import { L } from './dsl.js'
import { q } from './bab10q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 2 (DSKP 10.0) — SUBTOPIC PRACTICE, PART A (2.1 – 2.2)
   15 practice-only questions per subtopic. Never put these in an objective set.
   2.1: b10_15 – b10_29 · 2.2: b10_30 – b10_44
   ================================================================ */

export const BAB10_PRACTICE_A = Object.fromEntries([
  /* ======================= 2.1 Types of Carbon Compounds ======================= */
  q('b10_15', '2.1', 'refresh', ['2.1 Organic vs Inorganic Carbon', '2.1 Sebatian Karbon Organik vs Tak Organik'],
    ['Which substance is an **inorganic carbon compound**?', 'Bahan manakah ialah **sebatian karbon tak organik**?'],
    [
      ['Calcium carbonate, CaCO₃', 'Kalsium karbonat, CaCO₃'],
      ['Glucose, C₆H₁₂O₆', 'Glukosa, C₆H₁₂O₆'],
      ['Ethanol, C₂H₅OH', 'Etanol, C₂H₅OH'],
      ['Propane, C₃H₈', 'Propana, C₃H₈'],
    ],
    [
      ['Inorganic carbon compounds come mainly from mineral sources rather than living organisms.', 'Sebatian karbon tak organik lazimnya berasal daripada sumber mineral dan bukannya benda hidup.'],
      ['Oxides of carbon, **carbonate salts**, hydrogen carbonates and cyanides are classified as **inorganic**.', 'Oksida karbon, **garam karbonat**, hidrogen karbonat dan sianida dikelaskan sebagai **tak organik**.'],
    ],
    ['**Calcium carbonate (CaCO₃)**, carbon dioxide (CO₂) and carbon monoxide (CO) are **inorganic carbon compounds**. Glucose, ethanol and propane are all organic carbon compounds.', '**Kalsium karbonat (CaCO₃)**, karbon dioksida (CO₂) dan karbon monoksida (CO) ialah **sebatian karbon tak organik**. Glukosa, etanol dan propana ialah sebatian karbon organik.']),

  q('b10_16', '2.1', 'refresh', ['2.1 Meaning of Hydrocarbon', '2.1 Maksud Hidrokarbon'],
    ['A **hydrocarbon** is an organic compound that contains…', '**Hidrokarbon** ialah sebatian organik yang mengandungi…'],
    [
      ['carbon and hydrogen elements only', 'unsur karbon dan hidrogen sahaja'],
      ['carbon, hydrogen and oxygen elements', 'unsur karbon, hidrogen dan oksigen'],
      ['carbon and water molecules', 'atom karbon dan molekul air'],
      ['any element bonded to carbon', 'sebarang unsur yang terikat kepada karbon'],
    ],
    [
      ['Break the word into two parts: **hydro-** and **-carbon**.', 'Pecahkan perkataan kepada dua bahagian: **hidro-** dan **-karbon**.'],
      ['If oxygen, nitrogen or a halogen is present, it is a **non-hydrocarbon**.', 'Jika terdapat oksigen, nitrogen atau halogen, ia ialah **bukan hidrokarbon**.'],
    ],
    ['By definition, a **hydrocarbon** contains **carbon and hydrogen only**. Once oxygen (as in alcohols, carboxylic acids or esters) or any other element is present, it becomes a **non-hydrocarbon**.', 'Mengikut takrifan, **hidrokarbon** mengandungi **unsur karbon dan hidrogen sahaja**. Sebaik sahaja terdapat oksigen (seperti dalam alkohol, asid karboksilik atau ester) atau unsur lain, ia menjadi **bukan hidrokarbon**.']),

  q('b10_17', '2.1', 'refresh', ['2.1 Non-Hydrocarbon Compounds', '2.1 Sebatian Bukan Hidrokarbon'],
    ['Which organic compound is a **non-hydrocarbon**?', 'Sebatian organik manakah ialah **bukan hidrokarbon**?'],
    [
      ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH'],
      ['Ethane, C₂H₆', 'Etana, C₂H₆'],
      ['Propene, C₃H₆', 'Propena, C₃H₆'],
      ['But-1-yne, C₄H₆', 'But-1-una, C₄H₆'],
    ],
    [
      ['Check each formula for any element **other than C and H**.', 'Semak setiap formula bagi mencari sebarang unsur **selain C dan H**.'],
      ['Look for **oxygen (O)** in the formula.', 'Cari atom **oksigen (O)** dalam formula tersebut.'],
    ],
    ['**Ethanoic acid (CH₃COOH)** contains carbon, hydrogen **and oxygen**, making it a **non-hydrocarbon**. Ethane, propene and but-1-yne contain C and H only, so all three are hydrocarbons.', '**Asid etanoik (CH₃COOH)** mengandungi karbon, hidrogen **dan oksigen**, menjadikannya **bukan hidrokarbon**. Etana, propena dan but-1-una hanya mengandungi C dan H, maka ketiga-tiganya hidrokarbon.']),

  q('b10_18', '2.1', 'refresh', ['2.1 Saturated Hydrocarbons', '2.1 Hidrokarbon Tepu'],
    ['Why is **butane, C₄H₁₀**, classified as a **saturated hydrocarbon**?', 'Mengapakah **butana, C₄H₁₀**, dikelaskan sebagai **hidrokarbon tepu**?'],
    [
      ['It has only single covalent bonds between carbon atoms', 'Ia hanya mempunyai ikatan kovalen tunggal antara atom karbon'],
      ['It dissolves completely in water to form a saturated solution', 'Ia larut sepenuhnya dalam air membentuk larutan tepu'],
      ['It contains at least one C=C double covalent bond', 'Ia mengandungi sekurang-kurangnya satu ikatan kovalen ganda dua C=C'],
      ['It contains carbon, hydrogen and oxygen atoms', 'Ia mengandungi atom karbon, hidrogen dan oksigen'],
    ],
    [
      ['In organic chemistry, "saturated" refers to **carbon–carbon bonds**, not dissolving in water!', 'Dalam kimia organik, "tepu" merujuk kepada **ikatan karbon–karbon**, bukan keterlarutan dalam air!'],
      ['Can any more atoms be added across a chain that has only **C–C single bonds**?', 'Bolehkah atom lain ditambah pada rantai yang hanya mempunyai **ikatan tunggal C–C**?'],
    ],
    ['A **saturated hydrocarbon** (alkane) contains **only single covalent bonds (C–C)** between its carbon atoms. Compounds with **C=C** or **C≡C** multiple bonds are **unsaturated**.', '**Hidrokarbon tepu** (alkana) **hanya mempunyai ikatan kovalen tunggal (C–C)** antara atom-atom karbonnya. Sebatian dengan ikatan ganda dua **C=C** atau ganda tiga **C≡C** ialah hidrokarbon **tak tepu**.']),

  q('b10_19', '2.1', 'refresh', ['2.1 Unsaturated Triple Bond', '2.1 Ikatan Ganda Tiga Tak Tepu'],
    ['**Diagram 1** shows the structural formula of **ethyne**. How is ethyne classified?', '**Rajah 1** menunjukkan formula struktur bagi **etuna**. Bagaimanakah etuna dikelaskan?'],
    [
      ['Unsaturated hydrocarbon', 'Hidrokarbon tak tepu'],
      ['Saturated hydrocarbon', 'Hidrokarbon tepu'],
      ['Saturated non-hydrocarbon', 'Bukan hidrokarbon tepu'],
      ['Inorganic carbon compound', 'Sebatian karbon tak organik'],
    ],
    [
      ['Which elements are present in ethyne? Only **C and H**.', 'Unsur apakah yang wujud dalam etuna? Hanya **C dan H**.'],
      ['Count the lines between the two carbon atoms: there is a **C≡C triple covalent bond**.', 'Kira garisan antara dua atom karbon itu: terdapat **ikatan kovalen ganda tiga C≡C**.'],
    ],
    ['Ethyne (C₂H₂) contains only C and H (**hydrocarbon**) and has a **C≡C triple covalent bond** between carbon atoms, so it is an **unsaturated hydrocarbon** (alkyne).', 'Etuna (C₂H₂) hanya mengandungi C dan H (**hidrokarbon**) serta mempunyai **ikatan kovalen ganda tiga C≡C** antara atom karbon, maka ia ialah **hidrokarbon tak tepu** (alkuna).'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', bond: 3 },
          { r: 'H' },
        ],
      },
    }),

  q('b10_20', '2.1', 'refresh', ['2.1 Natural Sources of Hydrocarbons', '2.1 Sumber Semula Jadi Hidrokarbon'],
    ['How was **petroleum** (crude oil) formed in nature?', 'Bagaimanakah **petroleum** (minyak mentah) terbentuk secara semula jadi?'],
    [
      ['From marine organisms buried under mud and sand at high temperature and pressure over millions of years', 'Daripada hidupan laut yang tertimbus di bawah lumpur dan pasir pada suhu serta tekanan tinggi selama berjuta-juta tahun'],
      ['From land plants compressed in swamps without any heat in a few years', 'Daripada tumbuhan darat yang termampat di paya tanpa haba dalam masa beberapa tahun'],
      ['By fractional distillation of seawater on the ocean floor', 'Melalui penyulingan berperingkat air laut di dasar lautan'],
      ['By reaction of limestone rocks with rainwater underground', 'Melalui tindak balas batu kapur dengan air hujan di bawah tanah'],
    ],
    [
      ['Petroleum and natural gas come from ancient **sea creatures and marine plants**.', 'Petroleum dan gas asli berasal daripada **hidupan laut dan tumbuhan akuatik** purba.'],
      ['Coal comes from land plants; petroleum requires **marine remains + high heat and pressure** over millions of years.', 'Arang batu berasal daripada tumbuhan darat; petroleum memerlukan **sisa hidupan laut + suhu dan tekanan tinggi** selama berjuta-juta tahun.'],
    ],
    ['**Petroleum and natural gas** formed from dead **marine organisms** buried under thick layers of mud and sand, decomposed under **high temperature and high pressure** over millions of years. Ancient swamp land plants formed **coal**.', '**Petroleum dan gas asli** terbentuk daripada **hidupan laut** mati yang tertimbus di bawah lapisan tebal lumpur dan pasir, lalu terurai pada **suhu dan tekanan tinggi** selama berjuta-juta tahun. Tumbuhan darat purba membentuk **arang batu**.']),

  q('b10_21', '2.1', 'refresh', ['2.1 Alternative Renewable Fuels', '2.1 Sumber Bahan Api Alternatif Boleh Baharu'],
    ['Petroleum is a non-renewable fossil fuel. Which resource is used as a **renewable alternative source** to produce **bioethanol, biodiesel and biogas**?', 'Petroleum ialah bahan api fosil yang tidak boleh baharu. Sumber manakah digunakan sebagai **sumber alternatif boleh baharu** untuk menghasilkan **bioetanol, biodiesel dan biogas**?'],
    [
      ['Biomass (organic matter from plants and animal waste)', 'Biojisim (bahan organik daripada tumbuhan dan sisa haiwan)'],
      ['Natural gas from deep sea wells', 'Gas asli daripada telaga laut dalam'],
      ['Coal and anthracite', 'Arang batu dan antrasit'],
      ['Calcium carbonate from limestone hills', 'Kalsium karbonat daripada bukit batu kapur'],
    ],
    [
      ['Look for a **renewable** biological source (**bio-**).', 'Cari sumber biologi yang **boleh baharu** (**bio-**).'],
      ['Sugarcane, palm oil, food waste and agricultural waste are examples of this resource.', 'Tebu, minyak sawit, sisa makanan dan sisa pertanian ialah contoh sumber ini.'],
    ],
    ['**Biomass** (plant matter such as palm oil, sugarcane/starch crops, and organic/animal waste) is a **renewable** source converted into **bioethanol, biodiesel and biogas** (methane). Natural gas and coal are non-renewable fossil fuels.', '**Biojisim** (bahan tumbuhan seperti kelapa sawit, tebu/tanaman berkanji serta sisa organik/haiwan) ialah sumber **boleh baharu** untuk menghasilkan **bioetanol, biodiesel dan biogas** (metana). Gas asli dan arang batu ialah bahan api fosil tidak boleh baharu.']),

  q('b10_22', '2.1', 'refresh', ['2.1 Principle of Fractional Distillation', '2.1 Prinsip Penyulingan Berperingkat'],
    ['Crude petroleum can be separated into useful fractions by **fractional distillation** because the hydrocarbon fractions have…', 'Petroleum mentah dapat diasingkan kepada pecahan berguna melalui **penyulingan berperingkat** kerana pecahan hidrokarbon tersebut mempunyai…'],
    [
      ['different boiling points', 'takat didih yang berbeza'],
      ['different chemical functional groups', 'kumpulan berfungsi kimia yang berbeza'],
      ['different solubilities in water', 'keterlarutan dalam air yang berbeza'],
      ['ionic bonds of different strengths', 'ikatan ion yang berlainan kekuatan'],
    ],
    [
      ['Distillation works by vaporising and condensing liquids at different temperatures.', 'Penyulingan berfungsi dengan mendidihkan dan mengkondensasikan cecair pada suhu berbeza.'],
      ['Short-chain hydrocarbons boil at low temperatures; long-chain hydrocarbons boil at high temperatures.', 'Hidrokarbon rantai pendek mendidih pada suhu rendah; hidrokarbon rantai panjang mendidih pada suhu tinggi.'],
    ],
    ['Petroleum is a mixture of hydrocarbons of different molecular sizes and therefore **different boiling points**, allowing physical separation in a fractionating tower. All petroleum hydrocarbons are insoluble in water and covalent.', 'Petroleum ialah campuran hidrokarbon dengan pelbagai saiz molekul dan oleh itu mempunyai **takat didih yang berbeza**, membolehkan pengasingan secara fizik di dalam menara pemeringkatan. Semua hidrokarbon petroleum tak larut dalam air dan bersifat kovalen.']),

  q('b10_23', '2.1', 'refresh', ['2.1 Uses of Petroleum Fractions', '2.1 Kegunaan Pecahan Petroleum'],
    ['**Table 1** lists four fractions from a petroleum fractionating tower. Which row matches the fraction to its **correct main use**?', '**Jadual 1** menyenaraikan empat pecahan daripada menara pemeringkatan petroleum. Baris manakah yang memadankan pecahan dengan **kegunaan utamanya yang betul**?'],
    [
      ['Row R (Naphtha → raw material for petrochemical industry)', 'Baris R (Nafta → bahan mentah industri petrokimia)'],
      ['Row P (Petroleum gas → paving road surfaces)', 'Baris P (Gas petroleum → menurap permukaan jalan raya)'],
      ['Row Q (Kerosene → cooking gas cylinders in homes)', 'Baris Q (Kerosen → silinder gas memasak di rumah)'],
      ['Row S (Bitumen → fuel for jet aircraft)', 'Baris S (Bitumen → bahan api kapal terbang jet)'],
    ],
    [
      ['Match the everyday uses: **LPG** = cooking gas, **kerosene** = jet fuel, **bitumen** = tar for roads.', 'Padankan kegunaan harian: **gas petroleum (LPG)** = gas memasak, **kerosen** = bahan api jet, **bitumen** = tar jalan raya.'],
      ['Which fraction feeds chemical plants to make plastics and synthetic materials?', 'Pecahan manakah membekalkan bahan mentah industri petrokimia untuk membuat plastik?'],
    ],
    ['**Naphtha (Row R)** is the main feedstock for the **petrochemical industry** (plastics, solvents, synthetic rubber). **Petroleum gas** is cooking gas (LPG), **kerosene** fuels jet aircraft, and **bitumen** paves roads.', '**Nafta (Baris R)** ialah bahan mentah utama **industri petrokimia** (plastik, pelarut, getah sintetik). **Gas petroleum** ialah gas memasak (LPG), **kerosen** ialah bahan api jet, manakala **bitumen** digunakan untuk menurap jalan raya.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Row', 'Baris'), L('Petroleum fraction', 'Pecahan petroleum'), L('Stated use', 'Kegunaan dinyatakan')],
        rows: [
          ['P', L('Petroleum gas', 'Gas petroleum'), L('Paving road surfaces', 'Menurap jalan raya')],
          ['Q', L('Kerosene', 'Kerosen'), L('Cooking gas cylinders', 'Silinder gas memasak')],
          ['R', L('Naphtha', 'Nafta'), L('Petrochemical raw material', 'Bahan mentah petrokimia')],
          ['S', L('Bitumen', 'Bitumen'), L('Fuel for jet aircraft', 'Bahan api pesawat jet')],
        ],
      },
    }),

  q('b10_24', '2.1', 'advance', ['2.1 Top vs Bottom of Fractionating Tower', '2.1 Bahagian Atas vs Bawah Menara Pemeringkatan'],
    ['Compared with fractions collected near the **bottom** of a petroleum fractionating tower, fractions collected near the **top**…', 'Berbanding dengan pecahan yang dikumpulkan di bahagian **bawah** menara pemeringkatan petroleum, pecahan di bahagian **atas**…'],
    [
      ['have fewer carbon atoms per molecule and burn with a cleaner flame', 'mempunyai bilangan atom karbon per molekul yang lebih sedikit dan terbakar dengan nyalaan lebih bersih'],
      ['are darker in colour and much more viscous', 'berwarna lebih gelap dan jauh lebih likat'],
      ['have higher boiling points and evaporate more slowly', 'mempunyai takat didih lebih tinggi dan meruap lebih perlahan'],
      ['contain larger hydrocarbon molecules with higher carbon percentages', 'mengandungi molekul hidrokarbon lebih besar dengan peratus karbon lebih tinggi'],
    ],
    [
      ['The top of the fractionating tower is **cooler**; the bottom is **very hot**.', 'Bahagian atas menara pemeringkatan **lebih sejuk**; bahagian bawah **sangat panas**.'],
      ['Only **small, low-boiling-point** molecules stay as vapour all the way to the top!', 'Hanya molekul **kecil dengan takat didih rendah** kekal sebagai wap sehingga ke puncak menara!'],
    ],
    ['Near the **top** of the tower, temperatures are lowest, so fractions collected there have **fewer carbon atoms**, **lower boiling points**, **lower viscosity**, lighter colour, and **burn more cleanly** (less soot).', 'Di bahagian **atas** menara, suhu paling rendah, maka pecahan yang dikumpulkan di situ mempunyai **bilangan atom karbon lebih sedikit**, **takat didih lebih rendah**, **kurang likat**, berwarna lebih cerah, dan **terbakar lebih bersih** (kurang jelaga).']),

  q('b10_25', '2.1', 'refresh', ['2.1 Importance of Cracking', '2.1 Kepentingan Peretakan'],
    ['Why is **catalytic cracking** of long-chain petroleum fractions important in industry?', 'Mengapakah **peretakan bermangkin** pecahan petroleum berantai panjang sangat penting dalam industri?'],
    [
      ['It produces extra short-chain petrol fuels and reactive alkenes for the petrochemical industry', 'Ia menghasilkan tambahan bahan api petrol berantai pendek serta alkena reaktif untuk industri petrokimia'],
      ['It joins small alkene molecules together to make plastics directly', 'Ia menggabungkan molekul alkena kecil secara terus untuk membentuk plastik'],
      ['It removes all carbon atoms from petroleum to leave pure hydrogen only', 'Ia menyingkirkan semua atom karbon daripada petroleum untuk meninggalkan hidrogen tulen sahaja'],
      ['It increases the viscosity of fuel oil so it can be used as bitumen', 'Ia meningkatkan kelikatan minyak bahan api supaya boleh dijadikan bitumen'],
    ],
    [
      ['Fractional distillation gives **too many heavy, long-chain fractions** and **not enough petrol**.', 'Penyulingan berperingkat menghasilkan **terlalu banyak pecahan berat berantai panjang** tetapi **tidak mencukupi bagi petrol**.'],
      ['Cracking breaks big alkanes into **shorter alkanes (petrol)** + **alkenes**.', 'Peretakan memecahkan alkana besar kepada **alkana lebih pendek (petrol)** + **alkena**.'],
    ],
    ['Demand for **short-chain fuels (like petrol)** far exceeds what fractional distillation supplies. **Cracking** converts surplus long-chain hydrocarbons into **short-chain alkanes** (fuel) and **alkenes** (essential raw materials for polymers, alcohols and petrochemicals).', 'Permintaan terhadap **bahan api berantai pendek (seperti petrol)** jauh melebihi bekalan penyulingan berperingkat. **Peretakan** menukarkan lebihan hidrokarbon rantai panjang kepada **alkana rantai pendek** (bahan api) dan **alkena** (bahan mentah polimer serta alkohol).']),

  q('b10_26', '2.1', 'refresh', ['2.1 Catalyst in Cracking', '2.1 Mangkin dalam Peretakan'],
    ['Which catalyst and condition are used in **catalytic cracking** of long-chain hydrocarbons?', 'Mangkin dan keadaan manakah yang digunakan dalam **peretakan bermangkin** hidrokarbon rantai panjang?'],
    [
      ['Mixture of aluminium oxide (Al₂O₃) and silicon(IV) oxide (SiO₂) heated to about 600 °C', 'Campuran aluminium oksida (Al₂O₃) dan silikon(IV) oksida (SiO₂) yang dipanaskan pada sekitar 600 °C'],
      ['Phosphoric acid (H₃PO₄) at 300 °C and 60 atm', 'Asid fosforik (H₃PO₄) pada suhu 300 °C dan tekanan 60 atm'],
      ['Zymase enzyme at 30 °C in the absence of oxygen', 'Enzim zimase pada suhu 30 °C tanpa kehadiran oksigen'],
      ['Concentrated sulphuric acid (H₂SO₄) at room temperature', 'Asid sulfurik pekat (H₂SO₄) pada suhu bilik'],
    ],
    [
      ['In the school lab, **porcelain chips** are heated strongly. What oxides make up porcelain/zeolite cracking catalysts in industry?', 'Di makmal sekolah, **serpihan porselin** dipanaskan dengan kuat. Oksida apakah yang membentuk mangkin peretakan dalam industri?'],
      ['H₃PO₄ is for hydration of alkenes; zymase is for fermentation.', 'H₃PO₄ ialah bagi penghidratan alkena; zimase ialah bagi penapaian.'],
    ],
    ['Industrial catalytic cracking passes hydrocarbon vapour over a heated catalyst mixture of **aluminium oxide (Al₂O₃) and silicon(IV) oxide (SiO₂)** at **~600 °C** (represented by heated **porcelain chips** in the school laboratory).', 'Peretakan bermangkin industri mengalirkan wap hidrokarbon ke atas campuran mangkin **aluminium oksida (Al₂O₃) dan silikon(IV) oksida (SiO₂)** pada suhu sekitar **600 °C** (diwakili oleh **serpihan porselin** panas di makmal sekolah).']),

  q('b10_27', '2.1', 'advance', ['2.1 Balancing Cracking Equations', '2.1 Mengimbangkan Persamaan Peretakan'],
    ['One molecule of dodecane, **C₁₂H₂₆**, undergoes cracking to form one molecule of octane, **C₈H₁₈**, and one molecule of **Compound Y**. What is **Compound Y**?', 'Satu molekul dodekana, **C₁₂H₂₆**, mengalami peretakan membentuk satu molekul oktana, **C₈H₁₈**, dan satu molekul **Sebatian Y**. Apakah **Sebatian Y**?'],
    ['C₄H₈', 'C₄H₁₀', 'C₂H₄', 'C₄H₆'],
    [
      ['Total carbon and hydrogen atoms are conserved during cracking: `C₁₂H₂₆ → C₈H₁₈ + Y`.', 'Jumlah atom karbon dan hidrogen diabadikan semasa peretakan: `C₁₂H₂₆ → C₈H₁₈ + Y`.'],
      ['Subtract: C = 12 − 8, and H = 26 − 18.', 'Tolakkan: C = 12 − 8, dan H = 26 − 18.'],
    ],
    ['Subtracting atoms gives C = 12 − 8 = **4** and H = 26 − 18 = **8**, so **Y is C₄H₈** (butene, an alkene). Notice cracking an alkane into two molecules always gives **one alkane + one alkene**, never two alkanes (C₄H₁₀ would require 28 H!).', 'Penolakan atom memberikan C = 12 − 8 = **4** dan H = 26 − 18 = **8**, maka **Y ialah C₄H₈** (butena, suatu alkena). Perhatikan bahawa peretakan satu alkana kepada dua molekul sentiasa menghasilkan **satu alkana + satu alkena**, bukannya dua alkana (C₄H₁₀ memerlukan 28 H!).'],
    {
      math: [{ eq: 'C₁₂H₂₆ → C₈H₁₈ + Y' }],
      work: [
        { expr: 'C : 12 − 8 = 4' },
        { expr: 'H : 26 − 18 = 8 → C₄H₈' },
      ],
    }),

  q('b10_28', '2.1', 'advance', ['2.1 Multi-Product Cracking Equation', '2.1 Persamaan Peretakan Pelbagai Hasil'],
    ['Tetradecane, **C₁₄H₃₀**, is cracked according to the equation `C₁₄H₃₀ → C₇H₁₆ + C₃H₆ + 2Z`. What is the molecular formula of **Z**?', 'Tetradekana, **C₁₄H₃₀**, diretakkan mengikut persamaan `C₁₄H₃₀ → C₇H₁₆ + C₃H₆ + 2Z`. Apakah formula molekul bagi **Z**?'],
    ['C₂H₄', 'C₄H₈', 'C₂H₆', 'CH₄'],
    [
      ['Add the atoms already accounted for on the right: `C₇H₁₆ + C₃H₆` has **10 C** and **22 H**.', 'Jumlahkan atom yang sudah ada di sebelah kanan: `C₇H₁₆ + C₃H₆` mempunyai **10 C** dan **22 H**.'],
      ['Remaining for **2Z**: 14 − 10 = **4 C** and 30 − 22 = **8 H**. Remember to divide by 2!', 'Baki untuk **2Z**: 14 − 10 = **4 C** dan 30 − 22 = **8 H**. Ingat untuk bahagi dengan 2!'],
    ],
    ['2Z contains (14 − 7 − 3) = 4 C atoms and (30 − 16 − 6) = 8 H atoms, so each **Z** is **C₂H₄** (ethene). **C₄H₈** forgets to divide by 2.', '2Z mengandungi (14 − 7 − 3) = 4 atom C dan (30 − 16 − 6) = 8 atom H, maka setiap **Z** ialah **C₂H₄** (etena). **C₄H₈** terlupa membahagi dengan 2.'],
    {
      math: [{ eq: 'C₁₄H₃₀ → C₇H₁₆ + C₃H₆ + 2Z' }],
      work: [
        { expr: '2Z = C₁₄₋₁₀H₃₀₋₂₂ = C₄H₈' },
        { expr: 'Z = C₂H₄' },
      ],
    }),

  q('b10_29', '2.1', 'advance', ['2.1 Distillation vs Cracking', '2.1 Penyulingan Berperingkat vs Peretakan'],
    ['Which comparison between **fractional distillation** and **catalytic cracking** of petroleum is correct?', 'Perbandingan manakah antara **penyulingan berperingkat** dengan **peretakan bermangkin** petroleum yang betul?'],
    [
      ['Fractional distillation is a physical separation, whereas cracking is a chemical reaction that breaks C–C covalent bonds', 'Penyulingan berperingkat ialah pengasingan fizik, manakala peretakan ialah tindak balas kimia yang memutuskan ikatan kovalen C–C'],
      ['Fractional distillation requires an Al₂O₃/SiO₂ catalyst, whereas cracking needs no heat or catalyst', 'Penyulingan berperingkat memerlukan mangkin Al₂O₃/SiO₂, manakala peretakan tidak memerlukan haba atau mangkin'],
      ['Both processes produce new unsaturated alkene molecules that were not in crude oil', 'Kedua-dua proses menghasilkan molekul alkena tak tepu baharu yang asalnya tiada dalam minyak mentah'],
      ['Fractional distillation breaks covalent bonds, whereas cracking only overcomes van der Waals forces', 'Penyulingan berperingkat memutuskan ikatan kovalen, manakala peretakan hanya mengatasi daya van der Waals'],
    ],
    [
      ['Does boiling a liquid mixture change the molecular formulae of its components?', 'Adakah mendidihkan campuran cecair mengubah formula molekul komponennya?'],
      ['**Distillation** overcomes intermolecular forces (physical); **cracking** breaks strong **C–C covalent bonds** (chemical).', '**Penyulingan** mengatasi daya antara molekul (fizik); **peretakan** memutuskan **ikatan kovalen C–C** yang kuat (kimia).'],
    ],
    ['**Fractional distillation** is a **physical** separation that overcomes van der Waals forces without changing any molecule. **Catalytic cracking** is a **chemical** reaction (using Al₂O₃/SiO₂ at ~600 °C) that breaks C–C covalent bonds to form new shorter alkanes and alkenes.', '**Penyulingan berperingkat** ialah pengasingan **fizik** yang mengatasi daya van der Waals tanpa mengubah sebarang molekul. **Peretakan bermangkin** ialah tindak balas **kimia** (menggunakan Al₂O₃/SiO₂ pada ~600 °C) yang memutuskan ikatan kovalen C–C untuk membentuk alkana pendek dan alkena baharu.']),

  /* ======================= 2.2 Homologous Series ======================= */
  q('b10_30', '2.2', 'refresh', ['2.2 Features of a Homologous Series', '2.2 Ciri-ciri Siri Homolog'],
    ['Members of the **same homologous series** share all of the following characteristics **except**…', 'Ahli-ahli dalam **siri homolog yang sama** berkongsi semua ciri berikut **kecuali**…'],
    [
      ['identical physical properties such as boiling point and density', 'sifat fizik yang sama seperti takat didih dan ketumpatan'],
      ['the same general formula and functional group', 'formula am dan kumpulan berfungsi yang sama'],
      ['similar chemical properties', 'sifat kimia yang serupa'],
      ['each member differs from the next by a –CH₂– unit', 'setiap ahli berbeza daripada ahli berikutnya sebanyak satu unit –CH₂–'],
    ],
    [
      ['Do methane (a gas) and octane (a liquid) have the **same** boiling point?', 'Adakah metana (gas) dan oktana (cecair) mempunyai takat didih yang **sama**?'],
      ['Chemical properties stay similar, while **physical properties change gradually** down the series.', 'Sifat kimia kekal serupa, manakala **sifat fizik berubah secara beransur-ansur** menuruni siri.'],
    ],
    ['Members of a homologous series have the **same general formula**, **same functional group**, and **similar chemical properties**, but their **physical properties (boiling point, density, viscosity) change gradually** as molecular size increases — they are NOT identical.', 'Ahli siri homolog mempunyai **formula am yang sama**, **kumpulan berfungsi yang sama**, dan **sifat kimia yang serupa**, tetapi **sifat fiziknya (takat didih, ketumpatan, kelikatan) berubah secara beransur-ansur** mengikut pertambahan saiz molekul — bukannya sama.']),

  q('b10_31', '2.2', 'refresh', ['2.2 Difference Between Consecutive Members', '2.2 Perbezaan Antara Ahli Berturutan'],
    ['By how much does the **relative molecular mass** increase from one straight-chain member to the **next consecutive member** in any homologous series? [RAM: H = 1, C = 12]', 'Berapakah pertambahan **jisim molekul relatif** daripada satu ahli rantai lurus kepada **ahli berturutan yang seterusnya** dalam mana-mana siri homolog? [JAR: H = 1, C = 12]'],
    ['14', '12', '16', '28'],
    [
      ['Consecutive members (e.g. CH₄ → C₂H₆ → C₃H₈) differ by one **–CH₂–** group.', 'Ahli berturutan (contohnya CH₄ → C₂H₆ → C₃H₈) berbeza sebanyak satu unit **–CH₂–**.'],
      ['Add the relative atomic masses of **1 C + 2 H**.', 'Jumlahkan jisim atom relatif bagi **1 C + 2 H**.'],
    ],
    ['Each successive member adds one **–CH₂–** unit, increasing the relative molecular mass by 12 + 2(1) = **14**. **12** counts only the carbon atom and forgets the two hydrogens.', 'Setiap ahli berturutan bertambah satu unit **–CH₂–**, meningkatkan jisim molekul relatif sebanyak 12 + 2(1) = **14**. Nilai **12** hanya mengira atom karbon tanpa dua atom hidrogen.'],
    {
      math: [{ expr: 'ΔMr = Ar(C) + 2 × Ar(H)' }],
      work: [{ expr: 'ΔMr = 12 + 2(1) = 14' }],
    }),

  q('b10_32', '2.2', 'refresh', ['2.2 Alkyne General Formula', '2.2 Formula Am Alkuna'],
    ['What is the **general formula** of the **alkyne** homologous series?', 'Apakah **formula am** bagi siri homolog **alkuna**?'],
    [
      ['CₙH₂ₙ₋₂  (n = 2, 3, 4…)', 'CₙH₂ₙ₋₂  (n = 2, 3, 4…)'],
      ['CₙH₂ₙ  (n = 2, 3, 4…)', 'CₙH₂ₙ  (n = 2, 3, 4…)'],
      ['CₙH₂ₙ₊₂  (n = 1, 2, 3…)', 'CₙH₂ₙ₊₂  (n = 1, 2, 3…)'],
      ['CₙH₂ₙ₊₁OH  (n = 1, 2, 3…)', 'CₙH₂ₙ₊₁OH  (n = 1, 2, 3…)'],
    ],
    [
      ['Start from alkane (**CₙH₂ₙ₊₂**). Each extra bond between two carbons removes **2 H atoms**.', 'Bermula daripada alkana (**CₙH₂ₙ₊₂**). Setiap ikatan tambahan antara dua karbon menyingkirkan **2 atom H**.'],
      ['Alkene (double bond) = **CₙH₂ₙ**; alkyne (triple bond) removes 2 more H → ?', 'Alkena (ikatan ganda dua) = **CₙH₂ₙ**; alkuna (ikatan ganda tiga) buang 2 lagi H → ?'],
    ],
    ['An **alkyne** has a **C≡C** triple bond (starting at n = 2, ethyne C₂H₂), giving the general formula **CₙH₂ₙ₋₂ (n = 2, 3, 4…)**. **CₙH₂ₙ** is alkene and **CₙH₂ₙ₊₂** is alkane.', '**Alkuna** mempunyai ikatan ganda tiga **C≡C** (bermula pada n = 2, etuna C₂H₂), memberikan formula am **CₙH₂ₙ₋₂ (n = 2, 3, 4…)**. **CₙH₂ₙ** ialah alkena manakala **CₙH₂ₙ₊₂** ialah alkana.']),

  q('b10_33', '2.2', 'refresh', ['2.2 First Member of Alkenes & Alkynes', '2.2 Ahli Pertama Alkena & Alkuna'],
    ['Why does the **alkene** series start with **ethene (n = 2)** instead of a 1-carbon molecule?', 'Mengapakah siri **alkena** bermula dengan **etena (n = 2)** dan bukannya molekul 1-karbon?'],
    [
      ['Its functional group is a C=C double bond, which requires at least two carbon atoms', 'Kumpulan berfungsinya ialah ikatan ganda dua C=C yang memerlukan sekurang-kurangnya dua atom karbon'],
      ['A single carbon atom can only form two covalent bonds', 'Satu atom karbon hanya boleh membentuk dua ikatan kovalen'],
      ['1-carbon molecules are always inorganic compounds', 'Molekul 1-karbon sentiasa merupakan sebatian tak organik'],
      ['Hydrogen cannot bond to a single carbon atom', 'Hidrogen tidak boleh berikat pada satu atom karbon tunggal'],
    ],
    [
      ['What is the **functional group** of every alkene?', 'Apakah **kumpulan berfungsi** bagi setiap alkena?'],
      ['Can you draw a **carbon–carbon double bond (C=C)** if you only have **one** carbon atom?', 'Bolehkah anda melukis **ikatan ganda dua karbon–karbon (C=C)** jika hanya ada **satu** atom karbon?'],
    ],
    ['Every alkene must contain a **carbon–carbon double bond (C=C)**, which requires **at least two carbon atoms** (ethene, C₂H₄). Methane (CH₄) and methanol (CH₃OH) exist as 1-carbon organic molecules because they need no C=C bond.', 'Setiap alkena mesti mempunyai **ikatan ganda dua karbon–karbon (C=C)** yang memerlukan **sekurang-kurangnya dua atom karbon** (etena, C₂H₄). Metana (CH₄) dan metanol (CH₃OH) wujud sebagai molekul organik 1-karbon kerana tidak memerlukan ikatan C=C.']),

  q('b10_34', '2.2', 'refresh', ['2.2 Functional Groups Table', '2.2 Jadual Kumpulan Berfungsi'],
    ['**Table 1** pairs four homologous series with a functional group. Which row is **correct**?', '**Jadual 1** memadankan empat siri homolog dengan kumpulan berfungsi. Baris manakah yang **betul**?'],
    [
      ['Row S (Ester → Carboxylate group, –COO–)', 'Baris S (Ester → Kumpulan karboksilat, –COO–)'],
      ['Row P (Alcohol → Hydroxide ion, OH⁻)', 'Baris P (Alkohol → Ion hidroksida, OH⁻)'],
      ['Row Q (Carboxylic acid → Carbonyl group, C=O only)', 'Baris Q (Asid karboksilik → Kumpulan karbonil, C=O sahaja)'],
      ['Row R (Alkyne → Double bond between carbons, C=C)', 'Baris R (Alkuna → Ikatan ganda dua antara karbon, C=C)'],
    ],
    [
      ['Watch Row P carefully: alcohols are covalent molecules — is **–OH** called a *hydroxide ion* or a **hydroxyl group**?', 'Perhatikan Baris P baik-baik: alkohol ialah molekul kovalen — adakah **–OH** dipanggil *ion hidroksida* atau **kumpulan hidroksil**?'],
      ['Carboxylic acid has **–COOH** (carboxyl); ester has **–COO–** (carboxylate); alkyne has **C≡C**.', 'Asid karboksilik mempunyai **–COOH** (karboksil); ester mempunyai **–COO–** (karboksilat); alkuna mempunyai **C≡C**.'],
    ],
    ['**Row S** is correct: esters have the **carboxylate functional group (–COO–)**. Row P is a classic exam trap — alcohols contain a covalent **hydroxyl group (–OH)**, NEVER ionic hydroxide (OH⁻)! Carboxylic acids have **carboxyl (–COOH)**, and alkynes have **C≡C**.', '**Baris S** betul: ester mempunyai **kumpulan berfungsi karboksilat (–COO–)**. Baris P ialah perangkap peperiksaan — alkohol mempunyai **kumpulan hidroksil (–OH)** secara kovalen, BUKAN ion hidroksida (OH⁻)! Asid karboksilik mempunyai **karboksil (–COOH)**, manakala alkuna mempunyai **C≡C**.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Row', 'Baris'), L('Homologous series', 'Siri homolog'), L('Functional group', 'Kumpulan berfungsi')],
        rows: [
          ['P', L('Alcohol', 'Alkohol'), L('Hydroxide ion, OH⁻', 'Ion hidroksida, OH⁻')],
          ['Q', L('Carboxylic acid', 'Asid karboksilik'), L('Carbonyl, C=O only', 'Karbonil, C=O sahaja')],
          ['R', L('Alkyne', 'Alkuna'), 'C=C'],
          ['S', L('Ester', 'Ester'), L('Carboxylate, –COO–', 'Karboksilat, –COO–')],
        ],
      },
    }),

  q('b10_35', '2.2', 'advance', ['2.2 Carboxylic Acid General Formula Trap', '2.2 Perangkap Formula Am Asid Karboksilik'],
    ['The general formula of carboxylic acids is **CₙH₂ₙ₊₁COOH**, where **n = 0, 1, 2, 3…**. What are the name and formula of the member with **n = 0**?', 'Formula am bagi asid karboksilik ialah **CₙH₂ₙ₊₁COOH**, dengan **n = 0, 1, 2, 3…**. Apakah nama dan formula bagi ahli dengan **n = 0**?'],
    [
      ['Methanoic acid, HCOOH', 'Asid metanoik, HCOOH'],
      ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH'],
      ['Propanoic acid, C₂H₅COOH', 'Asid propanoik, C₂H₅COOH'],
      ['Carbonic acid, H₂CO₃', 'Asid karbonik, H₂CO₃'],
    ],
    [
      ['Substitute **n = 0** into **CₙH₂ₙ₊₁COOH**: you get C₀H₁COOH = **HCOOH**.', 'Gantikan **n = 0** ke dalam **CₙH₂ₙ₊₁COOH**: anda mendapat C₀H₁COOH = **HCOOH**.'],
      ['Now count the **total number of carbon atoms** in HCOOH (there is **1 carbon** inside –COOH!).', 'Kira **jumlah atom karbon** dalam HCOOH (terdapat **1 karbon** di dalam –COOH!).'],
    ],
    ['Because the **–COOH** group already contains **1 carbon atom**, substituting **n = 0** gives **HCOOH**, which has 1 carbon in total and is named **methanoic acid**. **n = 1** gives CH₃COOH (2 carbons in total = **ethanoic acid**).', 'Oleh sebab kumpulan **–COOH** sudah mengandungi **1 atom karbon**, menggantikan **n = 0** menghasilkan **HCOOH** yang mempunyai jumlah 1 karbon, dinamakan **asid metanoik**. Nilai **n = 1** pula menghasilkan CH₃COOH (2 karbon = **asid etanoik**).']),

  q('b10_36', '2.2', 'refresh', ['2.2 Physical States of Alkanes', '2.2 Keadaan Fizik Alkana'],
    ['At room conditions, straight-chain alkanes from **methane (CH₄) to butane (C₄H₁₀)** exist as **gases**. Which alkane is the **first liquid** at room temperature?', 'Pada keadaan bilik, alkana rantai lurus daripada **metana (CH₄) hingga butana (C₄H₁₀)** wujud sebagai **gas**. Alkana manakah merupakan **cecair pertama** pada suhu bilik?'],
    [
      ['Pentane, C₅H₁₂', 'Pentana, C₅H₁₂'],
      ['Propane, C₃H₈', 'Propana, C₃H₈'],
      ['Butane, C₄H₁₀', 'Butana, C₄H₁₀'],
      ['Octadecane, C₁₈H₃₈', 'Oktadekana, C₁₈H₃₈'],
    ],
    [
      ['C₁ to C₄ alkanes are gases at room temperature (25 °C).', 'Alkana C₁ hingga C₄ ialah gas pada suhu bilik (25 °C).'],
      ['What comes right after C₄ (butane)? **C₅**!', 'Apakah ahli sejurus selepas C₄ (butana)? **C₅**!'],
    ],
    ['In the alkane series, **C₁–C₄** are **gases**, **C₅–C₁₇** are **liquids** (starting with **pentane, C₅H₁₂**, b.p. 36 °C), and **C₁₈ onwards** (such as octadecane) are **waxy solids** at room temperature.', 'Dalam siri alkana, **C₁–C₄** ialah **gas**, **C₅–C₁₇** ialah **cecair** (bermula dengan **pentana, C₅H₁₂**, takat didih 36 °C), dan **C₁₈ ke atas** (seperti oktadekana) ialah **pepejal berlilin** pada suhu bilik.']),

  q('b10_37', '2.2', 'refresh', ['2.2 Physical Properties of Hydrocarbons', '2.2 Sifat Fizik Hidrokarbon'],
    ['Which pair of physical properties is true for **both alkanes and alkenes**?', 'Pasangan sifat fizik manakah yang benar bagi **kedua-dua alkana dan alkena**?'],
    [
      ['Insoluble in water and do not conduct electricity in any state', 'Tidak larut dalam air dan tidak mengkonduksikan elektrik dalam semua keadaan'],
      ['Soluble in water and conduct electricity when liquid', 'Larut dalam air dan mengkonduksikan elektrik dalam keadaan cecair'],
      ['Denser than water and have very high melting points', 'Lebih tumpat daripada air dan mempunyai takat lebur yang sangat tinggi'],
      ['Soluble in water because they form hydrogen bonds with water', 'Larut dalam air kerana membentuk ikatan hidrogen dengan molekul air'],
    ],
    [
      ['Alkanes and alkenes are **simple covalent molecules** containing only C and H.', 'Alkana dan alkena ialah **molekul kovalen ringkas** yang hanya mengandungi C dan H.'],
      ['Do neutral covalent molecules have any free-moving ions or dissolve in polar water?', 'Adakah molekul kovalen neutral mempunyai ion bebas bergerak atau larut dalam air berkutub?'],
    ],
    ['Alkanes and alkenes consist of **neutral covalent molecules**, so they have **no free-moving ions** (cannot conduct electricity), are **less dense than water**, and are **insoluble in water** (they dissolve in organic solvents like benzene or propanone).', 'Alkana dan alkena terdiri daripada **molekul kovalen neutral**, maka **tiada ion bebas bergerak** (tidak mengkonduksikan elektrik), **kurang tumpat daripada air**, serta **tidak larut dalam air** (ia larut dalam pelarut organik).']),

  q('b10_38', '2.2', 'refresh', ['2.2 Identifying Alkyne Structure', '2.2 Mengenal Pasti Struktur Alkuna'],
    ['**Diagram 1** shows the structural formula of hydrocarbon **X**. What are its **homologous series** and **molecular formula**?', '**Rajah 1** menunjukkan formula struktur hidrokarbon **X**. Apakah **siri homolog** dan **formula molekul** bagi **X**?'],
    [
      ['Alkyne · C₄H₆', 'Alkuna · C₄H₆'],
      ['Alkene · C₄H₈', 'Alkena · C₄H₈'],
      ['Alkane · C₄H₁₀', 'Alkana · C₄H₁₀'],
      ['Alkyne · C₄H₈', 'Alkuna · C₄H₈'],
    ],
    [
      ['Look at the bond between the middle two carbon atoms: it has **three lines (C≡C)**.', 'Lihat ikatan antara dua atom karbon di tengah: terdapat **tiga garisan (C≡C)**.'],
      ['Count every C and H atom shown in **Diagram 1** (Notice the middle carbons already have 4 bonds, so they carry **no H**!).', 'Kira setiap atom C dan H dalam **Rajah 1** (Perhatikan karbon tengah sudah mempunyai 4 ikatan, jadi **tiada H** padanya!).'],
    ],
    ['The **C≡C triple bond** identifies **but-2-yne**, a member of the **alkyne** series (CₙH₂ₙ₋₂). With n = 4, there are 2(4) − 2 = **6 hydrogen atoms**, giving **C₄H₆**.', '**Ikatan ganda tiga C≡C** mengenal pasti **but-2-una**, ahli siri **alkuna** (CₙH₂ₙ₋₂). Dengan n = 4, terdapat 2(4) − 2 = **6 atom hidrogen**, memberikan formula **C₄H₆**.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'H', bond: 1 },
          { bond: 3 },
          { bond: 1 },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_39', '2.2', 'refresh', ['2.2 Solubility of Small Alcohols', '2.2 Keterlarutan Alkohol Kecil'],
    ['Why are **methanol, ethanol and propan-1-ol** completely miscible (soluble) in **water**, unlike alkanes?', 'Mengapakah **metanol, etanol dan propan-1-ol** larut sepenuhnya dalam **air**, berbeza daripada alkana?'],
    [
      ['Their hydroxyl (–OH) group forms hydrogen bonds with water molecules', 'Kumpulan hidroksil (–OH) membentuk ikatan hidrogen dengan molekul air'],
      ['They ionise completely in water to release OH⁻ ions', 'Ia mengion lengkap dalam air untuk membebaskan ion OH⁻'],
      ['Their carbon chains react chemically with water to release H₂ gas', 'Rantai karbonnya bertindak balas secara kimia dengan air membebaskan gas H₂'],
      ['They are ionic compounds with strong electrostatic attractions', 'Ia merupakan sebatian ion dengan daya tarikan elektrostatik yang kuat'],
    ],
    [
      ['Remember the **F–O–N rule** for hydrogen bonding from Form 4 Chemical Bond!', 'Ingat semula **peraturan F–O–N** bagi ikatan hidrogen dalam Bab Ikatan Kimia Tingkatan 4!'],
      ['In an alcohol, a hydrogen atom is covalently bonded directly to **oxygen (–O–H)**.', 'Dalam alkohol, satu atom hidrogen terikat secara kovalen terus kepada **oksigen (–O–H)**.'],
    ],
    ['The **hydroxyl group (–OH)** in small alcohols forms **hydrogen bonds** with water molecules, making methanol, ethanol and propanol completely miscible in water. Alcohols are neutral covalent molecules and **do not ionise** into OH⁻.', '**Kumpulan hidroksil (–OH)** dalam molekul alkohol kecil membentuk **ikatan hidrogen** dengan molekul air, menjadikan metanol, etanol dan propanol larut sepenuhnya dalam air. Alkohol ialah molekul kovalen neutral dan **tidak mengion** kepada OH⁻.']),

  q('b10_40', '2.2', 'advance', ['2.2 Solubility Trend Down Alcohols', '2.2 Perubahan Keterlarutan Alkohol'],
    ['How does the **solubility in water** change from **methanol (CH₃OH)** down to **hexan-1-ol (C₆H₁₃OH)**, and why?', 'Bagaimanakah **keterlarutan dalam air** berubah daripada **metanol (CH₃OH)** hingga **heksan-1-ol (C₆H₁₃OH)**, dan mengapa?'],
    [
      ['Solubility decreases because the non-polar hydrocarbon chain (–CₙH₂ₙ₊₁) becomes longer', 'Keterlarutan berkurang kerana rantai hidrokarbon tak berkutub (–CₙH₂ₙ₊₁) semakin panjang'],
      ['Solubility increases because there are more hydrogen atoms to bond with water', 'Keterlarutan bertambah kerana terdapat lebih banyak atom hidrogen untuk berikat dengan air'],
      ['Solubility stays constant because every alcohol has one –OH group', 'Keterlarutan kekal malar kerana setiap alkohol mempunyai satu kumpulan –OH'],
      ['Solubility increases because van der Waals forces with water become weaker', 'Keterlarutan bertambah kerana daya van der Waals dengan air semakin lemah'],
    ],
    [
      ['An alcohol has two parts: a water-loving **–OH** head and a water-repelling **alkyl (hydrocarbon) tail**.', 'Alkohol mempunyai dua bahagian: kepala **–OH** yang suka air dan **ekor alkil (hidrokarbon)** yang menolak air.'],
      ['What happens in hexan-1-ol when the hydrocarbon tail grows to **6 carbons**?', 'Apakah yang berlaku pada heksan-1-ol apabila ekor hidrokarbon memanjang kepada **6 karbon**?'],
    ],
    ['As the carbon chain grows from C₁ to C₆, the hydrophobic (water-insoluble) **alkyl part (–CₙH₂ₙ₊₁)** dominates over the single **–OH** group, so **solubility in water decreases** down both the alcohol and carboxylic acid series.', 'Apabila rantai karbon memanjang daripada C₁ ke C₆, bahagian **alkil (–CₙH₂ₙ₊₁)** yang tidak larut dalam air mengatasi kesan satu kumpulan **–OH**, menyebabkan **keterlarutan dalam air berkurang** menuruni siri alkohol dan asid karboksilik.']),

  q('b10_41', '2.2', 'advance', ['2.2 Boiling Point of Ethanol vs Propane', '2.2 Takat Didih Etanol vs Propana'],
    ['**Ethanol** (C₂H₅OH, Mr = 46) boils at **78 °C**, whereas **propane** (C₃H₈, Mr = 44) boils at **−42 °C** even though their relative molecular masses are nearly the same. Why?', '**Etanol** (C₂H₅OH, JMR = 46) mendidih pada **78 °C**, manakala **propana** (C₃H₈, JMR = 44) mendidih pada **−42 °C** walaupun jisim molekul relatifnya hampir sama. Mengapa?'],
    [
      ['Ethanol molecules are held together by hydrogen bonds in addition to van der Waals forces', 'Molekul etanol ditarik bersama oleh ikatan hidrogen selain daya tarikan van der Waals'],
      ['Ethanol has stronger C–C covalent bonds inside its molecule than propane', 'Etanol mempunyai ikatan kovalen C–C dalam molekul yang lebih kuat daripada propana'],
      ['Ethanol forms a giant covalent lattice whereas propane consists of simple molecules', 'Etanol membentuk kekisi kovalen gergasi manakala propana terdiri daripada molekul ringkas'],
      ['Propane loses electrons easily when heated', 'Propana mudah kehilangan elektron apabila dipanaskan'],
    ],
    [
      ['Since their Mr values (46 vs 44) are almost identical, their van der Waals forces are similar in strength.', 'Memandangkan JMR kedua-duanya hampir sama (46 vs 44), kekuatan daya van der Waals adalah setara.'],
      ['What **extra intermolecular attraction** exists between **–OH** groups of ethanol molecules?', 'Apakah **daya tarikan antara molekul tambahan** yang wujud antara kumpulan **–OH** molekul etanol?'],
    ],
    ['Ethanol molecules form strong **hydrogen bonds** between their **–OH** groups (in addition to weak van der Waals forces), requiring much more heat energy to separate than propane molecules, which have **van der Waals forces only**.', 'Molekul etanol membentuk **ikatan hidrogen** yang kuat antara kumpulan **–OH** (selain daya van der Waals yang lemah), memerlukan jauh lebih banyak tenaga haba untuk dipisahkan berbanding molekul propana yang **hanya mempunyai daya van der Waals**.']),

  q('b10_42', '2.2', 'refresh', ['2.2 Physical Properties of Esters', '2.2 Sifat Fizik Ester'],
    ['Which set of physical properties describes simple **esters** such as ethyl ethanoate?', 'Set sifat fizik manakah yang menghuraikan **ester** ringkas seperti etil etanoat?'],
    [
      ['Sweet fruity smell, volatile neutral liquid, less dense than water and insoluble in water', 'Berbau wangi buah-buahan, cecair neutral mudah meruap, kurang tumpat daripada air dan tidak larut dalam air'],
      ['Sharp vinegar smell, sour liquid, completely miscible in water with pH 3', 'Berbau cuka yang tajam, cecair masam, larut sepenuhnya dalam air dengan pH 3'],
      ['Odourless gas at room temperature that turns moist red litmus blue', 'Gas tak berbau pada suhu bilik yang menukarkan kertas litmus merah lembap kepada biru'],
      ['White crystalline solid with high melting point that conducts electricity in water', 'Pepejal hablur putih bertakat lebur tinggi yang mengkonduksikan elektrik dalam air'],
    ],
    [
      ['Think of fruit flavours and perfumes — why do you smell esters easily?', 'Fikirkan perisa buah-buahan dan minyak wangi — mengapakah bau ester mudah dihidu?'],
      ['When poured into water during preparation, an ester forms a **fragrant oily layer floating on top**.', 'Apabila dituang ke dalam air semasa penyediaan, ester membentuk **lapisan berminyak wangi yang terapung di atas**.'],
    ],
    ['Simple **esters** are **neutral covalent liquids** with a **sweet fruity odour**, **volatile** (evaporate easily), **insoluble in water**, and **less dense than water** (floating on top). Sharp vinegar smell with pH ~3 describes **ethanoic acid**.', '**Ester** ringkas ialah **cecair kovalen neutral** yang **berbau wangi buah-buahan**, **mudah meruap**, **tidak larut dalam air**, dan **kurang tumpat daripada air** (terapung di permukaan air). Bau cuka tajam dengan pH ~3 ialah **asid etanoik**.']),

  q('b10_43', '2.2', 'advance', ['2.2 Finding Alcohol Formula from Mr', '2.2 Mencari Formula Alkohol daripada JMR'],
    ['Alcohol **X** has a relative molecular mass of **60**. What is the molecular formula of **Alcohol X**? [RAM: H = 1, C = 12, O = 16]', 'Alkohol **X** mempunyai jisim molekul relatif **60**. Apakah formula molekul bagi **Alkohol X**? [JAR: H = 1, C = 12, O = 16]'],
    ['C₃H₇OH', 'C₂H₅OH', 'C₄H₉OH', 'CH₃COOH'],
    [
      ['Use the general formula of alcohols: **CₙH₂ₙ₊₁OH**.', 'Gunakan formula am bagi alkohol: **CₙH₂ₙ₊₁OH**.'],
      ['Set **12n + (2n + 1)(1) + 16 + 1 = 60**, which simplifies to **14n + 18 = 60**.', 'Tetapkan **12n + (2n + 1)(1) + 16 + 1 = 60**, yang diringkaskan kepada **14n + 18 = 60**.'],
    ],
    ['From 14n + 18 = 60, 14n = 42, so **n = 3** and Alcohol X is **C₃H₇OH** (propanol, Mr = 36 + 8 + 16 = 60). Note that **CH₃COOH** also has Mr = 60, **but it is a carboxylic acid, not an alcohol**!', 'Daripada 14n + 18 = 60, 14n = 42, maka **n = 3** dan Alkohol X ialah **C₃H₇OH** (propanol, JMR = 36 + 8 + 16 = 60). Perhatikan **CH₃COOH** juga mempunyai JMR = 60, **tetapi ia asid karboksilik, bukannya alkohol**!'],
    {
      math: [{ expr: 'CₙH₂ₙ₊₁OH : 14n + 18 = 60' }],
      work: [
        { expr: '14n = 60 − 18 = 42' },
        { expr: 'n = {42}/{14} = 3 → C₃H₇OH' },
      ],
    }),

  q('b10_44', '2.2', 'refresh', ['2.2 Carbon Root Prefixes (C₁–C₁₀)', '2.2 Awalan Induk Karbon (C₁–C₁₀)'],
    ['How many **carbon atoms** are in one molecule of **hept-1-ene** and one molecule of **nonane** respectively?', 'Berapakah bilangan **atom karbon** dalam satu molekul **hept-1-ena** dan satu molekul **nonana** masing-masing?'],
    [
      ['7 and 9', '7 dan 9'],
      ['6 and 8', '6 dan 8'],
      ['7 and 8', '7 dan 8'],
      ['6 and 9', '6 dan 9'],
    ],
    [
      ['Count the IUPAC prefixes from 5 to 10: **pent- (5), hex- (6), hept- (7), oct- (8), non- (9), dec- (10)**.', 'Kira awalan IUPAC daripada 5 hingga 10: **pent- (5), heks- (6), hept- (7), okt- (8), non- (9), dek- (10)**.'],
      ['Match **hept-** and **non-**.', 'Padankan **hept-** dan **non-**.'],
    ],
    ['**Hept-** means **7 carbon atoms** (hept-1-ene = C₇H₁₄) and **non-** means **9 carbon atoms** (nonane = C₉H₂₀). **Hex-** is 6 and **oct-** is 8.', '**Hept-** bermaksud **7 atom karbon** (hept-1-ena = C₇H₁₄) manakala **non-** bermaksud **9 atom karbon** (nonana = C₉H₂₀). **Heks-** ialah 6 dan **okt-** ialah 8.']),
])

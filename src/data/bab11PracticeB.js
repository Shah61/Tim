import { L } from './dsl.js'
import { q } from './bab11q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 3 (DSKP 11.0) — SUBTOPIC PRACTICE, PART B (3.3)
   15 practice-only questions for 3.3 (b11_45 – b11_59).
   Never put these in an objective set.
   ================================================================ */

export const BAB11_PRACTICE_B = Object.fromEntries([
  /* ======================= 3.3 Application in Daily Life & Fuel Value ======================= */
  q('b11_45', '3.3', 'refresh', ['3.3 Inside an Instant Cold Pack', '3.3 Kandungan Pek Sejuk Segera'],
    ['A disposable **instant cold pack** has an outer plastic bag containing a white solid salt and a thin inner pouch filled with water. Which salt is placed inside the pack, and what happens when the inner water pouch is squeezed and broken?', '**Pek sejuk segera** pakai buang mempunyai beg plastik luar berisi pepejal garam putih dan kantung nipis dalam berisi air. Garam manakah yang digunakan, dan apakah yang berlaku apabila kantung air dipicit sehingga pecah?'],
    [
      ['Ammonium nitrate, NH₄NO₃ · Dissolves endothermically, absorbing heat rapidly', 'Ammonium nitrat, NH₄NO₃ · Melarut secara endotermik sambil menyerap haba dengan cepat'],
      ['Anhydrous calcium chloride, CaCl₂ · Dissolves endothermically, absorbing heat rapidly', 'Kalsium klorida kontang, CaCl₂ · Melarut secara endotermik sambil menyerap haba dengan cepat'],
      ['Sodium hydroxide, NaOH · Neutralises water to lower the temperature', 'Natrium hidroksida, NaOH · Meneutralkan air bagi menurunkan suhu'],
      ['Calcium oxide, CaO · Reacts exothermically with water', 'Kalsium oksida, CaO · Bertindak balas secara eksotermik dengan air'],
    ],
    [
      ['Cold pack = **endothermic** dissolving!', 'Pek sejuk = pelarutan **endotermik**!'],
      ['CaCl₂, NaOH and CaO all get **hot** in water; **ammonium nitrate (NH₄NO₃)** gets **cold**.', 'CaCl₂, NaOH dan CaO kesemuanya menjadi **panas** dalam air; **ammonium nitrat (NH₄NO₃)** menjadi **sejuk**.'],
    ],
    ['Instant **cold packs** contain **ammonium nitrate (NH₄NO₃)** (or NH₄Cl / KNO₃) separated from a thin water bag. Breaking the inner bag lets NH₄NO₃ dissolve **endothermically**, absorbing heat rapidly so the pack chills immediately.', '**Pek sejuk segera** mengandungi **ammonium nitrat (NH₄NO₃)** yang dipisahkan daripada kantung air. Apabila kantung pecah, NH₄NO₃ melarut secara **endotermik** dan menyerap haba dengan cepat.']),

  q('b11_46', '3.3', 'refresh', ['3.3 Medical Function of Cold Packs', '3.3 Fungsi Perubatan Pek Sejuk'],
    ['How does pressing an **instant cold pack** onto a sprained ankle help treat the injury?', 'Bagaimanakah menekapkan **pek sejuk segera** pada buku lali yang terseliuh membantu merawat kecederaan itu?'],
    [
      ['It absorbs heat from the injured tissue and constricts blood vessels, slowing blood flow to reduce swelling and pain', 'Ia menyerap haba daripada tisu tercedera dan mengecutkan salur darah bagi mengurangkan bengkak serta kesakitan'],
      ['It releases heat into the muscle to dilate blood vessels immediately after a sprain', 'Ia membebaskan haba ke dalam otot untuk mengembangkan salur darah sejurus selepas terseliuh'],
      ['Ammonium nitrate leaks through the plastic bag to disinfect open wounds', 'Ammonium nitrat meresap keluar melalui plastik untuk membasmi kuman pada luka'],
      ['It freezes blood permanently inside the joint', 'Ia membekukan darah secara kekal di dalam sendi'],
    ],
    [
      ['Cold temperatures cause local blood vessels to **narrow (constrict)**; hot packs cause them to **widen (dilate)**.', 'Suhu sejuk menyebabkan salur darah **mengecut**; pek panas pula menyebabkan salur darah **mengembang**.'],
      ['Narrowing blood vessels at a fresh sprain reduces fluid buildup (**swelling**) and numbs pain.', 'Mengecutkan salur darah pada bahagian terseliuh mengurangkan pengumpulan bendalir (**bengkak**) dan kesakitan.'],
    ],
    ['A **cold pack** absorbs heat from the injured area, **constricting blood vessels** to slow local blood flow and fluid leakage — reducing **swelling, bruising and pain** (and also used on the forehead to bring down high fever).', '**Pek sejuk** menyerap haba daripada bahagian tercedera lalu **mengecutkan salur darah**, melambatkan aliran darah setempat bagi mengurangkan **bengkak, lebam dan rasa sakit** (serta menurunkan suhu semasa demam panas).']),

  q('b11_47', '3.3', 'refresh', ['3.3 Salts in Instant Hot Packs', '3.3 Garam dalam Pek Panas Segera'],
    ['Which pair of anhydrous salts are commonly used in disposable **instant hot packs** because they release heat when dissolved in water?', 'Pasangan garam kontang manakah lazim digunakan di dalam **pek panas segera** pakai buang kerana membebaskan haba apabila melarut dalam air?'],
    [
      ['Anhydrous calcium chloride (CaCl₂) and anhydrous magnesium sulphate (MgSO₄)', 'Kalsium klorida kontang (CaCl₂) dan magnesium sulfat kontang (MgSO₄)'],
      ['Ammonium nitrate (NH₄NO₃) and ammonium chloride (NH₄Cl)', 'Ammonium nitrat (NH₄NO₃) dan ammonium klorida (NH₄Cl)'],
      ['Potassium nitrate (KNO₃) and sodium hydrogen carbonate (NaHCO₃)', 'Kalium nitrat (KNO₃) dan natrium hidrogen karbonat (NaHCO₃)'],
      ['Silver chloride (AgCl) and barium sulphate (BaSO₄)', 'Argentum klorida (AgCl) dan barium sulfat (BaSO₄)'],
    ],
    [
      ['AgCl and BaSO₄ are **insoluble** salts — they will not dissolve in water at all!', 'AgCl dan BaSO₄ ialah garam **tak terlarutkan** — ia langsung tidak larut dalam air!'],
      ['Ammonium salts and KNO₃ are for **cold** packs; which two **anhydrous** salts dissolve **exothermically**?', 'Garam ammonium dan KNO₃ ialah bagi pek **sejuk**; dua garam **kontang** manakah melarut secara **eksotermik**?'],
    ],
    ['**Anhydrous calcium chloride (CaCl₂)**, **anhydrous magnesium sulphate (MgSO₄)** and anhydrous copper(II) sulphate dissolve **exothermically** in water, releasing heat to warm stiff muscles and relieve cramps in **instant hot packs**.', '**Kalsium klorida kontang (CaCl₂)** dan **magnesium sulfat kontang (MgSO₄)** melarut secara **eksotermik** dalam air, membebaskan haba bagi melegakan kekejangan otot di dalam **pek panas segera**.']),

  q('b11_48', '3.3', 'refresh', ['3.3 Self-Heating Food & Beverage Cans', '3.3 Tin Makanan & Minuman Pemanas Kendiri'],
    ['A **self-heating coffee can** warms the drink inside within minutes without a flame when a button at the base is pressed. Which exothermic reaction takes place inside the sealed heating chamber?', '**Tin kopi pemanas kendiri** memanaskan minuman di dalamnya dalam masa beberapa minit tanpa api apabila butang di bahagian bawah ditekan. Tindak balas eksotermik manakah berlaku di dalam ruang pemanas berasingan itu?'],
    [
      ['Calcium oxide reacting with water: CaO(s) + H₂O(l) → Ca(OH)₂(aq)', 'Kalsium oksida bertindak balas dengan air: CaO(p) + H₂O(ce) → Ca(OH)₂(ak)'],
      ['Ammonium nitrate dissolving in water', 'Ammonium nitrat melarut di dalam air'],
      ['Combustion of butane gas with a spark plug inside the coffee', 'Pembakaran gas butana menggunakan palam pencucuh di dalam kopi'],
      ['Thermal decomposition of calcium carbonate into CaO and CO₂', 'Penguraian terma kalsium karbonat kepada CaO dan CO₂'],
    ],
    [
      ['No flame or toxic gas is allowed in a sealed beverage can!', 'Tiada api atau pembebasan gas beracun dibenarkan pada tin minuman tertutup!'],
      ['Slaking quicklime (**CaO + H₂O**) releases intense heat safely inside a double-walled compartment.', 'Tindak balas kapur tohor dengan air (**CaO + H₂O**) membebaskan haba yang banyak di dalam ruang berdinding dua.'],
    ],
    ['Self-heating food and drink cans separate the beverage from a sealed lower chamber containing **calcium oxide (quicklime, CaO)** and a water foil pouch. Pressing the base mixes them: `CaO(s) + H₂O(l) → Ca(OH)₂(aq)`, a strongly **exothermic** reaction that heats the drink.', 'Tin pemanas kendiri mempunyai ruang berasingan yang mengandungi **kalsium oksida (CaO)** dan air. Apabila bercampur (`CaO + H₂O → Ca(OH)₂`), tindak balas **eksotermik** yang kuat memanaskan minuman tanpa sebarang api.']),

  q('b11_49', '3.3', 'advance', ['3.3 Reusable Sodium Ethanoate Hot Pack', '3.3 Pek Panas Natrium Etanoat Boleh Guna Semula'],
    ['A **reusable** hand warmer contains a supersaturated solution of **sodium ethanoate, CH₃COONa**. Flexing the metal disc makes it crystallise into a warm solid; boiling the solid pack in hot water resets it back to a clear liquid. Classify the **crystallisation** and **resetting** steps.', 'Pemanas tangan **boleh guna semula** mengandungi larutan tepu lampau **natrium etanoat, CH₃COONa**. Membengkokkan cakera logam menyebabkan penghabluran menjadi pepejal panas; mendidihkan pek itu dalam air panas mencairkannya semula. Kelaskan langkah **penghabluran** dan **penetapan semula** itu.'],
    [
      ['Crystallisation: Exothermic (releases heat) · Resetting in boiling water: Endothermic (absorbs heat)', 'Penghabluran: Eksotermik (bebas haba) · Penetapan semula dalam air mendidih: Endotermik (serap haba)'],
      ['Crystallisation: Endothermic (absorbs heat) · Resetting in boiling water: Exothermic (releases heat)', 'Penghabluran: Endotermik (serap haba) · Penetapan semula dalam air mendidih: Eksotermik (bebas haba)'],
      ['Both crystallisation and resetting are exothermic', 'Kedua-dua penghabluran dan penetapan semula ialah eksotermik'],
      ['Both crystallisation and resetting are endothermic', 'Kedua-dua penghabluran dan penetapan semula ialah endotermik'],
    ],
    [
      ['Liquid → solid (**crystallisation / freezing**) forms attraction forces between particles, so it **releases** heat to warm your hands!', 'Cecair → pepejal (**penghabluran / pembekuan**) membentuk ikatan tarikan antara zarah, maka ia **membebaskan** haba!'],
      ['Solid → liquid (**redissolving** in boiling water) must **absorb** heat energy to store it again.', 'Pepejal → cecair (**melarut semula** dalam air mendidih) mesti **menyerap** tenaga haba semula.'],
    ],
    ['When supersaturated **sodium ethanoate** crystallises (liquid → solid), it **releases** heat energy (**exothermic**, warming hands to ~54 °C). Boiling the solidified pack in water supplies heat (**endothermic**) to redissolve the crystals so it can be reused repeatedly.', 'Apabila **natrium etanoat** tepu lampau menghablur (cecair → pepejal), ia **membebaskan** haba (**eksotermik**). Memanaskan pek semula dalam air mendidih **menyerap** haba (**endotermik**) untuk melarutkan hablur bagi kegunaan berulang kali.']),

  q('b11_50', '3.3', 'refresh', ['3.3 Matching Daily Applications', '3.3 Memadankan Aplikasi Harian'],
    ['**Table 1** matches four everyday situations with their thermochemical explanation. Which row is **correct**?', '**Jadual 1** memadankan empat situasi harian dengan penerangan termokimianya. Baris manakah yang **betul**?'],
    [
      ['Row S (Evaporation of sweat cools skin → Endothermic process absorbs heat from the body)', 'Baris S (Penyejatan peluh menyejukkan kulit → Proses endotermik menyerap haba daripada badan)'],
      ['Row P (Air-activated iron hand warmer: 4Fe + 3O₂ → 2Fe₂O₃ → Endothermic)', 'Baris P (Pemanas tangan serbuk besi: 4Fe + 3O₂ → 2Fe₂O₃ → Endotermik)'],
      ['Row Q (Transpiration in plant leaves on a hot day → Exothermic)', 'Baris Q (Transpirasi pada daun tumbuhan ketika cuaca panas → Eksotermik)'],
      ['Row R (Hot pack dilating blood vessels to ease stiff muscles → Endothermic)', 'Baris R (Pek panas mengembangkan salur darah bagi melegakan otot kejang → Endotermik)'],
    ],
    [
      ['Evaporation (liquid water → water vapour) needs energy to break hydrogen bonds between water molecules.', 'Penyejatan (cecair air → wap air) memerlukan tenaga untuk mengatasi ikatan hidrogen antara molekul air.'],
      ['Where does evaporating sweat take that heat energy from? Directly from your **warm skin**!', 'Dari manakah peluh yang menyejat mengambil tenaga haba itu? Terus daripada **kulit anda**!'],
    ],
    ['**Row S** is correct: **evaporation of sweat** (and **transpiration** in leaves) is an **endothermic** physical change that absorbs latent heat from the body/leaf, cooling it down. Iron oxidation in hand warmers (`4Fe + 3O₂ → 2Fe₂O₃`) and hot packs are **exothermic**.', '**Baris S** betul: **penyejatan peluh** (serta **transpirasi** pada daun) ialah perubahan **endotermik** yang menyerap haba daripada badan lalu menyejukkannya. Pengoksidaan besi dalam pemanas tangan dan pek panas ialah **eksotermik**.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Row', 'Baris'), L('Daily situation', 'Situasi harian'), L('Stated type', 'Jenis dinyatakan')],
        rows: [
          ['P', L('Iron powder hand warmer oxidising in air', 'Pemanas tangan serbuk besi teroksida'), L('Endothermic', 'Endotermik')],
          ['Q', L('Transpiration cooling plant leaves', 'Transpirasi menyejukkan daun'), L('Exothermic', 'Eksotermik')],
          ['R', L('Hot pack relieving muscle stiffness', 'Pek panas melegakan kekejangan otot'), L('Endothermic', 'Endotermik')],
          ['S', L('Sweat evaporating from skin', 'Peluh menyejat daripada kulit'), L('Endothermic', 'Endotermik')],
        ],
      },
    }),

  q('b11_51', '3.3', 'refresh', ['3.3 Meaning & Unit of Fuel Value', '3.3 Maksud & Unit Nilai Bahan Api'],
    ['What is the **fuel value** of a fuel, and what is its standard unit?', 'Apakah maksud **nilai bahan api**, dan apakah unit piawainya?'],
    [
      ['Amount of heat energy released when 1 gram of fuel is completely burnt in excess oxygen · kJ g⁻¹', 'Kuantiti tenaga haba yang dibebaskan apabila 1 gram bahan api dibakar dengan lengkap dalam oksigen berlebihan · kJ g⁻¹'],
      ['Amount of heat energy released when 1 mole of fuel is completely burnt in excess oxygen · kJ mol⁻¹', 'Kuantiti tenaga haba yang dibebaskan apabila 1 mol bahan api dibakar dengan lengkap dalam oksigen berlebihan · kJ mol⁻¹'],
      ['Minimum temperature needed to ignite 1 gram of fuel in air · °C g⁻¹', 'Suhu minimum yang diperlukan untuk menyalakan 1 gram bahan api di udara · °C g⁻¹'],
      ['Price in Ringgit Malaysia per kilogram of fuel burnt · RM kg⁻¹', 'Harga dalam Ringgit Malaysia bagi setiap kilogram bahan api · RM kg⁻¹'],
    ],
    [
      ['Consumers buy fuels by **mass/volume** (grams, kilograms, litres), not by moles!', 'Pengguna membeli bahan api mengikut **jisim/isi padu** (gram, kilogram, liter), bukannya mengikut mol!'],
      ['Check the unit carefully: **kJ per gram** = **kJ g⁻¹**.', 'Semak unitnya dengan teliti: **kJ per gram** = **kJ g⁻¹**.'],
    ],
    ['**Fuel value** is the amount of heat energy released when **1 gram (1 g)** of a fuel is **completely burnt in excess oxygen**, measured in **kJ g⁻¹**. **1 mole** in **kJ mol⁻¹** is the **heat of combustion**.', '**Nilai bahan api** ialah kuantiti tenaga haba yang dibebaskan apabila **1 gram (1 g)** bahan api **dibakar dengan lengkap dalam oksigen berlebihan**, berunit **kJ g⁻¹**. **1 mol** dalam **kJ mol⁻¹** ialah **haba pembakaran**.']),

  q('b11_52', '3.3', 'refresh', ['3.3 Heat of Combustion vs Fuel Value', '3.3 Haba Pembakaran vs Nilai Bahan Api'],
    ['Octane (**C₈H₁₈**, Mr = 114) has a much larger **heat of combustion** (**−5470 kJ mol⁻¹**) than methane (**CH₄**, Mr = 16, **−890 kJ mol⁻¹**), yet methane has a **higher fuel value** (**55.6 kJ g⁻¹** vs **48.0 kJ g⁻¹**). Why?', 'Oktana (**C₈H₁₈**, JMR = 114) mempunyai **haba pembakaran** jauh lebih besar (**−5470 kJ mol⁻¹**) daripada metana (**CH₄**, JMR = 16, **−890 kJ mol⁻¹**), namun metana mempunyai **nilai bahan api lebih tinggi** (**55.6 kJ g⁻¹** lwn **48.0 kJ g⁻¹**). Mengapa?'],
    [
      ['1 mol of methane weighs only 16 g whereas 1 mol of octane weighs 114 g, so 1 g of methane contains many more moles of fuel', '1 mol metana hanya berjisim 16 g manakala 1 mol oktana berjisim 114 g, jadi 1 g metana mengandungi bilangan mol yang jauh lebih banyak'],
      ['Methane burns incompletely whereas octane burns completely', 'Metana terbakar tidak lengkap manakala oktana terbakar lengkap'],
      ['Octane contains oxygen atoms that absorb heat during combustion', 'Oktana mengandungi atom oksigen yang menyerap haba semasa pembakaran'],
      ['Fuel value is calculated by multiplying heat of combustion by molar mass', 'Nilai bahan api dihitung dengan mendarab haba pembakaran dengan jisim molar'],
    ],
    [
      ['Recall: **Fuel value = |ΔH| ÷ Molar mass**.', 'Ingat semula: **Nilai bahan api = |ΔH| ÷ Jisim molar**.'],
      ['Compare **890 ÷ 16** (55.6) against **5470 ÷ 114** (48.0)! Also, CH₄ has a higher hydrogen-to-carbon ratio (4 H per C).', 'Bandingkan **890 ÷ 16** (55.6) dengan **5470 ÷ 114** (48.0)!'],
    ],
    ['Because **Fuel value = |ΔH| ÷ Molar mass**, dividing 890 kJ mol⁻¹ by methane’s small molar mass (**16 g mol⁻¹**) gives **55.6 kJ g⁻¹**, whereas dividing 5470 kJ mol⁻¹ by octane’s heavy molar mass (**114 g mol⁻¹**) gives **48.0 kJ g⁻¹**.', 'Oleh sebab **Nilai bahan api = |ΔH| ÷ Jisim molar**, membahagikan 890 kJ mol⁻¹ dengan jisim molar metana yang kecil (**16 g mol⁻¹**) menghasilkan **55.6 kJ g⁻¹**, melebihi oktana (5470 ÷ 114 = **48.0 kJ g⁻¹**).']),

  q('b11_53', '3.3', 'advance', ['3.3 Fuel Value of Methanol', '3.3 Nilai Bahan Api Metanol'],
    ['The heat of combustion of **methanol, CH₃OH**, is **−728 kJ mol⁻¹**. Calculate the **fuel value** of methanol. [RAM: H = 1, C = 12, O = 16]', 'Haba pembakaran bagi **metanol, CH₃OH**, ialah **−728 kJ mol⁻¹**. Hitung **nilai bahan api** bagi metanol. [JAR: H = 1, C = 12, O = 16]'],
    ['22.75 kJ g⁻¹', '45.50 kJ g⁻¹', '23 296 kJ g⁻¹', '24.27 kJ g⁻¹'],
    [
      ['Find the molar mass of **CH₃OH**: **12 + 3(1) + 16 + 1 = 32 g mol⁻¹** (don’t forget the H on –OH!).', 'Cari jisim molar **CH₃OH**: **12 + 3(1) + 16 + 1 = 32 g mol⁻¹** (jangan lupa atom H pada –OH!).'],
      ['Divide **728 kJ mol⁻¹** by **32 g mol⁻¹**.', 'Bahagikan **728 kJ mol⁻¹** dengan **32 g mol⁻¹**.'],
    ],
    ['Molar mass of CH₃OH = 12 + 4(1) + 16 = **32 g mol⁻¹**. Fuel value = 728 ÷ 32 = **22.75 kJ g⁻¹**. **24.27** forgets two H atoms (dividing by 30), and **45.50** divides by 16 (forgetting O!).', 'Jisim molar CH₃OH = 12 + 4(1) + 16 = **32 g mol⁻¹**. Nilai bahan api = 728 ÷ 32 = **22.75 kJ g⁻¹**. **45.50** terlupa jisim atom oksigen (membahagi dengan 16).'],
    {
      math: [{ expr: 'Fuel value = {|ΔH|}/{Molar mass}' }],
      work: [
        { expr: 'M(CH₃OH) = 12 + 4(1) + 16 = 32 g mol⁻¹' },
        { expr: 'Fuel value = {728}/{32} = 22.75 kJ g⁻¹' },
      ],
    }),

  q('b11_54', '3.3', 'advance', ['3.3 Finding ΔH from Fuel Value', '3.3 Mencari ΔH daripada Nilai Bahan Api'],
    ['**Butane, C₄H₁₀**, used in household cooking gas cylinders, has a **fuel value** of **49.6 kJ g⁻¹**. What is the **heat of combustion** of butane? [RAM: H = 1, C = 12]', '**Butana, C₄H₁₀**, yang digunakan dalam silinder gas memasak di rumah, mempunyai **nilai bahan api** **49.6 kJ g⁻¹**. Berapakah **haba pembakaran** bagi butana? [JAR: H = 1, C = 12]'],
    ['−2876.8 kJ mol⁻¹', '+2876.8 kJ mol⁻¹', '−0.855 kJ mol⁻¹', '−2380.8 kJ mol⁻¹'],
    [
      ['1 g of C₄H₁₀ releases 49.6 kJ. How many grams are in **1 mole of C₄H₁₀**?', '1 g C₄H₁₀ membebaskan 49.6 kJ. Berapakah jisim bagi **1 mol C₄H₁₀**?'],
      ['Molar mass = **4(12) + 10(1) = 58 g mol⁻¹**. Multiply **49.6 × 58**, and remember the **minus sign (−)** for ΔH!', 'Jisim molar = **4(12) + 10(1) = 58 g mol⁻¹**. Darabkan **49.6 × 58**, dan jangan lupa **tanda negatif (−)** bagi ΔH!'],
    ],
    ['Molar mass of C₄H₁₀ = 48 + 10 = **58 g mol⁻¹**. Heat released by 1 mol = 49.6 × 58 = **2876.8 kJ**, so heat of combustion ΔH = **−2876.8 kJ mol⁻¹** (always negative because combustion is exothermic!). **−2380.8** uses 48 g mol⁻¹ (forgetting the 10 H atoms).', 'Jisim molar C₄H₁₀ = 48 + 10 = **58 g mol⁻¹**. Haba dibebaskan oleh 1 mol = 49.6 × 58 = **2876.8 kJ**, maka haba pembakaran ΔH = **−2876.8 kJ mol⁻¹** (sentiasa bertanda negatif!).'],
    {
      math: [{ expr: '|ΔH| = Fuel value × Molar mass' }],
      work: [
        { expr: 'M(C₄H₁₀) = 4(12) + 10(1) = 58 g mol⁻¹' },
        { expr: 'ΔH = −(49.6 × 58) = −2876.8 kJ mol⁻¹' },
      ],
    }),

  q('b11_55', '3.3', 'advance', ['3.3 Comparing Cost Efficiency of Fuels', '3.3 Membandingkan Kecekapan Kos Bahan Api'],
    ['**Table 1** compares the fuel values and market prices of **Bioethanol** and **Kerosene**. How much heat energy is obtained **per RM 1.00** spent on **Kerosene**, and which fuel gives more energy per Ringgit?', '**Jadual 1** membandingkan nilai bahan api dan harga pasaran bagi **Bioetanol** dan **Kerosen**. Berapakah tenaga haba yang diperoleh **bagi setiap RM 1.00** yang dibelanjakan untuk **Kerosen**, dan bahan api manakah memberi lebih banyak tenaga bagi setiap Ringgit?'],
    [
      ['10 000 kJ per RM 1.00 · Kerosene gives more energy per Ringgit', '10 000 kJ bagi setiap RM 1.00 · Kerosen memberi lebih banyak tenaga bagi setiap Ringgit'],
      ['10 kJ per RM 1.00 · Bioethanol gives more energy per Ringgit', '10 kJ bagi setiap RM 1.00 · Bioetanol memberi lebih banyak tenaga bagi setiap Ringgit'],
      ['5000 kJ per RM 1.00 · Both fuels give the exact same energy per Ringgit', '5000 kJ bagi setiap RM 1.00 · Kedua-dua bahan api memberi tenaga yang sama bagi setiap Ringgit'],
      ['4600 kJ per RM 1.00 · Bioethanol gives more energy per Ringgit', '4600 kJ bagi setiap RM 1.00 · Bioetanol memberi lebih banyak tenaga bagi setiap Ringgit'],
    ],
    [
      ['Watch the mass unit! Price is per **1 kg (1000 g)**, whereas fuel value is per **1 g**!', 'Perhatikan unit jisim! Harga diberikan bagi **1 kg (1000 g)**, manakala nilai bahan api ialah bagi **1 g**!'],
      ['1 kg of Kerosene releases **46 × 1000 = 46 000 kJ** and costs **RM 4.60** → divide **46 000 ÷ 4.60**.', '1 kg Kerosen membebaskan **46 × 1000 = 46 000 kJ** pada harga **RM 4.60** → bahagikan **46 000 ÷ 4.60**.'],
    ],
    ['1 kg (1000 g) of **Kerosene** releases 46 × 1000 = **46 000 kJ** for RM 4.60 → 46 000 ÷ 4.60 = **10 000 kJ per RM 1.00**. 1 kg of **Bioethanol** releases 30 × 1000 = **30 000 kJ** for RM 6.00 → **5000 kJ per RM 1.00**. Thus Kerosene supplies twice as much heat per Ringgit (**10 kJ** forgets 1 kg = 1000 g!).', '1 kg (1000 g) **Kerosen** membebaskan **46 000 kJ** dengan kos RM 4.60 → **10 000 kJ bagi setiap RM 1.00**, berbanding **Bioetanol** (30 000 ÷ 6.00 = **5000 kJ bagi setiap RM 1.00**).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Fuel', 'Bahan api'), L('Fuel value / kJ g⁻¹', 'Nilai bahan api / kJ g⁻¹'), L('Price / RM kg⁻¹', 'Harga / RM kg⁻¹')],
        rows: [
          [L('Bioethanol', 'Bioetanol'), '30', '6.00'],
          [L('Kerosene', 'Kerosen'), '46', '4.60'],
        ],
      },
      math: [{ expr: 'Heat per RM 1 = {Fuel value × 1000 g}/{Price per kg}' }],
      work: [
        { expr: 'Kerosene : {46 × 1000}/{4.60} = 10 000 kJ RM⁻¹' },
        { expr: 'Bioethanol : {30 × 1000}/{6.00} = 5000 kJ RM⁻¹' },
      ],
    }),

  q('b11_56', '3.3', 'advance', ['3.3 Heating Water with Heat Loss Percentage', '3.3 Pemanasan Air dengan Peratus Kehilangan Haba'],
    ['A camping stove burns **2.1 g** of LPG fuel (fuel value = **50 kJ g⁻¹**). Only **80%** of the heat released is absorbed by the water in the pot (20% is lost to the surroundings). What **mass of water** is heated through a temperature rise of **20.0 °C**? [c = 4.2 J g⁻¹ °C⁻¹]', 'Sebuah dapur perkhemahan membakar **2.1 g** gas LPG (nilai bahan api = **50 kJ g⁻¹**). Hanya **80%** daripada haba yang terbebas diserap oleh air di dalam periuk (20% hilang ke persekitaran). Berapakah **jisim air** yang dapat dinaikkan suhunya sebanyak **20.0 °C**? [c = 4.2 J g⁻¹ °C⁻¹]'],
    ['1000 g', '1250 g', '250 g', '840 g'],
    [
      ['Total heat released by 2.1 g of LPG: **2.1 × 50 = 105 kJ**.', 'Jumlah haba dibebaskan oleh 2.1 g LPG: **2.1 × 50 = 105 kJ**.'],
      ['Take **80%** of 105 kJ (**84 kJ = 84 000 J**), then solve **m = Q ÷ (4.2 × 20.0)**!', 'Ambil **80%** daripada 105 kJ (**84 kJ = 84 000 J**), kemudian selesaikan **m = Q ÷ (4.2 × 20.0)**!'],
    ],
    ['Total heat released = 2.1 × 50 = **105 kJ**. Useful heat absorbed by water = 0.80 × 105 = **84 kJ = 84 000 J**. From `Q = mcθ`, m = 84 000 ÷ (4.2 × 20.0) = 84 000 ÷ 84 = **1000 g** (1.0 kg of water). **1250 g** forgets the 80% efficiency!', 'Jumlah haba terbebas = 2.1 × 50 = **105 kJ**. Haba diserap oleh air (80%) = **84 kJ = 84 000 J**. Daripada `Q = mcθ`, m = 84 000 ÷ (4.2 × 20.0) = **1000 g**. Nilai **1250 g** mengabaikan faktor 80%!'],
    {
      math: [{ expr: 'Q(water) = 0.80 × mass(fuel) × Fuel value' }, { expr: 'm(water) = {Q}/{cθ}' }],
      work: [
        { expr: 'Q(water) = 0.80 × 2.1 × 50 = 84 kJ = 84 000 J' },
        { expr: 'm(water) = {84 000}/{4.2 × 20.0} = 1000 g' },
      ],
    }),

  q('b11_57', '3.3', 'refresh', ['3.3 Selecting Household Cooking Fuel', '3.3 Pemilihan Bahan Api Memasak di Rumah'],
    ['**Table 1** compares **Coal** and **Liquefied Petroleum Gas (LPG)** for indoor household cooking. Why is **LPG** preferred over **coal** in modern kitchens?', '**Jadual 1** membandingkan **Arang batu** dan **Gas Petroleum Cecair (LPG)** bagi kegunaan memasak di dalam rumah. Mengapakah **LPG** lebih sesuai berbanding **arang batu** di dapur moden?'],
    [
      ['LPG has a higher fuel value, burns cleanly without solid ash or SO₂, and flows easily from pressurised cylinders', 'LPG mempunyai nilai bahan api lebih tinggi, terbakar bersih tanpa abu pepejal atau SO₂, serta mudah disalurkan dari silinder'],
      ['LPG is a renewable solid biomass fuel that absorbs carbon dioxide when burnt', 'LPG ialah bahan api biojisim pepejal boleh baharu yang menyerap karbon dioksida semasa dibakar'],
      ['Coal has a higher fuel value than LPG and leaves zero soot on cooking pots', 'Arang batu mempunyai nilai bahan api lebih tinggi daripada LPG dan tidak meninggalkan jelaga'],
      ['LPG burns endothermically so the kitchen stays cool', 'LPG terbakar secara endotermik supaya ruang dapur kekal sejuk'],
    ],
    [
      ['Compare the fuel values (50 vs 30 kJ g⁻¹) and the combustion residue/pollutants in **Table 1**.', 'Bandingkan nilai bahan api (50 lwn 30 kJ g⁻¹) serta sisa/pencemar pembakaran dalam **Jadual 1**.'],
      ['Burning coal indoors releases **ash, black soot, toxic CO and SO₂** (which causes respiratory irritation and acid rain).', 'Membakar arang batu di dalam rumah membebaskan **abu, jelaga hitam, CO beracun dan SO₂** (punca hujan asid).'],
    ],
    ['**LPG** (propane + butane) offers a **much higher fuel value (~50 kJ g⁻¹)**, **clean blue-flame combustion** with no solid ash or SO₂, and convenient storage as a liquid under moderate pressure in steel cylinders.', '**LPG** (propana + butana) mempunyai **nilai bahan api jauh lebih tinggi (~50 kJ g⁻¹)**, **terbakar bersih** tanpa meninggalkan abu atau gas SO₂, serta mudah disimpan sebagai cecair di dalam silinder.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Fuel', 'Bahan api'), L('Fuel value / kJ g⁻¹', 'Nilai bahan api / kJ g⁻¹'), L('Combustion products', 'Hasil pembakaran')],
        rows: [
          [L('Coal', 'Arang batu'), '30', L('CO₂, H₂O, soot, ash & SO₂', 'CO₂, H₂O, jelaga, abu & SO₂')],
          ['LPG', '50', L('CO₂ & H₂O (clean blue flame)', 'CO₂ & H₂O (nyalaan biru bersih)')],
        ],
      },
    }),

  q('b11_58', '3.3', 'refresh', ['3.3 Four Factors in Choosing a Fuel', '3.3 Empat Faktor Pemilihan Bahan Api'],
    ['When engineers and consumers select the most suitable fuel for a specific purpose, which **four main factors** are evaluated according to the KSSM syllabus?', 'Apabila jurutera dan pengguna memilih bahan api paling sesuai bagi sesuatu kegunaan, apakah **empat faktor utama** yang dinilai mengikut silibus KSSM?'],
    [
      ['Fuel value, cost of fuel, availability & ease of storage/transport, and effects on the environment', 'Nilai bahan api, kos bahan api, mudah didapati & disimpan/diangkut, serta kesan terhadap alam sekitar'],
      ['Colour of the fuel, electrical conductivity, pH in water, and solubility in alkali', 'Warna bahan api, kekonduksian elektrik, nilai pH dalam air, dan keterlarutan dalam alkali'],
      ['Proton number, nucleon number, group in the Periodic Table, and density greater than mercury', 'Nombor proton, nombor nukleon, kumpulan dalam Jadual Berkala, dan ketumpatan melebihi merkuri'],
      ['Melting point above 1000 °C, presence of heavy metal ions, and bright yellow sooty flame', 'Takat lebur melebihi 1000 °C, kehadiran ion logam berat, dan nyalaan kuning berjelaga'],
    ],
    [
      ['Think practically: how much **energy per gram**, how **affordable**, how **safe/available to store**, and how **clean**!', 'Fikir secara praktikal: berapa banyak **tenaga per gram**, **kos**, **kemudahan bekalan/simpanan**, dan **kebersihan alam sekitar**!'],
      ['Those are the exact 4 KSSM textbook criteria for fuel selection.', 'Itulah 4 kriteria rasmi pemilihan bahan api dalam buku teks KSSM.'],
    ],
    ['The four KSSM textbook criteria for choosing a fuel are: **(1) fuel value (kJ g⁻¹)**, **(2) cost**, **(3) availability and ease/safety of storage & transport**, and **(4) effects of combustion products on the environment**.', 'Empat kriteria pemilihan bahan api dalam buku teks KSSM ialah: **(1) nilai bahan api (kJ g⁻¹)**, **(2) kos**, **(3) mudah didapati serta mudah/selamat disimpan**, dan **(4) kesan terhadap alam sekitar**.']),

  q('b11_59', '3.3', 'advance', ['3.3 Fuel Value of H₂ from Energy Level Diagram', '3.3 Nilai Bahan Api H₂ daripada Gambar Rajah Aras Tenaga'],
    ['**Diagram 1** shows the energy level diagram for burning **2 moles of hydrogen gas** in oxygen (`2H₂(g) + O₂(g) → 2H₂O(l)`, **ΔH = −572 kJ**). Based on **Diagram 1**, what is the **fuel value** of hydrogen gas? [RAM: H = 1]', '**Rajah 1** menunjukkan gambar rajah aras tenaga bagi pembakaran **2 mol gas hidrogen** dalam oksigen (`2H₂(g) + O₂(g) → 2H₂O(ce)`, **ΔH = −572 kJ**). Berdasarkan **Rajah 1**, berapakah **nilai bahan api** bagi gas hidrogen? [JAR: H = 1]'],
    ['143 kJ g⁻¹', '286 kJ g⁻¹', '572 kJ g⁻¹', '71.5 kJ g⁻¹'],
    [
      ['Watch the stoichiometry in **Diagram 1**: **572 kJ** is released by **2 moles of H₂**, NOT 1 mole!', 'Perhatikan stoikiometri dalam **Rajah 1**: **572 kJ** dibebaskan oleh **2 mol H₂**, BUKAN 1 mol!'],
      ['What is the total mass of **2 moles of H₂**? Each H₂ molecule has molar mass **2 g mol⁻¹**, so **2 mol H₂ = 4 g**!', 'Berapakah jumlah jisim bagi **2 mol H₂**? Jisim molar H₂ ialah **2 g mol⁻¹**, maka **2 mol H₂ = 4 g**!'],
    ],
    ['**2 mol of H₂** has a total mass of 2 × 2(1) = **4 g** and releases **572 kJ** of heat. Therefore, **1 g** of hydrogen releases 572 ÷ 4 = **143 kJ g⁻¹**! **286** is the heat of combustion per mole of H₂ (572 ÷ 2), forgetting that 1 mol of H₂ weighs **2 g**.', '**2 mol H₂** berjisim 2 × 2(1) = **4 g** dan membebaskan **572 kJ** haba. Maka **1 g** hidrogen membebaskan 572 ÷ 4 = **143 kJ g⁻¹**! Nilai **286** ialah haba pembakaran bagi 1 mol H₂ (2 g), bukannya 1 g.'],
    {
      figure: {
        kind: 'energylevel',
        exo: true,
        reactants: '2H₂(g) + O₂(g)',
        products: '2H₂O(l)',
        dh: 'ΔH = −572 kJ',
      },
      math: [{ expr: 'mass of 2 mol H₂ = 2 × 2 g = 4 g' }, { expr: 'Fuel value = {572 kJ}/{4 g}' }],
      work: [{ expr: 'Fuel value = 143 kJ g⁻¹' }],
    }),
])

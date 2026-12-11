import { L } from './dsl.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 6 — SUBTOPIC PRACTICE TOP-UP (6.9 – 6.11)
   Brings 6.9, 6.10 and 6.11 up to 15 practice questions each (b6_145 – b6_179).
   Practice-only: never in an objective set. Same writing rules as bab6Practice.js;
   options are written with the correct answer first and acidBaseSalt.js spreads it across A–D.
   ================================================================ */

const base = { subj: 'km', skill: 'km.f4.c6' }
const T = (x) => (Array.isArray(x) ? L(x[0], x[1]) : x)

function q(id, sp, tag, topic, prompt, options, hints, why, extra = {}) {
  return [
    id,
    {
      ...base,
      id,
      sp,
      tag,
      topic: T(topic),
      prompt: T(prompt),
      options: options.map((o, i) => ({ id: 'abcd'[i], text: T(o), ...(i === 0 ? { correct: true } : {}) })),
      hints: hints.map(T),
      why: T(why),
      ...extra,
    },
  ]
}

const TAB = L('Table 1', 'Jadual 1')
const tbl = (head, rows) => ({ kind: 'table', caption: TAB, head: head.map(T), rows: rows.map((r) => r.map(T)) })

export const BAB6_PRACTICE_EXTRA = Object.fromEntries([
  /* ======================= 6.9 Preparation of salts ======================= */
  q('b6_145', '6.9', 'refresh', ['6.9 Solubility of Salts', '6.9 Keterlarutan Garam'],
    ['Which statement about the **solubility of salts** in water is correct?', 'Pernyataan manakah betul tentang **keterlarutan garam** dalam air?'],
    [['All nitrate salts are soluble', 'Semua garam nitrat larut'], ['All chloride salts are soluble', 'Semua garam klorida larut'], ['All sulphate salts are soluble', 'Semua garam sulfat larut'], ['All carbonate salts are soluble', 'Semua garam karbonat larut']],
    [['One group of salts has no exceptions.', 'Satu kumpulan garam tiada pengecualian.'], ['AgCl, BaSO₄ and CaCO₃ are insoluble.', 'AgCl, BaSO₄ dan CaCO₃ tidak larut.']],
    ['**All nitrates** dissolve in water. Chlorides have exceptions (AgCl, PbCl₂), sulphates have exceptions (BaSO₄, PbSO₄, CaSO₄), and most carbonates are insoluble except Na⁺, K⁺ and NH₄⁺ carbonates.', '**Semua nitrat** larut dalam air. Klorida mempunyai pengecualian (AgCl, PbCl₂), sulfat mempunyai pengecualian (BaSO₄, PbSO₄, CaSO₄), dan kebanyakan karbonat tidak larut kecuali karbonat Na⁺, K⁺ dan NH₄⁺.']),

  q('b6_146', '6.9', 'refresh', ['6.9 Solubility of Salts', '6.9 Keterlarutan Garam'],
    ['Which **carbonate** salt is **soluble** in water?', 'Garam **karbonat** manakah **larut** dalam air?'],
    [['Sodium carbonate, Na₂CO₃', 'Natrium karbonat, Na₂CO₃'], ['Calcium carbonate, CaCO₃', 'Kalsium karbonat, CaCO₃'], ['Copper(II) carbonate, CuCO₃', 'Kuprum(II) karbonat, CuCO₃'], ['Zinc carbonate, ZnCO₃', 'Zink karbonat, ZnCO₃']],
    [['Most carbonates do not dissolve.', 'Kebanyakan karbonat tidak larut.'], ['Sodium, potassium and ammonium salts always dissolve.', 'Garam natrium, kalium dan ammonium sentiasa larut.']],
    ['Only **sodium, potassium and ammonium** carbonates are soluble, so **Na₂CO₃** dissolves. CaCO₃, CuCO₃ and ZnCO₃ are insoluble.', 'Hanya karbonat **natrium, kalium dan ammonium** yang larut, jadi **Na₂CO₃** larut. CaCO₃, CuCO₃ dan ZnCO₃ tidak larut.']),

  q('b6_147', '6.9', 'refresh', ['6.9 Solubility of Salts', '6.9 Keterlarutan Garam'],
    ['Which **sulphate** salt is **insoluble** in water?', 'Garam **sulfat** manakah **tidak larut** dalam air?'],
    [['Barium sulphate, BaSO₄', 'Barium sulfat, BaSO₄'], ['Copper(II) sulphate, CuSO₄', 'Kuprum(II) sulfat, CuSO₄'], ['Zinc sulphate, ZnSO₄', 'Zink sulfat, ZnSO₄'], ['Magnesium sulphate, MgSO₄', 'Magnesium sulfat, MgSO₄']],
    [['Three sulphates are insoluble.', 'Tiga sulfat tidak larut.'], ['Remember "Ba, Pb, Ca".', 'Ingat "Ba, Pb, Ca".']],
    ['**BaSO₄**, PbSO₄ and CaSO₄ are the insoluble sulphates. CuSO₄, ZnSO₄ and MgSO₄ dissolve.', '**BaSO₄**, PbSO₄ dan CaSO₄ ialah sulfat yang tidak larut. CuSO₄, ZnSO₄ dan MgSO₄ larut.']),

  q('b6_148', '6.9', 'advance', ['6.9 Choosing a Method', '6.9 Memilih Kaedah'],
    ['**Diagram 1** shows the apparatus used to prepare a salt. Which salt is best prepared this way?', '**Rajah 1** menunjukkan radas untuk menyediakan suatu garam. Garam manakah paling sesuai disediakan dengan cara ini?'],
    [['Sodium chloride', 'Natrium klorida'], ['Lead(II) chloride', 'Plumbum(II) klorida'], ['Copper(II) sulphate', 'Kuprum(II) sulfat'], ['Barium sulphate', 'Barium sulfat']],
    [['Titration uses an acid and an alkali.', 'Pentitratan menggunakan asid dan alkali.'], ['Which salts are made from a soluble base?', 'Garam manakah dibuat daripada bes yang larut?']],
    ['**Titration** is used for soluble salts of **sodium, potassium and ammonium**, because the base (NaOH) is an alkali and both reactants are solutions: `NaOH + HCl → NaCl + H₂O`. CuSO₄ uses excess CuO; PbCl₂ and BaSO₄ are insoluble and made by precipitation.', '**Pentitratan** digunakan untuk garam larut **natrium, kalium dan ammonium**, kerana bes (NaOH) ialah alkali dan kedua-dua bahan tindak balas ialah larutan: `NaOH + HCl → NaCl + H₂O`. CuSO₄ menggunakan CuO berlebihan; PbCl₂ dan BaSO₄ tidak larut dan dibuat melalui pemendakan.'],
    { figure: { kind: 'titration', burette: ['HCl', L('1.0 mol dm⁻³', '1.0 mol dm⁻³')], flask: [L('25.0 cm³ NaOH', '25.0 cm³ NaOH'), L('+ phenolphthalein', '+ fenolftalein')], buretteLiquid: '#EEF3F8', flaskLiquid: '#F7C6DE' } }),

  q('b6_149', '6.9', 'advance', ['6.9 Titration Method', '6.9 Kaedah Pentitratan'],
    ['After finding the end point, the titration is **repeated without the indicator** using the same volumes. Why?', 'Selepas takat akhir ditentukan, pentitratan **diulang tanpa penunjuk** dengan isi padu yang sama. Mengapa?'],
    [['So that the salt solution is not contaminated by the indicator', 'Supaya larutan garam tidak dicemari oleh penunjuk'], ['To make the reaction faster', 'Untuk mempercepat tindak balas'], ['To increase the mass of salt formed', 'Untuk menambah jisim garam yang terbentuk'], ['Because the indicator reacts with the salt', 'Kerana penunjuk bertindak balas dengan garam']],
    [['The indicator stays in the flask.', 'Penunjuk kekal dalam kelalang.'], ['You want pure crystals.', 'Anda mahu hablur tulen.']],
    ['The first titration finds the exact volume needed. Repeating **without indicator** gives a salt solution that is **free of the indicator**, so the crystals are pure. It does not change the rate or the amount of salt.', 'Pentitratan pertama menentukan isi padu tepat. Mengulang **tanpa penunjuk** menghasilkan larutan garam yang **bebas daripada penunjuk**, jadi hablur tulen. Ia tidak mengubah kadar atau jumlah garam.']),

  q('b6_150', '6.9', 'advance', ['6.9 Soluble Salts', '6.9 Garam Terlarutkan'],
    ['Zinc sulphate is prepared by adding zinc oxide powder to dilute sulphuric acid **until some powder remains**. Why is the zinc oxide added **in excess**?', 'Zink sulfat disediakan dengan menambah serbuk zink oksida ke dalam asid sulfurik cair **sehingga ada serbuk yang tidak larut**. Mengapakah zink oksida ditambah **berlebihan**?'],
    [['To make sure all the acid has reacted', 'Untuk memastikan semua asid telah bertindak balas'], ['To make the solution more acidic', 'Untuk menjadikan larutan lebih berasid'], ['Because zinc oxide is a catalyst', 'Kerana zink oksida ialah mangkin'], ['To form a precipitate of zinc sulphate', 'Untuk membentuk mendakan zink sulfat']],
    [['The leftover solid can be filtered off.', 'Pepejal berlebihan boleh dituras.'], ['Leftover acid would end up in the crystals.', 'Asid berlebihan akan berada dalam hablur.']],
    ['Excess ZnO **uses up all the acid**, so the filtrate contains only zinc sulphate. The unreacted ZnO is removed by **filtration**. Zinc sulphate is soluble, so no precipitate forms.', 'ZnO berlebihan **menghabiskan semua asid**, jadi hasil turasan hanya mengandungi zink sulfat. ZnO yang tidak bertindak balas disingkirkan melalui **penurasan**. Zink sulfat larut, jadi tiada mendakan terbentuk.']),

  q('b6_151', '6.9', 'advance', ['6.9 Crystallisation', '6.9 Penghabluran'],
    ['To get copper(II) sulphate crystals, the filtrate is heated until **saturated** and then left to **cool**. Why is it **not** heated to dryness?', 'Untuk mendapatkan hablur kuprum(II) sulfat, hasil turasan dipanaskan hingga **tepu** dan dibiarkan **sejuk**. Mengapakah ia **tidak** dipanaskan hingga kering?'],
    [['Heating to dryness gives powder, not crystals, and may decompose the salt', 'Pemanasan hingga kering menghasilkan serbuk, bukan hablur, dan boleh menguraikan garam'], ['The salt would turn into an acid', 'Garam akan bertukar menjadi asid'], ['The salt only forms when the solution is boiling', 'Garam hanya terbentuk semasa larutan mendidih'], ['It would make the crystals bigger', 'Ia akan menjadikan hablur lebih besar']],
    [['Crystals grow slowly as a solution cools.', 'Hablur tumbuh perlahan apabila larutan menyejuk.'], ['Strong heat can break down some salts.', 'Haba kuat boleh menguraikan sesetengah garam.']],
    ['Crystals form as a **saturated** solution **cools slowly**. Heating to dryness gives a powder and can **decompose** the salt (CuSO₄ loses its water of crystallisation). Slow cooling, not dryness, gives larger crystals.', 'Hablur terbentuk apabila larutan **tepu** **menyejuk perlahan**. Pemanasan hingga kering menghasilkan serbuk dan boleh **menguraikan** garam (CuSO₄ kehilangan air penghablurannya). Penyejukan perlahan, bukan pengeringan, menghasilkan hablur lebih besar.']),

  q('b6_152', '6.9', 'advance', ['6.9 Precipitation', '6.9 Pemendakan'],
    ['**Diagram 1** shows silver nitrate solution added to sodium chloride solution. What is the **ionic equation**?', '**Rajah 1** menunjukkan larutan argentum nitrat ditambah kepada larutan natrium klorida. Apakah **persamaan ion**?'],
    ['`Ag⁺ + Cl⁻ → AgCl`', '`Na⁺ + NO₃⁻ → NaNO₃`', '`AgNO₃ + NaCl → AgCl + NaNO₃`', '`Ag⁺ + NO₃⁻ → AgNO₃`'],
    [['Only the ions that form the precipitate appear.', 'Hanya ion yang membentuk mendakan ditulis.'], ['Na⁺ and NO₃⁻ are spectator ions.', 'Na⁺ dan NO₃⁻ ialah ion penonton.']],
    ['The white precipitate is **AgCl**, so the ionic equation is `Ag⁺ + Cl⁻ → AgCl`. Na⁺ and NO₃⁻ stay in solution as spectator ions; the full chemical equation is not an ionic equation.', 'Mendakan putih ialah **AgCl**, jadi persamaan ion ialah `Ag⁺ + Cl⁻ → AgCl`. Na⁺ dan NO₃⁻ kekal dalam larutan sebagai ion penonton; persamaan kimia penuh bukan persamaan ion.'],
    { figure: { kind: 'tubes', items: [{ caption: [L('NaCl(aq)', 'NaCl(ak)')], liquid: '#E3EDF0' }, { top: L('AgNO₃(aq)', 'AgNO₃(ak)'), caption: [L('White', 'Mendakan'), L('precipitate', 'putih')], liquid: '#F4F6F5', ppt: '#FFFFFF' }] } }),

  q('b6_153', '6.9', 'refresh', ['6.9 Precipitation', '6.9 Pemendakan'],
    ['After precipitation, the solid is collected by filtration and **rinsed with distilled water**. Why?', 'Selepas pemendakan, pepejal dikumpul melalui penurasan dan **dibilas dengan air suling**. Mengapa?'],
    [['To remove other ions left on the precipitate', 'Untuk menyingkirkan ion lain yang tertinggal pada mendakan'], ['To dissolve the precipitate', 'Untuk melarutkan mendakan'], ['To change its colour', 'Untuk menukar warnanya'], ['To make it react faster', 'Untuk menjadikannya bertindak balas lebih cepat']],
    [['The filtrate still contains spectator ions.', 'Hasil turasan masih mengandungi ion penonton.'], ['The salt is insoluble, so water will not dissolve it.', 'Garam tidak larut, jadi air tidak melarutkannya.']],
    ['Rinsing with distilled water **washes away spectator ions** (impurities) left on the solid. The precipitate is insoluble, so it stays on the filter paper; it is then dried between filter papers.', 'Membilas dengan air suling **menyingkirkan ion penonton** (bendasing) yang tertinggal pada pepejal. Mendakan tidak larut, jadi kekal di atas kertas turas; ia kemudian dikeringkan di antara kertas turas.']),

  q('b6_154', '6.9', 'refresh', ['6.9 Choosing Reactants', '6.9 Memilih Bahan Tindak Balas'],
    ['Which pair of solutions can be used to prepare **lead(II) sulphate**?', 'Pasangan larutan manakah boleh digunakan untuk menyediakan **plumbum(II) sulfat**?'],
    [['Lead(II) nitrate and sodium sulphate', 'Plumbum(II) nitrat dan natrium sulfat'], ['Lead(II) carbonate and sulphuric acid', 'Plumbum(II) karbonat dan asid sulfurik'], ['Lead(II) chloride and copper(II) sulphate', 'Plumbum(II) klorida dan kuprum(II) sulfat'], ['Lead and sodium sulphate', 'Plumbum dan natrium sulfat']],
    [['Both reactants must be soluble solutions.', 'Kedua-dua bahan mesti larutan yang larut.'], ['All nitrates are soluble.', 'Semua nitrat larut.']],
    ['Mix two **soluble** salts: **Pb(NO₃)₂** gives Pb²⁺ and **Na₂SO₄** gives SO₄²⁻, so PbSO₄ precipitates. PbCO₃ and PbCl₂ are insoluble and would quickly get coated with PbSO₄; lead metal does not react this way.', 'Campurkan dua garam **larut**: **Pb(NO₃)₂** memberi Pb²⁺ dan **Na₂SO₄** memberi SO₄²⁻, jadi PbSO₄ termendak. PbCO₃ dan PbCl₂ tidak larut dan cepat disaluti PbSO₄; logam plumbum tidak bertindak balas begini.']),

  q('b6_155', '6.9', 'advance', ['6.9 Mass of Precipitate', '6.9 Jisim Mendakan'],
    ['**20.0 cm³ of 0.50 mol dm⁻³** lead(II) nitrate is added to excess potassium iodide. What is the **mass of lead(II) iodide** formed? [Relative atomic mass: Pb = 207, I = 127]', '**20.0 cm³ larutan plumbum(II) nitrat 0.50 mol dm⁻³** ditambah kepada kalium iodida berlebihan. Berapakah **jisim plumbum(II) iodida** yang terbentuk? [Jisim atom relatif: Pb = 207, I = 127]'],
    ['4.61 g', '3.34 g', '9.22 g', '46.1 g'],
    [['Moles of Pb²⁺ = MV ÷ 1000.', 'Bilangan mol Pb²⁺ = MV ÷ 1000.'], ['1 mol Pb²⁺ gives 1 mol PbI₂ (M = 461).', '1 mol Pb²⁺ menghasilkan 1 mol PbI₂ (M = 461).']],
    ['Moles of Pb²⁺ = 0.50 × 20.0 ÷ 1000 = 0.010 mol. `Pb²⁺ + 2I⁻ → PbI₂`, so 0.010 mol PbI₂ forms. Mass = 0.010 × 461 = **4.61 g**. 3.34 g uses only one I atom; 9.22 g doubles the moles.', 'Bilangan mol Pb²⁺ = 0.50 × 20.0 ÷ 1000 = 0.010 mol. `Pb²⁺ + 2I⁻ → PbI₂`, jadi 0.010 mol PbI₂ terbentuk. Jisim = 0.010 × 461 = **4.61 g**. 3.34 g hanya menggunakan satu atom I; 9.22 g menggandakan bilangan mol.'],
    {
      math: [{ expr: L('mass = moles × molar mass', 'jisim = bilangan mol × jisim molar') }],
      work: [
        { label: L('Moles of Pb²⁺', 'Bilangan mol Pb²⁺'), expr: '0.50 × 20.0 ÷ 1000 = 0.010 mol' },
        { label: L('Mole ratio Pb²⁺ : PbI₂', 'Nisbah mol Pb²⁺ : PbI₂'), expr: '1 : 1 → 0.010 mol PbI₂' },
        { label: L('Molar mass of PbI₂', 'Jisim molar PbI₂'), expr: '207 + 2(127) = 461 g mol⁻¹' },
        { label: L('Mass', 'Jisim'), expr: '0.010 × 461 = 4.61 g' },
      ],
    }),

  /* ======================= 6.10 Effect of heat on salts ======================= */
  q('b6_156', '6.10', 'refresh', ['6.10 Gas Tests', '6.10 Ujian Gas'],
    ['A gas turns **limewater chalky**. Which gas is it?', 'Suatu gas menukarkan **air kapur menjadi keruh**. Apakah gas itu?'],
    [['Carbon dioxide', 'Karbon dioksida'], ['Oxygen', 'Oksigen'], ['Ammonia', 'Ammonia'], ['Hydrogen', 'Hidrogen']],
    [['Limewater is calcium hydroxide solution.', 'Air kapur ialah larutan kalsium hidroksida.'], ['Carbonates give off this gas when heated.', 'Karbonat membebaskan gas ini apabila dipanaskan.']],
    ['**CO₂** reacts with limewater to form insoluble CaCO₃, so it turns **chalky**. O₂ relights a glowing splinter, NH₃ turns moist red litmus blue, and H₂ gives a "pop" with a lighted splinter.', '**CO₂** bertindak balas dengan air kapur membentuk CaCO₃ tak larut, jadi ia menjadi **keruh**. O₂ menyalakan kayu uji berbara, NH₃ menukar litmus merah lembap kepada biru, dan H₂ memberi bunyi "pop" dengan kayu uji menyala.']),

  q('b6_157', '6.10', 'refresh', ['6.10 Gas Tests', '6.10 Ujian Gas'],
    ['A gas forms **dense white fumes** when brought near a glass rod dipped in concentrated hydrochloric acid. Which gas is it?', 'Suatu gas membentuk **wasap putih tebal** apabila didekatkan dengan rod kaca yang dicelup dalam asid hidroklorik pekat. Apakah gas itu?'],
    [['Ammonia', 'Ammonia'], ['Chlorine', 'Klorin'], ['Sulphur dioxide', 'Sulfur dioksida'], ['Nitrogen dioxide', 'Nitrogen dioksida']],
    [['The white fumes are a solid salt.', 'Wasap putih ialah garam pepejal.'], ['NH₃ + HCl → ?', 'NH₃ + HCl → ?']],
    ['`NH₃ + HCl → NH₄Cl`: **ammonia** and HCl form white fumes of ammonium chloride. Ammonia is also the only alkaline gas (moist red litmus turns blue).', '`NH₃ + HCl → NH₄Cl`: **ammonia** dan HCl membentuk wasap putih ammonium klorida. Ammonia juga satu-satunya gas beralkali (litmus merah lembap menjadi biru).']),

  q('b6_158', '6.10', 'refresh', ['6.10 Gas Tests', '6.10 Ujian Gas'],
    ['A colourless gas **decolourises** purple acidified potassium manganate(VII) solution. Which gas is it?', 'Suatu gas tak berwarna **menyahwarnakan** larutan kalium manganat(VII) berasid yang berwarna ungu. Apakah gas itu?'],
    [['Sulphur dioxide', 'Sulfur dioksida'], ['Carbon dioxide', 'Karbon dioksida'], ['Oxygen', 'Oksigen'], ['Ammonia', 'Ammonia']],
    [['The gas is a reducing agent.', 'Gas itu ialah agen penurunan.'], ['It has a sharp, choking smell.', 'Ia berbau sengit dan menyesakkan.']],
    ['**SO₂** is a reducing agent, so it reduces purple MnO₄⁻ to colourless Mn²⁺. CO₂ and O₂ do not decolourise it, and NH₃ is tested with moist red litmus.', '**SO₂** ialah agen penurunan, jadi ia menurunkan MnO₄⁻ ungu kepada Mn²⁺ tanpa warna. CO₂ dan O₂ tidak menyahwarnakannya, dan NH₃ diuji dengan litmus merah lembap.']),

  q('b6_159', '6.10', 'refresh', ['6.10 Gas Tests', '6.10 Ujian Gas'],
    ['Which gas is **brown** and turns moist blue litmus paper **red**?', 'Gas manakah berwarna **perang** dan menukarkan kertas litmus biru lembap kepada **merah**?'],
    [['Nitrogen dioxide', 'Nitrogen dioksida'], ['Chlorine', 'Klorin'], ['Oxygen', 'Oksigen'], ['Hydrogen chloride', 'Hidrogen klorida']],
    [['It comes from heating most nitrates.', 'Ia terhasil apabila kebanyakan nitrat dipanaskan.'], ['Chlorine is greenish-yellow and bleaches litmus.', 'Klorin berwarna kuning kehijauan dan melunturkan litmus.']],
    ['**NO₂** is a **brown**, acidic gas given off when nitrates such as Cu(NO₃)₂ or Pb(NO₃)₂ are heated. Chlorine is greenish-yellow and bleaches; O₂ and HCl are colourless.', '**NO₂** ialah gas **perang** berasid yang terbebas apabila nitrat seperti Cu(NO₃)₂ atau Pb(NO₃)₂ dipanaskan. Klorin berwarna kuning kehijauan dan melunturkan; O₂ dan HCl tidak berwarna.']),

  q('b6_160', '6.10', 'refresh', ['6.10 Effect of Heat on Carbonates', '6.10 Tindakan Haba ke atas Karbonat'],
    ['Which carbonate does **not** decompose when heated with a Bunsen burner?', 'Karbonat manakah **tidak** terurai apabila dipanaskan dengan penunu Bunsen?'],
    [['Potassium carbonate', 'Kalium karbonat'], ['Calcium carbonate', 'Kalsium karbonat'], ['Copper(II) carbonate', 'Kuprum(II) karbonat'], ['Zinc carbonate', 'Zink karbonat']],
    [['Carbonates of very reactive metals are stable.', 'Karbonat logam yang sangat reaktif adalah stabil.'], ['Sodium carbonate behaves the same way.', 'Natrium karbonat berkelakuan sama.']],
    ['**K₂CO₃** and Na₂CO₃ do not decompose. Other carbonates break down into a metal oxide and **CO₂**, e.g. `CaCO₃ → CaO + CO₂`.', '**K₂CO₃** dan Na₂CO₃ tidak terurai. Karbonat lain terurai kepada oksida logam dan **CO₂**, cth. `CaCO₃ → CaO + CO₂`.']),

  q('b6_161', '6.10', 'refresh', ['6.10 Effect of Heat on Nitrates', '6.10 Tindakan Haba ke atas Nitrat'],
    ['When **sodium nitrate** is heated, which products form?', 'Apabila **natrium nitrat** dipanaskan, apakah hasil yang terbentuk?'],
    [['Sodium nitrite and oxygen', 'Natrium nitrit dan oksigen'], ['Sodium oxide, nitrogen dioxide and oxygen', 'Natrium oksida, nitrogen dioksida dan oksigen'], ['Sodium and nitrogen dioxide', 'Natrium dan nitrogen dioksida'], ['No change takes place', 'Tiada perubahan berlaku']],
    [['Na and K nitrates behave differently from other nitrates.', 'Nitrat Na dan K berkelakuan berbeza daripada nitrat lain.'], ['No brown gas is seen.', 'Tiada gas perang dilihat.']],
    ['`2NaNO₃ → 2NaNO₂ + O₂`: sodium and potassium nitrates give a **nitrite** and **oxygen** only. Most other nitrates give a metal oxide, brown NO₂ and O₂.', '`2NaNO₃ → 2NaNO₂ + O₂`: nitrat natrium dan kalium hanya menghasilkan **nitrit** dan **oksigen**. Kebanyakan nitrat lain menghasilkan oksida logam, NO₂ perang dan O₂.']),

  q('b6_162', '6.10', 'advance', ['6.10 Effect of Heat on Nitrates', '6.10 Tindakan Haba ke atas Nitrat'],
    ['**Diagram 1** shows blue solid Q being heated. A brown gas is given off and a **black** solid remains. What is Q?', '**Rajah 1** menunjukkan pepejal biru Q dipanaskan. Gas perang terbebas dan pepejal **hitam** tertinggal. Apakah Q?'],
    [['Copper(II) nitrate', 'Kuprum(II) nitrat'], ['Copper(II) carbonate', 'Kuprum(II) karbonat'], ['Zinc nitrate', 'Zink nitrat'], ['Potassium nitrate', 'Kalium nitrat']],
    [['Brown gas means a nitrate.', 'Gas perang bermaksud nitrat.'], ['Black residue is copper(II) oxide.', 'Baki hitam ialah kuprum(II) oksida.']],
    ['`2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂`: a **blue** solid gives brown **NO₂** and leaves **black CuO**. Copper(II) carbonate is green and gives CO₂; zinc nitrate leaves a yellow/white residue; KNO₃ gives no brown gas.', '`2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂`: pepejal **biru** membebaskan **NO₂** perang dan meninggalkan **CuO hitam**. Kuprum(II) karbonat berwarna hijau dan membebaskan CO₂; zink nitrat meninggalkan baki kuning/putih; KNO₃ tidak membebaskan gas perang.'],
    { figure: { kind: 'heat', receiver: 'splinter', solid: '#3B7DD8', solidLabel: L('Blue solid Q', 'Pepejal biru Q'), gas: '#A0522D', gasLabel: L('Brown gas', 'Gas perang') } }),

  q('b6_163', '6.10', 'advance', ['6.10 Effect of Heat on Carbonates', '6.10 Tindakan Haba ke atas Karbonat'],
    ['**Diagram 1** shows white solid R being heated. The limewater turns chalky, and the residue is **brown when hot** and **yellow when cold**. What is R?', '**Rajah 1** menunjukkan pepejal putih R dipanaskan. Air kapur menjadi keruh, dan baki berwarna **perang ketika panas** dan **kuning ketika sejuk**. Apakah R?'],
    [['Lead(II) carbonate', 'Plumbum(II) karbonat'], ['Zinc carbonate', 'Zink karbonat'], ['Calcium carbonate', 'Kalsium karbonat'], ['Copper(II) carbonate', 'Kuprum(II) karbonat']],
    [['Chalky limewater means CO₂, so R is a carbonate.', 'Air kapur keruh bermaksud CO₂, jadi R ialah karbonat.'], ['Which oxide is brown hot and yellow cold?', 'Oksida manakah perang ketika panas dan kuning ketika sejuk?']],
    ['`PbCO₃ → PbO + CO₂`. **Lead(II) oxide** is **brown when hot, yellow when cold**. ZnO is yellow hot and white cold, CaO stays white, and CuCO₃ is green with a black residue.', '`PbCO₃ → PbO + CO₂`. **Plumbum(II) oksida** berwarna **perang ketika panas, kuning ketika sejuk**. ZnO kuning ketika panas dan putih ketika sejuk, CaO kekal putih, dan CuCO₃ hijau dengan baki hitam.'],
    { figure: { kind: 'heat', receiver: 'limewater', solid: '#FFFFFF', solidLabel: L('White solid R', 'Pepejal putih R'), limewater: '#E4EFF2' } }),

  q('b6_164', '6.10', 'refresh', ['6.10 Effect of Heat on Carbonates', '6.10 Tindakan Haba ke atas Karbonat'],
    ['What is the equation for heating **calcium carbonate**?', 'Apakah persamaan bagi pemanasan **kalsium karbonat**?'],
    ['`CaCO₃ → CaO + CO₂`', '`CaCO₃ → Ca + CO₂ + O₂`', '`CaCO₃ → CaO + CO`', '`CaCO₃ → Ca + C + O₃`'],
    [['A carbonate gives a metal oxide and one gas.', 'Karbonat menghasilkan oksida logam dan satu gas.'], ['The gas turns limewater chalky.', 'Gas itu mengeruhkan air kapur.']],
    ['Calcium carbonate decomposes into **calcium oxide** (quicklime) and **carbon dioxide**: `CaCO₃ → CaO + CO₂`. The other equations give the wrong products.', 'Kalsium karbonat terurai kepada **kalsium oksida** (kapur tohor) dan **karbon dioksida**: `CaCO₃ → CaO + CO₂`. Persamaan lain memberi hasil yang salah.']),

  q('b6_165', '6.10', 'advance', ['6.10 Ammonium Salts', '6.10 Garam Ammonium'],
    ['When **ammonium chloride** is heated, a white solid seems to disappear and then reappears near the cooler mouth of the test tube. Why?', 'Apabila **ammonium klorida** dipanaskan, pepejal putih seolah-olah hilang dan kemudian muncul semula berhampiran mulut tabung uji yang lebih sejuk. Mengapa?'],
    [['It decomposes into ammonia and hydrogen chloride, which recombine on cooling', 'Ia terurai kepada ammonia dan hidrogen klorida, yang bergabung semula apabila sejuk'], ['It melts and then freezes', 'Ia melebur dan kemudian membeku'], ['It turns into chlorine gas', 'Ia bertukar menjadi gas klorin'], ['It reacts with oxygen in the air', 'Ia bertindak balas dengan oksigen di udara']],
    [['Two gases form.', 'Dua gas terbentuk.'], ['The reaction is reversible.', 'Tindak balas itu berbalik.']],
    ['`NH₄Cl ⇌ NH₃ + HCl`. On heating it breaks into **ammonia** and **hydrogen chloride** gases, which **recombine** into white NH₄Cl where the tube is cooler. No chlorine forms and it does not just melt.', '`NH₄Cl ⇌ NH₃ + HCl`. Apabila dipanaskan ia terurai kepada gas **ammonia** dan **hidrogen klorida**, yang **bergabung semula** menjadi NH₄Cl putih di bahagian tabung yang lebih sejuk. Tiada klorin terbentuk dan ia bukan sekadar melebur.']),

  q('b6_166', '6.10', 'advance', ['6.10 Volume of Gas', '6.10 Isi Padu Gas'],
    ['**10.0 g** of calcium carbonate is heated until it fully decomposes. What volume of carbon dioxide is given off at room conditions? [RFM CaCO₃ = 100; molar volume = 24 dm³ mol⁻¹]', '**10.0 g** kalsium karbonat dipanaskan sehingga terurai sepenuhnya. Berapakah isi padu karbon dioksida yang terbebas pada keadaan bilik? [JFR CaCO₃ = 100; isi padu molar = 24 dm³ mol⁻¹]'],
    ['2.4 dm³', '0.24 dm³', '24 dm³', '4.8 dm³'],
    [['Moles of CaCO₃ = mass ÷ RFM.', 'Bilangan mol CaCO₃ = jisim ÷ JFR.'], ['1 mol CaCO₃ gives 1 mol CO₂.', '1 mol CaCO₃ menghasilkan 1 mol CO₂.']],
    ['Moles of CaCO₃ = 10.0 ÷ 100 = 0.10 mol, which gives **0.10 mol CO₂**. Volume = 0.10 × 24 = **2.4 dm³**.', 'Bilangan mol CaCO₃ = 10.0 ÷ 100 = 0.10 mol, yang menghasilkan **0.10 mol CO₂**. Isi padu = 0.10 × 24 = **2.4 dm³**.'],
    {
      math: [{ expr: L('volume = moles × 24 dm³ mol⁻¹', 'isi padu = bilangan mol × 24 dm³ mol⁻¹') }],
      work: [
        { label: L('Moles of CaCO₃', 'Bilangan mol CaCO₃'), expr: '10.0 ÷ 100 = 0.10 mol' },
        { label: L('CaCO₃ → CaO + CO₂ (1 : 1)', 'CaCO₃ → CaO + CO₂ (1 : 1)'), expr: '0.10 mol CO₂' },
        { label: L('Volume of CO₂', 'Isi padu CO₂'), expr: '0.10 × 24 = 2.4 dm³' },
      ],
    }),

  q('b6_167', '6.10', 'advance', ['6.10 Identifying Salts by Heating', '6.10 Mengenal Pasti Garam melalui Pemanasan'],
    ['**Table 1** shows observations when four salts are heated. Which salt is **zinc nitrate**?', '**Jadual 1** menunjukkan pemerhatian apabila empat garam dipanaskan. Garam manakah ialah **zink nitrat**?'],
    ['Z', 'W', 'X', 'Y'],
    [['A nitrate gives brown gas.', 'Nitrat membebaskan gas perang.'], ['Zinc oxide is yellow when hot and white when cold.', 'Zink oksida kuning ketika panas dan putih ketika sejuk.']],
    ['**Z** gives brown NO₂ and a residue that is **yellow hot, white cold** (ZnO), so it is zinc nitrate. W is ZnCO₃ (no brown gas, limewater chalky), X is Cu(NO₃)₂ (black residue) and Y is KNO₃ (oxygen only).', '**Z** membebaskan NO₂ perang dan baki yang **kuning ketika panas, putih ketika sejuk** (ZnO), jadi ia zink nitrat. W ialah ZnCO₃ (tiada gas perang, air kapur keruh), X ialah Cu(NO₃)₂ (baki hitam) dan Y ialah KNO₃ (oksigen sahaja).'],
    { figure: tbl([['Salt', 'Garam'], ['Gas given off', 'Gas terbebas'], ['Residue', 'Baki']], [
      ['W', ['Turns limewater chalky', 'Mengeruhkan air kapur'], ['Yellow hot, white cold', 'Kuning ketika panas, putih ketika sejuk']],
      ['X', ['Brown gas', 'Gas perang'], ['Black', 'Hitam']],
      ['Y', ['Relights a glowing splinter only', 'Hanya menyalakan kayu uji berbara'], ['White', 'Putih']],
      ['Z', ['Brown gas', 'Gas perang'], ['Yellow hot, white cold', 'Kuning ketika panas, putih ketika sejuk']],
    ]) }),

  /* ======================= 6.11 Qualitative analysis ======================= */
  q('b6_168', '6.11', 'refresh', ['6.11 Colour of Ions', '6.11 Warna Ion'],
    ['A salt solution is **pale green**. Which cation is most likely present?', 'Suatu larutan garam berwarna **hijau pucat**. Kation manakah paling mungkin hadir?'],
    ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Zn²⁺'],
    [['Iron has two common ions with different colours.', 'Besi mempunyai dua ion biasa dengan warna berbeza.'], ['Fe³⁺ solutions are yellow-brown.', 'Larutan Fe³⁺ berwarna kuning keperangan.']],
    ['**Fe²⁺** solutions are **pale green**. Fe³⁺ is yellow-brown, Cu²⁺ is blue and Zn²⁺ is colourless.', 'Larutan **Fe²⁺** berwarna **hijau pucat**. Fe³⁺ kuning keperangan, Cu²⁺ biru dan Zn²⁺ tidak berwarna.']),

  q('b6_169', '6.11', 'refresh', ['6.11 Test for Carbonate Ion', '6.11 Ujian Ion Karbonat'],
    ['How is the **carbonate ion, CO₃²⁻**, confirmed?', 'Bagaimanakah **ion karbonat, CO₃²⁻**, disahkan?'],
    [['Add dilute acid; the gas given off turns limewater chalky', 'Tambah asid cair; gas yang terbebas mengeruhkan air kapur'], ['Add silver nitrate; a white precipitate forms', 'Tambah argentum nitrat; mendakan putih terbentuk'], ['Add iron(II) sulphate and concentrated sulphuric acid; a brown ring forms', 'Tambah ferum(II) sulfat dan asid sulfurik pekat; cincin perang terbentuk'], ['Add barium chloride; a white precipitate forms', 'Tambah barium klorida; mendakan putih terbentuk']],
    [['Carbonates fizz with acids.', 'Karbonat berbuih dengan asid.'], ['The gas is CO₂.', 'Gas itu ialah CO₂.']],
    ['A carbonate **fizzes with dilute acid**, giving **CO₂**, which turns **limewater chalky**. AgNO₃ tests for Cl⁻, the brown ring for NO₃⁻ and BaCl₂ for SO₄²⁻.', 'Karbonat **berbuih dengan asid cair**, membebaskan **CO₂**, yang **mengeruhkan air kapur**. AgNO₃ menguji Cl⁻, cincin perang menguji NO₃⁻ dan BaCl₂ menguji SO₄²⁻.']),

  q('b6_170', '6.11', 'advance', ['6.11 Test for Chloride Ion', '6.11 Ujian Ion Klorida'],
    ['To confirm the **chloride ion**, dilute nitric acid is added first, then silver nitrate solution. What is observed if Cl⁻ is present?', 'Untuk mengesahkan **ion klorida**, asid nitrik cair ditambah dahulu, kemudian larutan argentum nitrat. Apakah pemerhatian jika Cl⁻ hadir?'],
    [['A white precipitate forms', 'Mendakan putih terbentuk'], ['A yellow precipitate forms', 'Mendakan kuning terbentuk'], ['A brown ring forms', 'Cincin perang terbentuk'], ['A blood-red solution forms', 'Larutan merah darah terbentuk']],
    [['The precipitate is silver chloride.', 'Mendakan itu ialah argentum klorida.'], ['Nitric acid removes carbonate ions first.', 'Asid nitrik menyingkirkan ion karbonat dahulu.']],
    ['`Ag⁺ + Cl⁻ → AgCl`, a **white precipitate**. Nitric acid is added first so carbonate ions do not give a false result. A yellow precipitate would be an iodide; the brown ring tests nitrate.', '`Ag⁺ + Cl⁻ → AgCl`, iaitu **mendakan putih**. Asid nitrik ditambah dahulu supaya ion karbonat tidak memberi keputusan palsu. Mendakan kuning ialah iodida; cincin perang menguji nitrat.']),

  q('b6_171', '6.11', 'advance', ['6.11 Test for Sulphate Ion', '6.11 Ujian Ion Sulfat'],
    ['**Diagram 1** shows a test on solution S. Dilute hydrochloric acid and then barium chloride solution are added, and a white precipitate forms. Which anion is in S?', '**Rajah 1** menunjukkan ujian ke atas larutan S. Asid hidroklorik cair dan kemudian larutan barium klorida ditambah, dan mendakan putih terbentuk. Anion manakah hadir dalam S?'],
    ['SO₄²⁻', 'Cl⁻', 'NO₃⁻', 'CO₃²⁻'],
    [['The precipitate is barium sulphate.', 'Mendakan itu ialah barium sulfat.'], ['The acid removes carbonate ions first.', 'Asid menyingkirkan ion karbonat dahulu.']],
    ['`Ba²⁺ + SO₄²⁻ → BaSO₄`, a **white precipitate**, confirms **sulphate**. The acid is added first so carbonates do not also give a white BaCO₃ precipitate.', '`Ba²⁺ + SO₄²⁻ → BaSO₄`, **mendakan putih**, mengesahkan **sulfat**. Asid ditambah dahulu supaya karbonat tidak turut memberi mendakan putih BaCO₃.'],
    { figure: { kind: 'tubes', items: [{ top: [L('HCl(aq), then', 'HCl(ak), kemudian'), L('BaCl₂(aq)', 'BaCl₂(ak)')], caption: [L('Solution S:', 'Larutan S:'), L('white precipitate', 'mendakan putih')], liquid: '#F4F6F5', ppt: '#FFFFFF' }] } }),

  q('b6_172', '6.11', 'advance', ['6.11 Cations with NaOH', '6.11 Kation dengan NaOH'],
    ['Sodium hydroxide solution is added slowly until **in excess**. Which cation gives a white precipitate that does **not** dissolve in excess?', 'Larutan natrium hidroksida ditambah perlahan-lahan hingga **berlebihan**. Kation manakah memberi mendakan putih yang **tidak** larut dalam larutan berlebihan?'],
    ['Mg²⁺', 'Zn²⁺', 'Al³⁺', 'Pb²⁺'],
    [['Three of these hydroxides are amphoteric.', 'Tiga daripada hidroksida ini bersifat amfoterik.'], ['Amphoteric hydroxides dissolve in excess alkali.', 'Hidroksida amfoterik larut dalam alkali berlebihan.']],
    ['**Mg(OH)₂** is a white precipitate that is **insoluble in excess** NaOH (as is Ca(OH)₂). Zn(OH)₂, Al(OH)₃ and Pb(OH)₂ are amphoteric and dissolve in excess NaOH.', '**Mg(OH)₂** ialah mendakan putih yang **tidak larut dalam NaOH berlebihan** (begitu juga Ca(OH)₂). Zn(OH)₂, Al(OH)₃ dan Pb(OH)₂ bersifat amfoterik dan larut dalam NaOH berlebihan.']),

  q('b6_173', '6.11', 'advance', ['6.11 Cations with NH₃', '6.11 Kation dengan NH₃'],
    ['Solutions of Zn²⁺, Al³⁺ and Pb²⁺ all give white precipitates that dissolve in excess NaOH. Which reagent picks out **Zn²⁺**?', 'Larutan Zn²⁺, Al³⁺ dan Pb²⁺ semuanya memberi mendakan putih yang larut dalam NaOH berlebihan. Reagen manakah dapat mengenal pasti **Zn²⁺**?'],
    [['Excess ammonia solution: only Zn(OH)₂ dissolves', 'Larutan ammonia berlebihan: hanya Zn(OH)₂ larut'], ['Excess NaOH solution', 'Larutan NaOH berlebihan'], ['Distilled water', 'Air suling'], ['Potassium thiocyanate solution', 'Larutan kalium tiosianat']],
    [['NaOH cannot separate them.', 'NaOH tidak dapat membezakannya.'], ['Zinc hydroxide forms a soluble complex with ammonia.', 'Zink hidroksida membentuk kompleks larut dengan ammonia.']],
    ['With **excess NH₃**, the white Zn(OH)₂ precipitate **dissolves**, but Al(OH)₃ and Pb(OH)₂ do not. KSCN is the test for Fe³⁺.', 'Dengan **NH₃ berlebihan**, mendakan putih Zn(OH)₂ **larut**, tetapi Al(OH)₃ dan Pb(OH)₂ tidak. KSCN ialah ujian untuk Fe³⁺.']),

  q('b6_174', '6.11', 'refresh', ['6.11 Confirming Pb²⁺', '6.11 Mengesahkan Pb²⁺'],
    ['Which reagent **confirms Pb²⁺** ions?', 'Reagen manakah **mengesahkan ion Pb²⁺**?'],
    [['Potassium iodide: yellow precipitate', 'Kalium iodida: mendakan kuning'], ['Potassium thiocyanate: blood-red solution', 'Kalium tiosianat: larutan merah darah'], ['Nessler reagent: brown precipitate', 'Reagen Nessler: mendakan perang'], ['Ammonia solution: dark blue solution', 'Larutan ammonia: larutan biru tua']],
    [['Lead(II) iodide is yellow.', 'Plumbum(II) iodida berwarna kuning.'], ['The other tests are for Fe³⁺, NH₄⁺ and Cu²⁺.', 'Ujian lain untuk Fe³⁺, NH₄⁺ dan Cu²⁺.']],
    ['`Pb²⁺ + 2I⁻ → PbI₂`, a **yellow precipitate**, confirms lead(II). KSCN confirms Fe³⁺, Nessler reagent confirms NH₄⁺ and excess ammonia gives a dark blue solution with Cu²⁺.', '`Pb²⁺ + 2I⁻ → PbI₂`, **mendakan kuning**, mengesahkan plumbum(II). KSCN mengesahkan Fe³⁺, reagen Nessler mengesahkan NH₄⁺ dan ammonia berlebihan memberi larutan biru tua dengan Cu²⁺.']),

  q('b6_175', '6.11', 'refresh', ['6.11 Confirming Fe³⁺', '6.11 Mengesahkan Fe³⁺'],
    ['Potassium thiocyanate solution is added to a solution. A **blood-red** colour forms. Which ion is present?', 'Larutan kalium tiosianat ditambah kepada suatu larutan. Warna **merah darah** terbentuk. Ion manakah hadir?'],
    ['Fe³⁺', 'Fe²⁺', 'Cu²⁺', 'NH₄⁺'],
    [['This test is specific for one iron ion.', 'Ujian ini khusus untuk satu ion besi.'], ['Fe²⁺ gives only a faint colour with KSCN.', 'Fe²⁺ hanya memberi warna pudar dengan KSCN.']],
    ['A **blood-red** colour with **KSCN** confirms **Fe³⁺**. Fe²⁺ is confirmed with potassium hexacyanoferrate(III), which gives a dark blue precipitate.', 'Warna **merah darah** dengan **KSCN** mengesahkan **Fe³⁺**. Fe²⁺ disahkan dengan kalium heksasianoferat(III), yang memberi mendakan biru tua.']),

  q('b6_176', '6.11', 'refresh', ['6.11 Confirming Fe²⁺', '6.11 Mengesahkan Fe²⁺'],
    ['Which result **confirms Fe²⁺** ions?', 'Keputusan manakah **mengesahkan ion Fe²⁺**?'],
    [['Dark blue precipitate with potassium hexacyanoferrate(III)', 'Mendakan biru tua dengan kalium heksasianoferat(III)'], ['Blood-red solution with potassium thiocyanate', 'Larutan merah darah dengan kalium tiosianat'], ['Brown precipitate with NaOH', 'Mendakan perang dengan NaOH'], ['Yellow precipitate with potassium iodide', 'Mendakan kuning dengan kalium iodida']],
    [['Each iron ion has its own confirmatory test.', 'Setiap ion besi mempunyai ujian pengesahannya sendiri.'], ['Brown precipitate with NaOH is Fe(OH)₃.', 'Mendakan perang dengan NaOH ialah Fe(OH)₃.']],
    ['**K₃Fe(CN)₆** (potassium hexacyanoferrate(III)) gives a **dark blue precipitate** with Fe²⁺. Blood-red with KSCN and a brown precipitate with NaOH point to Fe³⁺; a yellow precipitate with KI is Pb²⁺.', '**K₃Fe(CN)₆** (kalium heksasianoferat(III)) memberi **mendakan biru tua** dengan Fe²⁺. Merah darah dengan KSCN dan mendakan perang dengan NaOH menunjukkan Fe³⁺; mendakan kuning dengan KI ialah Pb²⁺.']),

  q('b6_177', '6.11', 'refresh', ['6.11 Confirming NH₄⁺', '6.11 Mengesahkan NH₄⁺'],
    ['A few drops of **Nessler reagent** are added to a solution and a **brown precipitate** forms. Which ion is present?', 'Beberapa titis **reagen Nessler** ditambah kepada suatu larutan dan **mendakan perang** terbentuk. Ion manakah hadir?'],
    ['NH₄⁺', 'Fe³⁺', 'Pb²⁺', 'Mg²⁺'],
    [['Nessler reagent is used for one ion only.', 'Reagen Nessler digunakan untuk satu ion sahaja.'], ['Warming this ion with NaOH gives ammonia gas.', 'Memanaskan ion ini dengan NaOH membebaskan gas ammonia.']],
    ['Nessler reagent gives a **brown precipitate** with **ammonium ions, NH₄⁺**. NH₄⁺ also gives ammonia gas (moist red litmus turns blue) when warmed with NaOH.', 'Reagen Nessler memberi **mendakan perang** dengan **ion ammonium, NH₄⁺**. NH₄⁺ juga membebaskan gas ammonia (litmus merah lembap menjadi biru) apabila dipanaskan dengan NaOH.']),

  q('b6_178', '6.11', 'advance', ['6.11 Cations with NaOH', '6.11 Kation dengan NaOH'],
    ['**Diagram 1** shows sodium hydroxide solution added until in excess to solution T. A **green precipitate** forms and does not dissolve. Which cation is in T?', '**Rajah 1** menunjukkan larutan natrium hidroksida ditambah hingga berlebihan kepada larutan T. **Mendakan hijau** terbentuk dan tidak larut. Kation manakah hadir dalam T?'],
    ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Zn²⁺'],
    [['Fe(OH)₂ is green; Fe(OH)₃ is brown.', 'Fe(OH)₂ hijau; Fe(OH)₃ perang.'], ['Cu(OH)₂ is blue.', 'Cu(OH)₂ biru.']],
    ['A **green** precipitate of **Fe(OH)₂**, insoluble in excess, shows **Fe²⁺**. Fe³⁺ gives a brown precipitate, Cu²⁺ a blue one, and Zn²⁺ a white one that dissolves in excess.', 'Mendakan **hijau Fe(OH)₂**, tidak larut dalam berlebihan, menunjukkan **Fe²⁺**. Fe³⁺ memberi mendakan perang, Cu²⁺ mendakan biru, dan Zn²⁺ mendakan putih yang larut dalam berlebihan.'],
    { figure: { kind: 'tubes', items: [{ top: [L('NaOH(aq)', 'NaOH(ak)'), L('until excess', 'hingga berlebihan')], caption: [L('Solution T:', 'Larutan T:'), L('green precipitate', 'mendakan hijau')], liquid: '#E3F0E3', ppt: '#3E8E5A' }] } }),

  q('b6_179', '6.11', 'advance', ['6.11 Identifying a Salt', '6.11 Mengenal Pasti Garam'],
    ['**Table 1** shows tests on a solution of salt X. What is X?', '**Jadual 1** menunjukkan ujian ke atas larutan garam X. Apakah X?'],
    [['Zinc sulphate', 'Zink sulfat'], ['Zinc chloride', 'Zink klorida'], ['Aluminium sulphate', 'Aluminium sulfat'], ['Magnesium sulphate', 'Magnesium sulfat']],
    [['Which cation dissolves in excess of both NaOH and NH₃?', 'Kation manakah larut dalam kedua-dua NaOH dan NH₃ berlebihan?'], ['Which anion gives a white precipitate with BaCl₂?', 'Anion manakah memberi mendakan putih dengan BaCl₂?']],
    ['A white precipitate soluble in excess of **both NaOH and NH₃** means **Zn²⁺**; a white precipitate with **HCl then BaCl₂** means **SO₄²⁻**. So X is **zinc sulphate**. Al³⁺ is insoluble in excess NH₃, Mg²⁺ is insoluble in excess NaOH, and a chloride gives no precipitate with BaCl₂.', 'Mendakan putih yang larut dalam **kedua-dua NaOH dan NH₃** berlebihan bermaksud **Zn²⁺**; mendakan putih dengan **HCl kemudian BaCl₂** bermaksud **SO₄²⁻**. Jadi X ialah **zink sulfat**. Al³⁺ tidak larut dalam NH₃ berlebihan, Mg²⁺ tidak larut dalam NaOH berlebihan, dan klorida tidak memberi mendakan dengan BaCl₂.'],
    { figure: tbl([['Test', 'Ujian'], ['Observation', 'Pemerhatian']], [
      [['NaOH(aq) until excess', 'NaOH(ak) hingga berlebihan'], ['White precipitate, dissolves in excess', 'Mendakan putih, larut dalam berlebihan']],
      [['NH₃(aq) until excess', 'NH₃(ak) hingga berlebihan'], ['White precipitate, dissolves in excess', 'Mendakan putih, larut dalam berlebihan']],
      [['HCl(aq), then BaCl₂(aq)', 'HCl(ak), kemudian BaCl₂(ak)'], ['White precipitate', 'Mendakan putih']],
    ]) }),
])

import { L } from './dsl.js'
import { q, ONSUM, MC, TAB } from './bab9q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 1 — SUBTOPIC PRACTICE (part C)
   1.5 Extraction of Metal from Its Ore: b9_75 – b9_89
   1.6 Rusting: b9_90 – b9_104
   ================================================================ */

const BLUE_SPOT = '#2C5DB8'
const PINK_SPOT = '#E77FB0'
const AGAR = '#F4F0DC'

export const BAB9_PRACTICE_C = Object.fromEntries([
  /* ===================== 1.5 Extraction of Metal from Its Ore ===================== */
  q('b9_75', '1.5', 'refresh', ['1.5 Metals Found Free', '1.5 Logam yang Wujud Bebas'],
    ['Why are **gold and silver** found in the Earth\'s crust as elements instead of compounds?', 'Mengapakah **emas dan argentum** ditemui dalam kerak Bumi sebagai unsur dan bukan sebatian?'],
    [
      ['They are very unreactive', 'Kedua-duanya sangat tidak reaktif'],
      ['They are very reactive', 'Kedua-duanya sangat reaktif'],
      ['They have low melting points', 'Kedua-duanya mempunyai takat lebur rendah'],
      ['They are extracted by electrolysis', 'Kedua-duanya diekstrak secara elektrolisis'],
    ],
    [
      ['Where are gold and silver in the reactivity series?', 'Di manakah kedudukan emas dan argentum dalam siri kereaktifan?'],
      ['An unreactive metal does not combine with oxygen or sulphur easily.', 'Logam yang tidak reaktif tidak mudah bergabung dengan oksigen atau sulfur.'],
    ],
    ['Gold and silver are at the **bottom of the reactivity series**. They are so **unreactive** that they do not combine with other elements, so they occur naturally as the free metals.', 'Emas dan argentum berada di **bahagian bawah siri kereaktifan**. Kedua-duanya sangat **tidak reaktif** sehingga tidak bergabung dengan unsur lain, jadi wujud secara semula jadi sebagai logam bebas.']),

  q('b9_76', '1.5', 'refresh', ['1.5 Extracting Very Reactive Metals', '1.5 Mengekstrak Logam Sangat Reaktif'],
    ['Which method is used to extract **sodium**?', 'Kaedah manakah digunakan untuk mengekstrak **natrium**?'],
    [
      ['Electrolysis of the molten compound', 'Elektrolisis sebatian leburan'],
      ['Heating the oxide with carbon', 'Memanaskan oksidanya dengan karbon'],
      ['Electrolysis of the aqueous solution', 'Elektrolisis larutan akueus'],
      ['Heating the ore directly in air', 'Memanaskan bijih secara langsung dalam udara'],
    ],
    [
      ['Sodium is more reactive than carbon.', 'Natrium lebih reaktif daripada karbon.'],
      ['In aqueous solution, which cation would be discharged instead of Na⁺?', 'Dalam larutan akueus, kation manakah akan dinyahcas menggantikan Na⁺?'],
    ],
    ['Sodium is **more reactive than carbon**, so carbon cannot reduce its compounds: it is extracted by **electrolysis of the molten compound**. In aqueous solution, H⁺ would be discharged at the cathode instead, giving hydrogen, not sodium.', 'Natrium **lebih reaktif daripada karbon**, jadi karbon tidak dapat menurunkan sebatiannya: ia diekstrak melalui **elektrolisis sebatian leburan**. Dalam larutan akueus, H⁺ akan dinyahcas di katod, menghasilkan hidrogen, bukan natrium.']),

  q('b9_77', '1.5', 'refresh', ['1.5 Role of Cryolite', '1.5 Peranan Kriolit'],
    ['In the extraction of aluminium, aluminium oxide is dissolved in molten **cryolite, Na₃AlF₆**. Why?', 'Dalam pengekstrakan aluminium, aluminium oksida dilarutkan dalam **kriolit lebur, Na₃AlF₆**. Mengapa?'],
    [
      ['To lower the melting point of aluminium oxide', 'Untuk menurunkan takat lebur aluminium oksida'],
      ['To act as a reducing agent', 'Untuk bertindak sebagai agen penurunan'],
      ['To supply oxygen to the anode', 'Untuk membekalkan oksigen kepada anod'],
      ['To protect the steel lining from corrosion', 'Untuk melindungi lapisan keluli daripada kakisan'],
    ],
    [
      ['Aluminium oxide melts at about 2000 °C.', 'Aluminium oksida melebur pada kira-kira 2000 °C.'],
      ['Heating to that temperature costs a lot of energy.', 'Pemanasan ke suhu itu menelan banyak tenaga.'],
    ],
    ['Al₂O₃ has a very high melting point (about **2000 °C**). Dissolving it in molten cryolite **lowers the operating temperature**, saving energy and cost, while still giving free-moving Al³⁺ and O²⁻ ions.', 'Al₂O₃ mempunyai takat lebur yang sangat tinggi (kira-kira **2000 °C**). Melarutkannya dalam kriolit lebur **menurunkan suhu operasi**, menjimatkan tenaga dan kos, dan masih membekalkan ion Al³⁺ dan O²⁻ yang bebas bergerak.']),

  q('b9_78', '1.5', 'advance', ['1.5 Electrolysis of Alumina', '1.5 Elektrolisis Alumina'],
    ['Aluminium oxide dissolved in molten cryolite is electrolysed using carbon electrodes. What is the half-equation at the **cathode**?', 'Aluminium oksida yang dilarutkan dalam kriolit lebur dielektrolisiskan menggunakan elektrod karbon. Apakah persamaan setengah di **katod**?'],
    ['Al³⁺ + 3e⁻ → Al', '2O²⁻ → O₂ + 4e⁻', 'Al → Al³⁺ + 3e⁻', 'O₂ + 4e⁻ → 2O²⁻'],
    [
      ['Cations move to the cathode and gain electrons.', 'Kation bergerak ke katod dan menerima elektron.'],
      ['Aluminium ions have a 3+ charge.', 'Ion aluminium bercas 3+.'],
    ],
    ['At the cathode, Al³⁺ ions are **reduced**: **Al³⁺ + 3e⁻ → Al**, and molten aluminium collects at the bottom. At the carbon anode, 2O²⁻ → O₂ + 4e⁻. The hot oxygen then burns the carbon anodes to CO₂, so the anodes must be replaced regularly.', 'Di katod, ion Al³⁺ **diturunkan**: **Al³⁺ + 3e⁻ → Al**, dan leburan aluminium terkumpul di bahagian bawah. Di anod karbon, 2O²⁻ → O₂ + 4e⁻. Oksigen panas kemudian membakar anod karbon menjadi CO₂, jadi anod mesti diganti dari semasa ke semasa.']),

  q('b9_79', '1.5', 'refresh', ['1.5 Replacing the Anodes', '1.5 Menggantikan Anod'],
    ['Why must the **carbon anodes** in the aluminium extraction cell be replaced from time to time?', 'Mengapakah **anod karbon** dalam sel pengekstrakan aluminium mesti diganti dari semasa ke semasa?'],
    [
      ['Oxygen released at the anode reacts with the carbon to form carbon dioxide', 'Oksigen yang terbebas di anod bertindak balas dengan karbon membentuk karbon dioksida'],
      ['Aluminium is deposited on the anodes', 'Aluminium terenap pada anod'],
      ['Carbon dissolves in the cryolite', 'Karbon melarut dalam kriolit'],
      ['The anodes melt at the cell temperature', 'Anod melebur pada suhu sel'],
    ],
    [
      ['What gas forms at the anode?', 'Gas apakah terbentuk di anod?'],
      ['Hot oxygen plus carbon gives …', 'Oksigen panas ditambah karbon menghasilkan …'],
    ],
    ['Oxygen is produced at the anode (2O²⁻ → O₂ + 4e⁻). At the high temperature, it **burns the carbon anodes**: C + O₂ → CO₂, so they wear away. This also releases CO₂, a greenhouse gas. Aluminium forms at the cathode, not the anode.', 'Oksigen terhasil di anod (2O²⁻ → O₂ + 4e⁻). Pada suhu tinggi, oksigen **membakar anod karbon**: C + O₂ → CO₂, jadi anod semakin haus. Ini juga membebaskan CO₂, gas rumah hijau. Aluminium terbentuk di katod, bukan anod.']),

  q('b9_80', '1.5', 'refresh', ['1.5 Limestone in the Blast Furnace', '1.5 Batu Kapur dalam Relau Bagas'],
    ['**Diagram 1** shows a blast furnace. What is the function of the **limestone**?', '**Rajah 1** menunjukkan relau bagas. Apakah fungsi **batu kapur**?'],
    [
      ['To remove impurities such as silicon dioxide as slag', 'Untuk menyingkirkan bendasing seperti silikon dioksida sebagai sanga'],
      ['To reduce iron(III) oxide to iron', 'Untuk menurunkan ferum(III) oksida kepada besi'],
      ['To supply heat by burning', 'Untuk membekalkan haba melalui pembakaran'],
      ['To produce carbon monoxide', 'Untuk menghasilkan karbon monoksida'],
    ],
    [
      ['Limestone decomposes into calcium oxide in the heat.', 'Batu kapur terurai kepada kalsium oksida oleh haba.'],
      ['CaO is basic; sand (SiO₂) is acidic.', 'CaO bersifat bes; pasir (SiO₂) bersifat asid.'],
    ],
    ['CaCO₃ → CaO + CO₂, then **CaO + SiO₂ → CaSiO₃**: calcium oxide removes the sand impurity as **slag**, which floats on the molten iron and is tapped off. Coke supplies the heat and the carbon monoxide that reduces the ore.', 'CaCO₃ → CaO + CO₂, kemudian **CaO + SiO₂ → CaSiO₃**: kalsium oksida menyingkirkan bendasing pasir sebagai **sanga**, yang terapung di atas leburan besi dan dialirkan keluar. Arang kok membekalkan haba dan karbon monoksida yang menurunkan bijih.'],
    { figure: { kind: 'furnace' } }),

  q('b9_81', '1.5', 'advance', ['1.5 Agents in the Blast Furnace', '1.5 Agen dalam Relau Bagas'],
    ['In Zone 3 of the blast furnace: `Fe₂O₃ + 3CO → 2Fe + 3CO₂`. What is the **oxidising agent**?', 'Di Zon 3 relau bagas: `Fe₂O₃ + 3CO → 2Fe + 3CO₂`. Apakah **agen pengoksidaan**?'],
    ['Fe₂O₃', 'CO', 'Fe', 'CO₂'],
    [
      ['The oxidising agent loses oxygen (it is reduced).', 'Agen pengoksidaan kehilangan oksigen (diturunkan).'],
      ['Fe goes from +3 to 0.', 'Fe berubah daripada +3 kepada 0.'],
    ],
    ['Iron(III) oxide **loses oxygen** and Fe goes from +3 to 0, so Fe₂O₃ is **reduced** and is the **oxidising agent**. Carbon monoxide gains oxygen (C goes from +2 to +4), so CO is the reducing agent.', 'Ferum(III) oksida **kehilangan oksigen** dan Fe berubah daripada +3 kepada 0, jadi Fe₂O₃ **diturunkan** dan ialah **agen pengoksidaan**. Karbon monoksida menerima oksigen (C berubah daripada +2 kepada +4), jadi CO ialah agen penurunan.']),

  q('b9_82', '1.5', 'refresh', ['1.5 Slag', '1.5 Sanga'],
    ['Molten slag **floats** on top of the molten iron at the bottom of the blast furnace. Which statement explains this and gives an advantage?', 'Leburan sanga **terapung** di atas leburan besi di dasar relau bagas. Pernyataan manakah yang menerangkan hal ini dan memberikan kelebihannya?'],
    [
      ['Slag is less dense than iron, and it protects the iron from being oxidised', 'Sanga kurang tumpat daripada besi, dan ia melindungi besi daripada dioksidakan'],
      ['Slag is denser than iron, and it removes oxygen from the iron', 'Sanga lebih tumpat daripada besi, dan ia menyingkirkan oksigen daripada besi'],
      ['Slag is a gas, and it carries heat to the top', 'Sanga ialah gas, dan ia membawa haba ke atas'],
      ['Slag reacts with iron, and it makes the iron harder', 'Sanga bertindak balas dengan besi, dan ia menjadikan besi lebih keras'],
    ],
    [
      ['A substance that floats on another is less dense.', 'Bahan yang terapung di atas bahan lain kurang tumpat.'],
      ['The hot air blast contains oxygen.', 'Udara panas yang ditiup mengandungi oksigen.'],
    ],
    ['Slag (CaSiO₃) is **less dense** than molten iron, so it floats and forms a layer that **stops the hot iron from being re-oxidised** by the air blast. The two liquids are tapped off separately.', 'Sanga (CaSiO₃) **kurang tumpat** daripada leburan besi, jadi ia terapung dan membentuk lapisan yang **menghalang besi panas daripada dioksidakan semula** oleh udara panas. Kedua-dua cecair dialirkan keluar secara berasingan.']),

  q('b9_83', '1.5', 'refresh', ['1.5 Iron Ores', '1.5 Bijih Besi'],
    ['What is the formula of **hematite**, the main iron ore used in the blast furnace?', 'Apakah formula **hematit**, bijih besi utama yang digunakan dalam relau bagas?'],
    ['Fe₂O₃', 'Fe₃O₄', 'FeS₂', 'FeCO₃'],
    [
      ['Hematite is iron(III) oxide.', 'Hematit ialah ferum(III) oksida.'],
      ['Fe₃O₄ is magnetite.', 'Fe₃O₄ ialah magnetit.'],
    ],
    ['Hematite is **iron(III) oxide, Fe₂O₃**. Magnetite is Fe₃O₄, iron pyrite is FeS₂ and siderite is FeCO₃.', 'Hematit ialah **ferum(III) oksida, Fe₂O₃**. Magnetit ialah Fe₃O₄, pirit besi ialah FeS₂ dan siderit ialah FeCO₃.']),

  q('b9_84', '1.5', 'advance', ['1.5 Oxidation Number of Iron', '1.5 Nombor Pengoksidaan Ferum'],
    ['During extraction, Fe₂O₃ is reduced to Fe. What is the change in the **oxidation number of iron**?', 'Semasa pengekstrakan, Fe₂O₃ diturunkan kepada Fe. Apakah perubahan **nombor pengoksidaan ferum**?'],
    [['+3 to 0', '+3 kepada 0'], ['+2 to 0', '+2 kepada 0'], ['+6 to 0', '+6 kepada 0'], ['0 to +3', '0 kepada +3']],
    [
      ['In Fe₂O₃: 2x + 3(−2) = 0.', 'Dalam Fe₂O₃: 2x + 3(−2) = 0.'],
      ['An element on its own has oxidation number 0.', 'Unsur bebas mempunyai nombor pengoksidaan 0.'],
    ],
    ['2x − 6 = 0, so Fe = **+3** in Fe₂O₃. Iron metal is an element: **0**. The oxidation number **falls from +3 to 0**, which is reduction. +6 is the total for both Fe atoms, not one.', '2x − 6 = 0, jadi Fe = **+3** dalam Fe₂O₃. Logam besi ialah unsur: **0**. Nombor pengoksidaan **turun daripada +3 kepada 0**, iaitu penurunan. +6 ialah jumlah bagi kedua-dua atom Fe, bukan satu.'],
    {
      math: [{ expr: ONSUM }],
      work: [
        { label: L('Fe in Fe₂O₃', 'Fe dalam Fe₂O₃'), expr: '2x + 3(−2) = 0 → x = +3' },
        { label: L('Fe in iron metal', 'Fe dalam logam besi'), expr: '0' },
      ],
    }),

  q('b9_85', '1.5', 'refresh', ['1.5 Thermite Reaction', '1.5 Tindak Balas Termit'],
    ['The thermite reaction is used to **weld railway tracks**: `Fe₂O₃ + 2Al → Al₂O₃ + 2Fe`. Why does this reaction happen?', 'Tindak balas termit digunakan untuk **mengimpal landasan kereta api**: `Fe₂O₃ + 2Al → Al₂O₃ + 2Fe`. Mengapakah tindak balas ini berlaku?'],
    [
      ['Aluminium is more reactive than iron', 'Aluminium lebih reaktif daripada ferum'],
      ['Iron is more reactive than aluminium', 'Ferum lebih reaktif daripada aluminium'],
      ['Aluminium oxide is reduced by iron', 'Aluminium oksida diturunkan oleh ferum'],
      ['Iron(III) oxide is the reducing agent', 'Ferum(III) oksida ialah agen penurunan'],
    ],
    [
      ['A more reactive metal can remove oxygen from the oxide of a less reactive metal.', 'Logam yang lebih reaktif boleh menyingkirkan oksigen daripada oksida logam yang kurang reaktif.'],
      ['Al is above Fe in the reactivity series.', 'Al berada di atas Fe dalam siri kereaktifan.'],
    ],
    ['Aluminium is **more reactive** than iron, so it takes the oxygen from iron(III) oxide: Al is the reducing agent and Fe₂O₃ is reduced. The reaction is very exothermic, so the iron is produced **molten**, ready to join the rails. Chromium and titanium are also extracted using more reactive metals.', 'Aluminium **lebih reaktif** daripada ferum, jadi ia mengambil oksigen daripada ferum(III) oksida: Al ialah agen penurunan dan Fe₂O₃ diturunkan. Tindak balas ini sangat eksotermik, jadi besi terhasil dalam keadaan **lebur**, sedia untuk menyambung landasan. Kromium dan titanium juga diekstrak menggunakan logam yang lebih reaktif.']),

  q('b9_86', '1.5', 'refresh', ['1.5 Choosing the Method', '1.5 Memilih Kaedah'],
    ['**Table 1** shows part of the reactivity series of metals with carbon. Which metal is extracted by **reduction with carbon**?', '**Jadual 1** menunjukkan sebahagian siri kereaktifan logam bersama karbon. Logam manakah diekstrak melalui **penurunan oleh karbon**?'],
    [['Tin', 'Stanum'], ['Magnesium', 'Magnesium'], ['Potassium', 'Kalium'], ['Gold', 'Emas']],
    [
      ['Carbon can only reduce oxides of metals below it.', 'Karbon hanya boleh menurunkan oksida logam di bawahnya.'],
      ['Gold needs no extraction by reduction at all.', 'Emas tidak perlu diekstrak melalui penurunan.'],
    ],
    ['Tin is **below carbon**, so its ore (cassiterite, SnO₂) is reduced by carbon. Potassium and magnesium are above carbon: they need **electrolysis**. Gold is found as the free element.', 'Stanum berada **di bawah karbon**, jadi bijihnya (kasiterit, SnO₂) diturunkan oleh karbon. Kalium dan magnesium berada di atas karbon: perlu **elektrolisis**. Emas wujud sebagai unsur bebas.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Reactivity series', 'Siri kereaktifan'), L('Extraction method', 'Kaedah pengekstrakan')],
        rows: [
          ['K, Na, Mg, Al', L('Electrolysis of molten compound', 'Elektrolisis sebatian lebur')],
          ['C', '—'],
          ['Zn, Fe, Sn, Pb', '?'],
          ['Cu, Hg', L('Heating the ore in air', 'Memanaskan bijih dalam udara')],
          ['Ag, Au', L('Found as elements', 'Wujud sebagai unsur')],
        ],
      },
    }),

  q('b9_87', '1.5', 'refresh', ['1.5 Recycling Aluminium', '1.5 Mengitar Semula Aluminium'],
    ['Why is **recycling** aluminium encouraged?', 'Mengapakah **kitar semula** aluminium digalakkan?'],
    [
      ['It saves about 95% of the energy needed to extract aluminium from bauxite', 'Ia menjimatkan kira-kira 95% tenaga yang diperlukan untuk mengekstrak aluminium daripada bauksit'],
      ['Recycled aluminium is stronger than new aluminium', 'Aluminium kitar semula lebih kuat daripada aluminium baharu'],
      ['Aluminium corrodes quickly if thrown away', 'Aluminium cepat terkakis jika dibuang'],
      ['Bauxite cannot be mined any more', 'Bauksit tidak boleh dilombong lagi'],
    ],
    [
      ['Extraction by electrolysis uses a huge amount of electricity.', 'Pengekstrakan secara elektrolisis menggunakan sangat banyak elektrik.'],
      ['Mining also leaves behind toxic red mud.', 'Perlombongan juga meninggalkan lumpur merah bertoksik.'],
    ],
    ['Extracting aluminium by electrolysis needs a lot of electrical energy. Recycling saves about **95% of that energy**, and it also cuts CO₂ emissions and the toxic red mud left from purifying bauxite. Aluminium is protected by its oxide layer, so it does not corrode quickly.', 'Mengekstrak aluminium secara elektrolisis memerlukan banyak tenaga elektrik. Kitar semula menjimatkan kira-kira **95% tenaga itu**, dan juga mengurangkan pembebasan CO₂ dan lumpur merah bertoksik daripada penulenan bauksit. Aluminium dilindungi oleh lapisan oksidanya, jadi ia tidak cepat terkakis.']),

  q('b9_88', '1.5', 'advance', ['1.5 Above or Below Carbon?', '1.5 Di Atas atau Di Bawah Karbon?'],
    ['The oxide of metal M **cannot** be reduced by heating with carbon. Which could be M, and how is it extracted?', 'Oksida logam M **tidak dapat** diturunkan dengan pemanasan bersama karbon. Apakah M yang mungkin, dan bagaimanakah ia diekstrak?'],
    [
      ['Aluminium; electrolysis of the molten oxide', 'Aluminium; elektrolisis oksida lebur'],
      ['Iron; electrolysis of the molten oxide', 'Ferum; elektrolisis oksida lebur'],
      ['Aluminium; reduction with hydrogen', 'Aluminium; penurunan oleh hidrogen'],
      ['Lead; heating with carbon monoxide', 'Plumbum; pemanasan bersama karbon monoksida'],
    ],
    [
      ['If carbon cannot reduce the oxide, M is above carbon.', 'Jika karbon tidak dapat menurunkan oksida, M berada di atas karbon.'],
      ['Metals above carbon are extracted by electrolysis.', 'Logam di atas karbon diekstrak secara elektrolisis.'],
    ],
    ['M must be **more reactive than carbon**, like aluminium, and such metals are extracted by **electrolysis of the molten compound**. Iron and lead are below carbon and are reduced by carbon or carbon monoxide. Hydrogen is even weaker than carbon at reducing aluminium oxide.', 'M mesti **lebih reaktif daripada karbon**, seperti aluminium, dan logam sedemikian diekstrak melalui **elektrolisis sebatian lebur**. Ferum dan plumbum berada di bawah karbon dan diturunkan oleh karbon atau karbon monoksida. Hidrogen lebih lemah daripada karbon untuk menurunkan aluminium oksida.']),

  q('b9_89', '1.5', 'advance', ['1.5 Mass of Aluminium', '1.5 Jisim Aluminium'],
    ['Aluminium is extracted by electrolysis: `2Al₂O₃ → 4Al + 3O₂`. What mass of aluminium is obtained from **204 g** of aluminium oxide? [Relative atomic mass: Al = 27, O = 16]', 'Aluminium diekstrak secara elektrolisis: `2Al₂O₃ → 4Al + 3O₂`. Berapakah jisim aluminium yang diperoleh daripada **204 g** aluminium oksida? [Jisim atom relatif: Al = 27, O = 16]'],
    ['108 g', '54 g', '216 g', '102 g'],
    [
      ['Molar mass of Al₂O₃ = 2(27) + 3(16) = 102 g mol⁻¹.', 'Jisim molar Al₂O₃ = 2(27) + 3(16) = 102 g mol⁻¹.'],
      ['2 mol Al₂O₃ gives 4 mol Al.', '2 mol Al₂O₃ menghasilkan 4 mol Al.'],
    ],
    ['Moles of Al₂O₃ = 204 ÷ 102 = **2 mol**. From the equation, 2 mol Al₂O₃ → 4 mol Al. Mass = 4 × 27 = **108 g**. 54 g forgets the 1 : 2 ratio.', 'Bilangan mol Al₂O₃ = 204 ÷ 102 = **2 mol**. Daripada persamaan, 2 mol Al₂O₃ → 4 mol Al. Jisim = 4 × 27 = **108 g**. 54 g mengabaikan nisbah 1 : 2.'],
    {
      math: [{ expr: L('Number of moles = {mass}/{molar mass}', 'Bilangan mol = {jisim}/{jisim molar}') }],
      work: [
        { label: L('Molar mass', 'Jisim molar'), expr: 'Al₂O₃ = 2(27) + 3(16) = 102' },
        { label: L('Moles of Al₂O₃', 'Mol Al₂O₃'), expr: '{204}/{102} = 2 mol' },
        { label: L('Use the ratio', 'Guna nisbah'), expr: '2 mol Al₂O₃ → 4 mol Al' },
        { label: L('Mass of Al', 'Jisim Al'), expr: '4 × 27 = 108 g' },
      ],
    }),

  /* ===================== 1.6 Rusting ===================== */
  q('b9_90', '1.6', 'refresh', ['1.6 What Is Corrosion?', '1.6 Apakah Kakisan?'],
    ['Which equation represents the **corrosion** of a metal M?', 'Persamaan manakah mewakili **kakisan** logam M?'],
    ['M → Mⁿ⁺ + ne⁻', 'Mⁿ⁺ + ne⁻ → M', 'M + ne⁻ → Mⁿ⁻', 'Mⁿ⁻ → M + ne⁻'],
    [
      ['Corrosion is a redox reaction in which the metal is oxidised.', 'Kakisan ialah tindak balas redoks yang mengoksidakan logam.'],
      ['Metals lose electrons to form positive ions.', 'Logam kehilangan elektron membentuk ion positif.'],
    ],
    ['Corrosion happens when a metal is **oxidised**: its atoms **lose electrons** to form positive ions, **M → Mⁿ⁺ + ne⁻**. The rusting of iron is the corrosion of iron. Metals do not form negative ions.', 'Kakisan berlaku apabila logam **dioksidakan**: atomnya **kehilangan elektron** membentuk ion positif, **M → Mⁿ⁺ + ne⁻**. Pengaratan besi ialah kakisan besi. Logam tidak membentuk ion negatif.']),

  q('b9_91', '1.6', 'refresh', ['1.6 Conditions for Rusting', '1.6 Syarat Pengaratan'],
    ['Which two substances must be present for iron to **rust**?', 'Dua bahan manakah mesti hadir supaya besi **berkarat**?'],
    [['Water and oxygen', 'Air dan oksigen'], ['Water and carbon dioxide', 'Air dan karbon dioksida'], ['Oxygen and nitrogen', 'Oksigen dan nitrogen'], ['Salt and carbon dioxide', 'Garam dan karbon dioksida']],
    [
      ['Look at the cathode half-equation.', 'Lihat persamaan setengah katod.'],
      ['O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻'],
    ],
    ['Rusting needs **both water and oxygen**: they are reduced together at the cathode, O₂ + 2H₂O + 4e⁻ → 4OH⁻. Salt and acids speed rusting up, but they are not essential.', 'Pengaratan memerlukan **kedua-dua air dan oksigen**: kedua-duanya diturunkan bersama di katod, O₂ + 2H₂O + 4e⁻ → 4OH⁻. Garam dan asid mempercepat pengaratan, tetapi bukan syarat wajib.']),

  q('b9_92', '1.6', 'refresh', ['1.6 What Is Rust?', '1.6 Apakah Karat?'],
    ['What is the chemical formula of **rust**?', 'Apakah formula kimia **karat**?'],
    ['Fe₂O₃·xH₂O', 'Fe(OH)₂', 'FeO', 'Fe₃O₄'],
    [
      ['Rust is hydrated iron(III) oxide.', 'Karat ialah ferum(III) oksida terhidrat.'],
      ['Fe(OH)₂ forms first, then is oxidised further.', 'Fe(OH)₂ terbentuk dahulu, kemudian dioksidakan lagi.'],
    ],
    ['Fe²⁺ + 2OH⁻ → Fe(OH)₂, which is oxidised further by oxygen to **hydrated iron(III) oxide, Fe₂O₃·xH₂O**: brown rust. The value of x varies.', 'Fe²⁺ + 2OH⁻ → Fe(OH)₂, yang dioksidakan lagi oleh oksigen kepada **ferum(III) oksida terhidrat, Fe₂O₃·xH₂O**: karat perang. Nilai x berubah-ubah.']),

  q('b9_93', '1.6', 'advance', ['1.6 Anode of the Rusting Cell', '1.6 Anod Sel Pengaratan'],
    ['**Diagram 1** shows a water droplet on iron. Which half-equation takes place at **X**, the centre of the droplet?', '**Rajah 1** menunjukkan titisan air di atas besi. Persamaan setengah manakah berlaku di **X**, bahagian tengah titisan?'],
    ['Fe → Fe²⁺ + 2e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'Fe²⁺ + 2e⁻ → Fe', '4OH⁻ → O₂ + 2H₂O + 4e⁻'],
    [
      ['The centre of the drop has less dissolved oxygen.', 'Bahagian tengah titisan kurang oksigen terlarut.'],
      ['The region with less oxygen becomes the anode.', 'Kawasan yang kurang oksigen menjadi anod.'],
    ],
    ['The centre (X) has a **low oxygen concentration**, so it is the **anode**: iron is oxidised, **Fe → Fe²⁺ + 2e⁻**, and a pit forms there. The electrons flow through the iron to the edge (Y), the cathode, where O₂ + 2H₂O + 4e⁻ → 4OH⁻.', 'Bahagian tengah (X) mempunyai **kepekatan oksigen rendah**, jadi ia ialah **anod**: besi dioksidakan, **Fe → Fe²⁺ + 2e⁻**, dan lubang terbentuk di situ. Elektron mengalir melalui besi ke pinggir (Y), iaitu katod, tempat O₂ + 2H₂O + 4e⁻ → 4OH⁻.'],
    { figure: { kind: 'rustdrop', tags: { centre: 'X', edge: 'Y' } } }),

  q('b9_94', '1.6', 'refresh', ['1.6 Salt Speeds Up Rusting', '1.6 Garam Mempercepat Pengaratan'],
    ['Cars in coastal areas rust faster. Why does **salt water** speed up rusting?', 'Kereta di kawasan pantai lebih cepat berkarat. Mengapakah **air masin** mempercepat pengaratan?'],
    [
      ['It is a better electrolyte, so electrons and ions move more easily', 'Ia elektrolit yang lebih baik, jadi elektron dan ion bergerak dengan lebih mudah'],
      ['Salt reacts directly with iron to form rust', 'Garam bertindak balas secara langsung dengan besi membentuk karat'],
      ['Salt water contains more dissolved oxygen', 'Air masin mengandungi lebih banyak oksigen terlarut'],
      ['Salt is an oxidising agent', 'Garam ialah agen pengoksidaan'],
    ],
    [
      ['Rusting works like a tiny voltaic cell.', 'Pengaratan berfungsi seperti sel volta yang kecil.'],
      ['More ions in the water means …', 'Lebih banyak ion dalam air bermaksud …'],
    ],
    ['Rusting is an electrochemical cell. Dissolved salt adds **many free ions**, making the water a **better electrolyte**, so the redox reaction between the anode and cathode areas goes faster. Acids do the same. Salt is not oxidising iron directly.', 'Pengaratan ialah sel elektrokimia. Garam terlarut menambah **banyak ion bebas**, menjadikan air **elektrolit yang lebih baik**, jadi tindak balas redoks antara kawasan anod dan katod berlaku lebih cepat. Asid juga begitu. Garam tidak mengoksidakan besi secara langsung.']),

  q('b9_95', '1.6', 'refresh', ['1.6 Aluminium Does Not Corrode Away', '1.6 Aluminium Tidak Terkakis Habis'],
    ['Aluminium is more reactive than iron, yet aluminium window frames **do not corrode away**. Why?', 'Aluminium lebih reaktif daripada besi, tetapi bingkai tingkap aluminium **tidak terkakis habis**. Mengapa?'],
    [
      ['A thin, non-porous layer of aluminium oxide protects the metal below', 'Lapisan nipis aluminium oksida yang tidak poros melindungi logam di bawahnya'],
      ['Aluminium does not react with oxygen', 'Aluminium tidak bertindak balas dengan oksigen'],
      ['Aluminium is below iron in the electrochemical series', 'Aluminium berada di bawah ferum dalam siri elektrokimia'],
      ['Aluminium oxide is porous and flakes off', 'Aluminium oksida poros dan mengelupas'],
    ],
    [
      ['Aluminium does react with oxygen, but only at the surface.', 'Aluminium memang bertindak balas dengan oksigen, tetapi hanya di permukaan.'],
      ['Compare this oxide layer with rust.', 'Bandingkan lapisan oksida ini dengan karat.'],
    ],
    ['Aluminium reacts with oxygen to form a thin, **tough, non-porous Al₂O₃ layer** that sticks to the surface and stops air and water reaching the metal underneath. Rust, on the other hand, is porous and brittle. Zinc, lead, nickel and chromium are protected the same way.', 'Aluminium bertindak balas dengan oksigen membentuk lapisan **Al₂O₃ yang nipis, kuat dan tidak poros** yang melekat pada permukaan dan menghalang udara serta air daripada sampai ke logam di bawahnya. Karat pula poros dan rapuh. Zink, plumbum, nikel dan kromium dilindungi dengan cara yang sama.']),

  q('b9_96', '1.6', 'refresh', ['1.6 Rust Keeps Spreading', '1.6 Karat Terus Merebak'],
    ['Why does iron **keep rusting** even after a layer of rust forms on it?', 'Mengapakah besi **terus berkarat** walaupun selepas lapisan karat terbentuk padanya?'],
    [
      ['Rust is porous and brittle, so air and water reach the iron below', 'Karat poros dan rapuh, jadi udara dan air sampai ke besi di bawahnya'],
      ['Rust is a catalyst for more rusting', 'Karat ialah mangkin untuk pengaratan selanjutnya'],
      ['Rust is a better conductor than iron', 'Karat konduktor yang lebih baik daripada besi'],
      ['Rust is soluble in water', 'Karat larut dalam air'],
    ],
    [
      ['Compare rust with aluminium oxide.', 'Bandingkan karat dengan aluminium oksida.'],
      ['Does rust stick firmly to the iron?', 'Adakah karat melekat kuat pada besi?'],
    ],
    ['Rust is **porous and brittle**: it flakes off and lets **air and water through** to the fresh iron underneath, so rusting continues until the iron is eaten away. Rust is not a catalyst and is not soluble in water.', 'Karat **poros dan rapuh**: ia mengelupas dan membenarkan **udara dan air menembusinya** ke besi baharu di bawah, jadi pengaratan berterusan sehingga besi habis terkakis. Karat bukan mangkin dan tidak larut dalam air.']),

  q('b9_97', '1.6', 'refresh', ['1.6 Indicators in Agar', '1.6 Penunjuk dalam Agar-agar'],
    ['In Experiment 1E, the agar contains potassium hexacyanoferrate(III) and phenolphthalein. What does a **blue colour** show?', 'Dalam Eksperimen 1E, agar-agar mengandungi kalium heksasianoferat(III) dan fenolftalein. Apakah yang ditunjukkan oleh **warna biru**?'],
    [
      ['Fe²⁺ ions are present: the iron is rusting', 'Ion Fe²⁺ hadir: besi sedang berkarat'],
      ['OH⁻ ions are present: the iron is protected', 'Ion OH⁻ hadir: besi dilindungi'],
      ['Fe³⁺ ions are present: rust has dissolved', 'Ion Fe³⁺ hadir: karat telah melarut'],
      ['Cu²⁺ ions are present: copper has corroded', 'Ion Cu²⁺ hadir: kuprum telah terkakis'],
    ],
    [
      ['Phenolphthalein turns pink with OH⁻ ions.', 'Fenolftalein menjadi merah jambu dengan ion OH⁻.'],
      ['K₃Fe(CN)₆ gives a dark blue colour with Fe²⁺ ions.', 'K₃Fe(CN)₆ memberikan warna biru tua dengan ion Fe²⁺.'],
    ],
    ['Potassium hexacyanoferrate(III) gives a **dark blue colour with Fe²⁺ ions**, which form when iron is oxidised (Fe → Fe²⁺ + 2e⁻). The more blue, the more rusting. **Pink** comes from phenolphthalein with **OH⁻ ions**, which form at the cathode.', 'Kalium heksasianoferat(III) memberikan **warna biru tua dengan ion Fe²⁺**, yang terbentuk apabila besi dioksidakan (Fe → Fe²⁺ + 2e⁻). Lebih banyak biru, lebih banyak pengaratan. **Merah jambu** datang daripada fenolftalein dengan **ion OH⁻**, yang terbentuk di katod.']),

  q('b9_98', '1.6', 'refresh', ['1.6 Slowing Down Rusting', '1.6 Memperlahankan Pengaratan'],
    ['Which metal, when **in contact with iron**, slows down the rusting of iron?', 'Logam manakah, apabila **bersentuhan dengan besi**, memperlahankan pengaratan besi?'],
    [['Zinc', 'Zink'], ['Copper', 'Kuprum'], ['Tin', 'Stanum'], ['Lead', 'Plumbum']],
    [
      ['The more electropositive metal of the pair is oxidised.', 'Logam yang lebih elektropositif dalam pasangan itu dioksidakan.'],
      ['Which of these is above iron in the electrochemical series?', 'Antara ini, yang manakah di atas ferum dalam siri elektrokimia?'],
    ],
    ['**Zinc is more electropositive than iron**, so zinc loses electrons instead of iron and iron is protected (like magnesium and aluminium). Copper, tin and lead are less electropositive than iron, so they **speed up** rusting.', '**Zink lebih elektropositif daripada ferum**, jadi zink kehilangan elektron menggantikan ferum dan besi dilindungi (seperti magnesium dan aluminium). Kuprum, stanum dan plumbum kurang elektropositif daripada ferum, jadi mempercepat pengaratan.']),

  q('b9_99', '1.6', 'advance', ['1.6 Galvanised Iron', '1.6 Besi Tergalvani'],
    ['A galvanised iron roof is **scratched**, exposing the iron. Why does the iron **still not rust**?', 'Bumbung besi tergalvani **tercalar**, mendedahkan besi. Mengapakah besi itu **masih tidak berkarat**?'],
    [
      ['Zinc is more electropositive than iron, so zinc is oxidised instead', 'Zink lebih elektropositif daripada ferum, jadi zink dioksidakan menggantikan ferum'],
      ['Zinc is less electropositive than iron, so it stops oxidation', 'Zink kurang elektropositif daripada ferum, jadi ia menghalang pengoksidaan'],
      ['The scratch fills with zinc oxide that reacts with water', 'Calar dipenuhi zink oksida yang bertindak balas dengan air'],
      ['Iron cannot rust once it is in contact with any other metal', 'Besi tidak boleh berkarat apabila bersentuhan dengan mana-mana logam lain'],
    ],
    [
      ['Galvanising means coating with zinc.', 'Penggalvanian bermaksud menyalut dengan zink.'],
      ['Zinc still touches the exposed iron.', 'Zink masih bersentuhan dengan besi yang terdedah.'],
    ],
    ['Zinc is **more electropositive** than iron, so even when scratched the zinc **loses electrons first** (Zn → Zn²⁺ + 2e⁻) and the iron does not form Fe²⁺. This is sacrificial protection. Iron touching a less electropositive metal such as copper rusts faster.', 'Zink **lebih elektropositif** daripada ferum, jadi walaupun tercalar, zink **kehilangan elektron dahulu** (Zn → Zn²⁺ + 2e⁻) dan besi tidak membentuk Fe²⁺. Ini ialah perlindungan korban. Besi yang bersentuhan dengan logam kurang elektropositif seperti kuprum berkarat lebih cepat.']),

  q('b9_100', '1.6', 'advance', ['1.6 Dented Food Cans', '1.6 Tin Makanan Kemik'],
    ['Food cans are made of iron coated with **tin**. Why does a **dented, scratched** can rust **faster** than plain iron?', 'Tin makanan diperbuat daripada besi yang disalut **stanum**. Mengapakah tin yang **kemik dan tercalar** berkarat **lebih cepat** daripada besi biasa?'],
    [
      ['Iron is more electropositive than tin, so iron loses electrons to tin', 'Ferum lebih elektropositif daripada stanum, jadi ferum kehilangan elektron kepada stanum'],
      ['Tin is more electropositive than iron, so tin corrodes first', 'Stanum lebih elektropositif daripada ferum, jadi stanum terkakis dahulu'],
      ['Tin reacts with the food to form an acid', 'Stanum bertindak balas dengan makanan membentuk asid'],
      ['Tin conducts heat, which speeds up rusting', 'Stanum mengkonduksi haba, yang mempercepat pengaratan'],
    ],
    [
      ['Compare tin and iron in the electrochemical series.', 'Bandingkan stanum dengan ferum dalam siri elektrokimia.'],
      ['The more electropositive metal becomes the anode.', 'Logam yang lebih elektropositif menjadi anod.'],
    ],
    ['Tin is **less electropositive** than iron. Once the iron is exposed, iron becomes the anode and **loses electrons** to the tin, so it rusts **faster** than iron alone. Tin plating works only while the coating is unbroken.', 'Stanum **kurang elektropositif** daripada ferum. Apabila besi terdedah, besi menjadi anod dan **kehilangan elektron** kepada stanum, jadi ia berkarat **lebih cepat** daripada besi sahaja. Penyaduran stanum hanya berkesan selagi salutannya tidak rosak.']),

  q('b9_101', '1.6', 'refresh', ['1.6 Sacrificial Protection', '1.6 Perlindungan Korban'],
    ['Blocks of **magnesium** are attached to the steel hull of a ship. Why must the blocks be **replaced regularly**?', 'Blok **magnesium** dipasang pada badan kapal keluli. Mengapakah blok itu mesti **diganti dari semasa ke semasa**?'],
    [
      ['Magnesium is oxidised and slowly used up instead of the iron', 'Magnesium dioksidakan dan semakin habis menggantikan besi'],
      ['Magnesium becomes coated with rust', 'Magnesium disaluti karat'],
      ['Magnesium is reduced by sea water', 'Magnesium diturunkan oleh air laut'],
      ['Magnesium turns into iron over time', 'Magnesium bertukar menjadi besi dari semasa ke semasa'],
    ],
    [
      ['Magnesium is more electropositive than iron.', 'Magnesium lebih elektropositif daripada ferum.'],
      ['Mg → Mg²⁺ + 2e⁻', 'Mg → Mg²⁺ + 2e⁻'],
    ],
    ['Magnesium is **more electropositive**, so it corrodes **instead of** the iron: Mg → Mg²⁺ + 2e⁻. The magnesium is "sacrificed" and **slowly dissolves away**, so new blocks are needed. The same method protects bridges and underground pipes.', 'Magnesium **lebih elektropositif**, jadi ia terkakis **menggantikan** besi: Mg → Mg²⁺ + 2e⁻. Magnesium "dikorbankan" dan **semakin habis melarut**, jadi blok baharu diperlukan. Kaedah yang sama melindungi jambatan dan paip bawah tanah.']),

  q('b9_102', '1.6', 'refresh', ['1.6 Stainless Steel', '1.6 Keluli Nirkarat'],
    ['**Stainless steel** does not rust easily. What is it made of?', '**Keluli nirkarat** tidak mudah berkarat. Apakah komposisinya?'],
    [
      ['Iron with carbon, chromium and nickel', 'Besi dengan karbon, kromium dan nikel'],
      ['Iron coated with zinc', 'Besi yang disalut zink'],
      ['Iron coated with tin', 'Besi yang disalut stanum'],
      ['Pure iron with no other elements', 'Besi tulen tanpa unsur lain'],
    ],
    [
      ['Stainless steel is an alloy, not a coating.', 'Keluli nirkarat ialah aloi, bukan salutan.'],
      ['Chromium forms a protective oxide layer.', 'Kromium membentuk lapisan oksida pelindung.'],
    ],
    ['Stainless steel is an **alloy** of iron with **carbon, chromium and nickel**. Chromium forms a tough oxide layer that protects the metal throughout, so it does not rust even when scratched. Zinc coating is galvanising and tin coating is tin plating.', 'Keluli nirkarat ialah **aloi** besi dengan **karbon, kromium dan nikel**. Kromium membentuk lapisan oksida yang kuat dan melindungi logam sepenuhnya, jadi ia tidak berkarat walaupun tercalar. Salutan zink ialah penggalvanian dan salutan stanum ialah penyaduran stanum.']),

  q('b9_103', '1.6', 'advance', ['1.6 Nail Coiled with Magnesium', '1.6 Paku Dililit Magnesium'],
    ['**Diagram 1** shows an iron nail coiled with magnesium ribbon in agar with phenolphthalein and potassium hexacyanoferrate(III). After one day, only a **pink colour** is seen. Which half-equation shows how the pink colour forms?', '**Rajah 1** menunjukkan paku besi yang dililit pita magnesium dalam agar-agar berisi fenolftalein dan kalium heksasianoferat(III). Selepas sehari, hanya **warna merah jambu** kelihatan. Persamaan setengah manakah menunjukkan cara warna merah jambu terbentuk?'],
    ['O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'Mg → Mg²⁺ + 2e⁻', 'Fe → Fe²⁺ + 2e⁻', 'Fe²⁺ + 2OH⁻ → Fe(OH)₂'],
    [
      ['Pink means OH⁻ ions.', 'Merah jambu bermaksud ion OH⁻.'],
      ['Electrons from magnesium are used on the iron surface.', 'Elektron daripada magnesium digunakan di permukaan besi.'],
    ],
    ['Magnesium is oxidised (Mg → Mg²⁺ + 2e⁻) and its electrons flow to the iron, where water and oxygen are reduced: **O₂ + 2H₂O + 4e⁻ → 4OH⁻**. The OH⁻ ions turn phenolphthalein **pink**. No Fe²⁺ forms, so there is no blue colour: the iron is protected.', 'Magnesium dioksidakan (Mg → Mg²⁺ + 2e⁻) dan elektronnya mengalir ke besi, tempat air dan oksigen diturunkan: **O₂ + 2H₂O + 4e⁻ → 4OH⁻**. Ion OH⁻ menukar fenolftalein kepada **merah jambu**. Fe²⁺ tidak terbentuk, jadi tiada warna biru: besi dilindungi.'],
    {
      figure: {
        kind: 'tubes',
        items: [{ nail: true, coil: MC.Mg, spots: [PINK_SPOT, PINK_SPOT, PINK_SPOT, PINK_SPOT, PINK_SPOT], liquid: AGAR, caption: L('Fe + Mg in agar', 'Fe + Mg dalam agar-agar') }],
      },
    }),

  q('b9_104', '1.6', 'advance', ['1.6 Ranking from Rusting', '1.6 Menyusun daripada Pengaratan'],
    ['**Diagram 1** shows iron nails coiled with metals P, Q and R after one day in agar with phenolphthalein and potassium hexacyanoferrate(III). Which arrangement shows P, Q, R and iron in order of **increasing electropositivity**?', '**Rajah 1** menunjukkan paku besi yang dililit logam P, Q dan R selepas sehari dalam agar-agar berisi fenolftalein dan kalium heksasianoferat(III). Susunan manakah yang menunjukkan P, Q, R dan ferum mengikut **keelektropositifan menaik**?'],
    ['P, R, Fe, Q', 'Q, Fe, R, P', 'R, P, Fe, Q', 'P, R, Q, Fe'],
    [
      ['Only pink (no blue) means the coiled metal is more electropositive than iron.', 'Hanya merah jambu (tiada biru) bermaksud logam lilitan lebih elektropositif daripada ferum.'],
      ['More blue means the coiled metal is further below iron.', 'Lebih banyak biru bermaksud logam lilitan lebih jauh di bawah ferum.'],
    ],
    ['Q gives only pink, so **Q is more electropositive than iron**. P and R both give blue (iron rusts), so both are **less electropositive than iron**. P gives much more blue, so P is further below iron than R. Increasing electropositivity: **P, R, Fe, Q**.', 'Q memberikan merah jambu sahaja, jadi **Q lebih elektropositif daripada ferum**. P dan R memberikan biru (besi berkarat), jadi kedua-duanya **kurang elektropositif daripada ferum**. P memberikan lebih banyak biru, jadi P lebih jauh di bawah ferum berbanding R. Keelektropositifan menaik: **P, R, Fe, Q**.'],
    {
      figure: {
        kind: 'tubes',
        noArrow: true,
        items: [
          { nail: true, coil: '#7E868B', spots: [BLUE_SPOT, BLUE_SPOT, BLUE_SPOT, BLUE_SPOT, BLUE_SPOT], liquid: AGAR, caption: 'Fe + P' },
          { nail: true, coil: '#BFC6CA', spots: [PINK_SPOT, PINK_SPOT, PINK_SPOT, PINK_SPOT], liquid: AGAR, caption: 'Fe + Q' },
          { nail: true, coil: '#C98A5B', spots: [BLUE_SPOT, PINK_SPOT], liquid: AGAR, caption: 'Fe + R' },
        ],
      },
    }),
])

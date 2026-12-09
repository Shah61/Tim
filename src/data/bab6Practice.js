import { L } from './dsl.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 6 — SUBTOPIC PRACTICE (6.1 – 6.8)
   Extra drill questions so every subtopic 6.1 – 6.8 has 15 practice questions.
   These are practice-only: they are never put in an objective set (Set 1, Set 2 …).
   Same writing rules as bab6Questions.js. Options are written with the correct answer
   first; acidBaseSalt.js spreads it across A–D.

   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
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

export const BAB6_PRACTICE = Object.fromEntries([
  /* ======================= 6.1 Role of water ======================= */
  q('b6_41', '6.1', 'refresh', ['6.1 Meaning of Acid', '6.1 Maksud Asid'],
    ['An **acid** is a substance that…', '**Asid** ialah bahan yang…'],
    [
      ['ionises in water to produce H⁺ ions', 'mengion dalam air menghasilkan ion H⁺'],
      ['ionises in water to produce OH⁻ ions', 'mengion dalam air menghasilkan ion OH⁻'],
      ['dissolves in any solvent to produce H⁺ ions', 'larut dalam sebarang pelarut menghasilkan ion H⁺'],
      ['reacts with water to produce oxygen gas', 'bertindak balas dengan air menghasilkan gas oksigen'],
    ],
    [
      ['Which ion gives an acid its **sour, acidic** properties?', 'Ion apakah yang memberi sifat **asid**?'],
      ['That ion only appears when the acid is in **water**.', 'Ion itu hanya wujud apabila asid berada dalam **air**.'],
    ],
    ['An acid **ionises in water** to give **H⁺ ions**. OH⁻ ions belong to alkalis, and without water (any other solvent) there are no free H⁺ ions.', 'Asid **mengion dalam air** menghasilkan **ion H⁺**. Ion OH⁻ milik alkali, dan tanpa air (pelarut lain) tiada ion H⁺ bebas.']),

  q('b6_42', '6.1', 'advance', ['6.1 Hydroxonium Ion', '6.1 Ion Hidroksonium'],
    ['In water, the **H⁺ ion** from an acid joins with a **water molecule**. Which ion forms?', 'Dalam air, **ion H⁺** daripada asid bergabung dengan **molekul air**. Ion apakah yang terbentuk?'],
    ['H₃O⁺', 'OH⁻', 'H₂O₂', 'O²⁻'],
    [
      ['Add one H⁺ to H₂O. Count the H atoms and the charge.', 'Tambah satu H⁺ kepada H₂O. Kira atom H dan casnya.'],
      ['H₂O + H⁺ → ?', 'H₂O + H⁺ → ?'],
    ],
    ['`H₂O + H⁺ → H₃O⁺`, the **hydroxonium ion**. That is why H⁺ and H₃O⁺ are both used to describe acids in water.', '`H₂O + H⁺ → H₃O⁺`, iaitu **ion hidroksonium**. Sebab itu H⁺ dan H₃O⁺ kedua-duanya digunakan untuk asid dalam air.']),

  q('b6_43', '6.1', 'refresh', ['6.1 Meaning of Alkali', '6.1 Maksud Alkali'],
    ['An **alkali** is a base that…', '**Alkali** ialah bes yang…'],
    [
      ['dissolves in water to produce OH⁻ ions', 'larut dalam air menghasilkan ion OH⁻'],
      ['does not dissolve in water', 'tidak larut dalam air'],
      ['produces H⁺ ions in water', 'menghasilkan ion H⁺ dalam air'],
      ['always contains a metal atom', 'sentiasa mengandungi atom logam'],
    ],
    [
      ['An alkali is a special kind of base. What is special about it?', 'Alkali ialah sejenis bes yang istimewa. Apakah istimewanya?'],
      ['Think **soluble** + which ion?', 'Fikirkan **larut** + ion apa?'],
    ],
    ['An alkali is a base that is **soluble in water** and produces **OH⁻ ions**. NH₃ is an alkali with no metal atom at all.', 'Alkali ialah bes yang **larut dalam air** dan menghasilkan **ion OH⁻**. NH₃ ialah alkali tanpa atom logam.']),

  q('b6_44', '6.1', 'repair', ['6.1 Base vs Alkali', '6.1 Bes vs Alkali'],
    ['Which substance is a **base** but **not an alkali**?', 'Bahan manakah ialah **bes** tetapi **bukan alkali**?'],
    [
      ['Copper(II) oxide, CuO', 'Kuprum(II) oksida, CuO'],
      ['Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH'],
      ['Potassium hydroxide, KOH', 'Kalium hidroksida, KOH'],
      ['Aqueous ammonia, NH₃(aq)', 'Ammonia akueus, NH₃(ak)'],
    ],
    [
      ['Every alkali is a base, but not every base is an alkali.', 'Setiap alkali ialah bes, tetapi bukan setiap bes ialah alkali.'],
      ['Which one does **not dissolve** in water?', 'Yang manakah **tidak larut** dalam air?'],
    ],
    ['**CuO** neutralises acids, so it is a base, but it is **insoluble in water**, so it cannot form OH⁻ ions. NaOH, KOH and NH₃(aq) dissolve and give OH⁻, so they are alkalis.', '**CuO** meneutralkan asid, jadi ia bes, tetapi ia **tak larut dalam air**, jadi tidak membentuk ion OH⁻. NaOH, KOH dan NH₃(ak) larut dan memberi OH⁻, jadi ia alkali.']),

  q('b6_45', '6.1', 'refresh', ['6.1 Dry Acid', '6.1 Asid Kering'],
    ['**Dry** hydrogen chloride gas is passed over **dry** blue litmus paper. What is observed?', 'Gas hidrogen klorida **kering** dialirkan ke atas kertas litmus biru **kering**. Apakah pemerhatiannya?'],
    [
      ['No change', 'Tiada perubahan'],
      ['The litmus turns red', 'Litmus bertukar merah'],
      ['The litmus is bleached white', 'Litmus dilunturkan menjadi putih'],
      ['The litmus turns green', 'Litmus bertukar hijau'],
    ],
    [
      ['Is there any **water** here at all?', 'Adakah terdapat **air** di sini?'],
      ['No water → no ionisation → no H⁺ ions.', 'Tiada air → tiada pengionan → tiada ion H⁺.'],
    ],
    ['With **no water**, HCl stays as molecules and gives **no H⁺ ions**, so dry litmus does not change. Use **moist** litmus to test for HCl gas.', 'Tanpa **air**, HCl kekal sebagai molekul dan **tiada ion H⁺**, jadi litmus kering tidak berubah. Gunakan litmus **lembap** untuk menguji gas HCl.']),

  q('b6_46', '6.1', 'advance', ['6.1 Dry Acid + Metal', '6.1 Asid Kering + Logam'],
    ['A clean magnesium ribbon is put into **glacial ethanoic acid** (pure, no water). What is observed?', 'Pita magnesium yang bersih dimasukkan ke dalam **asid etanoik glasial** (tulen, tanpa air). Apakah pemerhatiannya?'],
    [
      ['No gas bubbles', 'Tiada gelembung gas'],
      ['Bubbles of hydrogen gas', 'Gelembung gas hidrogen'],
      ['Bubbles of carbon dioxide gas', 'Gelembung gas karbon dioksida'],
      ['A white precipitate forms', 'Mendakan putih terbentuk'],
    ],
    [
      ['Mg reacts with **H⁺ ions**, not with acid molecules.', 'Mg bertindak balas dengan **ion H⁺**, bukan molekul asid.'],
      ['Does glacial ethanoic acid contain H⁺ ions?', 'Adakah asid etanoik glasial mengandungi ion H⁺?'],
    ],
    ['Glacial ethanoic acid has **no water**, so it does not ionise and has **no H⁺ ions**. With no H⁺, magnesium cannot release hydrogen. Add water and bubbles appear.', 'Asid etanoik glasial **tiada air**, jadi ia tidak mengion dan **tiada ion H⁺**. Tanpa H⁺, magnesium tidak membebaskan hidrogen. Tambah air dan gelembung akan muncul.']),

  q('b6_47', '6.1', 'advance', ['6.1 Role of Water', '6.1 Peranan Air'],
    ['Marble chips (CaCO₃) are added to HCl dissolved in **methylbenzene**. Later, **water** is added. When do gas bubbles appear?', 'Ketulan marmar (CaCO₃) dimasukkan ke dalam HCl yang dilarutkan dalam **metilbenzena**. Kemudian, **air** ditambah. Bilakah gelembung gas muncul?'],
    [
      ['Only after water is added', 'Hanya selepas air ditambah'],
      ['Before water is added', 'Sebelum air ditambah'],
      ['At no time', 'Tidak pada bila-bila masa'],
      ['Only if the mixture is heated', 'Hanya jika campuran dipanaskan'],
    ],
    [
      ['CaCO₃ needs **H⁺ ions** to release CO₂.', 'CaCO₃ memerlukan **ion H⁺** untuk membebaskan CO₂.'],
      ['When does HCl start producing H⁺ ions?', 'Bilakah HCl mula menghasilkan ion H⁺?'],
    ],
    ['In methylbenzene HCl is **molecules only**. When **water** is added, HCl ionises to give **H⁺**, which reacts with CaCO₃ to give **CO₂ bubbles**.', 'Dalam metilbenzena HCl wujud sebagai **molekul sahaja**. Apabila **air** ditambah, HCl mengion memberi **H⁺**, yang bertindak balas dengan CaCO₃ menghasilkan **gelembung CO₂**.']),

  q('b6_48', '6.1', 'refresh', ['6.1 Basicity of Acids', '6.1 Kebesan Asid'],
    ['What is the **basicity** of nitric acid, HNO₃?', 'Apakah **kebesan** asid nitrik, HNO₃?'],
    ['1', '2', '3', '0'],
    [
      ['Basicity = number of **H⁺ ions** one molecule gives in water.', 'Kebesan = bilangan **ion H⁺** yang dihasilkan satu molekul dalam air.'],
      ['HNO₃ → H⁺ + NO₃⁻. How many H⁺?', 'HNO₃ → H⁺ + NO₃⁻. Berapa H⁺?'],
    ],
    ['`HNO₃ → H⁺ + NO₃⁻` gives **one H⁺**, so nitric acid is **monoprotic** (basicity 1), like HCl.', '`HNO₃ → H⁺ + NO₃⁻` memberi **satu H⁺**, jadi asid nitrik **monobes** (kebesan 1), sama seperti HCl.']),

  q('b6_49', '6.1', 'advance', ['6.1 Ionisation of Acids', '6.1 Pengionan Asid'],
    ['Which equation shows sulphuric acid **ionising** in water?', 'Persamaan manakah menunjukkan asid sulfurik **mengion** dalam air?'],
    [
      'H₂SO₄ → 2H⁺ + SO₄²⁻',
      'H₂SO₄ → H₂ + SO₄',
      'H₂SO₄ → 2H⁺ + SO₄⁻',
      'H₂SO₄ → H⁺ + SO₄²⁻',
    ],
    [
      ['H₂SO₄ is **diprotic**: how many H⁺ ions?', 'H₂SO₄ **dwibes**: berapa ion H⁺?'],
      ['Charges must balance: 2 × (+1) needs a sulphate ion of charge **−2**.', 'Cas mesti seimbang: 2 × (+1) memerlukan ion sulfat bercas **−2**.'],
    ],
    ['H₂SO₄ gives **two H⁺** and one **SO₄²⁻**, so the charges balance (+2 and −2). It forms ions, not H₂ gas.', 'H₂SO₄ memberi **dua H⁺** dan satu **SO₄²⁻**, jadi cas seimbang (+2 dan −2). Ia membentuk ion, bukan gas H₂.']),

  q('b6_50', '6.1', 'refresh', ['6.1 Ammonia in Water', '6.1 Ammonia dalam Air'],
    ['Which ion makes aqueous ammonia, NH₃(aq), show **alkaline** properties?', 'Ion manakah menyebabkan ammonia akueus, NH₃(ak), menunjukkan sifat **alkali**?'],
    ['OH⁻', 'NH₄⁺', 'H⁺', 'N³⁻'],
    [
      ['Alkaline properties always come from the same ion.', 'Sifat alkali sentiasa datang daripada ion yang sama.'],
      ['NH₃ + H₂O ⇌ NH₄⁺ + ?', 'NH₃ + H₂O ⇌ NH₄⁺ + ?'],
    ],
    ['`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`. The **OH⁻ ions** turn red litmus blue. NH₄⁺ is formed too, but it is not what makes the solution alkaline.', '`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`. **Ion OH⁻** menukar litmus merah kepada biru. NH₄⁺ juga terbentuk, tetapi ia bukan punca larutan beralkali.']),

  q('b6_51', '6.1', 'refresh', ['6.1 Acids in Daily Life', '6.1 Asid dalam Kehidupan Harian'],
    ['Which acid is found in **vinegar**?', 'Asid manakah terdapat dalam **cuka**?'],
    [
      ['Ethanoic acid', 'Asid etanoik'],
      ['Citric acid', 'Asid sitrik'],
      ['Ascorbic acid', 'Asid askorbik'],
      ['Hydrochloric acid', 'Asid hidroklorik'],
    ],
    [
      ['Vinegar is used to pickle food.', 'Cuka digunakan untuk menjeruk makanan.'],
      ['Its formula is CH₃COOH.', 'Formulanya CH₃COOH.'],
    ],
    ['Vinegar contains **ethanoic acid**, CH₃COOH. Citric acid is in lemons, ascorbic acid is vitamin C, and HCl is in the stomach.', 'Cuka mengandungi **asid etanoik**, CH₃COOH. Asid sitrik dalam limau, asid askorbik ialah vitamin C, dan HCl dalam perut.']),

  q('b6_52', '6.1', 'refresh', ['6.1 Alkalis in Daily Life', '6.1 Alkali dalam Kehidupan Harian'],
    ['Which **alkali** is used to make **soap**?', '**Alkali** manakah digunakan untuk membuat **sabun**?'],
    [
      ['Sodium hydroxide', 'Natrium hidroksida'],
      ['Aqueous ammonia', 'Ammonia akueus'],
      ['Magnesium hydroxide', 'Magnesium hidroksida'],
      ['Calcium hydroxide', 'Kalsium hidroksida'],
    ],
    [
      ['Soap is made by heating fats with a **strong** alkali.', 'Sabun dibuat dengan memanaskan lemak bersama alkali **kuat**.'],
      ['Ammonia is used in cleaners, Mg(OH)₂ in antacids.', 'Ammonia dalam pencuci, Mg(OH)₂ dalam antasid.'],
    ],
    ['**Sodium hydroxide** is heated with fats or oils to make soap (saponification). Mg(OH)₂ is used in antacids and Ca(OH)₂ to treat acidic soil.', '**Natrium hidroksida** dipanaskan dengan lemak atau minyak untuk membuat sabun (saponifikasi). Mg(OH)₂ dalam antasid dan Ca(OH)₂ merawat tanah berasid.']),

  q('b6_53', '6.1', 'repair', ['6.1 Role of Water', '6.1 Peranan Air'],
    ['Which statement about acids is **correct**?', 'Pernyataan manakah tentang asid adalah **betul**?'],
    [
      ['Acids show acidic properties only when water is present', 'Asid menunjukkan sifat asid hanya apabila air hadir'],
      ['All acids contain oxygen atoms', 'Semua asid mengandungi atom oksigen'],
      ['Acids turn red litmus blue', 'Asid menukar litmus merah kepada biru'],
      ['Pure, dry acids conduct electricity well', 'Asid tulen dan kering mengkonduksikan elektrik dengan baik'],
    ],
    [
      ['HCl has no oxygen. Red → blue is what alkalis do.', 'HCl tiada oksigen. Merah → biru ialah sifat alkali.'],
      ['Conducting needs free **ions**. When does an acid have ions?', 'Pengkonduksian memerlukan **ion** bebas. Bilakah asid mempunyai ion?'],
    ],
    ['Acids need **water** to ionise into H⁺ ions, so they only show acidic properties (and conduct) in water. HCl has no oxygen, and acids turn **blue** litmus red.', 'Asid memerlukan **air** untuk mengion kepada ion H⁺, jadi ia hanya menunjukkan sifat asid (dan mengkonduksi) dalam air. HCl tiada oksigen, dan asid menukar litmus **biru** kepada merah.']),

  /* ======================= 6.2 pH value ======================= */
  q('b6_54', '6.2', 'refresh', ['6.2 The pH Scale', '6.2 Skala pH'],
    ['What is the pH of **pure water** at 25 °C?', 'Berapakah pH **air tulen** pada 25 °C?'],
    ['7', '0', '14', '1'],
    [
      ['Pure water is neither acidic nor alkaline.', 'Air tulen tidak berasid dan tidak beralkali.'],
      ['The **neutral** point is the middle of the 0 – 14 scale.', 'Titik **neutral** berada di tengah skala 0 – 14.'],
    ],
    ['Pure water is **neutral**, so its pH is **7**. Below 7 is acidic and above 7 is alkaline.', 'Air tulen **neutral**, jadi pH ialah **7**. Bawah 7 berasid dan atas 7 beralkali.']),

  q('b6_55', '6.2', 'refresh', ['6.2 The pH Scale', '6.2 Skala pH'],
    ['Which pH value shows the **most acidic** solution?', 'Nilai pH manakah menunjukkan larutan **paling berasid**?'],
    ['1', '5', '7', '13'],
    [
      ['Acidic solutions have pH **below 7**.', 'Larutan berasid mempunyai pH **bawah 7**.'],
      ['The **lower** the pH, the more H⁺ ions.', 'Semakin **rendah** pH, semakin banyak ion H⁺.'],
    ],
    ['The **lowest pH** means the **highest [H⁺]**, so pH **1** is the most acidic. pH 13 is strongly alkaline.', '**pH terendah** bermaksud **[H⁺] tertinggi**, jadi pH **1** paling berasid. pH 13 sangat beralkali.']),

  q('b6_56', '6.2', 'refresh', ['6.2 Universal Indicator', '6.2 Penunjuk Semesta'],
    ['Universal indicator turns **purple** in solution Y. What is solution Y?', 'Penunjuk semesta bertukar **ungu** dalam larutan Y. Apakah larutan Y?'],
    [
      ['A strongly alkaline solution', 'Larutan sangat beralkali'],
      ['A strongly acidic solution', 'Larutan sangat berasid'],
      ['A neutral solution', 'Larutan neutral'],
      ['A weakly acidic solution', 'Larutan berasid lemah'],
    ],
    [
      ['Universal indicator goes red → orange → yellow → green → blue → **purple** as pH rises.', 'Penunjuk semesta: merah → jingga → kuning → hijau → biru → **ungu** apabila pH meningkat.'],
      ['Green is neutral (pH 7). Purple is at the far end.', 'Hijau neutral (pH 7). Ungu di hujung sekali.'],
    ],
    ['**Purple** means pH around **13 – 14**, a strongly alkaline solution. Red is strongly acidic and green is neutral.', '**Ungu** bermaksud pH sekitar **13 – 14**, larutan sangat beralkali. Merah sangat berasid dan hijau neutral.']),

  q('b6_57', '6.2', 'advance', ['6.2 Calculating pH', '6.2 Mengira pH'],
    ['A solution has **[H⁺] = 0.001 mol dm⁻³**. What is its pH?', 'Suatu larutan mempunyai **[H⁺] = 0.001 mol dm⁻³**. Berapakah pHnya?'],
    ['3', '0.001', '11', '1'],
    [
      ['Use pH = −log[H⁺].', 'Guna pH = −log[H⁺].'],
      ['0.001 = 10⁻³. What is −log(10⁻³)?', '0.001 = 10⁻³. Berapakah −log(10⁻³)?'],
    ],
    ['0.001 = 10⁻³, so **pH = 3**. pH 11 would be [OH⁻] = 0.001 mol dm⁻³, an alkali.', '0.001 = 10⁻³, jadi **pH = 3**. pH 11 ialah [OH⁻] = 0.001 mol dm⁻³, iaitu alkali.'],
    {
      math: [{ expr: 'pH = −log[H⁺]' }],
      work: [{ expr: 'pH = −log(0.001)' }, { expr: 'pH = −log(10⁻³) = 3' }],
    }),

  q('b6_58', '6.2', 'refresh', ['6.2 pH of a Strong Acid', '6.2 pH Asid Kuat'],
    ['What is the pH of **0.1 mol dm⁻³** hydrochloric acid?', 'Berapakah pH asid hidroklorik **0.1 mol dm⁻³**?'],
    ['1', '0.1', '13', '2'],
    [
      ['HCl is **monoprotic** and ionises completely, so [H⁺] = ?', 'HCl **monobes** dan mengion lengkap, jadi [H⁺] = ?'],
      ['pH = −log(0.1)', 'pH = −log(0.1)'],
    ],
    ['HCl gives one H⁺ per molecule, so **[H⁺] = 0.1 mol dm⁻³** and **pH = 1**. 0.1 is the concentration, not the pH.', 'HCl memberi satu H⁺ setiap molekul, jadi **[H⁺] = 0.1 mol dm⁻³** dan **pH = 1**. 0.1 ialah kepekatan, bukan pH.'],
    {
      math: [{ expr: 'pH = −log[H⁺]' }],
      work: [{ label: L('Monoprotic → × 1', 'Monobes → × 1'), expr: '[H⁺] = 0.1 mol dm⁻³' }, { expr: 'pH = −log(0.1) = 1' }],
    }),

  q('b6_59', '6.2', 'advance', ['6.2 Calculating pOH', '6.2 Mengira pOH'],
    ['What is the **pOH** of a solution with **[OH⁻] = 0.01 mol dm⁻³**?', 'Berapakah **pOH** larutan dengan **[OH⁻] = 0.01 mol dm⁻³**?'],
    ['2', '12', '0.01', '14'],
    [
      ['pOH works like pH, but with **[OH⁻]**.', 'pOH sama seperti pH, tetapi dengan **[OH⁻]**.'],
      ['0.01 = 10⁻². What is −log(10⁻²)?', '0.01 = 10⁻². Berapakah −log(10⁻²)?'],
    ],
    ['**pOH = −log[OH⁻]** = −log(0.01) = **2**. The pH would be 14 − 2 = 12, but the question asks for **pOH**.', '**pOH = −log[OH⁻]** = −log(0.01) = **2**. pH ialah 14 − 2 = 12, tetapi soalan meminta **pOH**.'],
    {
      math: [{ expr: 'pOH = −log[OH⁻]' }],
      work: [{ expr: 'pOH = −log(0.01) = 2' }],
    }),

  q('b6_60', '6.2', 'advance', ['6.2 pH of an Alkali', '6.2 pH Alkali'],
    ['What is the pH of **0.01 mol dm⁻³** sodium hydroxide, NaOH?', 'Berapakah pH natrium hidroksida, NaOH, **0.01 mol dm⁻³**?'],
    ['12', '2', '0.01', '14'],
    [
      ['NaOH gives **OH⁻**, so find **pOH** first.', 'NaOH memberi **OH⁻**, jadi cari **pOH** dahulu.'],
      ['Then use **pH + pOH = 14**.', 'Kemudian guna **pH + pOH = 14**.'],
    ],
    ['[OH⁻] = 0.01, so pOH = 2 and **pH = 14 − 2 = 12**. A pH of 2 would be an acid, so it can’t be right for NaOH.', '[OH⁻] = 0.01, jadi pOH = 2 dan **pH = 14 − 2 = 12**. pH 2 ialah asid, jadi tidak mungkin untuk NaOH.'],
    {
      math: [{ expr: 'pOH = −log[OH⁻]' }, { expr: 'pH + pOH = 14' }],
      work: [{ expr: '[OH⁻] = 0.01 mol dm⁻³' }, { expr: 'pOH = −log(0.01) = 2' }, { expr: 'pH = 14 − 2 = 12' }],
    }),

  q('b6_61', '6.2', 'repair', ['6.2 pH of Ba(OH)₂', '6.2 pH Ba(OH)₂'],
    ['What is the pH of **0.05 mol dm⁻³** barium hydroxide, **Ba(OH)₂**?', 'Berapakah pH barium hidroksida, **Ba(OH)₂**, **0.05 mol dm⁻³**?'],
    ['13', '12.7', '1', '14'],
    [
      ['How many **OH⁻** does one Ba(OH)₂ give?', 'Berapa **OH⁻** yang diberi oleh satu Ba(OH)₂?'],
      ['[OH⁻] = 2 × 0.05. Then pOH, then pH.', '[OH⁻] = 2 × 0.05. Kemudian pOH, kemudian pH.'],
    ],
    ['Ba(OH)₂ gives **two OH⁻**, so [OH⁻] = 0.10, pOH = 1 and **pH = 13**. **12.7** comes from forgetting the × 2.', 'Ba(OH)₂ memberi **dua OH⁻**, jadi [OH⁻] = 0.10, pOH = 1 dan **pH = 13**. **12.7** terhasil jika terlupa × 2.'],
    {
      math: [{ expr: 'pOH = −log[OH⁻]' }, { expr: 'pH + pOH = 14' }],
      work: [{ label: L('Two OH⁻ → × 2', 'Dua OH⁻ → × 2'), expr: '[OH⁻] = 2 × 0.05 = 0.10 mol dm⁻³' }, { expr: 'pOH = −log(0.10) = 1' }, { expr: 'pH = 14 − 1 = 13' }],
    }),

  q('b6_62', '6.2', 'refresh', ['6.2 Dilution & pH', '6.2 Pencairan & pH'],
    ['Hydrochloric acid is **diluted** with distilled water. What happens to its pH?', 'Asid hidroklorik **dicairkan** dengan air suling. Apakah yang berlaku kepada pHnya?'],
    [
      ['It increases, towards 7', 'Meningkat, menghampiri 7'],
      ['It decreases', 'Menurun'],
      ['It stays the same', 'Kekal sama'],
      ['It goes above 7', 'Melebihi 7'],
    ],
    [
      ['Diluting spreads the same H⁺ ions through **more water**.', 'Pencairan menyebarkan ion H⁺ yang sama ke dalam **lebih banyak air**.'],
      ['Lower [H⁺] → higher or lower pH?', '[H⁺] lebih rendah → pH lebih tinggi atau rendah?'],
    ],
    ['Dilution **lowers [H⁺]**, so the pH **rises** towards 7. Adding water alone can never make an acid alkaline, so it will not pass 7.', 'Pencairan **merendahkan [H⁺]**, jadi pH **meningkat** menghampiri 7. Menambah air sahaja tidak boleh menjadikan asid beralkali, jadi ia tidak melebihi 7.']),

  q('b6_63', '6.2', 'advance', ['6.2 Comparing pH', '6.2 Membandingkan pH'],
    ['Solution P has **pH 2** and solution Q has **pH 4**. How many times **higher** is [H⁺] in P than in Q?', 'Larutan P mempunyai **pH 2** dan larutan Q **pH 4**. Berapa kali ganda **lebih tinggi** [H⁺] dalam P berbanding Q?'],
    ['100', '2', '10', '1000'],
    [
      ['Each **1 unit** of pH is a **×10** change in [H⁺].', 'Setiap **1 unit** pH ialah perubahan **×10** dalam [H⁺].'],
      ['P and Q differ by **2** pH units.', 'P dan Q berbeza **2** unit pH.'],
    ],
    ['[H⁺] in P = 10⁻² and in Q = 10⁻⁴. 10⁻² ÷ 10⁻⁴ = **100**. Two pH units means 10 × 10 = 100 times.', '[H⁺] dalam P = 10⁻² dan dalam Q = 10⁻⁴. 10⁻² ÷ 10⁻⁴ = **100**. Dua unit pH bermaksud 10 × 10 = 100 kali.']),

  q('b6_64', '6.2', 'advance', ['6.2 From pH to [OH⁻]', '6.2 Daripada pH kepada [OH⁻]'],
    ['A solution has **pH 11**. What is its **[OH⁻]**?', 'Suatu larutan mempunyai **pH 11**. Berapakah **[OH⁻]**nya?'],
    ['0.001 mol dm⁻³', '1 × 10⁻¹¹ mol dm⁻³', '0.011 mol dm⁻³', '11 mol dm⁻³'],
    [
      ['Find **pOH** first: pOH = 14 − pH.', 'Cari **pOH** dahulu: pOH = 14 − pH.'],
      ['pOH = 3, so [OH⁻] = 10⁻³.', 'pOH = 3, jadi [OH⁻] = 10⁻³.'],
    ],
    ['pOH = 14 − 11 = 3, so **[OH⁻] = 10⁻³ = 0.001 mol dm⁻³**. 1 × 10⁻¹¹ is the **[H⁺]**, not [OH⁻].', 'pOH = 14 − 11 = 3, jadi **[OH⁻] = 10⁻³ = 0.001 mol dm⁻³**. 1 × 10⁻¹¹ ialah **[H⁺]**, bukan [OH⁻].'],
    {
      math: [{ expr: 'pH + pOH = 14' }],
      work: [{ expr: 'pOH = 14 − 11 = 3' }, { expr: '[OH⁻] = 10⁻³ = 0.001 mol dm⁻³' }],
    }),

  q('b6_65', '6.2', 'refresh', ['6.2 Highest pH', '6.2 pH Tertinggi'],
    ['Which solution has the **highest pH**? All are **0.1 mol dm⁻³**.', 'Larutan manakah mempunyai **pH tertinggi**? Semuanya **0.1 mol dm⁻³**.'],
    [
      ['Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH'],
      ['Aqueous ammonia, NH₃', 'Ammonia akueus, NH₃'],
      ['Sodium chloride, NaCl', 'Natrium klorida, NaCl'],
      ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH'],
    ],
    [
      ['Highest pH = most **OH⁻** ions.', 'pH tertinggi = paling banyak ion **OH⁻**.'],
      ['Which alkali ionises **completely**?', 'Alkali manakah mengion **lengkap**?'],
    ],
    ['NaOH is a **strong alkali** that ionises completely, so it has the most OH⁻ and the **highest pH** (13). NH₃ is weak (about 11), NaCl is neutral (7) and ethanoic acid is acidic.', 'NaOH **alkali kuat** yang mengion lengkap, jadi paling banyak OH⁻ dan **pH tertinggi** (13). NH₃ lemah (kira-kira 11), NaCl neutral (7) dan asid etanoik berasid.']),

  q('b6_66', '6.2', 'refresh', ['6.2 pH in Daily Life', '6.2 pH dalam Kehidupan Harian'],
    ['Which substance has a pH **less than 7**?', 'Bahan manakah mempunyai pH **kurang daripada 7**?'],
    [
      ['Lemon juice', 'Jus lemon'],
      ['Soap solution', 'Larutan sabun'],
      ['Toothpaste', 'Ubat gigi'],
      ['Antacid solution', 'Larutan antasid'],
    ],
    [
      ['pH below 7 = **acidic**. Which one tastes sour?', 'pH bawah 7 = **berasid**. Yang mana rasanya masam?'],
      ['Soap, toothpaste and antacids are all slightly **alkaline**.', 'Sabun, ubat gigi dan antasid semuanya sedikit **beralkali**.'],
    ],
    ['Lemon juice contains **citric acid**, so its pH is about 2 – 3. Soap, toothpaste and antacids are **alkaline** (pH above 7).', 'Jus lemon mengandungi **asid sitrik**, jadi pH kira-kira 2 – 3. Sabun, ubat gigi dan antasid **beralkali** (pH atas 7).']),

  /* ======================= 6.3 Strength of acids & alkalis ======================= */
  q('b6_67', '6.3', 'refresh', ['6.3 Strong Acid', '6.3 Asid Kuat'],
    ['A **strong acid** is an acid that…', '**Asid kuat** ialah asid yang…'],
    [
      ['ionises completely in water', 'mengion dengan lengkap dalam air'],
      ['has a high concentration', 'mempunyai kepekatan tinggi'],
      ['ionises partially in water', 'mengion separa dalam air'],
      ['has a pH of 7', 'mempunyai pH 7'],
    ],
    [
      ['Strength is **not** about how much acid is dissolved.', 'Kekuatan **bukan** tentang berapa banyak asid terlarut.'],
      ['It is about how many molecules turn into **ions**.', 'Ia tentang berapa banyak molekul menjadi **ion**.'],
    ],
    ['A strong acid **ionises completely** in water, so almost every molecule gives H⁺. High concentration means **concentrated**, which is a different idea.', 'Asid kuat **mengion lengkap** dalam air, jadi hampir setiap molekul memberi H⁺. Kepekatan tinggi bermaksud **pekat**, iaitu idea yang berbeza.']),

  q('b6_68', '6.3', 'refresh', ['6.3 Weak Acid', '6.3 Asid Lemah'],
    ['Which of the following is a **weak acid**?', 'Antara berikut, yang manakah **asid lemah**?'],
    [
      ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH'],
      ['Hydrochloric acid, HCl', 'Asid hidroklorik, HCl'],
      ['Nitric acid, HNO₃', 'Asid nitrik, HNO₃'],
      ['Sulphuric acid, H₂SO₄', 'Asid sulfurik, H₂SO₄'],
    ],
    [
      ['The three common **mineral acids** are all strong.', 'Tiga **asid mineral** yang biasa semuanya kuat.'],
      ['Which one is an **organic** acid found in vinegar?', 'Yang manakah asid **organik** dalam cuka?'],
    ],
    ['**Ethanoic acid** ionises only **partially**, so it is weak. HCl, HNO₃ and H₂SO₄ ionise completely, so they are strong acids.', '**Asid etanoik** mengion **separa** sahaja, jadi ia lemah. HCl, HNO₃ dan H₂SO₄ mengion lengkap, jadi ia asid kuat.']),

  q('b6_69', '6.3', 'refresh', ['6.3 Strong Alkali', '6.3 Alkali Kuat'],
    ['Which of the following is a **strong alkali**?', 'Antara berikut, yang manakah **alkali kuat**?'],
    [
      ['Potassium hydroxide, KOH', 'Kalium hidroksida, KOH'],
      ['Aqueous ammonia, NH₃(aq)', 'Ammonia akueus, NH₃(ak)'],
      ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH'],
      ['Distilled water', 'Air suling'],
    ],
    [
      ['Rule out the acid and the neutral one first.', 'Singkirkan asid dan yang neutral dahulu.'],
      ['Group 1 hydroxides ionise **completely**.', 'Hidroksida Kumpulan 1 mengion **lengkap**.'],
    ],
    ['**KOH** ionises completely to give K⁺ and OH⁻, so it is a strong alkali. NH₃(aq) is a **weak** alkali, CH₃COOH is an acid and water is neutral.', '**KOH** mengion lengkap memberi K⁺ dan OH⁻, jadi ia alkali kuat. NH₃(ak) alkali **lemah**, CH₃COOH asid dan air neutral.']),

  q('b6_70', '6.3', 'advance', ['6.3 Ionisation of a Weak Acid', '6.3 Pengionan Asid Lemah'],
    ['Which equation correctly shows ethanoic acid ionising as a **weak acid**?', 'Persamaan manakah menunjukkan asid etanoik mengion sebagai **asid lemah** dengan betul?'],
    [
      'CH₃COOH ⇌ CH₃COO⁻ + H⁺',
      'CH₃COOH → CH₃COO⁻ + H⁺',
      'CH₃COOH → CH₃⁺ + COOH⁻',
      'CH₃COOH ⇌ C₂H₄O₂ + H₂',
    ],
    [
      ['Look at the **arrow**. Which one shows that only some molecules ionise?', 'Lihat **anak panah**. Yang mana menunjukkan hanya sebahagian molekul mengion?'],
      ['⇌ means the reaction goes **both ways** and does not finish.', '⇌ bermaksud tindak balas berlaku **dua arah** dan tidak lengkap.'],
    ],
    ['The **⇌** arrow shows **partial** ionisation: most CH₃COOH stays as molecules. A single → arrow is used for strong acids that ionise completely.', 'Anak panah **⇌** menunjukkan pengionan **separa**: kebanyakan CH₃COOH kekal sebagai molekul. Anak panah → digunakan untuk asid kuat yang mengion lengkap.']),

  q('b6_71', '6.3', 'refresh', ['6.3 Comparing Acids', '6.3 Membandingkan Asid'],
    ['**0.1 mol dm⁻³** HCl is compared with **0.1 mol dm⁻³** CH₃COOH. Which statement is **true**?', 'HCl **0.1 mol dm⁻³** dibandingkan dengan CH₃COOH **0.1 mol dm⁻³**. Pernyataan manakah **benar**?'],
    [
      ['HCl has the lower pH', 'HCl mempunyai pH lebih rendah'],
      ['CH₃COOH has the lower pH', 'CH₃COOH mempunyai pH lebih rendah'],
      ['Both have the same pH', 'Kedua-duanya mempunyai pH sama'],
      ['Both have a pH above 7', 'Kedua-duanya mempunyai pH melebihi 7'],
    ],
    [
      ['Same concentration, so compare **degree of ionisation**.', 'Kepekatan sama, jadi bandingkan **darjah pengionan**.'],
      ['More ionisation → more H⁺ → lower or higher pH?', 'Lebih banyak pengionan → lebih H⁺ → pH lebih rendah atau tinggi?'],
    ],
    ['HCl ionises **completely**, so it has more H⁺ and the **lower pH** (1). CH₃COOH ionises partially, so its pH is higher (about 3). Both are acids, so both are below 7.', 'HCl mengion **lengkap**, jadi lebih banyak H⁺ dan **pH lebih rendah** (1). CH₃COOH mengion separa, jadi pH lebih tinggi (kira-kira 3). Kedua-duanya asid, jadi di bawah 7.']),

  q('b6_72', '6.3', 'advance', ['6.3 Conductivity', '6.3 Kekonduksian'],
    ['Why does **0.1 mol dm⁻³ NaOH** conduct electricity **better** than **0.1 mol dm⁻³ NH₃(aq)**?', 'Mengapakah **NaOH 0.1 mol dm⁻³** mengkonduksi elektrik **lebih baik** daripada **NH₃(ak) 0.1 mol dm⁻³**?'],
    [
      ['NaOH has a higher concentration of free-moving ions', 'NaOH mempunyai kepekatan ion bebas bergerak yang lebih tinggi'],
      ['NH₃ has more ions than NaOH', 'NH₃ mempunyai lebih banyak ion daripada NaOH'],
      ['NaOH contains more water', 'NaOH mengandungi lebih banyak air'],
      ['NH₃ is an acid', 'NH₃ ialah asid'],
    ],
    [
      ['Electricity is carried by **free-moving ions**.', 'Elektrik dibawa oleh **ion yang bebas bergerak**.'],
      ['Which alkali ionises completely?', 'Alkali manakah mengion lengkap?'],
    ],
    ['NaOH is a strong alkali and ionises **completely**, giving many **free-moving ions**. NH₃ ionises partially, so there are fewer ions to carry the current.', 'NaOH alkali kuat dan mengion **lengkap**, memberi banyak **ion bebas bergerak**. NH₃ mengion separa, jadi kurang ion untuk membawa arus.']),

  q('b6_73', '6.3', 'refresh', ['6.3 Strength & Reaction Rate', '6.3 Kekuatan & Kadar Tindak Balas'],
    ['Magnesium ribbon is added to **0.1 mol dm⁻³ HCl** and to **0.1 mol dm⁻³ CH₃COOH**. Which observation is correct?', 'Pita magnesium dimasukkan ke dalam **HCl 0.1 mol dm⁻³** dan **CH₃COOH 0.1 mol dm⁻³**. Pemerhatian manakah betul?'],
    [
      ['Bubbles form faster in HCl', 'Gelembung terbentuk lebih cepat dalam HCl'],
      ['Bubbles form faster in CH₃COOH', 'Gelembung terbentuk lebih cepat dalam CH₃COOH'],
      ['Bubbles form at the same rate', 'Gelembung terbentuk pada kadar sama'],
      ['No bubbles form in either acid', 'Tiada gelembung dalam kedua-dua asid'],
    ],
    [
      ['Magnesium reacts with **H⁺ ions**.', 'Magnesium bertindak balas dengan **ion H⁺**.'],
      ['Which acid has the higher **[H⁺]**?', 'Asid manakah mempunyai **[H⁺]** lebih tinggi?'],
    ],
    ['HCl is strong, so its **[H⁺] is higher** and hydrogen bubbles form **faster**. Both acids react because both contain some H⁺ ions.', 'HCl kuat, jadi **[H⁺] lebih tinggi** dan gelembung hidrogen terbentuk **lebih cepat**. Kedua-dua asid bertindak balas kerana kedua-duanya ada ion H⁺.']),

  q('b6_74', '6.3', 'repair', ['6.3 Strong vs Concentrated', '6.3 Kuat vs Pekat'],
    ['Which statement about **5.0 mol dm⁻³ ethanoic acid** is correct?', 'Pernyataan manakah tentang **asid etanoik 5.0 mol dm⁻³** adalah betul?'],
    [
      ['It is concentrated but weak', 'Ia pekat tetapi lemah'],
      ['It is concentrated and strong', 'Ia pekat dan kuat'],
      ['It is dilute and strong', 'Ia cair dan kuat'],
      ['It is dilute and weak', 'Ia cair dan lemah'],
    ],
    [
      ['**Concentrated / dilute** is about how much acid is dissolved.', '**Pekat / cair** tentang berapa banyak asid terlarut.'],
      ['**Strong / weak** is about how much it ionises. Does ethanoic acid ever ionise completely?', '**Kuat / lemah** tentang darjah pengionan. Adakah asid etanoik pernah mengion lengkap?'],
    ],
    ['5.0 mol dm⁻³ is a lot of acid, so it is **concentrated**. But ethanoic acid always ionises **partially**, so it is still **weak**.', '5.0 mol dm⁻³ ialah banyak asid, jadi ia **pekat**. Tetapi asid etanoik sentiasa mengion **separa**, jadi ia tetap **lemah**.']),

  q('b6_75', '6.3', 'refresh', ['6.3 Degree of Ionisation', '6.3 Darjah Pengionan'],
    ['What decides whether an acid is **strong** or **weak**?', 'Apakah yang menentukan sama ada asid itu **kuat** atau **lemah**?'],
    [
      ['Its degree of ionisation in water', 'Darjah pengionannya dalam air'],
      ['Its concentration', 'Kepekatannya'],
      ['The volume of the solution', 'Isi padu larutan'],
      ['The number of H atoms in its formula', 'Bilangan atom H dalam formulanya'],
    ],
    [
      ['CH₃COOH has 4 H atoms but is weak.', 'CH₃COOH ada 4 atom H tetapi lemah.'],
      ['Think: what fraction of the molecules become **ions**?', 'Fikir: berapa bahagian molekul menjadi **ion**?'],
    ],
    ['Strength depends on the **degree of ionisation**: complete for strong acids, partial for weak ones. Concentration and volume do not change it.', 'Kekuatan bergantung pada **darjah pengionan**: lengkap untuk asid kuat, separa untuk asid lemah. Kepekatan dan isi padu tidak mengubahnya.']),

  q('b6_76', '6.3', 'advance', ['6.3 Weak Alkali pH', '6.3 pH Alkali Lemah'],
    ['**0.1 mol dm⁻³ NH₃(aq)** has a pH of about **11**, not 13. Why?', '**NH₃(ak) 0.1 mol dm⁻³** mempunyai pH kira-kira **11**, bukan 13. Mengapa?'],
    [
      ['NH₃ ionises partially, so [OH⁻] is low', 'NH₃ mengion separa, jadi [OH⁻] rendah'],
      ['NH₃ produces H⁺ ions in water', 'NH₃ menghasilkan ion H⁺ dalam air'],
      ['NH₃ does not dissolve in water', 'NH₃ tidak larut dalam air'],
      ['NH₃ ionises completely in water', 'NH₃ mengion lengkap dalam air'],
    ],
    [
      ['pH 13 would mean [OH⁻] = 0.1, so **every** molecule ionised.', 'pH 13 bermaksud [OH⁻] = 0.1, iaitu **setiap** molekul mengion.'],
      ['Is NH₃ a strong or weak alkali?', 'Adakah NH₃ alkali kuat atau lemah?'],
    ],
    ['NH₃ is a **weak alkali**: only a few molecules react with water to give OH⁻, so **[OH⁻] is much lower than 0.1** and the pH is lower than 13. NH₃ is very soluble in water.', 'NH₃ ialah **alkali lemah**: hanya sedikit molekul bertindak balas dengan air memberi OH⁻, jadi **[OH⁻] jauh lebih rendah daripada 0.1** dan pH lebih rendah daripada 13. NH₃ sangat larut dalam air.']),

  q('b6_77', '6.3', 'advance', ['6.3 Particles in a Weak Acid', '6.3 Zarah dalam Asid Lemah'],
    ['Apart from water, which particles are **mostly** present in ethanoic acid solution?', 'Selain air, zarah manakah yang **paling banyak** dalam larutan asid etanoik?'],
    [
      ['CH₃COOH molecules', 'Molekul CH₃COOH'],
      ['CH₃COO⁻ ions', 'Ion CH₃COO⁻'],
      ['H⁺ ions', 'Ion H⁺'],
      ['Na⁺ ions', 'Ion Na⁺'],
    ],
    [
      ['A weak acid ionises only a **little**.', 'Asid lemah mengion **sedikit** sahaja.'],
      ['So what do most of the acid particles stay as?', 'Jadi kebanyakan zarah asid kekal sebagai apa?'],
    ],
    ['Ethanoic acid ionises **partially**, so most of it stays as **CH₃COOH molecules**. Only a small amount becomes CH₃COO⁻ and H⁺. There is no sodium in it.', 'Asid etanoik mengion **separa**, jadi kebanyakannya kekal sebagai **molekul CH₃COOH**. Hanya sedikit menjadi CH₃COO⁻ dan H⁺. Tiada natrium di dalamnya.']),

  q('b6_78', '6.3', 'advance', ['6.3 Arranging by pH', '6.3 Menyusun Mengikut pH'],
    ['All solutions are **0.1 mol dm⁻³**. Which list is in order of **increasing pH**?', 'Semua larutan **0.1 mol dm⁻³**. Senarai manakah tersusun mengikut **pH menaik**?'],
    [
      'HCl, CH₃COOH, NH₃, NaOH',
      'CH₃COOH, HCl, NaOH, NH₃',
      'NaOH, NH₃, CH₃COOH, HCl',
      'HCl, NH₃, CH₃COOH, NaOH',
    ],
    [
      ['Lowest pH first: strong acid, then weak acid.', 'pH terendah dahulu: asid kuat, kemudian asid lemah.'],
      ['Then weak alkali, and the strong alkali last.', 'Kemudian alkali lemah, dan alkali kuat paling akhir.'],
    ],
    ['Strong acid **HCl** (pH 1) → weak acid **CH₃COOH** (about 3) → weak alkali **NH₃** (about 11) → strong alkali **NaOH** (13).', 'Asid kuat **HCl** (pH 1) → asid lemah **CH₃COOH** (kira-kira 3) → alkali lemah **NH₃** (kira-kira 11) → alkali kuat **NaOH** (13).']),

  q('b6_79', '6.3', 'refresh', ['6.3 Strong Alkali Ions', '6.3 Ion Alkali Kuat'],
    ['Which statement about **0.1 mol dm⁻³ KOH** is **true**?', 'Pernyataan manakah tentang **KOH 0.1 mol dm⁻³** adalah **benar**?'],
    [
      ['[OH⁻] = 0.1 mol dm⁻³', '[OH⁻] = 0.1 mol dm⁻³'],
      ['[OH⁻] is much less than 0.1 mol dm⁻³', '[OH⁻] jauh kurang daripada 0.1 mol dm⁻³'],
      ['[H⁺] = 0.1 mol dm⁻³', '[H⁺] = 0.1 mol dm⁻³'],
      ['Its pH is 1', 'pHnya ialah 1'],
    ],
    [
      ['KOH is a **strong** alkali. How much of it ionises?', 'KOH alkali **kuat**. Berapa banyak yang mengion?'],
      ['1 KOH → 1 K⁺ + 1 OH⁻', '1 KOH → 1 K⁺ + 1 OH⁻'],
    ],
    ['KOH ionises **completely** and gives one OH⁻ each, so **[OH⁻] = 0.1 mol dm⁻³** and the pH is 13. A pH of 1 would be a strong acid.', 'KOH mengion **lengkap** dan memberi satu OH⁻ setiap satu, jadi **[OH⁻] = 0.1 mol dm⁻³** dan pH ialah 13. pH 1 ialah asid kuat.']),

  /* ======================= 6.4 Chemical properties ======================= */
  q('b6_80', '6.4', 'refresh', ['6.4 Acid + Metal', '6.4 Asid + Logam'],
    ['Zinc reacts with dilute **hydrochloric acid**. What are the products?', 'Zink bertindak balas dengan **asid hidroklorik** cair. Apakah hasilnya?'],
    [
      ['Zinc chloride and hydrogen', 'Zink klorida dan hidrogen'],
      ['Zinc chloride and water', 'Zink klorida dan air'],
      ['Zinc oxide and hydrogen', 'Zink oksida dan hidrogen'],
      ['Zinc chloride and chlorine', 'Zink klorida dan klorin'],
    ],
    [
      ['Acid + reactive **metal** → salt + ?', 'Asid + **logam** reaktif → garam + ?'],
      ['Hydrochloric acid gives **chloride** salts.', 'Asid hidroklorik menghasilkan garam **klorida**.'],
    ],
    ['`Zn + 2HCl → ZnCl₂ + H₂`. A reactive metal gives **salt + hydrogen**. Water only forms when the acid reacts with a base.', '`Zn + 2HCl → ZnCl₂ + H₂`. Logam reaktif menghasilkan **garam + hidrogen**. Air hanya terhasil apabila asid bertindak balas dengan bes.']),

  q('b6_81', '6.4', 'refresh', ['6.4 Acid + Carbonate', '6.4 Asid + Karbonat'],
    ['Sodium carbonate is added to dilute nitric acid. The gas is bubbled into **limewater**. What is seen?', 'Natrium karbonat ditambah kepada asid nitrik cair. Gas itu dialirkan ke dalam **air kapur**. Apakah yang dilihat?'],
    [
      ['The limewater turns chalky', 'Air kapur menjadi keruh'],
      ['The limewater turns blue', 'Air kapur bertukar biru'],
      ['A brown gas is seen', 'Gas perang kelihatan'],
      ['There is no change', 'Tiada perubahan'],
    ],
    [
      ['Acid + carbonate → salt + water + **which gas**?', 'Asid + karbonat → garam + air + **gas apa**?'],
      ['That gas has a famous test with limewater.', 'Gas itu mempunyai ujian terkenal dengan air kapur.'],
    ],
    ['`Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂`. **CO₂** turns limewater **chalky** (cloudy white).', '`Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂`. **CO₂** mengeruhkan **air kapur**.']),

  q('b6_82', '6.4', 'refresh', ['6.4 Unreactive Metals', '6.4 Logam Kurang Reaktif'],
    ['Which metal does **not** react with dilute sulphuric acid?', 'Logam manakah **tidak** bertindak balas dengan asid sulfurik cair?'],
    [
      ['Copper', 'Kuprum'],
      ['Magnesium', 'Magnesium'],
      ['Zinc', 'Zink'],
      ['Iron', 'Ferum'],
    ],
    [
      ['Only metals **above hydrogen** in the reactivity series react with dilute acids.', 'Hanya logam **di atas hidrogen** dalam siri kereaktifan bertindak balas dengan asid cair.'],
      ['Which metal is used for water pipes because it does not react easily?', 'Logam manakah digunakan untuk paip air kerana tidak mudah bertindak balas?'],
    ],
    ['**Copper** is below hydrogen in the reactivity series, so it does not react with dilute acids. Mg, Zn and Fe all give hydrogen gas.', '**Kuprum** di bawah hidrogen dalam siri kereaktifan, jadi ia tidak bertindak balas dengan asid cair. Mg, Zn dan Fe semuanya membebaskan gas hidrogen.']),

  q('b6_83', '6.4', 'refresh', ['6.4 Acid + Alkali', '6.4 Asid + Alkali'],
    ['Sodium hydroxide reacts with **nitric acid**. What are the products?', 'Natrium hidroksida bertindak balas dengan **asid nitrik**. Apakah hasilnya?'],
    [
      ['Sodium nitrate and water', 'Natrium nitrat dan air'],
      ['Sodium nitrate and hydrogen', 'Natrium nitrat dan hidrogen'],
      ['Sodium oxide and nitrogen dioxide', 'Natrium oksida dan nitrogen dioksida'],
      ['Sodium nitrite and oxygen', 'Natrium nitrit dan oksigen'],
    ],
    [
      ['Acid + alkali is **neutralisation**.', 'Asid + alkali ialah **peneutralan**.'],
      ['Neutralisation always gives a salt and **water**.', 'Peneutralan sentiasa menghasilkan garam dan **air**.'],
    ],
    ['`NaOH + HNO₃ → NaNO₃ + H₂O`. Acid + alkali → **salt + water only**. Nitric acid gives **nitrate** salts.', '`NaOH + HNO₃ → NaNO₃ + H₂O`. Asid + alkali → **garam + air sahaja**. Asid nitrik menghasilkan garam **nitrat**.']),

  q('b6_84', '6.4', 'advance', ['6.4 Alkali + Metal Ion', '6.4 Alkali + Ion Logam'],
    ['Sodium hydroxide solution is added to **iron(III) chloride** solution. What is observed?', 'Larutan natrium hidroksida ditambah kepada larutan **ferum(III) klorida**. Apakah pemerhatiannya?'],
    [
      ['A reddish-brown precipitate forms', 'Mendakan perang kemerahan terbentuk'],
      ['A blue precipitate forms', 'Mendakan biru terbentuk'],
      ['A white precipitate forms', 'Mendakan putih terbentuk'],
      ['Hydrogen gas is released', 'Gas hidrogen terbebas'],
    ],
    [
      ['Alkalis react with metal ions to form **insoluble metal hydroxides**.', 'Alkali bertindak balas dengan ion logam membentuk **hidroksida logam tak larut**.'],
      ['Fe³⁺ compounds are usually **brown**.', 'Sebatian Fe³⁺ biasanya **perang**.'],
    ],
    ['`Fe³⁺ + 3OH⁻ → Fe(OH)₃`, a **reddish-brown precipitate**. Blue is Cu(OH)₂, and white is from ions like Mg²⁺ or Zn²⁺.', '`Fe³⁺ + 3OH⁻ → Fe(OH)₃`, **mendakan perang kemerahan**. Biru ialah Cu(OH)₂, dan putih daripada ion seperti Mg²⁺ atau Zn²⁺.']),

  q('b6_85', '6.4', 'advance', ['6.4 Ionic Equation', '6.4 Persamaan Ion'],
    ['Which is the **ionic equation** for the reaction between a strong acid and a strong alkali?', 'Manakah **persamaan ion** bagi tindak balas antara asid kuat dengan alkali kuat?'],
    [
      'H⁺ + OH⁻ → H₂O',
      'Na⁺ + Cl⁻ → NaCl',
      'H₂ + O → H₂O',
      '2H⁺ + O²⁻ → H₂O',
    ],
    [
      ['Which ion comes from the acid, and which from the alkali?', 'Ion apa daripada asid, dan ion apa daripada alkali?'],
      ['The other ions (like Na⁺ and Cl⁻) are **spectator ions**.', 'Ion lain (seperti Na⁺ dan Cl⁻) ialah **ion pemerhati**.'],
    ],
    ['The acid gives **H⁺** and the alkali gives **OH⁻**; they join to make water. Na⁺ and Cl⁻ stay in solution unchanged, so they are left out.', 'Asid memberi **H⁺** dan alkali memberi **OH⁻**; ia bergabung menjadi air. Na⁺ dan Cl⁻ kekal tidak berubah dalam larutan, jadi ia tidak ditulis.']),

  q('b6_86', '6.4', 'refresh', ['6.4 Acid + Metal Oxide', '6.4 Asid + Oksida Logam'],
    ['Magnesium oxide reacts with **hydrochloric acid**. What are the products?', 'Magnesium oksida bertindak balas dengan **asid hidroklorik**. Apakah hasilnya?'],
    [
      ['Magnesium chloride and water', 'Magnesium klorida dan air'],
      ['Magnesium chloride and hydrogen', 'Magnesium klorida dan hidrogen'],
      ['Magnesium chloride and carbon dioxide', 'Magnesium klorida dan karbon dioksida'],
      ['Magnesium and chlorine', 'Magnesium dan klorin'],
    ],
    [
      ['A metal oxide is a **base**, not a metal.', 'Oksida logam ialah **bes**, bukan logam.'],
      ['Acid + base → ?', 'Asid + bes → ?'],
    ],
    ['`MgO + 2HCl → MgCl₂ + H₂O`. A metal oxide is a **base**, so it gives **salt + water**. Hydrogen needs the metal itself, and CO₂ needs a carbonate.', '`MgO + 2HCl → MgCl₂ + H₂O`. Oksida logam ialah **bes**, jadi menghasilkan **garam + air**. Hidrogen memerlukan logam itu sendiri, dan CO₂ memerlukan karbonat.']),

  q('b6_87', '6.4', 'advance', ['6.4 Balancing Equations', '6.4 Mengimbangkan Persamaan'],
    ['Balance the equation: **Mg + __HCl → MgCl₂ + H₂**. What number goes in the blank?', 'Imbangkan persamaan: **Mg + __HCl → MgCl₂ + H₂**. Nombor apakah dalam ruang kosong?'],
    ['2', '1', '3', '4'],
    [
      ['Count the **Cl** atoms on the right side.', 'Kira atom **Cl** di sebelah kanan.'],
      ['MgCl₂ has 2 Cl, and H₂ has 2 H.', 'MgCl₂ ada 2 Cl, dan H₂ ada 2 H.'],
    ],
    ['`Mg + 2HCl → MgCl₂ + H₂`. Two HCl give the **2 Cl** in MgCl₂ and the **2 H** in H₂.', '`Mg + 2HCl → MgCl₂ + H₂`. Dua HCl memberi **2 Cl** dalam MgCl₂ dan **2 H** dalam H₂.']),

  q('b6_88', '6.4', 'refresh', ['6.4 Alkali + Ammonium Salt', '6.4 Alkali + Garam Ammonium'],
    ['Calcium hydroxide is heated with **ammonium sulphate**. Which gas is released?', 'Kalsium hidroksida dipanaskan bersama **ammonium sulfat**. Gas apakah terbebas?'],
    [
      ['Ammonia, NH₃', 'Ammonia, NH₃'],
      ['Hydrogen, H₂', 'Hidrogen, H₂'],
      ['Sulphur dioxide, SO₂', 'Sulfur dioksida, SO₂'],
      ['Nitrogen, N₂', 'Nitrogen, N₂'],
    ],
    [
      ['Alkali + **ammonium** salt → salt + water + ?', 'Alkali + garam **ammonium** → garam + air + ?'],
      ['The gas comes from the NH₄⁺ ion.', 'Gas itu datang daripada ion NH₄⁺.'],
    ],
    ['Any alkali heated with an ammonium salt releases **ammonia gas**, which turns moist red litmus blue. This is also how farmers lose nitrogen when lime and ammonium fertilisers are mixed.', 'Sebarang alkali yang dipanaskan bersama garam ammonium membebaskan **gas ammonia**, yang menukar litmus merah lembap kepada biru. Ini juga sebab nitrogen hilang apabila kapur dan baja ammonium dicampur.']),

  q('b6_89', '6.4', 'refresh', ['6.4 Identifying the Gas', '6.4 Mengenal Pasti Gas'],
    ['Which reaction produces a gas that gives a **"pop" sound** with a lighted splinter?', 'Tindak balas manakah menghasilkan gas yang memberi **bunyi "pop"** dengan kayu uji menyala?'],
    [
      ['Zinc + dilute sulphuric acid', 'Zink + asid sulfurik cair'],
      ['Calcium carbonate + dilute hydrochloric acid', 'Kalsium karbonat + asid hidroklorik cair'],
      ['Sodium hydroxide + dilute hydrochloric acid', 'Natrium hidroksida + asid hidroklorik cair'],
      ['Copper(II) oxide + dilute sulphuric acid', 'Kuprum(II) oksida + asid sulfurik cair'],
    ],
    [
      ['The "pop" test is for **hydrogen**.', 'Ujian "pop" adalah untuk **hidrogen**.'],
      ['Hydrogen comes from acid + reactive **metal**.', 'Hidrogen datang daripada asid + **logam** reaktif.'],
    ],
    ['**Zinc** is a reactive metal, so it gives **hydrogen**, which burns with a "pop". CaCO₃ gives CO₂, and NaOH and CuO give only salt and water.', '**Zink** logam reaktif, jadi ia menghasilkan **hidrogen**, yang terbakar dengan bunyi "pop". CaCO₃ memberi CO₂, dan NaOH serta CuO hanya memberi garam dan air.']),

  q('b6_90', '6.4', 'refresh', ['6.4 Properties of Acids', '6.4 Sifat Asid'],
    ['Which is a **chemical property of acids**?', 'Manakah **sifat kimia asid**?'],
    [
      ['They react with reactive metals to give hydrogen', 'Bertindak balas dengan logam reaktif menghasilkan hidrogen'],
      ['They turn red litmus blue', 'Menukar litmus merah kepada biru'],
      ['They feel soapy', 'Terasa licin seperti sabun'],
      ['They taste bitter', 'Rasanya pahit'],
    ],
    [
      ['Three options describe **alkalis**, not acids.', 'Tiga pilihan menerangkan **alkali**, bukan asid.'],
      ['Acids react with metals, bases and carbonates.', 'Asid bertindak balas dengan logam, bes dan karbonat.'],
    ],
    ['Acids react with **reactive metals** to give **hydrogen**. Turning red litmus blue, feeling soapy and tasting bitter are properties of **alkalis**.', 'Asid bertindak balas dengan **logam reaktif** menghasilkan **hidrogen**. Menukar litmus merah kepada biru, licin dan pahit ialah sifat **alkali**.']),

  q('b6_91', '6.4', 'refresh', ['6.4 Properties of Alkalis', '6.4 Sifat Alkali'],
    ['Which property is shown by **alkalis**?', 'Sifat manakah ditunjukkan oleh **alkali**?'],
    [
      ['They turn red litmus blue', 'Menukar litmus merah kepada biru'],
      ['They react with zinc to give hydrogen', 'Bertindak balas dengan zink menghasilkan hidrogen'],
      ['They have a pH less than 7', 'Mempunyai pH kurang daripada 7'],
      ['They react with carbonates to give CO₂', 'Bertindak balas dengan karbonat menghasilkan CO₂'],
    ],
    [
      ['Alkalis have pH **above** 7.', 'Alkali mempunyai pH **melebihi** 7.'],
      ['Which litmus change shows OH⁻ ions?', 'Perubahan litmus manakah menunjukkan ion OH⁻?'],
    ],
    ['Alkalis turn **red litmus blue**. Reacting with zinc or carbonates and having pH below 7 are properties of **acids**.', 'Alkali menukar **litmus merah kepada biru**. Bertindak balas dengan zink atau karbonat dan pH bawah 7 ialah sifat **asid**.']),

  q('b6_92', '6.4', 'advance', ['6.4 Alkali + Cu²⁺', '6.4 Alkali + Cu²⁺'],
    ['Which is the **ionic equation** when NaOH(aq) is added to CuSO₄(aq)?', 'Manakah **persamaan ion** apabila NaOH(ak) ditambah kepada CuSO₄(ak)?'],
    [
      'Cu²⁺ + 2OH⁻ → Cu(OH)₂',
      'Cu²⁺ + OH⁻ → CuOH',
      'Na⁺ + SO₄²⁻ → NaSO₄',
      'Cu + 2OH → Cu(OH)₂',
    ],
    [
      ['Cu²⁺ has a charge of **+2**. How many OH⁻ does it need?', 'Cu²⁺ bercas **+2**. Berapa OH⁻ yang diperlukan?'],
      ['Na⁺ and SO₄²⁻ are spectator ions.', 'Na⁺ dan SO₄²⁻ ialah ion pemerhati.'],
    ],
    ['One **Cu²⁺** needs **two OH⁻** to form the blue precipitate **Cu(OH)₂**. Na⁺ and SO₄²⁻ stay dissolved, so they are not in the ionic equation.', 'Satu **Cu²⁺** memerlukan **dua OH⁻** untuk membentuk mendakan biru **Cu(OH)₂**. Na⁺ dan SO₄²⁻ kekal terlarut, jadi tidak ditulis dalam persamaan ion.']),

  /* ======================= 6.5 Concentration ======================= */
  q('b6_93', '6.5', 'refresh', ['6.5 Molarity', '6.5 Kemolaran'],
    ['A concentration in **mol dm⁻³** tells you…', 'Kepekatan dalam **mol dm⁻³** memberitahu…'],
    [
      ['the number of moles of solute in 1 dm³ of solution', 'bilangan mol zat terlarut dalam 1 dm³ larutan'],
      ['the mass of solute in 1 dm³ of solution', 'jisim zat terlarut dalam 1 dm³ larutan'],
      ['the number of moles of water in 1 dm³', 'bilangan mol air dalam 1 dm³'],
      ['the mass of 1 dm³ of solution', 'jisim 1 dm³ larutan'],
    ],
    [
      ['Read the unit: **mol** per **dm³**.', 'Baca unitnya: **mol** per **dm³**.'],
      ['Mass per dm³ uses a different unit, **g dm⁻³**.', 'Jisim per dm³ menggunakan unit lain, **g dm⁻³**.'],
    ],
    ['mol dm⁻³ (molarity) = **moles of solute per dm³ of solution**. The mass of solute per dm³ is measured in **g dm⁻³**.', 'mol dm⁻³ (kemolaran) = **bilangan mol zat terlarut per dm³ larutan**. Jisim zat terlarut per dm³ diukur dalam **g dm⁻³**.']),

  q('b6_94', '6.5', 'refresh', ['6.5 Concentration in g dm⁻³', '6.5 Kepekatan dalam g dm⁻³'],
    ['**10 g** of sodium chloride is dissolved in water to make **250 cm³** of solution. What is the concentration in **g dm⁻³**?', '**10 g** natrium klorida dilarutkan dalam air untuk menyediakan **250 cm³** larutan. Berapakah kepekatannya dalam **g dm⁻³**?'],
    ['40 g dm⁻³', '2.5 g dm⁻³', '10 g dm⁻³', '0.04 g dm⁻³'],
    [
      ['Change **250 cm³** into dm³ first.', 'Tukar **250 cm³** kepada dm³ dahulu.'],
      ['g dm⁻³ = mass ÷ volume in dm³ = 10 ÷ 0.25', 'g dm⁻³ = jisim ÷ isi padu dalam dm³ = 10 ÷ 0.25'],
    ],
    ['250 cm³ = 0.25 dm³, so 10 ÷ 0.25 = **40 g dm⁻³**. **2.5** comes from dividing the wrong way round.', '250 cm³ = 0.25 dm³, jadi 10 ÷ 0.25 = **40 g dm⁻³**. **2.5** terhasil jika membahagi secara terbalik.'],
    {
      math: [{ expr: 'g dm⁻³ = {mass (g)}/{V (dm³)}' }],
      work: [{ expr: 'V = {250}/{1000} = 0.25 dm³' }, { expr: '{10}/{0.25} = 40 g dm⁻³' }],
    }),

  q('b6_95', '6.5', 'advance', ['6.5 g dm⁻³ to mol dm⁻³', '6.5 g dm⁻³ kepada mol dm⁻³'],
    ['Sulphuric acid has a concentration of **9.8 g dm⁻³**. What is its concentration in **mol dm⁻³**? [RAM: H = 1, O = 16, S = 32]', 'Asid sulfurik mempunyai kepekatan **9.8 g dm⁻³**. Berapakah kepekatannya dalam **mol dm⁻³**? [JAR: H = 1, O = 16, S = 32]'],
    ['0.1 mol dm⁻³', '960.4 mol dm⁻³', '10 mol dm⁻³', '1.0 mol dm⁻³'],
    [
      ['Work out the Mr of H₂SO₄ first.', 'Kira Mr H₂SO₄ dahulu.'],
      ['g → mol: **divide** by Mr (98).', 'g → mol: **bahagi** dengan Mr (98).'],
    ],
    ['Mr H₂SO₄ = 2(1) + 32 + 4(16) = 98, so 9.8 ÷ 98 = **0.1 mol dm⁻³**. **960.4** comes from multiplying instead of dividing.', 'Mr H₂SO₄ = 2(1) + 32 + 4(16) = 98, jadi 9.8 ÷ 98 = **0.1 mol dm⁻³**. **960.4** terhasil jika mendarab, bukan membahagi.'],
    {
      math: [{ expr: 'mol dm⁻³ = {g dm⁻³}/{Mr}' }],
      work: [{ expr: 'Mr H₂SO₄ = 2(1) + 32 + 4(16) = 98' }, { expr: '{9.8}/{98} = 0.1 mol dm⁻³' }],
    }),

  q('b6_96', '6.5', 'refresh', ['6.5 Number of Moles', '6.5 Bilangan Mol'],
    ['How many **moles** of NaOH are in **50 cm³** of **2.0 mol dm⁻³** NaOH?', 'Berapakah **bilangan mol** NaOH dalam **50 cm³** NaOH **2.0 mol dm⁻³**?'],
    ['0.1 mol', '100 mol', '0.025 mol', '25 mol'],
    [
      ['Use n = MV ÷ 1000 when V is in **cm³**.', 'Guna n = MV ÷ 1000 apabila V dalam **cm³**.'],
      ['n = (2.0 × 50) ÷ 1000', 'n = (2.0 × 50) ÷ 1000'],
    ],
    ['n = (2.0 × 50) ÷ 1000 = **0.1 mol**. **100** is what you get if you forget to divide by 1000.', 'n = (2.0 × 50) ÷ 1000 = **0.1 mol**. **100** terhasil jika terlupa membahagi dengan 1000.'],
    {
      math: [{ label: L('V in cm³', 'V dalam cm³'), expr: 'n = {MV}/{1000}' }],
      work: [{ expr: 'n = {2.0 × 50}/{1000} = 0.1 mol' }],
    }),

  q('b6_97', '6.5', 'advance', ['6.5 Mass of Solute', '6.5 Jisim Zat Terlarut'],
    ['What **mass** of KOH is in **500 cm³** of **0.2 mol dm⁻³** KOH? [RAM: K = 39, O = 16, H = 1]', 'Berapakah **jisim** KOH dalam **500 cm³** KOH **0.2 mol dm⁻³**? [JAR: K = 39, O = 16, H = 1]'],
    ['5.6 g', '56 g', '11.2 g', '0.1 g'],
    [
      ['Find the **moles** first, then turn them into grams.', 'Cari **bilangan mol** dahulu, kemudian tukar kepada gram.'],
      ['n = (0.2 × 500) ÷ 1000, and Mr KOH = 56.', 'n = (0.2 × 500) ÷ 1000, dan Mr KOH = 56.'],
    ],
    ['n = 0.1 mol, and 0.1 × 56 = **5.6 g**. **0.1** is the number of moles, not the mass.', 'n = 0.1 mol, dan 0.1 × 56 = **5.6 g**. **0.1** ialah bilangan mol, bukan jisim.'],
    {
      math: [{ expr: 'n = {MV}/{1000}' }, { expr: 'mass = n × Mr' }],
      work: [{ expr: 'n = {0.2 × 500}/{1000} = 0.1 mol' }, { expr: 'Mr KOH = 39 + 16 + 1 = 56' }, { expr: 'mass = 0.1 × 56 = 5.6 g' }],
    }),

  q('b6_98', '6.5', 'advance', ['6.5 Volume of Solution', '6.5 Isi Padu Larutan'],
    ['What **volume** of **0.5 mol dm⁻³** HCl contains **0.1 mol** of HCl?', 'Berapakah **isi padu** HCl **0.5 mol dm⁻³** yang mengandungi **0.1 mol** HCl?'],
    ['200 cm³', '50 cm³', '20 cm³', '5 cm³'],
    [
      ['Rearrange n = MV to find **V**.', 'Susun semula n = MV untuk mencari **V**.'],
      ['V = n ÷ M gives dm³. Then × 1000 for cm³.', 'V = n ÷ M memberi dm³. Kemudian × 1000 untuk cm³.'],
    ],
    ['V = 0.1 ÷ 0.5 = 0.2 dm³ = **200 cm³**. 50 cm³ comes from multiplying 0.1 × 0.5 instead of dividing.', 'V = 0.1 ÷ 0.5 = 0.2 dm³ = **200 cm³**. 50 cm³ terhasil jika mendarab 0.1 × 0.5, bukan membahagi.'],
    {
      math: [{ expr: 'V (dm³) = {n}/{M}' }],
      work: [{ expr: 'V = {0.1}/{0.5} = 0.2 dm³' }, { expr: '0.2 × 1000 = 200 cm³' }],
    }),

  q('b6_99', '6.5', 'refresh', ['6.5 Concentration from Moles', '6.5 Kepekatan daripada Mol'],
    ['**0.25 mol** of NaCl is dissolved to make **500 cm³** of solution. What is the concentration?', '**0.25 mol** NaCl dilarutkan untuk menyediakan **500 cm³** larutan. Berapakah kepekatannya?'],
    ['0.5 mol dm⁻³', '0.125 mol dm⁻³', '2.0 mol dm⁻³', '125 mol dm⁻³'],
    [
      ['M = n ÷ V, with V in **dm³**.', 'M = n ÷ V, dengan V dalam **dm³**.'],
      ['500 cm³ = 0.5 dm³', '500 cm³ = 0.5 dm³'],
    ],
    ['M = 0.25 ÷ 0.5 = **0.5 mol dm⁻³**. 0.125 comes from multiplying, and 2.0 from dividing the wrong way round.', 'M = 0.25 ÷ 0.5 = **0.5 mol dm⁻³**. 0.125 terhasil jika mendarab, dan 2.0 jika membahagi terbalik.'],
    {
      math: [{ expr: 'M = {n}/{V (dm³)}' }],
      work: [{ expr: 'V = {500}/{1000} = 0.5 dm³' }, { expr: 'M = {0.25}/{0.5} = 0.5 mol dm⁻³' }],
    }),

  q('b6_100', '6.5', 'refresh', ['6.5 Volume Units', '6.5 Unit Isi Padu'],
    ['What is **250 cm³** in **dm³**?', 'Berapakah **250 cm³** dalam **dm³**?'],
    ['0.25 dm³', '2.5 dm³', '25 dm³', '250 000 dm³'],
    [
      ['1 dm³ = **1000 cm³**.', '1 dm³ = **1000 cm³**.'],
      ['cm³ → dm³: divide by 1000.', 'cm³ → dm³: bahagi dengan 1000.'],
    ],
    ['250 ÷ 1000 = **0.25 dm³**. A dm³ is much bigger than a cm³, so the number must get **smaller**.', '250 ÷ 1000 = **0.25 dm³**. dm³ jauh lebih besar daripada cm³, jadi nombornya mesti menjadi **lebih kecil**.']),

  q('b6_101', '6.5', 'advance', ['6.5 Comparing Moles', '6.5 Membandingkan Mol'],
    ['Which solution contains the **most moles** of solute?', 'Larutan manakah mengandungi **paling banyak mol** zat terlarut?'],
    [
      ['100 cm³ of 2.0 mol dm⁻³', '100 cm³ 2.0 mol dm⁻³'],
      ['200 cm³ of 0.5 mol dm⁻³', '200 cm³ 0.5 mol dm⁻³'],
      ['500 cm³ of 0.1 mol dm⁻³', '500 cm³ 0.1 mol dm⁻³'],
      ['1000 cm³ of 0.1 mol dm⁻³', '1000 cm³ 0.1 mol dm⁻³'],
    ],
    [
      ['Work out n = MV ÷ 1000 for each one.', 'Kira n = MV ÷ 1000 bagi setiap satu.'],
      ['The biggest volume is not always the most moles.', 'Isi padu terbesar tidak semestinya paling banyak mol.'],
    ],
    ['The moles are **0.20**, 0.10, 0.05 and 0.10 mol, so **100 cm³ of 2.0 mol dm⁻³** has the most.', 'Bilangan mol ialah **0.20**, 0.10, 0.05 dan 0.10 mol, jadi **100 cm³ 2.0 mol dm⁻³** paling banyak.']),

  q('b6_102', '6.5', 'advance', ['6.5 Moles of Ions', '6.5 Bilangan Mol Ion'],
    ['How many moles of **H⁺ ions** are in **100 cm³** of **0.5 mol dm⁻³ H₂SO₄**?', 'Berapakah bilangan mol **ion H⁺** dalam **100 cm³ H₂SO₄ 0.5 mol dm⁻³**?'],
    ['0.1 mol', '0.05 mol', '0.025 mol', '1.0 mol'],
    [
      ['First find the moles of **acid**.', 'Cari bilangan mol **asid** dahulu.'],
      ['H₂SO₄ is diprotic: each mole gives **2 mol H⁺**.', 'H₂SO₄ dwibes: setiap mol memberi **2 mol H⁺**.'],
    ],
    ['Moles of H₂SO₄ = (0.5 × 100) ÷ 1000 = 0.05 mol. Each gives 2 H⁺, so **0.1 mol H⁺**. **0.05** is the acid, not the ions.', 'Mol H₂SO₄ = (0.5 × 100) ÷ 1000 = 0.05 mol. Setiap satu memberi 2 H⁺, jadi **0.1 mol H⁺**. **0.05** ialah asid, bukan ion.'],
    {
      math: [{ expr: 'n = {MV}/{1000}' }],
      work: [{ expr: 'n(H₂SO₄) = {0.5 × 100}/{1000} = 0.05 mol' }, { label: L('Diprotic → × 2', 'Dwibes → × 2'), expr: 'n(H⁺) = 2 × 0.05 = 0.1 mol' }],
    }),

  q('b6_103', '6.5', 'refresh', ['6.5 Mass from g dm⁻³', '6.5 Jisim daripada g dm⁻³'],
    ['A NaOH solution has a concentration of **20 g dm⁻³**. What mass of NaOH is in **250 cm³** of it?', 'Larutan NaOH mempunyai kepekatan **20 g dm⁻³**. Berapakah jisim NaOH dalam **250 cm³** larutan itu?'],
    ['5 g', '80 g', '20 g', '0.5 g'],
    [
      ['20 g dm⁻³ means 20 g in every **1000 cm³**.', '20 g dm⁻³ bermaksud 20 g dalam setiap **1000 cm³**.'],
      ['250 cm³ is a **quarter** of 1000 cm³.', '250 cm³ ialah **suku** daripada 1000 cm³.'],
    ],
    ['mass = 20 × 0.25 = **5 g**. 80 g would be dividing by 0.25 instead of multiplying.', 'jisim = 20 × 0.25 = **5 g**. 80 g terhasil jika membahagi dengan 0.25, bukan mendarab.'],
    {
      math: [{ expr: 'mass = g dm⁻³ × V (dm³)' }],
      work: [{ expr: 'mass = 20 × 0.25 = 5 g' }],
    }),

  q('b6_104', '6.5', 'advance', ['6.5 Molarity from Mass', '6.5 Kemolaran daripada Jisim'],
    ['**5.3 g** of sodium carbonate, Na₂CO₃, is dissolved to make **500 cm³** of solution. What is the concentration in mol dm⁻³? [RAM: Na = 23, C = 12, O = 16]', '**5.3 g** natrium karbonat, Na₂CO₃, dilarutkan untuk menyediakan **500 cm³** larutan. Berapakah kepekatannya dalam mol dm⁻³? [JAR: Na = 23, C = 12, O = 16]'],
    ['0.1 mol dm⁻³', '0.05 mol dm⁻³', '10.6 mol dm⁻³', '0.025 mol dm⁻³'],
    [
      ['Mr Na₂CO₃ = 2(23) + 12 + 3(16)', 'Mr Na₂CO₃ = 2(23) + 12 + 3(16)'],
      ['grams → moles → divide by volume in dm³.', 'gram → mol → bahagi dengan isi padu dalam dm³.'],
    ],
    ['Mr = 106, so n = 5.3 ÷ 106 = 0.05 mol, and 0.05 ÷ 0.5 = **0.1 mol dm⁻³**. **0.05** is the moles, not the concentration.', 'Mr = 106, jadi n = 5.3 ÷ 106 = 0.05 mol, dan 0.05 ÷ 0.5 = **0.1 mol dm⁻³**. **0.05** ialah bilangan mol, bukan kepekatan.'],
    {
      math: [{ expr: 'n = {mass}/{Mr}' }, { expr: 'M = {n}/{V (dm³)}' }],
      work: [{ expr: 'Mr = 2(23) + 12 + 3(16) = 106' }, { expr: 'n = {5.3}/{106} = 0.05 mol' }, { expr: 'M = {0.05}/{0.5} = 0.1 mol dm⁻³' }],
    }),

  q('b6_105', '6.5', 'advance', ['6.5 Matching Concentration', '6.5 Memadankan Kepekatan'],
    ['Which solution of NaOH has a concentration of **2.0 mol dm⁻³**? [Mr NaOH = 40]', 'Larutan NaOH manakah mempunyai kepekatan **2.0 mol dm⁻³**? [Mr NaOH = 40]'],
    [
      ['80 g NaOH in 1 dm³ of solution', '80 g NaOH dalam 1 dm³ larutan'],
      ['40 g NaOH in 1 dm³ of solution', '40 g NaOH dalam 1 dm³ larutan'],
      ['80 g NaOH in 2 dm³ of solution', '80 g NaOH dalam 2 dm³ larutan'],
      ['2 g NaOH in 1 dm³ of solution', '2 g NaOH dalam 1 dm³ larutan'],
    ],
    [
      ['2.0 mol dm⁻³ means **2 mol in each dm³**.', '2.0 mol dm⁻³ bermaksud **2 mol dalam setiap dm³**.'],
      ['How many grams is 2 mol of NaOH?', 'Berapa gram 2 mol NaOH?'],
    ],
    ['2 mol × 40 = 80 g, so **80 g in 1 dm³** is 2.0 mol dm⁻³. 40 g in 1 dm³ and 80 g in 2 dm³ are both only 1.0 mol dm⁻³.', '2 mol × 40 = 80 g, jadi **80 g dalam 1 dm³** ialah 2.0 mol dm⁻³. 40 g dalam 1 dm³ dan 80 g dalam 2 dm³ hanya 1.0 mol dm⁻³.']),

  /* ======================= 6.6 Standard solution ======================= */
  q('b6_106', '6.6', 'refresh', ['6.6 Standard Solution', '6.6 Larutan Piawai'],
    ['A **standard solution** is a solution…', '**Larutan piawai** ialah larutan…'],
    [
      ['whose concentration is accurately known', 'yang kepekatannya diketahui dengan tepat'],
      ['that is neutral', 'yang neutral'],
      ['that is saturated', 'yang tepu'],
      ['made only from distilled water', 'yang dibuat daripada air suling sahaja'],
    ],
    [
      ['A standard is something you **compare against**.', 'Piawai ialah sesuatu yang **dijadikan rujukan**.'],
      ['So what must we know very exactly?', 'Jadi apa yang mesti diketahui dengan tepat?'],
    ],
    ['A standard solution has an **accurately known concentration**, so it can be used in titrations to find unknown concentrations.', 'Larutan piawai mempunyai **kepekatan yang diketahui dengan tepat**, jadi ia boleh digunakan dalam pentitratan untuk mencari kepekatan yang tidak diketahui.']),

  q('b6_107', '6.6', 'refresh', ['6.6 Preparation Steps', '6.6 Langkah Penyediaan'],
    ['Why are the **beaker and filter funnel rinsed** with distilled water, with the rinsings poured into the volumetric flask?', 'Mengapakah **bikar dan corong turas dibilas** dengan air suling, dan air bilasan dituang ke dalam kelalang volumetrik?'],
    [
      ['So that all the solute goes into the flask', 'Supaya semua zat terlarut masuk ke dalam kelalang'],
      ['To cool the solution down', 'Untuk menyejukkan larutan'],
      ['To clean the beaker for the next experiment', 'Untuk membersihkan bikar bagi eksperimen seterusnya'],
      ['To remove impurities from the solute', 'Untuk menyingkirkan bendasing daripada zat terlarut'],
    ],
    [
      ['Some solid or solution can **stick** to the beaker and funnel.', 'Sebahagian pepejal atau larutan boleh **melekat** pada bikar dan corong.'],
      ['If it is left behind, is the concentration still exact?', 'Jika ia tertinggal, adakah kepekatan masih tepat?'],
    ],
    ['Rinsing makes sure **all of the weighed solute** ends up in the flask. Otherwise the concentration would be **lower** than calculated.', 'Pembilasan memastikan **semua zat terlarut yang ditimbang** masuk ke dalam kelalang. Jika tidak, kepekatan akan **lebih rendah** daripada yang dikira.']),

  q('b6_108', '6.6', 'refresh', ['6.6 Calibration Mark', '6.6 Tanda Senggatan'],
    ['When topping up a volumetric flask, distilled water is added until…', 'Semasa menambah air ke dalam kelalang volumetrik, air suling ditambah sehingga…'],
    [
      ['the bottom of the meniscus is on the calibration mark', 'bahagian bawah meniskus berada pada tanda senggatan'],
      ['the top of the meniscus is on the calibration mark', 'bahagian atas meniskus berada pada tanda senggatan'],
      ['the flask is completely full', 'kelalang penuh sepenuhnya'],
      ['the solid starts to dissolve', 'pepejal mula larut'],
    ],
    [
      ['Water curves **down** in the neck of the flask.', 'Air melengkung **ke bawah** di leher kelalang.'],
      ['Read it at **eye level**, using the lowest point.', 'Baca pada **paras mata**, menggunakan titik paling rendah.'],
    ],
    ['For water and colourless solutions, the **bottom of the meniscus** must sit on the calibration mark, read at eye level. Use a dropper for the last few drops.', 'Bagi air dan larutan tanpa warna, **bahagian bawah meniskus** mesti berada pada tanda senggatan, dibaca pada paras mata. Guna penitis untuk beberapa titik terakhir.']),

  q('b6_109', '6.6', 'refresh', ['6.6 Mixing', '6.6 Mencampur'],
    ['Why is the volumetric flask **stoppered and turned upside down** several times at the end?', 'Mengapakah kelalang volumetrik **disumbat dan diterbalikkan** beberapa kali di akhir penyediaan?'],
    [
      ['To make the solution uniform', 'Supaya larutan menjadi seragam'],
      ['To let gas escape', 'Untuk membebaskan gas'],
      ['To cool the solution', 'Untuk menyejukkan larutan'],
      ['To check for leaks', 'Untuk memeriksa kebocoran'],
    ],
    [
      ['The water just added sits on **top** of the solution.', 'Air yang baru ditambah berada di **atas** larutan.'],
      ['We want the same concentration in every part.', 'Kita mahu kepekatan yang sama di setiap bahagian.'],
    ],
    ['Inverting mixes the solution so it is **uniform (homogeneous)**: every part has the same concentration.', 'Menterbalikkan kelalang mencampurkan larutan supaya **seragam (homogen)**: setiap bahagian mempunyai kepekatan yang sama.']),

  q('b6_110', '6.6', 'refresh', ['6.6 Apparatus for Dilution', '6.6 Radas Pencairan'],
    ['Which apparatus is used to measure exactly **25.0 cm³** of stock solution for a dilution?', 'Radas manakah digunakan untuk menyukat tepat **25.0 cm³** larutan stok bagi pencairan?'],
    [
      ['Pipette', 'Pipet'],
      ['Beaker', 'Bikar'],
      ['Conical flask', 'Kelalang kon'],
      ['Test tube', 'Tabung uji'],
    ],
    [
      ['You need a **fixed, exact** volume.', 'Kamu perlukan isi padu yang **tetap dan tepat**.'],
      ['It is filled using a pipette filler.', 'Ia diisi menggunakan pengisi pipet.'],
    ],
    ['A **pipette** delivers one exact volume, such as 25.0 cm³. Beakers, conical flasks and test tubes are far too inaccurate for a standard solution.', '**Pipet** menghantar satu isi padu yang tepat, seperti 25.0 cm³. Bikar, kelalang kon dan tabung uji terlalu tidak tepat untuk larutan piawai.']),

  q('b6_111', '6.6', 'advance', ['6.6 Mass for a Standard Solution', '6.6 Jisim untuk Larutan Piawai'],
    ['What mass of sodium carbonate, Na₂CO₃, is needed to make **250 cm³** of **0.2 mol dm⁻³** solution? [Mr Na₂CO₃ = 106]', 'Berapakah jisim natrium karbonat, Na₂CO₃, yang diperlukan untuk menyediakan **250 cm³** larutan **0.2 mol dm⁻³**? [Mr Na₂CO₃ = 106]'],
    ['5.3 g', '21.2 g', '0.05 g', '26.5 g'],
    [
      ['First find the **moles** needed.', 'Cari **bilangan mol** yang diperlukan dahulu.'],
      ['n = (0.2 × 250) ÷ 1000, then × 106.', 'n = (0.2 × 250) ÷ 1000, kemudian × 106.'],
    ],
    ['n = 0.05 mol and 0.05 × 106 = **5.3 g**. **21.2 g** would make a full 1 dm³.', 'n = 0.05 mol dan 0.05 × 106 = **5.3 g**. **21.2 g** untuk 1 dm³ penuh.'],
    {
      math: [{ expr: 'n = {MV}/{1000}' }, { expr: 'mass = n × Mr' }],
      work: [{ expr: 'n = {0.2 × 250}/{1000} = 0.05 mol' }, { expr: 'mass = 0.05 × 106 = 5.3 g' }],
    }),

  q('b6_112', '6.6', 'advance', ['6.6 Dilution: Final Volume', '6.6 Pencairan: Isi Padu Akhir'],
    ['**50 cm³** of **1.0 mol dm⁻³** HCl is diluted to **0.2 mol dm⁻³**. What is the **final volume**?', '**50 cm³** HCl **1.0 mol dm⁻³** dicairkan kepada **0.2 mol dm⁻³**. Berapakah **isi padu akhir**?'],
    ['250 cm³', '200 cm³', '10 cm³', '50 cm³'],
    [
      ['Use M₁V₁ = M₂V₂ and solve for **V₂**.', 'Guna M₁V₁ = M₂V₂ dan cari **V₂**.'],
      ['(1.0)(50) = (0.2)(V₂)', '(1.0)(50) = (0.2)(V₂)'],
    ],
    ['V₂ = 50 ÷ 0.2 = **250 cm³**. Diluting makes the volume **bigger**, so 10 cm³ cannot be right.', 'V₂ = 50 ÷ 0.2 = **250 cm³**. Pencairan menjadikan isi padu **lebih besar**, jadi 10 cm³ tidak mungkin betul.'],
    {
      math: [{ label: L('Dilution', 'Pencairan'), expr: 'M₁V₁ = M₂V₂' }],
      work: [{ expr: '(1.0)(50) = (0.2)(V₂)' }, { expr: 'V₂ = {50}/{0.2} = 250 cm³' }],
    }),

  q('b6_113', '6.6', 'repair', ['6.6 Dilution: Water Added', '6.6 Pencairan: Air Ditambah'],
    ['**50 cm³** of **1.0 mol dm⁻³** HCl is diluted to **0.2 mol dm⁻³**. How much **water** must be added?', '**50 cm³** HCl **1.0 mol dm⁻³** dicairkan kepada **0.2 mol dm⁻³**. Berapakah isi padu **air** yang perlu ditambah?'],
    ['200 cm³', '250 cm³', '50 cm³', '10 cm³'],
    [
      ['First find the **final** volume with M₁V₁ = M₂V₂.', 'Cari isi padu **akhir** dahulu dengan M₁V₁ = M₂V₂.'],
      ['Water added = final volume − starting volume.', 'Air ditambah = isi padu akhir − isi padu asal.'],
    ],
    ['The final volume is 250 cm³, and you already have 50 cm³, so add **250 − 50 = 200 cm³** of water. **250 cm³** is the final volume, not the water added.', 'Isi padu akhir ialah 250 cm³, dan sudah ada 50 cm³, jadi tambah **250 − 50 = 200 cm³** air. **250 cm³** ialah isi padu akhir, bukan air yang ditambah.'],
    {
      math: [{ expr: 'M₁V₁ = M₂V₂' }],
      work: [{ expr: 'V₂ = {1.0 × 50}/{0.2} = 250 cm³' }, { expr: 'water = 250 − 50 = 200 cm³' }],
    }),

  q('b6_114', '6.6', 'refresh', ['6.6 Concentration after Dilution', '6.6 Kepekatan selepas Pencairan'],
    ['**100 cm³** of **0.5 mol dm⁻³** NaOH is diluted with water to **500 cm³**. What is the new concentration?', '**100 cm³** NaOH **0.5 mol dm⁻³** dicairkan dengan air hingga **500 cm³**. Berapakah kepekatan baharu?'],
    ['0.1 mol dm⁻³', '2.5 mol dm⁻³', '0.25 mol dm⁻³', '0.5 mol dm⁻³'],
    [
      ['Diluting makes the concentration **lower**.', 'Pencairan menjadikan kepekatan **lebih rendah**.'],
      ['(0.5)(100) = (M₂)(500)', '(0.5)(100) = (M₂)(500)'],
    ],
    ['M₂ = 50 ÷ 500 = **0.1 mol dm⁻³**. 2.5 is higher than the start, which is impossible after adding water.', 'M₂ = 50 ÷ 500 = **0.1 mol dm⁻³**. 2.5 lebih tinggi daripada asal, yang mustahil selepas menambah air.'],
    {
      math: [{ expr: 'M₁V₁ = M₂V₂' }],
      work: [{ expr: '(0.5)(100) = (M₂)(500)' }, { expr: 'M₂ = {50}/{500} = 0.1 mol dm⁻³' }],
    }),

  q('b6_115', '6.6', 'repair', ['6.6 Errors', '6.6 Ralat'],
    ['A student adds water **above** the calibration mark of the volumetric flask. How does this affect the concentration?', 'Seorang murid menambah air **melebihi** tanda senggatan kelalang volumetrik. Bagaimanakah ini mempengaruhi kepekatan?'],
    [
      ['It is lower than intended', 'Lebih rendah daripada yang dikehendaki'],
      ['It is higher than intended', 'Lebih tinggi daripada yang dikehendaki'],
      ['It is not affected', 'Tidak terjejas'],
      ['It becomes zero', 'Menjadi sifar'],
    ],
    [
      ['The moles of solute stay the same.', 'Bilangan mol zat terlarut kekal sama.'],
      ['But the **volume** is now bigger. M = n ÷ V.', 'Tetapi **isi padu** kini lebih besar. M = n ÷ V.'],
    ],
    ['Same moles in a **bigger volume** gives a **lower concentration**. The solution must be thrown away and made again — you cannot remove the extra water.', 'Mol yang sama dalam **isi padu lebih besar** memberi **kepekatan lebih rendah**. Larutan itu mesti dibuang dan disediakan semula — air berlebihan tidak boleh dikeluarkan.']),

  q('b6_116', '6.6', 'advance', ['6.6 Choosing the Solute', '6.6 Memilih Zat Terlarut'],
    ['Why is solid **sodium hydroxide** not ideal for preparing an **accurate** standard solution by weighing?', 'Mengapakah pepejal **natrium hidroksida** kurang sesuai untuk menyediakan larutan piawai yang **tepat** melalui penimbangan?'],
    [
      ['It absorbs water vapour and CO₂ from the air', 'Ia menyerap wap air dan CO₂ daripada udara'],
      ['It does not dissolve in water', 'Ia tidak larut dalam air'],
      ['It is coloured', 'Ia berwarna'],
      ['It reacts with glass immediately', 'Ia bertindak balas dengan kaca serta-merta'],
    ],
    [
      ['Leave NaOH pellets out and they become **wet and sticky**.', 'Biarkan ketulan NaOH terdedah dan ia menjadi **basah dan melekit**.'],
      ['Then is the mass on the balance all NaOH?', 'Adakah jisim pada penimbang itu semuanya NaOH?'],
    ],
    ['NaOH **absorbs water and CO₂** from the air, so the weighed mass is not pure NaOH and the concentration is not exact. NaOH solutions are usually standardised by titration instead.', 'NaOH **menyerap air dan CO₂** daripada udara, jadi jisim yang ditimbang bukan NaOH tulen dan kepekatannya tidak tepat. Larutan NaOH biasanya dipiawaikan melalui pentitratan.']),

  q('b6_117', '6.6', 'refresh', ['6.6 Order of Steps', '6.6 Urutan Langkah'],
    ['Arrange the steps to prepare a standard solution: **P** dissolve the solid in a little water in a beaker, **Q** weigh the solid, **R** transfer the solution into a volumetric flask, **S** top up with water to the mark.', 'Susun langkah menyediakan larutan piawai: **P** larutkan pepejal dalam sedikit air di dalam bikar, **Q** timbang pepejal, **R** pindahkan larutan ke dalam kelalang volumetrik, **S** tambah air hingga tanda senggatan.'],
    ['Q, P, R, S', 'P, Q, R, S', 'Q, R, S, P', 'R, Q, P, S'],
    [
      ['What must you know before anything goes into water?', 'Apa yang mesti diketahui sebelum apa-apa dimasukkan ke dalam air?'],
      ['Topping up to the mark is always **last**.', 'Menambah air hingga tanda senggatan sentiasa **terakhir**.'],
    ],
    ['**Weigh** (Q) → **dissolve** in a beaker (P) → **transfer** with rinsings (R) → **top up** to the mark and shake (S).', '**Timbang** (Q) → **larutkan** dalam bikar (P) → **pindahkan** bersama air bilasan (R) → **tambah air** hingga tanda senggatan dan goncang (S).']),

  q('b6_118', '6.6', 'refresh', ['6.6 Dilution', '6.6 Pencairan'],
    ['**25.0 cm³** of **2.0 mol dm⁻³** H₂SO₄ is made up to **250 cm³** with water. What is the new concentration?', '**25.0 cm³** H₂SO₄ **2.0 mol dm⁻³** dicairkan dengan air hingga **250 cm³**. Berapakah kepekatan baharu?'],
    ['0.2 mol dm⁻³', '20 mol dm⁻³', '0.02 mol dm⁻³', '2.0 mol dm⁻³'],
    [
      ['The volume becomes **10 times** bigger.', 'Isi padu menjadi **10 kali** lebih besar.'],
      ['So the concentration becomes 10 times **smaller**.', 'Jadi kepekatan menjadi 10 kali **lebih kecil**.'],
    ],
    ['(2.0)(25.0) = (M₂)(250), so M₂ = **0.2 mol dm⁻³**. A 10× bigger volume means a 10× lower concentration.', '(2.0)(25.0) = (M₂)(250), jadi M₂ = **0.2 mol dm⁻³**. Isi padu 10× lebih besar bermaksud kepekatan 10× lebih rendah.'],
    {
      math: [{ expr: 'M₁V₁ = M₂V₂' }],
      work: [{ expr: '(2.0)(25.0) = (M₂)(250)' }, { expr: 'M₂ = {50}/{250} = 0.2 mol dm⁻³' }],
    }),

  /* ======================= 6.7 Neutralisation ======================= */
  q('b6_119', '6.7', 'refresh', ['6.7 Neutralisation', '6.7 Peneutralan'],
    ['**Neutralisation** is a reaction between…', '**Peneutralan** ialah tindak balas antara…'],
    [
      ['an acid and a base to form salt and water only', 'asid dan bes untuk menghasilkan garam dan air sahaja'],
      ['an acid and a metal to form salt and hydrogen', 'asid dan logam untuk menghasilkan garam dan hidrogen'],
      ['two salts to form a precipitate', 'dua garam untuk membentuk mendakan'],
      ['a base and water to form an alkali', 'bes dan air untuk membentuk alkali'],
    ],
    [
      ['"Neutral" means the acid and the base **cancel out**.', '"Neutral" bermaksud asid dan bes **saling meneutralkan**.'],
      ['What are the **only** two products?', 'Apakah **dua** hasil sahaja?'],
    ],
    ['Neutralisation: **acid + base → salt + water only**. Acid + metal also gives a salt, but with hydrogen, so it is not neutralisation.', 'Peneutralan: **asid + bes → garam + air sahaja**. Asid + logam juga memberi garam, tetapi bersama hidrogen, jadi ia bukan peneutralan.']),

  q('b6_120', '6.7', 'refresh', ['6.7 Neutralisation in Daily Life', '6.7 Peneutralan dalam Kehidupan'],
    ['A **bee sting** is acidic. What can be put on it to ease the pain?', '**Sengatan lebah** berasid. Apakah yang boleh disapu untuk melegakan kesakitan?'],
    [
      ['Baking soda (sodium hydrogen carbonate)', 'Soda penaik (natrium hidrogen karbonat)'],
      ['Vinegar', 'Cuka'],
      ['Lemon juice', 'Jus lemon'],
      ['Dilute hydrochloric acid', 'Asid hidroklorik cair'],
    ],
    [
      ['To neutralise an **acid**, use a mild **base**.', 'Untuk meneutralkan **asid**, guna **bes** lemah.'],
      ['Vinegar and lemon juice are both acidic.', 'Cuka dan jus lemon kedua-duanya berasid.'],
    ],
    ['**Baking soda** is a mild base that neutralises the acid. Vinegar is used for **wasp** stings, which are alkaline.', '**Soda penaik** ialah bes lemah yang meneutralkan asid. Cuka digunakan untuk sengatan **tebuan**, yang beralkali.']),

  q('b6_121', '6.7', 'refresh', ['6.7 Antacids', '6.7 Antasid'],
    ['Stomach pain caused by **too much stomach acid** is treated with…', 'Sakit perut akibat **asid perut berlebihan** dirawat dengan…'],
    [
      ['magnesium hydroxide (an antacid)', 'magnesium hidroksida (antasid)'],
      ['ethanoic acid', 'asid etanoik'],
      ['sodium chloride', 'natrium klorida'],
      ['dilute sulphuric acid', 'asid sulfurik cair'],
    ],
    [
      ['Stomach acid is **HCl**. We need to neutralise it.', 'Asid perut ialah **HCl**. Kita perlu meneutralkannya.'],
      ['Which option is a **base**?', 'Pilihan manakah **bes**?'],
    ],
    ['**Magnesium hydroxide** is a weak base that neutralises excess HCl in the stomach: `Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O`.', '**Magnesium hidroksida** ialah bes lemah yang meneutralkan HCl berlebihan dalam perut: `Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O`.']),

  q('b6_122', '6.7', 'refresh', ['6.7 Titration Apparatus', '6.7 Radas Pentitratan'],
    ['In a titration, which apparatus is used to add the acid **gradually** to the alkali?', 'Dalam pentitratan, radas manakah digunakan untuk menambah asid **sedikit demi sedikit** kepada alkali?'],
    [
      ['Burette', 'Buret'],
      ['Pipette', 'Pipet'],
      ['Volumetric flask', 'Kelalang volumetrik'],
      ['Measuring cylinder', 'Silinder penyukat'],
    ],
    [
      ['It has a **tap** to control the flow.', 'Ia mempunyai **pili** untuk mengawal aliran.'],
      ['The pipette measures the alkali into the flask.', 'Pipet menyukat alkali ke dalam kelalang.'],
    ],
    ['A **burette** has a tap and a scale, so you can add acid drop by drop and read the exact volume used. The pipette measures the fixed volume of alkali.', '**Buret** mempunyai pili dan skala, jadi asid boleh ditambah titis demi titis dan isi padu yang digunakan dibaca dengan tepat. Pipet menyukat isi padu alkali yang tetap.']),

  q('b6_123', '6.7', 'refresh', ['6.7 End Point', '6.7 Takat Akhir'],
    ['The **end point** of a titration is when…', '**Takat akhir** pentitratan ialah apabila…'],
    [
      ['the indicator changes colour, showing neutralisation is complete', 'penunjuk berubah warna, menunjukkan peneutralan lengkap'],
      ['all the water has evaporated', 'semua air telah tersejat'],
      ['a precipitate forms', 'mendakan terbentuk'],
      ['the burette is empty', 'buret kosong'],
    ],
    [
      ['How do you **see** that the acid and alkali have exactly reacted?', 'Bagaimanakah kamu **melihat** bahawa asid dan alkali telah bertindak balas tepat?'],
      ['Think of phenolphthalein in the flask.', 'Fikirkan fenolftalein dalam kelalang.'],
    ],
    ['At the end point the **indicator changes colour**, which shows the acid has **exactly neutralised** the alkali. The burette reading at that moment is recorded.', 'Pada takat akhir **penunjuk berubah warna**, menunjukkan asid telah **meneutralkan alkali dengan tepat**. Bacaan buret pada ketika itu direkodkan.']),

  q('b6_124', '6.7', 'advance', ['6.7 Titration Calculation', '6.7 Pengiraan Pentitratan'],
    ['**20.0 cm³** of **0.1 mol dm⁻³** HCl neutralises **25.0 cm³** of NaOH. What is the concentration of the NaOH?', '**20.0 cm³** HCl **0.1 mol dm⁻³** meneutralkan **25.0 cm³** NaOH. Berapakah kepekatan NaOH?'],
    ['0.08 mol dm⁻³', '0.125 mol dm⁻³', '0.1 mol dm⁻³', '0.8 mol dm⁻³'],
    [
      ['HCl + NaOH → NaCl + H₂O: the ratio is **1 : 1**.', 'HCl + NaOH → NaCl + H₂O: nisbahnya **1 : 1**.'],
      ['(0.1 × 20.0) ÷ (M(NaOH) × 25.0) = 1 ÷ 1', '(0.1 × 20.0) ÷ (M(NaOH) × 25.0) = 1 ÷ 1'],
    ],
    ['M(NaOH) = (0.1 × 20.0) ÷ 25.0 = **0.08 mol dm⁻³**. **0.125** comes from swapping the two volumes.', 'M(NaOH) = (0.1 × 20.0) ÷ 25.0 = **0.08 mol dm⁻³**. **0.125** terhasil jika kedua-dua isi padu ditukar ganti.'],
    {
      math: [{ eq: 'HCl + NaOH → NaCl + H₂O' }, { label: L('Titration (acid a, alkali b)', 'Pentitratan (asid a, alkali b)'), expr: '{M_aV_a}/{M_bV_b} = {a}/{b}' }],
      work: [{ label: L('a = 1, b = 1', 'a = 1, b = 1'), expr: '{0.1 × 20.0}/{M_b × 25.0} = {1}/{1}' }, { expr: 'M_b = {2.0}/{25.0} = 0.08 mol dm⁻³' }],
    }),

  q('b6_125', '6.7', 'advance', ['6.7 Titration with a Diprotic Acid', '6.7 Pentitratan Asid Dwibes'],
    ['What volume of **0.25 mol dm⁻³ H₂SO₄** is needed to neutralise **20.0 cm³** of **0.5 mol dm⁻³ KOH**?', 'Berapakah isi padu **H₂SO₄ 0.25 mol dm⁻³** yang diperlukan untuk meneutralkan **20.0 cm³ KOH 0.5 mol dm⁻³**?'],
    ['20.0 cm³', '40.0 cm³', '10.0 cm³', '80.0 cm³'],
    [
      ['H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O: **a = 1, b = 2**.', 'H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O: **a = 1, b = 2**.'],
      ['(0.25 × Vₐ) ÷ (0.5 × 20.0) = 1 ÷ 2', '(0.25 × Vₐ) ÷ (0.5 × 20.0) = 1 ÷ 2'],
    ],
    ['0.25 × Vₐ = 5.0, so **Vₐ = 20.0 cm³**. **40.0 cm³** comes from forgetting the **1 : 2** ratio.', '0.25 × Vₐ = 5.0, jadi **Vₐ = 20.0 cm³**. **40.0 cm³** terhasil jika terlupa nisbah **1 : 2**.'],
    {
      math: [{ eq: 'H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O' }, { label: L('Titration (acid a, alkali b)', 'Pentitratan (asid a, alkali b)'), expr: '{M_aV_a}/{M_bV_b} = {a}/{b}' }],
      work: [{ label: L('a = 1, b = 2', 'a = 1, b = 2'), expr: '{0.25 × V_a}/{0.5 × 20.0} = {1}/{2}' }, { expr: '0.25 × V_a = 5.0' }, { expr: 'V_a = 20.0 cm³' }],
    }),

  q('b6_126', '6.7', 'refresh', ['6.7 Mole Ratio', '6.7 Nisbah Mol'],
    ['In the reaction **H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O**, what is the mole ratio of **acid : alkali**?', 'Dalam tindak balas **H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O**, apakah nisbah mol **asid : alkali**?'],
    ['1 : 2', '2 : 1', '1 : 1', '1 : 4'],
    [
      ['Read the numbers in front of each formula.', 'Baca nombor di hadapan setiap formula.'],
      ['No number means **1**.', 'Tiada nombor bermaksud **1**.'],
    ],
    ['**1** mol H₂SO₄ reacts with **2** mol KOH, so acid : alkali = **1 : 2**. The ratio comes from the coefficients, not the number of atoms.', '**1** mol H₂SO₄ bertindak balas dengan **2** mol KOH, jadi asid : alkali = **1 : 2**. Nisbah datang daripada pekali, bukan bilangan atom.']),

  q('b6_127', '6.7', 'advance', ['6.7 Finding Acid Concentration', '6.7 Mencari Kepekatan Asid'],
    ['**25.0 cm³** of H₂SO₄ is exactly neutralised by **20.0 cm³** of **0.5 mol dm⁻³** NaOH. What is the concentration of the acid?', '**25.0 cm³** H₂SO₄ dineutralkan tepat oleh **20.0 cm³** NaOH **0.5 mol dm⁻³**. Berapakah kepekatan asid itu?'],
    ['0.2 mol dm⁻³', '0.4 mol dm⁻³', '0.8 mol dm⁻³', '0.1 mol dm⁻³'],
    [
      ['H₂SO₄ + 2NaOH: **a = 1, b = 2**.', 'H₂SO₄ + 2NaOH: **a = 1, b = 2**.'],
      ['(Mₐ × 25.0) ÷ (0.5 × 20.0) = 1 ÷ 2', '(Mₐ × 25.0) ÷ (0.5 × 20.0) = 1 ÷ 2'],
    ],
    ['Mₐ × 25.0 = 5.0, so **Mₐ = 0.2 mol dm⁻³**. **0.4** is what you get if you ignore the **1 : 2** ratio.', 'Mₐ × 25.0 = 5.0, jadi **Mₐ = 0.2 mol dm⁻³**. **0.4** terhasil jika nisbah **1 : 2** diabaikan.'],
    {
      math: [{ eq: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O' }, { label: L('Titration (acid a, alkali b)', 'Pentitratan (asid a, alkali b)'), expr: '{M_aV_a}/{M_bV_b} = {a}/{b}' }],
      work: [{ label: L('a = 1, b = 2', 'a = 1, b = 2'), expr: '{M_a × 25.0}/{0.5 × 20.0} = {1}/{2}' }, { expr: 'M_a × 25.0 = 5.0' }, { expr: 'M_a = 0.2 mol dm⁻³' }],
    }),

  q('b6_128', '6.7', 'refresh', ['6.7 Titration Technique', '6.7 Teknik Pentitratan'],
    ['Why is a **white tile** placed under the conical flask during a titration?', 'Mengapakah **jubin putih** diletakkan di bawah kelalang kon semasa pentitratan?'],
    [
      ['To see the colour change clearly', 'Untuk melihat perubahan warna dengan jelas'],
      ['To keep the flask cool', 'Untuk menyejukkan kelalang'],
      ['To stop the solution from spilling', 'Untuk mengelakkan larutan tertumpah'],
      ['To speed up the reaction', 'Untuk mempercepatkan tindak balas'],
    ],
    [
      ['The end point is spotted by **colour**.', 'Takat akhir dikesan melalui **warna**.'],
      ['A white background makes faint colours easier to see.', 'Latar putih memudahkan warna pudar dilihat.'],
    ],
    ['The white tile gives a **clear background**, so the faint colour change of the indicator at the end point is easy to spot.', 'Jubin putih memberi **latar yang jelas**, jadi perubahan warna penunjuk yang pudar pada takat akhir mudah dikesan.']),

  q('b6_129', '6.7', 'refresh', ['6.7 Treating Acidic Waste', '6.7 Merawat Sisa Berasid'],
    ['A factory’s waste water is **acidic**. What is the best way to treat it before it goes into a river?', 'Air sisa sebuah kilang **berasid**. Apakah cara terbaik untuk merawatnya sebelum dialirkan ke sungai?'],
    [
      ['Add lime or limestone to neutralise it', 'Tambah kapur atau batu kapur untuk meneutralkannya'],
      ['Add sulphuric acid', 'Tambah asid sulfurik'],
      ['Add sodium chloride', 'Tambah natrium klorida'],
      ['Heat it until it boils', 'Panaskan hingga mendidih'],
    ],
    [
      ['Acid needs a **base** to cancel it.', 'Asid memerlukan **bes** untuk meneutralkannya.'],
      ['Which option is cheap and basic?', 'Pilihan manakah murah dan bersifat bes?'],
    ],
    ['**Lime** (Ca(OH)₂ or CaO) or **limestone** (CaCO₃) is cheap and neutralises the acid. Adding more acid makes it worse, and NaCl is neutral.', '**Kapur** (Ca(OH)₂ atau CaO) atau **batu kapur** (CaCO₃) murah dan meneutralkan asid. Menambah asid memburukkan keadaan, dan NaCl neutral.']),

  q('b6_130', '6.7', 'refresh', ['6.7 Heat of Neutralisation', '6.7 Haba Peneutralan'],
    ['Dilute HCl is mixed with dilute NaOH. What happens to the **temperature** of the mixture?', 'HCl cair dicampurkan dengan NaOH cair. Apakah yang berlaku kepada **suhu** campuran?'],
    [
      ['It rises', 'Meningkat'],
      ['It falls', 'Menurun'],
      ['It stays the same', 'Kekal sama'],
      ['It drops to 0 °C', 'Turun ke 0 °C'],
    ],
    [
      ['Neutralisation **releases** heat.', 'Peneutralan **membebaskan** haba.'],
      ['This kind of reaction is called **exothermic**.', 'Tindak balas jenis ini dipanggil **eksotermik**.'],
    ],
    ['Neutralisation is **exothermic**: heat is given out, so the temperature **rises**. That is why the flask feels warm.', 'Peneutralan ialah tindak balas **eksotermik**: haba dibebaskan, jadi suhu **meningkat**. Sebab itu kelalang terasa suam.']),

  q('b6_131', '6.7', 'advance', ['6.7 Titration with Ba(OH)₂', '6.7 Pentitratan dengan Ba(OH)₂'],
    ['What volume of **0.1 mol dm⁻³ HNO₃** is needed to neutralise **25.0 cm³** of **0.1 mol dm⁻³ Ba(OH)₂**?', 'Berapakah isi padu **HNO₃ 0.1 mol dm⁻³** yang diperlukan untuk meneutralkan **25.0 cm³ Ba(OH)₂ 0.1 mol dm⁻³**?'],
    ['50.0 cm³', '25.0 cm³', '12.5 cm³', '100.0 cm³'],
    [
      ['Ba(OH)₂ gives **two OH⁻**, so it needs two HNO₃: **a = 2, b = 1**.', 'Ba(OH)₂ memberi **dua OH⁻**, jadi ia memerlukan dua HNO₃: **a = 2, b = 1**.'],
      ['(0.1 × Vₐ) ÷ (0.1 × 25.0) = 2 ÷ 1', '(0.1 × Vₐ) ÷ (0.1 × 25.0) = 2 ÷ 1'],
    ],
    ['0.1 × Vₐ = 5.0, so **Vₐ = 50.0 cm³**. Here the **acid** has the bigger number in the ratio. **12.5 cm³** comes from putting the 2 on the wrong side.', '0.1 × Vₐ = 5.0, jadi **Vₐ = 50.0 cm³**. Di sini **asid** mempunyai nombor lebih besar dalam nisbah. **12.5 cm³** terhasil jika 2 diletakkan di sebelah yang salah.'],
    {
      math: [{ eq: '2HNO₃ + Ba(OH)₂ → Ba(NO₃)₂ + 2H₂O' }, { label: L('Titration (acid a, alkali b)', 'Pentitratan (asid a, alkali b)'), expr: '{M_aV_a}/{M_bV_b} = {a}/{b}' }],
      work: [{ label: L('a = 2, b = 1', 'a = 2, b = 1'), expr: '{0.1 × V_a}/{0.1 × 25.0} = {2}/{1}' }, { expr: '0.1 × V_a = 5.0' }, { expr: 'V_a = 50.0 cm³' }],
    }),

  /* ======================= 6.8 Salts, crystals & uses ======================= */
  q('b6_132', '6.8', 'refresh', ['6.8 Naming Salts', '6.8 Menamakan Garam'],
    ['The H⁺ ion in **nitric acid, HNO₃,** is replaced by a **K⁺** ion. Which salt is formed?', 'Ion H⁺ dalam **asid nitrik, HNO₃,** digantikan oleh ion **K⁺**. Garam apakah yang terbentuk?'],
    ['KNO₃', 'KCl', 'K₂SO₄', 'KOH'],
    [
      ['Keep the **acid part** (NO₃⁻), swap H⁺ for K⁺.', 'Kekalkan **bahagian asid** (NO₃⁻), tukar H⁺ kepada K⁺.'],
      ['Nitric acid makes **nitrate** salts.', 'Asid nitrik menghasilkan garam **nitrat**.'],
    ],
    ['HNO₃ → **KNO₃** (potassium nitrate). KCl comes from HCl, K₂SO₄ from H₂SO₄, and KOH is an alkali, not a salt.', 'HNO₃ → **KNO₃** (kalium nitrat). KCl daripada HCl, K₂SO₄ daripada H₂SO₄, dan KOH ialah alkali, bukan garam.']),

  q('b6_133', '6.8', 'refresh', ['6.8 What Is a Salt', '6.8 Apakah Garam'],
    ['Which of the following is a **salt**?', 'Antara berikut, yang manakah **garam**?'],
    [
      ['Ammonium chloride, NH₄Cl', 'Ammonium klorida, NH₄Cl'],
      ['Ammonia, NH₃', 'Ammonia, NH₃'],
      ['Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH'],
      ['Hydrochloric acid, HCl', 'Asid hidroklorik, HCl'],
    ],
    [
      ['A salt has the H⁺ of an acid replaced by a metal ion or **NH₄⁺**.', 'Garam terbentuk apabila H⁺ asid digantikan oleh ion logam atau **NH₄⁺**.'],
      ['Rule out the acid and the two alkalis.', 'Singkirkan asid dan dua alkali.'],
    ],
    ['**NH₄Cl** is HCl with H⁺ replaced by NH₄⁺, so it is a salt. NH₃ and NaOH are alkalis, and HCl is an acid.', '**NH₄Cl** ialah HCl dengan H⁺ digantikan oleh NH₄⁺, jadi ia garam. NH₃ dan NaOH ialah alkali, dan HCl ialah asid.']),

  q('b6_134', '6.8', 'refresh', ['6.8 Choosing the Acid', '6.8 Memilih Asid'],
    ['**Zinc sulphate** can be made from zinc oxide and which acid?', '**Zink sulfat** boleh dihasilkan daripada zink oksida dan asid apa?'],
    [
      ['Sulphuric acid', 'Asid sulfurik'],
      ['Hydrochloric acid', 'Asid hidroklorik'],
      ['Nitric acid', 'Asid nitrik'],
      ['Ethanoic acid', 'Asid etanoik'],
    ],
    [
      ['The second part of the salt name tells you the acid.', 'Bahagian kedua nama garam memberitahu asidnya.'],
      ['**Sulphate** comes from H₂SO₄.', '**Sulfat** datang daripada H₂SO₄.'],
    ],
    ['Sulphates come from **sulphuric acid**: `ZnO + H₂SO₄ → ZnSO₄ + H₂O`. HCl gives chlorides, HNO₃ gives nitrates and ethanoic acid gives ethanoates.', 'Sulfat datang daripada **asid sulfurik**: `ZnO + H₂SO₄ → ZnSO₄ + H₂O`. HCl memberi klorida, HNO₃ memberi nitrat dan asid etanoik memberi etanoat.']),

  q('b6_135', '6.8', 'advance', ['6.8 Ethanoate Salts', '6.8 Garam Etanoat'],
    ['**Sodium ethanoate** is made by reacting sodium hydroxide with which acid?', '**Natrium etanoat** dihasilkan dengan menindakbalaskan natrium hidroksida dengan asid apa?'],
    [
      ['Ethanoic acid', 'Asid etanoik'],
      ['Hydrochloric acid', 'Asid hidroklorik'],
      ['Sulphuric acid', 'Asid sulfurik'],
      ['Nitric acid', 'Asid nitrik'],
    ],
    [
      ['Match the salt ending to the acid name.', 'Padankan akhiran garam dengan nama asid.'],
      ['Ethan**oate** ← ethan**oic** acid', 'Etan**oat** ← asid etan**oik**'],
    ],
    ['Sodium **ethanoate**, CH₃COONa, comes from **ethanoic acid**: `CH₃COOH + NaOH → CH₃COONa + H₂O`.', 'Natrium **etanoat**, CH₃COONa, datang daripada **asid etanoik**: `CH₃COOH + NaOH → CH₃COONa + H₂O`.']),

  q('b6_136', '6.8', 'refresh', ['6.8 Crystals', '6.8 Hablur'],
    ['Which is **not** a characteristic of salt crystals?', 'Manakah **bukan** ciri hablur garam?'],
    [
      ['Irregular shapes', 'Bentuk tidak sekata'],
      ['Flat faces', 'Permukaan rata'],
      ['Straight edges', 'Sisi lurus'],
      ['Fixed angles between faces', 'Sudut tetap antara permukaan'],
    ],
    [
      ['Crystals have particles arranged in a **regular pattern**.', 'Hablur mempunyai zarah yang tersusun dalam **corak sekata**.'],
      ['So which description does **not** fit?', 'Jadi huraian manakah yang **tidak** sesuai?'],
    ],
    ['Salt crystals have a **regular geometric shape** with flat faces, straight edges and fixed angles. **Irregular** shapes are the opposite.', 'Hablur garam mempunyai **bentuk geometri yang sekata** dengan permukaan rata, sisi lurus dan sudut tetap. Bentuk **tidak sekata** adalah sebaliknya.']),

  q('b6_137', '6.8', 'refresh', ['6.8 Growing Crystals', '6.8 Menghasilkan Hablur'],
    ['How can **larger** crystals of copper(II) sulphate be obtained?', 'Bagaimanakah hablur kuprum(II) sulfat yang **lebih besar** boleh diperoleh?'],
    [
      ['Cool the saturated solution slowly', 'Sejukkan larutan tepu dengan perlahan'],
      ['Cool the solution quickly in ice', 'Sejukkan larutan dengan cepat dalam ais'],
      ['Heat the solution to dryness', 'Panaskan larutan hingga kering'],
      ['Add more water to the solution', 'Tambah lebih banyak air kepada larutan'],
    ],
    [
      ['Big crystals need **time** to grow.', 'Hablur besar memerlukan **masa** untuk membesar.'],
      ['Fast cooling makes lots of tiny crystals.', 'Penyejukan cepat menghasilkan banyak hablur kecil.'],
    ],
    ['**Slow cooling** gives particles time to build up into **large** crystals. Quick cooling gives small crystals, and heating to dryness gives powder.', '**Penyejukan perlahan** memberi masa kepada zarah untuk membina hablur **besar**. Penyejukan cepat menghasilkan hablur kecil, dan pemanasan hingga kering menghasilkan serbuk.']),

  q('b6_138', '6.8', 'refresh', ['6.8 Salts in Food', '6.8 Garam dalam Makanan'],
    ['Which salt is used as a **food preservative**, for example in salted fish?', 'Garam manakah digunakan sebagai **pengawet makanan**, contohnya dalam ikan masin?'],
    [
      ['Sodium chloride', 'Natrium klorida'],
      ['Copper(II) sulphate', 'Kuprum(II) sulfat'],
      ['Lead(II) nitrate', 'Plumbum(II) nitrat'],
      ['Silver chloride', 'Argentum klorida'],
    ],
    [
      ['It must be **safe to eat**.', 'Ia mesti **selamat dimakan**.'],
      ['It is the salt we use in cooking every day.', 'Ia garam yang kita guna dalam masakan setiap hari.'],
    ],
    ['**Sodium chloride** (table salt) draws water out of microbes, so food lasts longer. Copper and lead salts are **toxic**.', '**Natrium klorida** (garam dapur) menarik air keluar daripada mikroorganisma, jadi makanan tahan lebih lama. Garam kuprum dan plumbum **beracun**.']),

  q('b6_139', '6.8', 'refresh', ['6.8 Salts in Agriculture', '6.8 Garam dalam Pertanian'],
    ['Which salt is used as a **nitrogen fertiliser**?', 'Garam manakah digunakan sebagai **baja nitrogen**?'],
    [
      ['Ammonium nitrate', 'Ammonium nitrat'],
      ['Calcium carbonate', 'Kalsium karbonat'],
      ['Sodium chloride', 'Natrium klorida'],
      ['Barium sulphate', 'Barium sulfat'],
    ],
    [
      ['The salt must contain **nitrogen**.', 'Garam itu mesti mengandungi **nitrogen**.'],
      ['It should also dissolve so plants can absorb it.', 'Ia juga mesti larut supaya tumbuhan boleh menyerapnya.'],
    ],
    ['**Ammonium nitrate**, NH₄NO₃, is soluble and rich in **nitrogen**. The other salts contain no nitrogen.', '**Ammonium nitrat**, NH₄NO₃, larut dan kaya dengan **nitrogen**. Garam lain tidak mengandungi nitrogen.']),

  q('b6_140', '6.8', 'refresh', ['6.8 Salts in Food', '6.8 Garam dalam Makanan'],
    ['Which salt is used as a **flavour enhancer** in food?', 'Garam manakah digunakan sebagai **penambah perisa** dalam makanan?'],
    [
      ['Monosodium glutamate (MSG)', 'Mononatrium glutamat (MSG)'],
      ['Sodium nitrite', 'Natrium nitrit'],
      ['Calcium sulphate', 'Kalsium sulfat'],
      ['Barium sulphate', 'Barium sulfat'],
    ],
    [
      ['It is often called "ajinomoto" at home.', 'Ia sering dipanggil "ajinomoto" di rumah.'],
      ['Sodium nitrite is a **preservative** in processed meat.', 'Natrium nitrit ialah **pengawet** dalam daging proses.'],
    ],
    ['**Monosodium glutamate (MSG)** enhances flavour. Sodium nitrite preserves processed meat, and CaSO₄ and BaSO₄ are used in medicine.', '**Mononatrium glutamat (MSG)** menambah perisa. Natrium nitrit mengawet daging proses, dan CaSO₄ serta BaSO₄ digunakan dalam perubatan.']),

  q('b6_141', '6.8', 'refresh', ['6.8 Salts in Food', '6.8 Garam dalam Makanan'],
    ['Which salt is used in **baking powder** to make cakes rise?', 'Garam manakah digunakan dalam **serbuk penaik** untuk menaikkan kek?'],
    [
      ['Sodium hydrogen carbonate', 'Natrium hidrogen karbonat'],
      ['Sodium chloride', 'Natrium klorida'],
      ['Calcium carbonate', 'Kalsium karbonat'],
      ['Potassium nitrate', 'Kalium nitrat'],
    ],
    [
      ['Cakes rise because a **gas** is released when heated.', 'Kek naik kerana **gas** dibebaskan apabila dipanaskan.'],
      ['The gas is CO₂, so the salt must be a carbonate that is **safe to eat**.', 'Gas itu CO₂, jadi garam itu mesti karbonat yang **selamat dimakan**.'],
    ],
    ['**Sodium hydrogen carbonate** (baking soda) releases **CO₂** when heated, which makes the dough rise.', '**Natrium hidrogen karbonat** (soda penaik) membebaskan **CO₂** apabila dipanaskan, yang menaikkan doh.']),

  q('b6_142', '6.8', 'refresh', ['6.8 Salts in Agriculture', '6.8 Garam dalam Pertanian'],
    ['Which salt is used as a **fungicide** to kill fungi on crops?', 'Garam manakah digunakan sebagai **racun kulat** untuk membunuh kulat pada tanaman?'],
    [
      ['Copper(II) sulphate', 'Kuprum(II) sulfat'],
      ['Sodium chloride', 'Natrium klorida'],
      ['Magnesium sulphate', 'Magnesium sulfat'],
      ['Ammonium nitrate', 'Ammonium nitrat'],
    ],
    [
      ['The salt must be **toxic** to fungi.', 'Garam itu mesti **beracun** kepada kulat.'],
      ['It is the blue salt you often see in the lab.', 'Ia garam biru yang sering dilihat di makmal.'],
    ],
    ['**Copper(II) sulphate** is toxic to fungi, so it is used as a fungicide. Ammonium nitrate is a fertiliser and MgSO₄ is Epsom salt.', '**Kuprum(II) sulfat** beracun kepada kulat, jadi ia digunakan sebagai racun kulat. Ammonium nitrat ialah baja dan MgSO₄ ialah garam Epsom.']),

  q('b6_143', '6.8', 'refresh', ['6.8 Salts in Nature', '6.8 Garam Semula Jadi'],
    ['Which salt is the main substance in **limestone and marble**?', 'Garam manakah merupakan bahan utama dalam **batu kapur dan marmar**?'],
    [
      ['Calcium carbonate', 'Kalsium karbonat'],
      ['Calcium sulphate', 'Kalsium sulfat'],
      ['Sodium carbonate', 'Natrium karbonat'],
      ['Magnesium chloride', 'Magnesium klorida'],
    ],
    [
      ['Limestone fizzes with acid and gives CO₂.', 'Batu kapur berbuih dengan asid dan membebaskan CO₂.'],
      ['So it is a **carbonate**. Which carbonate is insoluble?', 'Jadi ia **karbonat**. Karbonat manakah tak larut?'],
    ],
    ['Limestone and marble are mostly **calcium carbonate**, CaCO₃. Sodium carbonate is soluble, so it would wash away in rain.', 'Batu kapur dan marmar kebanyakannya **kalsium karbonat**, CaCO₃. Natrium karbonat larut, jadi ia akan larut dibawa hujan.']),

  q('b6_144', '6.8', 'advance', ['6.8 Formula of Salts', '6.8 Formula Garam'],
    ['What is the correct formula of **ammonium sulphate**?', 'Apakah formula yang betul bagi **ammonium sulfat**?'],
    ['(NH₄)₂SO₄', 'NH₄SO₄', 'NH₄(SO₄)₂', '(NH₃)₂SO₄'],
    [
      ['NH₄⁺ has charge **+1** and SO₄²⁻ has charge **−2**.', 'NH₄⁺ bercas **+1** dan SO₄²⁻ bercas **−2**.'],
      ['How many NH₄⁺ ions balance one SO₄²⁻?', 'Berapa ion NH₄⁺ diperlukan untuk mengimbangi satu SO₄²⁻?'],
    ],
    ['Two NH₄⁺ (+2) balance one SO₄²⁻ (−2), so the formula is **(NH₄)₂SO₄**. The ion is ammonium, NH₄⁺, not ammonia, NH₃.', 'Dua NH₄⁺ (+2) mengimbangi satu SO₄²⁻ (−2), jadi formulanya **(NH₄)₂SO₄**. Ionnya ammonium, NH₄⁺, bukan ammonia, NH₃.']),
])

import { L } from './dsl.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 6 — 40 objective questions (Set 1).
   Writing rules:
   - **bold** the words a student must not miss (NOT, BOTH, colours, conditions).
   - hints are a ladder: 1 Nudge → 2 Strategy → 3 First step. Never give the answer away in hint 1.
   - `why` explains the right answer AND why the tempting wrong ones fail.
   - `figure` draws an SPM-style diagram above the question (see components/ChemFigure.jsx).
   Options are authored with the correct answer first; acidBaseSalt.js spreads it across A–D.
   ================================================================ */

const base = { subj: 'km', skill: 'km.f4.c6' }

export const BAB6_QUESTIONS = {
  /* ======================= 6.1 – 6.7 · Acids & alkalis ======================= */
  b6_1: {
    ...base, id: 'b6_1', sp: '6.1', tag: 'advance',
    topic: L('6.1 Role of Water', '6.1 Peranan Air'),
    figure: {
      kind: 'beakers',
      items: [
        { label: [L('HCl in', 'HCl dalam'), L('water', 'air')], liquid: '#E6F1F8', strip: '#E2504B', stripLabel: L('litmus', 'litmus') },
        { label: [L('Dry HCl in', 'HCl kering dalam'), L('methylbenzene', 'metilbenzena')], liquid: '#F8F3E4', strip: '#3D7DD8', stripLabel: L('litmus', 'litmus') },
      ],
    },
    prompt: L(
      'Blue litmus paper is dipped into both solutions. It turns **red** in water but stays **blue** in methylbenzene. Why?',
      'Kertas litmus biru dicelup ke dalam kedua-dua larutan. Ia bertukar **merah** dalam air tetapi kekal **biru** dalam metilbenzena. Mengapa?',
    ),
    options: [
      { id: 'a', text: L('HCl exists as molecules — no free H⁺ ions without water', 'HCl wujud sebagai molekul — tiada ion H⁺ bebas tanpa air'), correct: true },
      { id: 'b', text: L('Methylbenzene neutralises the H⁺ ions', 'Metilbenzena meneutralkan ion H⁺'), mis: 'waterion' },
      { id: 'c', text: L('HCl is a weak acid in all solvents', 'HCl ialah asid lemah dalam semua pelarut'), mis: 'acidstrength' },
      { id: 'd', text: L('OH⁻ ions are formed in methylbenzene', 'Ion OH⁻ terbentuk di dalam metilbenzena'), mis: 'waterion' },
    ],
    hints: [
      L('Acidic properties come from one particular **ion**. Which one?', 'Sifat asid datang daripada satu **ion** tertentu. Ion apa?'),
      L('That ion only forms when the acid **ionises** — and ionisation needs **water**.', 'Ion itu hanya terbentuk apabila asid **mengion** — dan pengionan memerlukan **air**.'),
      L('Ask: in methylbenzene, is HCl present as **ions** or as **molecules**?', 'Tanya: dalam metilbenzena, HCl wujud sebagai **ion** atau **molekul**?'),
    ],
    why: L(
      'Acids only show acidic properties when **water** is present to ionise them into **H⁺ ions**. In methylbenzene, HCl stays as **covalent molecules**, so there are no H⁺ ions to turn litmus red. Methylbenzene doesn’t react with H⁺ — there are simply none to react.',
      'Asid hanya menunjukkan sifat asid apabila **air** hadir untuk mengionkannya kepada **ion H⁺**. Dalam metilbenzena, HCl kekal sebagai **molekul kovalen**, jadi tiada ion H⁺ untuk menukar litmus kepada merah. Metilbenzena tidak bertindak balas dengan H⁺ — ion itu memang tiada.',
    ),
  },

  b6_2: {
    ...base, id: 'b6_2', sp: '6.1', tag: 'refresh',
    topic: L('6.1 Basicity of Acids', '6.1 Kebesan Asid'),
    prompt: L('Which of the following is a **diprotic** acid?', 'Antara berikut, yang manakah merupakan asid **dwibes**?'),
    options: [
      { id: 'a', text: 'H₂SO₄', correct: true },
      { id: 'b', text: 'CH₃COOH' },
      { id: 'c', text: 'HNO₃' },
      { id: 'd', text: 'H₃PO₄' },
    ],
    hints: [
      L('**Di-** means **two**. Two of what?', '**Dwi-** bermaksud **dua**. Dua apa?'),
      L('Basicity = number of **H⁺ ions** one molecule gives in water — not the number of H atoms.', 'Kebesan = bilangan **ion H⁺** yang dihasilkan satu molekul dalam air — bukan bilangan atom H.'),
    ],
    why: L(
      '`H₂SO₄ → 2H⁺ + SO₄²⁻`, so it is diprotic. **HNO₃** and **CH₃COOH** are monoprotic — CH₃COOH has 4 H atoms but only **one** ionises. **H₃PO₄** is triprotic.',
      '`H₂SO₄ → 2H⁺ + SO₄²⁻`, jadi ia dwibes. **HNO₃** dan **CH₃COOH** monobes — CH₃COOH ada 4 atom H tetapi hanya **satu** mengion. **H₃PO₄** tribes.',
    ),
  },

  b6_3: {
    ...base, id: 'b6_3', sp: '6.2', tag: 'advance',
    topic: L('6.2 pH Value', '6.2 Nilai pH'),
    prompt: L('What is the pH of **0.01 mol dm⁻³** potassium hydroxide, **KOH**?', 'Berapakah pH larutan kalium hidroksida, **KOH 0.01 mol dm⁻³**?'),
    math: [
      { label: L('Alkali → find pOH first', 'Alkali → cari pOH dahulu'), expr: 'pOH = −log[OH⁻]' },
      { expr: 'pH + pOH = 14' },
    ],
    work: [
      { label: L('KOH gives OH⁻', 'KOH menghasilkan OH⁻'), expr: '[OH⁻] = 0.01 mol dm⁻³' },
      { expr: 'pOH = −log(0.01) = 2' },
      { expr: 'pH = 14 − 2 = 12' },
    ],
    options: [
      { id: 'a', text: '12', correct: true },
      { id: 'b', text: '2' },
      { id: 'c', text: '13' },
      { id: 'd', text: '1' },
    ],
    hints: [
      L('KOH is an **alkali** — so is the pH above or below 7?', 'KOH ialah **alkali** — jadi pH di atas atau di bawah 7?'),
      L('KOH gives **OH⁻**, not H⁺. Find **pOH** first.', 'KOH menghasilkan **OH⁻**, bukan H⁺. Cari **pOH** dahulu.'),
      L('pOH = −log(0.01) = **2**. Now use **pH = 14 − pOH**.', 'pOH = −log(0.01) = **2**. Sekarang guna **pH = 14 − pOH**.'),
    ],
    why: L(
      'KOH is an **alkali**, so work out **pOH** first, then **pH = 14 − pOH = 12**. Answering **2** means you treated KOH as an acid — always check whether you have H⁺ or OH⁻.',
      'KOH ialah **alkali**, jadi kira **pOH** dahulu, kemudian **pH = 14 − pOH = 12**. Jawapan **2** bermaksud kamu anggap KOH sebagai asid — sentiasa semak sama ada H⁺ atau OH⁻.',
    ),
  },

  b6_4: {
    ...base, id: 'b6_4', sp: '6.3', tag: 'repair',
    topic: L('6.3 Strength of Acids', '6.3 Kekuatan Asid'),
    figure: {
      kind: 'beakers',
      items: [
        { label: [L('0.1 mol dm⁻³', '0.1 mol dm⁻³'), 'HCl'], liquid: '#E6F1F8', reading: 'pH 1' },
        { label: [L('0.1 mol dm⁻³', '0.1 mol dm⁻³'), 'CH₃COOH'], liquid: '#EEF5EA', reading: 'pH 3' },
      ],
    },
    prompt: L(
      'Both acids have the **same concentration**, but their pH values are different. Why is the pH of HCl **lower**?',
      'Kedua-dua asid mempunyai **kepekatan yang sama**, tetapi nilai pH berbeza. Mengapakah pH HCl **lebih rendah**?',
    ),
    options: [
      { id: 'a', text: L('HCl ionises completely, giving a higher [H⁺]', 'HCl mengion lengkap, menghasilkan [H⁺] lebih tinggi'), correct: true },
      { id: 'b', text: L('HCl has a higher molar concentration', 'HCl mempunyai kepekatan molar lebih tinggi'), mis: 'acidstrength' },
      { id: 'c', text: L('CH₃COOH is a diprotic acid', 'CH₃COOH ialah asid dwibes'), mis: 'acidstrength' },
      { id: 'd', text: L('HCl contains more hydrogen atoms per molecule', 'HCl mempunyai lebih banyak atom hidrogen per molekul') },
    ],
    hints: [
      L('Look at the labels — the concentrations are **identical**, so that can’t be the reason.', 'Lihat label — kepekatan **sama**, jadi itu bukan sebabnya.'),
      L('Lower pH = more **H⁺ ions**. Which acid releases **more** of its H⁺ into the water?', 'pH lebih rendah = lebih banyak **ion H⁺**. Asid mana melepaskan **lebih banyak** H⁺ ke dalam air?'),
      L('Think **strong** (complete ionisation) vs **weak** (partial ionisation).', 'Fikir asid **kuat** (mengion lengkap) vs **lemah** (mengion separa).'),
    ],
    why: L(
      '**HCl is a strong acid** — it ionises **completely**, so [H⁺] is high and pH is low. **CH₃COOH is weak** — it ionises only **partially**, giving fewer H⁺ ions. Strength ≠ concentration: here the concentrations are equal.',
      '**HCl asid kuat** — ia mengion **lengkap**, jadi [H⁺] tinggi dan pH rendah. **CH₃COOH asid lemah** — ia mengion **separa**, menghasilkan kurang ion H⁺. Kekuatan ≠ kepekatan: di sini kepekatan adalah sama.',
    ),
  },

  b6_5: {
    ...base, id: 'b6_5', sp: '6.4', tag: 'refresh',
    topic: L('6.4 Chemical Properties of Alkalis', '6.4 Sifat Kimia Alkali'),
    prompt: L(
      'Ammonium chloride, NH₄Cl, is **heated** with sodium hydroxide solution. Which gas is released?',
      'Ammonium klorida, NH₄Cl, **dipanaskan** bersama larutan natrium hidroksida. Gas apakah terbebas?',
    ),
    options: [
      { id: 'a', text: L('Ammonia, NH₃ — turns moist red litmus blue', 'Ammonia, NH₃ — litmus merah lembap → biru'), correct: true },
      { id: 'b', text: L('Chlorine, Cl₂ — bleaches moist litmus', 'Klorin, Cl₂ — melunturkan litmus lembap') },
      { id: 'c', text: L('Hydrogen, H₂ — "pop" sound', 'Hidrogen, H₂ — bunyi "pop"') },
      { id: 'd', text: L('Carbon dioxide, CO₂ — limewater chalky', 'Karbon dioksida, CO₂ — air kapur keruh') },
    ],
    hints: [
      L('Which part of NH₄Cl can turn into a **gas**?', 'Bahagian mana dalam NH₄Cl boleh menjadi **gas**?'),
      L('General reaction: `alkali + ammonium salt → salt + water + ?`', 'Tindak balas umum: `alkali + garam ammonium → garam + air + ?`'),
    ],
    why: L(
      '`NH₄Cl + NaOH → NaCl + H₂O + NH₃`. Ammonia is the only **alkaline** gas, so it turns **moist red litmus blue**. The Cl stays in solution as NaCl — no chlorine gas forms.',
      '`NH₄Cl + NaOH → NaCl + H₂O + NH₃`. Ammonia satu-satunya gas **beralkali**, jadi ia menukar **litmus merah lembap kepada biru**. Cl kekal dalam larutan sebagai NaCl — tiada gas klorin.',
    ),
  },

  b6_6: {
    ...base, id: 'b6_6', sp: '6.6', tag: 'advance',
    topic: L('6.6 Standard Solution (Dilution)', '6.6 Larutan Piawai (Pencairan)'),
    prompt: L(
      'What volume of **2.0 mol dm⁻³** NaOH stock solution is needed to prepare **250 cm³** of **0.2 mol dm⁻³** NaOH?',
      'Berapakah isi padu larutan stok NaOH **2.0 mol dm⁻³** yang diperlukan untuk menyediakan **250 cm³** NaOH **0.2 mol dm⁻³**?',
    ),
    math: [{ label: L('Dilution', 'Pencairan'), expr: 'M₁V₁ = M₂V₂' }],
    work: [
      { expr: '(2.0)(V₁) = (0.2)(250)' },
      { expr: 'V₁ = {0.2 × 250}/{2.0}' },
      { expr: 'V₁ = 25.0 cm³' },
    ],
    options: [
      { id: 'a', text: '25.0 cm³', correct: true },
      { id: 'b', text: '50.0 cm³' },
      { id: 'c', text: '12.5 cm³' },
      { id: 'd', text: '100.0 cm³' },
    ],
    hints: [
      L('Diluting keeps the **number of moles** the same — only water is added.', 'Pencairan mengekalkan **bilangan mol** — hanya air ditambah.'),
      L('Label them: **M₁ = 2.0** (stock), **M₂ = 0.2**, **V₂ = 250**. Find **V₁**.', 'Labelkan: **M₁ = 2.0** (stok), **M₂ = 0.2**, **V₂ = 250**. Cari **V₁**.'),
      L('(2.0)(V₁) = (0.2)(250) → V₁ = ?', '(2.0)(V₁) = (0.2)(250) → V₁ = ?'),
    ],
    why: L(
      'Dilution keeps the **moles the same**, so **V₁ = 25.0 cm³**. Pipette it into a **250 cm³ volumetric flask** and top up with distilled water to the mark.',
      'Pencairan mengekalkan **bilangan mol**, jadi **V₁ = 25.0 cm³**. Pipetkan ke dalam **kelalang volumetrik 250 cm³** dan tambah air suling hingga tanda senggatan.',
    ),
  },

  b6_7: {
    ...base, id: 'b6_7', sp: '6.7', tag: 'advance',
    topic: L('6.7 Neutralisation & Titration', '6.7 Peneutralan & Pentitratan'),
    figure: {
      kind: 'titration',
      burette: ['H₂SO₄', L('0.10 mol dm⁻³', '0.10 mol dm⁻³')],
      flask: [L('25.0 cm³ NaOH', '25.0 cm³ NaOH'), L('0.20 mol dm⁻³', '0.20 mol dm⁻³'), L('+ phenolphthalein', '+ fenolftalein')],
      buretteLiquid: '#EEF3F8',
      flaskLiquid: '#F7C6DE',
    },
    prompt: L(
      'What volume of H₂SO₄ is needed to **completely neutralise** the NaOH in the flask?',
      'Berapakah isi padu H₂SO₄ yang diperlukan untuk **meneutralkan lengkap** NaOH di dalam kelalang?',
    ),
    math: [
      { eq: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O' },
      { label: L('Titration (acid a, alkali b)', 'Pentitratan (asid a, alkali b)'), expr: '{M_aV_a}/{M_bV_b} = {a}/{b}' },
    ],
    work: [
      { label: L('a = 1 (H₂SO₄), b = 2 (NaOH)', 'a = 1 (H₂SO₄), b = 2 (NaOH)'), expr: '{0.10 × V_a}/{0.20 × 25.0} = {1}/{2}' },
      { expr: '0.10 × V_a = 2.5' },
      { expr: 'V_a = 25.0 cm³' },
    ],
    options: [
      { id: 'a', text: '25.0 cm³', correct: true },
      { id: 'b', text: '50.0 cm³', mis: 'moleratio' },
      { id: 'c', text: '12.5 cm³', mis: 'moleratio' },
      { id: 'd', text: '100.0 cm³' },
    ],
    hints: [
      L('Look at the equation: **1 mol H₂SO₄** reacts with **how many** mol NaOH?', 'Lihat persamaan: **1 mol H₂SO₄** bertindak balas dengan **berapa** mol NaOH?'),
      L('Use the titration formula above with **a = 1** (acid) and **b = 2** (alkali).', 'Guna rumus pentitratan di atas dengan **a = 1** (asid) dan **b = 2** (alkali).'),
      L('(0.10 × Vₐ) ÷ (0.20 × 25.0) = 1 ÷ 2', '(0.10 × Vₐ) ÷ (0.20 × 25.0) = 1 ÷ 2'),
    ],
    why: L(
      'Using the **1 : 2 mole ratio** gives **Vₐ = 25.0 cm³**. If you got **50.0 cm³** you forgot the ratio — H₂SO₄ is diprotic, so you need only **half** as many moles of acid as alkali.',
      'Menggunakan **nisbah mol 1 : 2** memberi **Vₐ = 25.0 cm³**. Jika kamu dapat **50.0 cm³**, kamu terlupa nisbah itu — H₂SO₄ dwibes, jadi hanya **separuh** mol asid diperlukan berbanding alkali.',
    ),
  },

  b6_16: {
    ...base, id: 'b6_16', sp: '6.7', tag: 'refresh',
    topic: L('6.7 Titration Indicators', '6.7 Penunjuk Pentitratan'),
    figure: {
      kind: 'titration',
      burette: ['HCl', L('0.1 mol dm⁻³', '0.1 mol dm⁻³')],
      flask: [L('NaOH(aq)', 'NaOH(ak)'), L('+ phenolphthalein', '+ fenolftalein')],
      buretteLiquid: '#EEF3F8',
      flaskLiquid: '#F7C6DE',
    },
    prompt: L('What is the **colour change** in the flask at the **end point**?', 'Apakah **perubahan warna** di dalam kelalang pada **takat akhir**?'),
    options: [
      { id: 'a', text: L('Pink → colourless', 'Merah jambu → tidak berwarna'), correct: true },
      { id: 'b', text: L('Colourless → pink', 'Tidak berwarna → merah jambu') },
      { id: 'c', text: L('Yellow → orange', 'Kuning → jingga') },
      { id: 'd', text: L('Red → yellow', 'Merah → kuning') },
    ],
    hints: [
      L('What is in the **flask at the start** — acid or alkali?', 'Apa yang ada di dalam **kelalang pada mulanya** — asid atau alkali?'),
      L('Phenolphthalein is **pink in alkali** and **colourless in acid / neutral**.', 'Fenolftalein **merah jambu dalam alkali** dan **tidak berwarna dalam asid / neutral**.'),
    ],
    why: L(
      'The flask starts **alkaline → pink**. At the end point all OH⁻ is neutralised, so it turns **colourless**. "Yellow → orange" is **methyl orange** (yellow in alkali, orange at end point, red in acid).',
      'Kelalang bermula **beralkali → merah jambu**. Pada takat akhir semua OH⁻ dineutralkan, jadi ia menjadi **tidak berwarna**. "Kuning → jingga" ialah **metil jingga** (kuning dalam alkali, jingga pada takat akhir, merah dalam asid).',
    ),
  },

  b6_17: {
    ...base, id: 'b6_17', sp: '6.5', tag: 'advance',
    topic: L('6.5 Concentration', '6.5 Kepekatan Larutan'),
    prompt: L(
      '**4.0 g** of NaOH is dissolved in water to make **500 cm³** of solution. What is its concentration in **mol dm⁻³**? [RAM: Na = 23, O = 16, H = 1]',
      '**4.0 g** NaOH dilarutkan dalam air untuk menyediakan **500 cm³** larutan. Berapakah kepekatannya dalam **mol dm⁻³**? [JAR: Na = 23, O = 16, H = 1]',
    ),
    math: [
      { label: L('Moles from mass', 'Mol daripada jisim'), expr: 'n = {mass}/{Mr}' },
      { label: L('Concentration', 'Kepekatan'), expr: 'M = {n}/{V (dm³)}' },
    ],
    work: [
      { expr: 'Mr NaOH = 23 + 16 + 1 = 40' },
      { expr: 'n = {4.0}/{40} = 0.10 mol' },
      { expr: 'V = {500}/{1000} = 0.500 dm³' },
      { expr: 'M = {0.10}/{0.500} = 0.20 mol dm⁻³' },
    ],
    options: [
      { id: 'a', text: '0.20 mol dm⁻³', correct: true },
      { id: 'b', text: '8.0 mol dm⁻³' },
      { id: 'c', text: '0.10 mol dm⁻³' },
      { id: 'd', text: '0.0002 mol dm⁻³' },
    ],
    hints: [
      L('Two steps: grams → **moles**, then moles → **mol dm⁻³**.', 'Dua langkah: gram → **mol**, kemudian mol → **mol dm⁻³**.'),
      L('Mr of NaOH = 23 + 16 + 1 = **40**, so n = 4.0 ÷ 40.', 'Jisim molar NaOH = 23 + 16 + 1 = **40**, maka n = 4.0 ÷ 40.'),
      L('Change **500 cm³ → 0.500 dm³** before dividing.', 'Tukar **500 cm³ → 0.500 dm³** sebelum membahagi.'),
    ],
    why: L(
      'Grams → **moles** → **mol dm⁻³** gives **0.20 mol dm⁻³**. **8.0** is the answer in **g dm⁻³** (4.0 g ÷ 0.5 dm³) — always check the unit asked.',
      'Gram → **mol** → **mol dm⁻³** memberi **0.20 mol dm⁻³**. **8.0** ialah jawapan dalam **g dm⁻³** (4.0 g ÷ 0.5 dm³) — sentiasa semak unit yang diminta.',
    ),
  },

  b6_18: {
    ...base, id: 'b6_18', sp: '6.2', tag: 'repair',
    topic: L('6.2 pH of a Diprotic Acid', '6.2 pH Asid Dwibes'),
    prompt: L('What is the pH of **0.05 mol dm⁻³** sulphuric acid, **H₂SO₄**?', 'Berapakah pH asid sulfurik, **H₂SO₄ 0.05 mol dm⁻³**?'),
    math: [{ expr: 'pH = −log[H⁺]' }],
    work: [
      { label: L('Diprotic → × 2', 'Dwibes → × 2'), expr: '[H⁺] = 2 × 0.05 = 0.10 mol dm⁻³' },
      { expr: 'pH = −log(0.10) = 1' },
    ],
    options: [
      { id: 'a', text: '1', correct: true },
      { id: 'b', text: '1.3' },
      { id: 'c', text: '13' },
      { id: 'd', text: '2' },
    ],
    hints: [
      L('pH uses **[H⁺]**, not the acid concentration. Are they the same here?', 'pH menggunakan **[H⁺]**, bukan kepekatan asid. Adakah ia sama di sini?'),
      L('H₂SO₄ is **diprotic**: 1 mol of acid gives **2 mol of H⁺**.', 'H₂SO₄ **dwibes**: 1 mol asid menghasilkan **2 mol H⁺**.'),
      L('[H⁺] = 2 × 0.05 = **0.10**. Now take −log.', '[H⁺] = 2 × 0.05 = **0.10**. Sekarang ambil −log.'),
    ],
    why: L(
      'H₂SO₄ is **diprotic**, so [H⁺] is **double** the acid concentration and **pH = 1**. Getting **1.3** means you used 0.05 directly.',
      'H₂SO₄ **dwibes**, jadi [H⁺] ialah **dua kali** kepekatan asid dan **pH = 1**. Jawapan **1.3** bermaksud kamu guna 0.05 terus.',
    ),
  },

  b6_19: {
    ...base, id: 'b6_19', sp: '6.4', tag: 'refresh',
    topic: L('6.4 Chemical Properties of Acids', '6.4 Sifat Kimia Asid'),
    prompt: L(
      'Dilute HCl is added to **marble chips (CaCO₃)** and **effervescence** occurs. Which gas is released, and how is it confirmed?',
      'HCl cair ditambah kepada **ketulan marmar (CaCO₃)** dan **pembuakan** berlaku. Gas apakah terbebas dan bagaimana ia disahkan?',
    ),
    options: [
      { id: 'a', text: L('CO₂ — turns limewater chalky', 'CO₂ — mengeruhkan air kapur'), correct: true },
      { id: 'b', text: L('H₂ — "pop" with a lighted splinter', 'H₂ — bunyi "pop" dengan kayu uji menyala') },
      { id: 'c', text: L('O₂ — relights a glowing splinter', 'O₂ — menyalakan kayu uji berbara') },
      { id: 'd', text: L('Cl₂ — bleaches moist litmus', 'Cl₂ — melunturkan litmus lembap') },
    ],
    hints: [
      L('Marble is a **carbonate**, not a metal.', 'Marmar ialah **karbonat**, bukan logam.'),
      L('`Acid + carbonate → salt + water + ?`', '`Asid + karbonat → garam + air + ?`'),
    ],
    why: L(
      '`CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. CO₂ turns **limewater chalky**. Hydrogen only comes from acid + a reactive **metal** such as Zn or Mg.',
      '`CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. CO₂ **mengeruhkan air kapur**. Hidrogen hanya terhasil daripada asid + **logam** reaktif seperti Zn atau Mg.',
    ),
  },

  /* ======================= 6.8 – 6.9 · Salts ======================= */
  b6_8: {
    ...base, id: 'b6_8', sp: '6.8', tag: 'refresh',
    topic: L('6.8 Salts in Daily Life', '6.8 Garam dalam Kehidupan'),
    prompt: L('Which salt is used to make **Plaster of Paris** casts for broken bones?', 'Garam manakah digunakan untuk membuat acuan **Plaster of Paris** bagi tulang patah?'),
    options: [
      { id: 'a', text: L('Calcium sulphate, CaSO₄', 'Kalsium sulfat, CaSO₄'), correct: true },
      { id: 'b', text: L('Iron(II) sulphate, FeSO₄', 'Ferum(II) sulfat, FeSO₄') },
      { id: 'c', text: L('Potassium manganate(VII), KMnO₄', 'Kalium manganat(VII), KMnO₄') },
      { id: 'd', text: L('Silver bromide, AgBr', 'Argentum bromida, AgBr') },
    ],
    hints: [
      L('Bones are rich in **calcium** — the cast salt shares that metal.', 'Tulang kaya dengan **kalsium** — garam acuan itu mempunyai logam yang sama.'),
      L('Rule out: FeSO₄ → **anaemia**, KMnO₄ → **antiseptic**, AgBr → **photographic film**.', 'Singkirkan: FeSO₄ → **anemia**, KMnO₄ → **antiseptik**, AgBr → **filem fotografi**.'),
    ],
    why: L(
      'Hydrated **calcium sulphate (CaSO₄)** sets hard when mixed with water — that is **Plaster of Paris**. FeSO₄ treats anaemia, KMnO₄ is an antiseptic and AgBr is used in photographic film.',
      '**Kalsium sulfat (CaSO₄)** terhidrat mengeras apabila dicampur air — itulah **Plaster of Paris**. FeSO₄ merawat anemia, KMnO₄ antiseptik dan AgBr digunakan dalam filem fotografi.',
    ),
  },

  b6_20: {
    ...base, id: 'b6_20', sp: '6.8', tag: 'refresh',
    topic: L('6.8 Salt Crystals', '6.8 Hablur Garam'),
    prompt: L('Which is **NOT** a physical characteristic of salt crystals?', 'Antara berikut, yang manakah **BUKAN** ciri fizik hablur garam?'),
    options: [
      { id: 'a', text: L('They are always coloured', 'Hablur sentiasa berwarna'), correct: true },
      { id: 'b', text: L('They have a fixed regular geometric shape', 'Mempunyai bentuk geometri yang tetap') },
      { id: 'c', text: L('They have flat faces, straight edges and sharp angles', 'Mempunyai permukaan rata, sisi lurus dan bucu tajam') },
      { id: 'd', text: L('The angles between adjacent faces are fixed', 'Sudut di antara permukaan bersebelahan adalah tetap') },
    ],
    hints: [
      L('The question asks for the **NOT** — three options are true.', 'Soalan meminta yang **BUKAN** — tiga pilihan adalah benar.'),
      L('Picture **table salt (NaCl)** crystals. What colour are they?', 'Bayangkan hablur **garam dapur (NaCl)**. Apakah warnanya?'),
    ],
    why: L(
      'Crystals have a **fixed geometric shape**, **flat faces**, **straight edges**, **sharp angles** and **fixed angles** between faces. Colour depends on the ions: NaCl is **white**, CuSO₄·5H₂O is **blue** — so "always coloured" is false.',
      'Hablur mempunyai **bentuk geometri tetap**, **permukaan rata**, **sisi lurus**, **bucu tajam** dan **sudut tetap** antara permukaan. Warna bergantung pada ion: NaCl **putih**, CuSO₄·5H₂O **biru** — jadi "sentiasa berwarna" adalah salah.',
    ),
  },

  b6_21: {
    ...base, id: 'b6_21', sp: '6.8', tag: 'advance',
    topic: L('6.8 Uses of Salts', '6.8 Kegunaan Garam'),
    prompt: L(
      'Before a stomach **X-ray**, a patient drinks a white suspension of a barium salt. It is safe **only because it does not dissolve**. Which salt is it?',
      'Sebelum imbasan **sinar-X** perut, pesakit meminum ampaian putih garam barium. Ia selamat **hanya kerana ia tidak larut**. Garam apakah itu?',
    ),
    options: [
      { id: 'a', text: L('Barium sulphate, BaSO₄', 'Barium sulfat, BaSO₄'), correct: true },
      { id: 'b', text: L('Barium chloride, BaCl₂', 'Barium klorida, BaCl₂'), mis: 'saltsolubility' },
      { id: 'c', text: L('Barium nitrate, Ba(NO₃)₂', 'Barium nitrat, Ba(NO₃)₂'), mis: 'saltsolubility' },
      { id: 'd', text: L('Barium carbonate, BaCO₃', 'Barium karbonat, BaCO₃') },
    ],
    hints: [
      L('Dissolved **Ba²⁺ ions are toxic**, so you need the barium salt that stays **insoluble** — even in stomach acid.', '**Ion Ba²⁺ terlarut beracun**, jadi perlukan garam barium yang kekal **tak larut** — walaupun dalam asid perut.'),
      L('Recall the insoluble sulphates: **PBC** (Pb, Ba, Ca).', 'Ingat sulfat tak larut: **PBC** (Pb, Ba, Ca).'),
      L('Careful: a **carbonate** would react with stomach **HCl** and dissolve.', 'Awas: **karbonat** akan bertindak balas dengan **HCl** perut dan melarut.'),
    ],
    why: L(
      '**BaSO₄** ("barium meal") is **insoluble**, so toxic Ba²⁺ is not absorbed. **BaCl₂** and **Ba(NO₃)₂** dissolve — poisonous. **BaCO₃** is insoluble in water but **reacts with stomach acid** to release Ba²⁺.',
      '**BaSO₄** ("hidangan barium") **tak larut**, jadi Ba²⁺ beracun tidak diserap. **BaCl₂** dan **Ba(NO₃)₂** larut — beracun. **BaCO₃** tak larut dalam air tetapi **bertindak balas dengan asid perut** membebaskan Ba²⁺.',
    ),
  },

  b6_9: {
    ...base, id: 'b6_9', sp: '6.9', tag: 'advance',
    topic: L('6.9 Solubility of Salts', '6.9 Keterlarutan Garam'),
    prompt: L('Which pair contains salts that are **BOTH insoluble** in water?', 'Pasangan manakah terdiri daripada garam yang **KEDUA-DUANYA tidak larut** dalam air?'),
    options: [
      { id: 'a', text: 'PbSO₄  &  AgCl', correct: true },
      { id: 'b', text: 'Pb(NO₃)₂  &  BaSO₄', mis: 'saltsolubility' },
      { id: 'c', text: 'Na₂CO₃  &  CuCO₃', mis: 'saltsolubility' },
      { id: 'd', text: 'ZnCl₂  &  CaSO₄', mis: 'saltsolubility' },
    ],
    hints: [
      L('**BOTH** must be insoluble — one soluble salt rules the pair out.', '**KEDUA-DUA** mesti tak larut — satu garam larut sudah cukup untuk menolak pasangan itu.'),
      L('Cross out anything with **NO₃⁻**, **Na⁺**, **K⁺** or **NH₄⁺** — always soluble.', 'Potong apa-apa yang ada **NO₃⁻**, **Na⁺**, **K⁺** atau **NH₄⁺** — sentiasa larut.'),
      L('Then check **PAH** (insoluble chlorides) and **PBC** (insoluble sulphates).', 'Kemudian semak **PAH** (klorida tak larut) dan **PBC** (sulfat tak larut).'),
    ],
    why: L(
      '**PbSO₄** is in **PBC** and **AgCl** is in **PAH** — both insoluble. Pb(NO₃)₂ is a nitrate (soluble), Na₂CO₃ is an ANaK carbonate (soluble) and ZnCl₂ is a soluble chloride.',
      '**PbSO₄** dalam **PBC** dan **AgCl** dalam **PAH** — kedua-duanya tak larut. Pb(NO₃)₂ ialah nitrat (larut), Na₂CO₃ karbonat ANaK (larut) dan ZnCl₂ klorida larut.',
    ),
  },

  b6_22: {
    ...base, id: 'b6_22', sp: '6.9', tag: 'repair',
    topic: L('6.9 Solubility of Salts', '6.9 Keterlarutan Garam'),
    prompt: L('Which salt is **SOLUBLE** in water?', 'Garam manakah **LARUT** dalam air?'),
    options: [
      { id: 'a', text: L('Zinc nitrate, Zn(NO₃)₂', 'Zink nitrat, Zn(NO₃)₂'), correct: true },
      { id: 'b', text: L('Zinc carbonate, ZnCO₃', 'Zink karbonat, ZnCO₃'), mis: 'saltsolubility' },
      { id: 'c', text: L('Barium sulphate, BaSO₄', 'Barium sulfat, BaSO₄'), mis: 'saltsolubility' },
      { id: 'd', text: L('Silver chloride, AgCl', 'Argentum klorida, AgCl'), mis: 'saltsolubility' },
    ],
    hints: [
      L('One anion has **no insoluble salts at all**. Which one?', 'Satu anion **langsung tiada garam tak larut**. Yang mana?'),
      L('Check the others against **PAH**, **PBC** and the **ANaK** carbonate rule.', 'Semak yang lain dengan **PAH**, **PBC** dan peraturan karbonat **ANaK**.'),
    ],
    why: L(
      '**All nitrates are soluble**, so Zn(NO₃)₂ dissolves. ZnCO₃ is **not** an ANaK carbonate, BaSO₄ is in **PBC** and AgCl is in **PAH** — all insoluble.',
      '**Semua nitrat larut**, jadi Zn(NO₃)₂ larut. ZnCO₃ **bukan** karbonat ANaK, BaSO₄ dalam **PBC** dan AgCl dalam **PAH** — semuanya tak larut.',
    ),
  },

  b6_23: {
    ...base, id: 'b6_23', sp: '6.9', tag: 'advance',
    topic: L('6.9 Solubility in Hot Water', '6.9 Keterlarutan dalam Air Panas'),
    prompt: L(
      'A **white** salt does not dissolve in **cold** water, dissolves when the water is **boiled**, and reappears as **white crystals** on cooling. Which salt is it?',
      'Suatu garam **putih** tidak larut dalam air **sejuk**, larut apabila air **dididihkan**, dan terbentuk semula sebagai **hablur putih** apabila disejukkan. Garam apakah itu?',
    ),
    options: [
      { id: 'a', text: L('Lead(II) chloride, PbCl₂', 'Plumbum(II) klorida, PbCl₂'), correct: true },
      { id: 'b', text: L('Silver chloride, AgCl', 'Argentum klorida, AgCl'), mis: 'saltsolubility' },
      { id: 'c', text: L('Barium sulphate, BaSO₄', 'Barium sulfat, BaSO₄'), mis: 'saltsolubility' },
      { id: 'd', text: L('Lead(II) iodide, PbI₂', 'Plumbum(II) iodida, PbI₂') },
    ],
    hints: [
      L('Only two common salts dissolve in **hot** water but not cold — both are **lead(II)** salts.', 'Hanya dua garam biasa larut dalam air **panas** tetapi tidak sejuk — kedua-duanya garam **plumbum(II)**.'),
      L('Now use the **colour**: one is white, the other is **yellow**.', 'Sekarang guna **warna**: satu putih, satu lagi **kuning**.'),
    ],
    why: L(
      '**PbCl₂** is the white PAH chloride that dissolves in **hot water**. **PbI₂** behaves the same way but is **yellow**. AgCl and BaSO₄ stay insoluble even when boiled.',
      '**PbCl₂** ialah klorida PAH berwarna putih yang larut dalam **air panas**. **PbI₂** berkelakuan sama tetapi **kuning**. AgCl dan BaSO₄ tetap tak larut walaupun dididihkan.',
    ),
  },

  b6_10: {
    ...base, id: 'b6_10', sp: '6.9', tag: 'repair',
    topic: L('6.9 Preparing a Soluble Salt', '6.9 Penyediaan Garam Terlarutkan'),
    prompt: L(
      'Which method is **BEST** for preparing pure **copper(II) sulphate (CuSO₄)** crystals in the lab?',
      'Kaedah manakah **PALING SESUAI** untuk menyediakan hablur **kuprum(II) sulfat (CuSO₄)** tulen di makmal?',
    ),
    options: [
      { id: 'a', text: L('Excess CuO powder + warm dilute H₂SO₄', 'Serbuk CuO berlebihan + H₂SO₄ cair suam'), correct: true },
      { id: 'b', text: L('Excess copper metal + dilute H₂SO₄', 'Logam kuprum berlebihan + H₂SO₄ cair'), mis: 'saltprep' },
      { id: 'c', text: L('Cu(NO₃)₂(aq) + Na₂SO₄(aq), then filter', 'Cu(NO₃)₂(ak) + Na₂SO₄(ak), kemudian turas'), mis: 'saltprep' },
      { id: 'd', text: L('Titrate Cu(OH)₂ solid using a burette', 'Titratkan pepejal Cu(OH)₂ menggunakan buret'), mis: 'saltprep' },
    ],
    hints: [
      L('First decide: is CuSO₄ **soluble** or **insoluble**?', 'Mula-mula tentukan: CuSO₄ **larut** atau **tak larut**?'),
      L('Soluble and **not** an Na⁺/K⁺/NH₄⁺ salt → **acid + excess insoluble base**.', 'Larut dan **bukan** garam Na⁺/K⁺/NH₄⁺ → **asid + bes tak larut berlebihan**.'),
      L('Check the reactivity series: does **copper metal** react with dilute acid?', 'Semak siri kereaktifan: adakah **logam kuprum** bertindak balas dengan asid cair?'),
    ],
    why: L(
      'CuSO₄ is **soluble**, so it can’t be made by precipitation. **Copper is below hydrogen**, so Cu metal does **not** react with dilute H₂SO₄. Adding **excess CuO** makes sure all the acid reacts, and the leftover solid is simply **filtered off**. Titration is only for Na⁺/K⁺/NH₄⁺ salts.',
      'CuSO₄ **larut**, jadi tidak boleh disediakan melalui pemendakan. **Kuprum di bawah hidrogen**, jadi logam Cu **tidak** bertindak balas dengan H₂SO₄ cair. **CuO berlebihan** memastikan semua asid bertindak balas, dan baki pepejal hanya **dituras**. Pentitratan hanya untuk garam Na⁺/K⁺/NH₄⁺.',
    ),
  },

  b6_24: {
    ...base, id: 'b6_24', sp: '6.9', tag: 'advance',
    topic: L('6.9 Preparing an Insoluble Salt', '6.9 Penyediaan Garam Tak Terlarutkan'),
    prompt: L('Which pair of substances is **BEST** for preparing **barium sulphate, BaSO₄**?', 'Pasangan bahan manakah **PALING SESUAI** untuk menyediakan **barium sulfat, BaSO₄**?'),
    options: [
      { id: 'a', text: L('BaCl₂(aq) + Na₂SO₄(aq)', 'BaCl₂(ak) + Na₂SO₄(ak)'), correct: true },
      { id: 'b', text: L('BaCO₃(s) + H₂SO₄(aq)', 'BaCO₃(p) + H₂SO₄(ak)'), mis: 'saltprep' },
      { id: 'c', text: L('Ba(NO₃)₂(aq) + PbSO₄(s)', 'Ba(NO₃)₂(ak) + PbSO₄(p)'), mis: 'saltprep' },
      { id: 'd', text: L('BaCl₂(aq) + NaCl(aq)', 'BaCl₂(ak) + NaCl(ak)'), mis: 'saltprep' },
    ],
    hints: [
      L('BaSO₄ is **insoluble** — which preparation method does that call for?', 'BaSO₄ **tak larut** — kaedah penyediaan mana yang sesuai?'),
      L('Precipitation needs **two aqueous solutions**: one with **Ba²⁺**, one with **SO₄²⁻**.', 'Pemendakan memerlukan **dua larutan akueus**: satu dengan **Ba²⁺**, satu dengan **SO₄²⁻**.'),
      L('Look for **(s)** in the options — a solid can’t supply free ions.', 'Cari **(p)** dalam pilihan — pepejal tidak membekalkan ion bebas.'),
    ],
    why: L(
      '`Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)`. With solid **BaCO₃**, a layer of insoluble BaSO₄ **coats** the solid and stops the reaction. **PbSO₄** is insoluble, so it gives no SO₄²⁻ ions, and **NaCl** has no sulphate at all.',
      '`Ba²⁺(ak) + SO₄²⁻(ak) → BaSO₄(p)`. Dengan pepejal **BaCO₃**, lapisan BaSO₄ tak larut **menyaluti** pepejal dan menghentikan tindak balas. **PbSO₄** tak larut, jadi tiada ion SO₄²⁻, dan **NaCl** langsung tiada sulfat.',
    ),
  },

  b6_11: {
    ...base, id: 'b6_11', sp: '6.9', tag: 'advance',
    topic: L('6.9 Ionic Equations', '6.9 Persamaan Ion'),
    figure: {
      kind: 'tubes',
      items: [
        { caption: [L('Pb(NO₃)₂(aq)', 'Pb(NO₃)₂(ak)')], liquid: '#E3EDF0' },
        { top: L('KI(aq)', 'KI(ak)'), caption: [L('Yellow', 'Mendakan'), L('precipitate', 'kuning')], liquid: '#FBF6D8', ppt: '#F2C200' },
      ],
    },
    prompt: L(
      'The diagram shows the preparation of **lead(II) iodide**. What is the **ionic equation** for the reaction?',
      'Rajah menunjukkan penyediaan **plumbum(II) iodida**. Apakah **persamaan ion** bagi tindak balas ini?',
    ),
    options: [
      { id: 'a', text: 'Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)', correct: true },
      { id: 'b', text: 'Pb²⁺(aq) + I⁻(aq) → PbI(s)', mis: 'ioncharge' },
      { id: 'c', text: 'K⁺(aq) + NO₃⁻(aq) → KNO₃(s)', mis: 'saltsolubility' },
      { id: 'd', text: 'Pb(s) + 2I⁻(aq) → PbI₂(s)', mis: 'saltprep' },
    ],
    hints: [
      L('An ionic equation shows **only the ions that form the precipitate**.', 'Persamaan ion hanya menunjukkan **ion yang membentuk mendakan**.'),
      L('**K⁺** and **NO₃⁻** stay dissolved — they are **spectator ions**.', '**K⁺** dan **NO₃⁻** kekal terlarut — ia **ion pemerhati**.'),
      L('Balance the charges: **Pb²⁺** needs **how many I⁻**?', 'Imbangkan cas: **Pb²⁺** perlukan **berapa I⁻**?'),
    ],
    why: L(
      '`Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)`. One Pb²⁺ (+2) needs **two I⁻** (−1 each). KNO₃ is a nitrate, so it stays **dissolved** — it never precipitates.',
      '`Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p)`. Satu Pb²⁺ (+2) memerlukan **dua I⁻** (−1 setiap satu). KNO₃ ialah nitrat, jadi ia kekal **terlarut** — tidak pernah memendak.',
    ),
  },

  /* ======================= 6.10 – 6.11 · Heat & ion tests ======================= */
  b6_12: {
    ...base, id: 'b6_12', sp: '6.10', tag: 'advance',
    topic: L('6.10 Effect of Heat on Salts', '6.10 Tindakan Haba ke atas Garam'),
    figure: {
      kind: 'heat',
      receiver: 'splinter',
      solid: '#FFFFFF',
      solidLabel: L('White solid X', 'Pepejal putih X'),
      gas: '#A0522D',
      gasLabel: L('Brown gas', 'Gas perang'),
    },
    prompt: L(
      'Solid X is heated strongly. A **brown gas** is given off and the glowing splinter **relights**. The residue is **brown when hot** and **yellow when cold**. What is X?',
      'Pepejal X dipanaskan dengan kuat. **Gas perang** terbebas dan kayu uji berbara **menyala**. Baki **perang ketika panas** dan **kuning ketika sejuk**. Apakah X?',
    ),
    options: [
      { id: 'a', text: L('Lead(II) nitrate, Pb(NO₃)₂', 'Plumbum(II) nitrat, Pb(NO₃)₂'), correct: true },
      { id: 'b', text: L('Zinc nitrate, Zn(NO₃)₂', 'Zink nitrat, Zn(NO₃)₂'), mis: 'heatcolour' },
      { id: 'c', text: L('Lead(II) carbonate, PbCO₃', 'Plumbum(II) karbonat, PbCO₃'), mis: 'heatcolour' },
      { id: 'd', text: L('Potassium nitrate, KNO₃', 'Kalium nitrat, KNO₃'), mis: 'heatcolour' },
    ],
    hints: [
      L('**Brown gas = NO₂**. Which type of salt gives off NO₂?', '**Gas perang = NO₂**. Jenis garam apa membebaskan NO₂?'),
      L('Relighting the splinter means **O₂** too. Now the **residue colour** tells you the metal.', 'Kayu uji menyala bermaksud **O₂** juga. Sekarang **warna baki** memberitahu logamnya.'),
      L('**ZnO**: yellow hot / white cold. **PbO**: brown hot / yellow cold.', '**ZnO**: kuning panas / putih sejuk. **PbO**: perang panas / kuning sejuk.'),
    ],
    why: L(
      '`2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂`. NO₂ is the **brown gas**, O₂ **relights** the splinter, and **PbO** is brown when hot, yellow when cold. Zn(NO₃)₂ would leave ZnO (yellow → white), PbCO₃ gives no brown gas, and KNO₃ gives **O₂ only**.',
      '`2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂`. NO₂ ialah **gas perang**, O₂ **menyalakan** kayu uji, dan **PbO** perang ketika panas, kuning ketika sejuk. Zn(NO₃)₂ meninggalkan ZnO (kuning → putih), PbCO₃ tiada gas perang, dan KNO₃ hanya membebaskan **O₂**.',
    ),
  },

  b6_13: {
    ...base, id: 'b6_13', sp: '6.10', tag: 'refresh',
    topic: L('6.10 Heating Carbonates', '6.10 Pemanasan Garam Karbonat'),
    figure: { kind: 'heat', receiver: 'limewater', solid: '#3E9E6B', solidLabel: L('Green solid Y', 'Pepejal hijau Y'), limewater: '#E4EFF2' },
    prompt: L(
      'Green solid Y is heated. It leaves a **black** residue and the limewater turns **chalky**. What is Y?',
      'Pepejal hijau Y dipanaskan. Ia meninggalkan baki **hitam** dan air kapur menjadi **keruh**. Apakah Y?',
    ),
    options: [
      { id: 'a', text: L('Copper(II) carbonate, CuCO₃', 'Kuprum(II) karbonat, CuCO₃'), correct: true },
      { id: 'b', text: L('Zinc carbonate, ZnCO₃', 'Zink karbonat, ZnCO₃'), mis: 'heatcolour' },
      { id: 'c', text: L('Sodium carbonate, Na₂CO₃', 'Natrium karbonat, Na₂CO₃'), mis: 'heatcolour' },
      { id: 'd', text: L('Iron(II) sulphate, FeSO₄', 'Ferum(II) sulfat, FeSO₄') },
    ],
    hints: [
      L('Chalky limewater means **CO₂** — so Y is a **carbonate**.', 'Air kapur keruh bermaksud **CO₂** — jadi Y ialah **karbonat**.'),
      L('Which carbonate is **green**, and which oxide is **black**?', 'Karbonat mana yang **hijau**, dan oksida mana yang **hitam**?'),
    ],
    why: L(
      '`CuCO₃ (green) → CuO (black) + CO₂`. ZnCO₃ is white and leaves ZnO (yellow hot, white cold). **Na₂CO₃ does not decompose** on heating.',
      '`CuCO₃ (hijau) → CuO (hitam) + CO₂`. ZnCO₃ putih dan meninggalkan ZnO (kuning panas, putih sejuk). **Na₂CO₃ tidak terurai** apabila dipanaskan.',
    ),
  },

  b6_25: {
    ...base, id: 'b6_25', sp: '6.10', tag: 'advance',
    topic: L('6.10 Heating Nitrates', '6.10 Pemanasan Garam Nitrat'),
    prompt: L(
      'Which salt, when heated strongly, releases **ONLY** a colourless gas that **relights a glowing splinter**?',
      'Garam manakah, apabila dipanaskan dengan kuat, membebaskan **HANYA** gas tak berwarna yang **menyalakan kayu uji berbara**?',
    ),
    options: [
      { id: 'a', text: L('Potassium nitrate, KNO₃', 'Kalium nitrat, KNO₃'), correct: true },
      { id: 'b', text: L('Copper(II) nitrate, Cu(NO₃)₂', 'Kuprum(II) nitrat, Cu(NO₃)₂'), mis: 'heatcolour' },
      { id: 'c', text: L('Zinc nitrate, Zn(NO₃)₂', 'Zink nitrat, Zn(NO₃)₂'), mis: 'heatcolour' },
      { id: 'd', text: L('Calcium carbonate, CaCO₃', 'Kalsium karbonat, CaCO₃'), mis: 'heatcolour' },
    ],
    hints: [
      L('Relights a glowing splinter = **oxygen**.', 'Menyalakan kayu uji berbara = **oksigen**.'),
      L('Most nitrates also give **brown NO₂**. Only **two** nitrates give O₂ alone.', 'Kebanyakan nitrat juga membebaskan **NO₂ perang**. Hanya **dua** nitrat membebaskan O₂ sahaja.'),
      L('Those two are the nitrates of the **most reactive** metals: **K** and **Na**.', 'Dua itu ialah nitrat bagi logam **paling reaktif**: **K** dan **Na**.'),
    ],
    why: L(
      '`2KNO₃ → 2KNO₂ + O₂` — oxygen only, no brown gas. Cu(NO₃)₂ and Zn(NO₃)₂ give **brown NO₂ + O₂**, and CaCO₃ gives **CO₂**.',
      '`2KNO₃ → 2KNO₂ + O₂` — oksigen sahaja, tiada gas perang. Cu(NO₃)₂ dan Zn(NO₃)₂ membebaskan **NO₂ perang + O₂**, dan CaCO₃ membebaskan **CO₂**.',
    ),
  },

  b6_26: {
    ...base, id: 'b6_26', sp: '6.10', tag: 'advance',
    topic: L('6.10 Heating Carbonates', '6.10 Pemanasan Garam Karbonat'),
    figure: { kind: 'heat', receiver: 'limewater', solid: '#FFFFFF', solidLabel: L('White solid P', 'Pepejal putih P'), limewater: '#E4EFF2' },
    prompt: L(
      'The limewater turns **chalky**. The residue is **yellow when hot** and **white when cold**. What is P?',
      'Air kapur menjadi **keruh**. Baki berwarna **kuning ketika panas** dan **putih ketika sejuk**. Apakah P?',
    ),
    options: [
      { id: 'a', text: L('Zinc carbonate, ZnCO₃', 'Zink karbonat, ZnCO₃'), correct: true },
      { id: 'b', text: L('Zinc nitrate, Zn(NO₃)₂', 'Zink nitrat, Zn(NO₃)₂'), mis: 'heatcolour' },
      { id: 'c', text: L('Lead(II) carbonate, PbCO₃', 'Plumbum(II) karbonat, PbCO₃'), mis: 'heatcolour' },
      { id: 'd', text: L('Magnesium carbonate, MgCO₃', 'Magnesium karbonat, MgCO₃'), mis: 'heatcolour' },
    ],
    hints: [
      L('Chalky limewater → **CO₂** → P is a **carbonate**.', 'Air kapur keruh → **CO₂** → P ialah **karbonat**.'),
      L('**Yellow hot, white cold** is the signature of one oxide.', '**Kuning panas, putih sejuk** ialah ciri satu oksida.'),
    ],
    why: L(
      '`ZnCO₃ → ZnO + CO₂`, and **ZnO** is **yellow when hot, white when cold**. PbO is brown/yellow and MgO stays white. Zn(NO₃)₂ would give **brown NO₂**, not CO₂.',
      '`ZnCO₃ → ZnO + CO₂`, dan **ZnO** **kuning ketika panas, putih ketika sejuk**. PbO perang/kuning dan MgO kekal putih. Zn(NO₃)₂ membebaskan **NO₂ perang**, bukan CO₂.',
    ),
  },

  b6_27: {
    ...base, id: 'b6_27', sp: '6.10', tag: 'refresh',
    topic: L('6.10 Gas Tests', '6.10 Ujian Gas'),
    prompt: L(
      'A gas turns moist blue litmus paper **red** and then **bleaches** it white. What is the gas?',
      'Suatu gas menukarkan kertas litmus biru lembap kepada **merah** dan kemudian **melunturkannya**. Apakah gas itu?',
    ),
    options: [
      { id: 'a', text: L('Chlorine, Cl₂', 'Klorin, Cl₂'), correct: true },
      { id: 'b', text: L('Hydrogen chloride, HCl', 'Hidrogen klorida, HCl') },
      { id: 'c', text: L('Sulphur dioxide, SO₂', 'Sulfur dioksida, SO₂') },
      { id: 'd', text: L('Nitrogen dioxide, NO₂', 'Nitrogen dioksida, NO₂') },
    ],
    hints: [
      L('Turning blue litmus red just means **acidic** — lots of gases do that.', 'Menukar litmus biru kepada merah hanya bermaksud **berasid** — banyak gas begitu.'),
      L('The key word is **bleaches**. Which gas is a **bleaching agent**?', 'Kata kunci ialah **meluntur**. Gas mana ialah **agen peluntur**?'),
    ],
    why: L(
      '**Cl₂** is acidic **and** a bleaching agent. **HCl** gives white fumes with NH₃, **SO₂** decolourises purple acidified KMnO₄, and **NO₂** is a brown gas — none of them bleach litmus.',
      '**Cl₂** berasid **dan** agen peluntur. **HCl** membentuk wasap putih dengan NH₃, **SO₂** menyahwarnakan KMnO₄ berasid ungu, dan **NO₂** gas perang — tiada yang melunturkan litmus.',
    ),
  },

  b6_14: {
    ...base, id: 'b6_14', sp: '6.11', tag: 'advance',
    topic: L('6.11 Anion Tests', '6.11 Ujian Anion'),
    figure: {
      kind: 'brownring',
      solution: [L('Salt solution', 'Larutan garam'), L('+ dilute H₂SO₄', '+ H₂SO₄ cair'), L('+ FeSO₄(aq)', '+ FeSO₄(ak)')],
    },
    prompt: L('The test in the diagram gives a **brown ring**. Which anion is **confirmed** in the salt?', 'Ujian dalam rajah menghasilkan **cincin perang**. Anion manakah **disahkan** hadir dalam garam itu?'),
    options: [
      { id: 'a', text: L('Nitrate ion, NO₃⁻', 'Ion nitrat, NO₃⁻'), correct: true },
      { id: 'b', text: L('Sulphate ion, SO₄²⁻', 'Ion sulfat, SO₄²⁻'), mis: 'iontest' },
      { id: 'c', text: L('Chloride ion, Cl⁻', 'Ion klorida, Cl⁻'), mis: 'iontest' },
      { id: 'd', text: L('Carbonate ion, CO₃²⁻', 'Ion karbonat, CO₃²⁻'), mis: 'iontest' },
    ],
    hints: [
      L('Each anion has its own confirmatory reagent. Rule out the ones you know.', 'Setiap anion ada reagen pengesahan tersendiri. Singkirkan yang kamu tahu.'),
      L('**AgNO₃** → Cl⁻, **BaCl₂** → SO₄²⁻, **dilute acid + limewater** → CO₃²⁻.', '**AgNO₃** → Cl⁻, **BaCl₂** → SO₄²⁻, **asid cair + air kapur** → CO₃²⁻.'),
    ],
    why: L(
      'The **brown ring test** (dilute H₂SO₄ + FeSO₄ + concentrated H₂SO₄ down the side) confirms the **nitrate ion, NO₃⁻**. The ring forms where the two layers meet.',
      '**Ujian cincin perang** (H₂SO₄ cair + FeSO₄ + H₂SO₄ pekat dititis di tepi) mengesahkan **ion nitrat, NO₃⁻**. Cincin terbentuk di sempadan dua lapisan.',
    ),
  },

  b6_15: {
    ...base, id: 'b6_15', sp: '6.11', tag: 'advance',
    topic: L('6.11 Cation Tests', '6.11 Ujian Kation'),
    figure: {
      kind: 'table',
      caption: L('Table 1', 'Jadual 1'),
      head: [L('Test on solution Z', 'Ujian ke atas larutan Z'), L('Observation', 'Pemerhatian')],
      rows: [
        [L('NaOH(aq) added until excess', 'NaOH(ak) ditambah hingga berlebihan'), L('White precipitate, dissolves in excess', 'Mendakan putih, larut dalam berlebihan')],
        [L('NH₃(aq) added until excess', 'NH₃(ak) ditambah hingga berlebihan'), L('White precipitate, insoluble in excess', 'Mendakan putih, tak larut dalam berlebihan')],
        [L('KI(aq) added', 'KI(ak) ditambah'), L('Yellow precipitate', 'Mendakan kuning')],
      ],
    },
    prompt: L('Based on **Table 1**, which cation is present in solution Z?', 'Berdasarkan **Jadual 1**, kation manakah hadir dalam larutan Z?'),
    options: [
      { id: 'a', text: 'Pb²⁺', correct: true },
      { id: 'b', text: 'Al³⁺', mis: 'iontest' },
      { id: 'c', text: 'Zn²⁺', mis: 'iontest' },
      { id: 'd', text: 'Mg²⁺', mis: 'iontest' },
    ],
    hints: [
      L('Dissolves in excess **NaOH** → **Al³⁺, Zn²⁺ or Pb²⁺**. Mg²⁺ is out.', 'Larut dalam **NaOH** berlebihan → **Al³⁺, Zn²⁺ atau Pb²⁺**. Mg²⁺ terkeluar.'),
      L('**Insoluble** in excess NH₃ rules out **Zn²⁺** (it dissolves in both).', '**Tak larut** dalam NH₃ berlebihan menolak **Zn²⁺** (ia larut dalam kedua-duanya).'),
      L('Pb²⁺ and Al³⁺ look the same — the **KI** row decides it.', 'Pb²⁺ dan Al³⁺ kelihatan sama — baris **KI** yang menentukan.'),
    ],
    why: L(
      'NaOH and NH₃ narrow it to **Pb²⁺ or Al³⁺**. Only **Pb²⁺** forms a **yellow precipitate (PbI₂)** with KI(aq) — Al³⁺ gives no precipitate. Zn²⁺ is ruled out because it dissolves in **both** excess NaOH and NH₃.',
      'NaOH dan NH₃ menyempitkan pilihan kepada **Pb²⁺ atau Al³⁺**. Hanya **Pb²⁺** membentuk **mendakan kuning (PbI₂)** dengan KI(ak) — Al³⁺ tiada mendakan. Zn²⁺ ditolak kerana ia larut dalam **kedua-dua** NaOH dan NH₃ berlebihan.',
    ),
  },

  b6_28: {
    ...base, id: 'b6_28', sp: '6.11', tag: 'advance',
    topic: L('6.11 Testing Iron Ions', '6.11 Ujian Ion Ferum'),
    figure: {
      kind: 'table',
      caption: L('Table 1', 'Jadual 1'),
      head: [L('Test on solution Q', 'Ujian ke atas larutan Q'), L('Observation', 'Pemerhatian')],
      rows: [
        [L('NaOH(aq) added until excess', 'NaOH(ak) ditambah hingga berlebihan'), L('Dirty green precipitate, insoluble in excess', 'Mendakan hijau kotor, tak larut dalam berlebihan')],
        [L('K₃[Fe(CN)₆](aq) added', 'K₃[Fe(CN)₆](ak) ditambah'), L('Dark blue precipitate', 'Mendakan biru tua')],
      ],
    },
    prompt: L('Based on **Table 1**, which cation is present in solution Q?', 'Berdasarkan **Jadual 1**, kation manakah hadir dalam larutan Q?'),
    options: [
      { id: 'a', text: 'Fe²⁺', correct: true },
      { id: 'b', text: 'Fe³⁺', mis: 'iontest' },
      { id: 'c', text: 'Cu²⁺', mis: 'iontest' },
      { id: 'd', text: 'Zn²⁺', mis: 'iontest' },
    ],
    hints: [
      L('A **coloured** precipitate with NaOH means a **transition metal** ion.', 'Mendakan **berwarna** dengan NaOH bermaksud ion **logam peralihan**.'),
      L('NaOH colours: **Fe²⁺ dirty green**, **Fe³⁺ reddish-brown**, **Cu²⁺ blue**.', 'Warna dengan NaOH: **Fe²⁺ hijau kotor**, **Fe³⁺ perang kemerahan**, **Cu²⁺ biru**.'),
    ],
    why: L(
      '**Fe²⁺** gives dirty green **Fe(OH)₂** with NaOH and a **dark blue** precipitate with **K₃[Fe(CN)₆]**. Fe³⁺ would give a **reddish-brown** precipitate with NaOH (and dark blue with **K₄**[Fe(CN)₆] instead).',
      '**Fe²⁺** memberi **Fe(OH)₂** hijau kotor dengan NaOH dan mendakan **biru tua** dengan **K₃[Fe(CN)₆]**. Fe³⁺ akan memberi mendakan **perang kemerahan** dengan NaOH (dan biru tua dengan **K₄**[Fe(CN)₆]).',
    ),
  },

  b6_29: {
    ...base, id: 'b6_29', sp: '6.11', tag: 'refresh',
    topic: L('6.11 Cation Test with NH₃', '6.11 Ujian Kation dengan NH₃'),
    figure: {
      kind: 'tubes',
      items: [{ top: [L('NH₃(aq)', 'NH₃(ak)'), L('until excess', 'hingga berlebihan')], caption: [L('CuSO₄(aq)', 'CuSO₄(ak)')], liquid: '#9CC9EE' }],
    },
    prompt: L(
      'Aqueous ammonia is added **drop by drop until in excess** to copper(II) sulphate solution. What is observed?',
      'Larutan ammonia ditambah **titis demi titis hingga berlebihan** ke dalam larutan kuprum(II) sulfat. Apakah pemerhatiannya?',
    ),
    options: [
      { id: 'a', text: L('Blue ppt forms, then dissolves into a dark blue solution', 'Mendakan biru terbentuk, kemudian larut menjadi larutan biru tua'), correct: true },
      { id: 'b', text: L('Blue ppt forms and stays in excess', 'Mendakan biru terbentuk dan kekal dalam berlebihan'), mis: 'iontest' },
      { id: 'c', text: L('White ppt forms, then dissolves', 'Mendakan putih terbentuk, kemudian larut'), mis: 'iontest' },
      { id: 'd', text: L('No change is observed', 'Tiada perubahan'), mis: 'iontest' },
    ],
    hints: [
      L('Cu²⁺ salts are **blue**, so the precipitate Cu(OH)₂ is **blue** too.', 'Garam Cu²⁺ **biru**, jadi mendakan Cu(OH)₂ juga **biru**.'),
      L('The words **until excess** matter: Cu²⁺ behaves **differently** in excess NH₃ than in excess NaOH.', 'Perkataan **hingga berlebihan** penting: Cu²⁺ berkelakuan **berbeza** dalam NH₃ berlebihan berbanding NaOH berlebihan.'),
    ],
    why: L(
      'First a **blue precipitate** of Cu(OH)₂ forms. In **excess NH₃** it **dissolves** to give a **dark blue solution**. In excess **NaOH** the blue precipitate would stay.',
      'Mula-mula **mendakan biru** Cu(OH)₂ terbentuk. Dalam **NH₃ berlebihan** ia **larut** membentuk **larutan biru tua**. Dalam **NaOH** berlebihan mendakan biru akan kekal.',
    ),
  },

  b6_30: {
    ...base, id: 'b6_30', sp: '6.11', tag: 'advance',
    topic: L('6.11 Cation Tests (Ca²⁺ vs Mg²⁺)', '6.11 Ujian Kation (Ca²⁺ vs Mg²⁺)'),
    figure: {
      kind: 'table',
      caption: L('Table 1', 'Jadual 1'),
      head: [L('Test on solution R', 'Ujian ke atas larutan R'), L('Observation', 'Pemerhatian')],
      rows: [
        [L('NaOH(aq) added until excess', 'NaOH(ak) ditambah hingga berlebihan'), L('White precipitate, insoluble in excess', 'Mendakan putih, tak larut dalam berlebihan')],
        [L('NH₃(aq) added until excess', 'NH₃(ak) ditambah hingga berlebihan'), L('No precipitate', 'Tiada mendakan')],
      ],
    },
    prompt: L('Based on **Table 1**, which cation is present in solution R?', 'Berdasarkan **Jadual 1**, kation manakah hadir dalam larutan R?'),
    options: [
      { id: 'a', text: 'Ca²⁺', correct: true },
      { id: 'b', text: 'Mg²⁺', mis: 'iontest' },
      { id: 'c', text: 'Al³⁺', mis: 'iontest' },
      { id: 'd', text: 'Zn²⁺', mis: 'iontest' },
    ],
    hints: [
      L('**Insoluble** in excess NaOH rules out **Al³⁺** and **Zn²⁺**.', '**Tak larut** dalam NaOH berlebihan menolak **Al³⁺** dan **Zn²⁺**.'),
      L('Ca²⁺ and Mg²⁺ are left. Which one gives **no precipitate at all** with NH₃?', 'Tinggal Ca²⁺ dan Mg²⁺. Yang mana **langsung tiada mendakan** dengan NH₃?'),
    ],
    why: L(
      '**Ca²⁺** is the only cation with a white precipitate in NaOH but **no precipitate in NH₃**. **Mg²⁺** gives a white precipitate with **both**. Al³⁺ and Zn²⁺ would **dissolve** in excess NaOH.',
      '**Ca²⁺** satu-satunya kation yang memberi mendakan putih dengan NaOH tetapi **tiada mendakan dengan NH₃**. **Mg²⁺** memberi mendakan putih dengan **kedua-duanya**. Al³⁺ dan Zn²⁺ akan **larut** dalam NaOH berlebihan.',
    ),
  },

  /* ======================= Set 1 top-up · every subtopic ≥ 3 ======================= */
  b6_31: {
    ...base, id: 'b6_31', sp: '6.1', tag: 'refresh',
    topic: L('6.1 Role of Water in Alkalis', '6.1 Peranan Air dalam Alkali'),
    figure: {
      kind: 'beakers',
      items: [
        { label: [L('NH₃ in', 'NH₃ dalam'), L('water', 'air')], liquid: '#E6F1F8', strip: '#3D7DD8', stripLabel: L('litmus', 'litmus') },
        { label: [L('Dry NH₃ in', 'NH₃ kering dalam'), L('trichloromethane', 'triklorometana')], liquid: '#F8F3E4', strip: '#E2504B', stripLabel: L('litmus', 'litmus') },
      ],
    },
    prompt: L(
      'Moist **red** litmus paper turns **blue** in ammonia dissolved in **water**, but stays **red** in ammonia dissolved in **trichloromethane**. Which statement explains this?',
      'Kertas litmus **merah** lembap bertukar **biru** dalam ammonia yang dilarutkan dalam **air**, tetapi kekal **merah** dalam ammonia yang dilarutkan dalam **triklorometana**. Pernyataan manakah yang menerangkannya?',
    ),
    options: [
      { id: 'a', text: L('NH₃ reacts with water to form OH⁻ ions', 'NH₃ bertindak balas dengan air membentuk ion OH⁻'), correct: true },
      { id: 'b', text: L('Trichloromethane contains H⁺ ions that neutralise NH₃', 'Triklorometana mengandungi ion H⁺ yang meneutralkan NH₃'), mis: 'waterion' },
      { id: 'c', text: L('NH₃ becomes an acid in trichloromethane', 'NH₃ menjadi asid dalam triklorometana'), mis: 'waterion' },
      { id: 'd', text: L('Water itself is an alkali', 'Air sendiri ialah alkali') },
    ],
    hints: [
      L('Alkaline properties come from one particular **ion**. Which one?', 'Sifat alkali datang daripada satu **ion** tertentu. Ion apa?'),
      L('NH₃ only produces that ion when it reacts with **water**.', 'NH₃ hanya menghasilkan ion itu apabila ia bertindak balas dengan **air**.'),
    ],
    why: L(
      '`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`. Without water, NH₃ stays as **molecules**, so there are **no OH⁻ ions** to turn red litmus blue. Trichloromethane is neutral — it has no H⁺ ions.',
      '`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`. Tanpa air, NH₃ kekal sebagai **molekul**, jadi **tiada ion OH⁻** untuk menukar litmus merah kepada biru. Triklorometana neutral — ia tiada ion H⁺.',
    ),
  },

  b6_32: {
    ...base, id: 'b6_32', sp: '6.2', tag: 'advance',
    topic: L('6.2 From pH to [H⁺]', '6.2 Daripada pH kepada [H⁺]'),
    prompt: L(
      'A sample of hydrochloric acid has a pH of **2**. What is the concentration of **H⁺ ions** in it?',
      'Satu sampel asid hidroklorik mempunyai pH **2**. Berapakah kepekatan **ion H⁺** di dalamnya?',
    ),
    math: [{ expr: 'pH = −log[H⁺]' }],
    work: [
      { expr: '2 = −log[H⁺]' },
      { expr: '[H⁺] = 10⁻² = 0.01 mol dm⁻³' },
    ],
    options: [
      { id: 'a', text: '0.01 mol dm⁻³', correct: true },
      { id: 'b', text: '0.1 mol dm⁻³' },
      { id: 'c', text: '0.2 mol dm⁻³' },
      { id: 'd', text: '2.0 mol dm⁻³' },
    ],
    hints: [
      L('pH and [H⁺] are linked by a **log**. Work backwards.', 'pH dan [H⁺] dihubungkan oleh **log**. Kerja ke belakang.'),
      L('If pH = −log[H⁺], then **[H⁺] = 10⁻ᵖᴴ**.', 'Jika pH = −log[H⁺], maka **[H⁺] = 10⁻ᵖᴴ**.'),
    ],
    why: L(
      '**[H⁺] = 10⁻²** = **0.01 mol dm⁻³**. Each pH unit is a **×10** change — pH 1 would be 0.1 mol dm⁻³. Choosing **2.0** mixes up the pH number with the concentration.',
      '**[H⁺] = 10⁻²** = **0.01 mol dm⁻³**. Setiap unit pH ialah perubahan **×10** — pH 1 ialah 0.1 mol dm⁻³. Memilih **2.0** mengelirukan nombor pH dengan kepekatan.',
    ),
  },

  b6_33: {
    ...base, id: 'b6_33', sp: '6.3', tag: 'refresh',
    topic: L('6.3 Strong & Weak Alkalis', '6.3 Alkali Kuat & Lemah'),
    prompt: L('Which of the following is a **weak alkali**?', 'Antara berikut, yang manakah merupakan **alkali lemah**?'),
    options: [
      { id: 'a', text: L('Aqueous ammonia, NH₃(aq)', 'Ammonia akueus, NH₃(ak)'), correct: true },
      { id: 'b', text: L('Sodium hydroxide, NaOH(aq)', 'Natrium hidroksida, NaOH(ak)'), mis: 'acidstrength' },
      { id: 'c', text: L('Potassium hydroxide, KOH(aq)', 'Kalium hidroksida, KOH(ak)'), mis: 'acidstrength' },
      { id: 'd', text: L('Barium hydroxide, Ba(OH)₂(aq)', 'Barium hidroksida, Ba(OH)₂(ak)'), mis: 'acidstrength' },
    ],
    hints: [
      L('**Weak** has nothing to do with concentration. It is about how much the alkali **ionises**.', '**Lemah** tiada kaitan dengan kepekatan. Ia tentang sejauh mana alkali **mengion**.'),
      L('Metal hydroxides of Group 1 and 2 ionise **completely**. Which one is **not** a metal hydroxide?', 'Hidroksida logam Kumpulan 1 dan 2 mengion **lengkap**. Yang mana **bukan** hidroksida logam?'),
    ],
    why: L(
      'NH₃ ionises **partially** in water (`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`), so it gives only a few OH⁻ ions — a **weak alkali**. NaOH, KOH and Ba(OH)₂ ionise **completely**, so they are strong alkalis.',
      'NH₃ mengion **separa** dalam air (`NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`), jadi ia menghasilkan sedikit ion OH⁻ — **alkali lemah**. NaOH, KOH dan Ba(OH)₂ mengion **lengkap**, jadi ia alkali kuat.',
    ),
  },

  b6_34: {
    ...base, id: 'b6_34', sp: '6.3', tag: 'advance',
    topic: L('6.3 Strong vs Weak Acids', '6.3 Asid Kuat vs Lemah'),
    figure: {
      kind: 'table',
      caption: L('Table 1', 'Jadual 1'),
      head: [L('Acid', 'Asid'), L('Concentration', 'Kepekatan'), L('pH', 'pH')],
      rows: [
        ['P: HCl', '0.1 mol dm⁻³', '1'],
        ['Q: CH₃COOH', '0.1 mol dm⁻³', '3'],
      ],
    },
    prompt: L(
      'Based on **Table 1**, why does acid **Q** have a **higher pH** than acid P, even though both have the **same concentration**?',
      'Berdasarkan **Jadual 1**, mengapakah asid **Q** mempunyai **pH lebih tinggi** daripada asid P walaupun kedua-duanya mempunyai **kepekatan yang sama**?',
    ),
    options: [
      { id: 'a', text: L('Q ionises partially, so its [H⁺] is lower', 'Q mengion separa, jadi [H⁺]nya lebih rendah'), correct: true },
      { id: 'b', text: L('Q ionises completely, so its [H⁺] is higher', 'Q mengion lengkap, jadi [H⁺]nya lebih tinggi'), mis: 'acidstrength' },
      { id: 'c', text: L('Q has more H atoms per molecule', 'Q mempunyai lebih banyak atom H per molekul') },
      { id: 'd', text: L('Q does not dissolve in water', 'Q tidak larut dalam air'), mis: 'waterion' },
    ],
    hints: [
      L('**Higher pH** means **fewer** H⁺ ions. Why would Q have fewer?', '**pH lebih tinggi** bermaksud **kurang** ion H⁺. Mengapa Q ada lebih sedikit?'),
      L('Same concentration, different pH → compare the **degree of ionisation**.', 'Kepekatan sama, pH berbeza → bandingkan **darjah pengionan**.'),
    ],
    why: L(
      'CH₃COOH is a **weak acid**: only a small fraction of its molecules ionise, so **[H⁺] is lower** and the pH is **higher**. HCl ionises **completely**. CH₃COOH has 4 H atoms but only **one** can ionise, so more H atoms doesn’t help.',
      'CH₃COOH ialah **asid lemah**: hanya sebahagian kecil molekulnya mengion, jadi **[H⁺] lebih rendah** dan pH **lebih tinggi**. HCl mengion **lengkap**. CH₃COOH ada 4 atom H tetapi hanya **satu** boleh mengion.',
    ),
  },

  b6_35: {
    ...base, id: 'b6_35', sp: '6.4', tag: 'refresh',
    topic: L('6.4 Acid + Metal Oxide', '6.4 Asid + Oksida Logam'),
    prompt: L(
      'Black **copper(II) oxide** powder is added to warm dilute **sulphuric acid**. What are the products?',
      'Serbuk hitam **kuprum(II) oksida** ditambah kepada **asid sulfurik** cair yang suam. Apakah hasil tindak balasnya?',
    ),
    options: [
      { id: 'a', text: L('Copper(II) sulphate and water', 'Kuprum(II) sulfat dan air'), correct: true },
      { id: 'b', text: L('Copper(II) sulphate and hydrogen', 'Kuprum(II) sulfat dan hidrogen') },
      { id: 'c', text: L('Copper(II) sulphate, water and carbon dioxide', 'Kuprum(II) sulfat, air dan karbon dioksida') },
      { id: 'd', text: L('Copper and water', 'Kuprum dan air') },
    ],
    hints: [
      L('A metal oxide is a **base**. What does acid + base always give?', 'Oksida logam ialah **bes**. Apakah hasil asid + bes?'),
      L('No **metal** is reacting, and no **carbonate** is present. So which gases are impossible?', 'Tiada **logam** bertindak balas, dan tiada **karbonat**. Jadi gas apa yang mustahil?'),
    ],
    why: L(
      '`CuO + H₂SO₄ → CuSO₄ + H₂O`. Acid + base → **salt + water only**, and the solution turns **blue**. Hydrogen needs a reactive **metal**; CO₂ needs a **carbonate**.',
      '`CuO + H₂SO₄ → CuSO₄ + H₂O`. Asid + bes → **garam + air sahaja**, dan larutan menjadi **biru**. Hidrogen memerlukan **logam** reaktif; CO₂ memerlukan **karbonat**.',
    ),
  },

  b6_36: {
    ...base, id: 'b6_36', sp: '6.5', tag: 'refresh',
    topic: L('6.5 mol dm⁻³ to g dm⁻³', '6.5 mol dm⁻³ kepada g dm⁻³'),
    prompt: L(
      'A sodium hydroxide solution has a concentration of **0.5 mol dm⁻³**. What is its concentration in **g dm⁻³**? [RAM: Na = 23, O = 16, H = 1]',
      'Larutan natrium hidroksida mempunyai kepekatan **0.5 mol dm⁻³**. Berapakah kepekatannya dalam **g dm⁻³**? [JAR: Na = 23, O = 16, H = 1]',
    ),
    math: [{ label: L('Converting units', 'Menukar unit'), expr: 'g dm⁻³ = mol dm⁻³ × Mr' }],
    work: [
      { expr: 'Mr NaOH = 23 + 16 + 1 = 40' },
      { expr: '0.5 × 40 = 20 g dm⁻³' },
    ],
    options: [
      { id: 'a', text: '20 g dm⁻³', correct: true },
      { id: 'b', text: '80 g dm⁻³' },
      { id: 'c', text: '0.0125 g dm⁻³' },
      { id: 'd', text: '40 g dm⁻³' },
    ],
    hints: [
      L('mol → g: do you **multiply** or **divide** by Mr?', 'mol → g: kamu **darab** atau **bahagi** dengan Mr?'),
      L('Mr of NaOH = **40**. Multiply.', 'Jisim molar NaOH = **40**. Darabkan.'),
    ],
    why: L(
      'mol dm⁻³ **× Mr** = g dm⁻³, so 0.5 × 40 = **20 g dm⁻³**. **0.0125** comes from dividing by Mr (that’s the way back, g → mol).',
      'mol dm⁻³ **× Mr** = g dm⁻³, jadi 0.5 × 40 = **20 g dm⁻³**. **0.0125** datang daripada membahagi dengan Mr (itu arah sebaliknya, g → mol).',
    ),
  },

  b6_37: {
    ...base, id: 'b6_37', sp: '6.5', tag: 'advance',
    topic: L('6.5 Moles in a Solution', '6.5 Bilangan Mol dalam Larutan'),
    prompt: L(
      'How many **moles** of HCl are in **250 cm³** of **0.2 mol dm⁻³** hydrochloric acid?',
      'Berapakah **bilangan mol** HCl dalam **250 cm³** asid hidroklorik **0.2 mol dm⁻³**?',
    ),
    math: [{ label: L('V in cm³', 'V dalam cm³'), expr: 'n = {MV}/{1000}' }],
    work: [
      { expr: 'n = {0.2 × 250}/{1000}' },
      { expr: 'n = 0.05 mol' },
    ],
    options: [
      { id: 'a', text: '0.05 mol', correct: true },
      { id: 'b', text: '50 mol' },
      { id: 'c', text: '0.5 mol' },
      { id: 'd', text: '0.8 mol' },
    ],
    hints: [
      L('Concentration is per **dm³**, but the volume is in **cm³**.', 'Kepekatan adalah per **dm³**, tetapi isi padu dalam **cm³**.'),
      L('n = M × V, with V in dm³: **250 cm³ = 0.250 dm³**.', 'n = M × V, dengan V dalam dm³: **250 cm³ = 0.250 dm³**.'),
    ],
    why: L(
      'n = 0.2 × 0.250 = **0.05 mol**. **50** is what you get if you forget to divide by **1000**.',
      'n = 0.2 × 0.250 = **0.05 mol**. **50** ialah jawapan jika kamu terlupa membahagi dengan **1000**.',
    ),
  },

  b6_38: {
    ...base, id: 'b6_38', sp: '6.6', tag: 'refresh',
    topic: L('6.6 Apparatus for a Standard Solution', '6.6 Radas Larutan Piawai'),
    prompt: L(
      'Which apparatus must be used to make **exactly 250.0 cm³** of a **standard solution**?',
      'Radas manakah yang mesti digunakan untuk menyediakan **tepat 250.0 cm³** **larutan piawai**?',
    ),
    options: [
      { id: 'a', text: L('250 cm³ volumetric flask', 'Kelalang volumetrik 250 cm³'), correct: true },
      { id: 'b', text: L('250 cm³ beaker', 'Bikar 250 cm³') },
      { id: 'c', text: L('250 cm³ conical flask', 'Kelalang kon 250 cm³') },
      { id: 'd', text: L('100 cm³ measuring cylinder, used 2½ times', 'Silinder penyukat 100 cm³, digunakan 2½ kali') },
    ],
    hints: [
      L('A standard solution needs a **very accurate** volume.', 'Larutan piawai memerlukan isi padu yang **sangat tepat**.'),
      L('Which apparatus has a single **calibration mark** for one exact volume?', 'Radas manakah ada satu **tanda senggatan** untuk satu isi padu yang tepat?'),
    ],
    why: L(
      'A **volumetric flask** has one calibration mark, so you top up with distilled water until the **bottom of the meniscus** sits on the mark. Beakers, conical flasks and repeated cylinder readings are far too **inaccurate**.',
      '**Kelalang volumetrik** mempunyai satu tanda senggatan, jadi tambah air suling sehingga **bahagian bawah meniskus** berada pada tanda itu. Bikar, kelalang kon dan bacaan silinder berulang terlalu **tidak tepat**.',
    ),
  },

  b6_39: {
    ...base, id: 'b6_39', sp: '6.6', tag: 'advance',
    topic: L('6.6 Mass for a Standard Solution', '6.6 Jisim untuk Larutan Piawai'),
    prompt: L(
      'What **mass** of NaOH must be dissolved to prepare **250 cm³** of **0.1 mol dm⁻³** NaOH solution? [RAM: Na = 23, O = 16, H = 1]',
      'Berapakah **jisim** NaOH yang perlu dilarutkan untuk menyediakan **250 cm³** larutan NaOH **0.1 mol dm⁻³**? [JAR: Na = 23, O = 16, H = 1]',
    ),
    math: [
      { label: L('Moles needed', 'Mol diperlukan'), expr: 'n = {MV}/{1000}' },
      { label: L('Mass', 'Jisim'), expr: 'mass = n × Mr' },
    ],
    work: [
      { expr: 'n = {0.1 × 250}/{1000} = 0.025 mol' },
      { expr: 'mass = 0.025 × 40 = 1.0 g' },
    ],
    options: [
      { id: 'a', text: '1.0 g', correct: true },
      { id: 'b', text: '4.0 g' },
      { id: 'c', text: '10.0 g' },
      { id: 'd', text: '0.025 g' },
    ],
    hints: [
      L('Two steps: first find the **moles** needed, then turn moles into **grams**.', 'Dua langkah: cari **mol** yang diperlukan, kemudian tukar mol kepada **gram**.'),
      L('n = (0.1 × 250) ÷ 1000. Then × **Mr = 40**.', 'n = (0.1 × 250) ÷ 1000. Kemudian × **Mr = 40**.'),
    ],
    why: L(
      '0.025 mol × 40 = **1.0 g**. **4.0 g** would make a full **1 dm³**, not 250 cm³. **0.025** is the moles — the question asks for **mass**.',
      '0.025 mol × 40 = **1.0 g**. **4.0 g** untuk **1 dm³** penuh, bukan 250 cm³. **0.025** ialah bilangan mol — soalan meminta **jisim**.',
    ),
  },

  b6_40: {
    ...base, id: 'b6_40', sp: '6.7', tag: 'refresh',
    topic: L('6.7 Neutralisation in Daily Life', '6.7 Peneutralan dalam Kehidupan Harian'),
    prompt: L(
      'The soil in a vegetable farm is **too acidic**. Which substance is best added to the soil to **neutralise** it?',
      'Tanah di sebuah ladang sayur **terlalu berasid**. Bahan manakah paling sesuai ditambah untuk **meneutralkannya**?',
    ),
    options: [
      { id: 'a', text: L('Slaked lime, Ca(OH)₂', 'Kapur mati, Ca(OH)₂'), correct: true },
      { id: 'b', text: L('Ammonium sulphate, (NH₄)₂SO₄', 'Ammonium sulfat, (NH₄)₂SO₄') },
      { id: 'c', text: L('Dilute sulphuric acid', 'Asid sulfurik cair') },
      { id: 'd', text: L('Sodium chloride, NaCl', 'Natrium klorida, NaCl') },
    ],
    hints: [
      L('To cancel an **acid**, you need a **base**.', 'Untuk meneutralkan **asid**, kamu perlukan **bes**.'),
      L('Which option is a cheap, weakly soluble **base**? Ammonium salts actually make soil **more** acidic.', 'Pilihan manakah **bes** yang murah dan kurang larut? Garam ammonium sebenarnya menjadikan tanah **lebih** berasid.'),
    ],
    why: L(
      '**Slaked lime** (calcium hydroxide) is a base: `Ca(OH)₂ + 2H⁺ → Ca²⁺ + 2H₂O`. Farmers also use **quicklime** (CaO) or **limestone** (CaCO₃). Ammonium sulphate is a fertiliser that makes soil **more acidic**, and NaCl is neutral.',
      '**Kapur mati** (kalsium hidroksida) ialah bes: `Ca(OH)₂ + 2H⁺ → Ca²⁺ + 2H₂O`. Petani juga menggunakan **kapur tohor** (CaO) atau **batu kapur** (CaCO₃). Ammonium sulfat ialah baja yang menjadikan tanah **lebih berasid**, dan NaCl neutral.',
    ),
  },
}

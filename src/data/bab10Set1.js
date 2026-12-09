import { L } from './dsl.js'
import { q } from './bab10q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 2 (DSKP 10.0) — OBJECTIVE SET 1 (b10_1 – b10_14)
   Whole-chapter SPM Paper 1 style: 14 questions covering 2.1 – 2.4.
   Most questions carry a diagram or table. Never reused in subtopic practice.
   ================================================================ */

export const BAB10_SET1 = Object.fromEntries([
  /* ---- 2.1 Types of Carbon Compounds (3 Qs) ---- */
  q('b10_1', '2.1', 'refresh', ['2.1 Hydrocarbon Classification', '2.1 Pengelasan Hidrokarbon'],
    ['**Table 1** shows four carbon compounds. Which compound is an **unsaturated hydrocarbon**?', '**Jadual 1** menunjukkan empat sebatian karbon. Sebatian manakah ialah **hidrokarbon tak tepu**?'],
    [
      ['Compound R', 'Sebatian R'],
      ['Compound P', 'Sebatian P'],
      ['Compound Q', 'Sebatian Q'],
      ['Compound S', 'Sebatian S'],
    ],
    [
      ['A **hydrocarbon** contains **carbon and hydrogen only**.', '**Hidrokarbon** mengandungi unsur **karbon dan hidrogen sahaja**.'],
      ['**Unsaturated** means it has at least one **C=C** or **C≡C** multiple bond (like an alkene, CₙH₂ₙ).', '**Tak tepu** bermaksud terdapat sekurang-kurangnya satu ikatan ganda dua **C=C** atau ganda tiga **C≡C** (seperti alkena, CₙH₂ₙ).'],
    ],
    ['**Compound R (C₃H₆, propene)** contains only C and H and fits CₙH₂ₙ with a **C=C double bond**, so it is an unsaturated hydrocarbon. **P (CaCO₃)** is inorganic, **Q (C₂H₅OH)** contains oxygen (non-hydrocarbon), and **S (C₄H₁₀)** is a saturated alkane.', '**Sebatian R (C₃H₆, propena)** hanya mengandungi C dan H serta mematuhi CₙH₂ₙ dengan **ikatan ganda dua C=C**, maka ia hidrokarbon tak tepu. **P (CaCO₃)** ialah tak organik, **Q (C₂H₅OH)** mengandungi oksigen (bukan hidrokarbon), dan **S (C₄H₁₀)** ialah alkana tepu.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Compound', 'Sebatian'), L('Chemical formula', 'Formula kimia')],
        rows: [
          ['P', 'CaCO₃'],
          ['Q', 'C₂H₅OH'],
          ['R', 'C₃H₆'],
          ['S', 'C₄H₁₀'],
        ],
      },
    }),

  q('b10_2', '2.1', 'advance', ['2.1 Fractional Distillation of Petroleum', '2.1 Penyulingan Berperingkat Petroleum'],
    ['**Table 1** shows four petroleum fractions collected at different temperature ranges during fractional distillation in the laboratory. Which statement about **Fraction Z** compared with **Fraction W** is correct?', '**Jadual 1** menunjukkan empat pecahan petroleum yang dikumpulkan pada julat suhu berbeza semasa penyulingan berperingkat di makmal. Pernyataan manakah yang betul tentang **Pecahan Z** berbanding dengan **Pecahan W**?'],
    [
      ['Z is more viscous and burns with a more sooty flame', 'Z lebih likat dan terbakar dengan nyalaan lebih berjelaga'],
      ['Z is lighter in colour and evaporates faster', 'Z berwarna lebih cerah dan lebih mudah meruap'],
      ['Z has smaller hydrocarbon molecules than W', 'Z mempunyai molekul hidrokarbon yang lebih kecil daripada W'],
      ['Z has weaker van der Waals forces between its molecules', 'Z mempunyai daya tarikan van der Waals yang lebih lemah antara molekulnya'],
    ],
    [
      ['Higher boiling point = **larger hydrocarbon molecules** with more carbon atoms.', 'Takat didih lebih tinggi = **molekul hidrokarbon lebih besar** dengan lebih banyak atom karbon.'],
      ['How do viscosity and sootiness change as the carbon chain gets longer?', 'Bagaimanakah kelikatan dan kejelagaan nyalaan berubah apabila rantai karbon semakin panjang?'],
    ],
    ['**Fraction Z (160 – 200 °C)** has the highest boiling point, meaning it contains **larger molecules** with a higher percentage of carbon. Therefore, Z is **darker, more viscous, less volatile**, and burns with a **more sooty flame** than W.', '**Pecahan Z (160 – 200 °C)** mempunyai takat didih tertinggi, bermaksud molekulnya **lebih besar** dengan peratus karbon lebih tinggi. Oleh itu, Z **lebih gelap, lebih likat, kurang meruap**, dan terbakar dengan **nyalaan lebih berjelaga** berbanding W.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Fraction', 'Pecahan'), L('Boiling range / °C', 'Julat suhu didih / °C')],
        rows: [
          ['W', '30 – 80'],
          ['X', '80 – 120'],
          ['Y', '120 – 160'],
          ['Z', '160 – 200'],
        ],
      },
    }),

  q('b10_3', '2.1', 'advance', ['2.1 Catalytic Cracking', '2.1 Peretakan Bermangkin'],
    ['**Diagram 1** shows the catalytic cracking of liquid decane, **C₁₀H₂₂**, into hexane, **C₆H₁₄**, and two molecules of **Gas X**. What is **Gas X**?', '**Rajah 1** menunjukkan peretakan bermangkin cecair dekana, **C₁₀H₂₂**, kepada heksana, **C₆H₁₄**, dan dua molekul **Gas X**. Apakah **Gas X**?'],
    [
      ['Ethene, C₂H₄', 'Etena, C₂H₄'],
      ['Ethane, C₂H₆', 'Etana, C₂H₆'],
      ['But-1-ene, C₄H₈', 'But-1-ena, C₄H₈'],
      ['Methane, CH₄', 'Metana, CH₄'],
    ],
    [
      ['Balance the carbon and hydrogen atoms on both sides of `C₁₀H₂₂ → C₆H₁₄ + 2X`.', 'Imbangkan bilangan atom karbon dan hidrogen pada kedua-dua belah `C₁₀H₂₂ → C₆H₁₄ + 2X`.'],
      ['Remaining atoms for **2X**: 10 − 6 = **4 C** and 22 − 14 = **8 H**. Divide by 2!', 'Baki atom bagi **2X**: 10 − 6 = **4 C** dan 22 − 14 = **8 H**. Bahagikan dengan 2!'],
    ],
    ['From `C₁₀H₂₂ → C₆H₁₄ + 2X`, **2X** has 4 C and 8 H, so each molecule of **X** is **C₂H₄ (ethene)**. **C₄H₈** forgets the coefficient 2, while **C₂H₆** would give 26 H atoms in total.', 'Daripada `C₁₀H₂₂ → C₆H₁₄ + 2X`, **2X** mempunyai 4 C dan 8 H, maka setiap molekul **X** ialah **C₂H₄ (etena)**. **C₄H₈** mengabaikan pekali 2, manakala **C₂H₆** menjadikan jumlah H sebanyak 26.'],
    {
      figure: {
        kind: 'dehydrate',
        woolLabel: [L('Glass wool + C₁₀H₂₂', 'Wul kaca + C₁₀H₂₂')],
        catalystLabel: L('Porcelain chips', 'Serpihan porselin'),
        gasLabel: L('Gas X', 'Gas X'),
      },
      math: [{ eq: 'C₁₀H₂₂ → C₆H₁₄ + 2X' }],
      work: [
        { expr: '2X = C₁₀₋₆H₂₂₋₁₄ = C₄H₈' },
        { expr: 'X = C₂H₄' },
      ],
    }),

  /* ---- 2.2 Homologous Series (3 Qs) ---- */
  q('b10_4', '2.2', 'refresh', ['2.2 Functional Group & General Formula', '2.2 Kumpulan Berfungsi & Formula Am'],
    ['**Diagram 1** shows the structural formula of an organic compound. Which **homologous series** and **general formula** describe this compound?', '**Rajah 1** menunjukkan formula struktur bagi satu sebatian organik. **Siri homolog** dan **formula am** manakah yang mewakili sebatian ini?'],
    [
      ['Carboxylic acid · CₙH₂ₙ₊₁COOH (n = 0, 1, 2…)', 'Asid karboksilik · CₙH₂ₙ₊₁COOH (n = 0, 1, 2…)'],
      ['Alcohol · CₙH₂ₙ₊₁OH (n = 1, 2, 3…)', 'Alkohol · CₙH₂ₙ₊₁OH (n = 1, 2, 3…)'],
      ['Ester · CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁', 'Ester · CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁'],
      ['Alkene · CₙH₂ₙ (n = 2, 3, 4…)', 'Alkena · CₙH₂ₙ (n = 2, 3, 4…)'],
    ],
    [
      ['Look at the carbon on the right: it has both **=O** and **–OH** attached to the same carbon.', 'Lihat atom karbon di sebelah kanan: ia mempunyai kedua-dua **=O** dan **–OH** pada karbon yang sama.'],
      ['Together, **–COOH** is the **carboxyl** group.', 'Gabungan **–COOH** ialah kumpulan **karboksil**.'],
    ],
    ['The molecule is **propanoic acid** (CH₃CH₂COOH), containing the **carboxyl functional group (–COOH)**, so it is a **carboxylic acid** with general formula **CₙH₂ₙ₊₁COOH** (here n = 2). An alcohol only has –OH without C=O, while an ester has –COO– bonded to another carbon chain.', 'Molekul ini ialah **asid propanoik** (CH₃CH₂COOH) yang mempunyai **kumpulan berfungsi karboksil (–COOH)**, maka ia **asid karboksilik** dengan formula am **CₙH₂ₙ₊₁COOH** (di sini n = 2). Alkohol hanya ada –OH tanpa C=O, manakala ester mempunyai –COO– yang terikat pada rantai karbon lain.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'H' },
          { t: 'H', b: 'H' },
          { t: '=O', r: 'OH' },
        ],
      },
    }),

  q('b10_5', '2.2', 'refresh', ['2.2 Physical Trends in Alkanes', '2.2 Perubahan Sifat Fizik Alkana'],
    ['**Table 1** shows the boiling points of the first four straight-chain alkanes. Why does the boiling point **increase** from methane to butane?', '**Jadual 1** menunjukkan takat didih bagi empat alkana rantai lurus yang pertama. Mengapakah takat didih **meningkat** daripada metana kepada butana?'],
    [
      ['Molecular size increases, so van der Waals forces between molecules become stronger', 'Saiz molekul bertambah, maka daya tarikan van der Waals antara molekul semakin kuat'],
      ['Covalent bonds inside each molecule are broken during boiling', 'Ikatan kovalen di dalam setiap molekul diputuskan semasa pendidihan'],
      ['Hydrogen bonds between alkane molecules increase in number', 'Bilangan ikatan hidrogen antara molekul alkana bertambah'],
      ['Relative molecular mass decreases down the homologous series', 'Jisim molekul relatif berkurang menuruni siri homolog'],
    ],
    [
      ['Boiling separates molecules from one another — it overcomes **intermolecular forces**, not covalent bonds.', 'Pendidihan memisahkan molekul antara satu sama lain — ia mengatasi **daya antara molekul**, bukan ikatan kovalen.'],
      ['Alkanes have no F, O or N, so what weak attraction exists between neutral covalent molecules?', 'Alkana tiada atom F, O atau N, jadi apakah daya tarikan lemah antara molekul kovalen neutral?'],
    ],
    ['As the number of carbon atoms increases, **molecular size (and surface area)** increases, making the **van der Waals attraction forces** between molecules stronger; more heat energy is needed to overcome them. Boiling never breaks intramolecular covalent bonds, and alkanes cannot form hydrogen bonds.', 'Apabila bilangan atom karbon bertambah, **saiz molekul** bertambah, menjadikan **daya tarikan van der Waals** antara molekul semakin kuat; lebih banyak tenaga haba diperlukan untuk mengatasinya. Pendidihan tidak memutuskan ikatan kovalen dalam molekul, dan alkana tidak membentuk ikatan hidrogen.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Alkane', 'Alkana'), L('Molecular formula', 'Formula molekul'), L('Boiling point / °C', 'Takat didih / °C')],
        rows: [
          [L('Methane', 'Metana'), 'CH₄', '−162'],
          [L('Ethane', 'Etana'), 'C₂H₆', '−89'],
          [L('Propane', 'Propana'), 'C₃H₈', '−42'],
          [L('Butane', 'Butana'), 'C₄H₁₀', '−0.5'],
        ],
      },
    }),

  q('b10_6', '2.2', 'advance', ['2.2 Molecular Formula from Mr', '2.2 Formula Molekul daripada JMR'],
    ['Hydrocarbon **Y** belongs to the **alkene** homologous series and has a relative molecular mass of **56**. What is the molecular formula of **Y**? [RAM: H = 1, C = 12]', 'Hidrokarbon **Y** tergolong dalam siri homolog **alkena** dan mempunyai jisim molekul relatif **56**. Apakah formula molekul bagi **Y**? [JAR: H = 1, C = 12]'],
    ['C₄H₈', 'C₄H₁₀', 'C₃H₆', 'C₅H₁₀'],
    [
      ['Write the general formula of an alkene: **CₙH₂ₙ**.', 'Tulis formula am bagi alkena: **CₙH₂ₙ**.'],
      ['Set **12n + 2(1)n = 56** and solve for **n**.', 'Tetapkan **12n + 2(1)n = 56** dan selesaikan nilai **n**.'],
    ],
    ['For an alkene CₙH₂ₙ, relative molecular mass = 12n + 2n = 14n = 56, so **n = 4** and the formula is **C₄H₈**. **C₄H₁₀** has Mr = 58 (alkane), **C₃H₆** has Mr = 42, and **C₅H₁₀** has Mr = 70.', 'Bagi alkena CₙH₂ₙ, jisim molekul relatif = 12n + 2n = 14n = 56, maka **n = 4** dan formulanya **C₄H₈**. **C₄H₁₀** mempunyai JMR = 58 (alkana), **C₃H₆** mempunyai JMR = 42, dan **C₅H₁₀** mempunyai JMR = 70.'],
    {
      math: [{ expr: 'CₙH₂ₙ : 12n + 2n = 56' }],
      work: [
        { expr: '14n = 56' },
        { expr: 'n = {56}/{14} = 4' },
      ],
    }),

  /* ---- 2.3 Chemical Properties & Interconversion (5 Qs) ---- */
  q('b10_7', '2.3', 'refresh', ['2.3 Distinguishing Alkane & Alkene', '2.3 Membezakan Alkana & Alkena'],
    ['**Diagram 1** shows brown **bromine water** added to two colourless liquids **P** and **Q** and shaken. What could **P** and **Q** be?', '**Rajah 1** menunjukkan **air bromin** perang dititiskan ke dalam dua cecair tak berwarna **P** dan **Q** lalu digoncang. Apakah kemungkinan bagi **P** dan **Q**?'],
    [
      ['P: Hexane · Q: Hex-1-ene', 'P: Heksana · Q: Heks-1-ena'],
      ['P: Hex-1-ene · Q: Hexane', 'P: Heks-1-ena · Q: Heksana'],
      ['P: Propene · Q: Propane', 'P: Propena · Q: Propana'],
      ['P: Hex-1-ene · Q: But-1-ene', 'P: Heks-1-ena · Q: But-1-ena'],
    ],
    [
      ['Which homologous series undergoes an **addition reaction** with bromine water at room temperature?', 'Siri homolog manakah menjalani **tindak balas penambahan** dengan air bromin pada suhu bilik?'],
      ['The **C=C** double bond in an **alkene** decolourises brown bromine water (**Q**), while a saturated **alkane** leaves it brown (**P**).', 'Ikatan ganda dua **C=C** dalam **alkena** menyahwarnakan air bromin perang (**Q**), manakala **alkana** tepu mengekalkan warna perang (**P**).'],
    ],
    ['**Hex-1-ene (Q)** has a **C=C** double bond that reacts with Br₂ via addition to form colourless 1,2-dibromohexane, **decolourising** the brown bromine water. **Hexane (P)** is a saturated alkane and does not react without UV light, so the brown colour remains.', '**Heks-1-ena (Q)** mempunyai ikatan ganda dua **C=C** yang bertindak balas dengan Br₂ secara penambahan membentuk 1,2-dibromoheksana tak berwarna, lalu **menyahwarnakan** air bromin perang. **Heksana (P)** ialah alkana tepu dan tidak bertindak balas tanpa sinaran UV, maka warna perang kekal.'],
    {
      figure: {
        kind: 'tubes',
        items: [
          { top: L('Br₂(aq)', 'Br₂(ak)'), liquid: '#C96A2B', caption: [L('Liquid P', 'Cecair P'), L('(stays brown)', '(kekal perang)')] },
          { top: L('Br₂(aq)', 'Br₂(ak)'), liquid: '#EAF3F6', caption: [L('Liquid Q', 'Cecair Q'), L('(colourless)', '(tak berwarna)')] },
        ],
      },
    }),

  q('b10_8', '2.3', 'advance', ['2.3 Dehydration of Alcohol', '2.3 Pendehidratan Alkohol'],
    ['**Diagram 1** shows the apparatus used to heat **propan-1-ol** vapour over hot **porcelain chips**. Which statement about **Gas X** collected in the test tube is correct?', '**Rajah 1** menunjukkan susunan radas bagi mengalirkan wap **propan-1-ol** ke atas **serpihan porselin** panas. Pernyataan manakah yang betul tentang **Gas X** yang terkumpul di dalam tabung uji?'],
    [
      ['Gas X is propene and it decolourises purple acidified KMnO₄ solution', 'Gas X ialah propena dan menyahwarnakan larutan KMnO₄ berasid yang berwarna ungu'],
      ['Gas X is propane and it does not react with bromine water', 'Gas X ialah propana dan tidak bertindak balas dengan air bromin'],
      ['Gas X is carbon dioxide and it turns limewater cloudy', 'Gas X ialah karbon dioksida dan mengeruhkan air kapur'],
      ['Gas X is hydrogen and it gives a "pop" sound with a lighted wooden splinter', 'Gas X ialah hidrogen dan menghasilkan bunyi "pop" dengan kayu uji menyala'],
    ],
    [
      ['Heating an alcohol over hot porcelain chips removes a **water molecule (H₂O)** — this is **dehydration**.', 'Memanaskan alkohol di atas serpihan porselin panas menyingkirkan satu **molekul air (H₂O)** — ini ialah **pendehidratan**.'],
      ['`C₃H₇OH → C₃H₆ + H₂O`. Which homologous series is C₃H₆?', '`C₃H₇OH → C₃H₆ + H₂O`. Siri homolog apakah C₃H₆?'],
    ],
    ['Hot porcelain chips act as a dehydrating catalyst: `C₃H₇OH → C₃H₆ + H₂O`. **Gas X is propene** (an unsaturated alkene), which **decolourises purple acidified KMnO₄** (forming propane-1,2-diol) and brown bromine water.', 'Serpihan porselin panas bertindak sebagai mangkin pendehidratan: `C₃H₇OH → C₃H₆ + H₂O`. **Gas X ialah propena** (alkena tak tepu), yang **menyahwarnakan larutan KMnO₄ berasid berwarna ungu** (membentuk propana-1,2-diol) serta air bromin perang.'],
    {
      figure: {
        kind: 'dehydrate',
        woolLabel: [L('Glass wool +', 'Wul kaca +'), L('propan-1-ol', 'propan-1-ol')],
        catalystLabel: L('Porcelain chips', 'Serpihan porselin'),
        gasLabel: L('Gas X', 'Gas X'),
      },
    }),

  q('b10_9', '2.3', 'advance', ['2.3 Interconversion of Homologous Series', '2.3 Saling Pertukaran Siri Homolog'],
    ['**Diagram 1** shows a reaction scheme starting from **ethene, C₂H₄**. What are the correct conditions for **Reaction I** and the identity of **Compound M**?', '**Rajah 1** menunjukkan carta alir tindak balas bermula daripada **etena, C₂H₄**. Apakah keadaan yang betul bagi **Tindak Balas I** dan identiti **Sebatian M**?'],
    [
      ['Reaction I: H₃PO₄, 300 °C, 60 atm · Compound M: Ethanoic acid', 'Tindak Balas I: H₃PO₄, 300 °C, 60 atm · Sebatian M: Asid etanoik'],
      ['Reaction I: Ni, 180 °C · Compound M: Ethanoic acid', 'Tindak Balas I: Ni, 180 °C · Sebatian M: Asid etanoik'],
      ['Reaction I: H₃PO₄, 300 °C, 60 atm · Compound M: Ethyl ethanoate', 'Tindak Balas I: H₃PO₄, 300 °C, 60 atm · Sebatian M: Etil etanoat'],
      ['Reaction I: Zymase, 30 °C · Compound M: Ethane', 'Tindak Balas I: Zimase, 30 °C · Sebatian M: Etana'],
    ],
    [
      ['**Reaction I** converts ethene (C₂H₄) into ethanol (C₂H₅OH) by adding **steam**.', '**Tindak Balas I** menukarkan etena (C₂H₄) kepada etanol (C₂H₅OH) melalui penambahan **stim**.'],
      ['Then ethanol is heated with **acidified K₂Cr₂O₇** (an oxidising agent) to form **Compound M**.', 'Kemudian etanol dipanaskan bersama **K₂Cr₂O₇ berasid** (agen pengoksidaan) untuk membentuk **Sebatian M**.'],
    ],
    ['Hydration of ethene with steam requires **phosphoric acid (H₃PO₄) catalyst at 300 °C and 60 atm**. Oxidation of ethanol with acidified K₂Cr₂O₇ (orange turns green) produces **ethanoic acid (Compound M)**. Ni at 180 °C is for hydrogenation, and zymase is for fermentation of glucose.', 'Penghidratan etena dengan stim memerlukan **mangkin asid fosforik (H₃PO₄) pada 300 °C dan 60 atm**. Pengoksidaan etanol dengan K₂Cr₂O₇ berasid (jingga bertukar hijau) menghasilkan **asid etanoik (Sebatian M)**. Ni pada 180 °C ialah bagi penghidrogenan, manakala zimase bagi penapaian glukosa.'],
    {
      figure: {
        kind: 'flowmap',
        w: 356,
        h: 112,
        nodes: [
          { id: 'a', x: 52, y: 62, w: 88, label: [L('Ethene', 'Etena'), 'C₂H₄'] },
          { id: 'b', x: 178, y: 62, w: 92, hi: true, label: [L('Ethanol', 'Etanol'), 'C₂H₅OH'] },
          { id: 'c', x: 304, y: 62, w: 92, label: [L('Compound M', 'Sebatian M')] },
        ],
        edges: [
          { from: 'a', to: 'b', label: [L('+ H₂O(g)', '+ H₂O(g)'), L('Reaction I', 'Tindak Balas I')], ly: 24 },
          { from: 'b', to: 'c', label: [L('K₂Cr₂O₇ / H⁺', 'K₂Cr₂O₇ / H⁺'), L('Heat', 'Panaskan')], ly: 24 },
        ],
      },
    }),

  q('b10_10', '2.3', 'advance', ['2.3 Esterification Reactants', '2.3 Bahan Tindak Balas Pengesteran'],
    ['**Diagram 1** shows the structural formula of a sweet-smelling ester. Which pair of reactants forms this ester when refluxed with concentrated **H₂SO₄**?', '**Rajah 1** menunjukkan formula struktur bagi satu ester berbau wangi. Pasangan bahan tindak balas manakah yang membentuk ester ini apabila dipanaskan bersama **H₂SO₄** pekat?'],
    [
      ['Ethanoic acid and propan-1-ol', 'Asid etanoik dan propan-1-ol'],
      ['Propanoic acid and ethanol', 'Asid propanoik dan etanol'],
      ['Ethanoic acid and ethanol', 'Asid etanoik dan etanol'],
      ['Propanoic acid and propan-1-ol', 'Asid propanoik dan propan-1-ol'],
    ],
    [
      ['Split the ester at the **C–O** single bond inside **–COO–**: the side with **C=O** came from the **carboxylic acid**.', 'Pisahkan ester pada ikatan tunggal **C–O** dalam **–COO–**: bahagian yang mempunyai **C=O** berasal daripada **asid karboksilik**.'],
      ['Count the carbons on each side: **2 carbons** on the **C=O** side, and **3 carbons** attached to **–O–**.', 'Kira bilangan karbon pada setiap belah: **2 karbon** pada belah **C=O**, dan **3 karbon** terikat pada **–O–**.'],
    ],
    ['The **CH₃CO–** part (2 carbons with C=O) comes from **ethanoic acid**, while the **–OCH₂CH₂CH₃** part (3 carbons) comes from **propan-1-ol**, forming **propyl ethanoate**. **Propanoic acid + ethanol** is the classic swap trap — that would give ethyl propanoate (3 carbons on the C=O side).', 'Bahagian **CH₃CO–** (2 karbon dengan C=O) berasal daripada **asid etanoik**, manakala bahagian **–OCH₂CH₂CH₃** (3 karbon) berasal daripada **propan-1-ol**, membentuk **propil etanoat**. **Asid propanoik + etanol** ialah perangkap biasa — pasangan itu menghasilkan etil propanoat (3 karbon pada belah C=O).'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'H' },
          { t: '=O' },
          { c: 'O' },
          { t: 'H', b: 'H' },
          { t: 'H', b: 'H' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_11', '2.3', 'advance', ['2.3 Percentage of Carbon & Sootiness', '2.3 Peratus Karbon & Kejelagaan Nyalaan'],
    ['What is the **percentage of carbon by mass** in **pent-1-ene, C₅H₁₀**? [RAM: H = 1, C = 12]', 'Berapakah **peratus jisim karbon** dalam **pent-1-ena, C₅H₁₀**? [JAR: H = 1, C = 12]'],
    ['85.7%', '83.3%', '80.0%', '14.3%'],
    [
      ['First calculate the relative molecular mass of **C₅H₁₀**: **5(12) + 10(1)**.', 'Hitung jisim molekul relatif **C₅H₁₀** dahulu: **5(12) + 10(1)**.'],
      ['**% C = (mass of 5 C ÷ Mr of C₅H₁₀) × 100%**.', '**% C = (jisim 5 C ÷ JMR C₅H₁₀) × 100%**.'],
    ],
    ['Mass of carbon = 5 × 12 = 60, and Mr of C₅H₁₀ = 60 + 10 = 70. So % C = (60 ÷ 70) × 100% = **85.7%** (higher than pentane C₅H₁₂ at **83.3%**, which is why pent-1-ene burns with a sootier flame). **14.3%** is the percentage of hydrogen.', 'Jisim karbon = 5 × 12 = 60, dan JMR C₅H₁₀ = 60 + 10 = 70. Maka % C = (60 ÷ 70) × 100% = **85.7%** (lebih tinggi daripada pentana C₅H₁₂ iaitu **83.3%**, sebab itulah pent-1-ena terbakar dengan nyalaan lebih berjelaga). **14.3%** ialah peratus hidrogen.'],
    {
      math: [{ expr: '% C = {mass of C}/{Mr} × 100%' }],
      work: [
        { expr: 'Mr(C₅H₁₀) = 5(12) + 10(1) = 70' },
        { expr: '% C = {60}/{70} × 100% = 85.7%' },
      ],
    }),

  /* ---- 2.4 Isomers and Naming According to IUPAC (3 Qs) ---- */
  q('b10_12', '2.4', 'advance', ['2.4 IUPAC Naming of Branched Alkene', '2.4 Penamaan IUPAC Alkena Bercabang'],
    ['**Diagram 1** shows the structural formula of a branched alkene. What is its **IUPAC name**?', '**Rajah 1** menunjukkan formula struktur bagi suatu alkena bercabang. Apakah **nama IUPAC** bagi sebatian ini?'],
    [
      ['3-methylbut-1-ene', '3-metilbut-1-ena'],
      ['2-methylbut-3-ene', '2-metilbut-3-ena'],
      ['2-methylpent-4-ene', '2-metilpent-4-ena'],
      ['3-methylbutane', '3-metilbutana'],
    ],
    [
      ['Find the longest carbon chain containing the **C=C** double bond (4 carbons → **but-**-ene).', 'Cari rantai karbon terpanjang yang mengandungi ikatan ganda dua **C=C** (4 karbon → **but-**-ena).'],
      ['Always number the chain from the end **nearest to the C=C double bond**, not the methyl branch!', 'Sentiasa nomborkan rantai dari hujung yang **paling hampir dengan ikatan ganda dua C=C**, bukan cabang metil!'],
    ],
    ['Numbering from the left gives the **C=C** double bond the lowest locant (**C-1**), placing the methyl branch (**–CH₃**) at **C-3**: **3-methylbut-1-ene**. **2-methylbut-3-ene** numbers from the wrong end (giving the double bond C-3 instead of C-1).', 'Penomboran dari kiri memberikan ikatan ganda dua **C=C** nombor terendah (**C-1**), lalu meletakkan cabang metil (**–CH₃**) pada **C-3**: **3-metilbut-1-ena**. **2-metilbut-3-ena** menomborkan dari hujung yang salah (memberi C-3 kepada ikatan ganda dua).'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', bond: 2 },
          { b: 'H' },
          { t: 'CH₃', b: 'H' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_13', '2.4', 'refresh', ['2.4 Structural Isomers of Alcohol', '2.4 Isomer Struktur Alkohol'],
    ['**Diagram 1** shows two organic compounds **P** and **Q**. Which statement about **P** and **Q** is correct?', '**Rajah 1** menunjukkan dua sebatian organik **P** dan **Q**. Pernyataan manakah yang betul tentang **P** dan **Q**?'],
    [
      ['They are structural isomers with the molecular formula C₃H₈O and have similar chemical properties', 'Kedua-duanya ialah isomer struktur dengan formula molekul C₃H₈O dan mempunyai sifat kimia yang serupa'],
      ['They belong to different homologous series and have different molecular formulae', 'Kedua-duanya tergolong dalam siri homolog berbeza dan mempunyai formula molekul berbeza'],
      ['They have identical boiling points because their relative molecular mass is the same', 'Kedua-duanya mempunyai takat didih yang sama kerana jisim molekul relatifnya sama'],
      ['Compound P is propan-2-ol whereas Compound Q is propan-1-ol', 'Sebatian P ialah propan-2-ol manakala Sebatian Q ialah propan-1-ol'],
    ],
    [
      ['Count C, H and O atoms in both **P** and **Q**, and check their functional group (**–OH**).', 'Kira bilangan atom C, H dan O dalam kedua-dua **P** dan **Q**, serta semak kumpulan berfungsinya (**–OH**).'],
      ['**P** has **–OH** on C-1 (**propan-1-ol**); **Q** has **–OH** on C-2 (**propan-2-ol**).', '**P** mempunyai **–OH** pada C-1 (**propan-1-ol**); **Q** mempunyai **–OH** pada C-2 (**propan-2-ol**).'],
    ],
    ['**P (propan-1-ol)** and **Q (propan-2-ol)** share the same molecular formula **C₃H₈O** (or C₃H₇OH) with **–OH** at different positions, so they are **positional structural isomers**. Because both have the hydroxyl (**–OH**) functional group, their **chemical properties are similar**, while their **physical properties (boiling points)** differ.', '**P (propan-1-ol)** dan **Q (propan-2-ol)** berkongsi formula molekul **C₃H₈O** (atau C₃H₇OH) dengan **–OH** pada kedudukan berbeza, maka kedua-duanya ialah **isomer struktur kedudukan**. Kerana kedua-duanya mempunyai kumpulan berfungsi hidroksil (**–OH**), **sifat kimianya serupa**, manakala **sifat fiziknya (takat didih)** berbeza.'],
    {
      figure: {
        kind: 'struct',
        molecules: [
          {
            label: L('Compound P', 'Sebatian P'),
            chain: [
              { l: 'H', t: 'H', b: 'H' },
              { t: 'H', b: 'H' },
              { t: 'H', b: 'H', r: 'OH' },
            ],
          },
          {
            label: L('Compound Q', 'Sebatian Q'),
            chain: [
              { l: 'H', t: 'H', b: 'H' },
              { t: 'OH', b: 'H' },
              { t: 'H', b: 'H', r: 'H' },
            ],
          },
        ],
      },
    }),

  q('b10_14', '2.4', 'advance', ['2.4 Counting Structural Isomers', '2.4 Bilangan Isomer Struktur'],
    ['**Table 1** lists three hydrocarbons **W**, **X** and **Y**. What is the number of **structural isomers** for **W**, **X** and **Y** respectively?', '**Jadual 1** menyenaraikan tiga hidrokarbon **W**, **X** dan **Y**. Berapakah bilangan **isomer struktur** bagi **W**, **X** dan **Y** masing-masing?'],
    [
      ['W: none (0 isomerism) · X: 2 · Y: 3', 'W: tiada keisomeran · X: 2 · Y: 3'],
      ['W: 2 · X: 2 · Y: 3', 'W: 2 · X: 2 · Y: 3'],
      ['W: none (0 isomerism) · X: 3 · Y: 4', 'W: tiada keisomeran · X: 3 · Y: 4'],
      ['W: none (0 isomerism) · X: 2 · Y: 2', 'W: tiada keisomeran · X: 2 · Y: 2'],
    ],
    [
      ['Can a 3-carbon alkane (**propane, C₃H₈**) be branched at all? Putting **–CH₃** on C-1 just makes butane!', 'Bolehkah alkana 3-karbon (**propana, C₃H₈**) membentuk cabang? Meletakkan **–CH₃** pada C-1 hanya memanjangkan rantai!'],
      ['**C₄H₁₀** has butane + 2-methylpropane (**2**). **C₅H₁₂** has pentane + 2-methylbutane + 2,2-dimethylpropane (**3**).', '**C₄H₁₀** mempunyai butana + 2-metilpropana (**2**). **C₅H₁₂** mempunyai pentana + 2-metilbutana + 2,2-dimetilpropana (**3**).'],
    ],
    ['Methane, ethane and **propane (W, C₃H₈)** have only one possible structure, so propane exhibits **no isomerism**. **Butane (X, C₄H₁₀)** has **2 isomers** (butane, 2-methylpropane), and **pentane (Y, C₅H₁₂)** has **3 isomers** (pentane, 2-methylbutane, 2,2-dimethylpropane).', 'Metana, etana dan **propana (W, C₃H₈)** hanya mempunyai satu struktur yang mungkin, jadi propana **tiada keisomeran**. **Butana (X, C₄H₁₀)** mempunyai **2 isomer** (butana, 2-metilpropana), manakala **pentana (Y, C₅H₁₂)** mempunyai **3 isomer** (pentana, 2-metilbutana, 2,2-dimetilpropana).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Hydrocarbon', 'Hidrokarbon'), L('Molecular formula', 'Formula molekul')],
        rows: [
          ['W', 'C₃H₈'],
          ['X', 'C₄H₁₀'],
          ['Y', 'C₅H₁₂'],
        ],
      },
    }),
])

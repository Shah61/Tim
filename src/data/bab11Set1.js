import { L } from './dsl.js'
import { q } from './bab11q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 3 (DSKP 11.0) — OBJECTIVE SET 1 (b11_1 – b11_14)
   Whole-chapter SPM Paper 1 style: 14 questions covering 3.1 – 3.3.
   Most questions carry a diagram or table. Never reused in subtopic practice.
   ================================================================ */

export const BAB11_SET1 = Object.fromEntries([
  /* ---- 3.1 Heat Change in Reactions (4 Qs) ---- */
  q('b11_1', '3.1', 'refresh', ['3.1 Identifying Endothermic Changes', '3.1 Mengenal Pasti Perubahan Endotermik'],
    ['**Table 1** shows the thermometer readings before and after four experiments **W**, **X**, **Y** and **Z**. Which experiments are **endothermic**?', '**Jadual 1** menunjukkan bacaan termometer sebelum dan selepas empat eksperimen **W**, **X**, **Y** dan **Z**. Eksperimen manakah ialah **endotermik**?'],
    [
      ['X and Z only', 'X dan Z sahaja'],
      ['W and Y only', 'W dan Y sahaja'],
      ['W and X only', 'W dan X sahaja'],
      ['Y and Z only', 'Y dan Z sahaja'],
    ],
    [
      ['An **endothermic** process **absorbs heat** from the solution, causing the thermometer reading to **drop**.', 'Proses **endotermik** **menyerap haba** daripada larutan, menyebabkan bacaan termometer **menurun**.'],
      ['Compare the final temperature with the initial temperature in each row.', 'Bandingkan suhu akhir dengan suhu awal dalam setiap baris.'],
    ],
    ['In **X** (29.0 → 22.5 °C, dissolving NH₄NO₃) and **Z** (28.5 → 24.0 °C, NaHCO₃ + HCl), the temperature **decreases**, proving heat was absorbed from the surroundings (**endothermic**). In **W** and **Y**, temperature rises (**exothermic**).', 'Dalam **X** (29.0 → 22.5 °C, melarutkan NH₄NO₃) dan **Z** (28.5 → 24.0 °C, NaHCO₃ + HCl), suhu **menurun**, membuktikan haba diserap daripada persekitaran (**endotermik**). Dalam **W** dan **Y**, suhu meningkat (**eksotermik**).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Experiment', 'Eksperimen'), L('Initial temp. / °C', 'Suhu awal / °C'), L('Final temp. / °C', 'Suhu akhir / °C')],
        rows: [
          [L('W: NaOH pellets + water', 'W: Ketulan NaOH + air'), '28.0', '36.5'],
          [L('X: NH₄NO₃ solid + water', 'X: Pepejal NH₄NO₃ + air'), '29.0', '22.5'],
          [L('Y: Mg ribbon + dilute HCl', 'Y: Pita Mg + HCl cair'), '28.0', '41.0'],
          [L('Z: NaHCO₃ + dilute HCl', 'Z: NaHCO₃ + HCl cair'), '28.5', '24.0'],
        ],
      },
    }),

  q('b11_2', '3.1', 'refresh', ['3.1 Exothermic Energy Level Diagram', '3.1 Gambar Rajah Aras Tenaga Eksotermik'],
    ['**Diagram 1** shows the energy level diagram for the displacement reaction between zinc and copper(II) sulphate solution. Which statement can be deduced from **Diagram 1**?', '**Rajah 1** menunjukkan gambar rajah aras tenaga bagi tindak balas penyesaran antara zink dengan larutan kuprum(II) sulfat. Pernyataan manakah yang dapat dirumuskan daripada **Rajah 1**?'],
    [
      ['210 kJ of heat energy is released when 1 mol of copper is displaced, and the temperature of the mixture rises', '210 kJ tenaga haba dibebaskan apabila 1 mol kuprum disesarkan, dan suhu campuran meningkat'],
      ['The total energy content of the products is higher than that of the reactants by 210 kJ', 'Jumlah kandungan tenaga hasil tindak balas adalah lebih tinggi daripada bahan tindak balas sebanyak 210 kJ'],
      ['210 kJ of heat energy is absorbed from the surroundings, making the cup feel cold', '210 kJ tenaga haba diserap daripada persekitaran, menyebabkan cawan terasa sejuk'],
      ['More heat energy is absorbed to break bonds than is released when new bonds form', 'Lebih banyak tenaga haba diserap untuk memutuskan ikatan berbanding yang dibebaskan semasa ikatan baharu terbentuk'],
    ],
    [
      ['Look at the shelves: the products sit **lower** than the reactants, and **ΔH** is **negative (−210 kJ mol⁻¹)**.', 'Lihat aras tenaga: hasil berada **lebih rendah** daripada bahan tindak balas, dan **ΔH** bernilai **negatif (−210 kJ mol⁻¹)**.'],
      ['Negative ΔH = **exothermic** = releases heat to the surroundings → temperature **rises**!', 'ΔH negatif = **eksotermik** = membebaskan haba ke persekitaran → suhu **meningkat**!'],
    ],
    ['Because the products have **lower total energy** than the reactants (**ΔH = −210 kJ mol⁻¹**), the reaction is **exothermic**: **210 kJ** of heat is **released** to the surroundings per mole of Cu displaced, causing the solution temperature to **rise**.', 'Oleh sebab hasil tindak balas mempunyai **jumlah tenaga lebih rendah** daripada bahan tindak balas (**ΔH = −210 kJ mol⁻¹**), tindak balas ini ialah **eksotermik**: **210 kJ** haba **dibebaskan** ke persekitaran bagi setiap 1 mol Cu disesarkan, menyebabkan suhu larutan **meningkat**.'],
    {
      figure: {
        kind: 'energylevel',
        exo: true,
        reactants: 'Zn(s) + Cu²⁺(aq)',
        products: 'Zn²⁺(aq) + Cu(s)',
        dh: 'ΔH = −210 kJ mol⁻¹',
      },
    }),

  q('b11_3', '3.1', 'advance', ['3.1 Endothermic Bond Energy Balance', '3.1 Imbangan Tenaga Ikatan Endotermik'],
    ['**Diagram 1** shows the energy level diagram for the formation of nitrogen monoxide gas. Why is **ΔH positive (+180 kJ mol⁻¹)**?', '**Rajah 1** menunjukkan gambar rajah aras tenaga bagi pembentukan gas nitrogen monoksida. Mengapakah nilai **ΔH positif (+180 kJ mol⁻¹)**?'],
    [
      ['Heat energy absorbed during bond breaking in N₂ and O₂ is greater than heat energy released during bond formation in NO', 'Tenaga haba yang diserap semasa pemutusan ikatan dalam N₂ dan O₂ melebihi tenaga haba yang dibebaskan semasa pembentukan ikatan dalam NO'],
      ['Heat energy released during bond breaking in N₂ and O₂ is greater than heat energy absorbed during bond formation in NO', 'Tenaga haba yang dibebaskan semasa pemutusan ikatan dalam N₂ dan O₂ melebihi tenaga haba yang diserap semasa pembentukan ikatan dalam NO'],
      ['Bond breaking releases 180 kJ while bond formation releases no heat energy at all', 'Pemutusan ikatan membebaskan 180 kJ manakala pembentukan ikatan tidak membebaskan sebarang haba'],
      ['Heat energy released during bond formation in NO is greater than heat energy absorbed during bond breaking', 'Tenaga haba yang dibebaskan semasa pembentukan ikatan dalam NO melebihi tenaga haba yang diserap semasa pemutusan ikatan'],
    ],
    [
      ['Rule 1: **Breaking bonds** always **absorbs** heat; **forming bonds** always **releases** heat.', 'Peraturan 1: **Pemutusan ikatan** sentiasa **menyerap** haba; **pembentukan ikatan** sentiasa **membebaskan** haba.'],
      ['For the net reaction to absorb heat (**ΔH > 0**, endothermic), which quantity must be larger?', 'Supaya tindak balas bersih menyerap haba (**ΔH > 0**, endotermik), kuantiti manakah mesti lebih besar?'],
    ],
    ['**Bond breaking absorbs heat** whereas **bond formation releases heat**. In an **endothermic** reaction (**ΔH = +180 kJ mol⁻¹**), the heat **absorbed** to break strong N≡N and O=O bonds exceeds the heat **released** when forming N=O bonds.', '**Pemutusan ikatan menyerap haba** manakala **pembentukan ikatan membebaskan haba**. Dalam tindak balas **endotermik** (**ΔH = +180 kJ mol⁻¹**), haba yang **diserap** untuk memutuskan ikatan melebihi haba yang **dibebaskan** semasa pembentukan ikatan baharu.'],
    {
      figure: {
        kind: 'energylevel',
        exo: false,
        reactants: 'N₂(g) + O₂(g)',
        products: '2NO(g)',
        dh: 'ΔH = +180 kJ mol⁻¹',
      },
    }),

  q('b11_4', '3.1', 'refresh', ['3.1 Endothermic Reactions in Daily Life', '3.1 Tindak Balas Endotermik Harian'],
    ['Which process is an **endothermic** chemical reaction?', 'Proses manakah ialah tindak balas kimia **endotermik**?'],
    [
      ['Thermal decomposition of calcium carbonate into calcium oxide and carbon dioxide', 'Penguraian terma kalsium karbonat kepada kalsium oksida dan karbon dioksida'],
      ['Respiration of glucose inside living cells', 'Respirasi glukosa di dalam sel hidup'],
      ['Rusting of an iron nail in moist air', 'Pengaratan paku besi dalam udara lembap'],
      ['Neutralisation between hydrochloric acid and sodium hydroxide', 'Peneutralan antara asid hidroklorik dengan natrium hidroksida'],
    ],
    [
      ['Which reaction requires continuous **heating** (absorbs heat energy) to keep decomposing?', 'Tindak balas manakah memerlukan **pemanasan** berterusan (menyerap tenaga haba) untuk terurai?'],
      ['Respiration, rusting and neutralisation all **release** heat to the surroundings.', 'Respirasi, pengaratan dan peneutralan kesemuanya **membebaskan** haba ke persekitaran.'],
    ],
    ['**Thermal decomposition** of metal carbonates (`CaCO₃ → CaO + CO₂`) and nitrates, as well as **photosynthesis**, continuously **absorb heat/light energy** (**endothermic**). Respiration, rusting and neutralisation are all **exothermic**.', '**Penguraian terma** garam karbonat (`CaCO₃ → CaO + CO₂`) dan nitrat, serta **fotosintesis**, menyerap tenaga secara berterusan (**endotermik**). Respirasi, pengaratan dan peneutralan ialah **eksotermik**.']),

  /* ---- 3.2 Heat of Reaction (6 Qs) ---- */
  q('b11_5', '3.2', 'advance', ['3.2 Calculating Heat of Precipitation', '3.2 Menghitung Haba Pemendakan'],
    ['**Diagram 1** shows **25 cm³** of **0.5 mol dm⁻³ AgNO₃** mixed with **25 cm³** of **0.5 mol dm⁻³ NaCl** in a polystyrene cup. The temperature rises from **28.0 °C to 31.5 °C**. What is the **heat of precipitation** of AgCl? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**Rajah 1** menunjukkan **25 cm³ AgNO₃ 0.5 mol dm⁻³** dicampurkan dengan **25 cm³ NaCl 0.5 mol dm⁻³** di dalam cawan polistirena. Suhu meningkat daripada **28.0 °C kepada 31.5 °C**. Berapakah **haba pemendakan** bagi AgCl? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['−58.8 kJ mol⁻¹', '+58.8 kJ mol⁻¹', '−29.4 kJ mol⁻¹', '−0.735 kJ mol⁻¹'],
    [
      ['Add both solution volumes for total mass **m = 25 + 25 = 50 g**, and find **Q = mcθ**.', 'Jumlahkan kedua-dua isi padu larutan bagi jumlah jisim **m = 25 + 25 = 50 g**, kemudian cari **Q = mcθ**.'],
      ['Moles of AgCl, **n = (0.5 × 25) ÷ 1000 = 0.0125 mol**. Remember the **minus sign (−)** because temperature rose!', 'Mol AgCl, **n = (0.5 × 25) ÷ 1000 = 0.0125 mol**. Ingat **tanda negatif (−)** kerana suhu meningkat!'],
    ],
    ['Q = 50 × 4.2 × 3.5 = **735 J = 0.735 kJ**. Moles of AgCl formed = (0.5 × 25)/1000 = **0.0125 mol**. Since temperature rose (exothermic), ΔH = −0.735 ÷ 0.0125 = **−58.8 kJ mol⁻¹**. **+58.8** has the wrong sign, and **−29.4** uses m = 25 g instead of 50 g.', 'Q = 50 × 4.2 × 3.5 = **735 J = 0.735 kJ**. Mol AgCl = (0.5 × 25)/1000 = **0.0125 mol**. Oleh sebab suhu meningkat (eksotermik), ΔH = −0.735 ÷ 0.0125 = **−58.8 kJ mol⁻¹**. **+58.8** tersilap tanda, manakala **−29.4** hanya menggunakan m = 25 g.'],
    {
      figure: {
        kind: 'calorimeter',
        liquid: '#E7F1F6',
        solid: '#F3F4F6',
        liquidLabel: [L('25 cm³ AgNO₃ +', '25 cm³ AgNO₃ +'), L('25 cm³ NaCl', '25 cm³ NaCl')],
        solidLabel: L('White AgCl ppt', 'Mendakan putih AgCl'),
      },
      math: [{ expr: 'Q = mcθ' }, { expr: 'ΔH = −{Q}/{n}' }],
      work: [
        { expr: 'Q = (25 + 25) × 4.2 × (31.5 − 28.0) = 735 J = 0.735 kJ' },
        { expr: 'n(AgCl) = {0.5 × 25}/{1000} = 0.0125 mol' },
        { expr: 'ΔH = −{0.735}/{0.0125} = −58.8 kJ mol⁻¹' },
      ],
    }),

  q('b11_6', '3.2', 'advance', ['3.2 Temperature Rise in Displacement', '3.2 Kenaikan Suhu dalam Penyesaran'],
    ['**Diagram 1** shows **excess zinc powder** added to **50 cm³** of **0.2 mol dm⁻³ copper(II) sulphate** solution. Given `Zn + CuSO₄ → ZnSO₄ + Cu`, **ΔH = −210 kJ mol⁻¹**, what is the **temperature rise, θ**? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**Rajah 1** menunjukkan **serbuk zink berlebihan** ditambahkan ke dalam **50 cm³ larutan kuprum(II) sulfat 0.2 mol dm⁻³**. Diberi `Zn + CuSO₄ → ZnSO₄ + Cu`, **ΔH = −210 kJ mol⁻¹**, berapakah **kenaikan suhu, θ**? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['10.0 °C', '5.0 °C', '2.1 °C', '20.0 °C'],
    [
      ['First calculate moles of Cu displaced: **n = MV ÷ 1000 = (0.2 × 50) ÷ 1000 = 0.01 mol**.', 'Hitung dahulu mol Cu yang disesarkan: **n = MV ÷ 1000 = (0.2 × 50) ÷ 1000 = 0.01 mol**.'],
      ['Heat released **Q = n × |ΔH| = 0.01 × 210 000 J = 2100 J**. Then solve **θ = Q ÷ (50 × 4.2)**!', 'Haba dibebaskan **Q = n × |ΔH| = 0.01 × 210 000 J = 2100 J**. Kemudian selesaikan **θ = Q ÷ (50 × 4.2)**!'],
    ],
    ['n(Cu) = (0.2 × 50)/1000 = **0.01 mol**, so Q = 0.01 × 210 kJ = **2.1 kJ = 2100 J**. Using m = 50 g (mass of solution ONLY, never adding solid Zn!), θ = 2100 ÷ (50 × 4.2) = 2100 ÷ 210 = **10.0 °C**.', 'n(Cu) = (0.2 × 50)/1000 = **0.01 mol**, maka Q = 0.01 × 210 kJ = **2.1 kJ = 2100 J**. Dengan m = 50 g (jisim larutan SAHAJA, tidak termasuk pepejal Zn!), θ = 2100 ÷ (50 × 4.2) = 2100 ÷ 210 = **10.0 °C**.'],
    {
      figure: {
        kind: 'calorimeter',
        liquid: '#8AC6F2',
        solid: '#9C5A3C',
        liquidLabel: [L('50 cm³ of 0.2 mol dm⁻³', '50 cm³ CuSO₄'), L('CuSO₄(aq)', '0.2 mol dm⁻³')],
        solidLabel: L('Excess Zn + Cu', 'Zn berlebihan + Cu'),
      },
      math: [{ expr: 'Q = n × |ΔH|' }, { expr: 'θ = {Q}/{mc}' }],
      work: [
        { expr: 'n(Cu) = {0.2 × 50}/{1000} = 0.01 mol' },
        { expr: 'Q = 0.01 × 210 000 = 2100 J' },
        { expr: 'θ = {2100}/{50 × 4.2} = 10.0 °C' },
      ],
    }),

  q('b11_7', '3.2', 'refresh', ['3.2 Weak vs Strong Acid Neutralisation', '3.2 Haba Peneutralan Asid Lemah vs Kuat'],
    ['**Table 1** compares the heat of neutralisation of two monoprotic acids with sodium hydroxide solution. Why is the magnitude of **ΔH** smaller for **ethanoic acid** (**55 kJ mol⁻¹**) than for **hydrochloric acid** (**57 kJ mol⁻¹**)?', '**Jadual 1** membandingkan haba peneutralan bagi dua asid monobes dengan larutan natrium hidroksida. Mengapakah magnitud **ΔH** bagi **asid etanoik** (**55 kJ mol⁻¹**) lebih kecil berbanding **asid hidroklorik** (**57 kJ mol⁻¹**)?'],
    [
      ['Ethanoic acid ionises partially in water, so part of the heat released is absorbed to completely ionise its remaining molecules', 'Asid etanoik mengion separa dalam air, maka sebahagian haba yang terbebas diserap untuk mengionkan molekulnya dengan lengkap'],
      ['Ethanoic acid produces fewer moles of water than hydrochloric acid at the same volume and concentration', 'Asid etanoik menghasilkan bilangan mol air yang lebih sedikit daripada asid hidroklorik pada isi padu dan kepekatan yang sama'],
      ['Ethanoic acid is a diprotic acid whereas hydrochloric acid is monoprotic', 'Asid etanoik ialah asid dwibes manakala asid hidroklorik ialah asid monobes'],
      ['Sodium ethanoate precipitates as an insoluble solid that absorbs heat', 'Natrium etanoat termendak sebagai pepejal tak terlarutkan yang menyerap haba'],
    ],
    [
      ['HCl is a **strong acid** (100% ionised already); CH₃COOH is a **weak acid** (mostly un-ionised molecules in water).', 'HCl ialah **asid kuat** (sudah mengion lengkap); CH₃COOH ialah **asid lemah** (mengion separa dalam air).'],
      ['Breaking the O–H bond to ionise remaining CH₃COOH molecules **absorbs** some of the 57 kJ mol⁻¹!', 'Memutuskan ikatan O–H untuk mengionkan baki molekul CH₃COOH **menyerap** sebahagian daripada 57 kJ mol⁻¹ itu!'],
    ],
    ['Both reactions form the exact same moles of water, **but CH₃COOH is a weak acid that ionises only partially** in water. During neutralisation, **some heat energy (~2 kJ mol⁻¹) is absorbed** to ionise the remaining un-ionised CH₃COOH molecules completely, leaving **−55 kJ mol⁻¹**.', 'Kedua-dua tindak balas menghasilkan bilangan mol air yang sama, **tetapi CH₃COOH ialah asid lemah yang mengion separa**. Semasa peneutralan, **sebahagian haba (~2 kJ mol⁻¹) diserap** untuk mengionkan baki molekul CH₃COOH dengan lengkap, meninggalkan **−55 kJ mol⁻¹**.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Reaction', 'Tindak balas'), 'ΔH / kJ mol⁻¹'],
        rows: [
          ['HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)', '−57'],
          ['CH₃COOH(aq) + NaOH(aq) → CH₃COONa(aq) + H₂O(l)', '−55'],
        ],
      },
    }),

  q('b11_8', '3.2', 'advance', ['3.2 Volume Effect on Temperature Rise', '3.2 Kesan Isi Padu ke atas Kenaikan Suhu'],
    ['**Table 1** shows two neutralisation experiments using **1.0 mol dm⁻³ HNO₃** and **1.0 mol dm⁻³ KOH**. What is the temperature rise **x** in **Experiment II**?', '**Jadual 1** menunjukkan dua eksperimen peneutralan menggunakan **HNO₃ 1.0 mol dm⁻³** dan **KOH 1.0 mol dm⁻³**. Berapakah kenaikan suhu **x** dalam **Eksperimen II**?'],
    ['6.8 °C', '13.6 °C', '3.4 °C', '27.2 °C'],
    [
      ['In Experiment II, the volumes are **doubled**, so the moles of H₂O formed (**n**) and heat released (**Q**) **double**.', 'Dalam Eksperimen II, isi padu **digandakan dua**, maka bilangan mol H₂O (**n**) dan haba terbebas (**Q**) turut **berganda dua**.'],
      ['What ALSO doubles in `θ = Q ÷ (mc)`? The **total mass of solution m** (from 100 g to 200 g)!', 'Apakah yang TURUT berganda dua dalam `θ = Q ÷ (mc)`? **Jumlah jisim larutan m** (daripada 100 g kepada 200 g)!'],
    ],
    ['Doubling both volumes **doubles the heat released (2Q)** AND **doubles the total mass of solution being heated (2m = 200 g)**. In `θ = (2Q) ÷ (2m × c)`, the factor of 2 cancels out completely, so the temperature rise stays **6.8 °C**! **13.6 °C** forgets that twice as much water has to be heated.', 'Menggandakan kedua-dua isi padu **menggandakan haba terbebas (2Q)** DAN **menggandakan jumlah jisim larutan (2m = 200 g)**. Dalam `θ = (2Q) ÷ (2m × c)`, faktor 2 terhapus, maka kenaikan suhu kekal **6.8 °C**!'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Experiment', 'Eksperimen'), L('Reactants mixed', 'Campuran bahan'), L('Temp. rise / °C', 'Kenaikan suhu / °C')],
        rows: [
          ['I', '50 cm³ 1.0 mol dm⁻³ HNO₃ + 50 cm³ 1.0 mol dm⁻³ KOH', '6.8'],
          ['II', '100 cm³ 1.0 mol dm⁻³ HNO₃ + 100 cm³ 1.0 mol dm⁻³ KOH', 'x'],
        ],
      },
    }),

  q('b11_9', '3.2', 'advance', ['3.2 Calculating Heat of Combustion', '3.2 Menghitung Haba Pembakaran'],
    ['**Diagram 1** shows **0.46 g** of **ethanol (C₂H₅OH)** burnt to heat **200 cm³** of water in a copper can. The water temperature rises by **16.0 °C**. What is the **heat of combustion** of ethanol? [Molar mass of C₂H₅OH = 46 g mol⁻¹; c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**Rajah 1** menunjukkan **0.46 g etanol (C₂H₅OH)** dibakar untuk memanaskan **200 cm³** air di dalam bekas kuprum. Suhu air meningkat sebanyak **16.0 °C**. Berapakah **haba pembakaran** etanol? [Jisim molar C₂H₅OH = 46 g mol⁻¹; c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['−1344 kJ mol⁻¹', '−13.44 kJ mol⁻¹', '+1344 kJ mol⁻¹', '−672 kJ mol⁻¹'],
    [
      ['In `Q = mcθ`, **m** is the **mass of water in the copper can (200 g)**, NOT the 0.46 g of ethanol!', 'Dalam `Q = mcθ`, **m** ialah **jisim air di dalam bekas kuprum (200 g)**, BUKAN 0.46 g etanol!'],
      ['Find moles of ethanol burnt: **n = 0.46 ÷ 46 = 0.01 mol**, then **ΔH = −Q ÷ n**.', 'Cari bilangan mol etanol yang terbakar: **n = 0.46 ÷ 46 = 0.01 mol**, kemudian **ΔH = −Q ÷ n**.'],
    ],
    ['Heat absorbed by water: Q = 200 × 4.2 × 16.0 = **13 440 J = 13.44 kJ**. Moles of ethanol burnt: n = 0.46 ÷ 46 = **0.01 mol**. Combustion is always exothermic, so ΔH = −13.44 ÷ 0.01 = **−1344 kJ mol⁻¹**. **−13.44** forgets to divide by 0.01 mol.', 'Haba diserap oleh air: Q = 200 × 4.2 × 16.0 = **13 440 J = 13.44 kJ**. Mol etanol terbakar: n = 0.46 ÷ 46 = **0.01 mol**. Pembakaran sentiasa eksotermik, maka ΔH = −13.44 ÷ 0.01 = **−1344 kJ mol⁻¹**.'],
    {
      figure: {
        kind: 'combust',
        waterLabel: L('200 cm³ water', '200 cm³ air'),
        fuelLabel: [L('Ethanol', 'Etanol'), '(0.46 g)'],
      },
      math: [{ expr: 'Q = mcθ' }, { expr: 'n = {mass}/{Molar mass}' }, { expr: 'ΔH = −{Q}/{n}' }],
      work: [
        { expr: 'Q = 200 × 4.2 × 16.0 = 13 440 J = 13.44 kJ' },
        { expr: 'n(C₂H₅OH) = {0.46}/{46} = 0.01 mol' },
        { expr: 'ΔH = −{13.44}/{0.01} = −1344 kJ mol⁻¹' },
      ],
    }),

  q('b11_10', '3.2', 'refresh', ['3.2 Precautions in Heat of Combustion', '3.2 Langkah Berjaga-jaga Haba Pembakaran'],
    ['In **Diagram 1**, why is a **copper can** used instead of a glass beaker, and why is **no wire gauze** placed beneath it?', 'Dalam **Rajah 1**, mengapakah **bekas kuprum** digunakan bagi menggantikan bikar kaca, dan mengapakah **kasa dawai tidak digunakan** di bawahnya?'],
    [
      ['Copper conducts heat rapidly to the water, and omitting wire gauze prevents the gauze from absorbing heat from the flame', 'Kuprum mengkonduksikan haba dengan cepat kepada air, dan ketiadaan kasa dawai mengelakkan kasa dawai menyerap haba daripada nyalaan'],
      ['Copper is a heat insulator like polystyrene, and omitting wire gauze cools the flame down', 'Kuprum ialah penebat haba seperti polistirena, dan ketiadaan kasa dawai menyejukkan nyalaan'],
      ['Copper reacts chemically with the alcohol flame to double the heat released', 'Kuprum bertindak balas secara kimia dengan nyalaan alkohol untuk menggandakan haba'],
      ['Copper prevents incomplete combustion so zero soot forms on the base', 'Kuprum menghalang pembakaran tak lengkap supaya tiada jelaga terbentuk di bahagian bawah'],
    ],
    [
      ['Opposite of a polystyrene cup! Here the heat comes from **outside** (the flame below) and must enter the water.', 'Berlawanan dengan cawan polistirena! Di sini haba datang dari **luar** (nyalaan di bawah) dan mesti masuk ke dalam air.'],
      ['Any extra metal mesh (**wire gauze**) between the flame and the can steals heat energy!', 'Sebarang jaringan logam tambahan (**kasa dawai**) antara nyalaan dengan bekas akan menyerap sebahagian haba!'],
    ],
    ['Unlike reactions *inside* a polystyrene cup (where we want a thermal **insulator**), combustion happens *outside* the container, so we need **copper** (a good **heat conductor**) and **no wire gauze** (which would absorb heat and lower the measured ΔH), plus **windshields** to reduce heat loss to air currents.', 'Berbeza daripada tindak balas *di dalam* cawan polistirena (penebat haba), pembakaran berlaku *di luar* bekas, maka **bekas kuprum** (konduktor haba yang baik) digunakan **tanpa kasa dawai** (supaya haba tidak diserap oleh kasa dawai), berserta **pengadang angin**.'],
    {
      figure: {
        kind: 'combust',
      },
    }),

  /* ---- 3.3 Application in Daily Life & Fuel Value (4 Qs) ---- */
  q('b11_11', '3.3', 'refresh', ['3.3 Instant Hot Packs & Cold Packs', '3.3 Pek Panas & Pek Sejuk Segera'],
    ['**Diagram 1** shows two beakers simulating an **instant hot pack (Beaker P)** and an **instant cold pack (Beaker Q)** when two solids are dissolved in water at 28.0 °C. What could **Solid P** and **Solid Q** be?', '**Rajah 1** menunjukkan dua bikar yang mensimulasikan **pek panas segera (Bikar P)** dan **pek sejuk segera (Bikar Q)** apabila dua pepejal dilarutkan dalam air pada 28.0 °C. Apakah kemungkinan bagi **Pepejal P** dan **Pepejal Q**?'],
    [
      ['Solid P: Anhydrous calcium chloride (CaCl₂) · Solid Q: Ammonium nitrate (NH₄NO₃)', 'Pepejal P: Kalsium klorida kontang (CaCl₂) · Pepejal Q: Ammonium nitrat (NH₄NO₃)'],
      ['Solid P: Ammonium nitrate (NH₄NO₃) · Solid Q: Anhydrous calcium chloride (CaCl₂)', 'Pepejal P: Ammonium nitrat (NH₄NO₃) · Pepejal Q: Kalsium klorida kontang (CaCl₂)'],
      ['Solid P: Ammonium chloride (NH₄Cl) · Solid Q: Sodium hydroxide (NaOH)', 'Pepejal P: Ammonium klorida (NH₄Cl) · Pepejal Q: Natrium hidroksida (NaOH)'],
      ['Solid P: Potassium nitrate (KNO₃) · Solid Q: Anhydrous magnesium sulphate (MgSO₄)', 'Pepejal P: Kalium nitrat (KNO₃) · Pepejal Q: Magnesium sulfat kontang (MgSO₄)'],
    ],
    [
      ['**Beaker P** reaches **46.0 °C** (exothermic → hot pack); **Beaker Q** drops to **8.5 °C** (endothermic → cold pack).', '**Bikar P** meningkat kepada **46.0 °C** (eksotermik → pek panas); **Bikar Q** jatuh kepada **8.5 °C** (endotermik → pek sejuk).'],
      ['Which salt is famous in KSSM for sports injury **cold packs**? **Ammonium nitrate (NH₄NO₃)**!', 'Garam manakah terkenal dalam KSSM bagi **pek sejuk** kecederaan sukan? **Ammonium nitrat (NH₄NO₃)**!'],
    ],
    ['Dissolving **anhydrous CaCl₂** (or anhydrous MgSO₄) releases heat (**46.0 °C**, used in **instant hot packs** to relieve muscle cramps). Dissolving **NH₄NO₃** (or NH₄Cl / KNO₃) absorbs heat (**8.5 °C**, used in **instant cold packs** to reduce swelling in sprains).', 'Pelarutan **CaCl₂ kontang** (atau MgSO₄ kontang) membebaskan haba (**46.0 °C**, digunakan dalam **pek panas segera**). Pelarutan **NH₄NO₃** (atau NH₄Cl / KNO₃) menyerap haba (**8.5 °C**, digunakan dalam **pek sejuk segera** bagi merawat bengkak/terseliuh).'],
    {
      figure: {
        kind: 'beakers',
        items: [
          { reading: '46.0°C', liquid: '#FCE6DA', label: [L('Beaker P', 'Bikar P'), L('(Hot pack)', '(Pek panas)')] },
          { reading: '8.5°C', liquid: '#DCEEF8', label: [L('Beaker Q', 'Bikar Q'), L('(Cold pack)', '(Pek sejuk)')] },
        ],
      },
    }),

  q('b11_12', '3.3', 'advance', ['3.3 Calculating Fuel Value from ΔH', '3.3 Menghitung Nilai Bahan Api daripada ΔH'],
    ['The heat of combustion of **methane, CH₄**, is **−890 kJ mol⁻¹**. What is the **fuel value** of methane? [RAM: H = 1, C = 12]', 'Haba pembakaran bagi **metana, CH₄**, ialah **−890 kJ mol⁻¹**. Berapakah **nilai bahan api** bagi metana? [JAR: H = 1, C = 12]'],
    ['55.6 kJ g⁻¹', '890 kJ g⁻¹', '14 240 kJ g⁻¹', '74.2 kJ g⁻¹'],
    [
      ['**Fuel value** is the heat energy released when **1 gram** of fuel burns completely (**kJ g⁻¹**).', '**Nilai bahan api** ialah tenaga haba yang dibebaskan apabila **1 gram** bahan api terbakar lengkap (**kJ g⁻¹**).'],
      ['Divide **890 kJ mol⁻¹** by the molar mass of CH₄ (**12 + 4 = 16 g mol⁻¹**).', 'Bahagikan **890 kJ mol⁻¹** dengan jisim molar CH₄ (**12 + 4 = 16 g mol⁻¹**).'],
    ],
    ['1 mol of CH₄ (16 g) releases 890 kJ of heat, so **1 g** releases 890 ÷ 16 = **55.6 kJ g⁻¹** (note: fuel value is reported as a positive quantity in **kJ g⁻¹**). **14 240** multiplies by 16 instead of dividing, and **74.2** divides by 12 (forgetting the 4 H atoms).', '1 mol CH₄ (16 g) membebaskan 890 kJ haba, maka **1 g** membebaskan 890 ÷ 16 = **55.6 kJ g⁻¹**. Nilai **14 240** mendarab dengan 16, manakala **74.2** membahagi dengan 12 (terlupa 4 atom H).'],
    {
      math: [{ expr: 'Fuel value = {|ΔH|}/{Molar mass}' }],
      work: [
        { expr: 'M(CH₄) = 12 + 4(1) = 16 g mol⁻¹' },
        { expr: 'Fuel value = {890}/{16} = 55.6 kJ g⁻¹' },
      ],
    }),

  q('b11_13', '3.3', 'refresh', ['3.3 Comparing Fuels & Environment', '3.3 Membandingkan Bahan Api & Alam Sekitar'],
    ['**Table 1** compares the fuel values of four fuels. **Hydrogen** has the highest fuel value (**143 kJ g⁻¹**) and produces **only water vapour** when burnt. What is the main drawback limiting hydrogen as an everyday household fuel?', '**Jadual 1** membandingkan nilai bahan api bagi empat jenis bahan api. **Hidrogen** mempunyai nilai bahan api tertinggi (**143 kJ g⁻¹**) dan **hanya menghasilkan wap air** apabila dibakar. Apakah kelemahan utama yang mengehadkan penggunaan hidrogen sebagai bahan api harian di rumah?'],
    [
      ['It is an explosive gas that is difficult and expensive to store and transport under high pressure', 'Ia merupakan gas mudah meletup yang sukar serta mahal untuk disimpan dan diangkut pada tekanan tinggi'],
      ['It produces thick black carbon soot and toxic carbon monoxide gas', 'Ia menghasilkan jelaga karbon hitam yang tebal dan gas karbon monoksida beracun'],
      ['It releases less heat energy per gram than petrol or natural gas', 'Ia membebaskan tenaga haba per gram yang lebih rendah berbanding petrol atau gas asli'],
      ['It causes severe acid rain by releasing sulphur dioxide gas', 'Ia menyebabkan hujan asid yang teruk kerana membebaskan gas sulfur dioksida'],
    ],
    [
      ['Does H₂ contain any carbon or sulphur atoms? Zero — so it can never produce soot, CO or SO₂!', 'Adakah H₂ mengandungi sebarang atom karbon atau sulfur? Tiada — jadi ia mustahil menghasilkan jelaga, CO atau SO₂!'],
      ['Think about storing a very light, highly flammable gas safely in tanks and pipelines.', 'Fikirkan cabaran menyimpan gas yang sangat ringan dan mudah meletup di dalam tangki bertekanan tinggi.'],
    ],
    ['Hydrogen burns completely cleanly (`2H₂ + O₂ → 2H₂O`) with the highest fuel value (**143 kJ g⁻¹**), **but** it is an **extremely flammable/explosive gas** requiring **costly high-pressure or cryogenic tanks** for safe storage and transport.', 'Hidrogen terbakar dengan sangat bersih (`2H₂ + O₂ → 2H₂O`) serta mempunyai nilai bahan api tertinggi (**143 kJ g⁻¹**), **tetapi** ia merupakan **gas yang sangat mudah meletup** serta memerlukan **tangki bertekanan tinggi yang sukar dan mahal** untuk disimpan dan diangkut.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Fuel', 'Bahan api'), L('Fuel value / kJ g⁻¹', 'Nilai bahan api / kJ g⁻¹')],
        rows: [
          [L('Wood', 'Kayu'), '20'],
          [L('Ethanol', 'Etanol'), '30'],
          [L('Petrol', 'Petrol'), '45'],
          [L('Hydrogen', 'Hidrogen'), '143'],
        ],
      },
    }),

  q('b11_14', '3.3', 'advance', ['3.3 Mass of Fuel Required from Fuel Value', '3.3 Jisim Bahan Api daripada Nilai Bahan Api'],
    ['**Ethanol** has a fuel value of **30 kJ g⁻¹**. Assuming no heat is lost, what is the **minimum mass of ethanol** needed to heat **500 cm³** of water from **28.0 °C to 88.0 °C**? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**Etanol** mempunyai nilai bahan api **30 kJ g⁻¹**. Dengan anggapan tiada kehilangan haba, berapakah **jisim minimum etanol** yang diperlukan untuk memanaskan **500 cm³** air daripada **28.0 °C kepada 88.0 °C**? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['4.2 g', '4200 g', '2.1 g', '0.24 g'],
    [
      ['First calculate the heat required by the water in **kJ**: **Q = 500 × 4.2 × (88.0 − 28.0)** J, then **÷ 1000**.', 'Hitung dahulu haba yang diperlukan oleh air dalam **kJ**: **Q = 500 × 4.2 × (88.0 − 28.0)** J, kemudian **÷ 1000**.'],
      ['Divide **Q (in kJ)** by the fuel value (**30 kJ g⁻¹**).', 'Bahagikan **Q (dalam kJ)** dengan nilai bahan api (**30 kJ g⁻¹**).'],
    ],
    ['Q = 500 × 4.2 × 60.0 = **126 000 J = 126 kJ**. Since 1 g of ethanol supplies 30 kJ, mass required = 126 ÷ 30 = **4.2 g**. **4200 g** forgets to convert 126 000 J into kJ before dividing by 30 kJ g⁻¹!', 'Q = 500 × 4.2 × 60.0 = **126 000 J = 126 kJ**. Oleh sebab 1 g etanol membekalkan 30 kJ, jisim diperlukan = 126 ÷ 30 = **4.2 g**. Nilai **4200 g** terlupa menukarkan 126 000 J kepada kJ!'],
    {
      math: [{ expr: 'Q = mcθ' }, { expr: 'mass = {Q (kJ)}/{Fuel value}' }],
      work: [
        { expr: 'Q = 500 × 4.2 × 60.0 = 126 000 J = 126 kJ' },
        { expr: 'mass = {126}/{30} = 4.2 g' },
      ],
    }),
])

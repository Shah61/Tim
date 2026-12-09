import { L } from './dsl.js'
import { q } from './bab11q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 3 (DSKP 11.0) — SUBTOPIC PRACTICE, PART A (3.1 – 3.2)
   15 practice-only questions per subtopic. Never put these in an objective set.
   3.1: b11_15 – b11_29 · 3.2: b11_30 – b11_44
   ================================================================ */

export const BAB11_PRACTICE_A = Object.fromEntries([
  /* ======================= 3.1 Heat Change in Reactions ======================= */
  q('b11_15', '3.1', 'refresh', ['3.1 Meaning of Exothermic Reaction', '3.1 Maksud Tindak Balas Eksotermik'],
    ['An **exothermic reaction** is a chemical reaction that…', '**Tindak balas eksotermik** ialah tindak balas kimia yang…'],
    [
      ['releases heat energy to the surroundings, causing the surrounding temperature to rise', 'membebaskan tenaga haba ke persekitaran, menyebabkan suhu persekitaran meningkat'],
      ['absorbs heat energy from the surroundings, causing the surrounding temperature to drop', 'menyerap tenaga haba daripada persekitaran, menyebabkan suhu persekitaran menurun'],
      ['releases heat energy to the surroundings, causing the surrounding temperature to drop', 'membebaskan tenaga haba ke persekitaran, menyebabkan suhu persekitaran menurun'],
      ['involves no net heat change between the reactants and surroundings', 'tidak melibatkan sebarang perubahan haba bersih dengan persekitaran'],
    ],
    [
      ['**Exo-** means *outward* (exiting into the surroundings).', '**Ekso-** bermaksud *keluar* (ke persekitaran).'],
      ['When heat flows **into the water/thermometer** around the reaction, does the thermometer reading go **up** or **down**?', 'Apabila haba mengalir keluar **ke dalam air/termometer**, adakah bacaan termometer **naik** atau **turun**?'],
    ],
    ['An **exothermic** reaction **releases heat** to the surroundings (the solvent, container and thermometer), so the **temperature of the surroundings rises** and the container feels hot.', 'Tindak balas **eksotermik** **membebaskan haba** ke persekitaran (larutan, bekas dan termometer), maka **suhu persekitaran meningkat** dan bekas terasa panas.']),

  q('b11_16', '3.1', 'refresh', ['3.1 Meaning of Endothermic Reaction', '3.1 Maksud Tindak Balas Endotermik'],
    ['An **endothermic reaction** is a chemical reaction that…', '**Tindak balas endotermik** ialah tindak balas kimia yang…'],
    [
      ['absorbs heat energy from the surroundings, causing the surrounding temperature to drop', 'menyerap tenaga haba daripada persekitaran, menyebabkan suhu persekitaran menurun'],
      ['absorbs heat energy from the surroundings, causing the surrounding temperature to rise', 'menyerap tenaga haba daripada persekitaran, menyebabkan suhu persekitaran meningkat'],
      ['releases heat energy to the surroundings so the container feels hot', 'membebaskan tenaga haba ke persekitaran supaya bekas terasa panas'],
      ['always has a negative ΔH value', 'sentiasa mempunyai nilai ΔH yang negatif'],
    ],
    [
      ['Watch the classic trap: when the chemicals **absorb** heat, where do they take that heat **from**?', 'Awas perangkap biasa: apabila bahan kimia **menyerap** haba, dari manakah haba itu **diambil**?'],
      ['Taking heat **away** from the water/thermometer makes the thermometer reading **fall**!', 'Mengambil haba **daripada** air/termometer menyebabkan bacaan termometer **menurun**!'],
    ],
    ['In an **endothermic** reaction, the reacting system **absorbs heat from the surroundings** (the water and container), leaving the surroundings with less thermal energy — so the **thermometer reading drops** and the container feels cold.', 'Dalam tindak balas **endotermik**, sistem tindak balas **menyerap haba daripada persekitaran** (air dan bekas), menyebabkan **bacaan termometer menurun** dan bekas terasa sejuk.']),

  q('b11_17', '3.1', 'refresh', ['3.1 Sign of ΔH', '3.1 Tanda bagi ΔH'],
    ['How is **ΔH** defined in an energy level diagram, and what are its signs for **exothermic** and **endothermic** reactions?', 'Bagaimanakah **ΔH** ditakrifkan pada gambar rajah aras tenaga, dan apakah tandanya bagi tindak balas **eksotermik** dan **endotermik**?'],
    [
      ['ΔH = H(products) − H(reactants) · Exothermic: negative (−) · Endothermic: positive (+)', 'ΔH = H(hasil) − H(bahan) · Eksotermik: negatif (−) · Endotermik: positif (+)'],
      ['ΔH = H(products) − H(reactants) · Exothermic: positive (+) · Endothermic: negative (−)', 'ΔH = H(hasil) − H(bahan) · Eksotermik: positif (+) · Endotermik: negatif (−)'],
      ['ΔH = H(reactants) + H(products) · Always positive (+)', 'ΔH = H(bahan) + H(hasil) · Sentiasa positif (+)'],
      ['ΔH = H(reactants) − H(products) · Exothermic: negative (−) · Endothermic: positive (+)', 'ΔH = H(bahan) − H(hasil) · Eksotermik: negatif (−) · Endotermik: positif (+)'],
    ],
    [
      ['**ΔH** always means *final energy minus initial energy*: **H(products) − H(reactants)**.', '**ΔH** sentiasa bermaksud *tenaga akhir tolak tenaga awal*: **H(hasil) − H(bahan)**.'],
      ['In an exothermic reaction, the system **loses** energy to the surroundings, so H(products) < H(reactants) → **negative**!', 'Dalam tindak balas eksotermik, sistem **kehilangan** haba ke persekitaran, maka H(hasil) < H(bahan) → **negatif**!'],
    ],
    ['**ΔH = H(products) − H(reactants)**. When heat is released (**exothermic**), products end up at lower energy than reactants, so **ΔH is negative (−)**. When heat is absorbed (**endothermic**), products end up higher, so **ΔH is positive (+)**.', '**ΔH = H(hasil) − H(bahan)**. Apabila haba dibebaskan (**eksotermik**), tenaga hasil lebih rendah daripada bahan, maka **ΔH negatif (−)**. Apabila haba diserap (**endotermik**), tenaga hasil lebih tinggi, maka **ΔH positif (+)**.']),

  q('b11_18', '3.1', 'refresh', ['3.1 Why a Beaker Feels Cold', '3.1 Mengapa Bikar Terasa Sejuk'],
    ['When solid **ammonium chloride, NH₄Cl**, is stirred into water in a glass beaker, the outside of the beaker feels **cold** to the touch. Why?', 'Apabila pepejal **ammonium klorida, NH₄Cl**, dikacau di dalam bikar kaca berisi air, bahagian luar bikar terasa **sejuk** apabila disentuh. Mengapa?'],
    [
      ['Dissolving NH₄Cl absorbs heat from the water, the glass beaker and your hand', 'Pelarutan NH₄Cl menyerap haba daripada air, bikar kaca dan tangan anda'],
      ['Coldness flows out of the NH₄Cl crystals into your fingers', 'Kesejukan mengalir keluar daripada hablur NH₄Cl ke dalam jari anda'],
      ['Dissolving NH₄Cl releases heat rapidly to the air above the beaker', 'Pelarutan NH₄Cl membebaskan haba dengan cepat ke udara di atas bikar'],
      ['NH₄Cl reacts with glass to form ice crystals inside the wall', 'NH₄Cl bertindak balas dengan kaca membentuk hablur ais'],
    ],
    [
      ['In physics and chemistry, only **heat** flows (from warmer objects to cooler objects) — "coldness" is not a substance!', 'Dalam sains, hanya **haba** yang mengalir (dari objek panas ke objek sejuk) — "kesejukan" bukan sejenis tenaga!'],
      ['Your hand is at ~37 °C while the endothermic solution drops below room temperature.', 'Tangan anda bersuhu ~37 °C manakala suhu larutan endotermik jatuh di bawah suhu bilik.'],
    ],
    ['Dissolving **NH₄Cl** in water is **endothermic**: it **absorbs heat** from the water, cooling the solution and beaker below room temperature. When you touch the beaker, **heat flows from your warm hand into the cold glass**, making it feel cold.', 'Pelarutan **NH₄Cl** dalam air ialah proses **endotermik**: ia **menyerap haba** daripada air dan bikar. Apabila disentuh, **haba mengalir daripada tangan anda ke bikar yang lebih sejuk**, menyebabkan ia terasa sejuk.']),

  q('b11_19', '3.1', 'refresh', ['3.1 Exothermic vs Endothermic Dissolving', '3.1 Pelarutan Eksotermik vs Endotermik'],
    ['**Diagram 1** shows two solids dissolved separately in water initially at **28.0 °C**. What could **Solid X** and **Solid Y** be?', '**Rajah 1** menunjukkan dua pepejal dilarutkan secara berasingan di dalam air yang bersuhu awal **28.0 °C**. Apakah kemungkinan bagi **Pepejal X** dan **Pepejal Y**?'],
    [
      ['Solid X: Potassium hydroxide (KOH) · Solid Y: Potassium nitrate (KNO₃)', 'Pepejal X: Kalium hidroksida (KOH) · Pepejal Y: Kalium nitrat (KNO₃)'],
      ['Solid X: Potassium nitrate (KNO₃) · Solid Y: Sodium hydroxide (NaOH)', 'Pepejal X: Kalium nitrat (KNO₃) · Pepejal Y: Natrium hidroksida (NaOH)'],
      ['Solid X: Ammonium nitrate (NH₄NO₃) · Solid Y: Anhydrous calcium chloride (CaCl₂)', 'Pepejal X: Ammonium nitrat (NH₄NO₃) · Pepejal Y: Kalsium klorida kontang (CaCl₂)'],
      ['Solid X: Hydrated sodium thiosulphate · Solid Y: Anhydrous copper(II) sulphate', 'Pepejal X: Natrium tiosulfat terhidrat · Pepejal Y: Kuprum(II) sulfat kontang'],
    ],
    [
      ['**Solid X** raises the water temperature to **39.0 °C** (exothermic); **Solid Y** lowers it to **19.5 °C** (endothermic).', '**Pepejal X** menaikkan suhu air kepada **39.0 °C** (eksotermik); **Pepejal Y** menurunkan suhu kepada **19.5 °C** (endotermik).'],
      ['Strong alkali pellets (**NaOH, KOH**) and **anhydrous salts** dissolve exothermically; **ammonium salts** and **KNO₃** dissolve endothermically.', 'Ketulan alkali kuat (**NaOH, KOH**) dan **garam kontang** melarut secara eksotermik; **garam ammonium** dan **KNO₃** melarut secara endotermik.'],
    ],
    ['Dissolving solid **KOH** (or NaOH, anhydrous CaCl₂, anhydrous CuSO₄) in water is **exothermic** (28.0 → **39.0 °C**). Dissolving **KNO₃** (or NH₄NO₃, NH₄Cl, hydrated sodium thiosulphate) is **endothermic** (28.0 → **19.5 °C**).', 'Pelarutan pepejal **KOH** (atau NaOH, CaCl₂ kontang, CuSO₄ kontang) ialah **eksotermik** (28.0 → **39.0 °C**). Pelarutan **KNO₃** (atau NH₄NO₃, NH₄Cl, natrium tiosulfat terhidrat) ialah **endotermik** (28.0 → **19.5 °C**).'],
    {
      figure: {
        kind: 'beakers',
        items: [
          { reading: '39.0°C', liquid: '#FDE7DC', label: [L('Water + Solid X', 'Air + Pepejal X')] },
          { reading: '19.5°C', liquid: '#DCEEF8', label: [L('Water + Solid Y', 'Air + Pepejal Y')] },
        ],
      },
    }),

  q('b11_20', '3.1', 'advance', ['3.1 Endothermic Acid + Hydrogen Carbonate', '3.1 Tindak Balas Endotermik NaHCO₃ + Asid'],
    ['Most reactions of acids are exothermic, **except** a well-known textbook reaction where effervescence occurs **and the thermometer reading drops**. Which pair of reactants shows this behaviour?', 'Kebanyakan tindak balas asid adalah eksotermik, **kecuali** satu eksperimen buku teks yang terkenal di mana pembuakan gas berlaku **dan bacaan termometer menurun**. Pasangan bahan manakah menunjukkan pemerhatian ini?'],
    [
      ['Sodium hydrogen carbonate powder + dilute hydrochloric acid (or citric acid)', 'Serbuk natrium hidrogen karbonat + asid hidroklorik cair (atau asid sitrik)'],
      ['Magnesium ribbon + dilute hydrochloric acid', 'Pita magnesium + asid hidroklorik cair'],
      ['Sodium hydroxide solution + dilute hydrochloric acid', 'Larutan natrium hidroksida + asid hidroklorik cair'],
      ['Zinc powder + dilute sulphuric acid', 'Serbuk zink + asid sulfurik cair'],
    ],
    [
      ['Think of fizzy sherbet sweets feeling cool on your tongue (`NaHCO₃ + citric acid`)!', 'Fikirkan gula-gula berdesir (*sherbet*) yang terasa sejuk di atas lidah (`NaHCO₃ + asid sitrik`)!'],
      ['`NaHCO₃ + HCl → NaCl + H₂O + CO₂` releases CO₂ bubbles while **absorbing heat**.', '`NaHCO₃ + HCl → NaCl + H₂O + CO₂` membebaskan gelembung CO₂ sambil **menyerap haba**.'],
    ],
    ['`NaHCO₃ + HCl → NaCl + H₂O + CO₂` (and `NaHCO₃ + citric acid`) is a classic **endothermic** reaction: CO₂ gas fizzes vigorously while the **temperature drops** by several degrees. Mg + HCl, Zn + H₂SO₄ and NaOH + HCl are all strongly **exothermic**.', '`NaHCO₃ + HCl → NaCl + H₂O + CO₂` (serta `NaHCO₃ + asid sitrik`) ialah tindak balas **endotermik** klasik dalam buku teks: gas CO₂ membuak manakala **suhu menurun**. Mg + HCl, Zn + H₂SO₄ dan NaOH + HCl kesemuanya **eksotermik**.']),

  q('b11_21', '3.1', 'refresh', ['3.1 Anhydrous vs Hydrated Salt Dissolving', '3.1 Pelarutan Garam Kontang vs Terhidrat'],
    ['White **anhydrous copper(II) sulphate, CuSO₄**, is dissolved in water in Tube I, while **hydrated sodium thiosulphate crystals, Na₂S₂O₃·5H₂O**, are dissolved in water in Tube II. What happens to the temperature in Tube I and Tube II?', '**Kuprum(II) sulfat kontang, CuSO₄**, berwarna putih dilarutkan dalam air di dalam Tabung I, manakala hablur **natrium tiosulfat terhidrat, Na₂S₂O₃·5H₂O**, dilarutkan dalam air di dalam Tabung II. Apakah perubahan suhu dalam Tabung I dan Tabung II?'],
    [
      ['Tube I: Temperature rises (exothermic) · Tube II: Temperature drops (endothermic)', 'Tabung I: Suhu meningkat (eksotermik) · Tabung II: Suhu menurun (endotermik)'],
      ['Tube I: Temperature drops (endothermic) · Tube II: Temperature rises (exothermic)', 'Tabung I: Suhu menurun (endotermik) · Tabung II: Suhu meningkat (eksotermik)'],
      ['Both tubes show a rise in temperature', 'Kedua-dua tabung menunjukkan kenaikan suhu'],
      ['Both tubes show a drop in temperature', 'Kedua-dua tabung menunjukkan penurunan suhu'],
    ],
    [
      ['Adding water to **anhydrous CuSO₄** turns it from white to blue and **releases** hydration energy!', 'Menambah air kepada **CuSO₄ kontang** menukarkannya daripada putih kepada biru sambil **membebaskan** haba!'],
      ['Dissolving **hydrated salts** such as `Na₂S₂O₃·5H₂O` **absorbs** heat from water.', 'Melarutkan **garam terhidrat** seperti `Na₂S₂O₃·5H₂O` **menyerap** haba daripada air.'],
    ],
    ['Dissolving **anhydrous salts** (like anhydrous CuSO₄, CaCl₂ or MgSO₄) in water is **exothermic** (temperature **rises**). Dissolving **hydrated salts** (like Na₂S₂O₃·5H₂O) is **endothermic** (temperature **drops**).', 'Pelarutan **garam kontang** (seperti CuSO₄ kontang, CaCl₂ atau MgSO₄) dalam air ialah **eksotermik** (suhu **meningkat**). Pelarutan **garam terhidrat** (seperti Na₂S₂O₃·5H₂O) ialah **endotermik** (suhu **menurun**).']),

  q('b11_22', '3.1', 'refresh', ['3.1 Photosynthesis vs Respiration', '3.1 Fotosintesis vs Respirasi'],
    ['How are **photosynthesis** in green plants and **cellular respiration** in living organisms classified thermochemically?', 'Bagaimanakah **fotosintesis** dalam tumbuhan hijau dan **respirasi sel** dalam organisma hidup dikelaskan secara termokimia?'],
    [
      ['Photosynthesis is endothermic (ΔH > 0) · Respiration is exothermic (ΔH < 0)', 'Fotosintesis ialah endotermik (ΔH > 0) · Respirasi ialah eksotermik (ΔH < 0)'],
      ['Photosynthesis is exothermic (ΔH < 0) · Respiration is endothermic (ΔH > 0)', 'Fotosintesis ialah eksotermik (ΔH < 0) · Respirasi ialah endotermik (ΔH > 0)'],
      ['Both photosynthesis and respiration are exothermic', 'Kedua-dua fotosintesis dan respirasi ialah eksotermik'],
      ['Both photosynthesis and respiration are endothermic', 'Kedua-dua fotosintesis dan respirasi ialah endotermik'],
    ],
    [
      ['Chlorophyll in green leaves **absorbs** light energy from the sun to build glucose from CO₂ and H₂O.', 'Klorofil dalam daun hijau **menyerap** tenaga cahaya matahari untuk membina glukosa daripada CO₂ dan H₂O.'],
      ['Respiration is the exact reverse (`C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O`), **releasing** energy to keep our body warm!', 'Respirasi ialah proses songsangnya (`C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O`), **membebaskan** tenaga untuk memanaskan badan!'],
    ],
    ['**Photosynthesis** absorbs energy (`6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂`, **endothermic, ΔH > 0**), whereas **respiration** oxidises glucose to **release** energy (`C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O`, **exothermic, ΔH < 0**).', '**Fotosintesis** menyerap tenaga (**endotermik, ΔH > 0**), manakala **respirasi** mengoksidakan glukosa untuk **membebaskan** tenaga (**eksotermik, ΔH < 0**).']),

  q('b11_23', '3.1', 'refresh', ['3.1 Bond Breaking & Bond Formation', '3.1 Pemutusan & Pembentukan Ikatan'],
    ['Which statement correctly describes the energy changes during **chemical bond breaking** and **chemical bond formation**?', 'Pernyataan manakah menghuraikan dengan betul perubahan tenaga semasa **pemutusan ikatan kimia** dan **pembentukan ikatan kimia**?'],
    [
      ['Bond breaking absorbs heat energy, whereas bond formation releases heat energy', 'Pemutusan ikatan menyerap tenaga haba, manakala pembentukan ikatan membebaskan tenaga haba'],
      ['Bond breaking releases heat energy, whereas bond formation absorbs heat energy', 'Pemutusan ikatan membebaskan tenaga haba, manakala pembentukan ikatan menyerap tenaga haba'],
      ['Both bond breaking and bond formation release heat energy', 'Kedua-dua pemutusan dan pembentukan ikatan membebaskan tenaga haba'],
      ['Bond breaking absorbs heat in endothermic reactions but releases heat in exothermic reactions', 'Pemutusan ikatan menyerap haba dalam tindak balas endotermik tetapi membebaskan haba dalam tindak balas eksotermik'],
    ],
    [
      ['Imagine pulling two magnets apart: you must **put energy in** to pull them apart!', 'Bayangkan menarik dua magnet supaya terpisah: anda mesti **membekalkan tenaga** untuk memisahkannya!'],
      ['When two atoms snap together into a stable bond, energy is **given out**.', 'Apabila dua atom bergabung membentuk ikatan stabil, tenaga **dibebaskan**.'],
    ],
    ['In **every** chemical reaction without exception, **breaking existing bonds in reactants absorbs heat energy**, while **forming new bonds in products releases heat energy**.', 'Dalam **setiap** tindak balas kimia tanpa kecuali, **pemutusan ikatan dalam bahan tindak balas menyerap tenaga haba**, manakala **pembentukan ikatan baharu dalam hasil membebaskan tenaga haba**.']),

  q('b11_24', '3.1', 'advance', ['3.1 Why a Reaction is Exothermic', '3.1 Mengapa Tindak Balas Bersifat Eksotermik'],
    ['In terms of chemical bonds, under what condition is a reaction **exothermic (ΔH < 0)**?', 'Dari segi ikatan kimia, dalam keadaan apakah sesuatu tindak balas bersifat **eksotermik (ΔH < 0)**?'],
    [
      ['Total heat energy released during bond formation in products is greater than total heat energy absorbed during bond breaking in reactants', 'Jumlah tenaga haba yang dibebaskan semasa pembentukan ikatan hasil melebihi jumlah tenaga haba yang diserap semasa pemutusan ikatan bahan'],
      ['Total heat energy absorbed during bond breaking in reactants is greater than total heat energy released during bond formation in products', 'Jumlah tenaga haba yang diserap semasa pemutusan ikatan bahan melebihi jumlah tenaga haba yang dibebaskan semasa pembentukan ikatan hasil'],
      ['Only bond formation occurs and no bonds are broken in the reactants', 'Hanya pembentukan ikatan berlaku tanpa sebarang pemutusan ikatan pada bahan tindak balas'],
      ['Total heat absorbed during bond breaking equals total heat released during bond formation', 'Jumlah haba yang diserap semasa pemutusan ikatan sama dengan jumlah haba yang dibebaskan semasa pembentukan ikatan'],
    ],
    [
      ['Compare **heat in** (to break bonds) against **heat out** (when new bonds form).', 'Bandingkan **haba masuk** (memutuskan ikatan) dengan **haba keluar** (membentuk ikatan baharu).'],
      ['For a net **release** of heat to the surroundings, **heat out > heat in**!', 'Bagi menghasilkan **pembebasan** haba bersih ke persekitaran, **haba keluar > haba masuk**!'],
    ],
    ['When **more heat energy is released** forming strong bonds in the products than was **absorbed** breaking weaker bonds in the reactants, the surplus energy is released to the surroundings as heat (**exothermic, ΔH < 0**).', 'Apabila **tenaga haba yang dibebaskan** semasa pembentukan ikatan baharu dalam hasil **melebihi** tenaga haba yang **diserap** semasa pemutusan ikatan bahan, lebihan haba dibebaskan ke persekitaran (**eksotermik, ΔH < 0**).']),

  q('b11_25', '3.1', 'refresh', ['3.1 Reading Combustion Energy Level Diagram', '3.1 Mentafsir Gambar Rajah Aras Tenaga Pembakaran'],
    ['**Diagram 1** shows the energy level diagram for the complete combustion of methane. Which statement is **true**?', '**Rajah 1** menunjukkan gambar rajah aras tenaga bagi pembakaran lengkap metana. Pernyataan manakah yang **benar**?'],
    [
      ['The total energy of 1 mol CO₂ and 2 mol H₂O is 890 kJ lower than the total energy of 1 mol CH₄ and 2 mol O₂', 'Jumlah tenaga 1 mol CO₂ dan 2 mol H₂O adalah 890 kJ lebih rendah daripada jumlah tenaga 1 mol CH₄ dan 2 mol O₂'],
      ['890 kJ of heat energy is absorbed when 1 mol of methane burns completely in oxygen', '890 kJ tenaga haba diserap apabila 1 mol metana terbakar lengkap dalam oksigen'],
      ['The products CO₂ and H₂O are less energetically stable than CH₄ and O₂', 'Hasil CO₂ dan H₂O mempunyai kandungan tenaga lebih tinggi daripada CH₄ dan O₂'],
      ['The surrounding temperature decreases during the combustion of methane', 'Suhu persekitaran menurun semasa pembakaran metana'],
    ],
    [
      ['Look at the vertical position of `CO₂(g) + 2H₂O(l)` compared with `CH₄(g) + 2O₂(g)`.', 'Lihat kedudukan menegak `CO₂(g) + 2H₂O(l)` berbanding dengan `CH₄(g) + 2O₂(g)`.'],
      ['The downward arrow of **ΔH = −890 kJ mol⁻¹** means the products sit **890 kJ lower** in energy.', 'Anak panah ke bawah **ΔH = −890 kJ mol⁻¹** bermaksud aras tenaga hasil adalah **890 kJ lebih rendah**.'],
    ],
    ['In **Diagram 1**, the products (`CO₂ + 2H₂O`) lie **890 kJ lower** on the energy axis than the reactants (`CH₄ + 2O₂`), because **890 kJ** of heat energy was released to the surroundings per mole of CH₄ burnt.', 'Dalam **Rajah 1**, aras tenaga hasil (`CO₂ + 2H₂O`) berada **890 kJ lebih rendah** daripada bahan tindak balas (`CH₄ + 2O₂`), kerana **890 kJ** haba telah dibebaskan ke persekitaran bagi setiap 1 mol CH₄ yang terbakar.'],
    {
      figure: {
        kind: 'energylevel',
        exo: true,
        reactants: 'CH₄(g) + 2O₂(g)',
        products: 'CO₂(g) + 2H₂O(l)',
        dh: 'ΔH = −890 kJ mol⁻¹',
      },
    }),

  q('b11_26', '3.1', 'advance', ['3.1 Endothermic Precipitation of CaCO₃', '3.1 Pemendakan Endotermik CaCO₃'],
    ['**Diagram 1** shows the energy level diagram when calcium chloride solution is mixed with sodium carbonate solution to precipitate **calcium carbonate**. What happens when these two solutions are mixed in a polystyrene cup?', '**Rajah 1** menunjukkan gambar rajah aras tenaga apabila larutan kalsium klorida dicampurkan dengan larutan natrium karbonat bagi memendakkan **kalsium karbonat**. Apakah yang berlaku apabila kedua-dua larutan ini dicampurkan di dalam cawan polistirena?'],
    [
      ['A white precipitate forms and the temperature of the mixture decreases', 'Mendakan putih terbentuk dan suhu campuran menurun'],
      ['A white precipitate forms and the temperature of the mixture increases', 'Mendakan putih terbentuk dan suhu campuran meningkat'],
      ['A colourless gas is released and the cup feels hot', 'Gas tak berwarna terbebas dan cawan terasa panas'],
      ['No precipitate forms because ΔH is positive', 'Tiada mendakan terbentuk kerana ΔH bernilai positif'],
    ],
    [
      ['Most precipitation reactions are exothermic, **but look at Diagram 1**: **ΔH = +12.6 kJ mol⁻¹** (arrow points **up**)!', 'Kebanyakan pemendakan adalah eksotermik, **tetapi lihat Rajah 1**: **ΔH = +12.6 kJ mol⁻¹** (anak panah menghala **ke atas**)!'],
      ['Positive ΔH = **endothermic** → heat is absorbed from the solution → thermometer **drops**!', 'ΔH positif = **endotermik** → haba diserap daripada larutan → bacaan termometer **menurun**!'],
    ],
    ['Even though most precipitations are exothermic, precipitating **CaCO₃(s)** has **ΔH = +12.6 kJ mol⁻¹** (**endothermic**): **12.6 kJ** of heat is absorbed from the aqueous mixture per mole of white CaCO₃ formed, causing the **temperature to drop**.', 'Walaupun kebanyakan pemendakan adalah eksotermik, pemendakan **CaCO₃(p)** mempunyai **ΔH = +12.6 kJ mol⁻¹** (**endotermik**): **12.6 kJ** haba diserap daripada larutan bagi setiap 1 mol mendakan putih CaCO₃ terbentuk, menyebabkan **suhu campuran menurun**.'],
    {
      figure: {
        kind: 'energylevel',
        exo: false,
        reactants: 'Ca²⁺(aq) + CO₃²⁻(aq)',
        products: 'CaCO₃(s)',
        dh: 'ΔH = +12.6 kJ mol⁻¹',
      },
    }),

  q('b11_27', '3.1', 'refresh', ['3.1 Heat Change in Changes of State', '3.1 Perubahan Haba dalam Perubahan Keadaan Jirim'],
    ['Which physical changes of state **absorb** heat energy from the surroundings (**endothermic**)?', 'Perubahan keadaan jirim secara fizik yang manakah **menyerap** tenaga haba daripada persekitaran (**endotermik**)?'],
    [
      ['Melting, boiling and sublimation', 'Peleburan, pendidihan dan pemejalwapan'],
      ['Freezing, condensation and deposition', 'Pembekuan, kondensasi dan pengendapan'],
      ['Melting and freezing only', 'Peleburan dan pembekuan sahaja'],
      ['Condensation and evaporation only', 'Kondensasi dan penyejatan sahaja'],
    ],
    [
      ['Going from **solid → liquid → gas** requires energy to overcome attraction forces between particles.', 'Berubah daripada **pepejal → cecair → gas** memerlukan tenaga haba untuk mengatasi daya tarikan antara zarah.'],
      ['Going backwards (**gas → liquid → solid**: condensation & freezing) **releases** heat!', 'Berubah secara songsang (**gas → cecair → pepejal**: kondensasi & pembekuan) **membebaskan** haba!'],
    ],
    ['**Melting** (solid → liquid), **boiling / evaporation** (liquid → gas) and **sublimation** (solid → gas) all **absorb heat** to overcome intermolecular forces (**endothermic**). **Freezing** and **condensation** release latent heat (**exothermic**).', '**Peleburan** (pepejal → cecair), **pendidihan / penyejatan** (cecair → gas) dan **pemejalwapan** (pepejal → gas) kesemuanya **menyerap haba** (**endotermik**), manakala **pembekuan** dan **kondensasi** membebaskan haba (**eksotermik**).']),

  q('b11_28', '3.1', 'advance', ['3.1 Stoichiometry of Thermochemical Equations', '3.1 Stoikiometri Persamaan Termokimia'],
    ['The thermochemical equation for the Haber Process is `N₂(g) + 3H₂(g) → 2NH₃(g)`, **ΔH = −92 kJ**. How much heat energy is released when **0.5 mol of ammonia, NH₃**, is formed?', 'Persamaan termokimia bagi Proses Haber ialah `N₂(g) + 3H₂(g) → 2NH₃(g)`, **ΔH = −92 kJ**. Berapakah kuantiti tenaga haba yang dibebaskan apabila **0.5 mol ammonia, NH₃**, terbentuk?'],
    ['23 kJ', '46 kJ', '92 kJ', '184 kJ'],
    [
      ['Look at the coefficient of **NH₃** in the equation: **−92 kJ** is for **2 mol of NH₃**!', 'Lihat pekali **NH₃** dalam persamaan: **−92 kJ** ialah bagi pembentukan **2 mol NH₃**!'],
      ['First divide 92 kJ by 2 to get **1 mol NH₃ (46 kJ)**, then multiply by **0.5 mol**.', 'Bahagikan 92 kJ dengan 2 dahulu untuk **1 mol NH₃ (46 kJ)**, kemudian darab dengan **0.5 mol**.'],
    ],
    ['Since **2 mol NH₃** releases **92 kJ**, **1 mol NH₃** releases 92 ÷ 2 = **46 kJ**, and **0.5 mol NH₃** releases 0.5 × 46 = **23 kJ**. **46 kJ** forgets to multiply by 0.5, while **92 kJ** ignores the coefficient 2.', 'Oleh sebab **2 mol NH₃** membebaskan **92 kJ**, **1 mol NH₃** membebaskan 92 ÷ 2 = **46 kJ**, maka **0.5 mol NH₃** membebaskan 0.5 × 46 = **23 kJ**.'],
    {
      math: [{ eq: 'N₂(g) + 3H₂(g) → 2NH₃(g)' }],
      work: [
        { expr: '1 mol NH₃ → {92}/{2} = 46 kJ' },
        { expr: '0.5 mol NH₃ → 0.5 × 46 = 23 kJ' },
      ],
    }),

  q('b11_29', '3.1', 'refresh', ['3.1 Classifying Exothermic & Endothermic Processes', '3.1 Mengelaskan Proses Eksotermik & Endotermik'],
    ['**Table 1** classifies four processes. Which row is **correctly** classified?', '**Jadual 1** mengelaskan empat proses. Baris manakah yang dikelaskan dengan **betul**?'],
    [
      ['Row R (Diluting concentrated sulphuric acid in water → Exothermic)', 'Baris R (Mencairkan asid sulfurik pekat di dalam air → Eksotermik)'],
      ['Row P (Frying an egg in a pan → Exothermic)', 'Baris P (Menggoreng telur di dalam kuali → Eksotermik)'],
      ['Row Q (Combustion of petrol → Endothermic)', 'Baris Q (Pembakaran petrol → Endotermik)'],
      ['Row S (Thermal decomposition of copper(II) nitrate → Exothermic)', 'Baris S (Penguraian terma kuprum(II) nitrat → Eksotermik)'],
    ],
    [
      ['Cooking/frying food and thermal decomposition both require continuous heating (**endothermic**).', 'Memasak/menggoreng makanan dan penguraian terma memerlukan penyerapan haba berterusan (**endotermik**).'],
      ['Why must we always add concentrated H₂SO₄ slowly into water and never pour water into concentrated acid?', 'Mengapakah kita mesti menuang H₂SO₄ pekat perlahan-lahan ke dalam air dan bukan sebaliknya?'],
    ],
    ['**Row R** is correct: diluting **concentrated H₂SO₄** in water releases a large amount of heat (**strongly exothermic**). Frying an egg and thermal decomposition of nitrates **absorb** heat (**endothermic**), while combustion of petrol **releases** heat (**exothermic**).', '**Baris R** betul: mencairkan **H₂SO₄ pekat** dalam air membebaskan haba yang sangat banyak (**eksotermik**). Menggoreng telur dan penguraian terma nitrat ialah **endotermik**, manakala pembakaran petrol ialah **eksotermik**.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Row', 'Baris'), L('Process', 'Proses'), L('Classification', 'Pengelasan')],
        rows: [
          ['P', L('Frying an egg', 'Menggoreng telur'), L('Exothermic', 'Eksotermik')],
          ['Q', L('Combustion of petrol', 'Pembakaran petrol'), L('Endothermic', 'Endotermik')],
          ['R', L('Diluting conc. H₂SO₄', 'Mencairkan H₂SO₄ pekat'), L('Exothermic', 'Eksotermik')],
          ['S', L('Heating Cu(NO₃)₂ crystals', 'Memanaskan hablur Cu(NO₃)₂'), L('Exothermic', 'Eksotermik')],
        ],
      },
    }),

  /* ======================= 3.2 Heat of Reaction ======================= */
  q('b11_30', '3.2', 'refresh', ['3.2 Assumptions in Aqueous Calorimetry', '3.2 Anggapan dalam Kalorimetri Larutan Akueus'],
    ['When calculating **Q = mcθ** for aqueous reactions in the laboratory, which **standard assumptions** are made?', 'Apabila menghitung **Q = mcθ** bagi tindak balas larutan akueus di makmal, apakah **anggapan piawai** yang dibuat?'],
    [
      ['Density of aqueous solution = 1.0 g cm⁻³, specific heat capacity = 4.2 J g⁻¹ °C⁻¹, and no heat is lost to the surroundings', 'Ketumpatan larutan akueus = 1.0 g cm⁻³, muatan haba tentu = 4.2 J g⁻¹ °C⁻¹, dan tiada haba hilang ke persekitaran'],
      ['Density of aqueous solution = 4.2 g cm⁻³ and specific heat capacity = 1.0 J g⁻¹ °C⁻¹', 'Ketumpatan larutan akueus = 4.2 g cm⁻³ dan muatan haba tentu = 1.0 J g⁻¹ °C⁻¹'],
      ['Mass of any excess solid metal added must always be included in m', 'Jisim sebarang serbuk logam berlebihan yang ditambah mesti dimasukkan ke dalam m'],
      ['The polystyrene cup absorbs exactly half of the heat energy released', 'Cawan polistirena menyerap separuh daripada tenaga haba yang dibebaskan'],
    ],
    [
      ['Pure water has density **1.0 g cm⁻³** and specific heat capacity **4.2 J g⁻¹ °C⁻¹**.', 'Air tulen mempunyai ketumpatan **1.0 g cm⁻³** dan muatan haba tentu **4.2 J g⁻¹ °C⁻¹**.'],
      ['Remember: solid metal mass is **never** added to **m** in displacement calculations!', 'Ingat: jisim pepejal logam **tidak pernah** ditambah kepada **m** dalam pengiraan penyesaran!'],
    ],
    ['In KSSM calorimetry, dilute aqueous solutions are assumed to have the same **density (1.0 g cm⁻³)** and **specific heat capacity (4.2 J g⁻¹ °C⁻¹)** as pure water, with **zero heat lost to the surroundings or absorbed by the cup**. Masses of solids/precipitates are never added to **m**.', 'Dalam kalorimetri KSSM, larutan akueus cair dianggap mempunyai **ketumpatan (1.0 g cm⁻³)** dan **muatan haba tentu (4.2 J g⁻¹ °C⁻¹)** sama seperti air tulen, serta **tiada haba hilang ke persekitaran**. Jisim pepejal tidak dimasukkan ke dalam **m**.']),

  q('b11_31', '3.2', 'refresh', ['3.2 Role of the Polystyrene Cup', '3.2 Peranan Cawan Polistirena'],
    ['Why are experiments for **heat of precipitation, displacement and neutralisation** carried out in a **polystyrene cup** rather than a glass beaker?', 'Mengapakah eksperimen **haba pemendakan, penyesaran dan peneutralan** dijalankan di dalam **cawan polistirena** dan bukannya bikar kaca?'],
    [
      ['Polystyrene is a good heat insulator that minimises heat loss to the surroundings', 'Polistirena ialah penebat haba yang baik bagi mengurangkan kehilangan haba ke persekitaran'],
      ['Polystyrene is a good heat conductor that transfers heat rapidly from a Bunsen flame', 'Polistirena ialah konduktor haba yang baik untuk memindahkan haba daripada penunu Bunsen'],
      ['Polystyrene acts as a catalyst to make precipitation faster', 'Polistirena bertindak sebagai mangkin untuk mempercepat pemendakan'],
      ['Glass reacts chemically with sodium chloride and copper(II) sulphate', 'Kaca bertindak balas secara kimia dengan natrium klorida dan kuprum(II) sulfat'],
    ],
    [
      ['We want **all** the heat released by the reaction to stay inside the solution so the thermometer measures the true maximum rise.', 'Kita mahu **semua** haba yang dibebaskan kekal di dalam larutan supaya termometer mencatat kenaikan suhu sebenar.'],
      ['Why is hot takeaway coffee served in foam/polystyrene cups?', 'Mengapakah minuman panas dibungkus di dalam cawan polistirena?'],
    ],
    ['**Polystyrene** traps air pockets and is an excellent **heat insulator** (poor conductor of heat), absorbing negligible heat itself and **minimising heat loss** to the surroundings. (Never heat a polystyrene cup with a flame — use a **copper can** for combustion!)', '**Polistirena** ialah **penebat haba yang baik**, menyerap haba yang sangat sedikit serta **mengurangkan kehilangan haba** ke persekitaran.']),

  q('b11_32', '3.2', 'refresh', ['3.2 Definition of Heat of Precipitation', '3.2 Takrif Haba Pemendakan'],
    ['What is the exact definition of **heat of precipitation**?', 'Apakah takrif tepat bagi **haba pemendakan**?'],
    [
      ['Heat change when 1 mole of a precipitate is formed from its ions in an aqueous solution', 'Perubahan haba apabila 1 mol mendakan terbentuk daripada ion-ionnya di dalam larutan akueus'],
      ['Heat released when 1 gram of precipitate dissolves completely in water', 'Haba yang dibebaskan apabila 1 gram mendakan larut lengkap di dalam air'],
      ['Heat released when 1 dm³ of two salt solutions are mixed together', 'Haba yang dibebaskan apabila 1 dm³ dua larutan garam dicampurkan'],
      ['Heat change when 1 mole of water is formed from an acid and an alkali', 'Perubahan haba apabila 1 mol air terbentuk daripada asid dan alkali'],
    ],
    [
      ['Notice two keywords: **"heat change"** (since a few precipitates like CaCO₃ are endothermic!) and **"1 mole of precipitate"**.', 'Perhatikan dua kata kunci: **"perubahan haba"** (kerana sesetengah mendakan seperti CaCO₃ ialah endotermik!) dan **"1 mol mendakan"**.'],
      ['The precipitate forms from **its ions in aqueous solution** (e.g. `Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s)`).', 'Mendakan terbentuk daripada **ion-ionnya dalam larutan akueus** (cth. `Pb²⁺(ak) + SO₄²⁻(ak) → PbSO₄(p)`).'],
    ],
    ['**Heat of precipitation** is the **heat change** when **1 mole of a precipitate** is formed from **its ions in an aqueous solution**. Notice we say *heat change* (not always *heat released*) because precipitating CaCO₃ is endothermic (+12.6 kJ mol⁻¹).', '**Haba pemendakan** ialah **perubahan haba** apabila **1 mol mendakan** terbentuk daripada **ion-ionnya di dalam larutan akueus**.']),

  q('b11_33', '3.2', 'advance', ['3.2 Temperature Rise in Precipitation', '3.2 Kenaikan Suhu dalam Pemendakan'],
    ['**50 cm³** of **0.5 mol dm⁻³ lead(II) nitrate** solution is mixed with **50 cm³** of **0.5 mol dm⁻³ sodium sulphate** solution. Given the heat of precipitation of **PbSO₄** is **−50.4 kJ mol⁻¹**, what is the **temperature rise** of the mixture? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**50 cm³ larutan plumbum(II) nitrat 0.5 mol dm⁻³** dicampurkan dengan **50 cm³ larutan natrium sulfat 0.5 mol dm⁻³**. Diberi haba pemendakan **PbSO₄** ialah **−50.4 kJ mol⁻¹**, berapakah **kenaikan suhu** campuran itu? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['3.0 °C', '6.0 °C', '1.5 °C', '12.0 °C'],
    [
      ['Moles of PbSO₄ formed: **n = (0.5 × 50) ÷ 1000 = 0.025 mol**.', 'Mol PbSO₄ terbentuk: **n = (0.5 × 50) ÷ 1000 = 0.025 mol**.'],
      ['Heat released **Q = 0.025 × 50 400 J = 1260 J**, and total mass **m = 50 + 50 = 100 g**!', 'Haba terbebas **Q = 0.025 × 50 400 J = 1260 J**, dan jumlah jisim larutan **m = 50 + 50 = 100 g**!'],
    ],
    ['n(PbSO₄) = 0.025 mol, so Q = 0.025 × 50 400 = **1260 J**. Total solution mass m = 50 + 50 = **100 g**. Therefore θ = 1260 ÷ (100 × 4.2) = 1260 ÷ 420 = **3.0 °C**. **6.0 °C** forgets to add both 50 cm³ volumes for m!', 'n(PbSO₄) = 0.025 mol, maka Q = 0.025 × 50 400 = **1260 J**. Jumlah jisim larutan m = 50 + 50 = **100 g**. Maka θ = 1260 ÷ (100 × 4.2) = **3.0 °C**. Nilai **6.0 °C** terlupa menjumlahkan kedua-dua 50 cm³ larutan!'],
    {
      math: [{ eq: 'Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s)' }, { expr: 'θ = {n × |ΔH|}/{mc}' }],
      work: [
        { expr: 'n(PbSO₄) = {0.5 × 50}/{1000} = 0.025 mol' },
        { expr: 'Q = 0.025 × 50 400 = 1260 J' },
        { expr: 'θ = {1260}/{(50 + 50) × 4.2} = 3.0 °C' },
      ],
    }),

  q('b11_34', '3.2', 'refresh', ['3.2 Why Excess Metal Powder is Used', '3.2 Mengapa Serbuk Logam Berlebihan Digunakan'],
    ['In an experiment to determine the **heat of displacement** of copper by zinc (`Zn + CuSO₄ → ZnSO₄ + Cu`), why is **zinc** added in **excess** and in **powder** form?', 'Dalam eksperimen menentukan **haba penyesaran** kuprum oleh zink (`Zn + CuSO₄ → ZnSO₄ + Cu`), mengapakah **zink** ditambah secara **berlebihan** dan dalam bentuk **serbuk**?'],
    [
      ['Excess ensures all Cu²⁺ ions are completely displaced, while powder speeds up the reaction to minimise heat loss', 'Berlebihan memastikan semua ion Cu²⁺ disesarkan dengan lengkap, manakala bentuk serbuk melajukan tindak balas bagi mengurangkan kehilangan haba'],
      ['Excess zinc increases the mass m used in Q = mcθ so ΔH becomes larger', 'Zink berlebihan menambah jisim m dalam Q = mcθ supaya nilai ΔH menjadi lebih besar'],
      ['Powdered zinc acts as an insulator so a glass beaker can replace the polystyrene cup', 'Serbuk zink bertindak sebagai penebat supaya bikar kaca boleh menggantikan cawan polistirena'],
      ['Excess zinc oxidises water to release extra hydrogen gas bubbles', 'Zink berlebihan mengoksidakan air untuk membebaskan gelembung gas hidrogen tambahan'],
    ],
    [
      ['We calculate moles of Cu displaced from the volume and molarity of **CuSO₄** (`n = MV/1000`). That only works if **100% of the Cu²⁺ reacts**!', 'Kita mengira mol Cu daripada isi padu dan kemolaran **CuSO₄** (`n = MV/1000`). Itu hanya tepat jika **100% ion Cu²⁺ habis bertindak balas**!'],
      ['Why is a fast reaction (large surface area powder) better in calorimetry? Less time for heat to leak away!', 'Mengapakah tindak balas yang cepat (serbuk) lebih baik dalam kalorimetri? Kurang masa untuk haba hilang ke persekitaran!'],
    ],
    ['**Excess** zinc guarantees **all Cu²⁺ ions** in the solution are displaced (the blue colour turns completely colourless). **Powder** form provides a large surface area so the reaction finishes quickly, minimising heat loss before the highest temperature is reached.', 'Zink **berlebihan** memastikan **semua ion Cu²⁺** disesarkan dengan lengkap (warna biru menjadi tak berwarna). Bentuk **serbuk** melajukan tindak balas supaya kehilangan haba ke persekitaran dapat diminimumkan.']),

  q('b11_35', '3.2', 'advance', ['3.2 Calculating Heat of Displacement', '3.2 Menghitung Haba Penyesaran'],
    ['**Diagram 1** shows **2.0 g** of excess **magnesium powder** added to **100 cm³** of **0.2 mol dm⁻³ iron(II) sulphate** solution. The temperature rises from **29.0 °C to 38.5 °C**. What is the **heat of displacement** of iron by magnesium? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**Rajah 1** menunjukkan **2.0 g** serbuk **magnesium** berlebihan dimasukkan ke dalam **100 cm³ larutan ferum(II) sulfat 0.2 mol dm⁻³**. Suhu meningkat daripada **29.0 °C kepada 38.5 °C**. Berapakah **haba penyesaran** ferum oleh magnesium? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['−199.5 kJ mol⁻¹', '−203.5 kJ mol⁻¹', '+199.5 kJ mol⁻¹', '−48.0 kJ mol⁻¹'],
    [
      ['Trap check! For **m** in `Q = mcθ`, use **100 g** (the solution volume ONLY — ignore the **2.0 g** of solid Mg!).', 'Awas perangkap! Bagi **m** dalam `Q = mcθ`, gunakan **100 g** (isi padu larutan SAHAJA — abaikan **2.0 g** pepejal Mg!).'],
      ['Moles of Fe displaced = moles of FeSO₄ = **(0.2 × 100) ÷ 1000 = 0.02 mol**.', 'Mol Fe disesarkan = mol FeSO₄ = **(0.2 × 100) ÷ 1000 = 0.02 mol**.'],
    ],
    ['Q = 100 × 4.2 × (38.5 − 29.0) = 100 × 4.2 × 9.5 = **3990 J = 3.99 kJ**. Moles of Fe displaced = (0.2 × 100)/1000 = **0.02 mol** (Mg is in excess!). ΔH = −3.99 ÷ 0.02 = **−199.5 kJ mol⁻¹**. **−203.5** wrongly uses m = 102 g, and **−48.0** wrongly uses moles of excess Mg!', 'Q = 100 × 4.2 × 9.5 = **3990 J = 3.99 kJ**. Mol Fe disesarkan = (0.2 × 100)/1000 = **0.02 mol**. Maka ΔH = −3.99 ÷ 0.02 = **−199.5 kJ mol⁻¹**. **−203.5** tersilap menambah jisim Mg (102 g).'],
    {
      figure: {
        kind: 'calorimeter',
        liquid: '#D9EED8',
        solid: '#7E8285',
        liquidLabel: [L('100 cm³ of 0.2 mol dm⁻³', '100 cm³ FeSO₄'), L('FeSO₄(aq)', '0.2 mol dm⁻³')],
        solidLabel: L('Excess Mg + Fe', 'Mg berlebihan + Fe'),
      },
      math: [{ eq: 'Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s)' }, { expr: 'ΔH = −{mcθ}/{n}' }],
      work: [
        { expr: 'Q = 100 × 4.2 × (38.5 − 29.0) = 3990 J = 3.99 kJ' },
        { expr: 'n(Fe) = {0.2 × 100}/{1000} = 0.02 mol' },
        { expr: 'ΔH = −{3.99}/{0.02} = −199.5 kJ mol⁻¹' },
      ],
    }),

  q('b11_36', '3.2', 'advance', ['3.2 Electropositivity & Heat of Displacement', '3.2 Keelektropositifan & Haba Penyesaran'],
    ['**Table 1** shows the heats of displacement when three different metals displace copper from **CuSO₄** solution. Why does **magnesium** release the **most heat** per mole of copper displaced?', '**Jadual 1** menunjukkan haba penyesaran apabila tiga logam berbeza menyesarkan kuprum daripada larutan **CuSO₄**. Mengapakah **magnesium** membebaskan **paling banyak haba** bagi setiap mol kuprum yang disesarkan?'],
    [
      ['Magnesium is the most electropositive metal, furthest above copper in the electrochemical series', 'Magnesium ialah logam paling elektropositif dan berada paling jauh di atas kuprum dalam siri elektrokimia'],
      ['Magnesium has the largest relative atomic mass among the three metals', 'Magnesium mempunyai jisim atom relatif paling besar antara ketiga-tiga logam'],
      ['Magnesium forms a 1+ ion whereas zinc and iron form 2+ ions', 'Magnesium membentuk ion 1+ manakala zink dan ferum membentuk ion 2+'],
      ['Iron and zinc cannot displace copper completely even when added in excess', 'Ferum dan zink tidak dapat menyesarkan kuprum dengan lengkap walaupun berlebihan'],
    ],
    [
      ['Order of electropositivity: **Mg > Zn > Fe > Cu**.', 'Susunan keelektropositifan: **Mg > Zn > Fe > Cu**.'],
      ['The **further apart** the displacing metal and the displaced metal are in the electrochemical series, the greater the magnitude of **ΔH**!', 'Semakin **jauh jarak** antara dua logam dalam siri elektrokimia, semakin besar magnitud **ΔH**!'],
    ],
    ['**Magnesium** is **more electropositive** (donates electrons more readily) than zinc and iron, placing it **furthest from copper** in the electrochemical series; therefore it releases the most heat (**−352 kJ mol⁻¹**). Note Mg actually has the *smallest* Ar (24 vs 56 and 65)!', '**Magnesium** **lebih elektropositif** berbanding zink dan ferum serta berada **paling jauh daripada kuprum** dalam siri elektrokimia, maka ia membebaskan haba paling tinggi (**−352 kJ mol⁻¹**).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Reaction', 'Tindak balas'), 'ΔH / kJ mol⁻¹'],
        rows: [
          ['Mg(s) + CuSO₄(aq) → MgSO₄(aq) + Cu(s)', '−352'],
          ['Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)', '−210'],
          ['Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)', '−150'],
        ],
      },
    }),

  q('b11_37', '3.2', 'refresh', ['3.2 Definition of Heat of Neutralisation', '3.2 Takrif Haba Peneutralan'],
    ['The **heat of neutralisation** is defined as the heat released when…', '**Haba peneutralan** ditakrifkan sebagai haba yang dibebaskan apabila…'],
    [
      ['1 mole of water is formed from the reaction between an acid and an alkali', '1 mol air terbentuk daripada tindak balas antara asid dengan alkali'],
      ['1 mole of acid reacts completely with excess alkali regardless of basicity', '1 mol asid bertindak balas lengkap dengan alkali berlebihan tanpa mengira kebesan'],
      ['1 mole of salt precipitates out of an acid–alkali mixture', '1 mol garam termendak keluar daripada campuran asid–alkali'],
      ['100 cm³ of acid neutralises 100 cm³ of alkali at room conditions', '100 cm³ asid meneutralkan 100 cm³ alkali pada keadaan bilik'],
    ],
    [
      ['What is the net ionic equation for **every** acid–alkali neutralisation? `H⁺(aq) + OH⁻(aq) → H₂O(l)`.', 'Apakah persamaan ion bersih bagi **setiap** peneutralan asid–alkali? `H⁺(ak) + OH⁻(ak) → H₂O(ce)`.'],
      ['Notice the definition always counts **1 mole of water (H₂O)**, NOT 1 mole of acid!', 'Perhatikan takrifnya sentiasa merujuk kepada **1 mol air (H₂O)**, BUKAN 1 mol asid!'],
    ],
    ['**Heat of neutralisation** is the heat released when **1 mole of water (H₂O)** is formed from the neutralisation reaction between an acid and an alkali (`H⁺(aq) + OH⁻(aq) → H₂O(l)`). That is why diprotic H₂SO₄ + NaOH still has ΔH = **−57 kJ mol⁻¹** per mole of water!', '**Haba peneutralan** ialah haba yang dibebaskan apabila **1 mol air (H₂O)** terbentuk daripada tindak balas peneutralan antara asid dengan alkali (`H⁺(ak) + OH⁻(ak) → H₂O(ce)`).']),

  q('b11_38', '3.2', 'advance', ['3.2 Diprotic Acid Neutralisation Trap', '3.2 Perangkap Haba Peneutralan Asid Dwibes'],
    ['Complete neutralisation of **1 mol of sulphuric acid (H₂SO₄)** with **2 mol of NaOH** releases **114 kJ** of heat: `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`. What is the **heat of neutralisation** for this reaction?', 'Peneutralan lengkap **1 mol asid sulfurik (H₂SO₄)** dengan **2 mol NaOH** membebaskan **114 kJ** haba: `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`. Berapakah nilai **haba peneutralan** bagi tindak balas ini?'],
    ['−57 kJ mol⁻¹', '−114 kJ mol⁻¹', '−28.5 kJ mol⁻¹', '+57 kJ mol⁻¹'],
    [
      ['Look at the balanced equation: `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O` forms **2 moles of water**!', 'Lihat persamaan seimbang: `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O` menghasilkan **2 mol air**!'],
      ['Heat of neutralisation is defined **per 1 mole of water formed**: divide **−114 kJ** by **2 mol H₂O**!', 'Haba peneutralan ditakrifkan **bagi setiap 1 mol air yang terbentuk**: bahagikan **−114 kJ** dengan **2 mol H₂O**!'],
    ],
    ['Because 1 mol of diprotic H₂SO₄ produces **2 mol of H₂O** (`2H⁺ + 2OH⁻ → 2H₂O`), releasing 114 kJ in total, the heat released **per 1 mol of H₂O formed** is −114 ÷ 2 = **−57 kJ mol⁻¹** — the exact same heat of neutralisation as any strong acid + strong alkali!', 'Oleh sebab 1 mol H₂SO₄ dwibes menghasilkan **2 mol H₂O** dengan jumlah haba 114 kJ, haba yang dibebaskan **bagi setiap 1 mol H₂O terbentuk** ialah −114 ÷ 2 = **−57 kJ mol⁻¹** — sama seperti mana-mana asid kuat + alkali kuat!'],
    {
      math: [{ eq: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O' }, { expr: 'ΔH = −{114 kJ}/{2 mol H₂O}' }],
      work: [{ expr: 'ΔH = −57 kJ mol⁻¹' }],
    }),

  q('b11_39', '3.2', 'advance', ['3.2 Calculating Heat of Neutralisation', '3.2 Menghitung Haba Peneutralan'],
    ['**50 cm³** of **2.0 mol dm⁻³ HCl** at **28.0 °C** is mixed with **50 cm³** of **2.0 mol dm⁻³ NaOH** at **28.0 °C** in a polystyrene cup. The highest temperature reached is **41.5 °C**. Calculate the **heat of neutralisation**. [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', '**50 cm³ HCl 2.0 mol dm⁻³** pada **28.0 °C** dicampurkan dengan **50 cm³ NaOH 2.0 mol dm⁻³** pada **28.0 °C** di dalam cawan polistirena. Suhu tertinggi yang dicapai ialah **41.5 °C**. Hitung **haba peneutralan**. [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['−56.7 kJ mol⁻¹', '−28.4 kJ mol⁻¹', '−5.67 kJ mol⁻¹', '+56.7 kJ mol⁻¹'],
    [
      ['Total mass of mixture **m = 50 + 50 = 100 g**, and **θ = 41.5 − 28.0 = 13.5 °C**.', 'Jumlah jisim campuran **m = 50 + 50 = 100 g**, dan **θ = 41.5 − 28.0 = 13.5 °C**.'],
      ['Moles of H₂O formed **n = (2.0 × 50) ÷ 1000 = 0.10 mol**.', 'Mol H₂O yang terbentuk **n = (2.0 × 50) ÷ 1000 = 0.10 mol**.'],
    ],
    ['Q = 100 × 4.2 × 13.5 = **5670 J = 5.67 kJ**. Moles of H₂O formed = (2.0 × 50)/1000 = **0.10 mol**. Therefore ΔH = −5.67 ÷ 0.10 = **−56.7 kJ mol⁻¹** (very close to the theoretical −57 kJ mol⁻¹).', 'Q = 100 × 4.2 × 13.5 = **5670 J = 5.67 kJ**. Mol H₂O terbentuk = (2.0 × 50)/1000 = **0.10 mol**. Maka ΔH = −5.67 ÷ 0.10 = **−56.7 kJ mol⁻¹**.'],
    {
      math: [{ expr: 'Q = mcθ' }, { expr: 'ΔH = −{Q}/{n(H₂O)}' }],
      work: [
        { expr: 'Q = (50 + 50) × 4.2 × (41.5 − 28.0) = 5670 J = 5.67 kJ' },
        { expr: 'n(H₂O) = {2.0 × 50}/{1000} = 0.10 mol' },
        { expr: 'ΔH = −{5.67}/{0.10} = −56.7 kJ mol⁻¹' },
      ],
    }),

  q('b11_40', '3.2', 'advance', ['3.2 Comparing Four Acid–Alkali Pairs', '3.2 Membandingkan Empat Pasangan Asid–Alkali'],
    ['Which acid–alkali reaction produces the **smallest magnitude** of heat of neutralisation (least heat released per mole of water formed)?', 'Tindak balas asid–alkali yang manakah menghasilkan **magnitud haba peneutralan paling kecil** (paling sedikit haba terbebas bagi setiap mol air)?'],
    [
      ['Ethanoic acid + Aqueous ammonia', 'Asid etanoik + Ammonia akueus'],
      ['Hydrochloric acid + Sodium hydroxide', 'Asid hidroklorik + Natrium hidroksida'],
      ['Nitric acid + Potassium hydroxide', 'Asid nitrik + Kalium hidroksida'],
      ['Ethanoic acid + Potassium hydroxide', 'Asid etanoik + Kalium hidroksida'],
    ],
    [
      ['Strong + strong = **57 kJ mol⁻¹**. If **one** reactant is weak, some heat is absorbed to ionise it (~52–55 kJ mol⁻¹).', 'Kuat + kuat = **57 kJ mol⁻¹**. Jika **satu** bahan ialah lemah, sebahagian haba diserap untuk mengionkannya (~52–55 kJ mol⁻¹).'],
      ['What if **BOTH** the acid (**CH₃COOH**) and the alkali (**NH₃**) are weak?', 'Bagaimana pula jika **KEDUA-DUA** asid (**CH₃COOH**) dan alkali (**NH₃**) adalah lemah?'],
    ],
    ['**Ethanoic acid (weak acid) + aqueous ammonia (weak alkali)** releases the **least heat** (~**−50 kJ mol⁻¹**) because heat energy must be absorbed to completely ionise **both** the partially ionised CH₃COOH molecules and NH₃ molecules!', '**Asid etanoik (asid lemah) + ammonia akueus (alkali lemah)** membebaskan haba **paling sedikit** (~**−50 kJ mol⁻¹**) kerana tenaga haba perlu diserap untuk mengionkan **kedua-dua** molekul asid lemah dan alkali lemah dengan lengkap!']),

  q('b11_41', '3.2', 'refresh', ['3.2 Definition of Heat of Combustion', '3.2 Takrif Haba Pembakaran'],
    ['What is the definition of **heat of combustion**?', 'Apakah takrif bagi **haba pembakaran**?'],
    [
      ['Heat released when 1 mole of a substance is completely burnt in excess oxygen, O₂', 'Haba yang dibebaskan apabila 1 mol bahan dibakar dengan lengkap dalam oksigen berlebihan, O₂'],
      ['Heat released when 1 gram of a fuel is burnt in air', 'Haba yang dibebaskan apabila 1 gram bahan api dibakar di udara'],
      ['Heat absorbed when 1 mole of an alcohol evaporates from a spirit lamp', 'Haba yang diserap apabila 1 mol alkohol meruap daripada pelita'],
      ['Heat change when 1 mole of carbon dioxide is formed during incomplete combustion', 'Perubahan haba apabila 1 mol karbon dioksida terbentuk semasa pembakaran tak lengkap'],
    ],
    [
      ['Check the amount unit: **1 mole** = heat of combustion (kJ mol⁻¹), whereas **1 gram** = fuel value (kJ g⁻¹)!', 'Semak unit kuantiti: **1 mol** = haba pembakaran (kJ mol⁻¹), manakala **1 gram** = nilai bahan api (kJ g⁻¹)!'],
      ['Three essential exam phrases: **heat released**, **1 mole of substance**, and **completely burnt in excess oxygen**.', 'Tiga frasa wajib peperiksaan: **haba yang dibebaskan**, **1 mol bahan**, dan **dibakar dengan lengkap dalam oksigen berlebihan**.'],
    ],
    ['**Heat of combustion** is the **heat released** when **1 mole** of a substance is **completely burnt in excess oxygen, O₂** (unit: **kJ mol⁻¹**). "1 gram of fuel" defines **fuel value** (kJ g⁻¹).', '**Haba pembakaran** ialah **haba yang dibebaskan** apabila **1 mol** bahan **dibakar dengan lengkap dalam oksigen berlebihan, O₂** (unit: **kJ mol⁻¹**). "1 gram bahan api" ialah takrif **nilai bahan api** (kJ g⁻¹).']),

  q('b11_42', '3.2', 'refresh', ['3.2 Experimental Error in Heat of Combustion', '3.2 Ralat Eksperimen Haba Pembakaran'],
    ['Using the apparatus in **Diagram 1**, a student obtains **−980 kJ mol⁻¹** for the heat of combustion of ethanol instead of the theoretical value **−1376 kJ mol⁻¹**. Which factor does **not** explain why the experimental magnitude is lower?', 'Menggunakan susunan radas dalam **Rajah 1**, seorang murid memperoleh **−980 kJ mol⁻¹** bagi haba pembakaran etanol berbanding nilai teori **−1376 kJ mol⁻¹**. Faktor manakah **bukan** sebab mengapa magnitud eksperimen lebih rendah?'],
    [
      ['Ethanol has a lower molar mass than propan-1-ol', 'Etanol mempunyai jisim molar yang lebih rendah daripada propan-1-ol'],
      ['Part of the heat energy from the flame is lost to the surrounding air', 'Sebahagian tenaga haba daripada nyalaan hilang ke udara persekitaran'],
      ['Incomplete combustion of ethanol occurs, producing unburnt carbon soot', 'Pembakaran tak lengkap etanol berlaku lalu menghasilkan jelaga karbon'],
      ['Some heat energy is absorbed by the copper can and tripod/support', 'Sebahagian tenaga haba diserap oleh bekas kuprum itu sendiri'],
    ],
    [
      ['Both the theoretical (−1376) and experimental (−980) values are for **ethanol**, so comparing with propan-1-ol is irrelevant!', 'Kedua-dua nilai teori (−1376) dan eksperimen (−980) ialah bagi **etanol**, jadi perbandingan dengan propan-1-ol tiada kaitan!'],
      ['List the three real causes of heat shortfall: **heat loss to air**, **incomplete combustion**, and **heat absorbed by the copper can**.', 'Tiga punca sebenar kekurangan haba: **kehilangan haba ke persekitaran**, **pembakaran tak lengkap**, dan **haba diserap oleh bekas kuprum**.'],
    ],
    ['Experimental heat of combustion is always smaller in magnitude than the theoretical value for three textbook reasons: **(1) heat lost to surroundings**, **(2) incomplete combustion of alcohol** (soot on can bottom), and **(3) heat absorbed by the copper can**. Ethanol’s molar mass is already accounted for in the calculation.', 'Nilai eksperimen haba pembakaran sentiasa lebih rendah daripada nilai teori atas tiga sebab utama: **(1) haba hilang ke persekitaran**, **(2) pembakaran tak lengkap alkohol**, dan **(3) sebahagian haba diserap oleh bekas kuprum**.'],
    {
      figure: {
        kind: 'combust',
      },
    }),

  q('b11_43', '3.2', 'advance', ['3.2 Heat of Combustion Trend in Alcohols', '3.2 Aliran Haba Pembakaran Siri Alkohol'],
    ['**Table 1** shows the heats of combustion of the first four straight-chain alcohols. Why does the magnitude of **heat of combustion** increase regularly by about **650 kJ mol⁻¹** for each extra carbon atom?', '**Jadual 1** menunjukkan nilai haba pembakaran bagi empat alkohol rantai lurus yang pertama. Mengapakah magnitud **haba pembakaran** meningkat secara seragam sekitar **650 kJ mol⁻¹** bagi setiap pertambahan satu atom karbon?'],
    [
      ['Each molecule has more C and H atoms, forming more CO₂ and H₂O molecules and releasing more heat during bond formation', 'Setiap molekul mempunyai lebih banyak atom C dan H, membentuk lebih banyak molekul CO₂ dan H₂O lalu membebaskan lebih banyak haba semasa pembentukan ikatan'],
      ['Longer alcohols form fewer CO₂ molecules so less energy is wasted breaking bonds', 'Alkohol rantai panjang membentuk kurang molekul CO₂ supaya kurang tenaga diperlukan'],
      ['Boiling point decreases down the alcohol series so bigger alcohols burn colder', 'Takat didih menurun menuruni siri alkohol menyebabkan alkohol besar terbakar lebih sejuk'],
      ['Hydrogen bonds inside the spirit lamp double the oxygen supply per carbon atom', 'Ikatan hidrogen di dalam pelita menggandakan bekalan oksigen bagi setiap atom karbon'],
    ],
    [
      ['Compare the products of burning **1 mol CH₃OH** (**1 CO₂ + 2 H₂O**) vs **1 mol C₄H₉OH** (**4 CO₂ + 5 H₂O**).', 'Bandingkan hasil pembakaran **1 mol CH₃OH** (**1 CO₂ + 2 H₂O**) dengan **1 mol C₄H₉OH** (**4 CO₂ + 5 H₂O**).'],
      ['Forming more **C=O** and **O–H** bonds in more CO₂ and H₂O molecules **releases more heat energy**!', 'Pembentukan lebih banyak ikatan dalam molekul CO₂ dan H₂O **membebaskan lebih banyak tenaga haba**!'],
    ],
    ['Each successive alcohol adds one **–CH₂–** group (more **C and H atoms per molecule**), so complete combustion of 1 mole forms **more CO₂ and H₂O molecules**. Forming more covalent bonds in the products **releases more heat energy**.', 'Setiap ahli alkohol berikutnya mempunyai **lebih banyak atom C dan H per molekul**, maka pembakaran lengkap 1 mol alkohol menghasilkan **lebih banyak molekul CO₂ dan H₂O**. Pembentukan lebih banyak ikatan dalam hasil **membebaskan lebih banyak tenaga haba**.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Alcohol', 'Alkohol'), L('Formula', 'Formula'), 'ΔH / kJ mol⁻¹'],
        rows: [
          [L('Methanol', 'Metanol'), 'CH₃OH', '−726'],
          [L('Ethanol', 'Etanol'), 'C₂H₅OH', '−1376'],
          [L('Propan-1-ol', 'Propan-1-ol'), 'C₃H₇OH', '−2026'],
          [L('Butan-1-ol', 'Butan-1-ol'), 'C₄H₉OH', '−2676'],
        ],
      },
    }),

  q('b11_44', '3.2', 'advance', ['3.2 Mass of Alcohol Burnt from ΔH', '3.2 Jisim Alkohol Terbakar daripada ΔH'],
    ['The heat of combustion of **propan-1-ol, C₃H₇OH**, is **−2016 kJ mol⁻¹**. Assuming no heat loss, what **mass of propan-1-ol** must be burnt completely to raise the temperature of **250 cm³** of water by **32.0 °C**? [Molar mass of C₃H₇OH = 60 g mol⁻¹; c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]', 'Haba pembakaran bagi **propan-1-ol, C₃H₇OH**, ialah **−2016 kJ mol⁻¹**. Dengan anggapan tiada kehilangan haba, berapakah **jisim propan-1-ol** yang perlu dibakar lengkap untuk menaikkan suhu **250 cm³** air sebanyak **32.0 °C**? [Jisim molar C₃H₇OH = 60 g mol⁻¹; c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]'],
    ['1.0 g', '0.5 g', '2.0 g', '0.017 g'],
    [
      ['Step 1: Find heat absorbed by water **Q = 250 × 4.2 × 32.0 = 33 600 J = 33.6 kJ**.', 'Langkah 1: Cari haba diserap oleh air **Q = 250 × 4.2 × 32.0 = 33 600 J = 33.6 kJ**.'],
      ['Step 2: Moles **n = 33.6 ÷ 2016**, then **mass = n × 60 g mol⁻¹**.', 'Langkah 2: Bilangan mol **n = 33.6 ÷ 2016**, kemudian **jisim = n × 60 g mol⁻¹**.'],
    ],
    ['Q = 250 × 4.2 × 32.0 = **33 600 J = 33.6 kJ**. Moles of propan-1-ol needed: n = 33.6 ÷ 2016 = **1/60 mol** (≈ 0.0167 mol). Mass = (1/60) × 60 = **1.0 g**. **0.017** stops at moles and forgets to multiply by 60 g mol⁻¹!', 'Q = 250 × 4.2 × 32.0 = **33 600 J = 33.6 kJ**. Mol propan-1-ol: n = 33.6 ÷ 2016 = **1/60 mol**. Jisim = (1/60) × 60 = **1.0 g**. Nilai **0.017** ialah bilangan mol, bukan jisim!'],
    {
      math: [{ expr: 'Q = mcθ' }, { expr: 'n = {Q}/{|ΔH|}' }, { expr: 'mass = n × Molar mass' }],
      work: [
        { expr: 'Q = 250 × 4.2 × 32.0 = 33 600 J = 33.6 kJ' },
        { expr: 'n = {33.6}/{2016} = {1}/{60} mol' },
        { expr: 'mass = {1}/{60} × 60 = 1.0 g' },
      ],
    }),
])

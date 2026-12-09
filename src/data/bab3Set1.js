import { L } from './dsl.js'
import { q, ramTable } from './bab3q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 3 — OBJECTIVE SET 1 (whole chapter, SPM style)
   b3_1 – b3_14 · 3.1: 3 · 3.2: 4 · 3.3: 4 · 3.4: 3
   Calculations carry `math` (formula) and `work` (steps): the "Show answer" walkthrough plays them.
   ================================================================ */

const N_A = '6.02 × 10²³'

/** The mole map: number of moles in the middle, linked to particles, mass and gas volume. */
const MOLE_MAP = {
  kind: 'flowmap',
  w: 380,
  h: 178,
  nodes: [
    { id: 'n', x: 190, y: 52, w: 84, label: L('Moles (mol)', 'Mol (mol)'), hi: true },
    { id: 'p', x: 50, y: 52, w: 92, label: [L('Number of', 'Bilangan'), L('particles', 'zarah')] },
    { id: 'm', x: 330, y: 52, w: 92, label: [L('Mass', 'Jisim'), '(g)'] },
    { id: 'v', x: 190, y: 150, w: 124, label: [L('Volume of gas', 'Isi padu gas'), '(dm³)'] },
  ],
  edges: [
    { from: 'n', to: 'p', label: '× Nₐ' },
    { from: 'n', to: 'm', label: L('× molar mass', '× jisim molar') },
    { from: 'n', to: 'v', label: L('× molar volume', '× isi padu molar'), lx: 198, ly: 104, anchor: 'start' },
  ],
}
export { MOLE_MAP }

export const BAB3_SET1 = Object.fromEntries([
  /* ---------- 3.1 ---------- */
  q('b3_1', '3.1', 'refresh', ['3.1 Relative Atomic Mass', '3.1 Jisim Atom Relatif'],
    ['One atom of element **X** is **3 times** heavier than one oxygen atom. Using **Table 1**, what is the relative atomic mass of X?', 'Satu atom unsur **X** adalah **3 kali** lebih berat daripada satu atom oksigen. Menggunakan **Jadual 1**, berapakah jisim atom relatif X?'],
    ['48', '16', '36', '19'],
    [
      ['Find the relative atomic mass of oxygen in Table 1.', 'Cari jisim atom relatif oksigen dalam Jadual 1.'],
      ['"3 times heavier" means multiply by 3.', '"3 kali lebih berat" bermaksud darab dengan 3.'],
    ],
    ['Oxygen has a relative atomic mass of 16, so X = 3 × 16 = **48**.', 'Jisim atom relatif oksigen ialah 16, jadi X = 3 × 16 = **48**.'],
    {
      figure: ramTable('C', 'O'),
      math: [{ expr: L('RAM of X = 3 × RAM of O', 'JAR X = 3 × JAR O') }],
      work: [{ expr: L('RAM of X = 3 × 16', 'JAR X = 3 × 16') }, { expr: L('RAM of X = 48', 'JAR X = 48') }],
    }),

  q('b3_2', '3.1', 'advance', ['3.1 Relative Formula Mass', '3.1 Jisim Formula Relatif'],
    ['What is the relative formula mass of hydrated copper(II) sulphate, **CuSO₄·5H₂O**? Use **Table 1**.', 'Berapakah jisim formula relatif kuprum(II) sulfat terhidrat, **CuSO₄·5H₂O**? Gunakan **Jadual 1**.'],
    ['250', '160', '178', '186'],
    [
      ['Add CuSO₄ first, then 5 lots of H₂O.', 'Tambah CuSO₄ dahulu, kemudian 5 kali H₂O.'],
      ['H₂O = 2(1) + 16 = 18.', 'H₂O = 2(1) + 16 = 18.'],
      ['CuSO₄ = 64 + 32 + 4(16) = 160.', 'CuSO₄ = 64 + 32 + 4(16) = 160.'],
    ],
    ['CuSO₄ = 64 + 32 + 4(16) = 160, and 5H₂O = 5 × 18 = 90. Total = **250**.', 'CuSO₄ = 64 + 32 + 4(16) = 160, dan 5H₂O = 5 × 18 = 90. Jumlah = **250**.'],
    {
      figure: ramTable('H', 'O', 'S', 'Cu'),
      work: [
        { label: L('Copper(II) sulphate', 'Kuprum(II) sulfat'), expr: 'CuSO₄ = 64 + 32 + 4(16) = 160' },
        { label: L('Water of crystallisation', 'Air penghabluran'), expr: '5H₂O = 5 × [2(1) + 16] = 90' },
        { expr: L('RFM = 160 + 90 = 250', 'JFR = 160 + 90 = 250') },
      ],
    }),

  q('b3_3', '3.1', 'advance', ['3.1 Finding an Unknown RAM', '3.1 Mencari JAR yang Tidak Diketahui'],
    ['The relative formula mass of compound **X₂O** is **62**. Using **Table 1**, what is the relative atomic mass of X?', 'Jisim formula relatif sebatian **X₂O** ialah **62**. Menggunakan **Jadual 1**, berapakah jisim atom relatif X?'],
    ['23', '46', '31', '39'],
    [
      ['Write it as a sum: 2X + 16 = 62.', 'Tulis sebagai jumlah: 2X + 16 = 62.'],
      ['Subtract 16, then divide by 2.', 'Tolak 16, kemudian bahagi 2.'],
    ],
    ['2X + 16 = 62, so 2X = 46 and X = **23** (sodium).', '2X + 16 = 62, jadi 2X = 46 dan X = **23** (natrium).'],
    {
      figure: ramTable('O'),
      work: [{ expr: '2X + 16 = 62' }, { expr: '2X = 46' }, { expr: 'X = {46}/{2} = 23' }],
    }),

  /* ---------- 3.2 ---------- */
  q('b3_4', '3.2', 'advance', ['3.2 Number of Atoms', '3.2 Bilangan Atom'],
    ['**Diagram 1** shows the mole map. How many **atoms** are there in **0.5 mol** of carbon dioxide, CO₂? [Nₐ = 6.02 × 10²³ mol⁻¹]', '**Rajah 1** menunjukkan peta mol. Berapakah bilangan **atom** dalam **0.5 mol** karbon dioksida, CO₂? [Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['9.03 × 10²³', '3.01 × 10²³', '6.02 × 10²³', '1.81 × 10²⁴'],
    [
      ['First find the number of CO₂ **molecules**.', 'Cari dahulu bilangan **molekul** CO₂.'],
      ['Each CO₂ molecule has 3 atoms (1 C + 2 O).', 'Setiap molekul CO₂ ada 3 atom (1 C + 2 O).'],
    ],
    ['Molecules = 0.5 × 6.02 × 10²³ = 3.01 × 10²³. Each has 3 atoms, so atoms = 3 × 3.01 × 10²³ = **9.03 × 10²³**.', 'Molekul = 0.5 × 6.02 × 10²³ = 3.01 × 10²³. Setiap satu ada 3 atom, jadi atom = 3 × 3.01 × 10²³ = **9.03 × 10²³**.'],
    {
      figure: MOLE_MAP,
      math: [{ expr: 'N = n × Nₐ' }],
      work: [
        { label: L('Molecules', 'Molekul'), expr: `0.5 × ${N_A} = 3.01 × 10²³` },
        { label: L('3 atoms in each CO₂', '3 atom dalam setiap CO₂'), expr: '3 × 3.01 × 10²³ = 9.03 × 10²³' },
      ],
    }),

  q('b3_5', '3.2', 'refresh', ['3.2 Mass to Moles', '3.2 Jisim kepada Mol'],
    ['How many moles are there in **8.8 g** of carbon dioxide, CO₂? Use **Table 1**.', 'Berapakah bilangan mol dalam **8.8 g** karbon dioksida, CO₂? Gunakan **Jadual 1**.'],
    ['0.2 mol', '0.3 mol', '2.0 mol', '5.0 mol'],
    [
      ['Molar mass of CO₂ = 12 + 2(16).', 'Jisim molar CO₂ = 12 + 2(16).'],
      ['Moles = mass ÷ molar mass.', 'Mol = jisim ÷ jisim molar.'],
    ],
    ['Molar mass of CO₂ = 44 g mol⁻¹. n = 8.8 ÷ 44 = **0.2 mol**.', 'Jisim molar CO₂ = 44 g mol⁻¹. n = 8.8 ÷ 44 = **0.2 mol**.'],
    {
      figure: ramTable('C', 'O'),
      math: [{ expr: L('n = {mass}/{molar mass}', 'n = {jisim}/{jisim molar}') }],
      work: [{ label: L('Molar mass of CO₂', 'Jisim molar CO₂'), expr: '12 + 2(16) = 44 g mol⁻¹' }, { expr: 'n = {8.8}/{44} = 0.2 mol' }],
    }),

  q('b3_6', '3.2', 'advance', ['3.2 Gas Volume to Mass', '3.2 Isi Padu Gas kepada Jisim'],
    ['A gas jar holds **480 cm³** of oxygen gas, O₂, at room conditions. Using **Table 1**, what is the mass of the oxygen?', 'Sebuah balang gas mengandungi **480 cm³** gas oksigen, O₂, pada keadaan bilik. Menggunakan **Jadual 1**, berapakah jisim oksigen itu?'],
    ['0.64 g', '0.32 g', '0.02 g', '15.36 g'],
    [
      ['Change cm³ to dm³ first: ÷ 1000.', 'Tukar cm³ kepada dm³ dahulu: ÷ 1000.'],
      ['Moles = volume ÷ 24 dm³ mol⁻¹.', 'Mol = isi padu ÷ 24 dm³ mol⁻¹.'],
      ['Mass = moles × 32 (O₂ = 2 × 16).', 'Jisim = mol × 32 (O₂ = 2 × 16).'],
    ],
    ['480 cm³ = 0.48 dm³, so n = 0.48 ÷ 24 = 0.02 mol. Mass = 0.02 × 32 = **0.64 g**.', '480 cm³ = 0.48 dm³, jadi n = 0.48 ÷ 24 = 0.02 mol. Jisim = 0.02 × 32 = **0.64 g**.'],
    {
      figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Data', 'Data'), L('Value', 'Nilai')], rows: [
        [L('Relative atomic mass of O', 'Jisim atom relatif O'), '16'],
        [L('Molar volume at room conditions', 'Isi padu molar pada keadaan bilik'), '24 dm³ mol⁻¹'],
      ] },
      math: [{ expr: L('n = {volume of gas}/{molar volume}', 'n = {isi padu gas}/{isi padu molar}') }, { expr: L('mass = n × molar mass', 'jisim = n × jisim molar') }],
      work: [{ label: L('480 cm³ = 0.48 dm³', '480 cm³ = 0.48 dm³'), expr: 'n = {0.48}/{24} = 0.02 mol' }, { expr: L('mass = 0.02 × 32 = 0.64 g', 'jisim = 0.02 × 32 = 0.64 g') }],
    }),

  q('b3_7', '3.2', 'advance', ['3.2 Most Molecules', '3.2 Paling Banyak Molekul'],
    ['**Table 1** shows four samples. Which sample contains the **largest number of molecules**? [RAM: H = 1, C = 12, O = 16]', '**Jadual 1** menunjukkan empat sampel. Sampel manakah mengandungi **bilangan molekul paling banyak**? [JAR: H = 1, C = 12, O = 16]'],
    [['64 g of oxygen, O₂', '64 g oksigen, O₂'], ['2 g of hydrogen, H₂', '2 g hidrogen, H₂'], ['22 g of carbon dioxide, CO₂', '22 g karbon dioksida, CO₂'], ['9 g of water, H₂O', '9 g air, H₂O']],
    [
      ['More moles means more molecules.', 'Lebih banyak mol bermaksud lebih banyak molekul.'],
      ['Work out mass ÷ molar mass for each one.', 'Hitung jisim ÷ jisim molar bagi setiap satu.'],
    ],
    ['O₂: 64 ÷ 32 = **2 mol**; H₂: 2 ÷ 2 = 1 mol; CO₂: 22 ÷ 44 = 0.5 mol; H₂O: 9 ÷ 18 = 0.5 mol. The oxygen has the most moles, so the most molecules.', 'O₂: 64 ÷ 32 = **2 mol**; H₂: 2 ÷ 2 = 1 mol; CO₂: 22 ÷ 44 = 0.5 mol; H₂O: 9 ÷ 18 = 0.5 mol. Oksigen mempunyai mol paling banyak, jadi molekul paling banyak.'],
    {
      figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Substance', 'Bahan'), L('Mass (g)', 'Jisim (g)')], rows: [['O₂', '64'], ['H₂', '2'], ['CO₂', '22'], ['H₂O', '9']] },
      work: [
        { expr: 'O₂: {64}/{32} = 2 mol' },
        { expr: 'H₂: {2}/{2} = 1 mol' },
        { expr: 'CO₂: {22}/{44} = 0.5 mol' },
        { expr: 'H₂O: {9}/{18} = 0.5 mol' },
      ],
    }),

  /* ---------- 3.3 ---------- */
  q('b3_8', '3.3', 'advance', ['3.3 Empirical Formula of Magnesium Oxide', '3.3 Formula Empirik Magnesium Oksida'],
    ['**Diagram 1** shows the apparatus used to find the empirical formula of magnesium oxide. The results are: crucible + lid = **25.20 g**; crucible + lid + magnesium = **25.44 g**; crucible + lid + magnesium oxide = **25.60 g**. What is the empirical formula? [RAM: O = 16, Mg = 24]', '**Rajah 1** menunjukkan radas untuk menentukan formula empirik magnesium oksida. Keputusannya: mangkuk pijar + penutup = **25.20 g**; mangkuk pijar + penutup + magnesium = **25.44 g**; mangkuk pijar + penutup + magnesium oksida = **25.60 g**. Apakah formula empiriknya? [JAR: O = 16, Mg = 24]'],
    ['MgO', 'Mg₂O', 'MgO₂', 'Mg₃O₂'],
    [
      ['Mass of Mg = 25.44 − 25.20; mass of O = 25.60 − 25.44.', 'Jisim Mg = 25.44 − 25.20; jisim O = 25.60 − 25.44.'],
      ['Divide each mass by its RAM, then find the simplest ratio.', 'Bahagikan setiap jisim dengan JAR, kemudian cari nisbah teringkas.'],
    ],
    ['Mg = 0.24 g → 0.24 ÷ 24 = 0.01 mol; O = 0.16 g → 0.16 ÷ 16 = 0.01 mol. The ratio is 1 : 1, so the formula is **MgO**.', 'Mg = 0.24 g → 0.24 ÷ 24 = 0.01 mol; O = 0.16 g → 0.16 ÷ 16 = 0.01 mol. Nisbahnya 1 : 1, jadi formulanya **MgO**.'],
    {
      figure: { kind: 'empirical', setup: 'mgo' },
      work: [
        { label: L('Masses', 'Jisim'), expr: 'Mg = 0.24 g,  O = 0.16 g' },
        { label: L('Moles', 'Mol'), expr: 'Mg = {0.24}/{24} = 0.01,  O = {0.16}/{16} = 0.01' },
        { label: L('Simplest ratio', 'Nisbah teringkas'), expr: 'Mg : O = 1 : 1  →  MgO' },
      ],
    }),

  q('b3_9', '3.3', 'refresh', ['3.3 Copper(II) Oxide Experiment', '3.3 Eksperimen Kuprum(II) Oksida'],
    ['**Diagram 1** shows the apparatus used to find the empirical formula of copper(II) oxide. Why must hydrogen gas flow through the tube for a while **before** it is heated?', '**Rajah 1** menunjukkan radas untuk menentukan formula empirik kuprum(II) oksida. Mengapakah gas hidrogen mesti dialirkan melalui tiub seketika **sebelum** dipanaskan?'],
    [
      ['To remove all the air, because a mixture of hydrogen and air explodes when lit', 'Untuk menyingkirkan semua udara, kerana campuran hidrogen dan udara meletup apabila dinyalakan'],
      ['To cool down the copper(II) oxide', 'Untuk menyejukkan kuprum(II) oksida'],
      ['To make the copper(II) oxide react faster', 'Untuk mempercepat tindak balas kuprum(II) oksida'],
      ['To dry the copper(II) oxide', 'Untuk mengeringkan kuprum(II) oksida'],
    ],
    [
      ['Think about safety: what happens if hydrogen mixes with oxygen and meets a flame?', 'Fikir tentang keselamatan: apa berlaku jika hidrogen bercampur oksigen dan bertemu nyalaan?'],
      ['Test the gas at the small hole until it burns quietly.', 'Uji gas di lubang kecil sehingga ia terbakar tanpa bunyi "pop".'],
    ],
    ['Hydrogen is passed through first to **push out all the air**. A mixture of hydrogen and oxygen **explodes** when heated.', 'Hidrogen dialirkan dahulu untuk **menyingkirkan semua udara**. Campuran hidrogen dan oksigen **meletup** apabila dipanaskan.'],
    { figure: { kind: 'empirical', setup: 'cuo' } }),

  q('b3_10', '3.3', 'advance', ['3.3 Molecular Formula', '3.3 Formula Molekul'],
    ['Compound Y has the empirical formula **CH₂** and a relative molecular mass of **56**. Using **Table 1**, what is its molecular formula?', 'Sebatian Y mempunyai formula empirik **CH₂** dan jisim molekul relatif **56**. Menggunakan **Jadual 1**, apakah formula molekulnya?'],
    ['C₄H₈', 'CH₂', 'C₂H₄', 'C₅H₁₀'],
    [
      ['Mass of one CH₂ unit = 12 + 2(1) = 14.', 'Jisim satu unit CH₂ = 12 + 2(1) = 14.'],
      ['How many CH₂ units make 56?', 'Berapa unit CH₂ membentuk 56?'],
    ],
    ['(CH₂)ₙ = 56, so 14n = 56 and n = 4. The molecular formula is **C₄H₈**.', '(CH₂)ₙ = 56, jadi 14n = 56 dan n = 4. Formula molekulnya **C₄H₈**.'],
    {
      figure: ramTable('H', 'C'),
      math: [{ expr: L('(empirical formula)ₙ = RMM', '(formula empirik)ₙ = JMR') }],
      work: [{ expr: '(CH₂)ₙ = 56' }, { expr: '[12 + 2(1)]n = 56' }, { expr: '14n = 56  →  n = 4' }, { expr: 'C₄H₈' }],
    }),

  q('b3_11', '3.3', 'refresh', ['3.3 Ionic Formula', '3.3 Formula Ion'],
    ['**Table 1** shows two ions. What is the formula of the compound they form?', '**Jadual 1** menunjukkan dua ion. Apakah formula sebatian yang terbentuk?'],
    ['Al₂(SO₄)₃', 'Al₃(SO₄)₂', 'AlSO₄', 'Al(SO₄)₃'],
    [
      ['The total positive charge must equal the total negative charge.', 'Jumlah cas positif mesti sama dengan jumlah cas negatif.'],
      ['Cross over the charges: 3 and 2.', 'Silangkan cas: 3 dan 2.'],
    ],
    ['2 Al³⁺ give +6 and 3 SO₄²⁻ give −6, so the formula is **Al₂(SO₄)₃**.', '2 Al³⁺ memberi +6 dan 3 SO₄²⁻ memberi −6, jadi formulanya **Al₂(SO₄)₃**.'],
    {
      figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Ion', 'Ion'), L('Formula', 'Formula')], rows: [[L('Aluminium ion', 'Ion aluminium'), 'Al³⁺'], [L('Sulphate ion', 'Ion sulfat'), 'SO₄²⁻']] },
      work: [{ label: L('Charges', 'Cas'), expr: 'Al³⁺   SO₄²⁻' }, { label: L('Balance: 2 × (+3) = 3 × (−2)', 'Imbang: 2 × (+3) = 3 × (−2)'), expr: '(+6) + (−6) = 0' }, { expr: 'Al₂(SO₄)₃' }],
    }),

  /* ---------- 3.4 ---------- */
  q('b3_12', '3.4', 'refresh', ['3.4 Balancing an Equation', '3.4 Mengimbangkan Persamaan'],
    ['Propane burns in oxygen: `C₃H₈ + xO₂ → 3CO₂ + 4H₂O`. What is the value of **x**?', 'Propana terbakar dalam oksigen: `C₃H₈ + xO₂ → 3CO₂ + 4H₂O`. Berapakah nilai **x**?'],
    ['5', '3', '4', '7'],
    [
      ['Count the oxygen atoms on the right-hand side.', 'Kira atom oksigen di sebelah kanan.'],
      ['3CO₂ has 6 O and 4H₂O has 4 O.', '3CO₂ ada 6 O dan 4H₂O ada 4 O.'],
    ],
    ['The right side has 6 + 4 = 10 oxygen atoms, so 2x = 10 and **x = 5**: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`.', 'Sebelah kanan ada 6 + 4 = 10 atom oksigen, jadi 2x = 10 dan **x = 5**: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`.'],
    {
      work: [
        { label: L('O atoms on the right', 'Atom O di sebelah kanan'), expr: '3(2) + 4(1) = 10' },
        { label: L('O atoms on the left', 'Atom O di sebelah kiri'), expr: '2x = 10  →  x = 5' },
        { eq: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O' },
      ],
    }),

  q('b3_13', '3.4', 'advance', ['3.4 Mass of Product', '3.4 Jisim Hasil'],
    ['**4.8 g** of magnesium burns completely in oxygen: `2Mg + O₂ → 2MgO`. Using **Table 1**, what mass of magnesium oxide forms?', '**4.8 g** magnesium terbakar lengkap dalam oksigen: `2Mg + O₂ → 2MgO`. Menggunakan **Jadual 1**, berapakah jisim magnesium oksida yang terbentuk?'],
    ['8.0 g', '4.0 g', '16.0 g', '12.8 g'],
    [
      ['Moles of Mg = 4.8 ÷ 24.', 'Mol Mg = 4.8 ÷ 24.'],
      ['From the equation, 2 mol Mg → 2 mol MgO (1 : 1).', 'Daripada persamaan, 2 mol Mg → 2 mol MgO (1 : 1).'],
      ['Molar mass of MgO = 24 + 16 = 40.', 'Jisim molar MgO = 24 + 16 = 40.'],
    ],
    ['n(Mg) = 4.8 ÷ 24 = 0.2 mol, so n(MgO) = 0.2 mol. Mass = 0.2 × 40 = **8.0 g**.', 'n(Mg) = 4.8 ÷ 24 = 0.2 mol, jadi n(MgO) = 0.2 mol. Jisim = 0.2 × 40 = **8.0 g**.'],
    {
      figure: ramTable('O', 'Mg'),
      math: [{ eq: '2Mg + O₂ → 2MgO' }],
      work: [
        { expr: 'n(Mg) = {4.8}/{24} = 0.2 mol' },
        { label: L('Ratio Mg : MgO = 2 : 2', 'Nisbah Mg : MgO = 2 : 2'), expr: 'n(MgO) = 0.2 mol' },
        { expr: L('mass = 0.2 × 40 = 8.0 g', 'jisim = 0.2 × 40 = 8.0 g') },
      ],
    }),

  q('b3_14', '3.4', 'advance', ['3.4 Volume of Gas Produced', '3.4 Isi Padu Gas Terhasil'],
    ['**5.0 g** of calcium carbonate reacts with excess hydrochloric acid: `CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. Using **Table 1**, what volume of carbon dioxide forms at room conditions?', '**5.0 g** kalsium karbonat bertindak balas dengan asid hidroklorik berlebihan: `CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂`. Menggunakan **Jadual 1**, berapakah isi padu karbon dioksida yang terbentuk pada keadaan bilik?'],
    ['1.2 dm³', '2.4 dm³', '0.05 dm³', '12.0 dm³'],
    [
      ['Molar mass of CaCO₃ = 40 + 12 + 3(16) = 100.', 'Jisim molar CaCO₃ = 40 + 12 + 3(16) = 100.'],
      ['1 mol CaCO₃ gives 1 mol CO₂.', '1 mol CaCO₃ menghasilkan 1 mol CO₂.'],
      ['Volume = moles × 24 dm³ mol⁻¹.', 'Isi padu = mol × 24 dm³ mol⁻¹.'],
    ],
    ['n(CaCO₃) = 5.0 ÷ 100 = 0.05 mol, so n(CO₂) = 0.05 mol. Volume = 0.05 × 24 = **1.2 dm³**.', 'n(CaCO₃) = 5.0 ÷ 100 = 0.05 mol, jadi n(CO₂) = 0.05 mol. Isi padu = 0.05 × 24 = **1.2 dm³**.'],
    {
      figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Data', 'Data'), L('Value', 'Nilai')], rows: [
        [L('Relative atomic mass', 'Jisim atom relatif'), 'C = 12, O = 16, Ca = 40'],
        [L('Molar volume at room conditions', 'Isi padu molar pada keadaan bilik'), '24 dm³ mol⁻¹'],
      ] },
      math: [{ eq: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂' }],
      work: [
        { expr: 'n(CaCO₃) = {5.0}/{100} = 0.05 mol' },
        { label: L('Ratio CaCO₃ : CO₂ = 1 : 1', 'Nisbah CaCO₃ : CO₂ = 1 : 1'), expr: 'n(CO₂) = 0.05 mol' },
        { expr: 'V = 0.05 × 24 = 1.2 dm³' },
      ],
    }),
])

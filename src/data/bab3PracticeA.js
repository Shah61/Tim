import { L } from './dsl.js'
import { q, ramTable } from './bab3q.js'
import { MOLE_MAP } from './bab3Set1.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 3 — SUBTOPIC PRACTICE, PART A (3.1 – 3.2)
   15 practice-only questions per subtopic. Never put these in an objective set.
   3.1: b3_15 – b3_29 · 3.2: b3_30 – b3_44
   ================================================================ */

const rmm = (en, ms) => L(`RMM = ${en}`, `JMR = ${ms ?? en}`)
const rfm = (en, ms) => L(`RFM = ${en}`, `JFR = ${ms ?? en}`)
const nMass = L('n = {mass}/{molar mass}', 'n = {jisim}/{jisim molar}')
const nGas = L('n = {volume of gas}/{molar volume}', 'n = {isi padu gas}/{isi padu molar}')
const NA = '6.02 × 10²³'

export const BAB3_PRACTICE_A = Object.fromEntries([
  /* ======================= 3.1 Relative Atomic Mass and Relative Molecular Mass ======================= */
  q('b3_15', '3.1', 'refresh', ['3.1 Meaning of RAM', '3.1 Maksud JAR'],
    ['The **relative atomic mass** of an element is the average mass of one atom of the element compared with…', '**Jisim atom relatif** sesuatu unsur ialah jisim purata satu atom unsur itu berbanding dengan…'],
    [
      ['1/12 of the mass of one carbon-12 atom', '1/12 jisim satu atom karbon-12'],
      ['the mass of one hydrogen atom', 'jisim satu atom hidrogen'],
      ['the mass of one oxygen atom', 'jisim satu atom oksigen'],
      ['12 times the mass of one carbon-12 atom', '12 kali jisim satu atom karbon-12'],
    ],
    [
      ['The modern standard is carbon-12.', 'Piawai moden ialah karbon-12.'],
      ['One carbon-12 atom is given a mass of exactly 12 units.', 'Satu atom karbon-12 diberi jisim tepat 12 unit.'],
    ],
    ['RAM = average mass of one atom ÷ (**1/12 × mass of one carbon-12 atom**). It is a ratio, so it has no unit.', 'JAR = jisim purata satu atom ÷ (**1/12 × jisim satu atom karbon-12**). Ia nisbah, jadi tiada unit.']),

  q('b3_16', '3.1', 'refresh', ['3.1 Why Carbon-12?', '3.1 Mengapa Karbon-12?'],
    ['Why is **carbon-12** used as the standard for relative atomic mass?', 'Mengapakah **karbon-12** digunakan sebagai piawai bagi jisim atom relatif?'],
    [
      ['It is a solid at room temperature and easy to handle', 'Ia pepejal pada suhu bilik dan mudah dikendalikan'],
      ['It is the lightest element', 'Ia unsur paling ringan'],
      ['It is a gas that mixes easily', 'Ia gas yang mudah bercampur'],
      ['It has no isotopes', 'Ia tiada isotop'],
    ],
    [
      ['Hydrogen (a gas) was used before, but was hard to handle.', 'Hidrogen (gas) pernah digunakan, tetapi sukar dikendalikan.'],
      ['Carbon also combines with many elements.', 'Karbon juga bergabung dengan banyak unsur.'],
    ],
    ['Carbon-12 is a **solid** that is **easy to handle**, and it is used as the reference in the mass spectrometer. Carbon does have other isotopes (C-13, C-14).', 'Karbon-12 ialah **pepejal** yang **mudah dikendalikan**, dan digunakan sebagai rujukan dalam spektrometer jisim. Karbon ada isotop lain (C-13, C-14).']),

  q('b3_17', '3.1', 'refresh', ['3.1 RMM of Water', '3.1 JMR Air'],
    ['Using **Table 1**, what is the relative molecular mass of water, H₂O?', 'Menggunakan **Jadual 1**, berapakah jisim molekul relatif air, H₂O?'],
    ['18', '17', '10', '34'],
    [
      ['Add the RAM of every atom in the formula.', 'Tambah JAR setiap atom dalam formula.'],
      ['H₂O has 2 H atoms and 1 O atom.', 'H₂O ada 2 atom H dan 1 atom O.'],
    ],
    ['RMM of H₂O = 2(1) + 16 = **18**.', 'JMR H₂O = 2(1) + 16 = **18**.'],
    { figure: ramTable('H', 'O'), work: [{ expr: rmm('2(1) + 16') }, { expr: rmm('18') }] }),

  q('b3_18', '3.1', 'refresh', ['3.1 RMM of Ammonia', '3.1 JMR Ammonia'],
    ['What is the relative molecular mass of ammonia, NH₃? [RAM: H = 1, N = 14]', 'Berapakah jisim molekul relatif ammonia, NH₃? [JAR: H = 1, N = 14]'],
    ['17', '15', '42', '18'],
    [
      ['NH₃ = 1 N + 3 H.', 'NH₃ = 1 N + 3 H.'],
      ['14 + 3(1) = ?', '14 + 3(1) = ?'],
    ],
    ['RMM of NH₃ = 14 + 3(1) = **17**.', 'JMR NH₃ = 14 + 3(1) = **17**.'],
    { work: [{ expr: rmm('14 + 3(1)') }, { expr: rmm('17') }] }),

  q('b3_19', '3.1', 'refresh', ['3.1 RFM of Sodium Chloride', '3.1 JFR Natrium Klorida'],
    ['What is the relative formula mass of sodium chloride, NaCl? [RAM: Na = 23, Cl = 35.5]', 'Berapakah jisim formula relatif natrium klorida, NaCl? [JAR: Na = 23, Cl = 35.5]'],
    ['58.5', '58', '81.5', '94'],
    [
      ['NaCl is ionic, so we call it relative **formula** mass.', 'NaCl ialah sebatian ion, jadi dipanggil jisim **formula** relatif.'],
      ['Just add 23 and 35.5.', 'Tambah sahaja 23 dan 35.5.'],
    ],
    ['RFM of NaCl = 23 + 35.5 = **58.5**.', 'JFR NaCl = 23 + 35.5 = **58.5**.'],
    { work: [{ expr: rfm('23 + 35.5') }, { expr: rfm('58.5') }] }),

  q('b3_20', '3.1', 'advance', ['3.1 RFM with Brackets', '3.1 JFR dengan Kurungan'],
    ['Using **Table 1**, what is the relative formula mass of aluminium sulphate, **Al₂(SO₄)₃**?', 'Menggunakan **Jadual 1**, berapakah jisim formula relatif aluminium sulfat, **Al₂(SO₄)₃**?'],
    ['342', '150', '315', '246'],
    [
      ['Work out SO₄ first: 32 + 4(16) = 96.', 'Hitung SO₄ dahulu: 32 + 4(16) = 96.'],
      ['The 3 outside the bracket multiplies all of SO₄.', 'Angka 3 di luar kurungan mendarab seluruh SO₄.'],
    ],
    ['2(27) + 3[32 + 4(16)] = 54 + 3(96) = 54 + 288 = **342**.', '2(27) + 3[32 + 4(16)] = 54 + 3(96) = 54 + 288 = **342**.'],
    {
      figure: ramTable('O', 'Al', 'S'),
      work: [{ label: L('One SO₄ group', 'Satu kumpulan SO₄'), expr: '32 + 4(16) = 96' }, { expr: rfm('2(27) + 3(96)') }, { expr: rfm('54 + 288 = 342') }],
    }),

  q('b3_21', '3.1', 'advance', ['3.1 RFM of Ammonium Sulphate', '3.1 JFR Ammonium Sulfat'],
    ['What is the relative formula mass of ammonium sulphate, **(NH₄)₂SO₄**? [RAM: H = 1, N = 14, O = 16, S = 32]', 'Berapakah jisim formula relatif ammonium sulfat, **(NH₄)₂SO₄**? [JAR: H = 1, N = 14, O = 16, S = 32]'],
    ['132', '114', '118', '150'],
    [
      ['NH₄ = 14 + 4(1) = 18, and there are 2 of them.', 'NH₄ = 14 + 4(1) = 18, dan ada 2.'],
      ['SO₄ = 32 + 4(16) = 96.', 'SO₄ = 32 + 4(16) = 96.'],
    ],
    ['2(18) + 96 = 36 + 96 = **132**.', '2(18) + 96 = 36 + 96 = **132**.'],
    { work: [{ expr: '2[14 + 4(1)] = 36' }, { expr: '32 + 4(16) = 96' }, { expr: rfm('36 + 96 = 132') }] }),

  q('b3_22', '3.1', 'refresh', ['3.1 RMM of Glucose', '3.1 JMR Glukosa'],
    ['What is the relative molecular mass of glucose, **C₆H₁₂O₆**? [RAM: H = 1, C = 12, O = 16]', 'Berapakah jisim molekul relatif glukosa, **C₆H₁₂O₆**? [JAR: H = 1, C = 12, O = 16]'],
    ['180', '29', '168', '196'],
    [
      ['6 C + 12 H + 6 O.', '6 C + 12 H + 6 O.'],
      ['6(12) + 12(1) + 6(16)', '6(12) + 12(1) + 6(16)'],
    ],
    ['6(12) + 12(1) + 6(16) = 72 + 12 + 96 = **180**.', '6(12) + 12(1) + 6(16) = 72 + 12 + 96 = **180**.'],
    { work: [{ expr: rmm('6(12) + 12(1) + 6(16)') }, { expr: rmm('72 + 12 + 96 = 180') }] }),

  q('b3_23', '3.1', 'refresh', ['3.1 RMM or RFM?', '3.1 JMR atau JFR?'],
    ['Why do we use **relative formula mass** instead of relative molecular mass for sodium chloride?', 'Mengapakah kita menggunakan **jisim formula relatif** dan bukan jisim molekul relatif bagi natrium klorida?'],
    [
      ['Sodium chloride is made of ions, not molecules', 'Natrium klorida terdiri daripada ion, bukan molekul'],
      ['Sodium chloride is a mixture', 'Natrium klorida ialah campuran'],
      ['Sodium chloride has no mass', 'Natrium klorida tiada jisim'],
      ['Sodium chloride is a liquid', 'Natrium klorida ialah cecair'],
    ],
    [
      ['Is NaCl a covalent or an ionic compound?', 'Adakah NaCl sebatian kovalen atau ion?'],
      ['"Molecular" mass is for molecules.', 'Jisim "molekul" adalah untuk molekul.'],
    ],
    ['Ionic compounds such as NaCl are made of **ions** in a lattice, not molecules, so we use relative **formula** mass.', 'Sebatian ion seperti NaCl terdiri daripada **ion** dalam kekisi, bukan molekul, jadi kita guna jisim **formula** relatif.']),

  q('b3_24', '3.1', 'refresh', ['3.1 Comparing Atoms', '3.1 Membandingkan Atom'],
    ['How many times heavier is one magnesium atom than one carbon atom? [RAM: C = 12, Mg = 24]', 'Berapa kali lebih berat satu atom magnesium berbanding satu atom karbon? [JAR: C = 12, Mg = 24]'],
    ['2', '12', '½', '24'],
    [
      ['Compare by dividing the RAMs.', 'Bandingkan dengan membahagi JAR.'],
      ['24 ÷ 12 = ?', '24 ÷ 12 = ?'],
    ],
    ['24 ÷ 12 = **2**, so a magnesium atom is twice as heavy as a carbon atom.', '24 ÷ 12 = **2**, jadi atom magnesium dua kali lebih berat daripada atom karbon.'],
    { work: [{ expr: '{24}/{12} = 2' }] }),

  q('b3_25', '3.1', 'advance', ['3.1 Hydrated Salt', '3.1 Garam Terhidrat'],
    ['What is the relative formula mass of **MgSO₄·7H₂O**? [RAM: H = 1, O = 16, Mg = 24, S = 32]', 'Berapakah jisim formula relatif **MgSO₄·7H₂O**? [JAR: H = 1, O = 16, Mg = 24, S = 32]'],
    ['246', '138', '120', '264'],
    [
      ['MgSO₄ = 24 + 32 + 4(16) = 120.', 'MgSO₄ = 24 + 32 + 4(16) = 120.'],
      ['7H₂O = 7 × 18 = 126.', '7H₂O = 7 × 18 = 126.'],
    ],
    ['120 + 126 = **246**.', '120 + 126 = **246**.'],
    { work: [{ expr: '24 + 32 + 4(16) = 120' }, { expr: '7 × [2(1) + 16] = 126' }, { expr: rfm('120 + 126 = 246') }] }),

  q('b3_26', '3.1', 'advance', ['3.1 Identify the Metal', '3.1 Kenal Pasti Logam'],
    ['The chloride of metal **M** has the formula **MCl₂** and a relative formula mass of **111**. Using **Table 1**, which metal is M?', 'Klorida logam **M** mempunyai formula **MCl₂** dan jisim formula relatif **111**. Menggunakan **Jadual 1**, logam manakah ialah M?'],
    [['Calcium', 'Kalsium'], ['Magnesium', 'Magnesium'], ['Potassium', 'Kalium'], ['Zinc', 'Zink']],
    [
      ['M + 2(35.5) = 111.', 'M + 2(35.5) = 111.'],
      ['Find M, then match it in the table.', 'Cari M, kemudian padankan dalam jadual.'],
    ],
    ['M + 71 = 111, so M = **40**, which is **calcium**.', 'M + 71 = 111, jadi M = **40**, iaitu **kalsium**.'],
    {
      figure: ramTable('Mg', 'Cl', 'K', 'Ca', 'Zn'),
      work: [{ expr: 'M + 2(35.5) = 111' }, { expr: 'M = 111 − 71 = 40' }, { expr: L('M = 40 → calcium', 'M = 40 → kalsium') }],
    }),

  q('b3_27', '3.1', 'refresh', ['3.1 Same RMM', '3.1 JMR Sama'],
    ['Nitrogen gas, N₂, has a relative molecular mass of 28. Which substance has the **same** relative molecular mass? [RAM: C = 12, N = 14, O = 16]', 'Gas nitrogen, N₂, mempunyai jisim molekul relatif 28. Bahan manakah mempunyai jisim molekul relatif yang **sama**? [JAR: C = 12, N = 14, O = 16]'],
    ['CO', 'NO', 'O₂', 'CO₂'],
    [
      ['Work out each RMM.', 'Hitung setiap JMR.'],
      ['CO = 12 + 16.', 'CO = 12 + 16.'],
    ],
    ['CO = 12 + 16 = **28**. NO = 30, O₂ = 32, CO₂ = 44.', 'CO = 12 + 16 = **28**. NO = 30, O₂ = 32, CO₂ = 44.'],
    { work: [{ expr: 'CO = 12 + 16 = 28' }, { expr: 'NO = 14 + 16 = 30' }, { expr: 'O₂ = 2(16) = 32' }, { expr: 'CO₂ = 12 + 2(16) = 44' }] }),

  q('b3_28', '3.1', 'advance', ['3.1 Finding n in a Formula', '3.1 Mencari n dalam Formula'],
    ['A hydrocarbon has the general formula **CₙH₂ₙ₊₂** and a relative molecular mass of **58**. What is n? [RAM: H = 1, C = 12]', 'Suatu hidrokarbon mempunyai formula am **CₙH₂ₙ₊₂** dan jisim molekul relatif **58**. Berapakah n? [JAR: H = 1, C = 12]'],
    ['4', '3', '5', '6'],
    [
      ['Write the mass: 12n + 1(2n + 2) = 58.', 'Tulis jisim: 12n + 1(2n + 2) = 58.'],
      ['Collect the n terms: 14n + 2 = 58.', 'Kumpulkan sebutan n: 14n + 2 = 58.'],
    ],
    ['12n + 2n + 2 = 58, so 14n = 56 and **n = 4** (butane, C₄H₁₀).', '12n + 2n + 2 = 58, jadi 14n = 56 dan **n = 4** (butana, C₄H₁₀).'],
    { work: [{ expr: '12n + 1(2n + 2) = 58' }, { expr: '14n + 2 = 58' }, { expr: '14n = 56  →  n = 4' }] }),

  q('b3_29', '3.1', 'refresh', ['3.1 No Unit', '3.1 Tiada Unit'],
    ['Why does relative atomic mass have **no unit**?', 'Mengapakah jisim atom relatif **tiada unit**?'],
    [
      ['It is a comparison (ratio) of two masses', 'Ia perbandingan (nisbah) dua jisim'],
      ['Atoms are too small to weigh', 'Atom terlalu kecil untuk ditimbang'],
      ['It is always a whole number', 'Ia sentiasa nombor bulat'],
      ['It is measured in moles', 'Ia diukur dalam mol'],
    ],
    [
      ['"Relative" means compared with something.', '"Relatif" bermaksud dibandingkan dengan sesuatu.'],
      ['g ÷ g cancels out.', 'g ÷ g saling membatalkan.'],
    ],
    ['RAM compares the mass of an atom with 1/12 of a carbon-12 atom. Mass ÷ mass is a **ratio**, so the units cancel.', 'JAR membandingkan jisim atom dengan 1/12 atom karbon-12. Jisim ÷ jisim ialah **nisbah**, jadi unitnya terbatal.']),

  /* ======================= 3.2 Mole Concept ======================= */
  q('b3_30', '3.2', 'refresh', ['3.2 Meaning of a Mole', '3.2 Maksud Mol'],
    ['One **mole** of a substance contains the same number of particles as…', 'Satu **mol** bahan mengandungi bilangan zarah yang sama dengan…'],
    [
      ['the number of atoms in exactly 12 g of carbon-12', 'bilangan atom dalam tepat 12 g karbon-12'],
      ['the number of atoms in 1 g of hydrogen gas', 'bilangan atom dalam 1 g gas hidrogen'],
      ['the number of molecules in 1 dm³ of water', 'bilangan molekul dalam 1 dm³ air'],
      ['the number of protons in one atom', 'bilangan proton dalam satu atom'],
    ],
    [
      ['The mole is linked to the carbon-12 standard.', 'Mol berkait dengan piawai karbon-12.'],
      ['That number is the Avogadro constant.', 'Nombor itu ialah pemalar Avogadro.'],
    ],
    ['A mole is the amount of substance that contains as many particles as there are **atoms in exactly 12 g of carbon-12**, which is 6.02 × 10²³.', 'Satu mol ialah kuantiti bahan yang mengandungi bilangan zarah sama dengan bilangan **atom dalam tepat 12 g karbon-12**, iaitu 6.02 × 10²³.']),

  q('b3_31', '3.2', 'refresh', ['3.2 Avogadro Constant', '3.2 Pemalar Avogadro'],
    ['What is the value of the **Avogadro constant**, Nₐ?', 'Berapakah nilai **pemalar Avogadro**, Nₐ?'],
    ['6.02 × 10²³ mol⁻¹', '6.02 × 10⁻²³ mol⁻¹', '22.4 mol⁻¹', '1.66 × 10²³ mol⁻¹'],
    [
      ['It is a very large number.', 'Ia nombor yang sangat besar.'],
      ['22.4 is a molar volume, not Nₐ.', '22.4 ialah isi padu molar, bukan Nₐ.'],
    ],
    ['Nₐ = **6.02 × 10²³ mol⁻¹**: the number of particles in one mole.', 'Nₐ = **6.02 × 10²³ mol⁻¹**: bilangan zarah dalam satu mol.']),

  q('b3_32', '3.2', 'refresh', ['3.2 Moles to Particles', '3.2 Mol kepada Zarah'],
    ['How many atoms are there in **2 mol** of sodium? [Nₐ = 6.02 × 10²³ mol⁻¹]', 'Berapakah bilangan atom dalam **2 mol** natrium? [Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['1.204 × 10²⁴', '3.01 × 10²³', '6.02 × 10²³', '1.204 × 10²³'],
    [
      ['N = n × Nₐ.', 'N = n × Nₐ.'],
      ['2 × 6.02 = 12.04, then move the decimal point.', '2 × 6.02 = 12.04, kemudian alih titik perpuluhan.'],
    ],
    ['N = 2 × 6.02 × 10²³ = 12.04 × 10²³ = **1.204 × 10²⁴** atoms.', 'N = 2 × 6.02 × 10²³ = 12.04 × 10²³ = **1.204 × 10²⁴** atom.'],
    { math: [{ expr: 'N = n × Nₐ' }], work: [{ expr: `N = 2 × ${NA}` }, { expr: 'N = 12.04 × 10²³ = 1.204 × 10²⁴' }] }),

  q('b3_33', '3.2', 'refresh', ['3.2 Particles to Moles', '3.2 Zarah kepada Mol'],
    ['How many moles are there in **3.01 × 10²³** water molecules? [Nₐ = 6.02 × 10²³ mol⁻¹]', 'Berapakah bilangan mol dalam **3.01 × 10²³** molekul air? [Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['0.5 mol', '2.0 mol', '1.0 mol', '0.05 mol'],
    [
      ['Going from particles to moles, divide by Nₐ.', 'Daripada zarah kepada mol, bahagi dengan Nₐ.'],
      ['3.01 is half of 6.02.', '3.01 ialah separuh daripada 6.02.'],
    ],
    ['n = 3.01 × 10²³ ÷ 6.02 × 10²³ = **0.5 mol**.', 'n = 3.01 × 10²³ ÷ 6.02 × 10²³ = **0.5 mol**.'],
    { math: [{ expr: 'n = {N}/{Nₐ}' }], work: [{ expr: `n = {3.01 × 10²³}/{${NA}}` }, { expr: 'n = 0.5 mol' }] }),

  q('b3_34', '3.2', 'refresh', ['3.2 Molar Mass', '3.2 Jisim Molar'],
    ['What is the **molar mass** of carbon dioxide, CO₂? [RAM: C = 12, O = 16]', 'Berapakah **jisim molar** karbon dioksida, CO₂? [JAR: C = 12, O = 16]'],
    ['44 g mol⁻¹', '44', '28 g mol⁻¹', '44 mol g⁻¹'],
    [
      ['Molar mass = RMM with a unit.', 'Jisim molar = JMR dengan unit.'],
      ['The unit is grams per mole.', 'Unitnya gram per mol.'],
    ],
    ['Molar mass is the mass of one mole: numerically the RMM, with the unit **g mol⁻¹**. CO₂ = 12 + 2(16) = **44 g mol⁻¹**.', 'Jisim molar ialah jisim satu mol: sama nilai dengan JMR, dengan unit **g mol⁻¹**. CO₂ = 12 + 2(16) = **44 g mol⁻¹**.']),

  q('b3_35', '3.2', 'refresh', ['3.2 Moles to Mass', '3.2 Mol kepada Jisim'],
    ['What is the mass of **0.25 mol** of calcium carbonate, CaCO₃? [RAM: C = 12, O = 16, Ca = 40]', 'Berapakah jisim **0.25 mol** kalsium karbonat, CaCO₃? [JAR: C = 12, O = 16, Ca = 40]'],
    ['25 g', '100 g', '400 g', '2.5 g'],
    [
      ['Molar mass of CaCO₃ = 40 + 12 + 3(16).', 'Jisim molar CaCO₃ = 40 + 12 + 3(16).'],
      ['Mass = moles × molar mass.', 'Jisim = mol × jisim molar.'],
    ],
    ['Molar mass = 100 g mol⁻¹, so mass = 0.25 × 100 = **25 g**.', 'Jisim molar = 100 g mol⁻¹, jadi jisim = 0.25 × 100 = **25 g**.'],
    {
      math: [{ expr: L('mass = n × molar mass', 'jisim = n × jisim molar') }],
      work: [{ expr: '40 + 12 + 3(16) = 100 g mol⁻¹' }, { expr: L('mass = 0.25 × 100 = 25 g', 'jisim = 0.25 × 100 = 25 g') }],
    }),

  q('b3_36', '3.2', 'refresh', ['3.2 Mass to Moles', '3.2 Jisim kepada Mol'],
    ['How many moles are there in **4.0 g** of sodium hydroxide, NaOH? [RAM: H = 1, O = 16, Na = 23]', 'Berapakah bilangan mol dalam **4.0 g** natrium hidroksida, NaOH? [JAR: H = 1, O = 16, Na = 23]'],
    ['0.1 mol', '10 mol', '0.4 mol', '1.0 mol'],
    [
      ['Molar mass of NaOH = 23 + 16 + 1.', 'Jisim molar NaOH = 23 + 16 + 1.'],
      ['n = mass ÷ molar mass.', 'n = jisim ÷ jisim molar.'],
    ],
    ['Molar mass = 40 g mol⁻¹, so n = 4.0 ÷ 40 = **0.1 mol**.', 'Jisim molar = 40 g mol⁻¹, jadi n = 4.0 ÷ 40 = **0.1 mol**.'],
    { math: [{ expr: nMass }], work: [{ expr: '23 + 16 + 1 = 40 g mol⁻¹' }, { expr: 'n = {4.0}/{40} = 0.1 mol' }] }),

  q('b3_37', '3.2', 'refresh', ['3.2 Volume at STP', '3.2 Isi Padu pada STP'],
    ['What is the volume of **0.5 mol** of oxygen gas at **STP**? [Molar volume at STP = 22.4 dm³ mol⁻¹]', 'Berapakah isi padu **0.5 mol** gas oksigen pada **STP**? [Isi padu molar pada STP = 22.4 dm³ mol⁻¹]'],
    ['11.2 dm³', '22.4 dm³', '12.0 dm³', '44.8 dm³'],
    [
      ['Volume = moles × molar volume.', 'Isi padu = mol × isi padu molar.'],
      ['At STP, use 22.4, not 24.', 'Pada STP, guna 22.4, bukan 24.'],
    ],
    ['V = 0.5 × 22.4 = **11.2 dm³**.', 'V = 0.5 × 22.4 = **11.2 dm³**.'],
    { math: [{ expr: L('V = n × molar volume', 'V = n × isi padu molar') }], work: [{ expr: 'V = 0.5 × 22.4 = 11.2 dm³' }] }),

  q('b3_38', '3.2', 'advance', ['3.2 Mass to Gas Volume', '3.2 Jisim kepada Isi Padu Gas'],
    ['What is the volume of **3.2 g** of oxygen gas, O₂, at room conditions? [RAM: O = 16; molar volume = 24 dm³ mol⁻¹ at room conditions]', 'Berapakah isi padu **3.2 g** gas oksigen, O₂, pada keadaan bilik? [JAR: O = 16; isi padu molar = 24 dm³ mol⁻¹ pada keadaan bilik]'],
    ['2.4 dm³', '4.8 dm³', '0.1 dm³', '1.2 dm³'],
    [
      ['First change mass to moles: O₂ = 32 g mol⁻¹.', 'Tukar jisim kepada mol dahulu: O₂ = 32 g mol⁻¹.'],
      ['Then moles × 24.', 'Kemudian mol × 24.'],
    ],
    ['n = 3.2 ÷ 32 = 0.1 mol, so V = 0.1 × 24 = **2.4 dm³**. (Using O = 16 instead of O₂ = 32 gives the wrong 4.8 dm³.)', 'n = 3.2 ÷ 32 = 0.1 mol, jadi V = 0.1 × 24 = **2.4 dm³**. (Menggunakan O = 16 dan bukan O₂ = 32 memberi jawapan salah 4.8 dm³.)'],
    { math: [{ expr: nMass }], work: [{ expr: 'n = {3.2}/{32} = 0.1 mol' }, { expr: 'V = 0.1 × 24 = 2.4 dm³' }] }),

  q('b3_39', '3.2', 'advance', ['3.2 Gas Volume to Molecules', '3.2 Isi Padu Gas kepada Molekul'],
    ['How many molecules are there in **4.8 dm³** of methane, CH₄, at room conditions? [Molar volume = 24 dm³ mol⁻¹; Nₐ = 6.02 × 10²³ mol⁻¹]', 'Berapakah bilangan molekul dalam **4.8 dm³** metana, CH₄, pada keadaan bilik? [Isi padu molar = 24 dm³ mol⁻¹; Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['1.204 × 10²³', '6.02 × 10²³', '2.89 × 10²⁴', '1.204 × 10²⁴'],
    [
      ['Volume → moles: ÷ 24.', 'Isi padu → mol: ÷ 24.'],
      ['Moles → molecules: × Nₐ.', 'Mol → molekul: × Nₐ.'],
    ],
    ['n = 4.8 ÷ 24 = 0.2 mol. N = 0.2 × 6.02 × 10²³ = **1.204 × 10²³** molecules.', 'n = 4.8 ÷ 24 = 0.2 mol. N = 0.2 × 6.02 × 10²³ = **1.204 × 10²³** molekul.'],
    { math: [{ expr: nGas }, { expr: 'N = n × Nₐ' }], work: [{ expr: 'n = {4.8}/{24} = 0.2 mol' }, { expr: `N = 0.2 × ${NA} = 1.204 × 10²³` }] }),

  q('b3_40', '3.2', 'refresh', ['3.2 Reading the Mole Map', '3.2 Membaca Peta Mol'],
    ['**Diagram 1** shows the mole map. To change the **mass** of a substance into the **number of moles**, you…', '**Rajah 1** menunjukkan peta mol. Untuk menukar **jisim** bahan kepada **bilangan mol**, anda…'],
    [
      ['divide by the molar mass', 'bahagi dengan jisim molar'],
      ['multiply by the molar mass', 'darab dengan jisim molar'],
      ['divide by the Avogadro constant', 'bahagi dengan pemalar Avogadro'],
      ['multiply by the molar volume', 'darab dengan isi padu molar'],
    ],
    [
      ['The arrow from moles to mass is "× molar mass".', 'Anak panah dari mol ke jisim ialah "× jisim molar".'],
      ['Going the other way, do the opposite.', 'Pergi ke arah bertentangan, buat operasi songsang.'],
    ],
    ['Moles → mass is × molar mass, so mass → moles is **÷ molar mass**.', 'Mol → jisim ialah × jisim molar, jadi jisim → mol ialah **÷ jisim molar**.'],
    { figure: MOLE_MAP }),

  q('b3_41', '3.2', 'refresh', ['3.2 Molar Volume', '3.2 Isi Padu Molar'],
    ['Which statement about **molar volume** is correct?', 'Pernyataan manakah tentang **isi padu molar** yang betul?'],
    [
      ['One mole of any gas occupies the same volume at the same temperature and pressure', 'Satu mol sebarang gas menempati isi padu yang sama pada suhu dan tekanan yang sama'],
      ['One mole of a heavy gas occupies a bigger volume', 'Satu mol gas berat menempati isi padu lebih besar'],
      ['It applies to solids and liquids too', 'Ia juga berlaku bagi pepejal dan cecair'],
      ['It is 24 dm³ mol⁻¹ at STP', 'Ia 24 dm³ mol⁻¹ pada STP'],
    ],
    [
      ['Gas particles are very far apart, so their own size hardly matters.', 'Zarah gas sangat berjauhan, jadi saiznya sendiri hampir tidak penting.'],
      ['STP is 22.4; room conditions are 24.', 'STP ialah 22.4; keadaan bilik ialah 24.'],
    ],
    ['One mole of **any gas** has the same volume at the same temperature and pressure: **22.4 dm³** at STP and **24 dm³** at room conditions. This does not apply to solids or liquids.', 'Satu mol **sebarang gas** mempunyai isi padu yang sama pada suhu dan tekanan yang sama: **22.4 dm³** pada STP dan **24 dm³** pada keadaan bilik. Ini tidak berlaku bagi pepejal atau cecair.']),

  q('b3_42', '3.2', 'advance', ['3.2 Counting Ions', '3.2 Mengira Ion'],
    ['How many **ions** are there in **0.1 mol** of magnesium chloride, MgCl₂? [Nₐ = 6.02 × 10²³ mol⁻¹]', 'Berapakah bilangan **ion** dalam **0.1 mol** magnesium klorida, MgCl₂? [Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['1.806 × 10²³', '6.02 × 10²²', '1.204 × 10²³', '1.806 × 10²⁴'],
    [
      ['One MgCl₂ gives 1 Mg²⁺ and 2 Cl⁻: 3 ions.', 'Satu MgCl₂ memberi 1 Mg²⁺ dan 2 Cl⁻: 3 ion.'],
      ['Moles of ions = 3 × 0.1.', 'Mol ion = 3 × 0.1.'],
    ],
    ['0.1 mol MgCl₂ contains 0.3 mol of ions. N = 0.3 × 6.02 × 10²³ = **1.806 × 10²³**.', '0.1 mol MgCl₂ mengandungi 0.3 mol ion. N = 0.3 × 6.02 × 10²³ = **1.806 × 10²³**.'],
    { math: [{ expr: 'N = n × Nₐ' }], work: [{ label: L('MgCl₂ → Mg²⁺ + 2Cl⁻', 'MgCl₂ → Mg²⁺ + 2Cl⁻'), expr: L('moles of ions = 3 × 0.1 = 0.3 mol', 'mol ion = 3 × 0.1 = 0.3 mol') }, { expr: `N = 0.3 × ${NA} = 1.806 × 10²³` }] }),

  q('b3_43', '3.2', 'advance', ['3.2 Largest Gas Volume', '3.2 Isi Padu Gas Terbesar'],
    ['**Table 1** shows four gas samples at room conditions. Which sample has the **largest volume**? [RAM: H = 1, N = 14, C = 12, O = 16]', '**Jadual 1** menunjukkan empat sampel gas pada keadaan bilik. Sampel manakah mempunyai **isi padu paling besar**? [JAR: H = 1, N = 14, C = 12, O = 16]'],
    [['3 g of hydrogen, H₂', '3 g hidrogen, H₂'], ['32 g of oxygen, O₂', '32 g oksigen, O₂'], ['22 g of carbon dioxide, CO₂', '22 g karbon dioksida, CO₂'], ['17 g of ammonia, NH₃', '17 g ammonia, NH₃']],
    [
      ['Equal moles of gas have equal volumes, so compare moles.', 'Mol gas yang sama mempunyai isi padu yang sama, jadi bandingkan mol.'],
      ['H₂ has a molar mass of only 2.', 'Jisim molar H₂ hanya 2.'],
    ],
    ['H₂: 3 ÷ 2 = **1.5 mol**; O₂: 32 ÷ 32 = 1 mol; CO₂: 22 ÷ 44 = 0.5 mol; NH₃: 17 ÷ 17 = 1 mol. Most moles → largest volume (1.5 × 24 = 36 dm³).', 'H₂: 3 ÷ 2 = **1.5 mol**; O₂: 32 ÷ 32 = 1 mol; CO₂: 22 ÷ 44 = 0.5 mol; NH₃: 17 ÷ 17 = 1 mol. Mol paling banyak → isi padu paling besar (1.5 × 24 = 36 dm³).'],
    {
      figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Gas', 'Gas'), L('Mass (g)', 'Jisim (g)')], rows: [['H₂', '3'], ['O₂', '32'], ['CO₂', '22'], ['NH₃', '17']] },
      work: [{ expr: 'H₂: {3}/{2} = 1.5 mol' }, { expr: 'O₂: {32}/{32} = 1 mol' }, { expr: 'CO₂: {22}/{44} = 0.5 mol' }, { expr: 'NH₃: {17}/{17} = 1 mol' }],
    }),

  q('b3_44', '3.2', 'advance', ['3.2 Particles to Mass', '3.2 Zarah kepada Jisim'],
    ['What is the mass of **6.02 × 10²²** copper atoms? [RAM: Cu = 64; Nₐ = 6.02 × 10²³ mol⁻¹]', 'Berapakah jisim **6.02 × 10²²** atom kuprum? [JAR: Cu = 64; Nₐ = 6.02 × 10²³ mol⁻¹]'],
    ['6.4 g', '64 g', '0.64 g', '0.1 g'],
    [
      ['Particles → moles: ÷ Nₐ. Note it is 10²², not 10²³.', 'Zarah → mol: ÷ Nₐ. Perhatikan 10²², bukan 10²³.'],
      ['Moles → mass: × 64.', 'Mol → jisim: × 64.'],
    ],
    ['n = 6.02 × 10²² ÷ 6.02 × 10²³ = 0.1 mol. Mass = 0.1 × 64 = **6.4 g**.', 'n = 6.02 × 10²² ÷ 6.02 × 10²³ = 0.1 mol. Jisim = 0.1 × 64 = **6.4 g**.'],
    { math: [{ expr: 'n = {N}/{Nₐ}' }], work: [{ expr: `n = {6.02 × 10²²}/{${NA}} = 0.1 mol` }, { expr: L('mass = 0.1 × 64 = 6.4 g', 'jisim = 0.1 × 64 = 6.4 g') }] }),
])

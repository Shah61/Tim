import { L } from './dsl.js'
import { q } from './bab3q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 3 — SUBTOPIC PRACTICE, PART B (3.3 – 3.4)
   15 practice-only questions per subtopic. Never put these in an objective set.
   3.3: b3_45 – b3_59 · 3.4: b3_60 – b3_74
   ================================================================ */

const nMass = L('n = {mass}/{molar mass}', 'n = {jisim}/{jisim molar}')
const mass = (x) => L(`mass = ${x}`, `jisim = ${x}`)
const ratio = (en, ms) => L(`Mole ratio ${en}`, `Nisbah mol ${ms ?? en}`)
const T1 = L('Table 1', 'Jadual 1')

export const BAB3_PRACTICE_B = Object.fromEntries([
  /* ======================= 3.3 Chemical Formula ======================= */
  q('b3_45', '3.3', 'refresh', ['3.3 Empirical Formula', '3.3 Formula Empirik'],
    ['The **empirical formula** of a compound shows…', '**Formula empirik** sesuatu sebatian menunjukkan…'],
    [
      ['the simplest whole-number ratio of atoms of each element', 'nisbah teringkas bilangan atom bagi setiap unsur'],
      ['the actual number of atoms of each element in a molecule', 'bilangan sebenar atom setiap unsur dalam satu molekul'],
      ['the arrangement of atoms in space', 'susunan atom dalam ruang'],
      ['the mass of each element', 'jisim setiap unsur'],
    ],
    [
      ['"Empirical" comes from experiments.', '"Empirik" datang daripada eksperimen.'],
      ['The molecular formula shows the actual numbers.', 'Formula molekul menunjukkan bilangan sebenar.'],
    ],
    ['The empirical formula shows the **simplest whole-number ratio** of atoms. The molecular formula shows the **actual** number of atoms.', 'Formula empirik menunjukkan **nisbah teringkas** bilangan atom. Formula molekul menunjukkan bilangan atom **sebenar**.']),

  q('b3_46', '3.3', 'refresh', ['3.3 Empirical from Molecular', '3.3 Empirik daripada Molekul'],
    ['The molecular formula of glucose is **C₆H₁₂O₆**. What is its empirical formula?', 'Formula molekul glukosa ialah **C₆H₁₂O₆**. Apakah formula empiriknya?'],
    ['CH₂O', 'C₆H₁₂O₆', 'C₂H₄O₂', 'CHO'],
    [
      ['Divide every subscript by the biggest number that goes into all of them.', 'Bahagikan setiap subskrip dengan nombor terbesar yang boleh membahagi semuanya.'],
      ['6, 12 and 6 can all be divided by 6.', '6, 12 dan 6 boleh dibahagi dengan 6.'],
    ],
    ['C : H : O = 6 : 12 : 6 = 1 : 2 : 1, so the empirical formula is **CH₂O**.', 'C : H : O = 6 : 12 : 6 = 1 : 2 : 1, jadi formula empiriknya **CH₂O**.'],
    { work: [{ expr: 'C : H : O = 6 : 12 : 6' }, { label: L('Divide by 6', 'Bahagi dengan 6'), expr: '= 1 : 2 : 1' }, { expr: 'CH₂O' }] }),

  q('b3_47', '3.3', 'advance', ['3.3 Empirical from Percentages', '3.3 Empirik daripada Peratus'],
    ['A compound contains **75% carbon** and **25% hydrogen** by mass. What is its empirical formula? [RAM: H = 1, C = 12]', 'Suatu sebatian mengandungi **75% karbon** dan **25% hidrogen** mengikut jisim. Apakah formula empiriknya? [JAR: H = 1, C = 12]'],
    ['CH₄', 'C₃H', 'CH₃', 'C₃H₂₅'],
    [
      ['Take 100 g: 75 g C and 25 g H.', 'Ambil 100 g: 75 g C dan 25 g H.'],
      ['Moles: 75 ÷ 12 and 25 ÷ 1, then divide by the smaller one.', 'Mol: 75 ÷ 12 dan 25 ÷ 1, kemudian bahagi dengan yang lebih kecil.'],
    ],
    ['C = 75 ÷ 12 = 6.25 mol; H = 25 ÷ 1 = 25 mol. Ratio 6.25 : 25 = 1 : 4, so the formula is **CH₄**.', 'C = 75 ÷ 12 = 6.25 mol; H = 25 ÷ 1 = 25 mol. Nisbah 6.25 : 25 = 1 : 4, jadi formulanya **CH₄**.'],
    {
      work: [
        { label: L('Moles in 100 g', 'Mol dalam 100 g'), expr: 'C = {75}/{12} = 6.25,  H = {25}/{1} = 25' },
        { label: L('Divide by the smaller (6.25)', 'Bahagi dengan yang terkecil (6.25)'), expr: 'C : H = 1 : 4' },
        { expr: 'CH₄' },
      ],
    }),

  q('b3_48', '3.3', 'advance', ['3.3 Empirical from Masses', '3.3 Empirik daripada Jisim'],
    ['**Table 1** shows the masses of iron and oxygen that combine. What is the empirical formula of the iron oxide? [RAM: O = 16, Fe = 56]', '**Jadual 1** menunjukkan jisim besi dan oksigen yang bergabung. Apakah formula empirik oksida besi itu? [JAR: O = 16, Fe = 56]'],
    ['Fe₂O₃', 'FeO', 'Fe₃O₄', 'Fe₃O₂'],
    [
      ['Fe: 2.8 ÷ 56 = 0.05 mol. O: 1.2 ÷ 16 = 0.075 mol.', 'Fe: 2.8 ÷ 56 = 0.05 mol. O: 1.2 ÷ 16 = 0.075 mol.'],
      ['0.05 : 0.075 = 1 : 1.5. Multiply by 2 for whole numbers.', '0.05 : 0.075 = 1 : 1.5. Darab 2 untuk nombor bulat.'],
    ],
    ['Fe : O = 0.05 : 0.075 = 1 : 1.5 = **2 : 3**, so the formula is **Fe₂O₃**.', 'Fe : O = 0.05 : 0.075 = 1 : 1.5 = **2 : 3**, jadi formulanya **Fe₂O₃**.'],
    {
      figure: { kind: 'table', caption: T1, head: [L('Element', 'Unsur'), L('Mass (g)', 'Jisim (g)')], rows: [[L('Iron', 'Besi'), '2.8'], [L('Oxygen', 'Oksigen'), '1.2']] },
      work: [
        { label: L('Moles', 'Mol'), expr: 'Fe = {2.8}/{56} = 0.05,  O = {1.2}/{16} = 0.075' },
        { label: L('Divide by 0.05', 'Bahagi dengan 0.05'), expr: 'Fe : O = 1 : 1.5' },
        { label: L('× 2 for whole numbers', '× 2 untuk nombor bulat'), expr: 'Fe : O = 2 : 3  →  Fe₂O₃' },
      ],
    }),

  q('b3_49', '3.3', 'refresh', ['3.3 Lifting the Lid', '3.3 Mengangkat Penutup'],
    ['In the experiment in **Diagram 1**, why is the crucible lid **lifted from time to time** while heating?', 'Dalam eksperimen dalam **Rajah 1**, mengapakah penutup mangkuk pijar **diangkat sekali-sekala** semasa pemanasan?'],
    [
      ['To let in air so the magnesium can react with oxygen', 'Untuk membenarkan udara masuk supaya magnesium dapat bertindak balas dengan oksigen'],
      ['To let the white fumes escape', 'Untuk membiarkan wasap putih terbebas'],
      ['To cool the crucible down', 'Untuk menyejukkan mangkuk pijar'],
      ['To check the colour of the flame', 'Untuk memeriksa warna nyalaan'],
    ],
    [
      ['Magnesium needs something from the air to form magnesium oxide.', 'Magnesium memerlukan sesuatu dari udara untuk membentuk magnesium oksida.'],
      ['The lid is lifted only a little and quickly.', 'Penutup diangkat sedikit sahaja dan dengan cepat.'],
    ],
    ['Lifting the lid lets **oxygen** from the air in so the magnesium burns completely. It is closed again quickly so the white magnesium oxide fumes do not escape.', 'Mengangkat penutup membenarkan **oksigen** dari udara masuk supaya magnesium terbakar lengkap. Ia ditutup semula dengan cepat supaya wasap putih magnesium oksida tidak terlepas.'],
    { figure: { kind: 'empirical', setup: 'mgo' } }),

  q('b3_50', '3.3', 'refresh', ['3.3 Covering Quickly', '3.3 Menutup dengan Cepat'],
    ['When magnesium is burnt in a crucible, the lid is put back **quickly**. Why?', 'Apabila magnesium dibakar dalam mangkuk pijar, penutupnya diletakkan semula **dengan cepat**. Mengapa?'],
    [
      ['To stop the white fumes of magnesium oxide escaping', 'Untuk menghalang wasap putih magnesium oksida terlepas'],
      ['To stop the magnesium from melting', 'Untuk menghalang magnesium daripada melebur'],
      ['To let more oxygen in', 'Untuk membenarkan lebih banyak oksigen masuk'],
      ['To make the flame bigger', 'Untuk membesarkan nyalaan'],
    ],
    [
      ['Some magnesium oxide forms as a white smoke.', 'Sebahagian magnesium oksida terbentuk sebagai asap putih.'],
      ['If it escapes, the mass of oxide measured will be too low.', 'Jika ia terlepas, jisim oksida yang diukur menjadi terlalu rendah.'],
    ],
    ['The lid is replaced quickly so the **white fumes (magnesium oxide)** do not escape. Losing them would make the mass of oxygen too small.', 'Penutup diletakkan semula dengan cepat supaya **wasap putih (magnesium oksida)** tidak terlepas. Kehilangannya akan menjadikan jisim oksigen terlalu kecil.']),

  q('b3_51', '3.3', 'refresh', ['3.3 Constant Mass', '3.3 Jisim Tetap'],
    ['In the experiment in **Diagram 1**, how do you know that all the copper(II) oxide has been changed to copper?', 'Dalam eksperimen dalam **Rajah 1**, bagaimanakah anda tahu bahawa semua kuprum(II) oksida telah bertukar kepada kuprum?'],
    [
      ['Heating, cooling and weighing are repeated until the mass is constant', 'Pemanasan, penyejukan dan penimbangan diulang sehingga jisim tetap'],
      ['The flame at the small hole goes out', 'Nyalaan di lubang kecil padam'],
      ['The tube becomes hot', 'Tiub menjadi panas'],
      ['Water stops forming at once', 'Air berhenti terbentuk serta-merta'],
    ],
    [
      ['If some oxide is left, the mass will keep falling.', 'Jika masih ada oksida, jisim akan terus berkurang.'],
      ['The black solid turns brown when the reaction is complete.', 'Pepejal hitam bertukar perang apabila tindak balas lengkap.'],
    ],
    ['The heating, cooling and weighing are **repeated until a constant mass** is obtained. Then no oxygen is left to remove. The black solid also turns completely brown.', 'Pemanasan, penyejukan dan penimbangan **diulang sehingga jisim tetap**. Ketika itu tiada lagi oksigen untuk disingkirkan. Pepejal hitam juga bertukar perang sepenuhnya.'],
    { figure: { kind: 'empirical', setup: 'cuo' } }),

  q('b3_52', '3.3', 'advance', ['3.3 Choosing the Method', '3.3 Memilih Kaedah'],
    ['The empirical formula of which oxide can be found by passing **hydrogen** over the heated oxide?', 'Formula empirik oksida manakah boleh ditentukan dengan mengalirkan **hidrogen** ke atas oksida yang dipanaskan?'],
    [['Copper(II) oxide', 'Kuprum(II) oksida'], ['Magnesium oxide', 'Magnesium oksida'], ['Aluminium oxide', 'Aluminium oksida'], ['Sodium oxide', 'Natrium oksida']],
    [
      ['Hydrogen can only remove oxygen from metals **less reactive** than hydrogen.', 'Hidrogen hanya boleh menyingkirkan oksigen daripada logam yang **kurang reaktif** daripada hidrogen.'],
      ['Copper and lead are below hydrogen in the reactivity series.', 'Kuprum dan plumbum berada di bawah hidrogen dalam siri kereaktifan.'],
    ],
    ['Hydrogen reduces oxides of metals **less reactive than hydrogen**, such as **copper(II) oxide** and lead(II) oxide. Reactive metals like Mg are burnt in oxygen instead.', 'Hidrogen menurunkan oksida logam yang **kurang reaktif daripada hidrogen**, seperti **kuprum(II) oksida** dan plumbum(II) oksida. Logam reaktif seperti Mg dibakar dalam oksigen.']),

  q('b3_53', '3.3', 'advance', ['3.3 Copper Oxide Results', '3.3 Keputusan Kuprum Oksida'],
    ['**Table 1** shows the results of the copper(II) oxide experiment. What is the empirical formula of the oxide? [RAM: O = 16, Cu = 64]', '**Jadual 1** menunjukkan keputusan eksperimen kuprum(II) oksida. Apakah formula empirik oksida itu? [JAR: O = 16, Cu = 64]'],
    ['CuO', 'Cu₂O', 'CuO₂', 'Cu₂O₃'],
    [
      ['Cu = 31.28 − 30.00; O = 31.60 − 31.28.', 'Cu = 31.28 − 30.00; O = 31.60 − 31.28.'],
      ['Change each mass to moles.', 'Tukar setiap jisim kepada mol.'],
    ],
    ['Cu = 1.28 g → 1.28 ÷ 64 = 0.02 mol; O = 0.32 g → 0.32 ÷ 16 = 0.02 mol. Ratio 1 : 1, so **CuO**.', 'Cu = 1.28 g → 1.28 ÷ 64 = 0.02 mol; O = 0.32 g → 0.32 ÷ 16 = 0.02 mol. Nisbah 1 : 1, jadi **CuO**.'],
    {
      figure: { kind: 'table', caption: T1, head: [L('Weighing', 'Penimbangan'), L('Mass (g)', 'Jisim (g)')], rows: [
        [L('Porcelain dish', 'Piring porselin'), '30.00'],
        [L('Dish + copper(II) oxide', 'Piring + kuprum(II) oksida'), '31.60'],
        [L('Dish + copper', 'Piring + kuprum'), '31.28'],
      ] },
      work: [
        { label: L('Masses', 'Jisim'), expr: 'Cu = 1.28 g,  O = 0.32 g' },
        { label: L('Moles', 'Mol'), expr: 'Cu = {1.28}/{64} = 0.02,  O = {0.32}/{16} = 0.02' },
        { expr: 'Cu : O = 1 : 1  →  CuO' },
      ],
    }),

  q('b3_54', '3.3', 'refresh', ['3.3 Sodium Sulphate', '3.3 Natrium Sulfat'],
    ['What is the formula of sodium sulphate? [Ions: Na⁺, SO₄²⁻]', 'Apakah formula natrium sulfat? [Ion: Na⁺, SO₄²⁻]'],
    ['Na₂SO₄', 'NaSO₄', 'Na(SO₄)₂', 'Na₂(SO₄)₃'],
    [
      ['SO₄²⁻ has a charge of −2.', 'SO₄²⁻ bercas −2.'],
      ['How many Na⁺ ions balance it?', 'Berapa ion Na⁺ diperlukan untuk mengimbanginya?'],
    ],
    ['2 Na⁺ (+2) balance one SO₄²⁻ (−2), so the formula is **Na₂SO₄**.', '2 Na⁺ (+2) mengimbangi satu SO₄²⁻ (−2), jadi formulanya **Na₂SO₄**.'],
    { work: [{ expr: '2(+1) + (−2) = 0' }, { expr: 'Na₂SO₄' }] }),

  q('b3_55', '3.3', 'refresh', ['3.3 Copper(II) Nitrate', '3.3 Kuprum(II) Nitrat'],
    ['What is the formula of **copper(II) nitrate**?', 'Apakah formula **kuprum(II) nitrat**?'],
    ['Cu(NO₃)₂', 'CuNO₃', 'Cu₂NO₃', 'Cu(NO₂)₂'],
    [
      ['(II) tells you the copper ion is Cu²⁺.', '(II) memberitahu ion kuprum ialah Cu²⁺.'],
      ['The nitrate ion is NO₃⁻.', 'Ion nitrat ialah NO₃⁻.'],
    ],
    ['Cu²⁺ needs **two** NO₃⁻ ions, and brackets keep the nitrate group together: **Cu(NO₃)₂**.', 'Cu²⁺ memerlukan **dua** ion NO₃⁻, dan kurungan menyatukan kumpulan nitrat: **Cu(NO₃)₂**.'],
    { work: [{ expr: 'Cu²⁺   NO₃⁻' }, { expr: '(+2) + 2(−1) = 0' }, { expr: 'Cu(NO₃)₂' }] }),

  q('b3_56', '3.3', 'refresh', ['3.3 IUPAC Name', '3.3 Nama IUPAC'],
    ['What is the IUPAC name of **FeCl₃**?', 'Apakah nama IUPAC bagi **FeCl₃**?'],
    [['Iron(III) chloride', 'Ferum(III) klorida'], ['Iron(II) chloride', 'Ferum(II) klorida'], ['Iron trichlorine', 'Ferum triklorin'], ['Iron(III) chlorate', 'Ferum(III) klorat']],
    [
      ['Three Cl⁻ ions give −3, so iron must be +3.', 'Tiga ion Cl⁻ memberi −3, jadi besi mesti +3.'],
      ['Roman numerals show the charge of a transition metal ion.', 'Angka Roman menunjukkan cas ion logam peralihan.'],
    ],
    ['Iron is +3 here (3 × −1 = −3), so the name is **iron(III) chloride**. "Chlorate" is a different ion (ClO₃⁻).', 'Besi ialah +3 di sini (3 × −1 = −3), jadi namanya **ferum(III) klorida**. "Klorat" ialah ion lain (ClO₃⁻).']),

  q('b3_57', '3.3', 'advance', ['3.3 Benzene', '3.3 Benzena'],
    ['A compound has the empirical formula **CH** and a relative molecular mass of **78**. What is its molecular formula? [RAM: H = 1, C = 12]', 'Suatu sebatian mempunyai formula empirik **CH** dan jisim molekul relatif **78**. Apakah formula molekulnya? [JAR: H = 1, C = 12]'],
    ['C₆H₆', 'C₂H₂', 'CH', 'C₇H₇'],
    [
      ['Mass of one CH unit = 13.', 'Jisim satu unit CH = 13.'],
      ['78 ÷ 13 = ?', '78 ÷ 13 = ?'],
    ],
    ['(CH)ₙ = 78, so 13n = 78 and n = 6. The molecular formula is **C₆H₆** (benzene).', '(CH)ₙ = 78, jadi 13n = 78 dan n = 6. Formula molekulnya **C₆H₆** (benzena).'],
    { math: [{ expr: L('(empirical formula)ₙ = RMM', '(formula empirik)ₙ = JMR') }], work: [{ expr: '(CH)ₙ = 78' }, { expr: '13n = 78  →  n = 6' }, { expr: 'C₆H₆' }] }),

  q('b3_58', '3.3', 'advance', ['3.3 Calcium Phosphate', '3.3 Kalsium Fosfat'],
    ['**Table 1** shows two ions. What is the formula of calcium phosphate?', '**Jadual 1** menunjukkan dua ion. Apakah formula kalsium fosfat?'],
    ['Ca₃(PO₄)₂', 'Ca₂(PO₄)₃', 'CaPO₄', 'Ca₃PO₄'],
    [
      ['The charges are +2 and −3.', 'Casnya +2 dan −3.'],
      ['The lowest common multiple of 2 and 3 is 6.', 'Gandaan sepunya terkecil 2 dan 3 ialah 6.'],
    ],
    ['3 Ca²⁺ give +6 and 2 PO₄³⁻ give −6, so the formula is **Ca₃(PO₄)₂**.', '3 Ca²⁺ memberi +6 dan 2 PO₄³⁻ memberi −6, jadi formulanya **Ca₃(PO₄)₂**.'],
    {
      figure: { kind: 'table', caption: T1, head: [L('Ion', 'Ion'), L('Formula', 'Formula')], rows: [[L('Calcium ion', 'Ion kalsium'), 'Ca²⁺'], [L('Phosphate ion', 'Ion fosfat'), 'PO₄³⁻']] },
      work: [{ expr: 'Ca²⁺   PO₄³⁻' }, { expr: '3(+2) + 2(−3) = 0' }, { expr: 'Ca₃(PO₄)₂' }],
    }),

  q('b3_59', '3.3', 'advance', ['3.3 Dinitrogen Tetroxide', '3.3 Dinitrogen Tetroksida'],
    ['A gas has the empirical formula **NO₂** and a relative molecular mass of **92**. What is its molecular formula? [RAM: N = 14, O = 16]', 'Suatu gas mempunyai formula empirik **NO₂** dan jisim molekul relatif **92**. Apakah formula molekulnya? [JAR: N = 14, O = 16]'],
    ['N₂O₄', 'NO₂', 'N₂O', 'N₄O₂'],
    [
      ['NO₂ = 14 + 2(16) = 46.', 'NO₂ = 14 + 2(16) = 46.'],
      ['92 ÷ 46 = 2.', '92 ÷ 46 = 2.'],
    ],
    ['(NO₂)ₙ = 92, so 46n = 92 and n = 2. The molecular formula is **N₂O₄**.', '(NO₂)ₙ = 92, jadi 46n = 92 dan n = 2. Formula molekulnya **N₂O₄**.'],
    { work: [{ expr: '(NO₂)ₙ = 92' }, { expr: '46n = 92  →  n = 2' }, { expr: 'N₂O₄' }] }),

  /* ======================= 3.4 Chemical Equation ======================= */
  q('b3_60', '3.4', 'refresh', ['3.4 State Symbols', '3.4 Simbol Keadaan'],
    ['In a chemical equation, what does the state symbol **(aq)** mean?', 'Dalam persamaan kimia, apakah maksud simbol keadaan **(aq)**?'],
    [
      ['Dissolved in water (aqueous solution)', 'Terlarut dalam air (larutan akueus)'],
      ['A liquid', 'Cecair'],
      ['A gas', 'Gas'],
      ['A solid precipitate', 'Mendakan pepejal'],
    ],
    [
      ['"Aqua" means water.', '"Aqua" bermaksud air.'],
      ['(l) is a pure liquid, (s) a solid and (g) a gas.', '(l) ialah cecair tulen, (s) pepejal dan (g) gas.'],
    ],
    ['**(aq)** means **aqueous**: dissolved in water. (s) = solid, (l) = liquid, (g) = gas.', '**(aq)** bermaksud **akueus**: terlarut dalam air. (s) = pepejal, (l) = cecair, (g) = gas.']),

  q('b3_61', '3.4', 'refresh', ['3.4 Making Ammonia', '3.4 Penghasilan Ammonia'],
    ['Which is the **balanced** equation for the formation of ammonia?', 'Manakah persamaan **seimbang** bagi pembentukan ammonia?'],
    ['`N₂ + 3H₂ → 2NH₃`', '`N₂ + H₂ → NH₃`', '`N₂ + 3H₂ → NH₃`', '`N + 3H → NH₃`'],
    [
      ['Count N and H atoms on both sides.', 'Kira atom N dan H di kedua-dua belah.'],
      ['Nitrogen and hydrogen are diatomic: N₂ and H₂.', 'Nitrogen dan hidrogen ialah dwiatom: N₂ dan H₂.'],
    ],
    ['`N₂ + 3H₂ → 2NH₃`: 2 N and 6 H on each side.', '`N₂ + 3H₂ → 2NH₃`: 2 N dan 6 H di setiap sebelah.'],
    {
      work: [
        { label: L('N: 2 on the left, so 2NH₃', 'N: 2 di kiri, jadi 2NH₃'), eq: 'N₂ + H₂ → 2NH₃' },
        { label: L('H: 6 on the right, so 3H₂', 'H: 6 di kanan, jadi 3H₂'), eq: 'N₂ + 3H₂ → 2NH₃' },
      ],
    }),

  q('b3_62', '3.4', 'advance', ['3.4 Burning Aluminium', '3.4 Pembakaran Aluminium'],
    ['Aluminium burns in oxygen to form aluminium oxide, Al₂O₃. Which equation is balanced?', 'Aluminium terbakar dalam oksigen membentuk aluminium oksida, Al₂O₃. Persamaan manakah seimbang?'],
    ['`4Al + 3O₂ → 2Al₂O₃`', '`2Al + O₂ → Al₂O₃`', '`Al + O₂ → Al₂O₃`', '`2Al + 3O₂ → 2Al₂O₃`'],
    [
      ['Oxygen: 2 on the left, 3 in Al₂O₃. The lowest common multiple is 6.', 'Oksigen: 2 di kiri, 3 dalam Al₂O₃. Gandaan sepunya terkecil ialah 6.'],
      ['3O₂ and 2Al₂O₃ give 6 O each; then balance Al.', '3O₂ dan 2Al₂O₃ memberi 6 O setiap satu; kemudian imbangkan Al.'],
    ],
    ['6 O atoms: 3O₂ → 2Al₂O₃. That needs 4 Al atoms: `4Al + 3O₂ → 2Al₂O₃`.', '6 atom O: 3O₂ → 2Al₂O₃. Itu memerlukan 4 atom Al: `4Al + 3O₂ → 2Al₂O₃`.'],
    {
      work: [
        { label: L('Balance O: 6 on each side', 'Imbang O: 6 di setiap sebelah'), eq: 'Al + 3O₂ → 2Al₂O₃' },
        { label: L('Balance Al: 4 on the right', 'Imbang Al: 4 di kanan'), eq: '4Al + 3O₂ → 2Al₂O₃' },
      ],
    }),

  q('b3_63', '3.4', 'refresh', ['3.4 Reading an Equation', '3.4 Mentafsir Persamaan'],
    ['What does the equation `2H₂ + O₂ → 2H₂O` tell us?', 'Apakah yang ditunjukkan oleh persamaan `2H₂ + O₂ → 2H₂O`?'],
    [
      ['2 mol of hydrogen react with 1 mol of oxygen to form 2 mol of water', '2 mol hidrogen bertindak balas dengan 1 mol oksigen membentuk 2 mol air'],
      ['2 g of hydrogen react with 1 g of oxygen to form 2 g of water', '2 g hidrogen bertindak balas dengan 1 g oksigen membentuk 2 g air'],
      ['1 mol of hydrogen reacts with 2 mol of oxygen', '1 mol hidrogen bertindak balas dengan 2 mol oksigen'],
      ['4 mol of water form', '4 mol air terbentuk'],
    ],
    [
      ['The coefficients are numbers of **moles**, not grams.', 'Pekali ialah bilangan **mol**, bukan gram.'],
      ['No number in front means 1.', 'Tiada nombor di hadapan bermaksud 1.'],
    ],
    ['Coefficients give the **mole ratio**: 2 mol H₂ + 1 mol O₂ → 2 mol H₂O.', 'Pekali memberi **nisbah mol**: 2 mol H₂ + 1 mol O₂ → 2 mol H₂O.']),

  q('b3_64', '3.4', 'refresh', ['3.4 Mole Ratio', '3.4 Nisbah Mol'],
    ['In `Zn + 2HCl → ZnCl₂ + H₂`, how many moles of hydrogen form from **0.2 mol** of hydrochloric acid?', 'Dalam `Zn + 2HCl → ZnCl₂ + H₂`, berapakah mol hidrogen terbentuk daripada **0.2 mol** asid hidroklorik?'],
    ['0.1 mol', '0.2 mol', '0.4 mol', '0.05 mol'],
    [
      ['Read the ratio HCl : H₂ from the equation.', 'Baca nisbah HCl : H₂ daripada persamaan.'],
      ['2 mol HCl give 1 mol H₂.', '2 mol HCl memberi 1 mol H₂.'],
    ],
    ['HCl : H₂ = 2 : 1, so 0.2 mol HCl gives 0.2 ÷ 2 = **0.1 mol** H₂.', 'HCl : H₂ = 2 : 1, jadi 0.2 mol HCl memberi 0.2 ÷ 2 = **0.1 mol** H₂.'],
    { math: [{ eq: 'Zn + 2HCl → ZnCl₂ + H₂' }], work: [{ expr: ratio('HCl : H₂ = 2 : 1') }, { expr: 'n(H₂) = {0.2}/{2} = 0.1 mol' }] }),

  q('b3_65', '3.4', 'advance', ['3.4 Reducing Copper(II) Oxide', '3.4 Menurunkan Kuprum(II) Oksida'],
    ['In **Diagram 1**, **8.0 g** of copper(II) oxide is completely reduced by hydrogen: `CuO + H₂ → Cu + H₂O`. What mass of copper forms? [RAM: O = 16, Cu = 64]', 'Dalam **Rajah 1**, **8.0 g** kuprum(II) oksida diturunkan sepenuhnya oleh hidrogen: `CuO + H₂ → Cu + H₂O`. Berapakah jisim kuprum yang terbentuk? [JAR: O = 16, Cu = 64]'],
    ['6.4 g', '8.0 g', '1.6 g', '12.8 g'],
    [
      ['Molar mass of CuO = 64 + 16 = 80.', 'Jisim molar CuO = 64 + 16 = 80.'],
      ['CuO : Cu = 1 : 1.', 'CuO : Cu = 1 : 1.'],
    ],
    ['n(CuO) = 8.0 ÷ 80 = 0.1 mol, so n(Cu) = 0.1 mol. Mass = 0.1 × 64 = **6.4 g**.', 'n(CuO) = 8.0 ÷ 80 = 0.1 mol, jadi n(Cu) = 0.1 mol. Jisim = 0.1 × 64 = **6.4 g**.'],
    {
      figure: { kind: 'empirical', setup: 'cuo' },
      math: [{ eq: 'CuO + H₂ → Cu + H₂O' }, { expr: nMass }],
      work: [{ expr: 'n(CuO) = {8.0}/{80} = 0.1 mol' }, { label: ratio('CuO : Cu = 1 : 1'), expr: 'n(Cu) = 0.1 mol' }, { expr: mass('0.1 × 64 = 6.4 g') }],
    }),

  q('b3_66', '3.4', 'advance', ['3.4 Hydrogen from Magnesium', '3.4 Hidrogen daripada Magnesium'],
    ['**1.2 g** of magnesium reacts with excess acid: `Mg + 2HCl → MgCl₂ + H₂`. What volume of hydrogen forms at room conditions? [RAM: Mg = 24; molar volume = 24 dm³ mol⁻¹]', '**1.2 g** magnesium bertindak balas dengan asid berlebihan: `Mg + 2HCl → MgCl₂ + H₂`. Berapakah isi padu hidrogen yang terbentuk pada keadaan bilik? [JAR: Mg = 24; isi padu molar = 24 dm³ mol⁻¹]'],
    ['1.2 dm³', '2.4 dm³', '0.05 dm³', '0.6 dm³'],
    [
      ['n(Mg) = 1.2 ÷ 24.', 'n(Mg) = 1.2 ÷ 24.'],
      ['Mg : H₂ = 1 : 1, then × 24.', 'Mg : H₂ = 1 : 1, kemudian × 24.'],
    ],
    ['n(Mg) = 0.05 mol = n(H₂). V = 0.05 × 24 = **1.2 dm³**.', 'n(Mg) = 0.05 mol = n(H₂). V = 0.05 × 24 = **1.2 dm³**.'],
    { math: [{ eq: 'Mg + 2HCl → MgCl₂ + H₂' }], work: [{ expr: 'n(Mg) = {1.2}/{24} = 0.05 mol' }, { label: ratio('Mg : H₂ = 1 : 1'), expr: 'n(H₂) = 0.05 mol' }, { expr: 'V = 0.05 × 24 = 1.2 dm³' }] }),

  q('b3_67', '3.4', 'advance', ['3.4 Decomposing Hydrogen Peroxide', '3.4 Penguraian Hidrogen Peroksida'],
    ['Hydrogen peroxide decomposes: `2H₂O₂ → 2H₂O + O₂`. **240 cm³** of oxygen is collected at room conditions. What mass of hydrogen peroxide decomposed? [RAM: H = 1, O = 16; molar volume = 24 dm³ mol⁻¹]', 'Hidrogen peroksida terurai: `2H₂O₂ → 2H₂O + O₂`. **240 cm³** oksigen dikumpul pada keadaan bilik. Berapakah jisim hidrogen peroksida yang terurai? [JAR: H = 1, O = 16; isi padu molar = 24 dm³ mol⁻¹]'],
    ['0.68 g', '0.34 g', '6.8 g', '1.36 g'],
    [
      ['240 cm³ = 0.24 dm³, so n(O₂) = 0.24 ÷ 24.', '240 cm³ = 0.24 dm³, jadi n(O₂) = 0.24 ÷ 24.'],
      ['H₂O₂ : O₂ = 2 : 1, and H₂O₂ = 34 g mol⁻¹.', 'H₂O₂ : O₂ = 2 : 1, dan H₂O₂ = 34 g mol⁻¹.'],
    ],
    ['n(O₂) = 0.01 mol, so n(H₂O₂) = 0.02 mol. Mass = 0.02 × 34 = **0.68 g**.', 'n(O₂) = 0.01 mol, jadi n(H₂O₂) = 0.02 mol. Jisim = 0.02 × 34 = **0.68 g**.'],
    {
      math: [{ eq: '2H₂O₂ → 2H₂O + O₂' }],
      work: [{ label: L('240 cm³ = 0.24 dm³', '240 cm³ = 0.24 dm³'), expr: 'n(O₂) = {0.24}/{24} = 0.01 mol' }, { label: ratio('H₂O₂ : O₂ = 2 : 1'), expr: 'n(H₂O₂) = 0.02 mol' }, { expr: mass('0.02 × 34 = 0.68 g') }],
    }),

  q('b3_68', '3.4', 'advance', ['3.4 Heating Calcium Carbonate', '3.4 Pemanasan Kalsium Karbonat'],
    ['**Diagram 1** shows **10.0 g** of calcium carbonate being heated strongly: `CaCO₃ → CaO + CO₂`. What mass of calcium oxide remains? [RAM: C = 12, O = 16, Ca = 40]', '**Rajah 1** menunjukkan **10.0 g** kalsium karbonat dipanaskan dengan kuat: `CaCO₃ → CaO + CO₂`. Berapakah jisim kalsium oksida yang tinggal? [JAR: C = 12, O = 16, Ca = 40]'],
    ['5.6 g', '4.4 g', '10.0 g', '2.8 g'],
    [
      ['CaCO₃ = 100 g mol⁻¹; CaO = 56 g mol⁻¹.', 'CaCO₃ = 100 g mol⁻¹; CaO = 56 g mol⁻¹.'],
      ['CaCO₃ : CaO = 1 : 1.', 'CaCO₃ : CaO = 1 : 1.'],
    ],
    ['n(CaCO₃) = 10.0 ÷ 100 = 0.1 mol, so n(CaO) = 0.1 mol. Mass = 0.1 × 56 = **5.6 g**. The rest (4.4 g) leaves as CO₂, which turns the limewater chalky.', 'n(CaCO₃) = 10.0 ÷ 100 = 0.1 mol, jadi n(CaO) = 0.1 mol. Jisim = 0.1 × 56 = **5.6 g**. Bakinya (4.4 g) keluar sebagai CO₂, yang mengeruhkan air kapur.'],
    {
      figure: { kind: 'heat', receiver: 'limewater', solid: '#FFFFFF', solidLabel: L('Calcium carbonate', 'Kalsium karbonat'), limewater: '#E4EFF2' },
      math: [{ eq: 'CaCO₃ → CaO + CO₂' }],
      work: [{ expr: 'n(CaCO₃) = {10.0}/{100} = 0.1 mol' }, { label: ratio('CaCO₃ : CaO = 1 : 1'), expr: 'n(CaO) = 0.1 mol' }, { expr: mass('0.1 × 56 = 5.6 g') }],
    }),

  q('b3_69', '3.4', 'refresh', ['3.4 Equation with State Symbols', '3.4 Persamaan dengan Simbol Keadaan'],
    ['**Diagram 1** shows sodium chloride solution added to silver nitrate solution, forming a **white precipitate**. Which equation is correct?', '**Rajah 1** menunjukkan larutan natrium klorida ditambah kepada larutan argentum nitrat, membentuk **mendakan putih**. Persamaan manakah betul?'],
    [
      '`AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)`',
      '`AgNO₃(aq) + NaCl(aq) → AgCl(aq) + NaNO₃(s)`',
      '`AgNO₃(s) + NaCl(s) → AgCl(aq) + NaNO₃(aq)`',
      '`AgNO₃(aq) + NaCl(aq) → AgCl(g) + NaNO₃(aq)`',
    ],
    [
      ['A precipitate is an insoluble solid: (s).', 'Mendakan ialah pepejal tak larut: (s).'],
      ['Sodium nitrate is soluble, so it stays (aq).', 'Natrium nitrat larut, jadi kekal (aq).'],
    ],
    ['The white precipitate is **silver chloride, AgCl(s)**. The other product, sodium nitrate, stays dissolved: NaNO₃(aq).', 'Mendakan putih ialah **argentum klorida, AgCl(s)**. Hasil satu lagi, natrium nitrat, kekal terlarut: NaNO₃(aq).'],
    {
      figure: { kind: 'tubes', items: [
        { top: L('NaCl(aq)', 'NaCl(aq)'), liquid: '#EEF3F6', caption: L('AgNO₃(aq)', 'AgNO₃(aq)') },
        { liquid: '#EEF3F6', ppt: '#FFFFFF', caption: L('White precipitate', 'Mendakan putih') },
      ] },
    }),

  q('b3_70', '3.4', 'advance', ['3.4 Burning Propane', '3.4 Pembakaran Propana'],
    ['**4.4 g** of propane burns completely: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`. What volume of carbon dioxide forms at room conditions? [RAM: H = 1, C = 12; molar volume = 24 dm³ mol⁻¹]', '**4.4 g** propana terbakar lengkap: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`. Berapakah isi padu karbon dioksida yang terbentuk pada keadaan bilik? [JAR: H = 1, C = 12; isi padu molar = 24 dm³ mol⁻¹]'],
    ['7.2 dm³', '2.4 dm³', '0.3 dm³', '21.6 dm³'],
    [
      ['C₃H₈ = 3(12) + 8(1) = 44 g mol⁻¹.', 'C₃H₈ = 3(12) + 8(1) = 44 g mol⁻¹.'],
      ['C₃H₈ : CO₂ = 1 : 3.', 'C₃H₈ : CO₂ = 1 : 3.'],
    ],
    ['n(C₃H₈) = 4.4 ÷ 44 = 0.1 mol, so n(CO₂) = 0.3 mol. V = 0.3 × 24 = **7.2 dm³**.', 'n(C₃H₈) = 4.4 ÷ 44 = 0.1 mol, jadi n(CO₂) = 0.3 mol. V = 0.3 × 24 = **7.2 dm³**.'],
    { math: [{ eq: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O' }], work: [{ expr: 'n(C₃H₈) = {4.4}/{44} = 0.1 mol' }, { label: ratio('C₃H₈ : CO₂ = 1 : 3'), expr: 'n(CO₂) = 0.3 mol' }, { expr: 'V = 0.3 × 24 = 7.2 dm³' }] }),

  q('b3_71', '3.4', 'refresh', ['3.4 Sodium and Water', '3.4 Natrium dan Air'],
    ['Sodium reacts with water to form sodium hydroxide and hydrogen gas. Which is the balanced equation?', 'Natrium bertindak balas dengan air membentuk natrium hidroksida dan gas hidrogen. Manakah persamaan seimbang?'],
    ['`2Na + 2H₂O → 2NaOH + H₂`', '`Na + H₂O → NaOH + H₂`', '`2Na + H₂O → 2NaOH + H₂`', '`Na + 2H₂O → NaOH + H₂`'],
    [
      ['Hydrogen gas is H₂, so you need an even number of H atoms freed.', 'Gas hidrogen ialah H₂, jadi atom H yang dibebaskan mesti genap.'],
      ['Check H: 2H₂O has 4 H; 2NaOH + H₂ has 4 H.', 'Semak H: 2H₂O ada 4 H; 2NaOH + H₂ ada 4 H.'],
    ],
    ['`2Na + 2H₂O → 2NaOH + H₂`: 2 Na, 4 H and 2 O on each side.', '`2Na + 2H₂O → 2NaOH + H₂`: 2 Na, 4 H dan 2 O di setiap sebelah.'],
    { work: [{ eq: 'Na + H₂O → NaOH + H₂' }, { label: L('H: 2 + 1 = 3 on the right. Double NaOH and H₂O', 'H: 2 + 1 = 3 di kanan. Gandakan NaOH dan H₂O'), eq: 'Na + 2H₂O → 2NaOH + H₂' }, { label: L('Then balance Na', 'Kemudian imbangkan Na'), eq: '2Na + 2H₂O → 2NaOH + H₂' }] }),

  q('b3_72', '3.4', 'advance', ['3.4 Oxygen Needed', '3.4 Oksigen Diperlukan'],
    ['What volume of oxygen at room conditions is needed to burn **0.2 mol** of magnesium completely? `2Mg + O₂ → 2MgO` [Molar volume = 24 dm³ mol⁻¹]', 'Berapakah isi padu oksigen pada keadaan bilik yang diperlukan untuk membakar **0.2 mol** magnesium dengan lengkap? `2Mg + O₂ → 2MgO` [Isi padu molar = 24 dm³ mol⁻¹]'],
    ['2.4 dm³', '4.8 dm³', '1.2 dm³', '9.6 dm³'],
    [
      ['Mg : O₂ = 2 : 1.', 'Mg : O₂ = 2 : 1.'],
      ['n(O₂) = 0.2 ÷ 2, then × 24.', 'n(O₂) = 0.2 ÷ 2, kemudian × 24.'],
    ],
    ['n(O₂) = 0.2 ÷ 2 = 0.1 mol. V = 0.1 × 24 = **2.4 dm³**.', 'n(O₂) = 0.2 ÷ 2 = 0.1 mol. V = 0.1 × 24 = **2.4 dm³**.'],
    { math: [{ eq: '2Mg + O₂ → 2MgO' }], work: [{ label: ratio('Mg : O₂ = 2 : 1'), expr: 'n(O₂) = {0.2}/{2} = 0.1 mol' }, { expr: 'V = 0.1 × 24 = 2.4 dm³' }] }),

  q('b3_73', '3.4', 'advance', ['3.4 Zinc in Copper(II) Sulphate', '3.4 Zink dalam Kuprum(II) Sulfat'],
    ['**Diagram 1** shows excess copper(II) sulphate solution before and after **3.25 g** of zinc is added: `Zn + CuSO₄ → ZnSO₄ + Cu`. What mass of copper is displaced? [RAM: Cu = 64, Zn = 65]', '**Rajah 1** menunjukkan larutan kuprum(II) sulfat berlebihan sebelum dan selepas **3.25 g** zink ditambah: `Zn + CuSO₄ → ZnSO₄ + Cu`. Berapakah jisim kuprum yang disesarkan? [JAR: Cu = 64, Zn = 65]'],
    ['3.2 g', '3.25 g', '6.4 g', '1.6 g'],
    [
      ['n(Zn) = 3.25 ÷ 65.', 'n(Zn) = 3.25 ÷ 65.'],
      ['Zn : Cu = 1 : 1, then × 64.', 'Zn : Cu = 1 : 1, kemudian × 64.'],
    ],
    ['n(Zn) = 3.25 ÷ 65 = 0.05 mol, so n(Cu) = 0.05 mol. Mass = 0.05 × 64 = **3.2 g**.', 'n(Zn) = 3.25 ÷ 65 = 0.05 mol, jadi n(Cu) = 0.05 mol. Jisim = 0.05 × 64 = **3.2 g**.'],
    {
      figure: { kind: 'beakers', items: [
        { liquid: '#9CC8EE', label: L('Before', 'Sebelum') },
        { liquid: '#C9DEEC', label: L('After: brown solid', 'Selepas: pepejal perang') },
      ] },
      math: [{ eq: 'Zn + CuSO₄ → ZnSO₄ + Cu' }],
      work: [{ expr: 'n(Zn) = {3.25}/{65} = 0.05 mol' }, { label: ratio('Zn : Cu = 1 : 1'), expr: 'n(Cu) = 0.05 mol' }, { expr: mass('0.05 × 64 = 3.2 g') }],
    }),

  q('b3_74', '3.4', 'advance', ['3.4 Oxygen from Potassium Chlorate', '3.4 Oksigen daripada Kalium Klorat'],
    ['Potassium chlorate decomposes: `2KClO₃ → 2KCl + 3O₂`. What volume of oxygen at **STP** forms from **0.4 mol** of KClO₃? [Molar volume at STP = 22.4 dm³ mol⁻¹]', 'Kalium klorat terurai: `2KClO₃ → 2KCl + 3O₂`. Berapakah isi padu oksigen pada **STP** yang terbentuk daripada **0.4 mol** KClO₃? [Isi padu molar pada STP = 22.4 dm³ mol⁻¹]'],
    ['13.44 dm³', '8.96 dm³', '14.4 dm³', '26.88 dm³'],
    [
      ['KClO₃ : O₂ = 2 : 3.', 'KClO₃ : O₂ = 2 : 3.'],
      ['n(O₂) = 0.4 × 3 ÷ 2, then × 22.4.', 'n(O₂) = 0.4 × 3 ÷ 2, kemudian × 22.4.'],
    ],
    ['n(O₂) = 0.4 × 3/2 = 0.6 mol. V = 0.6 × 22.4 = **13.44 dm³**. (Using 24 by mistake gives 14.4 dm³.)', 'n(O₂) = 0.4 × 3/2 = 0.6 mol. V = 0.6 × 22.4 = **13.44 dm³**. (Tersilap guna 24 memberi 14.4 dm³.)'],
    { math: [{ eq: '2KClO₃ → 2KCl + 3O₂' }], work: [{ label: ratio('KClO₃ : O₂ = 2 : 3'), expr: 'n(O₂) = 0.4 × {3}/{2} = 0.6 mol' }, { expr: 'V = 0.6 × 22.4 = 13.44 dm³' }] }),
])

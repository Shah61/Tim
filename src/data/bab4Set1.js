import { L } from './dsl.js'
import { q } from './bab4q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 4 — OBJECTIVE SET 1 (whole chapter, SPM style)
   Two questions per subtopic, 4.1 – 4.7 (b4_1 – b4_14). Every question has a diagram or table.
   ================================================================ */

const TABLE1 = L('Table 1', 'Jadual 1')
const YES = L('Yes', 'Ya')
const NO = L('No', 'Tidak')

export const BAB4_SET1 = Object.fromEntries([
  /* ---------- 4.1 Development of the Periodic Table ---------- */
  q('b4_1', '4.1', 'refresh', ['4.1 Scientists and the Periodic Table', '4.1 Saintis dan Jadual Berkala'],
    ['**Table 1** shows the contributions of three scientists. Who is scientist **P**?', '**Jadual 1** menunjukkan sumbangan tiga orang saintis. Siapakah saintis **P**?'],
    ['Dmitri Mendeleev', 'John Newlands', 'Johann Döbereiner', 'Henry Moseley'],
    [
      ['Which scientist is famous for leaving **gaps** in his table?', 'Saintis manakah terkenal kerana meninggalkan **ruang kosong** dalam jadualnya?'],
      ['He used those gaps to **predict** elements not yet discovered.', 'Beliau menggunakan ruang itu untuk **meramal** unsur yang belum ditemui.'],
    ],
    ['**Mendeleev** arranged elements by increasing **atomic mass** and left **gaps** for undiscovered elements, predicting their properties (e.g. germanium). Q is Newlands (Law of Octaves) and R is Döbereiner (triads). Moseley arranged elements by proton number.', '**Mendeleev** menyusun unsur mengikut **jisim atom** yang menaik dan meninggalkan **ruang kosong** untuk unsur yang belum ditemui serta meramal sifatnya (cth. germanium). Q ialah Newlands (Hukum Oktaf) dan R ialah Döbereiner (triad). Moseley menyusun unsur mengikut nombor proton.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Scientist', 'Saintis'), L('Contribution', 'Sumbangan')], rows: [
      ['P', L('Arranged elements by increasing atomic mass and left gaps for undiscovered elements', 'Menyusun unsur mengikut jisim atom menaik dan meninggalkan ruang kosong untuk unsur yang belum ditemui')],
      ['Q', L('Every eighth element has similar properties (Law of Octaves)', 'Setiap unsur kelapan mempunyai sifat serupa (Hukum Oktaf)')],
      ['R', L('Grouped elements with similar properties in threes (triads)', 'Mengumpulkan unsur bersifat serupa dalam kumpulan tiga (triad)')],
    ] } }),

  q('b4_2', '4.1', 'advance', ['4.1 Döbereiner\'s Triad', '4.1 Triad Döbereiner'],
    ['**Table 1** shows a triad by Döbereiner. Estimate the relative atomic mass of **sodium**.', '**Jadual 1** menunjukkan satu triad Döbereiner. Anggarkan jisim atom relatif **natrium**.'],
    ['23', '46', '32', '16'],
    [
      ['In a triad, the **middle** element\'s mass is about the **average** of the other two.', 'Dalam triad, jisim unsur **tengah** lebih kurang **purata** dua unsur yang lain.'],
      ['(7 + 39) ÷ 2 = ?', '(7 + 39) ÷ 2 = ?'],
    ],
    ['Döbereiner\'s rule: the middle element\'s relative atomic mass ≈ the **average** of the first and third. (7 + 39) ÷ 2 = **23**, which is the real value for sodium.', 'Peraturan Döbereiner: jisim atom relatif unsur tengah ≈ **purata** unsur pertama dan ketiga. (7 + 39) ÷ 2 = **23**, iaitu nilai sebenar natrium.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Element', 'Unsur'), L('Relative atomic mass', 'Jisim atom relatif')], rows: [[L('Lithium', 'Litium'), '7'], [L('Sodium', 'Natrium'), '?'], [L('Potassium', 'Kalium'), '39']] } }),

  /* ---------- 4.2 Arrangement in the modern Periodic Table ---------- */
  q('b4_3', '4.2', 'refresh', ['4.2 Group and Period', '4.2 Kumpulan dan Kala'],
    ['**Diagram 1** shows the electron arrangement of atom **X**. Where is X in the Periodic Table?', '**Rajah 1** menunjukkan susunan elektron atom **X**. Di manakah X dalam Jadual Berkala?'],
    [
      ['Group 13, Period 3', 'Kumpulan 13, Kala 3'],
      ['Group 3, Period 3', 'Kumpulan 3, Kala 3'],
      ['Group 13, Period 2', 'Kumpulan 13, Kala 2'],
      ['Group 3, Period 13', 'Kumpulan 3, Kala 13'],
    ],
    [
      ['Number of **shells** = Period.', 'Bilangan **petala** = Kala.'],
      ['3 valence electrons = Group 3 **+ 10** = Group 13.', '3 elektron valens = Kumpulan 3 **+ 10** = Kumpulan 13.'],
    ],
    ['X is **2.8.3**: 3 shells → **Period 3**. 3 valence electrons → **Group 13** (for 3 to 8 valence electrons, add 10). X is aluminium.', 'X ialah **2.8.3**: 3 petala → **Kala 3**. 3 elektron valens → **Kumpulan 13** (bagi 3 hingga 8 elektron valens, tambah 10). X ialah aluminium.'],
    { figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 8, 3] }] } }),

  q('b4_4', '4.2', 'advance', ['4.2 Same Chemical Properties', '4.2 Sifat Kimia yang Sama'],
    ['**Diagram 1** shows part of the Periodic Table. Which two elements have **similar chemical properties**?', '**Rajah 1** menunjukkan sebahagian Jadual Berkala. Dua unsur manakah mempunyai **sifat kimia yang serupa**?'],
    [
      ['P and Q', 'P dan Q'],
      ['P and R', 'P dan R'],
      ['R and S', 'R dan S'],
      ['Q and S', 'Q dan S'],
    ],
    [
      ['Chemical properties depend on the number of **valence electrons**.', 'Sifat kimia bergantung pada bilangan **elektron valens**.'],
      ['Elements in the same **group** have the same number of valence electrons.', 'Unsur dalam **kumpulan** yang sama mempunyai bilangan elektron valens yang sama.'],
    ],
    ['**P and Q** are both in **Group 1**, so they have the same number of valence electrons (1) and react in the same way. R (Group 17) and S (Group 18) are in different groups.', '**P dan Q** kedua-duanya dalam **Kumpulan 1**, jadi mempunyai bilangan elektron valens yang sama (1) dan bertindak balas dengan cara yang sama. R (Kumpulan 17) dan S (Kumpulan 18) dalam kumpulan berlainan.'],
    { figure: { kind: 'ptable', marks: [{ g: 1, p: 2, label: 'P' }, { g: 1, p: 4, label: 'Q' }, { g: 17, p: 3, label: 'R' }, { g: 18, p: 2, label: 'S' }] } }),

  /* ---------- 4.3 Group 18 ---------- */
  q('b4_5', '4.3', 'advance', ['4.3 Boiling Points of Group 18', '4.3 Takat Didih Kumpulan 18'],
    ['**Table 1** shows the boiling points of some Group 18 elements. Why does the boiling point **increase** down the group?', '**Jadual 1** menunjukkan takat didih beberapa unsur Kumpulan 18. Mengapakah takat didih **meningkat** menuruni kumpulan?'],
    [
      ['Atomic size increases, so the forces of attraction between atoms get stronger', 'Saiz atom bertambah, jadi daya tarikan antara atom semakin kuat'],
      ['The atoms become more reactive', 'Atom menjadi lebih reaktif'],
      ['Covalent bonds between atoms get stronger', 'Ikatan kovalen antara atom semakin kuat'],
      ['The number of valence electrons increases', 'Bilangan elektron valens bertambah'],
    ],
    [
      ['Noble gases exist as single atoms with weak forces between them.', 'Gas adi wujud sebagai atom tunggal dengan daya lemah antara atom.'],
      ['Bigger atoms attract each other more strongly.', 'Atom yang lebih besar saling menarik dengan lebih kuat.'],
    ],
    ['Down Group 18 the **atomic size increases**, so the weak **van der Waals forces** between atoms become **stronger**. More heat is needed to separate them. Noble gases stay unreactive, and all have 8 valence electrons (except He).', 'Menuruni Kumpulan 18 **saiz atom bertambah**, jadi **daya van der Waals** yang lemah antara atom menjadi **lebih kuat**. Lebih banyak haba diperlukan untuk memisahkannya. Gas adi kekal tidak reaktif, dan semuanya ada 8 elektron valens (kecuali He).'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Element', 'Unsur'), L('Boiling point (°C)', 'Takat didih (°C)')], rows: [[L('Helium', 'Helium'), '−269'], [L('Neon', 'Neon'), '−246'], [L('Argon', 'Argon'), '−186'], [L('Krypton', 'Kripton'), '−153']] } }),

  q('b4_6', '4.3', 'refresh', ['4.3 A Noble Gas', '4.3 Gas Adi'],
    ['**Diagram 1** shows the position of element **X** in the Periodic Table. Which statement about X is correct?', '**Rajah 1** menunjukkan kedudukan unsur **X** dalam Jadual Berkala. Pernyataan manakah tentang X yang betul?'],
    [
      ['X exists as a monoatomic gas', 'X wujud sebagai gas monoatom'],
      ['X forms X²⁻ ions', 'X membentuk ion X²⁻'],
      ['X exists as diatomic molecules', 'X wujud sebagai molekul dwiatom'],
      ['X reacts vigorously with water', 'X bertindak balas dengan cergas dengan air'],
    ],
    [
      ['X is in **Group 18**.', 'X berada dalam **Kumpulan 18**.'],
      ['Its atoms already have an octet, so they do not need to bond.', 'Atomnya sudah mencapai oktet, jadi tidak perlu berikat.'],
    ],
    ['X is a **Group 18** noble gas (argon). Its atoms have a stable **octet**, so they do not bond with each other: X exists as **single atoms (monoatomic)** and is unreactive.', 'X ialah gas adi **Kumpulan 18** (argon). Atomnya mempunyai **oktet** yang stabil, jadi tidak berikat sesama sendiri: X wujud sebagai **atom tunggal (monoatom)** dan tidak reaktif.'],
    { figure: { kind: 'ptable', periods: 3, marks: [{ g: 18, p: 3, label: 'X' }] } }),

  /* ---------- 4.4 Group 1 ---------- */
  q('b4_7', '4.4', 'advance', ['4.4 Reactivity Down Group 1', '4.4 Kereaktifan Menuruni Kumpulan 1'],
    ['**Table 1** shows how three Group 1 metals react with water. Which explains the trend in reactivity?', '**Jadual 1** menunjukkan tindak balas tiga logam Kumpulan 1 dengan air. Manakah yang menerangkan perubahan kereaktifan?'],
    [
      ['Atomic size increases, so the valence electron is released more easily', 'Saiz atom bertambah, jadi elektron valens lebih mudah dilepaskan'],
      ['The number of valence electrons increases', 'Bilangan elektron valens bertambah'],
      ['Atomic size decreases, so the nucleus holds electrons more strongly', 'Saiz atom berkurang, jadi nukleus memegang elektron dengan lebih kuat'],
      ['The metals become harder down the group', 'Logam menjadi lebih keras menuruni kumpulan'],
    ],
    [
      ['All Group 1 atoms have **1** valence electron.', 'Semua atom Kumpulan 1 ada **1** elektron valens.'],
      ['The further that electron is from the nucleus, the weaker it is held.', 'Semakin jauh elektron itu daripada nukleus, semakin lemah ia dipegang.'],
    ],
    ['Down Group 1, **atomic size increases**. The single valence electron is **further from the nucleus**, so it is attracted more weakly and **released more easily**. So reactivity Li < Na < K.', 'Menuruni Kumpulan 1, **saiz atom bertambah**. Satu elektron valens **lebih jauh dari nukleus**, jadi ditarik dengan lebih lemah dan **lebih mudah dilepaskan**. Jadi kereaktifan Li < Na < K.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Metal', 'Logam'), L('Observation with water', 'Pemerhatian dengan air')], rows: [
      [L('Lithium', 'Litium'), L('Moves slowly on the surface', 'Bergerak perlahan di permukaan air')],
      [L('Sodium', 'Natrium'), L('Moves quickly with a hissing sound', 'Bergerak laju dengan bunyi desis')],
      [L('Potassium', 'Kalium'), L('Moves very quickly and burns with a lilac flame', 'Bergerak sangat laju dan terbakar dengan nyalaan ungu')],
    ] } }),

  q('b4_8', '4.4', 'refresh', ['4.4 Sodium and Water', '4.4 Natrium dan Air'],
    ['A piece of sodium reacts with water. A few drops of phenolphthalein are then added and the solution turns **pink**, as in **Diagram 1**. Which substance causes the pink colour?', 'Seketul natrium bertindak balas dengan air. Beberapa titis fenolftalein ditambah dan larutan menjadi **merah jambu**, seperti dalam **Rajah 1**. Bahan manakah menyebabkan warna merah jambu?'],
    [
      ['Sodium hydroxide', 'Natrium hidroksida'],
      ['Hydrogen gas', 'Gas hidrogen'],
      ['Sodium oxide', 'Natrium oksida'],
      ['Sodium chloride', 'Natrium klorida'],
    ],
    [
      ['Phenolphthalein turns pink in an **alkali**.', 'Fenolftalein menjadi merah jambu dalam **alkali**.'],
      ['`2Na + 2H₂O → 2NaOH + H₂`', '`2Na + 2H₂O → 2NaOH + H₂`'],
    ],
    ['`2Na + 2H₂O → 2NaOH + H₂`. **Sodium hydroxide** is an **alkali**, which turns phenolphthalein **pink**. Hydrogen gas bubbles off; it does not colour the indicator.', '`2Na + 2H₂O → 2NaOH + H₂`. **Natrium hidroksida** ialah **alkali** yang menukarkan fenolftalein menjadi **merah jambu**. Gas hidrogen terbebas; ia tidak mewarnakan penunjuk.'],
    { figure: { kind: 'beakers', items: [{ liquid: '#F7B8D6', label: L('After the reaction', 'Selepas tindak balas') }] } }),

  /* ---------- 4.5 Group 17 ---------- */
  q('b4_9', '4.5', 'advance', ['4.5 Physical State of Halogens', '4.5 Keadaan Fizik Halogen'],
    ['**Table 1** shows three halogens at room temperature. Why does the physical state change from gas to solid down the group?', '**Jadual 1** menunjukkan tiga halogen pada suhu bilik. Mengapakah keadaan fizik berubah daripada gas kepada pepejal menuruni kumpulan?'],
    [
      ['Molecular size increases, so forces between molecules get stronger', 'Saiz molekul bertambah, jadi daya antara molekul semakin kuat'],
      ['The covalent bond inside each molecule gets stronger', 'Ikatan kovalen dalam setiap molekul semakin kuat'],
      ['The halogens become more reactive', 'Halogen menjadi lebih reaktif'],
      ['The halogens change from molecules into ions', 'Halogen berubah daripada molekul kepada ion'],
    ],
    [
      ['Melting and boiling separate **molecules**.', 'Peleburan dan pendidihan memisahkan **molekul**.'],
      ['I₂ molecules are much bigger than Cl₂ molecules.', 'Molekul I₂ jauh lebih besar daripada molekul Cl₂.'],
    ],
    ['Down Group 17 the **molecules get bigger**, so the **van der Waals forces** between them get **stronger**. Melting and boiling points rise: Cl₂ is a gas, Br₂ a liquid, I₂ a solid. Reactivity actually **decreases** down the group.', 'Menuruni Kumpulan 17 **molekul menjadi lebih besar**, jadi **daya van der Waals** antara molekul **semakin kuat**. Takat lebur dan takat didih meningkat: Cl₂ gas, Br₂ cecair, I₂ pepejal. Kereaktifan sebenarnya **berkurang** menuruni kumpulan.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Halogen', 'Halogen'), L('Physical state', 'Keadaan fizik'), L('Colour', 'Warna')], rows: [
      [L('Chlorine, Cl₂', 'Klorin, Cl₂'), L('Gas', 'Gas'), L('Greenish-yellow', 'Kuning kehijauan')],
      [L('Bromine, Br₂', 'Bromin, Br₂'), L('Liquid', 'Cecair'), L('Reddish-brown', 'Perang kemerahan')],
      [L('Iodine, I₂', 'Iodin, I₂'), L('Solid', 'Pepejal'), L('Purplish-black', 'Hitam keunguan')],
    ] } }),

  q('b4_10', '4.5', 'refresh', ['4.5 Chlorine Water', '4.5 Air Klorin'],
    ['**Table 1** shows what happens when blue litmus paper is dipped into chlorine water. Which substances cause the two changes?', '**Jadual 1** menunjukkan apa yang berlaku apabila kertas litmus biru dicelup ke dalam air klorin. Bahan manakah menyebabkan dua perubahan itu?'],
    [
      ['HCl turns it red; HOCl bleaches it white', 'HCl menukarkannya merah; HOCl melunturkannya menjadi putih'],
      ['Cl₂ turns it red; H₂O bleaches it white', 'Cl₂ menukarkannya merah; H₂O melunturkannya menjadi putih'],
      ['HOCl turns it red; HCl bleaches it white', 'HOCl menukarkannya merah; HCl melunturkannya menjadi putih'],
      ['NaCl turns it red; NaOCl bleaches it white', 'NaCl menukarkannya merah; NaOCl melunturkannya menjadi putih'],
    ],
    [
      ['`Cl₂ + H₂O ⇌ HCl + HOCl`', '`Cl₂ + H₂O ⇌ HCl + HOCl`'],
      ['One product is a strong acid, the other is a bleach.', 'Satu hasil ialah asid kuat, satu lagi peluntur.'],
    ],
    ['`Cl₂ + H₂O ⇌ HCl + HOCl`. Both are acids, so the paper turns **red**. **HOCl (hypochlorous acid)** is a **bleaching agent**, so the red then turns **white**.', '`Cl₂ + H₂O ⇌ HCl + HOCl`. Kedua-duanya asid, jadi kertas menjadi **merah**. **HOCl (asid hipoklorus)** ialah **agen peluntur**, jadi warna merah kemudian menjadi **putih**.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Test', 'Ujian'), L('Observation', 'Pemerhatian')], rows: [[L('Blue litmus paper dipped into chlorine water', 'Kertas litmus biru dicelup ke dalam air klorin'), L('Turns red, then white', 'Menjadi merah, kemudian putih')]] } }),

  /* ---------- 4.6 Period 3 ---------- */
  q('b4_11', '4.6', 'advance', ['4.6 Amphoteric Oxide', '4.6 Oksida Amfoterik'],
    ['**Table 1** shows how three oxides of Period 3 elements react. Which oxide could be **Y**?', '**Jadual 1** menunjukkan tindak balas tiga oksida unsur Kala 3. Oksida manakah mungkin **Y**?'],
    ['Al₂O₃', 'Na₂O', 'SO₂', 'MgO'],
    [
      ['Y reacts with **both** an acid and an alkali.', 'Y bertindak balas dengan **kedua-dua** asid dan alkali.'],
      ['That is called an **amphoteric** oxide.', 'Itu dipanggil oksida **amfoterik**.'],
    ],
    ['Y reacts with both HCl and NaOH, so it is **amphoteric**: **aluminium oxide, Al₂O₃**. X (acid only) is basic like Na₂O or MgO; Z (alkali only) is acidic like SO₂.', 'Y bertindak balas dengan HCl dan NaOH, jadi ia **amfoterik**: **aluminium oksida, Al₂O₃**. X (asid sahaja) ialah oksida bes seperti Na₂O atau MgO; Z (alkali sahaja) ialah oksida asid seperti SO₂.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Oxide', 'Oksida'), L('Reacts with HCl(aq)?', 'Bertindak balas dengan HCl(ak)?'), L('Reacts with NaOH(aq)?', 'Bertindak balas dengan NaOH(ak)?')], rows: [['X', YES, NO], ['Y', YES, YES], ['Z', NO, YES]] } }),

  q('b4_12', '4.6', 'refresh', ['4.6 Atomic Radius Across Period 3', '4.6 Jejari Atom Merentasi Kala 3'],
    ['**Diagram 1** shows the positions of elements J, K, L and M in Period 3. Which element has the **smallest atomic radius**?', '**Rajah 1** menunjukkan kedudukan unsur J, K, L dan M dalam Kala 3. Unsur manakah mempunyai **jejari atom paling kecil**?'],
    ['M', 'J', 'K', 'L'],
    [
      ['Across a period, the proton number **increases** but the number of shells stays the same.', 'Merentasi kala, nombor proton **bertambah** tetapi bilangan petala kekal sama.'],
      ['More protons pull the electrons closer.', 'Lebih banyak proton menarik elektron lebih dekat.'],
    ],
    ['Across Period 3 the **nuclear charge increases** while the shells stay the same, so electrons are pulled closer and the **atomic radius decreases**. M (Group 17) is furthest right, so it is the **smallest**.', 'Merentasi Kala 3 **cas nukleus bertambah** sedangkan bilangan petala sama, jadi elektron ditarik lebih dekat dan **jejari atom berkurang**. M (Kumpulan 17) paling kanan, jadi ia **paling kecil**.'],
    { figure: { kind: 'ptable', periods: 3, marks: [{ g: 1, p: 3, label: 'J' }, { g: 2, p: 3, label: 'K' }, { g: 14, p: 3, label: 'L' }, { g: 17, p: 3, label: 'M' }] } }),

  /* ---------- 4.7 Transition elements ---------- */
  q('b4_13', '4.7', 'refresh', ['4.7 Coloured Solutions', '4.7 Larutan Berwarna'],
    ['**Diagram 1** shows three solutions that contain ions of transition elements. Which special characteristic of transition elements does it show?', '**Rajah 1** menunjukkan tiga larutan yang mengandungi ion unsur peralihan. Ciri istimewa unsur peralihan manakah yang ditunjukkan?'],
    [
      ['They form coloured compounds', 'Membentuk sebatian berwarna'],
      ['They act as catalysts', 'Bertindak sebagai mangkin'],
      ['They have high melting points', 'Mempunyai takat lebur yang tinggi'],
      ['They conduct electricity', 'Mengkonduksi elektrik'],
    ],
    [
      ['Look at the colours of the solutions.', 'Lihat warna larutan itu.'],
      ['Group 1 and Group 2 compounds are usually white or colourless.', 'Sebatian Kumpulan 1 dan 2 biasanya putih atau tidak berwarna.'],
    ],
    ['Blue CuSO₄, purple KMnO₄ and orange K₂Cr₂O₇ all owe their colour to a **transition element** ion. Forming **coloured ions and compounds** is a special characteristic of transition elements.', 'CuSO₄ biru, KMnO₄ ungu dan K₂Cr₂O₇ jingga mendapat warna daripada ion **unsur peralihan**. Membentuk **ion dan sebatian berwarna** ialah ciri istimewa unsur peralihan.'],
    { figure: { kind: 'beakers', items: [
      { liquid: '#7FB2E5', label: 'CuSO₄(aq)' },
      { liquid: '#8E4DA8', label: 'KMnO₄(aq)' },
      { liquid: '#F29A3B', label: 'K₂Cr₂O₇(aq)' },
    ] } }),

  q('b4_14', '4.7', 'advance', ['4.7 Catalysts in Industry', '4.7 Mangkin dalam Industri'],
    ['**Table 1** shows three industrial processes. What is catalyst **X**?', '**Jadual 1** menunjukkan tiga proses industri. Apakah mangkin **X**?'],
    [
      ['Iron', 'Ferum'],
      ['Platinum', 'Platinum'],
      ['Nickel', 'Nikel'],
      ['Vanadium(V) oxide', 'Vanadium(V) oksida'],
    ],
    [
      ['The Haber process makes **ammonia**.', 'Proses Haber menghasilkan **ammonia**.'],
      ['V₂O₅ is used in the Contact process, and Pt in the Ostwald process.', 'V₂O₅ digunakan dalam proses Sentuh, dan Pt dalam proses Ostwald.'],
    ],
    ['The **Haber process** (`N₂ + 3H₂ ⇌ 2NH₃`) uses **iron** as the catalyst. Acting as a **catalyst** is a special characteristic of transition elements.', '**Proses Haber** (`N₂ + 3H₂ ⇌ 2NH₃`) menggunakan **ferum** sebagai mangkin. Bertindak sebagai **mangkin** ialah ciri istimewa unsur peralihan.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Process', 'Proses'), L('Product', 'Hasil'), L('Catalyst', 'Mangkin')], rows: [
      [L('Haber', 'Haber'), L('Ammonia', 'Ammonia'), 'X'],
      [L('Contact', 'Sentuh'), L('Sulphuric acid', 'Asid sulfurik'), 'V₂O₅'],
      [L('Ostwald', 'Ostwald'), L('Nitric acid', 'Asid nitrik'), 'Pt'],
    ] } }),
])

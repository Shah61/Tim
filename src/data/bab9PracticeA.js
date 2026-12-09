import { L } from './dsl.js'
import { q, ONSUM, eTable, MC, SC, TAB } from './bab9q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 1 — SUBTOPIC PRACTICE (part A)
   1.1 Oxidation and Reduction: b9_15 – b9_29
   1.2 Standard Electrode Potential: b9_30 – b9_44
   ================================================================ */

export const BAB9_PRACTICE_A = Object.fromEntries([
  /* ===================== 1.1 Oxidation and Reduction ===================== */
  q('b9_15', '1.1', 'refresh', ['1.1 Redox by Oxygen', '1.1 Redoks dari Segi Oksigen'],
    ['Magnesium burns in carbon dioxide: `2Mg + CO₂ → 2MgO + C`. Which substance is **oxidised**?', 'Magnesium terbakar dalam karbon dioksida: `2Mg + CO₂ → 2MgO + C`. Bahan manakah yang **dioksidakan**?'],
    [['Magnesium', 'Magnesium'], ['Carbon dioxide', 'Karbon dioksida'], ['Carbon', 'Karbon'], ['Magnesium oxide', 'Magnesium oksida']],
    [
      ['Oxidation is the gain of oxygen.', 'Pengoksidaan ialah penerimaan oksigen.'],
      ['Which reactant ends up joined to oxygen?', 'Bahan tindak balas manakah yang akhirnya bergabung dengan oksigen?'],
    ],
    ['Magnesium **gains oxygen** to become MgO, so magnesium is oxidised. Carbon dioxide **loses oxygen** to become carbon, so it is reduced and is the oxidising agent. Carbon and MgO are products, not substances being oxidised.', 'Magnesium **menerima oksigen** menjadi MgO, jadi magnesium dioksidakan. Karbon dioksida **kehilangan oksigen** menjadi karbon, jadi ia diturunkan dan ialah agen pengoksidaan. Karbon dan MgO ialah hasil tindak balas.']),

  q('b9_16', '1.1', 'refresh', ['1.1 Redox by Hydrogen', '1.1 Redoks dari Segi Hidrogen'],
    ['Consider the reaction `H₂S + Cl₂ → 2HCl + S`. Which statement is **correct**?', 'Pertimbangkan tindak balas `H₂S + Cl₂ → 2HCl + S`. Pernyataan manakah yang **betul**?'],
    [
      ['H₂S is oxidised because it loses hydrogen', 'H₂S dioksidakan kerana kehilangan hidrogen'],
      ['H₂S is reduced because it loses hydrogen', 'H₂S diturunkan kerana kehilangan hidrogen'],
      ['Cl₂ is oxidised because it gains hydrogen', 'Cl₂ dioksidakan kerana menerima hidrogen'],
      ['Cl₂ is the reducing agent', 'Cl₂ ialah agen penurunan'],
    ],
    [
      ['Loss of hydrogen is oxidation; gain of hydrogen is reduction.', 'Kehilangan hidrogen ialah pengoksidaan; penerimaan hidrogen ialah penurunan.'],
      ['Follow the hydrogen atoms from H₂S.', 'Ikuti atom hidrogen daripada H₂S.'],
    ],
    ['H₂S **loses hydrogen** to become sulphur, so H₂S is **oxidised** (it is the reducing agent). Cl₂ **gains hydrogen** to become HCl, so chlorine is reduced and is the oxidising agent.', 'H₂S **kehilangan hidrogen** menjadi sulfur, jadi H₂S **dioksidakan** (ia agen penurunan). Cl₂ **menerima hidrogen** menjadi HCl, jadi klorin diturunkan dan ialah agen pengoksidaan.']),

  q('b9_17', '1.1', 'refresh', ['1.1 Redox by Electrons', '1.1 Redoks dari Segi Elektron'],
    ['In terms of electron transfer, **reduction** is', 'Dari segi pemindahan elektron, **penurunan** ialah'],
    [['the gain of electrons', 'penerimaan elektron'], ['the loss of electrons', 'kehilangan elektron'], ['the gain of oxygen', 'penerimaan oksigen'], ['the loss of hydrogen', 'kehilangan hidrogen']],
    [
      ['Think of Cu²⁺ + 2e⁻ → Cu.', 'Fikirkan Cu²⁺ + 2e⁻ → Cu.'],
      ['Reduction lowers the oxidation number.', 'Penurunan merendahkan nombor pengoksidaan.'],
    ],
    ['Reduction is the **gain of electrons**, which lowers the oxidation number (Cu²⁺ + 2e⁻ → Cu). Loss of electrons, gain of oxygen and loss of hydrogen all describe **oxidation**.', 'Penurunan ialah **penerimaan elektron**, yang merendahkan nombor pengoksidaan (Cu²⁺ + 2e⁻ → Cu). Kehilangan elektron, penerimaan oksigen dan kehilangan hidrogen semuanya menerangkan **pengoksidaan**.']),

  q('b9_18', '1.1', 'refresh', ['1.1 Oxidation Number', '1.1 Nombor Pengoksidaan'],
    ['What is the oxidation number of **sulphur** in sulphur trioxide, SO₃?', 'Apakah nombor pengoksidaan **sulfur** dalam sulfur trioksida, SO₃?'],
    ['+6', '+3', '+4', '−2'],
    [
      ['Oxygen in a compound is usually −2.', 'Oksigen dalam sebatian biasanya −2.'],
      ['SO₃ is neutral, so the oxidation numbers add up to 0.', 'SO₃ neutral, jadi jumlah nombor pengoksidaan ialah 0.'],
    ],
    ['Let S = x. Three oxygens give 3(−2) = −6. x + (−6) = 0, so **x = +6**. +4 is sulphur in SO₂, a common mix-up.', 'Biar S = x. Tiga oksigen memberikan 3(−2) = −6. x + (−6) = 0, jadi **x = +6**. +4 ialah sulfur dalam SO₂, satu kekeliruan biasa.'],
    {
      math: [{ expr: ONSUM }],
      work: [
        { label: L('Write the sum', 'Tulis jumlahnya'), expr: 'x + 3(−2) = 0' },
        { label: L('Solve', 'Selesaikan'), expr: 'x = +6' },
      ],
    }),

  q('b9_19', '1.1', 'advance', ['1.1 Oxidation Number in an Ion', '1.1 Nombor Pengoksidaan dalam Ion'],
    ['What is the oxidation number of **chromium** in the dichromate(VI) ion, Cr₂O₇²⁻?', 'Apakah nombor pengoksidaan **kromium** dalam ion dikromat(VI), Cr₂O₇²⁻?'],
    ['+6', '+12', '+7', '+3'],
    [
      ['The sum equals the charge on the ion, −2.', 'Jumlahnya sama dengan cas ion, −2.'],
      ['There are two chromium atoms.', 'Terdapat dua atom kromium.'],
    ],
    ['2x + 7(−2) = −2, so 2x = +12 and **x = +6**, matching the Roman numeral in "dichromate(VI)". +12 is the total for both Cr atoms. +3 is chromium after it is reduced to Cr³⁺.', '2x + 7(−2) = −2, jadi 2x = +12 dan **x = +6**, sepadan dengan angka Roman dalam "dikromat(VI)". +12 ialah jumlah bagi kedua-dua atom Cr. +3 ialah kromium selepas diturunkan kepada Cr³⁺.'],
    {
      math: [{ expr: ONSUM }],
      work: [
        { label: L('Write the sum', 'Tulis jumlahnya'), expr: '2x + 7(−2) = −2' },
        { label: L('Rearrange', 'Susun semula'), expr: '2x = −2 + 14 = +12' },
        { label: L('Divide by 2', 'Bahagi dengan 2'), expr: 'x = +6' },
      ],
    }),

  q('b9_20', '1.1', 'refresh', ['1.1 IUPAC Names', '1.1 Nama IUPAC'],
    ['What is the IUPAC name of **KMnO₄**?', 'Apakah nama IUPAC bagi **KMnO₄**?'],
    [['Potassium manganate(VII)', 'Kalium manganat(VII)'], ['Potassium manganate(IV)', 'Kalium manganat(IV)'], ['Potassium manganese(VII) oxide', 'Kalium mangan(VII) oksida'], ['Potassium manganate(II)', 'Kalium manganat(II)']],
    [
      ['Find the oxidation number of Mn first.', 'Cari nombor pengoksidaan Mn dahulu.'],
      ['+1 + x + 4(−2) = 0', '+1 + x + 4(−2) = 0'],
    ],
    ['+1 + x − 8 = 0, so Mn = **+7**. The anion MnO₄⁻ is named **manganate(VII)**, giving **potassium manganate(VII)**. Manganese(IV) is found in MnO₂, manganese(IV) oxide.', '+1 + x − 8 = 0, jadi Mn = **+7**. Anion MnO₄⁻ dinamakan **manganat(VII)**, jadi **kalium manganat(VII)**. Mangan(IV) terdapat dalam MnO₂, mangan(IV) oksida.']),

  q('b9_21', '1.1', 'refresh', ['1.1 Roman Numerals in Names', '1.1 Angka Roman dalam Nama'],
    ['Which compound is named **correctly**?', 'Sebatian manakah yang dinamakan dengan **betul**?'],
    [
      ['Fe(NO₃)₂: iron(II) nitrate', 'Fe(NO₃)₂: ferum(II) nitrat'],
      ['CrCl₃: chromium(II) chloride', 'CrCl₃: kromium(II) klorida'],
      ['Mg(NO₃)₂: magnesium(II) nitrate', 'Mg(NO₃)₂: magnesium(II) nitrat'],
      ['MnO₂: manganese(II) oxide', 'MnO₂: mangan(II) oksida'],
    ],
    [
      ['Roman numerals are used only for elements with more than one oxidation number.', 'Angka Roman hanya digunakan bagi unsur yang mempunyai lebih daripada satu nombor pengoksidaan.'],
      ['Nitrate is −1 and chloride is −1.', 'Nitrat ialah −1 dan klorida ialah −1.'],
    ],
    ['In Fe(NO₃)₂, Fe = +2, so **iron(II) nitrate** is correct. CrCl₃ is chromium(**III**) chloride and MnO₂ is manganese(**IV**) oxide. Magnesium only forms +2, so it needs **no** Roman numeral: magnesium nitrate.', 'Dalam Fe(NO₃)₂, Fe = +2, jadi **ferum(II) nitrat** betul. CrCl₃ ialah kromium(**III**) klorida dan MnO₂ ialah mangan(**IV**) oksida. Magnesium hanya membentuk +2, jadi **tidak** memerlukan angka Roman: magnesium nitrat.']),

  q('b9_22', '1.1', 'refresh', ['1.1 Oxidising Agent', '1.1 Agen Pengoksidaan'],
    ['Zinc is added to copper(II) sulphate solution: `Zn + CuSO₄ → ZnSO₄ + Cu`. What is the **oxidising agent**?', 'Zink ditambah kepada larutan kuprum(II) sulfat: `Zn + CuSO₄ → ZnSO₄ + Cu`. Apakah **agen pengoksidaan**?'],
    [['Cu²⁺ ion', 'Ion Cu²⁺'], ['Zn atom', 'Atom Zn'], ['Zn²⁺ ion', 'Ion Zn²⁺'], ['SO₄²⁻ ion', 'Ion SO₄²⁻']],
    [
      ['The oxidising agent is the substance that is reduced.', 'Agen pengoksidaan ialah bahan yang diturunkan.'],
      ['Which species gains electrons?', 'Spesies manakah yang menerima elektron?'],
    ],
    ['Cu²⁺ + 2e⁻ → Cu: copper(II) ions **gain electrons** (reduced), so Cu²⁺ is the **oxidising agent**: it oxidises zinc. Zinc loses electrons and is the reducing agent. SO₄²⁻ is a spectator ion.', 'Cu²⁺ + 2e⁻ → Cu: ion kuprum(II) **menerima elektron** (diturunkan), jadi Cu²⁺ ialah **agen pengoksidaan**: ia mengoksidakan zink. Zink kehilangan elektron dan ialah agen penurunan. SO₄²⁻ ialah ion penonton.']),

  q('b9_23', '1.1', 'refresh', ['1.1 Common Reducing Agents', '1.1 Agen Penurunan Biasa'],
    ['Which substance is commonly used as a **reducing agent** in the laboratory?', 'Bahan manakah yang biasa digunakan sebagai **agen penurunan** dalam makmal?'],
    [['Potassium iodide solution', 'Larutan kalium iodida'], ['Acidified potassium manganate(VII) solution', 'Larutan kalium manganat(VII) berasid'], ['Acidified potassium dichromate(VI) solution', 'Larutan kalium dikromat(VI) berasid'], ['Chlorine water', 'Air klorin']],
    [
      ['A reducing agent gives away electrons.', 'Agen penurunan memberikan elektron.'],
      ['Which one contains an ion that can easily lose electrons?', 'Yang manakah mengandungi ion yang mudah kehilangan elektron?'],
    ],
    ['Iodide ions lose electrons easily (2I⁻ → I₂ + 2e⁻), so **potassium iodide** is a reducing agent, like KBr, FeSO₄, Zn and SO₂ in Table 1.2. Acidified KMnO₄, acidified K₂Cr₂O₇ and chlorine water are **oxidising** agents (Table 1.1).', 'Ion iodida mudah kehilangan elektron (2I⁻ → I₂ + 2e⁻), jadi **kalium iodida** ialah agen penurunan, seperti KBr, FeSO₄, Zn dan SO₂ dalam Jadual 1.2. KMnO₄ berasid, K₂Cr₂O₇ berasid dan air klorin ialah agen **pengoksidaan** (Jadual 1.1).']),

  q('b9_24', '1.1', 'refresh', ['1.1 Fe²⁺ to Fe³⁺', '1.1 Fe²⁺ kepada Fe³⁺'],
    ['**Diagram 1** shows bromine water being added to freshly prepared iron(II) sulphate solution, which is then warmed. Which observation shows that **Fe²⁺ ions are oxidised**?', '**Rajah 1** menunjukkan air bromin ditambah kepada larutan ferum(II) sulfat yang baru disediakan, kemudian dipanaskan. Pemerhatian manakah yang menunjukkan **ion Fe²⁺ dioksidakan**?'],
    [
      ['The pale green solution turns yellowish-brown', 'Larutan hijau pucat menjadi perang kekuningan'],
      ['The yellowish-brown solution turns pale green', 'Larutan perang kekuningan menjadi hijau pucat'],
      ['A grey solid is deposited', 'Pepejal kelabu terenap'],
      ['The solution turns purple', 'Larutan menjadi ungu'],
    ],
    [
      ['Fe²⁺(aq) is pale green; Fe³⁺(aq) is yellowish-brown.', 'Fe²⁺(ak) berwarna hijau pucat; Fe³⁺(ak) berwarna perang kekuningan.'],
      ['Oxidation changes Fe²⁺ into Fe³⁺.', 'Pengoksidaan menukar Fe²⁺ kepada Fe³⁺.'],
    ],
    ['Bromine water is the oxidising agent: Br₂ + 2Fe²⁺ → 2Br⁻ + 2Fe³⁺. Fe²⁺ (pale green) becomes Fe³⁺ (**yellowish-brown**). The reverse colour change happens when zinc powder reduces Fe³⁺ back to Fe²⁺. Adding NaOH afterwards gives a brown precipitate, confirming Fe³⁺.', 'Air bromin ialah agen pengoksidaan: Br₂ + 2Fe²⁺ → 2Br⁻ + 2Fe³⁺. Fe²⁺ (hijau pucat) menjadi Fe³⁺ (**perang kekuningan**). Perubahan warna sebaliknya berlaku apabila serbuk zink menurunkan Fe³⁺ kepada Fe²⁺. Penambahan NaOH selepas itu memberikan mendakan perang, mengesahkan Fe³⁺.'],
    {
      figure: {
        kind: 'tubes',
        items: [
          { top: L('Bromine water', 'Air bromin'), liquid: SC.green, caption: ['FeSO₄(aq)', L('(before)', '(sebelum)')] },
          { liquid: '#E7B96A', caption: L('After warming', 'Selepas dipanaskan') },
        ],
      },
    }),

  q('b9_25', '1.1', 'advance', ['1.1 Fe³⁺ to Fe²⁺', '1.1 Fe³⁺ kepada Fe²⁺'],
    ['Zinc powder is added to iron(III) chloride solution, warmed and filtered. **Diagram 1** shows sodium hydroxide solution added to the filtrate. Which observation **confirms Fe²⁺ ions** were formed?', 'Serbuk zink ditambah kepada larutan ferum(III) klorida, dipanaskan dan dituras. **Rajah 1** menunjukkan larutan natrium hidroksida ditambah kepada hasil turasan. Pemerhatian manakah yang **mengesahkan ion Fe²⁺** terbentuk?'],
    [
      ['A green precipitate forms', 'Mendakan hijau terbentuk'],
      ['A brown precipitate forms', 'Mendakan perang terbentuk'],
      ['A white precipitate forms', 'Mendakan putih terbentuk'],
      ['A blue precipitate forms', 'Mendakan biru terbentuk'],
    ],
    [
      ['Fe(OH)₂ and Fe(OH)₃ have different colours.', 'Fe(OH)₂ dan Fe(OH)₃ mempunyai warna yang berbeza.'],
      ['Zinc reduces Fe³⁺. What is the product?', 'Zink menurunkan Fe³⁺. Apakah hasilnya?'],
    ],
    ['Zinc is the reducing agent: Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺. With NaOH, Fe²⁺ gives a **green precipitate** of Fe(OH)₂. A brown precipitate would mean Fe³⁺ was still present. Zn²⁺ gives a white precipitate, but the question asks for the test for Fe²⁺.', 'Zink ialah agen penurunan: Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺. Dengan NaOH, Fe²⁺ memberikan **mendakan hijau** Fe(OH)₂. Mendakan perang bermaksud Fe³⁺ masih ada. Zn²⁺ memberikan mendakan putih, tetapi soalan ini meminta ujian bagi Fe²⁺.'],
    {
      figure: {
        kind: 'tubes',
        items: [
          { top: 'NaOH(aq)', liquid: '#EAF2E2', ppt: '#7FA35B', caption: L('Filtrate', 'Hasil turasan') },
        ],
      },
    }),

  q('b9_26', '1.1', 'refresh', ['1.1 Displacement of Metal', '1.1 Penyesaran Logam'],
    ['**Diagram 1** shows a zinc strip placed in copper(II) nitrate solution. What is **observed** after some time?', '**Rajah 1** menunjukkan kepingan zink dimasukkan ke dalam larutan kuprum(II) nitrat. Apakah yang **diperhatikan** selepas beberapa ketika?'],
    [
      ['The blue colour becomes paler and a brown solid is deposited', 'Warna biru menjadi pucat dan pepejal perang terenap'],
      ['The solution turns blue and a grey solid is deposited', 'Larutan menjadi biru dan pepejal kelabu terenap'],
      ['Bubbles of colourless gas are released', 'Gelembung gas tidak berwarna terbebas'],
      ['No change, because zinc is less electropositive than copper', 'Tiada perubahan, kerana zink kurang elektropositif daripada kuprum'],
    ],
    [
      ['Zinc is above copper in the electrochemical series.', 'Zink berada di atas kuprum dalam siri elektrokimia.'],
      ['What colour is copper metal? What happens to the Cu²⁺ ions?', 'Apakah warna logam kuprum? Apakah yang berlaku kepada ion Cu²⁺?'],
    ],
    ['Zn + Cu²⁺ → Zn²⁺ + Cu. Zinc displaces copper: Cu²⁺ ions are reduced to **brown copper metal**, so the **blue colour fades**. The zinc strip becomes thinner as it dissolves as colourless Zn²⁺ ions.', 'Zn + Cu²⁺ → Zn²⁺ + Cu. Zink menyesarkan kuprum: ion Cu²⁺ diturunkan kepada **logam kuprum perang**, jadi **warna biru semakin pudar**. Kepingan zink menipis kerana melarut sebagai ion Zn²⁺ tanpa warna.'],
    {
      figure: {
        kind: 'tubes',
        items: [{ strip: MC.Zn, liquid: SC.blue, caption: ['Cu(NO₃)₂(aq)', L('+ zinc strip', '+ kepingan zink')] }],
      },
    }),

  q('b9_27', '1.1', 'advance', ['1.1 Identify the Metal Ion', '1.1 Kenal Pasti Ion Logam'],
    ['**Diagram 1** shows a lead strip in a solution of X(NO₃)₂. After some time, a **brown solid** is deposited on the lead strip. What is X?', '**Rajah 1** menunjukkan kepingan plumbum dalam larutan X(NO₃)₂. Selepas beberapa ketika, **pepejal perang** terenap pada kepingan plumbum. Apakah X?'],
    [['Copper', 'Kuprum'], ['Zinc', 'Zink'], ['Magnesium', 'Magnesium'], ['Iron', 'Ferum']],
    [
      ['Lead can only displace a metal below it in the electrochemical series.', 'Plumbum hanya boleh menyesarkan logam di bawahnya dalam siri elektrokimia.'],
      ['Which of these metals is brown?', 'Antara logam ini, yang manakah berwarna perang?'],
    ],
    ['Lead displaces X, so X is **less electropositive** than lead. Of the options, only **copper** is below lead, and copper metal is **brown**: Pb + Cu²⁺ → Pb²⁺ + Cu. Zinc, magnesium and iron are all above lead, so lead cannot displace them.', 'Plumbum menyesarkan X, jadi X **kurang elektropositif** daripada plumbum. Antara pilihan, hanya **kuprum** berada di bawah plumbum, dan logam kuprum berwarna **perang**: Pb + Cu²⁺ → Pb²⁺ + Cu. Zink, magnesium dan ferum semuanya di atas plumbum, jadi plumbum tidak dapat menyesarkannya.'],
    {
      figure: {
        kind: 'tubes',
        items: [{ strip: MC.Pb, liquid: '#E3EDF0', caption: ['X(NO₃)₂(aq)', L('+ lead strip', '+ kepingan plumbum')] }],
      },
    }),

  q('b9_28', '1.1', 'advance', ['1.1 Halogen and Iodide', '1.1 Halogen dan Iodida'],
    ['Bromine water is added to sodium iodide solution and shaken with 1,1,1-trichloroethane. **Diagram 1** shows that the lower layer turns **purple**. Which half-equation shows the **oxidation**?', 'Air bromin ditambah kepada larutan natrium iodida dan digoncang dengan 1,1,1-trikloroetana. **Rajah 1** menunjukkan lapisan bawah menjadi **ungu**. Persamaan setengah manakah yang menunjukkan **pengoksidaan**?'],
    ['2I⁻ → I₂ + 2e⁻', 'Br₂ + 2e⁻ → 2Br⁻', 'I₂ + 2e⁻ → 2I⁻', '2Br⁻ → Br₂ + 2e⁻'],
    [
      ['Iodine dissolves in 1,1,1-trichloroethane to give a purple colour.', 'Iodin larut dalam 1,1,1-trikloroetana dan memberikan warna ungu.'],
      ['Oxidation is the loss of electrons.', 'Pengoksidaan ialah kehilangan elektron.'],
    ],
    ['Bromine is a stronger oxidising agent than iodine, so Br₂ + 2I⁻ → 2Br⁻ + I₂. Iodide ions **lose electrons**: **2I⁻ → I₂ + 2e⁻** (oxidation). Br₂ + 2e⁻ → 2Br⁻ is the reduction half. The purple layer is iodine in the organic solvent.', 'Bromin ialah agen pengoksidaan yang lebih kuat daripada iodin, jadi Br₂ + 2I⁻ → 2Br⁻ + I₂. Ion iodida **kehilangan elektron**: **2I⁻ → I₂ + 2e⁻** (pengoksidaan). Br₂ + 2e⁻ → 2Br⁻ ialah setengah penurunan. Lapisan ungu ialah iodin dalam pelarut organik.'],
    {
      figure: {
        kind: 'tubes',
        items: [{ top: L('Bromine water', 'Air bromin'), layers: ['#F3E6C4', '#8E4FB0'], caption: ['NaI(aq) +', 'CH₃CCl₃'] }],
      },
    }),

  q('b9_29', '1.1', 'advance', ['1.1 Change in Oxidation Number', '1.1 Perubahan Nombor Pengoksidaan'],
    ['Sulphur dioxide reacts with iodine: `I₂ + SO₂ + 2H₂O → 2HI + H₂SO₄`. What is the **change in the oxidation number of sulphur**?', 'Sulfur dioksida bertindak balas dengan iodin: `I₂ + SO₂ + 2H₂O → 2HI + H₂SO₄`. Apakah **perubahan nombor pengoksidaan sulfur**?'],
    [['+4 to +6', '+4 kepada +6'], ['+2 to +6', '+2 kepada +6'], ['+6 to +4', '+6 kepada +4'], ['0 to +6', '0 kepada +6']],
    [
      ['Find S in SO₂, then S in H₂SO₄.', 'Cari S dalam SO₂, kemudian S dalam H₂SO₄.'],
      ['In H₂SO₄: 2(+1) + x + 4(−2) = 0.', 'Dalam H₂SO₄: 2(+1) + x + 4(−2) = 0.'],
    ],
    ['In SO₂, x + 2(−2) = 0, so S = **+4**. In H₂SO₄, 2 + x − 8 = 0, so S = **+6**. The oxidation number **rises from +4 to +6**, so SO₂ is oxidised and acts as the reducing agent. Iodine goes from 0 to −1 (reduced).', 'Dalam SO₂, x + 2(−2) = 0, jadi S = **+4**. Dalam H₂SO₄, 2 + x − 8 = 0, jadi S = **+6**. Nombor pengoksidaan **naik daripada +4 kepada +6**, jadi SO₂ dioksidakan dan bertindak sebagai agen penurunan. Iodin berubah daripada 0 kepada −1 (diturunkan).'],
    {
      math: [{ expr: ONSUM }],
      work: [
        { label: L('S in SO₂', 'S dalam SO₂'), expr: 'x + 2(−2) = 0 → x = +4' },
        { label: L('S in H₂SO₄', 'S dalam H₂SO₄'), expr: '2(+1) + x + 4(−2) = 0 → x = +6' },
        { label: L('Compare', 'Bandingkan'), expr: L('+4 → +6: oxidised', '+4 → +6: dioksidakan') },
      ],
    }),

  /* ===================== 1.2 Standard Electrode Potential ===================== */
  q('b9_30', '1.2', 'refresh', ['1.2 Standard Conditions', '1.2 Keadaan Piawai'],
    ['Which of the following is **not** a standard condition for measuring standard electrode potential?', 'Antara berikut, yang manakah **bukan** keadaan piawai untuk mengukur keupayaan elektrod piawai?'],
    [
      ['Temperature of 0 °C', 'Suhu 0 °C'],
      ['Concentration of ions of 1.0 mol dm⁻³', 'Kepekatan ion 1.0 mol dm⁻³'],
      ['Gas pressure of 1 atm', 'Tekanan gas 1 atm'],
      ['Platinum used as the inert electrode', 'Platinum digunakan sebagai elektrod lengai'],
    ],
    [
      ['Standard temperature here is room temperature, not freezing.', 'Suhu piawai di sini ialah suhu bilik, bukan takat beku.'],
      ['It is 298 K.', 'Ia ialah 298 K.'],
    ],
    ['Standard conditions are: ion concentration **1.0 mol dm⁻³**, gas pressure **1 atm (101 kPa)**, temperature **25 °C (298 K)** and **platinum** as the inert electrode where needed. 0 °C is wrong.', 'Keadaan piawai ialah: kepekatan ion **1.0 mol dm⁻³**, tekanan gas **1 atm (101 kPa)**, suhu **25 °C (298 K)** dan **platinum** sebagai elektrod lengai jika perlu. 0 °C adalah salah.']),

  q('b9_31', '1.2', 'refresh', ['1.2 Standard Hydrogen Electrode', '1.2 Elektrod Hidrogen Piawai'],
    ['What is the standard electrode potential given to the **standard hydrogen electrode**?', 'Apakah keupayaan elektrod piawai yang diberikan kepada **elektrod hidrogen piawai**?'],
    ['0.00 V', '+1.00 V', '−1.00 V', '+0.34 V'],
    [
      ['It is the reference that every other half-cell is compared with.', 'Ia rujukan yang dibandingkan dengan semua sel setengah lain.'],
      ['2H⁺ + 2e⁻ ⇌ H₂', '2H⁺ + 2e⁻ ⇌ H₂'],
    ],
    ['The standard hydrogen electrode (H⁺ 1.0 mol dm⁻³, H₂ at 1 atm, 25 °C, platinum electrode) is the reference and is given **E° = 0.00 V**. Every other E° value is measured against it. +0.34 V belongs to Cu²⁺/Cu.', 'Elektrod hidrogen piawai (H⁺ 1.0 mol dm⁻³, H₂ pada 1 atm, 25 °C, elektrod platinum) ialah rujukan dan diberi **E° = 0.00 V**. Semua nilai E° lain diukur berbanding dengannya. +0.34 V ialah bagi Cu²⁺/Cu.']),

  q('b9_32', '1.2', 'refresh', ['1.2 Why Platinum?', '1.2 Mengapa Platinum?'],
    ['Why is **platinum** used as the electrode in the standard hydrogen electrode?', 'Mengapakah **platinum** digunakan sebagai elektrod dalam elektrod hidrogen piawai?'],
    [
      ['It is inert and conducts electricity', 'Ia lengai dan mengkonduksikan elektrik'],
      ['It reacts with hydrogen gas to form H⁺ ions', 'Ia bertindak balas dengan gas hidrogen membentuk ion H⁺'],
      ['It is the most electropositive metal', 'Ia logam paling elektropositif'],
      ['It gives the cell a voltage of 1.00 V', 'Ia memberikan sel voltan 1.00 V'],
    ],
    [
      ['Hydrogen gas cannot be a solid electrode on its own.', 'Gas hidrogen tidak boleh menjadi elektrod pepejal dengan sendirinya.'],
      ['The electrode must carry electrons without taking part in the reaction.', 'Elektrod mesti membawa elektron tanpa terlibat dalam tindak balas.'],
    ],
    ['Hydrogen is a gas, so a solid surface is needed to carry electrons in and out. Platinum is **inert** (it does not react) and is a **good conductor**, so it only provides a surface for 2H⁺ + 2e⁻ ⇌ H₂. Platinum is not electropositive at all.', 'Hidrogen ialah gas, jadi permukaan pepejal diperlukan untuk membawa elektron masuk dan keluar. Platinum **lengai** (tidak bertindak balas) dan **konduktor yang baik**, jadi ia hanya menyediakan permukaan untuk 2H⁺ + 2e⁻ ⇌ H₂. Platinum langsung tidak elektropositif.']),

  q('b9_33', '1.2', 'refresh', ['1.2 Strongest Reducing Agent', '1.2 Agen Penurunan Paling Kuat'],
    ['Based on **Table 1**, which is the **strongest reducing agent**?', 'Berdasarkan **Jadual 1**, yang manakah **agen penurunan paling kuat**?'],
    ['Mg', 'Ag', 'Cu', 'Zn'],
    [
      ['A reducing agent loses electrons.', 'Agen penurunan kehilangan elektron.'],
      ['The more negative the E°, the more easily the metal loses electrons.', 'Lebih negatif E°, lebih mudah logam itu kehilangan elektron.'],
    ],
    ['Mg has the **most negative E° (−2.38 V)**, so magnesium atoms lose electrons most easily: Mg is the **strongest reducing agent**. Ag (+0.80 V) is the weakest reducing agent, and Ag⁺ is the strongest oxidising agent in the table.', 'Mg mempunyai **E° paling negatif (−2.38 V)**, jadi atom magnesium paling mudah kehilangan elektron: Mg ialah **agen penurunan paling kuat**. Ag (+0.80 V) ialah agen penurunan paling lemah, dan Ag⁺ ialah agen pengoksidaan paling kuat dalam jadual.'],
    { figure: eTable(['Mg', 'Zn', 'Cu', 'Ag']) }),

  q('b9_34', '1.2', 'refresh', ['1.2 Strongest Oxidising Agent', '1.2 Agen Pengoksidaan Paling Kuat'],
    ['Based on **Table 1**, which is the **strongest oxidising agent**?', 'Berdasarkan **Jadual 1**, yang manakah **agen pengoksidaan paling kuat**?'],
    ['Cl₂', 'I₂', 'Br₂', 'Fe³⁺'],
    [
      ['An oxidising agent gains electrons.', 'Agen pengoksidaan menerima elektron.'],
      ['The more positive the E°, the more easily electrons are gained.', 'Lebih positif E°, lebih mudah elektron diterima.'],
    ],
    ['Cl₂ has the **most positive E° (+1.36 V)**, so chlorine gains electrons most easily: it is the **strongest oxidising agent**. Oxidising strength in the table: Cl₂ > Br₂ > Fe³⁺ > I₂.', 'Cl₂ mempunyai **E° paling positif (+1.36 V)**, jadi klorin paling mudah menerima elektron: ia **agen pengoksidaan paling kuat**. Kekuatan agen pengoksidaan dalam jadual: Cl₂ > Br₂ > Fe³⁺ > I₂.'],
    { figure: eTable(['I2', 'Fe3', 'Br2', 'Cl2']) }),

  q('b9_35', '1.2', 'refresh', ['1.2 Copper in Silver Nitrate', '1.2 Kuprum dalam Argentum Nitrat'],
    ['A copper strip is put into silver nitrate solution. A reaction occurs. Which statement **explains** why?', 'Kepingan kuprum dimasukkan ke dalam larutan argentum nitrat. Tindak balas berlaku. Pernyataan manakah yang **menerangkan** sebabnya?'],
    [
      ['E° of Ag⁺/Ag is more positive than E° of Cu²⁺/Cu, so Ag⁺ is a stronger oxidising agent', 'E° Ag⁺/Ag lebih positif daripada E° Cu²⁺/Cu, jadi Ag⁺ ialah agen pengoksidaan yang lebih kuat'],
      ['E° of Ag⁺/Ag is more negative than E° of Cu²⁺/Cu, so Ag is a stronger reducing agent', 'E° Ag⁺/Ag lebih negatif daripada E° Cu²⁺/Cu, jadi Ag ialah agen penurunan yang lebih kuat'],
      ['Copper is less electropositive than silver', 'Kuprum kurang elektropositif daripada argentum'],
      ['Nitrate ions oxidise copper atoms', 'Ion nitrat mengoksidakan atom kuprum'],
    ],
    [
      ['E°(Ag⁺/Ag) = +0.80 V; E°(Cu²⁺/Cu) = +0.34 V.', 'E°(Ag⁺/Ag) = +0.80 V; E°(Cu²⁺/Cu) = +0.34 V.'],
      ['The more positive half-cell is reduced.', 'Sel setengah yang lebih positif diturunkan.'],
    ],
    ['+0.80 V is more positive than +0.34 V, so **Ag⁺ is the stronger oxidising agent** and Cu is the stronger reducing agent: Cu + 2Ag⁺ → Cu²⁺ + 2Ag. The colourless solution turns blue and grey silver is deposited. Copper is **more** electropositive than silver, not less.', '+0.80 V lebih positif daripada +0.34 V, jadi **Ag⁺ ialah agen pengoksidaan yang lebih kuat** dan Cu ialah agen penurunan yang lebih kuat: Cu + 2Ag⁺ → Cu²⁺ + 2Ag. Larutan tidak berwarna menjadi biru dan argentum kelabu terenap. Kuprum **lebih** elektropositif daripada argentum.']),

  q('b9_36', '1.2', 'advance', ['1.2 No Reaction', '1.2 Tiada Tindak Balas'],
    ['A copper strip is put into magnesium nitrate solution. **No change** is observed. Why?', 'Kepingan kuprum dimasukkan ke dalam larutan magnesium nitrat. **Tiada perubahan** diperhatikan. Mengapa?'],
    [
      ['Copper is a weaker reducing agent than magnesium, so it cannot reduce Mg²⁺ ions', 'Kuprum ialah agen penurunan yang lebih lemah daripada magnesium, jadi tidak dapat menurunkan ion Mg²⁺'],
      ['Mg²⁺ ions are a stronger oxidising agent than Cu²⁺ ions', 'Ion Mg²⁺ ialah agen pengoksidaan yang lebih kuat daripada ion Cu²⁺'],
      ['Copper has a more negative E° value than magnesium', 'Kuprum mempunyai nilai E° lebih negatif daripada magnesium'],
      ['The concentration of the solution is too low', 'Kepekatan larutan terlalu rendah'],
    ],
    [
      ['E°(Mg²⁺/Mg) = −2.38 V; E°(Cu²⁺/Cu) = +0.34 V.', 'E°(Mg²⁺/Mg) = −2.38 V; E°(Cu²⁺/Cu) = +0.34 V.'],
      ['For a reaction, the metal must be a stronger reducing agent than the metal of the ion.', 'Untuk tindak balas, logam mesti agen penurunan yang lebih kuat daripada logam bagi ion itu.'],
    ],
    ['Copper (+0.34 V) has a **more positive** E° than magnesium (−2.38 V), so copper is the **weaker reducing agent** and cannot give electrons to Mg²⁺. Mg²⁺ is actually a very weak oxidising agent, weaker than Cu²⁺.', 'Kuprum (+0.34 V) mempunyai E° **lebih positif** daripada magnesium (−2.38 V), jadi kuprum ialah **agen penurunan yang lebih lemah** dan tidak dapat memberikan elektron kepada Mg²⁺. Mg²⁺ sebenarnya agen pengoksidaan yang sangat lemah, lebih lemah daripada Cu²⁺.']),

  q('b9_37', '1.2', 'advance', ['1.2 Ranking Reducing Agents', '1.2 Menyusun Agen Penurunan'],
    ['**Table 1** shows the standard electrode potentials of metals P, Q and R. Which arrangement shows the metals in order of **increasing strength as reducing agents**?', '**Jadual 1** menunjukkan keupayaan elektrod piawai bagi logam P, Q dan R. Susunan manakah yang menunjukkan logam mengikut **kekuatan agen penurunan menaik**?'],
    ['Q, P, R', 'R, P, Q', 'P, Q, R', 'Q, R, P'],
    [
      ['More negative E° means a stronger reducing agent.', 'E° lebih negatif bermaksud agen penurunan lebih kuat.'],
      ['Start with the most positive value.', 'Mulakan dengan nilai paling positif.'],
    ],
    ['The weakest reducing agent has the most positive E°: Q (+0.34 V), then P (−0.25 V), then R (−2.38 V), the strongest. Increasing strength: **Q, P, R**.', 'Agen penurunan paling lemah mempunyai E° paling positif: Q (+0.34 V), kemudian P (−0.25 V), kemudian R (−2.38 V), yang paling kuat. Kekuatan menaik: **Q, P, R**.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Half-cell equation', 'Persamaan sel setengah'), 'E° / V'],
        rows: [['P²⁺ + 2e⁻ ⇌ P', '−0.25'], ['Q²⁺ + 2e⁻ ⇌ Q', '+0.34'], ['R²⁺ + 2e⁻ ⇌ R', '−2.38']],
      },
    }),

  q('b9_38', '1.2', 'advance', ['1.2 Reading Against the SHE', '1.2 Bacaan Berbanding SHE'],
    ['Metal X in a 1.0 mol dm⁻³ solution of X²⁺ ions is connected to the standard hydrogen electrode. The voltmeter reads **0.34 V** and electrons flow **from the hydrogen electrode to X**. What is the E° value of X²⁺/X?', 'Logam X dalam larutan ion X²⁺ 1.0 mol dm⁻³ disambungkan kepada elektrod hidrogen piawai. Bacaan voltmeter ialah **0.34 V** dan elektron mengalir **dari elektrod hidrogen ke X**. Apakah nilai E° bagi X²⁺/X?'],
    ['+0.34 V', '−0.34 V', '0.00 V', '+0.68 V'],
    [
      ['The hydrogen electrode releases electrons here, so it is the negative terminal.', 'Elektrod hidrogen membebaskan elektron di sini, jadi ia terminal negatif.'],
      ['X is therefore above 0.00 V.', 'Oleh itu X berada di atas 0.00 V.'],
    ],
    ['Electrons leave the hydrogen electrode, so hydrogen is the negative terminal and X²⁺ ions are reduced at X, the positive terminal. X is **0.34 V above** the reference: **E° = +0.34 V** (this is copper).', 'Elektron meninggalkan elektrod hidrogen, jadi hidrogen ialah terminal negatif dan ion X²⁺ diturunkan di X, terminal positif. X berada **0.34 V di atas** rujukan: **E° = +0.34 V** (ini ialah kuprum).']),

  q('b9_39', '1.2', 'advance', ['1.2 Can It Oxidise Fe²⁺?', '1.2 Bolehkah Ia Mengoksidakan Fe²⁺?'],
    ['Based on **Table 1**, can iodine solution oxidise iron(II) ions to iron(III) ions?', 'Berdasarkan **Jadual 1**, bolehkah larutan iodin mengoksidakan ion ferum(II) kepada ion ferum(III)?'],
    [
      ['No, because I₂ is a weaker oxidising agent than Fe³⁺', 'Tidak, kerana I₂ ialah agen pengoksidaan yang lebih lemah daripada Fe³⁺'],
      ['Yes, because I₂ is a stronger oxidising agent than Fe³⁺', 'Ya, kerana I₂ ialah agen pengoksidaan yang lebih kuat daripada Fe³⁺'],
      ['Yes, because the E° of I₂/I⁻ is positive', 'Ya, kerana E° bagi I₂/I⁻ positif'],
      ['No, because iodine is a reducing agent', 'Tidak, kerana iodin ialah agen penurunan'],
    ],
    [
      ['To oxidise Fe²⁺, the oxidising agent needs an E° more positive than +0.77 V.', 'Untuk mengoksidakan Fe²⁺, agen pengoksidaan memerlukan E° lebih positif daripada +0.77 V.'],
      ['Compare +0.54 V with +0.77 V.', 'Bandingkan +0.54 V dengan +0.77 V.'],
    ],
    ['E°(I₂/I⁻) = +0.54 V is **less positive** than E°(Fe³⁺/Fe²⁺) = +0.77 V, so iodine is a **weaker oxidising agent** than Fe³⁺ and cannot oxidise Fe²⁺. Bromine (+1.07 V) can, which is why bromine water is used in Activity 1B. A positive E° alone is not enough.', 'E°(I₂/I⁻) = +0.54 V **kurang positif** daripada E°(Fe³⁺/Fe²⁺) = +0.77 V, jadi iodin ialah **agen pengoksidaan yang lebih lemah** daripada Fe³⁺ dan tidak dapat mengoksidakan Fe²⁺. Bromin (+1.07 V) boleh, sebab itu air bromin digunakan dalam Aktiviti 1B. E° positif sahaja tidak mencukupi.'],
    { figure: eTable(['I2', 'Fe3', 'Br2']) }),

  q('b9_40', '1.2', 'refresh', ['1.2 Weakest Oxidising Agent', '1.2 Agen Pengoksidaan Paling Lemah'],
    ['Which ion is the **weakest oxidising agent**?', 'Ion manakah ialah **agen pengoksidaan paling lemah**?'],
    ['K⁺', 'Zn²⁺', 'Cu²⁺', 'Ag⁺'],
    [
      ['An oxidising agent is reduced, so look at the metal ions.', 'Agen pengoksidaan diturunkan, jadi lihat ion logam.'],
      ['The ion of the most reactive metal is the hardest to reduce.', 'Ion bagi logam paling reaktif paling sukar diturunkan.'],
    ],
    ['K⁺/K has the **most negative E° (−2.92 V)**, so K⁺ ions gain electrons least easily: K⁺ is the **weakest oxidising agent**. Ag⁺ (+0.80 V) is the strongest of the four.', 'K⁺/K mempunyai **E° paling negatif (−2.92 V)**, jadi ion K⁺ paling sukar menerima elektron: K⁺ ialah **agen pengoksidaan paling lemah**. Ag⁺ (+0.80 V) paling kuat antara keempat-empatnya.']),

  q('b9_41', '1.2', 'refresh', ['1.2 Halide Ions as Reducing Agents', '1.2 Ion Halida sebagai Agen Penurunan'],
    ['Which halide ion is the **strongest reducing agent**?', 'Ion halida manakah ialah **agen penurunan paling kuat**?'],
    ['I⁻', 'F⁻', 'Cl⁻', 'Br⁻'],
    [
      ['Halogens become weaker oxidising agents down Group 17.', 'Halogen menjadi agen pengoksidaan yang lebih lemah menuruni Kumpulan 17.'],
      ['The halide ion of the weakest oxidising halogen loses electrons most easily.', 'Ion halida bagi halogen pengoksidaan paling lemah paling mudah kehilangan elektron.'],
    ],
    ['E° becomes less positive from F₂ (+2.87 V) to I₂ (+0.54 V), so the halide ions become **stronger reducing agents down the group**. **I⁻** loses electrons most easily (2I⁻ → I₂ + 2e⁻). F⁻ is the weakest reducing agent.', 'E° menjadi kurang positif daripada F₂ (+2.87 V) ke I₂ (+0.54 V), jadi ion halida menjadi **agen penurunan yang lebih kuat menuruni kumpulan**. **I⁻** paling mudah kehilangan elektron (2I⁻ → I₂ + 2e⁻). F⁻ ialah agen penurunan paling lemah.']),

  q('b9_42', '1.2', 'advance', ['1.2 Which Will Not Occur?', '1.2 Yang Manakah Tidak Berlaku?'],
    ['Which reaction will **not** occur?', 'Tindak balas manakah yang **tidak** berlaku?'],
    ['Br₂ + 2Cl⁻ → 2Br⁻ + Cl₂', 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂', 'Zn + Pb²⁺ → Zn²⁺ + Pb', 'Fe + Cu²⁺ → Fe²⁺ + Cu'],
    [
      ['A halogen can only displace a halogen below it in Group 17.', 'Halogen hanya boleh menyesarkan halogen di bawahnya dalam Kumpulan 17.'],
      ['E°(Br₂/Br⁻) = +1.07 V; E°(Cl₂/Cl⁻) = +1.36 V.', 'E°(Br₂/Br⁻) = +1.07 V; E°(Cl₂/Cl⁻) = +1.36 V.'],
    ],
    ['Bromine (+1.07 V) is a **weaker oxidising agent** than chlorine (+1.36 V), so it cannot oxidise Cl⁻ ions: **Br₂ + 2Cl⁻ does not react**. Chlorine does oxidise Br⁻. Zn (−0.76 V) reduces Pb²⁺ (−0.13 V), and Fe (−0.44 V) reduces Cu²⁺ (+0.34 V).', 'Bromin (+1.07 V) ialah **agen pengoksidaan yang lebih lemah** daripada klorin (+1.36 V), jadi tidak dapat mengoksidakan ion Cl⁻: **Br₂ + 2Cl⁻ tidak bertindak balas**. Klorin mengoksidakan Br⁻. Zn (−0.76 V) menurunkan Pb²⁺ (−0.13 V), dan Fe (−0.44 V) menurunkan Cu²⁺ (+0.34 V).']),

  q('b9_43', '1.2', 'advance', ['1.2 Find the E° of X', '1.2 Cari E° bagi X'],
    ['Metal X displaces copper from copper(II) sulphate solution but does **not** displace zinc from zinc sulphate solution. Which could be the E° value of X²⁺/X?', 'Logam X menyesarkan kuprum daripada larutan kuprum(II) sulfat tetapi **tidak** menyesarkan zink daripada larutan zink sulfat. Apakah nilai E° yang mungkin bagi X²⁺/X?'],
    ['−0.44 V', '−1.66 V', '+0.80 V', '+0.54 V'],
    [
      ['X must be a stronger reducing agent than Cu but weaker than Zn.', 'X mesti agen penurunan yang lebih kuat daripada Cu tetapi lebih lemah daripada Zn.'],
      ['So E° lies between −0.76 V and +0.34 V.', 'Jadi E° terletak antara −0.76 V dengan +0.34 V.'],
    ],
    ['X reduces Cu²⁺, so its E° is **below +0.34 V**. X cannot reduce Zn²⁺, so its E° is **above −0.76 V**. Only **−0.44 V** (iron) lies between them. −1.66 V would displace zinc too; +0.80 V and +0.54 V would not displace copper.', 'X menurunkan Cu²⁺, jadi E°nya **di bawah +0.34 V**. X tidak dapat menurunkan Zn²⁺, jadi E°nya **di atas −0.76 V**. Hanya **−0.44 V** (ferum) terletak di antaranya. −1.66 V akan menyesarkan zink juga; +0.80 V dan +0.54 V tidak akan menyesarkan kuprum.']),

  q('b9_44', '1.2', 'refresh', ['1.2 Zinc in Four Solutions', '1.2 Zink dalam Empat Larutan'],
    ['Zinc strips are placed in four different solutions. Based on **Table 1**, in which solution is there **no change**?', 'Kepingan zink dimasukkan ke dalam empat larutan berbeza. Berdasarkan **Jadual 1**, dalam larutan manakah **tiada perubahan**?'],
    [['Magnesium sulphate', 'Magnesium sulfat'], ['Copper(II) sulphate', 'Kuprum(II) sulfat'], ['Lead(II) nitrate', 'Plumbum(II) nitrat'], ['Silver nitrate', 'Argentum nitrat']],
    [
      ['Zinc can reduce the ions of metals with a more positive E°.', 'Zink boleh menurunkan ion logam dengan E° lebih positif.'],
      ['Which metal ion has a more negative E° than zinc?', 'Ion logam manakah mempunyai E° lebih negatif daripada zink?'],
    ],
    ['E°(Mg²⁺/Mg) = −2.38 V is **more negative** than E°(Zn²⁺/Zn) = −0.76 V, so zinc cannot reduce Mg²⁺ ions: **no change in magnesium sulphate**. Pb²⁺ (−0.13 V), Cu²⁺ (+0.34 V) and Ag⁺ (+0.80 V) are all reduced by zinc, so a metal is deposited.', 'E°(Mg²⁺/Mg) = −2.38 V **lebih negatif** daripada E°(Zn²⁺/Zn) = −0.76 V, jadi zink tidak dapat menurunkan ion Mg²⁺: **tiada perubahan dalam magnesium sulfat**. Pb²⁺ (−0.13 V), Cu²⁺ (+0.34 V) dan Ag⁺ (+0.80 V) semuanya diturunkan oleh zink, jadi logam terenap.'],
    { figure: eTable(['Mg', 'Zn', 'Pb', 'Cu', 'Ag']) }),
])

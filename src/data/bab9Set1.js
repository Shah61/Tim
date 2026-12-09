import { L } from './dsl.js'
import { q, ECELL, eTable, MC, SC, TAB } from './bab9q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 1 — OBJECTIVE SET 1 (whole chapter, SPM style)
   b9_1 – b9_14 · 1.1: 3 · 1.2: 2 · 1.3: 2 · 1.4: 3 · 1.5: 2 · 1.6: 2
   ================================================================ */

const BLUE_SPOT = '#2C5DB8'
const PINK_SPOT = '#E77FB0'
const AGAR = '#F4F0DC'

export const BAB9_SET1 = Object.fromEntries([
  /* ---------- 1.1 Oxidation and Reduction ---------- */
  q('b9_1', '1.1', 'advance', ['1.1 Electron Transfer at a Distance', '1.1 Pemindahan Elektron pada Suatu Jarak'],
    ['**Diagram 1** shows the set-up of Activity 1A. Arm X holds iron(II) sulphate solution and arm Y holds acidified potassium manganate(VII) solution. The galvanometer needle deflects. Which statement about the **electron flow** is correct?', '**Rajah 1** menunjukkan susunan radas Aktiviti 1A. Lengan X berisi larutan ferum(II) sulfat dan lengan Y berisi larutan kalium manganat(VII) berasid. Jarum galvanometer terpesong. Pernyataan manakah yang betul tentang **pengaliran elektron**?'],
    [
      ['Electrons flow from electrode X to electrode Y through the connecting wire', 'Elektron mengalir dari elektrod X ke elektrod Y melalui wayar penyambung'],
      ['Electrons flow from electrode Y to electrode X through the connecting wire', 'Elektron mengalir dari elektrod Y ke elektrod X melalui wayar penyambung'],
      ['Electrons flow from X to Y through the sulphuric acid', 'Elektron mengalir dari X ke Y melalui asid sulfurik'],
      ['No electrons flow because the two solutions do not touch', 'Tiada elektron mengalir kerana kedua-dua larutan tidak bersentuhan'],
    ],
    [
      ['Fe²⁺ ions change to Fe³⁺ ions in arm X. Do they lose or gain electrons?', 'Ion Fe²⁺ bertukar kepada ion Fe³⁺ di lengan X. Adakah ion itu kehilangan atau menerima elektron?'],
      ['Electrons travel through the wire, never through the solution.', 'Elektron bergerak melalui wayar, bukan melalui larutan.'],
    ],
    ['In arm X, Fe²⁺ → Fe³⁺ + e⁻: iron(II) ions **lose electrons** (the reducing agent), so X is the negative terminal. The electrons travel **through the wire to Y**, where MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. The sulphuric acid lets **ions** move, not electrons, and it links the two solutions so the circuit is complete.', 'Di lengan X, Fe²⁺ → Fe³⁺ + e⁻: ion ferum(II) **kehilangan elektron** (agen penurunan), jadi X ialah terminal negatif. Elektron bergerak **melalui wayar ke Y**, iaitu MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. Asid sulfurik membenarkan **ion** bergerak, bukan elektron, dan menyambungkan kedua-dua larutan supaya litar lengkap.'],
    {
      figure: {
        kind: 'utube',
        tags: ['X', 'Y'],
        left: { label: [L('Iron(II) sulphate', 'Ferum(II) sulfat'), 'FeSO₄'], color: SC.green },
        right: { label: [L('Acidified', 'Kalium manganat(VII)'), L('KMnO₄', 'berasid')], color: SC.purple },
      },
    }),

  q('b9_2', '1.1', 'refresh', ['1.1 Redox or Not?', '1.1 Redoks atau Bukan?'],
    ['**Table 1** shows four chemical reactions. Which reaction is **not** a redox reaction?', '**Jadual 1** menunjukkan empat tindak balas kimia. Tindak balas manakah yang **bukan** tindak balas redoks?'],
    ['II', 'I', 'III', 'IV'],
    [
      ['Check whether any element changes its oxidation number.', 'Semak sama ada nombor pengoksidaan mana-mana unsur berubah.'],
      ['A double decomposition (precipitation) reaction only swaps ions.', 'Tindak balas penguraian ganda dua (pemendakan) hanya menukar pasangan ion.'],
    ],
    ['In reaction **II**, Ag stays +1, Na stays +1, Cl stays −1 and N stays +5: no oxidation number changes, so it is a precipitation reaction, **not redox**. In I, Mg goes 0 → +2 and Fe +2 → 0. In III, Zn goes 0 → +2 and H +1 → 0. In IV, Cl goes 0 → −1 and Br −1 → 0.', 'Dalam tindak balas **II**, Ag kekal +1, Na kekal +1, Cl kekal −1 dan N kekal +5: tiada perubahan nombor pengoksidaan, jadi ia tindak balas pemendakan, **bukan redoks**. Dalam I, Mg berubah 0 → +2 dan Fe +2 → 0. Dalam III, Zn 0 → +2 dan H +1 → 0. Dalam IV, Cl 0 → −1 dan Br −1 → 0.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Reaction', 'Tindak balas'), L('Equation', 'Persamaan')],
        rows: [
          ['I', 'Mg + FeSO₄ → MgSO₄ + Fe'],
          ['II', 'AgNO₃ + NaCl → AgCl + NaNO₃'],
          ['III', 'Zn + 2HCl → ZnCl₂ + H₂'],
          ['IV', 'Cl₂ + 2KBr → 2KCl + Br₂'],
        ],
      },
    }),

  q('b9_3', '1.1', 'advance', ['1.1 Halogen Displacement', '1.1 Penyesaran Halogen'],
    ['**Diagram 1** shows chlorine water added to potassium bromide solution. The mixture is then shaken with 1,1,1-trichloroethane and the **lower layer turns brown**. Which statement explains the observation?', '**Rajah 1** menunjukkan air klorin ditambah kepada larutan kalium bromida. Campuran kemudian digoncang dengan 1,1,1-trikloroetana dan **lapisan bawah menjadi perang**. Pernyataan manakah yang menerangkan pemerhatian ini?'],
    [
      ['Chlorine oxidises bromide ions to bromine', 'Klorin mengoksidakan ion bromida kepada bromin'],
      ['Bromide ions oxidise chlorine to chloride ions', 'Ion bromida mengoksidakan klorin kepada ion klorida'],
      ['Chlorine is the reducing agent', 'Klorin ialah agen penurunan'],
      ['Potassium ions are reduced to potassium atoms', 'Ion kalium diturunkan kepada atom kalium'],
    ],
    [
      ['Bromine dissolves in 1,1,1-trichloroethane to give a brown colour.', 'Bromin larut dalam 1,1,1-trikloroetana dan memberikan warna perang.'],
      ['Chlorine is more reactive than bromine. Which one gains electrons?', 'Klorin lebih reaktif daripada bromin. Yang manakah menerima elektron?'],
    ],
    ['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Chlorine **gains electrons** (it is reduced) and is the **oxidising agent**: it oxidises Br⁻ ions to bromine (2Br⁻ → Br₂ + 2e⁻). The bromine dissolves in 1,1,1-trichloroethane and turns the lower layer brown. K⁺ ions are spectator ions and do not change.', 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Klorin **menerima elektron** (diturunkan) dan ialah **agen pengoksidaan**: ia mengoksidakan ion Br⁻ kepada bromin (2Br⁻ → Br₂ + 2e⁻). Bromin larut dalam 1,1,1-trikloroetana dan menjadikan lapisan bawah perang. Ion K⁺ ialah ion penonton dan tidak berubah.'],
    {
      figure: {
        kind: 'tubes',
        items: [
          { top: L('Chlorine water', 'Air klorin'), liquid: '#EEF3F6', caption: [L('Potassium bromide', 'Kalium bromida'), 'KBr(aq)'] },
          { layers: ['#F6F0D8', '#C9772E'], caption: [L('After shaking with', 'Selepas digoncang'), L('1,1,1-trichloroethane', 'dengan 1,1,1-trikloroetana')] },
        ],
      },
    }),

  /* ---------- 1.2 Standard Electrode Potential ---------- */
  q('b9_4', '1.2', 'refresh', ['1.2 Will It React?', '1.2 Adakah Tindak Balas Berlaku?'],
    ['**Table 1** shows standard electrode potentials, E°. Which mixture **will react**?', '**Jadual 1** menunjukkan keupayaan elektrod piawai, E°. Campuran manakah yang **akan bertindak balas**?'],
    [
      ['Iron and silver nitrate solution', 'Ferum dan larutan argentum nitrat'],
      ['Copper and iron(II) sulphate solution', 'Kuprum dan larutan ferum(II) sulfat'],
      ['Silver and zinc nitrate solution', 'Argentum dan larutan zink nitrat'],
      ['Copper and zinc sulphate solution', 'Kuprum dan larutan zink sulfat'],
    ],
    [
      ['A metal with a more negative E° can reduce the ion of a metal with a more positive E°.', 'Logam dengan E° lebih negatif boleh menurunkan ion logam dengan E° lebih positif.'],
      ['Compare the metal with the ion in each mixture.', 'Bandingkan logam dengan ion dalam setiap campuran.'],
    ],
    ['Fe (E° = −0.44 V) is a stronger reducing agent than Ag (+0.80 V), and Ag⁺ is a stronger oxidising agent than Fe²⁺, so **Fe + 2Ag⁺ → Fe²⁺ + 2Ag** happens. In every other mixture the metal has a **more positive** E° than the metal ion in solution, so no reaction occurs.', 'Fe (E° = −0.44 V) ialah agen penurunan yang lebih kuat daripada Ag (+0.80 V), dan Ag⁺ ialah agen pengoksidaan yang lebih kuat daripada Fe²⁺, jadi **Fe + 2Ag⁺ → Fe²⁺ + 2Ag** berlaku. Dalam campuran lain, logam itu mempunyai E° yang **lebih positif** daripada ion logam dalam larutan, jadi tiada tindak balas.'],
    { figure: eTable(['Zn', 'Fe', 'Cu', 'Ag']) }),

  q('b9_5', '1.2', 'advance', ['1.2 Measuring E°', '1.2 Mengukur E°'],
    ['**Diagram 1** shows a zinc half-cell connected to the standard hydrogen electrode under standard conditions. The voltmeter reads **0.76 V** and electrons flow from zinc to the hydrogen electrode. What is the **standard electrode potential** of Zn²⁺/Zn?', '**Rajah 1** menunjukkan sel setengah zink yang disambungkan kepada elektrod hidrogen piawai pada keadaan piawai. Bacaan voltmeter ialah **0.76 V** dan elektron mengalir dari zink ke elektrod hidrogen. Apakah **keupayaan elektrod piawai** bagi Zn²⁺/Zn?'],
    ['−0.76 V', '+0.76 V', '0.00 V', '−1.52 V'],
    [
      ['The standard hydrogen electrode is given E° = 0.00 V.', 'Elektrod hidrogen piawai diberi E° = 0.00 V.'],
      ['Zinc gives away electrons, so it is the negative terminal.', 'Zink membebaskan elektron, jadi ia terminal negatif.'],
    ],
    ['The hydrogen electrode is the reference, **0.00 V**. Zinc releases electrons more easily than hydrogen, so zinc is the **negative** terminal and its E° is **0.76 V below** zero: **E° = −0.76 V**. If electrons had flowed the other way, the value would be positive.', 'Elektrod hidrogen ialah rujukan, **0.00 V**. Zink lebih mudah membebaskan elektron daripada hidrogen, jadi zink ialah terminal **negatif** dan E°nya **0.76 V di bawah** sifar: **E° = −0.76 V**. Jika elektron mengalir ke arah sebaliknya, nilainya positif.'],
    {
      figure: {
        kind: 'voltcell',
        setup: 'daniell',
        electrons: 'lr',
        left: { metal: L('Zinc', 'Zink'), solution: ['Zn²⁺(aq)', '1.0 mol dm⁻³'], color: SC.pale, metalColor: MC.Zn },
        right: { metal: [L('Platinum', 'Platinum'), L('(H₂ gas, 1 atm)', '(gas H₂, 1 atm)')], solution: ['H⁺(aq)', '1.0 mol dm⁻³'], color: SC.pale, metalColor: '#E5E8EA' },
      },
    }),

  /* ---------- 1.3 Voltaic Cell ---------- */
  q('b9_6', '1.3', 'advance', ['1.3 Daniell Cell', '1.3 Sel Daniell'],
    ['**Diagram 1** shows a Daniell cell. Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what is the **standard cell voltage** and which electrode is the **negative terminal**?', '**Rajah 1** menunjukkan sel Daniell. Diberi E°(Zn²⁺/Zn) = −0.76 V dan E°(Cu²⁺/Cu) = +0.34 V, apakah **voltan sel piawai** dan elektrod manakah **terminal negatif**?'],
    [
      ['+1.10 V; zinc', '+1.10 V; zink'],
      ['+1.10 V; copper', '+1.10 V; kuprum'],
      ['+0.42 V; zinc', '+0.42 V; zink'],
      ['−1.10 V; copper', '−1.10 V; kuprum'],
    ],
    [
      ['The metal with the more negative E° is the anode (negative terminal).', 'Logam dengan E° lebih negatif ialah anod (terminal negatif).'],
      ['E°cell = E°(cathode) − E°(anode).', 'E°sel = E°(katod) − E°(anod).'],
    ],
    ['Zinc has the more negative E°, so it is oxidised: **zinc is the anode, the negative terminal**. E°cell = +0.34 − (−0.76) = **+1.10 V**. Adding the two values gives +0.42 V, a common slip. A working cell always has a positive E°cell.', 'Zink mempunyai E° lebih negatif, jadi ia dioksidakan: **zink ialah anod, terminal negatif**. E°sel = +0.34 − (−0.76) = **+1.10 V**. Menambah kedua-dua nilai memberikan +0.42 V, satu kesilapan biasa. Sel yang berfungsi sentiasa mempunyai E°sel positif.'],
    {
      figure: {
        kind: 'voltcell',
        setup: 'daniell',
        left: { metal: L('Zinc', 'Zink'), solution: ['ZnSO₄(aq)', '1.0 mol dm⁻³'], color: SC.pale, metalColor: MC.Zn },
        right: { metal: L('Copper', 'Kuprum'), solution: ['CuSO₄(aq)', '1.0 mol dm⁻³'], color: SC.blue, metalColor: MC.Cu },
      },
      math: [{ expr: ECELL }],
      work: [
        { label: L('Pick the anode', 'Pilih anod'), expr: L('Zn: E° = −0.76 V (more negative) → anode', 'Zn: E° = −0.76 V (lebih negatif) → anod') },
        { label: L('Subtract', 'Tolak'), expr: L('E°cell = +0.34 − (−0.76) = +1.10 V', 'E°sel = +0.34 − (−0.76) = +1.10 V') },
      ],
    }),

  q('b9_7', '1.3', 'refresh', ['1.3 Simple Chemical Cell', '1.3 Sel Kimia Ringkas'],
    ['**Diagram 1** shows a simple chemical cell using magnesium and copper in copper(II) chloride solution. Which statement is **correct**?', '**Rajah 1** menunjukkan sel kimia ringkas yang menggunakan magnesium dan kuprum dalam larutan kuprum(II) klorida. Pernyataan manakah yang **betul**?'],
    [
      ['Magnesium is the negative terminal and becomes thinner', 'Magnesium ialah terminal negatif dan menjadi semakin nipis'],
      ['Copper is the negative terminal and becomes thinner', 'Kuprum ialah terminal negatif dan menjadi semakin nipis'],
      ['Electrons flow from copper to magnesium through the wire', 'Elektron mengalir dari kuprum ke magnesium melalui wayar'],
      ['Chloride ions are discharged at the copper electrode', 'Ion klorida dinyahcas di elektrod kuprum'],
    ],
    [
      ['Magnesium is higher in the electrochemical series than copper.', 'Magnesium lebih tinggi dalam siri elektrokimia berbanding kuprum.'],
      ['The metal that loses electrons dissolves as ions.', 'Logam yang kehilangan elektron melarut sebagai ion.'],
    ],
    ['Mg is more electropositive, so Mg → Mg²⁺ + 2e⁻: magnesium is the **negative terminal (anode)** and **becomes thinner**. Electrons flow through the wire from Mg to Cu. At the copper electrode, Cu²⁺ + 2e⁻ → Cu, so copper is deposited and the electrode becomes thicker.', 'Mg lebih elektropositif, jadi Mg → Mg²⁺ + 2e⁻: magnesium ialah **terminal negatif (anod)** dan **menjadi semakin nipis**. Elektron mengalir melalui wayar dari Mg ke Cu. Di elektrod kuprum, Cu²⁺ + 2e⁻ → Cu, jadi kuprum terenap dan elektrod menjadi semakin tebal.'],
    {
      figure: {
        kind: 'voltcell',
        setup: 'simple',
        left: { metal: L('Magnesium', 'Magnesium'), metalColor: MC.Mg },
        right: { metal: L('Copper', 'Kuprum'), metalColor: MC.Cu },
        solution: [L('Copper(II) chloride solution', 'Larutan kuprum(II) klorida')],
        color: SC.blue,
      },
    }),

  /* ---------- 1.4 Electrolytic Cell ---------- */
  q('b9_8', '1.4', 'refresh', ['1.4 Molten Lead(II) Bromide', '1.4 Leburan Plumbum(II) Bromida'],
    ['**Diagram 1** shows the electrolysis of molten lead(II) bromide using carbon electrodes. Electrode P is joined to the positive terminal of the battery. What is **observed** at P and at Q?', '**Rajah 1** menunjukkan elektrolisis leburan plumbum(II) bromida menggunakan elektrod karbon. Elektrod P disambungkan kepada terminal positif bateri. Apakah yang **diperhatikan** di P dan di Q?'],
    [
      ['P: brown gas is released; Q: grey solid is formed', 'P: gas perang terbebas; Q: pepejal kelabu terbentuk'],
      ['P: grey solid is formed; Q: brown gas is released', 'P: pepejal kelabu terbentuk; Q: gas perang terbebas'],
      ['P: colourless gas is released; Q: grey solid is formed', 'P: gas tidak berwarna terbebas; Q: pepejal kelabu terbentuk'],
      ['P: brown gas is released; Q: colourless gas is released', 'P: gas perang terbebas; Q: gas tidak berwarna terbebas'],
    ],
    [
      ['P is the anode. Which ion moves to the anode?', 'P ialah anod. Ion manakah bergerak ke anod?'],
      ['Molten PbBr₂ contains only Pb²⁺ and Br⁻ ions.', 'Leburan PbBr₂ hanya mengandungi ion Pb²⁺ dan Br⁻.'],
    ],
    ['P is the **anode**: Br⁻ ions are discharged, 2Br⁻ → Br₂ + 2e⁻, giving **brown bromine gas**. Q is the **cathode**: Pb²⁺ + 2e⁻ → Pb, forming a **grey solid** (lead). There is no water in a molten compound, so no hydrogen or oxygen can form.', 'P ialah **anod**: ion Br⁻ dinyahcas, 2Br⁻ → Br₂ + 2e⁻, menghasilkan **gas bromin perang**. Q ialah **katod**: Pb²⁺ + 2e⁻ → Pb, membentuk **pepejal kelabu** (plumbum). Tiada air dalam sebatian leburan, jadi hidrogen atau oksigen tidak terbentuk.'],
    {
      figure: {
        kind: 'electrolysis',
        molten: true,
        tags: ['P', 'Q'],
        electrolyte: [L('Molten lead(II)', 'Leburan plumbum(II)'), L('bromide', 'bromida')],
        color: SC.molten,
      },
    }),

  q('b9_9', '1.4', 'advance', ['1.4 Concentration Factor', '1.4 Faktor Kepekatan'],
    ['**Diagram 1** shows the electrolysis of **1.0 mol dm⁻³** hydrochloric acid using carbon electrodes. Which gas is collected at the **anode**, and why?', '**Rajah 1** menunjukkan elektrolisis asid hidroklorik **1.0 mol dm⁻³** menggunakan elektrod karbon. Gas manakah yang terkumpul di **anod**, dan mengapa?'],
    [
      ['Chlorine, because the concentration of Cl⁻ ions is much higher than OH⁻ ions', 'Klorin, kerana kepekatan ion Cl⁻ jauh lebih tinggi daripada ion OH⁻'],
      ['Oxygen, because OH⁻ ions have a less positive E° value than Cl⁻ ions', 'Oksigen, kerana ion OH⁻ mempunyai nilai E° kurang positif daripada ion Cl⁻'],
      ['Hydrogen, because H⁺ ions move to the anode', 'Hidrogen, kerana ion H⁺ bergerak ke anod'],
      ['Chlorine, because Cl⁻ ions have a less positive E° value than OH⁻ ions', 'Klorin, kerana ion Cl⁻ mempunyai nilai E° kurang positif daripada ion OH⁻'],
    ],
    [
      ['By E° value alone, OH⁻ would be discharged. What overrides it?', 'Berdasarkan nilai E° sahaja, OH⁻ akan dinyahcas. Apakah yang mengatasinya?'],
      ['Concentration matters for halide ions at the anode.', 'Kepekatan penting bagi ion halida di anod.'],
    ],
    ['Cl⁻ and OH⁻ both move to the anode. E°(Cl₂/Cl⁻) = +1.36 V is **more** positive than E°(O₂/OH⁻) = +0.40 V, so by E° alone OH⁻ would be chosen. But in 1.0 mol dm⁻³ HCl the **Cl⁻ concentration is much higher**, so 2Cl⁻ → Cl₂ + 2e⁻ and **chlorine** is collected (it bleaches moist blue litmus). In very dilute HCl (0.0001 mol dm⁻³), oxygen forms instead.', 'Cl⁻ dan OH⁻ kedua-duanya bergerak ke anod. E°(Cl₂/Cl⁻) = +1.36 V **lebih** positif daripada E°(O₂/OH⁻) = +0.40 V, jadi berdasarkan E° sahaja OH⁻ akan dipilih. Tetapi dalam HCl 1.0 mol dm⁻³ **kepekatan Cl⁻ jauh lebih tinggi**, jadi 2Cl⁻ → Cl₂ + 2e⁻ dan **klorin** terkumpul (melunturkan kertas litmus biru lembap). Dalam HCl sangat cair (0.0001 mol dm⁻³), oksigen terbentuk.'],
    {
      figure: {
        kind: 'electrolysis',
        gas: true,
        left: { label: L('Anode', 'Anod') },
        right: { label: L('Cathode', 'Katod') },
        electrolyte: L('Hydrochloric acid, 1.0 mol dm⁻³', 'Asid hidroklorik, 1.0 mol dm⁻³'),
        color: '#EEF3F6',
      },
    }),

  q('b9_10', '1.4', 'advance', ['1.4 Purifying Copper', '1.4 Penulenan Kuprum'],
    ['**Diagram 1** shows the set-up used to **purify copper**. Which statement is **correct**?', '**Rajah 1** menunjukkan susunan radas untuk **menulenkan kuprum**. Pernyataan manakah yang **betul**?'],
    [
      ['The blue colour of the electrolyte remains unchanged', 'Warna biru elektrolit tidak berubah'],
      ['The pure copper electrode becomes thinner', 'Elektrod kuprum tulen menjadi semakin nipis'],
      ['Oxygen gas is released at the anode', 'Gas oksigen terbebas di anod'],
      ['Impurities are deposited on the cathode', 'Bendasing terenap pada katod'],
    ],
    [
      ['The impure copper is the anode. Copper is an active electrode.', 'Kuprum tak tulen ialah anod. Kuprum ialah elektrod aktif.'],
      ['Compare how fast Cu²⁺ ions form at the anode and leave at the cathode.', 'Bandingkan kadar ion Cu²⁺ terbentuk di anod dan meninggalkan larutan di katod.'],
    ],
    ['At the impure copper **anode**, Cu → Cu²⁺ + 2e⁻ (the anode thins; impurities fall **below the anode**). At the pure copper **cathode**, Cu²⁺ + 2e⁻ → Cu (the cathode thickens). Cu²⁺ ions are formed and discharged at the **same rate**, so the **blue colour stays the same**. No oxygen forms because the copper anode ionises instead.', 'Di **anod** kuprum tak tulen, Cu → Cu²⁺ + 2e⁻ (anod menipis; bendasing jatuh **di bawah anod**). Di **katod** kuprum tulen, Cu²⁺ + 2e⁻ → Cu (katod menebal). Ion Cu²⁺ terbentuk dan dinyahcas pada **kadar yang sama**, jadi **warna biru tidak berubah**. Oksigen tidak terbentuk kerana anod kuprum mengion.'],
    {
      figure: {
        kind: 'electrolysis',
        left: { label: [L('Impure', 'Kuprum'), L('copper', 'tak tulen')], color: '#9A6B45' },
        right: { label: [L('Pure', 'Kuprum'), L('copper', 'tulen')], color: MC.Cu },
        electrolyte: L('Copper(II) nitrate solution', 'Larutan kuprum(II) nitrat'),
        color: SC.blue,
      },
    }),

  /* ---------- 1.5 Extraction of Metal from Its Ore ---------- */
  q('b9_11', '1.5', 'refresh', ['1.5 Blast Furnace', '1.5 Relau Bagas'],
    ['**Diagram 1** shows a blast furnace used to extract iron. Which reaction takes place in **Zone 2**?', '**Rajah 1** menunjukkan relau bagas yang digunakan untuk mengekstrak besi. Tindak balas manakah yang berlaku di **Zon 2**?'],
    ['C + CO₂ → 2CO', 'C + O₂ → CO₂', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'CaCO₃ → CaO + CO₂'],
    [
      ['Zone 1 is at the bottom, where hot air meets the coke.', 'Zon 1 berada di bahagian bawah, tempat udara panas bertemu arang kok.'],
      ['Zone 2 makes the reducing agent used in Zone 3.', 'Zon 2 menghasilkan agen penurunan yang digunakan di Zon 3.'],
    ],
    ['Zone 1 (bottom): coke burns, C + O₂ → CO₂, releasing a lot of heat. **Zone 2** (middle): the carbon dioxide reacts with more coke, **C + CO₂ → 2CO**, producing carbon monoxide. Zone 3 (top): CO and C reduce the iron ore, Fe₂O₃ + 3CO → 2Fe + 3CO₂. Limestone decomposes in the heat to make CaO for the slag.', 'Zon 1 (bawah): arang kok terbakar, C + O₂ → CO₂, membebaskan banyak haba. **Zon 2** (tengah): karbon dioksida bertindak balas dengan lebih banyak arang kok, **C + CO₂ → 2CO**, menghasilkan karbon monoksida. Zon 3 (atas): CO dan C menurunkan bijih besi, Fe₂O₃ + 3CO → 2Fe + 3CO₂. Batu kapur terurai oleh haba untuk menghasilkan CaO bagi sanga.'],
    { figure: { kind: 'furnace' } }),

  q('b9_12', '1.5', 'advance', ['1.5 Carbon in the Reactivity Series', '1.5 Karbon dalam Siri Kereaktifan'],
    ['**Table 1** shows the results when the oxides of metals X, Y and Z are heated **strongly with carbon powder**. Which arrangement shows X, Y, Z and carbon in order of **increasing reactivity**?', '**Jadual 1** menunjukkan keputusan apabila oksida logam X, Y dan Z dipanaskan **dengan kuat bersama serbuk karbon**. Susunan manakah yang menunjukkan X, Y, Z dan karbon mengikut **kereaktifan menaik**?'],
    ['X, Z, C, Y', 'Y, C, Z, X', 'Z, X, C, Y', 'X, Z, Y, C'],
    [
      ['Carbon can only reduce the oxide of a metal that is less reactive than carbon.', 'Karbon hanya boleh menurunkan oksida logam yang kurang reaktif daripada karbon.'],
      ['The brighter the glow, the bigger the gap between carbon and that metal.', 'Lebih terang nyalaan, lebih besar perbezaan kereaktifan antara karbon dan logam itu.'],
    ],
    ['Y oxide does not react, so **Y is more reactive than carbon**. X and Z oxides are reduced, so both are **less reactive than carbon**. X reacts more vigorously (bright glow), so it is **further below carbon** than Z. Increasing reactivity: **X, Z, C, Y**.', 'Oksida Y tidak bertindak balas, jadi **Y lebih reaktif daripada karbon**. Oksida X dan Z diturunkan, jadi kedua-duanya **kurang reaktif daripada karbon**. X bertindak balas dengan lebih cergas (nyalaan terang), jadi ia **lebih jauh di bawah karbon** berbanding Z. Kereaktifan menaik: **X, Z, C, Y**.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Mixture', 'Campuran'), L('Observation', 'Pemerhatian')],
        rows: [
          [L('Carbon + oxide of X', 'Karbon + oksida X'), L('Glows brightly; a metallic solid forms', 'Berbara dengan terang; pepejal berkilat terbentuk')],
          [L('Carbon + oxide of Y', 'Karbon + oksida Y'), L('No change', 'Tiada perubahan')],
          [L('Carbon + oxide of Z', 'Karbon + oksida Z'), L('Glows dimly; a metallic solid forms', 'Berbara dengan malap; pepejal berkilat terbentuk')],
        ],
      },
    }),

  /* ---------- 1.6 Rusting ---------- */
  q('b9_13', '1.6', 'refresh', ['1.6 The Rusting Cell', '1.6 Sel Pengaratan'],
    ['**Diagram 1** shows a drop of water on an iron surface. Region P is in the centre of the drop and region Q is at its edge. What is the **half-equation** for the reaction at **Q**?', '**Rajah 1** menunjukkan setitik air di atas permukaan besi. Kawasan P berada di tengah titisan dan kawasan Q di pinggirnya. Apakah **persamaan setengah** bagi tindak balas di **Q**?'],
    ['O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'Fe → Fe²⁺ + 2e⁻', '4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Fe²⁺ + 2OH⁻ → Fe(OH)₂'],
    [
      ['The edge of the drop has more dissolved oxygen.', 'Pinggir titisan mempunyai lebih banyak oksigen terlarut.'],
      ['Electrons from P travel through the iron to Q.', 'Elektron dari P bergerak melalui besi ke Q.'],
    ],
    ['At the edge (Q) the oxygen concentration is high, so Q is the **cathode**: the electrons released at P reduce oxygen, **O₂ + 2H₂O + 4e⁻ → 4OH⁻**. P, in the centre where oxygen is low, is the anode: Fe → Fe²⁺ + 2e⁻. Fe²⁺ and OH⁻ then combine to form Fe(OH)₂, which is oxidised further to rust, Fe₂O₃·xH₂O.', 'Di pinggir (Q), kepekatan oksigen tinggi, jadi Q ialah **katod**: elektron yang dibebaskan di P menurunkan oksigen, **O₂ + 2H₂O + 4e⁻ → 4OH⁻**. P, di tengah yang kurang oksigen, ialah anod: Fe → Fe²⁺ + 2e⁻. Fe²⁺ dan OH⁻ kemudian bergabung membentuk Fe(OH)₂, yang dioksidakan lagi menjadi karat, Fe₂O₃·xH₂O.'],
    { figure: { kind: 'rustdrop', tags: { centre: 'P', edge: 'Q' } } }),

  q('b9_14', '1.6', 'advance', ['1.6 Metals in Contact with Iron', '1.6 Logam yang Bersentuhan dengan Besi'],
    ['**Diagram 1** shows Experiment 1E. Iron nails, two of them coiled with another metal, are put in hot agar containing phenolphthalein and potassium hexacyanoferrate(III). After one day, the nail coiled with copper shows a **high intensity of blue**. Which statement **explains** this?', '**Rajah 1** menunjukkan Eksperimen 1E. Paku besi, dua daripadanya dililit dengan logam lain, dimasukkan ke dalam agar-agar panas yang mengandungi fenolftalein dan kalium heksasianoferat(III). Selepas sehari, paku yang dililit kuprum menunjukkan **keamatan warna biru yang tinggi**. Pernyataan manakah yang **menerangkan** hal ini?'],
    [
      ['Iron is more electropositive than copper, so iron loses electrons to form Fe²⁺ ions', 'Ferum lebih elektropositif daripada kuprum, jadi ferum kehilangan elektron membentuk ion Fe²⁺'],
      ['Copper is more electropositive than iron, so copper corrodes', 'Kuprum lebih elektropositif daripada ferum, jadi kuprum terkakis'],
      ['Copper(II) ions give a blue colour with potassium hexacyanoferrate(III)', 'Ion kuprum(II) memberikan warna biru dengan kalium heksasianoferat(III)'],
      ['Iron gains electrons from copper to form hydroxide ions', 'Ferum menerima elektron daripada kuprum membentuk ion hidroksida'],
    ],
    [
      ['A blue colour with K₃Fe(CN)₆ shows Fe²⁺ ions.', 'Warna biru dengan K₃Fe(CN)₆ menunjukkan ion Fe²⁺.'],
      ['The more electropositive metal of the pair is the one that is oxidised.', 'Logam yang lebih elektropositif dalam pasangan itulah yang dioksidakan.'],
    ],
    ['Blue with potassium hexacyanoferrate(III) means **Fe²⁺ ions**, so the iron is rusting. Iron is **more electropositive** than copper, so iron becomes the anode, Fe → Fe²⁺ + 2e⁻, and copper speeds up rusting. With magnesium, the magnesium corrodes instead and only **pink** (OH⁻ ions) appears around the nail.', 'Warna biru dengan kalium heksasianoferat(III) bermaksud **ion Fe²⁺**, jadi besi sedang berkarat. Ferum **lebih elektropositif** daripada kuprum, jadi ferum menjadi anod, Fe → Fe²⁺ + 2e⁻, dan kuprum mempercepat pengaratan. Dengan magnesium, magnesium yang terkakis dan hanya warna **merah jambu** (ion OH⁻) kelihatan di sekeliling paku.'],
    {
      figure: {
        kind: 'tubes',
        noArrow: true,
        items: [
          { nail: true, coil: MC.Mg, spots: [PINK_SPOT, PINK_SPOT, PINK_SPOT, PINK_SPOT], liquid: AGAR, caption: 'Fe + Mg' },
          { nail: true, coil: MC.Cu, spots: [BLUE_SPOT, BLUE_SPOT, BLUE_SPOT, BLUE_SPOT], liquid: AGAR, caption: 'Fe + Cu' },
          { nail: true, spots: [BLUE_SPOT, PINK_SPOT], liquid: AGAR, caption: L('Fe only', 'Fe sahaja') },
        ],
      },
    }),
])

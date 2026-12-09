import { L } from './dsl.js'
import { q } from './bab10q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 2 (DSKP 10.0) — SUBTOPIC PRACTICE, PART B (2.3 – 2.4)
   15 practice-only questions per subtopic. Never put these in an objective set.
   2.3: b10_45 – b10_59 · 2.4: b10_60 – b10_74
   ================================================================ */

export const BAB10_PRACTICE_B = Object.fromEntries([
  /* ======================= 2.3 Chemical Properties & Interconversion ======================= */
  q('b10_45', '2.3', 'refresh', ['2.3 Low Reactivity of Alkanes', '2.3 Kereaktifan Rendah Alkana'],
    ['Why are **alkanes** much **less reactive** than alkenes towards most laboratory reagents?', 'Mengapakah **alkana** jauh **kurang reaktif** berbanding dengan alkena terhadap kebanyakan reagen makmal?'],
    [
      ['Alkanes are saturated hydrocarbons containing only strong C–C and C–H single covalent bonds', 'Alkana ialah hidrokarbon tepu yang hanya mengandungi ikatan kovalen tunggal C–C dan C–H yang kuat'],
      ['Alkanes already have a full octet like noble gas atoms and contain no covalent bonds', 'Alkana sudah mempunyai oktet penuh seperti atom gas adi dan tiada ikatan kovalen'],
      ['Alkanes contain a C=C double bond that resists addition reactions', 'Alkana mengandungi ikatan ganda dua C=C yang menentang tindak balas penambahan'],
      ['Alkanes form protective oxide layers when exposed to air', 'Alkana membentuk lapisan oksida pelindung apabila terdedah kepada udara'],
    ],
    [
      ['Compare the bonds in an alkane (**C–C** single bonds) with an alkene (**C=C** double bond).', 'Bandingkan ikatan dalam alkana (ikatan tunggal **C–C**) dengan alkena (ikatan ganda dua **C=C**).'],
      ['Single **C–C** and **C–H** covalent bonds are strong and saturated, so no atoms can simply add across them.', 'Ikatan kovalen tunggal **C–C** dan **C–H** adalah kuat serta tepu, jadi tiada atom boleh ditambah merentasinya.'],
    ],
    ['**Alkanes** are **saturated** hydrocarbons whose **C–C** and **C–H** single covalent bonds are strong and non-polar, so they do not react with aqueous Br₂ or acidified KMnO₄. Alkenes are reactive because one bond in **C=C** opens easily.', '**Alkana** ialah hidrokarbon **tepu** dengan ikatan kovalen tunggal **C–C** dan **C–H** yang sangat kuat, jadi ia tidak bertindak balas dengan air bromin atau KMnO₄ berasid. Alkena reaktif kerana satu ikatan dalam **C=C** mudah terbuka.']),

  q('b10_46', '2.3', 'advance', ['2.3 Complete Combustion of Alkane', '2.3 Pembakaran Lengkap Alkana'],
    ['**0.10 mol** of **propane, C₃H₈**, undergoes complete combustion in excess oxygen. What volume of **carbon dioxide gas** is produced at room conditions? [Molar volume = 24 dm³ mol⁻¹]', '**0.10 mol** **propana, C₃H₈**, mengalami pembakaran lengkap dalam oksigen berlebihan. Berapakah isi padu **gas karbon dioksida** yang terhasil pada keadaan bilik? [Isi padu molar = 24 dm³ mol⁻¹]'],
    ['7.2 dm³', '2.4 dm³', '9.6 dm³', '12.0 dm³'],
    [
      ['Write the balanced equation: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`.', 'Tulis persamaan kimia seimbang: `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`.'],
      ['1 mol C₃H₈ produces **3 mol CO₂**. Multiply moles of CO₂ by **24 dm³ mol⁻¹**.', '1 mol C₃H₈ menghasilkan **3 mol CO₂**. Darabkan mol CO₂ dengan **24 dm³ mol⁻¹**.'],
    ],
    ['From `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`, 0.10 mol C₃H₈ gives 3 × 0.10 = **0.30 mol CO₂**. Volume = 0.30 × 24 = **7.2 dm³**. **2.4 dm³** forgets the 1 : 3 mole ratio.', 'Daripada `C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`, 0.10 mol C₃H₈ menghasilkan 3 × 0.10 = **0.30 mol CO₂**. Isi padu = 0.30 × 24 = **7.2 dm³**. Nilai **2.4 dm³** mengabaikan nisbah mol 1 : 3.'],
    {
      math: [{ eq: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O' }, { expr: 'V = n × 24 dm³ mol⁻¹' }],
      work: [
        { expr: 'n(CO₂) = 3 × 0.10 = 0.30 mol' },
        { expr: 'V(CO₂) = 0.30 × 24 = 7.2 dm³' },
      ],
    }),

  q('b10_47', '2.3', 'refresh', ['2.3 Substitution Reaction of Alkanes', '2.3 Tindak Balas Penukargantian Alkana'],
    ['Methane reacts with **chlorine gas** to form chloromethane and hydrogen chloride: `CH₄ + Cl₂ → CH₃Cl + HCl`. What type of reaction is this, and what condition is required?', 'Metana bertindak balas dengan **gas klorin** membentuk klorometana dan hidrogen klorida: `CH₄ + Cl₂ → CH₃Cl + HCl`. Apakah jenis tindak balas ini dan apakah keadaan yang diperlukan?'],
    [
      ['Substitution reaction · presence of sunlight or ultraviolet (UV) light', 'Tindak balas penukargantian · kehadiran cahaya matahari atau sinaran ultraungu (UV)'],
      ['Addition reaction · room temperature in the dark', 'Tindak balas penambahan · suhu bilik dalam keadaan gelap'],
      ['Substitution reaction · nickel catalyst at 180 °C', 'Tindak balas penukargantian · mangkin nikel pada suhu 180 °C'],
      ['Dehydration reaction · heated porcelain chips', 'Tindak balas pendehidratan · serpihan porselin yang dipanaskan'],
    ],
    [
      ['One **H atom** in CH₄ is **replaced** one-for-one by one **Cl atom**.', 'Satu **atom H** dalam CH₄ **digantikan** satu lawan satu oleh satu **atom Cl**.'],
      ['Alkanes will not react with halogens in the dark — what energy splits Cl₂ to start the reaction?', 'Alkana tidak bertindak balas dengan halogen dalam gelap — tenaga apakah yang memulakan tindak balas ini?'],
    ],
    ['Because CH₄ is saturated, H atoms are **replaced** one by one by Cl atoms in a **substitution reaction**, which requires **sunlight or ultraviolet (UV) radiation** to provide energy. Addition happens in alkenes even in the dark.', 'Oleh sebab CH₄ adalah tepu, atom H **digantikan** satu demi satu oleh atom Cl melalui **tindak balas penukargantian**, yang memerlukan **cahaya matahari atau sinaran ultraungu (UV)**. Tindak balas penambahan berlaku pada alkena walaupun dalam gelap.']),

  q('b10_48', '2.3', 'refresh', ['2.3 Hydrogenation of Alkene', '2.3 Penghidrogenan Alkena'],
    ['Propene, **C₃H₆**, is converted into propane, **C₃H₈**, by **hydrogenation**. Which reagent and condition are needed?', 'Propena, **C₃H₆**, ditukarkan kepada propana, **C₃H₈**, melalui **penghidrogenan**. Reagen dan keadaan manakah yang diperlukan?'],
    [
      ['Hydrogen gas (H₂), nickel (Ni) or platinum (Pt) catalyst at 180 °C', 'Gas hidrogen (H₂), mangkin nikel (Ni) atau platinum (Pt) pada suhu 180 °C'],
      ['Steam (H₂O), phosphoric acid (H₃PO₄) catalyst at 300 °C and 60 atm', 'Stim (H₂O), mangkin asid fosforik (H₃PO₄) pada suhu 300 °C dan tekanan 60 atm'],
      ['Hydrogen chloride gas (HCl) under ultraviolet light', 'Gas hidrogen klorida (HCl) di bawah sinaran ultraungu'],
      ['Acidified potassium manganate(VII) solution heated under reflux', 'Larutan kalium manganat(VII) berasid yang dipanaskan secara refluks'],
    ],
    [
      ['**Hydrogenation** = addition of **H₂** across a **C=C** double bond.', '**Penghidrogenan** = penambahan **H₂** merentasi ikatan ganda dua **C=C**.'],
      ['Think of the metal catalyst used at **180 °C** (the same one used to harden vegetable oil into margarine!).', 'Fikirkan mangkin logam pada **180 °C** (mangkin sama yang menukarkan minyak sayuran kepada marjerin!).'],
    ],
    ['Catalytic **hydrogenation** adds **H₂** across **C=C** in the presence of a **nickel (Ni) or platinum (Pt) catalyst at 180 °C**: `C₃H₆ + H₂ → C₃H₈`. Steam with H₃PO₄ at 300 °C and 60 atm is **hydration** (forming propanol).', '**Penghidrogenan** bermangkin menambah **H₂** merentasi **C=C** dengan kehadiran **mangkin nikel (Ni) atau platinum (Pt) pada suhu 180 °C**: `C₃H₆ + H₂ → C₃H₈`. Stim dengan H₃PO₄ pada 300 °C dan 60 atm ialah **penghidratan** (membentuk propanol).']),

  q('b10_49', '2.3', 'refresh', ['2.3 Halogenation of Ethene', '2.3 Penghalogenan Etena'],
    ['**Diagram 1** shows the product formed when **ethene gas** is bubbled through **bromine water**. What is the **IUPAC name** of this product?', '**Rajah 1** menunjukkan hasil yang terbentuk apabila **gas etena** dialirkan ke dalam **air bromin**. Apakah **nama IUPAC** bagi hasil ini?'],
    [
      ['1,2-dibromoethane', '1,2-dibromoetana'],
      ['1,1-dibromoethane', '1,1-dibromoetana'],
      ['Bromoethane', 'Bromoetana'],
      ['1,2-dibromoethene', '1,2-dibromoetena'],
    ],
    [
      ['When **C=C** opens in an addition reaction with **Br₂**, one Br atom attaches to **each** of the two carbons.', 'Apabila ikatan **C=C** terbuka dalam tindak balas penambahan dengan **Br₂**, satu atom Br terikat pada **setiap** atom karbon tersebut.'],
      ['Notice the bond between the two carbons is now a **single bond** (**-ethane**, not -ethene).', 'Perhatikan ikatan antara kedua-dua karbon kini ialah **ikatan tunggal** (**-etana**, bukan -etena).'],
    ],
    ['`C₂H₄ + Br₂ → CH₂BrCH₂Br`: one bromine atom adds to C-1 and the other to C-2, while the double bond becomes a single bond, forming **1,2-dibromoethane**. **Bromoethane** is formed with HBr, not Br₂.', '`C₂H₄ + Br₂ → CH₂BrCH₂Br`: satu atom bromin ditambah pada C-1 dan satu lagi pada C-2, manakala ikatan ganda dua menjadi ikatan tunggal, membentuk **1,2-dibromoetana**. **Bromoetana** terbentuk dengan HBr, bukan Br₂.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'Br' },
          { t: 'H', b: 'Br', r: 'H' },
        ],
      },
    }),

  q('b10_50', '2.3', 'refresh', ['2.3 Oxidation of Alkene with KMnO₄', '2.3 Pengoksidaan Alkena dengan KMnO₄'],
    ['Ethene gas is shaken with **acidified potassium manganate(VII), KMnO₄**, solution. What observation and organic product are obtained?', 'Gas etena digoncangkan dengan larutan **kalium manganat(VII) berasid, KMnO₄**. Apakah pemerhatian dan hasil organik yang diperoleh?'],
    [
      ['Purple solution is decolourised · Ethane-1,2-diol', 'Larutan ungu dinyahwarnakan · Etana-1,2-diol'],
      ['Orange solution turns green · Ethanoic acid', 'Larutan jingga bertukar hijau · Asid etanoik'],
      ['Purple solution turns brown · Ethanol', 'Larutan ungu bertukar perang · Etanol'],
      ['No colour change · Ethane', 'Tiada perubahan warna · Etana'],
    ],
    [
      ['What colour is acidified **KMnO₄** solution before reaction?', 'Apakah warna larutan **KMnO₄** berasid sebelum tindak balas?'],
      ['`C₂H₄ + H₂O + [O] → CH₂(OH)CH₂(OH)`: two **–OH** groups add across **C=C** to form a **diol**!', '`C₂H₄ + H₂O + [O] → CH₂(OH)CH₂(OH)`: dua kumpulan **–OH** ditambah merentasi **C=C** membentuk **diol**!'],
    ],
    ['Alkenes decolourise **purple acidified KMnO₄** solution via oxidation (`C₂H₄ + H₂O + [O] → CH₂(OH)CH₂(OH)`), forming **ethane-1,2-diol**. "Orange turns green" belongs to acidified **K₂Cr₂O₇** oxidising an alcohol to a carboxylic acid.', 'Alkena menyahwarnakan larutan **KMnO₄ berasid yang berwarna ungu** melalui pengoksidaan (`C₂H₄ + H₂O + [O] → CH₂(OH)CH₂(OH)`), menghasilkan **etana-1,2-diol**. "Jingga bertukar hijau" ialah bagi **K₂Cr₂O₇** berasid yang mengoksidakan alkohol kepada asid karboksilik.']),

  q('b10_51', '2.3', 'advance', ['2.3 Addition Polymerisation', '2.3 Pempolimeran Penambahan'],
    ['**Diagram 1** shows the repeating structure of a synthetic polymer formed by **addition polymerisation**. Which **monomer** was used to make this polymer?', '**Rajah 1** menunjukkan unit ulangan bagi suatu polimer sintetik yang terhasil melalui **pempolimeran penambahan**. **Monomer** manakah yang digunakan untuk menghasilkan polimer ini?'],
    [
      ['Propene, CH₂=CHCH₃', 'Propena, CH₂=CHCH₃'],
      ['Propane, CH₃CH₂CH₃', 'Propana, CH₃CH₂CH₃'],
      ['Ethene, CH₂=CH₂', 'Etena, CH₂=CH₂'],
      ['Propan-1-ol, CH₃CH₂CH₂OH', 'Propan-1-ol, CH₃CH₂CH₂OH'],
    ],
    [
      ['Remove the side continuation bonds and restore the **C=C double bond** between the two backbone carbons inside the brackets.', 'Buang ikatan sambungan di tepi dan kembalikan **ikatan ganda dua C=C** antara dua karbon tulang belakang di dalam kurungan.'],
      ['Count the total carbons in one repeat unit: **2 backbone carbons + 1 CH₃ branch = 3 carbons**.', 'Kira jumlah karbon dalam satu unit ulangan: **2 karbon rantai + 1 cabang CH₃ = 3 karbon**.'],
    ],
    ['Restoring the **C=C** double bond between the two backbone carbons gives **CH₂=CHCH₃ (propene)**, which polymerises into **polypropene**. **Propane** has no C=C double bond and cannot undergo addition polymerisation.', 'Mengembalikan ikatan ganda dua **C=C** antara dua karbon rantai menghasilkan **CH₂=CHCH₃ (propena)**, yang berpolimer menjadi **polipropena**. **Propana** tiada ikatan ganda dua C=C dan tidak boleh menjalani pempolimeran penambahan.'],
    {
      figure: {
        kind: 'struct',
        polymer: true,
        chain: [
          { t: 'H', b: 'H' },
          { t: 'H', b: 'CH₃' },
        ],
      },
    }),

  q('b10_52', '2.3', 'refresh', ['2.3 Fermentation of Glucose', '2.3 Penapaian Glukosa'],
    ['Ethanol is prepared in the laboratory by **fermentation** of glucose solution with **yeast** at **30 °C** in the absence of oxygen. Why does fermentation stop if the mixture is heated to **70 °C**?', 'Etanol disediakan di makmal melalui **penapaian** larutan glukosa bersama **yis** pada suhu **30 °C** tanpa kehadiran oksigen. Mengapakah penapaian terhenti jika campuran dipanaskan kepada **70 °C**?'],
    [
      ['The zymase enzyme secreted by yeast is denatured at high temperature', 'Enzim zimase yang dirembeskan oleh yis ternyahasli pada suhu tinggi'],
      ['Glucose solidifies and precipitates out of water at 70 °C', 'Glukosa membeku dan termendak keluar daripada air pada suhu 70 °C'],
      ['Carbon dioxide reacts backwards with ethanol to re-form glucose', 'Karbon dioksida bertindak balas semula dengan etanol membentuk glukosa'],
      ['Ethanol freezes at 70 °C and blocks the delivery tube', 'Etanol membeku pada suhu 70 °C dan menyumbat salur penghantar'],
    ],
    [
      ['Yeast contains a biological catalyst (**enzyme**) called **zymase**.', 'Yis mengandungi mangkin biologi (**enzim**) yang dinamakan **zimase**.'],
      ['What happens to protein enzymes when heated far above their optimum temperature (~30 °C)?', 'Apakah yang berlaku kepada enzim protein apabila dipanaskan jauh melebihi suhu optimumnya (~30 °C)?'],
    ],
    ['Yeast secretes the enzyme **zymase** (`C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂`), which works best around **30 °C**. At **70 °C**, the yeast is killed and **zymase is denatured**, stopping fermentation.', 'Yis merembeskan enzim **zimase** (`C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂`) yang berfungsi paling optimum sekitar **30 °C**. Pada **70 °C**, yis mati dan **enzim zimase ternyahasli**, menghentikan penapaian.']),

  q('b10_53', '2.3', 'refresh', ['2.3 Clean Combustion of Alcohols', '2.3 Pembakaran Bersih Alkohol'],
    ['Which observation is made when **liquid ethanol** burns completely in air, and what is the balanced equation?', 'Apakah pemerhatian apabila **cecair etanol** terbakar lengkap di udara, dan apakah persamaan seimbangnya?'],
    [
      ['Clean blue flame without soot · C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'Nyalaan biru bersih tanpa jelaga · C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'],
      ['Yellow very sooty flame · C₂H₅OH + 2O₂ → 2CO + 3H₂O', 'Nyalaan kuning sangat berjelaga · C₂H₅OH + 2O₂ → 2CO + 3H₂O'],
      ['Clean blue flame without soot · C₂H₅OH + 2O₂ → 2CO₂ + 3H₂O', 'Nyalaan biru bersih tanpa jelaga · C₂H₅OH + 2O₂ → 2CO₂ + 3H₂O'],
      ['Green flame with white smoke · 2C₂H₅OH + 5O₂ → 4CO₂ + 3H₂O', 'Nyalaan hijau dengan asap putih · 2C₂H₅OH + 5O₂ → 4CO₂ + 3H₂O'],
    ],
    [
      ['Ethanol already has an oxygen atom in its molecule and a relatively low % of carbon, so it burns cleanly.', 'Etanol sudah mempunyai satu atom oksigen dalam molekulnya dan peratus karbon yang rendah, jadi ia terbakar bersih.'],
      ['Count oxygen atoms carefully on the right of `2CO₂ + 3H₂O` (**7 O atoms**), then subtract the **1 O already in C₂H₅OH**!', 'Kira atom oksigen di sebelah kanan `2CO₂ + 3H₂O` (**7 atom O**), kemudian tolak **1 O yang sudah ada dalam C₂H₅OH**!'],
    ],
    ['Ethanol burns completely with a **clean, non-sooty blue flame**. On the product side, 2CO₂ + 3H₂O has **7 O atoms**; since C₂H₅OH already supplies **1 O**, we need 6 more O atoms = **3O₂** (`C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O`). Forgetting the O in ethanol is why students miswrite 2O₂ or 3.5O₂!', 'Etanol terbakar lengkap dengan **nyalaan biru bersih tanpa jelaga**. Di sebelah hasil, 2CO₂ + 3H₂O mempunyai **7 atom O**; oleh sebab C₂H₅OH sudah membekalkan **1 O**, kita perlukan 6 lagi atom O = **3O₂** (`C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O`).']),

  q('b10_54', '2.3', 'refresh', ['2.3 Oxidation of Ethanol', '2.3 Pengoksidaan Etanol'],
    ['**Diagram 1** shows **ethanol** heated with **acidified potassium dichromate(VI), K₂Cr₂O₇**, solution. What colour change occurs, and what is the distillate collected?', '**Rajah 1** menunjukkan **etanol** dipanaskan bersama larutan **kalium dikromat(VI) berasid, K₂Cr₂O₇**. Apakah perubahan warna yang berlaku dan apakah hasil sulingan yang diperoleh?'],
    [
      ['Orange to green · Ethanoic acid, CH₃COOH', 'Jingga kepada hijau · Asid etanoik, CH₃COOH'],
      ['Purple to colourless · Ethanoic acid, CH₃COOH', 'Ungu kepada tak berwarna · Asid etanoik, CH₃COOH'],
      ['Orange to green · Ethene, C₂H₄', 'Jingga kepada hijau · Etena, C₂H₄'],
      ['Green to orange · Ethyl ethanoate, CH₃COOC₂H₅', 'Hijau kepada jingga · Etil etanoat, CH₃COOC₂H₅'],
    ],
    [
      ['Dichromate(VI) ions (**Cr₂O₇²⁻**) are **orange** and are reduced to **green** chromium(III) ions (**Cr³⁺**).', 'Ion dikromat(VI) (**Cr₂O₇²⁻**) berwarna **jingga** dan diturunkan kepada ion kromium(III) (**Cr³⁺**) yang berwarna **hijau**.'],
      ['Oxidation converts a 2-carbon alcohol (**ethanol**) into a 2-carbon **carboxylic acid**.', 'Pengoksidaan menukarkan alkohol 2-karbon (**etanol**) kepada **asid karboksilik** 2-karbon.'],
    ],
    ['When heated with **acidified K₂Cr₂O₇**, ethanol is oxidised (`C₂H₅OH + 2[O] → CH₃COOH + H₂O`) to **ethanoic acid** (vinegar smell, turns moist blue litmus red), while the solution turns from **orange to green**. Purple to colourless is for acidified **KMnO₄**.', 'Apabila dipanaskan dengan **K₂Cr₂O₇ berasid**, etanol dioksidakan (`C₂H₅OH + 2[O] → CH₃COOH + H₂O`) kepada **asid etanoik** (berbau cuka), manakala warna larutan berubah daripada **jingga kepada hijau**. Ungu kepada tak berwarna ialah bagi **KMnO₄** berasid.'],
    {
      figure: {
        kind: 'tubes',
        items: [
          { liquid: '#EE8B28', caption: [L('Ethanol + H⁺/K₂Cr₂O₇', 'Etanol + H⁺/K₂Cr₂O₇'), L('(before heating)', '(sebelum dipanaskan)')] },
          { liquid: '#58B36E', caption: [L('After heating', 'Selepas dipanaskan'), L('(green solution)', '(larutan hijau)')] },
        ],
      },
    }),

  q('b10_55', '2.3', 'advance', ['2.3 Comparing Flame Sootiness', '2.3 Membandingkan Kejelagaan Nyalaan'],
    ['Equal volumes of liquid **hexane (C₆H₁₄)** and **hex-1-ene (C₆H₁₂)** are burnt separately in porcelain dishes beneath white filter paper. Why does **hex-1-ene** deposit **more black soot** on the filter paper?', 'Isi padu sama banyak cecair **heksana (C₆H₁₄)** dan **heks-1-ena (C₆H₁₂)** dibakar secara berasingan di dalam mangkuk porselin di bawah kertas turas putih. Mengapakah **heks-1-ena** meninggalkan **lebih banyak jelaga hitam** pada kertas turas?'],
    [
      ['Hex-1-ene has a higher percentage of carbon by mass (85.7%) than hexane (83.7%)', 'Heks-1-ena mempunyai peratus jisim karbon per molekul yang lebih tinggi (85.7%) berbanding heksana (83.7%)'],
      ['Hex-1-ene has more carbon atoms per molecule than hexane', 'Heks-1-ena mempunyai lebih banyak atom karbon per molekul berbanding heksana'],
      ['Hex-1-ene has a higher relative molecular mass than hexane', 'Heks-1-ena mempunyai jisim molekul relatif yang lebih tinggi daripada heksana'],
      ['Hex-1-ene contains oxygen atoms that block combustion', 'Heks-1-ena mengandungi atom oksigen yang menghalang pembakaran'],
    ],
    [
      ['Both molecules have **6 carbon atoms**, so "more carbon atoms" is false!', 'Kedua-dua molekul mempunyai **6 atom karbon**, jadi "lebih banyak atom karbon" adalah salah!'],
      ['Compare their **percentage of carbon by mass**: 72 ÷ 84 vs 72 ÷ 86.', 'Bandingkan **peratus jisim karbon**: 72 ÷ 84 berbanding 72 ÷ 86.'],
    ],
    ['Both molecules have 6 C atoms, **but hex-1-ene has fewer H atoms** (Mr = 84 vs 86), giving it a **higher percentage of carbon by mass** (72/84 × 100% = **85.7%** vs 72/86 × 100% = **83.7%**). Higher % C causes more unburnt carbon particles (**soot**).', 'Kedua-dua molekul mempunyai 6 atom C, **tetapi heks-1-ena mempunyai kurang atom H** (JMR = 84 lwn 86), menjadikannya mempunyai **peratus jisim karbon yang lebih tinggi** (72/84 × 100% = **85.7%** lwn **83.7%**). Peratus C lebih tinggi menghasilkan lebih banyak **jelaga**.']),

  q('b10_56', '2.3', 'refresh', ['2.3 Reactions of Ethanoic Acid', '2.3 Tindak Balas Asid Etanoik'],
    ['Aqueous **ethanoic acid, CH₃COOH**, is added separately to four test tubes containing **magnesium ribbon**, **calcium carbonate**, **copper(II) oxide** and **copper powder**. In which test tube is **no reaction** observed?', '**Asid etanoik akueus, CH₃COOH**, ditambahkan secara berasingan ke dalam empat tabung uji yang mengandungi **pita magnesium**, **kalsium karbonat**, **kuprum(II) oksida** dan **serbuk kuprum**. Dalam tabung uji manakah **tiada tindak balas** diperhatikan?'],
    [
      ['Copper powder, Cu', 'Serbuk kuprum, Cu'],
      ['Magnesium ribbon, Mg', 'Pita magnesium, Mg'],
      ['Calcium carbonate, CaCO₃', 'Kalsium karbonat, CaCO₃'],
      ['Copper(II) oxide, CuO', 'Kuprum(II) oksida, CuO'],
    ],
    [
      ['Ethanoic acid behaves as a typical **weak acid** (`CH₃COOH ⇌ CH₃COO⁻ + H⁺`).', 'Asid etanoik bertindak sebagai **asid lemah** biasa (`CH₃COOH ⇌ CH₃COO⁻ + H⁺`).'],
      ['Recall the reactivity series: can an unreactive metal **below hydrogen** displace H₂ from an acid?', 'Ingat semula siri kereaktifan logam: bolehkah logam kurang reaktif **di bawah hidrogen** menyesarkan H₂ daripada asid?'],
    ],
    ['**Copper metal (Cu)** is below hydrogen in the reactivity series, so it **does not react** with ethanoic acid. Mg produces H₂ gas, CaCO₃ produces CO₂ gas, and black **CuO** (a base!) neutralises warm ethanoic acid to form a blue copper(II) ethanoate solution.', '**Logam kuprum (Cu)** berada di bawah hidrogen dalam siri kereaktifan, jadi ia **tidak bertindak balas** dengan asid etanoik. Mg membebaskan gas H₂, CaCO₃ membebaskan gas CO₂, manakala **CuO** (bes!) meneutralkan asid etanoik panas membentuk larutan biru kuprum(II) etanoat.']),

  q('b10_57', '2.3', 'refresh', ['2.3 Esterification Role of H₂SO₄', '2.3 Peranan H₂SO₄ dalam Pengesteran'],
    ['Glacial **ethanoic acid** and **ethanol** are warmed with a few drops of **concentrated sulphuric acid**, then poured into a beaker of water. What is the role of concentrated H₂SO₄, and what is observed?', '**Asid etanoik** glasial dan **etanol** dipanaskan bersama beberapa titis **asid sulfurik pekat**, kemudian dituang ke dalam bikar berisi air. Apakah peranan H₂SO₄ pekat dan apakah pemerhatiannya?'],
    [
      ['Catalyst · A sweet fruity-smelling oily layer floats on top of the water', 'Mangkin · Lapisan berminyak berbau wangi buah-buahan terapung di permukaan air'],
      ['Oxidising agent · The solution turns from orange to green', 'Agen pengoksidaan · Larutan bertukar daripada jingga kepada hijau'],
      ['Neutralising base · Effervescence of carbon dioxide gas turns limewater cloudy', 'Bes peneutral · Pembuakan gas karbon dioksida mengeruhkan air kapur'],
      ['Solvent · A white precipitate sinks to the bottom of the beaker', 'Pelarut · Mendakan putih tenggelam ke dasar bikar'],
    ],
    [
      ['`CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O` is **esterification**.', '`CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O` ialah tindak balas **pengesteran**.'],
      ['Concentrated H₂SO₄ speeds up esterification, and the ester formed (**ethyl ethanoate**) is insoluble and less dense than water.', 'H₂SO₄ pekat mempercepat pengesteran, dan ester yang terhasil (**etil etanoat**) tak larut serta kurang tumpat daripada air.'],
    ],
    ['Concentrated **H₂SO₄** acts as a **catalyst** for esterification. The product, **ethyl ethanoate**, is insoluble in water, less dense than water, and smells sweet/fruity, so it floats as a fragrant oily layer on the water surface.', '**H₂SO₄** pekat bertindak sebagai **mangkin** bagi pengesteran. Hasilnya, **etil etanoat**, tidak larut dalam air, kurang tumpat daripada air, serta berbau wangi buah-buahan, lalu terapung sebagai lapisan berminyak di atas air.']),

  q('b10_58', '2.3', 'advance', ['2.3 Naming & Formula of Ester Product', '2.3 Nama & Formula Hasil Ester'],
    ['What are the **IUPAC name** and **molecular formula** of the ester formed when **methanoic acid (HCOOH)** reacts with **butan-1-ol (C₄H₉OH)** in the presence of concentrated H₂SO₄?', 'Apakah **nama IUPAC** dan **formula molekul** bagi ester yang terbentuk apabila **asid metanoik (HCOOH)** bertindak balas dengan **butan-1-ol (C₄H₉OH)** dengan kehadiran H₂SO₄ pekat?'],
    [
      ['Butyl methanoate · HCOOC₄H₉', 'Butil metanoat · HCOOC₄H₉'],
      ['Methyl butanoate · C₃H₇COOCH₃', 'Metil butanoat · C₃H₇COOCH₃'],
      ['Butyl ethanoate · CH₃COOC₄H₉', 'Butil etanoat · CH₃COOC₄H₉'],
      ['Butanoic methanoate · C₄H₉COOH', 'Butanoik metanoat · C₄H₉COOH'],
    ],
    [
      ['Ester names have two words: **[alkyl from alcohol] + [alkanoate from carboxylic acid]**.', 'Nama ester terdiri daripada dua perkataan: **[alkil daripada alkohol] + [alkanoat daripada asid karboksilik]**.'],
      ['**Butan-1-ol** gives **butyl**; **methanoic acid** gives **methanoate** (**HCOO–**).', '**Butan-1-ol** memberi **butil**; **asid metanoik** memberi **metanoat** (**HCOO–**).'],
    ],
    ['From `HCOOH + C₄H₉OH → HCOOC₄H₉ + H₂O`, the alcohol (**butan-1-ol**) supplies the **butyl** group and **methanoic acid** supplies the **methanoate** group: **butyl methanoate, HCOOC₄H₉**. **Methyl butanoate** comes from methanol + butanoic acid!', 'Daripada `HCOOH + C₄H₉OH → HCOOC₄H₉ + H₂O`, alkohol (**butan-1-ol**) membekalkan kumpulan **butil** manakala **asid metanoik** membekalkan kumpulan **metanoat**: **butil metanoat, HCOOC₄H₉**. **Metil butanoat** pula terhasil daripada metanol + asid butanoik!']),

  q('b10_59', '2.3', 'advance', ['2.3 Three Reactions of Ethanol', '2.3 Tiga Tindak Balas Etanol'],
    ['**Diagram 1** summarises three reactions (**I**, **II** and **III**) of **ethanol, C₂H₅OH**. What are the names of **Reactions I, II and III**?', '**Rajah 1** meringkaskan tiga tindak balas (**I**, **II** dan **III**) bagi **etanol, C₂H₅OH**. Apakah nama bagi **Tindak Balas I, II dan III**?'],
    [
      ['I: Dehydration · II: Oxidation · III: Esterification', 'I: Pendehidratan · II: Pengoksidaan · III: Pengesteran'],
      ['I: Hydration · II: Oxidation · III: Neutralisation', 'I: Penghidratan · II: Pengoksidaan · III: Peneutralan'],
      ['I: Dehydration · II: Reduction · III: Esterification', 'I: Pendehidratan · II: Penurunan · III: Pengesteran'],
      ['I: Cracking · II: Fermentation · III: Substitution', 'I: Peretakan · II: Penapaian · III: Penukargantian'],
    ],
    [
      ['**I**: Ethanol → Ethene + H₂O (loses water). **II**: Ethanol → Ethanoic acid (gains oxygen / loses hydrogen).', '**I**: Etanol → Etena + H₂O (hilang air). **II**: Etanol → Asid etanoik (menerima oksigen).'],
      ['**III**: Ethanol + Ethanoic acid → Ethyl ethanoate + H₂O.', '**III**: Etanol + Asid etanoik → Etil etanoat + H₂O.'],
    ],
    ['Removing water from ethanol to make ethene is **dehydration (I)** (not hydration, which is the reverse!). Converting ethanol to ethanoic acid with an oxidising agent is **oxidation (II)**. Reacting an alcohol with a carboxylic acid ( NOT a base, so NOT neutralisation!) is **esterification (III)**.', 'Menyingkirkan air daripada etanol membentuk etena ialah **pendehidratan (I)** (bukan penghidratan!). Menukarkan etanol kepada asid etanoik ialah **pengoksidaan (II)**. Tindak balas alkohol dengan asid karboksilik ialah **pengesteran (III)** (bukan peneutralan!).'],
    {
      figure: {
        kind: 'flowmap',
        w: 356,
        h: 170,
        nodes: [
          { id: 'eth', x: 64, y: 85, w: 94, hi: true, label: [L('Ethanol', 'Etanol'), 'C₂H₅OH'] },
          { id: 'ene', x: 282, y: 28, w: 118, label: [L('Ethene, C₂H₄', 'Etena, C₂H₄')] },
          { id: 'acid', x: 282, y: 85, w: 118, label: [L('Ethanoic acid', 'Asid etanoik')] },
          { id: 'est', x: 282, y: 142, w: 118, label: [L('Ethyl ethanoate', 'Etil etanoat')] },
        ],
        edges: [
          { from: 'eth', to: 'ene', label: L('I', 'I'), lx: 166, ly: 44 },
          { from: 'eth', to: 'acid', label: L('II', 'II'), lx: 166, ly: 78 },
          { from: 'eth', to: 'est', label: [L('III (+ CH₃COOH)', 'III (+ CH₃COOH)')], lx: 168, ly: 132 },
        ],
      },
    }),

  /* ======================= 2.4 Isomers and Naming According to IUPAC ======================= */
  q('b10_60', '2.4', 'refresh', ['2.4 Meaning of Structural Isomerism', '2.4 Maksud Keisomeran Struktur'],
    ['**Structural isomers** are organic compounds that have…', '**Isomer struktur** ialah sebatian-sebatian organik yang mempunyai…'],
    [
      ['the same molecular formula but different structural formulae', 'formula molekul yang sama tetapi formula struktur yang berbeza'],
      ['the same structural formula but different molecular formulae', 'formula struktur yang sama tetapi formula molekul yang berbeza'],
      ['the same empirical formula but different relative molecular masses', 'formula empirik yang sama tetapi jisim molekul relatif yang berbeza'],
      ['the same boiling point and identical physical properties', 'takat didih dan sifat fizik yang sama'],
    ],
    [
      ['Count the exact atoms in butane and 2-methylpropane: both are **C₄H₁₀**.', 'Kira bilangan atom dalam butana dan 2-metilpropana: kedua-duanya ialah **C₄H₁₀**.'],
      ['What differs between them is **how the atoms are bonded together** (their structure).', 'Yang berbeza ialah **cara atom-atom diikat bersama** (strukturnya).'],
    ],
    ['**Structural isomerism** is the phenomenon where two or more compounds share the **same molecular formula** (same exact count of atoms and same Mr) **but have different structural formulae** (different chain branching or functional group position).', '**Keisomeran struktur** ialah fenomena apabila dua atau lebih sebatian mempunyai **formula molekul yang sama** (bilangan atom dan JMR yang sama) **tetapi formula struktur yang berbeza** (percabangan rantai atau kedudukan kumpulan berfungsi berbeza).']),

  q('b10_61', '2.4', 'refresh', ['2.4 First Alkane with Isomers', '2.4 Alkana Pertama Mempunyai Isomer'],
    ['Which alkane is the **smallest alkane** that exhibits **structural isomerism**?', 'Alkana manakah merupakan **alkana terkecil** yang menunjukkan **keisomeran struktur**?'],
    [
      ['Butane, C₄H₁₀', 'Butana, C₄H₁₀'],
      ['Propane, C₃H₈', 'Propana, C₃H₈'],
      ['Ethane, C₂H₆', 'Etana, C₂H₆'],
      ['Methane, CH₄', 'Metana, CH₄'],
    ],
    [
      ['To make a **branched chain**, a methyl group (**–CH₃**) must sit on an **inner** carbon atom (not C-1!).', 'Untuk membentuk **rantai bercabang**, kumpulan metil (**–CH₃**) mesti berada pada karbon **tengah** (bukan C-1!).'],
      ['A 3-carbon chain with a methyl on C-2 needs **3 + 1 = 4 carbons in total**.', 'Rantai 3-karbon dengan cabang metil pada C-2 memerlukan **3 + 1 = 4 karbon kesemuanya**.'],
    ],
    ['**Methane (CH₄), ethane (C₂H₆) and propane (C₃H₈)** have **no isomers** because their carbon atoms can only connect in one continuous chain. **Butane (C₄H₁₀)** is the first alkane with isomers (**2 isomers**: butane and 2-methylpropane).', '**Metana (CH₄), etana (C₂H₆) dan propana (C₃H₈)** **tiada isomer** kerana atom karbonnya hanya boleh disambung dalam satu rantai berterusan. **Butana (C₄H₁₀)** ialah alkana pertama yang mempunyai isomer (**2 isomer**: butana dan 2-metilpropana).']),

  q('b10_62', '2.4', 'refresh', ['2.4 IUPAC Name of Branched Pentane', '2.4 Nama IUPAC Pentana Bercabang'],
    ['**Diagram 1** shows one of the three structural isomers of **C₅H₁₂**. What is its **IUPAC name**?', '**Rajah 1** menunjukkan salah satu daripada tiga isomer struktur bagi **C₅H₁₂**. Apakah **nama IUPAC** sebatian ini?'],
    [
      ['2,2-dimethylpropane', '2,2-dimetilpropana'],
      ['2-dimethylpropane', '2-dimetilpropana'],
      ['2-methylbutane', '2-metilbutana'],
      ['2,2-dimethylpentane', '2,2-dimetilpentane'],
    ],
    [
      ['Find the **longest continuous carbon chain**: going horizontally or vertically gives **3 carbons (propane)**.', 'Cari **rantai karbon berterusan yang paling panjang**: melintang atau menegak memberikan **3 karbon (propana)**.'],
      ['There are **two methyl branches** both attached to **C-2** — in IUPAC rules, every branch gets its own number!', 'Terdapat **dua cabang metil** pada **C-2** — mengikut peraturan IUPAC, setiap cabang mesti mempunyai nombornya sendiri!'],
    ],
    ['The longest chain has **3 carbons (propane)** with **two methyl groups on C-2**. IUPAC rules require repeating the locant for both substituents (**2,2-**) plus the prefix **di-**: **2,2-dimethylpropane**. Writing **2-dimethylpropane** drops the second locant.', 'Rantai terpanjang mempunyai **3 karbon (propana)** dengan **dua kumpulan metil pada C-2**. Peraturan IUPAC mewajibkan pengulangan nombor bagi kedua-dua cabang (**2,2-**) berserta awalan **di-**: **2,2-dimetilpropana**.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'H' },
          { t: 'CH₃', b: 'CH₃' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_63', '2.4', 'advance', ['2.4 Branching & Boiling Point of Isomers', '2.4 Percabangan & Takat Didih Isomer'],
    ['Pentane (b.p. **36 °C**), 2-methylbutane (b.p. **28 °C**) and 2,2-dimethylpropane (b.p. **9.5 °C**) are isomers of **C₅H₁₂**. Why does **more branching** lower the boiling point?', 'Pentana (t.d. **36 °C**), 2-metilbutana (t.d. **28 °C**) dan 2,2-dimetilpropana (t.d. **9.5 °C**) ialah isomer bagi **C₅H₁₂**. Mengapakah **lebih banyak percabangan** merendahkan takat didih?'],
    [
      ['Branched molecules are more compact with smaller surface area of contact, weakening van der Waals forces between molecules', 'Molekul bercabang lebih padat dengan luas permukaan sentuhan lebih kecil, melemahkan daya tarikan van der Waals antara molekul'],
      ['Branched molecules have smaller relative molecular masses than straight-chain molecules', 'Molekul bercabang mempunyai jisim molekul relatif lebih kecil daripada molekul rantai lurus'],
      ['Branching breaks C–H covalent bonds before boiling begins', 'Percabangan memutuskan ikatan kovalen C–H sebelum pendidihan bermula'],
      ['Straight-chain pentane forms hydrogen bonds whereas branched isomers cannot', 'Pentana rantai lurus membentuk ikatan hidrogen manakala isomer bercabang tidak boleh'],
    ],
    [
      ['All three isomers have the exact same formula **C₅H₁₂**, so their relative molecular mass (72) is **identical**!', 'Ketiga-tiga isomer mempunyai formula sama **C₅H₁₂**, maka jisim molekul relatifnya (72) adalah **sama**!'],
      ['Compare a long rod (pentane) vs a compact sphere (2,2-dimethylpropane): which has less surface contact with neighbours?', 'Bandingkan rod panjang (pentana) dengan bentuk sfera padat (2,2-dimetilpropana): yang manakah mempunyai luas sentuhan lebih kecil?'],
    ],
    ['All isomers share the same Mr, **but branched molecules are more spherical/compact**, reducing the **surface area of contact** between neighbouring molecules. As a result, **van der Waals intermolecular forces are weaker**, lowering the boiling point.', 'Semua isomer berkongsi JMR yang sama, **tetapi molekul bercabang adalah lebih padat/sfera**, mengurangkan **luas permukaan sentuhan** antara molekul. Akibatnya, **daya tarikan van der Waals antara molekul lebih lemah** dan takat didih menjadi lebih rendah.']),

  q('b10_64', '2.4', 'refresh', ['2.4 Properties of Positional Isomers', '2.4 Sifat Isomer Kedudukan'],
    ['Compare **but-1-ene** and **but-2-ene**. Which statement about these two isomers is correct?', 'Bandingkan **but-1-ena** dengan **but-2-ena**. Pernyataan manakah yang betul tentang kedua-dua isomer ini?'],
    [
      ['They have similar chemical properties because both contain the C=C functional group, but different physical properties', 'Kedua-duanya mempunyai sifat kimia yang serupa kerana mempunyai kumpulan berfungsi C=C, tetapi sifat fizik yang berbeza'],
      ['They have different chemical properties and identical boiling points', 'Kedua-duanya mempunyai sifat kimia yang berbeza dan takat didih yang sama'],
      ['But-1-ene decolourises bromine water whereas but-2-ene does not', 'But-1-ena menyahwarnakan air bromin manakala but-2-ena tidak'],
      ['They have different percentages of carbon by mass', 'Kedua-duanya mempunyai peratus jisim karbon yang berbeza'],
    ],
    [
      ['What determines the **chemical properties** of an organic molecule? Its **functional group**!', 'Apakah yang menentukan **sifat kimia** sesuatu molekul organik? **Kumpulan berfungsinya**!'],
      ['Both have **C=C** and the exact same formula **C₄H₈** (so identical % C), while their structures differ slightly.', 'Kedua-duanya mempunyai **C=C** dan formula molekul sama **C₄H₈** (peratus C sama), manakala strukturnya sedikit berbeza.'],
    ],
    ['**But-1-ene** and **but-2-ene** are positional isomers of **C₄H₈**. Because both possess the **C=C double bond**, they show **similar chemical properties** (both decolourise Br₂ water and acidified KMnO₄), **identical % C**, and **slightly different physical properties** (boiling & melting points).', '**But-1-ena** dan **but-2-ena** ialah isomer kedudukan bagi **C₄H₈**. Kerana kedua-duanya mempunyai **ikatan ganda dua C=C**, **sifat kimianya serupa** (kedua-duanya menyahwarnakan air bromin), **peratus C sama**, tetapi **sifat fiziknya berbeza**.']),

  q('b10_65', '2.4', 'refresh', ['2.4 Isomers of Butene (C₄H₈)', '2.4 Isomer Butena (C₄H₈)'],
    ['**Diagram 1** shows a branched alkene with molecular formula **C₄H₈**. What is its **IUPAC name**, and how many **alkene structural isomers** exist for **C₄H₈** in total?', '**Rajah 1** menunjukkan suatu alkena bercabang berformula molekul **C₄H₈**. Apakah **nama IUPAC** sebatian ini, dan berapakah jumlah **isomer struktur alkena** bagi **C₄H₈**?'],
    [
      ['2-methylpropene · 3 alkene isomers in total', '2-metilpropena · 3 isomer alkena kesemuanya'],
      ['2-methylbut-1-ene · 3 alkene isomers in total', '2-metilbut-1-ena · 3 isomer alkena kesemuanya'],
      ['2-methylpropene · 2 alkene isomers in total', '2-metilpropena · 2 isomer alkena kesemuanya'],
      ['1,1-dimethylethene · 4 alkene isomers in total', '1,1-dimetiletena · 4 isomer alkena kesemuanya'],
    ],
    [
      ['Longest chain containing **C=C** has **3 carbons** (**propene**), with one **–CH₃** branch on **C-2**.', 'Rantai terpanjang yang mengandungi **C=C** mempunyai **3 karbon** (**propena**), dengan satu cabang **–CH₃** pada **C-2**.'],
      ['List all C₄H₈ alkenes: **but-1-ene**, **but-2-ene**, and **2-methylpropene**!', 'Senaraikan semua alkena C₄H₈: **but-1-ena**, **but-2-ena**, dan **2-metilpropena**!'],
    ],
    ['The molecule has a 3-carbon main chain containing **C=C** with a methyl branch on C-2, so it is **2-methylpropene** (or 2-methylprop-1-ene). Together with **but-1-ene** and **but-2-ene**, **C₄H₈** has **3 alkene structural isomers**.', 'Molekul ini mempunyai rantai induk 3-karbon mengandungi **C=C** dengan cabang metil pada C-2, maka namanya **2-metilpropena** (atau 2-metilprop-1-ena). Bersama **but-1-ena** dan **but-2-ena**, **C₄H₈** mempunyai **3 isomer struktur alkena**.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', bond: 2 },
          { t: 'CH₃' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_66', '2.4', 'advance', ['2.4 Alkyne Isomer Count Trap (C₄H₆)', '2.4 Bilangan Isomer Alkuna (C₄H₆)'],
    ['How many **alkyne** structural isomers have the molecular formula **C₄H₆**, and what are they?', 'Berapakah bilangan isomer struktur **alkuna** yang mempunyai formula molekul **C₄H₆**, dan apakah nama-namanya?'],
    [
      ['2 isomers · but-1-yne and but-2-yne only', '2 isomer · but-1-una dan but-2-una sahaja'],
      ['3 isomers · but-1-yne, but-2-yne and 2-methylpropyne', '3 isomer · but-1-una, but-2-una dan 2-metilpropuna'],
      ['1 isomer · but-1-yne only', '1 isomer · but-1-una sahaja'],
      ['4 isomers · including 2,2-dimethylethyne', '4 isomer · termasuk 2,2-dimetiletuna'],
    ],
    [
      ['Try drawing "2-methylpropyne": C-1 has a **triple bond** to C-2 (`HC≡C–`), and C-2 is already bonded to C-3!', 'Cuba lukis "2-metilpropuna": C-1 mempunyai **ikatan ganda tiga** ke C-2 (`HC≡C–`), dan C-2 sudah terikat kepada C-3!'],
      ['How many covalent bonds can a carbon atom form? **Maximum 4**! So can C-2 hold an extra methyl branch?', 'Berapakah ikatan kovalen maksimum bagi satu atom karbon? **Maksimum 4**! Jadi bolehkah C-2 memegang cabang metil lagi?'],
    ],
    ['Carbon has a valency of **4**. In `HC≡C–CH₃`, C-2 already has **3 + 1 = 4 bonds**, so **2-methylpropyne cannot exist** (that would give C-2 five bonds!). Therefore, **C₄H₆** has only **2 alkyne isomers**: **but-1-yne** and **but-2-yne**.', 'Karbon hanya boleh membentuk **4 ikatan kovalen**. Dalam `HC≡C–CH₃`, C-2 sudah mempunyai **3 + 1 = 4 ikatan**, maka **2-metilpropuna tidak wujud** (kerana menjadikan 5 ikatan pada C-2!). Oleh itu, **C₄H₆** hanya mempunyai **2 isomer alkuna**: **but-1-una** dan **but-2-una**.']),

  q('b10_67', '2.4', 'advance', ['2.4 IUPAC Naming of Branched Alkyne', '2.4 Penamaan IUPAC Alkuna Bercabang'],
    ['**Diagram 1** shows a branched alkyne of molecular formula **C₅H₈**. What is its **IUPAC name**?', '**Rajah 1** menunjukkan suatu alkuna bercabang dengan formula molekul **C₅H₈**. Apakah **nama IUPAC** sebatian ini?'],
    [
      ['3-methylbut-1-yne', '3-metilbut-1-una'],
      ['2-methylbut-3-yne', '2-metilbut-3-una'],
      ['3-methylbut-1-ene', '3-metilbut-1-ena'],
      ['2-methylpent-4-yne', '2-metilpent-4-una'],
    ],
    [
      ['Look closely at the triple lines on the left: it is a **C≡C triple bond** (**-yne** / **-una**).', 'Perhatikan tiga garisan di sebelah kiri: ia ialah **ikatan ganda tiga C≡C** (**-una**).'],
      ['Number the 4-carbon parent chain from the end **nearest to C≡C** so the triple bond is at **C-1**.', 'Nomborkan rantai induk 4-karbon dari hujung yang **paling hampir dengan C≡C** supaya ikatan ganda tiga berada pada **C-1**.'],
    ],
    ['Numbering from the left gives the **C≡C** triple bond locant **1** (**but-1-yne**), putting the methyl branch on **C-3**: **3-methylbut-1-yne**. Notice C-3 (not C-2!) carries the methyl branch, keeping every carbon at 4 covalent bonds.', 'Penomboran dari kiri memberikan ikatan ganda tiga **C≡C** nombor **1** (**but-1-una**), meletakkan cabang metil pada **C-3**: **3-metilbut-1-una**. **2-metilbut-3-una** menomborkan dari hujung yang salah.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', bond: 3 },
          { bond: 1 },
          { t: 'CH₃', b: 'H' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_68', '2.4', 'refresh', ['2.4 First Alcohol with Isomers', '2.4 Alkohol Pertama Mempunyai Isomer'],
    ['Which alcohol is the **smallest alcohol** that exhibits **structural isomerism**?', 'Alkohol manakah merupakan **alkohol terkecil** yang mempunyai **isomer struktur**?'],
    [
      ['Propanol, C₃H₇OH', 'Propanol, C₃H₇OH'],
      ['Ethanol, C₂H₅OH', 'Etanol, C₂H₅OH'],
      ['Methanol, CH₃OH', 'Metanol, CH₃OH'],
      ['Butanol, C₄H₉OH', 'Butanol, C₄H₉OH'],
    ],
    [
      ['In **ethanol (CH₃CH₂OH)**, putting **–OH** on either carbon still gives C-1!', 'Dalam **etanol (CH₃CH₂OH)**, meletakkan **–OH** pada mana-mana satu karbon tetap memberikan C-1!'],
      ['With **3 carbons**, can **–OH** sit on an end carbon (**C-1**) OR the middle carbon (**C-2**)?', 'Dengan **3 karbon**, bolehkah **–OH** berada pada karbon hujung (**C-1**) ATAU karbon tengah (**C-2**)?'],
    ],
    ['Methanol (1 C) and ethanol (2 C) have only one possible alcohol structure. Isomerism in alcohols begins at **3 carbons (C₃H₇OH)**, which has **2 positional isomers**: **propan-1-ol** and **propan-2-ol**.', 'Metanol (1 C) dan etanol (2 C) hanya mempunyai satu struktur alkohol. Keisomeran alkohol bermula pada **3 karbon (C₃H₇OH)** yang mempunyai **2 isomer kedudukan**: **propan-1-ol** dan **propan-2-ol**.']),

  q('b10_69', '2.4', 'advance', ['2.4 Four Alcohol Isomers of Butanol', '2.4 Empat Isomer Alkohol bagi Butanol'],
    ['How many **alcohol** structural isomers (containing the **–OH** functional group) have the molecular formula **C₄H₉OH**?', 'Berapakah bilangan isomer struktur **alkohol** (mengandungi kumpulan berfungsi **–OH**) yang mempunyai formula molekul **C₄H₉OH**?'],
    ['4', '2', '3', '5'],
    [
      ['First count the straight-chain positions of **–OH** on a 4-carbon chain: **C-1** and **C-2** (**2 isomers**).', 'Kira dahulu kedudukan **–OH** pada rantai lurus 4-karbon: **C-1** dan **C-2** (**2 isomer**).'],
      ['Next use a branched 3-carbon chain (**2-methylpropane**) and place **–OH** on **C-1** or **C-2** (**2 more isomers**)!', 'Seterusnya gunakan rantai bercabang 3-karbon (**2-metilpropana**) dan letakkan **–OH** pada **C-1** atau **C-2** (**2 lagi isomer**)!'],
    ],
    ['**C₄H₉OH** has **4 alcohol isomers**: two straight-chain (**butan-1-ol**, **butan-2-ol**) and two branched-chain (**2-methylpropan-1-ol**, **2-methylpropan-2-ol**). (Note: butan-3-ol is just butan-2-ol numbered backwards!)', '**C₄H₉OH** mempunyai **4 isomer alkohol**: dua rantai lurus (**butan-1-ol**, **butan-2-ol**) dan dua rantai bercabang (**2-metilpropan-1-ol**, **2-metilpropan-2-ol**).']),

  q('b10_70', '2.4', 'advance', ['2.4 IUPAC Naming of Branched Alcohol', '2.4 Penamaan IUPAC Alkohol Bercabang'],
    ['**Diagram 1** shows one of the four alcohol isomers of **C₄H₉OH**. What is its **IUPAC name**?', '**Rajah 1** menunjukkan salah satu daripada empat isomer alkohol bagi **C₄H₉OH**. Apakah **nama IUPAC** sebatian ini?'],
    [
      ['2-methylpropan-2-ol', '2-metilpropan-2-ol'],
      ['2-methylpropan-1-ol', '2-metilpropan-1-ol'],
      ['2,2-dimethylethanol', '2,2-dimetiletanol'],
      ['butan-2-ol', 'butan-2-ol'],
    ],
    [
      ['Find the **longest continuous carbon chain** containing the carbon attached to **–OH** (3 carbons → **propan-**).', 'Cari **rantai karbon berterusan terpanjang** yang mengandungi karbon terikat pada **–OH** (3 karbon → **propan-**).'],
      ['Both the **–OH** group and the **–CH₃** methyl branch sit on **C-2**!', 'Kedua-dua kumpulan **–OH** dan cabang metil **–CH₃** berada pada **C-2**!'],
    ],
    ['The longest carbon chain containing C–OH has **3 carbons** (numbered 1, 2, 3), with **–OH** on **C-2** (**propan-2-ol**) and a **methyl** branch also on **C-2**: **2-methylpropan-2-ol**. **2,2-dimethylethanol** fails to pick the longest chain.', 'Rantai karbon terpanjang yang mengandungi C–OH mempunyai **3 karbon**, dengan **–OH** pada **C-2** (**propan-2-ol**) serta cabang **metil** juga pada **C-2**: **2-metilpropan-2-ol**.'],
    {
      figure: {
        kind: 'struct',
        chain: [
          { l: 'H', t: 'H', b: 'H' },
          { t: 'CH₃', b: 'OH' },
          { t: 'H', b: 'H', r: 'H' },
        ],
      },
    }),

  q('b10_71', '2.4', 'advance', ['2.4 Longest Chain Trap in IUPAC Naming', '2.4 Perangkap Rantai Terpanjang Penamaan IUPAC'],
    ['A student writes the condensed formula **CH₃CH₂CH(C₂H₅)CH₃** and mistakenly names it *"2-ethylbutane"*. What is its **correct IUPAC name**?', 'Seorang murid menulis formula termampat **CH₃CH₂CH(C₂H₅)CH₃** dan tersilap menamakannya *"2-etilbutana"*. Apakah **nama IUPAC yang betul** bagi sebatian ini?'],
    [
      ['3-methylpentane', '3-metilpentana'],
      ['2-methylpentane', '2-metilpentana'],
      ['2-ethylbutane', '2-etilbutana'],
      ['hexane', 'heksana'],
    ],
    [
      ['Expand the **–C₂H₅** group into **–CH₂CH₃** and trace the longest continuous path of carbons!', 'Kembangkan kumpulan **–C₂H₅** kepada **–CH₂CH₃** dan jejak laluan karbon berterusan yang paling panjang!'],
      ['Going `CH₃–CH₂–CH–CH₂–CH₃` gives a **5-carbon parent chain (pentane)** with **–CH₃** on the middle carbon (**C-3**).', 'Melalui `CH₃–CH₂–CH–CH₂–CH₃` memberikan **rantai induk 5-karbon (pentana)** dengan **–CH₃** pada karbon tengah (**C-3**).'],
    ],
    ['Expanding –C₂H₅ shows a **5-carbon continuous chain** (`CH₃–CH₂–CH(CH₃)–CH₂–CH₃`), NOT a 4-carbon chain! With 5 carbons in the parent chain and a methyl branch at **C-3**, the correct IUPAC name is **3-methylpentane**.', 'Apabila –C₂H₅ dikembangkan, rantai berterusan terpanjang mempunyai **5 atom karbon** (`CH₃–CH₂–CH(CH₃)–CH₂–CH₃`), bukannya 4! Dengan cabang metil pada **C-3**, nama IUPAC yang betul ialah **3-metilpentana**.']),

  q('b10_72', '2.4', 'refresh', ['2.4 IUPAC Naming of Esters', '2.4 Penamaan IUPAC Ester'],
    ['What is the **IUPAC name** of the ester with condensed structural formula **CH₃CH₂COOCH₃**?', 'Apakah **nama IUPAC** bagi ester dengan formula struktur termampat **CH₃CH₂COOCH₃**?'],
    [
      ['Methyl propanoate', 'Metil propanoat'],
      ['Propyl methanoate', 'Propil metanoat'],
      ['Ethyl ethanoate', 'Etil etanoat'],
      ['Methyl ethanoate', 'Metil etanoat'],
    ],
    [
      ['In **RCOOR\'**, the **R\'** attached directly to single-bonded oxygen (**–OCH₃**) names the first word (**alkyl**).', 'Dalam **RCOOR\'**, bahagian **R\'** yang terikat terus pada oksigen (**–OCH₃**) memberikan perkataan pertama (**alkil**).'],
      ['The **RCOO–** part (**CH₃CH₂COO–**) has **3 carbons in total**, naming the second word (**propanoate**).', 'Bahagian **RCOO–** (**CH₃CH₂COO–**) mempunyai **jumlah 3 karbon**, memberikan perkataan kedua (**propanoat**).'],
    ],
    ['**–OCH₃** (1 carbon, from methanol) gives **methyl**, while **CH₃CH₂COO–** (3 carbons including the C=O carbon, from propanoic acid) gives **propanoate**: **methyl propanoate**. **Propyl methanoate** would be `HCOOCH₂CH₂CH₃`.', '**–OCH₃** (1 karbon, daripada metanol) memberi **metil**, manakala **CH₃CH₂COO–** (3 karbon termasuk karbon C=O, daripada asid propanoik) memberi **propanoat**: **metil propanoat**. **Propil metanoat** pula berformula `HCOOCH₂CH₂CH₃`.']),

  q('b10_73', '2.4', 'refresh', ['2.4 Uses of Homologous Series', '2.4 Kegunaan Siri Homolog'],
    ['**Table 1** matches four organic compounds with their daily or industrial uses. Which row is **correct**?', '**Jadual 1** memadankan empat sebatian organik dengan kegunaan harian atau industrinya. Baris manakah yang **betul**?'],
    [
      ['Row Q (Ethyl ethanoate → organic solvent in nail varnish remover and artificial fruit flavourings)', 'Baris Q (Etil etanoat → pelarut organik dalam penanggal pengilat kuku dan perisa buah tiruan)'],
      ['Row P (Ethane → monomer for making polyethene plastic bags)', 'Baris P (Etana → monomer untuk membuat beg plastik polietena)'],
      ['Row R (Propan-1-ol → coagulating natural rubber latex in estates)', 'Baris R (Propan-1-ol → menggumpalkan lateks getah asli di ladang)'],
      ['Row S (Ethanoic acid → cooking gas inside household LPG cylinders)', 'Baris S (Asid etanoik → gas memasak di dalam silinder LPG rumah)'],
    ],
    [
      ['Check each series: **ethene** (not ethane!) makes polyethene; **methanoic/ethanoic acid** (not alcohol!) coagulates latex; **propane/butane** is LPG.', 'Semak setiap siri: **etena** (bukan etana!) membuat polietena; **asid metanoik/etanoik** (bukan alkohol!) menggumpalkan lateks; **propana/butana** ialah LPG.'],
      ['Esters smell fruity and dissolve organic lacquers/varnishes.', 'Ester berbau wangi buah-buahan dan melarutkan varnis organik.'],
    ],
    ['**Row Q** is correct: esters such as **ethyl ethanoate** are widely used as **organic solvents** (nail varnish remover, glues, lacquers) and **food flavourings / perfumes**. **Ethene** makes polyethene, **methanoic/ethanoic acid** coagulates latex, and **propane + butane** make up LPG.', '**Baris Q** betul: ester seperti **etil etanoat** digunakan secara meluas sebagai **pelarut organik** (penanggal pengilat kuku, gam, lakuer) serta **perisa makanan / minyak wangi**. **Etena** menghasilkan polietena, **asid metanoik/etanoik** menggumpalkan lateks, dan **propana + butana** ialah gas LPG.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Row', 'Baris'), L('Compound', 'Sebatian'), L('Stated use', 'Kegunaan dinyatakan')],
        rows: [
          ['P', L('Ethane', 'Etana'), L('Monomer for polyethene bags', 'Monomer beg plastik polietena')],
          ['Q', L('Ethyl ethanoate', 'Etil etanoat'), L('Solvent & fruit flavouring', 'Pelarut & perisa buah-buahan')],
          ['R', L('Propan-1-ol', 'Propan-1-ol'), L('Coagulating rubber latex', 'Menggumpalkan lateks getah')],
          ['S', L('Ethanoic acid', 'Asid etanoik'), L('Household LPG cooking gas', 'Gas memasak LPG rumah')],
        ],
      },
    }),

  q('b10_74', '2.4', 'refresh', ['2.4 Uses & Effects of Alcohols and Acids', '2.4 Kegunaan & Kesan Alkohol serta Asid'],
    ['Why is **ethanol** widely used in **perfumes, cough syrups and antiseptic swabs**, while **methanoic acid** is added to **fresh latex** in rubber estates?', 'Mengapakah **etanol** digunakan secara meluas dalam **minyak wangi, ubat batuk dan sapuan antiseptik**, manakala **asid metanoik** ditambah kepada **lateks segar** di ladang getah?'],
    [
      ['Ethanol is a volatile organic solvent that kills microorganisms · Methanoic acid releases H⁺ ions to coagulate latex', 'Etanol ialah pelarut organik mudah meruap yang membunuh mikroorganisma · Asid metanoik membebaskan ion H⁺ untuk menggumpalkan lateks'],
      ['Ethanol is a strong acid that kills bacteria · Methanoic acid prevents latex from coagulating', 'Etanol ialah asid kuat yang membunuh bakteria · Asid metanoik menghalang penggumpalan lateks'],
      ['Ethanol has a fruity ester smell · Methanoic acid vulcanises rubber with sulphur cross-links', 'Etanol mempunyai bau buah seperti ester · Asid metanoik memvulkankan getah dengan rangkai silang sulfur'],
      ['Ethanol is insoluble in water · Methanoic acid neutralises stomach acid in antacids', 'Etanol tak larut dalam air · Asid metanoik meneutralkan asid perut dalam antasid'],
    ],
    [
      ['Ethanol dissolves both water and organic essences, evaporates quickly on skin, and acts as an **antiseptic**.', 'Etanol melarutkan kedua-dua air dan pati organik, cepat meruap pada kulit, serta bertindak sebagai **antiseptik**.'],
      ['Acid (**H⁺**) coagulates latex; alkali (**NH₃**) prevents latex coagulation!', 'Asid (**H⁺**) menggumpalkan lateks; alkali (**NH₃**) menghalang penggumpalan lateks!'],
    ],
    ['**Ethanol** is neutral, volatile, miscible with both water and organic oils (**good solvent** for perfumes and medicines) and kills microbes (**antiseptic**). **Methanoic acid** (and ethanoic acid) supplies **H⁺ ions** that neutralise negative charges on rubber particle membranes, causing **latex to coagulate**.', '**Etanol** bersifat neutral, mudah meruap, larut dalam air serta minyak organik (**pelarut baik** bagi minyak wangi dan ubat) dan membunuh mikrob (**antiseptik**). **Asid metanoik** pula membekalkan **ion H⁺** yang meneutralkan cas negatif membran zarah getah lalu **menggumpalkan lateks**.']),
])

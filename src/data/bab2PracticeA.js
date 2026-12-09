import { L } from './dsl.js'
import { q, curve } from './bab2q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 2 — SUBTOPIC PRACTICE (part A)
   2.1 Basic Concepts of Matter: b2_15 – b2_29
   2.2 The Development of the Atomic Model: b2_30 – b2_44
   ================================================================ */

export const BAB2_PRACTICE_A = Object.fromEntries([
  /* ===================== 2.1 Basic Concepts of Matter ===================== */
  q('b2_15', '2.1', 'refresh', ['2.1 What Is Matter?', '2.1 Apakah Jirim?'],
    ['Which of the following is **not** matter?', 'Antara berikut, yang manakah **bukan** jirim?'],
    [['A rainbow', 'Pelangi'], ['Air', 'Udara'], ['Water vapour', 'Wap air'], ['Sand', 'Pasir']],
    [
      ['Matter has mass and occupies space.', 'Jirim mempunyai jisim dan memenuhi ruang.'],
      ['Which one is only light?', 'Yang manakah hanya cahaya?'],
    ],
    ['A **rainbow** is light, so it has no mass and takes up no space: it is not matter. Air and water vapour are gases, and gases are matter too even though we cannot see them.', '**Pelangi** ialah cahaya, jadi tidak mempunyai jisim dan tidak memenuhi ruang: ia bukan jirim. Udara dan wap air ialah gas, dan gas juga jirim walaupun tidak kelihatan.']),

  q('b2_16', '2.1', 'refresh', ['2.1 What Is Matter?', '2.1 Apakah Jirim?'],
    ['Which statement best describes **matter**?', 'Pernyataan yang manakah paling tepat menerangkan **jirim**?'],
    [
      ['Anything that has mass and occupies space, made of tiny discrete particles', 'Sesuatu yang mempunyai jisim dan memenuhi ruang, terdiri daripada zarah yang halus dan diskrit'],
      ['Anything that can be seen and touched', 'Sesuatu yang boleh dilihat dan disentuh'],
      ['Only solids and liquids, because gases have no mass', 'Hanya pepejal dan cecair, kerana gas tidak mempunyai jisim'],
      ['A continuous substance with no particles in it', 'Bahan yang berterusan tanpa zarah di dalamnya'],
    ],
    [
      ['Two properties define matter.', 'Dua sifat mentakrifkan jirim.'],
      ['Think of air: you cannot see it, but it is still matter.', 'Fikirkan udara: tidak kelihatan tetapi masih jirim.'],
    ],
    ['Matter **has mass and occupies space**, and it is made of **tiny, discrete particles**. Being visible is not the test (air is invisible), gases do have mass, and matter is not continuous.', 'Jirim **mempunyai jisim dan memenuhi ruang**, dan terdiri daripada **zarah yang halus dan diskrit**. Boleh dilihat bukan ujiannya (udara tidak kelihatan), gas mempunyai jisim, dan jirim tidak berterusan.']),

  q('b2_17', '2.1', 'refresh', ['2.1 Changes of State', '2.1 Perubahan Keadaan Jirim'],
    ['**Diagram 1** shows process X, which changes a solid **directly** into a gas. What is process X?', '**Rajah 1** menunjukkan proses X yang menukarkan pepejal **terus** kepada gas. Apakah proses X?'],
    [['Sublimation', 'Pemejalwapan'], ['Deposition', 'Pengendapan'], ['Evaporation', 'Penyejatan'], ['Melting', 'Peleburan']],
    [
      ['The solid skips the liquid state.', 'Pepejal melangkau keadaan cecair.'],
      ['The reverse process, gas straight to solid, is deposition.', 'Proses sebaliknya, gas terus kepada pepejal, ialah pengendapan.'],
    ],
    ['A solid that turns straight into a gas undergoes **sublimation** (heat is absorbed). Deposition is the reverse, gas to solid. Evaporation starts from a liquid, and melting gives a liquid, not a gas.', 'Pepejal yang terus menjadi gas mengalami **pemejalwapan** (haba diserap). Pengendapan ialah sebaliknya, gas kepada pepejal. Penyejatan bermula daripada cecair, dan peleburan menghasilkan cecair, bukan gas.'],
    {
      figure: {
        kind: 'states',
        items: [{ show: 'solid', label: L('Solid', 'Pepejal') }, { show: 'gas', label: L('Gas', 'Gas') }],
        arrows: ['X'],
      },
    }),

  q('b2_18', '2.1', 'advance', ['2.1 Changes of State', '2.1 Perubahan Keadaan Jirim'],
    ['At night, water droplets form on the inside of a cold window pane. Which explains this?', 'Pada waktu malam, titisan air terbentuk pada permukaan cermin tingkap yang sejuk. Apakah penerangannya?'],
    [
      ['Water vapour touches the cold glass, loses energy and condenses', 'Wap air bersentuhan dengan kaca sejuk, kehilangan tenaga lalu terkondensasi'],
      ['The glass releases water that was trapped inside it', 'Kaca membebaskan air yang terperangkap di dalamnya'],
      ['Water vapour gains energy from the glass and freezes', 'Wap air menerima tenaga daripada kaca lalu membeku'],
      ['Air particles turn into water particles on the glass', 'Zarah udara bertukar menjadi zarah air pada kaca'],
    ],
    [
      ['The window gives out heat to the surroundings and becomes cold.', 'Tingkap membebaskan haba ke persekitaran dan menjadi sejuk.'],
      ['A gas turning into a liquid releases heat.', 'Gas yang bertukar menjadi cecair membebaskan haba.'],
    ],
    ['The window loses heat at night and becomes cold. Water vapour in the air touches it, **loses energy** and **condenses** into droplets. Particles cannot turn into other particles, and freezing would need the vapour to lose energy, not gain it.', 'Tingkap kehilangan haba pada waktu malam dan menjadi sejuk. Wap air di udara bersentuhan dengannya, **kehilangan tenaga** lalu **terkondensasi** menjadi titisan. Zarah tidak boleh bertukar menjadi zarah lain, dan pembekuan memerlukan wap kehilangan tenaga, bukan menerimanya.']),

  q('b2_19', '2.1', 'advance', ['2.1 Changes of State', '2.1 Perubahan Keadaan Jirim'],
    ['An ice cream left at room temperature **melts**. What happens to its particles?', 'Aiskrim yang dibiarkan pada suhu bilik **melebur**. Apakah yang berlaku kepada zarahnya?'],
    [
      ['They absorb heat, gain kinetic energy and the forces of attraction are overcome', 'Zarah menyerap haba, tenaga kinetik bertambah dan daya tarikan diatasi'],
      ['They release heat and move more slowly', 'Zarah membebaskan haba dan bergerak lebih perlahan'],
      ['They absorb heat and the forces of attraction become stronger', 'Zarah menyerap haba dan daya tarikan menjadi lebih kuat'],
      ['They grow bigger so they no longer fit in fixed positions', 'Zarah membesar sehingga tidak lagi muat pada kedudukan tetap'],
    ],
    [
      ['Melting needs heat from the surroundings.', 'Peleburan memerlukan haba daripada persekitaran.'],
      ['Particles never change size; their energy and attraction change.', 'Saiz zarah tidak berubah; tenaga dan daya tarikannya yang berubah.'],
    ],
    ['The ice cream **absorbs heat**, its particles **gain kinetic energy** and vibrate faster until the **forces of attraction are overcome** and they leave their fixed positions. Releasing heat is freezing. The particles themselves do not grow.', 'Aiskrim **menyerap haba**, zarahnya **bertambah tenaga kinetik** dan bergetar lebih cepat sehingga **daya tarikan diatasi** dan zarah meninggalkan kedudukan tetap. Membebaskan haba ialah pembekuan. Saiz zarah tidak berubah.']),

  q('b2_20', '2.1', 'refresh', ['2.1 Atoms, Molecules and Ions', '2.1 Atom, Molekul dan Ion'],
    ['**Diagram 1** shows the particles in four substances. Which box shows the particles in **sodium chloride**, NaCl?', '**Rajah 1** menunjukkan zarah dalam empat bahan. Kotak yang manakah menunjukkan zarah dalam **natrium klorida**, NaCl?'],
    ['S', 'P', 'Q', 'R'],
    [
      ['Sodium chloride is a compound made of ions.', 'Natrium klorida ialah sebatian yang terdiri daripada ion.'],
      ['Ions carry charges: look for + and −.', 'Ion bercas: cari tanda + dan −.'],
    ],
    ['Sodium chloride is made of **ions**, Na⁺ and Cl⁻, packed in turn: box S. P shows atoms (an element such as copper or carbon), Q shows two-atom molecules (an element such as oxygen, O₂) and R shows molecules of a compound (water, H₂O).', 'Natrium klorida terdiri daripada **ion**, Na⁺ dan Cl⁻, tersusun berselang-seli: kotak S. P menunjukkan atom (unsur seperti kuprum atau karbon), Q menunjukkan molekul dua atom (unsur seperti oksigen, O₂) dan R menunjukkan molekul sebatian (air, H₂O).'],
    {
      figure: {
        kind: 'states',
        items: [{ show: 'atoms', label: 'P' }, { show: 'molecules', label: 'Q' }, { show: 'water', label: 'R' }, { show: 'ions', label: 'S' }],
      },
    }),

  q('b2_21', '2.1', 'refresh', ['2.1 Atoms, Molecules and Ions', '2.1 Atom, Molekul dan Ion'],
    ['What type of particle is found in a **copper wire**?', 'Apakah jenis zarah yang terdapat di dalam **wayar kuprum**?'],
    [['Atoms', 'Atom'], ['Molecules', 'Molekul'], ['Ions', 'Ion'], ['Free electrons only', 'Elektron bebas sahaja']],
    [
      ['Copper is an element, not a compound.', 'Kuprum ialah unsur, bukan sebatian.'],
      ['Metals such as copper and carbon are made of single atoms.', 'Logam seperti kuprum, dan juga karbon, terdiri daripada atom tunggal.'],
    ],
    ['Copper is an element made of **atoms**. Molecules are found in elements such as oxygen (O₂) or in compounds such as water. Ions are found in compounds such as sodium chloride.', 'Kuprum ialah unsur yang terdiri daripada **atom**. Molekul terdapat dalam unsur seperti oksigen (O₂) atau sebatian seperti air. Ion terdapat dalam sebatian seperti natrium klorida.']),

  q('b2_22', '2.1', 'advance', ['2.1 Evaporation', '2.1 Penyejatan'],
    ['Lily dries her wet hair with a **hair dryer**. What happens to the water particles in her hair?', 'Lily mengeringkan rambutnya yang basah dengan **pengering rambut**. Apakah yang berlaku kepada zarah air di rambutnya?'],
    [
      ['They absorb heat, move faster and escape as water vapour', 'Zarah menyerap haba, bergerak lebih laju dan terbebas sebagai wap air'],
      ['They lose heat and condense on the hair', 'Zarah kehilangan haba dan terkondensasi pada rambut'],
      ['They are absorbed into the hair strands', 'Zarah diserap ke dalam helaian rambut'],
      ['They break up into hydrogen and oxygen atoms', 'Zarah terurai menjadi atom hidrogen dan oksigen'],
    ],
    [
      ['The process is evaporation.', 'Prosesnya ialah penyejatan.'],
      ['Hot air gives the particles more kinetic energy.', 'Udara panas memberi zarah lebih tenaga kinetik.'],
    ],
    ['The process is **evaporation**: the water particles absorb heat from the hot air, **move faster** and escape from the surface as water vapour. Condensation is the reverse. Water molecules stay as H₂O; they do not split up.', 'Prosesnya ialah **penyejatan**: zarah air menyerap haba daripada udara panas, **bergerak lebih laju** dan terlepas dari permukaan sebagai wap air. Kondensasi ialah proses sebaliknya. Molekul air kekal sebagai H₂O; ia tidak terurai.']),

  q('b2_23', '2.1', 'refresh', ['2.1 Cooling Curve', '2.1 Lengkung Penyejukan'],
    ['**Diagram 1** shows the cooling curve of substance X. In what state is X between **G and H**?', '**Rajah 1** menunjukkan lengkung penyejukan bahan X. Dalam keadaan apakah X antara **G dan H**?'],
    [['Solid', 'Pepejal'], ['Liquid', 'Cecair'], ['Solid and liquid', 'Pepejal dan cecair'], ['Gas', 'Gas']],
    [
      ['The flat part F to G is freezing.', 'Bahagian mendatar F ke G ialah pembekuan.'],
      ['After freezing is complete, what is left?', 'Selepas pembekuan selesai, apakah yang tinggal?'],
    ],
    ['E to F is liquid, F to G is freezing (solid and liquid together) and **G to H is solid**: freezing is finished and the solid keeps cooling, its particles vibrating more slowly.', 'E ke F ialah cecair, F ke G ialah pembekuan (pepejal dan cecair) dan **G ke H ialah pepejal**: pembekuan telah selesai dan pepejal terus menyejuk, zarahnya bergetar lebih perlahan.'],
    { figure: curve({ from: 95, level: 80, to: 55, min: 40, max: 100, letters: 'EFGH' }) }),

  q('b2_24', '2.1', 'advance', ['2.1 Cooling Curve', '2.1 Lengkung Penyejukan'],
    ['Liquid naphthalene is cooled. Why does the temperature stay **constant** while it **freezes**?', 'Naftalena cecair disejukkan. Mengapakah suhu **malar** semasa ia **membeku**?'],
    [
      ['The heat lost to the surroundings is balanced by the heat released as particles attract each other to form a solid', 'Haba yang hilang ke persekitaran diimbangi oleh haba yang dibebaskan apabila zarah menarik antara satu sama lain membentuk pepejal'],
      ['The particles stop losing heat to the surroundings', 'Zarah berhenti membebaskan haba ke persekitaran'],
      ['The heat absorbed is used to overcome the forces of attraction', 'Haba yang diserap digunakan untuk mengatasi daya tarikan'],
      ['The thermometer cannot measure temperatures during freezing', 'Termometer tidak dapat mengukur suhu semasa pembekuan'],
    ],
    [
      ['Heat is still being lost to the surroundings while it freezes.', 'Haba masih hilang ke persekitaran semasa pembekuan.'],
      ['Forming attractions between particles releases heat.', 'Pembentukan daya tarikan antara zarah membebaskan haba.'],
    ],
    ['While freezing, heat is still lost, but it is **balanced by the heat released** when particles **attract each other** to form the solid, so the temperature stays at the freezing point. "Heat absorbed to overcome attraction" describes melting, not freezing.', 'Semasa pembekuan haba masih hilang, tetapi **diimbangi oleh haba yang dibebaskan** apabila zarah **menarik antara satu sama lain** membentuk pepejal, jadi suhu kekal pada takat beku. "Haba diserap untuk mengatasi daya tarikan" ialah peleburan, bukan pembekuan.']),

  q('b2_25', '2.1', 'advance', ['2.1 Supercooling', '2.1 Penyejukan Lampau'],
    ['A student forgot to stir the liquid naphthalene while it cooled. **Diagram 1** shows the curve obtained. What happened at the dip just before E?', 'Seorang murid terlupa mengacau naftalena cecair semasa disejukkan. **Rajah 1** menunjukkan lengkung yang diperoleh. Apakah yang berlaku pada bahagian menjunam sebelum E?'],
    [
      ['Supercooling: the liquid cooled below its freezing point before solid began to form', 'Penyejukan lampau: cecair menyejuk di bawah takat bekunya sebelum pepejal mula terbentuk'],
      ['The naphthalene boiled', 'Naftalena mendidih'],
      ['The naphthalene melted again', 'Naftalena melebur semula'],
      ['Heat from the surroundings was absorbed by the naphthalene', 'Haba daripada persekitaran diserap oleh naftalena'],
    ],
    [
      ['The temperature fell below the freezing point, then rose back to it.', 'Suhu turun di bawah takat beku, kemudian naik semula.'],
      ['Stirring is what normally stops this from happening.', 'Kacauan biasanya mengelakkan perkara ini.'],
    ],
    ['Without stirring, the liquid **supercools**: its temperature falls below the freezing point before crystals form. When solid starts to form, the heat released brings the temperature back up to the freezing point (E to F). Nothing boils or melts here.', 'Tanpa kacauan, cecair mengalami **penyejukan lampau**: suhunya turun di bawah takat beku sebelum hablur terbentuk. Apabila pepejal mula terbentuk, haba yang dibebaskan menaikkan suhu semula ke takat beku (E ke F). Tiada pendidihan atau peleburan berlaku.'],
    { figure: curve({ from: 95, level: 80, to: 55, min: 40, max: 100, letters: 'DEFG', dip: 74 }) }),

  q('b2_26', '2.1', 'refresh', ['2.1 Heating Naphthalene', '2.1 Pemanasan Naftalena'],
    ['**Diagram 1** shows the set-up for heating naphthalene in Activity 2.2. Why is naphthalene heated in a **water bath** instead of directly over the flame?', '**Rajah 1** menunjukkan susunan radas untuk memanaskan naftalena dalam Aktiviti 2.2. Mengapakah naftalena dipanaskan dalam **kukus air** dan bukan terus di atas api?'],
    [
      ['To heat it evenly, because naphthalene is flammable', 'Supaya dipanaskan secara seragam, kerana naftalena mudah terbakar'],
      ['To make the naphthalene boil quickly', 'Supaya naftalena cepat mendidih'],
      ['Because water reacts with naphthalene to melt it', 'Kerana air bertindak balas dengan naftalena untuk meleburkannya'],
      ['To keep the naphthalene below room temperature', 'Supaya naftalena kekal di bawah suhu bilik'],
    ],
    [
      ['A naked flame near naphthalene vapour is a fire risk.', 'Api terbuka berhampiran wap naftalena berisiko terbakar.'],
      ['Water spreads the heat around the boiling tube.', 'Air menyebarkan haba ke seluruh tabung didih.'],
    ],
    ['A water bath heats the naphthalene **evenly**, and keeps it away from the flame because naphthalene is **flammable**. Naphthalene melts at about 80 °C, below the boiling point of water, so the water bath is hot enough. Water does not react with it.', 'Kukus air memanaskan naftalena secara **seragam**, dan menjauhkannya daripada api kerana naftalena **mudah terbakar**. Naftalena melebur pada kira-kira 80 °C, di bawah takat didih air, jadi kukus air cukup panas. Air tidak bertindak balas dengannya.'],
    { figure: { kind: 'meltapp', setup: 'heat' } }),

  q('b2_27', '2.1', 'refresh', ['2.1 Melting Point', '2.1 Takat Lebur'],
    ['What is the **melting point** of a substance?', 'Apakah **takat lebur** sesuatu bahan?'],
    [
      ['The constant temperature at which a solid changes into a liquid at a particular pressure', 'Suhu malar apabila sesuatu bahan bertukar daripada pepejal menjadi cecair pada tekanan tertentu'],
      ['The temperature at which a liquid changes into a gas', 'Suhu apabila cecair bertukar menjadi gas'],
      ['The temperature at which a liquid changes into a solid', 'Suhu apabila cecair bertukar menjadi pepejal'],
      ['The highest temperature a solid can reach', 'Suhu paling tinggi yang boleh dicapai oleh pepejal'],
    ],
    [
      ['Melting goes from solid to liquid.', 'Peleburan ialah daripada pepejal kepada cecair.'],
      ['The temperature stays constant while it happens.', 'Suhu kekal malar semasa ia berlaku.'],
    ],
    ['Melting point is the **constant temperature** at which a substance changes from **solid to liquid** at a particular pressure. Liquid to solid is the freezing point; liquid to gas is the boiling point.', 'Takat lebur ialah **suhu malar** apabila bahan bertukar daripada **pepejal menjadi cecair** pada tekanan tertentu. Cecair kepada pepejal ialah takat beku; cecair kepada gas ialah takat didih.']),

  q('b2_28', '2.1', 'advance', ['2.1 Heating Curve', '2.1 Lengkung Pemanasan'],
    ['Lauric acid, C₁₂H₂₄O₂, is heated from room temperature to 50.0 °C. **Diagram 1** shows its heating curve. What is present between **Q and R**?', 'Asid laurik, C₁₂H₂₄O₂, dipanaskan daripada suhu bilik hingga 50.0 °C. **Rajah 1** menunjukkan lengkung pemanasannya. Apakah yang wujud antara **Q dan R**?'],
    [['Solid and liquid', 'Pepejal dan cecair'], ['Solid only', 'Pepejal sahaja'], ['Liquid only', 'Cecair sahaja'], ['Liquid and gas', 'Cecair dan gas']],
    [
      ['The flat part is at 43.0 °C, the melting point of lauric acid.', 'Bahagian mendatar pada 43.0 °C, iaitu takat lebur asid laurik.'],
      ['Melting is not finished until R.', 'Peleburan belum selesai sehingga R.'],
    ],
    ['Q to R is the plateau at **43.0 °C**, the melting point: lauric acid is melting, so **solid and liquid** are both present. P to Q is solid only and R to S is liquid only. It does not boil below 50.0 °C.', 'Q ke R ialah bahagian mendatar pada **43.0 °C**, takat lebur: asid laurik sedang melebur, jadi **pepejal dan cecair** wujud bersama. P ke Q ialah pepejal sahaja dan R ke S ialah cecair sahaja. Ia tidak mendidih di bawah 50.0 °C.'],
    { figure: curve({ from: 28, level: 43, to: 50, min: 20, max: 55, letters: 'PQRS' }) }),

  q('b2_29', '2.1', 'advance', ['2.1 Evaporation', '2.1 Penyejatan'],
    ['Chen Ling cleans a wound with cotton wool soaked in alcohol. Her skin **feels cold**. Why?', 'Chen Ling membersihkan luka dengan kapas yang mengandungi alkohol. Kulitnya **terasa sejuk**. Mengapa?'],
    [
      ['The alcohol evaporates, absorbing heat from the skin', 'Alkohol menyejat dengan menyerap haba daripada kulit'],
      ['The alcohol condenses, releasing heat to the skin', 'Alkohol terkondensasi dan membebaskan haba ke kulit'],
      ['The alcohol freezes on the skin', 'Alkohol membeku pada kulit'],
      ['The alcohol reacts with the skin and absorbs oxygen', 'Alkohol bertindak balas dengan kulit dan menyerap oksigen'],
    ],
    [
      ['Alcohol changes from liquid to gas quickly at room temperature.', 'Alkohol bertukar daripada cecair kepada gas dengan cepat pada suhu bilik.'],
      ['Changing a liquid into a gas needs heat. Where does it come from?', 'Pertukaran cecair kepada gas memerlukan haba. Dari manakah haba itu?'],
    ],
    ['Alcohol **evaporates** quickly. The heat it needs is **absorbed from the skin**, so the skin loses heat and feels cold. Condensation would release heat and warm the skin; alcohol does not freeze at body temperature.', 'Alkohol **menyejat** dengan cepat. Haba yang diperlukan **diserap daripada kulit**, jadi kulit kehilangan haba dan terasa sejuk. Kondensasi membebaskan haba dan memanaskan kulit; alkohol tidak membeku pada suhu badan.']),

  /* ===================== 2.2 The Development of the Atomic Model ===================== */
  q('b2_30', '2.2', 'refresh', ['2.2 Subatomic Particles', '2.2 Zarah Subatom'],
    ['What are the **relative charge** and **relative mass** of a **neutron**?', 'Apakah **cas relatif** dan **jisim relatif** bagi **neutron**?'],
    [
      ['Charge 0, mass 1', 'Cas 0, jisim 1'],
      ['Charge +1, mass 1', 'Cas +1, jisim 1'],
      ['Charge −1, mass 1/1840', 'Cas −1, jisim 1/1840'],
      ['Charge 0, mass 1/1840', 'Cas 0, jisim 1/1840'],
    ],
    [
      ['"Neutron" sounds like "neutral".', '"Neutron" bunyinya seperti "neutral".'],
      ['Its mass is about the same as a proton\'s.', 'Jisimnya lebih kurang sama dengan proton.'],
    ],
    ['A neutron is **neutral (0)** and has a **relative mass of 1**, the same as a proton. The proton has charge +1; the electron has charge −1 and a mass of only 1/1840.', 'Neutron adalah **neutral (0)** dan mempunyai **jisim relatif 1**, sama seperti proton. Proton bercas +1; elektron bercas −1 dengan jisim hanya 1/1840.']),

  q('b2_31', '2.2', 'refresh', ['2.2 Subatomic Particles', '2.2 Zarah Subatom'],
    ['Which statement about the **electron** is correct?', 'Pernyataan yang manakah betul tentang **elektron**?'],
    [
      ['Its mass is about 1/1840 of the mass of a proton', 'Jisimnya kira-kira 1/1840 jisim proton'],
      ['It has the same mass as a neutron', 'Jisimnya sama dengan neutron'],
      ['It is found in the nucleus with the protons', 'Ia terdapat di dalam nukleus bersama proton'],
      ['It has a relative charge of +1', 'Cas relatifnya +1'],
    ],
    [
      ['The electron is by far the lightest subatomic particle.', 'Elektron ialah zarah subatom yang paling ringan.'],
      ['It carries a negative charge and moves around the nucleus.', 'Ia bercas negatif dan bergerak mengelilingi nukleus.'],
    ],
    ['An electron\'s relative mass is **1/1840**, so it hardly adds to the mass of an atom. It has charge **−1** and moves in shells **outside** the nucleus. Protons and neutrons, both of mass 1, are in the nucleus.', 'Jisim relatif elektron ialah **1/1840**, jadi ia hampir tidak menambah jisim atom. Casnya **−1** dan ia bergerak di dalam petala **di luar** nukleus. Proton dan neutron, kedua-duanya berjisim 1, berada di dalam nukleus.']),

  q('b2_32', '2.2', 'refresh', ['2.2 Dalton', '2.2 Dalton'],
    ['Which idea belongs to **John Dalton\'s** atomic model?', 'Idea yang manakah daripada model atom **John Dalton**?'],
    [
      ['An atom is a small sphere that cannot be created, destroyed or divided', 'Atom ialah jasad sfera kecil yang tidak boleh dicipta, dimusnahkan atau dibahagi lagi'],
      ['An atom is a positive sphere with electrons in it', 'Atom ialah sfera bercas positif dengan elektron di dalamnya'],
      ['Electrons move in shells around the nucleus', 'Elektron bergerak di dalam petala di sekeliling nukleus'],
      ['The nucleus contains protons and neutrons', 'Nukleus mengandungi proton dan neutron'],
    ],
    [
      ['Dalton came first, before any subatomic particle was known.', 'Dalton yang pertama, sebelum zarah subatom diketahui.'],
      ['His atom was a solid ball with nothing inside.', 'Atomnya ialah bola pejal tanpa apa-apa di dalamnya.'],
    ],
    ['Dalton saw matter as made of atoms: **small spheres that cannot be created, destroyed or divided**, with atoms of the same element alike. Electrons came with Thomson, shells with Bohr, and neutrons with Chadwick.', 'Dalton melihat jirim terdiri daripada atom: **sfera kecil yang tidak boleh dicipta, dimusnahkan atau dibahagi lagi**, dan atom unsur yang sama adalah serupa. Elektron datang daripada Thomson, petala daripada Bohr, dan neutron daripada Chadwick.']),

  q('b2_33', '2.2', 'refresh', ['2.2 Thomson', '2.2 Thomson'],
    ['**Diagram 1** shows an atomic model. Which scientist put it forward?', '**Rajah 1** menunjukkan satu model atom. Siapakah ahli sains yang mengemukakannya?'],
    ['J.J. Thomson', 'John Dalton', 'Ernest Rutherford', 'Niels Bohr'],
    [
      ['The atom is a positively charged sphere with electrons spread through it.', 'Atom ialah sfera bercas positif dengan elektron tersebar di dalamnya.'],
      ['This scientist discovered the electron.', 'Ahli sains ini menemui elektron.'],
    ],
    ['This is **Thomson\'s** model: a **positively charged sphere** with electrons in it. Thomson discovered the electron. Dalton\'s atom had no electrons; Rutherford\'s and Bohr\'s models have a nucleus.', 'Ini ialah model **Thomson**: **sfera bercas positif** dengan elektron di dalamnya. Thomson menemui elektron. Atom Dalton tiada elektron; model Rutherford dan Bohr mempunyai nukleus.'],
    { figure: { kind: 'atommodel', items: [{ model: 'thomson', label: '' }] } }),

  q('b2_34', '2.2', 'advance', ['2.2 Rutherford', '2.2 Rutherford'],
    ['**Diagram 1** shows Rutherford\'s atomic model. What did Rutherford add to the model of the atom?', '**Rajah 1** menunjukkan model atom Rutherford. Apakah sumbangan Rutherford kepada model atom?'],
    [
      ['A positive nucleus at the centre that holds almost all the mass', 'Nukleus bercas positif di pusat yang memegang hampir seluruh jisim'],
      ['Shells in which the electrons move', 'Petala tempat elektron bergerak'],
      ['Neutral particles in the nucleus', 'Zarah neutral di dalam nukleus'],
      ['Negative particles called electrons', 'Zarah bercas negatif yang dinamakan elektron'],
    ],
    [
      ['Look at the centre of the diagram.', 'Lihat bahagian tengah rajah.'],
      ['The electrons are outside, but not yet in shells.', 'Elektron di luar, tetapi belum di dalam petala.'],
    ],
    ['Rutherford found the **nucleus**: a small positive centre containing **protons**, where almost all the mass is. Electrons move outside it. Shells came from Bohr, neutrons from Chadwick, and electrons were found by Thomson.', 'Rutherford menemui **nukleus**: pusat kecil bercas positif yang mengandungi **proton**, tempat hampir seluruh jisim berada. Elektron bergerak di luarnya. Petala daripada Bohr, neutron daripada Chadwick, dan elektron ditemui oleh Thomson.'],
    { figure: { kind: 'atommodel', items: [{ model: 'rutherford', label: '' }] } }),

  q('b2_35', '2.2', 'refresh', ['2.2 Bohr', '2.2 Bohr'],
    ['What did **Niels Bohr** propose about electrons?', 'Apakah cadangan **Niels Bohr** tentang elektron?'],
    [
      ['Electrons move in shells around the nucleus', 'Elektron bergerak di dalam petala di sekeliling nukleus'],
      ['Electrons are spread evenly in a positive sphere', 'Elektron tersebar sekata di dalam sfera bercas positif'],
      ['Electrons are found inside the nucleus', 'Elektron terdapat di dalam nukleus'],
      ['Electrons have the same mass as protons', 'Elektron mempunyai jisim yang sama dengan proton'],
    ],
    [
      ['Bohr\'s model looks like circles drawn around the nucleus.', 'Model Bohr kelihatan seperti bulatan di sekeliling nukleus.'],
      ['These circles are where electrons are found.', 'Bulatan ini tempat elektron berada.'],
    ],
    ['Bohr said electrons move in **shells** around the nucleus. That is why we write electron arrangements such as 2.8.1. Electrons spread in a positive sphere is Thomson\'s idea; electrons are never in the nucleus.', 'Bohr menyatakan elektron bergerak di dalam **petala** di sekeliling nukleus. Sebab itu kita menulis susunan elektron seperti 2.8.1. Elektron tersebar di dalam sfera positif ialah idea Thomson; elektron tidak pernah berada di dalam nukleus.']),

  q('b2_36', '2.2', 'refresh', ['2.2 Chadwick', '2.2 Chadwick'],
    ['James Chadwick discovered a particle in the nucleus. Which statement about it is correct?', 'James Chadwick menemui satu zarah di dalam nukleus. Pernyataan yang manakah betul tentang zarah itu?'],
    [
      ['It is neutral and contributes almost half the mass of an atom', 'Ia neutral dan menyumbang hampir separuh daripada jisim atom'],
      ['It is positive and gives the nucleus its charge', 'Ia bercas positif dan memberi cas kepada nukleus'],
      ['It is negative and moves in shells', 'Ia bercas negatif dan bergerak di dalam petala'],
      ['It has almost no mass', 'Ia hampir tidak berjisim'],
    ],
    [
      ['Chadwick discovered the neutron.', 'Chadwick menemui neutron.'],
      ['A neutron has the same mass as a proton but no charge.', 'Neutron sama jisim dengan proton tetapi tiada cas.'],
    ],
    ['Chadwick found the **neutron**: a **neutral** particle in the nucleus that makes up **almost half the mass** of an atom. Protons give the nucleus its positive charge; electrons are the negative, almost massless particles in the shells.', 'Chadwick menemui **neutron**: zarah **neutral** di dalam nukleus yang menyumbang **hampir separuh jisim** atom. Proton memberi cas positif kepada nukleus; elektron ialah zarah negatif yang hampir tidak berjisim di dalam petala.']),

  q('b2_37', '2.2', 'advance', ['2.2 Order of Atomic Models', '2.2 Urutan Model Atom'],
    ['**Diagram 1** shows four atomic models. Which order shows how the model of the atom **developed** over time?', '**Rajah 1** menunjukkan empat model atom. Urutan yang manakah menunjukkan **perkembangan** model atom mengikut masa?'],
    ['Q → S → P → R', 'S → Q → P → R', 'Q → P → S → R', 'Q → S → R → P'],
    [
      ['The order is Dalton, Thomson, Rutherford, Bohr.', 'Urutannya Dalton, Thomson, Rutherford, Bohr.'],
      ['Q is the plain sphere (Dalton) and S has electrons in a positive sphere (Thomson).', 'Q ialah sfera biasa (Dalton) dan S mempunyai elektron di dalam sfera positif (Thomson).'],
    ],
    ['Dalton\'s solid sphere (**Q**) came first, then Thomson\'s positive sphere with electrons (**S**), Rutherford\'s nucleus with electrons outside (**P**), and finally Bohr\'s shells (**R**). Each scientist built on the last one\'s model.', 'Sfera pejal Dalton (**Q**) yang pertama, kemudian sfera positif Thomson dengan elektron (**S**), nukleus Rutherford dengan elektron di luar (**P**), dan akhirnya petala Bohr (**R**). Setiap ahli sains membina daripada model sebelumnya.'],
    {
      figure: {
        kind: 'atommodel',
        items: [{ model: 'rutherford', label: 'P' }, { model: 'dalton', label: 'Q' }, { model: 'bohr', label: 'R' }, { model: 'thomson', label: 'S' }],
      },
    }),

  q('b2_38', '2.2', 'refresh', ['2.2 Early Ideas', '2.2 Idea Awal'],
    ['Who first introduced the idea of atoms, about **500 BC**?', 'Siapakah yang mula-mula memperkenalkan idea tentang atom, kira-kira **500 SM**?'],
    [['Democritus, a Greek philosopher', 'Democritus, ahli falsafah Yunani'], ['John Dalton', 'John Dalton'], ['J.J. Thomson', 'J.J. Thomson'], ['Ernest Rutherford', 'Ernest Rutherford']],
    [
      ['This person was a philosopher, not an experimental scientist.', 'Orang ini ialah ahli falsafah, bukan ahli sains eksperimen.'],
      ['Dalton\'s model came more than 2000 years later.', 'Model Dalton muncul lebih 2000 tahun kemudian.'],
    ],
    ['The study of atoms began with **Democritus**, a Greek philosopher, about 500 BC. Dalton (1766–1844) gave the first modern atomic model; Thomson and Rutherford came after him.', 'Kajian tentang atom bermula dengan **Democritus**, ahli falsafah Yunani, kira-kira 500 SM. Dalton (1766–1844) memberi model atom moden pertama; Thomson dan Rutherford datang selepasnya.']),

  q('b2_39', '2.2', 'advance', ['2.2 Subatomic Particles', '2.2 Zarah Subatom'],
    ['**Diagram 1** shows the structure of a nitrogen atom. How does a particle in the **shells** compare with a **proton**?', '**Rajah 1** menunjukkan struktur atom nitrogen. Bagaimanakah zarah di dalam **petala** dibandingkan dengan **proton**?'],
    [
      ['Its charge is −1 instead of +1, and its mass is 1/1840 instead of 1', 'Casnya −1 bukan +1, dan jisimnya 1/1840 bukan 1'],
      ['It has the same mass, but the opposite charge', 'Jisimnya sama, tetapi casnya berlawanan'],
      ['It has the same charge, but less mass', 'Casnya sama, tetapi jisimnya kurang'],
      ['It is neutral and has the same mass', 'Ia neutral dan jisimnya sama'],
    ],
    [
      ['The particles in the shells are electrons.', 'Zarah di dalam petala ialah elektron.'],
      ['Compare both the charge and the mass.', 'Bandingkan cas dan jisim.'],
    ],
    ['The particles in the shells are **electrons**: charge **−1** and relative mass **1/1840**. A proton has charge +1 and relative mass 1. So they differ in both charge and mass. "Neutral, same mass" describes a neutron.', 'Zarah di dalam petala ialah **elektron**: cas **−1** dan jisim relatif **1/1840**. Proton bercas +1 dengan jisim relatif 1. Jadi kedua-duanya berbeza dari segi cas dan jisim. "Neutral, jisim sama" ialah neutron.'],
    { figure: { kind: 'shells', items: [{ nuc: ['7p', '7n'], shells: [2, 5] }] } }),

  q('b2_40', '2.2', 'refresh', ['2.2 Chadwick', '2.2 Chadwick'],
    ['**Table 1** describes an atomic model. Which scientist\'s model is this?', '**Jadual 1** menerangkan satu model atom. Model ahli sains yang manakah ini?'],
    ['James Chadwick', 'Niels Bohr', 'Ernest Rutherford', 'J.J. Thomson'],
    [
      ['Shells alone would be Bohr\'s model.', 'Petala sahaja ialah model Bohr.'],
      ['Who added neutrons to the nucleus?', 'Siapakah yang menambah neutron ke dalam nukleus?'],
    ],
    ['A nucleus with **protons and neutrons** and electrons in shells is **Chadwick\'s** model. Bohr\'s model had shells but only protons in the nucleus; Rutherford\'s had no shells.', 'Nukleus dengan **proton dan neutron** serta elektron di dalam petala ialah model **Chadwick**. Model Bohr mempunyai petala tetapi hanya proton di dalam nukleus; model Rutherford tiada petala.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Statements', 'Pernyataan')],
        rows: [
          [L('Electrons orbit the nucleus in their shells.', 'Elektron mengorbit mengelilingi nukleus di dalam petalanya.')],
          [L('The nucleus contains protons and neutrons.', 'Nukleus mengandungi proton dan neutron.')],
        ],
      },
    }),

  q('b2_41', '2.2', 'refresh', ['2.2 The Nucleus', '2.2 Nukleus'],
    ['Which subatomic particles are found in the **nucleus** of an atom?', 'Zarah subatom yang manakah terdapat di dalam **nukleus** atom?'],
    [['Protons and neutrons', 'Proton dan neutron'], ['Protons and electrons', 'Proton dan elektron'], ['Neutrons and electrons', 'Neutron dan elektron'], ['Protons only', 'Proton sahaja']],
    [
      ['Electrons move in the shells outside.', 'Elektron bergerak di dalam petala di luar.'],
      ['The nucleus holds the two heavy particles.', 'Nukleus memegang dua zarah yang berat.'],
    ],
    ['The nucleus contains **protons and neutrons**, which is why it holds almost all the mass. Electrons move in shells around it. "Protons only" was Bohr\'s picture before the neutron was found.', 'Nukleus mengandungi **proton dan neutron**, sebab itu ia memegang hampir seluruh jisim. Elektron bergerak di dalam petala di sekelilingnya. "Proton sahaja" ialah gambaran Bohr sebelum neutron ditemui.']),

  q('b2_42', '2.2', 'advance', ['2.2 Neutral Atoms', '2.2 Atom Neutral'],
    ['Why is an atom **electrically neutral**?', 'Mengapakah atom **neutral dari segi elektrik**?'],
    [
      ['The number of protons equals the number of electrons', 'Bilangan proton sama dengan bilangan elektron'],
      ['The number of protons equals the number of neutrons', 'Bilangan proton sama dengan bilangan neutron'],
      ['Neutrons cancel out the charge of the protons', 'Neutron meneutralkan cas proton'],
      ['Electrons have no charge', 'Elektron tidak bercas'],
    ],
    [
      ['Each proton is +1 and each electron is −1.', 'Setiap proton +1 dan setiap elektron −1.'],
      ['Neutrons carry no charge, so they cannot cancel anything.', 'Neutron tidak bercas, jadi tidak boleh meneutralkan apa-apa.'],
    ],
    ['Each proton (+1) is balanced by one electron (−1), so an atom has **as many electrons as protons** and no overall charge. The number of neutrons can differ (sodium has 11 protons and 12 neutrons), and neutrons have no charge to cancel.', 'Setiap proton (+1) diimbangi oleh satu elektron (−1), jadi atom mempunyai **bilangan elektron sama dengan proton** dan tiada cas keseluruhan. Bilangan neutron boleh berbeza (natrium ada 11 proton dan 12 neutron), dan neutron tiada cas untuk meneutralkan.']),

  q('b2_43', '2.2', 'advance', ['2.2 Thomson and Rutherford', '2.2 Thomson dan Rutherford'],
    ['How is **Rutherford\'s** model different from **Thomson\'s**?', 'Bagaimanakah model **Rutherford** berbeza daripada model **Thomson**?'],
    [
      ['The positive charge is in a small nucleus, not spread through the whole atom', 'Cas positif tertumpu di dalam nukleus kecil, bukan tersebar di seluruh atom'],
      ['Rutherford\'s atom has no electrons', 'Atom Rutherford tiada elektron'],
      ['Rutherford\'s electrons move in fixed shells', 'Elektron Rutherford bergerak di dalam petala tetap'],
      ['Rutherford\'s nucleus contains neutrons', 'Nukleus Rutherford mengandungi neutron'],
    ],
    [
      ['Thomson spread the positive charge over a whole sphere.', 'Thomson menyebarkan cas positif ke seluruh sfera.'],
      ['Rutherford packed it into one place.', 'Rutherford menumpukannya di satu tempat.'],
    ],
    ['Thomson\'s positive charge filled the **whole sphere**. Rutherford concentrated it, and almost all the mass, in a **small nucleus** with electrons outside. Shells are Bohr\'s idea and neutrons are Chadwick\'s.', 'Cas positif Thomson memenuhi **seluruh sfera**. Rutherford menumpukannya, bersama hampir seluruh jisim, di dalam **nukleus kecil** dengan elektron di luarnya. Petala ialah idea Bohr dan neutron idea Chadwick.']),

  q('b2_44', '2.2', 'advance', ['2.2 Bohr and Chadwick', '2.2 Bohr dan Chadwick'],
    ['**Diagram 1** shows atomic models P and Q. What does model Q show that model P does **not**?', '**Rajah 1** menunjukkan model atom P dan Q. Apakah yang ditunjukkan oleh model Q tetapi **tidak** oleh model P?'],
    [
      ['Neutrons in the nucleus', 'Neutron di dalam nukleus'],
      ['Electrons moving in shells', 'Elektron bergerak di dalam petala'],
      ['A positively charged nucleus', 'Nukleus bercas positif'],
      ['Electrons spread through a positive sphere', 'Elektron tersebar di dalam sfera positif'],
    ],
    [
      ['Both models have shells and a nucleus.', 'Kedua-dua model mempunyai petala dan nukleus.'],
      ['Look at what is inside each nucleus.', 'Lihat apa yang ada di dalam setiap nukleus.'],
    ],
    ['P is Bohr\'s model and Q is Chadwick\'s. Both have a positive nucleus and electrons in shells, but only Q shows **neutrons** (the grey particles) alongside the protons in the nucleus.', 'P ialah model Bohr dan Q ialah model Chadwick. Kedua-duanya mempunyai nukleus positif dan elektron di dalam petala, tetapi hanya Q menunjukkan **neutron** (zarah kelabu) bersama proton di dalam nukleus.'],
    { figure: { kind: 'atommodel', items: [{ model: 'bohr', label: 'P' }, { model: 'chadwick', label: 'Q' }] } }),
])

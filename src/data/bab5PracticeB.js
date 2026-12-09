import { q } from './bab5q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 5 — SUBTOPIC PRACTICE, PART B (5.5 – 5.7)
   15 practice-only questions per subtopic. Never put these in an objective set.
   5.5: b5_75 – b5_89 · 5.6: b5_90 – b5_104 · 5.7: b5_105 – b5_119
   ================================================================ */

export const BAB5_PRACTICE_B = Object.fromEntries([
  /* ======================= 5.5 Dative bond ======================= */
  q('b5_75', '5.5', 'refresh', ['5.5 Meaning of Dative Bond', '5.5 Maksud Ikatan Datif'],
    ['A **dative bond** is a covalent bond in which…', '**Ikatan datif** ialah ikatan kovalen di mana…'],
    [
      ['both shared electrons come from one atom', 'kedua-dua elektron yang dikongsi datang daripada satu atom'],
      ['each atom gives one electron to the shared pair', 'setiap atom memberi satu elektron kepada pasangan dikongsi'],
      ['electrons are transferred from a metal to a non-metal', 'elektron dipindahkan daripada logam kepada bukan logam'],
      ['electrons move freely between positive ions', 'elektron bergerak bebas antara ion positif'],
    ],
    [
      ['In a normal covalent bond, each atom gives 1 electron.', 'Dalam ikatan kovalen biasa, setiap atom memberi 1 elektron.'],
      ['In a dative bond, one atom gives **both**.', 'Dalam ikatan datif, satu atom memberi **kedua-duanya**.'],
    ],
    ['In a dative bond the shared pair comes **entirely from one atom** (the donor). It is still a shared pair, so it is a type of **covalent bond**.', 'Dalam ikatan datif, pasangan yang dikongsi datang **sepenuhnya daripada satu atom** (penderma). Ia masih pasangan dikongsi, jadi ia sejenis **ikatan kovalen**.']),

  q('b5_76', '5.5', 'refresh', ['5.5 Another Name', '5.5 Nama Lain'],
    ['A dative bond is also called a…', 'Ikatan datif juga dipanggil…'],
    [
      ['coordinate bond', 'ikatan koordinat'],
      ['metallic bond', 'ikatan logam'],
      ['hydrogen bond', 'ikatan hidrogen'],
      ['ionic bond', 'ikatan ion'],
    ],
    [
      ['One atom **coordinates** (provides) the electron pair.', 'Satu atom **mengkoordinat** (menyediakan) pasangan elektron.'],
      ['Its full name is "coordinate covalent bond".', 'Nama penuhnya "ikatan kovalen koordinat".'],
    ],
    ['A dative bond is also known as a **coordinate (covalent) bond**.', 'Ikatan datif juga dikenali sebagai **ikatan (kovalen) koordinat**.']),

  q('b5_77', '5.5', 'refresh', ['5.5 The Donor Atom', '5.5 Atom Penderma'],
    ['What must the **donor** atom have to form a dative bond?', 'Apakah yang mesti ada pada atom **penderma** untuk membentuk ikatan datif?'],
    [
      ['A lone pair of electrons', 'Pasangan elektron bebas'],
      ['A positive charge', 'Cas positif'],
      ['An empty outer shell', 'Petala luar yang kosong'],
      ['A sea of electrons', 'Lautan elektron'],
    ],
    [
      ['The donor gives **two** electrons at once.', 'Penderma memberi **dua** elektron serentak.'],
      ['Those two electrons must not already be in a bond.', 'Dua elektron itu mesti belum digunakan dalam ikatan.'],
    ],
    ['The donor needs an unused **lone pair** of electrons, like N in NH₃ or O in H₂O.', 'Penderma memerlukan **pasangan elektron bebas** yang belum digunakan, seperti N dalam NH₃ atau O dalam H₂O.']),

  q('b5_78', '5.5', 'refresh', ['5.5 The Acceptor', '5.5 Penerima'],
    ['What must the **acceptor** particle have to form a dative bond?', 'Apakah yang mesti ada pada zarah **penerima** untuk membentuk ikatan datif?'],
    [
      ['Space for a pair of electrons (it is short of electrons)', 'Ruang untuk sepasang elektron (ia kekurangan elektron)'],
      ['A lone pair of electrons', 'Pasangan elektron bebas'],
      ['A full octet', 'Oktet yang penuh'],
      ['A negative charge', 'Cas negatif'],
    ],
    [
      ['The acceptor **receives** a pair; it does not give.', 'Penerima **menerima** sepasang; ia tidak memberi.'],
      ['H⁺ has no electrons at all.', 'H⁺ tiada elektron langsung.'],
    ],
    ['The acceptor must be **short of electrons** so it can accept a whole pair, e.g. **H⁺**, which has an empty shell.', 'Penerima mesti **kekurangan elektron** supaya boleh menerima sepasang, cth. **H⁺** yang mempunyai petala kosong.']),

  q('b5_79', '5.5', 'refresh', ['5.5 Ammonium Ion', '5.5 Ion Ammonium'],
    ['Which particle forms when **ammonia** makes a dative bond with **H⁺**?', 'Zarah manakah terbentuk apabila **ammonia** membentuk ikatan datif dengan **H⁺**?'],
    ['NH₄⁺', 'NH₂⁻', 'N₂H₄', 'H₃O⁺'],
    [
      ['Add one H⁺ to NH₃.', 'Tambah satu H⁺ kepada NH₃.'],
      ['Count the H atoms and the charge.', 'Kira atom H dan casnya.'],
    ],
    ['`NH₃ + H⁺ → NH₄⁺`, the **ammonium ion**. H₃O⁺ forms from water, not ammonia.', '`NH₃ + H⁺ → NH₄⁺`, iaitu **ion ammonium**. H₃O⁺ terbentuk daripada air, bukan ammonia.']),

  q('b5_80', '5.5', 'advance', ['5.5 Bonds in NH₄⁺', '5.5 Ikatan dalam NH₄⁺'],
    ['How many **covalent bonds** (including the dative bond) are around nitrogen in **NH₄⁺**?', 'Berapakah **ikatan kovalen** (termasuk ikatan datif) di sekeliling nitrogen dalam **NH₄⁺**?'],
    ['4', '3', '1', '5'],
    [
      ['NH₃ already has 3 N–H bonds.', 'NH₃ sudah ada 3 ikatan N–H.'],
      ['The dative bond adds one more.', 'Ikatan datif menambah satu lagi.'],
    ],
    ['3 normal N–H covalent bonds from NH₃ + **1 dative bond** to H⁺ = **4 bonds**.', '3 ikatan kovalen N–H biasa daripada NH₃ + **1 ikatan datif** kepada H⁺ = **4 ikatan**.']),

  q('b5_81', '5.5', 'advance', ['5.5 After the Bond Forms', '5.5 Selepas Ikatan Terbentuk'],
    ['After NH₄⁺ forms, how does the **dative N–H bond** compare with the other three N–H bonds?', 'Selepas NH₄⁺ terbentuk, bagaimanakah **ikatan datif N–H** dibandingkan dengan tiga ikatan N–H yang lain?'],
    [
      ['It is identical to them', 'Ia sama seperti ikatan lain'],
      ['It is much weaker', 'Ia jauh lebih lemah'],
      ['It is an ionic bond', 'Ia ialah ikatan ion'],
      ['It is a double bond', 'Ia ialah ikatan ganda dua'],
    ],
    [
      ['A bond is a shared pair, whoever supplied the electrons.', 'Ikatan ialah pasangan dikongsi, tidak kira siapa yang menyumbang elektron.'],
      ['Electrons do not remember where they came from.', 'Elektron tidak "ingat" dari mana asalnya.'],
    ],
    ['Once formed, the dative bond is **exactly the same** as the other N–H bonds: all four are one shared pair. Only the **origin** of the electrons was different.', 'Setelah terbentuk, ikatan datif **sama sahaja** dengan ikatan N–H yang lain: keempat-empatnya satu pasangan dikongsi. Hanya **asal** elektron yang berbeza.']),

  q('b5_82', '5.5', 'refresh', ['5.5 Hydroxonium Ion', '5.5 Ion Hidroksonium'],
    ['In `H₂O + H⁺ → H₃O⁺`, which atom is the **donor**?', 'Dalam `H₂O + H⁺ → H₃O⁺`, atom manakah ialah **penderma**?'],
    [
      ['The oxygen atom in H₂O', 'Atom oksigen dalam H₂O'],
      ['A hydrogen atom in H₂O', 'Atom hidrogen dalam H₂O'],
      ['The H⁺ ion', 'Ion H⁺'],
      ['None; no electrons are donated', 'Tiada; tiada elektron didermakan'],
    ],
    [
      ['Only an atom with a **lone pair** can donate.', 'Hanya atom dengan **pasangan elektron bebas** boleh menderma.'],
      ['O in water has 2 lone pairs.', 'O dalam air ada 2 pasangan bebas.'],
    ],
    ['**Oxygen** in H₂O uses one of its **lone pairs** to form a dative bond with H⁺, giving the **hydroxonium ion, H₃O⁺**.', '**Oksigen** dalam H₂O menggunakan satu **pasangan elektron bebas** untuk membentuk ikatan datif dengan H⁺, menghasilkan **ion hidroksonium, H₃O⁺**.']),

  q('b5_83', '5.5', 'refresh', ['5.5 Why H⁺ Accepts', '5.5 Mengapa H⁺ Menerima'],
    ['Why can an **H⁺ ion** accept a pair of electrons?', 'Mengapakah **ion H⁺** boleh menerima sepasang elektron?'],
    [
      ['It has no electrons, so its shell is empty', 'Ia tiada elektron, jadi petalanya kosong'],
      ['It has a lone pair', 'Ia ada pasangan elektron bebas'],
      ['It already has a duplet', 'Ia sudah mempunyai duplet'],
      ['It has a negative charge', 'Ia bercas negatif'],
    ],
    [
      ['A hydrogen atom has 1 electron. H⁺ lost it.', 'Atom hidrogen ada 1 elektron. H⁺ telah kehilangannya.'],
      ['How many electrons does it need for a duplet?', 'Berapa elektron diperlukan untuk duplet?'],
    ],
    ['H⁺ is just a proton with **no electrons**. Accepting a **pair** gives it a stable **duplet**.', 'H⁺ hanyalah proton **tanpa elektron**. Menerima **sepasang** memberinya **duplet** yang stabil.']),

  q('b5_84', '5.5', 'advance', ['5.5 Methane Cannot Donate', '5.5 Metana Tidak Boleh Menderma'],
    ['Why can **methane, CH₄**, NOT form a dative bond with H⁺?', 'Mengapakah **metana, CH₄**, TIDAK boleh membentuk ikatan datif dengan H⁺?'],
    [
      ['Carbon has no lone pair; all its electrons are in bonds', 'Karbon tiada pasangan bebas; semua elektronnya dalam ikatan'],
      ['Carbon has too many lone pairs', 'Karbon mempunyai terlalu banyak pasangan bebas'],
      ['Methane is an ionic compound', 'Metana ialah sebatian ion'],
      ['H⁺ is too large', 'H⁺ terlalu besar'],
    ],
    [
      ['C has 4 valence electrons and 4 C–H bonds.', 'C ada 4 elektron valens dan 4 ikatan C–H.'],
      ['How many are left over?', 'Berapa yang tinggal?'],
    ],
    ['All 4 valence electrons of carbon are used in the 4 C–H bonds, so there is **no lone pair** to donate. NH₃ and H₂O can donate because they have lone pairs.', 'Kesemua 4 elektron valens karbon digunakan dalam 4 ikatan C–H, jadi **tiada pasangan bebas** untuk didermakan. NH₃ dan H₂O boleh menderma kerana ada pasangan bebas.']),

  q('b5_85', '5.5', 'advance', ['5.5 Electrons in NH₄⁺', '5.5 Elektron dalam NH₄⁺'],
    ['How many **electrons** are there in total in an **NH₄⁺** ion? (N = 7, H = 1)', 'Berapakah jumlah **elektron** dalam ion **NH₄⁺**? (N = 7, H = 1)'],
    ['10', '11', '9', '8'],
    [
      ['Atoms: 7 + 4 × 1 = 11 electrons.', 'Atom: 7 + 4 × 1 = 11 elektron.'],
      ['The + charge means one electron is **missing**.', 'Cas + bermaksud satu elektron **tiada**.'],
    ],
    ['N (7) + 4 H (4) = 11 electrons in the atoms. The **+1** charge means 1 fewer: **10 electrons**.', 'N (7) + 4 H (4) = 11 elektron dalam atom. Cas **+1** bermaksud kurang 1: **10 elektron**.']),

  q('b5_86', '5.5', 'refresh', ['5.5 Drawing a Dative Bond', '5.5 Melukis Ikatan Datif'],
    ['In a structural formula, how is a **dative bond** usually shown?', 'Dalam formula struktur, bagaimanakah **ikatan datif** biasanya ditunjukkan?'],
    [
      ['An arrow from the donor atom to the acceptor', 'Anak panah daripada atom penderma kepada penerima'],
      ['A double line', 'Garisan berganda dua'],
      ['A dotted line', 'Garisan putus-putus'],
      ['A plus and minus sign', 'Tanda tambah dan tolak'],
    ],
    [
      ['The symbol shows **which way** the pair was given.', 'Simbol itu menunjukkan **arah** pasangan diberi.'],
      ['Dotted lines are used for hydrogen bonds.', 'Garisan putus-putus digunakan untuk ikatan hidrogen.'],
    ],
    ['A dative bond is drawn as an **arrow (→)** pointing from the **donor** (e.g. N) to the **acceptor** (e.g. H⁺).', 'Ikatan datif dilukis sebagai **anak panah (→)** dari **penderma** (cth. N) kepada **penerima** (cth. H⁺).']),

  q('b5_87', '5.5', 'refresh', ['5.5 Which Contains a Dative Bond?', '5.5 Yang Mana Ada Ikatan Datif?'],
    ['Which particle contains a **dative bond**?', 'Zarah manakah mengandungi **ikatan datif**?'],
    ['NH₄⁺', 'NH₃', 'CH₄', 'H₂O'],
    [
      ['NH₃ and H₂O can **form** dative bonds, but do they contain one already?', 'NH₃ dan H₂O boleh **membentuk** ikatan datif, tetapi adakah sudah ada?'],
      ['Which one has gained an extra H⁺?', 'Yang mana telah menerima H⁺ tambahan?'],
    ],
    ['**NH₄⁺** contains one dative bond (from NH₃ to H⁺). NH₃, CH₄ and H₂O only contain normal covalent bonds.', '**NH₄⁺** mengandungi satu ikatan datif (daripada NH₃ kepada H⁺). NH₃, CH₄ dan H₂O hanya mengandungi ikatan kovalen biasa.']),

  q('b5_88', '5.5', 'advance', ['5.5 Lone Pairs Left in NH₄⁺', '5.5 Pasangan Bebas dalam NH₄⁺'],
    ['How many **lone pairs** are left on nitrogen in **NH₄⁺**?', 'Berapakah **pasangan elektron bebas** yang tinggal pada nitrogen dalam **NH₄⁺**?'],
    ['0', '1', '2', '3'],
    [
      ['NH₃ has exactly 1 lone pair.', 'NH₃ mempunyai tepat 1 pasangan bebas.'],
      ['That pair was used for the dative bond.', 'Pasangan itu digunakan untuk ikatan datif.'],
    ],
    ['NH₃ had **1 lone pair**, and it was given to H⁺. So NH₄⁺ has **no lone pairs** left, only 4 bonding pairs.', 'NH₃ ada **1 pasangan bebas**, dan ia telah diberi kepada H⁺. Jadi NH₄⁺ **tiada pasangan bebas** lagi, hanya 4 pasangan ikatan.']),

  q('b5_89', '5.5', 'refresh', ['5.5 Type of Bond', '5.5 Jenis Ikatan'],
    ['A dative bond is a special type of…', 'Ikatan datif ialah sejenis…'],
    [
      ['covalent bond', 'ikatan kovalen'],
      ['ionic bond', 'ikatan ion'],
      ['metallic bond', 'ikatan logam'],
      ['hydrogen bond', 'ikatan hidrogen'],
    ],
    [
      ['Is the pair **shared** or **transferred**?', 'Adakah pasangan itu **dikongsi** atau **dipindahkan**?'],
      ['Shared pairs = covalent.', 'Pasangan dikongsi = kovalen.'],
    ],
    ['The electron pair is **shared** between two atoms, so a dative bond is a **covalent bond**. It is only special because one atom supplied both electrons.', 'Pasangan elektron **dikongsi** antara dua atom, jadi ikatan datif ialah **ikatan kovalen**. Ia istimewa hanya kerana satu atom menyumbang kedua-dua elektron.']),

  /* ======================= 5.6 Metallic bond ======================= */
  q('b5_90', '5.6', 'refresh', ['5.6 Meaning of Metallic Bond', '5.6 Maksud Ikatan Logam'],
    ['A **metallic bond** is the attraction between…', '**Ikatan logam** ialah tarikan antara…'],
    [
      ['positive metal ions and a sea of delocalised electrons', 'ion logam positif dan lautan elektron yang dinyahsetempatkan'],
      ['positive ions and negative ions', 'ion positif dan ion negatif'],
      ['two metal atoms sharing one pair of electrons', 'dua atom logam yang berkongsi satu pasang elektron'],
      ['metal atoms and protons', 'atom logam dan proton'],
    ],
    [
      ['Metals have no negative ions.', 'Logam tiada ion negatif.'],
      ['The valence electrons move freely through the metal.', 'Elektron valens bergerak bebas di dalam logam.'],
    ],
    ['In a metal, **positive metal ions** are held together by their attraction to a **sea of delocalised electrons**. Positive + negative ions describe an ionic bond.', 'Dalam logam, **ion logam positif** dipegang bersama oleh tarikan kepada **lautan elektron yang dinyahsetempatkan**. Ion positif + negatif ialah ikatan ion.']),

  q('b5_91', '5.6', 'refresh', ['5.6 Forming Metal Ions', '5.6 Pembentukan Ion Logam'],
    ['In a metallic bond, metal atoms release their valence electrons and become…', 'Dalam ikatan logam, atom logam membebaskan elektron valens dan menjadi…'],
    [
      ['positive metal ions', 'ion logam positif'],
      ['negative metal ions', 'ion logam negatif'],
      ['neutral molecules', 'molekul neutral'],
      ['noble gas atoms', 'atom gas adi'],
    ],
    [
      ['Losing electrons leaves more protons than electrons.', 'Kehilangan elektron meninggalkan lebih banyak proton daripada elektron.'],
      ['More protons = positive.', 'Lebih banyak proton = positif.'],
    ],
    ['Each metal atom releases its valence electrons into the sea and becomes a **positive metal ion**, e.g. Na → Na⁺ in sodium metal.', 'Setiap atom logam membebaskan elektron valens ke dalam lautan elektron dan menjadi **ion logam positif**, cth. Na → Na⁺ dalam logam natrium.']),

  q('b5_92', '5.6', 'refresh', ['5.6 The Sea of Electrons', '5.6 Lautan Elektron'],
    ['The "**sea of electrons**" in a metal is made of…', '"**Lautan elektron**" dalam logam terdiri daripada…'],
    [
      ['delocalised valence electrons', 'elektron valens yang dinyahsetempatkan'],
      ['electrons from the inner shells', 'elektron daripada petala dalam'],
      ['electrons taken from the air', 'elektron yang diambil daripada udara'],
      ['negative ions', 'ion negatif'],
    ],
    [
      ['Only the **outermost** electrons are released.', 'Hanya elektron **paling luar** dibebaskan.'],
      ['"Delocalised" means not stuck to one atom.', '"Dinyahsetempatkan" bermaksud tidak terikat pada satu atom.'],
    ],
    ['The sea is made of the metal\'s own **valence electrons**, which are **delocalised**: free to move through the whole metal. Inner-shell electrons stay with their ions.', 'Lautan itu terdiri daripada **elektron valens** logam itu sendiri yang **dinyahsetempatkan**: bebas bergerak ke seluruh logam. Elektron petala dalam kekal bersama ionnya.']),

  q('b5_93', '5.6', 'refresh', ['5.6 Electrical Conductivity', '5.6 Kekonduksian Elektrik'],
    ['Why can metals **conduct electricity** in the **solid** state?', 'Mengapakah logam boleh **mengkonduksi elektrik** dalam keadaan **pepejal**?'],
    [
      ['Delocalised electrons move freely and carry charge', 'Elektron dinyahsetempatkan bergerak bebas dan membawa cas'],
      ['Metal ions move freely through the solid', 'Ion logam bergerak bebas dalam pepejal'],
      ['Metals contain free H⁺ ions', 'Logam mengandungi ion H⁺ bebas'],
      ['Metal atoms share electron pairs', 'Atom logam berkongsi pasangan elektron'],
    ],
    [
      ['In a solid metal, the ions stay in their places.', 'Dalam pepejal logam, ion kekal di tempatnya.'],
      ['Something else in the metal is free to move.', 'Ada sesuatu lain dalam logam yang bebas bergerak.'],
    ],
    ['The **delocalised electrons** can flow through the metal when a voltage is applied, carrying the current. The positive ions stay fixed.', '**Elektron dinyahsetempatkan** boleh mengalir melalui logam apabila voltan dikenakan, membawa arus. Ion positif kekal tetap.']),

  q('b5_94', '5.6', 'refresh', ['5.6 Heat Conductivity', '5.6 Kekonduksian Haba'],
    ['Why are metals **good conductors of heat**?', 'Mengapakah logam ialah **konduktor haba yang baik**?'],
    [
      ['Free electrons carry heat energy quickly through the metal', 'Elektron bebas membawa tenaga haba dengan cepat melalui logam'],
      ['Metals have low melting points', 'Logam mempunyai takat lebur yang rendah'],
      ['Metals are made of molecules', 'Logam terdiri daripada molekul'],
      ['Metals contain hydrogen bonds', 'Logam mengandungi ikatan hidrogen'],
    ],
    [
      ['Heat makes particles move faster.', 'Haba menjadikan zarah bergerak lebih laju.'],
      ['Which particles in a metal can move far and fast?', 'Zarah manakah dalam logam boleh bergerak jauh dan laju?'],
    ],
    ['When one end is heated, the **delocalised electrons** gain kinetic energy and move quickly through the metal, passing heat to other parts.', 'Apabila satu hujung dipanaskan, **elektron dinyahsetempatkan** mendapat tenaga kinetik dan bergerak laju melalui logam, memindahkan haba ke bahagian lain.']),

  q('b5_95', '5.6', 'refresh', ['5.6 Melting Point of Metals', '5.6 Takat Lebur Logam'],
    ['Why do most metals have **high melting points**?', 'Mengapakah kebanyakan logam mempunyai **takat lebur yang tinggi**?'],
    [
      ['Strong metallic bonds need a lot of heat to overcome', 'Ikatan logam yang kuat memerlukan banyak haba untuk diatasi'],
      ['Metals have weak forces between molecules', 'Logam mempunyai daya lemah antara molekul'],
      ['Metals contain no electrons', 'Logam tiada elektron'],
      ['Metal atoms are held by hydrogen bonds', 'Atom logam dipegang oleh ikatan hidrogen'],
    ],
    [
      ['Metals are not made of molecules.', 'Logam tidak terdiri daripada molekul.'],
      ['The attraction between ions and the electron sea is strong.', 'Tarikan antara ion dan lautan elektron adalah kuat.'],
    ],
    ['The **metallic bond** between positive ions and the sea of electrons is **strong**, so much heat is needed to melt the metal.', '**Ikatan logam** antara ion positif dan lautan elektron adalah **kuat**, jadi banyak haba diperlukan untuk meleburkan logam.']),

  q('b5_96', '5.6', 'advance', ['5.6 Direction of Electron Flow', '5.6 Arah Pengaliran Elektron'],
    ['A copper wire is connected to a battery. Which way do the delocalised electrons flow?', 'Dawai kuprum disambungkan kepada bateri. Ke arah manakah elektron dinyahsetempatkan mengalir?'],
    [
      ['Towards the positive terminal', 'Ke arah terminal positif'],
      ['Towards the negative terminal', 'Ke arah terminal negatif'],
      ['They do not move', 'Ia tidak bergerak'],
      ['In all directions equally', 'Ke semua arah sama rata'],
    ],
    [
      ['Electrons are **negative**.', 'Elektron bercas **negatif**.'],
      ['Opposite charges attract.', 'Cas berlawanan saling menarik.'],
    ],
    ['Negative electrons are attracted to the **positive terminal**, so they flow towards it. This flow of electrons is the electric current in the wire.', 'Elektron negatif tertarik kepada **terminal positif**, jadi ia mengalir ke arahnya. Pengaliran elektron ini ialah arus elektrik dalam dawai.']),

  q('b5_97', '5.6', 'refresh', ['5.6 Solid That Conducts', '5.6 Pepejal yang Mengkonduksi'],
    ['Which **solid** conducts electricity?', '**Pepejal** manakah mengkonduksi elektrik?'],
    [
      ['Copper', 'Kuprum'],
      ['Sodium chloride', 'Natrium klorida'],
      ['Sulphur', 'Sulfur'],
      ['Glucose', 'Glukosa'],
    ],
    [
      ['A solid conductor needs free-moving charged particles.', 'Konduktor pepejal memerlukan zarah bercas yang bebas bergerak.'],
      ['Which one is a metal?', 'Yang mana satu logam?'],
    ],
    ['**Copper** is a metal with delocalised electrons. Solid NaCl has fixed ions, while sulphur and glucose are made of neutral molecules.', '**Kuprum** ialah logam dengan elektron dinyahsetempatkan. Pepejal NaCl mempunyai ion yang tetap, manakala sulfur dan glukosa terdiri daripada molekul neutral.']),

  q('b5_98', '5.6', 'advance', ['5.6 Particles in Aluminium', '5.6 Zarah dalam Aluminium'],
    ['Aluminium has 3 valence electrons. Which particles are present in **solid aluminium**?', 'Aluminium mempunyai 3 elektron valens. Zarah manakah hadir dalam **pepejal aluminium**?'],
    [
      ['Al³⁺ ions and delocalised electrons', 'Ion Al³⁺ dan elektron dinyahsetempatkan'],
      ['Al³⁺ ions and Al³⁻ ions', 'Ion Al³⁺ dan ion Al³⁻'],
      ['Al₂ molecules', 'Molekul Al₂'],
      ['Neutral Al atoms only', 'Atom Al neutral sahaja'],
    ],
    [
      ['Each atom releases its 3 valence electrons.', 'Setiap atom membebaskan 3 elektron valensnya.'],
      ['Metals do not form negative ions or molecules.', 'Logam tidak membentuk ion negatif atau molekul.'],
    ],
    ['Each Al atom releases **3 electrons** into the sea and becomes **Al³⁺**. Solid aluminium is **Al³⁺ ions** in a sea of **delocalised electrons**.', 'Setiap atom Al membebaskan **3 elektron** ke dalam lautan dan menjadi **Al³⁺**. Pepejal aluminium ialah **ion Al³⁺** dalam lautan **elektron dinyahsetempatkan**.']),

  q('b5_99', '5.6', 'advance', ['5.6 Electrons from Magnesium', '5.6 Elektron daripada Magnesium'],
    ['**Diagram 1** shows a magnesium atom. In magnesium metal, how many electrons does **each Mg atom** release into the sea of electrons?', '**Rajah 1** menunjukkan atom magnesium. Dalam logam magnesium, berapakah elektron yang dibebaskan oleh **setiap atom Mg** ke dalam lautan elektron?'],
    ['2', '1', '8', '12'],
    [
      ['Only **valence** electrons are released.', 'Hanya elektron **valens** dibebaskan.'],
      ['Look at the last number of 2.8.2.', 'Lihat nombor terakhir 2.8.2.'],
    ],
    ['Magnesium releases its **2 valence electrons**, forming **Mg²⁺** ions in the electron sea. The inner 10 electrons stay with the ion.', 'Magnesium membebaskan **2 elektron valensnya**, membentuk ion **Mg²⁺** dalam lautan elektron. 10 elektron dalam kekal bersama ion.'],
    { figure: { kind: 'shells', items: [{ sym: 'Mg', shells: [2, 8, 2] }] } }),

  q('b5_100', '5.6', 'refresh', ['5.6 Liquid Mercury', '5.6 Merkuri Cecair'],
    ['**Mercury** is a liquid metal that conducts electricity. Which particles carry the current?', '**Merkuri** ialah logam cecair yang mengkonduksi elektrik. Zarah manakah yang membawa arus?'],
    [
      ['Delocalised electrons', 'Elektron dinyahsetempatkan'],
      ['Mercury(II) ions moving to the electrodes', 'Ion merkuri(II) bergerak ke elektrod'],
      ['Mercury molecules', 'Molekul merkuri'],
      ['H⁺ ions', 'Ion H⁺'],
    ],
    [
      ['Mercury is still a metal, even as a liquid.', 'Merkuri masih logam walaupun dalam bentuk cecair.'],
      ['How do all metals conduct?', 'Bagaimanakah semua logam mengkonduksi?'],
    ],
    ['Mercury is a **metal**, so it conducts by its **delocalised electrons**, just like solid metals. It does not decompose, because no ions are discharged.', 'Merkuri ialah **logam**, jadi ia mengkonduksi melalui **elektron dinyahsetempatkan** seperti logam pepejal. Ia tidak terurai kerana tiada ion dinyahcas.']),

  q('b5_101', '5.6', 'advance', ['5.6 Metal vs Molten Salt', '5.6 Logam vs Leburan Garam'],
    ['Which statement correctly compares how **copper** and **molten sodium chloride** conduct electricity?', 'Pernyataan manakah membandingkan dengan betul cara **kuprum** dan **leburan natrium klorida** mengkonduksi elektrik?'],
    [
      ['Copper uses free electrons; molten NaCl uses free-moving ions', 'Kuprum menggunakan elektron bebas; leburan NaCl menggunakan ion bebas bergerak'],
      ['Both use free electrons', 'Kedua-duanya menggunakan elektron bebas'],
      ['Both use free-moving ions', 'Kedua-duanya menggunakan ion bebas bergerak'],
      ['Copper uses ions; molten NaCl uses electrons', 'Kuprum menggunakan ion; leburan NaCl menggunakan elektron'],
    ],
    [
      ['Metals have a sea of electrons.', 'Logam mempunyai lautan elektron.'],
      ['Ionic compounds have ions that are freed by melting.', 'Sebatian ion mempunyai ion yang dibebaskan apabila melebur.'],
    ],
    ['**Copper** conducts by **delocalised electrons**. **Molten NaCl** conducts by **free-moving Na⁺ and Cl⁻ ions**, and is decomposed in the process (electrolysis).', '**Kuprum** mengkonduksi melalui **elektron dinyahsetempatkan**. **Leburan NaCl** mengkonduksi melalui **ion Na⁺ dan Cl⁻ yang bebas bergerak**, dan terurai dalam proses itu (elektrolisis).']),

  q('b5_102', '5.6', 'advance', ['5.6 Is the Metal Changed?', '5.6 Adakah Logam Berubah?'],
    ['When electricity flows through a copper wire, what happens to the copper?', 'Apabila elektrik mengalir melalui dawai kuprum, apakah yang berlaku kepada kuprum?'],
    [
      ['Nothing; it is not chemically changed', 'Tiada; ia tidak berubah secara kimia'],
      ['It decomposes into ions', 'Ia terurai menjadi ion'],
      ['It reacts to form copper oxide', 'Ia bertindak balas membentuk kuprum oksida'],
      ['It loses all its electrons', 'Ia kehilangan semua elektronnya'],
    ],
    [
      ['Electrons flow in one end and out the other.', 'Elektron masuk di satu hujung dan keluar di hujung lain.'],
      ['Compare with electrolysis of an ionic compound.', 'Bandingkan dengan elektrolisis sebatian ion.'],
    ],
    ['Electrons flowing through a metal are replaced as fast as they leave, so the copper is **not chemically changed**. Only electrolytes decompose when they conduct.', 'Elektron yang mengalir melalui logam diganti secepat ia keluar, jadi kuprum **tidak berubah secara kimia**. Hanya elektrolit terurai apabila mengkonduksi.']),

  q('b5_103', '5.6', 'refresh', ['5.6 Arrangement in a Metal', '5.6 Susunan dalam Logam'],
    ['How are the metal ions arranged in a solid metal?', 'Bagaimanakah ion logam disusun dalam pepejal logam?'],
    [
      ['Closely packed in an orderly arrangement', 'Tersusun rapat dan teratur'],
      ['Far apart and randomly arranged', 'Berjauhan dan tersusun secara rawak'],
      ['As separate small molecules', 'Sebagai molekul kecil yang berasingan'],
      ['Alternating with negative ions', 'Berselang-seli dengan ion negatif'],
    ],
    [
      ['Metals are dense and strong.', 'Logam tumpat dan kuat.'],
      ['Alternating + and − ions describe an ionic lattice.', 'Ion + dan − berselang-seli ialah kekisi ion.'],
    ],
    ['Metal ions are **closely packed** in a regular, **orderly** arrangement, surrounded by the sea of electrons. There are no negative ions in a metal.', 'Ion logam **tersusun rapat** dan **teratur**, dikelilingi lautan elektron. Tiada ion negatif dalam logam.']),

  q('b5_104', '5.6', 'advance', ['5.6 Metals Can Be Shaped', '5.6 Logam Boleh Dibentuk'],
    ['Metals can be hammered into sheets (**malleable**) without breaking. Why?', 'Logam boleh diketuk menjadi kepingan (**boleh tempa**) tanpa pecah. Mengapa?'],
    [
      ['Layers of metal ions can slide over each other while the electron sea holds them', 'Lapisan ion logam boleh menggelongsor sementara lautan elektron masih memegangnya'],
      ['Metal ions repel each other strongly', 'Ion logam saling menolak dengan kuat'],
      ['Metals have weak bonds that break easily', 'Logam mempunyai ikatan lemah yang mudah putus'],
      ['Metals are made of small molecules', 'Logam terdiri daripada molekul kecil'],
    ],
    [
      ['The electrons are not attached to any one ion.', 'Elektron tidak terikat pada mana-mana satu ion.'],
      ['When layers move, the bond moves with them.', 'Apabila lapisan bergerak, ikatan ikut bergerak.'],
    ],
    ['When a force is applied, **layers of ions slide** over each other. The **sea of electrons** still holds the ions together in the new position, so the metal bends instead of breaking.', 'Apabila daya dikenakan, **lapisan ion menggelongsor** antara satu sama lain. **Lautan elektron** masih memegang ion bersama pada kedudukan baharu, jadi logam membengkok dan tidak pecah.']),

  /* ======================= 5.7 Properties of ionic and covalent compounds ======================= */
  q('b5_105', '5.7', 'refresh', ['5.7 Melting Point of Ionic Compounds', '5.7 Takat Lebur Sebatian Ion'],
    ['Why do **ionic compounds** have **high melting points**?', 'Mengapakah **sebatian ion** mempunyai **takat lebur yang tinggi**?'],
    [
      ['Strong electrostatic forces between ions need a lot of heat to overcome', 'Daya elektrostatik yang kuat antara ion memerlukan banyak haba untuk diatasi'],
      ['Weak forces between molecules', 'Daya lemah antara molekul'],
      ['They contain delocalised electrons', 'Ia mengandungi elektron dinyahsetempatkan'],
      ['They are made of small molecules', 'Ia terdiri daripada molekul kecil'],
    ],
    [
      ['Ionic compounds are made of **ions**, not molecules.', 'Sebatian ion terdiri daripada **ion**, bukan molekul.'],
      ['Oppositely charged ions attract strongly.', 'Ion berlawanan cas saling menarik dengan kuat.'],
    ],
    ['In an ionic lattice, each ion is held by **strong electrostatic forces** to many oppositely charged ions. A lot of heat is needed to overcome them, so the melting point is **high**.', 'Dalam kekisi ion, setiap ion dipegang oleh **daya elektrostatik yang kuat** kepada banyak ion berlawanan cas. Banyak haba diperlukan untuk mengatasinya, jadi takat lebur **tinggi**.']),

  q('b5_106', '5.7', 'refresh', ['5.7 Melting Point of Simple Molecules', '5.7 Takat Lebur Molekul Ringkas'],
    ['Why do **simple covalent** substances such as methane have **low melting points**?', 'Mengapakah bahan **kovalen ringkas** seperti metana mempunyai **takat lebur yang rendah**?'],
    [
      ['Only weak forces between molecules must be overcome', 'Hanya daya lemah antara molekul perlu diatasi'],
      ['Their covalent bonds are weak', 'Ikatan kovalennya lemah'],
      ['They have strong ionic bonds', 'Ia mempunyai ikatan ion yang kuat'],
      ['They have a sea of electrons', 'Ia mempunyai lautan elektron'],
    ],
    [
      ['Melting separates **molecules**; covalent bonds inside them do not break.', 'Peleburan memisahkan **molekul**; ikatan kovalen di dalamnya tidak putus.'],
      ['The forces between molecules are weak (van der Waals).', 'Daya antara molekul adalah lemah (van der Waals).'],
    ],
    ['Covalent bonds **inside** each molecule are strong, but melting only overcomes the **weak forces between molecules** (van der Waals forces), so little heat is needed.', 'Ikatan kovalen **dalam** setiap molekul kuat, tetapi peleburan hanya mengatasi **daya lemah antara molekul** (daya van der Waals), jadi sedikit haba diperlukan.']),

  q('b5_107', '5.7', 'refresh', ['5.7 Ionic Compounds Conduct When…', '5.7 Sebatian Ion Mengkonduksi Apabila…'],
    ['An ionic compound conducts electricity when it is…', 'Sebatian ion mengkonduksi elektrik apabila ia…'],
    [
      ['molten or dissolved in water', 'lebur atau dilarutkan dalam air'],
      ['solid only', 'pepejal sahaja'],
      ['solid or molten', 'pepejal atau lebur'],
      ['dissolved in an organic solvent', 'dilarutkan dalam pelarut organik'],
    ],
    [
      ['Ions must be **free to move**.', 'Ion mesti **bebas bergerak**.'],
      ['In a solid, the ions are locked in the lattice.', 'Dalam pepejal, ion terkunci dalam kekisi.'],
    ],
    ['Ions can only move when the compound is **molten** or **in aqueous solution**. In the solid, ions are fixed, so there is no conduction.', 'Ion hanya boleh bergerak apabila sebatian itu **lebur** atau **dalam larutan akueus**. Dalam pepejal, ion tetap, jadi tiada konduksi.']),

  q('b5_108', '5.7', 'refresh', ['5.7 Covalent Compounds and Electricity', '5.7 Sebatian Kovalen dan Elektrik'],
    ['Why do most **covalent compounds** NOT conduct electricity in any state?', 'Mengapakah kebanyakan **sebatian kovalen** TIDAK mengkonduksi elektrik dalam semua keadaan?'],
    [
      ['They are made of neutral molecules with no free ions or electrons', 'Ia terdiri daripada molekul neutral tanpa ion atau elektron bebas'],
      ['Their ions are too heavy to move', 'Ionnya terlalu berat untuk bergerak'],
      ['Their melting points are too high', 'Takat leburnya terlalu tinggi'],
      ['Their electrons are delocalised', 'Elektronnya dinyahsetempatkan'],
    ],
    [
      ['To conduct, you need **moving charges**.', 'Untuk mengkonduksi, perlu **cas yang bergerak**.'],
      ['Molecules have no overall charge.', 'Molekul tiada cas keseluruhan.'],
    ],
    ['Covalent compounds are made of **neutral molecules**. There are **no free ions or electrons** to carry charge, whether solid, liquid or dissolved.', 'Sebatian kovalen terdiri daripada **molekul neutral**. **Tiada ion atau elektron bebas** untuk membawa cas, sama ada pepejal, cecair atau larutan.']),

  q('b5_109', '5.7', 'refresh', ['5.7 Solubility of Ionic Compounds', '5.7 Keterlarutan Sebatian Ion'],
    ['Most ionic compounds are…', 'Kebanyakan sebatian ion…'],
    [
      ['soluble in water but insoluble in organic solvents', 'larut dalam air tetapi tidak larut dalam pelarut organik'],
      ['insoluble in water but soluble in organic solvents', 'tidak larut dalam air tetapi larut dalam pelarut organik'],
      ['soluble in both water and organic solvents', 'larut dalam air dan pelarut organik'],
      ['insoluble in all solvents', 'tidak larut dalam semua pelarut'],
    ],
    [
      ['Water molecules can attract both + and − ions.', 'Molekul air boleh menarik ion + dan −.'],
      ['Organic solvents such as methylbenzene are covalent.', 'Pelarut organik seperti metilbenzena ialah kovalen.'],
    ],
    ['Most ionic compounds **dissolve in water**, which pulls the ions apart, but are **insoluble in organic solvents** such as methylbenzene or ether.', 'Kebanyakan sebatian ion **larut dalam air** yang menarik ion berpisah, tetapi **tidak larut dalam pelarut organik** seperti metilbenzena atau eter.']),

  q('b5_110', '5.7', 'refresh', ['5.7 Solubility of Covalent Compounds', '5.7 Keterlarutan Sebatian Kovalen'],
    ['Naphthalene is a covalent compound. In which solvent does it dissolve best?', 'Naftalena ialah sebatian kovalen. Dalam pelarut manakah ia paling larut?'],
    [
      ['Methylbenzene', 'Metilbenzena'],
      ['Water', 'Air'],
      ['Sodium chloride solution', 'Larutan natrium klorida'],
      ['Dilute hydrochloric acid', 'Asid hidroklorik cair'],
    ],
    [
      ['"Like dissolves like."', '"Serupa melarutkan serupa."'],
      ['Which solvent is an organic (covalent) liquid?', 'Pelarut manakah ialah cecair organik (kovalen)?'],
    ],
    ['Covalent compounds usually dissolve in **organic solvents** such as **methylbenzene**, and are generally insoluble in water and aqueous solutions.', 'Sebatian kovalen biasanya larut dalam **pelarut organik** seperti **metilbenzena**, dan umumnya tidak larut dalam air dan larutan akueus.']),

  q('b5_111', '5.7', 'advance', ['5.7 Graphite Conducts', '5.7 Grafit Mengkonduksi'],
    ['**Graphite** is a covalent substance, yet it **conducts electricity**. Why?', '**Grafit** ialah bahan kovalen, tetapi ia **mengkonduksi elektrik**. Mengapa?'],
    [
      ['Each carbon has one delocalised electron that moves along the layers', 'Setiap karbon mempunyai satu elektron dinyahsetempatkan yang bergerak di sepanjang lapisan'],
      ['Graphite contains free carbon ions', 'Grafit mengandungi ion karbon bebas'],
      ['Graphite is a metal', 'Grafit ialah logam'],
      ['Graphite contains hydrogen bonds', 'Grafit mengandungi ikatan hidrogen'],
    ],
    [
      ['In graphite, each C bonds to only **3** others.', 'Dalam grafit, setiap C berikat dengan **3** atom lain sahaja.'],
      ['Carbon has 4 valence electrons. Where does the 4th go?', 'Karbon ada 4 elektron valens. Ke mana elektron keempat?'],
    ],
    ['Each C atom uses 3 electrons for bonds within its layer. The **4th electron is delocalised** and can move along the layers, so graphite conducts. Diamond uses all 4 and does not conduct.', 'Setiap atom C menggunakan 3 elektron untuk ikatan dalam lapisan. **Elektron keempat dinyahsetempatkan** dan boleh bergerak di sepanjang lapisan, jadi grafit mengkonduksi. Intan menggunakan kesemua 4 dan tidak mengkonduksi.']),

  q('b5_112', '5.7', 'refresh', ['5.7 Hardness of Diamond', '5.7 Kekerasan Intan'],
    ['Why is **diamond** extremely **hard**?', 'Mengapakah **intan** sangat **keras**?'],
    [
      ['Each carbon is covalently bonded to 4 others in a giant 3D network', 'Setiap karbon berikat kovalen dengan 4 atom lain dalam rangkaian gergasi 3D'],
      ['Diamond is held by ionic bonds', 'Intan dipegang oleh ikatan ion'],
      ['Diamond has a sea of electrons', 'Intan mempunyai lautan elektron'],
      ['Diamond is made of small separate molecules', 'Intan terdiri daripada molekul kecil yang berasingan'],
    ],
    [
      ['Diamond is a **giant** covalent structure.', 'Intan ialah struktur kovalen **gergasi**.'],
      ['Every atom is locked in place by strong bonds.', 'Setiap atom terkunci oleh ikatan yang kuat.'],
    ],
    ['In diamond, every carbon atom forms **4 strong covalent bonds** in a **giant three-dimensional network**. There are no weak points, so it is very hard.', 'Dalam intan, setiap atom karbon membentuk **4 ikatan kovalen yang kuat** dalam **rangkaian gergasi tiga dimensi**. Tiada titik lemah, jadi ia sangat keras.']),

  q('b5_113', '5.7', 'refresh', ['5.7 Silicon Dioxide', '5.7 Silikon Dioksida'],
    ['**Silicon dioxide, SiO₂**, (sand) has a melting point above 1600 °C. What type of structure does it have?', '**Silikon dioksida, SiO₂**, (pasir) mempunyai takat lebur melebihi 1600 °C. Apakah jenis strukturnya?'],
    [
      ['Giant covalent structure', 'Struktur kovalen gergasi'],
      ['Simple molecular structure', 'Struktur molekul ringkas'],
      ['Ionic lattice', 'Kekisi ion'],
      ['Metallic structure', 'Struktur logam'],
    ],
    [
      ['Si and O are both non-metals: the bonds are covalent.', 'Si dan O kedua-duanya bukan logam: ikatannya kovalen.'],
      ['A very high melting point means bonds must break.', 'Takat lebur sangat tinggi bermakna ikatan mesti putus.'],
    ],
    ['SiO₂ is **covalent** (two non-metals), and its very high melting point shows a **giant covalent structure** where many strong bonds must break.', 'SiO₂ ialah **kovalen** (dua bukan logam), dan takat leburnya yang sangat tinggi menunjukkan **struktur kovalen gergasi** di mana banyak ikatan kuat mesti diputuskan.']),

  q('b5_114', '5.7', 'advance', ['5.7 HCl in Water', '5.7 HCl dalam Air'],
    ['Hydrogen chloride is a covalent compound, but **hydrochloric acid** conducts electricity. Why?', 'Hidrogen klorida ialah sebatian kovalen, tetapi **asid hidroklorik** mengkonduksi elektrik. Mengapa?'],
    [
      ['HCl ionises in water to form H⁺ and Cl⁻ ions', 'HCl mengion dalam air membentuk ion H⁺ dan Cl⁻'],
      ['HCl molecules carry charge', 'Molekul HCl membawa cas'],
      ['Water conducts electricity very well on its own', 'Air sendiri mengkonduksi elektrik dengan sangat baik'],
      ['HCl has delocalised electrons', 'HCl mempunyai elektron dinyahsetempatkan'],
    ],
    [
      ['Dry HCl gas does not conduct.', 'Gas HCl kering tidak mengkonduksi.'],
      ['Water changes HCl: what does it produce?', 'Air mengubah HCl: apakah yang dihasilkan?'],
    ],
    ['When HCl dissolves in water it **ionises** into **H⁺ (H₃O⁺) and Cl⁻ ions**. These free-moving ions carry the current. This is an exception to the usual covalent behaviour.', 'Apabila HCl larut dalam air, ia **mengion** menjadi **ion H⁺ (H₃O⁺) dan Cl⁻**. Ion bebas bergerak ini membawa arus. Ini ialah pengecualian kepada sifat kovalen biasa.']),

  q('b5_115', '5.7', 'advance', ['5.7 Identify the Substance', '5.7 Kenal Pasti Bahan'],
    ['Substance X melts at **80 °C**, does **not** conduct electricity when molten, and dissolves in **cyclohexane**. What is X?', 'Bahan X melebur pada **80 °C**, **tidak** mengkonduksi elektrik apabila lebur, dan larut dalam **sikloheksana**. Apakah X?'],
    [
      ['A simple covalent compound', 'Sebatian kovalen ringkas'],
      ['An ionic compound', 'Sebatian ion'],
      ['A metal', 'Logam'],
      ['A giant covalent substance', 'Bahan kovalen gergasi'],
    ],
    [
      ['A low melting point means weak forces between particles.', 'Takat lebur rendah bermakna daya lemah antara zarah.'],
      ['No conduction when molten = no ions.', 'Tiada konduksi apabila lebur = tiada ion.'],
    ],
    ['Low melting point, **no conduction** and soluble in an **organic solvent**: all signs of a **simple covalent** compound, such as naphthalene.', 'Takat lebur rendah, **tiada konduksi** dan larut dalam **pelarut organik**: semuanya tanda **sebatian kovalen ringkas**, seperti naftalena.']),

  q('b5_116', '5.7', 'refresh', ['5.7 Volatility', '5.7 Kemeruapan'],
    ['Why do many simple covalent compounds, such as ethanol and petrol, **evaporate easily**?', 'Mengapakah banyak sebatian kovalen ringkas, seperti etanol dan petrol, **mudah meruap**?'],
    [
      ['Weak forces between molecules give them low boiling points', 'Daya lemah antara molekul memberikan takat didih yang rendah'],
      ['Their covalent bonds break at room temperature', 'Ikatan kovalennya putus pada suhu bilik'],
      ['They contain free ions', 'Ia mengandungi ion bebas'],
      ['They have strong metallic bonds', 'Ia mempunyai ikatan logam yang kuat'],
    ],
    [
      ['Evaporation separates molecules; it does not break them.', 'Penyejatan memisahkan molekul; ia tidak memecahkannya.'],
      ['Little energy is needed when the attraction is weak.', 'Sedikit tenaga diperlukan apabila tarikan lemah.'],
    ],
    ['Simple covalent molecules are held together only by **weak forces**, so they have **low boiling points** and are **volatile**: they evaporate easily.', 'Molekul kovalen ringkas hanya dipegang oleh **daya lemah**, jadi takat didihnya **rendah** dan ia **mudah meruap**.']),

  q('b5_117', '5.7', 'refresh', ['5.7 Highest Melting Point', '5.7 Takat Lebur Tertinggi'],
    ['Which substance has the **highest melting point**?', 'Bahan manakah mempunyai **takat lebur yang paling tinggi**?'],
    [
      ['Sodium chloride, NaCl', 'Natrium klorida, NaCl'],
      ['Methane, CH₄', 'Metana, CH₄'],
      ['Chlorine, Cl₂', 'Klorin, Cl₂'],
      ['Water, H₂O', 'Air, H₂O'],
    ],
    [
      ['Three of these are simple molecules.', 'Tiga daripadanya ialah molekul ringkas.'],
      ['Which one is ionic?', 'Yang mana satu sebatian ion?'],
    ],
    ['**NaCl** is ionic (melting point 801 °C). CH₄, Cl₂ and H₂O are simple molecules held by weak forces, so they melt far below that.', '**NaCl** ialah sebatian ion (takat lebur 801 °C). CH₄, Cl₂ dan H₂O ialah molekul ringkas yang dipegang oleh daya lemah, jadi melebur pada suhu jauh lebih rendah.']),

  q('b5_118', '5.7', 'advance', ['5.7 Sugar Solution', '5.7 Larutan Gula'],
    ['Sugar dissolves in water, but the solution does **not** conduct electricity. Why?', 'Gula larut dalam air, tetapi larutannya **tidak** mengkonduksi elektrik. Mengapa?'],
    [
      ['Sugar dissolves as neutral molecules, not ions', 'Gula larut sebagai molekul neutral, bukan ion'],
      ['Sugar ions are too large to move', 'Ion gula terlalu besar untuk bergerak'],
      ['Sugar does not really dissolve', 'Gula sebenarnya tidak larut'],
      ['The water stops the ions from moving', 'Air menghalang ion daripada bergerak'],
    ],
    [
      ['Dissolving is not the same as ionising.', 'Melarut tidak sama dengan mengion.'],
      ['Sugar is a covalent compound.', 'Gula ialah sebatian kovalen.'],
    ],
    ['Sugar is covalent. It dissolves (by hydrogen bonding with water) but stays as **neutral molecules**. With **no ions**, the solution cannot conduct.', 'Gula ialah kovalen. Ia larut (melalui ikatan hidrogen dengan air) tetapi kekal sebagai **molekul neutral**. **Tanpa ion**, larutan tidak boleh mengkonduksi.']),

  q('b5_119', '5.7', 'refresh', ['5.7 Removing Paint', '5.7 Menanggalkan Cat'],
    ['Why is **turpentine** (an organic solvent) used to remove oil paint from brushes, instead of water?', 'Mengapakah **turpentin** (pelarut organik) digunakan untuk menanggalkan cat minyak daripada berus, dan bukan air?'],
    [
      ['Oil paint is covalent and dissolves in organic solvents, not water', 'Cat minyak ialah kovalen dan larut dalam pelarut organik, bukan air'],
      ['Oil paint is ionic and dissolves in turpentine', 'Cat minyak ialah sebatian ion dan larut dalam turpentin'],
      ['Turpentine conducts electricity', 'Turpentin mengkonduksi elektrik'],
      ['Water reacts with oil paint', 'Air bertindak balas dengan cat minyak'],
    ],
    [
      ['Oil and water do not mix.', 'Minyak dan air tidak bercampur.'],
      ['Covalent substances dissolve in covalent (organic) solvents.', 'Bahan kovalen larut dalam pelarut kovalen (organik).'],
    ],
    ['Oil paint is made of **covalent** substances, which dissolve in **organic solvents** like turpentine but not in water.', 'Cat minyak terdiri daripada bahan **kovalen** yang larut dalam **pelarut organik** seperti turpentin tetapi tidak dalam air.']),
])

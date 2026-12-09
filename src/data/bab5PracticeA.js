import { L } from './dsl.js'
import { q } from './bab5q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 5 — SUBTOPIC PRACTICE, PART A (5.1 – 5.4)
   15 practice-only questions per subtopic. Never put these in an objective set.
   5.1: b5_15 – b5_29 · 5.2: b5_30 – b5_44 · 5.3: b5_45 – b5_59 · 5.4: b5_60 – b5_74
   ================================================================ */

export const BAB5_PRACTICE_A = Object.fromEntries([
  /* ======================= 5.1 Basics of compound formation ======================= */
  q('b5_15', '5.1', 'refresh', ['5.1 Noble Gases', '5.1 Gas Adi'],
    ['Why are **noble gases** such as neon and argon **unreactive**?', 'Mengapakah **gas adi** seperti neon dan argon **tidak reaktif**?'],
    [
      ['Their atoms already have a stable duplet or octet', 'Atomnya sudah mempunyai susunan duplet atau oktet yang stabil'],
      ['Their atoms have no electrons', 'Atomnya tiada elektron'],
      ['They are metals', 'Ia ialah logam'],
      ['Their atoms have very large nuclei', 'Atomnya mempunyai nukleus yang sangat besar'],
    ],
    [
      ['Look at the **outer shell** of Ne (2.8) and Ar (2.8.8).', 'Lihat **petala luar** Ne (2.8) dan Ar (2.8.8).'],
      ['A full outer shell has no need to change.', 'Petala luar yang penuh tidak perlu berubah.'],
    ],
    ['Noble gas atoms already have a **full outer shell** (duplet for He, octet for the rest). They do not need to lose, gain or share electrons, so they do not react.', 'Atom gas adi sudah mempunyai **petala luar yang penuh** (duplet bagi He, oktet bagi yang lain). Ia tidak perlu melepas, menerima atau berkongsi elektron, jadi tidak bertindak balas.']),

  q('b5_16', '5.1', 'refresh', ['5.1 Duplet', '5.1 Duplet'],
    ['A **duplet** electron arrangement means the outer shell has…', 'Susunan elektron **duplet** bermakna petala luar mempunyai…'],
    [
      ['2 electrons', '2 elektron'],
      ['8 electrons', '8 elektron'],
      ['1 electron', '1 elektron'],
      ['2 shells', '2 petala'],
    ],
    [
      ['Think of helium, 2.', 'Fikirkan helium, 2.'],
      ['**Du-** means two.', '**Du-** bermaksud dua.'],
    ],
    ['A **duplet** is **2 electrons** in the outer (and only) shell, like **helium**. Hydrogen and lithium ions also reach a duplet.', '**Duplet** ialah **2 elektron** di petala luar (dan satu-satunya petala), seperti **helium**. Ion hidrogen dan litium juga mencapai duplet.']),

  q('b5_17', '5.1', 'refresh', ['5.1 Octet', '5.1 Oktet'],
    ['Which electron arrangement shows a **stable octet**?', 'Susunan elektron manakah menunjukkan **oktet yang stabil**?'],
    ['2.8.8', '2.8.1', '2.8.7', '2.4'],
    [
      ['Look only at the **last number**.', 'Lihat **nombor terakhir** sahaja.'],
      ['Octet = 8 in the outer shell.', 'Oktet = 8 di petala luar.'],
    ],
    ['**2.8.8** has **8 electrons** in the outer shell: a stable octet (like argon). 2.8.1, 2.8.7 and 2.4 still need to lose, gain or share electrons.', '**2.8.8** mempunyai **8 elektron** di petala luar: oktet yang stabil (seperti argon). 2.8.1, 2.8.7 dan 2.4 masih perlu melepas, menerima atau berkongsi elektron.']),

  q('b5_18', '5.1', 'refresh', ['5.1 Why Atoms Bond', '5.1 Mengapa Atom Berikat'],
    ['Atoms combine to form compounds in order to…', 'Atom bergabung membentuk sebatian untuk…'],
    [
      ['achieve a stable electron arrangement like a noble gas', 'mencapai susunan elektron yang stabil seperti gas adi'],
      ['increase their number of protons', 'menambah bilangan proton'],
      ['become heavier', 'menjadi lebih berat'],
      ['lose all their electrons', 'kehilangan semua elektron'],
    ],
    [
      ['Noble gases do not react. What do they have that other atoms want?', 'Gas adi tidak bertindak balas. Apakah yang ada pada gas adi yang dikehendaki atom lain?'],
      ['Bonding changes electrons only, never protons.', 'Pengikatan hanya mengubah elektron, bukan proton.'],
    ],
    ['Atoms bond to reach a **stable duplet or octet**, the same arrangement as a **noble gas**. Bonding moves or shares electrons; the number of protons never changes.', 'Atom berikat untuk mencapai **duplet atau oktet yang stabil**, sama seperti **gas adi**. Pengikatan memindah atau berkongsi elektron; bilangan proton tidak pernah berubah.']),

  q('b5_19', '5.1', 'refresh', ['5.1 Two Ways to Bond', '5.1 Dua Cara Berikat'],
    ['What are the **two** main ways atoms achieve a stable electron arrangement?', 'Apakah **dua** cara utama atom mencapai susunan elektron yang stabil?'],
    [
      ['Transferring electrons and sharing electrons', 'Pemindahan elektron dan perkongsian elektron'],
      ['Transferring protons and sharing neutrons', 'Pemindahan proton dan perkongsian neutron'],
      ['Melting and boiling', 'Peleburan dan pendidihan'],
      ['Gaining protons and losing neutrons', 'Menerima proton dan kehilangan neutron'],
    ],
    [
      ['Only **electrons** take part in bonding.', 'Hanya **elektron** terlibat dalam pengikatan.'],
      ['One way makes ions; the other makes molecules.', 'Satu cara membentuk ion; satu lagi membentuk molekul.'],
    ],
    ['Atoms either **transfer** electrons (forming ions, **ionic bond**) or **share** electrons (forming molecules, **covalent bond**).', 'Atom sama ada **memindahkan** elektron (membentuk ion, **ikatan ion**) atau **berkongsi** elektron (membentuk molekul, **ikatan kovalen**).']),

  q('b5_20', '5.1', 'refresh', ['5.1 Metal Atoms', '5.1 Atom Logam'],
    ['When a **metal** atom reacts with a non-metal, it usually…', 'Apabila atom **logam** bertindak balas dengan bukan logam, ia biasanya…'],
    [
      ['releases its valence electrons to form a positive ion', 'melepaskan elektron valens membentuk ion positif'],
      ['receives electrons to form a negative ion', 'menerima elektron membentuk ion negatif'],
      ['shares electrons to form a molecule', 'berkongsi elektron membentuk molekul'],
      ['gains protons to form a positive ion', 'menerima proton membentuk ion positif'],
    ],
    [
      ['Metals have only 1, 2 or 3 outer electrons.', 'Logam hanya ada 1, 2 atau 3 elektron luar.'],
      ['Losing a few is easier than gaining many.', 'Melepas sedikit lebih mudah daripada menerima banyak.'],
    ],
    ['Metal atoms have **few valence electrons**, so they **release** them and become **positive ions (cations)**, e.g. Na → Na⁺ + e⁻.', 'Atom logam mempunyai **sedikit elektron valens**, jadi ia **melepaskannya** dan menjadi **ion positif (kation)**, cth. Na → Na⁺ + e⁻.']),

  q('b5_21', '5.1', 'refresh', ['5.1 Non-metal Atoms', '5.1 Atom Bukan Logam'],
    ['In an **ionic** bond, a **non-metal** atom…', 'Dalam ikatan **ion**, atom **bukan logam**…'],
    [
      ['receives electrons to form a negative ion', 'menerima elektron membentuk ion negatif'],
      ['releases electrons to form a positive ion', 'melepaskan elektron membentuk ion positif'],
      ['shares electrons with the metal', 'berkongsi elektron dengan logam'],
      ['loses protons to form a negative ion', 'kehilangan proton membentuk ion negatif'],
    ],
    [
      ['Non-metals have 5, 6 or 7 outer electrons.', 'Bukan logam ada 5, 6 atau 7 elektron luar.'],
      ['Extra electrons give a **negative** charge.', 'Elektron tambahan memberi cas **negatif**.'],
    ],
    ['Non-metal atoms **receive** the electrons released by the metal and become **negative ions (anions)**, e.g. Cl + e⁻ → Cl⁻.', 'Atom bukan logam **menerima** elektron yang dilepaskan oleh logam dan menjadi **ion negatif (anion)**, cth. Cl + e⁻ → Cl⁻.']),

  q('b5_22', '5.1', 'refresh', ['5.1 Compound from Electron Transfer', '5.1 Sebatian daripada Pemindahan Elektron'],
    ['A compound formed by the **transfer** of electrons is called…', 'Sebatian yang terbentuk melalui **pemindahan** elektron dipanggil…'],
    [
      ['an ionic compound', 'sebatian ion'],
      ['a covalent compound', 'sebatian kovalen'],
      ['an alloy', 'aloi'],
      ['a mixture', 'campuran'],
    ],
    [
      ['Transferring electrons makes charged particles.', 'Pemindahan elektron menghasilkan zarah bercas.'],
      ['What are charged particles called?', 'Apakah nama zarah bercas?'],
    ],
    ['Electron transfer makes **ions**, and the ions attract each other: an **ionic compound**. Sharing electrons makes a covalent compound.', 'Pemindahan elektron menghasilkan **ion**, dan ion saling menarik: **sebatian ion**. Perkongsian elektron menghasilkan sebatian kovalen.']),

  q('b5_23', '5.1', 'refresh', ['5.1 Compound from Electron Sharing', '5.1 Sebatian daripada Perkongsian Elektron'],
    ['A compound formed when atoms **share** electrons is called…', 'Sebatian yang terbentuk apabila atom **berkongsi** elektron dipanggil…'],
    [
      ['a covalent compound', 'sebatian kovalen'],
      ['an ionic compound', 'sebatian ion'],
      ['a metallic compound', 'sebatian logam'],
      ['a salt', 'garam'],
    ],
    [
      ['Sharing happens between **non-metal** atoms.', 'Perkongsian berlaku antara atom **bukan logam**.'],
      ['The product is a **molecule**, not ions.', 'Hasilnya ialah **molekul**, bukan ion.'],
    ],
    ['Sharing electron pairs between non-metal atoms forms a **covalent bond**, so the compound is a **covalent compound** made of molecules, e.g. H₂O, CO₂.', 'Perkongsian pasangan elektron antara atom bukan logam membentuk **ikatan kovalen**, jadi sebatiannya ialah **sebatian kovalen** yang terdiri daripada molekul, cth. H₂O, CO₂.']),

  q('b5_24', '5.1', 'advance', ['5.1 Lithium Ion', '5.1 Ion Litium'],
    ['**Diagram 1** shows the electron arrangement of a lithium atom. How does it become stable?', '**Rajah 1** menunjukkan susunan elektron atom litium. Bagaimanakah ia menjadi stabil?'],
    [
      ['It loses 1 electron to form Li⁺ with a duplet', 'Melepaskan 1 elektron membentuk Li⁺ dengan duplet'],
      ['It gains 7 electrons to form Li⁷⁻', 'Menerima 7 elektron membentuk Li⁷⁻'],
      ['It gains 1 electron to form Li⁻', 'Menerima 1 elektron membentuk Li⁻'],
      ['It loses 2 electrons to form Li²⁺', 'Melepaskan 2 elektron membentuk Li²⁺'],
    ],
    [
      ['Losing the single outer electron leaves which shell?', 'Melepaskan satu elektron luar meninggalkan petala yang mana?'],
      ['A first shell with 2 electrons is a **duplet**.', 'Petala pertama dengan 2 elektron ialah **duplet**.'],
    ],
    ['Lithium loses its **1 valence electron** to form **Li⁺**, arrangement **2**: a stable **duplet** like helium.', 'Litium melepaskan **1 elektron valens** membentuk **Li⁺**, susunan **2**: **duplet** yang stabil seperti helium.'],
    { figure: { kind: 'shells', items: [{ sym: 'Li', shells: [2, 1] }] } }),

  q('b5_25', '5.1', 'advance', ['5.1 Same Arrangement as Neon', '5.1 Susunan Sama seperti Neon'],
    ['Which particle has the **same electron arrangement** as a neon atom (2.8)?', 'Zarah manakah mempunyai **susunan elektron yang sama** dengan atom neon (2.8)?'],
    ['Na⁺', 'K⁺', 'Cl⁻', 'Ca²⁺'],
    [
      ['Na is 2.8.1. What happens when it loses 1 electron?', 'Na ialah 2.8.1. Apakah yang berlaku apabila ia kehilangan 1 elektron?'],
      ['K⁺, Cl⁻ and Ca²⁺ all have 18 electrons.', 'K⁺, Cl⁻ dan Ca²⁺ semuanya ada 18 elektron.'],
    ],
    ['Na (2.8.1) loses 1 electron → **Na⁺ = 2.8**, the same as neon. K⁺, Cl⁻ and Ca²⁺ are all **2.8.8**, like argon.', 'Na (2.8.1) kehilangan 1 elektron → **Na⁺ = 2.8**, sama seperti neon. K⁺, Cl⁻ dan Ca²⁺ semuanya **2.8.8**, seperti argon.']),

  q('b5_26', '5.1', 'refresh', ['5.1 Likely Ionic Pair', '5.1 Pasangan Ion'],
    ['Which pair of elements is **most likely** to form an **ionic** compound?', 'Pasangan unsur manakah **paling mungkin** membentuk sebatian **ion**?'],
    [
      ['Sodium and chlorine', 'Natrium dan klorin'],
      ['Carbon and oxygen', 'Karbon dan oksigen'],
      ['Hydrogen and chlorine', 'Hidrogen dan klorin'],
      ['Neon and argon', 'Neon dan argon'],
    ],
    [
      ['Ionic bonds form between a **metal** and a **non-metal**.', 'Ikatan ion terbentuk antara **logam** dan **bukan logam**.'],
      ['Which pair includes a metal?', 'Pasangan manakah mengandungi logam?'],
    ],
    ['**Sodium** (metal) gives an electron to **chlorine** (non-metal): ionic NaCl. C + O and H + Cl are non-metal pairs (covalent), and noble gases do not react.', '**Natrium** (logam) memberi elektron kepada **klorin** (bukan logam): NaCl ion. C + O dan H + Cl ialah pasangan bukan logam (kovalen), dan gas adi tidak bertindak balas.']),

  q('b5_27', '5.1', 'refresh', ['5.1 Likely Covalent Pair', '5.1 Pasangan Kovalen'],
    ['Which pair of elements forms a **covalent** compound?', 'Pasangan unsur manakah membentuk sebatian **kovalen**?'],
    [
      ['Carbon and hydrogen', 'Karbon dan hidrogen'],
      ['Magnesium and oxygen', 'Magnesium dan oksigen'],
      ['Potassium and bromine', 'Kalium dan bromin'],
      ['Calcium and chlorine', 'Kalsium dan klorin'],
    ],
    [
      ['Covalent bonds form between two **non-metals**.', 'Ikatan kovalen terbentuk antara dua **bukan logam**.'],
      ['Mg, K and Ca are metals.', 'Mg, K dan Ca ialah logam.'],
    ],
    ['Carbon and hydrogen are both **non-metals**, so they **share** electrons to form CH₄. The other pairs contain a metal, so they form ionic compounds.', 'Karbon dan hidrogen kedua-duanya **bukan logam**, jadi ia **berkongsi** elektron membentuk CH₄. Pasangan lain mengandungi logam, jadi membentuk sebatian ion.']),

  q('b5_28', '5.1', 'advance', ['5.1 Oxygen with a Metal', '5.1 Oksigen dengan Logam'],
    ['**Diagram 1** shows an oxygen atom. When oxygen reacts with magnesium, how does the oxygen atom achieve an octet?', '**Rajah 1** menunjukkan atom oksigen. Apabila oksigen bertindak balas dengan magnesium, bagaimanakah atom oksigen mencapai oktet?'],
    [
      ['It receives 2 electrons from magnesium', 'Menerima 2 elektron daripada magnesium'],
      ['It shares 2 electrons with magnesium', 'Berkongsi 2 elektron dengan magnesium'],
      ['It releases 6 electrons to magnesium', 'Melepaskan 6 elektron kepada magnesium'],
      ['It receives 6 electrons from magnesium', 'Menerima 6 elektron daripada magnesium'],
    ],
    [
      ['6 + ? = 8', '6 + ? = 8'],
      ['Magnesium is a metal, so the bond is **ionic**, not shared.', 'Magnesium ialah logam, jadi ikatannya **ion**, bukan perkongsian.'],
    ],
    ['Oxygen needs **2 more** electrons. Magnesium (2.8.2) gives its 2 valence electrons, forming **Mg²⁺** and **O²⁻ (2.8)**. Metals transfer electrons; they do not share.', 'Oksigen perlu **2 lagi** elektron. Magnesium (2.8.2) memberi 2 elektron valensnya, membentuk **Mg²⁺** dan **O²⁻ (2.8)**. Logam memindahkan elektron; ia tidak berkongsi.'],
    { figure: { kind: 'shells', items: [{ sym: 'O', shells: [2, 6] }] } }),

  q('b5_29', '5.1', 'advance', ['5.1 Hydrogen Duplet', '5.1 Duplet Hidrogen'],
    ['In a molecule of **H₂**, how does each hydrogen atom become stable?', 'Dalam molekul **H₂**, bagaimanakah setiap atom hidrogen menjadi stabil?'],
    [
      ['Each shares 1 electron, so both have a duplet', 'Setiap atom berkongsi 1 elektron, jadi kedua-duanya mencapai duplet'],
      ['One atom gives its electron to the other', 'Satu atom memberi elektronnya kepada atom lain'],
      ['Each atom gains 7 electrons to form an octet', 'Setiap atom menerima 7 elektron membentuk oktet'],
      ['Each atom loses its electron', 'Setiap atom kehilangan elektronnya'],
    ],
    [
      ['Hydrogen only needs **2** electrons to be stable.', 'Hidrogen hanya perlu **2** elektron untuk stabil.'],
      ['Two identical atoms cannot both give electrons away.', 'Dua atom yang sama tidak boleh kedua-duanya memberi elektron.'],
    ],
    ['Each H atom contributes **1 electron** to a shared pair. Both atoms then "own" 2 electrons: a stable **duplet**. This is a **single covalent bond**, H–H.', 'Setiap atom H menyumbang **1 elektron** kepada sepasang elektron dikongsi. Kedua-dua atom kemudian "memiliki" 2 elektron: **duplet** yang stabil. Ini ialah **ikatan kovalen tunggal**, H–H.']),

  /* ======================= 5.2 Ionic bond ======================= */
  q('b5_30', '5.2', 'refresh', ['5.2 Meaning of Ionic Bond', '5.2 Maksud Ikatan Ion'],
    ['An **ionic bond** is…', '**Ikatan ion** ialah…'],
    [
      ['the electrostatic force between oppositely charged ions', 'daya elektrostatik antara ion yang berlawanan cas'],
      ['a pair of electrons shared between two atoms', 'sepasang elektron yang dikongsi antara dua atom'],
      ['the attraction between ions and a sea of electrons', 'tarikan antara ion dan lautan elektron'],
      ['the force between two neutral molecules', 'daya antara dua molekul neutral'],
    ],
    [
      ['Positive and negative ions are formed first.', 'Ion positif dan negatif terbentuk dahulu.'],
      ['Opposite charges **attract**.', 'Cas berlawanan saling **menarik**.'],
    ],
    ['An ionic bond is the strong **electrostatic force of attraction** between **positive ions and negative ions**. Shared electrons describe a covalent bond; a sea of electrons describes a metallic bond.', 'Ikatan ion ialah **daya tarikan elektrostatik** yang kuat antara **ion positif dan ion negatif**. Elektron dikongsi ialah ikatan kovalen; lautan elektron ialah ikatan logam.']),

  q('b5_31', '5.2', 'refresh', ['5.2 Magnesium Ion', '5.2 Ion Magnesium'],
    ['**Diagram 1** shows a magnesium atom. What is the electron arrangement of the **magnesium ion, Mg²⁺**?', '**Rajah 1** menunjukkan atom magnesium. Apakah susunan elektron **ion magnesium, Mg²⁺**?'],
    ['2.8', '2.8.2', '2.8.4', '2.8.8'],
    [
      ['Mg atom = 2.8.2.', 'Atom Mg = 2.8.2.'],
      ['2+ means it **lost** 2 electrons.', '2+ bermaksud ia **kehilangan** 2 elektron.'],
    ],
    ['Mg atom is 2.8.2. It loses its **2 valence electrons** → **Mg²⁺ = 2.8**, a stable octet.', 'Atom Mg ialah 2.8.2. Ia kehilangan **2 elektron valens** → **Mg²⁺ = 2.8**, oktet yang stabil.'],
    { figure: { kind: 'shells', items: [{ sym: 'Mg', shells: [2, 8, 2] }] } }),

  q('b5_32', '5.2', 'refresh', ['5.2 Chloride Ion', '5.2 Ion Klorida'],
    ['**Diagram 1** shows a chlorine atom. What is the electron arrangement of the **chloride ion, Cl⁻**?', '**Rajah 1** menunjukkan atom klorin. Apakah susunan elektron **ion klorida, Cl⁻**?'],
    ['2.8.8', '2.8.7', '2.8.6', '2.8'],
    [
      ['Cl atom = 2.8.7.', 'Atom Cl = 2.8.7.'],
      ['1− means it **gained** 1 electron.', '1− bermaksud ia **menerima** 1 elektron.'],
    ],
    ['Cl atom (2.8.7) gains **1 electron** → **Cl⁻ = 2.8.8**, the same as argon.', 'Atom Cl (2.8.7) menerima **1 elektron** → **Cl⁻ = 2.8.8**, sama seperti argon.'],
    { figure: { kind: 'shells', items: [{ sym: 'Cl', shells: [2, 8, 7] }] } }),

  q('b5_33', '5.2', 'advance', ['5.2 Aluminium Oxide', '5.2 Aluminium Oksida'],
    ['Aluminium (proton number 13) reacts with oxygen (proton number 8). What is the formula of the compound?', 'Aluminium (nombor proton 13) bertindak balas dengan oksigen (nombor proton 8). Apakah formula sebatian itu?'],
    ['Al₂O₃', 'AlO', 'Al₃O₂', 'AlO₂'],
    [
      ['Al is 2.8.3 → **Al³⁺**. O is 2.6 → **O²⁻**.', 'Al ialah 2.8.3 → **Al³⁺**. O ialah 2.6 → **O²⁻**.'],
      ['Find the smallest numbers that make total charge zero.', 'Cari nombor terkecil yang menjadikan jumlah cas sifar.'],
    ],
    ['Al³⁺ and O²⁻: 2 × (+3) = +6 and 3 × (−2) = −6. So **2 Al³⁺ + 3 O²⁻ → Al₂O₃**.', 'Al³⁺ dan O²⁻: 2 × (+3) = +6 dan 3 × (−2) = −6. Jadi **2 Al³⁺ + 3 O²⁻ → Al₂O₃**.']),

  q('b5_34', '5.2', 'advance', ['5.2 Potassium Sulphide', '5.2 Kalium Sulfida'],
    ['Potassium (proton number 19) reacts with sulphur (proton number 16). What is the formula of the compound?', 'Kalium (nombor proton 19) bertindak balas dengan sulfur (nombor proton 16). Apakah formula sebatian itu?'],
    ['K₂S', 'KS', 'KS₂', 'K₂S₃'],
    [
      ['K is 2.8.8.1 → **K⁺**. S is 2.8.6 → **S²⁻**.', 'K ialah 2.8.8.1 → **K⁺**. S ialah 2.8.6 → **S²⁻**.'],
      ['How many K⁺ cancel one S²⁻?', 'Berapa K⁺ untuk meneutralkan satu S²⁻?'],
    ],
    ['S needs 2 electrons, but each K gives only 1. So **2 K atoms** give 1 electron each: **K₂S**.', 'S perlu 2 elektron, tetapi setiap K hanya memberi 1. Jadi **2 atom K** memberi 1 elektron setiap satu: **K₂S**.']),

  q('b5_35', '5.2', 'refresh', ['5.2 Electrons in MgO', '5.2 Elektron dalam MgO'],
    ['When magnesium oxide, **MgO**, is formed, how are electrons transferred?', 'Apabila magnesium oksida, **MgO**, terbentuk, bagaimanakah elektron dipindahkan?'],
    [
      ['2 electrons move from Mg to O', '2 elektron berpindah daripada Mg kepada O'],
      ['2 electrons move from O to Mg', '2 elektron berpindah daripada O kepada Mg'],
      ['1 electron moves from Mg to O', '1 elektron berpindah daripada Mg kepada O'],
      ['Mg and O share 2 pairs of electrons', 'Mg dan O berkongsi 2 pasang elektron'],
    ],
    [
      ['Which one is the **metal**? It gives electrons.', 'Yang mana satu **logam**? Ia memberi elektron.'],
      ['Mg is 2.8.2 and O is 2.6.', 'Mg ialah 2.8.2 dan O ialah 2.6.'],
    ],
    ['Magnesium (metal) gives its **2 valence electrons** to oxygen: Mg → Mg²⁺ and O → O²⁻. Electrons always go **from the metal to the non-metal**.', 'Magnesium (logam) memberi **2 elektron valensnya** kepada oksigen: Mg → Mg²⁺ dan O → O²⁻. Elektron sentiasa bergerak **daripada logam kepada bukan logam**.']),

  q('b5_36', '5.2', 'refresh', ['5.2 Sodium in NaCl', '5.2 Natrium dalam NaCl'],
    ['When sodium reacts with chlorine, what does the **sodium atom** become?', 'Apabila natrium bertindak balas dengan klorin, apakah yang terjadi kepada **atom natrium**?'],
    [
      ['Na⁺, by losing 1 electron', 'Na⁺, dengan kehilangan 1 elektron'],
      ['Na⁻, by gaining 1 electron', 'Na⁻, dengan menerima 1 elektron'],
      ['Na⁺, by gaining 1 proton', 'Na⁺, dengan menerima 1 proton'],
      ['Na²⁺, by losing 2 electrons', 'Na²⁺, dengan kehilangan 2 elektron'],
    ],
    [
      ['Na is 2.8.1.', 'Na ialah 2.8.1.'],
      ['Losing a negative electron leaves a **positive** charge.', 'Kehilangan elektron negatif meninggalkan cas **positif**.'],
    ],
    ['Na (2.8.1) loses **1 electron** → **Na⁺ (2.8)**. The proton count stays 11, but there are now only 10 electrons, so the charge is +1.', 'Na (2.8.1) kehilangan **1 elektron** → **Na⁺ (2.8)**. Bilangan proton kekal 11, tetapi kini hanya 10 elektron, jadi casnya +1.']),

  q('b5_37', '5.2', 'advance', ['5.2 Calcium Fluoride', '5.2 Kalsium Fluorida'],
    ['Calcium (proton number 20) reacts with fluorine (proton number 9). What is the formula of the compound?', 'Kalsium (nombor proton 20) bertindak balas dengan fluorin (nombor proton 9). Apakah formula sebatian itu?'],
    ['CaF₂', 'CaF', 'Ca₂F', 'CaF₃'],
    [
      ['Ca is 2.8.8.2 → **Ca²⁺**. F is 2.7 → **F⁻**.', 'Ca ialah 2.8.8.2 → **Ca²⁺**. F ialah 2.7 → **F⁻**.'],
      ['Each F takes only 1 electron.', 'Setiap F hanya mengambil 1 elektron.'],
    ],
    ['Ca gives away 2 electrons, but each F accepts only 1, so **two F atoms** are needed: **CaF₂**.', 'Ca memberi 2 elektron, tetapi setiap F hanya menerima 1, jadi **dua atom F** diperlukan: **CaF₂**.']),

  q('b5_38', '5.2', 'refresh', ['5.2 Ion with 3+ Charge', '5.2 Ion Bercas 3+'],
    ['**Diagram 1** shows the electron arrangement of atom X. Which ion does X form?', '**Rajah 1** menunjukkan susunan elektron atom X. Ion apakah yang dibentuk oleh X?'],
    ['X³⁺', 'X³⁻', 'X⁵⁻', 'X⁺'],
    [
      ['Is it easier to lose 3 or gain 5?', 'Lebih mudah melepas 3 atau menerima 5?'],
      ['Losing electrons gives a positive charge.', 'Kehilangan elektron memberi cas positif.'],
    ],
    ['With 3 valence electrons (aluminium), the atom **loses 3 electrons** → **X³⁺ (2.8)**. Gaining 5 would take far too much energy.', 'Dengan 3 elektron valens (aluminium), atom **melepaskan 3 elektron** → **X³⁺ (2.8)**. Menerima 5 memerlukan tenaga yang terlalu tinggi.'],
    { figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 8, 3] }] } }),

  q('b5_39', '5.2', 'advance', ['5.2 Group 2 and Group 16', '5.2 Kumpulan 2 dan Kumpulan 16'],
    ['Element X is in **Group 2** and element Y is in **Group 16**. What is the formula of the compound formed?', 'Unsur X dalam **Kumpulan 2** dan unsur Y dalam **Kumpulan 16**. Apakah formula sebatian yang terbentuk?'],
    ['XY', 'X₂Y', 'XY₂', 'X₂Y₃'],
    [
      ['Group 2 → 2 valence electrons → X²⁺.', 'Kumpulan 2 → 2 elektron valens → X²⁺.'],
      ['Group 16 → 6 valence electrons → Y²⁻.', 'Kumpulan 16 → 6 elektron valens → Y²⁻.'],
    ],
    ['X²⁺ and Y²⁻ have **equal and opposite** charges, so one of each is enough: **XY** (like MgO or CaS).', 'X²⁺ dan Y²⁻ mempunyai cas yang **sama besar dan berlawanan**, jadi satu setiap satu sudah cukup: **XY** (seperti MgO atau CaS).']),

  q('b5_40', '5.2', 'refresh', ['5.2 Which Compound Is Ionic?', '5.2 Sebatian Ion yang Mana?'],
    ['Which compound is an **ionic** compound?', 'Sebatian manakah ialah sebatian **ion**?'],
    ['NaCl', 'HCl', 'CH₄', 'CO₂'],
    [
      ['Look for a **metal** in the formula.', 'Cari **logam** dalam formula.'],
      ['H, C, O and Cl are all non-metals.', 'H, C, O dan Cl semuanya bukan logam.'],
    ],
    ['**NaCl** contains a metal (Na) and a non-metal (Cl), so it is ionic. HCl, CH₄ and CO₂ are made only of non-metals, so they are covalent.', '**NaCl** mengandungi logam (Na) dan bukan logam (Cl), jadi ia sebatian ion. HCl, CH₄ dan CO₂ hanya mengandungi bukan logam, jadi ia kovalen.']),

  q('b5_41', '5.2', 'advance', ['5.2 Electrons in an Ion', '5.2 Elektron dalam Ion'],
    ['Oxygen has proton number **8**. How many **electrons** are in an **oxide ion, O²⁻**?', 'Oksigen mempunyai nombor proton **8**. Berapakah bilangan **elektron** dalam **ion oksida, O²⁻**?'],
    ['10', '8', '6', '16'],
    [
      ['A neutral O atom has 8 electrons.', 'Atom O neutral ada 8 elektron.'],
      ['2− means **2 extra** electrons.', '2− bermaksud **2 elektron tambahan**.'],
    ],
    ['8 electrons + 2 gained = **10 electrons** (2.8). The 8 protons do not change, so the charge is 8 − 10 = **−2**.', '8 elektron + 2 diterima = **10 elektron** (2.8). 8 proton tidak berubah, jadi casnya 8 − 10 = **−2**.']),

  q('b5_42', '5.2', 'advance', ['5.2 Lithium Oxide', '5.2 Litium Oksida'],
    ['What is the formula of **lithium oxide**? (Li: 2.1, O: 2.6)', 'Apakah formula **litium oksida**? (Li: 2.1, O: 2.6)'],
    ['Li₂O', 'LiO', 'LiO₂', 'Li₂O₃'],
    [
      ['Li forms Li⁺; O forms O²⁻.', 'Li membentuk Li⁺; O membentuk O²⁻.'],
      ['Oxygen needs 2 electrons; each Li gives 1.', 'Oksigen perlu 2 elektron; setiap Li memberi 1.'],
    ],
    ['Two Li atoms each give **1 electron** to one O atom: 2 Li⁺ + O²⁻ → **Li₂O**.', 'Dua atom Li masing-masing memberi **1 elektron** kepada satu atom O: 2 Li⁺ + O²⁻ → **Li₂O**.']),

  q('b5_43', '5.2', 'refresh', ['5.2 Group 1 and Group 17', '5.2 Kumpulan 1 dan Kumpulan 17'],
    ['Element X is in **Group 1** and element Y is in **Group 17**. Which statement about their compound is correct?', 'Unsur X dalam **Kumpulan 1** dan unsur Y dalam **Kumpulan 17**. Pernyataan manakah tentang sebatiannya betul?'],
    [
      ['It is ionic with the formula XY', 'Ia sebatian ion dengan formula XY'],
      ['It is covalent with the formula XY', 'Ia sebatian kovalen dengan formula XY'],
      ['It is ionic with the formula XY₇', 'Ia sebatian ion dengan formula XY₇'],
      ['It is covalent with the formula X₂Y', 'Ia sebatian kovalen dengan formula X₂Y'],
    ],
    [
      ['Group 1 = alkali **metals**; Group 17 = halogens (**non-metals**).', 'Kumpulan 1 = **logam** alkali; Kumpulan 17 = halogen (**bukan logam**).'],
      ['X⁺ and Y⁻: how many of each?', 'X⁺ dan Y⁻: berapa setiap satu?'],
    ],
    ['A Group 1 metal gives 1 electron to a Group 17 non-metal: X⁺ and Y⁻ in a **1 : 1** ratio. So the compound is **ionic, XY** (like NaCl, KBr).', 'Logam Kumpulan 1 memberi 1 elektron kepada bukan logam Kumpulan 17: X⁺ dan Y⁻ dalam nisbah **1 : 1**. Jadi sebatian itu **ion, XY** (seperti NaCl, KBr).']),

  q('b5_44', '5.2', 'refresh', ['5.2 Why Metals and Non-metals Form Ions', '5.2 Mengapa Logam dan Bukan Logam Membentuk Ion'],
    ['Why do metals and non-metals form **ionic** bonds rather than sharing electrons?', 'Mengapakah logam dan bukan logam membentuk ikatan **ion** dan bukan berkongsi elektron?'],
    [
      ['Metal atoms lose electrons easily and non-metal atoms gain electrons easily', 'Atom logam mudah melepaskan elektron dan atom bukan logam mudah menerima elektron'],
      ['Metal atoms gain electrons easily', 'Atom logam mudah menerima elektron'],
      ['Non-metal atoms have no valence electrons', 'Atom bukan logam tiada elektron valens'],
      ['Metals and non-metals have the same number of valence electrons', 'Logam dan bukan logam mempunyai bilangan elektron valens yang sama'],
    ],
    [
      ['Metals have 1–3 valence electrons; non-metals have 5–7.', 'Logam ada 1–3 elektron valens; bukan logam ada 5–7.'],
      ['One side wants to **give**, the other wants to **take**.', 'Satu pihak mahu **memberi**, satu lagi mahu **menerima**.'],
    ],
    ['Metal atoms **easily release** their few valence electrons and non-metal atoms **easily accept** electrons. So electrons are **transferred**, forming oppositely charged ions.', 'Atom logam **mudah melepaskan** elektron valens yang sedikit dan atom bukan logam **mudah menerima** elektron. Jadi elektron **dipindahkan**, membentuk ion yang berlawanan cas.']),

  /* ======================= 5.3 Covalent bond ======================= */
  q('b5_45', '5.3', 'refresh', ['5.3 Meaning of Covalent Bond', '5.3 Maksud Ikatan Kovalen'],
    ['A **covalent bond** is formed when…', '**Ikatan kovalen** terbentuk apabila…'],
    [
      ['non-metal atoms share pairs of electrons', 'atom bukan logam berkongsi pasangan elektron'],
      ['a metal gives electrons to a non-metal', 'logam memberi elektron kepada bukan logam'],
      ['positive ions are surrounded by a sea of electrons', 'ion positif dikelilingi lautan elektron'],
      ['two ions of opposite charge attract', 'dua ion berlawanan cas saling menarik'],
    ],
    [
      ['**Co-** means together: the electrons are used together.', '**Ko-** bermaksud bersama: elektron digunakan bersama.'],
      ['It happens between **non-metal** atoms.', 'Ia berlaku antara atom **bukan logam**.'],
    ],
    ['In a covalent bond, **non-metal atoms share pairs of electrons** so that each atom reaches a duplet or octet.', 'Dalam ikatan kovalen, **atom bukan logam berkongsi pasangan elektron** supaya setiap atom mencapai duplet atau oktet.']),

  q('b5_46', '5.3', 'refresh', ['5.3 Single Bond', '5.3 Ikatan Tunggal'],
    ['A **single** covalent bond is made of…', 'Ikatan kovalen **tunggal** terdiri daripada…'],
    [
      ['one shared pair of electrons', 'satu pasangan elektron dikongsi'],
      ['one shared electron', 'satu elektron dikongsi'],
      ['two shared pairs of electrons', 'dua pasangan elektron dikongsi'],
      ['one transferred electron', 'satu elektron dipindahkan'],
    ],
    [
      ['A bond is always made of a **pair**.', 'Ikatan sentiasa terdiri daripada **pasangan**.'],
      ['Single = 1 pair = 2 electrons.', 'Tunggal = 1 pasang = 2 elektron.'],
    ],
    ['A single bond is **one shared pair** (2 electrons), drawn as one line, e.g. H–H, H–Cl.', 'Ikatan tunggal ialah **satu pasangan dikongsi** (2 elektron), dilukis sebagai satu garis, cth. H–H, H–Cl.']),

  q('b5_47', '5.3', 'refresh', ['5.3 Oxygen Molecule', '5.3 Molekul Oksigen'],
    ['Which type of bond is found in an **oxygen molecule, O₂**? (O: 2.6)', 'Apakah jenis ikatan dalam **molekul oksigen, O₂**? (O: 2.6)'],
    [
      ['A double covalent bond', 'Ikatan kovalen ganda dua'],
      ['A single covalent bond', 'Ikatan kovalen tunggal'],
      ['A triple covalent bond', 'Ikatan kovalen ganda tiga'],
      ['An ionic bond', 'Ikatan ion'],
    ],
    [
      ['Each O atom needs 2 more electrons.', 'Setiap atom O perlu 2 lagi elektron.'],
      ['How many pairs give each atom 2 more?', 'Berapa pasang memberi setiap atom 2 lagi?'],
    ],
    ['Each oxygen atom needs 2 electrons, so the atoms share **2 pairs**: a **double bond**, O=O.', 'Setiap atom oksigen perlu 2 elektron, jadi atom berkongsi **2 pasang**: **ikatan ganda dua**, O=O.']),

  q('b5_48', '5.3', 'refresh', ['5.3 Nitrogen Molecule', '5.3 Molekul Nitrogen'],
    ['**Diagram 1** shows a nitrogen atom. How many **pairs of electrons** are shared in a **nitrogen molecule, N₂**?', '**Rajah 1** menunjukkan atom nitrogen. Berapakah **pasangan elektron** yang dikongsi dalam **molekul nitrogen, N₂**?'],
    ['3', '1', '2', '5'],
    [
      ['N is 2.5. How many more does it need?', 'N ialah 2.5. Berapa lagi yang diperlukan?'],
      ['N₂ has a triple bond.', 'N₂ mempunyai ikatan ganda tiga.'],
    ],
    ['Each N atom needs 3 electrons, so they share **3 pairs** (6 electrons): N≡N, a **triple bond**.', 'Setiap atom N perlu 3 elektron, jadi berkongsi **3 pasang** (6 elektron): N≡N, **ikatan ganda tiga**.'],
    { figure: { kind: 'shells', items: [{ sym: 'N', shells: [2, 5] }] } }),

  q('b5_49', '5.3', 'refresh', ['5.3 Bonds in Methane', '5.3 Ikatan dalam Metana'],
    ['How many **shared pairs of electrons** are in one **methane molecule, CH₄**?', 'Berapakah **pasangan elektron dikongsi** dalam satu **molekul metana, CH₄**?'],
    ['4', '1', '2', '8'],
    [
      ['Carbon (2.4) needs 4 more electrons.', 'Karbon (2.4) perlu 4 lagi elektron.'],
      ['Each H shares one pair with C.', 'Setiap H berkongsi satu pasang dengan C.'],
    ],
    ['Carbon forms **4 single bonds**, one with each H atom: **4 shared pairs** (8 electrons). Carbon gets an octet; each H gets a duplet.', 'Karbon membentuk **4 ikatan tunggal**, satu dengan setiap atom H: **4 pasangan dikongsi** (8 elektron). Karbon mencapai oktet; setiap H mencapai duplet.']),

  q('b5_50', '5.3', 'advance', ['5.3 Lone Pair in Ammonia', '5.3 Pasangan Bebas dalam Ammonia'],
    ['How many **lone pairs** of electrons are on the nitrogen atom in **ammonia, NH₃**?', 'Berapakah **pasangan elektron bebas** pada atom nitrogen dalam **ammonia, NH₃**?'],
    ['1', '0', '2', '3'],
    [
      ['N has 5 valence electrons. 3 are used in bonds with H.', 'N ada 5 elektron valens. 3 digunakan dalam ikatan dengan H.'],
      ['The 2 that are left form a pair.', '2 yang tinggal membentuk satu pasang.'],
    ],
    ['Nitrogen uses **3 electrons** to bond with 3 H atoms. The remaining **2 electrons** form **1 lone pair**. This lone pair lets NH₃ form a dative bond with H⁺.', 'Nitrogen menggunakan **3 elektron** untuk berikat dengan 3 atom H. **2 elektron** yang tinggal membentuk **1 pasangan bebas**. Pasangan ini membolehkan NH₃ membentuk ikatan datif dengan H⁺.']),

  q('b5_51', '5.3', 'advance', ['5.3 Carbon and Chlorine', '5.3 Karbon dan Klorin'],
    ['Carbon (proton number 6) reacts with chlorine (proton number 17). What is the formula of the covalent compound?', 'Karbon (nombor proton 6) bertindak balas dengan klorin (nombor proton 17). Apakah formula sebatian kovalen itu?'],
    ['CCl₄', 'CCl', 'CCl₂', 'C₄Cl'],
    [
      ['C (2.4) needs 4 electrons; Cl (2.8.7) needs 1.', 'C (2.4) perlu 4 elektron; Cl (2.8.7) perlu 1.'],
      ['How many Cl atoms does one C need to share with?', 'Berapa atom Cl yang diperlukan untuk berkongsi dengan satu C?'],
    ],
    ['Carbon shares one pair with each of **4 chlorine atoms**: **CCl₄** (tetrachloromethane). Every atom then has an octet.', 'Karbon berkongsi satu pasang dengan setiap **4 atom klorin**: **CCl₄** (tetraklorometana). Setiap atom kemudian mencapai oktet.']),

  q('b5_52', '5.3', 'advance', ['5.3 Electrons Shared in Water', '5.3 Elektron Dikongsi dalam Air'],
    ['How many **electrons** are shared altogether in one **water molecule, H₂O**?', 'Berapakah jumlah **elektron** yang dikongsi dalam satu **molekul air, H₂O**?'],
    ['4', '2', '6', '8'],
    [
      ['H₂O has 2 single bonds.', 'H₂O mempunyai 2 ikatan tunggal.'],
      ['Each single bond = 1 pair = 2 electrons.', 'Setiap ikatan tunggal = 1 pasang = 2 elektron.'],
    ],
    ['Water has **2 O–H single bonds** = 2 pairs = **4 shared electrons**. The other 4 electrons on oxygen are its 2 lone pairs, which are not shared.', 'Air mempunyai **2 ikatan tunggal O–H** = 2 pasang = **4 elektron dikongsi**. 4 elektron lain pada oksigen ialah 2 pasangan bebas yang tidak dikongsi.']),

  q('b5_53', '5.3', 'refresh', ['5.3 Lone Pairs in Water', '5.3 Pasangan Bebas dalam Air'],
    ['How many **lone pairs** are on the oxygen atom in **H₂O**?', 'Berapakah **pasangan elektron bebas** pada atom oksigen dalam **H₂O**?'],
    ['2', '1', '0', '4'],
    [
      ['O has 6 valence electrons; 2 are used in bonds.', 'O ada 6 elektron valens; 2 digunakan dalam ikatan.'],
      ['4 left over = how many pairs?', '4 yang tinggal = berapa pasang?'],
    ],
    ['Oxygen uses 2 of its 6 valence electrons to bond with 2 H atoms. The other **4 electrons** form **2 lone pairs**.', 'Oksigen menggunakan 2 daripada 6 elektron valens untuk berikat dengan 2 atom H. **4 elektron** yang lain membentuk **2 pasangan bebas**.']),

  q('b5_54', '5.3', 'refresh', ['5.3 Formula of Ammonia', '5.3 Formula Ammonia'],
    ['Nitrogen (2.5) forms a covalent compound with hydrogen. What is its formula?', 'Nitrogen (2.5) membentuk sebatian kovalen dengan hidrogen. Apakah formulanya?'],
    ['NH₃', 'NH', 'NH₂', 'NH₅'],
    [
      ['N needs 3 more electrons.', 'N perlu 3 lagi elektron.'],
      ['Each H shares 1 electron.', 'Setiap H berkongsi 1 elektron.'],
    ],
    ['Nitrogen shares one pair with each of **3 hydrogen atoms**: **NH₃** (ammonia). N gets an octet, each H gets a duplet.', 'Nitrogen berkongsi satu pasang dengan setiap **3 atom hidrogen**: **NH₃** (ammonia). N mencapai oktet, setiap H mencapai duplet.']),

  q('b5_55', '5.3', 'refresh', ['5.3 Molecule with a Triple Bond', '5.3 Molekul dengan Ikatan Ganda Tiga'],
    ['Which molecule contains a **triple** covalent bond?', 'Molekul manakah mengandungi ikatan kovalen **ganda tiga**?'],
    ['N₂', 'O₂', 'Cl₂', 'H₂'],
    [
      ['A triple bond means each atom needs **3** more electrons.', 'Ikatan ganda tiga bermaksud setiap atom perlu **3** lagi elektron.'],
      ['Which element is in Group 15?', 'Unsur manakah dalam Kumpulan 15?'],
    ],
    ['Nitrogen (2.5) needs 3 electrons, so N₂ has **N≡N**. O₂ has a double bond; Cl₂ and H₂ have single bonds.', 'Nitrogen (2.5) perlu 3 elektron, jadi N₂ mempunyai **N≡N**. O₂ mempunyai ikatan ganda dua; Cl₂ dan H₂ mempunyai ikatan tunggal.']),

  q('b5_56', '5.3', 'refresh', ['5.3 Molecule with a Double Bond', '5.3 Molekul dengan Ikatan Ganda Dua'],
    ['Which molecule contains **double** covalent bonds?', 'Molekul manakah mengandungi ikatan kovalen **ganda dua**?'],
    ['CO₂', 'H₂O', 'NH₃', 'CH₄'],
    [
      ['Hydrogen can only form **single** bonds.', 'Hidrogen hanya boleh membentuk ikatan **tunggal**.'],
      ['Which molecule has no hydrogen?', 'Molekul manakah tiada hidrogen?'],
    ],
    ['**CO₂** is O=C=O: two **double bonds**. H₂O, NH₃ and CH₄ only have single bonds, because each H can share just one pair.', '**CO₂** ialah O=C=O: dua **ikatan ganda dua**. H₂O, NH₃ dan CH₄ hanya mempunyai ikatan tunggal kerana setiap H hanya boleh berkongsi satu pasang.']),

  q('b5_57', '5.3', 'advance', ['5.3 Hydrogen Chloride', '5.3 Hidrogen Klorida'],
    ['In a molecule of **HCl**, which statement is correct?', 'Dalam molekul **HCl**, pernyataan manakah yang betul?'],
    [
      ['H achieves a duplet and Cl achieves an octet', 'H mencapai duplet dan Cl mencapai oktet'],
      ['Both atoms achieve an octet', 'Kedua-dua atom mencapai oktet'],
      ['H gives its electron to Cl to form ions', 'H memberi elektronnya kepada Cl membentuk ion'],
      ['They share 2 pairs of electrons', 'Ia berkongsi 2 pasang elektron'],
    ],
    [
      ['Hydrogen only has **one** shell.', 'Hidrogen hanya ada **satu** petala.'],
      ['HCl is a covalent molecule with one single bond.', 'HCl ialah molekul kovalen dengan satu ikatan tunggal.'],
    ],
    ['H and Cl share **one pair**. Hydrogen now has 2 electrons (**duplet**) and chlorine has 8 (**octet**). Pure HCl is covalent; it only forms ions when dissolved in water.', 'H dan Cl berkongsi **satu pasang**. Hidrogen kini ada 2 elektron (**duplet**) dan klorin ada 8 (**oktet**). HCl tulen ialah kovalen; ia hanya membentuk ion apabila dilarutkan dalam air.']),

  q('b5_58', '5.3', 'advance', ['5.3 Formula from Electron Arrangement', '5.3 Formula daripada Susunan Elektron'],
    ['**Diagram 1** shows the electron arrangements of atoms X and Y. Which describes the compound formed?', '**Rajah 1** menunjukkan susunan elektron atom X dan Y. Manakah yang menerangkan sebatian yang terbentuk?'],
    [
      ['Covalent, XY₄', 'Kovalen, XY₄'],
      ['Ionic, XY₄', 'Ion, XY₄'],
      ['Covalent, X₄Y', 'Kovalen, X₄Y'],
      ['Ionic, XY', 'Ion, XY'],
    ],
    [
      ['2.4 is carbon and 2.8.7 is chlorine: both non-metals.', '2.4 ialah karbon dan 2.8.7 ialah klorin: kedua-duanya bukan logam.'],
      ['X needs 4 electrons; each Y gives 1 in sharing.', 'X perlu 4 elektron; setiap Y menyumbang 1 dalam perkongsian.'],
    ],
    ['X (carbon) and Y (chlorine) are non-metals, so they **share** electrons. X needs 4 more, Y needs 1, so one X bonds to 4 Y: **covalent XY₄**.', 'X (karbon) dan Y (klorin) bukan logam, jadi ia **berkongsi** elektron. X perlu 4 lagi, Y perlu 1, jadi satu X berikat dengan 4 Y: **kovalen XY₄**.'],
    { figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 4], label: L('Atom X', 'Atom X') }, { sym: 'Y', shells: [2, 8, 7], label: L('Atom Y', 'Atom Y') }] } }),

  q('b5_59', '5.3', 'refresh', ['5.3 Lone Pairs in Chlorine', '5.3 Pasangan Bebas dalam Klorin'],
    ['In a **Cl₂** molecule, how many **lone pairs** does **each** chlorine atom have?', 'Dalam molekul **Cl₂**, berapakah **pasangan elektron bebas** pada **setiap** atom klorin?'],
    ['3', '1', '2', '4'],
    [
      ['Cl has 7 valence electrons. 1 is used in the bond.', 'Cl ada 7 elektron valens. 1 digunakan dalam ikatan.'],
      ['6 left = how many pairs?', '6 yang tinggal = berapa pasang?'],
    ],
    ['Each Cl uses 1 electron in the single bond. The other **6 electrons** form **3 lone pairs**.', 'Setiap Cl menggunakan 1 elektron dalam ikatan tunggal. **6 elektron** yang lain membentuk **3 pasangan bebas**.']),

  /* ======================= 5.4 Hydrogen bond ======================= */
  q('b5_60', '5.4', 'refresh', ['5.4 Meaning of Hydrogen Bond', '5.4 Maksud Ikatan Hidrogen'],
    ['A **hydrogen bond** is the attraction between…', '**Ikatan hidrogen** ialah tarikan antara…'],
    [
      ['an H atom bonded to F, O or N and an F, O or N atom of another molecule', 'atom H yang terikat pada F, O atau N dengan atom F, O atau N molekul lain'],
      ['two hydrogen atoms in the same molecule', 'dua atom hidrogen dalam molekul yang sama'],
      ['an H⁺ ion and an electron', 'ion H⁺ dan elektron'],
      ['any two molecules that contain hydrogen', 'mana-mana dua molekul yang mengandungi hidrogen'],
    ],
    [
      ['It is a force **between** molecules, not inside one.', 'Ia daya **antara** molekul, bukan di dalam satu molekul.'],
      ['The H must be attached to a very small, electronegative atom.', 'H mesti terikat pada atom yang sangat kecil dan elektronegatif.'],
    ],
    ['A hydrogen bond forms when an **H atom bonded to F, O or N** is attracted to a **lone pair on an F, O or N atom of another molecule**.', 'Ikatan hidrogen terbentuk apabila **atom H yang terikat pada F, O atau N** tertarik kepada **pasangan elektron bebas pada atom F, O atau N molekul lain**.']),

  q('b5_61', '5.4', 'refresh', ['5.4 Atoms That Allow Hydrogen Bonds', '5.4 Atom yang Membolehkan Ikatan Hidrogen'],
    ['For a hydrogen bond to form, the H atom must be covalently bonded to…', 'Untuk ikatan hidrogen terbentuk, atom H mesti berikat kovalen dengan…'],
    [
      ['fluorine, oxygen or nitrogen', 'fluorin, oksigen atau nitrogen'],
      ['carbon, silicon or sulphur', 'karbon, silikon atau sulfur'],
      ['any metal', 'sebarang logam'],
      ['chlorine, bromine or iodine', 'klorin, bromin atau iodin'],
    ],
    [
      ['Remember **F-O-N**.', 'Ingat **F-O-N**.'],
      ['These three are the most electronegative small atoms.', 'Tiga ini ialah atom kecil yang paling elektronegatif.'],
    ],
    ['Only **F, O and N** are small and electronegative enough to pull electrons away from H, leaving it partly positive so it can attract another molecule.', 'Hanya **F, O dan N** cukup kecil dan elektronegatif untuk menarik elektron daripada H, menjadikan H separa positif supaya boleh menarik molekul lain.']),

  q('b5_62', '5.4', 'refresh', ['5.4 Which Molecule?', '5.4 Molekul yang Mana?'],
    ['Which substance forms **hydrogen bonds** between its molecules?', 'Bahan manakah membentuk **ikatan hidrogen** antara molekulnya?'],
    ['NH₃', 'CH₄', 'HCl', 'H₂'],
    [
      ['Check what H is bonded to in each molecule.', 'Semak atom H terikat pada atom apa dalam setiap molekul.'],
      ['Look for F, O or N.', 'Cari F, O atau N.'],
    ],
    ['In **NH₃**, H is bonded to **nitrogen**, so hydrogen bonds form. In CH₄ (carbon), HCl (chlorine) and H₂ (hydrogen), the H is not on F, O or N.', 'Dalam **NH₃**, H terikat pada **nitrogen**, jadi ikatan hidrogen terbentuk. Dalam CH₄ (karbon), HCl (klorin) dan H₂ (hidrogen), H tidak terikat pada F, O atau N.']),

  q('b5_63', '5.4', 'refresh', ['5.4 Strength of Hydrogen Bonds', '5.4 Kekuatan Ikatan Hidrogen'],
    ['How does a **hydrogen bond** compare with other forces?', 'Bagaimanakah **ikatan hidrogen** dibandingkan dengan daya lain?'],
    [
      ['Weaker than a covalent bond but stronger than van der Waals forces', 'Lebih lemah daripada ikatan kovalen tetapi lebih kuat daripada daya van der Waals'],
      ['Stronger than a covalent bond', 'Lebih kuat daripada ikatan kovalen'],
      ['Weaker than van der Waals forces', 'Lebih lemah daripada daya van der Waals'],
      ['Exactly as strong as an ionic bond', 'Sama kuat dengan ikatan ion'],
    ],
    [
      ['Boiling water does not break O–H covalent bonds.', 'Pendidihan air tidak memutuskan ikatan kovalen O–H.'],
      ['But water still boils at 100 °C, higher than similar molecules.', 'Tetapi air masih mendidih pada 100 °C, lebih tinggi daripada molekul serupa.'],
    ],
    ['A hydrogen bond is a force **between molecules**. It is **weaker** than covalent bonds inside a molecule, but **stronger** than ordinary van der Waals forces.', 'Ikatan hidrogen ialah daya **antara molekul**. Ia **lebih lemah** daripada ikatan kovalen dalam molekul, tetapi **lebih kuat** daripada daya van der Waals biasa.']),

  q('b5_64', '5.4', 'advance', ['5.4 Water\'s High Boiling Point', '5.4 Takat Didih Air yang Tinggi'],
    ['Why does water need a lot of heat to boil compared with other small molecules?', 'Mengapakah air memerlukan banyak haba untuk mendidih berbanding molekul kecil lain?'],
    [
      ['Extra energy is needed to overcome hydrogen bonds between water molecules', 'Tenaga tambahan diperlukan untuk mengatasi ikatan hidrogen antara molekul air'],
      ['The O–H covalent bonds must break when water boils', 'Ikatan kovalen O–H mesti putus apabila air mendidih'],
      ['Water is made of ions', 'Air terdiri daripada ion'],
      ['Water molecules have a sea of electrons', 'Molekul air mempunyai lautan elektron'],
    ],
    [
      ['Steam is still H₂O, so no bonds inside the molecule break.', 'Wap masih H₂O, jadi tiada ikatan dalam molekul yang putus.'],
      ['What holds one water molecule to the next?', 'Apakah yang memegang satu molekul air dengan molekul seterusnya?'],
    ],
    ['When water boils, molecules **separate** but stay as H₂O. The **hydrogen bonds** between molecules must be overcome, which needs extra heat.', 'Apabila air mendidih, molekul **berpisah** tetapi kekal sebagai H₂O. **Ikatan hidrogen** antara molekul mesti diatasi, yang memerlukan haba tambahan.']),

  q('b5_65', '5.4', 'refresh', ['5.4 Ethanol in Water', '5.4 Etanol dalam Air'],
    ['Why does **ethanol, C₂H₅OH**, dissolve easily in water?', 'Mengapakah **etanol, C₂H₅OH**, mudah larut dalam air?'],
    [
      ['Ethanol forms hydrogen bonds with water molecules', 'Etanol membentuk ikatan hidrogen dengan molekul air'],
      ['Ethanol ionises completely in water', 'Etanol mengion lengkap dalam air'],
      ['Ethanol is an ionic compound', 'Etanol ialah sebatian ion'],
      ['Ethanol reacts with water to form a salt', 'Etanol bertindak balas dengan air membentuk garam'],
    ],
    [
      ['Ethanol has an **–OH** group.', 'Etanol mempunyai kumpulan **–OH**.'],
      ['H on O can attract water molecules.', 'H pada O boleh menarik molekul air.'],
    ],
    ['The **–OH** group in ethanol forms **hydrogen bonds** with water molecules, so ethanol mixes easily with water. Ethanol is covalent and does not ionise.', 'Kumpulan **–OH** dalam etanol membentuk **ikatan hidrogen** dengan molekul air, jadi etanol mudah bercampur dengan air. Etanol ialah kovalen dan tidak mengion.']),

  q('b5_66', '5.4', 'refresh', ['5.4 Wet Hair', '5.4 Rambut Basah'],
    ['Why does **wet hair** stick together?', 'Mengapakah **rambut basah** melekat bersama?'],
    [
      ['Hydrogen bonds form between water and hair', 'Ikatan hidrogen terbentuk antara air dan rambut'],
      ['Ionic bonds form between hair strands', 'Ikatan ion terbentuk antara helaian rambut'],
      ['Water makes hair magnetic', 'Air menjadikan rambut bermagnet'],
      ['Covalent bonds form between hair strands', 'Ikatan kovalen terbentuk antara helaian rambut'],
    ],
    [
      ['Hair proteins contain O–H and N–H groups.', 'Protein rambut mengandungi kumpulan O–H dan N–H.'],
      ['When hair dries, the strands separate again: the force is weak.', 'Apabila rambut kering, helaian berpisah semula: daya itu lemah.'],
    ],
    ['Water molecules form **hydrogen bonds** with the hair and with each other, pulling the strands together. When the water evaporates, the hair separates again.', 'Molekul air membentuk **ikatan hidrogen** dengan rambut dan sesama sendiri, menarik helaian bersama. Apabila air tersejat, rambut berpisah semula.']),

  q('b5_67', '5.4', 'refresh', ['5.4 Wet Paper', '5.4 Kertas Basah'],
    ['Two sheets of paper **stick together** when wet. Why?', 'Dua helai kertas **melekat** apabila basah. Mengapa?'],
    [
      ['Hydrogen bonds form between water and the cellulose in paper', 'Ikatan hidrogen terbentuk antara air dan selulosa dalam kertas'],
      ['Water dissolves the paper into ions', 'Air melarutkan kertas menjadi ion'],
      ['Water forms metallic bonds with paper', 'Air membentuk ikatan logam dengan kertas'],
      ['Paper is an ionic compound', 'Kertas ialah sebatian ion'],
    ],
    [
      ['Paper is made of cellulose, which has many –OH groups.', 'Kertas diperbuat daripada selulosa yang mempunyai banyak kumpulan –OH.'],
      ['–OH and water attract each other.', '–OH dan air saling menarik.'],
    ],
    ['Cellulose has many **–OH groups** that form **hydrogen bonds** with water. Water molecules link the two sheets together.', 'Selulosa mempunyai banyak **kumpulan –OH** yang membentuk **ikatan hidrogen** dengan air. Molekul air menghubungkan dua helai kertas itu.']),

  q('b5_68', '5.4', 'advance', ['5.4 HF vs HCl', '5.4 HF vs HCl'],
    ['Hydrogen fluoride, **HF**, has a much higher boiling point than hydrogen chloride, **HCl**. Why?', 'Hidrogen fluorida, **HF**, mempunyai takat didih yang jauh lebih tinggi daripada hidrogen klorida, **HCl**. Mengapa?'],
    [
      ['HF molecules form hydrogen bonds; HCl molecules do not', 'Molekul HF membentuk ikatan hidrogen; molekul HCl tidak'],
      ['HF is an ionic compound', 'HF ialah sebatian ion'],
      ['HCl molecules are smaller than HF molecules', 'Molekul HCl lebih kecil daripada molekul HF'],
      ['HF has a triple bond', 'HF mempunyai ikatan ganda tiga'],
    ],
    [
      ['Fluorine is one of F, O, N. Is chlorine?', 'Fluorin ialah salah satu F, O, N. Bagaimana dengan klorin?'],
      ['Both are covalent molecules with one single bond.', 'Kedua-duanya molekul kovalen dengan satu ikatan tunggal.'],
    ],
    ['In HF, H is bonded to **fluorine**, so HF molecules hold each other with **hydrogen bonds**. HCl only has weaker forces, so it boils at a much lower temperature.', 'Dalam HF, H terikat pada **fluorin**, jadi molekul HF saling dipegang oleh **ikatan hidrogen**. HCl hanya ada daya yang lebih lemah, jadi takat didihnya jauh lebih rendah.']),

  q('b5_69', '5.4', 'refresh', ['5.4 Dissolving in Water', '5.4 Larut dalam Air'],
    ['Which substance can form **hydrogen bonds with water**?', 'Bahan manakah boleh membentuk **ikatan hidrogen dengan air**?'],
    [['Methanol, CH₃OH', 'Metanol, CH₃OH'], ['Methane, CH₄', 'Metana, CH₄'], ['Tetrachloromethane, CCl₄', 'Tetraklorometana, CCl₄'], ['Ethane, C₂H₆', 'Etana, C₂H₆']],
    [
      ['Look for an **–OH** group.', 'Cari kumpulan **–OH**.'],
      ['C–H bonds do not form hydrogen bonds.', 'Ikatan C–H tidak membentuk ikatan hidrogen.'],
    ],
    ['**Methanol** has an **–OH** group, so it forms hydrogen bonds with water and dissolves. CH₄, CCl₄ and C₂H₆ have no H on F, O or N.', '**Metanol** mempunyai kumpulan **–OH**, jadi ia membentuk ikatan hidrogen dengan air dan larut. CH₄, CCl₄ dan C₂H₆ tiada H pada F, O atau N.']),

  q('b5_70', '5.4', 'refresh', ['5.4 What H Is Attracted To', '5.4 Apa yang Menarik H'],
    ['In a hydrogen bond, the H atom of one molecule is attracted to…', 'Dalam ikatan hidrogen, atom H satu molekul tertarik kepada…'],
    [
      ['a lone pair of electrons on F, O or N of another molecule', 'pasangan elektron bebas pada F, O atau N molekul lain'],
      ['the nucleus of another H atom', 'nukleus atom H yang lain'],
      ['a free electron in the solution', 'elektron bebas dalam larutan'],
      ['a positive ion', 'ion positif'],
    ],
    [
      ['The H is slightly **positive**.', 'H adalah sedikit **positif**.'],
      ['It is pulled towards something negative on a neighbouring molecule.', 'Ia ditarik ke arah sesuatu yang negatif pada molekul jiran.'],
    ],
    ['The slightly positive H is attracted to a **lone pair** on an **F, O or N** atom of a **neighbouring molecule**.', 'H yang sedikit positif tertarik kepada **pasangan elektron bebas** pada atom **F, O atau N** **molekul jiran**.']),

  q('b5_71', '5.4', 'advance', ['5.4 Where the Bond Forms in Water', '5.4 Lokasi Ikatan dalam Air'],
    ['Between which atoms does a hydrogen bond form in **water**?', 'Antara atom manakah ikatan hidrogen terbentuk dalam **air**?'],
    [
      ['The H of one molecule and the O of another molecule', 'H satu molekul dan O molekul lain'],
      ['The H and O within the same molecule', 'H dan O dalam molekul yang sama'],
      ['Two H atoms of different molecules', 'Dua atom H daripada molekul berlainan'],
      ['Two O atoms of different molecules', 'Dua atom O daripada molekul berlainan'],
    ],
    [
      ['Inside one molecule, H and O are joined by a **covalent** bond.', 'Dalam satu molekul, H dan O dihubungkan oleh ikatan **kovalen**.'],
      ['Hydrogen bonds link **different** molecules.', 'Ikatan hidrogen menghubungkan molekul **berlainan**.'],
    ],
    ['The hydrogen bond links an **H atom of one water molecule** to the **O atom of a neighbouring molecule**. The O–H bond inside each molecule is covalent.', 'Ikatan hidrogen menghubungkan **atom H satu molekul air** dengan **atom O molekul jiran**. Ikatan O–H dalam setiap molekul ialah kovalen.']),

  q('b5_72', '5.4', 'refresh', ['5.4 Glucose in Water', '5.4 Glukosa dalam Air'],
    ['Glucose is a covalent compound, yet it **dissolves in water**. Why?', 'Glukosa ialah sebatian kovalen, tetapi ia **larut dalam air**. Mengapa?'],
    [
      ['Its many –OH groups form hydrogen bonds with water', 'Banyak kumpulan –OH membentuk ikatan hidrogen dengan air'],
      ['It breaks up into ions in water', 'Ia terurai menjadi ion dalam air'],
      ['It has a giant covalent structure', 'Ia mempunyai struktur kovalen gergasi'],
      ['It reacts with water to form an acid', 'Ia bertindak balas dengan air membentuk asid'],
    ],
    [
      ['Glucose solution does **not** conduct electricity: no ions.', 'Larutan glukosa **tidak** mengkonduksi elektrik: tiada ion.'],
      ['Look at its –OH groups.', 'Lihat kumpulan –OH.'],
    ],
    ['Glucose has several **–OH groups**, which form **hydrogen bonds** with water, so it dissolves. It stays as molecules, which is why the solution does not conduct.', 'Glukosa mempunyai beberapa **kumpulan –OH** yang membentuk **ikatan hidrogen** dengan air, jadi ia larut. Ia kekal sebagai molekul, sebab itu larutannya tidak mengkonduksi.']),

  q('b5_73', '5.4', 'refresh', ['5.4 Intermolecular Force', '5.4 Daya Antara Molekul'],
    ['Which statement about hydrogen bonds is **correct**?', 'Pernyataan manakah tentang ikatan hidrogen yang **betul**?'],
    [
      ['They are forces between molecules', 'Ia ialah daya antara molekul'],
      ['They are the bonds inside a hydrogen molecule, H₂', 'Ia ialah ikatan dalam molekul hidrogen, H₂'],
      ['They are formed by transferring electrons', 'Ia terbentuk melalui pemindahan elektron'],
      ['They only exist in metals', 'Ia hanya wujud dalam logam'],
    ],
    [
      ['The H–H bond in H₂ is just a covalent bond.', 'Ikatan H–H dalam H₂ hanyalah ikatan kovalen.'],
      ['Hydrogen bonds hold separate molecules close.', 'Ikatan hidrogen memegang molekul berasingan rapat.'],
    ],
    ['Hydrogen bonds are **intermolecular forces**: they act **between** molecules. The bond in H₂ is a covalent bond, not a hydrogen bond.', 'Ikatan hidrogen ialah **daya antara molekul**: ia bertindak **antara** molekul. Ikatan dalam H₂ ialah ikatan kovalen, bukan ikatan hidrogen.']),

  q('b5_74', '5.4', 'advance', ['5.4 Ice Floats', '5.4 Ais Terapung'],
    ['Why does **ice float** on water?', 'Mengapakah **ais terapung** di atas air?'],
    [
      ['Hydrogen bonds hold ice molecules in an open structure, so ice is less dense', 'Ikatan hidrogen memegang molekul ais dalam struktur terbuka, jadi ais kurang tumpat'],
      ['Ice has no hydrogen bonds', 'Ais tiada ikatan hidrogen'],
      ['Ice is made of ions', 'Ais terdiri daripada ion'],
      ['Ice molecules are lighter than water molecules', 'Molekul ais lebih ringan daripada molekul air'],
    ],
    [
      ['Ice and water are both H₂O: same molecules.', 'Ais dan air kedua-duanya H₂O: molekul yang sama.'],
      ['What changes is how far apart the molecules are.', 'Yang berubah ialah jarak antara molekul.'],
    ],
    ['In ice, **hydrogen bonds** lock water molecules in an **open** arrangement with more space between them. Ice is **less dense** than liquid water, so it floats.', 'Dalam ais, **ikatan hidrogen** mengunci molekul air dalam susunan **terbuka** dengan lebih banyak ruang. Ais **kurang tumpat** daripada air, jadi ia terapung.']),
])

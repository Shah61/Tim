import { L } from './dsl.js'
import { q } from './bab5q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 5 — OBJECTIVE SET 1 (whole chapter, SPM style)
   Two questions per subtopic, 5.1 – 5.7 (b5_1 – b5_14). Most carry a diagram or table.
   ================================================================ */

const TABLE1 = L('Table 1', 'Jadual 1')

export const BAB5_SET1 = Object.fromEntries([
  /* ---------- 5.1 Basics of compound formation ---------- */
  q('b5_1', '5.1', 'refresh', ['5.1 Achieving an Octet', '5.1 Mencapai Oktet'],
    ['**Diagram 1** shows the electron arrangement of atom **X**. How does atom X achieve a **stable octet** when it reacts with sodium?', '**Rajah 1** menunjukkan susunan elektron atom **X**. Bagaimanakah atom X mencapai **oktet yang stabil** apabila bertindak balas dengan natrium?'],
    [
      ['It receives 2 electrons to form X²⁻', 'Menerima 2 elektron membentuk X²⁻'],
      ['It releases 6 electrons to form X⁶⁺', 'Melepaskan 6 elektron membentuk X⁶⁺'],
      ['It shares 2 electrons with sodium', 'Berkongsi 2 elektron dengan natrium'],
      ['It receives 6 electrons to form X⁶⁻', 'Menerima 6 elektron membentuk X⁶⁻'],
    ],
    [
      ['Count the electrons in the outer shell. How many more make 8?', 'Kira elektron di petala luar. Berapa lagi untuk menjadi 8?'],
      ['Sodium is a metal: it **gives away** electrons, it does not share them.', 'Natrium ialah logam: ia **memberi** elektron, bukan berkongsi.'],
    ],
    ['X is **2.8.6**: it needs **2 more** electrons for an octet. Sodium gives electrons away, so X **receives 2 electrons** and becomes **X²⁻ (2.8.8)**. Losing 6 electrons takes far more energy, and metals do not share electrons.', 'X ialah **2.8.6**: ia perlu **2 lagi** elektron untuk oktet. Natrium memberi elektron, jadi X **menerima 2 elektron** dan menjadi **X²⁻ (2.8.8)**. Melepaskan 6 elektron memerlukan tenaga yang jauh lebih tinggi, dan logam tidak berkongsi elektron.'],
    { figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 8, 6] }] } }),

  q('b5_2', '5.1', 'advance', ['5.1 Stable Elements', '5.1 Unsur Stabil'],
    ['**Table 1** shows the proton numbers of elements W, X, Y and Z. Which element is **chemically unreactive** and does **not** form compounds?', '**Jadual 1** menunjukkan nombor proton unsur W, X, Y dan Z. Unsur manakah yang **lengai secara kimia** dan **tidak** membentuk sebatian?'],
    ['X', 'W', 'Y', 'Z'],
    [
      ['Write the electron arrangement of each element.', 'Tulis susunan elektron setiap unsur.'],
      ['Look for one that already has a **full outer shell**.', 'Cari unsur yang sudah mempunyai **petala luar yang penuh**.'],
    ],
    ['X (proton number 10) is **2.8**: its outer shell already has an **octet**, so it does not need to lose, gain or share electrons. W (2.4), Y (2.8.2) and Z (2.8.7) all react to become stable.', 'X (nombor proton 10) ialah **2.8**: petala luarnya sudah **oktet**, jadi ia tidak perlu melepas, menerima atau berkongsi elektron. W (2.4), Y (2.8.2) dan Z (2.8.7) bertindak balas untuk menjadi stabil.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Element', 'Unsur'), L('Proton number', 'Nombor proton')], rows: [['W', '6'], ['X', '10'], ['Y', '12'], ['Z', '17']] } }),

  /* ---------- 5.2 Ionic bond ---------- */
  q('b5_3', '5.2', 'advance', ['5.2 Formula of an Ionic Compound', '5.2 Formula Sebatian Ion'],
    ['**Diagram 1** shows the electron arrangements of atoms **Y** and **Z**. What is the formula of the compound formed when Y reacts with Z?', '**Rajah 1** menunjukkan susunan elektron atom **Y** dan **Z**. Apakah formula sebatian yang terbentuk apabila Y bertindak balas dengan Z?'],
    ['YZ₂', 'Y₂Z', 'YZ', 'Y₂Z₇'],
    [
      ['Y has 2 outer electrons, so it forms **Y²⁺**. What ion does Z form?', 'Y ada 2 elektron luar, jadi membentuk **Y²⁺**. Ion apakah yang dibentuk oleh Z?'],
      ['Balance the charges: how many Z⁻ ions cancel one Y²⁺?', 'Seimbangkan cas: berapa ion Z⁻ untuk meneutralkan satu Y²⁺?'],
    ],
    ['Y (2.8.2) loses 2 electrons → **Y²⁺**. Z (2.8.7) gains 1 electron → **Z⁻**. Two Z⁻ balance one Y²⁺, so the formula is **YZ₂** (like MgCl₂).', 'Y (2.8.2) melepaskan 2 elektron → **Y²⁺**. Z (2.8.7) menerima 1 elektron → **Z⁻**. Dua Z⁻ menyeimbangkan satu Y²⁺, jadi formulanya **YZ₂** (seperti MgCl₂).'],
    { figure: { kind: 'shells', items: [{ sym: 'Y', shells: [2, 8, 2], label: L('Atom Y', 'Atom Y') }, { sym: 'Z', shells: [2, 8, 7], label: L('Atom Z', 'Atom Z') }] } }),

  q('b5_4', '5.2', 'refresh', ['5.2 Identifying the Ions', '5.2 Mengenal Pasti Ion'],
    ['**Diagram 1** shows the electron arrangement of an ionic compound formed from elements **P** and **Q**. What are P and Q?', '**Rajah 1** menunjukkan susunan elektron sebatian ion yang terbentuk daripada unsur **P** dan **Q**. Apakah P dan Q?'],
    [
      ['P is sodium, Q is chlorine', 'P ialah natrium, Q ialah klorin'],
      ['P is neon, Q is argon', 'P ialah neon, Q ialah argon'],
      ['P is magnesium, Q is sulphur', 'P ialah magnesium, Q ialah sulfur'],
      ['P is fluorine, Q is potassium', 'P ialah fluorin, Q ialah kalium'],
    ],
    [
      ['P⁺ has 10 electrons after **losing one**. How many did the atom have?', 'P⁺ ada 10 elektron selepas **kehilangan satu**. Berapa elektron atomnya?'],
      ['Q⁻ has 18 electrons after **gaining one**.', 'Q⁻ ada 18 elektron selepas **menerima satu**.'],
    ],
    ['P⁺ is 2.8, so atom P had **11** electrons: **sodium**. Q⁻ is 2.8.8, so atom Q had **17** electrons: **chlorine**. Neon and argon only have the same arrangements as the ions; they carry no charge and do not bond.', 'P⁺ ialah 2.8, jadi atom P ada **11** elektron: **natrium**. Q⁻ ialah 2.8.8, jadi atom Q ada **17** elektron: **klorin**. Neon dan argon hanya sama susunan elektron dengan ion itu; ia tiada cas dan tidak berikat.'],
    { figure: { kind: 'shells', items: [{ sym: 'P', shells: [2, 8], charge: '+' }, { sym: 'Q', shells: [2, 8, 8], charge: '−' }] } }),

  /* ---------- 5.3 Covalent bond ---------- */
  q('b5_5', '5.3', 'advance', ['5.3 Carbon Dioxide Molecule', '5.3 Molekul Karbon Dioksida'],
    ['**Table 1** shows the proton numbers of carbon and oxygen. What is the formula of the compound they form, and how many **pairs of electrons** are shared in one molecule?', '**Jadual 1** menunjukkan nombor proton karbon dan oksigen. Apakah formula sebatian yang terbentuk, dan berapa **pasang elektron** dikongsi dalam satu molekul?'],
    [
      ['CO₂, 4 pairs', 'CO₂, 4 pasang'],
      ['CO₂, 2 pairs', 'CO₂, 2 pasang'],
      ['CO, 1 pair', 'CO, 1 pasang'],
      ['C₂O, 2 pairs', 'C₂O, 2 pasang'],
    ],
    [
      ['Carbon (2.4) needs 4 electrons; each oxygen (2.6) needs 2.', 'Karbon (2.4) perlu 4 elektron; setiap oksigen (2.6) perlu 2.'],
      ['Each C=O is a **double** bond. How many pairs in two double bonds?', 'Setiap C=O ialah ikatan **ganda dua**. Berapa pasang dalam dua ikatan ganda dua?'],
    ],
    ['Carbon shares 2 pairs with **each** of two oxygen atoms: **O=C=O**. Two double bonds = **4 shared pairs** (8 electrons). Everyone reaches an octet.', 'Karbon berkongsi 2 pasang dengan **setiap** dua atom oksigen: **O=C=O**. Dua ikatan ganda dua = **4 pasang dikongsi** (8 elektron). Semua atom mencapai oktet.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Element', 'Unsur'), L('Proton number', 'Nombor proton')], rows: [[L('Carbon', 'Karbon'), '6'], [L('Oxygen', 'Oksigen'), '8']] } }),

  q('b5_6', '5.3', 'refresh', ['5.3 Triple Bond', '5.3 Ikatan Ganda Tiga'],
    ['**Diagram 1** shows the electron arrangement of atom **X**. Two X atoms join to form an **X₂** molecule. Which bond holds the molecule together?', '**Rajah 1** menunjukkan susunan elektron atom **X**. Dua atom X bergabung membentuk molekul **X₂**. Ikatan apakah yang memegang molekul itu?'],
    [
      ['A triple covalent bond', 'Ikatan kovalen ganda tiga'],
      ['A double covalent bond', 'Ikatan kovalen ganda dua'],
      ['A single covalent bond', 'Ikatan kovalen tunggal'],
      ['An ionic bond', 'Ikatan ion'],
    ],
    [
      ['X has 5 outer electrons. How many more does it need?', 'X ada 5 elektron luar. Berapa lagi yang diperlukan?'],
      ['Each shared **pair** gives each atom 1 extra electron.', 'Setiap **pasangan** dikongsi memberi setiap atom 1 elektron tambahan.'],
    ],
    ['X is **2.5** (nitrogen). Each atom needs 3 more electrons, so the two atoms share **3 pairs**: a **triple bond**, N≡N. Two identical non-metal atoms cannot form an ionic bond.', 'X ialah **2.5** (nitrogen). Setiap atom perlu 3 lagi elektron, jadi dua atom berkongsi **3 pasang**: **ikatan ganda tiga**, N≡N. Dua atom bukan logam yang sama tidak boleh membentuk ikatan ion.'],
    { figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 5] }] } }),

  /* ---------- 5.4 Hydrogen bond ---------- */
  q('b5_7', '5.4', 'advance', ['5.4 Boiling Point of Water', '5.4 Takat Didih Air'],
    ['**Table 1** shows the boiling points of water and hydrogen sulphide. Both molecules are similar in shape. Why is the boiling point of water **much higher**?', '**Jadual 1** menunjukkan takat didih air dan hidrogen sulfida. Kedua-dua molekul mempunyai bentuk yang serupa. Mengapakah takat didih air **jauh lebih tinggi**?'],
    [
      ['Water molecules are held by hydrogen bonds, which need more heat to overcome', 'Molekul air dipegang oleh ikatan hidrogen yang memerlukan lebih banyak haba untuk diatasi'],
      ['The covalent bonds in water are stronger than in H₂S', 'Ikatan kovalen dalam air lebih kuat daripada dalam H₂S'],
      ['Water is an ionic compound', 'Air ialah sebatian ion'],
      ['Water molecules are bigger than H₂S molecules', 'Molekul air lebih besar daripada molekul H₂S'],
    ],
    [
      ['Boiling separates **molecules**. It does not break bonds **inside** a molecule.', 'Pendidihan memisahkan **molekul**. Ia tidak memutuskan ikatan **dalam** molekul.'],
      ['Hydrogen bonds need H joined to **F, O or N**. Is sulphur one of them?', 'Ikatan hidrogen memerlukan H terikat pada **F, O atau N**. Adakah sulfur salah satunya?'],
    ],
    ['In water, H is bonded to **oxygen**, so the molecules attract each other by **hydrogen bonds**. Extra heat is needed to separate them. Sulphur is not F, O or N, so H₂S only has weak forces between molecules.', 'Dalam air, H terikat pada **oksigen**, jadi molekul saling menarik melalui **ikatan hidrogen**. Haba tambahan diperlukan untuk memisahkannya. Sulfur bukan F, O atau N, jadi H₂S hanya ada daya lemah antara molekul.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Substance', 'Bahan'), L('Formula', 'Formula'), L('Boiling point (°C)', 'Takat didih (°C)')], rows: [[L('Water', 'Air'), 'H₂O', '100'], [L('Hydrogen sulphide', 'Hidrogen sulfida'), 'H₂S', '−60']] } }),

  q('b5_8', '5.4', 'refresh', ['5.4 Which Molecules Form Hydrogen Bonds?', '5.4 Molekul Manakah Membentuk Ikatan Hidrogen?'],
    ['**Table 1** lists four substances. Which substances form **hydrogen bonds** between their molecules?', '**Jadual 1** menyenaraikan empat bahan. Bahan manakah membentuk **ikatan hidrogen** antara molekulnya?'],
    [
      ['I and III only', 'I dan III sahaja'],
      ['II and IV only', 'II dan IV sahaja'],
      ['I, II and III only', 'I, II dan III sahaja'],
      ['I, II, III and IV', 'I, II, III dan IV'],
    ],
    [
      ['Check what each H atom is bonded to.', 'Semak atom H terikat pada atom apa.'],
      ['Only **F, O and N** count. Carbon and chlorine do not.', 'Hanya **F, O dan N** dikira. Karbon dan klorin tidak.'],
    ],
    ['In **HF** (I), H is bonded to F; in **NH₃** (III), H is bonded to N. Both form hydrogen bonds. In CH₄, H is on carbon; in HCl, H is on chlorine, which is not small and electronegative enough.', 'Dalam **HF** (I), H terikat pada F; dalam **NH₃** (III), H terikat pada N. Kedua-duanya membentuk ikatan hidrogen. Dalam CH₄, H pada karbon; dalam HCl, H pada klorin yang tidak cukup kecil dan elektronegatif.'],
    { figure: { kind: 'table', caption: TABLE1, head: ['', L('Substance', 'Bahan')], rows: [['I', 'HF'], ['II', 'CH₄'], ['III', 'NH₃'], ['IV', 'HCl']] } }),

  /* ---------- 5.5 Dative bond ---------- */
  q('b5_9', '5.5', 'refresh', ['5.5 Forming the Ammonium Ion', '5.5 Pembentukan Ion Ammonium'],
    ['The equation shows the formation of the ammonium ion: `NH₃ + H⁺ → NH₄⁺`. Which particle provides **both** electrons for the new bond?', 'Persamaan menunjukkan pembentukan ion ammonium: `NH₃ + H⁺ → NH₄⁺`. Zarah manakah yang menyumbang **kedua-dua** elektron bagi ikatan baharu?'],
    [
      ['The nitrogen atom in NH₃', 'Atom nitrogen dalam NH₃'],
      ['The H⁺ ion', 'Ion H⁺'],
      ['A hydrogen atom in NH₃', 'Atom hidrogen dalam NH₃'],
      ['Each particle gives one electron', 'Setiap zarah memberi satu elektron'],
    ],
    [
      ['How many electrons does an H⁺ ion have?', 'Berapakah elektron dalam ion H⁺?'],
      ['Which atom in NH₃ has a **lone pair**?', 'Atom manakah dalam NH₃ mempunyai **pasangan elektron bebas**?'],
    ],
    ['H⁺ has **no electrons** at all. The **nitrogen** atom in NH₃ has a **lone pair** and gives both electrons to H⁺. That is a **dative bond**.', 'H⁺ **tiada elektron** langsung. Atom **nitrogen** dalam NH₃ mempunyai **pasangan elektron bebas** dan memberi kedua-dua elektron kepada H⁺. Itulah **ikatan datif**.']),

  q('b5_10', '5.5', 'advance', ['5.5 Hydroxonium Ion', '5.5 Ion Hidroksonium'],
    ['A water molecule forms a dative bond with H⁺ to make the **hydroxonium ion, H₃O⁺**. How many **lone pairs** are left on the oxygen atom in H₃O⁺?', 'Molekul air membentuk ikatan datif dengan H⁺ menghasilkan **ion hidroksonium, H₃O⁺**. Berapakah **pasangan elektron bebas** yang tinggal pada atom oksigen dalam H₃O⁺?'],
    ['1', '0', '2', '3'],
    [
      ['How many lone pairs does O have in H₂O?', 'Berapakah pasangan elektron bebas pada O dalam H₂O?'],
      ['One of them is used for the dative bond.', 'Satu daripadanya digunakan untuk ikatan datif.'],
    ],
    ['Oxygen in H₂O has **2 lone pairs**. It donates **one** pair to H⁺, so **1 lone pair** is left in H₃O⁺.', 'Oksigen dalam H₂O ada **2 pasangan elektron bebas**. Ia menderma **satu** pasangan kepada H⁺, jadi tinggal **1 pasangan** dalam H₃O⁺.']),

  /* ---------- 5.6 Metallic bond ---------- */
  q('b5_11', '5.6', 'refresh', ['5.6 Structure of a Metal', '5.6 Struktur Logam'],
    ['**Diagram 1** shows the structure of a metal. What are the particles labelled **Q**?', '**Rajah 1** menunjukkan struktur suatu logam. Apakah zarah berlabel **Q**?'],
    [
      ['Delocalised valence electrons', 'Elektron valens yang dinyahsetempatkan'],
      ['Protons', 'Proton'],
      ['Negative ions', 'Ion negatif'],
      ['Neutrons', 'Neutron'],
    ],
    [
      ['P are **positive metal ions**. What did the atoms lose to become positive?', 'P ialah **ion logam positif**. Apakah yang hilang daripada atom untuk menjadi positif?'],
      ['Those lost particles move freely between the ions.', 'Zarah yang hilang itu bergerak bebas di antara ion.'],
    ],
    ['Metal atoms release their **valence electrons**, which become a **sea of delocalised electrons** (Q) around the **positive metal ions** (P). The attraction between them is the **metallic bond**.', 'Atom logam membebaskan **elektron valens** yang menjadi **lautan elektron dinyahsetempatkan** (Q) di sekeliling **ion logam positif** (P). Tarikan antara keduanya ialah **ikatan logam**.'],
    { figure: { kind: 'metal' } }),

  q('b5_12', '5.6', 'advance', ['5.6 Conductivity of Solids', '5.6 Kekonduksian Pepejal'],
    ['**Table 1** shows how three solids conduct electricity. Which explains why **solid copper** conducts electricity?', '**Jadual 1** menunjukkan kekonduksian elektrik tiga pepejal. Manakah yang menerangkan mengapa **pepejal kuprum** mengkonduksikan elektrik?'],
    [
      ['Copper has delocalised electrons that move freely', 'Kuprum mempunyai elektron dinyahsetempatkan yang bergerak bebas'],
      ['Copper has free-moving Cu²⁺ ions', 'Kuprum mempunyai ion Cu²⁺ yang bergerak bebas'],
      ['Copper atoms are held by covalent bonds', 'Atom kuprum dipegang oleh ikatan kovalen'],
      ['Copper ions slide over each other', 'Ion kuprum menggelongsor antara satu sama lain'],
    ],
    [
      ['NaCl has ions too, but it does **not** conduct as a solid. Why?', 'NaCl juga ada ion tetapi **tidak** mengkonduksi sebagai pepejal. Kenapa?'],
      ['In a metal, the ions stay in place. Something else moves.', 'Dalam logam, ion kekal di tempatnya. Ada zarah lain yang bergerak.'],
    ],
    ['In copper the **ions stay fixed**; the **delocalised electrons** flow through the metal and carry the current. Solid NaCl has ions locked in a lattice, and sulphur is made of neutral molecules.', 'Dalam kuprum, **ion kekal tetap**; **elektron dinyahsetempatkan** mengalir melalui logam dan membawa arus. Pepejal NaCl ada ion yang terkunci dalam kekisi, dan sulfur terdiri daripada molekul neutral.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Solid', 'Pepejal'), L('Conducts electricity?', 'Mengkonduksi elektrik?')], rows: [[L('Copper', 'Kuprum'), L('Yes', 'Ya')], [L('Sodium chloride', 'Natrium klorida'), L('No', 'Tidak')], [L('Sulphur', 'Sulfur'), L('No', 'Tidak')]] } }),

  /* ---------- 5.7 Properties of ionic and covalent compounds ---------- */
  q('b5_13', '5.7', 'advance', ['5.7 Identifying an Ionic Compound', '5.7 Mengenal Pasti Sebatian Ion'],
    ['**Table 1** shows the properties of substances P, Q, R and S. Which substance is an **ionic compound**?', '**Jadual 1** menunjukkan sifat bahan P, Q, R dan S. Bahan manakah ialah **sebatian ion**?'],
    ['P', 'Q', 'R', 'S'],
    [
      ['Ionic compounds conduct when **molten**, but **not** as a solid.', 'Sebatian ion mengkonduksi apabila **lebur**, tetapi **tidak** sebagai pepejal.'],
      ['A substance that conducts as a solid **and** molten is a metal.', 'Bahan yang mengkonduksi sebagai pepejal **dan** leburan ialah logam.'],
    ],
    ['**P** has a high melting point, does not conduct as a solid (ions fixed) but conducts when molten (ions free): an **ionic compound** such as NaCl. Q is a simple covalent substance, R is a metal, S is a giant covalent substance such as diamond.', '**P** mempunyai takat lebur tinggi, tidak mengkonduksi sebagai pepejal (ion tetap) tetapi mengkonduksi apabila lebur (ion bebas): **sebatian ion** seperti NaCl. Q ialah bahan kovalen ringkas, R ialah logam, S ialah bahan kovalen gergasi seperti intan.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Substance', 'Bahan'), L('Melting point (°C)', 'Takat lebur (°C)'), L('Conducts as solid?', 'Konduksi pepejal?'), L('Conducts when molten?', 'Konduksi leburan?')], rows: [['P', '801', L('No', 'Tidak'), L('Yes', 'Ya')], ['Q', '−95', L('No', 'Tidak'), L('No', 'Tidak')], ['R', '1083', L('Yes', 'Ya'), L('Yes', 'Ya')], ['S', '3550', L('No', 'Tidak'), L('No', 'Tidak')]] } }),

  q('b5_14', '5.7', 'refresh', ['5.7 Giant vs Simple Covalent', '5.7 Kovalen Gergasi vs Ringkas'],
    ['**Table 1** shows that diamond and iodine are both covalent substances. Why is the melting point of diamond **much higher**?', '**Jadual 1** menunjukkan intan dan iodin kedua-duanya bahan kovalen. Mengapakah takat lebur intan **jauh lebih tinggi**?'],
    [
      ['Melting diamond breaks many strong covalent bonds in a giant structure', 'Peleburan intan memutuskan banyak ikatan kovalen kuat dalam struktur gergasi'],
      ['Diamond is held by strong ionic bonds', 'Intan dipegang oleh ikatan ion yang kuat'],
      ['Diamond has a sea of delocalised electrons', 'Intan mempunyai lautan elektron dinyahsetempatkan'],
      ['Iodine molecules are held by hydrogen bonds', 'Molekul iodin dipegang oleh ikatan hidrogen'],
    ],
    [
      ['Melting iodine only separates **I₂ molecules**.', 'Peleburan iodin hanya memisahkan **molekul I₂**.'],
      ['In diamond every carbon is **covalently bonded** to 4 others. What must break?', 'Dalam intan, setiap karbon **berikat kovalen** dengan 4 atom lain. Apakah yang mesti putus?'],
    ],
    ['Iodine is a **simple molecule**: only **weak forces between molecules** are overcome. Diamond is a **giant covalent structure**: melting it means breaking a huge number of **strong covalent bonds**.', 'Iodin ialah **molekul ringkas**: hanya **daya lemah antara molekul** diatasi. Intan ialah **struktur kovalen gergasi**: meleburkannya bermakna memutuskan sangat banyak **ikatan kovalen yang kuat**.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Substance', 'Bahan'), L('Melting point (°C)', 'Takat lebur (°C)')], rows: [[L('Diamond', 'Intan'), '3550'], [L('Iodine', 'Iodin'), '114']] } }),
])

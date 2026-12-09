import { L } from './dsl.js'
import { q } from './bab4q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 4 — SUBTOPIC PRACTICE, PART B (4.5 – 4.7)
   15 practice-only questions per subtopic. Never put these in an objective set.
   4.5: b4_75 – b4_89 · 4.6: b4_90 – b4_104 · 4.7: b4_105 – b4_119
   ================================================================ */

export const BAB4_PRACTICE_B = Object.fromEntries([
  /* ======================= 4.5 Group 17 ======================= */
  q('b4_75', '4.5', 'refresh', ['4.5 Valence Electrons', '4.5 Elektron Valens'],
    ['How many **valence electrons** does a halogen atom have?', 'Berapakah **elektron valens** atom halogen?'],
    ['7', '1', '17', '8'],
    [
      ['Halogens are in Group 17.', 'Halogen berada dalam Kumpulan 17.'],
      ['Chlorine is 2.8.7.', 'Klorin ialah 2.8.7.'],
    ],
    ['Group 17 atoms have **7 valence electrons** (17 − 10). They need just one more electron to reach a stable octet.', 'Atom Kumpulan 17 ada **7 elektron valens** (17 − 10). Ia hanya perlu satu elektron lagi untuk mencapai oktet yang stabil.']),

  q('b4_76', '4.5', 'refresh', ['4.5 Diatomic Molecules', '4.5 Molekul Dwiatom'],
    ['Halogens exist as…', 'Halogen wujud sebagai…'],
    [
      ['diatomic molecules, such as Cl₂', 'molekul dwiatom, seperti Cl₂'],
      ['single atoms, such as Cl', 'atom tunggal, seperti Cl'],
      ['giant metallic lattices', 'kekisi logam gergasi'],
      ['positive ions', 'ion positif'],
    ],
    [
      ['Two halogen atoms share one pair of electrons.', 'Dua atom halogen berkongsi sepasang elektron.'],
      ['Compare: noble gases are monoatomic.', 'Bandingkan: gas adi wujud sebagai monoatom.'],
    ],
    ['Two halogen atoms share a pair of electrons so both achieve an octet, forming **diatomic molecules**: F₂, Cl₂, Br₂, I₂.', 'Dua atom halogen berkongsi sepasang elektron supaya kedua-duanya mencapai oktet, membentuk **molekul dwiatom**: F₂, Cl₂, Br₂, I₂.']),

  q('b4_77', '4.5', 'refresh', ['4.5 Colours of Halogens', '4.5 Warna Halogen'],
    ['**Diagram 1** shows three halogens at room temperature. Which halogen is **P**?', '**Rajah 1** menunjukkan tiga halogen pada suhu bilik. Halogen manakah ialah **P**?'],
    [
      ['Bromine', 'Bromin'],
      ['Chlorine', 'Klorin'],
      ['Iodine', 'Iodin'],
      ['Fluorine', 'Fluorin'],
    ],
    [
      ['Only one halogen is a liquid at room temperature.', 'Hanya satu halogen ialah cecair pada suhu bilik.'],
      ['It is reddish-brown.', 'Ia berwarna perang kemerahan.'],
    ],
    ['**Bromine** is the only halogen that is a **reddish-brown liquid** at room temperature. Chlorine is a greenish-yellow gas; iodine is a purplish-black solid.', '**Bromin** satu-satunya halogen yang wujud sebagai **cecair perang kemerahan** pada suhu bilik. Klorin ialah gas kuning kehijauan; iodin pepejal hitam keunguan.'],
    { figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Halogen', 'Halogen'), L('State', 'Keadaan'), L('Colour', 'Warna')], rows: [
      ['P', L('Liquid', 'Cecair'), L('Reddish-brown', 'Perang kemerahan')],
      ['Q', L('Gas', 'Gas'), L('Greenish-yellow', 'Kuning kehijauan')],
      ['R', L('Solid', 'Pepejal'), L('Purplish-black', 'Hitam keunguan')],
    ] } }),

  q('b4_78', '4.5', 'refresh', ['4.5 Melting Point Down Group 17', '4.5 Takat Lebur Menuruni Kumpulan 17'],
    ['How do the **melting and boiling points** change going down Group 17?', 'Bagaimanakah **takat lebur dan takat didih** berubah menuruni Kumpulan 17?'],
    [
      ['They increase', 'Bertambah'],
      ['They decrease', 'Berkurang'],
      ['They stay the same', 'Tidak berubah'],
      ['They fall to zero', 'Menjadi sifar'],
    ],
    [
      ['Gas → liquid → solid going down.', 'Gas → cecair → pepejal menuruni kumpulan.'],
      ['Bigger molecules have stronger forces between them.', 'Molekul lebih besar mempunyai daya antara molekul yang lebih kuat.'],
    ],
    ['Down Group 17 the molecules get **bigger**, so the **forces of attraction between molecules** get stronger and the **melting and boiling points increase** (F₂, Cl₂ gases → Br₂ liquid → I₂ solid).', 'Menuruni Kumpulan 17 molekul menjadi **lebih besar**, jadi **daya tarikan antara molekul** lebih kuat dan **takat lebur serta takat didih bertambah** (F₂, Cl₂ gas → Br₂ cecair → I₂ pepejal).']),

  q('b4_79', '4.5', 'refresh', ['4.5 Reactivity Down Group 17', '4.5 Kereaktifan Menuruni Kumpulan 17'],
    ['How does the **reactivity** of halogens change going down Group 17?', 'Bagaimanakah **kereaktifan** halogen berubah menuruni Kumpulan 17?'],
    [
      ['It decreases', 'Berkurang'],
      ['It increases', 'Bertambah'],
      ['It stays the same', 'Tidak berubah'],
      ['It increases, then decreases', 'Bertambah, kemudian berkurang'],
    ],
    [
      ['Halogens react by **gaining** an electron.', 'Halogen bertindak balas dengan **menerima** elektron.'],
      ['A bigger atom attracts an extra electron less strongly.', 'Atom lebih besar menarik elektron tambahan dengan kurang kuat.'],
    ],
    ['Down Group 17 the atoms get bigger, so the nucleus attracts an incoming electron **less strongly**. Reactivity **decreases**: fluorine is the most reactive, iodine the least.', 'Menuruni Kumpulan 17 atom menjadi lebih besar, jadi nukleus menarik elektron **kurang kuat**. Kereaktifan **berkurang**: fluorin paling reaktif, iodin paling kurang reaktif.']),

  q('b4_80', '4.5', 'advance', ['4.5 Explaining the Trend', '4.5 Menerangkan Corak'],
    ['Why is chlorine **more reactive** than bromine?', 'Mengapakah klorin **lebih reaktif** daripada bromin?'],
    [
      ['A chlorine atom is smaller, so its nucleus attracts an electron more strongly', 'Atom klorin lebih kecil, jadi nukleusnya menarik elektron dengan lebih kuat'],
      ['A chlorine atom has more shells', 'Atom klorin mempunyai lebih banyak petala'],
      ['Chlorine loses electrons more easily', 'Klorin lebih mudah melepaskan elektron'],
      ['Chlorine has more valence electrons', 'Klorin mempunyai lebih banyak elektron valens'],
    ],
    [
      ['Both have 7 valence electrons.', 'Kedua-duanya ada 7 elektron valens.'],
      ['Chlorine has 3 shells; bromine has 4.', 'Klorin ada 3 petala; bromin ada 4.'],
    ],
    ['Chlorine (3 shells) is **smaller** than bromine (4 shells). Its valence shell is **closer to the nucleus**, so the attraction for an extra electron is stronger and chlorine gains an electron more easily.', 'Klorin (3 petala) **lebih kecil** daripada bromin (4 petala). Petala valensnya **lebih dekat dengan nukleus**, jadi tarikan terhadap elektron tambahan lebih kuat dan klorin lebih mudah menerima elektron.']),

  q('b4_81', '4.5', 'refresh', ['4.5 Chlorine and Water', '4.5 Klorin dan Air'],
    ['Which equation shows chlorine reacting with water?', 'Persamaan manakah menunjukkan tindak balas klorin dengan air?'],
    [
      '`Cl₂ + H₂O ⇌ HCl + HOCl`',
      '`Cl₂ + H₂O → 2HCl + O₂`',
      '`Cl₂ + 2H₂O → 2HClO₂`',
      '`2Cl + H₂O → Cl₂O + H₂`',
    ],
    [
      ['Two acids are formed.', 'Dua asid terbentuk.'],
      ['One of them, HOCl, is the bleaching agent.', 'Salah satunya, HOCl, ialah agen peluntur.'],
    ],
    ['`Cl₂ + H₂O ⇌ HCl + HOCl`. Chlorine water contains **hydrochloric acid** and **hypochlorous(I) acid**, HOCl.', '`Cl₂ + H₂O ⇌ HCl + HOCl`. Air klorin mengandungi **asid hidroklorik** dan **asid hipoklorus(I)**, HOCl.']),

  q('b4_82', '4.5', 'refresh', ['4.5 Bleaching Agent', '4.5 Agen Peluntur'],
    ['A piece of blue litmus paper is dipped into chlorine water. It turns red, then **white**. Which substance makes it white?', 'Sekeping kertas litmus biru dicelup ke dalam air klorin. Ia menjadi merah, kemudian **putih**. Bahan manakah menjadikannya putih?'],
    [
      ['Hypochlorous(I) acid, HOCl', 'Asid hipoklorus(I), HOCl'],
      ['Hydrochloric acid, HCl', 'Asid hidroklorik, HCl'],
      ['Water, H₂O', 'Air, H₂O'],
      ['Oxygen gas, O₂', 'Gas oksigen, O₂'],
    ],
    [
      ['Both acids turn litmus red; only one bleaches.', 'Kedua-dua asid menukar litmus kepada merah; hanya satu meluntur.'],
      ['Household bleach contains the same kind of chemical.', 'Peluntur rumah mengandungi bahan kimia yang sama jenis.'],
    ],
    ['**HOCl** is the **bleaching agent**: it removes the colour of the litmus. Both acids first turn blue litmus red.', '**HOCl** ialah **agen peluntur**: ia menghilangkan warna litmus. Kedua-dua asid menukar litmus biru kepada merah terlebih dahulu.']),

  q('b4_83', '4.5', 'refresh', ['4.5 Halogen and Iron', '4.5 Halogen dan Besi'],
    ['Chlorine gas is passed over hot iron wool. What is the product?', 'Gas klorin dialirkan ke atas wul besi panas. Apakah hasilnya?'],
    [
      ['Iron(III) chloride, a brown solid', 'Ferum(III) klorida, pepejal perang'],
      ['Iron(II) oxide, a black solid', 'Ferum(II) oksida, pepejal hitam'],
      ['Iron(III) hydroxide, a brown precipitate', 'Ferum(III) hidroksida, mendakan perang'],
      ['Hydrogen chloride gas', 'Gas hidrogen klorida'],
    ],
    [
      ['`2Fe + 3Cl₂ → 2FeCl₃`', '`2Fe + 3Cl₂ → 2FeCl₃`'],
      ['Iron glows brightly as it reacts.', 'Besi berbara dengan terang semasa bertindak balas.'],
    ],
    ['`2Fe + 3Cl₂ → 2FeCl₃`. The iron wool **glows brightly** and a **brown solid, iron(III) chloride**, forms.', '`2Fe + 3Cl₂ → 2FeCl₃`. Wul besi **berbara dengan terang** dan **pepejal perang, ferum(III) klorida**, terbentuk.']),

  q('b4_84', '4.5', 'advance', ['4.5 Iron Wool Experiment', '4.5 Eksperimen Wul Besi'],
    ['**Diagram 1** shows the results when three halogens are passed over hot iron wool. Which halogen is **Y**?', '**Rajah 1** menunjukkan keputusan apabila tiga halogen dialirkan ke atas wul besi panas. Halogen manakah ialah **Y**?'],
    [
      ['Bromine', 'Bromin'],
      ['Chlorine', 'Klorin'],
      ['Iodine', 'Iodin'],
      ['Fluorine', 'Fluorin'],
    ],
    [
      ['The brighter the glow, the more reactive the halogen.', 'Semakin terang baranya, semakin reaktif halogen itu.'],
      ['Order of reactivity: Cl₂ > Br₂ > I₂.', 'Tertib kereaktifan: Cl₂ > Br₂ > I₂.'],
    ],
    ['Reactivity decreases down the group: **Cl₂ > Br₂ > I₂**. X glows very brightly (chlorine), **Y moderately (bromine)** and Z only dimly (iodine).', 'Kereaktifan berkurang menuruni kumpulan: **Cl₂ > Br₂ > I₂**. X berbara sangat terang (klorin), **Y sederhana (bromin)** dan Z malap (iodin).'],
    { figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Halogen', 'Halogen'), L('Observation', 'Pemerhatian')], rows: [
      ['X', L('Iron wool glows very brightly', 'Wul besi berbara sangat terang')],
      ['Y', L('Iron wool glows moderately', 'Wul besi berbara sederhana')],
      ['Z', L('Iron wool glows dimly', 'Wul besi berbara malap')],
    ] } }),

  q('b4_85', '4.5', 'refresh', ['4.5 Chlorine and Sodium Hydroxide', '4.5 Klorin dan Natrium Hidroksida'],
    ['Chlorine reacts with sodium hydroxide solution. Which products form?', 'Klorin bertindak balas dengan larutan natrium hidroksida. Apakah hasilnya?'],
    [
      ['Sodium chloride, sodium chlorate(I) and water', 'Natrium klorida, natrium klorat(I) dan air'],
      ['Sodium oxide and hydrogen chloride', 'Natrium oksida dan hidrogen klorida'],
      ['Sodium and hydrochloric acid', 'Natrium dan asid hidroklorik'],
      ['Sodium chloride and oxygen only', 'Natrium klorida dan oksigen sahaja'],
    ],
    [
      ['`Cl₂ + 2NaOH → NaCl + NaOCl + H₂O`', '`Cl₂ + 2NaOH → NaCl + NaOCl + H₂O`'],
      ['NaOCl is the active chemical in household bleach.', 'NaOCl ialah bahan aktif dalam peluntur rumah.'],
    ],
    ['`Cl₂ + 2NaOH → NaCl + NaOCl + H₂O`. The products are **sodium chloride**, **sodium chlorate(I)** (used as bleach) and **water**.', '`Cl₂ + 2NaOH → NaCl + NaOCl + H₂O`. Hasilnya ialah **natrium klorida**, **natrium klorat(I)** (digunakan sebagai peluntur) dan **air**.']),

  q('b4_86', '4.5', 'refresh', ['4.5 Ion Formed', '4.5 Ion yang Terbentuk'],
    ['When a halogen X reacts with a metal, which ion does X form?', 'Apabila halogen X bertindak balas dengan logam, ion apakah yang dibentuk oleh X?'],
    ['X⁻', 'X⁺', 'X²⁻', 'X⁷⁺'],
    [
      ['It has 7 valence electrons.', 'Ia ada 7 elektron valens.'],
      ['Gaining 1 electron gives a −1 charge.', 'Menerima 1 elektron memberi cas −1.'],
    ],
    ['A halogen atom **gains 1 electron** to complete its octet, forming a **halide ion, X⁻** (e.g. Cl⁻, Br⁻).', 'Atom halogen **menerima 1 elektron** untuk melengkapkan oktet, membentuk **ion halida, X⁻** (cth. Cl⁻, Br⁻).']),

  q('b4_87', '4.5', 'refresh', ['4.5 Safety with Halogens', '4.5 Keselamatan dengan Halogen'],
    ['Why must experiments with chlorine and bromine be done in a **fume chamber**?', 'Mengapakah eksperimen dengan klorin dan bromin mesti dijalankan dalam **kebuk wasap**?'],
    [
      ['Their vapours are toxic', 'Wapnya beracun'],
      ['They are flammable', 'Ia mudah terbakar'],
      ['They need a high temperature', 'Ia memerlukan suhu tinggi'],
      ['They react with glass', 'Ia bertindak balas dengan kaca'],
    ],
    [
      ['Breathing them in harms the lungs.', 'Menyedutnya membahayakan paru-paru.'],
      ['Chlorine was once used as a poison gas in war.', 'Klorin pernah digunakan sebagai gas beracun dalam peperangan.'],
    ],
    ['Halogen vapours are **toxic** and irritate the eyes and lungs, so they must be handled in a **fume chamber**.', 'Wap halogen **beracun** dan merengsakan mata serta paru-paru, jadi ia mesti dikendalikan dalam **kebuk wasap**.']),

  q('b4_88', '4.5', 'advance', ['4.5 Predicting Astatine', '4.5 Meramal Astatin'],
    ['Astatine is below iodine in Group 17. Which is a likely property of astatine?', 'Astatin berada di bawah iodin dalam Kumpulan 17. Manakah sifat astatin yang mungkin?'],
    [
      ['A dark solid that is less reactive than iodine', 'Pepejal gelap yang kurang reaktif daripada iodin'],
      ['A pale gas that is more reactive than fluorine', 'Gas pucat yang lebih reaktif daripada fluorin'],
      ['A liquid that forms At⁺ ions', 'Cecair yang membentuk ion At⁺'],
      ['A soft metal that floats on water', 'Logam lembut yang terapung di atas air'],
    ],
    [
      ['Colour gets darker and state goes gas → liquid → solid going down.', 'Warna semakin gelap dan keadaan berubah gas → cecair → pepejal menuruni kumpulan.'],
      ['Reactivity decreases going down.', 'Kereaktifan berkurang menuruni kumpulan.'],
    ],
    ['Following the trends, astatine should be a **dark solid**, with a higher melting point and **lower reactivity** than iodine. It would still form At⁻ ions.', 'Mengikut corak, astatin sepatutnya **pepejal gelap**, dengan takat lebur lebih tinggi dan **kereaktifan lebih rendah** daripada iodin. Ia tetap membentuk ion At⁻.']),

  q('b4_89', '4.5', 'refresh', ['4.5 Chlorine in Water Treatment', '4.5 Klorin dalam Rawatan Air'],
    ['Why is chlorine added to the water supply?', 'Mengapakah klorin ditambah ke dalam bekalan air?'],
    [
      ['To kill germs (bacteria) in the water', 'Untuk membunuh kuman (bakteria) dalam air'],
      ['To make the water taste sweeter', 'Untuk menjadikan air lebih manis'],
      ['To make the water hard', 'Untuk menjadikan air liat'],
      ['To remove the colour of tea', 'Untuk menghilangkan warna teh'],
    ],
    [
      ['HOCl attacks living microbes.', 'HOCl menyerang mikrob hidup.'],
      ['Swimming pools use it for the same reason.', 'Kolam renang menggunakannya atas sebab yang sama.'],
    ],
    ['Chlorine forms **HOCl** in water, which **kills bacteria and germs**. It is used to treat tap water and swimming pools.', 'Klorin membentuk **HOCl** dalam air, yang **membunuh bakteria dan kuman**. Ia digunakan untuk merawat air paip dan kolam renang.']),

  /* ======================= 4.6 Elements in a Period ======================= */
  q('b4_90', '4.6', 'refresh', ['4.6 Proton Number Across', '4.6 Nombor Proton Merentasi Kala'],
    ['Going **across** Period 3 from left to right, the proton number…', '**Merentasi** Kala 3 dari kiri ke kanan, nombor proton…'],
    [
      ['increases by one each time', 'bertambah satu setiap kali'],
      ['decreases by one each time', 'berkurang satu setiap kali'],
      ['stays the same', 'tidak berubah'],
      ['increases by eight each time', 'bertambah lapan setiap kali'],
    ],
    [
      ['Na is 11, Mg is 12, Al is 13…', 'Na ialah 11, Mg ialah 12, Al ialah 13…'],
      ['The table is arranged by proton number.', 'Jadual disusun mengikut nombor proton.'],
    ],
    ['Across Period 3 the proton number **increases by one** from Na (11) to Ar (18), and so does the number of valence electrons (1 → 8).', 'Merentasi Kala 3 nombor proton **bertambah satu** dari Na (11) hingga Ar (18), begitu juga bilangan elektron valens (1 → 8).']),

  q('b4_91', '4.6', 'refresh', ['4.6 Atomic Radius Across', '4.6 Jejari Atom Merentasi Kala'],
    ['How does the **atomic radius** change going across Period 3?', 'Bagaimanakah **jejari atom** berubah merentasi Kala 3?'],
    [
      ['It decreases', 'Berkurang'],
      ['It increases', 'Bertambah'],
      ['It stays the same', 'Tidak berubah'],
      ['It doubles', 'Menjadi dua kali ganda'],
    ],
    [
      ['All Period 3 atoms have 3 shells.', 'Semua atom Kala 3 ada 3 petala.'],
      ['More protons pull the same shells in tighter.', 'Lebih banyak proton menarik petala yang sama dengan lebih kuat.'],
    ],
    ['Across the period, the number of shells stays the same but the **number of protons increases**. The stronger nuclear attraction pulls the electrons closer, so the **atomic radius decreases**.', 'Merentasi kala, bilangan petala tetap tetapi **bilangan proton bertambah**. Tarikan nukleus yang lebih kuat menarik elektron lebih dekat, jadi **jejari atom berkurang**.']),

  q('b4_92', '4.6', 'refresh', ['4.6 Electronegativity Across', '4.6 Keelektronegatifan Merentasi Kala'],
    ['How does **electronegativity** change going across Period 3?', 'Bagaimanakah **keelektronegatifan** berubah merentasi Kala 3?'],
    [
      ['It increases', 'Bertambah'],
      ['It decreases', 'Berkurang'],
      ['It stays the same', 'Tidak berubah'],
      ['It increases, then decreases', 'Bertambah, kemudian berkurang'],
    ],
    [
      ['Electronegativity is the pull of a nucleus on bonding electrons.', 'Keelektronegatifan ialah tarikan nukleus terhadap elektron ikatan.'],
      ['Smaller atoms with more protons pull harder.', 'Atom lebih kecil dengan lebih banyak proton menarik lebih kuat.'],
    ],
    ['Atoms get smaller and the nuclear charge grows across the period, so the attraction for electrons is stronger: **electronegativity increases** from Na to Cl.', 'Atom menjadi lebih kecil dan cas nukleus bertambah merentasi kala, jadi tarikan terhadap elektron lebih kuat: **keelektronegatifan bertambah** dari Na hingga Cl.']),

  q('b4_93', '4.6', 'refresh', ['4.6 Metallic to Non-metallic', '4.6 Logam kepada Bukan Logam'],
    ['Going across Period 3, the elements change from…', 'Merentasi Kala 3, unsur berubah daripada…'],
    [
      ['metals → metalloid → non-metals', 'logam → separa logam → bukan logam'],
      ['non-metals → metalloid → metals', 'bukan logam → separa logam → logam'],
      ['gases → liquids → solids', 'gas → cecair → pepejal'],
      ['metals only', 'logam sahaja'],
    ],
    [
      ['Na, Mg, Al are on the left.', 'Na, Mg, Al berada di sebelah kiri.'],
      ['Silicon sits in the middle.', 'Silikon berada di tengah.'],
    ],
    ['Na, Mg and Al are **metals**; Si is a **metalloid**; P, S, Cl and Ar are **non-metals**.', 'Na, Mg dan Al ialah **logam**; Si ialah **separa logam**; P, S, Cl dan Ar ialah **bukan logam**.']),

  q('b4_94', '4.6', 'advance', ['4.6 Comparing Sodium and Chlorine', '4.6 Membandingkan Natrium dan Klorin'],
    ['**Diagram 1** shows the electron arrangements of sodium and chlorine atoms. Why is the chlorine atom **smaller**?', '**Rajah 1** menunjukkan susunan elektron atom natrium dan klorin. Mengapakah atom klorin **lebih kecil**?'],
    [
      ['Chlorine has more protons pulling the same three shells inward', 'Klorin ada lebih banyak proton yang menarik tiga petala yang sama ke dalam'],
      ['Chlorine has fewer shells', 'Klorin ada bilangan petala yang lebih sedikit'],
      ['Chlorine has fewer electrons', 'Klorin ada bilangan elektron yang lebih sedikit'],
      ['Chlorine is a gas', 'Klorin ialah gas'],
    ],
    [
      ['Count the shells in each atom.', 'Kira petala dalam setiap atom.'],
      ['Na has 11 protons; Cl has 17.', 'Na ada 11 proton; Cl ada 17.'],
    ],
    ['Both atoms have **3 shells**, but chlorine has **17 protons** against sodium\'s 11. The stronger attraction pulls chlorine\'s electrons closer, so its **atomic radius is smaller**.', 'Kedua-dua atom ada **3 petala**, tetapi klorin ada **17 proton** berbanding 11 bagi natrium. Tarikan yang lebih kuat menarik elektron klorin lebih dekat, jadi **jejari atomnya lebih kecil**.'],
    { figure: { kind: 'shells', items: [{ sym: 'Na', shells: [2, 8, 1] }, { sym: 'Cl', shells: [2, 8, 7] }] } }),

  q('b4_95', '4.6', 'refresh', ['4.6 Basic Oxide', '4.6 Oksida Bes'],
    ['Which oxide of a Period 3 element is **basic**?', 'Oksida unsur Kala 3 manakah bersifat **bes**?'],
    [
      ['Magnesium oxide, MgO', 'Magnesium oksida, MgO'],
      ['Sulphur dioxide, SO₂', 'Sulfur dioksida, SO₂'],
      ['Silicon dioxide, SiO₂', 'Silikon dioksida, SiO₂'],
      ['Aluminium oxide, Al₂O₃', 'Aluminium oksida, Al₂O₃'],
    ],
    [
      ['Metal oxides on the left are basic.', 'Oksida logam di sebelah kiri bersifat bes.'],
      ['Al₂O₃ is amphoteric, not basic only.', 'Al₂O₃ ialah amfoterik, bukan bes sahaja.'],
    ],
    ['**Na₂O and MgO** are **basic** oxides: they react with acids. Al₂O₃ is amphoteric; SiO₂, P₄O₁₀, SO₂ and Cl₂O₇ are acidic.', '**Na₂O dan MgO** ialah oksida **bes**: ia bertindak balas dengan asid. Al₂O₃ amfoterik; SiO₂, P₄O₁₀, SO₂ dan Cl₂O₇ berasid.']),

  q('b4_96', '4.6', 'refresh', ['4.6 Amphoteric Oxide', '4.6 Oksida Amfoterik'],
    ['An **amphoteric** oxide…', 'Oksida **amfoterik**…'],
    [
      ['reacts with both acids and alkalis', 'bertindak balas dengan asid dan alkali'],
      ['reacts with acids only', 'bertindak balas dengan asid sahaja'],
      ['reacts with alkalis only', 'bertindak balas dengan alkali sahaja'],
      ['does not react with acids or alkalis', 'tidak bertindak balas dengan asid atau alkali'],
    ],
    [
      ['**Ampho-** means "both".', '**Ampho-** bermaksud "kedua-dua".'],
      ['Aluminium oxide is the Period 3 example.', 'Aluminium oksida ialah contoh dalam Kala 3.'],
    ],
    ['An amphoteric oxide shows **both basic and acidic properties**: it reacts with **acids and with alkalis**. In Period 3 this is **aluminium oxide, Al₂O₃**.', 'Oksida amfoterik menunjukkan **sifat bes dan sifat asid**: ia bertindak balas dengan **asid dan alkali**. Dalam Kala 3 ialah **aluminium oksida, Al₂O₃**.']),

  q('b4_97', '4.6', 'refresh', ['4.6 Acidic Oxide', '4.6 Oksida Berasid'],
    ['Sulphur dioxide dissolves in water. What is the pH of the solution?', 'Sulfur dioksida dilarutkan dalam air. Berapakah pH larutan itu?'],
    [
      ['Below 7', 'Kurang daripada 7'],
      ['Exactly 7', 'Tepat 7'],
      ['Above 7', 'Melebihi 7'],
      ['Exactly 14', 'Tepat 14'],
    ],
    [
      ['Non-metal oxides are usually acidic.', 'Oksida bukan logam biasanya berasid.'],
      ['It forms sulphurous acid.', 'Ia membentuk asid sulfurus.'],
    ],
    ['SO₂ is an **acidic oxide**. It dissolves to form sulphurous acid, so the **pH is below 7**. This is one cause of acid rain.', 'SO₂ ialah **oksida berasid**. Ia larut membentuk asid sulfurus, jadi **pH kurang daripada 7**. Ini salah satu punca hujan asid.']),

  q('b4_98', '4.6', 'advance', ['4.6 Oxides Across Period 3', '4.6 Oksida Merentasi Kala 3'],
    ['**Diagram 1** shows the pH of solutions made from three oxides of Period 3 elements. Which oxide is **W**?', '**Rajah 1** menunjukkan pH larutan yang dihasilkan daripada tiga oksida unsur Kala 3. Oksida manakah ialah **W**?'],
    [
      ['Sodium oxide', 'Natrium oksida'],
      ['Sulphur dioxide', 'Sulfur dioksida'],
      ['Phosphorus(V) oxide', 'Fosforus(V) oksida'],
      ['Silicon dioxide', 'Silikon dioksida'],
    ],
    [
      ['pH 13 means a strong alkali.', 'pH 13 bermaksud alkali kuat.'],
      ['Which oxide dissolves to make NaOH?', 'Oksida manakah larut membentuk NaOH?'],
    ],
    ['A solution of **pH 13** is strongly alkaline, so W is a basic oxide that dissolves in water: **sodium oxide** (`Na₂O + H₂O → 2NaOH`). The pH 2 solutions come from acidic oxides.', 'Larutan **pH 13** beralkali kuat, jadi W ialah oksida bes yang larut dalam air: **natrium oksida** (`Na₂O + H₂O → 2NaOH`). Larutan pH 2 datang daripada oksida berasid.'],
    { figure: { kind: 'beakers', items: [
      { reading: 'pH 13', liquid: '#D9E9F5', label: L('Oxide W', 'Oksida W') },
      { reading: 'pH 2', liquid: '#F6E7D5', label: L('Oxide U', 'Oksida U') },
      { reading: 'pH 2', liquid: '#F6E7D5', label: L('Oxide V', 'Oksida V') },
    ] } }),

  q('b4_99', '4.6', 'refresh', ['4.6 Aluminium Oxide with Alkali', '4.6 Aluminium Oksida dengan Alkali'],
    ['Aluminium oxide is added to hot sodium hydroxide solution. What happens?', 'Aluminium oksida ditambah ke dalam larutan natrium hidroksida panas. Apakah yang berlaku?'],
    [
      ['It dissolves, showing it has acidic properties', 'Ia larut, menunjukkan ia mempunyai sifat asid'],
      ['Nothing; it only reacts with acids', 'Tiada; ia hanya bertindak balas dengan asid'],
      ['Hydrogen gas is given off', 'Gas hidrogen terbebas'],
      ['A blue precipitate forms', 'Mendakan biru terbentuk'],
    ],
    [
      ['Al₂O₃ is amphoteric.', 'Al₂O₃ ialah amfoterik.'],
      ['Reacting with an alkali is acidic behaviour.', 'Bertindak balas dengan alkali ialah sifat asid.'],
    ],
    ['Al₂O₃ is **amphoteric**. It dissolves in NaOH (showing **acidic** properties) and also in acids (showing **basic** properties).', 'Al₂O₃ ialah **amfoterik**. Ia larut dalam NaOH (menunjukkan sifat **asid**) dan juga dalam asid (menunjukkan sifat **bes**).']),

  q('b4_100', '4.6', 'refresh', ['4.6 Uses of Silicon', '4.6 Kegunaan Silikon'],
    ['Silicon is used to make microchips because it is a…', 'Silikon digunakan untuk membuat cip mikro kerana ia…'],
    [
      ['semiconductor', 'semikonduktor'],
      ['very good conductor like copper', 'konduktor sangat baik seperti kuprum'],
      ['very reactive metal', 'logam yang sangat reaktif'],
      ['noble gas', 'gas adi'],
    ],
    [
      ['Silicon is a metalloid.', 'Silikon ialah separa logam.'],
      ['It conducts electricity a little, and more when heated.', 'Ia mengkonduksi elektrik sedikit, dan lebih apabila dipanaskan.'],
    ],
    ['Silicon is a metalloid and a **semiconductor**: it conducts electricity weakly, and its conductivity can be controlled. It is used in **microchips, diodes and solar cells**.', 'Silikon ialah separa logam dan **semikonduktor**: ia mengkonduksi elektrik secara lemah, dan kekonduksiannya boleh dikawal. Ia digunakan dalam **cip mikro, diod dan sel suria**.']),

  q('b4_101', '4.6', 'advance', ['4.6 Positions in Period 3', '4.6 Kedudukan dalam Kala 3'],
    ['**Diagram 1** shows the positions of elements **E**, **F** and **G** in Period 3. Which statement is **correct**?', '**Rajah 1** menunjukkan kedudukan unsur **E**, **F** dan **G** dalam Kala 3. Pernyataan manakah yang **betul**?'],
    [
      ['The oxide of E is basic and the oxide of G is acidic', 'Oksida E bersifat bes dan oksida G berasid'],
      ['E has the smallest atomic radius', 'E mempunyai jejari atom paling kecil'],
      ['G is a metal', 'G ialah logam'],
      ['F has the highest electronegativity', 'F mempunyai keelektronegatifan paling tinggi'],
    ],
    [
      ['E is in Group 2, F in Group 13, G in Group 16.', 'E dalam Kumpulan 2, F dalam Kumpulan 13, G dalam Kumpulan 16.'],
      ['Oxides change from basic to acidic across the period.', 'Oksida berubah daripada bes kepada berasid merentasi kala.'],
    ],
    ['E (Mg, Group 2) is a metal with a **basic** oxide; F (Al) has an amphoteric oxide; G (S, Group 16) is a non-metal with an **acidic** oxide. E is the largest atom and G the most electronegative.', 'E (Mg, Kumpulan 2) ialah logam dengan oksida **bes**; F (Al) mempunyai oksida amfoterik; G (S, Kumpulan 16) ialah bukan logam dengan oksida **berasid**. E atom paling besar dan G paling elektronegatif.'],
    { figure: { kind: 'ptable', periods: 3, marks: [{ g: 2, p: 3, label: 'E' }, { g: 13, p: 3, label: 'F' }, { g: 16, p: 3, label: 'G' }] } }),

  q('b4_102', '4.6', 'refresh', ['4.6 Electrical Conductivity Across', '4.6 Kekonduksian Elektrik Merentasi Kala'],
    ['Which Period 3 element is a **poor conductor** of electricity?', 'Unsur Kala 3 manakah **konduktor elektrik yang lemah**?'],
    [
      ['Sulphur', 'Sulfur'],
      ['Sodium', 'Natrium'],
      ['Magnesium', 'Magnesium'],
      ['Aluminium', 'Aluminium'],
    ],
    [
      ['Metals conduct electricity well.', 'Logam mengkonduksi elektrik dengan baik.'],
      ['Non-metals on the right do not.', 'Bukan logam di sebelah kanan tidak.'],
    ],
    ['**Sulphur** is a non-metal and does not conduct electricity. Na, Mg and Al are metals with free electrons, so they conduct well.', '**Sulfur** ialah bukan logam dan tidak mengkonduksi elektrik. Na, Mg dan Al ialah logam dengan elektron bebas, jadi ia konduktor yang baik.']),

  q('b4_103', '4.6', 'refresh', ['4.6 Number of Shells in a Period', '4.6 Bilangan Petala dalam Kala'],
    ['All elements in **Period 3** have the same…', 'Semua unsur dalam **Kala 3** mempunyai…'],
    [
      ['number of shells occupied with electrons', 'bilangan petala berisi elektron yang sama'],
      ['number of valence electrons', 'bilangan elektron valens yang sama'],
      ['chemical properties', 'sifat kimia yang sama'],
      ['atomic radius', 'jejari atom yang sama'],
    ],
    [
      ['Period number = number of shells.', 'Nombor kala = bilangan petala.'],
      ['Valence electrons change across the period.', 'Elektron valens berubah merentasi kala.'],
    ],
    ['All Period 3 atoms have **three shells** occupied with electrons. Their valence electrons go from 1 to 8, so their properties change gradually.', 'Semua atom Kala 3 ada **tiga petala** berisi elektron. Elektron valensnya berubah dari 1 hingga 8, jadi sifatnya berubah secara beransur-ansur.']),

  q('b4_104', '4.6', 'advance', ['4.6 Most Electronegative', '4.6 Paling Elektronegatif'],
    ['Which Period 3 element has the **highest electronegativity**?', 'Unsur Kala 3 manakah mempunyai **keelektronegatifan paling tinggi**?'],
    [
      ['Chlorine', 'Klorin'],
      ['Sodium', 'Natrium'],
      ['Argon', 'Argon'],
      ['Silicon', 'Silikon'],
    ],
    [
      ['Electronegativity increases across the period.', 'Keelektronegatifan bertambah merentasi kala.'],
      ['Argon does not form bonds, so it is usually left out.', 'Argon tidak membentuk ikatan, jadi biasanya tidak diambil kira.'],
    ],
    ['Electronegativity increases across the period, so **chlorine** has the highest. Argon is a noble gas and does not normally form bonds, so it is not given a value.', 'Keelektronegatifan bertambah merentasi kala, jadi **klorin** paling tinggi. Argon ialah gas adi dan biasanya tidak membentuk ikatan, jadi tiada nilai diberikan.']),

  /* ======================= 4.7 Transition Elements ======================= */
  q('b4_105', '4.7', 'refresh', ['4.7 Position', '4.7 Kedudukan'],
    ['Which element is a **transition element**?', 'Unsur manakah ialah **unsur peralihan**?'],
    [
      ['Copper', 'Kuprum'],
      ['Calcium', 'Kalsium'],
      ['Aluminium', 'Aluminium'],
      ['Sulphur', 'Sulfur'],
    ],
    [
      ['Transition elements are in Groups 3–12.', 'Unsur peralihan berada dalam Kumpulan 3–12.'],
      ['Calcium is Group 2 and aluminium is Group 13.', 'Kalsium dalam Kumpulan 2 dan aluminium dalam Kumpulan 13.'],
    ],
    ['**Copper** is in Group 11, a transition element. Calcium (Group 2), aluminium (Group 13) and sulphur (Group 16) are not.', '**Kuprum** berada dalam Kumpulan 11, iaitu unsur peralihan. Kalsium (Kumpulan 2), aluminium (Kumpulan 13) dan sulfur (Kumpulan 16) bukan.']),

  q('b4_106', '4.7', 'refresh', ['4.7 Physical Properties', '4.7 Sifat Fizik'],
    ['Which is a physical property of transition elements?', 'Manakah sifat fizik unsur peralihan?'],
    [
      ['High melting points and high density', 'Takat lebur tinggi dan ketumpatan tinggi'],
      ['Low melting points and low density', 'Takat lebur rendah dan ketumpatan rendah'],
      ['Soft enough to cut with a knife', 'Cukup lembut untuk dipotong dengan pisau'],
      ['Poor conductors of electricity', 'Konduktor elektrik yang lemah'],
    ],
    [
      ['Iron and copper are used for buildings and wires.', 'Besi dan kuprum digunakan untuk bangunan dan wayar.'],
      ['Compare with soft Group 1 metals.', 'Bandingkan dengan logam Kumpulan 1 yang lembut.'],
    ],
    ['Transition elements are hard, with **high melting points**, **high density** and good electrical conductivity, unlike the soft Group 1 metals.', 'Unsur peralihan keras, dengan **takat lebur tinggi**, **ketumpatan tinggi** dan kekonduksian elektrik yang baik, tidak seperti logam Kumpulan 1 yang lembut.']),

  q('b4_107', '4.7', 'refresh', ['4.7 Oxidation Numbers', '4.7 Nombor Pengoksidaan'],
    ['Iron forms FeO and Fe₂O₃. This shows that transition elements…', 'Besi membentuk FeO dan Fe₂O₃. Ini menunjukkan bahawa unsur peralihan…'],
    [
      ['have more than one oxidation number', 'mempunyai lebih daripada satu nombor pengoksidaan'],
      ['act as catalysts', 'bertindak sebagai mangkin'],
      ['form complex ions', 'membentuk ion kompleks'],
      ['have low melting points', 'mempunyai takat lebur rendah'],
    ],
    [
      ['Work out the charge on iron in each oxide.', 'Hitung cas besi dalam setiap oksida.'],
      ['FeO has Fe²⁺; Fe₂O₃ has Fe³⁺.', 'FeO ada Fe²⁺; Fe₂O₃ ada Fe³⁺.'],
    ],
    ['Iron is **+2** in FeO and **+3** in Fe₂O₃. Transition elements can have **more than one oxidation number**.', 'Besi ialah **+2** dalam FeO dan **+3** dalam Fe₂O₃. Unsur peralihan boleh mempunyai **lebih daripada satu nombor pengoksidaan**.']),

  q('b4_108', '4.7', 'refresh', ['4.7 Coloured Ions', '4.7 Ion Berwarna'],
    ['**Diagram 1** shows solutions of three transition element compounds. What is the colour of the iron(II) sulphate solution, **X**?', '**Rajah 1** menunjukkan larutan tiga sebatian unsur peralihan. Apakah warna larutan ferum(II) sulfat, **X**?'],
    [
      ['Pale green', 'Hijau pucat'],
      ['Blue', 'Biru'],
      ['Purple', 'Ungu'],
      ['Colourless', 'Tidak berwarna'],
    ],
    [
      ['Fe²⁺ ions are pale green.', 'Ion Fe²⁺ berwarna hijau pucat.'],
      ['Fe³⁺ is yellow-brown and Cu²⁺ is blue.', 'Fe³⁺ berwarna perang kekuningan dan Cu²⁺ biru.'],
    ],
    ['**Fe²⁺** ions are **pale green**. Transition element ions are usually coloured: Cu²⁺ is blue and Fe³⁺ is yellowish-brown.', 'Ion **Fe²⁺** berwarna **hijau pucat**. Ion unsur peralihan biasanya berwarna: Cu²⁺ biru dan Fe³⁺ perang kekuningan.'],
    { figure: { kind: 'beakers', items: [
      { liquid: '#CFE8C4', label: L('X: FeSO₄', 'X: FeSO₄') },
      { liquid: '#9CC8EE', label: L('CuSO₄', 'CuSO₄') },
      { liquid: '#E7C27A', label: L('FeCl₃', 'FeCl₃') },
    ] } }),

  q('b4_109', '4.7', 'refresh', ['4.7 Colour of Copper(II)', '4.7 Warna Kuprum(II)'],
    ['What is the colour of copper(II) sulphate solution?', 'Apakah warna larutan kuprum(II) sulfat?'],
    [
      ['Blue', 'Biru'],
      ['Pale green', 'Hijau pucat'],
      ['Colourless', 'Tidak berwarna'],
      ['Orange', 'Jingga'],
    ],
    [
      ['Cu²⁺ ions give the colour.', 'Ion Cu²⁺ memberi warna.'],
      ['The solid crystals are also this colour.', 'Kristal pepejalnya juga berwarna sama.'],
    ],
    ['Cu²⁺ ions make copper(II) sulphate solution **blue**.', 'Ion Cu²⁺ menjadikan larutan kuprum(II) sulfat **biru**.']),

  q('b4_110', '4.7', 'advance', ['4.7 Colourless Compound', '4.7 Sebatian Tidak Berwarna'],
    ['Which solution is **colourless**?', 'Larutan manakah **tidak berwarna**?'],
    [
      ['Zinc sulphate', 'Zink sulfat'],
      ['Copper(II) sulphate', 'Kuprum(II) sulfat'],
      ['Iron(III) chloride', 'Ferum(III) klorida'],
      ['Potassium manganate(VII)', 'Kalium manganat(VII)'],
    ],
    [
      ['Not every compound of the middle block is coloured.', 'Bukan semua sebatian blok tengah berwarna.'],
      ['Zn²⁺ ions are colourless.', 'Ion Zn²⁺ tidak berwarna.'],
    ],
    ['**Zinc sulphate** is colourless because Zn²⁺ ions are colourless. CuSO₄ is blue, FeCl₃ yellowish-brown and KMnO₄ purple.', '**Zink sulfat** tidak berwarna kerana ion Zn²⁺ tidak berwarna. CuSO₄ biru, FeCl₃ perang kekuningan dan KMnO₄ ungu.']),

  q('b4_111', '4.7', 'refresh', ['4.7 Catalysts', '4.7 Mangkin'],
    ['What does a **catalyst** do?', 'Apakah fungsi **mangkin**?'],
    [
      ['Speeds up a reaction without being used up', 'Mempercepat tindak balas tanpa digunakan'],
      ['Slows down a reaction', 'Memperlahankan tindak balas'],
      ['Increases the amount of product formed', 'Menambah kuantiti hasil yang terbentuk'],
      ['Is used up as the reaction happens', 'Digunakan semasa tindak balas berlaku'],
    ],
    [
      ['It is chemically unchanged at the end.', 'Ia tidak berubah secara kimia pada akhir tindak balas.'],
      ['It does not change the amount of product.', 'Ia tidak mengubah kuantiti hasil.'],
    ],
    ['A catalyst **increases the rate of reaction** and is **chemically unchanged** at the end. Many transition elements and their compounds are good catalysts.', 'Mangkin **meningkatkan kadar tindak balas** dan **tidak berubah secara kimia** pada akhirnya. Banyak unsur peralihan dan sebatiannya mangkin yang baik.']),

  q('b4_112', '4.7', 'refresh', ['4.7 Contact Process', '4.7 Proses Sentuh'],
    ['Which catalyst is used in the **Contact Process** to make sulphuric acid?', 'Mangkin manakah digunakan dalam **Proses Sentuh** untuk menghasilkan asid sulfurik?'],
    [
      ['Vanadium(V) oxide, V₂O₅', 'Vanadium(V) oksida, V₂O₅'],
      ['Iron, Fe', 'Ferum, Fe'],
      ['Platinum, Pt', 'Platinum, Pt'],
      ['Nickel, Ni', 'Nikel, Ni'],
    ],
    [
      ['Iron is for the Haber Process.', 'Besi untuk Proses Haber.'],
      ['The catalyst is an oxide of a transition element.', 'Mangkin itu ialah oksida unsur peralihan.'],
    ],
    ['The Contact Process uses **vanadium(V) oxide, V₂O₅**, to speed up `2SO₂ + O₂ ⇌ 2SO₃`.', 'Proses Sentuh menggunakan **vanadium(V) oksida, V₂O₅**, untuk mempercepat `2SO₂ + O₂ ⇌ 2SO₃`.']),

  q('b4_113', '4.7', 'refresh', ['4.7 Ostwald Process', '4.7 Proses Ostwald'],
    ['Which catalyst is used in the **Ostwald Process** to make nitric acid?', 'Mangkin manakah digunakan dalam **Proses Ostwald** untuk menghasilkan asid nitrik?'],
    [
      ['Platinum', 'Platinum'],
      ['Iron', 'Ferum'],
      ['Vanadium(V) oxide', 'Vanadium(V) oksida'],
      ['Nickel', 'Nikel'],
    ],
    [
      ['Ammonia is oxidised over a precious metal gauze.', 'Ammonia dioksidakan di atas kasa logam berharga.'],
      ['It is the same metal used in car catalytic converters.', 'Ia logam yang sama dalam penukar mangkin kereta.'],
    ],
    ['The Ostwald Process uses a **platinum** gauze to oxidise ammonia to nitrogen monoxide, the first step to making nitric acid.', 'Proses Ostwald menggunakan kasa **platinum** untuk mengoksidakan ammonia kepada nitrogen monoksida, langkah pertama penghasilan asid nitrik.']),

  q('b4_114', '4.7', 'refresh', ['4.7 Making Margarine', '4.7 Penghasilan Marjerin'],
    ['Which catalyst is used to **harden vegetable oil** into margarine?', 'Mangkin manakah digunakan untuk **mengeraskan minyak sayuran** menjadi marjerin?'],
    [
      ['Nickel', 'Nikel'],
      ['Platinum', 'Platinum'],
      ['Iron', 'Ferum'],
      ['Copper', 'Kuprum'],
    ],
    [
      ['Hydrogen is added to the oil (hydrogenation).', 'Hidrogen ditambah kepada minyak (penghidrogenan).'],
      ['The catalyst is a silvery transition metal in Group 10.', 'Mangkin itu logam peralihan keperakan dalam Kumpulan 10.'],
    ],
    ['**Nickel** catalyses the **hydrogenation** of vegetable oil: hydrogen is added to make it solid margarine.', '**Nikel** memangkinkan **penghidrogenan** minyak sayuran: hidrogen ditambah untuk menjadikannya marjerin pepejal.']),

  q('b4_115', '4.7', 'advance', ['4.7 Catalysts in Industry', '4.7 Mangkin dalam Industri'],
    ['**Diagram 1** shows three industrial processes. Which catalysts are **P**, **Q** and **R**?', '**Rajah 1** menunjukkan tiga proses industri. Apakah mangkin **P**, **Q** dan **R**?'],
    [
      ['P: iron · Q: vanadium(V) oxide · R: platinum', 'P: ferum · Q: vanadium(V) oksida · R: platinum'],
      ['P: platinum · Q: iron · R: vanadium(V) oxide', 'P: platinum · Q: ferum · R: vanadium(V) oksida'],
      ['P: vanadium(V) oxide · Q: platinum · R: iron', 'P: vanadium(V) oksida · Q: platinum · R: ferum'],
      ['P: nickel · Q: iron · R: platinum', 'P: nikel · Q: ferum · R: platinum'],
    ],
    [
      ['Haber (ammonia) uses iron.', 'Haber (ammonia) menggunakan ferum.'],
      ['Contact (sulphuric acid) uses V₂O₅; Ostwald (nitric acid) uses platinum.', 'Sentuh (asid sulfurik) menggunakan V₂O₅; Ostwald (asid nitrik) menggunakan platinum.'],
    ],
    ['Haber Process → **iron**; Contact Process → **vanadium(V) oxide**; Ostwald Process → **platinum**.', 'Proses Haber → **ferum**; Proses Sentuh → **vanadium(V) oksida**; Proses Ostwald → **platinum**.'],
    { figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Process', 'Proses'), L('Product', 'Hasil'), L('Catalyst', 'Mangkin')], rows: [
      [L('Haber', 'Haber'), L('Ammonia', 'Ammonia'), 'P'],
      [L('Contact', 'Sentuh'), L('Sulphuric acid', 'Asid sulfurik'), 'Q'],
      [L('Ostwald', 'Ostwald'), L('Nitric acid', 'Asid nitrik'), 'R'],
    ] } }),

  q('b4_116', '4.7', 'refresh', ['4.7 Complex Ions', '4.7 Ion Kompleks'],
    ['Which is an example of a **complex ion**?', 'Manakah contoh **ion kompleks**?'],
    [
      ['[Cu(NH₃)₄]²⁺', '[Cu(NH₃)₄]²⁺'],
      ['Na⁺', 'Na⁺'],
      ['Cl⁻', 'Cl⁻'],
      ['SO₄²⁻', 'SO₄²⁻'],
    ],
    [
      ['A complex ion has a central metal ion surrounded by other molecules or ions.', 'Ion kompleks mempunyai ion logam di tengah yang dikelilingi molekul atau ion lain.'],
      ['Copper(II) ions with ammonia form a dark blue one.', 'Ion kuprum(II) dengan ammonia membentuk ion biru tua.'],
    ],
    ['**[Cu(NH₃)₄]²⁺** is a complex ion: a central Cu²⁺ ion bonded to four NH₃ molecules. It gives the dark blue solution when excess ammonia is added to Cu²⁺.', '**[Cu(NH₃)₄]²⁺** ialah ion kompleks: ion Cu²⁺ di tengah terikat kepada empat molekul NH₃. Ia memberi larutan biru tua apabila ammonia berlebihan ditambah kepada Cu²⁺.']),

  q('b4_117', '4.7', 'refresh', ['4.7 Uses in Jewellery', '4.7 Kegunaan dalam Barang Kemas'],
    ['Why are gold and platinum used to make **jewellery**?', 'Mengapakah emas dan platinum digunakan untuk membuat **barang kemas**?'],
    [
      ['They are shiny and do not corrode easily', 'Ia berkilat dan tidak mudah terkakis'],
      ['They react quickly with air', 'Ia cepat bertindak balas dengan udara'],
      ['They are soft and float on water', 'Ia lembut dan terapung di atas air'],
      ['They are coloured compounds', 'Ia sebatian berwarna'],
    ],
    [
      ['Jewellery must stay bright for years.', 'Barang kemas mesti kekal berkilat bertahun-tahun.'],
      ['These metals are very unreactive.', 'Logam ini sangat tidak reaktif.'],
    ],
    ['Gold and platinum are **shiny**, **attractive** and **very unreactive**, so they **do not tarnish or corrode**.', 'Emas dan platinum **berkilat**, **menarik** dan **sangat tidak reaktif**, jadi ia **tidak pudar atau terkakis**.']),

  q('b4_118', '4.7', 'advance', ['4.7 Spot the Transition Element', '4.7 Kenal Pasti Unsur Peralihan'],
    ['**Diagram 1** shows four elements in the Periodic Table. Which one is a **transition element**?', '**Rajah 1** menunjukkan empat unsur dalam Jadual Berkala. Manakah **unsur peralihan**?'],
    ['T', 'Q', 'R', 'S'],
    [
      ['Transition elements are in the middle block (Groups 3–12).', 'Unsur peralihan berada di blok tengah (Kumpulan 3–12).'],
      ['Only one marked element sits in that block.', 'Hanya satu unsur bertanda berada dalam blok itu.'],
    ],
    ['**T** is in **Group 8, Period 4**, in the middle block, so it is a transition element (iron). Q (Group 2), R (Group 13) and S (Group 17) are not.', '**T** berada dalam **Kumpulan 8, Kala 4**, di blok tengah, jadi ia unsur peralihan (ferum). Q (Kumpulan 2), R (Kumpulan 13) dan S (Kumpulan 17) bukan.'],
    { figure: { kind: 'ptable', periods: 4, shadeGroups: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], marks: [{ g: 8, p: 4, label: 'T' }, { g: 2, p: 3, label: 'Q' }, { g: 13, p: 2, label: 'R' }, { g: 17, p: 4, label: 'S' }] } }),

  q('b4_119', '4.7', 'refresh', ['4.7 Iron in the Haber Process', '4.7 Besi dalam Proses Haber'],
    ['What is the role of iron in the Haber Process, `N₂ + 3H₂ ⇌ 2NH₃`?', 'Apakah peranan besi dalam Proses Haber, `N₂ + 3H₂ ⇌ 2NH₃`?'],
    [
      ['It is a catalyst that speeds up the production of ammonia', 'Ia mangkin yang mempercepat penghasilan ammonia'],
      ['It is a reactant that forms iron nitride', 'Ia bahan tindak balas yang membentuk ferum nitrida'],
      ['It removes water from the gases', 'Ia menyingkirkan air daripada gas'],
      ['It increases the amount of ammonia at equilibrium', 'Ia menambah kuantiti ammonia pada keseimbangan'],
    ],
    [
      ['A catalyst is not used up.', 'Mangkin tidak digunakan.'],
      ['A catalyst does not change how much product forms, only how fast.', 'Mangkin tidak mengubah kuantiti hasil, hanya kelajuan.'],
    ],
    ['Iron is a **catalyst**: it speeds up the reaction between nitrogen and hydrogen and is not used up. It does not change the amount of ammonia at equilibrium.', 'Besi ialah **mangkin**: ia mempercepat tindak balas antara nitrogen dan hidrogen dan tidak digunakan. Ia tidak mengubah kuantiti ammonia pada keseimbangan.']),
])

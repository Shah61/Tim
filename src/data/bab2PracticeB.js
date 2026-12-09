import { L } from './dsl.js'
import { q, RAM } from './bab2q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 2 — SUBTOPIC PRACTICE (part B)
   2.3 Atomic Structure: b2_45 – b2_59
   2.4 Isotopes and Its Uses: b2_60 – b2_74
   ================================================================ */

const TAB = L('Table 1', 'Jadual 1')
const NEUT = L('Neutrons = nucleon number − proton number', 'Neutron = nombor nukleon − nombor proton')

export const BAB2_PRACTICE_B = Object.fromEntries([
  /* ===================== 2.3 Atomic Structure ===================== */
  q('b2_45', '2.3', 'refresh', ['2.3 Proton Number', '2.3 Nombor Proton'],
    ['What is the **proton number** of an atom?', 'Apakah **nombor proton** sesuatu atom?'],
    [
      ['The number of protons in the nucleus', 'Bilangan proton di dalam nukleus'],
      ['The number of protons and neutrons in the nucleus', 'Jumlah bilangan proton dan neutron di dalam nukleus'],
      ['The number of electrons in the outermost shell', 'Bilangan elektron di dalam petala terluar'],
      ['The number of neutrons in the nucleus', 'Bilangan neutron di dalam nukleus'],
    ],
    [
      ['The name tells you what is counted.', 'Namanya memberitahu apa yang dikira.'],
      ['Protons + neutrons is a different number.', 'Proton + neutron ialah nombor lain.'],
    ],
    ['The proton number is the **number of protons in the nucleus**. Protons + neutrons is the nucleon number. Each element has its own proton number: sodium is 11 and chlorine is 17.', 'Nombor proton ialah **bilangan proton di dalam nukleus**. Proton + neutron ialah nombor nukleon. Setiap unsur mempunyai nombor proton tersendiri: natrium 11 dan klorin 17.']),

  q('b2_46', '2.3', 'refresh', ['2.3 Nucleon Number', '2.3 Nombor Nukleon'],
    ['An aluminium atom has **13 protons** and **14 neutrons**. What is its nucleon number?', 'Atom aluminium mempunyai **13 proton** dan **14 neutron**. Apakah nombor nukleonnya?'],
    ['27', '13', '14', '1'],
    [
      ['Nucleon number counts every particle in the nucleus.', 'Nombor nukleon mengira semua zarah di dalam nukleus.'],
      ['Add the protons and the neutrons.', 'Tambahkan proton dan neutron.'],
    ],
    ['Nucleon number = 13 + 14 = **27**. 13 is the proton number and 14 is the number of neutrons; 1 is their difference, which has no meaning here.', 'Nombor nukleon = 13 + 14 = **27**. 13 ialah nombor proton dan 14 ialah bilangan neutron; 1 ialah bezanya, yang tiada makna di sini.'],
    {
      math: [{ expr: L('Nucleon number = proton number + number of neutrons', 'Nombor nukleon = nombor proton + bilangan neutron') }],
      work: [{ label: L('Add', 'Tambah'), expr: L('Nucleon number = 13 + 14 = 27', 'Nombor nukleon = 13 + 14 = 27') }],
    }),

  q('b2_47', '2.3', 'advance', ['2.3 Neutrons and Electrons', '2.3 Neutron dan Elektron'],
    ['The nucleon number of a potassium atom is **39**. It has **19 protons**. How many **electrons** and **neutrons** does it have?', 'Nombor nukleon atom kalium ialah **39**. Atom ini mempunyai **19 proton**. Berapakah bilangan **elektron** dan **neutron**nya?'],
    [
      ['19 electrons and 20 neutrons', '19 elektron dan 20 neutron'],
      ['20 electrons and 19 neutrons', '20 elektron dan 19 neutron'],
      ['19 electrons and 39 neutrons', '19 elektron dan 39 neutron'],
      ['39 electrons and 20 neutrons', '39 elektron dan 20 neutron'],
    ],
    [
      ['A neutral atom has as many electrons as protons.', 'Atom neutral mempunyai bilangan elektron sama dengan proton.'],
      ['Neutrons = 39 − 19.', 'Neutron = 39 − 19.'],
    ],
    ['Electrons = protons = **19**, because the atom is neutral. Neutrons = 39 − 19 = **20**. 39 is the nucleon number, so it is neither the electrons nor the neutrons.', 'Elektron = proton = **19**, kerana atom neutral. Neutron = 39 − 19 = **20**. 39 ialah nombor nukleon, jadi bukan bilangan elektron atau neutron.'],
    {
      math: [{ expr: NEUT }],
      work: [
        { label: L('Electrons = protons', 'Elektron = proton'), expr: L('Electrons = 19', 'Elektron = 19') },
        { label: L('Subtract', 'Tolak'), expr: L('Neutrons = 39 − 19 = 20', 'Neutron = 39 − 19 = 20') },
      ],
    }),

  q('b2_48', '2.3', 'advance', ['2.3 Standard Representation', '2.3 Perwakilan Piawai'],
    ['**Diagram 1** shows the standard representation of a fluorine atom. How many **electrons** and **neutrons** does it have?', '**Rajah 1** menunjukkan perwakilan piawai atom fluorin. Berapakah bilangan **elektron** dan **neutron**nya?'],
    [
      ['9 electrons and 10 neutrons', '9 elektron dan 10 neutron'],
      ['9 electrons and 9 neutrons', '9 elektron dan 9 neutron'],
      ['10 electrons and 9 neutrons', '10 elektron dan 9 neutron'],
      ['9 electrons and 19 neutrons', '9 elektron dan 19 neutron'],
    ],
    [
      ['The top number is the nucleon number; the bottom number is the proton number.', 'Nombor atas ialah nombor nukleon; nombor bawah ialah nombor proton.'],
      ['Neutrons = 19 − 9.', 'Neutron = 19 − 9.'],
    ],
    ['Proton number 9, so **9 electrons**. Neutrons = 19 − 9 = **10**. Saying "9 neutrons" copies the proton number; 19 is the nucleon number.', 'Nombor proton 9, jadi **9 elektron**. Neutron = 19 − 9 = **10**. "9 neutron" menyalin nombor proton; 19 ialah nombor nukleon.'],
    {
      figure: { kind: 'nuclide', items: [{ A: 19, Z: 9, sym: 'F' }] },
      math: [{ expr: NEUT }],
      work: [
        { label: L('Read the bottom number', 'Baca nombor bawah'), expr: L('Protons = electrons = 9', 'Proton = elektron = 9') },
        { label: L('Subtract', 'Tolak'), expr: L('Neutrons = 19 − 9 = 10', 'Neutron = 19 − 9 = 10') },
      ],
    }),

  q('b2_49', '2.3', 'advance', ['2.3 Nucleon Number', '2.3 Nombor Nukleon'],
    ['The nucleus of atom Y has a charge of **+4** and contains **5 neutrons**. What is the nucleon number of Y?', 'Nukleus atom Y bercas **+4** dan mengandungi **5 neutron**. Apakah nombor nukleon Y?'],
    ['9', '4', '5', '1'],
    [
      ['Only protons carry charge in the nucleus: +4 means 4 protons.', 'Hanya proton bercas di dalam nukleus: +4 bermaksud 4 proton.'],
      ['Add the protons and neutrons.', 'Tambahkan proton dan neutron.'],
    ],
    ['A charge of +4 means **4 protons** (neutrons are neutral). Nucleon number = 4 + 5 = **9**. 4 is the proton number and 5 is the number of neutrons.', 'Cas +4 bermaksud **4 proton** (neutron tidak bercas). Nombor nukleon = 4 + 5 = **9**. 4 ialah nombor proton dan 5 ialah bilangan neutron.'],
    {
      work: [
        { label: L('Charge gives the protons', 'Cas memberi bilangan proton'), expr: L('+4 → 4 protons', '+4 → 4 proton') },
        { label: L('Add the neutrons', 'Tambah neutron'), expr: L('Nucleon number = 4 + 5 = 9', 'Nombor nukleon = 4 + 5 = 9') },
      ],
    }),

  q('b2_50', '2.3', 'advance', ['2.3 Ions', '2.3 Ion'],
    ['The standard representation of an oxygen atom is ¹⁶₈O. It **gains electrons** to form the oxide ion **O²⁻**. How many electrons does O²⁻ have?', 'Perwakilan piawai atom oksigen ialah ¹⁶₈O. Atom ini **menerima elektron** untuk membentuk ion oksida **O²⁻**. Berapakah bilangan elektron dalam O²⁻?'],
    ['10', '8', '6', '16'],
    [
      ['An oxygen atom has 8 electrons.', 'Atom oksigen mempunyai 8 elektron.'],
      ['A 2− charge means 2 extra electrons.', 'Cas 2− bermaksud 2 elektron tambahan.'],
    ],
    ['The atom has 8 electrons and gains **2** to become O²⁻, so it has **10 electrons**. A negative ion has more electrons than protons; 6 would be losing electrons, and 16 is the nucleon number.', 'Atom mempunyai 8 elektron dan menerima **2** untuk menjadi O²⁻, jadi ia mempunyai **10 elektron**. Ion negatif mempunyai lebih elektron daripada proton; 6 bermaksud kehilangan elektron, dan 16 ialah nombor nukleon.'],
    {
      work: [
        { label: L('Electrons in the atom', 'Elektron dalam atom'), expr: L('Proton number 8 → 8 electrons', 'Nombor proton 8 → 8 elektron') },
        { label: L('Add 2 electrons', 'Tambah 2 elektron'), expr: L('O²⁻: 8 + 2 = 10 electrons', 'O²⁻: 8 + 2 = 10 elektron') },
      ],
    }),

  q('b2_51', '2.3', 'advance', ['2.3 Standard Representation', '2.3 Perwakilan Piawai'],
    ['An atom of element W has **3 electrons** and **4 neutrons**. What is its standard representation?', 'Atom unsur W mempunyai **3 elektron** dan **4 neutron**. Apakah perwakilan piawainya?'],
    ['⁷₃W', '⁴₃W', '³₇W', '⁷₄W'],
    [
      ['Protons = electrons = 3 (proton number, written at the bottom).', 'Proton = elektron = 3 (nombor proton, ditulis di bawah).'],
      ['Nucleon number = 3 + 4, written at the top.', 'Nombor nukleon = 3 + 4, ditulis di atas.'],
    ],
    ['Proton number = 3 (bottom) and nucleon number = 3 + 4 = 7 (top), so it is **⁷₃W**. ⁴₃W uses the neutrons as the top number, and ³₇W puts the numbers the wrong way round.', 'Nombor proton = 3 (bawah) dan nombor nukleon = 3 + 4 = 7 (atas), jadi **⁷₃W**. ⁴₃W menggunakan bilangan neutron di atas, dan ³₇W terbalik.'],
    {
      work: [
        { label: L('Proton number', 'Nombor proton'), expr: L('Protons = electrons = 3', 'Proton = elektron = 3') },
        { label: L('Nucleon number', 'Nombor nukleon'), expr: '3 + 4 = 7' },
        { label: L('Write it', 'Tulis'), expr: '⁷₃W' },
      ],
    }),

  q('b2_52', '2.3', 'refresh', ['2.3 Ions', '2.3 Ion'],
    ['**Table 1** compares a chlorine atom with a chloride ion. What changes when the atom becomes an ion?', '**Jadual 1** membandingkan atom klorin dengan ion klorida. Apakah yang berubah apabila atom menjadi ion?'],
    [
      ['Only the number of electrons increases, by one', 'Hanya bilangan elektron bertambah, sebanyak satu'],
      ['The number of protons decreases by one', 'Bilangan proton berkurang sebanyak satu'],
      ['The number of neutrons increases by one', 'Bilangan neutron bertambah sebanyak satu'],
      ['Both protons and electrons increase by one', 'Proton dan elektron kedua-duanya bertambah sebanyak satu'],
    ],
    [
      ['Compare each row of the table.', 'Bandingkan setiap baris jadual.'],
      ['Ions form by electron transfer, so the nucleus stays the same.', 'Ion terbentuk melalui pemindahan elektron, jadi nukleus tidak berubah.'],
    ],
    ['The chlorine atom **accepts one electron**: electrons go from 17 to 18 while the protons (17) and neutrons (18) stay the same. When any ion forms, the nucleus does not change.', 'Atom klorin **menerima satu elektron**: elektron bertambah daripada 17 kepada 18, manakala proton (17) dan neutron (18) tidak berubah. Apabila ion terbentuk, nukleus tidak berubah.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Particle', 'Jenis zarah'), L('Chlorine atom, Cl', 'Atom klorin, Cl'), L('Chloride ion, Cl⁻', 'Ion klorida, Cl⁻')],
        rows: [
          [L('Protons', 'Proton'), '17', '17'],
          [L('Neutrons', 'Neutron'), '18', '18'],
          [L('Electrons', 'Elektron'), '17', '18'],
        ],
      },
    }),

  q('b2_53', '2.3', 'refresh', ['2.3 Electron Shells', '2.3 Petala Elektron'],
    ['For elements with proton numbers 1 to 20, what is the **maximum** number of electrons in the first, second and third shells?', 'Bagi unsur dengan nombor proton 1 hingga 20, berapakah bilangan **maksimum** elektron di dalam petala pertama, kedua dan ketiga?'],
    [['2, 8, 8', '2, 8, 8'], ['2, 8, 18', '2, 8, 18'], ['8, 8, 8', '8, 8, 8'], ['2, 2, 8', '2, 2, 8']],
    [
      ['The first shell is the smallest.', 'Petala pertama paling kecil.'],
      ['The third shell can hold up to 18, but only beyond proton number 20.', 'Petala ketiga boleh memuatkan hingga 18, tetapi hanya selepas nombor proton 20.'],
    ],
    ['For proton numbers 1 to 20, the shells hold at most **2, 8 and 8** electrons. The third shell can take up to 18 electrons only for elements with proton numbers above 20.', 'Bagi nombor proton 1 hingga 20, petala memuatkan maksimum **2, 8 dan 8** elektron. Petala ketiga boleh memuatkan hingga 18 elektron hanya bagi unsur dengan nombor proton melebihi 20.']),

  q('b2_54', '2.3', 'refresh', ['2.3 Electron Arrangement', '2.3 Susunan Elektron'],
    ['A potassium atom has **19 electrons**. What is its electron arrangement?', 'Atom kalium mempunyai **19 elektron**. Apakah susunan elektronnya?'],
    ['2.8.8.1', '2.8.9', '2.9.8', '2.8.7.2'],
    [
      ['Fill 2, then 8, then 8 before moving to the next shell.', 'Isi 2, kemudian 8, kemudian 8 sebelum ke petala seterusnya.'],
      ['2 + 8 + 8 = 18, so one electron is left over.', '2 + 8 + 8 = 18, jadi tinggal satu elektron.'],
    ],
    ['Fill the shells in order: 2 + 8 + 8 = 18, and the 19th electron goes into the fourth shell: **2.8.8.1**. 2.8.9 overfills the third shell for an element with proton number 20 or less; a shell is filled before the next one starts.', 'Isi petala mengikut urutan: 2 + 8 + 8 = 18, dan elektron ke-19 masuk ke petala keempat: **2.8.8.1**. 2.8.9 melebihi muatan petala ketiga bagi unsur bernombor proton 20 ke bawah; satu petala dipenuhi sebelum petala seterusnya diisi.']),

  q('b2_55', '2.3', 'advance', ['2.3 Electron Arrangement Diagram', '2.3 Rajah Susunan Elektron'],
    ['**Diagram 1** shows the electron arrangement of atom X. What are the **proton number** and the **number of valence electrons** of X?', '**Rajah 1** menunjukkan susunan elektron atom X. Apakah **nombor proton** dan **bilangan elektron valens** atom X?'],
    [['16 and 6', '16 dan 6'], ['16 and 8', '16 dan 8'], ['6 and 16', '6 dan 16'], ['32 and 6', '32 dan 6']],
    [
      ['Count all the electrons: in a neutral atom that equals the proton number.', 'Kira semua elektron: dalam atom neutral, ia sama dengan nombor proton.'],
      ['Valence electrons are those in the outermost shell.', 'Elektron valens ialah elektron di petala terluar.'],
    ],
    ['X is 2.8.6: 2 + 8 + 6 = **16** electrons, so its proton number is 16. The outer shell has **6** valence electrons. The 8 is in the second shell, not the valence shell; 32 would be a nucleon number, which this diagram does not show.', 'X ialah 2.8.6: 2 + 8 + 6 = **16** elektron, jadi nombor protonnya 16. Petala terluar mempunyai **6** elektron valens. 8 berada di petala kedua, bukan petala valens; 32 ialah nombor nukleon, yang tidak ditunjukkan oleh rajah ini.'],
    {
      figure: { kind: 'shells', items: [{ sym: 'X', shells: [2, 8, 6] }] },
      work: [
        { label: L('Count the electrons', 'Kira elektron'), expr: L('2 + 8 + 6 = 16 → proton number 16', '2 + 8 + 6 = 16 → nombor proton 16') },
        { label: L('Read the outer shell', 'Baca petala terluar'), expr: L('6 valence electrons', '6 elektron valens') },
      ],
    }),

  q('b2_56', '2.3', 'refresh', ['2.3 Valence Electrons', '2.3 Elektron Valens'],
    ['Which statement about **valence electrons** is correct?', 'Pernyataan yang manakah betul tentang **elektron valens**?'],
    [
      ['Elements with the same number of valence electrons have the same chemical properties', 'Unsur dengan bilangan elektron valens yang sama mempunyai sifat kimia yang sama'],
      ['They are the electrons in the shell nearest the nucleus', 'Elektron valens ialah elektron di petala yang paling hampir dengan nukleus'],
      ['Every atom has 8 valence electrons', 'Setiap atom mempunyai 8 elektron valens'],
      ['They are found in the nucleus', 'Elektron valens terdapat di dalam nukleus'],
    ],
    [
      ['The valence shell is the outermost occupied shell.', 'Petala valens ialah petala terluar yang diisi elektron.'],
      ['Chemical properties depend on these electrons.', 'Sifat kimia bergantung pada elektron ini.'],
    ],
    ['Valence electrons are in the **outermost** shell, and the chemical properties of an element depend on them: elements with the **same number of valence electrons** have the same chemical properties. Atoms have between 1 and 8 valence electrons, and electrons are never in the nucleus.', 'Elektron valens berada di petala **terluar**, dan sifat kimia unsur bergantung padanya: unsur dengan **bilangan elektron valens yang sama** mempunyai sifat kimia yang sama. Atom mempunyai antara 1 hingga 8 elektron valens, dan elektron tidak pernah berada di dalam nukleus.']),

  q('b2_57', '2.3', 'advance', ['2.3 Atomic Structure Diagram', '2.3 Rajah Struktur Atom'],
    ['**Diagram 1** shows the atomic structure of atom Q. What is the **standard representation** of Q?', '**Rajah 1** menunjukkan struktur atom Q. Apakah **perwakilan piawai** atom Q?'],
    ['¹⁹₉Q', '¹⁰₉Q', '⁹₁₉Q', '¹⁹₁₀Q'],
    [
      ['The nucleus shows 9 protons and 10 neutrons.', 'Nukleus menunjukkan 9 proton dan 10 neutron.'],
      ['Top: nucleon number (9 + 10). Bottom: proton number.', 'Atas: nombor nukleon (9 + 10). Bawah: nombor proton.'],
    ],
    ['Proton number = 9 and nucleon number = 9 + 10 = 19, so **¹⁹₉Q**. An atomic structure diagram shows the protons and neutrons in the nucleus as well as the electron arrangement (2.7). ¹⁰₉Q uses the neutrons as the top number.', 'Nombor proton = 9 dan nombor nukleon = 9 + 10 = 19, jadi **¹⁹₉Q**. Rajah struktur atom menunjukkan proton dan neutron di dalam nukleus serta susunan elektron (2.7). ¹⁰₉Q menggunakan bilangan neutron di atas.'],
    {
      figure: { kind: 'shells', items: [{ nuc: ['9p', '10n'], shells: [2, 7] }] },
      work: [
        { label: L('Nucleon number', 'Nombor nukleon'), expr: '9 + 10 = 19' },
        { label: L('Write it', 'Tulis'), expr: '¹⁹₉Q' },
      ],
    }),

  q('b2_58', '2.3', 'advance', ['2.3 Ions', '2.3 Ion'],
    ['**Diagram 1** shows the standard representation of platinum. A platinum ion has **74 electrons**. What are its number of neutrons and its charge?', '**Rajah 1** menunjukkan perwakilan piawai platinum. Satu ion platinum mempunyai **74 elektron**. Berapakah bilangan neutron dan casnya?'],
    [
      ['117 neutrons, charge +4', '117 neutron, cas +4'],
      ['117 neutrons, charge −4', '117 neutron, cas −4'],
      ['78 neutrons, charge +4', '78 neutron, cas +4'],
      ['195 neutrons, charge +4', '195 neutron, cas +4'],
    ],
    [
      ['Neutrons = 195 − 78.', 'Neutron = 195 − 78.'],
      ['78 protons but only 74 electrons: is there more positive or negative?', '78 proton tetapi hanya 74 elektron: lebih positif atau negatif?'],
    ],
    ['Neutrons = 195 − 78 = **117**. The ion has 78 protons and 74 electrons, so 4 more positive charges: **+4**. Losing electrons gives a positive ion, so −4 is wrong; 78 is the proton number and 195 the nucleon number.', 'Neutron = 195 − 78 = **117**. Ion mempunyai 78 proton dan 74 elektron, jadi lebih 4 cas positif: **+4**. Kehilangan elektron menghasilkan ion positif, jadi −4 salah; 78 ialah nombor proton dan 195 nombor nukleon.'],
    {
      figure: { kind: 'nuclide', items: [{ A: 195, Z: 78, sym: 'Pt' }] },
      math: [{ expr: NEUT }],
      work: [
        { label: L('Find the neutrons', 'Cari neutron'), expr: L('Neutrons = 195 − 78 = 117', 'Neutron = 195 − 78 = 117') },
        { label: L('Compare charges', 'Bandingkan cas'), expr: L('78 protons − 74 electrons = +4', '78 proton − 74 elektron = +4') },
      ],
    }),

  q('b2_59', '2.3', 'advance', ['2.3 Valence Electrons', '2.3 Elektron Valens'],
    ['Which pair of proton numbers belongs to elements with the **same number of valence electrons**?', 'Pasangan nombor proton yang manakah dimiliki oleh unsur dengan **bilangan elektron valens yang sama**?'],
    [['8 and 16', '8 dan 16'], ['8 and 10', '8 dan 10'], ['11 and 12', '11 dan 12'], ['6 and 16', '6 dan 16']],
    [
      ['Write the electron arrangement for each proton number.', 'Tulis susunan elektron bagi setiap nombor proton.'],
      ['8 is 2.6. Which other one ends in 6?', '8 ialah 2.6. Yang manakah lagi berakhir dengan 6?'],
    ],
    ['8 is 2.**6** and 16 is 2.8.**6**: both have **6 valence electrons**. 10 is 2.8, 11 is 2.8.1 and 12 is 2.8.2, and 6 is 2.4. Close proton numbers do not mean the same number of valence electrons.', '8 ialah 2.**6** dan 16 ialah 2.8.**6**: kedua-duanya mempunyai **6 elektron valens**. 10 ialah 2.8, 11 ialah 2.8.1 dan 12 ialah 2.8.2, dan 6 ialah 2.4. Nombor proton yang hampir tidak bermakna elektron valens sama.']),

  /* ===================== 2.4 Isotopes and Its Uses ===================== */
  q('b2_60', '2.4', 'refresh', ['2.4 Isotopes', '2.4 Isotop'],
    ['What are **isotopes**?', 'Apakah **isotop**?'],
    [
      ['Atoms of the same element with the same number of protons but different numbers of neutrons', 'Atom-atom bagi unsur yang sama dengan bilangan proton yang sama tetapi bilangan neutron yang berbeza'],
      ['Atoms of different elements with the same nucleon number', 'Atom-atom unsur berlainan dengan nombor nukleon yang sama'],
      ['Atoms of the same element with different numbers of electrons', 'Atom-atom unsur yang sama dengan bilangan elektron yang berbeza'],
      ['Atoms that have the same number of neutrons', 'Atom-atom yang mempunyai bilangan neutron yang sama'],
    ],
    [
      ['Same element means same proton number.', 'Unsur yang sama bermaksud nombor proton yang sama.'],
      ['What makes their masses different?', 'Apakah yang menyebabkan jisimnya berbeza?'],
    ],
    ['Isotopes are atoms of the **same element**: the **same number of protons** but **different numbers of neutrons**, so their nucleon numbers differ. Different numbers of electrons would make ions, not isotopes.', 'Isotop ialah atom-atom bagi **unsur yang sama**: **bilangan proton sama** tetapi **bilangan neutron berbeza**, jadi nombor nukleonnya berbeza. Bilangan elektron berbeza menghasilkan ion, bukan isotop.']),

  q('b2_61', '2.4', 'refresh', ['2.4 Isotopes of Hydrogen', '2.4 Isotop Hidrogen'],
    ['**Diagram 1** shows three atoms of hydrogen. What is **different** in these three atoms?', '**Rajah 1** menunjukkan tiga atom hidrogen. Apakah yang **berbeza** antara tiga atom ini?'],
    [['The number of neutrons', 'Bilangan neutron'], ['The number of protons', 'Bilangan proton'], ['The number of electrons', 'Bilangan elektron'], ['The proton number', 'Nombor proton']],
    [
      ['All three have proton number 1.', 'Ketiga-tiganya mempunyai nombor proton 1.'],
      ['Their nucleon numbers are 1, 2 and 3.', 'Nombor nukleonnya ialah 1, 2 dan 3.'],
    ],
    ['They are **isotopes**: each has 1 proton and 1 electron, but they have **0, 1 and 2 neutrons**, giving nucleon numbers 1, 2 and 3. The proton number is the same, which is why they are all hydrogen.', 'Atom-atom ini ialah **isotop**: setiap satu mempunyai 1 proton dan 1 elektron, tetapi mempunyai **0, 1 dan 2 neutron**, memberi nombor nukleon 1, 2 dan 3. Nombor proton sama, sebab itu semuanya hidrogen.'],
    { figure: { kind: 'nuclide', items: [{ A: 1, Z: 1, sym: 'H' }, { A: 2, Z: 1, sym: 'H' }, { A: 3, Z: 1, sym: 'H' }] } }),

  q('b2_62', '2.4', 'advance', ['2.4 Isotopes of Chlorine', '2.4 Isotop Klorin'],
    ['**Table 1** shows the two isotopes of chlorine. How many **neutrons** are there in chlorine-35 and chlorine-37?', '**Jadual 1** menunjukkan dua isotop klorin. Berapakah bilangan **neutron** dalam klorin-35 dan klorin-37?'],
    [['18 and 20', '18 dan 20'], ['17 and 17', '17 dan 17'], ['35 and 37', '35 dan 37'], ['18 and 19', '18 dan 19']],
    [
      ['Both have proton number 17.', 'Kedua-duanya mempunyai nombor proton 17.'],
      ['Neutrons = nucleon number − 17.', 'Neutron = nombor nukleon − 17.'],
    ],
    ['Chlorine-35 has 35 − 17 = **18** neutrons and chlorine-37 has 37 − 17 = **20**. Both have 17 protons and 17 electrons; 35 and 37 are their nucleon numbers.', 'Klorin-35 mempunyai 35 − 17 = **18** neutron dan klorin-37 mempunyai 37 − 17 = **20**. Kedua-duanya mempunyai 17 proton dan 17 elektron; 35 dan 37 ialah nombor nukleonnya.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Isotope', 'Isotop'), L('Standard representation', 'Perwakilan piawai')],
        rows: [[L('Chlorine-35', 'Klorin-35'), '³⁵₁₇Cl'], [L('Chlorine-37', 'Klorin-37'), '³⁷₁₇Cl']],
      },
      math: [{ expr: NEUT }],
      work: [
        { label: L('Chlorine-35', 'Klorin-35'), expr: '35 − 17 = 18' },
        { label: L('Chlorine-37', 'Klorin-37'), expr: '37 − 17 = 20' },
      ],
    }),

  q('b2_63', '2.4', 'advance', ['2.4 Relative Atomic Mass', '2.4 Jisim Atom Relatif'],
    ['Chlorine is **75%** chlorine-35 and **25%** chlorine-37. Calculate the **relative atomic mass** of chlorine.', 'Klorin terdiri daripada **75%** klorin-35 dan **25%** klorin-37. Hitungkan **jisim atom relatif** klorin.'],
    ['35.5', '36.0', '35.0', '72.0'],
    [
      ['Multiply each mass by its percentage: (75 × 35) + (25 × 37).', 'Darabkan setiap jisim dengan peratusannya: (75 × 35) + (25 × 37).'],
      ['2625 + 925 = 3550. Now divide by 100.', '2625 + 925 = 3550. Sekarang bahagikan dengan 100.'],
    ],
    ['RAM = (75 × 35 + 25 × 37) ÷ 100 = 3550 ÷ 100 = **35.5**. 36.0 is the plain average, which ignores that chlorine-35 is three times as common. 72.0 adds the two masses.', 'JAR = (75 × 35 + 25 × 37) ÷ 100 = 3550 ÷ 100 = **35.5**. 36.0 ialah purata biasa yang mengabaikan bahawa klorin-35 tiga kali lebih banyak. 72.0 menjumlahkan dua jisim.'],
    {
      math: [{ expr: RAM }],
      work: [
        { label: L('Multiply', 'Darab'), expr: '(75 × 35) + (25 × 37)' },
        { label: L('Add', 'Tambah'), expr: '2625 + 925 = 3550' },
        { label: L('Divide by 100', 'Bahagi dengan 100'), expr: L('RAM = {3550}/{100} = 35.5', 'JAR = {3550}/{100} = 35.5') },
      ],
    }),

  q('b2_64', '2.4', 'advance', ['2.4 Properties of Isotopes', '2.4 Sifat Isotop'],
    ['Chlorine-35 and chlorine-37 react with sodium in exactly the same way. Why?', 'Klorin-35 dan klorin-37 bertindak balas dengan natrium dengan cara yang sama. Mengapa?'],
    [
      ['They have the same electron arrangement, so the same number of valence electrons', 'Susunan elektronnya sama, jadi bilangan elektron valens sama'],
      ['They have the same number of neutrons', 'Bilangan neutronnya sama'],
      ['They have the same nucleon number', 'Nombor nukleonnya sama'],
      ['They have the same mass', 'Jisimnya sama'],
    ],
    [
      ['Chemical properties depend on valence electrons.', 'Sifat kimia bergantung pada elektron valens.'],
      ['Isotopes differ only in the nucleus.', 'Isotop hanya berbeza di dalam nukleus.'],
    ],
    ['Both isotopes have 17 electrons arranged **2.8.7**, so they have the **same number of valence electrons** and the same chemical properties. Their neutrons, nucleon numbers and masses are different.', 'Kedua-dua isotop mempunyai 17 elektron dengan susunan **2.8.7**, jadi **bilangan elektron valens sama** dan sifat kimia sama. Bilangan neutron, nombor nukleon dan jisimnya berbeza.']),

  q('b2_65', '2.4', 'refresh', ['2.4 Isotopes of Oxygen', '2.4 Isotop Oksigen'],
    ['Oxygen-16, oxygen-17 and oxygen-18 are isotopes. The proton number of oxygen is 8. How many neutrons are in **oxygen-18**?', 'Oksigen-16, oksigen-17 dan oksigen-18 ialah isotop. Nombor proton oksigen ialah 8. Berapakah bilangan neutron dalam **oksigen-18**?'],
    ['10', '8', '18', '9'],
    [
      ['The number after the name is the nucleon number.', 'Nombor selepas nama ialah nombor nukleon.'],
      ['Neutrons = 18 − 8.', 'Neutron = 18 − 8.'],
    ],
    ['Oxygen-18 has 18 − 8 = **10 neutrons**. Oxygen-16 has 8 and oxygen-17 has 9. All three have 8 protons and 8 electrons.', 'Oksigen-18 mempunyai 18 − 8 = **10 neutron**. Oksigen-16 mempunyai 8 dan oksigen-17 mempunyai 9. Ketiga-tiganya mempunyai 8 proton dan 8 elektron.'],
    { work: [{ label: L('Subtract', 'Tolak'), expr: L('Neutrons = 18 − 8 = 10', 'Neutron = 18 − 8 = 10') }] }),

  q('b2_66', '2.4', 'advance', ['2.4 Relative Atomic Mass', '2.4 Jisim Atom Relatif'],
    ['**Table 1** shows information about boron. Boron has two isotopes, ¹¹B and ʸB. Its relative atomic mass is **10.81**. What is the nucleon number **y**?', '**Jadual 1** menunjukkan maklumat tentang boron. Boron mempunyai dua isotop, ¹¹B dan ʸB. Jisim atom relatifnya ialah **10.81**. Apakah nombor nukleon **y**?'],
    ['10', '9', '12', '11'],
    [
      ['Put the numbers into the formula: 10.81 = (80.0 × 11 + 20.0 × y) ÷ 100.', 'Masukkan nombor ke dalam formula: 10.81 = (80.0 × 11 + 20.0 × y) ÷ 100.'],
      ['1081 = 880 + 20y, so 20y = 201.', '1081 = 880 + 20y, jadi 20y = 201.'],
    ],
    ['1081 = 880 + 20y gives y = 10.05, so the nucleon number is **10**. The RAM (10.81) is less than 11, so the other isotope must be lighter than ¹¹B: 12 is impossible and 11 would make them the same isotope.', '1081 = 880 + 20y memberi y = 10.05, jadi nombor nukleon ialah **10**. JAR (10.81) kurang daripada 11, jadi isotop yang satu lagi mesti lebih ringan daripada ¹¹B: 12 mustahil dan 11 bermaksud isotop yang sama.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Isotope', 'Isotop'), L('Natural abundance (%)', 'Kelimpahan semula jadi (%)')],
        rows: [['¹¹B', '80.0'], ['ʸB', '20.0']],
      },
      math: [{ expr: RAM }],
      work: [
        { label: L('Substitute', 'Ganti nilai'), expr: '10.81 = {(80.0 × 11) + (20.0 × y)}/{100}' },
        { label: L('Multiply out', 'Darab'), expr: '1081 = 880 + 20y' },
        { label: L('Solve for y', 'Selesaikan y'), expr: 'y = {201}/{20} = 10.05 ≈ 10' },
      ],
    }),

  q('b2_67', '2.4', 'refresh', ['2.4 Natural Abundance', '2.4 Kelimpahan Semula Jadi'],
    ['What is meant by the **natural abundance** of an isotope?', 'Apakah yang dimaksudkan dengan **kelimpahan semula jadi** sesuatu isotop?'],
    [
      ['The percentage of that isotope in a natural sample of the element', 'Peratusan isotop itu dalam suatu sampel semula jadi unsur'],
      ['The number of neutrons in that isotope', 'Bilangan neutron dalam isotop itu'],
      ['The mass of that isotope compared with carbon-12', 'Jisim isotop itu berbanding karbon-12'],
      ['How radioactive that isotope is', 'Tahap keradioaktifan isotop itu'],
    ],
    [
      ['It is written as a percentage.', 'Ia ditulis sebagai peratusan.'],
      ['Chlorine is 75% chlorine-35: that 75% is the natural abundance.', 'Klorin terdiri daripada 75% klorin-35: 75% itu ialah kelimpahan semula jadi.'],
    ],
    ['Natural abundance is the **percentage** of an isotope found in a natural sample of the element (chlorine-35 is 75%). It is what we multiply by when calculating relative atomic mass. It does not describe neutrons, mass or radioactivity.', 'Kelimpahan semula jadi ialah **peratusan** isotop dalam sampel semula jadi unsur (klorin-35 ialah 75%). Nilai inilah yang didarab semasa menghitung jisim atom relatif. Ia bukan tentang neutron, jisim atau keradioaktifan.']),

  q('b2_68', '2.4', 'advance', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['A patient has **hyperthyroidism**, an overactive thyroid gland. Which isotope is used to treat it?', 'Seorang pesakit menghidap **hipertiroidisme**, iaitu kelenjar tiroid yang terlalu aktif. Isotop yang manakah digunakan untuk merawatnya?'],
    [['Iodine-131', 'Iodin-131'], ['Carbon-14', 'Karbon-14'], ['Sodium-24', 'Natrium-24'], ['Uranium-235', 'Uranium-235']],
    [
      ['The thyroid gland takes up iodine from the body.', 'Kelenjar tiroid menyerap iodin daripada badan.'],
      ['A radioactive form of that element treats the gland from inside.', 'Bentuk radioaktif unsur itu merawat kelenjar dari dalam.'],
    ],
    ['**Iodine-131** treats thyroid diseases such as hyperthyroidism and thyroid cancer: the thyroid absorbs iodine, so the radiation acts right where it is needed. Carbon-14 dates fossils, sodium-24 traces pipe leaks and uranium-235 is a nuclear fuel.', '**Iodin-131** merawat penyakit tiroid seperti hipertiroidisme dan kanser tiroid: tiroid menyerap iodin, jadi sinaran bertindak tepat di tempat yang diperlukan. Karbon-14 menganggar umur fosil, natrium-24 mengesan kebocoran paip dan uranium-235 ialah bahan api nuklear.']),

  q('b2_69', '2.4', 'refresh', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['An archaeologist wants to find the **age of a wooden artefact**. Which isotope is used?', 'Seorang ahli arkeologi ingin menentukan **umur artifak kayu**. Isotop yang manakah digunakan?'],
    [['Carbon-14', 'Karbon-14'], ['Cobalt-60', 'Kobalt-60'], ['Phosphorus-32', 'Fosforus-32'], ['Hydrogen-3', 'Hidrogen-3']],
    [
      ['Wood comes from living things, which contain carbon.', 'Kayu berasal daripada benda hidup yang mengandungi karbon.'],
      ['The isotope is used in archaeology.', 'Isotop ini digunakan dalam bidang arkeologi.'],
    ],
    ['**Carbon-14** estimates the age of artefacts and fossils made from once-living material. Cobalt-60 is for radiotherapy, phosphorus-32 for studying plant metabolism and hydrogen-3 for tracing sewage.', '**Karbon-14** menganggar umur artifak dan fosil daripada bahan yang pernah hidup. Kobalt-60 untuk radioterapi, fosforus-32 untuk mengkaji metabolisme tumbuhan dan hidrogen-3 untuk mengesan kumbahan.']),

  q('b2_70', '2.4', 'refresh', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['Engineers suspect a **leak in an underground water pipe**. Which isotope helps them find it?', 'Jurutera mengesyaki **kebocoran paip air bawah tanah**. Isotop yang manakah membantu mereka mengesannya?'],
    [['Sodium-24', 'Natrium-24'], ['Iodine-131', 'Iodin-131'], ['Lead-210', 'Plumbum-210'], ['Uranium-235', 'Uranium-235']],
    [
      ['This use is listed under engineering.', 'Kegunaan ini disenaraikan dalam bidang kejuruteraan.'],
      ['The isotope is added to the water and detected where it escapes.', 'Isotop dicampurkan ke dalam air dan dikesan di tempat ia keluar.'],
    ],
    ['**Sodium-24** is used to detect leaks in underground pipes. Iodine-131 treats the thyroid, lead-210 dates layers of sand and soil, and uranium-235 generates electricity.', '**Natrium-24** digunakan untuk mengesan kebocoran paip bawah tanah. Iodin-131 merawat tiroid, plumbum-210 menentukan umur lapisan pasir dan tanah, dan uranium-235 menjana elektrik.']),

  q('b2_71', '2.4', 'refresh', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['Which isotope is used as a **tracer** to study **sewage** and liquid waste?', 'Isotop yang manakah digunakan sebagai **pengesan** untuk mengkaji **kumbahan** dan bahan buangan cecair?'],
    [['Hydrogen-3', 'Hidrogen-3'], ['Carbon-14', 'Karbon-14'], ['Cobalt-60', 'Kobalt-60'], ['Phosphorus-32', 'Fosforus-32']],
    [
      ['This use is listed under industry.', 'Kegunaan ini disenaraikan dalam bidang industri.'],
      ['It is an isotope of the element in water.', 'Ia isotop bagi unsur dalam air.'],
    ],
    ['**Hydrogen-3** is used as a tracer to study sewage and liquid waste. Carbon-14 dates artefacts, cobalt-60 is used in radiotherapy and to sterilise medical equipment, and phosphorus-32 studies plant metabolism.', '**Hidrogen-3** digunakan sebagai pengesan untuk mengkaji kumbahan dan bahan buangan cecair. Karbon-14 menganggar umur artifak, kobalt-60 digunakan dalam radioterapi dan mensterilkan alat perubatan, dan fosforus-32 mengkaji metabolisme tumbuhan.']),

  q('b2_72', '2.4', 'refresh', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['In **agriculture**, which isotope is used to study **plant metabolism**?', 'Dalam bidang **pertanian**, isotop yang manakah digunakan untuk mengkaji **metabolisme tumbuhan**?'],
    [['Phosphorus-32', 'Fosforus-32'], ['Sodium-24', 'Natrium-24'], ['Iodine-131', 'Iodin-131'], ['Lead-210', 'Plumbum-210']],
    [
      ['Plants take up phosphorus from fertilisers.', 'Tumbuhan menyerap fosforus daripada baja.'],
      ['Its path through the plant can be followed.', 'Laluannya dalam tumbuhan boleh dijejaki.'],
    ],
    ['**Phosphorus-32** is taken up by plants, so its path can be followed to study plant metabolism. Sodium-24 finds pipe leaks, iodine-131 treats the thyroid and lead-210 dates soil layers.', '**Fosforus-32** diserap oleh tumbuhan, jadi laluannya boleh dijejaki untuk mengkaji metabolisme tumbuhan. Natrium-24 mengesan kebocoran paip, iodin-131 merawat tiroid dan plumbum-210 menentukan umur lapisan tanah.']),

  q('b2_73', '2.4', 'advance', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['Puan Maimunah has **bone cancer**. Which isotope could be used to kill the cancer cells **without surgery**?', 'Puan Maimunah menghidap **kanser tulang**. Isotop yang manakah boleh digunakan untuk membunuh sel kanser **tanpa pembedahan**?'],
    [['Cobalt-60', 'Kobalt-60'], ['Carbon-14', 'Karbon-14'], ['Hydrogen-3', 'Hidrogen-3'], ['Phosphorus-32', 'Fosforus-32']],
    [
      ['Killing cancer cells with radiation is called radiotherapy.', 'Membunuh sel kanser dengan sinaran dipanggil radioterapi.'],
      ['The same isotope is used to sterilise medical equipment.', 'Isotop yang sama digunakan untuk mensterilkan alat perubatan.'],
    ],
    ['**Cobalt-60** is used in **radiotherapy** to kill cancer cells without surgery (and to sterilise medical equipment). Its radiation can also harm healthy cells nearby, which is the negative side of its use. Carbon-14, hydrogen-3 and phosphorus-32 are used for dating, tracing and agriculture.', '**Kobalt-60** digunakan dalam **radioterapi** untuk membunuh sel kanser tanpa pembedahan (dan mensterilkan alat perubatan). Sinarannya juga boleh merosakkan sel sihat berhampiran, iaitu kesan negatifnya. Karbon-14, hidrogen-3 dan fosforus-32 digunakan untuk penentuan umur, pengesanan dan pertanian.']),

  q('b2_74', '2.4', 'advance', ['2.4 Isotopes of Silicon', '2.4 Isotop Silikon'],
    ['**Diagram 1** shows three isotopes of silicon. Which statement is **correct**?', '**Rajah 1** menunjukkan tiga isotop silikon. Pernyataan yang manakah **betul**?'],
    [
      ['Each has 14 electrons, and silicon-30 has 16 neutrons', 'Setiap satu mempunyai 14 elektron, dan silikon-30 mempunyai 16 neutron'],
      ['Silicon-30 has 30 protons', 'Silikon-30 mempunyai 30 proton'],
      ['They have different chemical properties', 'Sifat kimianya berbeza'],
      ['Silicon-28 has 28 neutrons', 'Silikon-28 mempunyai 28 neutron'],
    ],
    [
      ['All three have proton number 14.', 'Ketiga-tiganya mempunyai nombor proton 14.'],
      ['Neutrons = nucleon number − 14.', 'Neutron = nombor nukleon − 14.'],
    ],
    ['Every silicon atom has **14 protons and 14 electrons**; silicon-30 has 30 − 14 = **16 neutrons** (silicon-28 has 14, silicon-29 has 15). The same electron arrangement gives them the same chemical properties. 28 and 30 are nucleon numbers.', 'Setiap atom silikon mempunyai **14 proton dan 14 elektron**; silikon-30 mempunyai 30 − 14 = **16 neutron** (silikon-28 ada 14, silikon-29 ada 15). Susunan elektron yang sama memberi sifat kimia yang sama. 28 dan 30 ialah nombor nukleon.'],
    { figure: { kind: 'nuclide', items: [{ A: 28, Z: 14, sym: 'Si' }, { A: 29, Z: 14, sym: 'Si' }, { A: 30, Z: 14, sym: 'Si' }] } }),
])

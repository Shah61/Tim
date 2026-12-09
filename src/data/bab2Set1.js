import { L } from './dsl.js'
import { q, curve, RAM } from './bab2q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 2 — OBJECTIVE SET 1 (whole chapter, SPM style)
   b2_1 – b2_14 · 2.1: 4 · 2.2: 3 · 2.3: 4 · 2.4: 3
   Calculations carry `math` (formula) and `work` (steps): the "Show answer" walkthrough plays them.
   ================================================================ */

const TAB = L('Table 1', 'Jadual 1')

export const BAB2_SET1 = Object.fromEntries([
  /* ---------- 2.1 Basic Concepts of Matter ---------- */
  q('b2_1', '2.1', 'refresh', ['2.1 States of Matter', '2.1 Keadaan Jirim'],
    ['**Diagram 1** shows the arrangement of particles in substances P, Q and R. Which substance has particles with the **highest kinetic energy** and the **weakest forces of attraction**?', '**Rajah 1** menunjukkan susunan zarah dalam bahan P, Q dan R. Bahan yang manakah mempunyai zarah dengan **tenaga kinetik paling tinggi** dan **daya tarikan paling lemah**?'],
    ['R', 'P', 'Q', ['P and Q', 'P dan Q']],
    [
      ['Match each box to solid, liquid or gas first.', 'Padankan setiap kotak dengan pepejal, cecair atau gas dahulu.'],
      ['Gas particles are far apart and move very fast.', 'Zarah gas berjauhan antara satu sama lain dan bergerak sangat laju.'],
    ],
    ['R is a **gas**: its particles are far apart, have very high kinetic energy and weak forces of attraction. P is a solid (closely packed, orderly, lowest energy). Q is a liquid: its forces are strong, though weaker than in a solid.', 'R ialah **gas**: zarahnya berjauhan, tenaga kinetik sangat tinggi dan daya tarikan lemah. P ialah pepejal (padat, teratur, tenaga paling rendah). Q ialah cecair: daya tarikannya kuat tetapi kurang daripada pepejal.'],
    {
      figure: {
        kind: 'states',
        items: [{ show: 'solid', label: 'P' }, { show: 'liquid', label: 'Q' }, { show: 'gas', label: 'R' }],
      },
    }),

  q('b2_2', '2.1', 'advance', ['2.1 Heating Curve', '2.1 Lengkung Pemanasan'],
    ['**Diagram 1** shows the heating curve of naphthalene, C₁₀H₈. Why does the temperature stay **constant** from B to C?', '**Rajah 1** menunjukkan lengkung pemanasan naftalena, C₁₀H₈. Mengapakah suhu **malar** dari B ke C?'],
    [
      ['The heat absorbed is used to overcome the forces of attraction between the particles', 'Tenaga haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah'],
      ['The heat lost to the surroundings equals the heat supplied', 'Haba yang hilang ke persekitaran sama dengan haba yang dibekalkan'],
      ['The particles stop moving while the solid melts', 'Zarah berhenti bergerak semasa pepejal melebur'],
      ['The kinetic energy of the particles keeps increasing', 'Tenaga kinetik zarah terus meningkat'],
    ],
    [
      ['B to C is where melting happens.', 'B ke C ialah ketika peleburan berlaku.'],
      ['Heat is still absorbed, but it does not raise the temperature. Where does it go?', 'Haba masih diserap tetapi tidak menaikkan suhu. Ke manakah haba itu pergi?'],
    ],
    ['During melting (B to C), the heat absorbed is used to **overcome the forces of attraction** between particles until the solid becomes a liquid, so the temperature does not rise. Kinetic energy rises only from A to B and from C to D. The particles never stop moving.', 'Semasa peleburan (B ke C), haba yang diserap digunakan untuk **mengatasi daya tarikan** antara zarah sehingga pepejal menjadi cecair, jadi suhu tidak meningkat. Tenaga kinetik meningkat hanya dari A ke B dan dari C ke D. Zarah tidak pernah berhenti bergerak.'],
    { figure: curve({ from: 50, level: 80, to: 95, min: 40, max: 100, letters: 'ABCD' }) }),

  q('b2_3', '2.1', 'refresh', ['2.1 Cooling Naphthalene', '2.1 Penyejukan Naftalena'],
    ['**Diagram 1** shows how liquid naphthalene is cooled in Activity 2.2. The naphthalene is **stirred continuously** with the thermometer. Why?', '**Rajah 1** menunjukkan cara naftalena cecair disejukkan dalam Aktiviti 2.2. Naftalena **dikacau secara berterusan** dengan termometer. Mengapa?'],
    [
      ['To keep the temperature even and stop supercooling', 'Supaya suhu seragam dan penyejukan lampau tidak berlaku'],
      ['To make the naphthalene cool faster', 'Supaya naftalena menyejuk dengan lebih cepat'],
      ['To stop naphthalene vapour escaping', 'Supaya wap naftalena tidak terbebas'],
      ['To keep the thermometer from touching the glass', 'Supaya termometer tidak menyentuh kaca'],
    ],
    [
      ['Think about what the curve would look like if it was not stirred.', 'Fikirkan rupa lengkung jika tidak dikacau.'],
      ['Without stirring, the temperature can drop below the freezing point before solid forms.', 'Tanpa kacauan, suhu boleh turun di bawah takat beku sebelum pepejal terbentuk.'],
    ],
    ['Stirring keeps the whole liquid at the **same temperature** and prevents **supercooling**, where the temperature dips below the freezing point before rising back to it. The conical flask, not the stirring, slows down heat loss.', 'Kacauan memastikan seluruh cecair pada **suhu yang sama** dan mengelakkan **penyejukan lampau**, iaitu suhu turun di bawah takat beku sebelum naik semula. Kelalang kon, bukan kacauan, yang memperlahankan kehilangan haba.'],
    { figure: { kind: 'meltapp', setup: 'cool', liquid: true } }),

  q('b2_4', '2.1', 'advance', ['2.1 Melting and Boiling Points', '2.1 Takat Lebur dan Takat Didih'],
    ['**Table 1** shows the melting and boiling points of substances P, Q, R and S. Which substance is a **liquid at room temperature** (25.0 °C) and turns **solid** in a refrigerator at 2.0 °C?', '**Jadual 1** menunjukkan takat lebur dan takat didih bahan P, Q, R dan S. Bahan yang manakah **cecair pada suhu bilik** (25.0 °C) dan menjadi **pepejal** dalam peti sejuk bersuhu 2.0 °C?'],
    ['R', 'Q', 'P', 'S'],
    [
      ['A liquid at 25.0 °C has its melting point below 25.0 °C and its boiling point above it.', 'Cecair pada 25.0 °C mempunyai takat lebur di bawah 25.0 °C dan takat didih di atasnya.'],
      ['To freeze at 2.0 °C, the melting (freezing) point must be above 2.0 °C.', 'Untuk membeku pada 2.0 °C, takat lebur (takat beku) mesti melebihi 2.0 °C.'],
    ],
    ['R melts at 16.6 °C and boils at 118.0 °C, so it is a liquid at 25.0 °C. At 2.0 °C it is below its freezing point, so it becomes solid. Q is also a liquid, but it freezes only at −114.0 °C. P is a gas and S is a solid at room temperature.', 'R melebur pada 16.6 °C dan mendidih pada 118.0 °C, jadi R cecair pada 25.0 °C. Pada 2.0 °C suhunya di bawah takat beku, jadi R menjadi pepejal. Q juga cecair tetapi membeku hanya pada −114.0 °C. P ialah gas dan S ialah pepejal pada suhu bilik.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Substance', 'Bahan'), L('Melting point (°C)', 'Takat lebur (°C)'), L('Boiling point (°C)', 'Takat didih (°C)')],
        rows: [['P', '−101.0', '−34.0'], ['Q', '−114.0', '78.0'], ['R', '16.6', '118.0'], ['S', '801.0', '1413.0']],
      },
    }),

  /* ---------- 2.2 The Development of the Atomic Model ---------- */
  q('b2_5', '2.2', 'refresh', ['2.2 Atomic Models', '2.2 Model Atom'],
    ['**Diagram 1** shows four atomic models. Which model was put forward by the scientist who discovered the **neutron**?', '**Rajah 1** menunjukkan empat model atom. Model yang manakah dikemukakan oleh ahli sains yang menemui **neutron**?'],
    ['R', 'P', 'Q', 'S'],
    [
      ['The neutron was discovered by James Chadwick.', 'Neutron ditemui oleh James Chadwick.'],
      ['His model shows two kinds of particle in the nucleus.', 'Modelnya menunjukkan dua jenis zarah di dalam nukleus.'],
    ],
    ['R is **Chadwick\'s** model: the nucleus holds protons **and neutrons**, with electrons in shells. P is Bohr\'s model (only protons in the nucleus). Q is Thomson\'s positive sphere with electrons in it. S is Rutherford\'s model (a nucleus with electrons outside, no shells).', 'R ialah model **Chadwick**: nukleus mengandungi proton **dan neutron**, dengan elektron di dalam petala. P ialah model Bohr (hanya proton di dalam nukleus). Q ialah sfera bercas positif Thomson dengan elektron di dalamnya. S ialah model Rutherford (nukleus dengan elektron di luarnya, tanpa petala).'],
    {
      figure: {
        kind: 'atommodel',
        items: [{ model: 'bohr', label: 'P' }, { model: 'thomson', label: 'Q' }, { model: 'chadwick', label: 'R' }, { model: 'rutherford', label: 'S' }],
      },
    }),

  q('b2_6', '2.2', 'advance', ['2.2 Subatomic Particles', '2.2 Zarah Subatom'],
    ['**Table 1** shows the relative charge and relative mass of particles X, Y and Z. Which statement is **correct**?', '**Jadual 1** menunjukkan cas relatif dan jisim relatif zarah X, Y dan Z. Pernyataan yang manakah **betul**?'],
    [
      ['X and Y are found in the nucleus', 'X dan Y terdapat di dalam nukleus'],
      ['Z has the same mass as X', 'Z mempunyai jisim yang sama dengan X'],
      ['Y was discovered by J.J. Thomson', 'Y ditemui oleh J.J. Thomson'],
      ['Z is found in the nucleus', 'Z terdapat di dalam nukleus'],
    ],
    [
      ['Name X, Y and Z from their charges: +1, 0 and −1.', 'Namakan X, Y dan Z daripada casnya: +1, 0 dan −1.'],
      ['Protons and neutrons are in the nucleus; electrons move outside it.', 'Proton dan neutron terdapat di dalam nukleus; elektron bergerak di luarnya.'],
    ],
    ['X is the **proton** and Y the **neutron**: both are in the nucleus. Z is the electron, with only 1/1840 of a proton\'s mass, and it moves in shells outside the nucleus. Thomson discovered the electron; Chadwick discovered the neutron.', 'X ialah **proton** dan Y ialah **neutron**: kedua-duanya di dalam nukleus. Z ialah elektron dengan jisim hanya 1/1840 jisim proton, dan bergerak di dalam petala di luar nukleus. Thomson menemui elektron; Chadwick menemui neutron.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Particle', 'Zarah'), L('Relative charge', 'Cas relatif'), L('Relative mass', 'Jisim relatif')],
        rows: [['X', '+1', '1'], ['Y', '0', '1'], ['Z', '−1', '1/1840']],
      },
    }),

  q('b2_7', '2.2', 'refresh', ['2.2 Atomic Models', '2.2 Model Atom'],
    ['**Table 1** shows the findings of one scientist. Who was the scientist?', '**Jadual 1** menunjukkan penemuan seorang ahli sains. Siapakah ahli sains itu?'],
    ['Ernest Rutherford', 'Niels Bohr', 'J.J. Thomson', 'James Chadwick'],
    [
      ['This was the first model with a nucleus.', 'Inilah model pertama yang mempunyai nukleus.'],
      ['Shells came later (Bohr), and neutrons later still (Chadwick).', 'Petala datang kemudian (Bohr), dan neutron lebih kemudian (Chadwick).'],
    ],
    ['**Rutherford** found the nucleus and the proton, with almost all the mass in the nucleus. Thomson\'s atom had no nucleus. Bohr added shells for the electrons. Chadwick added the neutron.', '**Rutherford** menemui nukleus dan proton, dengan hampir seluruh jisim di nukleus. Atom Thomson tiada nukleus. Bohr menambah petala bagi elektron. Chadwick menambah neutron.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Findings', 'Penemuan')],
        rows: [
          [L('Almost all the mass of an atom is concentrated in the nucleus at its centre.', 'Hampir seluruh jisim atom bertumpu di nukleus di pusat atom.')],
          [L('The nucleus contains positively charged particles called protons.', 'Nukleus mengandungi zarah bercas positif yang dinamakan proton.')],
          [L('Electrons move outside the nucleus.', 'Elektron bergerak di luar nukleus.')],
        ],
      },
    }),

  /* ---------- 2.3 Atomic Structure ---------- */
  q('b2_8', '2.3', 'advance', ['2.3 Atomic Structure Diagram', '2.3 Rajah Struktur Atom'],
    ['**Diagram 1** shows the atomic structure of atom X. What are the **nucleon number** and the **number of valence electrons** of X?', '**Rajah 1** menunjukkan struktur atom bagi atom X. Apakah **nombor nukleon** dan **bilangan elektron valens** atom X?'],
    [['27 and 3', '27 dan 3'], ['13 and 3', '13 dan 3'], ['27 and 13', '27 dan 13'], ['14 and 3', '14 dan 3']],
    [
      ['Nucleon number = protons + neutrons.', 'Nombor nukleon = proton + neutron.'],
      ['Valence electrons are in the outermost shell only.', 'Elektron valens hanya pada petala terluar.'],
    ],
    ['Nucleon number = 13 + 14 = **27**. The electron arrangement is 2.8.3, so there are **3** valence electrons. 13 is the proton number, not the nucleon number; 14 is the number of neutrons.', 'Nombor nukleon = 13 + 14 = **27**. Susunan elektron ialah 2.8.3, jadi terdapat **3** elektron valens. 13 ialah nombor proton, bukan nombor nukleon; 14 ialah bilangan neutron.'],
    {
      figure: { kind: 'shells', items: [{ nuc: ['13p', '14n'], shells: [2, 8, 3] }] },
      math: [{ expr: L('Nucleon number = protons + neutrons', 'Nombor nukleon = proton + neutron') }],
      work: [
        { label: L('Add the nucleus particles', 'Tambah zarah dalam nukleus'), expr: L('Nucleon number = 13 + 14 = 27', 'Nombor nukleon = 13 + 14 = 27') },
        { label: L('Read the outer shell', 'Baca petala terluar'), expr: L('2.8.3 → 3 valence electrons', '2.8.3 → 3 elektron valens') },
      ],
    }),

  q('b2_9', '2.3', 'advance', ['2.3 Ions', '2.3 Ion'],
    ['**Diagram 1** shows the standard representation of a calcium atom. A calcium atom **donates 2 electrons** to form the ion Ca²⁺. How many protons, neutrons and electrons are in **Ca²⁺**?', '**Rajah 1** menunjukkan perwakilan piawai atom kalsium. Atom kalsium **menderma 2 elektron** untuk membentuk ion Ca²⁺. Berapakah bilangan proton, neutron dan elektron dalam **Ca²⁺**?'],
    [
      ['20 protons, 20 neutrons, 18 electrons', '20 proton, 20 neutron, 18 elektron'],
      ['20 protons, 20 neutrons, 22 electrons', '20 proton, 20 neutron, 22 elektron'],
      ['18 protons, 20 neutrons, 18 electrons', '18 proton, 20 neutron, 18 elektron'],
      ['20 protons, 40 neutrons, 18 electrons', '20 proton, 40 neutron, 18 elektron'],
    ],
    [
      ['Neutrons = nucleon number − proton number.', 'Neutron = nombor nukleon − nombor proton.'],
      ['Forming an ion changes only the electrons, never the nucleus.', 'Pembentukan ion hanya mengubah elektron, bukan nukleus.'],
    ],
    ['Ca²⁺ keeps **20 protons** and **40 − 20 = 20 neutrons**: the nucleus does not change when an ion forms. It loses 2 electrons, so it has **20 − 2 = 18 electrons**. 22 electrons would be gaining electrons; 40 is the nucleon number, not the neutrons.', 'Ca²⁺ mengekalkan **20 proton** dan **40 − 20 = 20 neutron**: nukleus tidak berubah apabila ion terbentuk. Ia kehilangan 2 elektron, jadi mempunyai **20 − 2 = 18 elektron**. 22 elektron bermaksud menerima elektron; 40 ialah nombor nukleon, bukan bilangan neutron.'],
    {
      figure: { kind: 'nuclide', items: [{ A: 40, Z: 20, sym: 'Ca' }] },
      math: [{ expr: L('Neutrons = nucleon number − proton number', 'Neutron = nombor nukleon − nombor proton') }],
      work: [
        { label: L('Protons stay the same', 'Proton tidak berubah'), expr: L('Protons = 20', 'Proton = 20') },
        { label: L('Find the neutrons', 'Cari neutron'), expr: L('Neutrons = 40 − 20 = 20', 'Neutron = 40 − 20 = 20') },
        { label: L('Remove 2 electrons', 'Tolak 2 elektron'), expr: L('Electrons = 20 − 2 = 18', 'Elektron = 20 − 2 = 18') },
      ],
    }),

  q('b2_10', '2.3', 'advance', ['2.3 Protons, Neutrons and Electrons', '2.3 Proton, Neutron dan Elektron'],
    ['**Table 1** shows the number of protons and neutrons in atoms X, Y and Z. Atom Y donates one electron to form the ion **Y⁺**. How many protons, neutrons and electrons are in **Y⁺**?', '**Jadual 1** menunjukkan bilangan proton dan neutron dalam atom X, Y dan Z. Atom Y menderma satu elektron untuk membentuk ion **Y⁺**. Berapakah bilangan proton, neutron dan elektron dalam **Y⁺**?'],
    [
      ['11 protons, 12 neutrons, 10 electrons', '11 proton, 12 neutron, 10 elektron'],
      ['10 protons, 12 neutrons, 10 electrons', '10 proton, 12 neutron, 10 elektron'],
      ['11 protons, 12 neutrons, 12 electrons', '11 proton, 12 neutron, 12 elektron'],
      ['11 protons, 11 neutrons, 10 electrons', '11 proton, 11 neutron, 10 elektron'],
    ],
    [
      ['Atom Y has 11 protons, so it has 11 electrons.', 'Atom Y mempunyai 11 proton, jadi ia mempunyai 11 elektron.'],
      ['Donating one electron leaves the nucleus unchanged.', 'Menderma satu elektron tidak mengubah nukleus.'],
    ],
    ['Y⁺ keeps its **11 protons** and **12 neutrons**. It had 11 electrons and donated one, leaving **10 electrons**. A positive ion has fewer electrons than protons, so 12 electrons is wrong; the proton number never changes.', 'Y⁺ mengekalkan **11 proton** dan **12 neutron**. Ia mempunyai 11 elektron dan menderma satu, tinggal **10 elektron**. Ion positif mempunyai kurang elektron daripada proton, jadi 12 elektron salah; nombor proton tidak pernah berubah.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Atom', 'Atom'), L('Number of protons', 'Bilangan proton'), L('Number of neutrons', 'Bilangan neutron')],
        rows: [['X', '10', '10'], ['Y', '11', '12'], ['Z', '19', '20']],
      },
    }),

  q('b2_11', '2.3', 'advance', ['2.3 Valence Electrons', '2.3 Elektron Valens'],
    ['**Table 1** shows the charge on the nucleus of atoms P, Q, R and S. Which two atoms have the **same chemical properties**?', '**Jadual 1** menunjukkan cas pada nukleus atom P, Q, R dan S. Dua atom yang manakah mempunyai **sifat kimia yang sama**?'],
    [['P and R', 'P dan R'], ['P and Q', 'P dan Q'], ['Q and S', 'Q dan S'], ['R and S', 'R dan S']],
    [
      ['The charge on the nucleus = the number of protons = the number of electrons in the atom.', 'Cas pada nukleus = bilangan proton = bilangan elektron dalam atom.'],
      ['Write each electron arrangement and compare the outer shells.', 'Tulis susunan elektron setiap atom dan bandingkan petala terluar.'],
    ],
    ['P (+3) is 2.**1** and R (+11) is 2.8.**1**: both have **1 valence electron**, so they have the same chemical properties. Q (+8) is 2.6 and S (+17) is 2.8.7. Elements with the same number of valence electrons share chemical properties.', 'P (+3) ialah 2.**1** dan R (+11) ialah 2.8.**1**: kedua-duanya mempunyai **1 elektron valens**, jadi sifat kimianya sama. Q (+8) ialah 2.6 dan S (+17) ialah 2.8.7. Unsur dengan bilangan elektron valens yang sama mempunyai sifat kimia yang sama.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Atom', 'Atom'), L('Charge on the nucleus', 'Cas pada nukleus')],
        rows: [['P', '+3'], ['Q', '+8'], ['R', '+11'], ['S', '+17']],
      },
    }),

  /* ---------- 2.4 Isotopes and Its Uses ---------- */
  q('b2_12', '2.4', 'advance', ['2.4 Relative Atomic Mass', '2.4 Jisim Atom Relatif'],
    ['**Table 1** shows the natural abundance of the three isotopes of magnesium. Calculate the **relative atomic mass** of magnesium.', '**Jadual 1** menunjukkan kelimpahan semula jadi tiga isotop magnesium. Hitungkan **jisim atom relatif** magnesium.'],
    ['24.32', '25.00', '24.00', '24.50'],
    [
      ['Multiply each isotope\'s mass by its percentage, then add.', 'Darabkan jisim setiap isotop dengan peratusannya, kemudian tambah.'],
      ['(79.0 × 24) + (10.0 × 25) + (11.0 × 26) = 2432. Now divide by 100.', '(79.0 × 24) + (10.0 × 25) + (11.0 × 26) = 2432. Sekarang bahagikan dengan 100.'],
    ],
    ['RAM = (79.0 × 24 + 10.0 × 25 + 11.0 × 26) ÷ 100 = 2432 ÷ 100 = **24.32**. 25.00 is a plain average of 24, 25 and 26, which ignores the abundances. The answer is close to 24 because magnesium-24 is the most abundant.', 'JAR = (79.0 × 24 + 10.0 × 25 + 11.0 × 26) ÷ 100 = 2432 ÷ 100 = **24.32**. 25.00 ialah purata biasa 24, 25 dan 26 yang mengabaikan kelimpahan. Jawapan hampir 24 kerana magnesium-24 paling banyak.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Isotope', 'Isotop'), L('Natural abundance (%)', 'Kelimpahan semula jadi (%)')],
        rows: [['²⁴Mg', '79.0'], ['²⁵Mg', '10.0'], ['²⁶Mg', '11.0']],
      },
      math: [{ expr: RAM }],
      work: [
        { label: L('Multiply each isotope', 'Darab setiap isotop'), expr: '(79.0 × 24) + (10.0 × 25) + (11.0 × 26)' },
        { label: L('Add', 'Tambah'), expr: '1896 + 250 + 286 = 2432' },
        { label: L('Divide by 100', 'Bahagi dengan 100'), expr: L('RAM = {2432}/{100} = 24.32', 'JAR = {2432}/{100} = 24.32') },
      ],
    }),

  q('b2_13', '2.4', 'refresh', ['2.4 Isotopes', '2.4 Isotop'],
    ['**Table 1** shows the proton numbers and nucleon numbers of atoms W, X, Y and Z. Which two atoms are **isotopes**?', '**Jadual 1** menunjukkan nombor proton dan nombor nukleon atom W, X, Y dan Z. Dua atom yang manakah ialah **isotop**?'],
    [['W and Y', 'W dan Y'], ['X and Z', 'X dan Z'], ['W and X', 'W dan X'], ['Y and Z', 'Y dan Z']],
    [
      ['Isotopes are atoms of the same element.', 'Isotop ialah atom-atom bagi unsur yang sama.'],
      ['Look for the same proton number with a different nucleon number.', 'Cari nombor proton yang sama tetapi nombor nukleon berbeza.'],
    ],
    ['W and Y both have proton number **6** (carbon) but nucleon numbers 12 and 13, so they differ only in neutrons: they are **isotopes**. X (11) and Z (12) are different elements even though their nucleon numbers are close.', 'W dan Y kedua-duanya mempunyai nombor proton **6** (karbon) tetapi nombor nukleon 12 dan 13, jadi hanya bilangan neutron berbeza: W dan Y ialah **isotop**. X (11) dan Z (12) ialah unsur berbeza walaupun nombor nukleonnya hampir sama.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Atom', 'Atom'), L('Proton number', 'Nombor proton'), L('Nucleon number', 'Nombor nukleon')],
        rows: [['W', '6', '12'], ['X', '11', '23'], ['Y', '6', '13'], ['Z', '12', '24']],
      },
    }),

  q('b2_14', '2.4', 'refresh', ['2.4 Uses of Isotopes', '2.4 Kegunaan Isotop'],
    ['**Table 1** pairs four isotopes with a use. Which pairs are **correct**?', '**Jadual 1** memadankan empat isotop dengan satu kegunaan. Padanan yang manakah **betul**?'],
    [['I and III', 'I dan III'], ['I and II', 'I dan II'], ['II and IV', 'II dan IV'], ['III and IV', 'III dan IV']],
    [
      ['Cobalt-60 is used in radiotherapy; phosphorus-32 is used in agriculture.', 'Kobalt-60 digunakan dalam radioterapi; fosforus-32 digunakan dalam pertanian.'],
      ['Carbon-14 dates fossils and sodium-24 finds leaking pipes.', 'Karbon-14 menganggar umur fosil dan natrium-24 mengesan paip bocor.'],
    ],
    ['I and III are right: **cobalt-60** kills cancer cells in radiotherapy and **phosphorus-32** is used to study plant metabolism. Leaks in underground pipes are traced with sodium-24, not carbon-14. Uranium-235 generates electricity in nuclear power stations; carbon-14 estimates the age of fossils.', 'I dan III betul: **kobalt-60** membunuh sel kanser dalam radioterapi dan **fosforus-32** digunakan untuk mengkaji metabolisme tumbuhan. Kebocoran paip bawah tanah dikesan dengan natrium-24, bukan karbon-14. Uranium-235 menjana elektrik di stesen janakuasa nuklear; karbon-14 menganggar umur fosil.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: ['', L('Isotope', 'Isotop'), L('Use', 'Kegunaan')],
        rows: [
          ['I', L('Cobalt-60', 'Kobalt-60'), L('Kills cancer cells in radiotherapy', 'Membunuh sel kanser dalam radioterapi')],
          ['II', L('Carbon-14', 'Karbon-14'), L('Detects leaks in underground pipes', 'Mengesan kebocoran paip bawah tanah')],
          ['III', L('Phosphorus-32', 'Fosforus-32'), L('Studies plant metabolism', 'Mengkaji metabolisme tumbuhan')],
          ['IV', 'Uranium-235', L('Estimates the age of fossils', 'Menganggar umur fosil')],
        ],
      },
    }),
])

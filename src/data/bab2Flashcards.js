import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T4 · BAB 2: MATTER AND THE ATOMIC STRUCTURE
   Same rules as the Bab 6 cards: one idea per card, an answer you can read at a glance,
   no "·" lists. A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b2f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB2_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'states', label: L('States of matter', 'Keadaan jirim') },
  { id: 'meltfreeze', label: L('Heating & cooling', 'Pemanasan & penyejukan') },
  { id: 'models', label: L('Atomic models', 'Model atom') },
  { id: 'atomstruct', label: L('Atomic structure', 'Struktur atom') },
  { id: 'isotope', label: L('Isotopes', 'Isotop') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const S = ['2.1 States of matter', '2.1 Keadaan jirim']
const H = ['2.1 Heating & cooling', '2.1 Pemanasan & penyejukan']
const M = ['2.2 Atomic models', '2.2 Model atom']
const A = ['2.3 Atomic structure', '2.3 Struktur atom']
const I = ['2.4 Isotopes', '2.4 Isotop']

export const BAB2_FLASHCARDS = [
  /* ---------- 2.1 States of matter ---------- */
  f('b2f_1', 'states', S, ['What is matter?', 'Apakah jirim?'], ['Anything that has mass and occupies space', 'Sesuatu yang mempunyai jisim dan memenuhi ruang'], ['A rainbow is not matter: it is light.', 'Pelangi bukan jirim: ia cahaya.']),
  f('b2f_2', 'states', S, ['What is matter made of?', 'Jirim terdiri daripada apa?'], ['Tiny, discrete particles', 'Zarah-zarah yang halus dan diskrit'], null),
  f('b2f_3', 'states', S, ['How are particles arranged in a solid?', 'Bagaimanakah susunan zarah dalam pepejal?'], ['Closely packed in an orderly way', 'Padat dan teratur'], null),
  f('b2f_4', 'states', S, ['How are particles arranged in a liquid?', 'Bagaimanakah susunan zarah dalam cecair?'], ['Closely packed but not orderly', 'Padat tetapi tidak teratur'], null),
  f('b2f_5', 'states', S, ['How are particles arranged in a gas?', 'Bagaimanakah susunan zarah dalam gas?'], ['Far apart from each other', 'Berjauhan antara satu sama lain'], null),
  f('b2f_6', 'states', S, ['Which state has the strongest forces of attraction between particles?', 'Keadaan manakah mempunyai daya tarikan antara zarah paling kuat?'], ['Solid', 'Pepejal'], ['Liquid is strong but less than solid; gas is weak.', 'Cecair kuat tetapi kurang daripada pepejal; gas lemah.']),
  f('b2f_7', 'states', S, ['Which state has particles with the highest kinetic energy?', 'Keadaan manakah mempunyai zarah dengan tenaga kinetik paling tinggi?'], ['Gas', 'Gas'], null),
  f('b2f_8', 'states', S, ['Name the change: solid straight to gas', 'Namakan perubahan: pepejal terus kepada gas'], ['Sublimation', 'Pemejalwapan'], null),
  f('b2f_9', 'states', S, ['Name the change: gas straight to solid', 'Namakan perubahan: gas terus kepada pepejal'], ['Deposition', 'Pengendapan'], null),
  f('b2f_10', 'states', S, ['Name the change: gas to liquid', 'Namakan perubahan: gas kepada cecair'], ['Condensation', 'Kondensasi'], ['Water droplets on a cold window at night.', 'Titisan air pada cermin tingkap yang sejuk pada waktu malam.']),
  f('b2f_11', 'states', S, ['Is heat absorbed or released during melting?', 'Adakah haba diserap atau dibebaskan semasa peleburan?'], ['Absorbed', 'Diserap'], ['Melting, boiling and sublimation absorb heat.', 'Peleburan, pendidihan dan pemejalwapan menyerap haba.']),
  f('b2f_12', 'states', S, ['What kind of particle makes up copper?', 'Apakah jenis zarah dalam kuprum?'], ['Atoms', 'Atom'], null),
  f('b2f_13', 'states', S, ['What kind of particle makes up sodium chloride, NaCl?', 'Apakah jenis zarah dalam natrium klorida, NaCl?'], ['Ions', 'Ion'], ['Ions form by transfer of electrons between atoms.', 'Ion terbentuk melalui pemindahan elektron antara atom.']),
  f('b2f_14', 'states', S, ['What kind of particle makes up oxygen gas, O₂?', 'Apakah jenis zarah dalam gas oksigen, O₂?'], ['Molecules', 'Molekul'], null),
  f('b2f_15', 'states', S, ['What is the fourth state of matter?', 'Apakah keadaan jirim yang keempat?'], ['Plasma (an ionised gas)', 'Plasma (gas terion)'], ['Most stars are plasma.', 'Kebanyakan bintang wujud dalam bentuk plasma.']),

  /* ---------- 2.1 Heating & cooling ---------- */
  f('b2f_16', 'meltfreeze', H, ['What is the melting point?', 'Apakah takat lebur?'], ['The constant temperature at which a solid becomes a liquid at a particular pressure', 'Suhu malar apabila pepejal bertukar menjadi cecair pada tekanan tertentu'], null),
  f('b2f_17', 'meltfreeze', H, ['What is the freezing point?', 'Apakah takat beku?'], ['The constant temperature at which a liquid becomes a solid at a particular pressure', 'Suhu malar apabila cecair bertukar menjadi pepejal pada tekanan tertentu'], null),
  f('b2f_18', 'meltfreeze', H, ['Why is the temperature constant during melting?', 'Mengapakah suhu malar semasa peleburan?'], ['Heat absorbed is used to overcome the forces of attraction between particles', 'Haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah'], null),
  f('b2f_19', 'meltfreeze', H, ['Why is the temperature constant during freezing?', 'Mengapakah suhu malar semasa pembekuan?'], ['Heat lost is balanced by heat released as particles attract each other to form a solid', 'Haba yang hilang diimbangi oleh haba yang dibebaskan apabila zarah menarik satu sama lain membentuk pepejal'], null),
  f('b2f_20', 'meltfreeze', H, ['On a heating curve, what is present on the flat part?', 'Pada lengkung pemanasan, apakah yang wujud pada bahagian mendatar?'], ['Solid and liquid', 'Pepejal dan cecair'], null),
  f('b2f_21', 'meltfreeze', H, ['What happens to particles in a solid as it is heated towards its melting point?', 'Apakah yang berlaku kepada zarah pepejal apabila dipanaskan menghampiri takat lebur?'], ['They vibrate faster as kinetic energy increases', 'Zarah bergetar lebih cepat kerana tenaga kinetik bertambah'], null),
  f('b2f_22', 'meltfreeze', H, ['Which substance is used in Activity 2.2 to find melting and freezing points?', 'Bahan apakah digunakan dalam Aktiviti 2.2 untuk menentukan takat lebur dan takat beku?'], ['Naphthalene, C₁₀H₈', 'Naftalena, C₁₀H₈'], ['Lauric acid, C₁₂H₂₄O₂, can be used instead.', 'Asid laurik, C₁₂H₂₄O₂, boleh digunakan sebagai pengganti.']),
  f('b2f_23', 'meltfreeze', H, ['Why is naphthalene heated in a water bath?', 'Mengapakah naftalena dipanaskan dalam kukus air?'], ['To heat it evenly; it is flammable, so no direct flame', 'Supaya dipanaskan secara seragam; ia mudah terbakar, jadi bukan dengan api terus'], null),
  f('b2f_24', 'meltfreeze', H, ['Why is the boiling tube put in a conical flask during cooling?', 'Mengapakah tabung didih dimasukkan ke dalam kelalang kon semasa penyejukan?'], ['To reduce heat loss so it cools slowly and evenly', 'Untuk mengurangkan kehilangan haba supaya penyejukan perlahan dan seragam'], null),
  f('b2f_25', 'meltfreeze', H, ['Why is naphthalene stirred while it cools?', 'Mengapakah naftalena dikacau semasa disejukkan?'], ['To keep the temperature even and avoid supercooling', 'Supaya suhu seragam dan tiada penyejukan lampau'], null),
  f('b2f_26', 'meltfreeze', H, ['What is supercooling?', 'Apakah penyejukan lampau?'], ['A liquid cooling below its freezing point before solid forms', 'Cecair menyejuk di bawah takat beku sebelum pepejal terbentuk'], null),
  f('b2f_27', 'meltfreeze', H, ['What is the melting point of lauric acid?', 'Apakah takat lebur asid laurik?'], ['43.0 °C', '43.0 °C'], null),
  f('b2f_28', 'meltfreeze', H, ['Why does alcohol on the skin feel cold?', 'Mengapakah alkohol pada kulit terasa sejuk?'], ['It evaporates, absorbing heat from the skin', 'Ia menyejat dengan menyerap haba daripada kulit'], null),

  /* ---------- 2.2 Atomic models ---------- */
  f('b2f_29', 'models', M, ['Relative charge and mass of a proton?', 'Cas relatif dan jisim relatif proton?'], ['Charge +1\nMass 1', 'Cas +1\nJisim 1'], null),
  f('b2f_30', 'models', M, ['Relative charge and mass of a neutron?', 'Cas relatif dan jisim relatif neutron?'], ['Charge 0\nMass 1', 'Cas 0\nJisim 1'], null),
  f('b2f_31', 'models', M, ['Relative charge and mass of an electron?', 'Cas relatif dan jisim relatif elektron?'], ['Charge −1\nMass 1/1840', 'Cas −1\nJisim 1/1840'], null),
  f('b2f_32', 'models', M, ['Who first introduced the idea of atoms?', 'Siapakah yang mula-mula memperkenalkan idea atom?'], ['Democritus, a Greek philosopher (about 500 BC)', 'Democritus, ahli falsafah Yunani (kira-kira 500 SM)'], null),
  f('b2f_33', 'models', M, ['Dalton\'s idea of an atom?', 'Idea Dalton tentang atom?'], ['A small sphere that cannot be created, destroyed or divided', 'Sfera kecil yang tidak boleh dicipta, dimusnahkan atau dibahagi'], null),
  f('b2f_34', 'models', M, ['Who discovered the electron?', 'Siapakah yang menemui elektron?'], ['J.J. Thomson', 'J.J. Thomson'], null),
  f('b2f_35', 'models', M, ['Thomson\'s model of the atom?', 'Model atom Thomson?'], ['A positively charged sphere with electrons in it', 'Sfera bercas positif dengan elektron di dalamnya'], null),
  f('b2f_36', 'models', M, ['Who discovered the nucleus and the proton?', 'Siapakah yang menemui nukleus dan proton?'], ['Ernest Rutherford', 'Ernest Rutherford'], ['Almost all the mass is in the nucleus.', 'Hampir seluruh jisim atom di nukleus.']),
  f('b2f_37', 'models', M, ['Bohr\'s contribution to the atomic model?', 'Sumbangan Bohr kepada model atom?'], ['Electrons move in shells around the nucleus', 'Elektron bergerak di dalam petala di sekeliling nukleus'], null),
  f('b2f_38', 'models', M, ['Who discovered the neutron?', 'Siapakah yang menemui neutron?'], ['James Chadwick', 'James Chadwick'], ['Neutrons make up almost half the mass of an atom.', 'Neutron menyumbang hampir separuh jisim atom.']),
  f('b2f_39', 'models', M, ['Order of the atomic models?', 'Urutan model atom?'], ['Dalton → Thomson → Rutherford → Bohr → Chadwick', 'Dalton → Thomson → Rutherford → Bohr → Chadwick'], null),
  f('b2f_40', 'models', M, ['Which particles are in the nucleus?', 'Zarah apakah di dalam nukleus?'], ['Protons and neutrons', 'Proton dan neutron'], null),
  f('b2f_41', 'models', M, ['Why is an atom neutral?', 'Mengapakah atom neutral?'], ['Number of protons = number of electrons', 'Bilangan proton = bilangan elektron'], null),

  /* ---------- 2.3 Atomic structure ---------- */
  f('b2f_42', 'atomstruct', A, ['What is the proton number?', 'Apakah nombor proton?'], ['The number of protons in the nucleus', 'Bilangan proton di dalam nukleus'], null),
  f('b2f_43', 'atomstruct', A, ['What is the nucleon number?', 'Apakah nombor nukleon?'], ['Protons + neutrons in the nucleus', 'Proton + neutron di dalam nukleus'], null),
  f('b2f_44', 'atomstruct', A, ['How do you find the number of neutrons?', 'Bagaimanakah mencari bilangan neutron?'], ['Nucleon number − proton number', 'Nombor nukleon − nombor proton'], null),
  f('b2f_45', 'atomstruct', A, ['In ²³₁₁Na, which number is the nucleon number?', 'Dalam ²³₁₁Na, nombor yang manakah nombor nukleon?'], ['23 (the top number)', '23 (nombor atas)'], ['The bottom number, 11, is the proton number.', 'Nombor bawah, 11, ialah nombor proton.']),
  f('b2f_46', 'atomstruct', A, ['Neutrons in ²⁷₁₃Al?', 'Neutron dalam ²⁷₁₃Al?'], ['14', '14'], ['27 − 13 = 14', '27 − 13 = 14']),
  f('b2f_47', 'atomstruct', A, ['Maximum electrons in the first three shells (proton numbers 1–20)?', 'Bilangan maksimum elektron di tiga petala pertama (nombor proton 1–20)?'], ['2, 8, 8', '2, 8, 8'], null),
  f('b2f_48', 'atomstruct', A, ['Electron arrangement of aluminium (13 electrons)?', 'Susunan elektron aluminium (13 elektron)?'], ['2.8.3', '2.8.3'], null),
  f('b2f_49', 'atomstruct', A, ['Electron arrangement of potassium (19 electrons)?', 'Susunan elektron kalium (19 elektron)?'], ['2.8.8.1', '2.8.8.1'], null),
  f('b2f_50', 'atomstruct', A, ['What are valence electrons?', 'Apakah elektron valens?'], ['Electrons in the outermost occupied shell', 'Elektron di petala terluar yang diisi elektron'], null),
  f('b2f_51', 'atomstruct', A, ['What decides the chemical properties of an element?', 'Apakah yang menentukan sifat kimia sesuatu unsur?'], ['The number of valence electrons', 'Bilangan elektron valens'], null),
  f('b2f_52', 'atomstruct', A, ['When an atom forms an ion, what changes?', 'Apabila atom membentuk ion, apakah yang berubah?'], ['Only the number of electrons', 'Hanya bilangan elektron'], ['Protons and neutrons stay the same.', 'Proton dan neutron tidak berubah.']),
  f('b2f_53', 'atomstruct', A, ['Electrons in Cl⁻ (chlorine has 17 protons)?', 'Elektron dalam Cl⁻ (klorin mempunyai 17 proton)?'], ['18', '18'], null),
  f('b2f_54', 'atomstruct', A, ['Electrons in Ca²⁺ (calcium has 20 protons)?', 'Elektron dalam Ca²⁺ (kalsium mempunyai 20 proton)?'], ['18', '18'], null),
  f('b2f_55', 'atomstruct', A, ['What does an atomic structure diagram show that an electron arrangement diagram does not?', 'Apakah yang ditunjukkan oleh rajah struktur atom tetapi tidak oleh rajah susunan elektron?'], ['The numbers of protons and neutrons in the nucleus', 'Bilangan proton dan neutron di dalam nukleus'], null),

  /* ---------- 2.4 Isotopes ---------- */
  f('b2f_56', 'isotope', I, ['What are isotopes?', 'Apakah isotop?'], ['Atoms of the same element: same number of protons, different number of neutrons', 'Atom unsur yang sama: bilangan proton sama, bilangan neutron berbeza'], null),
  f('b2f_57', 'isotope', I, ['Do isotopes have the same chemical properties?', 'Adakah isotop mempunyai sifat kimia yang sama?'], ['Yes: same number of valence electrons', 'Ya: bilangan elektron valens sama'], null),
  f('b2f_58', 'isotope', I, ['Neutrons in chlorine-35 and chlorine-37?', 'Neutron dalam klorin-35 dan klorin-37?'], ['18 and 20', '18 dan 20'], null),
  f('b2f_59', 'isotope', I, ['What is natural abundance?', 'Apakah kelimpahan semula jadi?'], ['The percentage of an isotope in a natural sample of the element', 'Peratusan isotop dalam sampel semula jadi unsur'], null),
  f('b2f_60', 'isotope', I, ['Formula for relative atomic mass from isotopes?', 'Formula jisim atom relatif daripada isotop?'], ['Σ(% isotope × mass of isotope) ÷ 100', 'Σ(% isotop × jisim isotop) ÷ 100'], null),
  f('b2f_61', 'isotope', I, ['RAM of chlorine (75% ³⁵Cl, 25% ³⁷Cl)?', 'JAR klorin (75% ³⁵Cl, 25% ³⁷Cl)?'], ['35.5', '35.5'], ['(75 × 35 + 25 × 37) ÷ 100', '(75 × 35 + 25 × 37) ÷ 100']),
  f('b2f_62', 'isotope', I, ['Cobalt-60 is used for…', 'Kobalt-60 digunakan untuk…'], ['Radiotherapy to kill cancer cells\nSterilising medical equipment', 'Radioterapi untuk membunuh sel kanser\nMensterilkan alat perubatan'], null),
  f('b2f_63', 'isotope', I, ['Iodine-131 is used for…', 'Iodin-131 digunakan untuk…'], ['Treating thyroid disease (hyperthyroidism, thyroid cancer)', 'Merawat penyakit tiroid (hipertiroidisme, kanser tiroid)'], null),
  f('b2f_64', 'isotope', I, ['Phosphorus-32 is used for…', 'Fosforus-32 digunakan untuk…'], ['Studying plant metabolism', 'Mengkaji metabolisme tumbuhan'], null),
  f('b2f_65', 'isotope', I, ['Carbon-14 is used for…', 'Karbon-14 digunakan untuk…'], ['Estimating the age of artefacts and fossils', 'Menganggar umur artifak dan fosil'], null),
  f('b2f_66', 'isotope', I, ['Sodium-24 is used for…', 'Natrium-24 digunakan untuk…'], ['Detecting leaks in underground pipes', 'Mengesan kebocoran paip bawah tanah'], null),
  f('b2f_67', 'isotope', I, ['Uranium-235 is used for…', 'Uranium-235 digunakan untuk…'], ['Generating electricity in nuclear power stations', 'Menjana elektrik di penjana kuasa nuklear'], null),
  f('b2f_68', 'isotope', I, ['Hydrogen-3 is used for…', 'Hidrogen-3 digunakan untuk…'], ['A tracer to study sewage and liquid waste', 'Pengesan untuk mengkaji kumbahan dan bahan buangan cecair'], null),
  f('b2f_69', 'isotope', I, ['Lead-210 is used for…', 'Plumbum-210 digunakan untuk…'], ['Dating layers of sand and soil (up to 80 years)', 'Menentukan umur lapisan pasir dan tanah (hingga 80 tahun)'], null),
]

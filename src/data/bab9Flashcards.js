import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T5 · BAB 1: REDOX EQUILIBRIUM
   Same rules as the Bab 6 cards: one idea per card, an answer you can read at a glance,
   no "·" lists. A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b9f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB9_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'redoxdef', label: L('Oxidation & reduction', 'Pengoksidaan & penurunan') },
  { id: 'epot', label: L('Electrode potential', 'Keupayaan elektrod') },
  { id: 'voltaic', label: L('Voltaic cells', 'Sel volta') },
  { id: 'electrol', label: L('Electrolysis', 'Elektrolisis') },
  { id: 'metalrust', label: L('Extraction & rusting', 'Pengekstrakan & pengaratan') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const R = ['1.1 Oxidation & reduction', '1.1 Pengoksidaan & penurunan']
const E = ['1.2 Electrode potential', '1.2 Keupayaan elektrod']
const V = ['1.3 Voltaic cells', '1.3 Sel volta']
const Y = ['1.4 Electrolysis', '1.4 Elektrolisis']
const X = ['1.5 Extraction of metals', '1.5 Pengekstrakan logam']
const C = ['1.6 Rusting', '1.6 Pengaratan']

export const BAB9_FLASHCARDS = [
  /* ---------- 1.1 Oxidation and reduction ---------- */
  f('b9f_1', 'redoxdef', R, ['What is a redox reaction?', 'Apakah tindak balas redoks?'], ['Oxidation and reduction happening at the same time', 'Pengoksidaan dan penurunan yang berlaku serentak'], null),
  f('b9f_2', 'redoxdef', R, ['Oxidation in terms of oxygen', 'Pengoksidaan dari segi oksigen'], ['Gain of oxygen', 'Penerimaan oksigen'], ['Reduction is the loss of oxygen.', 'Penurunan ialah kehilangan oksigen.']),
  f('b9f_3', 'redoxdef', R, ['Oxidation in terms of hydrogen', 'Pengoksidaan dari segi hidrogen'], ['Loss of hydrogen', 'Kehilangan hidrogen'], ['H₂S → S: H₂S is oxidised.', 'H₂S → S: H₂S dioksidakan.']),
  f('b9f_4', 'redoxdef', R, ['Oxidation in terms of electrons', 'Pengoksidaan dari segi elektron'], ['Loss of electrons', 'Kehilangan elektron'], ['Mg → Mg²⁺ + 2e⁻', 'Mg → Mg²⁺ + 2e⁻']),
  f('b9f_5', 'redoxdef', R, ['Reduction in terms of electrons', 'Penurunan dari segi elektron'], ['Gain of electrons', 'Penerimaan elektron'], ['Cu²⁺ + 2e⁻ → Cu', 'Cu²⁺ + 2e⁻ → Cu']),
  f('b9f_6', 'redoxdef', R, ['Oxidation in terms of oxidation number', 'Pengoksidaan dari segi nombor pengoksidaan'], ['The oxidation number increases', 'Nombor pengoksidaan bertambah'], null),
  f('b9f_7', 'redoxdef', R, ['What does an oxidising agent do?', 'Apakah yang dilakukan oleh agen pengoksidaan?'], ['It oxidises another substance and is itself reduced', 'Ia mengoksidakan bahan lain dan dirinya diturunkan'], ['It accepts electrons.', 'Ia menerima elektron.']),
  f('b9f_8', 'redoxdef', R, ['What does a reducing agent do?', 'Apakah yang dilakukan oleh agen penurunan?'], ['It reduces another substance and is itself oxidised', 'Ia menurunkan bahan lain dan dirinya dioksidakan'], ['It donates electrons.', 'Ia menderma elektron.']),
  f('b9f_9', 'redoxdef', R, ['Oxidation number of an element on its own', 'Nombor pengoksidaan unsur bebas'], ['0', '0'], ['Mg, O₂, Cl₂ are all 0.', 'Mg, O₂, Cl₂ semuanya 0.']),
  f('b9f_10', 'redoxdef', R, ['Oxidation number of oxygen in H₂O₂', 'Nombor pengoksidaan oksigen dalam H₂O₂'], ['−1', '−1'], ['Oxygen is usually −2; peroxides are the exception.', 'Oksigen biasanya −2; peroksida ialah pengecualian.']),
  f('b9f_11', 'redoxdef', R, ['Oxidation number of hydrogen in NaH', 'Nombor pengoksidaan hidrogen dalam NaH'], ['−1', '−1'], ['In metal hydrides H is −1, not +1.', 'Dalam hidrida logam H ialah −1, bukan +1.']),
  f('b9f_12', 'redoxdef', R, ['Oxidation number of Mn in KMnO₄', 'Nombor pengoksidaan Mn dalam KMnO₄'], ['+7', '+7'], ['So its name is potassium manganate(VII).', 'Jadi namanya kalium manganat(VII).']),
  f('b9f_13', 'redoxdef', R, ['Oxidation number of Cr in K₂Cr₂O₇', 'Nombor pengoksidaan Cr dalam K₂Cr₂O₇'], ['+6', '+6'], ['Potassium dichromate(VI).', 'Kalium dikromat(VI).']),
  f('b9f_14', 'redoxdef', R, ['IUPAC name of MnO₂', 'Nama IUPAC bagi MnO₂'], ['Manganese(IV) oxide', 'Mangan(IV) oksida'], null),
  f('b9f_15', 'redoxdef', R, ['Colour change: acidified KMnO₄ acting as an oxidising agent', 'Perubahan warna: KMnO₄ berasid sebagai agen pengoksidaan'], ['Purple → colourless', 'Ungu → tidak berwarna'], null),
  f('b9f_16', 'redoxdef', R, ['Colour change: acidified K₂Cr₂O₇ acting as an oxidising agent', 'Perubahan warna: K₂Cr₂O₇ berasid sebagai agen pengoksidaan'], ['Orange → green', 'Jingga → hijau'], null),
  f('b9f_17', 'redoxdef', R, ['Colour change: Fe²⁺ oxidised to Fe³⁺', 'Perubahan warna: Fe²⁺ dioksidakan kepada Fe³⁺'], ['Pale green → yellowish-brown', 'Hijau pucat → perang kekuningan'], ['Bromine water does this; zinc powder reverses it.', 'Air bromin melakukannya; serbuk zink membalikkannya.']),
  f('b9f_18', 'redoxdef', R, ['Test: Fe²⁺ with NaOH', 'Ujian: Fe²⁺ dengan NaOH'], ['Green precipitate', 'Mendakan hijau'], ['Fe³⁺ gives a brown precipitate.', 'Fe³⁺ memberikan mendakan perang.']),
  f('b9f_19', 'redoxdef', R, ['Colour of iodine in 1,1,1-trichloroethane', 'Warna iodin dalam 1,1,1-trikloroetana'], ['Purple', 'Ungu'], ['Bromine in it is brown.', 'Bromin di dalamnya berwarna perang.']),
  f('b9f_20', 'redoxdef', R, ['Order of halogens as oxidising agents', 'Susunan halogen sebagai agen pengoksidaan'], ['F₂ > Cl₂ > Br₂ > I₂', 'F₂ > Cl₂ > Br₂ > I₂'], ['A halogen displaces the halides below it.', 'Halogen menyesarkan halida di bawahnya.']),

  /* ---------- 1.2 Standard electrode potential ---------- */
  f('b9f_21', 'epot', E, ['Standard conditions for E°', 'Keadaan piawai bagi E°'], ['1.0 mol dm⁻³ ions\n1 atm gas pressure\n25 °C (298 K)', 'Ion 1.0 mol dm⁻³\nTekanan gas 1 atm\n25 °C (298 K)'], ['Platinum is used where an inert electrode is needed.', 'Platinum digunakan jika elektrod lengai diperlukan.']),
  f('b9f_22', 'epot', E, ['E° of the standard hydrogen electrode', 'E° elektrod hidrogen piawai'], ['0.00 V', '0.00 V'], ['It is the reference for all other half-cells.', 'Ia rujukan bagi semua sel setengah lain.']),
  f('b9f_23', 'epot', E, ['More positive E° means…', 'E° lebih positif bermaksud…'], ['A stronger oxidising agent (easily reduced)', 'Agen pengoksidaan lebih kuat (mudah diturunkan)'], null),
  f('b9f_24', 'epot', E, ['More negative E° means…', 'E° lebih negatif bermaksud…'], ['A stronger reducing agent (easily oxidised)', 'Agen penurunan lebih kuat (mudah dioksidakan)'], null),
  f('b9f_25', 'epot', E, ['E° of Zn²⁺/Zn', 'E° bagi Zn²⁺/Zn'], ['−0.76 V', '−0.76 V'], null),
  f('b9f_26', 'epot', E, ['E° of Cu²⁺/Cu', 'E° bagi Cu²⁺/Cu'], ['+0.34 V', '+0.34 V'], null),
  f('b9f_27', 'epot', E, ['E° of Ag⁺/Ag', 'E° bagi Ag⁺/Ag'], ['+0.80 V', '+0.80 V'], null),
  f('b9f_28', 'epot', E, ['E° of Mg²⁺/Mg', 'E° bagi Mg²⁺/Mg'], ['−2.38 V', '−2.38 V'], null),
  f('b9f_29', 'epot', E, ['E° of Fe³⁺/Fe²⁺', 'E° bagi Fe³⁺/Fe²⁺'], ['+0.77 V', '+0.77 V'], ['Br₂ (+1.07 V) can oxidise Fe²⁺; I₂ (+0.54 V) cannot.', 'Br₂ (+1.07 V) boleh mengoksidakan Fe²⁺; I₂ (+0.54 V) tidak boleh.']),
  f('b9f_30', 'epot', E, ['Strongest reducing agent in Table 1.6', 'Agen penurunan paling kuat dalam Jadual 1.6'], ['Li (−3.04 V)', 'Li (−3.04 V)'], null),
  f('b9f_31', 'epot', E, ['Strongest oxidising agent in Table 1.6', 'Agen pengoksidaan paling kuat dalam Jadual 1.6'], ['F₂ (+2.87 V)', 'F₂ (+2.87 V)'], null),
  f('b9f_32', 'epot', E, ['When will metal X displace metal Y from its salt solution?', 'Bilakah logam X menyesarkan logam Y daripada larutan garamnya?'], ['When X has a more negative E° than Y', 'Apabila X mempunyai E° lebih negatif daripada Y'], ['Cu + AgNO₃ reacts; Cu + Mg(NO₃)₂ does not.', 'Cu + AgNO₃ bertindak balas; Cu + Mg(NO₃)₂ tidak.']),
  f('b9f_33', 'epot', E, ['Halide ions as reducing agents down Group 17', 'Ion halida sebagai agen penurunan menuruni Kumpulan 17'], ['Become stronger: I⁻ is the strongest', 'Semakin kuat: I⁻ paling kuat'], null),

  /* ---------- 1.3 Voltaic cells ---------- */
  f('b9f_34', 'voltaic', V, ['Energy change in a voltaic cell', 'Perubahan tenaga dalam sel volta'], ['Chemical → electrical', 'Kimia → elektrik'], null),
  f('b9f_35', 'voltaic', V, ['Negative terminal of a voltaic cell', 'Terminal negatif sel volta'], ['Anode: oxidation happens here', 'Anod: pengoksidaan berlaku di sini'], ['It is the metal with the more negative E°.', 'Ia logam dengan E° lebih negatif.']),
  f('b9f_36', 'voltaic', V, ['Positive terminal of a voltaic cell', 'Terminal positif sel volta'], ['Cathode: reduction happens here', 'Katod: penurunan berlaku di sini'], null),
  f('b9f_37', 'voltaic', V, ['Direction of electron flow in the wire', 'Arah aliran elektron dalam wayar'], ['Negative terminal → positive terminal', 'Terminal negatif → terminal positif'], ['Current flows the opposite way.', 'Arus mengalir ke arah sebaliknya.']),
  f('b9f_38', 'voltaic', V, ['Formula for E°cell', 'Formula bagi E°sel'], ['E°cell = E°(cathode) − E°(anode)', 'E°sel = E°(katod) − E°(anod)'], ['Never multiply E° by the mole ratio.', 'Jangan darab E° dengan nisbah mol.']),
  f('b9f_39', 'voltaic', V, ['E°cell of the Daniell cell (Zn/Cu)', 'E°sel sel Daniell (Zn/Cu)'], ['+1.10 V', '+1.10 V'], ['+0.34 − (−0.76)', '+0.34 − (−0.76)']),
  f('b9f_40', 'voltaic', V, ['Function of the salt bridge', 'Fungsi titian garam'], ['Lets ions move to complete the circuit', 'Membenarkan ion bergerak untuk melengkapkan litar'], ['It also keeps the two solutions apart.', 'Ia juga memisahkan kedua-dua larutan.']),
  f('b9f_41', 'voltaic', V, ['A common salt bridge', 'Titian garam yang biasa'], ['Filter paper soaked in saturated KNO₃', 'Kertas turas yang direndam dalam KNO₃ tepu'], ['A porous pot does the same job.', 'Pasu berliang melakukan tugas yang sama.']),
  f('b9f_42', 'voltaic', V, ['Cell notation of the Daniell cell', 'Notasi sel bagi sel Daniell'], ['Zn | Zn²⁺ || Cu²⁺ | Cu', 'Zn | Zn²⁺ || Cu²⁺ | Cu'], ['Anode on the left; || is the salt bridge.', 'Anod di kiri; || ialah titian garam.']),
  f('b9f_43', 'voltaic', V, ['How to get a higher cell voltage', 'Cara mendapat voltan sel lebih tinggi'], ['Use two metals further apart in the electrochemical series', 'Guna dua logam yang lebih jauh dalam siri elektrokimia'], null),
  f('b9f_44', 'voltaic', V, ['Daniell cell: what happens to the blue CuSO₄?', 'Sel Daniell: apakah berlaku kepada CuSO₄ biru?'], ['It fades as Cu²⁺ is deposited as copper', 'Ia pudar kerana Cu²⁺ terenap sebagai kuprum'], null),

  /* ---------- 1.4 Electrolysis ---------- */
  f('b9f_45', 'electrol', Y, ['What is an electrolyte?', 'Apakah elektrolit?'], ['A substance that conducts electricity when molten or in aqueous solution, and is decomposed', 'Bahan yang mengkonduksikan elektrik dalam keadaan leburan atau larutan akueus, dan diuraikan'], null),
  f('b9f_46', 'electrol', Y, ['Example of a non-electrolyte', 'Contoh bukan elektrolit'], ['Glucose or acetamide', 'Glukosa atau asetamida'], ['They exist as molecules, with no free ions.', 'Wujud sebagai molekul, tanpa ion bebas.']),
  f('b9f_47', 'electrol', Y, ['Energy change in an electrolytic cell', 'Perubahan tenaga dalam sel elektrolisis'], ['Electrical → chemical', 'Elektrik → kimia'], null),
  f('b9f_48', 'electrol', Y, ['Anode in an electrolytic cell', 'Anod dalam sel elektrolisis'], ['Joined to the positive terminal; oxidation occurs', 'Disambung ke terminal positif; pengoksidaan berlaku'], null),
  f('b9f_49', 'electrol', Y, ['Molten PbBr₂: product at the anode', 'Leburan PbBr₂: hasil di anod'], ['Brown bromine gas', 'Gas bromin perang'], ['2Br⁻ → Br₂ + 2e⁻', '2Br⁻ → Br₂ + 2e⁻']),
  f('b9f_50', 'electrol', Y, ['Molten PbBr₂: product at the cathode', 'Leburan PbBr₂: hasil di katod'], ['Grey lead', 'Plumbum kelabu'], ['Pb²⁺ + 2e⁻ → Pb', 'Pb²⁺ + 2e⁻ → Pb']),
  f('b9f_51', 'electrol', Y, ['Three factors for aqueous electrolysis', 'Tiga faktor bagi elektrolisis larutan akueus'], ['E° value of ions\nConcentration of ions\nType of electrode', 'Nilai E° ion\nKepekatan ion\nJenis elektrod'], null),
  f('b9f_52', 'electrol', Y, ['Which cation is discharged at the cathode?', 'Kation manakah dinyahcas di katod?'], ['The one with the more positive E°', 'Yang mempunyai E° lebih positif'], null),
  f('b9f_53', 'electrol', Y, ['Which anion is discharged at the anode (by E°)?', 'Anion manakah dinyahcas di anod (mengikut E°)?'], ['The one with the less positive E°', 'Yang mempunyai E° kurang positif'], ['OH⁻ (+0.40 V) beats SO₄²⁻ and NO₃⁻.', 'OH⁻ (+0.40 V) mengatasi SO₄²⁻ dan NO₃⁻.']),
  f('b9f_54', 'electrol', Y, ['Concentrated HCl: product at the anode', 'HCl pekat: hasil di anod'], ['Chlorine (bleaches moist blue litmus)', 'Klorin (melunturkan litmus biru lembap)'], ['Concentration matters only for halide ions.', 'Kepekatan penting hanya bagi ion halida.']),
  f('b9f_55', 'electrol', Y, ['Very dilute HCl: product at the anode', 'HCl sangat cair: hasil di anod'], ['Oxygen (relights a glowing splint)', 'Oksigen (menyalakan kayu uji berbara)'], null),
  f('b9f_56', 'electrol', Y, ['CuSO₄ with copper electrodes: anode', 'CuSO₄ dengan elektrod kuprum: anod'], ['Copper ionises and the anode thins', 'Kuprum mengion dan anod menipis'], ['The blue colour stays the same.', 'Warna biru tidak berubah.']),
  f('b9f_57', 'electrol', Y, ['Electroplating: the object goes at the…', 'Penyaduran: objek diletakkan di…'], ['Cathode', 'Katod'], ['Plating metal is the anode; electrolyte holds its ions.', 'Logam penyadur ialah anod; elektrolit mengandungi ionnya.']),
  f('b9f_58', 'electrol', Y, ['Purifying copper: the impure copper is the…', 'Penulenan kuprum: kuprum tak tulen ialah…'], ['Anode', 'Anod'], ['Impurities collect below the anode.', 'Bendasing terkumpul di bawah anod.']),

  /* ---------- 1.5 Extraction & 1.6 Rusting ---------- */
  f('b9f_59', 'metalrust', X, ['Metals more reactive than carbon are extracted by…', 'Logam lebih reaktif daripada karbon diekstrak melalui…'], ['Electrolysis of the molten compound', 'Elektrolisis sebatian lebur'], ['K, Na, Mg, Al', 'K, Na, Mg, Al']),
  f('b9f_60', 'metalrust', X, ['Metals less reactive than carbon are extracted by…', 'Logam kurang reaktif daripada karbon diekstrak melalui…'], ['Reduction with carbon', 'Penurunan oleh karbon'], ['Zn, Fe, Sn, Pb', 'Zn, Fe, Sn, Pb']),
  f('b9f_61', 'metalrust', X, ['Why is cryolite added to alumina?', 'Mengapakah kriolit ditambah kepada alumina?'], ['To lower the melting point', 'Untuk menurunkan takat lebur'], ['Pure Al₂O₃ melts at about 2000 °C.', 'Al₂O₃ tulen melebur pada kira-kira 2000 °C.']),
  f('b9f_62', 'metalrust', X, ['Aluminium extraction: cathode half-equation', 'Pengekstrakan aluminium: persamaan setengah katod'], ['Al³⁺ + 3e⁻ → Al', 'Al³⁺ + 3e⁻ → Al'], null),
  f('b9f_63', 'metalrust', X, ['Blast furnace: reaction that makes the reducing gas', 'Relau bagas: tindak balas yang menghasilkan gas penurunan'], ['C + CO₂ → 2CO', 'C + CO₂ → 2CO'], null),
  f('b9f_64', 'metalrust', X, ['Blast furnace: purpose of limestone', 'Relau bagas: tujuan batu kapur'], ['Removes SiO₂ as slag (CaSiO₃)', 'Menyingkirkan SiO₂ sebagai sanga (CaSiO₃)'], null),
  f('b9f_65', 'metalrust', X, ['Use of the thermite reaction', 'Kegunaan tindak balas termit'], ['Welding railway tracks', 'Mengimpal landasan kereta api'], ['Fe₂O₃ + 2Al → Al₂O₃ + 2Fe', 'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe']),
  f('b9f_66', 'metalrust', C, ['What is rust?', 'Apakah karat?'], ['Hydrated iron(III) oxide', 'Ferum(III) oksida terhidrat'], ['Formula: Fe₂O₃·xH₂O', 'Formula: Fe₂O₃·xH₂O']),
  f('b9f_67', 'metalrust', C, ['Rusting: anode half-equation', 'Pengaratan: persamaan setengah anod'], ['Fe → Fe²⁺ + 2e⁻', 'Fe → Fe²⁺ + 2e⁻'], ['At the centre of the water drop (low O₂).', 'Di tengah titisan air (kurang O₂).']),
  f('b9f_68', 'metalrust', C, ['Rusting: cathode half-equation', 'Pengaratan: persamaan setengah katod'], ['O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻'], ['At the edge of the water drop (more O₂).', 'Di pinggir titisan air (lebih O₂).']),
  f('b9f_69', 'metalrust', C, ['K₃Fe(CN)₆ turns blue with…', 'K₃Fe(CN)₆ menjadi biru dengan…'], ['Fe²⁺ ions (iron is rusting)', 'Ion Fe²⁺ (besi berkarat)'], ['Pink with phenolphthalein means OH⁻ ions.', 'Merah jambu dengan fenolftalein bermaksud ion OH⁻.']),
  f('b9f_70', 'metalrust', C, ['Metals that slow down rusting when touching iron', 'Logam yang memperlahankan pengaratan apabila menyentuh besi'], ['Mg, Al, Zn (more electropositive)', 'Mg, Al, Zn (lebih elektropositif)'], ['Sn, Pb and Cu speed it up.', 'Sn, Pb dan Cu mempercepatnya.']),
  f('b9f_71', 'metalrust', C, ['Sacrificial protection uses…', 'Perlindungan korban menggunakan…'], ['Mg or Zn blocks joined to the iron', 'Blok Mg atau Zn yang disambung pada besi'], ['Used on ship hulls, bridges and underground pipes.', 'Digunakan pada badan kapal, jambatan dan paip bawah tanah.']),
  f('b9f_72', 'metalrust', C, ['What is galvanising?', 'Apakah penggalvanian?'], ['Coating iron with zinc', 'Menyalut besi dengan zink'], null),
  f('b9f_73', 'metalrust', C, ['Stainless steel is iron alloyed with…', 'Keluli nirkarat ialah aloi besi dengan…'], ['Carbon, chromium and nickel', 'Karbon, kromium dan nikel'], null),
]

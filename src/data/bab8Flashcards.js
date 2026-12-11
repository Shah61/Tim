import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T4 · BAB 8: MANUFACTURED SUBSTANCES IN INDUSTRY
   One idea per card, an answer you can read at a glance, no "·" lists.
   A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b8f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB8_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'alloy', label: L('Alloy structure', 'Struktur aloi') },
  { id: 'alloyuse', label: L('Alloys & uses', 'Aloi & kegunaan') },
  { id: 'glass', label: L('Glass', 'Kaca') },
  { id: 'ceramic', label: L('Ceramics', 'Seramik') },
  { id: 'composite', label: L('Composites', 'Komposit') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const A = ['8.1 Alloys', '8.1 Aloi']
const G = ['8.2 Glass', '8.2 Kaca']
const C = ['8.3 Ceramics', '8.3 Seramik']
const K = ['8.4 Composites', '8.4 Komposit']

export const BAB8_FLASHCARDS = [
  /* ---------- 8.1 Alloy structure and properties ---------- */
  f('b8f_1', 'alloy', A, ['What is an alloy?', 'Apakah aloi?'], ['A mixture of two or more elements, mainly a metal', 'Campuran dua atau lebih unsur, unsur utamanya logam'], null),
  f('b8f_2', 'alloy', A, ['Atoms in a pure metal', 'Atom dalam logam tulen'], ['One type, same size, in orderly layers', 'Satu jenis, sama saiz, dalam lapisan teratur'], null),
  f('b8f_3', 'alloy', A, ['Why is a pure metal ductile?', 'Mengapakah logam tulen mulur?'], ['Its layers of atoms slide over each other easily', 'Lapisan atomnya mudah menggelongsor antara satu sama lain'], null),
  f('b8f_4', 'alloy', A, ['Why is a pure metal malleable?', 'Mengapakah logam tulen boleh ditempa?'], ['Atoms slide into the empty spaces to form a new shape', 'Atom menggelongsor mengisi ruang kosong membentuk bentuk baharu'], null),
  f('b8f_5', 'alloy', A, ['Why is an alloy harder than its pure metal?', 'Mengapakah aloi lebih keras daripada logam tulennya?'], ['Foreign atoms of a different size stop the layers sliding', 'Atom asing yang berlainan saiz menghalang lapisan menggelongsor'], null),
  f('b8f_6', 'alloy', A, ['Two main benefits of alloying', 'Dua kebaikan utama pengaloian'], ['Harder and stronger\nMore resistant to corrosion', 'Lebih keras dan kuat\nLebih tahan kakisan'], null),
  f('b8f_7', 'alloy', A, ['Hardness test: bigger dent means...', 'Ujian kekerasan: lekuk lebih besar bermaksud...'], ['Softer material', 'Bahan lebih lembut'], ['Bronze gives a smaller dent than copper.', 'Gangsa memberi lekuk lebih kecil daripada kuprum.']),
  f('b8f_8', 'alloy', A, ['Hardness test: why drop the weight from the same height?', 'Ujian kekerasan: mengapa jatuhkan pemberat dari ketinggian sama?'], ['Same force each time (fixed variable)', 'Daya sama setiap kali (pemboleh ubah dimalarkan)'], null),
  f('b8f_9', 'alloy', A, ['Corrosion test: what happens to iron after a week in water?', 'Ujian kakisan: apa berlaku pada besi selepas seminggu dalam air?'], ['Brown rust forms', 'Karat perang terbentuk'], ['Stainless steel stays shiny.', 'Keluli nirkarat kekal berkilat.']),
  f('b8f_10', 'alloy', A, ['What is a superconductor?', 'Apakah superkonduktor?'], ['A material with no electrical resistance at very low temperature', 'Bahan tanpa rintangan elektrik pada suhu sangat rendah'], ['Used in Maglev trains.', 'Digunakan dalam kereta api Maglev.']),
  f('b8f_11', 'alloy', A, ['18 K gold: percentage of gold', 'Emas 18 K: peratus emas'], ['75%', '75%'], ['18 ÷ 24 × 100%.', '18 ÷ 24 × 100%.']),
  f('b8f_12', 'alloy', A, ['Why add copper to gold for rings?', 'Mengapa tambah kuprum kepada emas untuk cincin?'], ['To make it harder', 'Untuk menjadikannya lebih keras'], null),

  /* ---------- 8.1 Alloys and their uses ---------- */
  f('b8f_13', 'alloyuse', A, ['Bronze: composition', 'Gangsa: komposisi'], ['90% copper, 10% tin', '90% kuprum, 10% stanum'], null),
  f('b8f_14', 'alloyuse', A, ['Bronze: uses', 'Gangsa: kegunaan'], ['Medals, monuments, trophies', 'Pingat, tugu, piala'], ['Tugu Negara is bronze.', 'Tugu Negara diperbuat daripada gangsa.']),
  f('b8f_15', 'alloyuse', A, ['Brass: composition', 'Loyang: komposisi'], ['70% copper, 30% zinc', '70% kuprum, 30% zink'], null),
  f('b8f_16', 'alloyuse', A, ['Brass: uses', 'Loyang: kegunaan'], ['Musical instruments, door knobs, keys', 'Alatan muzik, tombol pintu, kunci'], null),
  f('b8f_17', 'alloyuse', A, ['Steel: composition', 'Keluli: komposisi'], ['About 98% iron, 0.2–2% carbon', 'Kira-kira 98% besi, 0.2–2% karbon'], null),
  f('b8f_18', 'alloyuse', A, ['Steel: uses', 'Keluli: kegunaan'], ['Buildings, railway tracks, car bodies', 'Bangunan, landasan kereta api, badan kereta'], null),
  f('b8f_19', 'alloyuse', A, ['Stainless steel: composition', 'Keluli nirkarat: komposisi'], ['73% Fe, 18% Cr, 8% Ni, 1% C', '73% Fe, 18% Cr, 8% Ni, 1% C'], null),
  f('b8f_20', 'alloyuse', A, ['Stainless steel: uses', 'Keluli nirkarat: kegunaan'], ['Cutlery, sinks, surgical tools', 'Sudu garpu, singki, alatan pembedahan'], null),
  f('b8f_21', 'alloyuse', A, ['Duralumin: main metal', 'Duralumin: logam utama'], ['Aluminium (93%)', 'Aluminium (93%)'], ['Plus Cu, Mg and Mn.', 'Ditambah Cu, Mg dan Mn.']),
  f('b8f_22', 'alloyuse', A, ['Duralumin: uses', 'Duralumin: kegunaan'], ['Aeroplane bodies, racing bicycles', 'Badan kapal terbang, basikal lumba'], ['Strong but low density.', 'Kuat tetapi ketumpatan rendah.']),
  f('b8f_23', 'alloyuse', A, ['Pewter: composition', 'Piuter: komposisi'], ['95% tin, 3.5% antimony, 1.5% copper', '95% stanum, 3.5% antimoni, 1.5% kuprum'], null),
  f('b8f_24', 'alloyuse', A, ['Pewter: uses', 'Piuter: kegunaan'], ['Souvenirs, trophies, ornaments', 'Cenderamata, piala, barangan perhiasan'], null),

  /* ---------- 8.2 Glass ---------- */
  f('b8f_25', 'glass', G, ['Main substance in every type of glass', 'Bahan utama dalam setiap jenis kaca'], ['Silica, SiO₂', 'Silika, SiO₂'], null),
  f('b8f_26', 'glass', G, ['Basic properties of glass', 'Sifat asas kaca'], ['Hard but brittle\nTransparent\nChemically inert\nInsulator', 'Keras tetapi rapuh\nLut sinar\nLengai secara kimia\nPenebat'], null),
  f('b8f_27', 'glass', G, ['Fused silica glass is made from...', 'Kaca silika terlakur diperbuat daripada...'], ['SiO₂ only', 'SiO₂ sahaja'], ['Melts at about 1800 °C.', 'Melebur pada kira-kira 1800 °C.']),
  f('b8f_28', 'glass', G, ['Fused silica glass: use', 'Kaca silika terlakur: kegunaan'], ['Telescope lenses', 'Kanta teleskop'], ['Hardly expands or contracts.', 'Hampir tidak mengembang atau mengecut.']),
  f('b8f_29', 'glass', G, ['Soda-lime glass is made from...', 'Kaca soda kapur diperbuat daripada...'], ['SiO₂, Na₂CO₃ and CaCO₃', 'SiO₂, Na₂CO₃ dan CaCO₃'], null),
  f('b8f_30', 'glass', G, ['What does soda do in glass-making?', 'Apakah fungsi soda dalam pembuatan kaca?'], ['Lowers the melting point of silica', 'Menurunkan takat lebur silika'], ['Soda-lime glass melts near 1000 °C.', 'Kaca soda kapur melebur sekitar 1000 °C.']),
  f('b8f_31', 'glass', G, ['Soda-lime glass: weakness', 'Kaca soda kapur: kelemahan'], ['Cracks with sudden temperature change', 'Retak dengan perubahan suhu mendadak'], null),
  f('b8f_32', 'glass', G, ['Soda-lime glass: uses', 'Kaca soda kapur: kegunaan'], ['Bottles, jars, windows', 'Botol, balang, tingkap'], null),
  f('b8f_33', 'glass', G, ['Extra oxides in borosilicate glass', 'Oksida tambahan dalam kaca borosilikat'], ['B₂O₃ and Al₂O₃', 'B₂O₃ dan Al₂O₃'], null),
  f('b8f_34', 'glass', G, ['Why borosilicate glass does not crack when heated', 'Mengapa kaca borosilikat tidak retak apabila dipanaskan'], ['Low coefficient of expansion', 'Pekali pengembangan rendah'], ['Used for beakers, flasks, cookware.', 'Digunakan untuk bikar, kelalang, alatan memasak.']),
  f('b8f_35', 'glass', G, ['Lead glass is made from...', 'Kaca plumbum diperbuat daripada...'], ['SiO₂, Na₂CO₃ and PbO', 'SiO₂, Na₂CO₃ dan PbO'], ['Lead replaces calcium.', 'Plumbum menggantikan kalsium.']),
  f('b8f_36', 'glass', G, ['Lead glass: special property and use', 'Kaca plumbum: sifat istimewa dan kegunaan'], ['High refractive index: prisms', 'Indeks pembiasan tinggi: prisma'], null),
  f('b8f_37', 'glass', G, ['Why not keep food in lead glass?', 'Mengapa tidak simpan makanan dalam kaca plumbum?'], ['Toxic lead may leach into the food', 'Plumbum beracun mungkin meresap ke dalam makanan'], null),

  /* ---------- 8.3 Ceramics ---------- */
  f('b8f_38', 'ceramic', C, ['What is a ceramic?', 'Apakah seramik?'], ['An inorganic, non-metallic solid hardened by heating', 'Pepejal bukan organik, bukan logam yang dikeraskan melalui pemanasan'], null),
  f('b8f_39', 'ceramic', C, ['Bonds holding the atoms of a ceramic', 'Ikatan yang memegang atom seramik'], ['Strong covalent and ionic bonds', 'Ikatan kovalen dan ion yang kuat'], null),
  f('b8f_40', 'ceramic', C, ['Why are ceramics brittle?', 'Mengapakah seramik rapuh?'], ['Atoms cannot slide, so a force breaks the bonds', 'Atom tidak dapat menggelongsor, jadi daya memutuskan ikatan'], null),
  f('b8f_41', 'ceramic', C, ['Why do ceramics not conduct electricity?', 'Mengapakah seramik tidak mengkonduksikan elektrik?'], ['Electrons are not free to move', 'Elektron tidak bebas bergerak'], null),
  f('b8f_42', 'ceramic', C, ['Traditional ceramics are made from...', 'Seramik tradisional diperbuat daripada...'], ['Clay such as kaolin', 'Tanah liat seperti kaolin'], ['Kaolin: Al₂O₃.2SiO₂.2H₂O.', 'Kaolin: Al₂O₃.2SiO₂.2H₂O.']),
  f('b8f_43', 'ceramic', C, ['Traditional ceramics: uses', 'Seramik tradisional: kegunaan'], ['Bricks, pottery, crockery', 'Batu-bata, tembikar, pinggan mangkuk'], null),
  f('b8f_44', 'ceramic', C, ['Advanced ceramics are made from...', 'Seramik termaju diperbuat daripada...'], ['Oxides, carbides and nitrides', 'Oksida, karbida dan nitrida'], null),
  f('b8f_45', 'ceramic', C, ['Silicon carbide: uses', 'Silikon karbida: kegunaan'], ['Cutting discs, brake discs', 'Cakera pemotong, cakera brek'], null),
  f('b8f_46', 'ceramic', C, ['Tungsten carbide ring: why?', 'Cincin tungsten karbida: mengapa?'], ['Hard and abrasion-resistant', 'Keras dan tahan lelasan'], null),
  f('b8f_47', 'ceramic', C, ['Ceramic used for dental implants', 'Seramik untuk implan gigi'], ['Zirconia', 'Zirkonia'], ['Alumina is used for knee bones.', 'Alumina digunakan untuk tulang lutut.']),
  f('b8f_48', 'ceramic', C, ['Why ceramics are in MRI machines', 'Mengapa seramik dalam mesin MRI'], ['Superconductivity', 'Superkonduktiviti'], null),
  f('b8f_49', 'ceramic', C, ['Ion that makes clay brown', 'Ion yang menjadikan tanah liat perang'], ['Fe³⁺', 'Fe³⁺'], null),

  /* ---------- 8.4 Composites ---------- */
  f('b8f_50', 'composite', K, ['What is a composite material?', 'Apakah bahan komposit?'], ['Two or more non-homogeneous substances: matrix + strengthening', 'Dua atau lebih bahan bukan homogen: matriks + pengukuhan'], null),
  f('b8f_51', 'composite', K, ['Function of the matrix', 'Fungsi bahan matriks'], ['Surrounds and binds the strengthening substance', 'Mengelilingi dan mengikat bahan pengukuhan'], null),
  f('b8f_52', 'composite', K, ['Wood: matrix and strengthening', 'Kayu: matriks dan pengukuhan'], ['Lignin\nCellulose fibre', 'Lignin\nGentian selulosa'], null),
  f('b8f_53', 'composite', K, ['Teeth are a composite of...', 'Gigi ialah komposit...'], ['Hydroxyapatite and collagen', 'Hidroksiapatit dan kolagen'], null),
  f('b8f_54', 'composite', K, ['Reinforced concrete: matrix and strengthening', 'Konkrit diperkukuhkan: matriks dan pengukuhan'], ['Concrete\nSteel bars or wire mesh', 'Konkrit\nTetulang keluli atau jejaring dawai'], null),
  f('b8f_55', 'composite', K, ['What does steel add to concrete?', 'Apakah yang ditambah oleh keluli kepada konkrit?'], ['High tensile strength', 'Kekuatan regangan tinggi'], ['Concrete alone is weak when stretched.', 'Konkrit sahaja lemah apabila diregang.']),
  f('b8f_56', 'composite', K, ['Reinforced concrete: uses', 'Konkrit diperkukuhkan: kegunaan'], ['Bridges, dams, buildings', 'Jambatan, empangan, bangunan'], null),
  f('b8f_57', 'composite', K, ['Fibreglass: matrix and strengthening', 'Kaca gentian: matriks dan pengukuhan'], ['Plastic\nGlass fibre', 'Plastik\nGentian kaca'], null),
  f('b8f_58', 'composite', K, ['Fibreglass: uses', 'Kaca gentian: kegunaan'], ['Helmets, car bumpers, circuit boards, water tanks', 'Topi keledar, bampar kereta, papan litar, tangki air'], null),
  f('b8f_59', 'composite', K, ['Three layers of an optical fibre', 'Tiga lapisan gentian optik'], ['Core\nCladding\nProtective jacket', 'Teras\nLapisan salutan\nJaket pelindung'], null),
  f('b8f_60', 'composite', K, ['How does light travel in an optical fibre?', 'Bagaimanakah cahaya bergerak dalam gentian optik?'], ['Total internal reflection along the core', 'Pantulan dalam penuh di sepanjang teras'], null),
  f('b8f_61', 'composite', K, ['Optical fibre vs copper wire: advantage', 'Gentian optik lwn wayar kuprum: kelebihan'], ['More data, no electromagnetic interference', 'Lebih banyak data, tiada gangguan elektromagnet'], null),
  f('b8f_62', 'composite', K, ['Photochromic glass: strengthening substances', 'Kaca fotokromik: bahan pengukuhan'], ['AgCl and CuCl', 'AgCl dan CuCl'], null),
  f('b8f_63', 'composite', K, ['Why photochromic glass darkens in sunlight', 'Mengapa kaca fotokromik menjadi gelap di bawah matahari'], ['Silver atoms form and block light', 'Atom argentum terbentuk dan menghalang cahaya'], ['CuCl catalyses the change back.', 'CuCl memangkinkan perubahan berbalik.']),
  f('b8f_64', 'composite', K, ['Superconductor composite YBCO is...', 'Komposit superkonduktor YBCO ialah...'], ['Yttrium barium copper oxide', 'Itrium barium kuprum oksida'], ['Makes magnets for MRI and NMR.', 'Menghasilkan magnet untuk MRI dan NMR.']),
]

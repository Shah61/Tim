import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T5 · BAB 4: POLYMER
   One idea per card, an answer you can read at a glance, no "·" lists.
   A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b12f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB12_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'polybasic', label: L('Polymer basics', 'Asas polimer') },
  { id: 'polyrxn', label: L('Polymerisation', 'Pempolimeran') },
  { id: 'latex', label: L('Latex & coagulation', 'Lateks & penggumpalan') },
  { id: 'vulcan', label: L('Vulcanisation', 'Pemvulkanan') },
  { id: 'synrub', label: L('Synthetic rubber', 'Getah sintetik') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const P = ['4.1 Polymer', '4.1 Polimer']
const N = ['4.2 Natural rubber', '4.2 Getah asli']
const S = ['4.3 Synthetic rubber', '4.3 Getah sintetik']

export const BAB12_FLASHCARDS = [
  /* ---------- Polymer basics ---------- */
  f('b12f_1', 'polybasic', P, ['What is a polymer?', 'Apakah polimer?'], ['A long-chain molecule of many repeating units', 'Molekul berantai panjang daripada banyak unit berulang'], null),
  f('b12f_2', 'polybasic', P, ['The repeating unit of a polymer', 'Unit berulang polimer'], ['Monomer', 'Monomer'], null),
  f('b12f_3', 'polybasic', P, ['Polymerisation', 'Pempolimeran'], ['Reaction joining monomers into a polymer', 'Tindak balas mencantumkan monomer menjadi polimer'], null),
  f('b12f_4', 'polybasic', P, ['Three natural polymers', 'Tiga polimer semula jadi'], ['Starch\nProtein\nCotton (cellulose)', 'Kanji\nProtein\nKapas (selulosa)'], null),
  f('b12f_5', 'polybasic', P, ['Monomer of starch and cellulose', 'Monomer kanji dan selulosa'], ['Glucose', 'Glukosa'], null),
  f('b12f_6', 'polybasic', P, ['Monomer of protein', 'Monomer protein'], ['Amino acids', 'Asid amino'], null),
  f('b12f_7', 'polybasic', P, ['Four synthetic polymers', 'Empat polimer sintetik'], ['Nylon\nPolyethene\nPolystyrene\nPVC', 'Nilon\nPolietena\nPolistirena\nPVC'], ['"Plastic" is the general name for synthetic polymers.', '"Plastik" ialah nama umum polimer sintetik.']),
  f('b12f_8', 'polybasic', P, ['Thermoplastic', 'Termoplastik'], ['Melts when heated, can be remoulded and recycled', 'Melebur apabila dipanaskan, boleh diacu semula dan dikitar semula'], ['Polyethene, PVC, nylon.', 'Polietena, PVC, nilon.']),
  f('b12f_9', 'polybasic', P, ['Thermoset', 'Termoset'], ['Cannot be remoulded; chars when heated', 'Tidak dapat diacu semula; hangus apabila dipanaskan'], ['Melamine, bakelite.', 'Melamina, bakelit.']),
  f('b12f_10', 'polybasic', P, ['Elastomer', 'Elastomer'], ['Stretches and returns to its shape', 'Meregang dan kembali ke bentuk asal'], ['Polyurethane, SBR.', 'Poliuretana, SBR.']),
  f('b12f_11', 'polybasic', P, ['Structure of a thermoset', 'Struktur termoset'], ['Many cross-links between chains', 'Banyak rangkai silang antara rantai'], null),
  f('b12f_12', 'polybasic', P, ['Plastic pollution problem', 'Masalah pencemaran plastik'], ['Non-biodegradable; microplastics enter the food chain', 'Tidak terbiodegradasi; mikroplastik memasuki rantai makanan'], ['A plastic bottle takes up to 450 years to break down.', 'Botol plastik mengambil masa sehingga 450 tahun untuk terurai.']),
  f('b12f_13', 'polybasic', P, ['Photodegradable plastic', 'Plastik fotodegradasi'], ['Breaks down in light', 'Terurai oleh cahaya'], ['Biodegradable plastic is broken down by bacteria.', 'Plastik biodegradasi diuraikan oleh bakteria.']),

  /* ---------- Polymerisation ---------- */
  f('b12f_14', 'polyrxn', P, ['Two types of polymerisation', 'Dua jenis pempolimeran'], ['Addition\nCondensation', 'Penambahan\nKondensasi'], null),
  f('b12f_15', 'polyrxn', P, ['Monomers for addition polymerisation need...', 'Monomer pempolimeran penambahan memerlukan...'], ['A C=C double bond', 'Ikatan ganda dua C=C'], null),
  f('b12f_16', 'polyrxn', P, ['What happens to C=C in addition polymerisation?', 'Apa berlaku kepada C=C dalam pempolimeran penambahan?'], ['It opens and the monomers join', 'Ia terbuka dan monomer bergabung'], null),
  f('b12f_17', 'polyrxn', P, ['Ethene polymerises to...', 'Etena berpolimer menjadi...'], ['Polyethene', 'Polietena'], ['Plastic bags, bottles, wrapping.', 'Beg plastik, botol, pembungkus.']),
  f('b12f_18', 'polyrxn', P, ['Propene polymerises to...', 'Propena berpolimer menjadi...'], ['Polypropene', 'Polipropena'], ['Toys, textiles, lab equipment.', 'Alat mainan, tekstil, alatan makmal.']),
  f('b12f_19', 'polyrxn', P, ['Chloroethene polymerises to...', 'Kloroetena berpolimer menjadi...'], ['Polyvinyl chloride, PVC', 'Polivinil klorida, PVC'], ['Water pipes, electrical insulation.', 'Paip air, penebat elektrik.']),
  f('b12f_20', 'polyrxn', P, ['Styrene polymerises to...', 'Stirena berpolimer menjadi...'], ['Polystyrene', 'Polistirena'], ['Light heat insulator; food packaging.', 'Penebat haba ringan; pembungkus makanan.']),
  f('b12f_21', 'polyrxn', P, ['Condensation polymerisation', 'Pempolimeran kondensasi'], ['Two different monomers join and release a small molecule', 'Dua monomer berbeza bergabung dan membebaskan molekul kecil'], ['Each monomer has two functional groups.', 'Setiap monomer mempunyai dua kumpulan berfungsi.']),
  f('b12f_22', 'polyrxn', P, ['Monomers of Terylene', 'Monomer terilena'], ['1,2-ethanediol\nTerephthalic acid', '1,2-etanadiol\nAsid tereftalik'], null),
  f('b12f_23', 'polyrxn', P, ['By-product when Terylene forms', 'Hasil sampingan pembentukan terilena'], ['Water', 'Air'], ['Terylene is a polyester.', 'Terilena ialah poliester.']),
  f('b12f_24', 'polyrxn', P, ['Monomers of nylon', 'Monomer nilon'], ['1,6-hexanediamine\nDecanedioyl dichloride', '1,6-heksanadiamina\nDekanadioil diklorida'], null),
  f('b12f_25', 'polyrxn', P, ['By-product when nylon forms', 'Hasil sampingan pembentukan nilon'], ['Hydrogen chloride, HCl', 'Hidrogen klorida, HCl'], ['Nylon is a polyamide.', 'Nilon ialah poliamida.']),
  f('b12f_26', 'polyrxn', P, ['Nylon activity: where does nylon form?', 'Aktiviti nilon: di mana nilon terbentuk?'], ['At the surface between the two layers', 'Di permukaan antara dua lapisan'], null),
  f('b12f_27', 'polyrxn', P, ['Polymer used for waterproof roof coatings', 'Polimer untuk salutan bumbung kalis air'], ['Acrylic', 'Akrilik'], null),

  /* ---------- Latex & coagulation ---------- */
  f('b12f_28', 'latex', N, ['Polymer in natural rubber', 'Polimer dalam getah asli'], ['Polyisoprene', 'Poliisoprena'], null),
  f('b12f_29', 'latex', N, ['IUPAC name of isoprene', 'Nama IUPAC isoprena'], ['2-methylbuta-1,3-diene', '2-metilbut-1,3-diena'], null),
  f('b12f_30', 'latex', N, ['Latex is a...', 'Lateks ialah...'], ['Colloid, not a solution', 'Koloid, bukan larutan'], null),
  f('b12f_31', 'latex', N, ['Why rubber particles in latex repel', 'Mengapa zarah getah dalam lateks saling menolak'], ['Negatively charged protein membrane', 'Membran protein bercas negatif'], null),
  f('b12f_32', 'latex', N, ['Rubber tree brought to Malaysia in...', 'Pokok getah dibawa ke Malaysia pada...'], ['1877', '1877'], ['Hevea brasiliensis.', 'Hevea brasiliensis.']),
  f('b12f_33', 'latex', N, ['Natural rubber when hot', 'Getah asli apabila panas'], ['Soft and sticky', 'Lembut dan melekit'], null),
  f('b12f_34', 'latex', N, ['Why natural rubber is easily oxidised', 'Mengapa getah asli mudah dioksidakan'], ['Oxygen attacks its C=C bonds', 'Oksigen menyerang ikatan C=C'], null),
  f('b12f_35', 'latex', N, ['How acid coagulates latex', 'Bagaimana asid menggumpalkan lateks'], ['H⁺ neutralises the negative charge on the membrane', 'H⁺ meneutralkan cas negatif pada membran'], null),
  f('b12f_36', 'latex', N, ['After the charge is neutralised...', 'Selepas cas dineutralkan...'], ['Particles collide, membranes break, polymers clump', 'Zarah berlanggar, membran pecah, polimer bergumpal'], null),
  f('b12f_37', 'latex', N, ['Why latex coagulates on its own', 'Mengapa lateks menggumpal dengan sendiri'], ['Bacteria produce lactic acid', 'Bakteria menghasilkan asid laktik'], ['This is slower than adding acid.', 'Ini lebih perlahan daripada menambah asid.']),
  f('b12f_38', 'latex', N, ['Two coagulants', 'Dua bahan penggumpal'], ['Formic acid\nVinegar (ethanoic acid)', 'Asid formik\nCuka (asid etanoik)'], null),
  f('b12f_39', 'latex', N, ['Three anticoagulants', 'Tiga bahan antigumpal'], ['Ammonia solution\nBarium hydroxide\nFormaldehyde', 'Larutan ammonia\nBarium hidroksida\nFormaldehid'], null),
  f('b12f_40', 'latex', N, ['How ammonia keeps latex liquid', 'Bagaimana ammonia mengekalkan lateks cecair'], ['OH⁻ neutralises acid from bacteria', 'OH⁻ meneutralkan asid daripada bakteria'], null),

  /* ---------- Vulcanisation ---------- */
  f('b12f_41', 'vulcan', N, ['What is vulcanisation?', 'Apakah pemvulkanan?'], ['Forming cross-links between rubber chains', 'Membentuk rangkai silang antara rantai getah'], null),
  f('b12f_42', 'vulcan', N, ['Who patented vulcanisation, and when?', 'Siapa mempatenkan pemvulkanan, dan bila?'], ['Charles Goodyear, 1844', 'Charles Goodyear, 1844'], null),
  f('b12f_43', 'vulcan', N, ['Where does sulphur attach in vulcanisation?', 'Di mana sulfur terikat dalam pemvulkanan?'], ['At the C=C double bonds', 'Pada ikatan ganda dua C=C'], null),
  f('b12f_44', 'vulcan', N, ['Lab vulcanising solution', 'Larutan pemvulkanan di makmal'], ['S₂Cl₂ in methylbenzene', 'S₂Cl₂ dalam metilbenzena'], ['Use a fume chamber.', 'Gunakan kebuk wasap.']),
  f('b12f_45', 'vulcan', N, ['Three sulphur-free vulcanising methods', 'Tiga kaedah pemvulkanan tanpa sulfur'], ['Peroxide\nMetal oxides\nRadiation', 'Peroksida\nLogam oksida\nSinaran'], ['More eco-friendly.', 'Lebih mesra alam.']),
  f('b12f_46', 'vulcan', N, ['Why vulcanised rubber is more elastic', 'Mengapa getah tervulkan lebih kenyal'], ['Cross-links stop the chains sliding', 'Rangkai silang menghalang rantai menggelongsor'], null),
  f('b12f_47', 'vulcan', N, ['Why vulcanised rubber resists oxidation', 'Mengapa getah tervulkan tahan pengoksidaan'], ['Fewer C=C bonds left', 'Kurang ikatan C=C yang tinggal'], null),
  f('b12f_48', 'vulcan', N, ['Why vulcanised rubber resists heat', 'Mengapa getah tervulkan tahan haba'], ['A lot of heat is needed to break the cross-links', 'Banyak haba diperlukan untuk memutuskan rangkai silang'], null),
  f('b12f_49', 'vulcan', N, ['Vulcanised vs unvulcanised: hardness', 'Tervulkan lwn tidak tervulkan: kekerasan'], ['Hard\nSoft', 'Keras\nLembut'], null),
  f('b12f_50', 'vulcan', N, ['Elasticity test: the more elastic strip...', 'Ujian kekenyalan: jalur yang lebih kenyal...'], ['Returns to its original length (L₃ = L₁)', 'Kembali ke panjang asal (L₃ = L₁)'], null),

  /* ---------- Synthetic rubber ---------- */
  f('b12f_51', 'synrub', S, ['What is synthetic rubber?', 'Apakah getah sintetik?'], ['An elastic synthetic polymer (elastomer)', 'Polimer sintetik yang kenyal (elastomer)'], ['Made mostly from petroleum by-products.', 'Kebanyakannya daripada produk sampingan petroleum.']),
  f('b12f_52', 'synrub', S, ['Properties of synthetic rubber', 'Ciri-ciri getah sintetik'], ['Heat, chemical and oxidation resistant\nElastic and hard', 'Tahan haba, bahan kimia dan pengoksidaan\nKenyal dan keras'], null),
  f('b12f_53', 'synrub', S, ['Neoprene: other name', 'Neoprena: nama lain'], ['Polychloroprene', 'Polikloroprena'], null),
  f('b12f_54', 'synrub', S, ['Neoprene: uses', 'Neoprena: kegunaan'], ['Belts, petrol hoses, gloves', 'Tali sawat, paip getah petrol, sarung tangan'], ['Does not burn easily.', 'Tidak mudah terbakar.']),
  f('b12f_55', 'synrub', S, ['SBR: uses', 'SBR: kegunaan'], ['Tyres, shoe soles', 'Tayar, tapak kasut'], ['Abrasion resistant.', 'Tahan pelelasan.']),
  f('b12f_56', 'synrub', S, ['Silicone rubber: uses', 'Getah silikon: kegunaan'], ['Medical implants, cookware, sealants', 'Implan perubatan, alatan memasak, bahan kedap'], ['High temperature, inert.', 'Tahan suhu tinggi, lengai.']),
  f('b12f_57', 'synrub', S, ['Thiokol: use', 'Tiokol: kegunaan'], ['Sealant', 'Bahan kedap'], ['Oil and solvent resistant.', 'Tahan minyak dan pelarut.']),
  f('b12f_58', 'synrub', S, ['Nitrile rubber: use', 'Getah nitril: kegunaan'], ['Gloves', 'Sarung tangan'], ['Oil and solvent resistant.', 'Tahan minyak dan pelarut.']),
  f('b12f_59', 'synrub', S, ['Why industry prefers synthetic rubber', 'Mengapa industri memilih getah sintetik'], ['Mass-produced, no reliance on weather or tree disease', 'Dihasilkan besar-besaran, tidak bergantung pada cuaca atau penyakit pokok'], null),
  f('b12f_60', 'synrub', S, ['Disadvantage of synthetic rubber', 'Kelemahan getah sintetik'], ['Decomposes very slowly', 'Terurai sangat perlahan'], ['Old tyres pile up.', 'Tayar lama berlonggok.']),
  f('b12f_61', 'synrub', S, ['Limit of natural rubber', 'Kekangan getah asli'], ['Not resistant to heat or solvents', 'Tidak tahan haba atau pelarut'], null),
  f('b12f_62', 'synrub', S, ['Ekoprena and Pureprena', 'Ekoprena dan Pureprena'], ['Advanced eco-friendly rubbers from the Malaysian Rubber Board', 'Getah termaju mesra alam daripada Lembaga Getah Malaysia'], null),
]

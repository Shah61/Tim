import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T5 · BAB 5: CONSUMER AND INDUSTRIAL CHEMISTRY
   One idea per card, an answer you can read at a glance, no "·" lists.
   A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b13f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB13_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'oilfat', label: L('Oils & fats', 'Minyak & lemak') },
  { id: 'cleaner', label: L('Soap & detergent', 'Sabun & detergen') },
  { id: 'additive', label: L('Food additives', 'Bahan tambah makanan') },
  { id: 'medcos', label: L('Medicines & cosmetics', 'Ubat & kosmetik') },
  { id: 'nanogreen', label: L('Nano & green tech', 'Nano & teknologi hijau') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const O = ['5.1 Oils and fats', '5.1 Minyak dan lemak']
const C = ['5.2 Cleaning agents', '5.2 Bahan pencuci']
const A = ['5.3 Food additives', '5.3 Bahan tambah makanan']
const M = ['5.4 Medicines and cosmetics', '5.4 Ubat dan kosmetik']
const N = ['5.5 Nanotechnology', '5.5 Nanoteknologi']
const G = ['5.6 Green technology', '5.6 Teknologi Hijau']

export const BAB13_FLASHCARDS = [
  /* ---------- Oils & fats ---------- */
  f('b13f_1', 'oilfat', O, ['Oils and fats are...', 'Minyak dan lemak ialah...'], ['Esters of fatty acids and glycerol', 'Ester asid lemak dan gliserol'], null),
  f('b13f_2', 'oilfat', O, ['IUPAC name of glycerol', 'Nama IUPAC gliserol'], ['Propane-1,2,3-triol', 'Propana-1,2,3-triol'], null),
  f('b13f_3', 'oilfat', O, ['Glycerol + 3 fatty acids gives...', 'Gliserol + 3 asid lemak menghasilkan...'], ['A fat + 3H₂O', 'Lemak + 3H₂O'], null),
  f('b13f_4', 'oilfat', O, ['Oil vs fat: state at room temperature', 'Minyak lwn lemak: keadaan pada suhu bilik'], ['Liquid\nSolid', 'Cecair\nPepejal'], null),
  f('b13f_5', 'oilfat', O, ['Oil vs fat: main source', 'Minyak lwn lemak: sumber utama'], ['Plants\nAnimals', 'Tumbuhan\nHaiwan'], null),
  f('b13f_6', 'oilfat', O, ['Oils are mostly...', 'Minyak kebanyakannya...'], ['Unsaturated (have C=C)', 'Tak tepu (ada C=C)'], ['Lower melting point.', 'Takat lebur lebih rendah.']),
  f('b13f_7', 'oilfat', O, ['Three saturated fatty acids', 'Tiga asid lemak tepu'], ['Palmitic\nLauric\nStearic', 'Palmitik\nLaurik\nStearik'], null),
  f('b13f_8', 'oilfat', O, ['Three unsaturated fatty acids', 'Tiga asid lemak tak tepu'], ['Oleic\nLinoleic\nLinolenic', 'Oleik\nLinoleik\nLinolenik'], null),
  f('b13f_9', 'oilfat', O, ['Hydrogenation of oil', 'Penghidrogenan minyak'], ['H₂ into hot oil with a nickel catalyst', 'H₂ ke dalam minyak panas dengan mangkin nikel'], null),
  f('b13f_10', 'oilfat', O, ['Why hydrogenated oil is solid', 'Mengapa minyak terhidrogen pepejal'], ['Molecular mass and melting point increase', 'Jisim molekul dan takat lebur meningkat'], ['This makes margarine.', 'Ini menghasilkan marjerin.']),
  f('b13f_11', 'oilfat', O, ['Why unsaturated oils go rancid faster', 'Mengapa minyak tak tepu cepat tengik'], ['Oxygen attacks the C=C bonds', 'Oksigen menyerang ikatan C=C'], null),
  f('b13f_12', 'oilfat', O, ['Vitamins absorbed with fats', 'Vitamin yang diserap bersama lemak'], ['A, D, E, K', 'A, D, E, K'], null),
  f('b13f_13', 'oilfat', O, ['Fuel made from palm oil', 'Bahan api daripada minyak sawit'], ['Biodiesel', 'Biodiesel'], null),
  f('b13f_14', 'oilfat', O, ['Too much saturated fat can cause...', 'Terlalu banyak lemak tepu boleh menyebabkan...'], ['Heart disease, obesity, arteriosclerosis', 'Penyakit jantung, obesiti, arteriosklerosis'], null),

  /* ---------- Soap & detergent ---------- */
  f('b13f_15', 'cleaner', C, ['What is soap?', 'Apakah sabun?'], ['Sodium or potassium salt of a fatty acid', 'Garam natrium atau kalium asid lemak'], ['RCOO⁻Na⁺', 'RCOO⁻Na⁺']),
  f('b13f_16', 'cleaner', C, ['What is a detergent?', 'Apakah detergen?'], ['Sodium salt of a sulphonic acid', 'Garam natrium asid sulfonik'], ['Made from petroleum.', 'Dibuat daripada petroleum.']),
  f('b13f_17', 'cleaner', C, ['Saponification', 'Saponifikasi'], ['Oil/fat + concentrated alkali → soap + glycerol', 'Minyak/lemak + alkali pekat → sabun + gliserol'], null),
  f('b13f_18', 'cleaner', C, ['Soap from palm oil', 'Sabun daripada minyak sawit'], ['Sodium palmitate', 'Natrium palmitat'], null),
  f('b13f_19', 'cleaner', C, ['Two steps to make a detergent', 'Dua langkah membuat detergen'], ['Sulphonation (conc. H₂SO₄)\nNeutralisation (NaOH)', 'Pensulfonan (H₂SO₄ pekat)\nPeneutralan (NaOH)'], null),
  f('b13f_20', 'cleaner', C, ['Two types of detergent', 'Dua jenis detergen'], ['Sodium alkyl sulphate\nSodium alkylbenzene sulphonate', 'Natrium alkil sulfat\nNatrium alkilbenzena sulfonat'], null),
  f('b13f_21', 'cleaner', C, ['Hydrophobic part of the anion', 'Bahagian hidrofobik anion'], ['Hydrocarbon tail: dissolves in grease', 'Ekor hidrokarbon: larut dalam gris'], null),
  f('b13f_22', 'cleaner', C, ['Hydrophilic part of the anion', 'Bahagian hidrofilik anion'], ['Charged head: dissolves in water', 'Kepala bercas: larut dalam air'], null),
  f('b13f_23', 'cleaner', C, ['First step of cleansing action', 'Langkah pertama tindakan pencucian'], ['Lowers the surface tension of water', 'Merendahkan tegangan permukaan air'], null),
  f('b13f_24', 'cleaner', C, ['Why grease droplets stay apart', 'Mengapa titisan gris kekal berasingan'], ['Negative heads on their surface repel', 'Kepala negatif pada permukaannya saling menolak'], ['They form an emulsion.', 'Ia membentuk emulsi.']),
  f('b13f_25', 'cleaner', C, ['Soap in hard water', 'Sabun dalam air liat'], ['Forms scum with Ca²⁺ and Mg²⁺', 'Membentuk kekat dengan Ca²⁺ dan Mg²⁺'], null),
  f('b13f_26', 'cleaner', C, ['Detergent in hard water', 'Detergen dalam air liat'], ['Still effective: no scum', 'Masih berkesan: tiada kekat'], null),
  f('b13f_27', 'cleaner', C, ['Soap in acidic water', 'Sabun dalam air berasid'], ['Not effective: insoluble organic acid forms', 'Tidak berkesan: asid organik tak larut terbentuk'], null),
  f('b13f_28', 'cleaner', C, ['Enzymes in detergent remove...', 'Enzim dalam detergen menyingkirkan...'], ['Protein stains like blood', 'Kotoran protein seperti darah'], ['Protease, amylase, lipase, cellulase.', 'Protease, amilase, lipase, selulase.']),
  f('b13f_29', 'cleaner', C, ['Optical whitener', 'Pemutih optik'], ['Fluorescent dye: fabric looks whiter', 'Pewarna pendarfluor: fabrik kelihatan lebih putih'], null),
  f('b13f_30', 'cleaner', C, ['Sodium tripolyphosphate in detergent', 'Natrium tripolifosfat dalam detergen'], ['Water softener (builder)', 'Pelembut air (pembina)'], null),

  /* ---------- Food additives ---------- */
  f('b13f_31', 'additive', A, ['Laws on food additives', 'Undang-undang bahan tambah makanan'], ['Food Act 1983\nFood Regulations 1985', 'Akta Makanan 1983\nPeraturan-Peraturan Makanan 1985'], null),
  f('b13f_32', 'additive', A, ['Preservative function', 'Fungsi pengawet'], ['Slows the growth of microorganisms', 'Melambatkan pertumbuhan mikroorganisma'], null),
  f('b13f_33', 'additive', A, ['Preservative in sausages', 'Pengawet dalam sosej'], ['Sodium nitrite', 'Natrium nitrit'], null),
  f('b13f_34', 'additive', A, ['Preservative in chilli sauce', 'Pengawet dalam sos cili'], ['Benzoic acid', 'Asid benzoik'], null),
  f('b13f_35', 'additive', A, ['Preservative in dried fruit', 'Pengawet dalam buah kering'], ['Sulphur dioxide', 'Sulfur dioksida'], null),
  f('b13f_36', 'additive', A, ['Antioxidant function', 'Fungsi pengantioksida'], ['Stops fats being oxidised and going rancid', 'Menghalang lemak dioksidakan dan menjadi tengik'], null),
  f('b13f_37', 'additive', A, ['Three antioxidants', 'Tiga pengantioksida'], ['Ascorbic acid (vit. C)\nCitric acid\nTocopherol (vit. E)', 'Asid askorbik (vit. C)\nAsid sitrik\nTokoferol (vit. E)'], null),
  f('b13f_38', 'additive', A, ['MSG is a...', 'MSG ialah...'], ['Flavour enhancer', 'Penambah perisa'], null),
  f('b13f_39', 'additive', A, ['Stevia', 'Stevia'], ['Natural sweetener about 300× sweeter than sugar', 'Pemanis semula jadi kira-kira 300× lebih manis daripada gula'], null),
  f('b13f_40', 'additive', A, ['Ester for pineapple flavour', 'Ester untuk perisa nanas'], ['Ethyl butanoate', 'Etil butanoat'], ['Pear: propyl ethanoate.', 'Pear: propil etanoat.']),
  f('b13f_41', 'additive', A, ['Stabilisers in jam and jelly', 'Penstabil dalam jem dan jeli'], ['Pectin\nAgar', 'Pektin\nAgar'], null),
  f('b13f_42', 'additive', A, ['Emulsifier function', 'Fungsi pengemulsi'], ['Lets oil and water mix without separating', 'Membolehkan minyak dan air bercampur tanpa terpisah'], ['Lecithin in chocolate.', 'Lesitin dalam coklat.']),
  f('b13f_43', 'additive', A, ['Four thickeners', 'Empat pemekat'], ['Starch\nGelatin\nAcacia gum\nXanthan gum', 'Kanji\nGelatin\nGam akasia\nGam xantan'], null),
  f('b13f_44', 'additive', A, ['Colouring that gives brown', 'Pewarna yang memberi warna perang'], ['Caramel', 'Karamel'], null),
  f('b13f_45', 'additive', A, ['Effects of too many additives', 'Kesan bahan tambah berlebihan'], ['Allergies, asthma, rashes, hyperactivity', 'Alahan, asma, ruam, hiperaktif'], null),

  /* ---------- Medicines & cosmetics ---------- */
  f('b13f_46', 'medcos', M, ['Ginger as medicine', 'Halia sebagai ubat'], ['Removes wind, prevents colds', 'Membuang angin, mencegah selesema'], null),
  f('b13f_47', 'medcos', M, ['Aloe vera as medicine', 'Lidah buaya sebagai ubat'], ['Skin problems and burns', 'Masalah kulit dan luka terbakar'], null),
  f('b13f_48', 'medcos', M, ['Three analgesics', 'Tiga analgesik'], ['Aspirin\nParacetamol\nCodeine', 'Aspirin\nParasetamol\nKodeina'], null),
  f('b13f_49', 'medcos', M, ['Why not give aspirin to children', 'Mengapa aspirin tidak diberi kepada kanak-kanak'], ['Acidic: can cause stomach ulcers', 'Berasid: boleh menyebabkan ulser perut'], null),
  f('b13f_50', 'medcos', M, ['Paracetamol overdose damages the...', 'Dos berlebihan parasetamol merosakkan...'], ['Liver', 'Hati'], null),
  f('b13f_51', 'medcos', M, ['Why finish an antibiotic course', 'Mengapa habiskan antibiotik'], ['So bacteria do not become resistant', 'Supaya bakteria tidak menjadi rintang'], null),
  f('b13f_52', 'medcos', M, ['Antiseptic vs disinfectant', 'Antiseptik lwn disinfektan'], ['On the body surface\nOn non-living objects', 'Pada permukaan badan\nPada objek bukan hidup'], null),
  f('b13f_53', 'medcos', M, ['Antihistamine side effect', 'Kesan sampingan antihistamin'], ['Drowsiness', 'Mengantuk'], null),
  f('b13f_54', 'medcos', M, ['Long-term corticosteroid side effects', 'Kesan sampingan kortikosteroid jangka panjang'], ['Moon face, high blood pressure, high blood sugar', 'Muka sembap, tekanan darah tinggi, gula darah tinggi'], null),
  f('b13f_55', 'medcos', M, ['Medicines for psychosis', 'Ubat untuk psikosis'], ['Haloperidol\nChlorpromazine\nClozapine', 'Haloperidol\nKlorpromazin\nKlozapin'], null),
  f('b13f_56', 'medcos', M, ['Three types of cosmetic', 'Tiga jenis kosmetik'], ['Makeup\nTreatment\nFragrance', 'Rias\nPerawatan\nPewangi'], null),
  f('b13f_57', 'medcos', M, ['Paraben in cosmetics', 'Paraben dalam kosmetik'], ['Preservative', 'Pengawet'], null),
  f('b13f_58', 'medcos', M, ['Mercury in whitening cream', 'Merkuri dalam krim pemutih'], ['Banned: damages kidneys and nerves', 'Dilarang: merosakkan buah pinggang dan saraf'], null),
  f('b13f_59', 'medcos', M, ['Hydroquinone harm', 'Kemudaratan hidrokuinon'], ['Hypersensitive skin, less pigment, UV exposure', 'Kulit hipersensitif, kurang pigmen, terdedah UV'], null),

  /* ---------- Nano & green tech ---------- */
  f('b13f_60', 'nanogreen', N, ['Nanoscale size range', 'Julat saiz skala nano'], ['1–100 nm', '1–100 nm'], ['1 nm = 10⁻⁹ m.', '1 nm = 10⁻⁹ m.']),
  f('b13f_61', 'nanogreen', N, ['Nanotechnology', 'Nanoteknologi'], ['Developing materials or devices using nanoparticle properties', 'Membangunkan bahan atau peranti menggunakan ciri zarah nano'], ['Term from Norio Taniguchi, 1974.', 'Istilah oleh Norio Taniguchi, 1974.']),
  f('b13f_62', 'nanogreen', N, ['What is graphene?', 'Apakah grafena?'], ['A single layer of carbon atoms in hexagons', 'Satu lapisan atom karbon dalam heksagon'], null),
  f('b13f_63', 'nanogreen', N, ['Who isolated graphene, and when?', 'Siapa mengasingkan grafena, dan bila?'], ['Geim and Novoselov, 2004', 'Geim dan Novoselov, 2004'], ['Nobel Prize 2010.', 'Anugerah Nobel 2010.']),
  f('b13f_64', 'nanogreen', N, ['Physical properties of graphene', 'Sifat fizik grafena'], ['Strong, transparent, conducts, impermeable, elastic', 'Kuat, lut sinar, mengkonduksi, tidak telap, kenyal'], null),
  f('b13f_65', 'nanogreen', N, ['Most reactive carbon allotrope', 'Alotrop karbon paling reaktif'], ['Graphene', 'Grafena'], ['Graphene oxide is a catalyst.', 'Grafena oksida ialah mangkin.']),
  f('b13f_66', 'nanogreen', N, ['Why graphene suits sensors', 'Mengapa grafena sesuai untuk sensor'], ['Very large surface area', 'Luas permukaan sangat besar'], null),
  f('b13f_67', 'nanogreen', G, ['Green technology', 'Teknologi Hijau'], ['Technology that reduces human impact on the environment', 'Teknologi yang mengurangkan impak manusia terhadap alam sekitar'], ['National Green Technology Policy 2009.', 'Dasar Teknologi Hijau Negara 2009.']),
  f('b13f_68', 'nanogreen', G, ['What is leachate?', 'Apakah larut resap?'], ['Polluted liquid from water seeping through solid waste', 'Cecair tercemar daripada air yang meresap melalui sisa pepejal'], null),
  f('b13f_69', 'nanogreen', G, ['Electrocoagulation', 'Elektropenggumpalan'], ['Electrolysis makes pollutants form flocs', 'Elektrolisis menyebabkan bahan pencemar membentuk flok'], ['Carbon or copper electrodes.', 'Elektrod karbon atau kuprum.']),
  f('b13f_70', 'nanogreen', G, ['Heavy metals in industrial wastewater', 'Logam berat dalam air sisa industri'], ['Arsenic\nMercury\nLead', 'Arsenik\nMerkuri\nPlumbum'], null),
  f('b13f_71', 'nanogreen', G, ['Use of treated sludge', 'Kegunaan enapcemar yang dirawat'], ['Fertiliser', 'Baja'], null),
  f('b13f_72', 'nanogreen', G, ['Why collect landfill methane', 'Mengapa kumpul metana tapak pelupusan'], ['Fuel, and keeps a greenhouse gas out of the air', 'Bahan api, dan menghalang gas rumah hijau ke udara'], null),
]

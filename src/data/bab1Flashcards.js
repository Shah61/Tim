import { L } from './dsl.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM KIMIA T4 · BAB 1: INTRODUCTION TO CHEMISTRY
   One idea per card, an answer you can read at a glance, no "·" lists.
   A "\n" in an answer puts each part on its own row.
   f(id, deck, [tag], [front], [back], [tip]) — each pair is [English, Bahasa Melayu].
   Ids start with b1f so they never clash with other chapters' card ids ("Got it" is stored by id).
   ================================================================ */

export const BAB1_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'chemlife', label: L('Chemistry in life', 'Kimia dalam kehidupan') },
  { id: 'scimethod', label: L('Scientific method', 'Kaedah saintifik') },
  { id: 'ppe', label: L('Protection & safety', 'Pelindung & keselamatan') },
  { id: 'storage', label: L('Storage & disposal', 'Penyimpanan & pelupusan') },
  { id: 'hazard', label: L('Hazards & accidents', 'Bahaya & kemalangan') },
]

const f = (id, deck, tag, front, back, tip) => ({
  id,
  deck,
  tag: L(tag[0], tag[1]),
  front: L(front[0], front[1]),
  back: L(back[0], back[1]),
  tip: tip ? L(tip[0], tip[1]) : null,
})

const A = ['1.1 Chemistry in life', '1.1 Kimia dalam kehidupan']
const B = ['1.2 Scientific method', '1.2 Kaedah saintifik']
const C = ['1.3 Apparatus & chemicals', '1.3 Radas & bahan kimia']

export const BAB1_FLASHCARDS = [
  /* ---------- 1.1 Chemistry in daily life ---------- */
  f('b1f_1', 'chemlife', A, ['What is chemistry?', 'Apakah kimia?'], ['The study of the structure, properties, composition and interaction of matter', 'Kajian tentang struktur, sifat, komposisi dan interaksi jirim'], null),
  f('b1f_2', 'chemlife', A, ['Where does the word "chemistry" come from?', 'Dari manakah perkataan "kimia" berasal?'], ['The Arabic word al-kimiya', 'Perkataan Arab al-kimiya'], null),
  f('b1f_3', 'chemlife', A, ['Name a food chemical that makes food last longer', 'Namakan bahan kimia makanan yang menjadikan makanan tahan lama'], ['Preservative', 'Pengawet'], null),
  f('b1f_4', 'chemlife', A, ['Name a food chemical that slows the oxidation of fats', 'Namakan bahan kimia makanan yang melambatkan pengoksidaan lemak'], ['Antioxidant', 'Pengantioksida'], null),
  f('b1f_5', 'chemlife', A, ['Which field uses antibiotics and antiseptics?', 'Bidang manakah menggunakan antibiotik dan antiseptik?'], ['Medicine', 'Perubatan'], null),
  f('b1f_6', 'chemlife', A, ['What does an analgesic do?', 'Apakah fungsi analgesik?'], ['Relieves pain', 'Melegakan kesakitan'], ['Example: paracetamol.', 'Contoh: parasetamol.']),
  f('b1f_7', 'chemlife', A, ['What does a herbicide kill?', 'Apakah yang dibunuh oleh herbisid?'], ['Weeds', 'Rumpai'], null),
  f('b1f_8', 'chemlife', A, ['What does a fungicide kill?', 'Apakah yang dibunuh oleh fungisid?'], ['Fungi', 'Kulat'], null),
  f('b1f_9', 'chemlife', A, ['Which field uses pesticides, fertilisers and hormones?', 'Bidang manakah menggunakan pestisid, baja dan hormon?'], ['Agriculture', 'Pertanian'], null),
  f('b1f_10', 'chemlife', A, ['Which field uses paint, glass, ceramics and alloys?', 'Bidang manakah menggunakan cat, kaca, seramik dan aloi?'], ['Industry', 'Industri'], null),
  f('b1f_11', 'chemlife', A, ['Nanochemistry works at about what scale?', 'Nanokimia berfungsi pada skala kira-kira?'], ['10⁻⁹ m (1 nanometre)', '10⁻⁹ m (1 nanometer)'], null),
  f('b1f_12', 'chemlife', A, ['Newest food preservation technology in the textbook', 'Teknologi pengawetan makanan terbaharu dalam buku teks'], ['Nanocapsules (nanotechnology)', 'Nanokapsul (nanoteknologi)'], ['Older: salt or sugar, then freezing.', 'Lebih lama: garam atau gula, kemudian pembekuan.']),
  f('b1f_13', 'chemlife', A, ['A pharmacist works in which field?', 'Ahli farmasi bekerja dalam bidang manakah?'], ['Pharmaceuticals', 'Farmaseutikal'], null),
  f('b1f_14', 'chemlife', A, ['A biomedical engineer works in which field?', 'Jurutera bioperubatan bekerja dalam bidang manakah?'], ['Biotechnology', 'Bioteknologi'], null),
  f('b1f_15', 'chemlife', A, ['A career that reduces pollution from factories', 'Kerjaya yang mengurangkan pencemaran daripada kilang'], ['Green technology engineer', 'Jurutera teknologi hijau'], null),
  f('b1f_16', 'chemlife', A, ['Which field uses chemistry to solve crimes?', 'Bidang manakah menggunakan kimia untuk menyelesaikan jenayah?'], ['Forensics', 'Forensik'], null),

  /* ---------- 1.2 Scientific method ---------- */
  f('b1f_17', 'scimethod', B, ['What is the scientific method?', 'Apakah kaedah saintifik?'], ['A systematic method to solve problems in science', 'Kaedah sistematik untuk menyelesaikan masalah sains'], null),
  f('b1f_18', 'scimethod', B, ['First step of the scientific method', 'Langkah pertama kaedah saintifik'], ['Making observations', 'Membuat pemerhatian'], null),
  f('b1f_19', 'scimethod', B, ['What do you use to make an observation?', 'Apakah yang digunakan untuk membuat pemerhatian?'], ['Your senses', 'Deria anda'], ['Sight, hearing, touch, taste, smell.', 'Penglihatan, pendengaran, sentuhan, rasa, bau.']),
  f('b1f_20', 'scimethod', B, ['Explaining an event using data and past experience is...', 'Menerangkan peristiwa menggunakan data dan pengalaman lalu ialah...'], ['Making an inference', 'Membuat inferens'], null),
  f('b1f_21', 'scimethod', B, ['A problem statement is based on...', 'Pernyataan masalah dibuat berdasarkan...'], ['The inference', 'Inferens'], null),
  f('b1f_22', 'scimethod', B, ['What is a hypothesis?', 'Apakah hipotesis?'], ['A testable statement linking the manipulated and responding variables', 'Pernyataan yang boleh diuji, mengaitkan pemboleh ubah dimanipulasikan dan bergerak balas'], null),
  f('b1f_23', 'scimethod', B, ['The variable you change on purpose', 'Pemboleh ubah yang anda ubah dengan sengaja'], ['Manipulated variable', 'Pemboleh ubah dimanipulasikan'], null),
  f('b1f_24', 'scimethod', B, ['The variable you observe or measure', 'Pemboleh ubah yang anda perhati atau ukur'], ['Responding variable', 'Pemboleh ubah bergerak balas'], null),
  f('b1f_25', 'scimethod', B, ['The variables kept the same', 'Pemboleh ubah yang dikekalkan sama'], ['Fixed (constant) variables', 'Pemboleh ubah dimalarkan'], null),
  f('b1f_26', 'scimethod', B, ['Why keep the other variables constant?', 'Mengapakah pemboleh ubah lain dimalarkan?'], ['So the result is caused only by the manipulated variable', 'Supaya keputusan hanya disebabkan oleh pemboleh ubah dimanipulasikan'], ['This makes it a fair test.', 'Ini menjadikannya ujian adil.']),
  f('b1f_27', 'scimethod', B, ['Using graphs or calculations to find a relationship', 'Menggunakan graf atau pengiraan untuk mencari hubungan'], ['Interpreting data', 'Mentafsir data'], null),
  f('b1f_28', 'scimethod', B, ['Saying whether the hypothesis is accepted or rejected', 'Menyatakan sama ada hipotesis diterima atau ditolak'], ['Making a conclusion', 'Membuat kesimpulan'], null),
  f('b1f_29', 'scimethod', B, ['Last step of the scientific method', 'Langkah terakhir kaedah saintifik'], ['Writing a report', 'Menulis laporan'], null),
  f('b1f_30', 'scimethod', B, ['Experiment 1.1: manipulated variable', 'Eksperimen 1.1: pemboleh ubah dimanipulasikan'], ['Temperature of the water', 'Suhu air'], null),
  f('b1f_31', 'scimethod', B, ['Experiment 1.1: responding variable', 'Eksperimen 1.1: pemboleh ubah bergerak balas'], ['Solubility of salt in water', 'Keterlarutan garam di dalam air'], null),
  f('b1f_32', 'scimethod', B, ['Experiment 1.1: fixed variables', 'Eksperimen 1.1: pemboleh ubah dimalarkan'], ['Volume of water\nMass of salt\nTime of stirring', 'Isi padu air\nJisim garam\nMasa mengacau'], null),
  f('b1f_33', 'scimethod', B, ['Experiment 1.1: what happens as the water gets hotter?', 'Eksperimen 1.1: apa berlaku apabila air semakin panas?'], ['More salt dissolves', 'Lebih banyak garam larut'], ['All of it dissolved at 80.0 °C.', 'Semuanya larut pada 80.0 °C.']),

  /* ---------- 1.3 Protective and safety equipment ---------- */
  f('b1f_34', 'ppe', C, ['Safety goggles protect...', 'Kaca mata keselamatan melindungi...'], ['The eyes from dust and chemical splashes', 'Mata daripada debu dan percikan bahan kimia'], null),
  f('b1f_35', 'ppe', C, ['A face mask protects...', 'Topeng muka melindungi...'], ['The breathing organs from powders and fumes', 'Organ pernafasan daripada serbuk dan wasap'], null),
  f('b1f_36', 'ppe', C, ['Gloves protect the hands from...', 'Sarung tangan melindungi tangan daripada...'], ['Injury, chemicals and infection', 'Kecederaan, bahan kimia dan jangkitan'], null),
  f('b1f_37', 'ppe', C, ['A lab coat protects...', 'Baju makmal melindungi...'], ['The body and clothes from spills', 'Badan dan pakaian daripada tumpahan'], null),
  f('b1f_38', 'ppe', C, ['Laboratory shoes protect...', 'Kasut makmal melindungi...'], ['The feet from spills and sharp objects', 'Kaki daripada tumpahan dan objek tajam'], null),
  f('b1f_39', 'ppe', C, ['Where do you carry out an experiment that gives off toxic fumes?', 'Di manakah eksperimen yang membebaskan wasap beracun dijalankan?'], ['In the fume chamber', 'Di dalam kebuk wasap'], ['Chlorine, bromine, ammonia, concentrated H₂SO₄.', 'Klorin, bromin, ammonia, H₂SO₄ pekat.']),
  f('b1f_40', 'ppe', C, ['Which equipment puts out a fire on someone\'s body?', 'Peralatan manakah memadamkan api pada badan seseorang?'], ['Safety shower', 'Pancuran air (shower)'], null),
  f('b1f_41', 'ppe', C, ['Which equipment washes chemicals out of the eyes?', 'Peralatan manakah membasuh bahan kimia daripada mata?'], ['Eyewash', 'Eyewash'], null),
  f('b1f_42', 'ppe', C, ['What is a hand cleanser used for?', 'Apakah kegunaan pencuci tangan?'], ['Removing chemicals, oil, dirt and microorganisms from the hands', 'Menanggalkan bahan kimia, minyak, kotoran dan mikroorganisma daripada tangan'], null),
  f('b1f_43', 'ppe', C, ['What gives full safety information on a chemical?', 'Apakah yang memberi maklumat keselamatan lengkap tentang bahan kimia?'], ['The Chemical Safety Data Sheet (CSDS)', 'Helaian Data Keselamatan Kimia (CSDS)'], null),
  f('b1f_44', 'ppe', C, ['Chemical splashes on your skin: first action?', 'Bahan kimia terpercik pada kulit: tindakan pertama?'], ['Wash at once with plenty of water', 'Basuh segera dengan air yang banyak'], ['Then report to the teacher.', 'Kemudian laporkan kepada guru.']),

  /* ---------- 1.3 Storage and disposal ---------- */
  f('b1f_45', 'storage', C, ['How are lithium, sodium and potassium stored?', 'Bagaimanakah litium, natrium dan kalium disimpan?'], ['Under paraffin oil', 'Di dalam minyak parafin'], ['Stops reaction with water vapour in air.', 'Menghalang tindak balas dengan wap air di udara.']),
  f('b1f_46', 'storage', C, ['How are substances that decompose in light stored?', 'Bagaimanakah bahan yang terurai oleh cahaya disimpan?'], ['In dark bottles', 'Di dalam botol gelap'], ['H₂O₂, conc. HNO₃, AgNO₃, bromine.', 'H₂O₂, HNO₃ pekat, AgNO₃, bromin.']),
  f('b1f_47', 'storage', C, ['How are volatile, flammable organic solvents stored?', 'Bagaimanakah pelarut organik yang meruap dan mudah terbakar disimpan?'], ['In a cool, shaded place away from sunlight and heat', 'Di tempat teduh, jauh daripada cahaya matahari dan haba'], null),
  f('b1f_48', 'storage', C, ['Chemicals with pH < 5 or pH > 9 are...', 'Bahan kimia dengan pH < 5 atau pH > 9 adalah...'], ['Corrosive', 'Mengakis'], null),
  f('b1f_49', 'storage', C, ['Where are corrosive chemicals stored?', 'Di manakah bahan kimia mengakis disimpan?'], ['In a special locked cabinet', 'Di dalam kabinet khas berkunci'], null),
  f('b1f_50', 'storage', C, ['How are heavy metals and toxic substances stored?', 'Bagaimanakah logam berat dan bahan toksik disimpan?'], ['In labelled special containers in a locked room', 'Di dalam bekas khas berlabel di dalam bilik berkunci'], null),
  f('b1f_51', 'storage', C, ['How is solid waste such as glass and rubber disposed of?', 'Bagaimanakah sisa pepejal seperti kaca dan getah dilupuskan?'], ['In a special container', 'Di dalam bekas khas'], null),
  f('b1f_52', 'storage', C, ['How is waste organic solvent disposed of?', 'Bagaimanakah sisa pelarut organik dilupuskan?'], ['In a special glass or plastic container', 'Di dalam bekas khas kaca atau plastik'], ['Never down the sink.', 'Jangan ke dalam singki.']),
  f('b1f_53', 'storage', C, ['Concentrated H₂O₂ waste: what before the sink?', 'Sisa H₂O₂ pekat: apa sebelum ke singki?'], ['Dilute with water, then add sodium sulphite', 'Cairkan dengan air, kemudian tambah natrium sulfit'], null),
  f('b1f_54', 'storage', C, ['How is strong acid or alkali waste disposed of?', 'Bagaimanakah sisa asid atau alkali kuat dilupuskan?'], ['In a labelled, closed container', 'Di dalam bekas bertutup berlabel'], null),
  f('b1f_55', 'storage', C, ['Heavy-metal solution waste: first step?', 'Sisa larutan logam berat: langkah pertama?'], ['Let it evaporate in a plastic bag inside the fume chamber', 'Biarkan menyejat di dalam beg plastik di dalam kebuk wasap'], null),

  /* ---------- 1.3 Hazard symbols and accidents ---------- */
  f('b1f_56', 'hazard', C, ['Hazard symbol: a flame on a line', 'Simbol bahaya: nyalaan di atas garisan'], ['Flammable', 'Mudah terbakar'], null),
  f('b1f_57', 'hazard', C, ['Hazard symbol: a flame over a circle', 'Simbol bahaya: nyalaan di atas bulatan'], ['Oxidising', 'Pengoksida'], null),
  f('b1f_58', 'hazard', C, ['Hazard symbol: a skull and crossbones', 'Simbol bahaya: tengkorak dan tulang bersilang'], ['Toxic', 'Beracun'], null),
  f('b1f_59', 'hazard', C, ['Hazard symbol: liquid eating into a surface and a hand', 'Simbol bahaya: cecair memakan permukaan dan tangan'], ['Corrosive', 'Mengakis'], null),
  f('b1f_60', 'hazard', C, ['Hazard symbol: a dead tree and fish', 'Simbol bahaya: pokok dan ikan mati'], ['Harmful to the environment', 'Membahayakan persekitaran'], null),
  f('b1f_61', 'hazard', C, ['First step when any chemical is spilt', 'Langkah pertama apabila bahan kimia tertumpah'], ['Inform the teacher or lab assistant', 'Maklumkan guru atau pembantu makmal'], null),
  f('b1f_62', 'hazard', C, ['What stops a chemical spill from spreading?', 'Apakah yang menyekat tumpahan bahan kimia daripada merebak?'], ['A border of sand', 'Sempadan pasir'], null),
  f('b1f_63', 'hazard', C, ['What is sprinkled over spilt mercury?', 'Apakah yang ditabur ke atas tumpahan merkuri?'], ['Sulphur powder', 'Serbuk sulfur'], ['Then call the Fire and Rescue Department.', 'Kemudian hubungi Jabatan Bomba dan Penyelamat.']),
  f('b1f_64', 'hazard', C, ['Why is spilt mercury dangerous?', 'Mengapakah tumpahan merkuri berbahaya?'], ['It vaporises at room temperature and its vapour is toxic', 'Ia meruap pada suhu bilik dan wapnya beracun'], ['Never touch it: it is absorbed through the skin.', 'Jangan sentuh: ia diserap melalui kulit.']),
]

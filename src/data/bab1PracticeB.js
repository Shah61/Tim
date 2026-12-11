import { q, tbl } from './bab1q.js'

/* Bab 1 · Subtopic practice, 1.3 (b1_45 – b1_59). Never in an objective set. */

export const BAB1_PRACTICE_B = Object.fromEntries([
  q('b1_45', '1.3', 'refresh', ['1.3 Personal protective equipment', '1.3 Alat pelindung diri'],
    ['What is the function of **safety goggles**?', 'Apakah fungsi **kaca mata keselamatan**?'],
    [['To stop dust or chemical splashes getting into the eyes', 'Untuk mengelakkan debu atau percikan bahan kimia terkena mata'], ['To protect the lungs from fumes', 'Untuk melindungi paru-paru daripada wasap'], ['To help the user read small scales', 'Untuk membantu pengguna membaca skala kecil'], ['To wash the eyes after an accident', 'Untuk membasuh mata selepas kemalangan']],
    [['Goggles are worn over the eyes.', 'Kaca mata keselamatan dipakai pada mata.'], ['They prevent, rather than treat, an injury.', 'Ia mencegah, bukan merawat, kecederaan.']],
    ['**Goggles** stop dust and chemical splashes reaching the eyes. A face mask protects the breathing organs, and an eyewash is used to wash the eyes after an accident.', '**Kaca mata keselamatan** menghalang debu dan percikan bahan kimia daripada terkena mata. Topeng muka melindungi organ pernafasan, dan eyewash digunakan untuk membasuh mata selepas kemalangan.']),

  q('b1_46', '1.3', 'refresh', ['1.3 Personal protective equipment', '1.3 Alat pelindung diri'],
    ['A student weighs out a fine **powder** that irritates the nose and throat. Which protective equipment is most needed?', 'Seorang murid menimbang **serbuk** halus yang merengsakan hidung dan tekak. Alat pelindung manakah paling diperlukan?'],
    [['Face mask', 'Topeng muka'], ['Laboratory shoes', 'Kasut makmal'], ['Laboratory coat', 'Baju makmal'], ['Fire extinguisher', 'Alat pemadam kebakaran']],
    [['Which part of the body is at risk?', 'Bahagian badan manakah yang berisiko?'], ['It covers the nose and mouth.', 'Ia menutup hidung dan mulut.']],
    ['A **face mask** protects the breathing organs from chemical powders and fumes. Shoes protect the feet, a lab coat protects the body and clothes, and a fire extinguisher is safety equipment, not personal protection.', '**Topeng muka** melindungi organ pernafasan daripada serbuk dan wasap bahan kimia. Kasut melindungi kaki, baju makmal melindungi badan dan pakaian, dan alat pemadam kebakaran ialah peralatan keselamatan, bukan pelindung diri.']),

  q('b1_47', '1.3', 'refresh', ['1.3 Personal protective equipment', '1.3 Alat pelindung diri'],
    ['What is the main function of a **laboratory coat**?', 'Apakah fungsi utama **baju makmal**?'],
    [['To protect the body and clothes from spilt acids, alkalis and organic solvents', 'Untuk melindungi badan dan pakaian daripada tumpahan asid, alkali dan pelarut organik'], ['To keep the body warm in an air-conditioned laboratory', 'Untuk memanaskan badan di dalam makmal berhawa dingin'], ['To show which students are in the chemistry class', 'Untuk menunjukkan murid kelas kimia'], ['To put out a fire on the body', 'Untuk memadamkan api pada badan']],
    [['It is a barrier between chemicals and you.', 'Ia penghalang antara bahan kimia dan anda.'], ['Think of a spill on your shirt.', 'Fikirkan tumpahan pada baju anda.']],
    ['A **lab coat** shields the body and clothes from spills of acids, alkalis and organic solvents. Putting out a fire on the body is done with the safety shower.', '**Baju makmal** melindungi badan dan pakaian daripada tumpahan asid, alkali dan pelarut organik. Memadamkan api pada badan dilakukan dengan pancuran air keselamatan.']),

  q('b1_48', '1.3', 'refresh', ['1.3 Hazard symbols', '1.3 Simbol bahaya'],
    ['**Diagram 1** shows the label on a bottle of a chemical. What does it warn the user?', '**Rajah 1** menunjukkan label pada botol suatu bahan kimia. Apakah amaran kepada pengguna?'],
    [['The chemical is toxic (poisonous)', 'Bahan kimia itu beracun'], ['The chemical is flammable', 'Bahan kimia itu mudah terbakar'], ['The chemical is a gas under pressure', 'Bahan kimia itu gas bertekanan'], ['The chemical is an irritant', 'Bahan kimia itu merengsa']],
    [['Look at the picture inside the diamond.', 'Lihat gambar di dalam rombus.'], ['A skull and crossbones warns of death.', 'Tengkorak dan tulang bersilang memberi amaran tentang maut.']],
    ['The **skull and crossbones** means **toxic**: it can kill if swallowed, inhaled or absorbed. A flame means flammable, a cylinder means gas under pressure and "!" means irritant.', '**Tengkorak dan tulang bersilang** bermaksud **beracun**: ia boleh membawa maut jika ditelan, dihidu atau diserap. Nyalaan bermaksud mudah terbakar, silinder bermaksud gas bertekanan dan "!" bermaksud merengsa.'],
    { figure: { kind: 'hazard', items: [{ sym: 'skull', label: '' }] } }),

  q('b1_49', '1.3', 'refresh', ['1.3 Hazard symbols', '1.3 Simbol bahaya'],
    ['**Diagram 1** shows three hazard symbols, X, Y and Z. Which symbol means **oxidising**?', '**Rajah 1** menunjukkan tiga simbol bahaya, X, Y dan Z. Simbol manakah bermaksud **pengoksida**?'],
    ['Y', 'X', 'Z', ['None of them', 'Tiada satu pun']],
    [['An oxidising agent makes other substances burn more fiercely.', 'Agen pengoksidaan menyebabkan bahan lain terbakar dengan lebih marak.'], ['Look for a flame sitting on top of a circle.', 'Cari nyalaan di atas bulatan.']],
    ['**Y** (a flame over a circle) means **oxidising**. X (a flame on a line) means flammable, and Z (a gas cylinder) means gas under pressure.', '**Y** (nyalaan di atas bulatan) bermaksud **pengoksida**. X (nyalaan di atas garisan) bermaksud mudah terbakar, dan Z (silinder gas) bermaksud gas bertekanan.'],
    { figure: { kind: 'hazard', items: [{ sym: 'flame', label: 'X' }, { sym: 'oxidiser', label: 'Y' }, { sym: 'gas', label: 'Z' }] } }),

  q('b1_50', '1.3', 'refresh', ['1.3 Safety equipment', '1.3 Peralatan keselamatan'],
    ['A student\'s sleeve catches fire during an experiment. Which safety equipment should be used **on the student**?', 'Lengan baju seorang murid terbakar semasa eksperimen. Peralatan keselamatan manakah patut digunakan **pada murid itu**?'],
    [['Safety shower', 'Pancuran air (shower)'], ['Fume chamber', 'Kebuk wasap'], ['Eyewash', 'Eyewash'], ['Hand cleanser', 'Pencuci tangan']],
    [['Water must cover the body quickly.', 'Air mesti membasahi badan dengan cepat.'], ['It also washes chemicals off the body.', 'Ia juga membasuh bahan kimia daripada badan.']],
    ['The **safety shower** washes the body after an accident and also **puts out fire on the body**. The fume chamber is for experiments with harmful fumes, the eyewash is for eyes only and the hand cleanser removes dirt from the hands.', '**Pancuran air** membasuh badan selepas kemalangan dan juga **memadamkan api pada badan**. Kebuk wasap untuk eksperimen yang membebaskan wasap berbahaya, eyewash untuk mata sahaja dan pencuci tangan menanggalkan kotoran pada tangan.']),

  q('b1_51', '1.3', 'refresh', ['1.3 First response', '1.3 Tindakan pertama'],
    ['A few drops of dilute acid splash onto a student\'s hand. What should be done **first**?', 'Beberapa titis asid cair terpercik ke atas tangan seorang murid. Apakah yang patut dilakukan **dahulu**?'],
    [['Wash the hand immediately with plenty of water', 'Basuh tangan dengan segera menggunakan air yang banyak'], ['Wipe the acid off with a dry cloth and carry on', 'Lap asid dengan kain kering dan teruskan eksperimen'], ['Pour concentrated alkali on the hand to neutralise it', 'Tuang alkali pekat ke atas tangan untuk meneutralkannya'], ['Cover the hand with sand', 'Tutup tangan dengan pasir']],
    [['The lab rules say what to do when chemicals touch skin.', 'Peraturan makmal menyatakan apa yang perlu dilakukan apabila bahan kimia terkena kulit.'], ['Dilute and remove it fast.', 'Cairkan dan singkirkannya dengan cepat.']],
    ['If chemicals touch the eyes, skin or clothes, **wash at once with plenty of water**, then report to the teacher. Concentrated alkali would burn the skin too, and sand is for containing spills on the floor.', 'Jika bahan kimia terkena mata, kulit atau pakaian, **basuh segera dengan air yang banyak**, kemudian laporkan kepada guru. Alkali pekat juga akan membakar kulit, dan pasir untuk menyekat tumpahan di lantai.']),

  q('b1_52', '1.3', 'advance', ['1.3 Fume chamber', '1.3 Kebuk wasap'],
    ['Which experiment should be carried out in a **fume chamber**?', 'Eksperimen manakah patut dijalankan di dalam **kebuk wasap**?'],
    [['An experiment that releases chlorine gas', 'Eksperimen yang membebaskan gas klorin'], ['Dissolving sugar in water', 'Melarutkan gula di dalam air'], ['Measuring the mass of a copper strip', 'Mengukur jisim kepingan kuprum'], ['Heating water to 80 °C', 'Memanaskan air hingga 80 °C']],
    [['A fume chamber removes harmful vapours.', 'Kebuk wasap menyingkirkan wap berbahaya.'], ['Which option produces a toxic, pungent gas?', 'Pilihan manakah menghasilkan gas beracun dan berbau sengit?']],
    ['A **fume chamber** is used for experiments that give off toxic, flammable or pungent fumes, such as **chlorine**, bromine, ammonia, concentrated sulphuric acid, alcohol and benzene. The other activities release no harmful fumes.', '**Kebuk wasap** digunakan untuk eksperimen yang membebaskan wasap beracun, mudah terbakar atau berbau sengit, seperti **klorin**, bromin, ammonia, asid sulfurik pekat, alkohol dan benzena. Aktiviti lain tidak membebaskan wasap berbahaya.']),

  q('b1_53', '1.3', 'refresh', ['1.3 Storing chemicals', '1.3 Penyimpanan bahan kimia'],
    ['Why is **sodium** stored under **paraffin oil**?', 'Mengapakah **natrium** disimpan di dalam **minyak parafin**?'],
    [['To stop it reacting with water vapour and oxygen in the air', 'Untuk menghalangnya bertindak balas dengan wap air dan oksigen di udara'], ['To keep it in liquid form', 'Untuk mengekalkannya dalam bentuk cecair'], ['To stop it decomposing in light', 'Untuk menghalangnya terurai oleh cahaya'], ['To make it easier to cut', 'Untuk memudahkannya dipotong']],
    [['Lithium, sodium and potassium are very reactive.', 'Litium, natrium dan kalium sangat reaktif.'], ['The oil keeps something away from the metal.', 'Minyak itu menjauhkan sesuatu daripada logam.']],
    ['Reactive metals (**Li, Na, K**) are kept under paraffin oil so they **cannot react with water vapour (and oxygen) in the air**. Substances that decompose in light are kept in dark bottles instead.', 'Logam reaktif (**Li, Na, K**) disimpan di dalam minyak parafin supaya **tidak bertindak balas dengan wap air (dan oksigen) di udara**. Bahan yang terurai oleh cahaya pula disimpan di dalam botol gelap.']),

  q('b1_54', '1.3', 'refresh', ['1.3 Storing chemicals', '1.3 Penyimpanan bahan kimia'],
    ['Which chemical must be stored in a **dark bottle**?', 'Bahan kimia manakah mesti disimpan di dalam **botol gelap**?'],
    [['Hydrogen peroxide solution', 'Larutan hidrogen peroksida'], ['Sodium chloride solution', 'Larutan natrium klorida'], ['Distilled water', 'Air suling'], ['Copper(II) sulphate crystals', 'Hablur kuprum(II) sulfat']],
    [['Dark glass blocks light.', 'Kaca gelap menghalang cahaya.'], ['Which one decomposes when light shines on it?', 'Yang manakah terurai apabila disinari cahaya?']],
    ['**Hydrogen peroxide** decomposes in light, so it is kept in a dark bottle, like concentrated nitric acid, silver nitrate solution, liquid bromine and chlorine. The other substances are stable in light.', '**Hidrogen peroksida** terurai oleh cahaya, jadi ia disimpan di dalam botol gelap, seperti asid nitrik pekat, larutan argentum nitrat, cecair bromin dan klorin. Bahan lain stabil dalam cahaya.']),

  q('b1_55', '1.3', 'advance', ['1.3 Storing chemicals', '1.3 Penyimpanan bahan kimia'],
    ['A solution has a pH of **13**. How should it be stored?', 'Satu larutan mempunyai pH **13**. Bagaimanakah ia patut disimpan?'],
    [['In a special storage cabinet that is locked', 'Di dalam kabinet penyimpanan khas yang berkunci'], ['Under paraffin oil', 'Di dalam minyak parafin'], ['On an open shelf near the window', 'Di atas rak terbuka berhampiran tingkap'], ['In the fume chamber with the window open', 'Di dalam kebuk wasap dengan tingkap terbuka']],
    [['pH 13 is a strong alkali.', 'pH 13 ialah alkali kuat.'], ['Chemicals with pH < 5 or pH > 9 are corrosive.', 'Bahan kimia dengan pH < 5 atau pH > 9 adalah mengakis.']],
    ['A pH of 13 is above 9, so the solution is **corrosive**. Corrosive chemicals are kept in a **special locked cabinet**. Paraffin oil is for reactive metals, and open shelves are unsafe.', 'pH 13 melebihi 9, jadi larutan itu **mengakis**. Bahan mengakis disimpan di dalam **kabinet khas yang berkunci**. Minyak parafin untuk logam reaktif, dan rak terbuka tidak selamat.']),

  q('b1_56', '1.3', 'refresh', ['1.3 Disposal of chemicals', '1.3 Pelupusan bahan kimia'],
    ['How should **broken glass and rubber waste** be disposed of in the laboratory?', 'Bagaimanakah **sisa kaca pecah dan getah** patut dilupuskan di dalam makmal?'],
    [['In a special container for solid waste', 'Di dalam bekas khas untuk sisa pepejal'], ['Down the sink with plenty of water', 'Ke dalam singki dengan air yang banyak'], ['In the ordinary classroom rubbish bin', 'Di dalam tong sampah biasa di kelas'], ['Into the fume chamber to evaporate', 'Ke dalam kebuk wasap untuk menyejat']],
    [['Glass and rubber are solids.', 'Kaca dan getah ialah pepejal.'], ['Sharp waste needs its own container.', 'Sisa tajam memerlukan bekasnya sendiri.']],
    ['Solid waste such as **glass and rubber** goes into a **special container**. It must not go down the sink or into an ordinary bin, where it can injure people.', 'Sisa pepejal seperti **kaca dan getah** dimasukkan ke dalam **bekas khas**. Ia tidak boleh dibuang ke dalam singki atau tong sampah biasa, kerana boleh mencederakan orang.']),

  q('b1_57', '1.3', 'advance', ['1.3 Disposal of chemicals', '1.3 Pelupusan bahan kimia'],
    ['Why must **waste organic solvents** not be poured into the laboratory sink?', 'Mengapakah **sisa pelarut organik** tidak boleh dituang ke dalam singki makmal?'],
    [['They are toxic and flammable and would pollute water sources', 'Ia beracun dan mudah terbakar serta akan mencemarkan sumber air'], ['They react with water to form an acid', 'Ia bertindak balas dengan air membentuk asid'], ['They freeze and block the pipes', 'Ia membeku dan menyumbat paip'], ['They are too expensive to throw away', 'Ia terlalu mahal untuk dibuang']],
    [['Many organic solvents are toxic, carcinogenic and volatile.', 'Banyak pelarut organik beracun, karsinogenik dan mudah meruap.'], ['Where does the sink water end up?', 'Ke manakah air singki mengalir?']],
    ['Organic solvents and hydrocarbons are **toxic, carcinogenic, volatile and flammable**; poured away, they **pollute water and the environment**. They are kept in special glass or plastic containers for disposal.', 'Pelarut organik dan hidrokarbon adalah **beracun, karsinogenik, mudah meruap dan mudah terbakar**; jika dibuang, ia **mencemarkan air dan alam sekitar**. Ia disimpan di dalam bekas khas kaca atau plastik untuk dilupuskan.']),

  q('b1_58', '1.3', 'advance', ['1.3 Disposal of chemicals', '1.3 Pelupusan bahan kimia'],
    ['How should **concentrated hydrogen peroxide** waste be treated before it is poured into the sink?', 'Bagaimanakah sisa **hidrogen peroksida pekat** patut dirawat sebelum dituang ke dalam singki?'],
    [['Dilute it with water and add sodium sulphite to decompose it', 'Cairkan dengan air dan tambah natrium sulfit untuk menguraikannya'], ['Add sulphur powder and leave it overnight', 'Tambah serbuk sulfur dan biarkan semalaman'], ['Heat it strongly until it boils', 'Panaskan dengan kuat sehingga mendidih'], ['No treatment is needed at any concentration', 'Tiada rawatan diperlukan pada sebarang kepekatan']],
    [['Low concentrations can go straight down the sink; high ones cannot.', 'Kepekatan rendah boleh terus ke singki; kepekatan tinggi tidak boleh.'], ['It must be made weaker and broken down first.', 'Ia mesti dicairkan dan diuraikan dahulu.']],
    ['Concentrated H₂O₂ is **diluted with water** and **sodium sulphite** is added to decompose it before it goes down the sink. Sulphur powder is for mercury spills, and boiling it is dangerous.', 'H₂O₂ pekat **dicairkan dengan air** dan **natrium sulfit** ditambah untuk menguraikannya sebelum dituang ke dalam singki. Serbuk sulfur untuk tumpahan merkuri, dan mendidihkannya berbahaya.']),

  q('b1_59', '1.3', 'advance', ['1.3 Managing a chemical spill', '1.3 Pengurusan tumpahan bahan kimia'],
    ['**Table 1** shows four steps for dealing with a chemical spill. What is the correct **order**?', '**Jadual 1** menunjukkan empat langkah menangani tumpahan bahan kimia. Apakah **urutan** yang betul?'],
    ['P → S → R → Q', 'S → P → R → Q', 'P → R → S → Q', 'R → P → Q → S'],
    [['The very first step is always to tell an adult.', 'Langkah pertama sentiasa memaklumkan orang dewasa.'], ['Keep people away before you contain and clean the spill.', 'Jauhkan orang sebelum menyekat dan membersihkan tumpahan.']],
    ['Inform the teacher or lab assistant (**P**), make the area out of bounds (**S**), contain the spill with sand (**R**), then clean it up (**Q**), and finally dispose of it properly.', 'Maklumkan guru atau pembantu makmal (**P**), jadikan kawasan itu larangan (**S**), sekat tumpahan dengan pasir (**R**), kemudian bersihkan (**Q**), dan akhir sekali lupuskan dengan betul.'],
    { figure: tbl([['Step', 'Langkah'], ['Action', 'Tindakan']], [
      ['P', ['Inform the teacher or laboratory assistant', 'Maklumkan guru atau pembantu makmal']],
      ['Q', ['Clean up the spilt chemical', 'Bersihkan tumpahan bahan kimia']],
      ['R', ['Make a border of sand around the spill', 'Buat sempadan pasir di sekeliling tumpahan']],
      ['S', ['Make the area out of bounds to students', 'Jadikan kawasan itu larangan kepada murid']],
    ]) }),
])

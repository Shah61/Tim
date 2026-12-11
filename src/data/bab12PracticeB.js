import { q, tbl } from './bab12q.js'

/* T5 Bab 4 · Subtopic practice, 4.3 (b12_45 – b12_59). Never in an objective set. */

export const BAB12_PRACTICE_B = Object.fromEntries([
  /* =================== 4.3 Synthetic rubber =================== */
  q('b12_45', '4.3', 'refresh', ['4.3 Meaning of synthetic rubber', '4.3 Maksud getah sintetik'],
    ['What is **synthetic rubber**?', 'Apakah **getah sintetik**?'],
    [['A synthetic polymer that is elastic (an elastomer)', 'Polimer sintetik yang bersifat kenyal (elastomer)'], ['Latex that has been coagulated with acid', 'Lateks yang telah digumpalkan dengan asid'], ['A thermoset polymer that chars when heated', 'Polimer termoset yang hangus apabila dipanaskan'], ['Natural rubber mixed with sand', 'Getah asli yang dicampur dengan pasir']],
    [['It has the elasticity of natural rubber.', 'Ia mempunyai kekenyalan seperti getah asli.'], ['It is made by people, not trees.', 'Ia dihasilkan oleh manusia, bukan pokok.']],
    ['Synthetic rubber is a **synthetic polymer that is elastic**, an **elastomer**, made mostly from petroleum by-products. Coagulated latex is natural rubber, and a thermoset is not elastic.', 'Getah sintetik ialah **polimer sintetik yang bersifat kenyal**, iaitu **elastomer**, kebanyakannya dihasilkan daripada produk sampingan petroleum. Lateks yang digumpalkan ialah getah asli, dan termoset tidak kenyal.']),

  q('b12_46', '4.3', 'refresh', ['4.3 Examples of synthetic rubber', '4.3 Contoh getah sintetik'],
    ['Which is **not** a synthetic rubber?', 'Yang manakah **bukan** getah sintetik?'],
    [['Polyisoprene from latex', 'Poliisoprena daripada lateks'], ['Neoprene', 'Neoprena'], ['Styrene-butadiene rubber', 'Getah stirena-butadiena'], ['Silicone rubber', 'Getah silikon']],
    [['One of these comes from a tree.', 'Salah satu daripadanya datang daripada pokok.'], ['Latex is tapped from the rubber tree.', 'Lateks ditoreh daripada pokok getah.']],
    ['**Polyisoprene from latex** is **natural rubber**. Neoprene, SBR and silicone rubber are synthetic rubbers made in factories.', '**Poliisoprena daripada lateks** ialah **getah asli**. Neoprena, SBR dan getah silikon ialah getah sintetik yang dihasilkan di kilang.']),

  q('b12_47', '4.3', 'refresh', ['4.3 Neoprene', '4.3 Neoprena'],
    ['**Neoprene** (polychloroprene) is used to make **petrol hoses and machine belts**. Which property makes it suitable?', '**Neoprena** (polikloroprena) digunakan untuk membuat **paip getah petrol dan tali sawat mesin**. Sifat manakah menjadikannya sesuai?'],
    [['It resists high heat and oxidation and does not burn easily', 'Ia tahan haba tinggi dan pengoksidaan serta tidak mudah terbakar'], ['It is soft and becomes sticky when warm', 'Ia lembut dan menjadi melekit apabila panas'], ['It dissolves in petrol', 'Ia larut dalam petrol'], ['It conducts electricity', 'Ia mengkonduksikan elektrik']],
    [['Engines are hot and petrol catches fire easily.', 'Enjin panas dan petrol mudah terbakar.'], ['Neoprene is also used for gloves.', 'Neoprena juga digunakan untuk sarung tangan.']],
    ['Neoprene is **heat and oxidation resistant** and **does not burn easily**, so it suits belts, petrol hoses and gloves. A hose that dissolved in petrol or softened when warm would fail.', 'Neoprena **tahan haba dan pengoksidaan** serta **tidak mudah terbakar**, jadi ia sesuai untuk tali sawat, paip getah petrol dan sarung tangan. Paip yang larut dalam petrol atau lembut apabila panas akan rosak.']),

  q('b12_48', '4.3', 'refresh', ['4.3 Silicone rubber', '4.3 Getah silikon'],
    ['Why is **silicone rubber** used for **medical implants and cookware**?', 'Mengapakah **getah silikon** digunakan untuk **implan perubatan dan alatan memasak**?'],
    [['It withstands high temperatures and is inert', 'Ia tahan suhu tinggi dan bersifat lengai'], ['It is abrasion resistant like tyres', 'Ia tahan pelelasan seperti tayar'], ['It biodegrades quickly in the body', 'Ia terurai secara biologi dengan cepat dalam badan'], ['It reacts with food to add flavour', 'Ia bertindak balas dengan makanan untuk menambah rasa']],
    [['Inside the body, it must not react.', 'Di dalam badan, ia tidak boleh bertindak balas.'], ['In an oven, it must not melt.', 'Di dalam ketuhar, ia tidak boleh melebur.']],
    ['Silicone rubber **withstands high temperatures** and is **inert**, so it is safe for implants, cookware, automotive parts and sealants. Abrasion resistance is SBR; an implant that broke down or a pan that reacted with food would be harmful.', 'Getah silikon **tahan suhu tinggi** dan **lengai**, jadi ia selamat untuk implan, alatan memasak, komponen automotif dan bahan kedap. Tahan pelelasan ialah SBR; implan yang terurai atau kuali yang bertindak balas dengan makanan akan memudaratkan.']),

  q('b12_49', '4.3', 'refresh', ['4.3 Thiokol', '4.3 Tiokol'],
    ['**Thiokol** is used as a **sealant**. Which property does it have?', '**Tiokol** digunakan sebagai **bahan kedap**. Apakah sifatnya?'],
    [['Resistant to oil and solvents', 'Tahan minyak dan pelarut'], ['Easily oxidised by air', 'Mudah dioksidakan oleh udara'], ['Breaks down in sunlight', 'Terurai di bawah cahaya matahari'], ['Soluble in water', 'Larut dalam air']],
    [['A sealant fills gaps where oils and solvents may leak.', 'Bahan kedap mengisi celah tempat minyak dan pelarut mungkin bocor.'], ['Nitrile rubber has the same property.', 'Getah nitril mempunyai sifat yang sama.']],
    ['Thiokol is **resistant to oil and solvents**, so it makes good **sealants**. Nitrile rubber shares this property and is used for gloves.', 'Tiokol **tahan minyak dan pelarut**, jadi ia sesuai sebagai **bahan kedap**. Getah nitril berkongsi sifat ini dan digunakan untuk sarung tangan.']),

  q('b12_50', '4.3', 'refresh', ['4.3 SBR', '4.3 SBR'],
    ['Why is **styrene-butadiene rubber (SBR)** used for **car tyres**?', 'Mengapakah **getah stirena-butadiena (SBR)** digunakan untuk **tayar kereta**?'],
    [['It resists abrasion and high heat', 'Ia tahan pelelasan dan haba tinggi'], ['It is inert and safe inside the body', 'Ia lengai dan selamat di dalam badan'], ['It is resistant to oil and solvents only', 'Ia hanya tahan minyak dan pelarut'], ['It is soft and sticky', 'Ia lembut dan melekit']],
    [['Tyres rub against the road and get hot.', 'Tayar bergeser dengan jalan dan menjadi panas.'], ['SBR is also used for shoe soles.', 'SBR juga digunakan untuk tapak kasut.']],
    ['SBR is **abrasion resistant** and withstands **high heat**, so tyres and shoe soles last long. Being inert suits silicone implants; oil resistance suits nitrile and thiokol.', 'SBR **tahan pelelasan** dan **haba tinggi**, jadi tayar dan tapak kasut tahan lama. Lengai sesuai untuk implan silikon; tahan minyak sesuai untuk nitril dan tiokol.']),

  q('b12_51', '4.3', 'advance', ['4.3 Why industry uses synthetic rubber', '4.3 Mengapa industri menggunakan getah sintetik'],
    ['More than 60% of rubber goods today are made from **synthetic rubber**. What is one reason?', 'Lebih 60% barangan getah hari ini dihasilkan daripada **getah sintetik**. Apakah satu sebabnya?'],
    [['It can be mass-produced without depending on weather or diseases of rubber trees', 'Ia boleh dihasilkan secara besar-besaran tanpa bergantung pada cuaca atau penyakit pokok getah'], ['It biodegrades faster than natural rubber', 'Ia terurai lebih cepat daripada getah asli'], ['It is collected directly from trees', 'Ia dikumpulkan terus daripada pokok'], ['It becomes sticky at high temperature', 'Ia menjadi melekit pada suhu tinggi']],
    [['Natural rubber supply depends on trees.', 'Bekalan getah asli bergantung pada pokok.'], ['Factories can run all year.', 'Kilang boleh beroperasi sepanjang tahun.']],
    ['Synthetic rubber can be **mass-produced** in factories **regardless of the weather or tree diseases**, and it has useful properties such as heat and solvent resistance. It biodegrades **more slowly** than natural rubber.', 'Getah sintetik boleh **dihasilkan secara besar-besaran** di kilang **tanpa bergantung pada cuaca atau penyakit pokok**, dan mempunyai sifat berguna seperti tahan haba dan pelarut. Ia terurai **lebih perlahan** daripada getah asli.']),

  q('b12_52', '4.3', 'advance', ['4.3 Rubber and the environment', '4.3 Getah dan alam sekitar'],
    ['Why are huge piles of **old tyres** an environmental problem?', 'Mengapakah longgokan besar **tayar lama** menjadi masalah alam sekitar?'],
    [['Synthetic rubber takes a very long time to decompose, so disposal is difficult', 'Getah sintetik mengambil masa sangat lama untuk terurai, jadi pelupusannya sukar'], ['Tyres dissolve in rain and poison rivers', 'Tayar larut dalam hujan dan meracuni sungai'], ['Tyres turn back into latex', 'Tayar bertukar semula menjadi lateks'], ['Tyres decompose within a week', 'Tayar terurai dalam masa seminggu']],
    [['Tyres are mainly SBR.', 'Tayar kebanyakannya SBR.'], ['How fast does synthetic rubber break down?', 'Berapa cepat getah sintetik terurai?']],
    ['Tyres are made of synthetic rubber, which **takes a very long time to decompose**, so huge amounts pile up and are hard to dispose of. Recycling and reusing them, or using them as fuel, reduces the waste.', 'Tayar diperbuat daripada getah sintetik yang **mengambil masa sangat lama untuk terurai**, jadi jumlah yang besar berlonggok dan sukar dilupuskan. Mengitar semula dan mengguna semula, atau menggunakannya sebagai bahan api, mengurangkan sisa.']),

  q('b12_53', '4.3', 'refresh', ['4.3 Limits of natural rubber', '4.3 Kekangan getah asli'],
    ['Natural rubber breaks down faster in the environment. Why is its use still **limited**?', 'Getah asli terurai lebih cepat dalam alam sekitar. Mengapakah penggunaannya masih **terhad**?'],
    [['It is not resistant to heat and chemical solvents', 'Ia tidak tahan haba dan pelarut kimia'], ['It is not elastic at all', 'Ia langsung tidak kenyal'], ['It conducts electricity', 'Ia mengkonduksikan elektrik'], ['It cannot be made into gloves', 'Ia tidak boleh dijadikan sarung tangan']],
    [['Look back at the properties of natural rubber.', 'Lihat semula ciri-ciri getah asli.'], ['It softens when hot and reacts with organic solvents.', 'Ia lembut apabila panas dan bertindak balas dengan pelarut organik.']],
    ['Natural rubber is **not resistant to heat or chemical solvents**, so it cannot be used everywhere. It is elastic, an insulator, and is widely used for gloves.', 'Getah asli **tidak tahan haba atau pelarut kimia**, jadi ia tidak boleh digunakan di semua tempat. Ia kenyal, penebat elektrik dan banyak digunakan untuk sarung tangan.']),

  q('b12_54', '4.3', 'advance', ['4.3 Matching rubbers to products', '4.3 Memadankan getah dengan produk'],
    ['**Table 1** shows four rubber products and the rubber used. Which row is **wrongly** matched?', '**Jadual 1** menunjukkan empat produk getah dan getah yang digunakan. Baris manakah dipadankan dengan **salah**?'],
    ['S', 'P', 'Q', 'R'],
    [['Tyres need abrasion resistance.', 'Tayar memerlukan ketahanan pelelasan.'], ['Silicone is used in hot kitchens, not on roads.', 'Silikon digunakan di dapur yang panas, bukan di jalan raya.']],
    ['**S** is wrong: **tyres** are made from **SBR**, which resists abrasion. Silicone rubber is for implants, cookware and sealants. P (nitrile gloves), Q (neoprene petrol hose) and R (thiokol sealant) are correct.', '**S** salah: **tayar** diperbuat daripada **SBR**, yang tahan pelelasan. Getah silikon untuk implan, alatan memasak dan bahan kedap. P (sarung tangan nitril), Q (paip petrol neoprena) dan R (bahan kedap tiokol) betul.'],
    { figure: tbl([['', ''], ['Product', 'Produk'], ['Rubber used', 'Getah digunakan']], [
      ['P', ['Gloves for handling oil', 'Sarung tangan untuk mengendalikan minyak'], ['Nitrile rubber', 'Getah nitril']],
      ['Q', ['Petrol hose', 'Paip getah petrol'], ['Neoprene', 'Neoprena']],
      ['R', ['Sealant', 'Bahan kedap'], ['Thiokol', 'Tiokol']],
      ['S', ['Car tyre', 'Tayar kereta'], ['Silicone rubber', 'Getah silikon']],
    ]) }),

  q('b12_55', '4.3', 'advance', ['4.3 Surgical gloves', '4.3 Sarung tangan pembedahan'],
    ['Surgical gloves can be made from natural rubber or **nitrile rubber**. How do nitrile gloves **differ**?', 'Sarung tangan pembedahan boleh dihasilkan daripada getah asli atau **getah nitril**. Apakah **perbezaan** sarung tangan nitril?'],
    [['They resist oils and solvents better', 'Ia lebih tahan minyak dan pelarut'], ['They decompose faster after use', 'Ia terurai lebih cepat selepas digunakan'], ['They come straight from the rubber tree', 'Ia datang terus daripada pokok getah'], ['They become sticky when warm', 'Ia menjadi melekit apabila panas']],
    [['Nitrile is a synthetic rubber.', 'Nitril ialah getah sintetik.'], ['Natural rubber reacts with organic solvents.', 'Getah asli bertindak balas dengan pelarut organik.']],
    ['Nitrile rubber is **resistant to oils and solvents**, unlike natural rubber. As a synthetic rubber it decomposes **more slowly**, and it does not come from a tree or turn sticky when warm.', 'Getah nitril **tahan minyak dan pelarut**, tidak seperti getah asli. Sebagai getah sintetik ia terurai **lebih perlahan**, dan tidak datang daripada pokok atau menjadi melekit apabila panas.']),

  q('b12_56', '4.3', 'refresh', ['4.3 Malaysian rubber research', '4.3 Penyelidikan getah Malaysia'],
    ['**Ekoprena** and **Pureprena** were developed in Malaysia. What are they?', '**Ekoprena** dan **Pureprena** dibangunkan di Malaysia. Apakah bahan itu?'],
    [['Advanced rubbers with special properties made from eco-friendly sources', 'Getah termaju dengan ciri-ciri istimewa daripada sumber mesra alam'], ['Types of photochromic glass', 'Jenis kaca fotokromik'], ['Plastics used for food boxes', 'Plastik untuk kotak makanan'], ['Acids used to coagulate latex', 'Asid untuk menggumpalkan lateks']],
    [['They were made by the Malaysian Rubber Board.', 'Ia dihasilkan oleh Lembaga Getah Malaysia.'], ['Their names end like neoprene.', 'Namanya berakhir seperti neoprena.']],
    ['Ekoprena and Pureprena are **advanced rubbers** developed by the **Malaysian Rubber Board**, with special properties and made from **eco-friendly** sources.', 'Ekoprena dan Pureprena ialah **getah termaju** yang dibangunkan oleh **Lembaga Getah Malaysia**, dengan ciri-ciri istimewa dan bersumberkan bahan **mesra alam**.']),

  q('b12_57', '4.3', 'refresh', ['4.3 Reducing rubber waste', '4.3 Mengurangkan sisa getah'],
    ['Which practice **reduces** rubber waste in a sustainable way?', 'Amalan manakah **mengurangkan** sisa getah secara lestari?'],
    [['Recycling or reusing old rubber goods such as tyres', 'Mengitar semula atau mengguna semula barangan getah lama seperti tayar'], ['Burning tyres in open fields', 'Membakar tayar di kawasan lapang'], ['Dumping tyres in rivers', 'Membuang tayar ke dalam sungai'], ['Burying tyres in school compounds', 'Menanam tayar di kawasan sekolah']],
    [['Sustainable means it does not harm the environment.', 'Lestari bermaksud tidak memudaratkan alam sekitar.'], ['Old tyres can become playground items or new products.', 'Tayar lama boleh dijadikan alat permainan atau produk baharu.']],
    ['**Recycling or reusing** rubber goods keeps them out of landfills. Open burning, dumping in rivers and burying all pollute the environment.', '**Mengitar semula atau mengguna semula** barangan getah mengelakkannya daripada tapak pelupusan. Pembakaran terbuka, membuang ke sungai dan menanam semuanya mencemarkan alam sekitar.']),

  q('b12_58', '4.3', 'advance', ['4.3 Choosing a rubber', '4.3 Memilih getah'],
    ['**Table 1** shows the properties of rubbers J, K, L and M. Which rubber is best for a **baking tray mould** used in a hot oven?', '**Jadual 1** menunjukkan sifat getah J, K, L dan M. Getah manakah paling sesuai untuk **acuan dulang pembakar** yang digunakan dalam ketuhar panas?'],
    ['L', 'J', 'K', 'M'],
    [['An oven is very hot.', 'Ketuhar sangat panas.'], ['Food must not react with the mould.', 'Makanan tidak boleh bertindak balas dengan acuan.']],
    ['**L** withstands very high temperatures and is inert, so it is **silicone rubber**, used for cookware. J (soft, sticky when hot) is natural rubber, K (oil resistant) is nitrile and M (abrasion resistant) is SBR.', '**L** tahan suhu sangat tinggi dan lengai, jadi ia **getah silikon**, digunakan untuk alatan memasak. J (lembut, melekit apabila panas) ialah getah asli, K (tahan minyak) ialah nitril dan M (tahan pelelasan) ialah SBR.'],
    { figure: tbl([['Rubber', 'Getah'], ['Properties', 'Sifat']], [
      ['J', ['Soft; becomes sticky when hot', 'Lembut; menjadi melekit apabila panas']],
      ['K', ['Resistant to oil and solvents', 'Tahan minyak dan pelarut']],
      ['L', ['Withstands very high temperatures; inert', 'Tahan suhu sangat tinggi; lengai']],
      ['M', ['Abrasion resistant', 'Tahan pelelasan']],
    ]) }),

  q('b12_59', '4.3', 'advance', ['4.3 Structure of synthetic rubber', '4.3 Struktur getah sintetik'],
    ['**Diagram 1** shows the structure of SBR. What **type of polymer** is it?', '**Rajah 1** menunjukkan struktur SBR. Apakah **jenis polimer** itu?'],
    [['Elastomer', 'Elastomer'], ['Thermoset', 'Termoset'], ['Thermoplastic', 'Termoplastik'], ['Natural polymer', 'Polimer semula jadi']],
    [['There are only a few cross-links.', 'Hanya terdapat sedikit rangkai silang.'], ['It stretches and returns to its shape.', 'Ia meregang dan kembali ke bentuk asal.']],
    ['A few cross-links between coiled chains make SBR an **elastomer**: it stretches and returns to shape. Many cross-links would make a thermoset, none a thermoplastic, and SBR is synthetic, not natural.', 'Sedikit rangkai silang antara rantai berlingkar menjadikan SBR sejenis **elastomer**: ia meregang dan kembali ke bentuk asal. Banyak rangkai silang akan menghasilkan termoset, tiada rangkai silang menghasilkan termoplastik, dan SBR ialah polimer sintetik, bukan semula jadi.'],
    { figure: { kind: 'chains', items: [{ type: 'elastomer', label: 'SBR' }] } }),
])

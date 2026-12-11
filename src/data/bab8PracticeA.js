import { L } from './dsl.js'
import { q, tbl, PURE, ALLOY } from './bab8q.js'

/* Bab 8 · Subtopic practice, 8.1 (b8_15 – b8_29) and 8.2 (b8_30 – b8_44). Never in an objective set. */

export const BAB8_PRACTICE_A = Object.fromEntries([
  /* =================== 8.1 Alloys and their importance =================== */
  q('b8_15', '8.1', 'refresh', ['8.1 Meaning of alloy', '8.1 Maksud aloi'],
    ['What is an **alloy**?', 'Apakah **aloi**?'],
    [
      ['A mixture of two or more elements in which the main element is a metal', 'Campuran dua atau lebih unsur yang mana unsur utamanya ialah logam'],
      ['A compound formed when a metal reacts with oxygen', 'Sebatian yang terbentuk apabila logam bertindak balas dengan oksigen'],
      ['A pure metal that has been heated strongly', 'Logam tulen yang telah dipanaskan dengan kuat'],
      ['A combination of a matrix and a strengthening substance', 'Gabungan bahan matriks dan bahan pengukuhan'],
    ],
    [['Bronze is copper mixed with tin.', 'Gangsa ialah kuprum yang dicampur dengan stanum.'], ['It is a mixture, not a compound.', 'Ia campuran, bukan sebatian.']],
    ['An alloy is a **mixture** of two or more elements with a **metal as the main element**, such as bronze (Cu + Sn) or steel (Fe + C). It is not a compound, and matrix plus strengthening describes a composite.', 'Aloi ialah **campuran** dua atau lebih unsur dengan **logam sebagai unsur utama**, seperti gangsa (Cu + Sn) atau keluli (Fe + C). Ia bukan sebatian, dan matriks dengan pengukuhan menghuraikan komposit.']),

  q('b8_16', '8.1', 'advance', ['8.1 Pure metals are ductile', '8.1 Logam tulen bersifat mulur'],
    ['**Diagram 1** shows the atoms of a pure metal before and after a force is applied. Which property of pure metals does it explain?', '**Rajah 1** menunjukkan atom logam tulen sebelum dan selepas daya dikenakan. Sifat logam tulen manakah yang diterangkan?'],
    [['Ductile: it can be drawn into thin wires', 'Mulur: ia boleh ditarik menjadi dawai halus'], ['Brittle: it breaks easily', 'Rapuh: ia mudah pecah'], ['Hard: it resists scratching', 'Keras: ia tahan calar'], ['Corrosion resistant: it does not rust', 'Tahan kakisan: ia tidak berkarat']],
    [['All the atoms are the same size and arranged in neat layers.', 'Semua atom bersaiz sama dan tersusun dalam lapisan teratur.'], ['The top layer has moved along. What does that let the metal do?', 'Lapisan atas telah bergerak. Apakah yang membolehkan logam itu lakukan?']],
    ['Layers of identical atoms **slide over each other** easily when a force is applied, so a pure metal is **ductile** (and soft). Brittleness belongs to ceramics, and hardness and corrosion resistance come from alloying.', 'Lapisan atom yang sama **menggelongsor** dengan mudah apabila daya dikenakan, jadi logam tulen **mulur** (dan lembut). Kerapuhan ialah sifat seramik, dan kekerasan serta ketahanan kakisan datang daripada pengaloian.'],
    { figure: { kind: 'alloy', items: [PURE(['Before', 'Sebelum'], { force: true }), PURE(['After', 'Selepas'], { slid: true })] } }),

  q('b8_17', '8.1', 'refresh', ['8.1 Pure metals are malleable', '8.1 Logam tulen boleh ditempa'],
    ['A pure metal is **malleable**: it can be hammered into a new shape. Why?', 'Logam tulen **boleh ditempa**: ia boleh diketuk menjadi bentuk baharu. Mengapa?'],
    [
      ['There are empty spaces between the atoms, so the atoms slide into them to form a new shape', 'Terdapat ruang kosong antara atom, jadi atom menggelongsor mengisinya dan membentuk struktur baharu'],
      ['The atoms break apart when hammered', 'Atom-atom berpecah apabila diketuk'],
      ['The atoms are held by strong covalent bonds', 'Atom-atom diikat oleh ikatan kovalen yang kuat'],
      ['Foreign atoms of different sizes are present', 'Terdapat atom asing yang berlainan saiz'],
    ],
    [['Malleable means it changes shape without breaking.', 'Boleh ditempa bermaksud ia berubah bentuk tanpa pecah.'], ['Think about gaps between identical atoms.', 'Fikirkan ruang antara atom yang sama.']],
    ['A pure metal has **empty spaces between its atoms**; when hammered, the atoms **slide to fill them** and form a new shape without breaking. Foreign atoms would make it harder, not more malleable.', 'Logam tulen mempunyai **ruang kosong antara atom**; apabila diketuk, atom **menggelongsor untuk mengisinya** dan membentuk bentuk baharu tanpa pecah. Atom asing akan menjadikannya lebih keras, bukan lebih mudah ditempa.']),

  q('b8_18', '8.1', 'refresh', ['8.1 Steel', '8.1 Keluli'],
    ['**Steel** (carbon steel) is made mainly of iron. Which element is added to it?', '**Keluli** (keluli karbon) terdiri terutamanya daripada besi. Unsur manakah ditambah kepadanya?'],
    [['0.2–2% carbon', '0.2–2% karbon'], ['10% tin', '10% stanum'], ['30% zinc', '30% zink'], ['18% chromium only', '18% kromium sahaja']],
    [['It is also called carbon steel.', 'Ia juga dikenali sebagai keluli karbon.'], ['Only a small amount of a non-metal is added.', 'Hanya sedikit bukan logam ditambah.']],
    ['Steel is about **98% iron** with **0.2–2% carbon**. It is strong and hard, used for buildings, railway tracks and car bodies. Tin makes bronze, zinc makes brass, and chromium with nickel makes stainless steel.', 'Keluli ialah kira-kira **98% besi** dengan **0.2–2% karbon**. Ia kuat dan keras, digunakan untuk bangunan, landasan kereta api dan badan kereta. Stanum membentuk gangsa, zink membentuk loyang, dan kromium dengan nikel membentuk keluli nirkarat.']),

  q('b8_19', '8.1', 'refresh', ['8.1 Stainless steel', '8.1 Keluli nirkarat'],
    ['Which elements are mixed with iron to make **stainless steel**?', 'Unsur manakah dicampurkan dengan besi untuk menghasilkan **keluli nirkarat**?'],
    [['Chromium, nickel and carbon', 'Kromium, nikel dan karbon'], ['Copper and tin', 'Kuprum dan stanum'], ['Copper and zinc', 'Kuprum dan zink'], ['Antimony and copper', 'Antimoni dan kuprum']],
    [['Stainless steel does not rust.', 'Keluli nirkarat tidak berkarat.'], ['It is 73% Fe, 18% Cr, 8% Ni and 1% C.', 'Ia 73% Fe, 18% Cr, 8% Ni dan 1% C.']],
    ['Stainless steel is **73% iron, 18% chromium, 8% nickel and 1% carbon**. It resists corrosion, so it is used for cutlery, sinks and surgical tools. Cu + Sn is bronze, Cu + Zn is brass, and antimony with copper is in pewter.', 'Keluli nirkarat ialah **73% besi, 18% kromium, 8% nikel dan 1% karbon**. Ia tahan kakisan, jadi digunakan untuk sudu garpu, singki dan alatan pembedahan. Cu + Sn ialah gangsa, Cu + Zn ialah loyang, dan antimoni dengan kuprum dalam piuter.']),

  q('b8_20', '8.1', 'refresh', ['8.1 Brass', '8.1 Loyang'],
    ['Which alloy is used to make **keys, door knobs and musical instruments**?', 'Aloi manakah digunakan untuk membuat **kunci, tombol pintu dan alatan muzik**?'],
    [['Brass', 'Loyang'], ['Duralumin', 'Duralumin'], ['Pewter', 'Piuter'], ['Steel', 'Keluli']],
    [['It is 70% copper and 30% zinc.', 'Ia 70% kuprum dan 30% zink.'], ['It is shiny, strong and does not rust.', 'Ia berkilat, kuat dan tidak berkarat.']],
    ['**Brass** (70% Cu, 30% Zn) is stronger than copper, shiny and does not rust, which suits keys, door knobs and instruments. Duralumin is for aircraft, pewter for souvenirs and steel for buildings and car bodies.', '**Loyang** (70% Cu, 30% Zn) lebih kuat daripada kuprum, berkilat dan tidak berkarat, sesuai untuk kunci, tombol pintu dan alatan muzik. Duralumin untuk kapal terbang, piuter untuk cenderamata dan keluli untuk bangunan dan badan kereta.']),

  q('b8_21', '8.1', 'refresh', ['8.1 Pewter', '8.1 Piuter'],
    ['**Pewter** is used to make souvenirs and trophies. What is its main metal?', '**Piuter** digunakan untuk membuat cenderamata dan piala. Apakah logam utamanya?'],
    [['Tin', 'Stanum'], ['Copper', 'Kuprum'], ['Iron', 'Besi'], ['Aluminium', 'Aluminium']],
    [['Pewter is a famous Malaysian craft.', 'Piuter ialah kraf Malaysia yang terkenal.'], ['It is 95% of one metal, with antimony and copper.', 'Ia 95% satu logam, dengan antimoni dan kuprum.']],
    ['Pewter is **95% tin**, 3.5% antimony and 1.5% copper. It is stronger than pure tin, shiny and does not rust. Copper is the main metal of bronze and brass, iron of steel and aluminium of duralumin.', 'Piuter ialah **95% stanum**, 3.5% antimoni dan 1.5% kuprum. Ia lebih kuat daripada stanum tulen, berkilat dan tidak berkarat. Kuprum ialah logam utama gangsa dan loyang, besi bagi keluli dan aluminium bagi duralumin.']),

  q('b8_22', '8.1', 'advance', ['8.1 Duralumin', '8.1 Duralumin'],
    ['Why is **duralumin**, not pure aluminium, used for aeroplane bodies?', 'Mengapakah **duralumin**, bukan aluminium tulen, digunakan untuk badan kapal terbang?'],
    [
      ['It is stronger than pure aluminium but still has a low density', 'Ia lebih kuat daripada aluminium tulen tetapi masih berketumpatan rendah'],
      ['It is denser than pure aluminium', 'Ia lebih tumpat daripada aluminium tulen'],
      ['It conducts electricity better than copper', 'Ia mengkonduksikan elektrik lebih baik daripada kuprum'],
      ['It is softer and easier to bend', 'Ia lebih lembut dan lebih mudah dibengkokkan'],
    ],
    [['Pure aluminium is light but too soft.', 'Aluminium tulen ringan tetapi terlalu lembut.'], ['An aircraft needs strength without extra weight.', 'Kapal terbang memerlukan kekuatan tanpa berat tambahan.']],
    ['Duralumin is **stronger** than aluminium and keeps its **low density**, and it does not rust, so it suits aircraft bodies and racing bicycles. Being denser or softer would be a disadvantage.', 'Duralumin **lebih kuat** daripada aluminium dan mengekalkan **ketumpatan rendah**, serta tidak berkarat, jadi sesuai untuk badan kapal terbang dan basikal lumba. Lebih tumpat atau lebih lembut akan menjadi kelemahan.']),

  q('b8_23', '8.1', 'advance', ['8.1 Corrosion experiment', '8.1 Eksperimen kakisan'],
    ['**Table 1** shows the results of Experiment 8.1. Which conclusion is correct?', '**Jadual 1** menunjukkan keputusan Eksperimen 8.1. Kesimpulan manakah betul?'],
    [
      ['Stainless steel is more resistant to corrosion than iron', 'Keluli nirkarat lebih tahan kakisan berbanding besi'],
      ['Iron is more resistant to corrosion than stainless steel', 'Besi lebih tahan kakisan berbanding keluli nirkarat'],
      ['Both sheets corrode at the same rate', 'Kedua-dua kepingan terkakis pada kadar yang sama'],
      ['Distilled water does not cause rusting', 'Air suling tidak menyebabkan pengaratan'],
    ],
    [['Brown spots are rust.', 'Tompok perang ialah karat.'], ['Which sheet stayed shiny?', 'Kepingan manakah kekal berkilat?']],
    ['After a week the **stainless steel stays shiny** while the **iron has brown rust**, so the alloy is **more resistant to corrosion** than the pure metal. The iron did rust in distilled water, so the last option is wrong.', 'Selepas seminggu **keluli nirkarat kekal berkilat** manakala **besi berkarat perang**, jadi aloi itu **lebih tahan kakisan** berbanding logam tulen. Besi berkarat di dalam air suling, jadi pilihan terakhir salah.'],
    { figure: tbl([['Sheet', 'Kepingan'], ['After sandpapering', 'Selepas digosok kertas pasir'], ['After one week in distilled water', 'Selepas seminggu dalam air suling']], [
      [['Stainless steel', 'Keluli nirkarat'], ['Shiny', 'Berkilat'], ['Still shiny', 'Masih berkilat']],
      [['Iron', 'Besi'], ['Shiny', 'Berkilat'], ['Brown spots on the surface', 'Tompok perang pada permukaan']],
    ]) }),

  q('b8_24', '8.1', 'advance', ['8.1 Gold alloy', '8.1 Aloi emas'],
    ['**18 K gold** has 18 parts gold and 6 parts other metals such as copper, by mass. What is the **percentage of gold** in an 18 K gold ring?', '**Emas 18 K** mengandungi 18 bahagian emas dan 6 bahagian logam lain seperti kuprum, mengikut jisim. Berapakah **peratus emas** dalam cincin emas 18 K?'],
    ['75%', '18%', '25%', '67%'],
    [['24 K gold is pure gold, so the total is 24 parts.', 'Emas 24 K ialah emas tulen, jadi jumlahnya 24 bahagian.'], ['Percentage = 18 ÷ 24 × 100.', 'Peratus = 18 ÷ 24 × 100.']],
    ['Gold is 18 parts out of 24: 18 ÷ 24 × 100% = **75%**. The other 25% is copper or other metals, which make the gold harder.', 'Emas ialah 18 bahagian daripada 24: 18 ÷ 24 × 100% = **75%**. Baki 25% ialah kuprum atau logam lain yang menjadikan emas lebih keras.'],
    {
      math: [{ expr: L('% gold = (parts of gold ÷ total parts) × 100%', '% emas = (bahagian emas ÷ jumlah bahagian) × 100%') }],
      work: [
        { label: L('Total parts', 'Jumlah bahagian'), expr: '18 + 6 = 24' },
        { label: L('Fraction of gold', 'Pecahan emas'), expr: '18 ÷ 24 = 0.75' },
        { label: L('Percentage', 'Peratus'), expr: '0.75 × 100% = 75%' },
      ],
    }),

  q('b8_25', '8.1', 'refresh', ['8.1 Gold alloy', '8.1 Aloi emas'],
    ['Why is copper mixed into **18 K gold** used for rings?', 'Mengapakah kuprum dicampurkan ke dalam **emas 18 K** untuk membuat cincin?'],
    [['To make the gold harder so the ring keeps its shape', 'Untuk menjadikan emas lebih keras supaya cincin mengekalkan bentuk'], ['To make the gold more ductile', 'Untuk menjadikan emas lebih mulur'], ['To make the gold conduct electricity', 'Untuk menjadikan emas mengkonduksikan elektrik'], ['To lower the density of gold to zero', 'Untuk menurunkan ketumpatan emas kepada sifar']],
    [['Pure 24 K gold is very soft.', 'Emas tulen 24 K sangat lembut.'], ['Foreign atoms stop the layers sliding.', 'Atom asing menghalang lapisan daripada menggelongsor.']],
    ['Copper atoms disrupt the layers of gold atoms so they slide less, making 18 K gold **harder** and better for everyday rings. Alloying reduces ductility, and gold already conducts electricity.', 'Atom kuprum mengganggu lapisan atom emas supaya kurang menggelongsor, menjadikan emas 18 K **lebih keras** dan lebih sesuai untuk cincin harian. Pengaloian mengurangkan kemuluran, dan emas memang mengkonduksikan elektrik.']),

  q('b8_26', '8.1', 'refresh', ['8.1 Superconductors', '8.1 Superkonduktor'],
    ['A **superconductor** is used to make the magnets that lift and move Maglev trains. What is special about a superconductor?', '**Superkonduktor** digunakan untuk membuat magnet yang mengapungkan dan menggerakkan kereta api Maglev. Apakah yang istimewa tentang superkonduktor?'],
    [['It has no electrical resistance at very low temperatures', 'Ia tiada rintangan elektrik pada suhu yang sangat rendah'], ['It has a very high resistance at room temperature', 'Ia mempunyai rintangan sangat tinggi pada suhu bilik'], ['It is transparent to light', 'Ia lut sinar kepada cahaya'], ['It melts at a very low temperature', 'Ia melebur pada suhu yang sangat rendah']],
    [['It was discovered in 1911 using mercury cooled to 4 K.', 'Ia ditemui pada tahun 1911 menggunakan merkuri yang disejukkan pada 4 K.'], ['Super + conductor.', 'Super + konduktor.']],
    ['A superconductor has **no electrical resistance** when cooled to a **very low temperature**, so it makes very strong magnets. Heike Kamerlingh Onnes found this in mercury at 4 K in 1911.', 'Superkonduktor **tiada rintangan elektrik** apabila disejukkan pada **suhu yang sangat rendah**, jadi ia menghasilkan magnet yang sangat kuat. Heike Kamerlingh Onnes menemuinya dalam merkuri pada 4 K pada tahun 1911.']),

  q('b8_27', '8.1', 'advance', ['8.1 Atoms in steel', '8.1 Atom dalam keluli'],
    ['**Diagram 1** shows the arrangement of atoms in steel. What do the **small dark atoms** represent?', '**Rajah 1** menunjukkan susunan atom dalam keluli. Apakah yang diwakili oleh **atom gelap yang kecil**?'],
    [['Carbon atoms', 'Atom karbon'], ['Iron atoms', 'Atom besi'], ['Chromium atoms', 'Atom kromium'], ['Empty spaces', 'Ruang kosong']],
    [['Steel is iron with a small amount of one non-metal.', 'Keluli ialah besi dengan sedikit satu bukan logam.'], ['Carbon atoms are much smaller than iron atoms.', 'Atom karbon jauh lebih kecil daripada atom besi.']],
    ['The large atoms are **iron**; the small foreign atoms are **carbon**, which sit among the iron atoms and stop the layers sliding, making steel harder. Chromium is in stainless steel, not carbon steel.', 'Atom besar ialah **besi**; atom asing yang kecil ialah **karbon**, yang berada di antara atom besi dan menghalang lapisan daripada menggelongsor, menjadikan keluli lebih keras. Kromium dalam keluli nirkarat, bukan keluli karbon.'],
    { figure: { kind: 'alloy', items: [ALLOY(['Steel', 'Keluli'], { foreign: 'small' })] } }),

  q('b8_28', '8.1', 'advance', ['8.1 Choosing an alloy', '8.1 Memilih aloi'],
    ['The Tugu Negara monument was built in 1966 from **bronze**. Why is bronze suitable for an outdoor monument?', 'Tugu Negara dibina pada tahun 1966 daripada **gangsa**. Mengapakah gangsa sesuai untuk monumen di luar?'],
    [['It is strong and does not rust', 'Ia kuat dan tidak berkarat'], ['It is very light and conducts heat', 'Ia sangat ringan dan mengkonduksikan haba'], ['It is soft and easy to bend', 'Ia lembut dan mudah dibengkokkan'], ['It darkens in sunlight', 'Ia menjadi gelap di bawah cahaya matahari']],
    [['A monument stands in rain and sun for many years.', 'Monumen berada di bawah hujan dan panas selama bertahun-tahun.'], ['Bronze is 90% copper and 10% tin.', 'Gangsa ialah 90% kuprum dan 10% stanum.']],
    ['Bronze is **stronger than copper** and **does not rust**, so it lasts outdoors; it is also used for medals and trophies. Lightness, softness and darkening are not reasons to use it.', 'Gangsa **lebih kuat daripada kuprum** dan **tidak berkarat**, jadi ia tahan di luar; ia juga digunakan untuk pingat dan piala. Ringan, lembut dan menjadi gelap bukan sebab menggunakannya.']),

  q('b8_29', '8.1', 'advance', ['8.1 Carbon in steel', '8.1 Karbon dalam keluli'],
    ['Cast iron contains **4.0% carbon** and is brittle. High-carbon steel contains **0.8% carbon** and is hard and strong. What percentage of carbon must be **removed** from cast iron to make high-carbon steel?', 'Besi tuang mengandungi **4.0% karbon** dan rapuh. Keluli karbon tinggi mengandungi **0.8% karbon** dan keras serta kuat. Berapakah peratus karbon yang perlu **disingkirkan** daripada besi tuang untuk menghasilkan keluli karbon tinggi?'],
    ['3.2%', '4.8%', '0.8%', '5.0%'],
    [['Start with 4.0% and end with 0.8%.', 'Mula dengan 4.0% dan berakhir dengan 0.8%.'], ['Subtract.', 'Tolak.']],
    ['Carbon removed = 4.0% − 0.8% = **3.2%**. Adding the two (4.8%) or keeping only 0.8% misreads the question.', 'Karbon disingkirkan = 4.0% − 0.8% = **3.2%**. Menambah kedua-duanya (4.8%) atau hanya mengambil 0.8% salah membaca soalan.'],
    {
      math: [{ expr: L('carbon removed = % in cast iron − % in steel', 'karbon disingkirkan = % dalam besi tuang − % dalam keluli') }],
      work: [
        { label: L('Carbon at the start', 'Karbon pada awal'), expr: '4.0%' },
        { label: L('Carbon needed in the steel', 'Karbon yang diperlukan dalam keluli'), expr: '0.8%' },
        { label: L('Subtract', 'Tolak'), expr: '4.0% − 0.8% = 3.2%' },
      ],
    }),

  /* =================== 8.2 Composition of glass and its uses =================== */
  q('b8_30', '8.2', 'refresh', ['8.2 Properties of glass', '8.2 Sifat kaca'],
    ['Which is **not** a basic property of glass?', 'Yang manakah **bukan** sifat asas kaca?'],
    [['Good conductor of electricity', 'Konduktor elektrik yang baik'], ['Hard but brittle', 'Keras tetapi rapuh'], ['Chemically inert', 'Lengai secara kimia'], ['Transparent', 'Lut sinar']],
    [['Glass is used to cover electrical parts.', 'Kaca digunakan untuk menutup bahagian elektrik.'], ['Glass is a heat and electrical insulator.', 'Kaca ialah penebat haba dan elektrik.']],
    ['All glass is **hard but brittle, chemically inert, transparent, waterproof** and a **heat and electrical insulator**. It does **not** conduct electricity.', 'Semua kaca **keras tetapi rapuh, lengai secara kimia, lut sinar, kalis air** dan **penebat haba dan elektrik**. Ia **tidak** mengkonduksikan elektrik.']),

  q('b8_31', '8.2', 'refresh', ['8.2 Fused silica glass', '8.2 Kaca silika terlakur'],
    ['What is **fused silica glass** made from?', 'Kaca **silika terlakur** diperbuat daripada apa?'],
    [['Silicon dioxide only', 'Silikon dioksida sahaja'], ['Silica, soda and limestone', 'Silika, soda dan batu kapur'], ['Silica, soda and lead(II) oxide', 'Silika, soda dan plumbum(II) oksida'], ['Silica and boron oxide only', 'Silika dan boron oksida sahaja']],
    [['"Fused silica" means melted silica.', '"Silika terlakur" bermaksud silika yang dileburkan.'], ['No other chemicals are added.', 'Tiada bahan kimia lain ditambah.']],
    ['Fused silica glass is made from **silica (SiO₂) only**, with no other chemicals, so it melts at about **1800 °C**. Adding soda and limestone gives soda-lime glass; adding PbO gives lead glass.', 'Kaca silika terlakur diperbuat daripada **silika (SiO₂) sahaja**, tanpa bahan kimia lain, jadi ia melebur pada kira-kira **1800 °C**. Menambah soda dan batu kapur menghasilkan kaca soda kapur; menambah PbO menghasilkan kaca plumbum.']),

  q('b8_32', '8.2', 'advance', ['8.2 Soda-lime glass', '8.2 Kaca soda kapur'],
    ['Why is **soda (sodium carbonate)** added when making soda-lime glass?', 'Mengapakah **soda (natrium karbonat)** ditambah semasa membuat kaca soda kapur?'],
    [['To lower the melting point of silica', 'Untuk menurunkan takat lebur silika'], ['To raise the refractive index', 'Untuk meningkatkan indeks pembiasan'], ['To make the glass darken in sunlight', 'Untuk menjadikan kaca gelap di bawah cahaya matahari'], ['To make the glass resist sudden heating', 'Untuk menjadikan kaca tahan pemanasan mendadak']],
    [['Silica alone needs about 1800 °C.', 'Silika sahaja memerlukan kira-kira 1800 °C.'], ['Soda-lime glass melts at about 1000 °C.', 'Kaca soda kapur melebur pada kira-kira 1000 °C.']],
    ['Soda **lowers the melting point** of silica, so soda-lime glass melts at about 1000 °C and is easy to shape. A high refractive index comes from lead, darkening from silver chloride, and heat resistance from boron oxide.', 'Soda **menurunkan takat lebur** silika, jadi kaca soda kapur melebur pada kira-kira 1000 °C dan mudah dibentuk. Indeks pembiasan tinggi datang daripada plumbum, menjadi gelap daripada argentum klorida, dan tahan haba daripada boron oksida.']),

  q('b8_33', '8.2', 'refresh', ['8.2 Soda-lime glass', '8.2 Kaca soda kapur'],
    ['What is a **weakness** of soda-lime glass?', 'Apakah **kelemahan** kaca soda kapur?'],
    [['It cracks easily when the temperature changes suddenly', 'Ia mudah retak apabila suhu berubah secara mendadak'], ['It is very expensive to make', 'Ia sangat mahal untuk dihasilkan'], ['It is not transparent', 'Ia tidak lut sinar'], ['It reacts with most chemicals', 'Ia bertindak balas dengan kebanyakan bahan kimia']],
    [['Pour boiling water into a cold drinking glass.', 'Tuang air mendidih ke dalam gelas minuman yang sejuk.'], ['It is not heat-resistant.', 'Ia tidak tahan haba.']],
    ['Soda-lime glass is **not heat-resistant** and **cracks easily with sudden temperature changes**. It is cheap, transparent and chemically inert, which is why it is used for bottles, jars and windows.', 'Kaca soda kapur **tidak tahan haba** dan **mudah retak dengan perubahan suhu mendadak**. Ia murah, lut sinar dan lengai secara kimia, sebab itu ia digunakan untuk botol, balang dan tingkap.']),

  q('b8_34', '8.2', 'advance', ['8.2 Borosilicate glass', '8.2 Kaca borosilikat'],
    ['A borosilicate glass dish can be taken from a refrigerator and **heated straight away** without cracking. Why?', 'Bekas kaca borosilikat boleh dikeluarkan dari peti sejuk dan **terus dipanaskan** tanpa retak. Mengapa?'],
    [['It has a low coefficient of expansion', 'Ia mempunyai pekali pengembangan yang rendah'], ['It contains lead, which absorbs heat', 'Ia mengandungi plumbum yang menyerap haba'], ['It has a low melting point', 'Ia mempunyai takat lebur rendah'], ['It is a good conductor of heat', 'Ia konduktor haba yang baik']],
    [['Glass cracks when one part expands more than another.', 'Kaca retak apabila satu bahagian mengembang lebih daripada bahagian lain.'], ['Borosilicate glass hardly expands when heated.', 'Kaca borosilikat hampir tidak mengembang apabila dipanaskan.']],
    ['Borosilicate glass has a **low coefficient of expansion**, so it does not crack under **thermal stress**. That is why beakers, flasks and cookware are made from it. It contains no lead and, like all glass, is a heat insulator.', 'Kaca borosilikat mempunyai **pekali pengembangan yang rendah**, jadi ia tidak retak akibat **tegangan terma**. Sebab itu bikar, kelalang dan alatan memasak dibuat daripadanya. Ia tidak mengandungi plumbum dan, seperti semua kaca, ialah penebat haba.']),

  q('b8_35', '8.2', 'refresh', ['8.2 Lead glass', '8.2 Kaca plumbum'],
    ['In **lead glass**, lead replaces which element found in soda-lime glass?', 'Dalam **kaca plumbum**, plumbum menggantikan unsur manakah yang terdapat dalam kaca soda kapur?'],
    [['Calcium', 'Kalsium'], ['Silicon', 'Silikon'], ['Sodium', 'Natrium'], ['Boron', 'Boron']],
    [['Lead glass uses PbO instead of limestone.', 'Kaca plumbum menggunakan PbO menggantikan batu kapur.'], ['Limestone is CaCO₃.', 'Batu kapur ialah CaCO₃.']],
    ['Lead (from PbO) **replaces calcium** (from CaCO₃). This makes the glass softer, denser and gives it a **high refractive index**, so it is used for prisms and decorative crystal glass. Silica and soda are still present.', 'Plumbum (daripada PbO) **menggantikan kalsium** (daripada CaCO₃). Ini menjadikan kaca lebih lembut, lebih tumpat dan mempunyai **indeks pembiasan tinggi**, jadi ia digunakan untuk prisma dan kaca kristal hiasan. Silika dan soda masih ada.']),

  q('b8_36', '8.2', 'advance', ['8.2 Types of glass', '8.2 Jenis kaca'],
    ['**Table 1** shows the composition of glass K. What type of glass is K, and what is it used for?', '**Jadual 1** menunjukkan komposisi kaca K. Apakah jenis kaca K dan apakah kegunaannya?'],
    [['Lead glass, for prisms', 'Kaca plumbum, untuk prisma'], ['Borosilicate glass, for beakers', 'Kaca borosilikat, untuk bikar'], ['Soda-lime glass, for bottles', 'Kaca soda kapur, untuk botol'], ['Fused silica glass, for telescope lenses', 'Kaca silika terlakur, untuk kanta teleskop']],
    [['Look for the compound that is not in other types of glass.', 'Cari sebatian yang tiada dalam jenis kaca lain.'], ['PbO is lead(II) oxide.', 'PbO ialah plumbum(II) oksida.']],
    ['Glass K contains **lead(II) oxide (PbO)**, so it is **lead glass**, which has a high refractive index and is used for prisms. Borosilicate needs B₂O₃, soda-lime needs CaCO₃, and fused silica is SiO₂ only.', 'Kaca K mengandungi **plumbum(II) oksida (PbO)**, jadi ia **kaca plumbum**, yang mempunyai indeks pembiasan tinggi dan digunakan untuk prisma. Borosilikat memerlukan B₂O₃, soda kapur memerlukan CaCO₃, dan silika terlakur hanya SiO₂.'],
    { figure: tbl([['Substance in glass K', 'Bahan dalam kaca K'], ['Formula', 'Formula']], [
      [['Silica', 'Silika'], 'SiO₂'],
      [['Soda', 'Soda'], 'Na₂CO₃'],
      [['Lead(II) oxide', 'Plumbum(II) oksida'], 'PbO'],
    ]) }),

  q('b8_37', '8.2', 'advance', ['8.2 Composition calculation', '8.2 Pengiraan komposisi'],
    ['**Table 1** shows the composition of a sample of borosilicate glass. What is the mass of **boron oxide** in **1.0 kg** of this glass?', '**Jadual 1** menunjukkan komposisi satu sampel kaca borosilikat. Berapakah jisim **boron oksida** dalam **1.0 kg** kaca ini?'],
    ['150 g', '15 g', '800 g', '50 g'],
    [['1.0 kg = 1000 g.', '1.0 kg = 1000 g.'], ['Mass = 15/100 × 1000 g.', 'Jisim = 15/100 × 1000 g.']],
    ['Boron oxide is 15%: 15/100 × 1000 g = **150 g**. 800 g is the silica and 50 g is the alumina; 15 g forgets to convert kg to g.', 'Boron oksida ialah 15%: 15/100 × 1000 g = **150 g**. 800 g ialah silika dan 50 g ialah alumina; 15 g terlupa menukar kg kepada g.'],
    {
      figure: tbl([['Component', 'Komponen'], ['Percentage (%)', 'Peratus (%)']], [
        [['Silica, SiO₂', 'Silika, SiO₂'], '80'],
        [['Boron oxide, B₂O₃', 'Boron oksida, B₂O₃'], '15'],
        [['Alumina, Al₂O₃', 'Alumina, Al₂O₃'], '5'],
      ]),
      math: [{ expr: L('mass of component = % ÷ 100 × total mass', 'jisim komponen = % ÷ 100 × jumlah jisim') }],
      work: [
        { label: L('Change kg to g', 'Tukar kg kepada g'), expr: '1.0 kg = 1000 g' },
        { label: L('Boron oxide is 15%', 'Boron oksida ialah 15%'), expr: '15 ÷ 100 × 1000 g' },
        { label: L('Mass of boron oxide', 'Jisim boron oksida'), expr: '150 g' },
      ],
    }),

  q('b8_38', '8.2', 'advance', ['8.2 Lead glass', '8.2 Kaca plumbum'],
    ['A mother tells her daughter not to keep food in a **lead glass** container. What is the reason?', 'Seorang ibu menasihati anaknya supaya tidak menyimpan makanan di dalam bekas **kaca plumbum**. Apakah sebabnya?'],
    [['Lead is toxic and may get into the food', 'Plumbum beracun dan mungkin meresap ke dalam makanan'], ['Lead glass melts at room temperature', 'Kaca plumbum melebur pada suhu bilik'], ['Lead glass is not transparent', 'Kaca plumbum tidak lut sinar'], ['Lead glass reacts with water to form an acid', 'Kaca plumbum bertindak balas dengan air membentuk asid']],
    [['Lead glass is beautiful but contains a heavy metal.', 'Kaca plumbum cantik tetapi mengandungi logam berat.'], ['Heavy metals are harmful if swallowed.', 'Logam berat berbahaya jika tertelan.']],
    ['Lead is a **toxic heavy metal** that can leach into food over time. Lead glass is attractive and has a high refractive index (an advantage), but this risk is its weakness for food. It is transparent and solid at room temperature.', 'Plumbum ialah **logam berat beracun** yang boleh meresap ke dalam makanan dari semasa ke semasa. Kaca plumbum menarik dan mempunyai indeks pembiasan tinggi (kelebihan), tetapi risiko ini ialah kelemahannya untuk makanan. Ia lut sinar dan pepejal pada suhu bilik.']),

  q('b8_39', '8.2', 'refresh', ['8.2 Soda-lime glass', '8.2 Kaca soda kapur'],
    ['Soda-lime glass contains ions of an **alkali metal**. Which ion is it?', 'Kaca soda kapur mengandungi ion **logam alkali**. Ion manakah itu?'],
    ['Na⁺', 'Ca²⁺', 'Pb²⁺', 'B³⁺'],
    [['Alkali metals are in Group 1.', 'Logam alkali berada dalam Kumpulan 1.'], ['Soda is sodium carbonate.', 'Soda ialah natrium karbonat.']],
    ['Soda is sodium carbonate, Na₂CO₃, so the alkali metal ion is **Na⁺** (Group 1). Ca²⁺ comes from limestone but calcium is an alkaline earth metal (Group 2); lead and boron are not alkali metals.', 'Soda ialah natrium karbonat, Na₂CO₃, jadi ion logam alkali ialah **Na⁺** (Kumpulan 1). Ca²⁺ datang daripada batu kapur tetapi kalsium logam alkali bumi (Kumpulan 2); plumbum dan boron bukan logam alkali.']),

  q('b8_40', '8.2', 'refresh', ['8.2 Choosing glass', '8.2 Memilih kaca'],
    ['Which type of glass is best for a **baking dish** that goes into a hot oven?', 'Jenis kaca manakah paling sesuai untuk **bekas membakar** yang dimasukkan ke dalam ketuhar panas?'],
    [['Borosilicate glass', 'Kaca borosilikat'], ['Soda-lime glass', 'Kaca soda kapur'], ['Lead glass', 'Kaca plumbum'], ['Photochromic glass', 'Kaca fotokromik']],
    [['It must survive large changes in temperature.', 'Ia mesti tahan perubahan suhu yang besar.'], ['Laboratory beakers use the same glass.', 'Bikar makmal menggunakan kaca yang sama.']],
    ['**Borosilicate glass** resists heat and thermal shock, so it is used for cookware and lab glassware. Soda-lime glass cracks with sudden heating, lead glass is toxic for food, and photochromic glass is for windows and lenses.', '**Kaca borosilikat** tahan haba dan kejutan terma, jadi ia digunakan untuk alatan memasak dan radas makmal. Kaca soda kapur retak dengan pemanasan mendadak, kaca plumbum beracun untuk makanan, dan kaca fotokromik untuk tingkap dan kanta.']),

  q('b8_41', '8.2', 'refresh', ['8.2 Composition of glass', '8.2 Komposisi kaca'],
    ['Which **two elements** are found in **every** type of glass?', '**Dua unsur** manakah terdapat dalam **setiap** jenis kaca?'],
    [['Silicon and oxygen', 'Silikon dan oksigen'], ['Sodium and calcium', 'Natrium dan kalsium'], ['Boron and aluminium', 'Boron dan aluminium'], ['Lead and oxygen', 'Plumbum dan oksigen']],
    [['Every type of glass is made from silica.', 'Setiap jenis kaca dibuat daripada silika.'], ['What is the formula of silica?', 'Apakah formula silika?']],
    ['All glass contains **silica, SiO₂**, so **silicon and oxygen** are always present. Sodium and calcium are missing from fused silica glass, and boron and lead are only in borosilicate and lead glass.', 'Semua kaca mengandungi **silika, SiO₂**, jadi **silikon dan oksigen** sentiasa ada. Natrium dan kalsium tiada dalam kaca silika terlakur, dan boron serta plumbum hanya dalam kaca borosilikat dan kaca plumbum.']),

  q('b8_42', '8.2', 'advance', ['8.2 Types of glass', '8.2 Jenis kaca'],
    ['**Table 1** shows the properties of glass M. What is glass M?', '**Jadual 1** menunjukkan sifat kaca M. Apakah kaca M?'],
    [['Fused silica glass', 'Kaca silika terlakur'], ['Soda-lime glass', 'Kaca soda kapur'], ['Lead glass', 'Kaca plumbum'], ['Borosilicate glass', 'Kaca borosilikat']],
    [['It melts at about 1800 °C.', 'Ia melebur pada kira-kira 1800 °C.'], ['It is made of one substance only.', 'Ia terdiri daripada satu bahan sahaja.']],
    ['A melting point of about **1800 °C**, no other chemicals and very little expansion describe **fused silica glass** (telescope lenses). Soda-lime melts near 1000 °C, and lead and borosilicate glass contain extra compounds.', 'Takat lebur kira-kira **1800 °C**, tiada bahan kimia lain dan sangat sedikit pengembangan menghuraikan **kaca silika terlakur** (kanta teleskop). Soda kapur melebur sekitar 1000 °C, dan kaca plumbum serta borosilikat mengandungi sebatian tambahan.'],
    { figure: tbl([['Property', 'Sifat'], ['Glass M', 'Kaca M']], [
      [['Raw material', 'Bahan mentah'], ['SiO₂ only', 'SiO₂ sahaja']],
      [['Melting point', 'Takat lebur'], ['About 1800 °C', 'Kira-kira 1800 °C']],
      [['Change in size with temperature', 'Perubahan saiz dengan suhu'], ['Very small', 'Sangat kecil']],
    ]) }),

  q('b8_43', '8.2', 'refresh', ['8.2 Properties of glass', '8.2 Sifat kaca'],
    ['Why are reagent bottles in the laboratory made of glass?', 'Mengapakah botol reagen di dalam makmal diperbuat daripada kaca?'],
    [['Glass is chemically inert, so it does not react with the chemicals', 'Kaca lengai secara kimia, jadi ia tidak bertindak balas dengan bahan kimia'], ['Glass conducts heat well', 'Kaca mengkonduksikan haba dengan baik'], ['Glass bends without breaking', 'Kaca membengkok tanpa pecah'], ['Glass absorbs the chemicals slowly', 'Kaca menyerap bahan kimia dengan perlahan']],
    [['The bottle must not change the chemical inside.', 'Botol tidak boleh mengubah bahan kimia di dalamnya.'], ['"Inert" means unreactive.', '"Lengai" bermaksud tidak reaktif.']],
    ['Glass is **chemically inert** and **waterproof**, so it holds chemicals without reacting with or absorbing them, and it is transparent so you can see the contents. Glass is a heat insulator and is brittle.', 'Kaca **lengai secara kimia** dan **kalis air**, jadi ia menyimpan bahan kimia tanpa bertindak balas atau menyerapnya, dan lut sinar supaya kandungan boleh dilihat. Kaca ialah penebat haba dan rapuh.']),

  q('b8_44', '8.2', 'advance', ['8.2 Soda-lime glass', '8.2 Kaca soda kapur'],
    ['Most bottles, jars and windows are made of **soda-lime glass**. Why?', 'Kebanyakan botol, balang dan tingkap diperbuat daripada **kaca soda kapur**. Mengapa?'],
    [['It has a low melting point, so it is cheap and easy to shape', 'Ia mempunyai takat lebur rendah, jadi murah dan mudah dibentuk'], ['It withstands sudden heating', 'Ia tahan pemanasan mendadak'], ['It has the highest refractive index', 'Ia mempunyai indeks pembiasan paling tinggi'], ['It contains no silica', 'Ia tidak mengandungi silika']],
    [['Making a lot of glass cheaply needs less heat.', 'Menghasilkan banyak kaca dengan murah memerlukan kurang haba.'], ['Soda lowers the melting point to about 1000 °C.', 'Soda menurunkan takat lebur kepada kira-kira 1000 °C.']],
    ['Soda-lime glass melts at only about **1000 °C**, so it is **cheap and easy to mould** into bottles, jars and windows. It cracks with sudden heating, lead glass has the highest refractive index, and every glass contains silica.', 'Kaca soda kapur melebur pada kira-kira **1000 °C** sahaja, jadi ia **murah dan mudah dibentuk** menjadi botol, balang dan tingkap. Ia retak dengan pemanasan mendadak, kaca plumbum mempunyai indeks pembiasan tertinggi, dan setiap kaca mengandungi silika.']),
])

import { q, tbl, PURE, ALLOY } from './bab8q.js'

/* Bab 8 · Objective Set 1 (whole chapter, SPM style): b8_1 – b8_14. Never reused in subtopic practice. */

export const BAB8_SET1 = Object.fromEntries([
  /* ---------- 8.1 Alloys ---------- */
  q('b8_1', '8.1', 'advance', ['8.1 Why alloys are harder', '8.1 Mengapa aloi lebih keras'],
    ['**Diagram 1** shows the arrangement of atoms in pure copper and in bronze when a force is applied. Why is **bronze harder** than pure copper?', '**Rajah 1** menunjukkan susunan atom dalam kuprum tulen dan dalam gangsa apabila daya dikenakan. Mengapakah **gangsa lebih keras** daripada kuprum tulen?'],
    [
      ['The tin atoms are a different size and disrupt the orderly layers, so the layers cannot slide easily', 'Atom stanum bersaiz berlainan dan mengganggu susunan teratur lapisan, jadi lapisan sukar menggelongsor'],
      ['The tin atoms fill all the empty spaces, so the layers slide more easily', 'Atom stanum mengisi semua ruang kosong, jadi lapisan lebih mudah menggelongsor'],
      ['Bronze has stronger covalent bonds between its atoms', 'Gangsa mempunyai ikatan kovalen yang lebih kuat antara atomnya'],
      ['The copper atoms in bronze are bigger than those in pure copper', 'Atom kuprum dalam gangsa lebih besar daripada dalam kuprum tulen'],
    ],
    [['In pure copper all the atoms are the same size.', 'Dalam kuprum tulen semua atom bersaiz sama.'], ['What happens to the neat layers when a bigger atom is added?', 'Apakah yang berlaku kepada lapisan teratur apabila atom yang lebih besar ditambah?']],
    ['Foreign **tin atoms of a different size** disrupt the orderly arrangement, so the layers of copper atoms **cannot slide** over each other easily. Metals have metallic bonding, not covalent bonds, and the copper atoms themselves do not change size.', '**Atom stanum asing yang bersaiz berlainan** mengganggu susunan teratur, jadi lapisan atom kuprum **sukar menggelongsor** antara satu sama lain. Logam mempunyai ikatan logam, bukan ikatan kovalen, dan saiz atom kuprum tidak berubah.'],
    { figure: { kind: 'alloy', items: [PURE(['Pure copper', 'Kuprum tulen'], { force: true, slid: true }), ALLOY(['Bronze', 'Gangsa'], { force: true })] } }),

  q('b8_2', '8.1', 'refresh', ['8.1 Composition of alloys', '8.1 Komposisi aloi'],
    ['**Table 1** shows the composition of four alloys, P, Q, R and S. Which alloy is used to make **aeroplane bodies**?', '**Jadual 1** menunjukkan komposisi empat aloi, P, Q, R dan S. Aloi manakah digunakan untuk membuat **badan kapal terbang**?'],
    ['P', 'Q', 'R', 'S'],
    [['An aeroplane body must be strong but light.', 'Badan kapal terbang mesti kuat tetapi ringan.'], ['Which alloy is mostly aluminium?', 'Aloi manakah kebanyakannya aluminium?']],
    ['**P** is **duralumin** (93% aluminium with copper, magnesium and manganese): stronger than aluminium but still low in density. Q is bronze, R is brass and S is stainless steel.', '**P** ialah **duralumin** (93% aluminium dengan kuprum, magnesium dan mangan): lebih kuat daripada aluminium tetapi masih berketumpatan rendah. Q ialah gangsa, R ialah loyang dan S ialah keluli nirkarat.'],
    { figure: tbl([['Alloy', 'Aloi'], ['Composition', 'Komposisi']], [
      ['P', ['93% Al, 3% Cu, 3% Mg, 1% Mn', '93% Al, 3% Cu, 3% Mg, 1% Mn']],
      ['Q', ['90% Cu, 10% Sn', '90% Cu, 10% Sn']],
      ['R', ['70% Cu, 30% Zn', '70% Cu, 30% Zn']],
      ['S', ['73% Fe, 18% Cr, 8% Ni, 1% C', '73% Fe, 18% Cr, 8% Ni, 1% C']],
    ]) }),

  q('b8_3', '8.1', 'advance', ['8.1 Hardness experiment', '8.1 Eksperimen kekerasan'],
    ['**Table 1** shows the diameter of the dents made when a 1 kg weight is dropped onto a steel ball bearing on two blocks. What can be concluded?', '**Jadual 1** menunjukkan diameter lekuk yang terbentuk apabila pemberat 1 kg dijatuhkan ke atas bebola keluli pada dua blok. Apakah kesimpulan yang boleh dibuat?'],
    [
      ['Bronze is harder than copper', 'Gangsa lebih keras daripada kuprum'],
      ['Copper is harder than bronze', 'Kuprum lebih keras daripada gangsa'],
      ['Bronze and copper are equally hard', 'Gangsa dan kuprum sama keras'],
      ['Bronze is more ductile than copper', 'Gangsa lebih mulur daripada kuprum'],
    ],
    [['A harder block resists the ball bearing better.', 'Blok yang lebih keras lebih menentang bebola keluli.'], ['Smaller dent means harder material.', 'Lekuk lebih kecil bermaksud bahan lebih keras.']],
    ['Bronze gives the **smaller dent** (average 1.8 cm against 2.6 cm), so **bronze is harder** than pure copper. An alloy is less ductile, not more, because its layers slide less easily.', 'Gangsa menghasilkan **lekuk yang lebih kecil** (purata 1.8 cm berbanding 2.6 cm), jadi **gangsa lebih keras** daripada kuprum tulen. Aloi kurang mulur, bukan lebih, kerana lapisannya sukar menggelongsor.'],
    { figure: tbl([['Block', 'Blok'], ['Dent 1 (cm)', 'Lekuk 1 (cm)'], ['Dent 2 (cm)', 'Lekuk 2 (cm)'], ['Dent 3 (cm)', 'Lekuk 3 (cm)'], ['Average (cm)', 'Purata (cm)']], [
      [['Bronze', 'Gangsa'], '1.8', '1.9', '1.7', '1.8'],
      [['Copper', 'Kuprum'], '2.6', '2.5', '2.7', '2.6'],
    ]) }),

  q('b8_4', '8.1', 'refresh', ['8.1 Hardness experiment', '8.1 Eksperimen kekerasan'],
    ['**Diagram 1** shows the apparatus used to compare the hardness of bronze and copper. Why is the weight always dropped from **the same height**?', '**Rajah 1** menunjukkan radas yang digunakan untuk membandingkan kekerasan gangsa dan kuprum. Mengapakah pemberat sentiasa dijatuhkan dari **ketinggian yang sama**?'],
    [
      ['So that the force hitting the ball bearing is the same each time', 'Supaya daya yang mengenai bebola keluli sama setiap kali'],
      ['So that the dent is always the same size', 'Supaya lekuk sentiasa sama saiz'],
      ['So that the ball bearing does not roll away', 'Supaya bebola keluli tidak bergolek'],
      ['So that the block does not rust', 'Supaya blok tidak berkarat'],
    ],
    [['Height is a fixed variable here.', 'Ketinggian ialah pemboleh ubah dimalarkan di sini.'], ['A fair test only changes the type of block.', 'Ujian adil hanya mengubah jenis blok.']],
    ['Dropping from the same height (50.0 cm) gives the **same force** each time, so any difference in dent size is caused only by the **type of block**. The dent size is what is measured, so it cannot be fixed.', 'Menjatuhkan dari ketinggian yang sama (50.0 cm) memberi **daya yang sama** setiap kali, jadi sebarang perbezaan saiz lekuk hanya disebabkan oleh **jenis blok**. Saiz lekuk ialah yang diukur, jadi ia tidak boleh dimalarkan.'],
    { figure: { kind: 'dent', block: ['Bronze block', 'Blok gangsa'] } }),

  /* ---------- 8.2 Glass ---------- */
  q('b8_5', '8.2', 'advance', ['8.2 Types of glass', '8.2 Jenis kaca'],
    ['**Table 1** shows the raw materials used to make four types of glass. Glass **Y** is used to make beakers and conical flasks. What is glass Y?', '**Jadual 1** menunjukkan bahan mentah untuk membuat empat jenis kaca. Kaca **Y** digunakan untuk membuat bikar dan kelalang kon. Apakah kaca Y?'],
    [['Borosilicate glass', 'Kaca borosilikat'], ['Soda-lime glass', 'Kaca soda kapur'], ['Lead glass', 'Kaca plumbum'], ['Fused silica glass', 'Kaca silika terlakur']],
    [['Look for the glass that contains boron oxide.', 'Cari kaca yang mengandungi boron oksida.'], ['Lab glassware must not crack when heated.', 'Radas kaca makmal tidak boleh retak apabila dipanaskan.']],
    ['Y contains **boron oxide (B₂O₃)** and aluminium oxide, so it is **borosilicate glass**, which resists heat and is used for laboratory glassware. W is fused silica, X is soda-lime and Z is lead glass.', 'Y mengandungi **boron oksida (B₂O₃)** dan aluminium oksida, jadi ia **kaca borosilikat**, yang tahan haba dan digunakan untuk radas kaca makmal. W ialah silika terlakur, X ialah soda kapur dan Z ialah kaca plumbum.'],
    { figure: tbl([['Glass', 'Kaca'], ['Raw materials', 'Bahan mentah']], [
      ['W', 'SiO₂'],
      ['X', 'SiO₂, Na₂CO₃, CaCO₃'],
      ['Y', 'SiO₂, Na₂CO₃, CaCO₃, B₂O₃, Al₂O₃'],
      ['Z', 'SiO₂, Na₂CO₃, PbO'],
    ]) }),

  q('b8_6', '8.2', 'refresh', ['8.2 Fused silica glass', '8.2 Kaca silika terlakur'],
    ['Why is **fused silica glass** used to make **telescope lenses**?', 'Mengapakah **kaca silika terlakur** digunakan untuk membuat **kanta teleskop**?'],
    [
      ['It hardly expands or contracts when the temperature changes a lot', 'Ia hampir tidak mengembang atau mengecut apabila suhu berubah dengan banyak'],
      ['It has a low melting point and is easy to shape', 'Ia mempunyai takat lebur rendah dan mudah dibentuk'],
      ['It contains lead, which makes it dense', 'Ia mengandungi plumbum yang menjadikannya tumpat'],
      ['It darkens in bright sunlight', 'Ia menjadi gelap di bawah cahaya matahari terik'],
    ],
    [['A telescope lens must keep its exact shape day and night.', 'Kanta teleskop mesti mengekalkan bentuk tepat siang dan malam.'], ['Pure SiO₂ needs about 1800 °C to melt.', 'SiO₂ tulen memerlukan kira-kira 1800 °C untuk melebur.']],
    ['Fused silica is pure SiO₂ with a very high melting point, and it **does not expand or contract much** with large temperature changes, so the lens keeps its shape. A low melting point describes soda-lime glass, lead is in lead glass, and darkening is photochromic glass.', 'Silika terlakur ialah SiO₂ tulen dengan takat lebur sangat tinggi, dan ia **tidak banyak mengembang atau mengecut** dengan perubahan suhu yang besar, jadi kanta mengekalkan bentuknya. Takat lebur rendah ialah kaca soda kapur, plumbum dalam kaca plumbum, dan menjadi gelap ialah kaca fotokromik.']),

  q('b8_7', '8.2', 'advance', ['8.2 Lead glass', '8.2 Kaca plumbum'],
    ['**Table 1** shows the properties of four types of glass, P, Q, R and S. Which glass is most suitable for making a **prism**?', '**Jadual 1** menunjukkan sifat empat jenis kaca, P, Q, R dan S. Kaca manakah paling sesuai untuk membuat **prisma**?'],
    ['R', 'P', 'Q', 'S'],
    [['A prism bends light strongly.', 'Prisma membiaskan cahaya dengan kuat.'], ['Look for the highest refractive index.', 'Cari indeks pembiasan yang paling tinggi.']],
    ['**R** is dense with a **high refractive index**, so it is **lead glass**, used for prisms. P (very high melting point) is fused silica, Q (low melting point, cracks easily) is soda-lime and S (resists sudden heating) is borosilicate.', '**R** tumpat dengan **indeks pembiasan yang tinggi**, jadi ia **kaca plumbum**, digunakan untuk prisma. P (takat lebur sangat tinggi) ialah silika terlakur, Q (takat lebur rendah, mudah retak) ialah soda kapur dan S (tahan pemanasan mendadak) ialah borosilikat.'],
    { figure: tbl([['Glass', 'Kaca'], ['Properties', 'Sifat']], [
      ['P', ['Melts at about 1800 °C; hardly expands', 'Melebur pada kira-kira 1800 °C; hampir tidak mengembang']],
      ['Q', ['Melts at about 1000 °C; cracks with sudden temperature change', 'Melebur pada kira-kira 1000 °C; retak dengan perubahan suhu mendadak']],
      ['R', ['Dense and heavy; high refractive index', 'Tumpat dan berat; indeks pembiasan tinggi']],
      ['S', ['Low coefficient of expansion; does not crack when heated', 'Pekali pengembangan rendah; tidak retak apabila dipanaskan']],
    ]) }),

  /* ---------- 8.3 Ceramics ---------- */
  q('b8_8', '8.3', 'refresh', ['8.3 Meaning of ceramic', '8.3 Maksud seramik'],
    ['What is a **ceramic**?', 'Apakah **seramik**?'],
    [
      ['A solid made of inorganic, non-metallic substances, shaped and hardened by heating at a high temperature', 'Pepejal daripada bahan bukan organik dan bukan logam, yang dibentuk dan dikeraskan melalui pemanasan pada suhu tinggi'],
      ['A mixture of two or more elements in which the main element is a metal', 'Campuran dua atau lebih unsur yang mana unsur utama ialah logam'],
      ['A long-chain molecule made of many repeating units', 'Molekul berantai panjang yang terbina daripada banyak unit berulang'],
      ['A material made only of silicon dioxide', 'Bahan yang terdiri daripada silikon dioksida sahaja'],
    ],
    [['Bricks and pottery are made by firing clay.', 'Batu-bata dan tembikar dihasilkan dengan membakar tanah liat.'], ['The other options describe an alloy, a polymer and fused silica glass.', 'Pilihan lain menghuraikan aloi, polimer dan kaca silika terlakur.']],
    ['A ceramic is an **inorganic, non-metallic solid** formed and **hardened by heating at high temperature**. A metal-based mixture is an alloy, a long-chain molecule is a polymer and pure SiO₂ is fused silica glass.', 'Seramik ialah **pepejal bukan organik dan bukan logam** yang dibentuk dan **dikeraskan melalui pemanasan pada suhu tinggi**. Campuran berasaskan logam ialah aloi, molekul berantai panjang ialah polimer dan SiO₂ tulen ialah kaca silika terlakur.']),

  q('b8_9', '8.3', 'advance', ['8.3 Advanced ceramics', '8.3 Seramik termaju'],
    ['**Table 1** shows some properties of **silicon carbide**. Which use of silicon carbide depends on its ability to **withstand thermal shock and high heat**?', '**Jadual 1** menunjukkan beberapa sifat **silikon karbida**. Kegunaan silikon karbida yang manakah bergantung pada kebolehannya **menahan kejutan terma dan haba yang tinggi**?'],
    [['Brake discs', 'Cakera brek'], ['Drinking glasses', 'Gelas minuman'], ['Electrical wiring', 'Pendawaian elektrik'], ['Food wrapping', 'Pembalut makanan']],
    [['Braking turns movement into a lot of heat very quickly.', 'Membrek menukar gerakan kepada haba yang banyak dengan sangat cepat.'], ['Silicon carbide is not transparent and does not conduct.', 'Silikon karbida tidak lut sinar dan tidak mengkonduksi.']],
    ['**Brake discs** get very hot very quickly, so they need silicon carbide\'s resistance to **thermal shock and high heat**. It is not transparent (no drinking glasses), is an electrical insulator (no wiring) and is hard and brittle (no food wrapping).', '**Cakera brek** menjadi sangat panas dengan sangat cepat, jadi ia memerlukan ketahanan silikon karbida terhadap **kejutan terma dan haba tinggi**. Ia tidak lut sinar (bukan gelas minuman), ialah penebat elektrik (bukan pendawaian) dan keras serta rapuh (bukan pembalut makanan).'],
    { figure: tbl([['Property', 'Sifat'], ['Silicon carbide', 'Silikon karbida']], [
      [['Hardness', 'Kekerasan'], ['Very hard, like diamond', 'Sangat keras, seperti berlian']],
      [['Melting point', 'Takat lebur'], ['About 2700 °C', 'Kira-kira 2700 °C']],
      [['Heat', 'Haba'], ['Resists thermal shock and high heat', 'Tahan kejutan terma dan haba tinggi']],
      [['Electricity', 'Elektrik'], ['Insulator', 'Penebat']],
    ]) }),

  q('b8_10', '8.3', 'advance', ['8.3 Why ceramics are brittle', '8.3 Mengapa seramik rapuh'],
    ['A ceramic plate breaks into pieces when dropped. Why are ceramics **brittle**?', 'Sebiji pinggan seramik pecah apabila terjatuh. Mengapakah seramik **rapuh**?'],
    [
      ['Its atoms are held by strong bonds in an irregular arrangement and cannot slide, so the force breaks the bonds', 'Atomnya diikat oleh ikatan kuat dalam susunan tidak teratur dan tidak dapat menggelongsor, jadi daya memutuskan ikatan'],
      ['Its atoms are arranged in neat layers that slide easily', 'Atomnya tersusun dalam lapisan teratur yang mudah menggelongsor'],
      ['It has free electrons that move when a force is applied', 'Ia mempunyai elektron bebas yang bergerak apabila daya dikenakan'],
      ['Its particles are held by weak intermolecular forces', 'Zarahnya diikat oleh daya antara molekul yang lemah'],
    ],
    [['Metals bend because their layers slide. Ceramics cannot do this.', 'Logam membengkok kerana lapisannya menggelongsor. Seramik tidak dapat berbuat demikian.'], ['Where does the energy of the force go?', 'Ke manakah tenaga daripada daya itu pergi?']],
    ['Ceramic atoms are held by **strong covalent and ionic bonds** in an **irregular** arrangement, so they **cannot slide**; the energy of the force **breaks the bonds** instead, and the plate shatters. Sliding layers and free electrons describe metals; weak forces would give a low melting point.', 'Atom seramik diikat oleh **ikatan kovalen dan ion yang kuat** dalam susunan **tidak teratur**, jadi ia **tidak dapat menggelongsor**; tenaga daripada daya **memutuskan ikatan**, dan pinggan pecah. Lapisan menggelongsor dan elektron bebas menghuraikan logam; daya lemah akan memberi takat lebur rendah.']),

  /* ---------- 8.4 Composite materials ---------- */
  q('b8_11', '8.4', 'advance', ['8.4 Reinforced concrete', '8.4 Konkrit diperkukuhkan'],
    ['**Diagram 1** shows a section of reinforced concrete. Why are **steel bars** embedded in the concrete?', '**Rajah 1** menunjukkan keratan konkrit diperkukuhkan. Mengapakah **tetulang keluli** dibenamkan di dalam konkrit?'],
    [
      ['To increase the tensile strength, because concrete breaks easily when stretched', 'Untuk meningkatkan kekuatan regangan, kerana konkrit mudah pecah apabila diregang'],
      ['To increase the compressive strength, because concrete is weak when squashed', 'Untuk meningkatkan kekuatan mampatan, kerana konkrit lemah apabila dimampat'],
      ['To stop the concrete from conducting electricity', 'Untuk menghalang konkrit daripada mengkonduksikan elektrik'],
      ['To make the concrete lighter', 'Untuk menjadikan konkrit lebih ringan'],
    ],
    [['Concrete can carry a heavy load pressing down on it.', 'Konkrit boleh menampung beban berat yang menekan ke bawah.'], ['What happens when concrete is pulled or bent?', 'Apakah yang berlaku apabila konkrit ditarik atau dibengkokkan?']],
    ['Concrete has **high compressive strength** but **low tensile strength**. Steel bars have **high tensile strength**, so the composite resists both squashing and stretching. Steel adds weight, and conduction is not the purpose.', 'Konkrit mempunyai **kekuatan mampatan tinggi** tetapi **kekuatan regangan rendah**. Tetulang keluli mempunyai **kekuatan regangan tinggi**, jadi komposit itu tahan dimampat dan diregang. Keluli menambah berat, dan konduksi bukan tujuannya.'],
    { figure: { kind: 'composite', type: 'concrete' } }),

  q('b8_12', '8.4', 'refresh', ['8.4 Optical fibre', '8.4 Gentian optik'],
    ['**Diagram 1** shows the structure of an optical fibre. Which part is made of **silica glass fibre** and carries the light signal?', '**Rajah 1** menunjukkan struktur gentian optik. Bahagian manakah diperbuat daripada **gentian kaca silika** dan membawa isyarat cahaya?'],
    ['P', 'Q', 'R', ['Q and R', 'Q dan R']],
    [['The light travels along the centre of the fibre.', 'Cahaya bergerak di sepanjang bahagian tengah gentian.'], ['The core is the strengthening substance.', 'Teras ialah bahan pengukuhan.']],
    ['**P** is the **core** of silica glass fibre (the strengthening substance) that carries the light by total internal reflection. Q is the cladding of glass or plastic and R is the plastic protective jacket; both are matrix substances.', '**P** ialah **teras** gentian kaca silika (bahan pengukuhan) yang membawa cahaya melalui pantulan dalam penuh. Q ialah lapisan salutan kaca atau plastik dan R ialah jaket pelindung plastik; kedua-duanya bahan matriks.'],
    { figure: { kind: 'composite', type: 'optical', tags: ['P', 'Q', 'R'] } }),

  q('b8_13', '8.4', 'refresh', ['8.4 Photochromic glass', '8.4 Kaca fotokromik'],
    ['Photochromic glass in a car window **darkens** in bright sunlight. Which substance in the glass causes this?', 'Kaca fotokromik pada tingkap kereta **menjadi gelap** di bawah cahaya matahari terik. Bahan manakah dalam kaca menyebabkan hal ini?'],
    [['Silver chloride, AgCl', 'Argentum klorida, AgCl'], ['Copper(I) chloride, CuCl', 'Kuprum(I) klorida, CuCl'], ['Lead(II) oxide, PbO', 'Plumbum(II) oksida, PbO'], ['Boron oxide, B₂O₃', 'Boron oksida, B₂O₃']],
    [['Light causes silver atoms to form, which block light.', 'Cahaya menyebabkan atom argentum terbentuk, yang menghalang cahaya.'], ['CuCl only helps the glass turn clear again.', 'CuCl hanya membantu kaca menjadi jernih semula.']],
    ['In bright light, **silver chloride** forms **silver atoms** that block light, so the glass darkens. **CuCl** catalyses the reverse process in dim light. PbO is in lead glass and B₂O₃ in borosilicate glass.', 'Di bawah cahaya terang, **argentum klorida** membentuk **atom argentum** yang menghalang cahaya, jadi kaca menjadi gelap. **CuCl** memangkinkan proses berbalik dalam cahaya malap. PbO dalam kaca plumbum dan B₂O₃ dalam kaca borosilikat.']),

  q('b8_14', '8.4', 'advance', ['8.4 Matrix and strengthening substance', '8.4 Bahan matriks dan bahan pengukuhan'],
    ['**Table 1** shows four composite materials with their matrix and strengthening substances. Which row is **correct**?', '**Jadual 1** menunjukkan empat bahan komposit dengan bahan matriks dan bahan pengukuhannya. Baris manakah **betul**?'],
    ['W', 'X', 'Y', 'Z'],
    [['The matrix surrounds and binds; the strengthening substance gives the extra strength.', 'Matriks mengelilingi dan mengikat; bahan pengukuhan memberi kekuatan tambahan.'], ['In fibreglass, glass fibres are embedded in molten plastic.', 'Dalam kaca gentian, gentian kaca dibenamkan di dalam leburan plastik.']],
    ['Only **W** is right: in wood, **lignin** (matrix) binds **cellulose fibres** (strengthening). In fibreglass the matrix is **plastic** and the strengthening is glass fibre; in reinforced concrete the matrix is **concrete** and the strengthening is steel; in photochromic glass the matrix is **glass** and AgCl/CuCl strengthen it.', 'Hanya **W** betul: dalam kayu, **lignin** (matriks) mengikat **gentian selulosa** (pengukuhan). Dalam kaca gentian, matriks ialah **plastik** dan pengukuhan ialah gentian kaca; dalam konkrit diperkukuhkan, matriks ialah **konkrit** dan pengukuhan ialah keluli; dalam kaca fotokromik, matriks ialah **kaca** dan AgCl/CuCl sebagai pengukuhan.'],
    { figure: tbl([['', ''], ['Composite', 'Komposit'], ['Matrix', 'Matriks'], ['Strengthening', 'Pengukuhan']], [
      ['W', ['Wood', 'Kayu'], ['Lignin', 'Lignin'], ['Cellulose fibre', 'Gentian selulosa']],
      ['X', ['Fibreglass', 'Kaca gentian'], ['Glass fibre', 'Gentian kaca'], ['Plastic', 'Plastik']],
      ['Y', ['Reinforced concrete', 'Konkrit diperkukuhkan'], ['Steel bars', 'Tetulang keluli'], ['Concrete', 'Konkrit']],
      ['Z', ['Photochromic glass', 'Kaca fotokromik'], ['Silver chloride', 'Argentum klorida'], ['Glass', 'Kaca']],
    ]) }),
])

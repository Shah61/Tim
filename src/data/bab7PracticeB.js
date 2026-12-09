import { L } from './dsl.js'
import { q } from './bab7q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 7 — SUBTOPIC PRACTICE, PART B
   7.3 Application of Factors in Daily Life (b7_45 – b7_59)
   7.4 Collision Theory (b7_60 – b7_74)
   Never overlaps Objective Set 1 (b7_1 – b7_14).
   ================================================================ */

const HABER = {
  kind: 'rategraph',
  x: { label: L('Pressure (atm)', 'Tekanan (atm)'), max: 440, ticks: [100, 200, 300, 400] },
  y: { label: L('% yield of NH₃', '% hasilan NH₃'), max: 75, ticks: [10, 20, 30, 40, 50, 60, 70] },
  curves: [
    { pts: [[0, 0], [50, 22], [100, 34], [200, 50], [300, 60], [400, 66]], label: '350 °C', at: [400, 72] },
    { pts: [[0, 0], [50, 9], [100, 16], [200, 28], [300, 37], [400, 44]], label: '450 °C', at: [400, 50] },
    { pts: [[0, 0], [50, 4], [100, 7], [200, 13], [300, 19], [400, 24]], label: '550 °C', at: [400, 30] },
  ],
}
const RCT = L('Reactants', 'Bahan tindak balas')
const PRD = L('Products', 'Hasil tindak balas')

export const BAB7_PRACTICE_B = Object.fromEntries([
  /* =================== 7.3 Application in Daily Life =================== */
  q('b7_45', '7.3', 'refresh', ['7.3 Size: Medicine', '7.3 Saiz: Ubat'],
    ['Doctors advise patients with gastric pain to **chew** antacid tablets instead of swallowing them whole. **Table 1** shows why. What is the reason?', 'Doktor menasihati pesakit gastrik supaya **mengunyah** tablet antasid dan bukannya menelannya terus. **Jadual 1** menunjukkan sebabnya. Apakah sebabnya?'],
    [
      ['Smaller pieces have a larger total surface area, so they neutralise stomach acid faster', 'Cebisan kecil mempunyai jumlah luas permukaan yang lebih besar, jadi ia meneutralkan asid perut dengan lebih cepat'],
      ['Chewing raises the concentration of the stomach acid', 'Mengunyah meningkatkan kepekatan asid perut'],
      ['Saliva is a catalyst that makes more salt', 'Air liur ialah mangkin yang menghasilkan lebih banyak garam'],
      ['Chewing increases the mass of the tablet', 'Mengunyah menambah jisim tablet'],
    ],
    [
      ['Same tablet, same mass: only the size of the pieces changes.', 'Tablet yang sama, jisim yang sama: hanya saiz cebisan yang berubah.'],
      ['Which factor does breaking a solid change?', 'Faktor manakah yang diubah apabila pepejal dipecahkan?'],
    ],
    ['Breaking the tablet into small pieces **increases the total exposed surface area**, so it reacts with the acid in the stomach faster (46 s instead of 120 s).', 'Memecahkan tablet kepada cebisan kecil **menambah jumlah luas permukaan terdedah**, jadi ia bertindak balas dengan asid di dalam perut dengan lebih cepat (46 s dan bukannya 120 s).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Antacid tablet', 'Tablet antasid'), L('Time to react completely with HCl (s)', 'Masa untuk bertindak balas lengkap dengan HCl (s)')],
        rows: [[L('Whole', 'Sebiji'), '120'], [L('Crushed', 'Dihancurkan'), '46']],
      },
    }),

  q('b7_46', '7.3', 'refresh', ['7.3 Size: Cooking', '7.3 Saiz: Memasak'],
    ['Potatoes are cut into thin strips before frying. Why do they cook faster?', 'Kentang dipotong menjadi jalur nipis sebelum digoreng. Mengapakah ia lebih cepat masak?'],
    [
      ['More surface area is exposed to the hot oil', 'Lebih banyak luas permukaan terdedah kepada minyak panas'],
      ['The oil becomes more concentrated', 'Minyak menjadi lebih pekat'],
      ['Cutting lowers the boiling point of the oil', 'Memotong merendahkan takat didih minyak'],
      ['The knife acts as a catalyst', 'Pisau bertindak sebagai mangkin'],
    ],
    [
      ['Thin strips = smaller pieces.', 'Jalur nipis = cebisan lebih kecil.'],
      ['Heat and reaction act on the exposed surface.', 'Haba dan tindak balas bertindak pada permukaan yang terdedah.'],
    ],
    ['Thin strips have a **larger total surface area exposed** to the hot oil than a whole potato, so they cook faster.', 'Jalur nipis mempunyai **jumlah luas permukaan terdedah yang lebih besar** kepada minyak panas berbanding kentang yang tidak dipotong, jadi ia lebih cepat masak.']),

  q('b7_47', '7.3', 'refresh', ['7.3 Concentration: Acid Rain', '7.3 Kepekatan: Hujan Asid'],
    ['Iron structures near industrial areas corrode faster than those in the countryside. Which factor explains this?', 'Struktur besi berhampiran kawasan perindustrian terkakis lebih cepat daripada yang di kawasan luar bandar. Faktor manakah yang menerangkan perkara ini?'],
    [
      ['A higher concentration of sulphur dioxide makes the rain more acidic', 'Kepekatan sulfur dioksida yang lebih tinggi menjadikan hujan lebih berasid'],
      ['The iron in industrial areas has a smaller surface area', 'Besi di kawasan perindustrian mempunyai luas permukaan yang lebih kecil'],
      ['Factories add a catalyst to the rain', 'Kilang menambah mangkin ke dalam hujan'],
      ['The air in the countryside is hotter', 'Udara di kawasan luar bandar lebih panas'],
    ],
    [
      ['Factories release acidic gases.', 'Kilang membebaskan gas berasid.'],
      ['More pollutant gas dissolved means more acid per unit volume of rain.', 'Lebih banyak gas pencemar terlarut bermaksud lebih banyak asid per unit isi padu hujan.'],
    ],
    ['The air near factories has a **high concentration of SO₂**. The acid rain is more concentrated, so iron corrodes faster.', 'Udara berhampiran kilang mengandungi **kepekatan SO₂ yang tinggi**. Hujan asid lebih pekat, jadi besi terkakis lebih cepat.']),

  q('b7_48', '7.3', 'advance', ['7.3 Concentration: Car Engines', '7.3 Kepekatan: Enjin Kereta'],
    ['Petrol vapour and air are **compressed** in the combustion chamber of a car engine before they are ignited. Why?', 'Wap petrol dan udara **dimampatkan** di dalam kebuk pembakaran enjin kereta sebelum dinyalakan. Mengapa?'],
    [
      ['Compression increases the concentration of petrol vapour, so it burns very fast', 'Mampatan meningkatkan kepekatan wap petrol, jadi ia terbakar dengan sangat cepat'],
      ['Compression turns the petrol into a solid with a larger surface area', 'Mampatan menukarkan petrol kepada pepejal dengan luas permukaan yang lebih besar'],
      ['Compression lowers the activation energy of combustion', 'Mampatan merendahkan tenaga pengaktifan pembakaran'],
      ['Compression stops the petrol from reacting with oxygen', 'Mampatan menghalang petrol daripada bertindak balas dengan oksigen'],
    ],
    [
      ['For gases, higher pressure means higher concentration.', 'Bagi gas, tekanan lebih tinggi bermaksud kepekatan lebih tinggi.'],
      ['More gas particles in a small space collide more often.', 'Lebih banyak zarah gas dalam ruang kecil lebih kerap berlanggar.'],
    ],
    ['Compressing the mixture **raises the concentration** of petrol vapour, so it burns so fast that it explodes. That energy moves the car.', 'Memampatkan campuran **meningkatkan kepekatan** wap petrol, jadi ia terbakar sangat cepat sehingga meletup. Tenaga itu menggerakkan kereta.']),

  q('b7_49', '7.3', 'refresh', ['7.3 Temperature: Washing', '7.3 Suhu: Mencuci'],
    ['Clothes are washed faster with detergent in **hot** water than in cold water. Which factor does the hot water change?', 'Pakaian dicuci lebih cepat dengan detergen di dalam air **panas** berbanding air sejuk. Faktor manakah yang diubah oleh air panas?'],
    [['Temperature', 'Suhu'], ['Concentration', 'Kepekatan'], ['Size of reactant', 'Saiz bahan tindak balas'], ['Pressure', 'Tekanan']],
    [
      ['Hot water is at a higher temperature.', 'Air panas mempunyai suhu yang lebih tinggi.'],
      ['Particles move faster when heated.', 'Zarah bergerak lebih cepat apabila dipanaskan.'],
    ],
    ['Hot water raises the **temperature**, so the cleaning reactions go faster. Using detergent with hot water combines two ways of speeding up washing.', 'Air panas meningkatkan **suhu**, jadi tindak balas pembersihan berlaku lebih cepat. Menggunakan detergen dengan air panas menggabungkan dua cara untuk mempercepat cucian.']),

  q('b7_50', '7.3', 'refresh', ['7.3 Temperature: Frying', '7.3 Suhu: Menggoreng'],
    ['Food cooks faster when fried in oil than when boiled in water. Why?', 'Makanan lebih cepat masak apabila digoreng di dalam minyak berbanding direbus di dalam air. Mengapa?'],
    [
      ['Oil can be heated to about 180 °C without boiling, but water boils at 100 °C', 'Minyak boleh dipanaskan hingga kira-kira 180 °C tanpa mendidih, tetapi air mendidih pada 100 °C'],
      ['Oil is a catalyst for cooking', 'Minyak ialah mangkin untuk memasak'],
      ['Oil has a higher concentration than water', 'Minyak mempunyai kepekatan yang lebih tinggi daripada air'],
      ['Water lowers the surface area of the food', 'Air mengurangkan luas permukaan makanan'],
    ],
    [
      ['Compare the highest temperature each liquid can reach.', 'Bandingkan suhu tertinggi yang boleh dicapai oleh setiap cecair.'],
      ['Water cannot get hotter than its boiling point in an open pot.', 'Air tidak boleh menjadi lebih panas daripada takat didihnya dalam periuk terbuka.'],
    ],
    ['Frying oil reaches a **higher temperature** (≈180 °C) than boiling water (100 °C), so the cooking reactions are faster.', 'Minyak menggoreng mencapai **suhu yang lebih tinggi** (≈180 °C) berbanding air mendidih (100 °C), jadi tindak balas memasak lebih cepat.']),

  q('b7_51', '7.3', 'advance', ['7.3 Temperature: Pressure Cooker', '7.3 Suhu: Periuk Tekanan'],
    ['Food cooks faster in a pressure cooker. Which explanation is correct?', 'Makanan lebih cepat masak di dalam periuk tekanan. Penjelasan yang manakah betul?'],
    [
      ['The high pressure raises the boiling point of water, so the water is hotter than 100 °C', 'Tekanan tinggi meningkatkan takat didih air, jadi air lebih panas daripada 100 °C'],
      ['The high pressure crushes the food into a powder', 'Tekanan tinggi menghancurkan makanan menjadi serbuk'],
      ['The steam acts as a catalyst', 'Wap bertindak sebagai mangkin'],
      ['The high pressure lowers the activation energy of cooking', 'Tekanan tinggi merendahkan tenaga pengaktifan memasak'],
    ],
    [
      ['Pressure affects the boiling point of water.', 'Tekanan mempengaruhi takat didih air.'],
      ['Food and water are not gases, so this is about temperature.', 'Makanan dan air bukan gas, jadi ini berkaitan suhu.'],
    ],
    ['Inside the sealed cooker water boils above 100 °C. The **higher temperature** makes the cooking reactions faster.', 'Di dalam periuk yang tertutup rapat, air mendidih melebihi 100 °C. **Suhu yang lebih tinggi** mempercepat tindak balas memasak.']),

  q('b7_52', '7.3', 'refresh', ['7.3 Catalyst: Fermentation', '7.3 Mangkin: Penapaian'],
    ['Ethanol is made by fermenting glucose with **yeast** at about 37 °C. What is the role of the yeast?', 'Etanol dihasilkan melalui penapaian glukosa dengan **yis** pada kira-kira 37 °C. Apakah peranan yis?'],
    [
      ['It contains enzymes that act as a catalyst', 'Ia mengandungi enzim yang bertindak sebagai mangkin'],
      ['It raises the temperature to 37 °C', 'Ia menaikkan suhu kepada 37 °C'],
      ['It is the source of carbon in ethanol', 'Ia ialah sumber karbon dalam etanol'],
      ['It increases the concentration of glucose', 'Ia meningkatkan kepekatan glukosa'],
    ],
    [
      ['Enzymes are biological catalysts.', 'Enzim ialah mangkin biologi.'],
      ['The carbon in ethanol comes from glucose.', 'Karbon dalam etanol datang daripada glukosa.'],
    ],
    ['**Enzymes in yeast** catalyse the change of glucose into ethanol. 37 °C is a suitable temperature for the enzymes to work.', '**Enzim di dalam yis** memangkinkan penukaran glukosa kepada etanol. 37 °C ialah suhu yang sesuai untuk enzim berfungsi.']),

  q('b7_53', '7.3', 'refresh', ['7.3 Catalytic Converter', '7.3 Pengubah Bermangkin'],
    ['In a catalytic converter, which pollutant is changed into **nitrogen gas, N₂**?', 'Dalam pengubah bermangkin, bahan pencemar yang manakah ditukar menjadi **gas nitrogen, N₂**?'],
    [
      ['Nitrogen oxides, NOₓ', 'Nitrogen oksida, NOₓ'],
      ['Carbon monoxide, CO', 'Karbon monoksida, CO'],
      ['Unburnt hydrocarbons, CₓHᵧ', 'Hidrokarbon tak terbakar, CₓHᵧ'],
      ['Platinum, Pt', 'Platinum, Pt'],
    ],
    [
      ['Only one of these contains nitrogen atoms.', 'Hanya satu daripadanya mengandungi atom nitrogen.'],
      ['Platinum is the catalyst, not a pollutant.', 'Platinum ialah mangkin, bukan bahan pencemar.'],
    ],
    ['**NOₓ** is changed into N₂. CO and CₓHᵧ end up as CO₂ and H₂O. Platinum is the catalyst.', '**NOₓ** ditukar menjadi N₂. CO dan CₓHᵧ menjadi CO₂ dan H₂O. Platinum ialah mangkin.']),

  q('b7_54', '7.3', 'refresh', ['7.3 Temperature: Refrigerator', '7.3 Suhu: Peti Sejuk'],
    ['Fill in the blank: "Inside a refrigerator, the …… temperature slows down the growth of bacteria that spoil food."', 'Isikan tempat kosong: "Di dalam peti sejuk, suhu …… melambatkan pembiakan bakteria yang merosakkan makanan."'],
    [['low', 'rendah'], ['high', 'tinggi'], ['constant room', 'bilik yang tetap'], ['boiling', 'didih']],
    [
      ['Lower temperature → lower rate.', 'Suhu lebih rendah → kadar lebih rendah.'],
      ['Uji Kendiri 7.3, question 1(b).', 'Uji Kendiri 7.3, soalan 1(b).'],
    ],
    ['The **low** temperature lowers the rate of the reactions by bacteria, so food lasts longer.', 'Suhu **rendah** merendahkan kadar tindak balas oleh bakteria, jadi makanan tahan lebih lama.']),

  q('b7_55', '7.3', 'refresh', ['7.3 Size: Burning Charcoal', '7.3 Saiz: Pembakaran Arang'],
    ['Charcoal in **small pieces** catches fire and burns faster than one large lump of the same mass. Why?', 'Arang dalam **serpihan kecil** lebih cepat terbakar daripada seketul arang besar yang sama jisim. Mengapa?'],
    [
      ['The small pieces have a larger total surface area exposed to oxygen', 'Serpihan kecil mempunyai jumlah luas permukaan terdedah kepada oksigen yang lebih besar'],
      ['The small pieces contain more carbon', 'Serpihan kecil mengandungi lebih banyak karbon'],
      ['The small pieces have a higher activation energy', 'Serpihan kecil mempunyai tenaga pengaktifan yang lebih tinggi'],
      ['The small pieces lower the concentration of oxygen', 'Serpihan kecil merendahkan kepekatan oksigen'],
    ],
    [
      ['Same mass, so the same amount of carbon.', 'Jisim sama, jadi jumlah karbon sama.'],
      ['More surface means more places for oxygen to collide.', 'Lebih banyak permukaan bermaksud lebih banyak tempat untuk oksigen berlanggar.'],
    ],
    ['Small pieces expose a **larger total surface area** to oxygen, so collisions happen more often and the charcoal burns faster.', 'Serpihan kecil mendedahkan **jumlah luas permukaan yang lebih besar** kepada oksigen, jadi perlanggaran lebih kerap dan arang terbakar lebih cepat.']),

  q('b7_56', '7.3', 'advance', ['7.3 Haber Process: Pressure', '7.3 Proses Haber: Tekanan'],
    ['Based on **Diagram 1**, what is the effect of **increasing the pressure** on the percentage yield of ammonia at a fixed temperature?', 'Berdasarkan **Rajah 1**, apakah kesan **penambahan tekanan** ke atas peratus hasilan ammonia pada suhu tetap?'],
    [
      ['The percentage yield increases', 'Peratus hasilan bertambah'],
      ['The percentage yield decreases', 'Peratus hasilan berkurang'],
      ['The percentage yield does not change', 'Peratus hasilan tidak berubah'],
      ['The percentage yield is zero above 300 atm', 'Peratus hasilan sifar melebihi 300 atm'],
    ],
    [
      ['Follow one curve from left to right.', 'Ikut satu lengkung dari kiri ke kanan.'],
      ['Does the line go up or down?', 'Adakah garis naik atau turun?'],
    ],
    ['Every curve rises as pressure increases, so **higher pressure gives a higher yield** of ammonia.', 'Setiap lengkung naik apabila tekanan bertambah, jadi **tekanan lebih tinggi memberi hasilan ammonia yang lebih tinggi**.'],
    { figure: HABER }),

  q('b7_57', '7.3', 'advance', ['7.3 Haber Process: Temperature', '7.3 Proses Haber: Suhu'],
    ['Using **Diagram 1**, what is the **advantage** and the **disadvantage** of running the Haber process at **550 °C**?', 'Menggunakan **Rajah 1**, apakah **kelebihan** dan **kelemahan** menjalankan proses Haber pada **550 °C**?'],
    [
      ['Advantage: high rate of reaction. Disadvantage: low yield of ammonia.', 'Kelebihan: kadar tindak balas tinggi. Kelemahan: hasilan ammonia rendah.'],
      ['Advantage: high yield of ammonia. Disadvantage: low rate of reaction.', 'Kelebihan: hasilan ammonia tinggi. Kelemahan: kadar tindak balas rendah.'],
      ['Advantage: no catalyst is needed. Disadvantage: no ammonia forms.', 'Kelebihan: tiada mangkin diperlukan. Kelemahan: tiada ammonia terbentuk.'],
      ['Advantage: low pressure can be used. Disadvantage: high yield.', 'Kelebihan: tekanan rendah boleh digunakan. Kelemahan: hasilan tinggi.'],
    ],
    [
      ['Higher temperature → faster reaction.', 'Suhu lebih tinggi → tindak balas lebih cepat.'],
      ['Read the 550 °C curve: it is the lowest.', 'Baca lengkung 550 °C: ia paling rendah.'],
    ],
    ['At 550 °C the **rate is high** but the **yield is low**. Using an **iron catalyst** at a moderate temperature (about 450 °C) gives a good rate with a fair yield.', 'Pada 550 °C **kadar tinggi** tetapi **hasilan rendah**. Menggunakan **mangkin besi** pada suhu sederhana (kira-kira 450 °C) memberi kadar yang baik dengan hasilan yang memadai.'],
    { figure: HABER }),

  q('b7_58', '7.3', 'advance', ['7.3 Haber Process: Catalyst', '7.3 Proses Haber: Mangkin'],
    ['At a moderate temperature the Haber process would be too slow. How does industry overcome this?', 'Pada suhu sederhana, proses Haber akan menjadi terlalu perlahan. Bagaimanakah industri mengatasi masalah ini?'],
    [
      ['By using iron as a catalyst', 'Dengan menggunakan besi sebagai mangkin'],
      ['By cooling the reactants to 0 °C', 'Dengan menyejukkan bahan tindak balas kepada 0 °C'],
      ['By lowering the pressure to 1 atm', 'Dengan merendahkan tekanan kepada 1 atm'],
      ['By adding water to the nitrogen', 'Dengan menambah air ke dalam nitrogen'],
    ],
    [
      ['Which factor raises the rate without raising the temperature?', 'Faktor manakah meningkatkan kadar tanpa menaikkan suhu?'],
      ['N₂ + 3H₂ ⇌ 2NH₃ uses a metal catalyst.', 'N₂ + 3H₂ ⇌ 2NH₃ menggunakan mangkin logam.'],
    ],
    ['An **iron catalyst** lowers the activation energy, so ammonia forms fast enough at about 450 °C. Cooling or lowering the pressure would make things worse.', '**Mangkin besi** merendahkan tenaga pengaktifan, jadi ammonia terbentuk dengan cukup cepat pada kira-kira 450 °C. Menyejukkan atau merendahkan tekanan akan memburukkan keadaan.']),

  q('b7_59', '7.3', 'advance', ['7.3 Car Exhaust', '7.3 Ekzos Kereta'],
    ['Nitrogen and oxygen react very slowly at room temperature and pressure: `N₂ + O₂ → 2NO`. Why does this reaction happen in a car engine?', 'Nitrogen dan oksigen bertindak balas dengan sangat perlahan pada suhu dan tekanan bilik: `N₂ + O₂ → 2NO`. Mengapakah tindak balas ini berlaku di dalam enjin kereta?'],
    [
      ['The very high temperature and pressure in the engine raise the rate', 'Suhu dan tekanan yang sangat tinggi di dalam enjin meningkatkan kadar'],
      ['Petrol is a catalyst for this reaction', 'Petrol ialah mangkin bagi tindak balas ini'],
      ['Nitrogen becomes a solid with a large surface area', 'Nitrogen menjadi pepejal dengan luas permukaan yang besar'],
      ['The engine lowers the concentration of oxygen', 'Enjin merendahkan kepekatan oksigen'],
    ],
    [
      ['Burning petrol makes the engine extremely hot.', 'Pembakaran petrol menjadikan enjin sangat panas.'],
      ['Gases are also compressed in the engine.', 'Gas juga dimampatkan di dalam enjin.'],
    ],
    ['Inside the engine the **temperature and pressure are very high**, so N₂ and O₂ collide effectively far more often and NO forms. That is why exhaust contains NOₓ.', 'Di dalam enjin **suhu dan tekanan sangat tinggi**, jadi N₂ dan O₂ lebih kerap berlanggar secara berkesan dan NO terbentuk. Sebab itu ekzos mengandungi NOₓ.']),

  /* =================== 7.4 Collision Theory =================== */
  q('b7_60', '7.4', 'refresh', ['7.4 Kinetic Theory of Matter', '7.4 Teori Kinetik Jirim'],
    ['Which statement about the particles in matter is **true**?', 'Pernyataan yang manakah **benar** tentang zarah dalam jirim?'],
    [
      ['Collisions between particles are random', 'Perlanggaran antara zarah adalah rawak'],
      ['At a fixed temperature, all particles move at the same speed', 'Pada suhu tetap, semua zarah bergerak dengan halaju yang sama'],
      ['Particles in a solid move freely', 'Zarah di dalam pepejal bergerak bebas'],
      ['The kinetic energy of particles falls when temperature rises', 'Tenaga kinetik zarah berkurang apabila suhu meningkat'],
    ],
    [
      ['Particles transfer energy when they collide, so their energies are not equal.', 'Zarah memindahkan tenaga apabila berlanggar, jadi tenaganya tidak sama.'],
      ['Particles in a solid only vibrate about fixed positions.', 'Zarah di dalam pepejal hanya bergetar pada kedudukan tetap.'],
    ],
    ['Particles move and **collide randomly**. Their kinetic energies differ and keep changing; solid particles only vibrate; kinetic energy rises with temperature (Uji Kendiri 7.4).', 'Zarah bergerak dan **berlanggar secara rawak**. Tenaga kinetiknya berbeza dan sentiasa berubah; zarah pepejal hanya bergetar; tenaga kinetik bertambah dengan suhu (Uji Kendiri 7.4).']),

  q('b7_61', '7.4', 'refresh', ['7.4 Effective Collision', '7.4 Perlanggaran Berkesan'],
    ['What are the **two** conditions for an **effective collision**?', 'Apakah **dua** syarat bagi **perlanggaran berkesan**?'],
    [
      ['Energy equal to or more than the activation energy, and the correct orientation', 'Tenaga yang sama dengan atau melebihi tenaga pengaktifan, dan orientasi yang betul'],
      ['High concentration and a catalyst', 'Kepekatan tinggi dan mangkin'],
      ['Large particles and a low temperature', 'Zarah besar dan suhu rendah'],
      ['Energy less than the activation energy, and any orientation', 'Tenaga kurang daripada tenaga pengaktifan, dan sebarang orientasi'],
    ],
    [
      ['Particles need enough energy to break bonds.', 'Zarah memerlukan tenaga yang cukup untuk memecahkan ikatan.'],
      ['They must also hit each other the right way round.', 'Zarah juga mesti berlanggar pada arah yang betul.'],
    ],
    ['An effective collision needs energy **≥ Eₐ** and the **correct orientation**. Only effective collisions form products.', 'Perlanggaran berkesan memerlukan tenaga **≥ Eₐ** dan **orientasi yang betul**. Hanya perlanggaran berkesan menghasilkan hasil tindak balas.']),

  q('b7_62', '7.4', 'refresh', ['7.4 Ineffective Collision', '7.4 Perlanggaran Tak Berkesan'],
    ['Two reactant particles collide with energy **less than the activation energy**. What happens?', 'Dua zarah bahan tindak balas berlanggar dengan tenaga **kurang daripada tenaga pengaktifan**. Apakah yang berlaku?'],
    [
      ['They bounce off and no reaction happens', 'Zarah terpantul dan tiada tindak balas berlaku'],
      ['They react slowly to form products', 'Zarah bertindak balas dengan perlahan untuk membentuk hasil'],
      ['They gain activation energy from the collision', 'Zarah memperoleh tenaga pengaktifan daripada perlanggaran'],
      ['They form a catalyst', 'Zarah membentuk mangkin'],
    ],
    [
      ['This is an ineffective collision.', 'Ini ialah perlanggaran tak berkesan.'],
      ['Without enough energy, the old bonds cannot break.', 'Tanpa tenaga yang cukup, ikatan lama tidak dapat dipecahkan.'],
    ],
    ['It is an **ineffective collision**: the particles **bounce off** each other and no product forms.', 'Ia ialah **perlanggaran tak berkesan**: zarah-zarah **terpantul** antara satu sama lain dan tiada hasil terbentuk.']),

  q('b7_63', '7.4', 'refresh', ['7.4 Activation Energy', '7.4 Tenaga Pengaktifan'],
    ['The textbook compares activation energy to a horse jumping over a barrier. What is **activation energy**?', 'Buku teks membandingkan tenaga pengaktifan dengan seekor kuda yang melompat melepasi halangan. Apakah **tenaga pengaktifan**?'],
    [
      ['The minimum energy reactant particles need to react', 'Tenaga minimum yang diperlukan oleh zarah bahan tindak balas untuk bertindak balas'],
      ['The total energy given out by a reaction', 'Jumlah tenaga yang dibebaskan oleh tindak balas'],
      ['The energy stored in the products', 'Tenaga yang tersimpan dalam hasil tindak balas'],
      ['The kinetic energy of the fastest particle', 'Tenaga kinetik zarah yang paling laju'],
    ],
    [
      ['The barrier must be cleared before the reaction can start.', 'Halangan mesti diatasi sebelum tindak balas boleh bermula.'],
      ['It is the energy needed to break the bonds in the reactants.', 'Ia ialah tenaga yang diperlukan untuk memecahkan ikatan dalam bahan tindak balas.'],
    ],
    ['Activation energy, **Eₐ**, is the **minimum energy** particles must have to break bonds and react. Different reactions have different Eₐ.', 'Tenaga pengaktifan, **Eₐ**, ialah **tenaga minimum** yang mesti ada pada zarah untuk memecahkan ikatan dan bertindak balas. Tindak balas berlainan mempunyai Eₐ berlainan.']),

  q('b7_64', '7.4', 'advance', ['7.4 Reading an Energy Profile', '7.4 Mentafsir Profil Tenaga'],
    ['**Diagram 1** shows the energy profile of an **endothermic** reaction. Which arrow shows the **activation energy**?', '**Rajah 1** menunjukkan gambar rajah profil tenaga bagi tindak balas **endotermik**. Anak panah yang manakah menunjukkan **tenaga pengaktifan**?'],
    ['Q', 'P', 'R', 'S'],
    [
      ['Eₐ is NOT measured from the bottom of the axis.', 'Eₐ TIDAK diukur dari dasar paksi.'],
      ['Start at the reactants level; end at the peak.', 'Mula dari paras bahan tindak balas; tamat di puncak.'],
    ],
    ['**Q** goes from the **reactants** level to the **peak**. P starts from zero, R is ΔH and S starts from the products.', '**Q** bermula dari paras **bahan tindak balas** hingga ke **puncak**. P bermula dari sifar, R ialah ΔH dan S bermula dari hasil tindak balas.'],
    {
      figure: {
        kind: 'energyprofile',
        exo: false,
        reactants: RCT,
        products: PRD,
        arrows: [{ kind: 'base', label: 'P' }, { kind: 'ea', label: 'Q' }, { kind: 'dh', label: 'R' }, { kind: 'top', label: 'S' }],
      },
    }),

  q('b7_65', '7.4', 'advance', ['7.4 Exothermic Energy Profile', '7.4 Profil Tenaga Eksotermik'],
    ['Laughing gas is made by heating ammonium nitrate: `NH₄NO₃ → N₂O + 2H₂O`. Heat is given out. **Diagram 1** shows its energy profile. Which statement is correct?', 'Gas ketawa dihasilkan dengan memanaskan ammonium nitrat: `NH₄NO₃ → N₂O + 2H₂O`. Haba dibebaskan. **Rajah 1** menunjukkan profil tenaganya. Pernyataan yang manakah betul?'],
    [
      ['The reactant has more energy than the products, so ΔH is negative', 'Bahan tindak balas mempunyai lebih banyak tenaga daripada hasil, jadi ΔH negatif'],
      ['The products have more energy than the reactant, so ΔH is positive', 'Hasil tindak balas mempunyai lebih banyak tenaga daripada bahan, jadi ΔH positif'],
      ['The reaction has no activation energy because it is exothermic', 'Tindak balas tiada tenaga pengaktifan kerana ia eksotermik'],
      ['Heat is absorbed from the surroundings', 'Haba diserap daripada persekitaran'],
    ],
    [
      ['Is the reactant line higher or lower than the products line?', 'Adakah garis bahan tindak balas lebih tinggi atau lebih rendah daripada garis hasil?'],
      ['Every reaction, exothermic or endothermic, has an activation energy.', 'Setiap tindak balas, eksotermik atau endotermik, mempunyai tenaga pengaktifan.'],
    ],
    ['In an **exothermic** reaction the reactants are **higher** than the products; the difference is released as heat, so **ΔH is negative**. It still needs Eₐ to start.', 'Dalam tindak balas **eksotermik**, bahan tindak balas **lebih tinggi** daripada hasil; perbezaannya dibebaskan sebagai haba, jadi **ΔH negatif**. Ia masih memerlukan Eₐ untuk bermula.'],
    {
      figure: {
        kind: 'energyprofile',
        exo: true,
        reactants: 'NH₄NO₃',
        products: 'N₂O + 2H₂O',
        dh: L('ΔH (negative)', 'ΔH (negatif)'),
      },
    }),

  q('b7_66', '7.4', 'advance', ['7.4 Catalyst and Activation Energy', '7.4 Mangkin dan Tenaga Pengaktifan'],
    ['**Diagram 1** shows the energy profiles of a reaction with and without a catalyst. How does the catalyst increase the rate?', '**Rajah 1** menunjukkan profil tenaga suatu tindak balas dengan dan tanpa mangkin. Bagaimanakah mangkin meningkatkan kadar?'],
    [
      ['It provides another pathway with a lower activation energy, so more particles can reach it', 'Ia menyediakan lintasan alternatif dengan tenaga pengaktifan yang lebih rendah, jadi lebih banyak zarah dapat mencapainya'],
      ['It gives the particles more kinetic energy', 'Ia memberi zarah lebih banyak tenaga kinetik'],
      ['It increases the number of particles per unit volume', 'Ia menambah bilangan zarah per unit isi padu'],
      ['It makes ΔH more negative', 'Ia menjadikan ΔH lebih negatif'],
    ],
    [
      ['Compare Eₐ and Eₐ′.', 'Bandingkan Eₐ dengan Eₐ′.'],
      ['The reactant and product levels do not move, so ΔH is unchanged.', 'Paras bahan dan hasil tindak balas tidak berubah, jadi ΔH tidak berubah.'],
    ],
    ['A catalyst gives an **alternative pathway with lower Eₐ′**. More particles have energy ≥ Eₐ′, so the frequency of effective collisions rises. It adds no kinetic energy and does not change ΔH.', 'Mangkin menyediakan **lintasan alternatif dengan Eₐ′ yang lebih rendah**. Lebih banyak zarah mempunyai tenaga ≥ Eₐ′, jadi frekuensi perlanggaran berkesan bertambah. Ia tidak menambah tenaga kinetik dan tidak mengubah ΔH.'],
    {
      figure: { kind: 'energyprofile', exo: true, cat: true, reactants: RCT, products: PRD },
    }),

  q('b7_67', '7.4', 'advance', ['7.4 Concentration and Collisions', '7.4 Kepekatan dan Perlanggaran'],
    ['Which sequence correctly explains why a **higher concentration** of acid increases the rate of reaction?', 'Urutan yang manakah betul menerangkan mengapa **kepekatan asid yang lebih tinggi** meningkatkan kadar tindak balas?'],
    [
      ['More particles per unit volume → more frequent collisions → more frequent effective collisions → higher rate', 'Lebih banyak zarah per unit isi padu → perlanggaran lebih kerap → perlanggaran berkesan lebih kerap → kadar lebih tinggi'],
      ['More kinetic energy → more particles overcome Eₐ → more frequent effective collisions → higher rate', 'Lebih banyak tenaga kinetik → lebih banyak zarah mengatasi Eₐ → perlanggaran berkesan lebih kerap → kadar lebih tinggi'],
      ['Larger surface area → more frequent collisions → lower Eₐ → higher rate', 'Luas permukaan lebih besar → perlanggaran lebih kerap → Eₐ lebih rendah → kadar lebih tinggi'],
      ['Lower Eₐ → fewer collisions → more frequent effective collisions → higher rate', 'Eₐ lebih rendah → perlanggaran berkurang → perlanggaran berkesan lebih kerap → kadar lebih tinggi'],
    ],
    [
      ['Concentration = how many particles in a given volume.', 'Kepekatan = bilangan zarah dalam isi padu tertentu.'],
      ['The kinetic energy chain belongs to temperature.', 'Rantaian tenaga kinetik adalah untuk suhu.'],
    ],
    ['Higher concentration → **more particles per unit volume** → collisions more often → **effective** collisions more often → higher rate.', 'Kepekatan lebih tinggi → **lebih banyak zarah per unit isi padu** → perlanggaran lebih kerap → perlanggaran **berkesan** lebih kerap → kadar lebih tinggi.']),

  q('b7_68', '7.4', 'advance', ['7.4 Pressure', '7.4 Tekanan'],
    ['Increasing pressure speeds up `2SO₂(g) + O₂(g) → 2SO₃(g)`, but has no effect on the reaction between magnesium and hydrochloric acid. Why?', 'Penambahan tekanan mempercepat `2SO₂(g) + O₂(g) → 2SO₃(g)`, tetapi tidak memberi kesan ke atas tindak balas antara magnesium dengan asid hidroklorik. Mengapa?'],
    [
      ['The volume of solids and liquids does not change with pressure, so their concentration does not change', 'Isi padu pepejal dan cecair tidak berubah dengan tekanan, jadi kepekatannya tidak berubah'],
      ['Magnesium is a catalyst at high pressure', 'Magnesium ialah mangkin pada tekanan tinggi'],
      ['Pressure lowers the temperature of liquids', 'Tekanan merendahkan suhu cecair'],
      ['Pressure only affects reactions that produce a precipitate', 'Tekanan hanya mempengaruhi tindak balas yang menghasilkan mendakan'],
    ],
    [
      ['Compressing a gas pushes its particles into a smaller space.', 'Memampatkan gas menolak zarahnya ke ruang yang lebih kecil.'],
      ['Solids and liquids cannot be squeezed much.', 'Pepejal dan cecair tidak dapat dimampatkan dengan banyak.'],
    ],
    ['For gases, higher pressure = **more particles per unit volume**. Solids and liquids keep the same volume, so their concentration and rate do not change.', 'Bagi gas, tekanan lebih tinggi = **lebih banyak zarah per unit isi padu**. Pepejal dan cecair mengekalkan isi padu yang sama, jadi kepekatan dan kadarnya tidak berubah.']),

  q('b7_69', '7.4', 'refresh', ['7.4 Size and Collisions', '7.4 Saiz dan Perlanggaran'],
    ['**Diagram 1** shows a solid reactant (pink) as one lump in X and broken into small pieces in Y, with the same mass. Why is the rate higher in Y?', '**Rajah 1** menunjukkan bahan tindak balas pepejal (merah jambu) sebagai seketul dalam X dan dipecahkan menjadi cebisan kecil dalam Y, dengan jisim yang sama. Mengapakah kadar lebih tinggi dalam Y?'],
    [
      ['More surface is exposed, so more particles can collide with it', 'Lebih banyak permukaan terdedah, jadi lebih banyak zarah dapat berlanggar dengannya'],
      ['The pieces in Y have a lower activation energy', 'Cebisan dalam Y mempunyai tenaga pengaktifan yang lebih rendah'],
      ['The pieces in Y have more mass', 'Cebisan dalam Y mempunyai jisim yang lebih besar'],
      ['The particles in Y move faster', 'Zarah dalam Y bergerak lebih laju'],
    ],
    [
      ['Only particles on the outside of a solid can be hit.', 'Hanya zarah di bahagian luar pepejal yang dapat dilanggar.'],
      ['Total volume stays the same; total surface area grows.', 'Jumlah isi padu kekal sama; jumlah luas permukaan bertambah.'],
    ],
    ['Breaking the lump **increases the total exposed surface area**, so collisions and effective collisions happen more often (textbook Diagram 7.24).', 'Memecahkan ketulan **menambah jumlah luas permukaan terdedah**, jadi perlanggaran dan perlanggaran berkesan lebih kerap berlaku (Rajah 7.24 buku teks).'],
    {
      figure: {
        kind: 'particles',
        items: [
          { label: L('X: one lump', 'X: seketul'), n: 14, lump: 'big' },
          { label: L('Y: small pieces', 'Y: cebisan kecil'), n: 14, lump: 'small' },
        ],
      },
    }),

  q('b7_70', '7.4', 'advance', ['7.4 Temperature', '7.4 Suhu'],
    ['When the temperature of a reaction mixture is raised, what happens to the **activation energy** of the reaction?', 'Apabila suhu campuran tindak balas dinaikkan, apakah yang berlaku kepada **tenaga pengaktifan** tindak balas itu?'],
    [
      ['It stays the same, but more particles have enough energy to overcome it', 'Ia kekal sama, tetapi lebih banyak zarah mempunyai tenaga yang cukup untuk mengatasinya'],
      ['It decreases, so more particles can overcome it', 'Ia berkurang, jadi lebih banyak zarah dapat mengatasinya'],
      ['It increases, so the reaction slows down', 'Ia bertambah, jadi tindak balas menjadi perlahan'],
      ['It becomes zero', 'Ia menjadi sifar'],
    ],
    [
      ['Only one factor changes Eₐ itself.', 'Hanya satu faktor yang mengubah Eₐ itu sendiri.'],
      ['Heating changes the particles, not the energy barrier.', 'Pemanasan mengubah zarah, bukan halangan tenaga.'],
    ],
    ['**Eₐ does not change.** Heating raises the kinetic energy of particles, so a larger share of them reach Eₐ. Only a catalyst lowers Eₐ.', '**Eₐ tidak berubah.** Pemanasan meningkatkan tenaga kinetik zarah, jadi lebih banyak zarah mencapai Eₐ. Hanya mangkin merendahkan Eₐ.']),

  q('b7_71', '7.4', 'refresh', ['7.4 Comparing Factors', '7.4 Membandingkan Faktor'],
    ['Which factor increases the rate of reaction by **lowering the activation energy**?', 'Faktor manakah meningkatkan kadar tindak balas dengan **merendahkan tenaga pengaktifan**?'],
    [['Presence of a catalyst', 'Kehadiran mangkin'], ['Higher temperature', 'Suhu lebih tinggi'], ['Higher concentration', 'Kepekatan lebih tinggi'], ['Smaller size of solid reactant', 'Saiz bahan tindak balas pepejal lebih kecil']],
    [
      ['Concentration and size change how often particles collide.', 'Kepekatan dan saiz mengubah kekerapan zarah berlanggar.'],
      ['Temperature changes the energy of the particles.', 'Suhu mengubah tenaga zarah.'],
    ],
    ['Only a **catalyst** gives a pathway with lower Eₐ. Temperature gives particles more kinetic energy; concentration and size raise collision frequency.', 'Hanya **mangkin** menyediakan lintasan dengan Eₐ yang lebih rendah. Suhu memberi zarah lebih banyak tenaga kinetik; kepekatan dan saiz menambah frekuensi perlanggaran.']),

  q('b7_72', '7.4', 'advance', ['7.4 Enzymes and Temperature', '7.4 Enzim dan Suhu'],
    ['A protein-digesting enzyme clears milk. **Table 1** shows the time taken for the mark X behind the tube to become visible. Why is the rate at **65 °C** lower than at 35 °C?', 'Satu enzim penghadam protein menjernihkan susu. **Jadual 1** menunjukkan masa yang diambil untuk tanda X di belakang tabung kelihatan. Mengapakah kadar pada **65 °C** lebih rendah daripada pada 35 °C?'],
    [
      ['The enzyme, a protein catalyst, is destroyed (denatured) at high temperature', 'Enzim, iaitu mangkin protein, rosak (ternyahasli) pada suhu tinggi'],
      ['The particles have less kinetic energy at 65 °C', 'Zarah mempunyai kurang tenaga kinetik pada 65 °C'],
      ['The activation energy is higher at 35 °C', 'Tenaga pengaktifan lebih tinggi pada 35 °C'],
      ['The milk becomes more concentrated at 65 °C', 'Susu menjadi lebih pekat pada 65 °C'],
    ],
    [
      ['Rate = 1/time: 1/2.5 = 0.40 min⁻¹ at 35 °C, 1/19.0 = 0.053 min⁻¹ at 65 °C.', 'Kadar = 1/masa: 1/2.5 = 0.40 minit⁻¹ pada 35 °C, 1/19.0 = 0.053 minit⁻¹ pada 65 °C.'],
      ['The catalyst here is an enzyme, which is a protein.', 'Mangkin di sini ialah enzim, iaitu protein.'],
    ],
    ['The rate rises up to **35 °C**, then falls because the **enzyme is denatured** by heat and stops working as a catalyst (Penilaian 7, question 3).', 'Kadar meningkat hingga **35 °C**, kemudian menurun kerana **enzim ternyahasli** oleh haba dan tidak lagi berfungsi sebagai mangkin (Penilaian 7, soalan 3).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Temperature (°C)', 'Suhu (°C)'), '15', '25', '35', '45', '55', '65'],
        rows: [[L('Time for X to be seen (min)', 'Masa untuk X kelihatan (minit)'), '12.0', '7.0', '2.5', '4.0', '7.0', '19.0']],
      },
    }),

  q('b7_73', '7.4', 'advance', ['7.4 Orientation of Collision', '7.4 Orientasi Perlanggaran'],
    ['`N₂O + NO → N₂ + NO₂`. For an effective collision, the **oxygen atom** of N₂O must hit NO. Why does orientation matter?', '`N₂O + NO → N₂ + NO₂`. Untuk perlanggaran berkesan, **atom oksigen** N₂O mesti melanggar NO. Mengapakah orientasi penting?'],
    [
      ['The O atom must be next to the N atom of NO so the new N–O bond can form', 'Atom O mesti bersebelahan atom N dalam NO supaya ikatan N–O yang baharu dapat terbentuk'],
      ['Orientation decides the temperature of the gas', 'Orientasi menentukan suhu gas'],
      ['A wrong orientation lowers the activation energy', 'Orientasi yang salah merendahkan tenaga pengaktifan'],
      ['Orientation changes the number of particles per unit volume', 'Orientasi mengubah bilangan zarah per unit isi padu'],
    ],
    [
      ['NO becomes NO₂: it gains an oxygen atom.', 'NO menjadi NO₂: ia menerima satu atom oksigen.'],
      ['If the N end of N₂O hits NO, the particles just bounce off.', 'Jika hujung N bagi N₂O melanggar NO, zarah hanya terpantul.'],
    ],
    ['Bonds can only break and form where the atoms meet. The **O end of N₂O must hit the N of NO** so the O can move across and form NO₂ (Penilaian 7, question 4).', 'Ikatan hanya boleh dipecahkan dan dibentuk di tempat atom bertemu. **Hujung O bagi N₂O mesti melanggar atom N dalam NO** supaya O dapat berpindah dan membentuk NO₂ (Penilaian 7, soalan 4).']),

  q('b7_74', '7.4', 'advance', ['7.4 Explaining with Collision Theory', '7.4 Menerangkan dengan Teori Perlanggaran'],
    ['1.0 g of marble powder is added to 50 cm³ of **0.5 mol dm⁻³** HCl and, separately, to 50 cm³ of **1.0 mol dm⁻³** HCl. The acid is in excess. Which reacts faster, and why?', '1.0 g serbuk marmar ditambah kepada 50 cm³ HCl **0.5 mol dm⁻³** dan, secara berasingan, kepada 50 cm³ HCl **1.0 mol dm⁻³**. Asid adalah berlebihan. Yang manakah bertindak balas lebih cepat, dan mengapa?'],
    [
      ['1.0 mol dm⁻³, because it has more H⁺ ions per unit volume, so effective collisions are more frequent', '1.0 mol dm⁻³, kerana ia mempunyai lebih banyak ion H⁺ per unit isi padu, jadi perlanggaran berkesan lebih kerap'],
      ['0.5 mol dm⁻³, because its H⁺ ions move faster', '0.5 mol dm⁻³, kerana ion H⁺nya bergerak lebih laju'],
      ['1.0 mol dm⁻³, because its activation energy is lower', '1.0 mol dm⁻³, kerana tenaga pengaktifannya lebih rendah'],
      ['Both react at the same rate because the marble is the same', 'Kedua-duanya bertindak balas pada kadar yang sama kerana marmar adalah sama'],
    ],
    [
      ['Same marble, same temperature: only concentration differs.', 'Marmar sama, suhu sama: hanya kepekatan yang berbeza.'],
      ['Which particles in the acid react with CaCO₃?', 'Zarah manakah dalam asid yang bertindak balas dengan CaCO₃?'],
    ],
    ['The **1.0 mol dm⁻³** acid has **more H⁺ ions per unit volume**, so H⁺ ions collide with the marble more often, giving more effective collisions per second (Pengayaan 7).', 'Asid **1.0 mol dm⁻³** mempunyai **lebih banyak ion H⁺ per unit isi padu**, jadi ion H⁺ lebih kerap berlanggar dengan marmar, memberi lebih banyak perlanggaran berkesan sesaat (Pengayaan 7).']),
])

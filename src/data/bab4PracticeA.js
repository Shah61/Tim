import { L } from './dsl.js'
import { q } from './bab4q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 4 — SUBTOPIC PRACTICE, PART A (4.1 – 4.4)
   15 practice-only questions per subtopic. Never put these in an objective set.
   4.1: b4_15 – b4_29 · 4.2: b4_30 – b4_44 · 4.3: b4_45 – b4_59 · 4.4: b4_60 – b4_74
   ================================================================ */

export const BAB4_PRACTICE_A = Object.fromEntries([
  /* ======================= 4.1 Development of the Periodic Table ======================= */
  q('b4_15', '4.1', 'refresh', ['4.1 Lavoisier', '4.1 Lavoisier'],
    ['Which scientist first classified substances into four groups: **gases, non-metals, metals and earths**?', 'Saintis manakah yang mula-mula mengelaskan bahan kepada empat kumpulan: **gas, bukan logam, logam dan bumi**?'],
    ['Antoine Lavoisier', 'Dmitri Mendeleev', 'Henry Moseley', 'John Newlands'],
    [
      ['He was the earliest of these scientists.', 'Beliau ialah saintis paling awal antara mereka.'],
      ['"Earths" were substances like oxides that could not be broken down then.', '"Bumi" ialah bahan seperti oksida yang belum dapat diuraikan ketika itu.'],
    ],
    ['**Lavoisier** made the first classification: gases, non-metals, metals and earths. Some of his "elements" (like light and heat) were later found not to be elements.', '**Lavoisier** membuat pengelasan pertama: gas, bukan logam, logam dan bumi. Sebahagian "unsur" beliau (seperti cahaya dan haba) kemudian didapati bukan unsur.']),

  q('b4_16', '4.1', 'refresh', ['4.1 Triads', '4.1 Triad'],
    ['In Döbereiner\'s work, a **triad** is…', 'Dalam kajian Döbereiner, **triad** ialah…'],
    [
      ['a group of three elements with similar chemical properties', 'sekumpulan tiga unsur dengan sifat kimia serupa'],
      ['a group of three isotopes of one element', 'sekumpulan tiga isotop satu unsur'],
      ['every third element in a row', 'setiap unsur ketiga dalam satu baris'],
      ['three elements in the same period', 'tiga unsur dalam kala yang sama'],
    ],
    [
      ['**Tri-** means three.', '**Tri-** bermaksud tiga.'],
      ['Example: lithium, sodium and potassium.', 'Contoh: litium, natrium dan kalium.'],
    ],
    ['A triad is a set of **three elements with similar chemical properties**, where the middle element\'s atomic mass is about the average of the other two (e.g. Li, Na, K or Cl, Br, I).', 'Triad ialah set **tiga unsur dengan sifat kimia serupa**, di mana jisim atom unsur tengah lebih kurang purata dua unsur yang lain (cth. Li, Na, K atau Cl, Br, I).']),

  q('b4_17', '4.1', 'refresh', ['4.1 Law of Octaves', '4.1 Hukum Oktaf'],
    ['Newlands\' **Law of Octaves** states that when elements are arranged by increasing atomic mass…', '**Hukum Oktaf** Newlands menyatakan bahawa apabila unsur disusun mengikut jisim atom menaik…'],
    [
      ['every eighth element has similar properties', 'setiap unsur kelapan mempunyai sifat serupa'],
      ['every third element has similar properties', 'setiap unsur ketiga mempunyai sifat serupa'],
      ['elements form groups of eight', 'unsur membentuk kumpulan lapan'],
      ['every element has eight valence electrons', 'setiap unsur ada lapan elektron valens'],
    ],
    [
      ['An octave in music repeats after 8 notes.', 'Satu oktaf dalam muzik berulang selepas 8 not.'],
      ['Count from one element to the next similar one, including both.', 'Kira dari satu unsur ke unsur serupa seterusnya, termasuk kedua-duanya.'],
    ],
    ['Newlands noticed that **every eighth element** (counting by increasing atomic mass) had **similar properties**, like the octaves in music.', 'Newlands mendapati **setiap unsur kelapan** (dikira mengikut jisim atom menaik) mempunyai **sifat serupa**, seperti oktaf dalam muzik.']),

  q('b4_18', '4.1', 'advance', ['4.1 Weakness of Newlands\' Law', '4.1 Kelemahan Hukum Newlands'],
    ['What was the main **weakness** of Newlands\' Law of Octaves?', 'Apakah **kelemahan** utama Hukum Oktaf Newlands?'],
    [
      ['It only worked for the lighter elements, up to calcium', 'Ia hanya sesuai bagi unsur ringan, sehingga kalsium'],
      ['It arranged elements by proton number', 'Ia menyusun unsur mengikut nombor proton'],
      ['It left too many gaps', 'Ia meninggalkan terlalu banyak ruang kosong'],
      ['It only included gases', 'Ia hanya merangkumi gas'],
    ],
    [
      ['After calcium, the pattern of 8 stopped matching.', 'Selepas kalsium, corak lapan tidak lagi sepadan.'],
      ['Leaving gaps was Mendeleev\'s idea, not Newlands\'.', 'Meninggalkan ruang kosong ialah idea Mendeleev, bukan Newlands.'],
    ],
    ['The octave pattern **only worked for the first elements (up to calcium)**. For heavier elements, unlike elements ended up in the same row. Newlands also left no gaps for undiscovered elements.', 'Corak oktaf **hanya sesuai bagi unsur awal (sehingga kalsium)**. Bagi unsur lebih berat, unsur yang tidak serupa berada dalam baris yang sama. Newlands juga tidak meninggalkan ruang kosong.']),

  q('b4_19', '4.1', 'refresh', ['4.1 Lothar Meyer', '4.1 Lothar Meyer'],
    ['What did **Lothar Meyer** do?', 'Apakah yang dilakukan oleh **Lothar Meyer**?'],
    [
      ['Plotted atomic volume against atomic mass and found a repeating pattern', 'Memplot isi padu atom melawan jisim atom dan mendapati corak berulang'],
      ['Discovered the proton', 'Menemui proton'],
      ['Grouped elements in threes', 'Mengumpulkan unsur dalam kumpulan tiga'],
      ['Classified substances into metals and earths', 'Mengelaskan bahan kepada logam dan bumi'],
    ],
    [
      ['He used a **graph**.', 'Beliau menggunakan **graf**.'],
      ['The graph showed peaks that repeat (periodicity).', 'Graf menunjukkan puncak yang berulang (keberkalaan).'],
    ],
    ['Lothar Meyer plotted a **graph of atomic volume against atomic mass**. Elements with similar properties appeared at similar positions on the repeating curve, showing **periodicity**.', 'Lothar Meyer memplot **graf isi padu atom melawan jisim atom**. Unsur bersifat serupa muncul pada kedudukan serupa pada lengkung yang berulang, menunjukkan **keberkalaan**.']),

  q('b4_20', '4.1', 'refresh', ['4.1 Mendeleev\'s Arrangement', '4.1 Susunan Mendeleev'],
    ['Mendeleev arranged the elements in order of increasing…', 'Mendeleev menyusun unsur mengikut tertib menaik…'],
    [
      ['atomic mass', 'jisim atom'],
      ['proton number', 'nombor proton'],
      ['number of neutrons', 'bilangan neutron'],
      ['melting point', 'takat lebur'],
    ],
    [
      ['Protons had not been discovered in his time (1869).', 'Proton belum ditemui pada zamannya (1869).'],
      ['Moseley later used proton number.', 'Moseley kemudian menggunakan nombor proton.'],
    ],
    ['Mendeleev used increasing **atomic mass**, but grouped elements with similar chemical properties together. Proton number came later, from **Moseley**.', 'Mendeleev menggunakan **jisim atom** menaik, tetapi mengumpulkan unsur bersifat kimia serupa bersama. Nombor proton digunakan kemudian oleh **Moseley**.']),

  q('b4_21', '4.1', 'refresh', ['4.1 Mendeleev\'s Gaps', '4.1 Ruang Kosong Mendeleev'],
    ['Why did Mendeleev leave **gaps** in his Periodic Table?', 'Mengapakah Mendeleev meninggalkan **ruang kosong** dalam Jadual Berkalanya?'],
    [
      ['For elements that had not yet been discovered', 'Untuk unsur yang belum ditemui'],
      ['For radioactive elements only', 'Untuk unsur radioaktif sahaja'],
      ['Because some elements had no atomic mass', 'Kerana sesetengah unsur tiada jisim atom'],
      ['To separate metals from non-metals', 'Untuk memisahkan logam daripada bukan logam'],
    ],
    [
      ['He believed the pattern was right even where nothing fitted yet.', 'Beliau yakin coraknya betul walaupun tiada unsur yang sesuai lagi.'],
      ['He even predicted the properties of the missing elements.', 'Beliau malah meramal sifat unsur yang hilang.'],
    ],
    ['Mendeleev left gaps for **undiscovered elements** and **predicted their properties**. When gallium and germanium were found, they matched his predictions.', 'Mendeleev meninggalkan ruang untuk **unsur yang belum ditemui** dan **meramal sifatnya**. Apabila galium dan germanium ditemui, sifatnya sepadan dengan ramalan beliau.']),

  q('b4_22', '4.1', 'advance', ['4.1 Eka-silicon', '4.1 Eka-silikon'],
    ['Mendeleev predicted an element he called **eka-silicon**. Which element was it later found to be?', 'Mendeleev meramal satu unsur yang dinamakan **eka-silikon**. Unsur apakah yang kemudian ditemui?'],
    [
      ['Germanium', 'Germanium'],
      ['Gallium', 'Galium'],
      ['Carbon', 'Karbon'],
      ['Tin', 'Stanum'],
    ],
    [
      ['**Eka** means "one place below". Which element is just below silicon?', '**Eka** bermaksud "satu tempat di bawah". Unsur apakah betul-betul di bawah silikon?'],
      ['It is in Group 14, Period 4.', 'Ia dalam Kumpulan 14, Kala 4.'],
    ],
    ['Eka-silicon (one place below silicon) was discovered as **germanium** (Group 14, Period 4), with properties very close to Mendeleev\'s prediction. Gallium was his eka-aluminium.', 'Eka-silikon (satu tempat di bawah silikon) ditemui sebagai **germanium** (Kumpulan 14, Kala 4), dengan sifat sangat hampir dengan ramalan Mendeleev. Galium ialah eka-aluminium beliau.']),

  q('b4_23', '4.1', 'refresh', ['4.1 Moseley', '4.1 Moseley'],
    ['Henry Moseley rearranged the elements in order of increasing…', 'Henry Moseley menyusun semula unsur mengikut tertib menaik…'],
    [
      ['proton number', 'nombor proton'],
      ['atomic mass', 'jisim atom'],
      ['atomic volume', 'isi padu atom'],
      ['density', 'ketumpatan'],
    ],
    [
      ['He used X-ray experiments on elements.', 'Beliau menggunakan eksperimen sinar-X ke atas unsur.'],
      ['This is the basis of the **modern** Periodic Table.', 'Ini asas Jadual Berkala **moden**.'],
    ],
    ['Moseley found each element\'s **proton number** from X-ray studies and arranged elements by **increasing proton number**. The modern Periodic Table uses his arrangement.', 'Moseley menentukan **nombor proton** setiap unsur melalui kajian sinar-X dan menyusun unsur mengikut **nombor proton menaik**. Jadual Berkala moden menggunakan susunan beliau.']),

  q('b4_24', '4.1', 'refresh', ['4.1 Moseley\'s Method', '4.1 Kaedah Moseley'],
    ['How did Moseley determine the proton numbers of elements?', 'Bagaimanakah Moseley menentukan nombor proton unsur?'],
    [
      ['By studying the X-rays given off by elements', 'Dengan mengkaji sinar-X yang dipancarkan oleh unsur'],
      ['By weighing the atoms', 'Dengan menimbang atom'],
      ['By heating the elements with oxygen', 'Dengan memanaskan unsur dengan oksigen'],
      ['By measuring boiling points', 'Dengan mengukur takat didih'],
    ],
    [
      ['Weighing gives atomic mass, not proton number.', 'Menimbang memberi jisim atom, bukan nombor proton.'],
      ['He used a new kind of radiation of his time.', 'Beliau menggunakan sejenis sinaran baharu pada zamannya.'],
    ],
    ['Moseley studied the **X-ray spectra** of elements. The X-ray frequency depended on the nuclear charge, which gave each element\'s **proton number**.', 'Moseley mengkaji **spektrum sinar-X** unsur. Frekuensi sinar-X bergantung pada cas nukleus, yang memberi **nombor proton** setiap unsur.']),

  q('b4_25', '4.1', 'refresh', ['4.1 Modern Periodic Table', '4.1 Jadual Berkala Moden'],
    ['In the **modern** Periodic Table, elements are arranged in order of increasing…', 'Dalam Jadual Berkala **moden**, unsur disusun mengikut tertib menaik…'],
    [
      ['proton number', 'nombor proton'],
      ['atomic mass', 'jisim atom'],
      ['nucleon number', 'nombor nukleon'],
      ['reactivity', 'kereaktifan'],
    ],
    [
      ['Each element has a unique number of protons.', 'Setiap unsur mempunyai bilangan proton yang unik.'],
      ['This idea came from Moseley.', 'Idea ini datang daripada Moseley.'],
    ],
    ['The modern Periodic Table is arranged by **increasing proton number**. This fixed the few places where atomic-mass order put elements in the wrong group.', 'Jadual Berkala moden disusun mengikut **nombor proton menaik**. Ini membetulkan beberapa tempat di mana tertib jisim atom meletakkan unsur dalam kumpulan yang salah.']),

  q('b4_26', '4.1', 'advance', ['4.1 Tellurium and Iodine', '4.1 Telurium dan Iodin'],
    ['Mendeleev placed tellurium (atomic mass 128) **before** iodine (atomic mass 127). Why?', 'Mendeleev meletakkan telurium (jisim atom 128) **sebelum** iodin (jisim atom 127). Mengapa?'],
    [
      ['To keep elements with similar chemical properties in the same group', 'Untuk mengekalkan unsur bersifat kimia serupa dalam kumpulan yang sama'],
      ['Because tellurium has a lower atomic mass', 'Kerana telurium mempunyai jisim atom lebih rendah'],
      ['Because iodine had not been discovered', 'Kerana iodin belum ditemui'],
      ['To arrange the elements alphabetically', 'Untuk menyusun unsur mengikut abjad'],
    ],
    [
      ['Iodine behaves like chlorine and bromine.', 'Iodin berkelakuan seperti klorin dan bromin.'],
      ['Mendeleev trusted chemical properties more than mass order.', 'Mendeleev lebih mempercayai sifat kimia berbanding tertib jisim.'],
    ],
    ['Iodine\'s properties match chlorine and bromine, so Mendeleev put it in that group even though it broke the mass order. Later, proton numbers (Te 52, I 53) showed he was right.', 'Sifat iodin sepadan dengan klorin dan bromin, jadi Mendeleev meletakkannya dalam kumpulan itu walaupun melanggar tertib jisim. Kemudian, nombor proton (Te 52, I 53) membuktikan beliau betul.']),

  q('b4_27', '4.1', 'refresh', ['4.1 Mendeleev\'s Groups', '4.1 Kumpulan Mendeleev'],
    ['Which statement about Mendeleev\'s Periodic Table is **correct**?', 'Pernyataan manakah tentang Jadual Berkala Mendeleev yang **betul**?'],
    [
      ['Elements with similar properties were placed in the same vertical group', 'Unsur bersifat serupa diletakkan dalam kumpulan menegak yang sama'],
      ['It was arranged by proton number', 'Ia disusun mengikut nombor proton'],
      ['It had no empty spaces', 'Ia tiada ruang kosong'],
      ['It included all the noble gases', 'Ia merangkumi semua gas adi'],
    ],
    [
      ['Noble gases were discovered after his first table.', 'Gas adi ditemui selepas jadual pertama beliau.'],
      ['He left gaps on purpose.', 'Beliau sengaja meninggalkan ruang kosong.'],
    ],
    ['Mendeleev put elements with **similar chemical properties in the same group**. His table used atomic mass, had gaps, and did not yet include the noble gases.', 'Mendeleev meletakkan unsur **bersifat kimia serupa dalam kumpulan yang sama**. Jadualnya menggunakan jisim atom, mempunyai ruang kosong, dan belum merangkumi gas adi.']),

  q('b4_28', '4.1', 'advance', ['4.1 Order of Discoveries', '4.1 Urutan Sumbangan'],
    ['Which order shows the scientists from the **earliest** to the **latest**?', 'Urutan manakah menunjukkan saintis dari yang **paling awal** hingga **paling akhir**?'],
    [
      ['Lavoisier → Döbereiner → Newlands → Mendeleev → Moseley', 'Lavoisier → Döbereiner → Newlands → Mendeleev → Moseley'],
      ['Döbereiner → Lavoisier → Mendeleev → Newlands → Moseley', 'Döbereiner → Lavoisier → Mendeleev → Newlands → Moseley'],
      ['Lavoisier → Newlands → Döbereiner → Moseley → Mendeleev', 'Lavoisier → Newlands → Döbereiner → Moseley → Mendeleev'],
      ['Moseley → Mendeleev → Newlands → Döbereiner → Lavoisier', 'Moseley → Mendeleev → Newlands → Döbereiner → Lavoisier'],
    ],
    [
      ['The modern table (proton number) came **last**.', 'Jadual moden (nombor proton) datang **terakhir**.'],
      ['Triads came before octaves.', 'Triad datang sebelum oktaf.'],
    ],
    ['**Lavoisier** (1789) → **Döbereiner** (triads, 1829) → **Newlands** (octaves, 1864) → **Mendeleev** (1869) → **Moseley** (proton number, 1913).', '**Lavoisier** (1789) → **Döbereiner** (triad, 1829) → **Newlands** (oktaf, 1864) → **Mendeleev** (1869) → **Moseley** (nombor proton, 1913).']),

  q('b4_29', '4.1', 'advance', ['4.1 Argon and Potassium', '4.1 Argon dan Kalium'],
    ['Argon (atomic mass 40) is heavier than potassium (atomic mass 39), yet argon comes **before** potassium in the modern Periodic Table. Why?', 'Argon (jisim atom 40) lebih berat daripada kalium (jisim atom 39), tetapi argon berada **sebelum** kalium dalam Jadual Berkala moden. Mengapa?'],
    [
      ['Elements are arranged by proton number: Ar is 18 and K is 19', 'Unsur disusun mengikut nombor proton: Ar ialah 18 dan K ialah 19'],
      ['Argon is a gas and potassium is a solid', 'Argon ialah gas dan kalium ialah pepejal'],
      ['Argon was discovered first', 'Argon ditemui dahulu'],
      ['Potassium is more reactive', 'Kalium lebih reaktif'],
    ],
    [
      ['The modern table does **not** use atomic mass.', 'Jadual moden **tidak** menggunakan jisim atom.'],
      ['Compare their proton numbers.', 'Bandingkan nombor proton keduanya.'],
    ],
    ['The modern table uses **proton number**. Argon has **18** protons and potassium **19**, so argon comes first. This also keeps argon with the noble gases and potassium with the alkali metals.', 'Jadual moden menggunakan **nombor proton**. Argon ada **18** proton dan kalium **19**, jadi argon datang dahulu. Ini juga mengekalkan argon bersama gas adi dan kalium bersama logam alkali.']),

  /* ======================= 4.2 Arrangement in the modern Periodic Table ======================= */
  q('b4_30', '4.2', 'refresh', ['4.2 Number of Groups', '4.2 Bilangan Kumpulan'],
    ['How many **groups** are there in the modern Periodic Table?', 'Berapakah bilangan **kumpulan** dalam Jadual Berkala moden?'],
    ['18', '7', '8', '20'],
    [
      ['Groups are the **vertical** columns.', 'Kumpulan ialah lajur **menegak**.'],
      ['They are numbered 1 to ?', 'Ia bernombor 1 hingga ?'],
    ],
    ['There are **18 groups** (vertical columns), numbered Group 1 to Group 18.', 'Terdapat **18 kumpulan** (lajur menegak), bernombor Kumpulan 1 hingga Kumpulan 18.']),

  q('b4_31', '4.2', 'refresh', ['4.2 Number of Periods', '4.2 Bilangan Kala'],
    ['How many **periods** are there in the modern Periodic Table?', 'Berapakah bilangan **kala** dalam Jadual Berkala moden?'],
    ['7', '18', '8', '3'],
    [
      ['Periods are the **horizontal** rows.', 'Kala ialah baris **mengufuk**.'],
      ['The largest atoms known have 7 shells.', 'Atom terbesar yang diketahui ada 7 petala.'],
    ],
    ['There are **7 periods** (horizontal rows), Period 1 to Period 7.', 'Terdapat **7 kala** (baris mengufuk), Kala 1 hingga Kala 7.']),

  q('b4_32', '4.2', 'refresh', ['4.2 Position from Arrangement', '4.2 Kedudukan daripada Susunan Elektron'],
    ['**Diagram 1** shows the electron arrangement of atom **Y**. Where is Y in the Periodic Table?', '**Rajah 1** menunjukkan susunan elektron atom **Y**. Di manakah Y dalam Jadual Berkala?'],
    [
      ['Group 2, Period 3', 'Kumpulan 2, Kala 3'],
      ['Group 3, Period 2', 'Kumpulan 3, Kala 2'],
      ['Group 12, Period 3', 'Kumpulan 12, Kala 3'],
      ['Group 2, Period 2', 'Kumpulan 2, Kala 2'],
    ],
    [
      ['Count the shells for the period.', 'Kira petala untuk kala.'],
      ['2 valence electrons → Group 2 (no +10 for 1 or 2).', '2 elektron valens → Kumpulan 2 (tiada +10 bagi 1 atau 2).'],
    ],
    ['Y is **2.8.2**: 3 shells → **Period 3**; 2 valence electrons → **Group 2**. Y is magnesium.', 'Y ialah **2.8.2**: 3 petala → **Kala 3**; 2 elektron valens → **Kumpulan 2**. Y ialah magnesium.'],
    { figure: { kind: 'shells', items: [{ sym: 'Y', shells: [2, 8, 2] }] } }),

  q('b4_33', '4.2', 'refresh', ['4.2 A Halogen\'s Position', '4.2 Kedudukan Halogen'],
    ['**Diagram 1** shows the electron arrangement of atom **Z**. Where is Z in the Periodic Table?', '**Rajah 1** menunjukkan susunan elektron atom **Z**. Di manakah Z dalam Jadual Berkala?'],
    [
      ['Group 17, Period 3', 'Kumpulan 17, Kala 3'],
      ['Group 7, Period 3', 'Kumpulan 7, Kala 3'],
      ['Group 17, Period 7', 'Kumpulan 17, Kala 7'],
      ['Group 3, Period 17', 'Kumpulan 3, Kala 17'],
    ],
    [
      ['7 valence electrons → add 10.', '7 elektron valens → tambah 10.'],
      ['3 shells → Period 3.', '3 petala → Kala 3.'],
    ],
    ['Z is **2.8.7**: 3 shells → **Period 3**; 7 valence electrons → **Group 17**. Z is chlorine.', 'Z ialah **2.8.7**: 3 petala → **Kala 3**; 7 elektron valens → **Kumpulan 17**. Z ialah klorin.'],
    { figure: { kind: 'shells', items: [{ sym: 'Z', shells: [2, 8, 7] }] } }),

  q('b4_34', '4.2', 'refresh', ['4.2 Carbon\'s Position', '4.2 Kedudukan Karbon'],
    ['An element has electron arrangement **2.4**. Where is it in the Periodic Table?', 'Suatu unsur mempunyai susunan elektron **2.4**. Di manakah ia dalam Jadual Berkala?'],
    [
      ['Group 14, Period 2', 'Kumpulan 14, Kala 2'],
      ['Group 4, Period 2', 'Kumpulan 4, Kala 2'],
      ['Group 2, Period 14', 'Kumpulan 2, Kala 14'],
      ['Group 14, Period 4', 'Kumpulan 14, Kala 4'],
    ],
    [
      ['2 shells → Period 2.', '2 petala → Kala 2.'],
      ['4 valence electrons → 4 + 10.', '4 elektron valens → 4 + 10.'],
    ],
    ['**2.4**: 2 shells → **Period 2**; 4 valence electrons → **Group 14**. This is carbon.', '**2.4**: 2 petala → **Kala 2**; 4 elektron valens → **Kumpulan 14**. Ini ialah karbon.']),

  q('b4_35', '4.2', 'advance', ['4.2 Proton Number 19', '4.2 Nombor Proton 19'],
    ['Element X has proton number **19**. Where is X in the Periodic Table?', 'Unsur X mempunyai nombor proton **19**. Di manakah X dalam Jadual Berkala?'],
    [
      ['Group 1, Period 4', 'Kumpulan 1, Kala 4'],
      ['Group 1, Period 3', 'Kumpulan 1, Kala 3'],
      ['Group 9, Period 2', 'Kumpulan 9, Kala 2'],
      ['Group 19, Period 1', 'Kumpulan 19, Kala 1'],
    ],
    [
      ['Write the arrangement: 2.8.8.?', 'Tulis susunan elektron: 2.8.8.?'],
      ['Count shells and valence electrons.', 'Kira petala dan elektron valens.'],
    ],
    ['19 electrons → **2.8.8.1**. 4 shells → **Period 4**; 1 valence electron → **Group 1**. X is potassium.', '19 elektron → **2.8.8.1**. 4 petala → **Kala 4**; 1 elektron valens → **Kumpulan 1**. X ialah kalium.']),

  q('b4_36', '4.2', 'refresh', ['4.2 Meaning of Period Number', '4.2 Maksud Nombor Kala'],
    ['The **period number** of an element is equal to its…', '**Nombor kala** sesuatu unsur sama dengan…'],
    [
      ['number of shells occupied with electrons', 'bilangan petala yang berisi elektron'],
      ['number of valence electrons', 'bilangan elektron valens'],
      ['number of protons', 'bilangan proton'],
      ['number of neutrons', 'bilangan neutron'],
    ],
    [
      ['Group relates to valence electrons; period relates to something else.', 'Kumpulan berkait dengan elektron valens; kala berkait dengan perkara lain.'],
      ['2.8.1 is in Period 3.', '2.8.1 berada dalam Kala 3.'],
    ],
    ['Period number = **number of shells occupied with electrons**. Sodium (2.8.1) has 3 shells, so it is in Period 3.', 'Nombor kala = **bilangan petala berisi elektron**. Natrium (2.8.1) ada 3 petala, jadi ia dalam Kala 3.']),

  q('b4_37', '4.2', 'refresh', ['4.2 Group Number Rule', '4.2 Peraturan Nombor Kumpulan'],
    ['For an element with **3 to 8** valence electrons, the group number is…', 'Bagi unsur dengan **3 hingga 8** elektron valens, nombor kumpulan ialah…'],
    [
      ['the number of valence electrons plus 10', 'bilangan elektron valens tambah 10'],
      ['the number of valence electrons', 'bilangan elektron valens'],
      ['the number of shells', 'bilangan petala'],
      ['the number of valence electrons minus 10', 'bilangan elektron valens tolak 10'],
    ],
    [
      ['Groups 3–12 are the transition elements in between.', 'Kumpulan 3–12 ialah unsur peralihan di tengah.'],
      ['Example: 2.8.6 is in Group 16.', 'Contoh: 2.8.6 berada dalam Kumpulan 16.'],
    ],
    ['Groups 1 and 2 match the valence electrons directly. After the transition elements (Groups 3–12), the group number is **valence electrons + 10**, e.g. 6 → Group 16.', 'Kumpulan 1 dan 2 sama dengan bilangan elektron valens. Selepas unsur peralihan (Kumpulan 3–12), nombor kumpulan ialah **elektron valens + 10**, cth. 6 → Kumpulan 16.']),

  q('b4_38', '4.2', 'advance', ['4.2 Helium in Group 18', '4.2 Helium dalam Kumpulan 18'],
    ['Helium has only **2** valence electrons, yet it is placed in **Group 18**. Why?', 'Helium hanya ada **2** elektron valens, tetapi diletakkan dalam **Kumpulan 18**. Mengapa?'],
    [
      ['Its only shell is full (duplet), so it is unreactive like the other noble gases', 'Satu-satunya petala sudah penuh (duplet), jadi ia tidak reaktif seperti gas adi lain'],
      ['It reacts like magnesium', 'Ia bertindak balas seperti magnesium'],
      ['It has 18 protons', 'Ia ada 18 proton'],
      ['It is a metal', 'Ia ialah logam'],
    ],
    [
      ['The first shell can hold only 2 electrons.', 'Petala pertama hanya boleh memuatkan 2 elektron.'],
      ['Elements are grouped by similar **chemical properties**.', 'Unsur dikumpulkan mengikut **sifat kimia** yang serupa.'],
    ],
    ['Helium\'s single shell holds only 2 electrons, so it is **full (a duplet)**. Like the other noble gases it is **chemically unreactive**, so it belongs in Group 18, not Group 2.', 'Petala tunggal helium hanya memuatkan 2 elektron, jadi ia **penuh (duplet)**. Seperti gas adi lain, ia **tidak reaktif secara kimia**, jadi ia milik Kumpulan 18, bukan Kumpulan 2.']),

  q('b4_39', '4.2', 'refresh', ['4.2 Transition Elements\' Position', '4.2 Kedudukan Unsur Peralihan'],
    ['Where are the **transition elements** found in the Periodic Table?', 'Di manakah **unsur peralihan** terletak dalam Jadual Berkala?'],
    [
      ['Groups 3 to 12', 'Kumpulan 3 hingga 12'],
      ['Groups 1 and 2', 'Kumpulan 1 dan 2'],
      ['Groups 13 to 18', 'Kumpulan 13 hingga 18'],
      ['Period 1 only', 'Kala 1 sahaja'],
    ],
    [
      ['They sit in the **middle block** of the table.', 'Ia berada di **blok tengah** jadual.'],
      ['They start from Period 4.', 'Ia bermula dari Kala 4.'],
    ],
    ['The transition elements fill the middle block, **Groups 3 to 12**, starting from Period 4 (e.g. Fe, Cu, Zn).', 'Unsur peralihan mengisi blok tengah, **Kumpulan 3 hingga 12**, bermula dari Kala 4 (cth. Fe, Cu, Zn).']),

  q('b4_40', '4.2', 'refresh', ['4.2 Metals and Non-metals', '4.2 Logam dan Bukan Logam'],
    ['Where are **metals** mostly found in the Periodic Table?', 'Di manakah kebanyakan **logam** terletak dalam Jadual Berkala?'],
    [
      ['On the left and in the middle', 'Di sebelah kiri dan di tengah'],
      ['On the far right', 'Di sebelah paling kanan'],
      ['Only in Period 1', 'Hanya dalam Kala 1'],
      ['Only in Group 18', 'Hanya dalam Kumpulan 18'],
    ],
    [
      ['Group 1, Group 2 and the transition elements are metals.', 'Kumpulan 1, Kumpulan 2 dan unsur peralihan ialah logam.'],
      ['Non-metals such as halogens are on the right.', 'Bukan logam seperti halogen berada di sebelah kanan.'],
    ],
    ['Metals are on the **left and middle** of the table; non-metals are on the **right**. Metalloids lie along the boundary between them.', 'Logam berada di **kiri dan tengah** jadual; bukan logam di sebelah **kanan**. Separa logam terletak di sempadan antara keduanya.']),

  q('b4_41', '4.2', 'refresh', ['4.2 Metalloids', '4.2 Separa Logam'],
    ['Which element is a **metalloid** (semi-metal)?', 'Unsur manakah ialah **separa logam** (metaloid)?'],
    [
      ['Silicon', 'Silikon'],
      ['Sodium', 'Natrium'],
      ['Chlorine', 'Klorin'],
      ['Argon', 'Argon'],
    ],
    [
      ['A metalloid has properties of both metals and non-metals.', 'Separa logam mempunyai sifat logam dan bukan logam.'],
      ['It is used to make computer chips.', 'Ia digunakan untuk membuat cip komputer.'],
    ],
    ['**Silicon** is a metalloid: it is shiny like a metal but brittle, and is a **semiconductor** used in microchips. Other metalloids include boron and germanium.', '**Silikon** ialah separa logam: berkilat seperti logam tetapi rapuh, dan merupakan **semikonduktor** dalam cip mikro. Separa logam lain termasuk boron dan germanium.']),

  q('b4_42', '4.2', 'advance', ['4.2 Spot the Metal', '4.2 Kenal Pasti Logam'],
    ['**Diagram 1** shows part of the Periodic Table. Which element is a **metal**?', '**Rajah 1** menunjukkan sebahagian Jadual Berkala. Unsur manakah ialah **logam**?'],
    ['W', 'X', 'Y', 'Z'],
    [
      ['Metals are on the **left**.', 'Logam berada di sebelah **kiri**.'],
      ['Group 1 elements are alkali metals.', 'Unsur Kumpulan 1 ialah logam alkali.'],
    ],
    ['**W** is in **Group 1**, so it is an alkali metal. X (Group 14, Period 2) is carbon, Y (Group 17) is a halogen and Z (Group 18) is a noble gas: all non-metals.', '**W** dalam **Kumpulan 1**, jadi ia logam alkali. X (Kumpulan 14, Kala 2) ialah karbon, Y (Kumpulan 17) halogen dan Z (Kumpulan 18) gas adi: semuanya bukan logam.'],
    { figure: { kind: 'ptable', periods: 3, marks: [{ g: 1, p: 3, label: 'W' }, { g: 14, p: 2, label: 'X' }, { g: 17, p: 2, label: 'Y' }, { g: 18, p: 3, label: 'Z' }] } }),

  q('b4_43', '4.2', 'advance', ['4.2 Arrangement from Position', '4.2 Susunan daripada Kedudukan'],
    ['**Diagram 1** shows the position of element **R** in the Periodic Table. What is the electron arrangement of an R atom?', '**Rajah 1** menunjukkan kedudukan unsur **R** dalam Jadual Berkala. Apakah susunan elektron atom R?'],
    ['2.8.6', '2.6', '2.8.16', '2.8.8.6'],
    [
      ['R is in Period 3, so it has 3 shells.', 'R dalam Kala 3, jadi ia ada 3 petala.'],
      ['Group 16 → 16 − 10 = 6 valence electrons.', 'Kumpulan 16 → 16 − 10 = 6 elektron valens.'],
    ],
    ['Period 3 → **3 shells**; Group 16 → **6 valence electrons**. So R is **2.8.6** (sulphur).', 'Kala 3 → **3 petala**; Kumpulan 16 → **6 elektron valens**. Jadi R ialah **2.8.6** (sulfur).'],
    { figure: { kind: 'ptable', periods: 3, marks: [{ g: 16, p: 3, label: 'R' }] } }),

  q('b4_44', '4.2', 'refresh', ['4.2 Why Use the Periodic Table?', '4.2 Kepentingan Jadual Berkala'],
    ['What is one important use of the Periodic Table?', 'Apakah satu kepentingan Jadual Berkala?'],
    [
      ['To predict the properties of an element from its position', 'Untuk meramal sifat unsur daripada kedudukannya'],
      ['To find the mass of a compound in a reaction', 'Untuk mencari jisim sebatian dalam tindak balas'],
      ['To show the colour of every element', 'Untuk menunjukkan warna setiap unsur'],
      ['To list elements in order of discovery', 'Untuk menyenaraikan unsur mengikut tertib penemuan'],
    ],
    [
      ['Elements in the same group behave similarly.', 'Unsur dalam kumpulan yang sama berkelakuan serupa.'],
      ['Knowing one element tells you about its neighbours.', 'Mengetahui satu unsur memberitahu tentang unsur jirannya.'],
    ],
    ['Because elements in the same group have similar properties, the table lets us **study elements systematically** and **predict properties** of an element from its position.', 'Oleh sebab unsur dalam kumpulan yang sama mempunyai sifat serupa, jadual membolehkan kita **mengkaji unsur secara sistematik** dan **meramal sifat** unsur daripada kedudukannya.']),

  /* ======================= 4.3 Group 18 ======================= */
  q('b4_45', '4.3', 'refresh', ['4.3 Why Noble Gases Are Inert', '4.3 Mengapa Gas Adi Lengai'],
    ['Why are Group 18 elements chemically **unreactive**?', 'Mengapakah unsur Kumpulan 18 **tidak reaktif** secara kimia?'],
    [
      ['Their atoms have a stable duplet or octet electron arrangement', 'Atomnya mempunyai susunan elektron duplet atau oktet yang stabil'],
      ['Their atoms have no electrons', 'Atomnya tiada elektron'],
      ['They are metals', 'Ia ialah logam'],
      ['Their atoms are very small', 'Atomnya sangat kecil'],
    ],
    [
      ['Look at the outer shell of neon, 2.8.', 'Lihat petala luar neon, 2.8.'],
      ['A full shell has no need to gain, lose or share.', 'Petala penuh tidak perlu menerima, melepas atau berkongsi.'],
    ],
    ['Group 18 atoms already have a **full outer shell**: a duplet (He) or an octet (Ne, Ar, Kr…). They do not need to lose, gain or share electrons, so they are **inert**.', 'Atom Kumpulan 18 sudah mempunyai **petala luar yang penuh**: duplet (He) atau oktet (Ne, Ar, Kr…). Ia tidak perlu melepas, menerima atau berkongsi elektron, jadi ia **lengai**.']),

  q('b4_46', '4.3', 'refresh', ['4.3 State at Room Temperature', '4.3 Keadaan pada Suhu Bilik'],
    ['What is the physical state of all Group 18 elements at room temperature?', 'Apakah keadaan fizik semua unsur Kumpulan 18 pada suhu bilik?'],
    [
      ['Gas', 'Gas'],
      ['Liquid', 'Cecair'],
      ['Solid', 'Pepejal'],
      ['Some solid, some liquid', 'Sebahagian pepejal, sebahagian cecair'],
    ],
    [
      ['They are called noble **gases**.', 'Ia dipanggil **gas** adi.'],
      ['Their boiling points are all far below 0 °C.', 'Takat didihnya jauh di bawah 0 °C.'],
    ],
    ['All Group 18 elements are **colourless gases** at room temperature. Their boiling points are very low because only weak forces act between the atoms.', 'Semua unsur Kumpulan 18 ialah **gas tidak berwarna** pada suhu bilik. Takat didihnya sangat rendah kerana hanya daya lemah bertindak antara atom.']),

  q('b4_47', '4.3', 'refresh', ['4.3 Monoatomic', '4.3 Monoatom'],
    ['Noble gases exist as…', 'Gas adi wujud sebagai…'],
    [
      ['single atoms (monoatomic)', 'atom tunggal (monoatom)'],
      ['diatomic molecules', 'molekul dwiatom'],
      ['ions', 'ion'],
      ['a giant lattice', 'kekisi gergasi'],
    ],
    [
      ['Do noble gas atoms need to bond with each other?', 'Adakah atom gas adi perlu berikat sesama sendiri?'],
      ['Compare with chlorine, which is Cl₂.', 'Bandingkan dengan klorin, iaitu Cl₂.'],
    ],
    ['Noble gas atoms are already stable, so they do not bond: they exist as **single atoms (monoatomic)**, e.g. He, Ne, Ar. Halogens, by contrast, are diatomic (Cl₂).', 'Atom gas adi sudah stabil, jadi tidak berikat: ia wujud sebagai **atom tunggal (monoatom)**, cth. He, Ne, Ar. Sebaliknya halogen wujud sebagai dwiatom (Cl₂).']),

  q('b4_48', '4.3', 'refresh', ['4.3 Atomic Size Down Group 18', '4.3 Saiz Atom Menuruni Kumpulan 18'],
    ['How does the **atomic size** change going down Group 18?', 'Bagaimanakah **saiz atom** berubah menuruni Kumpulan 18?'],
    [
      ['It increases', 'Bertambah'],
      ['It decreases', 'Berkurang'],
      ['It stays the same', 'Tidak berubah'],
      ['It increases, then decreases', 'Bertambah, kemudian berkurang'],
    ],
    [
      ['Each element down the group has one more shell.', 'Setiap unsur menuruni kumpulan ada satu petala tambahan.'],
      ['More shells = bigger atom.', 'Lebih banyak petala = atom lebih besar.'],
    ],
    ['Going down Group 18, each atom has **one more shell**, so the **atomic size increases** (He < Ne < Ar < Kr < Xe < Rn).', 'Menuruni Kumpulan 18, setiap atom ada **satu petala tambahan**, jadi **saiz atom bertambah** (He < Ne < Ar < Kr < Xe < Rn).']),

  q('b4_49', '4.3', 'refresh', ['4.3 Density Down Group 18', '4.3 Ketumpatan Menuruni Kumpulan 18'],
    ['How does the **density** of Group 18 elements change down the group?', 'Bagaimanakah **ketumpatan** unsur Kumpulan 18 berubah menuruni kumpulan?'],
    [
      ['It increases', 'Bertambah'],
      ['It decreases', 'Berkurang'],
      ['It stays the same', 'Tidak berubah'],
      ['It becomes zero', 'Menjadi sifar'],
    ],
    [
      ['The atoms get much heavier going down.', 'Atom menjadi jauh lebih berat menuruni kumpulan.'],
      ['Helium is the lightest; radon is very heavy.', 'Helium paling ringan; radon sangat berat.'],
    ],
    ['Down Group 18 the atomic mass rises faster than the atomic size, so **density increases**. Helium is very light (used in balloons) while radon is a heavy gas.', 'Menuruni Kumpulan 18 jisim atom bertambah lebih cepat daripada saiz atom, jadi **ketumpatan bertambah**. Helium sangat ringan (digunakan dalam belon) manakala radon ialah gas berat.']),

  q('b4_50', '4.3', 'refresh', ['4.3 Helium Balloons', '4.3 Belon Helium'],
    ['Which noble gas is used to fill **weather balloons and airships**?', 'Gas adi manakah digunakan untuk mengisi **belon kaji cuaca dan kapal udara**?'],
    [
      ['Helium', 'Helium'],
      ['Neon', 'Neon'],
      ['Argon', 'Argon'],
      ['Radon', 'Radon'],
    ],
    [
      ['It must be very **light** (low density).', 'Ia mesti sangat **ringan** (ketumpatan rendah).'],
      ['It must also be safe: not flammable like hydrogen.', 'Ia juga mesti selamat: tidak mudah terbakar seperti hidrogen.'],
    ],
    ['**Helium** has a very low density and is **non-flammable**, so it is safe for balloons and airships (unlike hydrogen, which burns).', '**Helium** mempunyai ketumpatan sangat rendah dan **tidak mudah terbakar**, jadi selamat untuk belon dan kapal udara (tidak seperti hidrogen yang mudah terbakar).']),

  q('b4_51', '4.3', 'refresh', ['4.3 Neon Lights', '4.3 Lampu Neon'],
    ['Which noble gas is used in **advertising signboard lights**?', 'Gas adi manakah digunakan dalam **lampu papan iklan**?'],
    [
      ['Neon', 'Neon'],
      ['Helium', 'Helium'],
      ['Radon', 'Radon'],
      ['Krypton', 'Kripton'],
    ],
    [
      ['The lights are even named after it.', 'Lampu itu dinamakan sempena gas ini.'],
      ['It glows red-orange when electricity passes through.', 'Ia bercahaya merah jingga apabila elektrik dialirkan.'],
    ],
    ['**Neon** glows brightly (red-orange) when electricity passes through it, so it is used in **advertising lights**.', '**Neon** bercahaya terang (merah jingga) apabila elektrik dialirkan, jadi ia digunakan dalam **lampu iklan**.']),

  q('b4_52', '4.3', 'advance', ['4.3 Argon in Light Bulbs', '4.3 Argon dalam Mentol'],
    ['Why is **argon** used to fill filament light bulbs?', 'Mengapakah **argon** digunakan untuk mengisi mentol berfilamen?'],
    [
      ['It is inert, so the hot filament does not react and burn out', 'Ia lengai, jadi filamen panas tidak bertindak balas dan terbakar'],
      ['It makes the bulb lighter', 'Ia menjadikan mentol lebih ringan'],
      ['It glows brightly by itself', 'Ia bercahaya terang dengan sendirinya'],
      ['It conducts electricity well', 'Ia mengkonduksi elektrik dengan baik'],
    ],
    [
      ['The tungsten filament gets extremely hot.', 'Filamen tungsten menjadi sangat panas.'],
      ['In air, the hot filament would react with oxygen.', 'Dalam udara, filamen panas akan bertindak balas dengan oksigen.'],
    ],
    ['Argon is **inert**. It does not react with the very hot **tungsten filament**, so the filament is not oxidised and the bulb lasts longer.', 'Argon **lengai**. Ia tidak bertindak balas dengan **filamen tungsten** yang sangat panas, jadi filamen tidak teroksida dan mentol tahan lebih lama.']),

  q('b4_53', '4.3', 'refresh', ['4.3 Radon in Medicine', '4.3 Radon dalam Perubatan'],
    ['Which noble gas is **radioactive** and used to treat cancer?', 'Gas adi manakah **radioaktif** dan digunakan untuk merawat kanser?'],
    [
      ['Radon', 'Radon'],
      ['Neon', 'Neon'],
      ['Helium', 'Helium'],
      ['Argon', 'Argon'],
    ],
    [
      ['It is the heaviest noble gas.', 'Ia ialah gas adi paling berat.'],
      ['Its radiation can destroy cancer cells.', 'Sinarannya boleh memusnahkan sel kanser.'],
    ],
    ['**Radon** is radioactive. Its radiation is used in **radiotherapy** to destroy cancer cells.', '**Radon** ialah gas radioaktif. Sinarannya digunakan dalam **radioterapi** untuk memusnahkan sel kanser.']),

  q('b4_54', '4.3', 'refresh', ['4.3 Xenon', '4.3 Xenon'],
    ['Xenon is used in…', 'Xenon digunakan dalam…'],
    [
      ['car headlights and camera flash lamps', 'lampu hadapan kereta dan lampu kilat kamera'],
      ['weather balloons', 'belon kaji cuaca'],
      ['treating cancer', 'merawat kanser'],
      ['making fertilisers', 'membuat baja'],
    ],
    [
      ['Xenon gives a very bright, white light.', 'Xenon menghasilkan cahaya putih yang sangat terang.'],
      ['Helium is for balloons and radon for cancer.', 'Helium untuk belon dan radon untuk kanser.'],
    ],
    ['**Xenon** produces a very bright white light, so it is used in **car headlights and photographic flash lamps**.', '**Xenon** menghasilkan cahaya putih yang sangat terang, jadi ia digunakan dalam **lampu hadapan kereta dan lampu kilat fotografi**.']),

  q('b4_55', '4.3', 'refresh', ['4.3 Krypton', '4.3 Kripton'],
    ['**Krypton** is used in…', '**Kripton** digunakan dalam…'],
    [
      ['lasers, such as those used to repair the retina of the eye', 'laser, seperti yang digunakan untuk membaiki retina mata'],
      ['airships', 'kapal udara'],
      ['filling car tyres', 'mengisi tayar kereta'],
      ['making plastics', 'membuat plastik'],
    ],
    [
      ['Krypton gives a strong, focused light.', 'Kripton menghasilkan cahaya yang kuat dan fokus.'],
      ['It is used in medicine for eye surgery.', 'Ia digunakan dalam perubatan untuk pembedahan mata.'],
    ],
    ['Krypton is used in **lasers**, for example to repair the **retina** of the eye, and in some bright lamps.', 'Kripton digunakan dalam **laser**, contohnya untuk membaiki **retina** mata, dan dalam sesetengah lampu terang.']),

  q('b4_56', '4.3', 'advance', ['4.3 Argon in Welding', '4.3 Argon dalam Kimpalan'],
    ['Argon is blown over metals during **welding**. Why?', 'Argon dialirkan ke atas logam semasa **kimpalan**. Mengapa?'],
    [
      ['It keeps oxygen away so the hot metal does not oxidise', 'Ia menghalang oksigen supaya logam panas tidak teroksida'],
      ['It makes the flame hotter', 'Ia menjadikan nyalaan lebih panas'],
      ['It reacts with the metal to join it', 'Ia bertindak balas dengan logam untuk menyambungnya'],
      ['It cools the metal down quickly', 'Ia menyejukkan logam dengan cepat'],
    ],
    [
      ['Hot metals react easily with oxygen in air.', 'Logam panas mudah bertindak balas dengan oksigen di udara.'],
      ['Argon itself does not react.', 'Argon sendiri tidak bertindak balas.'],
    ],
    ['Argon is **inert**, so it forms a protective layer that **keeps oxygen away** from the hot metal and stops it from oxidising during welding.', 'Argon **lengai**, jadi ia membentuk lapisan pelindung yang **menghalang oksigen** daripada logam panas dan mengelakkan pengoksidaan semasa kimpalan.']),

  q('b4_57', '4.3', 'refresh', ['4.3 Argon\'s Electron Arrangement', '4.3 Susunan Elektron Argon'],
    ['**Diagram 1** shows the electron arrangement of an argon atom. What does it show?', '**Rajah 1** menunjukkan susunan elektron atom argon. Apakah yang ditunjukkan?'],
    [
      ['A stable octet, so argon does not react', 'Oktet yang stabil, jadi argon tidak bertindak balas'],
      ['A duplet, so argon reacts easily', 'Duplet, jadi argon mudah bertindak balas'],
      ['One valence electron, so argon is a metal', 'Satu elektron valens, jadi argon ialah logam'],
      ['Seven valence electrons, so argon forms Ar⁻', 'Tujuh elektron valens, jadi argon membentuk Ar⁻'],
    ],
    [
      ['Count the electrons in the outer shell.', 'Kira elektron di petala luar.'],
      ['Argon is 2.8.8.', 'Argon ialah 2.8.8.'],
    ],
    ['Argon is **2.8.8**: its outer shell has **8 electrons**, a stable **octet**. It does not need to lose, gain or share electrons, so it is unreactive.', 'Argon ialah **2.8.8**: petala luarnya ada **8 elektron**, **oktet** yang stabil. Ia tidak perlu melepas, menerima atau berkongsi elektron, jadi ia tidak reaktif.'],
    { figure: { kind: 'shells', items: [{ sym: 'Ar', shells: [2, 8, 8] }] } }),

  q('b4_58', '4.3', 'refresh', ['4.3 Properties of Noble Gases', '4.3 Sifat Gas Adi'],
    ['Which is a property of noble gases?', 'Manakah sifat gas adi?'],
    [
      ['They are poor conductors of heat and electricity', 'Ia konduktor haba dan elektrik yang lemah'],
      ['They have high melting points', 'Ia mempunyai takat lebur yang tinggi'],
      ['They are coloured', 'Ia berwarna'],
      ['They dissolve well in water to form acids', 'Ia mudah larut dalam air membentuk asid'],
    ],
    [
      ['They are non-metal gases made of single atoms.', 'Ia gas bukan logam yang terdiri daripada atom tunggal.'],
      ['They have no free electrons or ions.', 'Ia tiada elektron atau ion bebas.'],
    ],
    ['Noble gases are colourless, have very low melting and boiling points, are insoluble in water and are **poor conductors of heat and electricity**.', 'Gas adi tidak berwarna, takat lebur dan takat didih sangat rendah, tidak larut dalam air dan merupakan **konduktor haba dan elektrik yang lemah**.']),

  q('b4_59', '4.3', 'advance', ['4.3 Predicting a Noble Gas', '4.3 Meramal Gas Adi'],
    ['Krypton is below argon in Group 18. Compared with argon, krypton has…', 'Kripton berada di bawah argon dalam Kumpulan 18. Berbanding argon, kripton mempunyai…'],
    [
      ['a higher boiling point', 'takat didih yang lebih tinggi'],
      ['a smaller atomic size', 'saiz atom yang lebih kecil'],
      ['higher reactivity with water', 'kereaktifan lebih tinggi dengan air'],
      ['fewer shells', 'bilangan petala yang lebih sedikit'],
    ],
    [
      ['Down Group 18, atoms get bigger.', 'Menuruni Kumpulan 18, atom menjadi lebih besar.'],
      ['Bigger atoms attract each other more strongly.', 'Atom lebih besar saling menarik dengan lebih kuat.'],
    ],
    ['Krypton has more shells, so its atoms are **bigger** and the forces between them are stronger: it has a **higher boiling point** than argon. Both stay unreactive.', 'Kripton ada lebih banyak petala, jadi atomnya **lebih besar** dan daya antara atom lebih kuat: **takat didihnya lebih tinggi** daripada argon. Kedua-duanya kekal tidak reaktif.']),

  /* ======================= 4.4 Group 1 ======================= */
  q('b4_60', '4.4', 'refresh', ['4.4 Valence Electrons', '4.4 Elektron Valens'],
    ['How many **valence electrons** does a Group 1 atom have?', 'Berapakah **elektron valens** atom Kumpulan 1?'],
    ['1', '2', '7', '8'],
    [
      ['The group number tells you for Groups 1 and 2.', 'Nombor kumpulan memberitahu jawapannya bagi Kumpulan 1 dan 2.'],
      ['Sodium is 2.8.1.', 'Natrium ialah 2.8.1.'],
    ],
    ['Group 1 atoms all have **1 valence electron**, which they release easily to form M⁺ ions. That is why they have similar chemical properties.', 'Semua atom Kumpulan 1 ada **1 elektron valens**, yang mudah dilepaskan membentuk ion M⁺. Sebab itu sifat kimianya serupa.']),

  q('b4_61', '4.4', 'refresh', ['4.4 Physical Properties', '4.4 Sifat Fizik'],
    ['Which is a physical property of Group 1 metals?', 'Manakah sifat fizik logam Kumpulan 1?'],
    [
      ['They are soft and can be cut with a knife', 'Ia lembut dan boleh dipotong dengan pisau'],
      ['They have very high melting points', 'Ia mempunyai takat lebur yang sangat tinggi'],
      ['They are very dense', 'Ia sangat tumpat'],
      ['They do not conduct electricity', 'Ia tidak mengkonduksi elektrik'],
    ],
    [
      ['Sodium floats on water.', 'Natrium terapung di atas air.'],
      ['Their metallic bonds are weak compared with most metals.', 'Ikatan logamnya lemah berbanding kebanyakan logam.'],
    ],
    ['Group 1 metals are **soft** (cut with a knife), have **low density** (Li, Na, K float on water) and **low melting points**. Like all metals they conduct electricity.', 'Logam Kumpulan 1 **lembut** (boleh dipotong dengan pisau), **ketumpatan rendah** (Li, Na, K terapung di atas air) dan **takat lebur rendah**. Seperti semua logam, ia mengkonduksi elektrik.']),

  q('b4_62', '4.4', 'refresh', ['4.4 Melting Point Down Group 1', '4.4 Takat Lebur Menuruni Kumpulan 1'],
    ['How does the **melting point** change going down Group 1?', 'Bagaimanakah **takat lebur** berubah menuruni Kumpulan 1?'],
    [
      ['It decreases', 'Berkurang'],
      ['It increases', 'Bertambah'],
      ['It stays the same', 'Tidak berubah'],
      ['It increases, then decreases', 'Bertambah, kemudian berkurang'],
    ],
    [
      ['Bigger atoms have weaker metallic bonds.', 'Atom lebih besar mempunyai ikatan logam yang lebih lemah.'],
      ['Caesium melts on a hot day (about 28 °C).', 'Sesium melebur pada hari panas (kira-kira 28 °C).'],
    ],
    ['Down Group 1 the atoms get bigger, so the **metallic bonding gets weaker** and the **melting point decreases** (Li 181 °C, Na 98 °C, K 63 °C).', 'Menuruni Kumpulan 1 atom menjadi lebih besar, jadi **ikatan logam semakin lemah** dan **takat lebur berkurang** (Li 181 °C, Na 98 °C, K 63 °C).']),

  q('b4_63', '4.4', 'refresh', ['4.4 Storing Group 1 Metals', '4.4 Penyimpanan Logam Kumpulan 1'],
    ['Why are sodium and potassium stored in **paraffin oil**?', 'Mengapakah natrium dan kalium disimpan dalam **minyak parafin**?'],
    [
      ['To stop them reacting with oxygen and water vapour in the air', 'Untuk menghalang tindak balas dengan oksigen dan wap air di udara'],
      ['To keep them soft', 'Untuk mengekalkannya lembut'],
      ['Because they dissolve in paraffin oil', 'Kerana ia larut dalam minyak parafin'],
      ['To make them conduct electricity', 'Untuk menjadikannya mengkonduksi elektrik'],
    ],
    [
      ['Group 1 metals are very reactive.', 'Logam Kumpulan 1 sangat reaktif.'],
      ['Paraffin oil does not react with them and contains no water.', 'Minyak parafin tidak bertindak balas dengannya dan tiada air.'],
    ],
    ['Group 1 metals react quickly with **oxygen and water vapour** in air. Keeping them under paraffin oil keeps the air out.', 'Logam Kumpulan 1 bertindak balas dengan cepat dengan **oksigen dan wap air** di udara. Menyimpannya dalam minyak parafin menghalang udara.']),

  q('b4_64', '4.4', 'refresh', ['4.4 Sodium in Oxygen', '4.4 Natrium dalam Oksigen'],
    ['What is formed when sodium burns in oxygen?', 'Apakah yang terbentuk apabila natrium terbakar dalam oksigen?'],
    [
      ['Sodium oxide, a white solid', 'Natrium oksida, pepejal putih'],
      ['Sodium hydroxide solution', 'Larutan natrium hidroksida'],
      ['Sodium chloride', 'Natrium klorida'],
      ['Hydrogen gas', 'Gas hidrogen'],
    ],
    [
      ['Metal + oxygen → metal oxide.', 'Logam + oksigen → oksida logam.'],
      ['`4Na + O₂ → 2Na₂O`', '`4Na + O₂ → 2Na₂O`'],
    ],
    ['`4Na + O₂ → 2Na₂O`. Sodium burns with a bright **yellow flame** to form **sodium oxide**, a white solid.', '`4Na + O₂ → 2Na₂O`. Natrium terbakar dengan **nyalaan kuning** terang membentuk **natrium oksida**, pepejal putih.']),

  q('b4_65', '4.4', 'advance', ['4.4 Oxide in Water', '4.4 Oksida dalam Air'],
    ['Sodium oxide is dissolved in water. What kind of solution forms?', 'Natrium oksida dilarutkan dalam air. Apakah jenis larutan yang terbentuk?'],
    [
      ['An alkaline solution of sodium hydroxide', 'Larutan beralkali natrium hidroksida'],
      ['An acidic solution', 'Larutan berasid'],
      ['A neutral salt solution', 'Larutan garam neutral'],
      ['No solution; it does not dissolve', 'Tiada larutan; ia tidak larut'],
    ],
    [
      ['Group 1 metal oxides are **basic** oxides.', 'Oksida logam Kumpulan 1 ialah oksida **bes**.'],
      ['`Na₂O + H₂O → 2NaOH`', '`Na₂O + H₂O → 2NaOH`'],
    ],
    ['`Na₂O + H₂O → 2NaOH`. Group 1 oxides dissolve in water to form **alkaline** hydroxide solutions (pH above 7).', '`Na₂O + H₂O → 2NaOH`. Oksida Kumpulan 1 larut dalam air membentuk larutan hidroksida **beralkali** (pH melebihi 7).']),

  q('b4_66', '4.4', 'refresh', ['4.4 Potassium and Water', '4.4 Kalium dan Air'],
    ['What are the products when potassium reacts with water?', 'Apakah hasil tindak balas kalium dengan air?'],
    [
      ['Potassium hydroxide and hydrogen gas', 'Kalium hidroksida dan gas hidrogen'],
      ['Potassium oxide and oxygen gas', 'Kalium oksida dan gas oksigen'],
      ['Potassium hydroxide and oxygen gas', 'Kalium hidroksida dan gas oksigen'],
      ['Potassium chloride and water', 'Kalium klorida dan air'],
    ],
    [
      ['Group 1 metal + water → alkali + a gas.', 'Logam Kumpulan 1 + air → alkali + suatu gas.'],
      ['The gas burns with a "pop".', 'Gas itu terbakar dengan bunyi "pop".'],
    ],
    ['`2K + 2H₂O → 2KOH + H₂`. Potassium forms **potassium hydroxide** (an alkali) and **hydrogen gas**.', '`2K + 2H₂O → 2KOH + H₂`. Kalium membentuk **kalium hidroksida** (alkali) dan **gas hidrogen**.']),

  q('b4_67', '4.4', 'refresh', ['4.4 Testing the Gas', '4.4 Ujian Gas'],
    ['Lithium reacts with water and a gas is collected. How can you confirm the gas?', 'Litium bertindak balas dengan air dan suatu gas dikumpul. Bagaimanakah anda mengesahkan gas itu?'],
    [
      ['A lighted splinter gives a "pop" sound: hydrogen', 'Kayu uji menyala menghasilkan bunyi "pop": hidrogen'],
      ['A glowing splinter relights: oxygen', 'Kayu uji berbara menyala semula: oksigen'],
      ['Limewater turns chalky: carbon dioxide', 'Air kapur menjadi keruh: karbon dioksida'],
      ['Moist red litmus turns blue: ammonia', 'Litmus merah lembap menjadi biru: ammonia'],
    ],
    [
      ['Group 1 metals with water always give the same gas.', 'Logam Kumpulan 1 dengan air sentiasa menghasilkan gas yang sama.'],
      ['`2Li + 2H₂O → 2LiOH + H₂`', '`2Li + 2H₂O → 2LiOH + H₂`'],
    ],
    ['The gas is **hydrogen**. A **lighted splinter** placed at the mouth of the tube gives a **"pop" sound**.', 'Gas itu **hidrogen**. **Kayu uji menyala** yang didekatkan ke mulut tabung menghasilkan **bunyi "pop"**.']),

  q('b4_68', '4.4', 'refresh', ['4.4 Sodium and Chlorine', '4.4 Natrium dan Klorin'],
    ['Hot sodium is placed in a gas jar of chlorine. What is formed?', 'Natrium panas dimasukkan ke dalam balang gas klorin. Apakah yang terbentuk?'],
    [
      ['A white solid, sodium chloride', 'Pepejal putih, natrium klorida'],
      ['A green gas, sodium chlorate', 'Gas hijau, natrium klorat'],
      ['A brown solid, sodium oxide', 'Pepejal perang, natrium oksida'],
      ['A colourless liquid, sodium hydroxide', 'Cecair tidak berwarna, natrium hidroksida'],
    ],
    [
      ['Metal + chlorine → metal chloride.', 'Logam + klorin → klorida logam.'],
      ['`2Na + Cl₂ → 2NaCl`', '`2Na + Cl₂ → 2NaCl`'],
    ],
    ['`2Na + Cl₂ → 2NaCl`. Sodium burns brightly in chlorine to form **sodium chloride**, a **white solid**.', '`2Na + Cl₂ → 2NaCl`. Natrium terbakar dengan terang dalam klorin membentuk **natrium klorida**, **pepejal putih**.']),

  q('b4_69', '4.4', 'refresh', ['4.4 Most Reactive', '4.4 Paling Reaktif'],
    ['Which metal reacts **most vigorously** with water?', 'Logam manakah bertindak balas **paling cergas** dengan air?'],
    [
      ['Potassium', 'Kalium'],
      ['Sodium', 'Natrium'],
      ['Lithium', 'Litium'],
      ['Magnesium', 'Magnesium'],
    ],
    [
      ['Reactivity in Group 1 increases going **down**.', 'Kereaktifan dalam Kumpulan 1 bertambah **menuruni** kumpulan.'],
      ['Li is above Na, which is above K.', 'Li di atas Na, dan Na di atas K.'],
    ],
    ['**Potassium** is lowest of these in Group 1. Its valence electron is furthest from the nucleus, so it is released most easily. Magnesium (Group 2) reacts only slowly with cold water.', '**Kalium** paling bawah antara ini dalam Kumpulan 1. Elektron valensnya paling jauh dari nukleus, jadi paling mudah dilepaskan. Magnesium (Kumpulan 2) bertindak balas perlahan dengan air sejuk.']),

  q('b4_70', '4.4', 'advance', ['4.4 Predicting Rubidium', '4.4 Meramal Rubidium'],
    ['Rubidium is below potassium in Group 1. How does rubidium react with water?', 'Rubidium berada di bawah kalium dalam Kumpulan 1. Bagaimanakah rubidium bertindak balas dengan air?'],
    [
      ['More vigorously than potassium, even explosively', 'Lebih cergas daripada kalium, malah meletup'],
      ['Less vigorously than lithium', 'Kurang cergas daripada litium'],
      ['It does not react with water', 'Ia tidak bertindak balas dengan air'],
      ['It reacts to form an acid', 'Ia bertindak balas membentuk asid'],
    ],
    [
      ['Follow the trend down the group.', 'Ikut corak menuruni kumpulan.'],
      ['Larger atom → valence electron released even more easily.', 'Atom lebih besar → elektron valens lebih mudah dilepaskan.'],
    ],
    ['Rubidium has a **larger atom** than potassium, so it releases its valence electron more easily and reacts **more vigorously** (explosively), forming RbOH, an alkali, and H₂.', 'Rubidium mempunyai **atom lebih besar** daripada kalium, jadi elektron valens lebih mudah dilepaskan dan bertindak balas **lebih cergas** (meletup), membentuk RbOH, iaitu alkali, dan H₂.']),

  q('b4_71', '4.4', 'refresh', ['4.4 Safety', '4.4 Langkah Keselamatan'],
    ['Which is a correct safety precaution when handling potassium?', 'Manakah langkah keselamatan yang betul semasa mengendalikan kalium?'],
    [
      ['Use forceps and a very small piece, and wear safety goggles', 'Gunakan forseps dan ketulan yang sangat kecil, serta pakai gogal keselamatan'],
      ['Hold it in your hand to cut it', 'Pegang dengan tangan untuk memotongnya'],
      ['Wash it with water before use', 'Basuh dengan air sebelum digunakan'],
      ['Use a large piece so the reaction is easy to see', 'Gunakan ketulan besar supaya tindak balas mudah dilihat'],
    ],
    [
      ['Potassium reacts with the moisture on your skin.', 'Kalium bertindak balas dengan kelembapan pada kulit.'],
      ['The reaction with water can be violent.', 'Tindak balas dengan air boleh menjadi ganas.'],
    ],
    ['Potassium reacts violently with water, even moisture on skin. Handle it with **forceps**, use only a **small piece**, and wear **safety goggles**.', 'Kalium bertindak balas dengan ganas dengan air, termasuk kelembapan kulit. Kendalikan dengan **forseps**, gunakan **ketulan kecil** sahaja dan pakai **gogal keselamatan**.']),

  q('b4_72', '4.4', 'refresh', ['4.4 Ion Formed', '4.4 Ion yang Terbentuk'],
    ['When a Group 1 metal M reacts, which ion does it form?', 'Apabila logam Kumpulan 1, M bertindak balas, ion apakah yang terbentuk?'],
    ['M⁺', 'M²⁺', 'M⁻', 'M²⁻'],
    [
      ['It has 1 valence electron.', 'Ia ada 1 elektron valens.'],
      ['Losing 1 electron gives a +1 charge.', 'Kehilangan 1 elektron memberi cas +1.'],
    ],
    ['A Group 1 atom **loses its 1 valence electron** to reach a stable arrangement, forming an **M⁺** ion (e.g. Na⁺, K⁺).', 'Atom Kumpulan 1 **melepaskan 1 elektron valens** untuk mencapai susunan stabil, membentuk ion **M⁺** (cth. Na⁺, K⁺).']),

  q('b4_73', '4.4', 'refresh', ['4.4 Flame Colour', '4.4 Warna Nyalaan'],
    ['Which Group 1 metal burns with a **yellow** flame?', 'Logam Kumpulan 1 manakah terbakar dengan nyalaan **kuning**?'],
    [
      ['Sodium', 'Natrium'],
      ['Potassium', 'Kalium'],
      ['Lithium', 'Litium'],
      ['Rubidium', 'Rubidium'],
    ],
    [
      ['Street lamps that glow yellow contain this element.', 'Lampu jalan yang bercahaya kuning mengandungi unsur ini.'],
      ['Lithium gives red and potassium gives lilac.', 'Litium memberi merah dan kalium memberi ungu.'],
    ],
    ['**Sodium** burns with a bright **yellow** flame. Lithium burns with a **red** flame and potassium with a **lilac (purple)** flame.', '**Natrium** terbakar dengan nyalaan **kuning** terang. Litium terbakar dengan nyalaan **merah** dan kalium dengan nyalaan **ungu**.']),

  q('b4_74', '4.4', 'advance', ['4.4 pH of the Solution', '4.4 pH Larutan'],
    ['Potassium reacts with water, and the pH of the solution is measured, as in **Diagram 1**. What does the reading show?', 'Kalium bertindak balas dengan air, dan pH larutan diukur seperti dalam **Rajah 1**. Apakah yang ditunjukkan oleh bacaan itu?'],
    [
      ['An alkali, potassium hydroxide, has formed', 'Alkali, kalium hidroksida, telah terbentuk'],
      ['An acid has formed', 'Asid telah terbentuk'],
      ['The solution is neutral', 'Larutan itu neutral'],
      ['Potassium did not react', 'Kalium tidak bertindak balas'],
    ],
    [
      ['pH above 7 means alkaline.', 'pH melebihi 7 bermaksud beralkali.'],
      ['`2K + 2H₂O → 2KOH + H₂`', '`2K + 2H₂O → 2KOH + H₂`'],
    ],
    ['A pH of **13** shows a strongly **alkaline** solution: **potassium hydroxide, KOH**, has formed. All Group 1 metals form alkaline hydroxides with water.', 'pH **13** menunjukkan larutan **beralkali** kuat: **kalium hidroksida, KOH**, telah terbentuk. Semua logam Kumpulan 1 membentuk hidroksida beralkali dengan air.'],
    { figure: { kind: 'beakers', items: [{ reading: 'pH 13', label: L('Solution formed', 'Larutan terbentuk') }] } }),
])

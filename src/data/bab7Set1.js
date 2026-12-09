import { L } from './dsl.js'
import { q, AX, rise, timeTable, U, v } from './bab7q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 7 — OBJECTIVE SET 1 (whole chapter, SPM style)
   b7_1 – b7_14 · 7.1: 4 · 7.2: 4 · 7.3: 3 · 7.4: 3
   Calculations carry `math` (formula) and `work` (steps): the "Show answer" walkthrough plays them.
   ================================================================ */

const AVG = L('Average rate = {total volume of gas}/{time taken}', 'Kadar purata = {jumlah isi padu gas}/{masa yang diambil}')
const TAN = L('Rate at time t = gradient of tangent = {ΔV}/{Δt}', 'Kadar pada masa t = kecerunan tangen = {ΔV}/{Δt}')

export const BAB7_SET1 = Object.fromEntries([
  /* ---------- 7.1 ---------- */
  q('b7_1', '7.1', 'refresh', ['7.1 Fast and Slow Reactions', '7.1 Tindak Balas Cepat dan Perlahan'],
    ['**Table 1** lists four reactions that happen around us. Which reactions are **slow** reactions?', '**Jadual 1** menyenaraikan empat tindak balas yang berlaku di sekeliling kita. Tindak balas yang manakah tindak balas **perlahan**?'],
    [['Q and R', 'Q dan R'], ['P and S', 'P dan S'], ['P and Q', 'P dan Q'], ['R and S', 'R dan S']],
    [
      ['A slow reaction takes hours, days or even years to finish.', 'Tindak balas perlahan mengambil masa berjam-jam, berhari-hari atau bertahun-tahun.'],
      ['Burning and striking a match are over in seconds.', 'Pembakaran dan nyalaan mancis selesai dalam beberapa saat.'],
    ],
    ['**Rusting** of iron and **photosynthesis** are slow. Burning fireworks and striking a match are fast reactions.', '**Pengaratan** besi dan **fotosintesis** adalah perlahan. Pembakaran bunga api dan nyalaan mancis ialah tindak balas cepat.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Label', 'Label'), L('Reaction', 'Tindak balas')],
        rows: [
          ['P', L('Burning of fireworks', 'Pembakaran bunga api')],
          ['Q', L('Rusting of an iron fence', 'Pengaratan pagar besi')],
          ['R', L('Photosynthesis in leaves', 'Fotosintesis dalam daun')],
          ['S', L('Striking a match', 'Nyalaan mancis')],
        ],
      },
    }),

  q('b7_2', '7.1', 'refresh', ['7.1 Observable Changes', '7.1 Perubahan yang Boleh Diperhatikan'],
    ['**Diagram 1** shows the reaction between nitric acid and marble chips, CaCO₃. Which change is measured to find the rate of this reaction?', '**Rajah 1** menunjukkan tindak balas antara asid nitrik dengan ketulan marmar, CaCO₃. Perubahan yang manakah diukur untuk menentukan kadar tindak balas ini?'],
    [
      ['Decrease in mass of the flask and its contents per unit time', 'Pengurangan jisim kelalang dan kandungannya per unit masa'],
      ['Increase in volume of gas collected in a burette', 'Pertambahan isi padu gas yang dikumpul di dalam buret'],
      ['Time taken for the mark X to disappear', 'Masa yang diambil untuk tanda X tidak kelihatan'],
      ['Increase in temperature of the acid', 'Pertambahan suhu asid'],
    ],
    [
      ['The flask is sitting on an electronic balance.', 'Kelalang diletakkan di atas penimbang elektronik.'],
      ['Carbon dioxide escapes through the cotton wool.', 'Karbon dioksida terlepas melalui kapas.'],
    ],
    ['CO₂ escapes through the loose cotton wool, so the **mass falls** as the reaction goes on. The balance reading is taken every 30 s (Activity 7.1).', 'CO₂ terlepas melalui kapas yang longgar, jadi **jisim berkurang** semasa tindak balas berlaku. Bacaan penimbang dicatat setiap 30 s (Aktiviti 7.1).'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'balance',
        reading: '215.40 g',
        liquid: [L('Nitric acid,', 'Asid nitrik,'), 'HNO₃'],
        solid: [L('Marble chips,', 'Ketulan marmar,'), 'CaCO₃'],
      },
    }),

  q('b7_3', '7.1', 'advance', ['7.1 Average Rate', '7.1 Kadar Tindak Balas Purata'],
    ['Excess calcium carbonate is added to dilute hydrochloric acid. **Table 1** shows the volume of carbon dioxide collected. What is the **average rate for the whole reaction**?', 'Kalsium karbonat berlebihan ditambah ke dalam asid hidroklorik cair. **Jadual 1** menunjukkan isi padu karbon dioksida yang dikumpul. Berapakah **kadar tindak balas purata bagi keseluruhan tindak balas**?'],
    [v('11.0', U.cm3min), v('8.25', U.cm3min), v('12.6', U.cm3min), v('3.0', U.cm3min)],
    [
      ['Find the time when the volume stops changing.', 'Cari masa apabila isi padu tidak lagi berubah.'],
      ['The reaction stops at 6 minutes, not at 8 minutes.', 'Tindak balas berhenti pada minit ke-6, bukan minit ke-8.'],
      ['Divide the total volume by the time the reaction took.', 'Bahagikan jumlah isi padu dengan masa tindak balas.'],
    ],
    ['The volume reaches **66 cm³ at 6 min** and then stays the same, so the reaction stopped at 6 min. Average rate = 66 ÷ 6 = **11.0 cm³ min⁻¹**.', 'Isi padu mencapai **66 cm³ pada minit ke-6** dan kemudian tidak berubah, jadi tindak balas berhenti pada minit ke-6. Kadar purata = 66 ÷ 6 = **11.0 cm³ minit⁻¹**.'],
    {
      figure: timeTable(AX.min, [0, 1, 2, 3, 4, 5, 6, 7, 8], AX.co2, [0, 22, 38, 50, 58, 63, 66, 66, 66]),
      math: [{ expr: AVG }],
      work: [
        { label: L('Reaction stops', 'Tindak balas berhenti'), expr: L('t = 6 min (volume stays at 66 cm³)', 't = 6 minit (isi padu kekal 66 cm³)') },
        { expr: L('Average rate = {66 cm³}/{6 min}', 'Kadar purata = {66 cm³}/{6 minit}') },
        { expr: L('= 11.0 cm³ min⁻¹', '= 11.0 cm³ minit⁻¹') },
      ],
    }),

  q('b7_4', '7.1', 'advance', ['7.1 Rate at a Given Time', '7.1 Kadar Tindak Balas pada Masa Tertentu'],
    ['**Diagram 1** shows the volume of gas released against time. A tangent is drawn to the curve at **2 minutes**. It passes through (0 min, 10 cm³) and (4 min, 58 cm³). What is the rate of reaction **at 2 minutes**?', '**Rajah 1** menunjukkan isi padu gas yang terbebas melawan masa. Satu tangen dilukis pada lengkung pada **minit ke-2**. Tangen itu melalui (0 minit, 10 cm³) dan (4 minit, 58 cm³). Berapakah kadar tindak balas **pada minit ke-2**?'],
    [v('12.0', U.cm3min), v('17.0', U.cm3min), v('14.5', U.cm3min), v('24.0', U.cm3min)],
    [
      ['The rate at one moment is the gradient of the tangent, not volume ÷ time.', 'Kadar pada satu ketika ialah kecerunan tangen, bukan isi padu ÷ masa.'],
      ['Gradient = change in volume ÷ change in time, using the two points on the tangent.', 'Kecerunan = perubahan isi padu ÷ perubahan masa, menggunakan dua titik pada tangen.'],
    ],
    ['Gradient = (58 − 10) ÷ (4 − 0) = 48 ÷ 4 = **12.0 cm³ min⁻¹**. 34 ÷ 2 = 17.0 would be the *average* rate for the first 2 minutes.', 'Kecerunan = (58 − 10) ÷ (4 − 0) = 48 ÷ 4 = **12.0 cm³ minit⁻¹**. 34 ÷ 2 = 17.0 ialah kadar *purata* bagi 2 minit pertama.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.min, max: 9, ticks: [1, 2, 3, 4, 5, 6, 7, 8] },
        y: { label: AX.gas, max: 80, ticks: [10, 20, 30, 40, 50, 60, 70] },
        curves: [{ pts: rise(70, 1 / 3, 9, 18) }],
        tangent: { p1: [0, 10], p2: [4, 58], at: [2, 34], tri: true },
      },
      math: [{ expr: TAN }],
      work: [
        { expr: L('ΔV = 58 − 10 = 48 cm³', 'ΔV = 58 − 10 = 48 cm³') },
        { expr: L('Δt = 4 − 0 = 4 min', 'Δt = 4 − 0 = 4 minit') },
        { expr: L('Rate = {48}/{4} = 12.0 cm³ min⁻¹', 'Kadar = {48}/{4} = 12.0 cm³ minit⁻¹') },
      ],
    }),

  /* ---------- 7.2 ---------- */
  q('b7_5', '7.2', 'advance', ['7.2 Concentration', '7.2 Kepekatan'],
    ['In Experiment 7.2, **30.0 cm³** of 0.2 mol dm⁻³ sodium thiosulphate solution is diluted with **15.0 cm³** of distilled water. 5.0 cm³ of sulphuric acid is then added and the flask is placed over a mark X (**Diagram 1**). What is the concentration of the **diluted** sodium thiosulphate solution?', 'Dalam Eksperimen 7.2, **30.0 cm³** larutan natrium tiosulfat 0.2 mol dm⁻³ dicairkan dengan **15.0 cm³** air suling. 5.0 cm³ asid sulfurik kemudian ditambah dan kelalang diletakkan di atas tanda X (**Rajah 1**). Berapakah kepekatan larutan natrium tiosulfat yang telah **dicairkan**?'],
    ['0.133 mol dm⁻³', '0.120 mol dm⁻³', '0.300 mol dm⁻³', '0.400 mol dm⁻³'],
    [
      ['Use M₁V₁ = M₂V₂.', 'Gunakan M₁V₁ = M₂V₂.'],
      ['V₂ is the volume of thiosulphate solution after adding water: 30.0 + 15.0 cm³.', 'V₂ ialah isi padu larutan tiosulfat selepas air ditambah: 30.0 + 15.0 cm³.'],
    ],
    ['M₂ = (0.2 × 30.0) ÷ 45.0 = **0.133 mol dm⁻³**. The acid is not part of V₂; that is why 0.120 (÷ 50.0) is wrong.', 'M₂ = (0.2 × 30.0) ÷ 45.0 = **0.133 mol dm⁻³**. Asid bukan sebahagian daripada V₂; sebab itu 0.120 (÷ 50.0) salah.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'xmark',
        liquid: [L('Na₂S₂O₃ solution', 'Larutan Na₂S₂O₃'), L('+ H₂SO₄', '+ H₂SO₄')],
      },
      math: [{ expr: 'M₁V₁ = M₂V₂' }],
      work: [
        { expr: L('V₂ = 30.0 + 15.0 = 45.0 cm³', 'V₂ = 30.0 + 15.0 = 45.0 cm³') },
        { expr: 'M₂ = {0.2 × 30.0}/{45.0}' },
        { expr: 'M₂ = 0.133 mol dm⁻³' },
      ],
    }),

  q('b7_6', '7.2', 'refresh', ['7.2 Planning a Fair Test', '7.2 Merancang Ujian Adil'],
    ['**Table 1** shows four experiments using 2.0 g of marble, CaCO₃ and 20 cm³ of hydrochloric acid. Which **two** experiments should be compared to study the effect of **temperature** on the rate of reaction?', '**Jadual 1** menunjukkan empat eksperimen yang menggunakan 2.0 g marmar, CaCO₃ dan 20 cm³ asid hidroklorik. **Dua** eksperimen yang manakah perlu dibandingkan untuk mengkaji kesan **suhu** ke atas kadar tindak balas?'],
    [['I and IV', 'I dan IV'], ['I and II', 'I dan II'], ['I and III', 'I dan III'], ['II and IV', 'II dan IV']],
    [
      ['Only ONE variable may change between the two experiments.', 'Hanya SATU pemboleh ubah boleh berubah antara dua eksperimen.'],
      ['Look for the same size of marble and the same acid concentration, but different temperatures.', 'Cari saiz marmar yang sama dan kepekatan asid yang sama, tetapi suhu yang berbeza.'],
    ],
    ['Experiments **I and IV** differ only in temperature (30 °C and 40 °C). I and II differ in size, I and III in concentration, and II and IV in two things.', 'Eksperimen **I dan IV** berbeza dari segi suhu sahaja (30 °C dan 40 °C). I dan II berbeza saiz, I dan III berbeza kepekatan, manakala II dan IV berbeza dua perkara.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Experiment', 'Eksperimen'), L('Marble', 'Marmar'), L('HCl (mol dm⁻³)', 'HCl (mol dm⁻³)'), L('Temperature (°C)', 'Suhu (°C)')],
        rows: [
          ['I', L('Chips', 'Ketulan'), '1.0', '30'],
          ['II', L('Powder', 'Serbuk'), '1.0', '30'],
          ['III', L('Chips', 'Ketulan'), '2.0', '30'],
          ['IV', L('Chips', 'Ketulan'), '1.0', '40'],
        ],
      },
    }),

  q('b7_7', '7.2', 'advance', ['7.2 Size of Reactant', '7.2 Saiz Bahan Tindak Balas'],
    ['**Diagram 1** shows the volume of carbon dioxide against time for two experiments. Experiment I uses **1.0 g of marble chips** and 50 cm³ of 0.5 mol dm⁻³ hydrochloric acid at room temperature. What change to Experiment I gives curve II?', '**Rajah 1** menunjukkan isi padu karbon dioksida melawan masa bagi dua eksperimen. Eksperimen I menggunakan **1.0 g ketulan marmar** dan 50 cm³ asid hidroklorik 0.5 mol dm⁻³ pada suhu bilik. Perubahan yang manakah kepada Eksperimen I menghasilkan lengkung II?'],
    [
      ['Use 1.0 g of marble powder instead of chips', 'Gunakan 1.0 g serbuk marmar menggantikan ketulan'],
      ['Use 100 cm³ of the same hydrochloric acid', 'Gunakan 100 cm³ asid hidroklorik yang sama'],
      ['Use 2.0 g of marble chips', 'Gunakan 2.0 g ketulan marmar'],
      ['Add 50 cm³ of distilled water to the acid', 'Tambah 50 cm³ air suling ke dalam asid'],
    ],
    [
      ['Curve II is steeper but ends at the SAME volume.', 'Lengkung II lebih curam tetapi berakhir pada isi padu yang SAMA.'],
      ['Same final volume means the same amount of marble reacted.', 'Isi padu akhir yang sama bermaksud jumlah marmar yang bertindak balas adalah sama.'],
      ['More acid of the same concentration does not raise the rate.', 'Lebih banyak asid dengan kepekatan yang sama tidak meningkatkan kadar.'],
    ],
    ['**Powder** has a larger total surface area, so the rate is higher. The mass of marble is unchanged, so the same 240 cm³ of CO₂ forms. 2.0 g of marble would give more gas; adding water would slow the reaction.', '**Serbuk** mempunyai jumlah luas permukaan yang lebih besar, jadi kadar lebih tinggi. Jisim marmar tidak berubah, jadi 240 cm³ CO₂ yang sama terbentuk. 2.0 g marmar menghasilkan lebih banyak gas; menambah air melambatkan tindak balas.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.s, max: 330 },
        y: { label: AX.co2, max: 280, ticks: [240] },
        hline: { y: 240 },
        curves: [
          { pts: rise(240, 0.012, 330, 16), label: 'I', at: [200, 196] },
          { pts: rise(240, 0.035, 330, 22), label: 'II', at: [44, 214] },
        ],
      },
    }),

  q('b7_8', '7.2', 'refresh', ['7.2 Presence of a Catalyst', '7.2 Kehadiran Mangkin'],
    ['A student records the volume of oxygen released as hydrogen peroxide decomposes. At the **5th minute**, a spatula of **black powder** is added (**Diagram 1**). What is the black powder, and what is its mass at the end?', 'Seorang murid merekod isi padu oksigen yang terbebas semasa hidrogen peroksida terurai. Pada **minit ke-5**, satu spatula **serbuk hitam** ditambah (**Rajah 1**). Apakah serbuk hitam itu, dan berapakah jisimnya pada akhir tindak balas?'],
    [
      ['A catalyst; its mass at the end is the same as at the start', 'Mangkin; jisimnya pada akhir tindak balas sama seperti pada awal'],
      ['A catalyst; its mass falls because it is used up', 'Mangkin; jisimnya berkurang kerana ia telah digunakan'],
      ['A reactant; it adds extra oxygen to the gas collected', 'Bahan tindak balas; ia menambah oksigen ke dalam gas yang dikumpul'],
      ['A drying agent; it removes water so more gas is collected', 'Agen pengering; ia menyingkirkan air supaya lebih banyak gas dikumpul'],
    ],
    [
      ['The graph becomes much steeper right after the 5th minute.', 'Graf menjadi lebih curam sebaik selepas minit ke-5.'],
      ['A catalyst is not chemically changed at the end of the reaction.', 'Mangkin tidak berubah secara kimia pada akhir tindak balas.'],
    ],
    ['The black powder (manganese(IV) oxide, MnO₂) is a **catalyst**: it speeds up the decomposition and its **mass stays the same**. Filter, dry and weigh it to show this.', 'Serbuk hitam (mangan(IV) oksida, MnO₂) ialah **mangkin**: ia mempercepat penguraian dan **jisimnya tidak berubah**. Turas, keringkan dan timbang untuk membuktikannya.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.min, max: 20, ticks: [5, 10, 15] },
        y: { label: AX.o2, max: 50 },
        curves: [
          { pts: [[0, 0], [5, 8]], line: true },
          { pts: [5, 5.5, 6, 7, 8, 9, 10, 12, 14, 17, 20].map((t) => [t, Math.round((8 + 34 * (1 - Math.exp(-0.5 * (t - 5)))) * 10) / 10]), color: '#13221C' },
        ],
        marks: [{ x: 5, y: 8, label: L('Powder added', 'Serbuk ditambah') }],
      },
    }),

  /* ---------- 7.3 ---------- */
  q('b7_9', '7.3', 'refresh', ['7.3 Catalytic Converter', '7.3 Pengubah Bermangkin'],
    ['**Diagram 1** shows the gases that enter a catalytic converter in a car exhaust. The catalyst is **platinum, Pt**. What leaves the converter as substance **X**?', '**Rajah 1** menunjukkan gas-gas yang memasuki pengubah bermangkin dalam ekzos kereta. Mangkinnya ialah **platinum, Pt**. Apakah yang keluar dari pengubah sebagai bahan **X**?'],
    [
      ['Water, carbon dioxide and nitrogen', 'Air, karbon dioksida dan nitrogen'],
      ['Hydrogen, carbon and nitrogen oxides', 'Hidrogen, karbon dan nitrogen oksida'],
      ['Sulphur dioxide, oxygen and ammonia', 'Sulfur dioksida, oksigen dan ammonia'],
      ['Carbon monoxide, water and platinum', 'Karbon monoksida, air dan platinum'],
    ],
    [
      ['The converter changes pollutants into substances that are safe to release.', 'Pengubah menukarkan bahan pencemar kepada bahan yang selamat dibebaskan.'],
      ['Unburnt hydrocarbons and CO end up as fully oxidised products; NOₓ becomes a gas already in air.', 'Hidrokarbon tak terbakar dan CO menjadi hasil yang teroksida sepenuhnya; NOₓ menjadi gas yang sudah ada dalam udara.'],
    ],
    ['Platinum speeds up the change of CₓHᵧ, CO and NOₓ into **H₂O, CO₂ and N₂** (textbook Diagram 7.18). The platinum itself is not used up.', 'Platinum mempercepat penukaran CₓHᵧ, CO dan NOₓ kepada **H₂O, CO₂ dan N₂** (Rajah 7.18 buku teks). Platinum itu sendiri tidak habis digunakan.'],
    {
      figure: {
        kind: 'flowmap',
        w: 356,
        h: 150,
        nodes: [
          { id: 'a', x: 64, y: 30, w: 120, label: [L('Unburnt', 'Hidrokarbon'), L('hydrocarbon, CₓHᵧ', 'tak terbakar, CₓHᵧ')] },
          { id: 'b', x: 64, y: 78, w: 120, label: [L('Carbon monoxide,', 'Karbon monoksida,'), 'CO'] },
          { id: 'c', x: 64, y: 126, w: 120, label: [L('Nitrogen oxides,', 'Nitrogen oksida,'), 'NOₓ'] },
          { id: 'cc', x: 212, y: 78, w: 100, hi: true, label: [L('Catalytic', 'Pengubah'), L('converter (Pt)', 'bermangkin (Pt)')] },
          { id: 'x', x: 322, y: 78, w: 52, label: ['X'] },
        ],
        edges: [
          { from: 'a', to: 'cc' },
          { from: 'b', to: 'cc' },
          { from: 'c', to: 'cc' },
          { from: 'cc', to: 'x' },
        ],
      },
    }),

  q('b7_10', '7.3', 'advance', ['7.3 Haber Process', '7.3 Proses Haber'],
    ['**Diagram 1** shows the percentage yield of ammonia at different pressures and temperatures. The yield is highest at **350 °C**, yet industry does not use 350 °C. Why?', '**Rajah 1** menunjukkan peratus hasilan ammonia pada tekanan dan suhu yang berlainan. Hasilan paling tinggi pada **350 °C**, tetapi industri tidak menggunakan 350 °C. Mengapa?'],
    [
      ['The rate of reaction is too slow at 350 °C', 'Kadar tindak balas terlalu perlahan pada 350 °C'],
      ['The yield of ammonia is lowest at 350 °C', 'Hasilan ammonia paling rendah pada 350 °C'],
      ['Ammonia decomposes completely at 350 °C', 'Ammonia terurai sepenuhnya pada 350 °C'],
      ['High pressure cannot be used at 350 °C', 'Tekanan tinggi tidak boleh digunakan pada 350 °C'],
    ],
    [
      ['Read the graph: a lower temperature gives a higher yield.', 'Baca graf: suhu yang lebih rendah memberi hasilan yang lebih tinggi.'],
      ['But a lower temperature also changes how fast the ammonia forms.', 'Tetapi suhu yang lebih rendah juga mengubah kelajuan ammonia terbentuk.'],
    ],
    ['At 350 °C the yield is high but the reaction is **too slow**. At 550 °C it is fast but the yield is low. Industry uses an **iron catalyst** at about 450 °C and high pressure as a compromise.', 'Pada 350 °C hasilan tinggi tetapi tindak balas **terlalu perlahan**. Pada 550 °C tindak balas cepat tetapi hasilan rendah. Industri menggunakan **mangkin besi** pada kira-kira 450 °C dan tekanan tinggi sebagai kompromi.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: L('Pressure (atm)', 'Tekanan (atm)'), max: 440, ticks: [100, 200, 300, 400] },
        y: { label: L('% yield of NH₃', '% hasilan NH₃'), max: 75, ticks: [10, 20, 30, 40, 50, 60, 70] },
        curves: [
          { pts: [[0, 0], [50, 22], [100, 34], [200, 50], [300, 60], [400, 66]], label: '350 °C', at: [400, 72] },
          { pts: [[0, 0], [50, 9], [100, 16], [200, 28], [300, 37], [400, 44]], label: '450 °C', at: [400, 50] },
          { pts: [[0, 0], [50, 4], [100, 7], [200, 13], [300, 19], [400, 24]], label: '550 °C', at: [400, 30] },
        ],
      },
    }),

  q('b7_11', '7.3', 'refresh', ['7.3 Storing Food', '7.3 Penyimpanan Makanan'],
    ['Milk kept in a refrigerator stays fresh longer than milk left on a table. Which explanation is correct?', 'Susu yang disimpan di dalam peti sejuk kekal segar lebih lama daripada susu yang dibiarkan di atas meja. Penjelasan yang manakah betul?'],
    [
      ['The low temperature slows down the reactions of the bacteria that spoil the milk', 'Suhu rendah melambatkan tindak balas oleh bakteria yang merosakkan susu'],
      ['The low temperature kills all the bacteria in the milk', 'Suhu rendah membunuh semua bakteria di dalam susu'],
      ['The low temperature raises the activation energy of the reactions', 'Suhu rendah meningkatkan tenaga pengaktifan tindak balas'],
      ['The cold air lowers the concentration of the milk', 'Udara sejuk merendahkan kepekatan susu'],
    ],
    [
      ['Which factor is being changed: size, concentration, temperature or catalyst?', 'Faktor manakah yang diubah: saiz, kepekatan, suhu atau mangkin?'],
      ['Cooling slows decay; it does not stop it completely.', 'Penyejukan melambatkan pereputan; ia tidak menghentikannya sepenuhnya.'],
    ],
    ['A **low temperature** slows the growth of bacteria and the reactions that spoil food. It does not kill all of them, and the activation energy does not change.', '**Suhu rendah** melambatkan pembiakan bakteria dan tindak balas yang merosakkan makanan. Ia tidak membunuh semua bakteria, dan tenaga pengaktifan tidak berubah.']),

  /* ---------- 7.4 ---------- */
  q('b7_12', '7.4', 'advance', ['7.4 Energy Profile', '7.4 Gambar Rajah Profil Tenaga'],
    ['**Diagram 1** shows the energy profile of a reaction with and without a catalyst. Which arrow shows the **activation energy of the catalysed reaction**?', '**Rajah 1** menunjukkan gambar rajah profil tenaga bagi suatu tindak balas dengan dan tanpa mangkin. Anak panah yang manakah menunjukkan **tenaga pengaktifan tindak balas bermangkin**?'],
    ['Q', 'P', 'R', 'S'],
    [
      ['Activation energy is measured from the reactants level up to the top of the curve.', 'Tenaga pengaktifan diukur dari paras bahan tindak balas hingga ke puncak lengkung.'],
      ['The catalysed path is the lower, dashed curve.', 'Lintasan bermangkin ialah lengkung putus-putus yang lebih rendah.'],
    ],
    ['**Q** runs from the reactants to the top of the lower (catalysed) hump. P is Eₐ without a catalyst, R is ΔH, and S starts from the products, so it is not Eₐ for this reaction.', '**Q** bermula dari bahan tindak balas ke puncak bonggol yang lebih rendah (bermangkin). P ialah Eₐ tanpa mangkin, R ialah ΔH, dan S bermula dari hasil tindak balas, jadi ia bukan Eₐ tindak balas ini.'],
    {
      figure: {
        kind: 'energyprofile',
        exo: true,
        cat: true,
        reactants: L('Reactants', 'Bahan tindak balas'),
        products: L('Products', 'Hasil tindak balas'),
        arrows: [{ kind: 'ea', label: 'P' }, { kind: 'eacat', label: 'Q' }, { kind: 'dh', label: 'R' }, { kind: 'top', label: 'S' }],
      },
    }),

  q('b7_13', '7.4', 'refresh', ['7.4 Concentration and Collisions', '7.4 Kepekatan dan Perlanggaran'],
    ['**Diagram 1** shows the particles of acid in two solutions, X and Y, of the same volume. Magnesium reacts faster in Y. Which explanation is correct?', '**Rajah 1** menunjukkan zarah asid dalam dua larutan, X dan Y, yang sama isi padu. Magnesium bertindak balas lebih cepat dalam Y. Penjelasan yang manakah betul?'],
    [
      ['Y has more particles per unit volume, so the frequency of effective collisions is higher', 'Y mempunyai lebih banyak zarah per unit isi padu, jadi frekuensi perlanggaran berkesan lebih tinggi'],
      ['The particles in Y have more kinetic energy', 'Zarah dalam Y mempunyai lebih banyak tenaga kinetik'],
      ['The activation energy in Y is lower', 'Tenaga pengaktifan dalam Y lebih rendah'],
      ['Every collision in Y has the correct orientation', 'Setiap perlanggaran dalam Y mempunyai orientasi yang betul'],
    ],
    [
      ['Count the particles in each box. Both boxes are the same size.', 'Kira zarah dalam setiap kotak. Kedua-dua kotak sama saiz.'],
      ['More particles in the same space bump into each other more often.', 'Lebih banyak zarah dalam ruang yang sama lebih kerap berlanggar.'],
    ],
    ['Y is more **concentrated**: more particles per unit volume → higher frequency of collisions → higher frequency of **effective** collisions → higher rate.', 'Y lebih **pekat**: lebih banyak zarah per unit isi padu → frekuensi perlanggaran lebih tinggi → frekuensi perlanggaran **berkesan** lebih tinggi → kadar lebih tinggi.'],
    {
      figure: {
        kind: 'particles',
        items: [
          { label: L('X: low concentration', 'X: kepekatan rendah'), n: 7 },
          { label: L('Y: high concentration', 'Y: kepekatan tinggi'), n: 20 },
        ],
      },
    }),

  q('b7_14', '7.4', 'advance', ['7.4 Temperature and Collisions', '7.4 Suhu dan Perlanggaran'],
    ['**Diagram 1** shows the same reacting particles at a low and a high temperature. Which statement best explains why the rate is **higher at the high temperature**?', '**Rajah 1** menunjukkan zarah bahan tindak balas yang sama pada suhu rendah dan suhu tinggi. Pernyataan yang manakah paling baik menerangkan mengapa kadar **lebih tinggi pada suhu tinggi**?'],
    [
      ['More particles have energy equal to or more than the activation energy', 'Lebih banyak zarah mempunyai tenaga yang sama dengan atau melebihi tenaga pengaktifan'],
      ['The activation energy of the reaction becomes lower', 'Tenaga pengaktifan tindak balas menjadi lebih rendah'],
      ['The number of particles per unit volume increases', 'Bilangan zarah per unit isi padu bertambah'],
      ['The total surface area of the particles increases', 'Jumlah luas permukaan zarah bertambah'],
    ],
    [
      ['Same number of particles in both boxes; only their speed differs.', 'Bilangan zarah sama dalam kedua-dua kotak; hanya kelajuannya berbeza.'],
      ['Temperature is a measure of the average kinetic energy of particles.', 'Suhu ialah ukuran purata tenaga kinetik zarah.'],
    ],
    ['A higher temperature gives particles more **kinetic energy**, so **more of them can overcome Eₐ** and the frequency of effective collisions rises. Eₐ itself does not change; only a catalyst lowers it.', 'Suhu lebih tinggi memberi zarah lebih banyak **tenaga kinetik**, jadi **lebih banyak zarah dapat mengatasi Eₐ** dan frekuensi perlanggaran berkesan bertambah. Eₐ tidak berubah; hanya mangkin merendahkannya.'],
    {
      figure: {
        kind: 'particles',
        items: [
          { label: L('Low temperature', 'Suhu rendah'), n: 12, speed: 'slow' },
          { label: L('High temperature', 'Suhu tinggi'), n: 12, speed: 'fast' },
        ],
      },
    }),
])

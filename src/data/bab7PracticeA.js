import { L } from './dsl.js'
import { q, AX, rise, timeTable, U, v } from './bab7q.js'

/* ================================================================
   KSSM KIMIA T4 · BAB 7 — SUBTOPIC PRACTICE, PART A
   7.1 Determining Rate of Reaction (b7_15 – b7_29)
   7.2 Factors Affecting Rate of Reaction (b7_30 – b7_44)
   Never overlaps Objective Set 1 (b7_1 – b7_14).
   ================================================================ */

const AVG = L('Average rate = {change in volume of gas}/{time taken}', 'Kadar purata = {perubahan isi padu gas}/{masa yang diambil}')

/* Textbook Activity 7.3: oxygen from H₂O₂ with MnO₂, read every minute. */
const O2_TABLE = timeTable(AX.min, [0, 1, 2, 3, 4, 5, 6, 7], AX.o2, ['0.0', '22.0', '33.0', '40.5', '45.0', '48.0', '50.0', '50.0'])
/* Textbook Example 1: CO₂ from excess MgCO₃ and H₂SO₄. */
const MGCO3 = [[0, 0], [1, 25], [2, 40], [3, 51], [4, 58], [5, 63], [6, 68], [7, 70], [8, 70], [9, 70], [10, 70]]

export const BAB7_PRACTICE_A = Object.fromEntries([
  /* =================== 7.1 Determining Rate of Reaction =================== */
  q('b7_15', '7.1', 'refresh', ['7.1 Meaning of Rate', '7.1 Maksud Kadar Tindak Balas'],
    ['What is meant by **rate of reaction**?', 'Apakah yang dimaksudkan dengan **kadar tindak balas**?'],
    [
      ['The change in quantity of a reactant or product per unit time', 'Perubahan kuantiti bahan tindak balas atau hasil tindak balas per unit masa'],
      ['The total time taken for a reaction to finish', 'Jumlah masa yang diambil untuk tindak balas selesai'],
      ['The total mass of product formed in a reaction', 'Jumlah jisim hasil tindak balas yang terbentuk'],
      ['The energy needed to start a reaction', 'Tenaga yang diperlukan untuk memulakan tindak balas'],
    ],
    [
      ['A rate always has "per unit time" in it.', 'Kadar sentiasa mengandungi "per unit masa".'],
      ['It can be measured from the reactant used up OR the product formed.', 'Ia boleh diukur daripada bahan tindak balas yang digunakan ATAU hasil yang terbentuk.'],
    ],
    ['Rate of reaction = **change in quantity of reactant or product ÷ time taken** for the change.', 'Kadar tindak balas = **perubahan kuantiti bahan atau hasil tindak balas ÷ masa yang diambil** untuk perubahan itu.']),

  q('b7_16', '7.1', 'refresh', ['7.1 Fast and Slow Reactions', '7.1 Tindak Balas Cepat dan Perlahan'],
    ['Which reaction is a **fast** reaction?', 'Tindak balas yang manakah tindak balas **cepat**?'],
    [
      ['Burning of cooking gas', 'Pembakaran gas memasak'],
      ['Rusting of an iron nail', 'Pengaratan paku besi'],
      ['Fermentation of glucose', 'Penapaian glukosa'],
      ['Decay of a banana', 'Pereputan pisang'],
    ],
    [
      ['Which one is over in a few seconds?', 'Yang manakah selesai dalam beberapa saat?'],
      ['Rusting, fermentation and decay take days.', 'Pengaratan, penapaian dan pereputan mengambil masa berhari-hari.'],
    ],
    ['**Combustion** of gas happens in a moment. Rusting, fermentation and decay of fruit are slow reactions.', '**Pembakaran** gas berlaku dalam sekelip mata. Pengaratan, penapaian dan pereputan buah ialah tindak balas perlahan.']),

  q('b7_17', '7.1', 'refresh', ['7.1 Units of Rate', '7.1 Unit Kadar Tindak Balas'],
    ['Which of these is **not** a unit of rate of reaction?', 'Antara berikut, yang manakah **bukan** unit kadar tindak balas?'],
    ['mol dm⁻³', 'cm³ s⁻¹', L('g min⁻¹', 'g minit⁻¹'), 'mol dm⁻³ s⁻¹'],
    [
      ['A rate unit is a quantity unit divided by a time unit.', 'Unit kadar ialah unit kuantiti dibahagi dengan unit masa.'],
      ['Look for the one with no "s⁻¹" or "min⁻¹".', 'Cari yang tiada "s⁻¹" atau "minit⁻¹".'],
    ],
    ['**mol dm⁻³** is a unit of concentration. A rate unit must include per unit time: g s⁻¹, cm³ s⁻¹ or mol dm⁻³ s⁻¹ (or per minute).', '**mol dm⁻³** ialah unit kepekatan. Unit kadar mesti mengandungi per unit masa: g s⁻¹, cm³ s⁻¹ atau mol dm⁻³ s⁻¹ (atau per minit).']),

  q('b7_18', '7.1', 'advance', ['7.1 Observable Changes', '7.1 Perubahan yang Boleh Diperhatikan'],
    ['Which reaction is matched with a change that can be measured to find its rate?', 'Tindak balas yang manakah dipadankan dengan perubahan yang boleh diukur untuk menentukan kadarnya?'],
    [
      [`2SO₂(g) + O₂(g) → 2SO₃(g) : change in pressure`, `2SO₂(g) + O₂(g) → 2SO₃(g) : perubahan tekanan`],
      [`H⁺(aq) + OH⁻(aq) → H₂O(l) : volume of gas released`, `H⁺(ak) + OH⁻(ak) → H₂O(ce) : isi padu gas terbebas`],
      [`Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) : time for a precipitate to form`, `Mg(p) + 2HCl(ak) → MgCl₂(ak) + H₂(g) : masa untuk mendakan terbentuk`],
      [`AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq) : change in pressure`, `AgNO₃(ak) + NaCl(ak) → AgCl(p) + NaNO₃(ak) : perubahan tekanan`],
    ],
    [
      ['3 mol of gas become 2 mol of gas in the SO₂ reaction.', '3 mol gas menjadi 2 mol gas dalam tindak balas SO₂.'],
      ['Neutralisation gives no gas; it changes the pH.', 'Peneutralan tidak menghasilkan gas; ia mengubah pH.'],
    ],
    ['Fewer gas molecules form, so the **pressure falls** (pressure gauge). Neutralisation is followed by pH, Mg + HCl by gas volume, and AgNO₃ + NaCl by the white precipitate.', 'Bilangan molekul gas berkurang, jadi **tekanan menurun** (tolok tekanan). Peneutralan diikuti melalui pH, Mg + HCl melalui isi padu gas, dan AgNO₃ + NaCl melalui mendakan putih.']),

  q('b7_19', '7.1', 'refresh', ['7.1 Observable Changes', '7.1 Perubahan yang Boleh Diperhatikan'],
    ['**Diagram 1** shows the set-up used to study the reaction between magnesium and hydrochloric acid. What is measured to find the rate of reaction?', '**Rajah 1** menunjukkan susunan radas untuk mengkaji tindak balas antara magnesium dengan asid hidroklorik. Apakah yang diukur untuk menentukan kadar tindak balas?'],
    [
      ['Volume of hydrogen gas collected at regular time intervals', 'Isi padu gas hidrogen yang dikumpul pada selang masa tetap'],
      ['Mass of magnesium chloride formed at the end', 'Jisim magnesium klorida yang terbentuk pada akhir tindak balas'],
      ['Time taken for the solution to turn cloudy', 'Masa yang diambil untuk larutan menjadi keruh'],
      ['Change in colour of the solution', 'Perubahan warna larutan'],
    ],
    [
      ['The gas syringe plunger moves out as gas is made.', 'Omboh picagari gas bergerak keluar apabila gas terhasil.'],
      ['Mg + 2HCl → MgCl₂ + H₂', 'Mg + 2HCl → MgCl₂ + H₂'],
    ],
    ['The **gas syringe** measures the volume of **hydrogen** released. Readings are taken at fixed intervals with a stopwatch.', '**Picagari gas** mengukur isi padu **hidrogen** yang terbebas. Bacaan diambil pada selang masa tetap dengan jam randik.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'syringe',
        liquid: [L('Hydrochloric', 'Asid'), L('acid, HCl', 'hidroklorik, HCl')],
        solid: [L('Magnesium,', 'Magnesium,'), 'Mg'],
      },
    }),

  q('b7_20', '7.1', 'refresh', ['7.1 Precipitate Formation', '7.1 Pembentukan Mendakan'],
    ['Silver nitrate solution is added to sodium chloride solution in a flask placed over a mark X (**Diagram 1**). Why does the mark X slowly disappear from view?', 'Larutan argentum nitrat ditambah kepada larutan natrium klorida di dalam kelalang yang diletakkan di atas tanda X (**Rajah 1**). Mengapakah tanda X perlahan-lahan tidak kelihatan?'],
    [
      ['A white precipitate of silver chloride forms and makes the mixture cloudy', 'Mendakan putih argentum klorida terbentuk dan menyebabkan campuran keruh'],
      ['Bubbles of chlorine gas cover the mark', 'Gelembung gas klorin menutup tanda itu'],
      ['The solution turns blue', 'Larutan bertukar menjadi biru'],
      ['The sodium nitrate formed is a black solid', 'Natrium nitrat yang terbentuk ialah pepejal hitam'],
    ],
    [
      ['Silver chloride is an insoluble salt.', 'Argentum klorida ialah garam tak terlarutkan.'],
      ['AgNO₃ + NaCl → AgCl + NaNO₃', 'AgNO₃ + NaCl → AgCl + NaNO₃'],
    ],
    ['**AgCl** is a white precipitate. As more forms, the mixture turns cloudy until X cannot be seen. The time taken can be used to compare rates.', '**AgCl** ialah mendakan putih. Semakin banyak terbentuk, campuran menjadi keruh sehingga X tidak kelihatan. Masa yang diambil digunakan untuk membandingkan kadar.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'xmark',
        cloudy: true,
        liquid: ['AgNO₃(aq)', L('+ NaCl(aq)', '+ NaCl(ak)')],
      },
    }),

  q('b7_21', '7.1', 'advance', ['7.1 Reading a Burette', '7.1 Membaca Buret'],
    ['In Activity 7.1, zinc reacts with sulphuric acid and the gas is collected in an inverted burette (**Diagram 1**). The water level starts at **50.00 cm³**. After 1.5 minutes the reading is **21.50 cm³**. What volume of hydrogen has been collected?', 'Dalam Aktiviti 7.1, zink bertindak balas dengan asid sulfurik dan gas dikumpul di dalam buret yang ditelangkupkan (**Rajah 1**). Aras air bermula pada **50.00 cm³**. Selepas 1.5 minit bacaan ialah **21.50 cm³**. Berapakah isi padu hidrogen yang telah dikumpul?'],
    ['28.50 cm³', '21.50 cm³', '71.50 cm³', '50.00 cm³'],
    [
      ['Gas pushes the water down, so the reading falls.', 'Gas menolak air ke bawah, jadi bacaan menurun.'],
      ['Volume of gas = initial reading − reading now.', 'Isi padu gas = bacaan awal − bacaan sekarang.'],
    ],
    ['Volume of H₂ = 50.00 − 21.50 = **28.50 cm³**.', 'Isi padu H₂ = 50.00 − 21.50 = **28.50 cm³**.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'burette',
        gas: [L('Hydrogen', 'Gas'), L('gas, H₂', 'hidrogen, H₂')],
        liquid: [L('Sulphuric', 'Asid'), L('acid, H₂SO₄', 'sulfurik, H₂SO₄')],
        solid: [L('Zinc powder, Zn', 'Serbuk zink, Zn')],
        powder: true,
      },
      math: [{ expr: L('Volume of gas = initial reading − final reading', 'Isi padu gas = bacaan awal − bacaan akhir') }],
      work: [{ expr: '50.00 − 21.50 = 28.50 cm³' }],
    }),

  q('b7_22', '7.1', 'refresh', ['7.1 Average Rate', '7.1 Kadar Tindak Balas Purata'],
    ['Hydrogen peroxide decomposes with manganese(IV) oxide as a catalyst. **Table 1** shows the volume of oxygen collected. What is the average rate of reaction in the **first minute**?', 'Hidrogen peroksida terurai dengan mangan(IV) oksida sebagai mangkin. **Jadual 1** menunjukkan isi padu oksigen yang dikumpul. Berapakah kadar tindak balas purata dalam **minit pertama**?'],
    [v('22.0', U.cm3min), v('11.0', U.cm3min), v('33.0', U.cm3min), v('8.33', U.cm3min)],
    [
      ['First minute = from 0 to 1 min.', 'Minit pertama = dari 0 hingga 1 minit.'],
      ['Volume collected in that minute ÷ 1 minute.', 'Isi padu yang dikumpul dalam minit itu ÷ 1 minit.'],
    ],
    ['(22.0 − 0.0) ÷ (1 − 0) = **22.0 cm³ min⁻¹**.', '(22.0 − 0.0) ÷ (1 − 0) = **22.0 cm³ minit⁻¹**.'],
    {
      figure: O2_TABLE,
      math: [{ expr: AVG }],
      work: [{ expr: L('Rate = {22.0 − 0.0}/{1 − 0}', 'Kadar = {22.0 − 0.0}/{1 − 0}') }, { expr: L('= 22.0 cm³ min⁻¹', '= 22.0 cm³ minit⁻¹') }],
    }),

  q('b7_23', '7.1', 'advance', ['7.1 Average Rate', '7.1 Kadar Tindak Balas Purata'],
    ['Zinc granules react with excess dilute hydrochloric acid. **Table 1** shows the volume of hydrogen collected. What is the average rate of reaction **in the fifth minute**?', 'Ketulan zink bertindak balas dengan asid hidroklorik cair berlebihan. **Jadual 1** menunjukkan isi padu hidrogen yang dikumpul. Berapakah kadar tindak balas purata **dalam minit kelima**?'],
    [v('4.0', U.cm3min), v('10.6', U.cm3min), v('12.3', U.cm3min), v('2.0', U.cm3min)],
    [
      ['"In the fifth minute" means from 4 min to 5 min.', '"Dalam minit kelima" bermaksud dari minit ke-4 hingga minit ke-5.'],
      ['Subtract the two readings, then divide by 1 minute.', 'Tolak dua bacaan itu, kemudian bahagi dengan 1 minit.'],
    ],
    ['(53 − 49) ÷ (5 − 4) = **4.0 cm³ min⁻¹**. 53 ÷ 5 = 10.6 is the average over the first five minutes, not the fifth minute.', '(53 − 49) ÷ (5 − 4) = **4.0 cm³ minit⁻¹**. 53 ÷ 5 = 10.6 ialah purata bagi lima minit pertama, bukan minit kelima.'],
    {
      figure: timeTable(AX.min, [0, 1, 2, 3, 4, 5, 6, 7], AX.h2, [0, 18, 32, 42, 49, 53, 55, 55]),
      math: [{ expr: AVG }],
      work: [{ expr: L('Rate = {53 − 49}/{5 − 4}', 'Kadar = {53 − 49}/{5 − 4}') }, { expr: L('= 4.0 cm³ min⁻¹', '= 4.0 cm³ minit⁻¹') }],
    }),

  q('b7_24', '7.1', 'advance', ['7.1 Average Rate', '7.1 Kadar Tindak Balas Purata'],
    ['Using **Table 1** (oxygen from hydrogen peroxide), what is the average rate of reaction **for the whole reaction**?', 'Menggunakan **Jadual 1** (oksigen daripada hidrogen peroksida), berapakah kadar tindak balas purata **bagi keseluruhan tindak balas**?'],
    [v('8.33', U.cm3min), v('7.14', U.cm3min), v('6.25', U.cm3min), v('50.0', U.cm3min)],
    [
      ['When does the volume stop increasing?', 'Bilakah isi padu berhenti bertambah?'],
      ['The reaction ends at 6 min, so divide by 6, not 7.', 'Tindak balas tamat pada minit ke-6, jadi bahagi dengan 6, bukan 7.'],
    ],
    ['The volume reaches **50.0 cm³ at 6 min** and stays there. Average rate = 50.0 ÷ 6 = **8.33 cm³ min⁻¹**.', 'Isi padu mencapai **50.0 cm³ pada minit ke-6** dan kekal. Kadar purata = 50.0 ÷ 6 = **8.33 cm³ minit⁻¹**.'],
    {
      figure: O2_TABLE,
      math: [{ expr: L('Average rate = {total volume of gas}/{time taken for the reaction}', 'Kadar purata = {jumlah isi padu gas}/{masa tindak balas}') }],
      work: [
        { label: L('Reaction stops', 'Tindak balas berhenti'), expr: L('t = 6 min', 't = 6 minit') },
        { expr: L('Rate = {50.0}/{6} = 8.33 cm³ min⁻¹', 'Kadar = {50.0}/{6} = 8.33 cm³ minit⁻¹') },
      ],
    }),

  q('b7_25', '7.1', 'advance', ['7.1 Average Rate from a Graph', '7.1 Kadar Purata daripada Graf'],
    ['Excess magnesium carbonate reacts with sulphuric acid. **Diagram 1** shows the volume of carbon dioxide against time. What is the average rate of reaction **from 1 min to 3 min**?', 'Magnesium karbonat berlebihan bertindak balas dengan asid sulfurik. **Rajah 1** menunjukkan isi padu karbon dioksida melawan masa. Berapakah kadar tindak balas purata **dari minit ke-1 hingga minit ke-3**?'],
    [v('13.0', U.cm3min), v('17.0', U.cm3min), v('25.5', U.cm3min), v('8.5', U.cm3min)],
    [
      ['Read V at 1 min (25 cm³) and at 3 min (51 cm³).', 'Baca V pada minit ke-1 (25 cm³) dan minit ke-3 (51 cm³).'],
      ['Rate = (V₂ − V₁) ÷ (t₂ − t₁).', 'Kadar = (V₂ − V₁) ÷ (t₂ − t₁).'],
    ],
    ['(51 − 25) ÷ (3 − 1) = 26 ÷ 2 = **13.0 cm³ min⁻¹**.', '(51 − 25) ÷ (3 − 1) = 26 ÷ 2 = **13.0 cm³ minit⁻¹**.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.min, max: 10.5, ticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
        y: { label: AX.co2, max: 80, ticks: [25, 51, 70] },
        curves: [{ pts: MGCO3 }],
        guides: [[1, 25], [3, 51]],
      },
      math: [{ expr: L('Rate = {V₂ − V₁}/{t₂ − t₁}', 'Kadar = {V₂ − V₁}/{t₂ − t₁}') }],
      work: [{ expr: L('Rate = {51 − 25}/{3 − 1} = {26}/{2}', 'Kadar = {51 − 25}/{3 − 1} = {26}/{2}') }, { expr: L('= 13.0 cm³ min⁻¹', '= 13.0 cm³ minit⁻¹') }],
    }),

  q('b7_26', '7.1', 'refresh', ['7.1 Average Rate and Rate at a Given Time', '7.1 Kadar Purata dan Kadar pada Masa Tertentu'],
    ['A car travels 400 km in 4 hours. A speed camera records the car at **140 km h⁻¹** at one moment. Which part of this story is like the **rate of reaction at a given time**?', 'Sebuah kereta bergerak sejauh 400 km dalam 4 jam. Kamera kelajuan merakam kereta itu pada **140 km j⁻¹** pada satu ketika. Bahagian manakah dalam cerita ini seperti **kadar tindak balas pada masa tertentu**?'],
    [
      ['The 140 km h⁻¹ recorded by the speed camera', '140 km j⁻¹ yang dirakam oleh kamera kelajuan'],
      ['The 100 km h⁻¹ worked out from 400 km ÷ 4 h', '100 km j⁻¹ yang dihitung daripada 400 km ÷ 4 j'],
      ['The 400 km travelled', '400 km yang dilalui'],
      ['The 4 hours taken', '4 jam yang diambil'],
    ],
    [
      ['"At a given time" means at one moment only.', '"Pada masa tertentu" bermaksud pada satu ketika sahaja.'],
      ['Total distance ÷ total time gives an average.', 'Jumlah jarak ÷ jumlah masa memberi nilai purata.'],
    ],
    ['The camera reading is the speed **at one instant**, like the gradient of a tangent. 400 ÷ 4 = 100 km h⁻¹ is like the **average** rate (textbook Diagram 7.5).', 'Bacaan kamera ialah kelajuan **pada satu ketika**, seperti kecerunan tangen. 400 ÷ 4 = 100 km j⁻¹ adalah seperti kadar **purata** (Rajah 7.5 buku teks).']),

  q('b7_27', '7.1', 'advance', ['7.1 Decrease in Mass', '7.1 Pengurangan Jisim'],
    ['Marble chips react with nitric acid on an electronic balance (**Diagram 1**). The reading falls from **215.40 g** to **213.20 g** in the first 2 minutes. What is the average rate of loss of mass in this time?', 'Ketulan marmar bertindak balas dengan asid nitrik di atas penimbang elektronik (**Rajah 1**). Bacaan menurun daripada **215.40 g** kepada **213.20 g** dalam 2 minit pertama. Berapakah kadar purata kehilangan jisim dalam masa ini?'],
    [v('1.10', U.gmin), v('2.20', U.gmin), v('106.6', U.gmin), v('0.55', U.gmin)],
    [
      ['Loss of mass = 215.40 − 213.20.', 'Kehilangan jisim = 215.40 − 213.20.'],
      ['The mass lost is the carbon dioxide that escaped.', 'Jisim yang hilang ialah karbon dioksida yang terlepas.'],
    ],
    ['Loss of mass = 2.20 g (CO₂ escaped). Rate = 2.20 ÷ 2 = **1.10 g min⁻¹**.', 'Kehilangan jisim = 2.20 g (CO₂ terlepas). Kadar = 2.20 ÷ 2 = **1.10 g minit⁻¹**.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'balance',
        reading: '215.40 g',
        liquid: [L('Nitric acid,', 'Asid nitrik,'), 'HNO₃'],
        solid: [L('Marble chips,', 'Ketulan marmar,'), 'CaCO₃'],
      },
      math: [{ expr: L('Rate = {loss of mass}/{time taken}', 'Kadar = {kehilangan jisim}/{masa yang diambil}') }],
      work: [{ expr: '215.40 − 213.20 = 2.20 g' }, { expr: L('Rate = {2.20}/{2} = 1.10 g min⁻¹', 'Kadar = {2.20}/{2} = 1.10 g minit⁻¹') }],
    }),

  q('b7_28', '7.1', 'advance', ['7.1 Comparing Rates', '7.1 Membandingkan Kadar'],
    ['Three metals, P, Q and R, react separately with 100 cm³ of acid. **Table 1** shows the time taken to collect **50 cm³** of hydrogen. Which shows the metals in order of **decreasing reactivity**?', 'Tiga logam, P, Q dan R, bertindak balas secara berasingan dengan 100 cm³ asid. **Jadual 1** menunjukkan masa yang diambil untuk mengumpul **50 cm³** hidrogen. Yang manakah menunjukkan susunan logam mengikut **kereaktifan menurun**?'],
    [['R, P, Q', 'R, P, Q'], ['Q, P, R', 'Q, P, R'], ['P, Q, R', 'P, Q, R'], ['R, Q, P', 'R, Q, P']],
    [
      ['Shortest time for the same volume = highest rate.', 'Masa paling singkat untuk isi padu yang sama = kadar paling tinggi.'],
      ['Rate of R = 50 ÷ 20 = 2.5 cm³ s⁻¹.', 'Kadar R = 50 ÷ 20 = 2.5 cm³ s⁻¹.'],
    ],
    ['Rates: R = 50 ÷ 20 = 2.5, P = 50 ÷ 60 = 0.83, Q = 50 ÷ 95 = 0.53 cm³ s⁻¹. A more reactive metal reacts faster: **R > P > Q** (Uji Kendiri 7.1).', 'Kadar: R = 50 ÷ 20 = 2.5, P = 50 ÷ 60 = 0.83, Q = 50 ÷ 95 = 0.53 cm³ s⁻¹. Logam lebih reaktif bertindak balas lebih cepat: **R > P > Q** (Uji Kendiri 7.1).'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Metal', 'Logam'), L('Time to collect 50 cm³ of H₂ (s)', 'Masa untuk mengumpul 50 cm³ H₂ (s)')],
        rows: [['P', '60'], ['Q', '95'], ['R', '20']],
      },
      math: [{ expr: L('Rate = {50 cm³}/{time}', 'Kadar = {50 cm³}/{masa}') }],
      work: [
        { label: 'R', expr: '{50}/{20} = 2.5 cm³ s⁻¹' },
        { label: 'P', expr: '{50}/{60} = 0.83 cm³ s⁻¹' },
        { label: 'Q', expr: '{50}/{95} = 0.53 cm³ s⁻¹' },
      ],
    }),

  q('b7_29', '7.1', 'refresh', ['7.1 Reading the Curve', '7.1 Membaca Lengkung'],
    ['**Diagram 1** shows the volume of gas released against time. How does the rate of reaction change from **P** to **R**?', '**Rajah 1** menunjukkan isi padu gas yang terbebas melawan masa. Bagaimanakah kadar tindak balas berubah dari **P** ke **R**?'],
    [
      ['It decreases, and is zero at R because a reactant is used up', 'Ia berkurang, dan sifar pada R kerana bahan tindak balas telah habis'],
      ['It increases, and is highest at R', 'Ia bertambah, dan paling tinggi pada R'],
      ['It stays the same throughout', 'Ia kekal sama sepanjang masa'],
      ['It is zero at P and highest at Q', 'Ia sifar pada P dan paling tinggi pada Q'],
    ],
    [
      ['The rate at a point is the gradient of the curve there.', 'Kadar pada satu titik ialah kecerunan lengkung di situ.'],
      ['The curve is steepest at the start and flat at the end.', 'Lengkung paling curam pada awal dan mendatar pada akhir.'],
    ],
    ['The gradient is **highest at the start** and falls as reactants are used up. At **R** the curve is flat, so the rate is **zero**: the reaction has stopped.', 'Kecerunan **paling tinggi pada awal** dan berkurang apabila bahan tindak balas digunakan. Pada **R** lengkung mendatar, jadi kadar ialah **sifar**: tindak balas telah berhenti.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.s, max: 10 },
        y: { label: AX.gas, max: 60 },
        curves: [{ pts: rise(50, 0.55, 10, 16) }],
        marks: [{ x: 0.4, y: 9.9, label: 'P' }, { x: 2.5, y: 37.4, label: 'Q', dx: 6, dy: 16 }, { x: 8.5, y: 49.5, label: 'R' }],
      },
    }),

  /* =================== 7.2 Factors Affecting Rate of Reaction =================== */
  q('b7_30', '7.2', 'advance', ['7.2 Total Surface Area', '7.2 Jumlah Luas Permukaan'],
    ['A **2 cm × 2 cm × 2 cm** cube of limestone has a total surface area of 24 cm². It is cut into **eight 1 cm cubes**. What is the new total surface area?', 'Seketul batu kapur berbentuk kubus **2 cm × 2 cm × 2 cm** mempunyai jumlah luas permukaan 24 cm². Ia dipotong menjadi **lapan kubus 1 cm**. Berapakah jumlah luas permukaan yang baharu?'],
    ['48 cm²', '24 cm²', '40 cm²', '8 cm²'],
    [
      ['One 1 cm cube has 6 faces of 1 cm² each.', 'Satu kubus 1 cm mempunyai 6 permukaan, setiap satu 1 cm².'],
      ['Multiply by the number of cubes.', 'Darabkan dengan bilangan kubus.'],
    ],
    ['8 cubes × 6 cm² = **48 cm²**, double the original 24 cm². The total volume is the same, but smaller pieces expose more surface, so the rate is higher.', '8 kubus × 6 cm² = **48 cm²**, dua kali ganda 24 cm² asal. Jumlah isi padu sama, tetapi cebisan kecil mendedahkan lebih banyak permukaan, jadi kadar lebih tinggi.'],
    {
      math: [{ expr: L('Total surface area = number of cubes × 6 × (side)²', 'Jumlah luas permukaan = bilangan kubus × 6 × (sisi)²') }],
      work: [{ expr: L('One cube: 6 × 1² = 6 cm²', 'Satu kubus: 6 × 1² = 6 cm²') }, { expr: '8 × 6 = 48 cm²' }],
    }),

  q('b7_31', '7.2', 'refresh', ['7.2 Experiment 7.1: Size', '7.2 Eksperimen 7.1: Saiz'],
    ['**Diagram 1** shows the set-up for Experiment 7.1, which studies the effect of the **size of marble chips** on the rate of reaction with hydrochloric acid. Which is a **fixed** variable?', '**Rajah 1** menunjukkan susunan radas Eksperimen 7.1 yang mengkaji kesan **saiz ketulan marmar** ke atas kadar tindak balas dengan asid hidroklorik. Yang manakah pemboleh ubah **dimalarkan**?'],
    [
      ['Mass of marble chips', 'Jisim ketulan marmar'],
      ['Size of marble chips', 'Saiz ketulan marmar'],
      ['Rate of reaction', 'Kadar tindak balas'],
      ['Volume of gas collected at 30 s', 'Isi padu gas yang dikumpul pada 30 s'],
    ],
    [
      ['Size is what you change (manipulated).', 'Saiz ialah yang diubah (dimanipulasikan).'],
      ['Rate is what you measure (responding).', 'Kadar ialah yang diukur (bergerak balas).'],
    ],
    ['Fixed variables: **mass of marble** (5.0 g), temperature, and volume and concentration of HCl. Size is manipulated; the rate is the responding variable.', 'Pemboleh ubah dimalarkan: **jisim marmar** (5.0 g), suhu, serta isi padu dan kepekatan HCl. Saiz dimanipulasikan; kadar ialah pemboleh ubah bergerak balas.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'burette',
        gas: [L('Carbon dioxide', 'Gas karbon'), L('gas, CO₂', 'dioksida, CO₂')],
        liquid: [L('Hydrochloric', 'Asid'), L('acid, HCl', 'hidroklorik, HCl')],
        solid: [L('Marble chips, CaCO₃', 'Ketulan marmar, CaCO₃')],
      },
    }),

  q('b7_32', '7.2', 'advance', ['7.2 Experiment 7.1: Size', '7.2 Eksperimen 7.1: Saiz'],
    ['In Experiment 7.1, **5.0 g** of large and of small marble chips each react with **80.0 cm³ of 0.1 mol dm⁻³** HCl. **Diagram 1** shows the results. Why do both curves reach the **same final volume**?', 'Dalam Eksperimen 7.1, **5.0 g** ketulan marmar besar dan kecil masing-masing bertindak balas dengan **80.0 cm³ HCl 0.1 mol dm⁻³**. **Rajah 1** menunjukkan keputusannya. Mengapakah kedua-dua lengkung mencapai **isi padu akhir yang sama**?'],
    [
      ['The same number of moles of hydrochloric acid is used, and the marble is in excess', 'Bilangan mol asid hidroklorik yang sama digunakan, dan marmar berlebihan'],
      ['The marble chips are the same size', 'Ketulan marmar adalah sama saiz'],
      ['Both experiments take the same time to finish', 'Kedua-dua eksperimen mengambil masa yang sama untuk tamat'],
      ['A catalyst is used in both experiments', 'Mangkin digunakan dalam kedua-dua eksperimen'],
    ],
    [
      ['5.0 g of CaCO₃ is 0.05 mol; the acid is 0.1 × 0.080 = 0.008 mol.', '5.0 g CaCO₃ ialah 0.05 mol; asid ialah 0.1 × 0.080 = 0.008 mol.'],
      ['The reactant that runs out first decides how much gas forms.', 'Bahan tindak balas yang habis dahulu menentukan jumlah gas yang terbentuk.'],
    ],
    ['The **acid runs out first** (0.008 mol HCl), and it is the same in both. Same reactant quantities → **same amount of CO₂**. Size changes only how fast it forms.', '**Asid habis dahulu** (0.008 mol HCl), dan jumlahnya sama dalam kedua-dua eksperimen. Kuantiti bahan tindak balas yang sama → **jumlah CO₂ yang sama**. Saiz hanya mengubah kelajuan pembentukannya.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.s, max: 330 },
        y: { label: AX.co2, max: 60 },
        curves: [
          { pts: rise(48, 0.012, 330, 16), label: L('Large chips', 'Ketulan besar'), at: [230, 36] },
          { pts: rise(48, 0.03, 330, 20), label: L('Small chips', 'Ketulan kecil'), at: [70, 52] },
        ],
      },
    }),

  q('b7_33', '7.2', 'advance', ['7.2 Experiment 7.2: Concentration', '7.2 Eksperimen 7.2: Kepekatan'],
    ['In Experiment 7.2, **20.0 cm³** of 0.2 mol dm⁻³ sodium thiosulphate solution is mixed with **25.0 cm³** of distilled water. What is the concentration of the diluted solution?', 'Dalam Eksperimen 7.2, **20.0 cm³** larutan natrium tiosulfat 0.2 mol dm⁻³ dicampur dengan **25.0 cm³** air suling. Berapakah kepekatan larutan yang telah dicairkan?'],
    ['0.089 mol dm⁻³', '0.080 mol dm⁻³', '0.160 mol dm⁻³', '0.444 mol dm⁻³'],
    [
      ['M₁V₁ = M₂V₂ with M₁ = 0.2 and V₁ = 20.0.', 'M₁V₁ = M₂V₂ dengan M₁ = 0.2 dan V₁ = 20.0.'],
      ['V₂ = 20.0 + 25.0 = 45.0 cm³.', 'V₂ = 20.0 + 25.0 = 45.0 cm³.'],
    ],
    ['M₂ = (0.2 × 20.0) ÷ 45.0 = **0.089 mol dm⁻³**. Adding solvent lowers the concentration.', 'M₂ = (0.2 × 20.0) ÷ 45.0 = **0.089 mol dm⁻³**. Menambah pelarut merendahkan kepekatan.'],
    {
      math: [{ expr: 'M₁V₁ = M₂V₂' }],
      work: [{ expr: 'V₂ = 20.0 + 25.0 = 45.0 cm³' }, { expr: 'M₂ = {0.2 × 20.0}/{45.0}' }, { expr: 'M₂ = 0.089 mol dm⁻³' }],
    }),

  q('b7_34', '7.2', 'refresh', ['7.2 Rate as 1/time', '7.2 Kadar sebagai 1/masa'],
    ['In one experiment the mark X disappears after **25.0 s**. Using rate = 1/time, what is the rate of reaction?', 'Dalam satu eksperimen, tanda X tidak kelihatan selepas **25.0 s**. Menggunakan kadar = 1/masa, berapakah kadar tindak balas?'],
    ['0.040 s⁻¹', '25.0 s⁻¹', '0.25 s⁻¹', '4.0 s⁻¹'],
    [
      ['Rate is inversely proportional to the time taken.', 'Kadar berkadar songsang dengan masa yang diambil.'],
      ['1 ÷ 25.0 = ?', '1 ÷ 25.0 = ?'],
    ],
    ['Rate = 1 ÷ 25.0 = **0.040 s⁻¹**. A shorter time means a higher rate.', 'Kadar = 1 ÷ 25.0 = **0.040 s⁻¹**. Masa lebih singkat bermaksud kadar lebih tinggi.'],
    { math: [{ expr: L('Rate = {1}/{time}', 'Kadar = {1}/{masa}') }], work: [{ expr: L('Rate = {1}/{25.0} = 0.040 s⁻¹', 'Kadar = {1}/{25.0} = 0.040 s⁻¹') }] }),

  q('b7_35', '7.2', 'refresh', ['7.2 Thiosulphate and Acid', '7.2 Tiosulfat dan Asid'],
    ['When sulphuric acid is added to sodium thiosulphate solution, the mixture slowly turns cloudy. Which substance causes the cloudiness?', 'Apabila asid sulfurik ditambah kepada larutan natrium tiosulfat, campuran perlahan-lahan menjadi keruh. Bahan manakah yang menyebabkan kekeruhan?'],
    [['Sulphur', 'Sulfur'], ['Sulphur dioxide', 'Sulfur dioksida'], ['Sodium sulphate', 'Natrium sulfat'], ['Hydrogen gas', 'Gas hidrogen']],
    [
      ['S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O', 'S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O'],
      ['Which product is a yellow solid?', 'Hasil yang manakah pepejal kuning?'],
    ],
    ['A **yellow precipitate of sulphur** forms: `S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O`. SO₂ is a gas and sodium sulphate stays dissolved.', '**Mendakan kuning sulfur** terbentuk: `S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O`. SO₂ ialah gas dan natrium sulfat kekal terlarut.']),

  q('b7_36', '7.2', 'advance', ['7.2 Graph of 1/time against Concentration', '7.2 Graf 1/masa melawan Kepekatan'],
    ['**Diagram 1** shows the graph of 1/time against the concentration of sodium thiosulphate from Experiment 7.2. What can be concluded?', '**Rajah 1** menunjukkan graf 1/masa melawan kepekatan natrium tiosulfat daripada Eksperimen 7.2. Apakah kesimpulan yang boleh dibuat?'],
    [
      ['The rate of reaction is directly proportional to the concentration', 'Kadar tindak balas berkadar terus dengan kepekatan'],
      ['The rate of reaction is inversely proportional to the concentration', 'Kadar tindak balas berkadar songsang dengan kepekatan'],
      ['The time taken increases as the concentration increases', 'Masa yang diambil bertambah apabila kepekatan bertambah'],
      ['The concentration has no effect on the rate', 'Kepekatan tidak memberi kesan ke atas kadar'],
    ],
    [
      ['The line is straight and passes through the origin.', 'Garis lurus dan melalui asalan.'],
      ['1/time is the rate.', '1/masa ialah kadar.'],
    ],
    ['A **straight line through the origin** means rate ∝ concentration. The higher the concentration, the higher the rate and the **shorter** the time for X to disappear.', '**Garis lurus melalui asalan** bermaksud kadar ∝ kepekatan. Semakin tinggi kepekatan, semakin tinggi kadar dan semakin **singkat** masa untuk X tidak kelihatan.'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: L('Concentration of Na₂S₂O₃ (mol dm⁻³)', 'Kepekatan Na₂S₂O₃ (mol dm⁻³)'), max: 0.22, ticks: [0.05, 0.1, 0.15, 0.2] },
        y: { label: L('1/time (s⁻¹)', '1/masa (s⁻¹)'), max: 0.06, ticks: [0.02, 0.04] },
        curves: [{ pts: [[0, 0], [0.2, 0.05]], line: true }],
        marks: [{ x: 0.044, y: 0.011, label: '' }, { x: 0.089, y: 0.0222, label: '' }, { x: 0.133, y: 0.0333, label: '' }, { x: 0.178, y: 0.0444, label: '' }, { x: 0.2, y: 0.05, label: '' }],
      },
    }),

  q('b7_37', '7.2', 'advance', ['7.2 Experiment 7.2: Fair Test', '7.2 Eksperimen 7.2: Ujian Adil'],
    ['In Experiment 7.2, the mark X disappears when the mixture reaches a certain cloudiness. Which step makes sure the **same cloudiness** is reached in all five experiments?', 'Dalam Eksperimen 7.2, tanda X tidak kelihatan apabila campuran mencapai tahap kekeruhan tertentu. Langkah yang manakah memastikan **tahap kekeruhan yang sama** dicapai dalam kelima-lima eksperimen?'],
    [
      ['Use the same conical flask and the same paper with mark X, and look down from the top', 'Gunakan kelalang kon yang sama dan kertas bertanda X yang sama, dan lihat dari atas'],
      ['Use a different mark X for each experiment', 'Gunakan tanda X yang berbeza bagi setiap eksperimen'],
      ['Shake the flask until the mark appears again', 'Goncang kelalang sehingga tanda kelihatan semula'],
      ['Add more sulphuric acid when the mixture turns cloudy', 'Tambah lebih banyak asid sulfurik apabila campuran menjadi keruh'],
    ],
    [
      ['The flask size and the total volume control how deep the liquid is.', 'Saiz kelalang dan jumlah isi padu menentukan kedalaman cecair.'],
      ['The same observer should view the mark from the same angle.', 'Pemerhati yang sama perlu melihat tanda dari sudut yang sama.'],
    ],
    ['Keep the **flask, the mark X and the viewing position (vertically from the mouth of the flask)** the same. The total volume is also kept at 50.0 cm³.', 'Kekalkan **kelalang, tanda X dan kedudukan melihat (secara menegak dari mulut kelalang)** yang sama. Jumlah isi padu juga ditetapkan pada 50.0 cm³.']),

  q('b7_38', '7.2', 'advance', ['7.2 Temperature', '7.2 Suhu'],
    ['For a reaction near room temperature, the rate roughly **doubles for every 10 °C rise**. At 30 °C the mark X disappears after **80 s**. About how long will it take at **40 °C**?', 'Bagi tindak balas berhampiran suhu bilik, kadar lebih kurang **berganda bagi setiap kenaikan 10 °C**. Pada 30 °C tanda X tidak kelihatan selepas **80 s**. Lebih kurang berapa lamakah masa yang diambil pada **40 °C**?'],
    ['40 s', '160 s', '20 s', '90 s'],
    [
      ['Rate doubles, so 1/time doubles.', 'Kadar berganda, jadi 1/masa berganda.'],
      ['If the rate doubles, the time is halved.', 'Jika kadar berganda, masa menjadi separuh.'],
    ],
    ['Rate × 2 → time ÷ 2: 80 ÷ 2 = **40 s**.', 'Kadar × 2 → masa ÷ 2: 80 ÷ 2 = **40 s**.'],
    { math: [{ expr: L('Rate = {1}/{time}', 'Kadar = {1}/{masa}') }], work: [{ expr: L('Rate doubles → time halves', 'Kadar berganda → masa separuh') }, { expr: L('{80 s}/{2} = 40 s', '{80 s}/{2} = 40 s') }] }),

  q('b7_39', '7.2', 'refresh', ['7.2 Experiment 7.3: Temperature', '7.2 Eksperimen 7.3: Suhu'],
    ['In Experiment 7.3, 50.0 cm³ of 0.2 mol dm⁻³ sodium thiosulphate is heated to 40, 45, 50 and 55 °C before 5.0 cm³ of 1.0 mol dm⁻³ sulphuric acid is added (**Diagram 1**). What is the **responding** variable?', 'Dalam Eksperimen 7.3, 50.0 cm³ natrium tiosulfat 0.2 mol dm⁻³ dipanaskan pada 40, 45, 50 dan 55 °C sebelum 5.0 cm³ asid sulfurik 1.0 mol dm⁻³ ditambah (**Rajah 1**). Apakah pemboleh ubah **bergerak balas**?'],
    [
      ['Time taken for the mark X to disappear', 'Masa yang diambil untuk tanda X tidak kelihatan'],
      ['Temperature of the sodium thiosulphate solution', 'Suhu larutan natrium tiosulfat'],
      ['Volume and concentration of sulphuric acid', 'Isi padu dan kepekatan asid sulfurik'],
      ['Size of the conical flask', 'Saiz kelalang kon'],
    ],
    [
      ['The responding variable is what you measure.', 'Pemboleh ubah bergerak balas ialah yang diukur.'],
      ['Temperature is the one you change.', 'Suhu ialah yang diubah.'],
    ],
    ['You change the **temperature** (manipulated) and measure the **time for X to disappear** (responding). The acid volume and concentration are fixed.', 'Anda mengubah **suhu** (dimanipulasikan) dan mengukur **masa untuk X tidak kelihatan** (bergerak balas). Isi padu dan kepekatan asid dimalarkan.'],
    {
      figure: {
        kind: 'rateapp',
        setup: 'xmark',
        liquid: [L('Na₂S₂O₃ at 40 °C', 'Na₂S₂O₃ pada 40 °C'), L('+ H₂SO₄', '+ H₂SO₄')],
      },
    }),

  q('b7_40', '7.2', 'advance', ['7.2 Temperature', '7.2 Suhu'],
    ['**0.7 g** of calcium reacts with 200 cm³ of water at room temperature (curve I, **Diagram 1**). The experiment is repeated with water **10 °C hotter**. Which describes the curve for the second experiment?', '**0.7 g** kalsium bertindak balas dengan 200 cm³ air pada suhu bilik (lengkung I, **Rajah 1**). Eksperimen diulang dengan air yang **10 °C lebih panas**. Yang manakah menerangkan lengkung bagi eksperimen kedua?'],
    [
      ['Steeper at the start, and levels off at 420 cm³', 'Lebih curam pada awal, dan mendatar pada 420 cm³'],
      ['Steeper at the start, and levels off at 840 cm³', 'Lebih curam pada awal, dan mendatar pada 840 cm³'],
      ['Less steep at the start, and levels off at 420 cm³', 'Kurang curam pada awal, dan mendatar pada 420 cm³'],
      ['The same as curve I', 'Sama seperti lengkung I'],
    ],
    [
      ['Higher temperature → higher rate.', 'Suhu lebih tinggi → kadar lebih tinggi.'],
      ['The amount of calcium and water is the same, so the amount of hydrogen is the same.', 'Jumlah kalsium dan air sama, jadi jumlah hidrogen sama.'],
    ],
    ['The rate is higher, so the curve is **steeper**, but the same 0.7 g of Ca gives the **same 420 cm³** of H₂ (0.0175 mol × 24 000 cm³).', 'Kadar lebih tinggi, jadi lengkung **lebih curam**, tetapi 0.7 g Ca yang sama menghasilkan **420 cm³** H₂ yang sama (0.0175 mol × 24 000 cm³).'],
    {
      figure: {
        kind: 'rategraph',
        x: { label: AX.s, max: 10 },
        y: { label: AX.h2, max: 480, ticks: [420] },
        hline: { y: 420 },
        curves: [{ pts: rise(420, 0.35, 10, 16), label: 'I', at: [5.2, 300] }],
      },
    }),

  q('b7_41', '7.2', 'advance', ['7.2 Volume of Acid', '7.2 Isi Padu Asid'],
    ['An antacid tablet reacts completely with excess hydrochloric acid. **Table 1** shows four experiments. Which **two** experiments show that changing the **volume** of acid does **not** change the rate?', 'Sebiji tablet antasid bertindak balas lengkap dengan asid hidroklorik berlebihan. **Jadual 1** menunjukkan empat eksperimen. **Dua** eksperimen yang manakah menunjukkan bahawa perubahan **isi padu** asid **tidak** mengubah kadar?'],
    [['II and III', 'II dan III'], ['I and II', 'I dan II'], ['II and IV', 'II dan IV'], ['I and III', 'I dan III']],
    [
      ['Find two rows that differ only in volume.', 'Cari dua baris yang berbeza dari segi isi padu sahaja.'],
      ['Then check whether their times are equal.', 'Kemudian semak sama ada masanya sama.'],
    ],
    ['II and III differ **only in volume** (50 and 100 cm³) and both take **60 s**. Only concentration, not volume, affects the rate.', 'II dan III berbeza **dari segi isi padu sahaja** (50 dan 100 cm³) dan kedua-duanya mengambil **60 s**. Hanya kepekatan, bukan isi padu, mempengaruhi kadar.'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Experiment', 'Eksperimen'), L('Volume of HCl (cm³)', 'Isi padu HCl (cm³)'), L('HCl (mol dm⁻³)', 'HCl (mol dm⁻³)'), L('Temperature (°C)', 'Suhu (°C)'), L('Time (s)', 'Masa (s)')],
        rows: [['I', '50', '1.0', '30', '120'], ['II', '50', '2.0', '30', '60'], ['III', '100', '2.0', '30', '60'], ['IV', '50', '2.0', '40', '30']],
      },
    }),

  q('b7_42', '7.2', 'refresh', ['7.2 Experiment 7.4: Catalyst', '7.2 Eksperimen 7.4: Mangkin'],
    ['In Experiment 7.4, 5.0 cm³ of hydrogen peroxide is placed in tubes I and II. **0.5 g of manganese(IV) oxide** is added to tube II only (**Diagram 1**). A glowing wooden splinter is held at the mouth of each tube. What is observed?', 'Dalam Eksperimen 7.4, 5.0 cm³ hidrogen peroksida dimasukkan ke dalam tabung I dan II. **0.5 g mangan(IV) oksida** ditambah ke dalam tabung II sahaja (**Rajah 1**). Kayu uji berbara didekatkan ke mulut setiap tabung. Apakah pemerhatiannya?'],
    [
      ['The splinter relights brightly at tube II only', 'Kayu uji menyala dengan terang pada tabung II sahaja'],
      ['The splinter relights brightly at tube I only', 'Kayu uji menyala dengan terang pada tabung I sahaja'],
      ['The splinter relights at both tubes at the same time', 'Kayu uji menyala pada kedua-dua tabung pada masa yang sama'],
      ['The splinter goes out with a "pop" at tube II', 'Kayu uji padam dengan bunyi "pop" pada tabung II'],
    ],
    [
      ['Hydrogen peroxide decomposes into water and oxygen.', 'Hidrogen peroksida terurai menjadi air dan oksigen.'],
      ['Oxygen relights a glowing splinter.', 'Oksigen menyalakan kayu uji berbara.'],
    ],
    ['MnO₂ is a **catalyst**: oxygen is released quickly in tube II and **relights the glowing splinter**. In tube I the decomposition is too slow to relight it. A "pop" is the test for hydrogen.', 'MnO₂ ialah **mangkin**: oksigen dibebaskan dengan cepat dalam tabung II dan **menyalakan kayu uji berbara**. Dalam tabung I penguraian terlalu perlahan untuk menyalakannya. Bunyi "pop" ialah ujian hidrogen.'],
    {
      figure: {
        kind: 'tubes',
        noArrow: true,
        items: [
          { caption: [L('I: H₂O₂', 'I: H₂O₂')], liquid: '#E8F1F5' },
          { caption: [L('II: H₂O₂ + MnO₂', 'II: H₂O₂ + MnO₂')], liquid: '#E8F1F5', ppt: '#2B2925' },
        ],
      },
    }),

  q('b7_43', '7.2', 'refresh', ['7.2 Catalyst', '7.2 Mangkin'],
    ['Which statement about a **catalyst** is **not** true?', 'Pernyataan yang manakah **tidak** benar tentang **mangkin**?'],
    [
      ['It increases the quantity of product formed', 'Ia menambah kuantiti hasil tindak balas yang terbentuk'],
      ['It is chemically unchanged at the end of the reaction', 'Ia tidak berubah secara kimia pada akhir tindak balas'],
      ['Its physical form may change, for example lumps become powder', 'Bentuk fiziknya boleh berubah, contohnya ketulan menjadi serbuk'],
      ['Its mass is the same before and after the reaction', 'Jisimnya sama sebelum dan selepas tindak balas'],
    ],
    [
      ['A catalyst changes how fast, not how much.', 'Mangkin mengubah kelajuan, bukan kuantiti.'],
      ['Look again at curves with and without a catalyst: do they end at the same level?', 'Lihat semula lengkung dengan dan tanpa mangkin: adakah ia berakhir pada paras yang sama?'],
    ],
    ['A catalyst **does not change the quantity of product**; it only shortens the time needed. Its chemical properties and mass are unchanged, though its physical form may change.', 'Mangkin **tidak mengubah kuantiti hasil tindak balas**; ia hanya memendekkan masa yang diperlukan. Sifat kimia dan jisimnya tidak berubah, walaupun bentuk fiziknya boleh berubah.']),

  q('b7_44', '7.2', 'advance', ['7.2 Comparing Catalysts', '7.2 Membandingkan Mangkin'],
    ['Three catalysts are each added to 50 cm³ of 10-volume hydrogen peroxide. **Table 1** shows the volume of oxygen collected. Which catalyst is the **most effective**?', 'Tiga mangkin masing-masing ditambah kepada 50 cm³ hidrogen peroksida 10-isi padu. **Jadual 1** menunjukkan isi padu oksigen yang dikumpul. Mangkin yang manakah **paling berkesan**?'],
    [
      ['Manganese(IV) oxide, because it gives the most oxygen in the shortest time', 'Mangan(IV) oksida, kerana ia menghasilkan oksigen paling banyak dalam masa paling singkat'],
      ['Copper(II) oxide, because the volume keeps rising slowly', 'Kuprum(II) oksida, kerana isi padu terus meningkat dengan perlahan'],
      ['Iron, because it is a metal', 'Ferum, kerana ia logam'],
      ['All three are equally effective', 'Ketiga-tiganya sama berkesan'],
    ],
    [
      ['Compare the volumes at 10 s.', 'Bandingkan isi padu pada 10 s.'],
      ['The most effective catalyst gives the highest rate.', 'Mangkin paling berkesan memberi kadar paling tinggi.'],
    ],
    ['MnO₂ gives 57 cm³ in the first 10 s (5.7 cm³ s⁻¹) and finishes by 40 s. Fe and CuO are much slower. `2H₂O₂ → 2H₂O + O₂`', 'MnO₂ menghasilkan 57 cm³ dalam 10 s pertama (5.7 cm³ s⁻¹) dan selesai pada 40 s. Fe dan CuO jauh lebih perlahan. `2H₂O₂ → 2H₂O + O₂`'],
    {
      figure: {
        kind: 'table',
        caption: L('Table 1', 'Jadual 1'),
        head: [L('Time (s)', 'Masa (s)'), '10', '20', '30', '40', '50', '60'],
        rows: [
          [L('MnO₂ (cm³)', 'MnO₂ (cm³)'), '57', '82', '93', '100', '100', '100'],
          [L('CuO (cm³)', 'CuO (cm³)'), '12', '19', '25', '28', '30', '31'],
          [L('Fe (cm³)', 'Fe (cm³)'), '33', '47', '55', '58', '59', '60'],
        ],
      },
    }),
])

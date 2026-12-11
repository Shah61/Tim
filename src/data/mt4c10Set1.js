import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 10: CONSUMER MATHEMATICS: FINANCIAL MANAGEMENT
   Objective Set 1: whole chapter (10.1), SPM Paper 1 style · m4c10_1 – m4c10_14
   Correct answer written FIRST; mt4c10.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.fin')
const TABLE1 = L('Table 1', 'Jadual 1')
const PROC = ['10.1 Financial Management Process', '10.1 Proses Pengurusan Kewangan']
const SMART = ['10.1 SMART Goals', '10.1 Matlamat SMART']
const INC = ['10.1 Income and Expenses', '10.1 Pendapatan dan Perbelanjaan']
const BUD = ['10.1 Personal Budget', '10.1 Bajet Peribadi']
const CASH = ['10.1 Cash Flow', '10.1 Aliran Tunai']
const FEAS = ['10.1 Feasibility of a Financial Plan', '10.1 Kebolehlaksanaan Pelan Kewangan']

const ITEM = L('Item', 'Perkara'), AMT = L('Amount (RM)', 'Jumlah (RM)')
const budget = (rows) => ({ kind: 'table', caption: TABLE1, head: [ITEM, AMT], rows: rows.map(([en, ms, v]) => [L(en, ms), v]) })
const AIMAN = budget([
  ['Net monthly income', 'Pendapatan bersih bulanan', '4 500'],
  ['Fixed savings (10%)', 'Simpanan tetap (10%)', '?'],
  ['Fixed expenses', 'Perbelanjaan tetap', '1 800'],
  ['Variable expenses', 'Perbelanjaan tidak tetap', '1 650'],
])

export const MT4C10_SET1 = Object.fromEntries([
  q('m4c10_1', '10.1', 'refresh', PROC,
    ['What is the **first step** in the financial management process?', 'Apakah **langkah pertama** dalam proses pengurusan kewangan?'],
    [['Setting financial goals', 'Menetapkan matlamat kewangan'], ['Carrying out the financial plan', 'Melaksanakan pelan kewangan'], ['Reviewing and revising progress', 'Mengkaji semula dan menyemak kemajuan'], ['Creating a financial plan', 'Mewujudkan pelan kewangan']],
    [
      ['You need to know what you are aiming for before you plan.', 'Anda perlu tahu apa yang hendak dicapai sebelum merancang.'],
      ['Goals → assess status → plan → carry out → review.', 'Matlamat → nilai kedudukan → pelan → laksana → kaji semula.'],
    ],
    ['The process starts with **setting financial goals**, then assessing your financial status, creating the plan, carrying it out, and finally reviewing and revising.', 'Proses bermula dengan **menetapkan matlamat kewangan**, kemudian menilai kedudukan kewangan, mewujudkan pelan, melaksanakannya, dan akhir sekali mengkaji semula dan menyemak.']),

  q('m4c10_2', '10.1', 'refresh', SMART,
    ['Financial goals should be **SMART**. What does the letter **M** stand for?', 'Matlamat kewangan perlu **SMART**. Apakah maksud huruf **M**?'],
    [['Measurable', 'Boleh diukur (Measurable)'], ['Monthly', 'Bulanan (Monthly)'], ['Money', 'Wang (Money)'], ['Maximum', 'Maksimum (Maximum)']],
    [
      ['S-M-A-R-T: Specific, ?, Attainable, Realistic, Time-bound.', 'S-M-A-R-T: Spesifik, ?, Boleh dicapai, Realistik, Tempoh masa.'],
      ['You must be able to check progress with a number.', 'Anda mesti boleh menyemak kemajuan dengan nombor.'],
    ],
    ['M = **Measurable**: the goal has an amount, such as RM1 200, so progress can be checked.', 'M = **Boleh diukur (Measurable)**: matlamat mempunyai jumlah, seperti RM1 200, supaya kemajuan boleh disemak.']),

  q('m4c10_3', '10.1', 'refresh', SMART,
    ['Which of the following is a **SMART** financial goal?', 'Antara berikut, yang manakah matlamat kewangan **SMART**?'],
    [['Save RM1 200 in 12 months to buy a bicycle', 'Menyimpan RM1 200 dalam 12 bulan untuk membeli basikal'], ['Save as much money as possible', 'Menyimpan wang sebanyak mungkin'], ['Become rich one day', 'Menjadi kaya suatu hari nanti'], ['Save RM50 000 next month from a RM2 000 salary', 'Menyimpan RM50 000 bulan depan daripada gaji RM2 000']],
    [
      ['A SMART goal has a clear amount and a time limit.', 'Matlamat SMART mempunyai jumlah yang jelas dan had masa.'],
      ['It must also be realistic for the person\'s income.', 'Ia juga mesti realistik bagi pendapatan seseorang.'],
    ],
    ['"RM1 200 in 12 months for a bicycle" is specific, measurable, realistic and time-bound: **SMART**. RM50 000 in a month from a RM2 000 salary is not attainable; the others have no amount or deadline.', '"RM1 200 dalam 12 bulan untuk basikal" adalah spesifik, boleh diukur, realistik dan bertempoh: **SMART**. RM50 000 dalam sebulan daripada gaji RM2 000 tidak boleh dicapai; yang lain tiada jumlah atau tarikh akhir.']),

  q('m4c10_4', '10.1', 'refresh', INC,
    ['**Table 1** shows Encik Rahman\'s monthly income. Which item is **passive income**?', '**Jadual 1** menunjukkan pendapatan bulanan Encik Rahman. Perkara manakah ialah **pendapatan pasif**?'],
    [['House rental', 'Sewa rumah'], ['Basic salary', 'Gaji pokok'], ['Overtime pay', 'Elaun lebih masa'], ['Sales commission', 'Komisen jualan']],
    [
      ['Active income needs you to work for it.', 'Pendapatan aktif memerlukan anda bekerja untuknya.'],
      ['Passive income comes in without daily work, e.g. from assets.', 'Pendapatan pasif diterima tanpa kerja harian, cth. daripada aset.'],
    ],
    ['Rent from a house he owns comes without him working each day: **passive income**. Salary, overtime and commission are earned by working: active income.', 'Sewa daripada rumah miliknya diterima tanpa dia bekerja setiap hari: **pendapatan pasif**. Gaji, elaun lebih masa dan komisen diperoleh dengan bekerja: pendapatan aktif.'],
    { figure: budget([['Basic salary', 'Gaji pokok', '3 800'], ['Overtime pay', 'Elaun lebih masa', '300'], ['Sales commission', 'Komisen jualan', '450'], ['House rental', 'Sewa rumah', '900']]) }),

  q('m4c10_5', '10.1', 'refresh', INC,
    ['**Table 1** shows some of Puan Aida\'s monthly expenses. Which is a **fixed expense**?', '**Jadual 1** menunjukkan sebahagian perbelanjaan bulanan Puan Aida. Manakah **perbelanjaan tetap**?'],
    [['Car loan instalment', 'Ansuran pinjaman kereta'], ['Groceries', 'Barang dapur'], ['Eating out', 'Makan di luar'], ['Petrol', 'Petrol']],
    [
      ['A fixed expense is the same amount every month.', 'Perbelanjaan tetap ialah jumlah yang sama setiap bulan.'],
      ['Which payment is set by an agreement?', 'Bayaran manakah ditetapkan oleh perjanjian?'],
    ],
    ['A **car loan instalment** is the same every month: fixed. Groceries, eating out and petrol change from month to month: variable.', '**Ansuran pinjaman kereta** sama setiap bulan: tetap. Barang dapur, makan di luar dan petrol berubah setiap bulan: tidak tetap.'],
    { figure: budget([['Car loan instalment', 'Ansuran pinjaman kereta', '650'], ['Groceries', 'Barang dapur', '500 – 700'], ['Eating out', 'Makan di luar', '150 – 300'], ['Petrol', 'Petrol', '200 – 280']]) }),

  q('m4c10_6', '10.1', 'refresh', BUD,
    ['**Table 1** shows Aiman\'s monthly budget. He saves **10%** of his net income as fixed savings. Find his fixed savings.', '**Jadual 1** menunjukkan bajet bulanan Aiman. Dia menyimpan **10%** daripada pendapatan bersihnya sebagai simpanan tetap. Cari simpanan tetapnya.'],
    ['RM450', 'RM45', 'RM4 050', 'RM180'],
    [
      ['10% of RM4 500.', '10% daripada RM4 500.'],
      ['4 500 × 10 ÷ 100.', '4 500 × 10 ÷ 100.'],
    ],
    ['10% × 4 500 = **RM450**. RM45 is 1%; RM4 050 is what is left after saving; RM180 is 10% of the fixed expenses.', '10% × 4 500 = **RM450**. RM45 ialah 1%; RM4 050 ialah baki selepas menyimpan; RM180 ialah 10% daripada perbelanjaan tetap.'],
    { figure: AIMAN, work: [{ expr: '10/100 × 4 500' }, { expr: '= RM450' }] }),

  q('m4c10_7', '10.1', 'advance', CASH,
    ['Using **Table 1**, find Aiman\'s monthly **surplus** after fixed savings and all expenses.', 'Menggunakan **Jadual 1**, cari **lebihan** bulanan Aiman selepas simpanan tetap dan semua perbelanjaan.'],
    ['RM600', 'RM1 050', 'RM150', 'RM2 700'],
    [
      ['Surplus = income − fixed savings − fixed expenses − variable expenses.', 'Lebihan = pendapatan − simpanan tetap − perbelanjaan tetap − perbelanjaan tidak tetap.'],
      ['4 500 − 450 − 1 800 − 1 650.', '4 500 − 450 − 1 800 − 1 650.'],
    ],
    ['4 500 − 450 − 1 800 − 1 650 = **RM600**. RM1 050 forgets the fixed savings; RM2 700 subtracts only the fixed expenses.', '4 500 − 450 − 1 800 − 1 650 = **RM600**. RM1 050 terlupa simpanan tetap; RM2 700 hanya menolak perbelanjaan tetap.'],
    { figure: AIMAN, work: [{ label: L('Fixed savings', 'Simpanan tetap'), expr: '10% × 4 500 = 450' }, { label: L('Total out', 'Jumlah keluar'), expr: '450 + 1 800 + 1 650 = 3 900' }, { expr: '4 500 − 3 900 = RM600' }] }),

  q('m4c10_8', '10.1', 'advance', CASH,
    ['**Table 1** shows Kumar\'s income and expenses for one month. Which statement about his cash flow is correct?', '**Jadual 1** menunjukkan pendapatan dan perbelanjaan Kumar bagi sebulan. Pernyataan manakah tentang aliran tunainya yang betul?'],
    [['Negative cash flow: a deficit of RM250', 'Aliran tunai negatif: kurangan RM250'], ['Positive cash flow: a surplus of RM250', 'Aliran tunai positif: lebihan RM250'], ['Negative cash flow: a deficit of RM3 450', 'Aliran tunai negatif: kurangan RM3 450'], ['Balanced cash flow: no surplus or deficit', 'Aliran tunai seimbang: tiada lebihan atau kurangan']],
    [
      ['Total expenses = 320 + 1 750 + 1 380.', 'Jumlah perbelanjaan = 320 + 1 750 + 1 380.'],
      ['3 200 − 3 450 = ?', '3 200 − 3 450 = ?'],
    ],
    ['Out = 3 450 > in = 3 200, so the cash flow is **negative**, a deficit of **RM250**. RM3 450 is the total spent, not the deficit.', 'Keluar = 3 450 > masuk = 3 200, maka aliran tunai **negatif**, kurangan **RM250**. RM3 450 ialah jumlah perbelanjaan, bukan kurangan.'],
    { figure: budget([['Net income', 'Pendapatan bersih', '3 200'], ['Fixed savings', 'Simpanan tetap', '320'], ['Fixed expenses', 'Perbelanjaan tetap', '1 750'], ['Variable expenses', 'Perbelanjaan tidak tetap', '1 380']]), work: [{ expr: '320 + 1 750 + 1 380 = 3 450' }, { expr: '3 200 − 3 450 = −250' }] }),

  q('m4c10_9', '10.1', 'advance', FEAS,
    ['**Table 1** shows Mei Ling\'s financial goal. Find the **minimum** amount she must save each month to reach it on time.', '**Jadual 1** menunjukkan matlamat kewangan Mei Ling. Cari jumlah **minimum** yang perlu disimpan setiap bulan untuk mencapainya tepat pada masanya.'],
    ['RM250', 'RM200', 'RM500', 'RM300'],
    [
      ['2 years = 24 months.', '2 tahun = 24 bulan.'],
      ['6 000 ÷ 24.', '6 000 ÷ 24.'],
    ],
    ['6 000 ÷ 24 = **RM250** a month. With her current RM200 she would have only 200 × 24 = RM4 800, so the plan must change. RM500 divides by 12.', '6 000 ÷ 24 = **RM250** sebulan. Dengan RM200 sekarang dia hanya akan ada 200 × 24 = RM4 800, maka pelan perlu diubah. RM500 membahagi dengan 12.'],
    { figure: { kind: 'table', caption: TABLE1, head: [ITEM, L('Details', 'Butiran')], rows: [[L('Goal', 'Matlamat'), L('Motorcycle down payment', 'Wang pendahuluan motosikal')], [L('Amount', 'Jumlah'), 'RM6 000'], [L('Time', 'Tempoh'), L('2 years', '2 tahun')], [L('Current monthly saving', 'Simpanan bulanan sekarang'), 'RM200']] }, work: [{ expr: L('2 years = 24 months', '2 tahun = 24 bulan') }, { expr: '6 000 ÷ 24 = RM250' }] }),

  q('m4c10_10', '10.1', 'refresh', ['10.1 Short-Term and Long-Term Goals', '10.1 Matlamat Jangka Pendek dan Jangka Panjang'],
    ['**Table 1** lists some of Encik Lim\'s financial goals. Which is a **long-term** goal?', '**Jadual 1** menyenaraikan sebahagian matlamat kewangan Encik Lim. Manakah matlamat **jangka panjang**?'],
    [['Buy a house in 15 years', 'Membeli rumah dalam 15 tahun'], ['Buy a phone in 6 months', 'Membeli telefon dalam 6 bulan'], ['Pay a course fee next month', 'Membayar yuran kursus bulan depan'], ['Go on a trip in 8 months', 'Melancong dalam 8 bulan']],
    [
      ['Long-term goals take many years to reach.', 'Matlamat jangka panjang mengambil masa bertahun-tahun.'],
      ['They usually involve large amounts.', 'Ia biasanya melibatkan jumlah yang besar.'],
    ],
    ['A house in 15 years is **long-term**. A phone, a course fee and a trip within months are short-term goals.', 'Rumah dalam 15 tahun ialah **jangka panjang**. Telefon, yuran kursus dan lawatan dalam beberapa bulan ialah matlamat jangka pendek.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Goal', 'Matlamat'), L('Time', 'Tempoh')], rows: [[L('Phone', 'Telefon'), L('6 months', '6 bulan')], [L('Course fee', 'Yuran kursus'), L('1 month', '1 bulan')], [L('Trip', 'Lawatan'), L('8 months', '8 bulan')], [L('House', 'Rumah'), L('15 years', '15 tahun')]] } }),

  q('m4c10_11', '10.1', 'refresh', PROC,
    ['After three months, Puan Lee finds that she spends more than planned on food. She changes her budget. Which step of the financial management process is this?', 'Selepas tiga bulan, Puan Lee mendapati dia berbelanja lebih daripada yang dirancang untuk makanan. Dia mengubah bajetnya. Langkah manakah dalam proses pengurusan kewangan ini?'],
    [['Reviewing and revising progress', 'Mengkaji semula dan menyemak kemajuan'], ['Setting financial goals', 'Menetapkan matlamat kewangan'], ['Assessing financial status', 'Menilai kedudukan kewangan'], ['Carrying out the financial plan', 'Melaksanakan pelan kewangan']],
    [
      ['She is checking how the plan is going and adjusting it.', 'Dia menyemak perjalanan pelan dan menyesuaikannya.'],
      ['This is the last step, which can lead back to the start.', 'Ini langkah terakhir, yang boleh kembali ke permulaan.'],
    ],
    ['Comparing results with the plan and changing it is **reviewing and revising progress**. Carrying out the plan is following it, not changing it.', 'Membandingkan keputusan dengan pelan dan mengubahnya ialah **mengkaji semula dan menyemak kemajuan**. Melaksanakan pelan bermaksud mengikutinya, bukan mengubahnya.']),

  q('m4c10_12', '10.1', 'refresh', BUD,
    ['**Table 1** shows how Hana uses her net income of **RM3 000** a month. What percentage of her income is spent on **food**?', '**Jadual 1** menunjukkan cara Hana menggunakan pendapatan bersihnya sebanyak **RM3 000** sebulan. Berapakah peratusan pendapatannya dibelanjakan untuk **makanan**?'],
    ['20%', '6%', '25%', '60%'],
    [
      ['Percentage = part ÷ whole × 100%.', 'Peratusan = bahagian ÷ keseluruhan × 100%.'],
      ['600 ÷ 3 000 × 100%.', '600 ÷ 3 000 × 100%.'],
    ],
    ['600 ÷ 3 000 × 100% = **20%**. 25% is rent (750); 6% and 60% misplace the decimal.', '600 ÷ 3 000 × 100% = **20%**. 25% ialah sewa (750); 6% dan 60% salah meletakkan titik perpuluhan.'],
    { figure: budget([['Fixed savings', 'Simpanan tetap', '300'], ['Rent', 'Sewa', '750'], ['Food', 'Makanan', '600'], ['Transport', 'Pengangkutan', '400'], ['Others', 'Lain-lain', '950']]), work: [{ expr: '600 ÷ 3 000 × 100%' }, { expr: '= 20%' }] }),

  q('m4c10_13', '10.1', 'refresh', CASH,
    ['Zul has a monthly deficit. Which action is the **best** way to turn it into a surplus?', 'Zul mengalami kurangan setiap bulan. Tindakan manakah cara **terbaik** untuk menjadikannya lebihan?'],
    [['Cut variable expenses such as eating out', 'Mengurangkan perbelanjaan tidak tetap seperti makan di luar'], ['Use a credit card to pay for daily needs', 'Menggunakan kad kredit untuk keperluan harian'], ['Stop paying his loan instalments', 'Berhenti membayar ansuran pinjaman'], ['Take a personal loan every month', 'Membuat pinjaman peribadi setiap bulan']],
    [
      ['A deficit means spending more than earning.', 'Kurangan bermaksud berbelanja lebih daripada pendapatan.'],
      ['Borrowing only moves the problem to next month.', 'Meminjam hanya menangguhkan masalah ke bulan depan.'],
    ],
    ['**Cutting variable expenses** reduces spending for real. Credit cards and loans add debt; skipping loan instalments brings penalties.', '**Mengurangkan perbelanjaan tidak tetap** benar-benar mengurangkan belanja. Kad kredit dan pinjaman menambah hutang; tidak membayar ansuran membawa penalti.']),

  q('m4c10_14', '10.1', 'advance', FEAS,
    ['**Table 1** shows Siti\'s plan to buy a laptop. By how much must she **increase** her monthly saving to buy it in 6 months?', '**Jadual 1** menunjukkan rancangan Siti untuk membeli komputer riba. Berapakah dia perlu **menambah** simpanan bulanannya untuk membelinya dalam 6 bulan?'],
    ['RM100', 'RM450', 'RM600', 'RM16.67'],
    [
      ['Needed each month: 2 700 ÷ 6.', 'Diperlukan setiap bulan: 2 700 ÷ 6.'],
      ['RM450 needed − RM350 saved now.', 'RM450 diperlukan − RM350 disimpan sekarang.'],
    ],
    ['2 700 ÷ 6 = 450, so she needs 450 − 350 = **RM100** more each month. RM450 is the full monthly amount; RM600 is the total shortfall over 6 months (2 700 − 2 100), not per month.', '2 700 ÷ 6 = 450, maka dia perlu 450 − 350 = **RM100** lagi setiap bulan. RM450 ialah jumlah bulanan penuh; RM600 ialah jumlah kekurangan bagi 6 bulan (2 700 − 2 100), bukan sebulan.'],
    { figure: { kind: 'table', caption: TABLE1, head: [ITEM, L('Details', 'Butiran')], rows: [[L('Laptop price', 'Harga komputer riba'), 'RM2 700'], [L('Time', 'Tempoh'), L('6 months', '6 bulan')], [L('Monthly saving now', 'Simpanan bulanan sekarang'), 'RM350']] }, work: [{ expr: '2 700 ÷ 6 = 450' }, { expr: '450 − 350 = RM100' }] }),
])

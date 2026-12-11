import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK T4 · BAB 10: CONSUMER MATHEMATICS: FINANCIAL MANAGEMENT · subtopic practice
   15 for 10.1 Financial planning and management (m4c10_15 – 29), never in an objective set.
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

export const MT4C10_PRACTICE = Object.fromEntries([
  q('m4c10_15', '10.1', 'refresh', PROC,
    ['What is the **last step** in the financial management process?', 'Apakah **langkah terakhir** dalam proses pengurusan kewangan?'],
    [['Reviewing and revising progress', 'Mengkaji semula dan menyemak kemajuan'], ['Setting financial goals', 'Menetapkan matlamat kewangan'], ['Creating a financial plan', 'Mewujudkan pelan kewangan'], ['Assessing financial status', 'Menilai kedudukan kewangan']],
    [
      ['The five steps: set goals, assess status, create a plan, carry it out, …', 'Lima langkah: tetapkan matlamat, nilai kedudukan, wujudkan pelan, laksanakan, …'],
      ['After carrying out a plan, you check how well it worked.', 'Selepas melaksanakan pelan, anda menyemak keberkesanannya.'],
    ],
    ['The process ends with **reviewing and revising progress**, which may send you back to adjust the goals or the plan.', 'Proses berakhir dengan **mengkaji semula dan menyemak kemajuan**, yang mungkin membawa anda kembali menyesuaikan matlamat atau pelan.']),

  q('m4c10_16', '10.1', 'refresh', SMART,
    ['In a **SMART** goal, what does the letter **T** stand for?', 'Dalam matlamat **SMART**, apakah maksud huruf **T**?'],
    [['Time-bound', 'Tempoh masa (Time-bound)'], ['Total', 'Jumlah (Total)'], ['Target', 'Sasaran (Target)'], ['Tax', 'Cukai (Tax)']],
    [
      ['A SMART goal says by when it will be reached.', 'Matlamat SMART menyatakan bila ia akan dicapai.'],
      ['Specific, Measurable, Attainable, Realistic, T…', 'Spesifik, Boleh diukur, Boleh dicapai, Realistik, T…'],
    ],
    ['T = **Time-bound**: the goal has a deadline, such as "in 12 months".', 'T = **Tempoh masa (Time-bound)**: matlamat mempunyai tarikh akhir, seperti "dalam 12 bulan".']),

  q('m4c10_17', '10.1', 'refresh', INC,
    ['Which of the following is **active income**?', 'Antara berikut, yang manakah **pendapatan aktif**?'],
    [['Wages from a part-time job', 'Upah kerja sambilan'], ['Interest from a savings account', 'Faedah daripada akaun simpanan'], ['Dividends from shares', 'Dividen daripada saham'], ['Rent from a shop lot', 'Sewa daripada lot kedai']],
    [
      ['Active income is earned by working.', 'Pendapatan aktif diperoleh dengan bekerja.'],
      ['Interest, dividends and rent come from money or property you own.', 'Faedah, dividen dan sewa datang daripada wang atau harta yang dimiliki.'],
    ],
    ['**Wages from a part-time job** need you to work: active. Interest, dividends and rent are passive income.', '**Upah kerja sambilan** memerlukan anda bekerja: aktif. Faedah, dividen dan sewa ialah pendapatan pasif.']),

  q('m4c10_18', '10.1', 'refresh', INC,
    ['**Table 1** shows some of Encik Faiz\'s monthly expenses. Which is a **variable expense**?', '**Jadual 1** menunjukkan sebahagian perbelanjaan bulanan Encik Faiz. Manakah **perbelanjaan tidak tetap**?'],
    [['Electricity bill', 'Bil elektrik'], ['House rent', 'Sewa rumah'], ['Insurance premium', 'Premium insurans'], ['Car loan instalment', 'Ansuran pinjaman kereta']],
    [
      ['A variable expense changes from month to month.', 'Perbelanjaan tidak tetap berubah setiap bulan.'],
      ['Which bill depends on how much you use?', 'Bil manakah bergantung pada jumlah penggunaan?'],
    ],
    ['The **electricity bill** changes with usage (RM90 – RM160): variable. Rent, insurance premiums and loan instalments are the same each month: fixed.', '**Bil elektrik** berubah mengikut penggunaan (RM90 – RM160): tidak tetap. Sewa, premium insurans dan ansuran pinjaman sama setiap bulan: tetap.'],
    { figure: budget([['House rent', 'Sewa rumah', '900'], ['Insurance premium', 'Premium insurans', '150'], ['Car loan instalment', 'Ansuran pinjaman kereta', '650'], ['Electricity bill', 'Bil elektrik', '90 – 160']]) }),

  q('m4c10_19', '10.1', 'refresh', BUD,
    ['Using **Table 1**, find Encik Faiz\'s total **fixed expenses** a month.', 'Menggunakan **Jadual 1**, cari jumlah **perbelanjaan tetap** sebulan Encik Faiz.'],
    ['RM1 700', 'RM1 860', 'RM1 550', 'RM1 050'],
    [
      ['Fixed: rent, insurance premium, car loan instalment.', 'Tetap: sewa, premium insurans, ansuran pinjaman kereta.'],
      ['900 + 150 + 650.', '900 + 150 + 650.'],
    ],
    ['900 + 150 + 650 = **RM1 700**. RM1 860 also adds the highest electricity bill, which is variable.', '900 + 150 + 650 = **RM1 700**. RM1 860 turut menambah bil elektrik tertinggi, yang tidak tetap.'],
    { figure: budget([['House rent', 'Sewa rumah', '900'], ['Insurance premium', 'Premium insurans', '150'], ['Car loan instalment', 'Ansuran pinjaman kereta', '650'], ['Electricity bill', 'Bil elektrik', '90 – 160']]), work: [{ expr: '900 + 150 + 650 = RM1 700' }] }),

  q('m4c10_20', '10.1', 'advance', INC,
    ['**Table 1** shows Puan Nora\'s gross salary and deductions. Find her **net income**.', '**Jadual 1** menunjukkan gaji kasar dan potongan Puan Nora. Cari **pendapatan bersihnya**.'],
    ['RM4 300', 'RM5 700', 'RM4 450', 'RM4 850'],
    [
      ['Net income = gross income − deductions.', 'Pendapatan bersih = pendapatan kasar − potongan.'],
      ['5 000 − 550 − 150.', '5 000 − 550 − 150.'],
    ],
    ['5 000 − 550 − 150 = **RM4 300**. RM4 450 subtracts only the EPF; RM5 700 adds the deductions.', '5 000 − 550 − 150 = **RM4 300**. RM4 450 hanya menolak KWSP; RM5 700 menambah potongan.'],
    { figure: budget([['Gross salary', 'Gaji kasar', '5 000'], ['EPF contribution', 'Caruman KWSP', '550'], ['Income tax', 'Cukai pendapatan', '150']]), work: [{ expr: '5 000 − 550 − 150' }, { expr: '= RM4 300' }] }),

  q('m4c10_21', '10.1', 'refresh', BUD,
    ['Daniel\'s net income is **RM3 800** a month. He keeps **10%** as fixed savings. How much does he save each month?', 'Pendapatan bersih Daniel ialah **RM3 800** sebulan. Dia menyimpan **10%** sebagai simpanan tetap. Berapakah dia menyimpan setiap bulan?'],
    ['RM380', 'RM38', 'RM3 420', 'RM3 800'],
    [
      ['10% means 10 out of 100.', '10% bermaksud 10 daripada 100.'],
      ['3 800 ÷ 10.', '3 800 ÷ 10.'],
    ],
    ['10% of 3 800 = **RM380**. RM3 420 is what is left to spend; RM38 is 1%.', '10% daripada 3 800 = **RM380**. RM3 420 ialah baki untuk dibelanjakan; RM38 ialah 1%.']),

  q('m4c10_22', '10.1', 'advance', CASH,
    ['**Table 1** shows Wani\'s monthly budget. Does she have a surplus or a deficit, and how much?', '**Jadual 1** menunjukkan bajet bulanan Wani. Adakah dia mempunyai lebihan atau kurangan, dan berapa?'],
    [['A deficit of RM180', 'Kurangan RM180'], ['A surplus of RM180', 'Lebihan RM180'], ['A surplus of RM100', 'Lebihan RM100'], ['A deficit of RM2 980', 'Kurangan RM2 980']],
    [
      ['Total out = 280 + 1 400 + 1 300.', 'Jumlah keluar = 280 + 1 400 + 1 300.'],
      ['2 800 − 2 980 = ?', '2 800 − 2 980 = ?'],
    ],
    ['She spends RM2 980 but earns RM2 800: a **deficit of RM180** (negative cash flow). A surplus of RM100 forgets the fixed savings.', 'Dia berbelanja RM2 980 tetapi berpendapatan RM2 800: **kurangan RM180** (aliran tunai negatif). Lebihan RM100 terlupa simpanan tetap.'],
    { figure: budget([['Net income', 'Pendapatan bersih', '2 800'], ['Fixed savings', 'Simpanan tetap', '280'], ['Fixed expenses', 'Perbelanjaan tetap', '1 400'], ['Variable expenses', 'Perbelanjaan tidak tetap', '1 300']]), work: [{ expr: '280 + 1 400 + 1 300 = 2 980' }, { expr: '2 800 − 2 980 = −180' }] }),

  q('m4c10_23', '10.1', 'refresh', BUD,
    ['What is an **emergency fund** for?', 'Apakah tujuan **dana kecemasan**?'],
    [['To pay for unexpected events such as illness or losing a job', 'Membayar peristiwa tidak dijangka seperti sakit atau kehilangan kerja'], ['To pay for holidays', 'Membayar percutian'], ['To pay the monthly rent', 'Membayar sewa bulanan'], ['To buy things on sale', 'Membeli barang jualan murah']],
    [
      ['"Emergency" means something sudden and unplanned.', '"Kecemasan" bermaksud sesuatu yang mengejut dan tidak dirancang.'],
      ['Rent and holidays can be planned in the budget.', 'Sewa dan percutian boleh dirancang dalam bajet.'],
    ],
    ['An emergency fund covers **unexpected events** like illness, repairs or losing a job. Planned spending such as rent or a holiday belongs in the normal budget.', 'Dana kecemasan menampung **peristiwa tidak dijangka** seperti sakit, pembaikan atau kehilangan kerja. Perbelanjaan terancang seperti sewa atau percutian termasuk dalam bajet biasa.']),

  q('m4c10_24', '10.1', 'advance', FEAS,
    ['**Table 1** shows Hafiz\'s goal and his monthly surplus. Is his goal achievable?', '**Jadual 1** menunjukkan matlamat Hafiz dan lebihan bulanannya. Adakah matlamatnya boleh dicapai?'],
    [['Yes: he needs RM300 a month and has RM320', 'Ya: dia perlukan RM300 sebulan dan mempunyai RM320'], ['No: he needs RM360 a month', 'Tidak: dia perlukan RM360 sebulan'], ['No: he needs RM3 600 a month', 'Tidak: dia perlukan RM3 600 sebulan'], ['Yes: he needs only RM30 a month', 'Ya: dia hanya perlukan RM30 sebulan']],
    [
      ['Monthly amount needed = 3 600 ÷ 12.', 'Jumlah bulanan diperlukan = 3 600 ÷ 12.'],
      ['Compare it with his surplus of RM320.', 'Bandingkan dengan lebihannya RM320.'],
    ],
    ['3 600 ÷ 12 = RM300 ≤ RM320, so **yes, it is achievable**. RM360 divides by 10 instead of 12.', '3 600 ÷ 12 = RM300 ≤ RM320, maka **ya, boleh dicapai**. RM360 membahagi dengan 10 dan bukan 12.'],
    { figure: { kind: 'table', caption: TABLE1, head: [ITEM, L('Details', 'Butiran')], rows: [[L('Goal', 'Matlamat'), L('Holiday', 'Percutian')], [L('Amount', 'Jumlah'), 'RM3 600'], [L('Time', 'Tempoh'), L('12 months', '12 bulan')], [L('Monthly surplus', 'Lebihan bulanan'), 'RM320']] }, work: [{ expr: '3 600 ÷ 12 = 300' }, { expr: '300 ≤ 320' }] }),

  q('m4c10_25', '10.1', 'refresh', FEAS,
    ['Amira saves **RM250** a month. How many months will she take to save **RM4 000**?', 'Amira menyimpan **RM250** sebulan. Berapa bulankah dia akan ambil untuk menyimpan **RM4 000**?'],
    [['16 months', '16 bulan'], ['10 months', '10 bulan'], ['20 months', '20 bulan'], ['160 months', '160 bulan']],
    [
      ['Months = target ÷ monthly saving.', 'Bulan = sasaran ÷ simpanan bulanan.'],
      ['4 000 ÷ 250.', '4 000 ÷ 250.'],
    ],
    ['4 000 ÷ 250 = **16 months**. 160 months misplaces a zero.', '4 000 ÷ 250 = **16 bulan**. 160 bulan salah meletakkan sifar.']),

  q('m4c10_26', '10.1', 'refresh', BUD,
    ['**Table 1** shows how Rina uses her net income of **RM3 000**. What percentage of her income does she **save**?', '**Jadual 1** menunjukkan cara Rina menggunakan pendapatan bersihnya sebanyak **RM3 000**. Berapakah peratusan pendapatannya yang **disimpan**?'],
    ['15%', '45%', '10%', '30%'],
    [
      ['Savings = RM450.', 'Simpanan = RM450.'],
      ['450 ÷ 3 000 × 100%.', '450 ÷ 3 000 × 100%.'],
    ],
    ['450 ÷ 3 000 × 100% = **15%**. That is above the usual minimum of 10%. 45% misreads 450 as a percentage.', '450 ÷ 3 000 × 100% = **15%**. Ini melebihi minimum biasa 10%. 45% tersilap membaca 450 sebagai peratusan.'],
    { figure: budget([['Savings', 'Simpanan', '450'], ['Rent', 'Sewa', '800'], ['Food', 'Makanan', '700'], ['Transport', 'Pengangkutan', '350'], ['Others', 'Lain-lain', '700']]), work: [{ expr: '450 ÷ 3 000 × 100%' }, { expr: '= 15%' }] }),

  q('m4c10_27', '10.1', 'advance', CASH,
    ['**Table 1** shows Jason\'s cash flow for three months. Find his **total** cash flow for the three months.', '**Jadual 1** menunjukkan aliran tunai Jason bagi tiga bulan. Cari **jumlah** aliran tunainya bagi tiga bulan itu.'],
    [['A surplus of RM300', 'Lebihan RM300'], ['A surplus of RM400', 'Lebihan RM400'], ['A deficit of RM50', 'Kurangan RM50'], ['A surplus of RM350', 'Lebihan RM350']],
    [
      ['A deficit counts as a negative number.', 'Kurangan dikira sebagai nombor negatif.'],
      ['200 − 50 + 150.', '200 − 50 + 150.'],
    ],
    ['200 − 50 + 150 = **RM300 surplus**. RM400 adds the February deficit instead of subtracting it.', '200 − 50 + 150 = **lebihan RM300**. RM400 menambah kurangan Februari dan bukan menolaknya.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Month', 'Bulan'), L('Income (RM)', 'Pendapatan (RM)'), L('Expenses (RM)', 'Perbelanjaan (RM)')], rows: [[L('January', 'Januari'), '3 000', '2 800'], [L('February', 'Februari'), '3 000', '3 050'], [L('March', 'Mac'), '3 000', '2 850']] }, work: [{ expr: '200 + (−50) + 150' }, { expr: '= RM300' }] }),

  q('m4c10_28', '10.1', 'refresh', PROC,
    ['Which action is part of **carrying out** a financial plan?', 'Tindakan manakah ialah sebahagian daripada **melaksanakan** pelan kewangan?'],
    [['Putting RM200 into savings every month as planned', 'Memasukkan RM200 ke dalam simpanan setiap bulan seperti dirancang'], ['Deciding to buy a car in five years', 'Memutuskan untuk membeli kereta dalam lima tahun'], ['Listing all income and expenses', 'Menyenaraikan semua pendapatan dan perbelanjaan'], ['Changing the plan after a year', 'Mengubah pelan selepas setahun']],
    [
      ['Carrying out = doing what the plan says.', 'Melaksanakan = melakukan apa yang dirancang.'],
      ['Deciding a goal comes first; changing the plan comes last.', 'Memutuskan matlamat datang dahulu; mengubah pelan datang terakhir.'],
    ],
    ['**Saving RM200 every month as planned** is doing the plan. Deciding on a car is setting a goal; listing income and expenses is assessing status; changing the plan is reviewing.', '**Menyimpan RM200 setiap bulan seperti dirancang** ialah melaksanakan pelan. Memutuskan kereta ialah menetapkan matlamat; menyenaraikan pendapatan dan perbelanjaan ialah menilai kedudukan; mengubah pelan ialah mengkaji semula.']),

  q('m4c10_29', '10.1', 'advance', CASH,
    ['**Table 1** shows Encik Azri\'s monthly budget, which has a deficit. Which change gives him a **surplus**?', '**Jadual 1** menunjukkan bajet bulanan Encik Azri, yang mengalami kurangan. Perubahan manakah memberinya **lebihan**?'],
    [['Cut variable expenses by RM250', 'Mengurangkan perbelanjaan tidak tetap sebanyak RM250'], ['Cut variable expenses by RM150', 'Mengurangkan perbelanjaan tidak tetap sebanyak RM150'], ['Cut variable expenses by RM200', 'Mengurangkan perbelanjaan tidak tetap sebanyak RM200'], ['Increase fixed savings by RM100', 'Menambah simpanan tetap sebanyak RM100']],
    [
      ['Present deficit: 3 000 − (300 + 1 600 + 1 300) = −200.', 'Kurangan sekarang: 3 000 − (300 + 1 600 + 1 300) = −200.'],
      ['A cut must be more than RM200 to give a surplus.', 'Pengurangan mesti lebih daripada RM200 untuk memberi lebihan.'],
    ],
    ['The deficit is RM200, so cutting **RM250** leaves a RM50 surplus. Cutting RM200 only breaks even; RM150 still leaves a deficit; saving more makes the deficit bigger.', 'Kurangannya RM200, maka mengurangkan **RM250** memberi lebihan RM50. Mengurangkan RM200 hanya seimbang; RM150 masih kurangan; menyimpan lebih membesarkan kurangan.'],
    { figure: budget([['Net income', 'Pendapatan bersih', '3 000'], ['Fixed savings', 'Simpanan tetap', '300'], ['Fixed expenses', 'Perbelanjaan tetap', '1 600'], ['Variable expenses', 'Perbelanjaan tidak tetap', '1 300']]), work: [{ expr: '300 + 1 600 + 1 300 = 3 200' }, { expr: '3 000 − 3 200 = −200' }, { expr: '−200 + 250 = 50' }] }),
])

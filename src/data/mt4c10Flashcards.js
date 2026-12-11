import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 10: CONSUMER MATHEMATICS: FINANCIAL MANAGEMENT
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c10f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C10_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'fproc', label: L('The process', 'Proses') },
  { id: 'fgoal', label: L('SMART goals', 'Matlamat SMART') },
  { id: 'fincome', label: L('Income & expenses', 'Pendapatan & perbelanjaan') },
  { id: 'fbudget', label: L('Budget & cash flow', 'Bajet & aliran tunai') },
  { id: 'fplan', label: L('Is it achievable?', 'Boleh dicapai?') },
]

const P = ['10.1 Financial Management Process', '10.1 Proses Pengurusan Kewangan']
const G = ['10.1 SMART Goals', '10.1 Matlamat SMART']
const I = ['10.1 Income and Expenses', '10.1 Pendapatan dan Perbelanjaan']
const B = ['10.1 Budget and Cash Flow', '10.1 Bajet dan Aliran Tunai']
const F = ['10.1 Feasibility', '10.1 Kebolehlaksanaan']

export const MT4C10_FLASHCARDS = [
  /* ---------- The process ---------- */
  f('m4c10f_1', 'fproc', P, ['Financial management', 'Pengurusan kewangan'], ['Planning and controlling how money is earned, spent and saved', 'Merancang dan mengawal cara wang diperoleh, dibelanjakan dan disimpan'], null),
  f('m4c10f_2', 'fproc', P, ['Step 1 of the process', 'Langkah 1 proses'], ['Set financial goals', 'Menetapkan matlamat kewangan'], null),
  f('m4c10f_3', 'fproc', P, ['Step 2 of the process', 'Langkah 2 proses'], ['Assess your financial status', 'Menilai kedudukan kewangan'], null),
  f('m4c10f_4', 'fproc', P, ['Step 3 of the process', 'Langkah 3 proses'], ['Create a financial plan', 'Mewujudkan pelan kewangan'], null),
  f('m4c10f_5', 'fproc', P, ['Step 4 of the process', 'Langkah 4 proses'], ['Carry out the financial plan', 'Melaksanakan pelan kewangan'], null),
  f('m4c10f_6', 'fproc', P, ['Step 5 of the process', 'Langkah 5 proses'], ['Review and revise progress', 'Mengkaji semula dan menyemak kemajuan'], null),
  f('m4c10f_7', 'fproc', P, ['Listing all income and expenses', 'Menyenaraikan semua pendapatan dan perbelanjaan'], ['Assessing financial status', 'Menilai kedudukan kewangan'], null),
  f('m4c10f_8', 'fproc', P, ['Saving the planned amount each month', 'Menyimpan jumlah yang dirancang setiap bulan'], ['Carrying out the plan', 'Melaksanakan pelan'], null),
  f('m4c10f_9', 'fproc', P, ['Changing the budget after a few months', 'Mengubah bajet selepas beberapa bulan'], ['Reviewing and revising', 'Mengkaji semula dan menyemak'], null),
  f('m4c10f_10', 'fproc', P, ['Why review a plan?', 'Mengapa mengkaji semula pelan?'], ['Income, needs and prices change', 'Pendapatan, keperluan dan harga berubah'], null),
  f('m4c10f_11', 'fproc', P, ['Emergency fund', 'Dana kecemasan'], ['Money kept for unexpected events', 'Wang disimpan untuk peristiwa tidak dijangka'], null),
  f('m4c10f_12', 'fproc', P, ['Fixed savings', 'Simpanan tetap'], ['A set amount saved first, e.g. 10% of income', 'Jumlah tetap disimpan dahulu, cth. 10% pendapatan'], ['Pay yourself first.', 'Bayar diri sendiri dahulu.']),

  /* ---------- SMART goals ---------- */
  f('m4c10f_13', 'fgoal', G, ['S in SMART', 'S dalam SMART'], ['Specific', 'Spesifik'], null),
  f('m4c10f_14', 'fgoal', G, ['M in SMART', 'M dalam SMART'], ['Measurable', 'Boleh diukur'], null),
  f('m4c10f_15', 'fgoal', G, ['A in SMART', 'A dalam SMART'], ['Attainable', 'Boleh dicapai'], null),
  f('m4c10f_16', 'fgoal', G, ['R in SMART', 'R dalam SMART'], ['Realistic', 'Realistik'], null),
  f('m4c10f_17', 'fgoal', G, ['T in SMART', 'T dalam SMART'], ['Time-bound', 'Tempoh masa'], null),
  f('m4c10f_18', 'fgoal', G, ['"Save money for the future"', '"Simpan wang untuk masa depan"'], ['Not SMART: no amount, no deadline', 'Bukan SMART: tiada jumlah, tiada tarikh akhir'], null),
  f('m4c10f_19', 'fgoal', G, ['"Save RM1 200 in 12 months for a bicycle"', '"Simpan RM1 200 dalam 12 bulan untuk basikal"'], ['SMART', 'SMART'], null),
  f('m4c10f_20', 'fgoal', G, ['Short-term goal', 'Matlamat jangka pendek'], ['Reached soon, e.g. a phone in 6 months', 'Dicapai segera, cth. telefon dalam 6 bulan'], null),
  f('m4c10f_21', 'fgoal', G, ['Long-term goal', 'Matlamat jangka panjang'], ['Takes many years, e.g. a house or retirement', 'Mengambil masa bertahun, cth. rumah atau persaraan'], null),
  f('m4c10f_22', 'fgoal', G, ['Needs or wants first?', 'Keperluan atau kehendak dahulu?'], ['Needs first', 'Keperluan dahulu'], null),
  f('m4c10f_23', 'fgoal', G, ['A goal that is not realistic', 'Matlamat yang tidak realistik'], ['Too large for the income or time', 'Terlalu besar bagi pendapatan atau masa'], null),
  f('m4c10f_24', 'fgoal', G, ['Why make goals measurable?', 'Mengapa matlamat perlu boleh diukur?'], ['So progress can be checked', 'Supaya kemajuan boleh disemak'], null),

  /* ---------- Income & expenses ---------- */
  f('m4c10f_25', 'fincome', I, ['Active income', 'Pendapatan aktif'], ['Earned by working, e.g. salary, wages, commission', 'Diperoleh dengan bekerja, cth. gaji, upah, komisen'], null),
  f('m4c10f_26', 'fincome', I, ['Passive income', 'Pendapatan pasif'], ['From assets, e.g. rent, dividends, interest', 'Daripada aset, cth. sewa, dividen, faedah'], null),
  f('m4c10f_27', 'fincome', I, ['Gross income', 'Pendapatan kasar'], ['Income before deductions', 'Pendapatan sebelum potongan'], null),
  f('m4c10f_28', 'fincome', I, ['Net income', 'Pendapatan bersih'], ['Gross income − deductions (e.g. EPF, tax)', 'Pendapatan kasar − potongan (cth. KWSP, cukai)'], null),
  f('m4c10f_29', 'fincome', I, ['Fixed expense', 'Perbelanjaan tetap'], ['Same amount every month', 'Jumlah sama setiap bulan'], null),
  f('m4c10f_30', 'fincome', I, ['Variable expense', 'Perbelanjaan tidak tetap'], ['Changes from month to month', 'Berubah setiap bulan'], null),
  f('m4c10f_31', 'fincome', I, ['House loan instalment', 'Ansuran pinjaman rumah'], ['Fixed expense', 'Perbelanjaan tetap'], null),
  f('m4c10f_32', 'fincome', I, ['Insurance premium', 'Premium insurans'], ['Fixed expense', 'Perbelanjaan tetap'], null),
  f('m4c10f_33', 'fincome', I, ['Electricity and water bills', 'Bil elektrik dan air'], ['Variable expense', 'Perbelanjaan tidak tetap'], null),
  f('m4c10f_34', 'fincome', I, ['Groceries and eating out', 'Barang dapur dan makan di luar'], ['Variable expense', 'Perbelanjaan tidak tetap'], null),
  f('m4c10f_35', 'fincome', I, ['Dividends from shares', 'Dividen daripada saham'], ['Passive income', 'Pendapatan pasif'], null),
  f('m4c10f_36', 'fincome', I, ['Overtime pay', 'Elaun lebih masa'], ['Active income', 'Pendapatan aktif'], null),

  /* ---------- Budget & cash flow ---------- */
  f('m4c10f_37', 'fbudget', B, ['Personal budget', 'Bajet peribadi'], ['A plan of expected income, savings and expenses', 'Pelan pendapatan, simpanan dan perbelanjaan dijangka'], null),
  f('m4c10f_38', 'fbudget', B, ['Cash flow', 'Aliran tunai'], ['Income − (savings + expenses)', 'Pendapatan − (simpanan + perbelanjaan)'], null),
  f('m4c10f_39', 'fbudget', B, ['Positive cash flow', 'Aliran tunai positif'], ['Surplus: income is more than spending', 'Lebihan: pendapatan melebihi belanja'], null),
  f('m4c10f_40', 'fbudget', B, ['Negative cash flow', 'Aliran tunai negatif'], ['Deficit: spending is more than income', 'Kurangan: belanja melebihi pendapatan'], null),
  f('m4c10f_41', 'fbudget', B, ['10% of RM3 800', '10% daripada RM3 800'], ['RM380', 'RM380'], null),
  f('m4c10f_42', 'fbudget', B, ['Income RM4 500, out RM3 900', 'Pendapatan RM4 500, keluar RM3 900'], ['Surplus RM600', 'Lebihan RM600'], null),
  f('m4c10f_43', 'fbudget', B, ['Income RM3 200, out RM3 450', 'Pendapatan RM3 200, keluar RM3 450'], ['Deficit RM250', 'Kurangan RM250'], null),
  f('m4c10f_44', 'fbudget', B, ['Percentage of income spent on an item', 'Peratusan pendapatan bagi satu perkara'], ['Item ÷ income × 100%', 'Perkara ÷ pendapatan × 100%'], null),
  f('m4c10f_45', 'fbudget', B, ['Best fix for a deficit', 'Cara terbaik membaiki kurangan'], ['Cut variable expenses\nor increase income', 'Kurangkan perbelanjaan tidak tetap\natau tambah pendapatan'], null),
  f('m4c10f_46', 'fbudget', B, ['Why not borrow to cover a deficit?', 'Mengapa tidak meminjam untuk menampung kurangan?'], ['Debt grows and the deficit returns', 'Hutang bertambah dan kurangan berulang'], null),
  f('m4c10f_47', 'fbudget', B, ['What to do with a surplus', 'Apa dibuat dengan lebihan'], ['Save, invest or build the emergency fund', 'Simpan, labur atau tambah dana kecemasan'], null),
  f('m4c10f_48', 'fbudget', B, ['Cash flow +200, −50, +150 over 3 months', 'Aliran tunai +200, −50, +150 dalam 3 bulan'], ['Total surplus RM300', 'Jumlah lebihan RM300'], null),

  /* ---------- Is it achievable? ---------- */
  f('m4c10f_49', 'fplan', F, ['Monthly saving needed', 'Simpanan bulanan diperlukan'], ['Goal amount ÷ number of months', 'Jumlah matlamat ÷ bilangan bulan'], null),
  f('m4c10f_50', 'fplan', F, ['Months needed', 'Bulan diperlukan'], ['Goal amount ÷ monthly saving', 'Jumlah matlamat ÷ simpanan bulanan'], null),
  f('m4c10f_51', 'fplan', F, ['A goal is achievable when', 'Matlamat boleh dicapai apabila'], ['Monthly saving needed ≤ monthly surplus', 'Simpanan bulanan diperlukan ≤ lebihan bulanan'], null),
  f('m4c10f_52', 'fplan', F, ['RM6 000 in 2 years: per month', 'RM6 000 dalam 2 tahun: sebulan'], ['RM250', 'RM250'], null),
  f('m4c10f_53', 'fplan', F, ['RM4 000 at RM250 a month', 'RM4 000 pada RM250 sebulan'], ['16 months', '16 bulan'], null),
  f('m4c10f_54', 'fplan', F, ['RM3 600 in 12 months, surplus RM320', 'RM3 600 dalam 12 bulan, lebihan RM320'], ['Achievable (needs RM300)', 'Boleh dicapai (perlu RM300)'], null),
  f('m4c10f_55', 'fplan', F, ['Goal not achievable: three fixes', 'Matlamat tidak boleh dicapai: tiga penyelesaian'], ['Save more\nAllow more time\nLower the target', 'Simpan lebih\nPanjangkan tempoh\nKurangkan sasaran'], null),
  f('m4c10f_56', 'fplan', F, ['Extra saving needed each month', 'Simpanan tambahan setiap bulan'], ['Needed per month − current saving', 'Diperlukan sebulan − simpanan sekarang'], null),
  f('m4c10f_57', 'fplan', F, ['Slip: forgetting to change years to months', 'Kesilapan: terlupa menukar tahun kepada bulan'], ['1 year = 12 months', '1 tahun = 12 bulan'], null),
  f('m4c10f_58', 'fplan', F, ['Slip: leaving out fixed savings in the budget', 'Kesilapan: tidak memasukkan simpanan tetap dalam bajet'], ['Subtract savings before finding the surplus', 'Tolak simpanan sebelum mencari lebihan'], null),
  f('m4c10f_59', 'fplan', F, ['Slip: treating a deficit as positive', 'Kesilapan: menganggap kurangan sebagai positif'], ['A deficit is negative cash flow', 'Kurangan ialah aliran tunai negatif'], null),
  f('m4c10f_60', 'fplan', F, ['Evaluating a plan', 'Menilai pelan'], ['Compare the money needed with the money available', 'Bandingkan wang diperlukan dengan wang yang ada'], null),
]

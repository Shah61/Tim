import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 10: CONSUMER MATHEMATICS: FINANCIAL MANAGEMENT
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c10_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C10_SPEED_SETS = [
  { id: 'm4c10_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c10_exp', label: L('Fixed or variable?', 'Tetap atau tidak tetap?'), sub: L('Sort the expense', 'Kelaskan perbelanjaan') },
  { id: 'm4c10_inc', label: L('Active or passive?', 'Aktif atau pasif?'), sub: L('Sort the income', 'Kelaskan pendapatan') },
  { id: 'm4c10_flow', label: L('Surplus or deficit?', 'Lebihan atau kurangan?'), sub: L('Income − savings − expenses', 'Pendapatan − simpanan − perbelanjaan') },
  { id: 'm4c10_save', label: L('Save per month', 'Simpan sebulan'), sub: L('Goal ÷ months', 'Matlamat ÷ bulan') },
]

const rm = (n) => 'RM' + String(Math.round(Math.abs(n) * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

/* --- Fixed or variable: [en, ms, fixed?] --- */
const EXP = [
  ['House rent', 'Sewa rumah', true], ['Groceries', 'Barang dapur', false], ['Car loan instalment', 'Ansuran pinjaman kereta', true], ['Electricity bill', 'Bil elektrik', false],
  ['Insurance premium', 'Premium insurans', true], ['Eating out', 'Makan di luar', false], ['Housing loan instalment', 'Ansuran pinjaman perumahan', true], ['Petrol', 'Petrol', false],
  ['Monthly PTPTN repayment', 'Bayaran balik PTPTN bulanan', true], ['Water bill', 'Bil air', false], ['School bus fee', 'Yuran bas sekolah', true], ['Entertainment', 'Hiburan', false],
  ['Phone top-up', 'Tambah nilai telefon', false], ['Childcare fee', 'Yuran taska', true],
]
const EXP_CHOICES = [{ key: 'f', label: L('Fixed', 'Tetap') }, { key: 'v', label: L('Variable', 'Tidak tetap') }]
const expItems = EXP.map(([en, ms, fixed], i) => ({
  id: 'm4c10s_exp_' + i, set: 'm4c10_exp',
  prompt: L(en, ms), ask: L('Fixed or variable expense?', 'Perbelanjaan tetap atau tidak tetap?'),
  choices: EXP_CHOICES, answer: fixed ? 'f' : 'v', fixed: true,
  why: fixed ? L('The same amount every month.', 'Jumlah sama setiap bulan.') : L('The amount changes from month to month.', 'Jumlahnya berubah setiap bulan.'),
}))

/* --- Active or passive: [en, ms, active?] --- */
const INC = [
  ['Monthly salary', 'Gaji bulanan', true], ['House rental', 'Sewa rumah', false], ['Dividends from shares', 'Dividen daripada saham', false], ['Overtime pay', 'Elaun lebih masa', true],
  ['Sales commission', 'Komisen jualan', true], ['Interest from savings', 'Faedah daripada simpanan', false], ['Part-time job wages', 'Upah kerja sambilan', true], ['Royalty from a book written years ago', 'Royalti daripada buku yang ditulis bertahun lalu', false],
  ['Fees for tuition classes taught', 'Yuran kelas tuisyen yang diajar', true], ['Rent from a shop lot', 'Sewa daripada lot kedai', false], ['Bonus from an employer', 'Bonus daripada majikan', true], ['Profit share from a unit trust', 'Agihan untung amanah saham', false],
]
const INC_CHOICES = [{ key: 'a', label: L('Active', 'Aktif') }, { key: 'p', label: L('Passive', 'Pasif') }]
const incItems = INC.map(([en, ms, active], i) => ({
  id: 'm4c10s_inc_' + i, set: 'm4c10_inc',
  prompt: L(en, ms), ask: L('Active or passive income?', 'Pendapatan aktif atau pasif?'),
  choices: INC_CHOICES, answer: active ? 'a' : 'p', fixed: true,
  why: active ? L('Earned by working.', 'Diperoleh dengan bekerja.') : L('Comes from money or property you own.', 'Datang daripada wang atau harta yang dimiliki.'),
}))

/* --- Surplus or deficit: [income, savings, expenses] --- */
const FLOW = [[4500, 450, 3450], [3200, 320, 3130], [2800, 280, 2300], [5000, 500, 4700], [3000, 300, 2500], [3600, 360, 3400], [2500, 250, 2100], [4200, 420, 3900], [3800, 380, 3000], [6000, 600, 5100], [2900, 290, 2810], [3500, 350, 3000]]
const flowItems = FLOW.map(([inc, sav, exp], i) => {
  const net = inc - sav - exp
  const lab = (v) => (v >= 0 ? L(`Surplus ${rm(v)}`, `Lebihan ${rm(v)}`) : L(`Deficit ${rm(v)}`, `Kurangan ${rm(v)}`))
  const vals = [net, -net, inc - exp, net - sav]
  const uniq = []
  for (const v of [...vals, net + 100, net - 100]) if (uniq.length < 4 && !uniq.some((u) => u === v)) uniq.push(v)
  return {
    id: 'm4c10s_flow_' + i, set: 'm4c10_flow',
    prompt: L(`Income ${rm(inc)}, savings ${rm(sav)}, expenses ${rm(exp)}`, `Pendapatan ${rm(inc)}, simpanan ${rm(sav)}, perbelanjaan ${rm(exp)}`),
    ask: L('Cash flow?', 'Aliran tunai?'),
    choices: uniq.map((v, j) => ({ key: 'abcd'[j], label: lab(v) })), answer: 'a',
    why: L(`${inc} − ${sav} − ${exp} = ${String(net).replace('-', '−')}`, `${inc} − ${sav} − ${exp} = ${String(net).replace('-', '−')}`),
  }
})

/* --- Save per month: [goal, months] --- */
const SAVE = [[1200, 12], [6000, 24], [3600, 12], [2700, 6], [4800, 16], [900, 6], [5000, 20], [2400, 8], [7200, 36], [1500, 10], [3000, 15], [8400, 24]]
const saveItems = SAVE.map(([goal, m], i) => {
  const right = goal / m
  const vals = [right]
  for (const w of [goal / (m / 12 * 10), goal / 12, right * 2, right + 50, right - 50]) if (vals.length < 4 && w > 0 && !vals.some((v) => rm(v) === rm(w))) vals.push(w)
  return {
    id: 'm4c10s_save_' + i, set: 'm4c10_save',
    prompt: L(`${rm(goal)} in ${m} months`, `${rm(goal)} dalam ${m} bulan`),
    ask: L('Save how much a month?', 'Simpan berapa sebulan?'),
    choices: vals.map((v, j) => ({ key: 'abcd'[j], label: L(rm(v), rm(v)) })), answer: 'a',
    why: L(`${goal} ÷ ${m} = ${rm(right)}`, `${goal} ÷ ${m} = ${rm(right)}`),
  }
})

export const MT4C10_SPEED = [...expItems, ...incItems, ...flowItems, ...saveItems]

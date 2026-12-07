import { L } from './dsl.js'
import { mulberry32 } from '../lib/util.js'

/* ================================================================
   Teacher & school mock data — Cikgu Farah Nadia, SMK Taman Seri Murni
   ================================================================ */

export const TEACHER = {
  name: 'Farah Nadia',
  title: 'Cikgu Farah',
  subject: L('Mathematics', 'Matematik'),
  school: 'SMK Taman Seri Murni',
  hoursSaved: 6.5,
}

export const HEAT_COLS = [
  { id: 'f1.int', label: L('Integers', 'Integer'), sub: 'T1·1' },
  { id: 'f1.alg', label: L('Alg. expr.', 'Ungkapan'), sub: 'T1·5' },
  { id: 'f1.le', label: L('Lin. eq.', 'Pers. lin.'), sub: 'T1·6' },
  { id: 'f2.fact', label: L('Factorise', 'Faktor'), sub: 'T2·2' },
  { id: '311', label: L('Form', 'Bentuk'), sub: '3.1.1' },
  { id: '312', label: L('Subject', 'Perkara'), sub: '3.1.2' },
  { id: '313', label: L('Substitute', 'Ganti'), sub: '3.1.3' },
  { id: '314', label: L('Problems', 'Masalah'), sub: '3.1.4' },
]

const NAMES = [
  ['Aiman Hakimi', 'm'], ['Nurul Izzah', 'f'], ['Lim Wei Jie', 'm'], ['Kavya Raman', 'f'], ['Muhammad Haziq', 'm'], ['Tan Mei Ling', 'f'],
  ['Arjun Nair', 'm'], ['Siti Aisyah', 'f'], ['Daniel Wong', 'm'], ['Farhan Iskandar', 'm'], ['Amirah Sofea', 'f'], ['Jason Lee', 'm'],
  ['Priya Devi', 'f'], ['Hafiz Rahman', 'm'], ['Chloe Tan', 'f'], ['Irfan Danial', 'm'], ['Nur Alya', 'f'], ['Ravi Kumar', 'm'],
  ['Ong Jia Hui', 'f'], ['Adam Haris', 'm'], ['Puteri Balqis', 'f'], ['Ken Lau', 'm'], ['Thivya Shree', 'f'], ['Aqil Zafran', 'm'],
  ['Wong Kai Xin', 'f'], ['Syafiqah Hani', 'f'], ['Harith Iman', 'm'], ['Yap Zi Yang', 'm'], ['Deepa Lakshmi', 'f'], ['Luqman Hakim', 'm'],
  ['Nadia Sofia', 'f'], ['Ivan Chong', 'm'],
]

const NEGCOEF_ROOT = ['Aiman Hakimi', 'Farhan Iskandar', 'Jason Lee', 'Ravi Kumar', 'Adam Haris', 'Aqil Zafran', 'Luqman Hakim']
const NEGCOEF_SLIP = ['Tan Mei Ling', 'Nur Alya', 'Ken Lau', 'Yap Zi Yang']
const TRANSPOSE = ['Muhammad Haziq', 'Amirah Sofea', 'Daniel Wong', 'Puteri Balqis', 'Harith Iman', 'Ivan Chong']
const PARTDIV = ['Chloe Tan', 'Irfan Danial', 'Syafiqah Hani', 'Deepa Lakshmi']

function buildRoster() {
  const rnd = mulberry32(2026)
  return NAMES.map(([name, g], i) => {
    const ability = 42 + Math.round(rnd() * 46)
    const noise = () => Math.round((rnd() - 0.5) * 18)
    const cell = (base) => Math.max(8, Math.min(98, base + noise()))
    const m = {
      'f1.int': cell(ability + 6), 'f1.alg': cell(ability + 8), 'f1.le': cell(ability + 2), 'f2.fact': cell(ability),
      311: cell(ability + 4), 312: cell(ability - 6), 313: cell(ability - 2), 314: cell(ability - 12),
    }
    const mis = []
    if (NEGCOEF_ROOT.includes(name)) { mis.push('negcoef'); m['f1.int'] = Math.min(m['f1.int'], 34 + Math.round(rnd() * 10)); m[312] = Math.min(m[312], 30 + Math.round(rnd() * 12)) }
    if (NEGCOEF_SLIP.includes(name)) { mis.push('negcoef'); m[312] = Math.min(m[312], 40 + Math.round(rnd() * 10)) }
    if (TRANSPOSE.includes(name)) { mis.push('transpose'); m['f1.le'] = Math.min(m['f1.le'], 40 + Math.round(rnd() * 10)); m[312] = Math.min(m[312], 42) }
    if (PARTDIV.includes(name)) { mis.push('partdiv'); m[312] = Math.min(m[312], 48) }
    if (name === 'Aiman Hakimi') Object.assign(m, { 'f1.int': 41, 'f1.alg': 74, 'f1.le': 63, 'f2.fact': 71, 311: 70, 312: 44, 313: 58, 314: 38 })
    const vals = Object.values(m)
    const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
    const trend = Array.from({ length: 6 }, (_, k) => Math.max(10, Math.min(98, avg - 10 + k * 2 + Math.round((rnd() - 0.5) * 8))))
    trend[5] = avg
    const days = name === 'Muhammad Haziq' ? 0 : Math.max(1, Math.round(1 + rnd() * 5))
    return {
      id: 's' + i,
      name,
      first: name.split(' ')[0] === 'Muhammad' || name.split(' ')[0] === 'Nur' || name.split(' ')[0] === 'Siti' ? name.split(' ').slice(0, 2).join(' ') : name.split(' ')[0],
      g,
      m,
      avg,
      trend,
      days,
      lastSeen: name === 'Muhammad Haziq' ? 9 : Math.round(rnd() * 2),
      mis,
      rootGap: NEGCOEF_ROOT.includes(name),
      hint: Math.round(10 + rnd() * 40),
      calib: rnd() > 0.7 ? 'over' : rnd() > 0.5 ? 'under' : 'good',
      b40: rnd() > 0.68,
    }
  })
}

export const ROSTER = buildRoster()

export const CLASSES = [
  { id: '2amanah', name: '2 Amanah', subject: L('Mathematics', 'Matematik'), students: 32, avg: 62, active: 28, period: L('Period 3 · 9:10 am', 'Waktu 3 · 9:10 pagi'), room: 'Bilik 2A', topic: L('3.1 Algebraic Formulae', '3.1 Rumus Algebra'), readiness: 64, alerts: 3, trend: [55, 56, 58, 57, 60, 62] },
  { id: '2bestari', name: '2 Bestari', subject: L('Mathematics', 'Matematik'), students: 30, avg: 68, active: 27, period: L('Period 6 · 11:20 am', 'Waktu 6 · 11:20 pagi'), room: 'Bilik 2B', topic: L('3.1 Algebraic Formulae', '3.1 Rumus Algebra'), readiness: 79, alerts: 1, trend: [62, 63, 65, 66, 66, 68] },
  { id: '3cemerlang', name: '3 Cemerlang', subject: L('Mathematics', 'Matematik'), students: 34, avg: 71, active: 31, period: L('Period 8 · 1:00 pm', 'Waktu 8 · 1:00 ptg'), room: 'Makmal 1', topic: L('5.2 Trigonometric Ratios', '5.2 Nisbah Trigonometri'), readiness: 83, alerts: 0, trend: [66, 67, 69, 70, 70, 71] },
]

export const CLUSTERS = [
  {
    id: 'negcoef',
    count: 11,
    severity: 'high',
    title: L('Sign dropped when dividing by a negative coefficient', 'Tanda hilang apabila membahagi dengan pekali negatif'),
    example: { q: 'y = 5 − 2x', wrong: 'x = {y − 5}/{2}', right: 'x = {5 − y}/{2}' },
    root: L('7 of 11 also failed a Form 1 probe on dividing negatives (SP 1.2.4)', '7 daripada 11 juga gagal soalan diagnostik T1 tentang pembahagian negatif (SP 1.2.4)'),
    rootShort: L('Form 1 integers', 'Integer T1'),
    forecast: L('Will resurface in Ch 8 Graphs of Functions and Ch 10 Gradient', 'Akan muncul semula dalam Bab 8 Graf Fungsi dan Bab 10 Kecerunan'),
    students: [...NEGCOEF_ROOT, ...NEGCOEF_SLIP],
    rootStudents: NEGCOEF_ROOT,
  },
  {
    id: 'transpose',
    count: 6,
    severity: 'med',
    title: L('Moving terms across “=” without changing the sign', 'Memindahkan sebutan merentasi “=” tanpa menukar tanda'),
    example: { q: 'y = 5 − 2x', wrong: 'x = {5 + y}/{2}', right: 'x = {5 − y}/{2}' },
    root: L('Linked to the “move it across” shortcut — balance method fixes it', 'Berkait dengan jalan pintas “pindah ke sebelah” — kaedah neraca membaikinya'),
    rootShort: L('Form 1 linear eq.', 'Pers. linear T1'),
    forecast: L('Affects Ch 7 Linear Inequalities revision', 'Menjejaskan ulang kaji Bab 7 Ketaksamaan Linear'),
    students: TRANSPOSE,
    rootStudents: [],
  },
  {
    id: 'partdiv',
    count: 4,
    severity: 'low',
    title: L('Dividing only one term of an expression', 'Membahagi satu sebutan sahaja'),
    example: { q: 'y = 5 − 2x', wrong: 'x = 5 − {y}/{2}', right: 'x = {5 − y}/{2}' },
    root: L('Fraction bar not read as a bracket', 'Garis pecahan tidak dibaca sebagai kurungan'),
    rootShort: L('Alg. fractions', 'Pecahan algebra'),
    forecast: L('Minor — fixes with one worked example', 'Kecil — boleh dibaiki dengan satu contoh'),
    students: PARTDIV,
    rootStudents: [],
  },
]

export const PLAN_15 = [
  { min: '0–3', title: L('Hook: the kantin debt', 'Cetusan: hutang kantin'), body: L('“You owe RM6 in RM2 debts — how many debts?” Students answer on mini whiteboards. Surfaces the sign rule without naming it.', '“Kamu berhutang RM6 dalam hutang RM2 — berapa hutang?” Murid jawab di papan putih mini. Mencungkil peraturan tanda tanpa menyebutnya.') },
  { min: '3–8', title: L('Worked example: the sign travels with the number', 'Contoh: tanda bergerak bersama nombor'), body: L('Board: y = 5 − 2x. Circle “−2x” as one unit. Divide by −2, not 2. Then tidy (y − 5)/(−2) → (5 − y)/2.', 'Papan: y = 5 − 2x. Bulatkan “−2x” sebagai satu unit. Bahagi dengan −2, bukan 2. Kemudian kemaskan (y − 5)/(−2) → (5 − y)/2.') },
  { min: '8–12', title: L('Pair practice (AI-matched pairs)', 'Latihan berpasangan (dipadankan AI)'), body: L('5 pairs: one secure student + one from the cluster. 4 rearranging questions, check by substituting a number.', '5 pasangan: seorang murid kukuh + seorang daripada kluster. 4 soalan susun semula, semak dengan menggantikan nombor.') },
  { min: '12–15', title: L('Exit ticket in the app', 'Tiket keluar dalam aplikasi'), body: L('3 questions auto-sent to the 11 students. Results land on your dashboard before recess.', '3 soalan dihantar automatik kepada 11 murid. Keputusan masuk ke papan pemuka sebelum rehat.') },
]

export const PAIRS = [
  ['Lim Wei Jie', 'Aiman Hakimi'], ['Ong Jia Hui', 'Farhan Iskandar'], ['Arjun Nair', 'Jason Lee'], ['Wong Kai Xin', 'Ravi Kumar'], ['Nurul Izzah', 'Adam Haris'],
]

export const ALERTS = [
  { id: 'a1', kind: 'cluster', cls: '2 Amanah', title: L('11 students share one misconception', '11 murid berkongsi satu salah faham'), sub: L('Sign errors when dividing by a negative — root in Form 1', 'Silap tanda membahagi dengan negatif — punca di T1'), tone: 'coral' },
  { id: 'a2', kind: 'risk', cls: '2 Amanah', title: L('Haziq hasn’t logged in for 9 days', 'Haziq tidak log masuk selama 9 hari'), sub: L('Was active daily before. Last session ended mid-way on a hard question.', 'Sebelum ini aktif setiap hari. Sesi terakhir berhenti separuh jalan pada soalan sukar.'), tone: 'kunyit' },
  { id: 'a3', kind: 'pbd', cls: '2 Amanah', title: L('PBD evidence ready for SP 3.1.1–3.1.3', 'Eviden PBD sedia untuk SP 3.1.1–3.1.3'), sub: L('TP suggestions for 32 students, 4 need your judgement', 'Cadangan TP untuk 32 murid, 4 perlukan pertimbangan cikgu'), tone: 'sky' },
]

export const PBD_SPS = [
  { code: '3.1.1', key: 311, name: L('Form a formula', 'Membentuk rumus') },
  { code: '3.1.2', key: 312, name: L('Change the subject of a formula', 'Menukar perkara rumus') },
  { code: '3.1.3', key: 313, name: L('Find the value of a variable', 'Menentukan nilai pemboleh ubah') },
  { code: '3.1.4', key: 314, name: L('Solve problems', 'Menyelesaikan masalah') },
]

/* ---------------- School leadership ---------------- */
export const SCHOOL = {
  name: 'SMK Taman Seri Murni',
  district: L('PPD Petaling Utama · Selangor', 'PPD Petaling Utama · Selangor'),
  students: 1140,
  teachers: 78,
  leader: 'Pn. Hjh. Rohana',
  role: L('Principal', 'Pengetua'),
  active: 87,
  teacherActive: 74,
  hoursSaved: 412,
  hoursSplit: [
    { label: L('Marking', 'Penandaan'), v: 238 },
    { label: L('PBD reporting', 'Pelaporan PBD'), v: 121 },
    { label: L('Lesson prep', 'Persediaan PdP'), v: 53 },
  ],
  understanding: [52, 53, 55, 54, 57, 58, 60, 61, 63, 64],
  understandingLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10'],
  // SPM headcount — GPS (lower is better)
  headcount: {
    points: [
      { k: 'TOV', v: 5.12, note: L('Form 4 final', 'Akhir T4') },
      { k: 'AR1', v: 5.03, note: L('Test 1', 'Ujian 1') },
      { k: 'AR2', v: 4.86, note: L('Mid-year', 'Pertengahan tahun') },
      { k: 'AR3', v: 4.71, note: L('Trial', 'Percubaan') },
    ],
    etr: 4.6,
    projected: 4.63,
    withPlan: 4.44,
    borderline: 46,
  },
  forms: ['T1', 'T2', 'T3', 'T4', 'T5'],
  formSubjects: ['bm', 'bi', 'mt', 'sn', 'sj'],
  formHeat: [
    [74, 70, 64, 66, 69],
    [72, 73, 58, 63, 61],
    [75, 71, 66, 68, 70],
    [77, 74, 61, 60, 72],
    [79, 76, 64, 62, 73],
  ],
  topMis: [
    { title: L('Operations with negative numbers', 'Operasi nombor negatif'), sub: L('Form 1 gap showing up in Forms 1–3', 'Jurang T1 muncul di T1–T3'), n: 214, subj: 'mt' },
    { title: L('Present perfect vs past simple', 'Present perfect vs past simple'), sub: L('Forms 2–4', 'T2–T4'), n: 141, subj: 'bi' },
    { title: L('Reading roots off brackets', 'Membaca punca daripada kurungan'), sub: L('Form 4–5 · costs SPM marks', 'T4–5 · kos markah SPM'), n: 63, subj: 'mt' },
    { title: L('Cause vs effect in Sejarah essays', 'Sebab vs kesan dalam esei Sejarah'), sub: L('Form 4–5 · must-pass subject', 'T4–5 · subjek wajib lulus'), n: 58, subj: 'sj' },
  ],
  interventions: { ran: 37, lift: 18, base: 7 },
  equity: { b40: 14, others: 11 },
  offline: 214,
  warnings: 23,
  pbdAuto: 92,
}

export const PARENT = {
  child: 'Aiman',
  parent: 'Encik Hakimi',
  week: L('This week', 'Minggu ini'),
}

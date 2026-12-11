import { L } from './dsl.js'

/* ================================================================
   SPEED QUIZ — KSSM MATEMATIK T4 · BAB 7: GRAPHS OF MOTION
   Answers are computed from the tables, so the keys cannot drift.
   Set ids carry the m4c7_ prefix because best scores are saved by set id.
   ================================================================ */

export const MT4C7_SPEED_SETS = [
  { id: 'm4c7_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'm4c7_unit', label: L('Convert units', 'Tukar unit'), sub: L('m/s ↔ km/h', 'm/s ↔ km/j') },
  { id: 'm4c7_speed', label: L('Find the speed', 'Cari laju'), sub: L('Distance ÷ time', 'Jarak ÷ masa') },
  { id: 'm4c7_acc', label: L('Rate of change of speed', 'Kadar perubahan laju'), sub: L('Gradient of a speed-time graph', 'Kecerunan graf laju-masa') },
  { id: 'm4c7_what', label: L('What is it doing?', 'Apa yang berlaku?'), sub: L('Read the graph segment', 'Baca segmen graf') },
]

const fmt = (n) => String(Math.round(n * 100) / 100).replace('-', '−')
/** right answer first (key 'a'), then distinct wrong values */
function numChoices(right, wrongs, en, ms = en) {
  const vals = [right]
  for (const w of [...wrongs, right + 1, right + 2, right + 3]) if (vals.length < 4 && !vals.some((v) => fmt(v) === fmt(w))) vals.push(w)
  return vals.map((v, j) => ({ key: 'abcd'[j], label: L(`${fmt(v)} ${en}`, `${fmt(v)} ${ms}`) }))
}

/* --- Convert units: [value, 'ms' (m/s → km/h) | 'kmh' (km/h → m/s)] --- */
const UNIT = [[5, 'ms'], [10, 'ms'], [15, 'ms'], [20, 'ms'], [25, 'ms'], [30, 'ms'], [18, 'kmh'], [36, 'kmh'], [54, 'kmh'], [90, 'kmh'], [108, 'kmh'], [144, 'kmh']]
const unitItems = UNIT.map(([v, dir], i) => {
  const toKmh = dir === 'ms'
  const right = toKmh ? v * 3.6 : v / 3.6
  return {
    id: 'm4c7s_unit_' + i, set: 'm4c7_unit',
    prompt: toKmh ? L(`${v} m/s`, `${v} m/s`) : L(`${v} km/h`, `${v} km/j`),
    ask: toKmh ? L('In km/h?', 'Dalam km/j?') : L('In m/s?', 'Dalam m/s?'),
    choices: toKmh ? numChoices(right, [v / 3.6, v * 60, v * 36], 'km/h', 'km/j') : numChoices(right, [v * 3.6, v / 60, v / 36], 'm/s'),
    answer: 'a',
    why: toKmh ? L(`${v} × 3.6 = ${fmt(right)} km/h`, `${v} × 3.6 = ${fmt(right)} km/j`) : L(`${v} ÷ 3.6 = ${fmt(right)} m/s`, `${v} ÷ 3.6 = ${fmt(right)} m/s`),
  }
})

/* --- Find the speed: [distance, time, kind]  kind: 'kmh' (km, h) | 'ms' (m, s) | 'min' (km, minutes → km/h) --- */
const SPEED = [[120, 2, 'kmh'], [300, 20, 'ms'], [12, 20, 'min'], [180, 3, 'kmh'], [100, 8, 'ms'], [6, 15, 'min'], [450, 30, 'ms'], [210, 3.5, 'kmh'], [9, 10, 'min'], [80, 5, 'ms'], [270, 4.5, 'kmh'], [24, 40, 'min']]
const speedItems = SPEED.map(([d, t, kind], i) => {
  const right = kind === 'min' ? (d * 60) / t : d / t
  const [du, tu, su] = kind === 'ms' ? ['m', 's', ['m/s', 'm/s']] : kind === 'min' ? ['km', 'min', ['km/h', 'km/j']] : ['km', 'h', ['km/h', 'km/j']]
  const wrongs = kind === 'min' ? [d / t, right * 2, right / 2] : [d * t, right * 2, right / 2]
  return {
    id: 'm4c7s_speed_' + i, set: 'm4c7_speed',
    prompt: L(`${d} ${du} in ${t} ${tu}`, `${d} ${du} dalam ${t} ${tu === 'h' ? 'j' : tu}`),
    ask: L(`Speed in ${su[0]}?`, `Laju dalam ${su[1]}?`),
    choices: numChoices(right, wrongs, su[0], su[1]), answer: 'a',
    why: kind === 'min'
      ? L(`${t} min = ${fmt(t / 60)} h, so ${d} ÷ ${fmt(t / 60)} = ${fmt(right)} km/h`, `${t} min = ${fmt(t / 60)} jam, maka ${d} ÷ ${fmt(t / 60)} = ${fmt(right)} km/j`)
      : L(`${d} ÷ ${t} = ${fmt(right)} ${su[0]}`, `${d} ÷ ${t} = ${fmt(right)} ${su[1]}`),
  }
})

/* --- Rate of change of speed: [initial, final, seconds] in m/s --- */
const ACC = [[0, 20, 5], [0, 12, 4], [20, 0, 4], [10, 25, 5], [30, 6, 8], [4, 16, 3], [15, 0, 10], [8, 20, 6], [25, 5, 4], [0, 18, 6], [12, 0, 3], [6, 30, 12]]
const accItems = ACC.map(([u, v, t], i) => {
  const right = (v - u) / t
  return {
    id: 'm4c7s_acc_' + i, set: 'm4c7_acc',
    prompt: L(`${u} m/s → ${v} m/s in ${t} s`, `${u} m/s → ${v} m/s dalam ${t} s`),
    ask: L('Rate of change of speed?', 'Kadar perubahan laju?'),
    choices: numChoices(right, [-right, (v - u) * t, (v + u) / t], 'm/s²'), answer: 'a',
    why: L(`(${v} − ${u}) ÷ ${t} = ${fmt(right)} m/s²${right < 0 ? ' (slowing down)' : ''}`, `(${v} − ${u}) ÷ ${t} = ${fmt(right)} m/s²${right < 0 ? ' (laju berkurang)' : ''}`),
  }
})

/* --- What is it doing: [graph, from, to, seconds]  graph: 'dt' (distance in m) | 'st' (speed in m/s) --- */
const WHAT = [
  ['dt', 40, 40, 5], ['dt', 0, 60, 6], ['dt', 60, 0, 4], ['st', 12, 12, 8], ['st', 0, 20, 5], ['st', 20, 0, 4],
  ['st', 0, 0, 3], ['dt', 25, 25, 10], ['st', 5, 15, 2], ['dt', 10, 90, 8], ['st', 18, 6, 6], ['st', 30, 30, 10],
  ['dt', 100, 40, 3], ['st', 8, 24, 4],
]
const STATE = [
  { key: 'stop', label: L('Stationary', 'Pegun') }, { key: 'uni', label: L('Uniform speed', 'Laju seragam') },
  { key: 'up', label: L('Speeding up', 'Laju bertambah') }, { key: 'down', label: L('Slowing down', 'Laju berkurang') },
]
const NAME = { stop: ['stationary', 'pegun'], uni: ['uniform speed', 'laju seragam'], up: ['speeding up', 'laju bertambah'], down: ['slowing down', 'laju berkurang'] }
const whatItems = WHAT.map(([g, a, b, t], i) => {
  const ans = g === 'dt' ? (a === b ? 'stop' : 'uni') : a === b ? (a === 0 ? 'stop' : 'uni') : b > a ? 'up' : 'down'
  const reason = g === 'dt'
    ? (a === b ? ['distance does not change', 'jarak tidak berubah'] : ['straight line: distance changes steadily', 'garis lurus: jarak berubah secara tetap'])
    : (a === b ? (a === 0 ? ['speed is 0 throughout', 'laju 0 sepanjang masa'] : ['speed stays the same', 'laju kekal sama']) : b > a ? ['speed increases', 'laju bertambah'] : ['speed decreases', 'laju berkurang'])
  return {
    id: 'm4c7s_what_' + i, set: 'm4c7_what',
    prompt: g === 'dt'
      ? L(`Distance-time: ${a} m → ${b} m in ${t} s`, `Jarak-masa: ${a} m → ${b} m dalam ${t} s`)
      : L(`Speed-time: ${a} m/s → ${b} m/s in ${t} s`, `Laju-masa: ${a} m/s → ${b} m/s dalam ${t} s`),
    ask: L('What is the object doing?', 'Apakah keadaan objek itu?'),
    choices: STATE, answer: ans, fixed: true,
    why: L(`${NAME[ans][0][0].toUpperCase() + NAME[ans][0].slice(1)}: ${reason[0]}.`, `${NAME[ans][1][0].toUpperCase() + NAME[ans][1].slice(1)}: ${reason[1]}.`),
  }
})

export const MT4C7_SPEED = [...unitItems, ...speedItems, ...accItems, ...whatItems]

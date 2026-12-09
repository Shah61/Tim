import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T4 · Bab 2 (Matter and the Atomic Structure) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; matterAtom.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 4 textbook, Bab 2 (pp. 22–41): Activities 2.1–2.9,
   worked examples 1–3, Uji Kendiri 2.1–2.4 and Penilaian 2. */

const base = { subj: 'km', skill: 'km.f4.c2' }
const T = (x) => (Array.isArray(x) ? L(x[0], x[1]) : x)
export { T }

export function q(id, sp, tag, topic, prompt, options, hints, why, extra = {}) {
  return [
    id,
    {
      ...base,
      id,
      sp,
      tag,
      topic: T(topic),
      prompt: T(prompt),
      options: options.map((o, i) => ({ id: 'abcd'[i], text: T(o), ...(i === 0 ? { correct: true } : {}) })),
      hints: hints.map(T),
      why: T(why),
      ...extra,
    },
  ]
}

export const AX = {
  min: L('Time (min)', 'Masa (minit)'),
  temp: L('Temperature (°C)', 'Suhu (°C)'),
}

/** A heating or cooling curve drawn like the textbook's Diagrams 2.6 and 2.7:
    straight segments, a flat plateau at `level`, lettered turning points. */
export const curve = ({ from, level, to, letters = 'ABCD', min, max, ticks, dip }) => {
  const pts = dip
    ? [[0, from], [3, dip], [3.8, level], [7.6, level], [11, to]]
    : [[0, from], [3.5, level], [7.5, level], [11, to]]
  const marked = dip ? [pts[0], pts[2], pts[3], pts[4]] : pts
  const falling = from > to
  return {
    kind: 'rategraph',
    x: { label: AX.min, max: 12 },
    y: { label: AX.temp, min, max, ticks: ticks || [level] },
    curves: [{ pts, line: true }],
    guides: [],
    marks: marked.map(([x, y], i) => ({
      x,
      y,
      label: letters[i],
      dx: i === 0 ? 6 : i === 3 ? -14 : -4,
      dy: falling ? (i < 2 ? -8 : 16) : i < 2 ? 16 : -8,
    })),
  }
}

/** Relative atomic mass from natural abundance (used by the walkthrough). */
export const RAM = L(
  'Relative atomic mass = {Σ (% of isotope × mass of isotope)}/{100}',
  'Jisim atom relatif = {Σ (% isotop × jisim isotop)}/{100}',
)

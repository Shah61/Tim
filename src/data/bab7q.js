import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T4 · Bab 7 (Rate of Reaction) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; rateOfReaction.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 4 textbook, Bab 7 (pp. 218–251): its activities,
   Experiments 7.1–7.4, worked examples, Uji Kendiri and Penilaian 7. */

const base = { subj: 'km', skill: 'km.f4.c7' }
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

/* ---------- shared axis labels ---------- */
export const AX = {
  min: L('Time (min)', 'Masa (minit)'),
  s: L('Time (s)', 'Masa (s)'),
  gas: L('Volume of gas (cm³)', 'Isi padu gas (cm³)'),
  co2: L('Volume of CO₂ (cm³)', 'Isi padu CO₂ (cm³)'),
  h2: L('Volume of H₂ (cm³)', 'Isi padu H₂ (cm³)'),
  o2: L('Volume of O₂ (cm³)', 'Isi padu O₂ (cm³)'),
}

/** Points on a "volume of gas against time" curve that rises and levels off at `V`. */
export const rise = (V, k, tEnd, steps = 14) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = (tEnd * i) / steps
    return [t, Math.round(V * (1 - Math.exp(-k * t)) * 10) / 10]
  })

/** A results table laid out like the textbook: one row of times, one row of readings. */
export const timeTable = (timeHead, times, rowHead, values, caption = L('Table 1', 'Jadual 1')) => ({
  kind: 'table',
  caption,
  head: [timeHead, ...times.map(String)],
  rows: [[rowHead, ...values.map(String)]],
})

/** Rates use the same units in both languages except "min" / "minit". */
export const U = {
  cm3min: L('cm³ min⁻¹', 'cm³ minit⁻¹'),
  cm3s: 'cm³ s⁻¹',
  gmin: L('g min⁻¹', 'g minit⁻¹'),
}
/** `n` followed by a bilingual unit, e.g. v('12.0', U.cm3min). */
export const v = (n, unit) => (typeof unit === 'string' ? `${n} ${unit}` : L(`${n} ${unit.en}`, `${n} ${unit.ms}`))

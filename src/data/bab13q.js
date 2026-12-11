import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T5 · Bab 5 (Consumer and Industrial Chemistry / Kimia Konsumer dan Industri).
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; consumerChemistry.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 5 textbook, Bab 5 (pp. 164–197): Jadual 5.1–5.8,
   Eksperimen 5A, Rajah 5.1–5.27, Uji Kendiri 5.1–5.6 and the Ujian Pencapaian. */

const base = { subj: 'km', skill: 'km.f5.c5' }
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

export const TAB = L('Table 1', 'Jadual 1')

/** A table figure: every cell may be [en, ms] or a plain string. */
export const tbl = (head, rows) => ({ kind: 'table', caption: TAB, head: head.map(T), rows: rows.map((r) => r.map(T)) })

/** Structural formula helpers for the 'struct' figure. */
export const CH = (t, b, extra = {}) => ({ t, b, ...extra })

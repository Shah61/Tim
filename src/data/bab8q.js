import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T4 · Bab 8 (Manufactured Substances in Industry / Bahan Buatan dalam Industri).
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; manufacturedSubstances.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 4 textbook, Bab 8 (pp. 252–274): Eksperimen 8.1,
   Rajah 8.1–8.15, Jadual 8.3 and 8.5, Uji Kendiri 8.1–8.4 and Penilaian 8. */

const base = { subj: 'km', skill: 'km.f4.c8' }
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

/** Atom arrangement: pure metal vs alloy. */
export const PURE = (label, extra = {}) => ({ type: 'pure', label, ...extra })
export const ALLOY = (label, extra = {}) => ({ type: 'alloy', label, ...extra })

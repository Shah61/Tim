import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T5 · Bab 4 (Polymer / Polimer).
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; polymer.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 5 textbook, Bab 4 (pp. 142–163): Jadual 4.1–4.5,
   Eksperimen 4A and 4B, Aktiviti Makmal 4A–4C and Uji Kendiri 4.1–4.3. */

const base = { subj: 'km', skill: 'km.f5.c4' }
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

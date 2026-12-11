import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T4 · Bab 1 (Introduction to Chemistry / Pengenalan kepada Kimia) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; introChemistry.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 4 textbook, Bab 1 (pp. 2–20): Rajah 1.2–1.12,
   Eksperimen 1.1, Gambar foto 1.1–1.5, Uji Kendiri 1.1–1.3 and the lab safety pages (pp. viii). */

const base = { subj: 'km', skill: 'km.f4.c1' }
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

/** A table figure: tbl([[en, ms] | str, ...head], rows) — every cell may be [en, ms] or a plain string. */
export const tbl = (head, rows) => ({ kind: 'table', caption: TAB, head: head.map(T), rows: rows.map((r) => r.map(T)) })

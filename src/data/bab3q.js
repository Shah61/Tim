import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T4 · Bab 3 (The Mole Concept, Chemical Formula and Equation) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; moleConcept.js spreads it across A–D. */

const base = { subj: 'km', skill: 'km.f4.c3' }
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

/* Relative atomic masses used across Bab 3 (KSSM data booklet values). */
export const RAM = { H: 1, He: 4, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: '35.5', K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127, Pb: 207 }

/** A "Table 1" figure listing the relative atomic masses a calculation needs: ramTable('C', 'O') */
export const ramTable = (...syms) => ({
  kind: 'table',
  caption: L('Table 1', 'Jadual 1'),
  head: [L('Element', 'Unsur'), L('Relative atomic mass', 'Jisim atom relatif')],
  rows: syms.map((s) => [s, String(RAM[s])]),
})

import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T5 · Bab 2 / DSKP 10.0 (Carbon Compounds) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; carbonCompounds.js spreads it across A–D. */

const base = { subj: 'km', skill: 'km.f5.c2' }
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

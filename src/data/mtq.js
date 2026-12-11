import { L } from './dsl.js'

/* Shared builder for KSSM Mathematics chapter-practice questions (same layout as the Kimia chapters).
   const q = mq('f4.quad.func')            // mq(skill, { upright: true }) keeps capital set names upright
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   - Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   - Options are written with the correct answer FIRST; the chapter module spreads it across A–D.
   - cp: true marks a chapter-practice question, so it runs in the same flow as Kimia
     (hint ladder, show-answer walkthrough, right answer shown after a wrong pick).
   - In prompts, put expressions in backticks (`x² − 4x + 3 = 0`) so letters are drawn as maths. */

const T = (x) => (Array.isArray(x) ? L(x[0], x[1]) : x)
export { T }

export const mq = (skill, base = {}) => (id, sp, tag, topic, prompt, options, hints, why, extra = {}) => [
  id,
  {
    subj: 'mt',
    cp: true,
    skill,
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

/** Merge a chapter's files into the exports Topic.jsx and the checker expect. */
export function chapterPools(set1, ...practice) {
  const questions = Object.assign({}, set1, ...practice)
  const qids = Object.keys(questions).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
  const sets = [{ id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(set1) }]
  const inSets = new Set(sets.flatMap((s) => s.qids))
  // Authored with the right answer first; spread it evenly across A–D.
  for (const [key, q] of Object.entries(questions)) {
    const n = Number(key.split('_')[1])
    const right = q.options.findIndex((o) => o.correct)
    const [opt] = q.options.splice(right, 1)
    q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
  }
  return { questions, qids, sets, practiceQids: qids.filter((id) => !inSets.has(id)) }
}

/** A flash card: f(id, deck, [tag], [front], [back], [tip]). */
export const card = (id, deck, tag, front, back, tip) => ({
  id, deck, tag: L(tag[0], tag[1]), front: L(front[0], front[1]), back: L(back[0], back[1]), tip: tip ? L(tip[0], tip[1]) : null,
})

/** A cartesian figure for y = ax² + bx + c with sensible defaults. */
export const quadFig = (a, b, c, { x = [-4, 4], y = [-6, 6], xt, yt, marks, vline, label, caption, extra } = {}) => ({
  kind: 'cartesian',
  x: { min: x[0], max: x[1], ticks: xt || range(x[0], x[1]) },
  y: { min: y[0], max: y[1], ticks: yt || [] },
  curves: [{ quad: [a, b, c], ...(label ? { label, at: label.at } : {}) }, ...(extra || [])],
  ...(marks ? { marks } : {}),
  ...(vline ? { vline } : {}),
  ...(caption ? { caption } : {}),
})
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

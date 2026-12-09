import { L } from './dsl.js'
import { BAB7_SET1 } from './bab7Set1.js'
import { BAB7_PRACTICE_A } from './bab7PracticeA.js'
import { BAB7_PRACTICE_B } from './bab7PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 7: KADAR TINDAK BALAS (RATE OF REACTION)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style, 3–4 questions per subtopic (b7_1 – b7_14)
   - Subtopic practice: 15 questions for each of 7.1 – 7.4 (b7_15 – b7_74)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB7_QUESTIONS = { ...BAB7_SET1, ...BAB7_PRACTICE_A, ...BAB7_PRACTICE_B }

const QID_LIST = Object.keys(BAB7_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB7_QIDS = QID_LIST

export const BAB7_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB7_SET1) },
]
const IN_SETS = new Set(BAB7_SETS.flatMap((s) => s.qids))
export const BAB7_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB7_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

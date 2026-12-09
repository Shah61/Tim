import { L } from './dsl.js'
import { BAB5_SET1 } from './bab5Set1.js'
import { BAB5_PRACTICE_A } from './bab5PracticeA.js'
import { BAB5_PRACTICE_B } from './bab5PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 5: IKATAN KIMIA (CHEMICAL BOND)
   Same layout as Bab 6:
   - Objective Set 1: whole chapter, SPM style, 2 questions per subtopic (b5_1 – b5_14)
   - Subtopic practice: 15 questions for each of 5.1 – 5.7 (b5_15 – b5_119)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB5_QUESTIONS = { ...BAB5_SET1, ...BAB5_PRACTICE_A, ...BAB5_PRACTICE_B }

const QID_LIST = Object.keys(BAB5_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB5_QIDS = QID_LIST

export const BAB5_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB5_SET1) },
]
const IN_SETS = new Set(BAB5_SETS.flatMap((s) => s.qids))
export const BAB5_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB5_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

import { L } from './dsl.js'
import { BAB10_SET1 } from './bab10Set1.js'
import { BAB10_PRACTICE_A } from './bab10PracticeA.js'
import { BAB10_PRACTICE_B } from './bab10PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 5 · BAB 2 (DSKP 10.0): SEBATIAN KARBON (CARBON COMPOUNDS)
   Same standardized layout as Bab 5 & Bab 6:
   - Objective Set 1: whole chapter, SPM style, 14 questions (b10_1 – b10_14)
   - Subtopic practice: 15 questions for each of 2.1 – 2.4 (b10_15 – b10_74)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB10_QUESTIONS = { ...BAB10_SET1, ...BAB10_PRACTICE_A, ...BAB10_PRACTICE_B }

const QID_LIST = Object.keys(BAB10_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB10_QIDS = QID_LIST

export const BAB10_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB10_SET1) },
]
const IN_SETS = new Set(BAB10_SETS.flatMap((s) => s.qids))
export const BAB10_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB10_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

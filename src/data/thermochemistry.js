import { L } from './dsl.js'
import { BAB11_SET1 } from './bab11Set1.js'
import { BAB11_PRACTICE_A } from './bab11PracticeA.js'
import { BAB11_PRACTICE_B } from './bab11PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 5 · BAB 3 (DSKP 11.0): TERMOKIMIA (THERMOCHEMISTRY)
   Same standardized layout as Bab 5, Bab 6 & Bab 10:
   - Objective Set 1: whole chapter, SPM style, 14 questions (b11_1 – b11_14)
   - Subtopic practice: 15 questions for each of 3.1 – 3.3 (b11_15 – b11_59)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB11_QUESTIONS = { ...BAB11_SET1, ...BAB11_PRACTICE_A, ...BAB11_PRACTICE_B }

const QID_LIST = Object.keys(BAB11_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB11_QIDS = QID_LIST

export const BAB11_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB11_SET1) },
]
const IN_SETS = new Set(BAB11_SETS.flatMap((s) => s.qids))
export const BAB11_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB11_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

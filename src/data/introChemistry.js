import { L } from './dsl.js'
import { BAB1_SET1 } from './bab1Set1.js'
import { BAB1_PRACTICE_A } from './bab1PracticeA.js'
import { BAB1_PRACTICE_B } from './bab1PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 1: PENGENALAN KEPADA KIMIA (INTRODUCTION TO CHEMISTRY)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style (b1_1 – b1_14)
   - Subtopic practice: 15 questions for each of 1.1 – 1.3 (b1_15 – b1_59)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB1_QUESTIONS = { ...BAB1_SET1, ...BAB1_PRACTICE_A, ...BAB1_PRACTICE_B }

const QID_LIST = Object.keys(BAB1_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB1_QIDS = QID_LIST

export const BAB1_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB1_SET1) },
]
const IN_SETS = new Set(BAB1_SETS.flatMap((s) => s.qids))
export const BAB1_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB1_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

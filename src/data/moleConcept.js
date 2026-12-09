import { L } from './dsl.js'
import { BAB3_SET1 } from './bab3Set1.js'
import { BAB3_PRACTICE_A } from './bab3PracticeA.js'
import { BAB3_PRACTICE_B } from './bab3PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 3: KONSEP MOL, FORMULA DAN PERSAMAAN KIMIA (THE MOLE CONCEPT, CHEMICAL FORMULA AND EQUATION)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style, 3–4 questions per subtopic (b3_1 – b3_14)
   - Subtopic practice: 15 questions for each of 3.1 – 3.4 (b3_15 – b3_74)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB3_QUESTIONS = { ...BAB3_SET1, ...BAB3_PRACTICE_A, ...BAB3_PRACTICE_B }

const QID_LIST = Object.keys(BAB3_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB3_QIDS = QID_LIST

export const BAB3_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB3_SET1) },
]
const IN_SETS = new Set(BAB3_SETS.flatMap((s) => s.qids))
export const BAB3_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB3_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

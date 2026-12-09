import { L } from './dsl.js'
import { BAB9_SET1 } from './bab9Set1.js'
import { BAB9_PRACTICE_A } from './bab9PracticeA.js'
import { BAB9_PRACTICE_B } from './bab9PracticeB.js'
import { BAB9_PRACTICE_C } from './bab9PracticeC.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 5 · BAB 1: KESEIMBANGAN REDOKS (REDOX EQUILIBRIUM)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style, 2–3 questions per subtopic (b9_1 – b9_14)
   - Subtopic practice: 15 questions for each of 1.1 – 1.6 (b9_15 – b9_104)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB9_QUESTIONS = { ...BAB9_SET1, ...BAB9_PRACTICE_A, ...BAB9_PRACTICE_B, ...BAB9_PRACTICE_C }

const QID_LIST = Object.keys(BAB9_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB9_QIDS = QID_LIST

export const BAB9_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB9_SET1) },
]
const IN_SETS = new Set(BAB9_SETS.flatMap((s) => s.qids))
export const BAB9_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB9_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

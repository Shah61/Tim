import { L } from './dsl.js'
import { BAB8_SET1 } from './bab8Set1.js'
import { BAB8_PRACTICE_A } from './bab8PracticeA.js'
import { BAB8_PRACTICE_B } from './bab8PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 8: BAHAN BUATAN DALAM INDUSTRI (MANUFACTURED SUBSTANCES IN INDUSTRY)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style (b8_1 – b8_14)
   - Subtopic practice: 15 questions for each of 8.1 – 8.4 (b8_15 – b8_74)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB8_QUESTIONS = { ...BAB8_SET1, ...BAB8_PRACTICE_A, ...BAB8_PRACTICE_B }

const QID_LIST = Object.keys(BAB8_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB8_QIDS = QID_LIST

export const BAB8_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB8_SET1) },
]
const IN_SETS = new Set(BAB8_SETS.flatMap((s) => s.qids))
export const BAB8_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB8_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

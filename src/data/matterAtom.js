import { L } from './dsl.js'
import { BAB2_SET1 } from './bab2Set1.js'
import { BAB2_PRACTICE_A } from './bab2PracticeA.js'
import { BAB2_PRACTICE_B } from './bab2PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 2: JIRIM DAN STRUKTUR ATOM (MATTER AND THE ATOMIC STRUCTURE)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style, 3–4 questions per subtopic (b2_1 – b2_14)
   - Subtopic practice: 15 questions for each of 2.1 – 2.4 (b2_15 – b2_74)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB2_QUESTIONS = { ...BAB2_SET1, ...BAB2_PRACTICE_A, ...BAB2_PRACTICE_B }

const QID_LIST = Object.keys(BAB2_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB2_QIDS = QID_LIST

export const BAB2_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB2_SET1) },
]
const IN_SETS = new Set(BAB2_SETS.flatMap((s) => s.qids))
export const BAB2_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB2_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

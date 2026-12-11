import { L } from './dsl.js'
import { BAB12_SET1 } from './bab12Set1.js'
import { BAB12_PRACTICE_A } from './bab12PracticeA.js'
import { BAB12_PRACTICE_B } from './bab12PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 5 · BAB 4: POLIMER (POLYMER)   [DSKP 12.0, ids b12_]
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style (b12_1 – b12_14)
   - Subtopic practice: 15 questions for each of 4.1 – 4.3 (b12_15 – b12_59)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB12_QUESTIONS = { ...BAB12_SET1, ...BAB12_PRACTICE_A, ...BAB12_PRACTICE_B }

const QID_LIST = Object.keys(BAB12_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB12_QIDS = QID_LIST

export const BAB12_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB12_SET1) },
]
const IN_SETS = new Set(BAB12_SETS.flatMap((s) => s.qids))
export const BAB12_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB12_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

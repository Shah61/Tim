import { L } from './dsl.js'
import { BAB4_SET1 } from './bab4Set1.js'
import { BAB4_PRACTICE_A } from './bab4PracticeA.js'
import { BAB4_PRACTICE_B } from './bab4PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 4 · BAB 4: JADUAL BERKALA UNSUR (THE PERIODIC TABLE OF ELEMENTS)
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style, 2 questions per subtopic (b4_1 – b4_14)
   - Subtopic practice: 15 questions for each of 4.1 – 4.7 (b4_15 – b4_119)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB4_QUESTIONS = { ...BAB4_SET1, ...BAB4_PRACTICE_A, ...BAB4_PRACTICE_B }

const QID_LIST = Object.keys(BAB4_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB4_QIDS = QID_LIST

export const BAB4_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB4_SET1) },
]
const IN_SETS = new Set(BAB4_SETS.flatMap((s) => s.qids))
export const BAB4_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB4_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

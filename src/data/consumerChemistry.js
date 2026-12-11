import { L } from './dsl.js'
import { BAB13_SET1 } from './bab13Set1.js'
import { BAB13_PRACTICE_A } from './bab13PracticeA.js'
import { BAB13_PRACTICE_B } from './bab13PracticeB.js'

/* ================================================================
   KSSM KIMIA TINGKATAN 5 · BAB 5: KIMIA KONSUMER DAN INDUSTRI (CONSUMER AND INDUSTRIAL CHEMISTRY)   [DSKP 13.0, ids b13_]
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM style (b13_1 – b13_14)
   - Subtopic practice: 15 questions for each of 5.1 – 5.6 (b13_15 – b13_104)
   A question is in ONE pool only, never both.
   ================================================================ */

export const BAB13_QUESTIONS = { ...BAB13_SET1, ...BAB13_PRACTICE_A, ...BAB13_PRACTICE_B }

const QID_LIST = Object.keys(BAB13_QUESTIONS).sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]))
export const BAB13_QIDS = QID_LIST

export const BAB13_SETS = [
  { id: 's1', label: L('Set 1', 'Set 1'), qids: Object.keys(BAB13_SET1) },
]
const IN_SETS = new Set(BAB13_SETS.flatMap((s) => s.qids))
export const BAB13_PRACTICE_QIDS = QID_LIST.filter((id) => !IN_SETS.has(id))

// Authored with the right answer first; spread it evenly across A–D.
for (const [key, q] of Object.entries(BAB13_QUESTIONS)) {
  const n = Number(key.split('_')[1])
  const right = q.options.findIndex((o) => o.correct)
  const [opt] = q.options.splice(right, 1)
  q.options.splice((n * 3 + 1) % (q.options.length + 1), 0, opt)
}

import { chapterPools } from './mtq.js'
import { MT4C3_SET1 } from './mt4c3Set1.js'
import { MT4C3_PRACTICE_A } from './mt4c3PracticeA.js'
import { MT4C3_PRACTICE_B } from './mt4c3PracticeB.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 3: LOGICAL REASONING
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c3_1 – m4c3_14)
   - Subtopic practice: 15 for 3.1 Statements (m4c3_15 – m4c3_29), 15 for 3.2 Arguments (m4c3_30 – m4c3_44)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C3_SET1, MT4C3_PRACTICE_A, MT4C3_PRACTICE_B)
export const MT4C3_QUESTIONS = pools.questions
export const MT4C3_QIDS = pools.qids
export const MT4C3_SETS = pools.sets
export const MT4C3_PRACTICE_QIDS = pools.practiceQids

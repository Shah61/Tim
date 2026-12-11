import { chapterPools } from './mtq.js'
import { MT4C4_SET1 } from './mt4c4Set1.js'
import { MT4C4_PRACTICE } from './mt4c4Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 4: OPERATIONS ON SETS
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c4_1 – m4c4_14)
   - Subtopic practice: 15 each for 4.1 Intersection (m4c4_15 – 29), 4.2 Union (m4c4_30 – 44)
     and 4.3 Combined operations (m4c4_45 – 59)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C4_SET1, MT4C4_PRACTICE)
export const MT4C4_QUESTIONS = pools.questions
export const MT4C4_QIDS = pools.qids
export const MT4C4_SETS = pools.sets
export const MT4C4_PRACTICE_QIDS = pools.practiceQids

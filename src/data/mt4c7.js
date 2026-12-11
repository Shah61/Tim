import { chapterPools } from './mtq.js'
import { MT4C7_SET1 } from './mt4c7Set1.js'
import { MT4C7_PRACTICE } from './mt4c7Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 7: GRAPHS OF MOTION
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c7_1 – m4c7_14)
   - Subtopic practice: 15 for 7.1 Distance-time graphs (m4c7_15 – 29),
     15 for 7.2 Speed-time graphs (m4c7_30 – 44)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C7_SET1, MT4C7_PRACTICE)
export const MT4C7_QUESTIONS = pools.questions
export const MT4C7_QIDS = pools.qids
export const MT4C7_SETS = pools.sets
export const MT4C7_PRACTICE_QIDS = pools.practiceQids

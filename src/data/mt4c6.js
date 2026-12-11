import { chapterPools } from './mtq.js'
import { MT4C6_SET1 } from './mt4c6Set1.js'
import { MT4C6_PRACTICE } from './mt4c6Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 6: LINEAR INEQUALITIES IN TWO VARIABLES
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c6_1 – m4c6_14)
   - Subtopic practice: 15 for 6.1 Linear inequalities (m4c6_15 – 29),
     15 for 6.2 Systems of linear inequalities (m4c6_30 – 44)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C6_SET1, MT4C6_PRACTICE)
export const MT4C6_QUESTIONS = pools.questions
export const MT4C6_QIDS = pools.qids
export const MT4C6_SETS = pools.sets
export const MT4C6_PRACTICE_QIDS = pools.practiceQids

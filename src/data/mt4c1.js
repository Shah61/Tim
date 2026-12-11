import { chapterPools } from './mtq.js'
import { MT4C1_SET1 } from './mt4c1Set1.js'
import { MT4C1_PRACTICE } from './mt4c1Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 1
   QUADRATIC FUNCTIONS AND EQUATIONS IN ONE VARIABLE
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c1_1 – m4c1_14)
   - Subtopic practice: 15 questions for 1.1 (m4c1_15 – m4c1_29)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C1_SET1, MT4C1_PRACTICE)
export const MT4C1_QUESTIONS = pools.questions
export const MT4C1_QIDS = pools.qids
export const MT4C1_SETS = pools.sets
export const MT4C1_PRACTICE_QIDS = pools.practiceQids

import { chapterPools } from './mtq.js'
import { MT4C2_SET1 } from './mt4c2Set1.js'
import { MT4C2_PRACTICE } from './mt4c2Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 2: NUMBER BASES
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c2_1 – m4c2_14)
   - Subtopic practice: 15 questions for 2.1 (m4c2_15 – m4c2_29)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C2_SET1, MT4C2_PRACTICE)
export const MT4C2_QUESTIONS = pools.questions
export const MT4C2_QIDS = pools.qids
export const MT4C2_SETS = pools.sets
export const MT4C2_PRACTICE_QIDS = pools.practiceQids

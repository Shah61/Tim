import { chapterPools } from './mtq.js'
import { MT4C5_SET1 } from './mt4c5Set1.js'
import { MT4C5_PRACTICE } from './mt4c5Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 5: NETWORK IN GRAPH THEORY
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c5_1 – m4c5_14)
   - Subtopic practice: 15 for 5.1 Network (m4c5_15 – m4c5_29)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C5_SET1, MT4C5_PRACTICE)
export const MT4C5_QUESTIONS = pools.questions
export const MT4C5_QIDS = pools.qids
export const MT4C5_SETS = pools.sets
export const MT4C5_PRACTICE_QIDS = pools.practiceQids

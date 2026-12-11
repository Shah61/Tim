import { chapterPools } from './mtq.js'
import { MT4C10_SET1 } from './mt4c10Set1.js'
import { MT4C10_PRACTICE } from './mt4c10Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 10: CONSUMER MATHEMATICS: FINANCIAL MANAGEMENT
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c10_1 – m4c10_14)
   - Subtopic practice: 15 for 10.1 Financial planning and management (m4c10_15 – 29)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C10_SET1, MT4C10_PRACTICE)
export const MT4C10_QUESTIONS = pools.questions
export const MT4C10_QIDS = pools.qids
export const MT4C10_SETS = pools.sets
export const MT4C10_PRACTICE_QIDS = pools.practiceQids

import { chapterPools } from './mtq.js'
import { MT4C8_SET1 } from './mt4c8Set1.js'
import { MT4C8_PRACTICE } from './mt4c8Practice.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 8: MEASURES OF DISPERSION FOR UNGROUPED DATA
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c8_1 – m4c8_14)
   - Subtopic practice: 15 for 8.1 Dispersion (m4c8_15 – 29),
     15 for 8.2 Measures of dispersion (m4c8_30 – 44)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C8_SET1, MT4C8_PRACTICE)
export const MT4C8_QUESTIONS = pools.questions
export const MT4C8_QIDS = pools.qids
export const MT4C8_SETS = pools.sets
export const MT4C8_PRACTICE_QIDS = pools.practiceQids

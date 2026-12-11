import { chapterPools } from './mtq.js'
import { MT4C9_SET1 } from './mt4c9Set1.js'
import { MT4C9_PRACTICE_A } from './mt4c9PracticeA.js'
import { MT4C9_PRACTICE_B } from './mt4c9PracticeB.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 9: PROBABILITY OF COMBINED EVENTS
   Follows docs/CHAPTER_PRACTICE_STANDARD.md:
   - Objective Set 1: whole chapter, SPM Paper 1 style (m4c9_1 – m4c9_14)
   - Subtopic practice: 15 each for 9.1 Combined events (m4c9_15 – 29),
     9.2 Dependent and independent events (m4c9_30 – 44),
     9.3 Mutually exclusive events (m4c9_45 – 59) and 9.4 Application (m4c9_60 – 74)
   A question is in ONE pool only, never both.
   ================================================================ */

const pools = chapterPools(MT4C9_SET1, MT4C9_PRACTICE_A, MT4C9_PRACTICE_B)
export const MT4C9_QUESTIONS = pools.questions
export const MT4C9_QIDS = pools.qids
export const MT4C9_SETS = pools.sets
export const MT4C9_PRACTICE_QIDS = pools.practiceQids

# Project notes for AI assistants

Faham: a bilingual (English / Bahasa Melayu) KSSM SPM study app. React 18 + Vite, motion/react, @phosphor-icons/react.

## Adding or changing chapter practice: READ THIS FIRST

When asked to add questions, objective sets, subtopic practice, flash cards, a speed quiz or diagrams to **any chapter**, follow **[docs/CHAPTER_PRACTICE_STANDARD.md](docs/CHAPTER_PRACTICE_STANDARD.md)** exactly.

Chapter 6 (Acid, Base and Salt) is the reference: every chapter gets the same full set. Do not deliver only part of it unless the user asks for only part.

1. **Objective Set 1:** 14 whole-chapter SPM-style questions, most with a diagram or table.
2. **Subtopic practice:** 15 questions per subtopic, never overlapping the objective sets. At least 7 practice questions in the chapter have diagrams.
3. **Flash cards:** about 60–80, one idea per card, 5 themed decks.
4. **Speed quiz:** this is part of the standard. It is easy to forget, so don't.
5. **Wiring and check:** connect everything through the chapter object in `src/data/kimiaSyllabus.js`, run `node scripts/check-chapter.mjs <chapter module> <flashcards module>`, and update the Status table in the standard.

## General

- All user-facing text is bilingual: `L(en, ms)` from `src/data/dsl.js`.
- Keep the user's personal details out of any request to outside services.
- Do not commit unless the user asks.

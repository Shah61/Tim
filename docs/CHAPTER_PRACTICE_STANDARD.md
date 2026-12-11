# Chapter practice standard (KSSM Kimia)

Every chapter's practice must look and work **exactly like Chapter 6, Acid, Base and Salt**: the reference chapter.
Chapter 5, Chemical Bond, follows it fully and is the cleanest template to copy (each piece is in its own file).
Read this whole file before adding practice to a chapter, and follow every section, not only the questions.

## What a finished chapter has

On the chapter (Topic) page, under **Practice modes**:

| Mode | What it is | Standard |
|---|---|---|
| **Objective** | Whole-chapter, SPM-paper style sets. Tap it → sheet listing Set 1, Set 2 … and "More sets coming soon". | **Set 1 = 14 questions**, about 2 per subtopic, covering every subtopic. **Most Set 1 questions have a diagram or table** (aim for 8–12 of 14). |
| **Flash cards** | Swipe deck with themed sub-decks. | **About 60–80 cards** in **5 decks** plus "All". One idea per card. |
| **Speed quiz** | 15 quick taps, right answers move on by themselves, with set choices (Mixed + 4 themed sets). | **Required for every chapter.** About 50–70 items. Title is chapter-specific ("Salt speed quiz", "Bond speed quiz"). |

Under **Subtopics**: tapping a subtopic opens **that subtopic's own sheet** (code, name, description, "Set 1 · 15 questions · X.Y only", "More sets coming soon", "Ask Kancil about this"). It does **not** open the Objective sheet.

| Pool | Count | Rule |
|---|---|---|
| Objective Set 1 | 14 per chapter | Whole chapter. **Never** reused in subtopic practice. |
| Subtopic practice | **15 per subtopic** | Practice only. **Never** in an objective set. Split into sets of 15 automatically (questions 16–30 become Set 2). |
| Diagrams in practice | **at least 7 per chapter** | Spread across subtopics, wherever a picture helps (electron shells, apparatus, observation tables). |

So a chapter with 7 subtopics has 14 + 7 × 15 = **119 questions**.

## Files for one chapter (use Chapter 5 as the template)

| File | Contents |
|---|---|
| `src/data/bab5q.js` | `q(...)` question builder (copy it, change `skill`). |
| `src/data/bab5Set1.js` | Objective Set 1: `b5_1 … b5_14`. |
| `src/data/bab5PracticeA.js`, `bab5PracticeB.js` | Subtopic practice, 15 per subtopic: `b5_15 … b5_119`. Split into 2–3 files so no file is huge. |
| `src/data/bab5Flashcards.js` | `BAB5_DECKS`, `BAB5_FLASHCARDS`. |
| `src/data/bab5Speed.js` | `BAB5_SPEED_SETS`, `BAB5_SPEED` (speed quiz). |
| `src/data/chemicalBond.js` | Merges the files; exports `BAB5_QUESTIONS`, `BAB5_QIDS`, `BAB5_SETS`, `BAB5_PRACTICE_QIDS`; spreads correct answers across A–D. |
| Chapter 6 equivalents | `bab6Questions.js`, `bab6Practice.js`, `bab6PracticeExtra.js` (6.9–6.11 top-up), `acidBaseSalt.js` (also holds its flash cards and the speed quiz data). |

Name new files `bab<N>…` with the KSSM chapter number. Form 5 chapters use their DSKP number to stay unique (e.g. Form 5 Ch 1 Redox = `bab9…`, ids `b9_1 …`). Question ids must be unique across the whole pack.

## Wiring (where each piece is connected)

1. **`src/data/kimiaSyllabus.js`**, on the chapter object:
   ```js
   objectiveSets: BAB5_SETS,
   practiceQids: BAB5_PRACTICE_QIDS,
   flashcards: { cards: BAB5_FLASHCARDS, decks: BAB5_DECKS, start: 'all' },
   speed: {
     title: L('Bond speed quiz', 'Kuiz pantas ikatan'),
     blurb: L('Bond type, ion charges, conductivity, hydrogen bonds', '…'),
     sets: BAB5_SPEED_SETS,
     items: BAB5_SPEED,
   },
   qs: BAB5_QIDS,              // "Practise" card = every question of the chapter
   ```
   The `sps` codes (5.1, 5.2 …) must match each question's `sp`.
2. **`src/data/packs/spm.js`**: spread the questions into `questions` (`...BAB5_QUESTIONS,`).
3. **`src/screens/student/Topic.jsx`** reads all of this from the chapter object. Nothing chapter-specific should be hard-coded there (the set range "5.1 – 5.7" is computed from `sps`).
4. **`src/screens/student/Flashcards.jsx`** opens with `{ topicId, deck }` and reads `chapter.flashcards`. Add an icon for each new deck id in `DECK_ICON`, and a colour theme in `src/styles/practice.css` (`[data-deck='…']`). Deck ids must be unique across chapters.
5. **`src/screens/student/SpeedQuiz.jsx`** opens with `{ topicId, set }` and reads `chapter.speed`. Nothing to change there for a new chapter.
6. **`src/screens/student/Summary.jsx`** offers the flash cards of the chapter just practised automatically (matched by `skill`).

## Writing rules for questions

```js
q('b5_31', '5.2', 'refresh', ['5.2 Magnesium Ion', '5.2 Ion Magnesium'],
  ['**Diagram 1** shows a magnesium atom. What is the electron arrangement of **Mg²⁺**?', '…BM…'],
  ['2.8', '2.8.2', '2.8.4', '2.8.8'],          // CORRECT ANSWER FIRST
  [['hint 1 en', 'hint 1 ms'], ['hint 2 en', 'hint 2 ms']],
  ['why en', 'why ms'],
  { figure: { kind: 'shells', items: [{ sym: 'Mg', shells: [2, 8, 2] }] } })
```

- **Bilingual**: every `[en, ms]` pair becomes `L(en, ms)`. A plain string (a formula or number) is shown in both languages.
- **Correct answer first.** The chapter module then moves it to position `(n*3+1) % 4`, so A/B/C/D are each right about a quarter of the time.
- **Option text must never be just "A", "B", "C" or "D"**, because options are shuffled and that clashes with the answer letters. Name things P, Q, R, S or W, X, Y, Z.
- Wrong options are real misconceptions, not nonsense.
- **2 hints** (3 allowed): the first nudges, the second nearly gives it away.
- **`why`** says why the right answer is right **and** why the tempting wrong answers fail.
- `topic` starts with the subtopic code: `'5.2 Magnesium Ion'`.
- `tag`: `'refresh'` (recall) or `'advance'` (apply/calculate). Mix both in every subtopic.
- Formatting: `**bold**` for keywords. Put an equation in backticks only if it has `→` or `⇌` (it is drawn as a chemical equation). Use unicode sub/superscripts (H₂O, Mg²⁺, mol dm⁻³), never `M_a` in plain text.
- Calculation questions add `math` (formula) and `work` (numbered steps), as in `bab6Practice.js` (e.g. `b6_124`, `b6_127`).
- **Show answer walkthrough.** When a student has used every hint, the hint button becomes **Answer** and the hint box offers **Show answer & explain**. That plays `components/Walkthrough.jsx`: the `math` rows drop in, each `work` step is written out by a pen with a highlight, then the answer letter flips in with `why`. Questions without `work` replay their hints as steps. So: every calculation needs `work` steps that read well one at a time (one move per step, with a short `label` saying what the move is), and hints must still make sense as numbered steps. A revealed answer counts as wrong and goes into the mistake book.
- An `expr` that contains words must be bilingual: `expr: L('mass = 0.2 × 40 = 8.0 g', 'jisim = 0.2 × 40 = 8.0 g')`. Pure symbols can stay a plain string. Chapter 3 (`bab3*.js`) is the reference for calculation questions.
- Content must follow the KSSM Form 4/5 textbook and DSKP. Avoid content outside the syllabus.

## Images (diagrams)

Diagrams are SVG in `src/components/ChemFigure.jsx`, attached with `figure: { kind, … }`. Captions default to "Diagram 1 / Rajah 1". For tables pass `caption: L('Table 1', 'Jadual 1')`. The prompt must refer to it (`**Diagram 1** shows …`).

| kind | Use for | Example question |
|---|---|---|
| `ptable` | Outline of the Periodic Table (Periods 1–3 or 1–4) with lettered cells `marks: [{ g, p, label }]`; `shadeGroups` tints groups, e.g. 3–12 | `b4_4`, `b4_101`, `b4_118` |
| `shells` | Electron arrangement of atoms, or ions in brackets with charge | `b5_1`, `b5_4` (ions), `b5_58` (two atoms) |
| `metal` | Positive ions in a sea of electrons, labels P and Q | `b5_11` |
| `table` | Data, proton numbers, properties, observations | `b5_13`, `b6_15` |
| `heat` | Heating a solid (limewater or glowing splinter) | Chapter 6, 6.10 |
| `titration` | Burette + conical flask | Chapter 6, 6.7 |
| `tubes` | Row of test tubes, dropper, precipitate colour | Chapter 6, 6.11 |
| `beakers` | pH meter reading or litmus strip | Chapter 6, 6.2 |
| `brownring` | Nitrate brown ring test | Chapter 6, 6.11 |
| `struct` | Displayed organic structural formula (1–2 molecules, C=C, C≡C, C=O, polymer brackets) | Form 5 Ch 2, 2.2–2.4 |
| `flowmap` | Homologous series reaction conversion scheme | Form 5 Ch 2, 2.3 |
| `dehydrate` | Dehydration of alcohol / catalytic cracking over heated porcelain chips | Form 5 Ch 2, 2.1 & 2.3 |
| `energylevel` | Exothermic / endothermic energy level diagram (Reactants, Products, ΔH arrow) | Form 5 Ch 3, 3.1 & 3.3 |
| `calorimeter` | Polystyrene cup calorimeter with thermometer, solution & optional solid/precipitate | Form 5 Ch 3, 3.2 |
| `empirical` | Empirical formula experiments: `setup: 'mgo'` (crucible + lid, Mg ribbon) or `setup: 'cuo'` (combustion tube, dry H₂); optional `solidLabel` | `b3_8`, `b3_9` |
| `combust` | Heat of combustion set-up (copper can, water, thermometer, windshields, spirit lamp) | Form 5 Ch 3, 3.2 |
| `rategraph` | Any line graph: volume/mass against time (smooth curves from `pts`, `rise()` helper in `bab7q.js`), tangent with optional triangle, dashed `guides`, `hline`, lettered `marks`; also 1/time against concentration or % yield against pressure | `b7_4` (tangent), `b7_7` (two curves), `b7_25` (guides), `b7_10` |
| `rateapp` | Rate apparatus: `setup: 'burette'` (gas over water), `'syringe'`, `'balance'` (cotton wool + electronic balance, `reading`), `'xmark'` (flask over mark X, `cloudy`) | `b7_21`, `b7_19`, `b7_2`, `b7_5` |
| `energyprofile` | Energy profile with activation-energy hump, `exo`, optional catalysed path (`cat`), arrows `ea`, `eacat`, `dh`, `top`, `base` with letter labels | `b7_12`, `b7_64`, `b7_66` |
| `particles` | Boxes of particles for collision theory: `n`, `speed: 'slow' \| 'fast'`, `lump: 'big' \| 'small'` | `b7_13`, `b7_14`, `b7_69` |
| `states` | Boxes showing particle arrangement: items `{ show: 'solid' \| 'liquid' \| 'gas' \| 'atoms' \| 'molecules' \| 'water' \| 'ions', label }`, optional `arrows` between boxes | `b2_1`, `b2_20` |
| `atommodel` | Historical atomic models: items `{ model: 'dalton' \| 'thomson' \| 'rutherford' \| 'bohr' \| 'chadwick', label }` | `b2_5`, `b2_37` |
| `meltapp` | Melting/freezing apparatus: `setup: 'heat'` (water bath) or `'cool'` (conical flask), `substance`, `liquid` | `b2_3`, `b2_26` |
| `nuclide` | Standard representation ᴬ_Z X: items `{ A, Z, sym, label? }` | `b2_9`, `b2_61` |
| `voltcell` | Voltaic cell: `setup: 'simple'` (one beaker, `solution`, `color`) or `'daniell'` (two beakers + salt bridge); `left`/`right: { metal, solution, color, metalColor }`, `meter`, `electrons: 'lr' \| 'rl'` | `b9_6`, `b9_7`, `b9_5` (SHE) |
| `electrolysis` | Electrolytic cell with battery (+ on the left = anode): `electrolyte`, `color`, `left`/`right: { label, color }`, `tags`, `gas` (collecting tubes), `molten` (crucible + heat), `ammeter` | `b9_8`, `b9_9`, `b9_10`, `b9_71` |
| `utube` | U-tube electron transfer at a distance (Activity 1A): `left`/`right: { label, color }`, `acid`, `acidColor`, `tags`, `meter` | `b9_1` |
| `rustdrop` | Water droplet on iron (anode centre, cathode edge); `tags: { centre, edge }` replaces the names with letters | `b9_13`, `b9_93` |
| `furnace` | Blast furnace with zones; `zones` overrides the zone labels (top → bottom) | `b9_11`, `b9_80` |
| `hazard` | Hazard symbols in a row: items `{ sym: 'flame' \| 'skull' \| 'corrosive' \| 'oxidiser' \| 'gas' \| …, label }` | F4 Ch 1 (Set 1, 1.3 practice) |
| `dissolve` | Beakers showing a substance dissolving or not: items `{ left, … }` | F4 Ch 1, 1.2 |
| `alloy` | Atom layers of a pure metal or an alloy: items from the `PURE()` / `ALLOY()` helpers in `bab8q.js` (`force`, `slid`, `foreign`) | `b8_1`, F4 Ch 8, 8.1 |
| `dent` | Steel ball dropped on a metal block (hardness experiment); `block` label | F4 Ch 8 Set 1 |
| `composite` | `type: 'concrete'` (reinforced concrete) or `'optical'` (optical fibre layers; `tags` letters the layers) | F4 Ch 8, 8.4 |
| `chains` | Polymer and material chain sketches: items `{ type: 'linear' \| 'thermoset' \| 'elastomer' \| 'vulcan' \| 'monomer' \| 'latex' \| 'coag' \| 'graphene', label }` | F5 Ch 4; F5 Ch 5, 5.5 |
| `soap` | Soap/detergent anion: `view: 'ion'` (head and tail, `tags`), `'grease'` (anions entering grease, `greaseLabel`) or default emulsion (`label`) | F5 Ch 5, 5.2 |

Extras on existing kinds: `tubes` items take `strip` (metal strip colour), `layers: [upper, lower]` (two immiscible layers), `nail: true` with `coil` colour and `spots: [colours]` (nail in agar); `shells` items take `nuc: ['13p', '14n']` to write the nucleus; `rategraph` takes `y.min` for an axis that does not start at 0 (heating curves, `curve()` in `bab2q.js`).

**If a chapter needs a picture that no kind draws** (e.g. a voltaic cell, electrolysis set-up, energy level diagram, rate graph, Lewis dot-and-cross molecule), **add a new kind** to `ChemFigure.jsx` following the existing ones (draw with the `Svg`, `Lines`, `Leader` helpers, labels bilingual). Add it to `FIGS`, and to the `FIGS` list in `scripts/check-chapter.mjs`. Do not skip images because a kind is missing.

## Flash cards

```js
f('b5f_14', 'ionic', ['5.2 Ions', '5.2 Ion'],
  ['What ion does chlorine (2.8.7) form?', '…'],
  ['Cl⁻ (2.8.8)', 'Cl⁻ (2.8.8)'],
  ['Gains 1 electron.', 'Menerima 1 elektron.'])   // tip, or null
```

- **One idea per card.** Ask about one chemical, one test or one rule, never a list of several.
- Short answers a student reads at a glance. **No "·" dot lists.** For a two-part answer, use `\n` (each part gets its own row).
- Card front is plain white; the deck colour shows only on the edge and the back. Do not add backgrounds or patterns.
- Optional `tip` = a short exam tip (sticky note).
- **Card ids carry the chapter prefix** (`b5f_…`), because "Got it" is saved by id.
- 5 decks plus `all`, grouped by subtopic theme. Each deck needs an icon (`DECK_ICON`) and a colour (`practice.css`).

## Speed quiz

Copy `src/data/bab5Speed.js`. It is built from small tables, so each item is one quick fact.

- **Sets:**
  ```js
  { id: 'b5_mix', mix: true, label: L(), sub: L() }
  ```
  - The first set is **Mixed** (`mix: true`): it spreads a round evenly across the other sets.
  - Then come **4 themed sets**.
  - **Set ids carry the chapter prefix** (`b5_…`), because best scores are saved by set id. Chapter 6 keeps its old unprefixed ids.
- **Items:**
  ```js
  { id, set, prompt: L(), ask: L(), choices: [{ key, label: L() }], answer: key, why: L(), fixed? }
  ```
  - `fixed: true` keeps the choice order (Yes/No, Ionic/Covalent/Metallic); otherwise choices are shuffled.
  - `why` is shown when the answer is wrong. Keep it to one short line.
  - Item ids must be unique (prefix them, e.g. `b5s_…`).
- **Each themed set needs at least 12 items, ideally 15 or more** (a round is up to 15), with answers spread across the choices.
- **Examples:**
  - Chapter 5 rounds: "Which bond?", "Ion charge", "Conducts?", "Hydrogen bond?".
  - Chapter 6 rounds: "Soluble or not?", "Name the colour", "Heat it", "Ion tests".
  - Pick the 4 facts students most often have to recall fast in the new chapter.

## Check before you finish

```powershell
node scripts/check-chapter.mjs src/data/chemicalBond.js src/data/bab5Flashcards.js
```

It reports the following, and exits with an error if anything is wrong:
- counts per subtopic in each pool;
- any question that is in both pools;
- answer-position spread;
- diagram counts;
- missing languages, hint counts and unbalanced `**`;
- flash card problems.

Then build (Node 20.12 here needs a `styleText` shim for Vite; or just use the dev server), and open the chapter in the app:
- Objective sheet;
- one subtopic sheet;
- a practice run with a diagram;
- flash cards;
- speed quiz.

## Status

| Chapter | Set 1 | Practice (15/subtopic) | Practice diagrams | Flash cards | Speed quiz |
|---|---|---|---|---|---|
| F4 Ch 6 Acid, Base and Salt | ✅ 14 | ✅ 165 | 15 | ✅ 81 | ✅ 70 items |
| F4 Ch 3 The Mole Concept, Chemical Formula and Equation | ✅ 14 | ✅ 60 | 14 | ✅ 65 | ✅ 63 items |
| F4 Ch 4 The Periodic Table of Elements | ✅ 14 | ✅ 105 | 14 | ✅ 66 | ✅ 63 items |
| F4 Ch 5 Chemical Bond | ✅ 14 | ✅ 105 | 8 | ✅ 62 | ✅ 59 items |
| F4 Ch 7 Rate of Reaction | ✅ 14 | ✅ 60 | 26 | ✅ 71 | ✅ 58 items |
| F5 Ch 2 Carbon Compounds | ✅ 14 | ✅ 60 | 13 | ✅ 68 | ✅ 64 items |
| F5 Ch 3 Thermochemistry | ✅ 14 | ✅ 45 | 12 | ✅ 65 | ✅ 63 items |
| F4 Ch 2 Matter and the Atomic Structure | ✅ 14 | ✅ 60 | 21 | ✅ 69 | ✅ 63 items |
| F5 Ch 1 Redox Equilibrium | ✅ 14 | ✅ 90 | 23 | ✅ 73 | ✅ 60 items |
| F4 Ch 1 Introduction to Chemistry | ✅ 14 | ✅ 45 | 10 | ✅ 64 | ✅ 60 items |
| F4 Ch 8 Manufactured Substances in Industry | ✅ 14 | ✅ 60 | 11 | ✅ 64 | ✅ 63 items |
| F5 Ch 4 Polymer | ✅ 14 | ✅ 45 | 11 | ✅ 62 | ✅ 55 items |
| F5 Ch 5 Consumer and Industrial Chemistry | ✅ 14 | ✅ 90 | 15 | ✅ 72 | ✅ 60 items |

### Mathematics (KSSM, `src/data/mathsSyllabus.js`)

Form 3 Indices follows the [Chapter 1 Mind Tests and Dynamic Challenge](https://anyflip.com/dsfoh/rccd/basic/). All five practice sets and the 14-question objective set use the standard A–D layout. Students work on paper and select one answer. Keep the hints and animated worked solution available for every question.

Maths chapters use the same flow as Kimia: each question has `subj: 'mt'` and `cp: true`, built with `mq(skill)` from `src/data/mtq.js`.
Put expressions in backticks (`` `x² − 4x + 3` ``) so letters are drawn as maths. Maths figure kinds: `cartesian` (graphs, axes through the origin; `shade` polygons and `notes` labels), `dims` (labelled rectangle, right-angled triangle, frame), `venn` (subset logic), `sets` (Venn diagrams of sets: two, three, subset or apart, with shaded regions and elements) and `network` (vertices, weighted, directed, loop and multiple edges); tables use `table`. Inequality graphs use `ineqFig` in `src/data/mt4c6Fig.js`, which works out each shaded region from the rules. Motion graphs use `motionFig` (`mt4c7Fig.js`); dot plots, box plots and stem-and-leaf tables use `dotPlot`, `boxPlot` and `stemLeaf` (`mt4c8Fig.js`); probability tree diagrams use `tree` on the `network` kind, and sample-space grids use `grid` and `sums` (`mt4c9Fig.js`). Set and network chapters pass `mq(skill, { upright: true })` so capital set and vertex names stay upright.

| Chapter | Set 1 | Practice (15/subtopic) | Practice diagrams | Flash cards | Speed quiz |
|---|---|---|---|---|---|
| F3 Ch 1 Indices | ✅ 14 | ✅ 75 (15 + 60) | 19 | ✅ 72 | ✅ 60 items |
| F3 Ch 2 Standard Form | ✅ 14 | ✅ 30 | 16 | ✅ 72 | ✅ 60 items |
| F3 Ch 3 Consumer Mathematics | ✅ 14 | ✅ 30 | 20 | ✅ 72 | ✅ 60 items |
| F3 Ch 4 Scale Drawings | ✅ 14 | ✅ 15 | 12 | ✅ 72 | ✅ 60 items |
| F3 Ch 5 Trigonometric Ratios | ✅ 14 | ✅ 15 | 10 | ✅ 72 | ✅ 60 items |
| F3 Ch 6 Angles and Tangents of Circles | ✅ 14 | ✅ 60 | 60 | ✅ 72 | ✅ 60 items |
| F3 Ch 7 Plans and Elevations | ✅ 14 | ✅ 30 | 30 | ✅ 72 | ✅ 60 items |
| F3 Ch 8 Loci in Two Dimensions | ✅ 14 | ✅ 30 | 30 | ✅ 72 | ✅ 60 items |
| F3 Ch 9 Straight Lines | ✅ 14 | ✅ 15 | 15 | ✅ 72 | ✅ 60 items |
| F4 Ch 1 Quadratic Functions and Equations in One Variable | ✅ 14 | ✅ 15 | 8 | ✅ 64 | ✅ 51 items |
| F4 Ch 2 Number Bases | ✅ 14 | ✅ 15 | 9 | ✅ 62 | ✅ 50 items |
| F4 Ch 3 Logical Reasoning | ✅ 14 | ✅ 30 | 14 | ✅ 63 | ✅ 49 items |
| F4 Ch 4 Operations on Sets | ✅ 14 | ✅ 45 | 26 | ✅ 62 | ✅ 49 items |
| F4 Ch 5 Network in Graph Theory | ✅ 14 | ✅ 15 | 9 | ✅ 60 | ✅ 48 items |
| F4 Ch 6 Linear Inequalities in Two Variables | ✅ 14 | ✅ 30 | 14 | ✅ 60 | ✅ 48 items |
| F4 Ch 7 Graphs of Motion | ✅ 14 | ✅ 30 | 19 | ✅ 60 | ✅ 50 items |
| F4 Ch 8 Measures of Dispersion for Ungrouped Data | ✅ 14 | ✅ 30 | 14 | ✅ 60 | ✅ 48 items |
| F4 Ch 9 Probability of Combined Events | ✅ 14 | ✅ 60 | 23 | ✅ 60 | ✅ 48 items |
| F4 Ch 10 Consumer Mathematics: Financial Management | ✅ 14 | ✅ 15 | 8 | ✅ 60 | ✅ 50 items |

Form 3 chapters use the existing syllabus IDs and skills. The chapter files in `src/data/maths/form3/` are `indices.js`, `standard.js`, `consumer.js`, `scale.js` and `trig.js`. Run the chapter checker for each with `src/data/maths/form3/review.js` as the second argument. The bilingual `guide` links highlighted prompt terms to the rule, which appears only in the walkthrough. Use `plot` to select a point for the animated graph reading, or `scaledraw` / `trig` / `cartesian` for animated diagram walkthroughs.

For Form 3 Chapters 6–9, check each of `circles.js`, `projections.js`, `loci.js` and `lines.js` with `src/data/maths/form3/geometryReview.js` as the second argument. The `lesson` helper in `geometry.js` pairs the question, rule and every calculation with a matching SVG overlay. The stem shows only the base drawing.

Update this table when you finish a chapter.

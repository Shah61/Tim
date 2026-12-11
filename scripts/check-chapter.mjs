// Checks one chapter's practice data against the chapter standard (docs/CHAPTER_PRACTICE_STANDARD.md).
// Usage (from the repo root):
//   node scripts/check-chapter.mjs src/data/chemicalBond.js [src/data/bab5Flashcards.js]
// The chapter module must export <PREFIX>_QUESTIONS, <PREFIX>_SETS and <PREFIX>_PRACTICE_QIDS.
// The optional flash card module must export <PREFIX>_FLASHCARDS and <PREFIX>_DECKS.
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const load = async (p) => import(pathToFileURL(resolve(p)).href)
const pick = (m, suffix) => Object.entries(m).find(([k]) => k.endsWith(suffix))?.[1]
const txt = (x) => (typeof x === 'string' ? [x, x] : [x?.en, x?.ms])

const mod = await load(process.argv[2])
const Q = pick(mod, '_QUESTIONS')
const SETS = pick(mod, '_SETS')
const PRAC = pick(mod, '_PRACTICE_QIDS')
if (!Q || !SETS || !PRAC) throw new Error('Module must export *_QUESTIONS, *_SETS and *_PRACTICE_QIDS')

const FIGS = new Set(['scaledraw', 'trig', 'geometry', 'cartesian', 'dims', 'venn', 'sets', 'network', 'hazard', 'dissolve', 'alloy', 'dent', 'composite', 'chains', 'soap', 'ptable', 'heat', 'titration', 'brownring', 'tubes', 'beakers', 'table', 'shells', 'metal', 'struct', 'flowmap', 'dehydrate', 'energylevel', 'calorimeter', 'combust', 'empirical', 'rategraph', 'rateapp', 'energyprofile', 'particles', 'states', 'atommodel', 'meltapp', 'nuclide', 'voltcell', 'electrolysis', 'utube', 'rustdrop', 'furnace'])
const inSet = new Set(SETS.flatMap((s) => s.qids))
const inPrac = new Set(PRAC)
const bad = []
const per = {}
const pos = { set: [0, 0, 0, 0], practice: [0, 0, 0, 0] }
const figs = { set: 0, practice: 0 }

for (const [id, q] of Object.entries(Q)) {
  const pool = inSet.has(id) ? 'set' : inPrac.has(id) ? 'practice' : null
  if (!pool) bad.push(`${id}: in no pool`)
  if (inSet.has(id) && inPrac.has(id)) bad.push(`${id}: in BOTH an objective set and practice`)
  per[q.sp] ??= { set: 0, practice: 0 }
  if (pool) per[q.sp][pool]++
  if (q.id !== id) bad.push(`${id}: id field is ${q.id}`)
  if (q.options?.length !== 4) bad.push(`${id}: ${q.options?.length} options (need 4)`)
  if (q.options?.filter((o) => o.correct).length !== 1) bad.push(`${id}: needs exactly 1 correct option`)
  if (pool) pos[pool][q.options.findIndex((o) => o.correct)]++
  if (q.figure && pool) figs[pool]++
  if (q.figure && !FIGS.has(q.figure.kind)) bad.push(`${id}: unknown figure kind ${q.figure.kind}`)
  if (q.guide) {
    if (!q.math?.length || !(q.work?.length >= 2)) bad.push(`${id}: guided answer needs a rule and at least two working steps`)
    if (txt(q.prompt).some(s => !s?.includes('**'))) bad.push(`${id}: missing keywords`)
    for (const value of [q.guide, ...(q.math || []).map(r => r.expr), ...(q.work || []).flatMap(r => [r.label, r.expr])]) {
      if (txt(value).some(s => !s || /NaN|undefined|Infinity/.test(s))) bad.push(`${id}: missing or invalid walkthrough text`)
    }
    if (q.figure?.kind === 'geometry') {
      const { base, frames } = q.figure
      if (frames.length !== q.work.length + 2) bad.push(`${id}: missing diagram stage`)
      if (frames.some(f => !f.marks.length || txt(f.caption).some(s => !s))) bad.push(`${id}: incomplete diagram cue`)
      if (/NaN|Infinity|undefined|null/.test(JSON.stringify([base, frames]))) bad.push(`${id}: invalid diagram coordinates`)
    }
    if (q.figure?.kind === 'rategraph') {
      const [x, y] = q.figure.reading || []
      if (!q.figure.curves.some(c => c.pts.some(([a, b]) => x === a && y === b))) bad.push(`${id}: graph reading is not a plotted point`)
    }
  }
  const seen = new Set()
  for (const o of q.options || []) {
    const [en, ms] = txt(o.text)
    if (!en || !ms) bad.push(`${id}: option missing a language`)
    if (/^[ABCD]$/.test(en)) bad.push(`${id}: option text "${en}" clashes with the A–D answer letters`)
    if (seen.has(en)) bad.push(`${id}: duplicate option ${en}`)
    seen.add(en)
  }
  if (!(q.hints?.length >= 2 && q.hints.length <= 3)) bad.push(`${id}: ${q.hints?.length} hints (need 2 or 3)`)
  for (const f of ['prompt', 'why', 'topic']) {
    const [en, ms] = txt(q[f])
    if (!en || !ms) bad.push(`${id}: ${f} missing a language`)
  }
  if (!String(txt(q.topic)[0]).startsWith(q.sp + ' ')) bad.push(`${id}: topic should start with "${q.sp} "`)
  for (const s of [q.prompt, q.why, ...(q.hints || [])].flatMap(txt)) {
    if (((s || '').match(/\*\*/g) || []).length % 2) bad.push(`${id}: unbalanced ** in "${s.slice(0, 40)}"`)
    if (((s || '').match(/`/g) || []).length % 2) bad.push(`${id}: unbalanced backtick`)
  }
}

console.log(`Questions: ${Object.keys(Q).length}  (objective sets: ${inSet.size}, subtopic practice: ${inPrac.size})`)
console.table(per)
console.log('Correct answer position A/B/C/D', pos)
console.log(`With a diagram: ${figs.set} of ${inSet.size} in sets, ${figs.practice} of ${inPrac.size} in practice`)
for (const [sp, n] of Object.entries(per)) if (n.practice < 15) console.log(`  note: ${sp} has ${n.practice} practice questions (standard is 15)`)
if (figs.practice < 7) console.log('  note: fewer than 7 practice questions have a diagram')

if (process.argv[3]) {
  const fm = await load(process.argv[3])
  // A review module may hold several chapters. Match the question export first.
  const prefix = Object.keys(mod).find(k => k.endsWith('_QUESTIONS')).replace(/_QUESTIONS$/, '')
  const cards = fm[prefix + '_FLASHCARDS'] ?? pick(fm, '_FLASHCARDS')
  const decks = new Set((fm[prefix + '_DECKS'] ?? pick(fm, '_DECKS') ?? []).map((d) => d.id))
  const ids = new Set()
  const perDeck = {}
  for (const c of cards) {
    if (ids.has(c.id)) bad.push(`card ${c.id}: duplicate id`)
    ids.add(c.id)
    if (!decks.has(c.deck)) bad.push(`card ${c.id}: deck ${c.deck} is not in *_DECKS`)
    for (const k of ['tag', 'front', 'back']) if (!c[k]?.en || !c[k]?.ms) bad.push(`card ${c.id}: ${k} missing a language`)
    if ((c.back.en + c.back.ms).includes('·')) bad.push(`card ${c.id}: answer uses "·"; put each part on its own line with \\n`)
    perDeck[c.deck] = (perDeck[c.deck] || 0) + 1
  }
  console.log(`Flash cards: ${cards.length}`, perDeck)
}

console.log(bad.length ? bad : 'No problems found.')
process.exitCode = bad.length ? 1 : 0

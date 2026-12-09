/**
 * Collect every figure spec in the maths bank, check the questions, and write
 * art/build/figs.json for render.py.
 *
 *   node art/figs/export.mjs [T1 T2 …]
 *
 * Specs may hold bilingual text ({en, ms}); each figure is resolved once per
 * language and a `<key>.ms` variant is only rendered when the Malay version
 * differs. Identical figures shared by several questions are rendered once:
 * art/build/figmap.json maps question id → figure key.
 */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const ALL = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'F1', 'F2', 'F3', 'F4', 'F5']
const years = process.argv.slice(2).length ? process.argv.slice(2) : ALL

const isL = (x) => x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length === 2 && 'en' in x && 'ms' in x
function resolve(x, lang) {
  if (isL(x)) return x[lang]
  if (Array.isArray(x)) return x.map((v) => resolve(v, lang))
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, resolve(v, lang)]))
  return x
}
const hash = (o) => crypto.createHash('sha1').update(JSON.stringify(o)).digest('hex').slice(0, 10)
const txt = (t) => (isL(t) ? t.en : String(t))

const { MIS } = await import(pathToFileURL(path.join(ROOT, 'src/data/maths/mis.js')))
const specs = []
const map = {}
const byHash = {}
let problems = 0
const warn = (id, msg) => { problems++; console.warn(`  ! ${id}: ${msg}`) }
const seen = new Set()
let nq = 0, nf = 0

for (const y of years) {
  const file = path.join(ROOT, `src/data/maths/bank/${y}.js`)
  if (!fs.existsSync(file)) { console.warn(`(no bank for ${y})`); continue }
  const bank = (await import(pathToFileURL(file))).default
  const level = y.startsWith('T') ? 'primary' : 'secondary'
  for (const q of bank) {
    nq++
    if (seen.has(q.id)) warn(q.id, 'duplicate id')
    seen.add(q.id)
    if (!q.topic) warn(q.id, 'no chapter in syllabus')
    const right = q.options.filter((o) => o.correct)
    if (right.length !== 1) warn(q.id, `${right.length} correct options`)
    const texts = q.options.map((o) => txt(o.text))
    if (new Set(texts).size !== texts.length) warn(q.id, `repeated option ${texts.join(' | ')}`)
    for (const o of q.options) {
      if (!o.correct && !o.mis) warn(q.id, `wrong option "${txt(o.text)}" has no slip`)
      if (o.mis && !MIS[o.mis]) warn(q.id, `unknown slip ${o.mis}`)
      if (isL(o.text) && MIS[o.text.ms] && o.text.ms !== o.text.en) warn(q.id, `option "${o.text.en}" looks like a typo'd slip "${o.text.ms}"`)
    }
    if (!q.hints?.length) warn(q.id, 'no hint')
    if (!q.why) warn(q.id, 'no why')
    if (!q.figSpec) continue
    nf++
    const base = { level, ...q.figSpec }
    const en = resolve(base, 'en')
    const ms = resolve(base, 'ms')
    const h = hash(en) + hash(ms)
    if (!byHash[h]) {
      byHash[h] = q.id
      specs.push({ id: q.id, spec: en })
      if (JSON.stringify(ms) !== JSON.stringify(en)) specs.push({ id: `${q.id}.ms`, spec: ms })
    }
    map[q.id] = byHash[h]
  }
}

fs.mkdirSync(path.join(ROOT, 'art/build'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'art/build/figs.json'), JSON.stringify(specs, null, 1))
fs.writeFileSync(path.join(ROOT, 'art/build/figmap.json'), JSON.stringify(map, null, 1))
console.log(`${nq} questions, ${nf} with figures → ${specs.length} renders (${Object.keys(byHash).length} unique figures). ${problems} problem(s).`)
if (problems) process.exitCode = 1

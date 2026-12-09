/**
 * Ship the rendered figures to the app.
 *
 *   node art/figs/export.mjs          # every year → art/build/figs.json + figmap.json
 *   Blender … render.py …             # → art/build/figs/<key>[.ms].png
 *   node art/figs/pack.mjs            # → public/fig/<key>[.ms].webp + manifests
 *
 * Writes src/data/maths/figs.json   { questionId: [key, width, height, hasMalay] }
 *    and src/data/maths/counts.json { chapterId: [questions, withFigures] }
 * Only re-encodes a WebP when its PNG is newer. Needs `cwebp` (libwebp).
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SRC = path.join(ROOT, 'art/build/figs')
const OUT = path.join(ROOT, 'public/fig')
const YEARS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'F1', 'F2', 'F3', 'F4', 'F5']
const Q = Number(process.env.WEBP_Q || 80)

const specs = JSON.parse(fs.readFileSync(path.join(ROOT, 'art/build/figs.json'), 'utf8'))
const figmap = JSON.parse(fs.readFileSync(path.join(ROOT, 'art/build/figmap.json'), 'utf8'))
const ids = new Set(specs.map((s) => s.id))
fs.mkdirSync(OUT, { recursive: true })

function pngSize(file) {
  const b = Buffer.alloc(24)
  const fd = fs.openSync(file, 'r')
  fs.readSync(fd, b, 0, 24, 0)
  fs.closeSync(fd)
  return [b.readUInt32BE(16), b.readUInt32BE(20)]
}

let made = 0, kept = 0, bytes = 0
const missing = []
const sizes = {}
for (const id of ids) {
  const png = path.join(SRC, `${id}.png`)
  const webp = path.join(OUT, `${id}.webp`)
  if (!fs.existsSync(png)) { missing.push(id); continue }
  if (!fs.existsSync(webp) || fs.statSync(webp).mtimeMs < fs.statSync(png).mtimeMs) {
    execFileSync('cwebp', ['-quiet', '-q', String(Q), '-m', '6', '-sharp_yuv', '-metadata', 'none', png, '-o', webp])
    made++
  } else kept++
  bytes += fs.statSync(webp).size
  sizes[id] = pngSize(png)
}
// figures nobody uses any more
const live = new Set([...ids].map((id) => `${id}.webp`))
const stale = fs.readdirSync(OUT).filter((f) => f.endsWith('.webp') && !live.has(f))
stale.forEach((f) => fs.unlinkSync(path.join(OUT, f)))

const manifest = {}
for (const [qid, key] of Object.entries(figmap)) {
  if (!sizes[key]) continue
  manifest[qid] = [key, ...sizes[key], ids.has(`${key}.ms`) && sizes[`${key}.ms`] ? 1 : 0]
}
fs.writeFileSync(path.join(ROOT, 'src/data/maths/figs.json'), JSON.stringify(manifest))

// [questions, distinct diagrams]: questions that share a picture count it once
const counts = {}
const seen = {}
for (const y of YEARS) {
  const bank = (await import(pathToFileURL(path.join(ROOT, `src/data/maths/bank/${y}.js`)))).default
  for (const q of bank) {
    const ch = q.id.split('-').slice(0, 2).join('-')
    counts[ch] ||= [0, 0]
    seen[ch] ||= new Set()
    counts[ch][0]++
    const key = manifest[q.id]?.[0]
    if (key && !seen[ch].has(key)) { seen[ch].add(key); counts[ch][1]++ }
  }
}
fs.writeFileSync(path.join(ROOT, 'src/data/maths/counts.json'), JSON.stringify(counts))

console.log(`webp: ${made} encoded, ${kept} up to date, ${stale.length} removed · ${(bytes / 1024 / 1024).toFixed(1)} MB for ${Object.keys(sizes).length} files`)
console.log(`manifest: ${Object.keys(manifest).length} questions with figures`)
if (missing.length) { console.warn(`missing renders (${missing.length}): ${missing.join(', ')}`); process.exitCode = 1 }

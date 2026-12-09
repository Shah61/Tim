import { L } from '../dsl.js'
import { chapterById } from './syllabus.js'
import { MIS } from './mis.js'

/**
 * Compact authoring for the maths bank.
 *
 *   q('T4-3-02', {
 *     sk: '3.1',                                  // content standard (SK) in the DSKP
 *     p: ['English prompt', 'Soalan dalam BM'],   // prompt
 *     m: '{3}/{4} + {1}/{8}',                      // optional maths line (MathText syntax)
 *     fig: { kind: 'plot', ... },                 // optional figure, rendered in Blender (art/figs)
 *     a: 'RM16.60',                               // the right answer
 *     o: [['RM17.40', 'regroup'], ...],           // wrong answers, each with the slip that leads there
 *     h: ['hint', 'petunjuk'] | [[..], [..]],      // one hint or several
 *     w: ['why it is right', 'mengapa betul'],
 *   })
 *
 * Text is 'same in both' or [en, ms]. When a figure labels its choices A–D,
 * pass `all: ['A','B','C','D']` (kept in order) and `mis: { B: 'frac' }`.
 *
 * KBAT (higher-order) questions tell a story first, one sentence at a time,
 * and ask the actual question on its own line:
 *
 *   q('T6-3-K1', {
 *     sk: '3.3',
 *     ctx: [['Encik Lim buys …', 'Encik Lim membeli …'], …],   // the story
 *     p: ['How much profit …?', 'Berapakah keuntungan …?'],     // the question
 *     a: 'RM525',
 *     o: [['RM600', 'cond', 3], …],   // + where the careless reader went wrong:
 *                                      //   a story sentence (1-based), 'q', 'fig' or null
 *     w: [[en, ms], [en, ms], …],      // the working, one step per pair
 *   })
 */
export const tx = (x) => (x == null ? undefined : typeof x === 'string' || typeof x === 'number' ? String(x) : Array.isArray(x) ? L(x[0], x[1]) : x)
const isPair = (x) => Array.isArray(x) && x.length === 2 && x.every((v) => typeof v === 'string')

function seed(s) {
  let h = 2166136261 >>> 0
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return h || 1
}

function shuffle(arr, key) {
  const a = arr.slice()
  let x = seed(key)
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13; x >>>= 0
    x ^= x >>> 17
    x ^= x << 5; x >>>= 0
    const j = x % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const lookAt = (l) => (typeof l === 'number' ? l - 1 : l ?? undefined)

function opt(o) {
  if (Array.isArray(o) && o.length === 3 && (o[1] === null || MIS[o[1]])) return { text: tx(o[0]), mis: o[1] || undefined, look: lookAt(o[2]) }
  if (Array.isArray(o) && o.length === 2 && typeof o[1] === 'string' && MIS[o[1]]) return { text: tx(o[0]), mis: o[1] }
  if (Array.isArray(o) && o.length === 2 && o[1] === null) return { text: tx(o[0]) }
  return { text: tx(o) }
}

const same = (a, b) => JSON.stringify(tx(a)) === JSON.stringify(tx(b))

export function q(id, d) {
  const [yid, ch] = id.split('-')
  const chap = chapterById(`${yid}-${ch}`)
  let options
  if (d.all) {
    options = d.all.map((t) => ({ text: tx(t), correct: same(t, d.a) || undefined, mis: d.mis?.[typeof t === 'string' ? t : t[0]] }))
  } else {
    options = shuffle([{ text: tx(d.a), correct: true }, ...d.o.map(opt)], id)
  }
  const hints = !d.h ? [] : isPair(d.h) ? [tx(d.h)] : d.h.map(tx)
  // the working as separate steps: [[en, ms], …]
  const stepped = Array.isArray(d.w) && d.w.length && Array.isArray(d.w[0])
  const why = stepped ? L(d.w.map((x) => x[0]).join(' '), d.w.map((x) => x[1]).join(' ')) : tx(d.w)
  return {
    id,
    subj: 'mt',
    skill: `mt.${yid}.${ch}`,
    sp: d.sk ? `SK ${d.sk}` : undefined,
    tag: d.tag || 'advance',
    topic: chap?.name,
    year: yid,
    prompt: tx(d.p),
    math: d.m,
    options: options.map((o, i) => ({ id: 'abcde'[i], ...o })),
    hints,
    why,
    steps: stepped ? d.w.map((x) => ({ m: tx(x), prose: true })) : stepsFrom(d.w),
    fig: d.fig ? id : undefined,
    figSpec: d.fig,
    ...(d.ctx ? { kbat: true, story: d.ctx.map(tx) } : {}),
  }
}

/* The tutor's "clean way through": the explanation, one sentence per step when
   both languages split the same way. */
const sentences = (t) => String(t).split(/(?<=[.!?])\s+(?=[A-Z0-9(−{√[])/).filter(Boolean)
function stepsFrom(w) {
  if (!w) return undefined
  const [en, ms] = typeof w === 'string' ? [w, w] : w
  const a = sentences(en)
  const b = sentences(ms)
  if (a.length > 1 && a.length === b.length && a.length <= 4) return a.map((x, i) => ({ m: L(x, b[i]), prose: true }))
  return [{ m: L(en, ms), prose: true }]
}

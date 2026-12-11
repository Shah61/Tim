import { L } from '../../dsl.js'
import { chapterPools, mq, T } from '../../mtq.js'
import { chapterById } from '../syllabus.js'

export const power = (b, n) => b + String(n).split('').map(d => d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')
export const times = (b, n) => Array(n).fill(b).join(' × ')
export const step = (en, ms, expr) => ({ label: L(en, ms), expr: T(expr) })
export const table = (head, ...rows) => ({
  kind: 'table', caption: L('Table 1', 'Jadual 1'), head: head.map(T), rows: rows.map(row => row.map(T)),
})

// A sequence read at whole-number intervals. The solution traces the line to the selected reading.
export function plot(x, y, values, target) {
  const pts = values.map((v, i) => [i, v])
  const ticks = [...new Set(values.filter(v => v > 0))].sort((a, b) => a - b)
  const gap = Math.min(...ticks.slice(1).map((v, i) => v - ticks[i]))
  const min = Math.max(0, ticks[0] - gap)
  return {
    kind: 'rategraph', x: { label: T(x), max: pts.length - 1, ticks: pts.slice(1).map(([i]) => i) },
    y: { label: T(y), min, max: ticks.at(-1) * 1.05, ticks: ticks.filter((v, i) => !i || v - ticks[i - 1] > (ticks.at(-1) - min) / 10) },
    curves: [{ pts, line: true }], marks: pts.map(([x,y]) => ({ x, y, label: '' })),
    reading: pts[target],
  }
}

// Each task supplies a rule, a reason for choosing it, and the actual substitutions.
// Keep the solution separate from the stem so formulae cannot give the answer away.
export function poolsFor(n, objective, ...practice) {
  const chapter = chapterById(`F3-${n}`)
  const q = mq(`mt.F3.${n}`)
  const build = (items, offset) => Object.fromEntries(items.map((item, i) => {
    const { code, name } = chapter.sks[item.sp - 1]
    const { prompt, options, hints, why, rule, work, figure, guide, tag = 'advance' } = item
    return q(`${item.prefix || 'm3c'+n}_${offset + i + 1}`, code, tag, [code + ' ' + name.en, code + ' ' + name.ms],
      prompt, options.map(o => typeof o === 'number' ? String(o) : o), hints, why,
      { guide: T(guide), figure, math: [{ expr: T(rule) }], work })
  }))
  return chapterPools(build(objective, 0), build(practice.flat(), objective.length))
}

/* ================================================================
   The maths question bank, Tahun 1 → Tingkatan 5.

   Each year's questions live in ./bank/<id>.js and load on demand, so
   the app only downloads the years a student actually opens.
   ================================================================ */
import { useEffect, useState } from 'react'
import { L } from '../dsl.js'
import { YEARS } from './syllabus.js'
import { MIS } from './mis.js'
import COUNTS from './counts.json'

const LOADERS = import.meta.glob('./bank/*.js')

/** Every loaded bank question by id (filled in as years load). */
export const QUESTIONS = {}
const byYear = {}
const pending = {}
const listeners = new Set()

export const yearIdOf = (qid) => (/^[TF]\d-/.test(qid || '') ? qid.slice(0, 2) : null)
export const isBankQid = (qid) => !!yearIdOf(qid)
export const yearLoaded = (yid) => !!byYear[yid]

/** Load one year's questions; resolves to the list. Safe to call repeatedly. */
export function loadYear(yid) {
  if (byYear[yid]) return Promise.resolve(byYear[yid])
  const load = LOADERS[`./bank/${yid}.js`]
  if (!load) return Promise.resolve([])
  pending[yid] ||= load().then((m) => {
    const list = m.default || []
    list.forEach((q) => { QUESTIONS[q.id] = q })
    byYear[yid] = list
    listeners.forEach((fn) => fn(yid))
    return list
  })
  return pending[yid]
}

/** Re-render whenever another year of the bank arrives. */
export function onBankLoad(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** The questions for a year (null while loading). */
export function useYear(yid) {
  const [list, setList] = useState(() => byYear[yid] || null)
  useEffect(() => {
    let live = true
    setList(byYear[yid] || null)
    loadYear(yid).then((l) => live && setList(l))
    return () => { live = false }
  }, [yid])
  return list
}

/** Questions for a chapter id like 'F2-3' (the year must be loaded). */
export function questionsFor(chapterId) {
  const [yid] = chapterId.split('-')
  return (byYear[yid] || []).filter((q) => q.id.startsWith(chapterId + '-'))
}

/** How many questions (and figures) a chapter has, known before it loads. */
export const countFor = (chapterId) => COUNTS[chapterId] || [0, 0]
export const totalCount = () => Object.values(COUNTS).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0])
export const yearCount = (yid) => Object.entries(COUNTS).filter(([k]) => k.startsWith(yid + '-')).reduce((a, [, v]) => [a[0] + v[0], a[1] + v[1]], [0, 0])

const yearLabel = (y) => (y.level === 'primary' ? [`Year ${y.year}`, `Tahun ${y.year}`] : [`Form ${y.year}`, `Tingkatan ${y.year}`])

/** One skill per chapter: mt.<year>.<chapter>. */
export const BANK_SKILLS = Object.fromEntries(
  YEARS.flatMap((y) => {
    const [en, ms] = yearLabel(y)
    return y.chapters.map((c) => [`mt.${y.id}.${c.n}`, { name: c.name, where: L(`${en} · Ch ${c.n}`, `${ms} · Bab ${c.n}`), subj: 'mt', chapter: c.id }])
  }),
)

export const BANK_MIS = MIS

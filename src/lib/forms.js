// Which school form a chapter belongs to, and what one student should see of a subject.
//
// Form 4 and Form 5 share the SPM pack. A Form 4 student must never see Form 5 chapters;
// a Form 5 student sees both and switches between them (Form 4 / Form 5 / All).

import { FORM3_TOPICS } from '../data/maths/form3/index.js'

const PREFIX = /^[FT]([1-5])\s*·\s*/

/** A chapter's form: its `form` field, or the "F4 · …" prefix some packs put in the name. */
export const formOf = (topic) => topic.form ?? (Number(PREFIX.exec(topic.name?.en || '')?.[1]) || null)

/** The student's form (1–5) when they are in secondary school, otherwise null. */
export const studentForm = (profile) => (profile?.level === 'secondary' ? Number(profile.year) || null : null)

/** Whether this student gets the Form 4 / Form 5 switch on a subject (only Form 5 students do). */
export const showsFormSwitch = (subject, profile) => studentForm(profile) === 5 && subject.topics.some((x) => formOf(x))

const plain = (name, k) => (name?.[k] || '').replace(PREFIX, '')

/** A skill's form, read from its "Form 4 · Ch 1" label. */
const skillForm = (skill) => Number(/Form ([1-5])/.exec(skill?.where?.en || '')?.[1]) || null

/**
 * The whole pack as one student should see it. Packs are written for their oldest student
 * (the SPM pack for Form 5), so for a younger student this:
 * - drops higher-form chapters from every subject (see forStudent),
 * - drops higher-form skills from the "2-minute refresh" list and today's questions,
 * - puts the student's own class in the class mission ("4 Sains 1: …", not "5 Sains 1: …"),
 * - moves the SPM countdown a year on for Form 4.
 */
export function packForStudent(pack, profile) {
  const mine = studentForm(profile)
  if (!pack || !profile) return pack
  const tooHigh = (skillId) => { const f = skillForm(pack.skills?.[skillId]); return !!(mine && f && f > mine) }
  const out = { ...pack }
  if (mine) {
    out.subjects = pack.subjects.map((s) => forStudent(s, profile))
    if (pack.fading) out.fading = pack.fading.filter((f) => !tooHigh(f.skill))
    if (pack.session) {
      const items = pack.session.items.filter((id) => !tooHigh(pack.questions[id]?.skill))
      if (items.length) out.session = { ...pack.session, items }
    }
    if (pack.exam?.spm && mine < 5) out.exam = { ...pack.exam, days: pack.exam.days + 365 * (5 - mine) }
  }
  // The mission label starts with the class it was written for, e.g. "5 Sains 1: fix 200 …".
  const cls = profile.className
  if (cls && pack.mission?.label) {
    const swap = (s) => (typeof s === 'string' && /^\d+\s[^:]*:/.test(s) ? s.replace(/^[^:]*:/, `${cls}:`) : s)
    out.mission = { ...pack.mission, label: { en: swap(pack.mission.label.en), ms: swap(pack.mission.label.ms) } }
  }
  return out
}

/**
 * The subject as this student sees it: chapters from a higher form than theirs are dropped,
 * and the "Now: …" line is rebuilt from the chapters that remain. Otherwise unchanged.
 */
export function forStudent(subject, profile) {
  const mine = studentForm(profile)
  if (!mine || !subject) return subject
  if (mine === 3 && subject.id === 'mt') {
    // The shared lower-secondary pack otherwise defaults to Form 2.
    return { ...subject, map: false, current: FORM3_TOPICS[0].name, topics: FORM3_TOPICS }
  }
  const topics = subject.topics.filter((x) => { const f = formOf(x); return !f || f <= mine })
  if (topics.length === subject.topics.length) return subject
  const now = topics.filter((x) => x.status === 'current')
  const current = now.length
    ? { en: now.map((x) => plain(x.name, 'en')).join(' · '), ms: now.map((x) => plain(x.name, 'ms')).join(' · ') }
    : subject.current
  return { ...subject, topics, current }
}

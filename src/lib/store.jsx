import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PACKS, PERSONAS, packFor } from '../data/packs.js'
import { todayIdx } from './util.js'
import { QUESTIONS, BANK_SKILLS, BANK_MIS, loadYear, loadLegacyIndices, onBankLoad, yearIdOf } from '../data/maths/index.js'
import { packForStudent } from './forms.js'

/* A pack sees the whole maths bank too: its own questions, skills and slips
   come first, anything else (T1-…, F5-…) falls through to the bank. Listing a
   pack's questions (Object.values) still gives only its own. */
const wrapped = new Map()
const fallThrough = (own, extra) => new Proxy(own, { get: (t, k) => (k in t ? t[k] : typeof k === 'string' ? extra[k] : undefined) })
export function withBank(pack) {
  if (!pack) return pack
  if (!wrapped.has(pack)) {
    wrapped.set(pack, { ...pack, questions: fallThrough(pack.questions, QUESTIONS), skills: fallThrough(pack.skills, BANK_SKILLS), mis: fallThrough(pack.mis, BANK_MIS) })
  }
  return wrapped.get(pack)
}

const KEY = 'tim-demo-v1'

const DEFAULT = {
  lang: 'en',
  role: 'student',
  onboarded: false,
  profile: null,
  progress: {},
  chat: {},
  teacher: { assigned: {}, pbdConfirmed: {}, notes: [], groupsMade: false, ticketSent: false },
  tour: {},
  settings: { readAloud: true, textSize: 'md', dataSaver: false, offlinePack: 'none', parentReports: true },
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT
    const s = JSON.parse(raw)
    return { ...DEFAULT, ...s, settings: { ...DEFAULT.settings, ...(s.settings || {}) }, teacher: { ...DEFAULT.teacher, ...(s.teacher || {}) } }
  } catch {
    return DEFAULT
  }
}

const Ctx = createContext(null)

export function seedProgress(packId) {
  const p = PACKS[packId].seed()
  // Seed patterns describe the past week; today only counts once today's session is actually done.
  const rhythm = [...p.rhythm]
  rhythm[todayIdx()] = !!p.sessionDone
  return { ...p, rhythm }
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const saveT = useRef(null)

  useEffect(() => {
    clearTimeout(saveT.current)
    saveT.current = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* quota */ }
    }, 200)
  }, [state])

  const actions = useMemo(() => {
    const up = (fn) => setState((s) => fn(s))
    const upProg = (fn) =>
      setState((s) => {
        const pid = s.profile?.pack
        if (!pid) return s
        const cur = s.progress[pid] || seedProgress(pid)
        return { ...s, progress: { ...s.progress, [pid]: fn(cur, s) } }
      })

    return {
      setLang: (lang) => up((s) => ({ ...s, lang })),
      setRole: (role) => up((s) => ({ ...s, role })),
      setSetting: (k, v) => up((s) => ({ ...s, settings: { ...s.settings, [k]: v } })),
      tour: (k) => up((s) => (s.tour[k] ? s : { ...s, tour: { ...s.tour, [k]: Date.now() } })),

      completeOnboarding: (p) =>
        up((s) => {
          const pack = packFor(p.level, p.year)
          const base = PERSONAS[pack]
          const profile = { ...base, ...p, pack }
          const progress = { ...s.progress, [pack]: s.progress[pack] || seedProgress(pack) }
          return { ...s, onboarded: true, role: 'student', profile, progress, tour: { ...s.tour, onboarded: Date.now() } }
        }),
      usePersona: (pack) =>
        up((s) => {
          const profile = { ...PERSONAS[pack] }
          const progress = { ...s.progress, [pack]: s.progress[pack] || seedProgress(pack) }
          const tour = pack === 'tunas' ? { ...s.tour, tunas: Date.now() } : s.tour
          return { ...s, onboarded: true, role: 'student', profile, progress, tour }
        }),
      ensureStudent: () =>
        up((s) => {
          if (s.profile) return s
          const profile = { ...PERSONAS.lower }
          return { ...s, onboarded: true, profile, progress: { ...s.progress, lower: s.progress.lower || seedProgress('lower') } }
        }),
      restartOnboarding: () => up((s) => ({ ...s, onboarded: false, role: 'student' })),
      resetAll: () => {
        try { localStorage.removeItem(KEY) } catch { /* */ }
        setState({ ...DEFAULT, lang: state.lang })
      },
      setProfile: (patch) => up((s) => ({ ...s, profile: { ...s.profile, ...patch } })),

      /* ---------- learning events ---------- */
      finishYearOneActivity: (id) => upProg((p) => ({
        ...p, yearOneStars: { ...p.yearOneStars, [id]: true },
      })),
      finishYearTwoActivity: (id) => upProg((p) => ({
        ...p, yearTwoStars: { ...p.yearTwoStars, [id]: true },
      })),
      finishYearThreeActivity: (id) => upProg((p) => ({
        ...p, yearThreeStars: { ...p.yearThreeStars, [id]: true },
      })),
      finishYearFourActivity: (id) => upProg((p) => ({
        ...p, yearFourStars: { ...p.yearFourStars, [id]: true },
      })),
      finishYearFiveActivity: (id) => upProg((p) => ({
        ...p, yearFiveStars: { ...p.yearFiveStars, [id]: true },
      })),
      finishYearSixActivity: (id) => upProg((p) => ({
        ...p, yearSixStars: { ...p.yearSixStars, [id]: true },
      })),
      recordAnswer: ({ qid, correct, mis, skill }) =>
        upProg((p) => {
          const mistakes = correct
            ? p.mistakes
            : [{ qid, mis, skill, at: Date.now(), status: 'new' }, ...p.mistakes.filter((m) => m.qid !== qid)]
          return { ...p, answered: p.answered + 1, firstTry: p.firstTry + (correct ? 1 : 0), mistakes }
        }),
      resolveMis: ({ qid, mis, skills = [], path }) =>
        upProg((p) => {
          const nextSkills = { ...p.skills }
          skills.forEach(({ id, to }) => { nextSkills[id] = Math.max(nextSkills[id] ?? 0, to) })
          return {
            ...p,
            skills: nextSkills,
            mis: mis ? { ...p.mis, [mis]: 'checking' } : p.mis,
            mistakes: p.mistakes.map((m) => (m.qid === qid ? { ...m, status: 'fixing' } : m)),
            fixedToday: mis && !p.fixedToday.includes(mis) ? [...p.fixedToday, mis] : p.fixedToday,
            paths: path && !p.paths.includes(path) ? [...p.paths, path] : p.paths,
          }
        }),
      bumpSkills: (skills) =>
        upProg((p) => {
          const next = { ...p.skills }
          skills.forEach(({ id, to }) => { next[id] = Math.max(next[id] ?? 0, to) })
          return { ...p, skills: next }
        }),
      finishSession: (summary) =>
        upProg((p) => {
          const rhythm = [...p.rhythm]
          rhythm[todayIdx()] = true
          const stickers = summary.sticker && !p.stickers.includes(summary.sticker) ? [...p.stickers, summary.sticker] : p.stickers
          return {
            ...p,
            sessionDone: summary.session ? true : p.sessionDone,
            sessionsCompleted: p.sessionsCompleted + (summary.session ? 1 : 0),
            rhythm,
            minutes: p.minutes + (summary.minutes || 0),
            lastSession: summary,
            stickers,
            classMission: p.classMission + (summary.fixed || 0),
          }
        }),
      resetToday: () => upProg((p) => { const rhythm = [...p.rhythm]; rhythm[todayIdx()] = false; return { ...p, sessionDone: false, rhythm } }),
      setMistakeStatus: (qid, status) =>
        upProg((p) => ({ ...p, mistakes: p.mistakes.map((m) => (m.qid === qid ? { ...m, status } : m)) })),
      downloadPack: (v) => up((s) => ({ ...s, settings: { ...s.settings, offlinePack: v } })),

      /* ---------- tutor chat ---------- */
      pushChat: (msg) =>
        up((s) => {
          const pid = s.profile?.pack || 'lower'
          const list = s.chat[pid] || []
          return { ...s, chat: { ...s.chat, [pid]: [...list, { id: Date.now() + Math.random(), ...msg }] }, tour: { ...s.tour, chat: s.tour.chat || Date.now() } }
        }),
      clearChat: () =>
        up((s) => {
          const pid = s.profile?.pack || 'lower'
          return { ...s, chat: { ...s.chat, [pid]: [] } }
        }),

      /* ---------- teacher ---------- */
      teacherAct: (k, v = true) => up((s) => ({ ...s, teacher: { ...s.teacher, [k]: v }, tour: { ...s.tour, ['t:' + k]: Date.now() } })),
      assign: (id, v) => up((s) => ({ ...s, teacher: { ...s.teacher, assigned: { ...s.teacher.assigned, [id]: v } }, tour: { ...s.tour, assigned: Date.now() } })),
      confirmPBD: (id) => up((s) => ({ ...s, teacher: { ...s.teacher, pbdConfirmed: { ...s.teacher.pbdConfirmed, [id]: true } } })),
    }
  }, [state.lang])

  const progress = state.profile ? state.progress[state.profile.pack] || seedProgress(state.profile.pack) : null
  // what this student should see of their pack (a Form 4 student never gets Form 5 content)
  const pack = state.profile ? packForStudent(withBank(PACKS[state.profile.pack]), state.profile) : null

  // load the student's own year of the bank, and any year their mistakes come from
  const [bankV, setBankV] = useState(0)
  useEffect(() => onBankLoad(() => setBankV((v) => v + 1)), [])
  const hasLegacyIndices = progress?.mistakes?.some(m => /^m3c1_\d+$/.test(m.qid))
  useEffect(() => {
    if (hasLegacyIndices && !QUESTIONS.m3c1_1) loadLegacyIndices()
  }, [hasLegacyIndices])
  const ownYear = state.profile ? (state.profile.level === 'primary' ? 'T' : 'F') + state.profile.year : null
  const mistakeYears = (progress?.mistakes || []).map((m) => yearIdOf(m.qid)).filter(Boolean).join(',')
  useEffect(() => {
    new Set([ownYear, ...mistakeYears.split(',')].filter(Boolean)).forEach((y) => loadYear(y))
  }, [ownYear, mistakeYears])
  const mode = !state.profile ? 'secondary' : state.profile.pack === 'tunas' ? 'tunas' : state.profile.level === 'primary' ? 'primary' : 'secondary'

  const value = useMemo(() => ({ state, actions, progress, pack, mode, bankV }), [state, actions, progress, pack, mode, bankV])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  return useContext(Ctx)
}

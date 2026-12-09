import { motion, AnimatePresence } from 'motion/react'
import { Student, ChalkboardTeacher, Buildings, UsersThree, ArrowCounterClockwise, Sparkle, CheckCircle, Circle, ArrowRight, Info } from '@phosphor-icons/react'
import { useStore } from '../lib/store.jsx'
import { useNav } from '../lib/nav.jsx'
import { Logo } from './Brand.jsx'
import { NOTES, DEFAULT_NOTE } from '../data/notes.js'
import { cx } from '../lib/util.js'
import { FRAMES, useFrame, setFrame } from '../lib/frame.js'

const PERSONA_LIST = [
  { pack: 'tunas', name: 'Aisyah', label: 'Tahun 2', mode: 'Tunas · age 8', emoji: 'A', bg: '#DBE3D7' },
  { pack: 'primary', name: 'Hana', label: 'Tahun 4', mode: 'Jelajah · age 10', emoji: 'H', bg: '#DADDF1' },
  { pack: 'lower', name: 'Aiman', label: 'Tingkatan 2', mode: 'Fokus · age 14', emoji: 'A', bg: '#E8DDC8' },
  { pack: 'spm', name: 'Aiman', label: 'Tingkatan 5', mode: 'Fokus · SPM · age 17', emoji: 'A', bg: '#F1CBB9' },
]

export function useDemoJumps() {
  const { actions, state } = useStore()
  const nav = useNav()
  const student = (pack) => {
    actions.usePersona(pack)
    nav.setTab('home')
    nav.reset('StudentTabs')
  }
  const ensureStudentRole = () => {
    if (state.role !== 'student' || !state.onboarded) {
      if (!state.profile) actions.ensureStudent()
      actions.setRole('student')
      if (!state.onboarded) actions.ensureStudent()
      nav.reset('StudentTabs')
    }
  }
  return {
    student,
    teacher: (then) => {
      actions.setRole('teacher')
      nav.setTab('today')
      nav.reset('TeacherTabs')
      if (then) setTimeout(() => nav.push(then.name, then.params || {}), 60)
    },
    school: () => { actions.setRole('school'); nav.reset('SchoolHome') },
    parent: () => { actions.setRole('parent'); nav.reset('ParentHome') },
    replay: () => { actions.restartOnboarding(); nav.reset('Splash', { replayFilm: true }) },
    // leave the old screens first, then clear data once they've animated out (they read the profile while exiting)
    reset: () => { nav.setTab('home'); nav.reset('Splash', { replayFilm: true }); setTimeout(() => actions.resetAll(), 700) },
    studentScreen: (fn) => {
      ensureStudentRole()
      setTimeout(fn, 80)
    },
  }
}

export function DemoPanel({ compact }) {
  const { state, actions } = useStore()
  const nav = useNav()
  const jump = useDemoJumps()
  const frame = useFrame()
  const tour = state.tour
  const role = state.role
  const pack = state.profile?.pack

  const tasks = [
    { k: 'onboarded', label: 'Go through first launch as a new student', go: jump.replay },
    { k: 'tutor', label: 'Get a question wrong — let Tim diagnose why', go: () => jump.studentScreen(() => nav.push('Practice', { mode: 'session' }, 'up')) },
    { k: 'paths2', label: 'Pick a different wrong answer → see a different diagnosis', go: () => jump.studentScreen(() => nav.push('Practice', { mode: 'single', qid: state.profile?.pack === 'primary' ? 'p3' : 'l3' }, 'up')) },
    { k: 'visit:Subject', label: 'Open the Understanding Map', go: () => jump.studentScreen(() => nav.push('Subject', { id: 'mt', view: 'map' })) },
    { k: 'visit:tab:progress', label: 'See “Then vs Now” proof of growth', go: () => jump.studentScreen(() => nav.setTab('progress')) },
    { k: 'chat', label: 'Snap a question for Tim', go: () => jump.studentScreen(() => nav.push('TutorChat', { photo: true }, 'up')) },
    { k: 'tunas', label: 'Become a 7–8-year-old (Tunas mode)', go: () => jump.student('tunas') },
    { k: 'visit:ClassDash', label: 'Class Learning Intelligence (teacher)', go: () => jump.teacher({ name: 'ClassDash', params: { id: '2amanah' } }) },
    { k: 'assigned', label: 'Assign a 15-min repair plan to a group', go: () => jump.teacher({ name: 'Insight', params: { id: 'negcoef' } }) },
    { k: 'visit:teacher:pbd', label: 'Auto-generated PBD evidence', go: () => { jump.teacher(); setTimeout(() => nav.setTab('pbd'), 80) } },
    { k: 'visit:SchoolHome', label: 'SPM headcount & school pulse', go: jump.school },
    { k: 'visit:ParentHome', label: 'Parent’s weekly WhatsApp digest', go: jump.parent },
  ]
  const done = tasks.filter((t) => tour[t.k]).length

  return (
    <div className={cx('demo-panel', compact && 'compact')}>
      {!compact && (
        <div className="dp-brand">
          <Logo size={43} mark={false} />
          <div className="dp-tag">School preview</div>
          <p className="dp-lede">Personalised learning for Malaysian schools.</p>
        </div>
      )}

      <div className="dp-section">
        <div className="dp-label">View as</div>
        <div className="dp-roles">
          {[
            { k: 'student', icon: <Student size={18} weight="duotone" />, label: 'Student', go: () => jump.student(pack || 'lower') },
            { k: 'teacher', icon: <ChalkboardTeacher size={18} weight="duotone" />, label: 'Teacher', go: () => jump.teacher() },
            { k: 'school', icon: <Buildings size={18} weight="duotone" />, label: 'School', go: jump.school },
            { k: 'parent', icon: <UsersThree size={18} weight="duotone" />, label: 'Parent', go: jump.parent },
          ].map((r) => (
            <button key={r.k} className={cx('dp-role', role === r.k && 'on')} onClick={r.go}>
              {r.icon}
              <span>{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="dp-section">
        <div className="dp-label">Student age experience</div>
        <div className="dp-personas">
          {PERSONA_LIST.map((p) => (
            <button key={p.pack} className={cx('dp-persona', role === 'student' && state.onboarded && pack === p.pack && 'on')} onClick={() => jump.student(p.pack)}>
              <span className="dp-av" style={{ background: p.bg }}>{p.emoji}</span>
              <span className="grow">
                <b>{p.name} · {p.label}</b>
                <span>{p.mode}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="dp-section">
        <div className="dp-label">Language</div>
        <div className="dp-lang">
          {[['en', 'English'], ['ms', 'Bahasa Melayu']].map(([k, l]) => (
            <button key={k} className={cx(state.lang === k && 'on')} onClick={() => actions.setLang(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="dp-section">
        <div className="dp-label">Phone size</div>
        <div className="dp-frames">
          {FRAMES.map((f) => (
            <button key={f.id} className={cx(frame.id === f.id && 'on')} onClick={() => setFrame(f.id)} title={f.sub}>
              <i style={{ width: f.w / 26, height: f.h / 26 }} />
              <b>{f.label}</b>
              <span>{f.w}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="dp-section dp-tour">
        <div className="dp-label row" style={{ justifyContent: 'space-between' }}>
          <span>Try this</span>
          <span className="dp-count">{done}/{tasks.length}</span>
        </div>
        <div className="dp-tasks">
          {tasks.map((t) => (
            <button key={t.k} className={cx('dp-task', tour[t.k] && 'done')} onClick={t.go}>
              {tour[t.k] ? <CheckCircle size={17} weight="fill" /> : <Circle size={17} />}
              <span className="grow">{t.label}</span>
              <ArrowRight size={13} className="dp-go" />
            </button>
          ))}
        </div>
      </div>

      <div className="dp-foot">
        <button onClick={jump.replay}><Sparkle size={14} /> Replay first launch</button>
        <button onClick={jump.reset}><ArrowCounterClockwise size={14} /> Reset demo</button>
      </div>
    </div>
  )
}

export function NotesPanel() {
  const nav = useNav()
  const top = nav.top?.name
  const key = top === 'StudentTabs' ? 'tab:' + nav.tab : top === 'TeacherTabs' ? 'teacher:' + nav.tab : top
  const note = NOTES[key] || DEFAULT_NOTE
  return (
    <div className="notes-panel">
      <div className="np-head"><Info size={15} weight="bold" /> Why this screen</div>
      <AnimatePresence mode="wait">
        <motion.div key={key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
          <h3 className="np-title">{note.title}</h3>
          <ul className="np-points">
            {note.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

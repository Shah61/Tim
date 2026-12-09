import { useStore } from '../lib/store.jsx'
import { useNav } from '../lib/nav.jsx'

export function useDemoJumps() {
  const { actions, state } = useStore()
  const nav = useNav()
  const student = (pack = 'spm') => {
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
    replay: () => { actions.restartOnboarding(); nav.reset('Splash') },
    reset: () => { nav.setTab('home'); nav.reset('Splash'); setTimeout(() => actions.resetAll(), 700) },
    studentScreen: (fn) => {
      ensureStudentRole()
      setTimeout(fn, 80)
    },
  }
}

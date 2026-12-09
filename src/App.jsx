import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { NavProvider, StackView, SheetHost, ToastHost, useNav } from './lib/nav.jsx'
import { useStore } from './lib/store.jsx'
import { REGISTRY } from './screens/registry.js'
import { FxHost } from './components/fx.jsx'
import { cx } from './lib/util.js'

export function rootFor(state) {
  if (!state.onboarded && state.role === 'student') return 'Splash'
  if (state.role === 'teacher') return 'TeacherTabs'
  if (state.role === 'school') return 'SchoolHome'
  if (state.role === 'parent') return 'ParentHome'
  return 'StudentTabs'
}

export default function App() {
  const { state } = useStore()
  return (
    <MotionConfig reducedMotion="user">
      <NavProvider initial={{ name: rootFor(state) }}>
        <div className="device">
          <AppScreen />
        </div>
      </NavProvider>
    </MotionConfig>
  )
}

function AppScreen() {
  const { state, actions, mode } = useStore()
  const nav = useNav()
  const top = nav.top?.name
  const key = top === 'StudentTabs' ? 'tab:' + nav.tab : top === 'TeacherTabs' ? 'teacher:' + nav.tab : top

  useEffect(() => {
    if (key) actions.tour('visit:' + key)
  }, [key]) // eslint-disable-line

  const roleMode = state.role === 'student' && state.onboarded ? mode : 'secondary'
  return (
    <div className={cx('screen', 'mode-' + roleMode, 'text-' + state.settings.textSize)}>
      <StackView registry={REGISTRY} />
      <SheetHost />
      <FxHost />
      <ToastHost />
    </div>
  )
}

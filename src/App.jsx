import { useEffect, useLayoutEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { NavProvider, StackView, SheetHost, ToastHost, useNav } from './lib/nav.jsx'
import { useStore } from './lib/store.jsx'
import { REGISTRY } from './screens/registry.js'
import { DemoPanel, NotesPanel } from './components/DemoPanels.jsx'
import { FxHost } from './components/fx.jsx'
import { cx } from './lib/util.js'
import { useFrame, frameOuter, setFramed } from './lib/frame.js'

export function rootFor(state) {
  if (!state.onboarded && state.role === 'student') return 'Splash'
  if (state.role === 'teacher') return 'TeacherTabs'
  if (state.role === 'school') return 'SchoolHome'
  if (state.role === 'parent') return 'ParentHome'
  return 'StudentTabs'
}

function useViewport() {
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight })
  useLayoutEffect(() => {
    const fn = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])
  return vp
}

/* The app opens on its own. The reviewer's stage (phone frames, demo controls,
   notes) lives at #/preview, or ?preview. */
const inPreview = () => /^#\/?preview\b/.test(location.hash) || /[?&]preview\b/.test(location.search)

function usePreviewRoute() {
  const [on, setOn] = useState(inPreview)
  useEffect(() => {
    const fn = () => setOn(inPreview())
    window.addEventListener('hashchange', fn)
    window.addEventListener('popstate', fn)
    return () => { window.removeEventListener('hashchange', fn); window.removeEventListener('popstate', fn) }
  }, [])
  useEffect(() => { document.title = on ? 'Tim. — Product demo' : 'Tim.' }, [on])
  return on
}

export default function App() {
  const { state } = useStore()
  const preview = usePreviewRoute()
  return (
    <MotionConfig reducedMotion="user">
      <NavProvider initial={{ name: rootFor(state) }}>
        {preview ? <PreviewStage /> : <AppShell />}
      </NavProvider>
    </MotionConfig>
  )
}

/** The app itself: the whole screen on a phone; on a computer, a phone-width
 *  column in the middle of the window. No frame, notch or fake status bar. */
function AppShell() {
  useKeyboardHeight(true)
  return (
    <div className="device app-shell">
      <PhoneScreen device />
    </div>
  )
}

/** On a real phone the on-screen keyboard shrinks the visual viewport; track it so
 *  the composer and bottom buttons stay above the keyboard instead of behind it. */
function useKeyboardHeight(active) {
  useLayoutEffect(() => {
    const vv = window.visualViewport
    if (!active || !vv) return
    const root = document.documentElement
    const fn = () => {
      root.style.setProperty('--vvh', vv.height + 'px')
      root.classList.toggle('kb-open', window.innerHeight - vv.height > 120)
    }
    fn()
    vv.addEventListener('resize', fn)
    return () => { vv.removeEventListener('resize', fn); root.classList.remove('kb-open') }
  }, [active])
}

/** #/preview: the app inside a choice of phone frames, with the demo controls and notes beside it. */
function PreviewStage() {
  const { w, h } = useViewport()
  const frame = useFrame()
  const device = w < 520
  useKeyboardHeight(device)
  useLayoutEffect(() => {
    setFramed(!device)
    return () => setFramed(false)
  }, [device])
  const showLeft = !device && w >= 1060
  const showRight = !device && w >= 1180
  const outer = frameOuter(frame)
  const scale = device ? 1 : Math.min(1, (h - 40) / outer.h, (w - 40) / (outer.w + 20))

  if (device) {
    return (
      <div className="device">
        <PhoneScreen device />
      </div>
    )
  }

  return (
    <div className="stage">
      <div className="stage-side left">{showLeft && <DemoPanel />}</div>
      <div className="stage-center">
        <div className="phone-wrap" style={{ transform: `scale(${scale})` }}>
          <div className={cx('phone', 'kind-' + frame.kind)} style={{ '--sw': frame.w + 'px', '--sh': frame.h + 'px', '--safe-top': frame.safeTop + 'px', '--safe-bottom': frame.safeBottom + 'px' }}>
            <span className="phone-btn l1" /><span className="phone-btn l2" /><span className="phone-btn l3" /><span className="phone-btn r1" />
            {frame.kind === 'classic' && <span className="phone-speaker" />}
            <PhoneScreen frame={frame} />
            {frame.kind === 'classic' && <span className="phone-home" />}
          </div>
        </div>
        {!showLeft && <CompactDemo />}
      </div>
      <div className="stage-side right">{showRight && <NotesPanel />}</div>
    </div>
  )
}

function PhoneScreen({ device, frame }) {
  const kind = frame?.kind || 'island'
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
      {!device && <StatusBar tone={nav.sheet ? 'light' : nav.tone} kind={kind} />}
      {!device && kind === 'island' && <div className="island" />}
      {!device && kind === 'punch' && <div className="punch" />}
      {!device && kind !== 'classic' && <div className={cx('homebar', nav.tone === 'light' ? 'light' : 'dark', kind === 'punch' && 'thin')} />}
    </div>
  )
}

function StatusBar({ tone, kind }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  const hh = now.getHours() % 12 || 12
  const mm = String(now.getMinutes()).padStart(2, '0')
  return (
    <div className={cx('statusbar', tone === 'light' ? 'light' : 'dark', 'sb-' + kind)}>
      <span>{hh}:{mm}</span>
      <span className="sb-icons">
        <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" /><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" /><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3C13.3 1.5 10.8.4 8 .4S2.7 1.5.8 3.3L2 4.6c1.6-1.5 3.7-2.4 6-2.4zm0 3.6c1.4 0 2.6.5 3.6 1.4l1.2-1.3C11.5 4.7 9.8 4 8 4s-3.5.7-4.8 1.9L4.4 7.2c1-.9 2.2-1.4 3.6-1.4zm0 3.6c.5 0 1 .2 1.3.5L8 11.4 6.7 9.9c.3-.3.8-.5 1.3-.5z" fill="currentColor" /></svg>
        <svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity=".4" fill="none" /><rect x="2" y="2" width="17" height="9" rx="2.4" fill="currentColor" /><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".45" /></svg>
      </span>
    </div>
  )
}

function CompactDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="compact-demo-btn" onClick={() => setOpen((o) => !o)}>{open ? 'Close' : 'Demo controls'}</button>
      {open && (
        <div className="compact-demo-pop">
          <DemoPanel compact />
        </div>
      )}
    </>
  )
}

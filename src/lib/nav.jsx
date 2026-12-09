import { Component, Suspense, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { LITE } from './device.js'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const NavCtx = createContext(null)
const ItemCtx = createContext({ isTop: true, params: {} })
let seq = 0

const EASE = [0.2, 0.78, 0.24, 1]

// A short page turn keeps the previous screen visible at the binding edge.
const variants = {
  enter: (d) => d === 'fade' ? { opacity: 0 } : d === 'up' ? { y: '65%' } : { x: '64%', rotateY: -5 },
  center: { x: 0, y: 0, rotateY: 0, opacity: 1 },
  under: { x: '-10%', y: 0, rotateY: 0, opacity: 1 },
  exit: (d) => d === 'pop' ? { x: '70%', rotateY: -5, opacity: 0 }
    : d === 'down' ? { y: '75%', opacity: 0 } : { opacity: 0 },
}
const stillPage = { enter: {opacity: 1}, center: {opacity: 1}, under: {opacity: 1}, exit: {opacity: 0} }

export function NavProvider({ initial, children }) {
  const [stack, setStack] = useState(() => [{ key: ++seq, name: initial.name, params: initial.params || {} }])
  const [dir, setDir] = useState('push')
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState(null)
  const [tone, setTone] = useState('dark')
  const [tab, setTab] = useState('home')
  const toastT = useRef(null)

  const api = useMemo(
    () => ({
      push: (name, params = {}, anim = 'push') => {
        setDir(anim)
        setStack((s) => [...s, { key: ++seq, name, params, anim }])
      },
      pop: (n = 1) => {
        setStack((s) => {
          const top = s[s.length - 1]
          setDir(top?.anim === 'up' ? 'down' : 'pop')
          return s.length > n ? s.slice(0, s.length - n) : s
        })
      },
      popTo: (name) => {
        setDir('pop')
        setStack((s) => {
          const i = s.map((x) => x.name).lastIndexOf(name)
          return i >= 0 ? s.slice(0, i + 1) : s
        })
      },
      replace: (name, params = {}, anim = 'push') => {
        setDir(anim)
        setStack((s) => [...s.slice(0, -1), { key: ++seq, name, params, anim }])
      },
      reset: (name, params = {}, anim = 'fade') => {
        setDir(anim)
        setSheet(null)
        setStack([{ key: ++seq, name, params }])
      },
      openSheet: (render, opts = {}) => setSheet({ key: ++seq, render, ...opts }),
      closeSheet: () => setSheet(null),
      toast: (msg, opts = {}) => {
        clearTimeout(toastT.current)
        setToast({ key: ++seq, msg, ...opts })
        toastT.current = setTimeout(() => setToast(null), opts.duration || 2800)
      },
      setTone,
      setTab,
    }),
    [],
  )

  const top = stack[stack.length - 1]
  const value = useMemo(
    () => ({ ...api, stack, dir, sheet, toastMsg: toast, tone, tab, top, depth: stack.length }),
    [api, stack, dir, sheet, toast, tone, tab, top],
  )
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>
}

export function useNav() {
  return useContext(NavCtx)
}
export function useScreen() {
  return useContext(ItemCtx)
}

/** Renders the stack with native-feeling push / pop transitions. */
export function StackView({ registry }) {
  const nav = useNav()
  const { stack, dir } = nav
  const reduce = useReducedMotion()
  const still = reduce || LITE
  return (
    <div className="stack">
      <AnimatePresence initial={false} custom={dir}>
        {stack.map((item, i) => {
          const isTop = i === stack.length - 1
          const Comp = registry[item.name]
          const hidden = i < stack.length - 2
          return (
            <motion.div
              key={item.key}
              className="stack-item"
              inert={isTop ? undefined : ''}
              custom={dir}
              variants={still ? stillPage : variants}
              initial="enter"
              animate={isTop ? 'center' : 'under'}
              exit="exit"
              transition={{ duration: still ? 0 : dir === 'fade' ? 0.18 : 0.32, ease: EASE }}
              style={{ zIndex: i + 1, pointerEvents: isTop ? 'auto' : 'none', visibility: hidden ? 'hidden' : 'visible' }}
            >
              <ItemCtx.Provider value={{ isTop, params: item.params, name: item.name }}>
                <ScreenBoundary>
                  <Suspense fallback={<div className="screen-root route-loading" role="status"><progress aria-label="Tim." /></div>}>
                    {Comp ? <Comp {...item.params} /> : <Missing name={item.name} />}
                  </Suspense>
                </ScreenBoundary>
              </ItemCtx.Provider>
              {!still && item.anim === 'push' && <motion.i aria-hidden="true" className="page-binding"
                initial={{ opacity: .65 }} animate={{ opacity: 0 }} transition={{ duration: .32 }} />}
              <motion.div
                className="stack-dim"
                initial={false}
                animate={{ opacity: isTop ? 0 : 1 }}
                transition={{ duration: still ? 0 : 0.26, ease: EASE }}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

/* A screen that fails (e.g. while animating out after its data was cleared)
   renders blank instead of taking the whole app down. */
class ScreenBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <div className="screen-root" /> : this.props.children
  }
}

function Missing({ name }) {
  return <div style={{ padding: 80 }}>Missing screen: {name}</div>
}

/** Wrapper every screen uses: sets status-bar tone when on top. */
export function Screen({ tone = 'dark', bg, className = '', children, style }) {
  const { isTop } = useScreen()
  const nav = useNav()
  useEffect(() => {
    if (isTop) nav.setTone(tone)
  }, [isTop, tone]) // eslint-disable-line
  return (
    <div className={'screen-root ' + className} style={{ background: bg, ...style }}>
      {children}
    </div>
  )
}

/** Bottom sheet host */
export function SheetHost() {
  const nav = useNav()
  const { sheet } = nav
  const close = useCallback(() => nav.closeSheet(), [nav])
  return (
    <AnimatePresence>
      {sheet && (
        <motion.div key={sheet.key} className="sheet-layer" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div
            className="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={sheet.dismissable === false ? undefined : close}
          />
          <motion.div
            className={'sheet ' + (sheet.className || '')}
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            exit={{ y: '105%' }}
            transition={{ type: 'spring', damping: 34, stiffness: 380, mass: 0.9 }}
            drag={sheet.dismissable === false ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.6 }}
            onDragEnd={(e, info) => {
              if (info.offset.y > 110 || info.velocity.y > 600) close()
            }}
          >
            <div className="sheet-grab" />
            {sheet.render(close)}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Toast that grows out of the Dynamic Island */
export function ToastHost() {
  const { toastMsg: toast } = useNav()
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.key}
          className="island-toast"
          initial={{ width: 122, height: 35, borderRadius: 22, opacity: 1 }}
          animate={{ width: 350, height: toast.sub ? 66 : 54, borderRadius: 30 }}
          exit={{ width: 122, height: 35, borderRadius: 22, transition: { duration: 0.35, ease: EASE } }}
          transition={{ type: 'spring', damping: 22, stiffness: 300 }}
        >
          <motion.div
            className="island-toast-inner"
            initial={{ opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)', transition: { delay: 0.12 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            {toast.icon && <span className="island-toast-icon" style={{ background: toast.color || 'var(--lime)' }}>{toast.icon}</span>}
            <div className="grow">
              <div className="island-toast-msg">{toast.msg}</div>
              {toast.sub && <div className="island-toast-sub">{toast.sub}</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

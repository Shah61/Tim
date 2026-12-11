import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { House, BookOpenText, ChartLineUp, UserCircle } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { TutorMark } from '../../components/Brand.jsx'
import { Home } from './Home.jsx'
import { Learn } from './Learn.jsx'
import { Progress } from './Progress.jsx'
import { Me } from './Me.jsx'
import { LITE } from '../../lib/device.js'
import { cx } from '../../lib/util.js'

const ORDER = ['home', 'learn', 'progress', 'me']
const slide = {
  enter: (d) => ({ opacity: 0, x: 22 * d }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (d) => ({ opacity: 0, x: -16 * d }),
}

export function StudentTabs() {
  const nav = useNav()
  const reduce = useReducedMotion()
  const { mode, state } = useStore()
  const tab = ORDER.includes(nav.tab) ? nav.tab : 'home'
  const prev = useRef(tab)
  const dir = ORDER.indexOf(tab) >= ORDER.indexOf(prev.current) ? 1 : -1
  useEffect(() => { prev.current = tab }, [tab])
  const Comp = { home: Home, learn: Learn, progress: Progress, me: Me }[tab]
  // the demo reset clears the profile while this screen may still be animating out
  if (!state.profile) return <Screen tone="dark" />
  return (
    <Screen tone="dark">
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.div
          key={tab}
          custom={dir}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          style={{ position: 'absolute', inset: 0 }}
          transition={{ duration: reduce || LITE ? 0 : .22, ease: [0.2, .78, .24, 1] }}
        >
          <Comp />
        </motion.div>
      </AnimatePresence>
      <TabBar tab={tab} mode={mode} />
    </Screen>
  )
}

function TabBar({ tab, mode }) {
  const nav = useNav()
  const t = useT()
  const items = [
    { k: 'home', icon: House, label: t('Home', 'Utama') },
    { k: 'learn', icon: BookOpenText, label: t('Learn', 'Belajar') },
    { k: 'kancil' },
    { k: 'progress', icon: ChartLineUp, label: t('Progress', 'Kemajuan') },
    { k: 'me', icon: UserCircle, label: t('Me', 'Saya') },
  ]
  return (
    <nav className="tabbar" aria-label={t('Student navigation', 'Navigasi murid')}>
      {items.map((it) => {
        if (it.k === 'kancil') {
          return (
            <div key="k" className="tab-center">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="tab-center-btn"
                onClick={() => nav.push('TutorChat', {}, 'up')}
                aria-label={t('Ask Tim', 'Tanya Tim')}
              >
                <TutorMark size={30} still />
              </motion.button>
              <span className="tab-center-lbl">{t('Ask Tim', 'Tanya Tim')}</span>
            </div>
          )
        }
        const I = it.icon
        const on = tab === it.k
        return (
          <button key={it.k} className={cx('tab', on && 'on')} aria-current={on ? 'page' : undefined} onClick={() => nav.setTab(it.k)}>
            {on && <motion.span aria-hidden="true" layoutId="tabpill" className="tab-bookmark" transition={{ duration: .22, ease: [.2,.78,.24,1] }} />}
            <I size={24} weight={on ? 'fill' : 'regular'} aria-hidden="true" />
            <span>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

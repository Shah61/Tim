import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { House, BookOpenText, ChartLineUp, UserCircle } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Kancil } from '../../components/Kancil.jsx'
import { Home } from './Home.jsx'
import { Learn } from './Learn.jsx'
import { Progress } from './Progress.jsx'
import { Me } from './Me.jsx'
import { cx } from '../../lib/util.js'

const ORDER = ['home', 'learn', 'progress', 'me']
const slide = {
  enter: (d) => ({ opacity: 0, x: 36 * d, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (d) => ({ opacity: 0, x: -36 * d, scale: 0.985 }),
}

export function StudentTabs() {
  const nav = useNav()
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
          transition={{ type: 'spring', stiffness: 340, damping: 34, mass: 0.9 }}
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
    <motion.div className="tabbar" initial={{ y: 120 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.15 }}>
      {items.map((it) => {
        if (it.k === 'kancil') {
          return (
            <div key="k" className="tab-center">
              <motion.button
                whileTap={{ scale: 0.86, rotate: -6 }}
                animate={{ y: [0, -3, 0] }}
                transition={{ y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }}
                className="tab-center-btn"
                onClick={() => nav.push('TutorChat', {}, 'up')}
                aria-label="Ask Kancil"
              >
                {mode === 'secondary' ? <Kancil variant="mark" size={38} /> : <Kancil size={48} style={{ marginTop: 8 }} />}
              </motion.button>
              <span className="tab-center-lbl">{t('Ask Kancil', 'Tanya')}</span>
            </div>
          )
        }
        const I = it.icon
        const on = tab === it.k
        return (
          <button key={it.k} className={cx('tab', on && 'on')} onClick={() => nav.setTab(it.k)}>
            {on && <motion.span layoutId="tabpill" className="tab-pill" transition={{ type: 'spring', stiffness: 500, damping: 34 }} />}
            <motion.span
              key={on ? 'on' : 'off'}
              style={{ display: 'inline-flex' }}
              initial={on ? { scale: 0.6, y: 4 } : false}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 600, damping: 14 }}
            >
              <I size={24} weight={on ? 'fill' : 'regular'} />
            </motion.span>
            <span>{it.label}</span>
          </button>
        )
      })}
    </motion.div>
  )
}

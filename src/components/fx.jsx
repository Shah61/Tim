import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { TutorMark } from './Brand.jsx'
export { LITE } from '../lib/device.js'
import { cx } from '../lib/util.js'

export const SPRING = { type: 'spring', stiffness: 380, damping: 28, mass: 0.8 }
export const BOUNCY = { type: 'spring', stiffness: 520, damping: 32 }

/* ---------------- Staggered, springy entrances ---------------- */
const popV = {
  hidden: { opacity: 0, y: 22, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: SPRING },
}

/** Children wrapped in <Pop> spring in one after another. */
export function Stagger({ children, className, style, delay = 0.04, gap = 0.07 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  )
}

export function Pop({ children, className, style, onClick, tap = !!onClick, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M className={cx(onClick && 'pressable', className)} style={style} onClick={onClick} variants={popV} whileTap={tap ? { scale: 0.965 } : undefined} {...rest}>
      {children}
    </M>
  )
}

/** Circle + tick that draws itself. */
export function DrawCheck({ size = 56, color = 'var(--good)', ink = '#fff', delay = 0 }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 52 52" initial={{ scale: 0.4, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...BOUNCY, delay }}>
      <motion.circle cx="26" cy="26" r="24" fill={color} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay }} style={{ transformOrigin: '26px 26px' }} />
      <motion.path d="M15 27 L23 34 L37 19" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: delay + 0.18, ease: 'easeOut' }} />
    </motion.svg>
  )
}

const greetings = {
  en: ['Ready when you are.', 'One step at a time.', 'Shall we try together?'],
  ms: ['Saya dah sedia.', 'Satu langkah demi satu.', 'Jom cuba bersama.'],
}

export function TutorGreeting({ size = 52, mood, light, lang = 'en' }) {
  const [line, setLine] = useState(null)
  const next = useRef(0)
  useEffect(() => {
    if (!line) return
    const id = setTimeout(() => setLine(null), 1800)
    return () => clearTimeout(id)
  }, [line])
  const greet = () => {
    const lines = greetings[lang] || greetings.en
    setLine(lines[next.current++ % lines.length])
  }
  return <div className="live-kancil">
    {line && <div role="status" className="lk-bubble">{line}</div>}
    <button type="button" onClick={greet} aria-label={lang === 'ms' ? 'Sapa Tim' : 'Say hello to Tim'}>
      <TutorMark size={size} light={light} mood={mood} />
    </button>
  </div>
}

/** True for a moment after `busy` turns off: Tim "says" the reply that just landed. */
export function useTalkAfter(busy, ms = 1500) {
  const [talk, setTalk] = useState(false)
  const was = useRef(busy)
  useEffect(() => {
    if (was.current && !busy) {
      setTalk(true)
      const id = setTimeout(() => setTalk(false), ms)
      was.current = busy
      return () => clearTimeout(id)
    }
    was.current = busy
  }, [busy]) // eslint-disable-line
  return talk
}

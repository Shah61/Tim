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

/* ---------------- Confetti and celebration bursts ----------------
   Kept for the Kimia practice screens (flash cards, speed quiz, practice, lessons),
   which call fx.confetti / fx.celebrate / fx.rain. <FxHost /> in App.jsx draws them. */
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/* ---------------- Confetti (canvas, lives inside the phone screen) ---------------- */
const bus = typeof window !== 'undefined' ? new EventTarget() : null
const COLORS = ['#D2F46C', '#1D8A69', '#FFB938', '#F2603F', '#6D5CE8', '#2F86E0', '#E0559A', '#ffffff']

export const fx = {
  /** confetti({ from: element | {x,y} (0–1 of screen), count, power, spread, angle, rain }) */
  confetti: (opts = {}) => bus?.dispatchEvent(new CustomEvent('confetti', { detail: opts })),
  /** Short celebration: a burst from an element plus a little side cannon pair. */
  celebrate: (from) => {
    fx.confetti({ from, count: 70, power: 13 })
    setTimeout(() => {
      fx.confetti({ x: 0, y: 0.75, angle: -Math.PI / 3, spread: 0.7, count: 45, power: 20 })
      fx.confetti({ x: 1, y: 0.75, angle: (-2 * Math.PI) / 3, spread: 0.7, count: 45, power: 20 })
    }, 180)
  },
  rain: (count = 120) => fx.confetti({ rain: true, count }),
}

export function FxHost() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let parts = []
    let raf = 0
    let last = 0
    let dims = { w: 0, h: 0 }
    const size = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      if (canvas.width !== w * dpr) canvas.width = w * dpr
      if (canvas.height !== h * dpr) canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dims = { w, h }
    }
    const star = (r) => {
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2
        const rr = i % 2 ? r * 0.42 : r
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
      }
      ctx.closePath()
      ctx.fill()
    }
    const tick = (now) => {
      // physics in 60fps "frames" of real time, so slow devices don't stretch it out
      const k = Math.min(6, Math.max(0.25, (now - (last || now - 16.7)) / 16.7))
      last = now
      ctx.clearRect(0, 0, dims.w, dims.h)
      parts = parts.filter((p) => p.life > 0 && p.y < dims.h + 30 && now - p.born < 6000)
      for (const p of parts) {
        const drag = Math.pow(p.drag, k)
        p.vx *= drag
        p.vy = p.vy * drag + p.g * k
        p.tilt += p.vt * k
        p.x += (p.vx + Math.sin(p.tilt) * p.sway) * k
        p.y += p.vy * k
        p.rot += p.vr * k
        p.life -= k
        ctx.save()
        ctx.globalAlpha = Math.min(1, p.life / 40)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.c
        if (p.shape === 0) {
          ctx.scale(1, Math.cos(p.tilt * 1.6))
          ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
        } else if (p.shape === 1) {
          ctx.beginPath()
          ctx.arc(0, 0, p.s / 3, 0, Math.PI * 2)
          ctx.fill()
        } else {
          star(p.s / 1.6)
        }
        ctx.restore()
      }
      raf = parts.length ? requestAnimationFrame(tick) : 0
      if (!raf) { ctx.clearRect(0, 0, dims.w, dims.h); last = 0 }
    }
    const on = (e) => {
      if (reduced()) return
      size()
      const o = e.detail || {}
      const n = o.count ?? 80
      let ox = dims.w / 2
      let oy = dims.h * 0.42
      if (o.from && o.from.getBoundingClientRect) {
        const host = canvas.getBoundingClientRect()
        const k = host.width / dims.w || 1 // phone frame may be CSS-scaled
        const r = o.from.getBoundingClientRect()
        ox = (r.left + r.width / 2 - host.left) / k
        oy = (r.top + r.height / 2 - host.top) / k
      } else if (o.x != null) {
        ox = o.x * dims.w
        oy = o.y * dims.h
      }
      for (let i = 0; i < n; i++) {
        const base = {
          born: performance.now(),
          g: 0.11 + Math.random() * 0.08,
          drag: 0.955 + Math.random() * 0.02,
          rot: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.25,
          tilt: Math.random() * 6,
          vt: 0.05 + Math.random() * 0.12,
          sway: 0.3 + Math.random() * 0.6,
          s: 7 + Math.random() * 7,
          c: COLORS[(i + Math.floor(Math.random() * 3)) % COLORS.length],
          shape: i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0,
          life: 170 + Math.random() * 90,
        }
        if (o.rain) {
          parts.push({ ...base, x: Math.random() * dims.w, y: -20 - Math.random() * dims.h * 0.5, vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, life: 320 })
        } else {
          const a = (o.angle ?? -Math.PI / 2) + (Math.random() - 0.5) * (o.spread ?? Math.PI * 2)
          const v = (o.power ?? 14) * (0.4 + Math.random() * 0.8)
          parts.push({ ...base, x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v })
        }
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    bus.addEventListener('confetti', on)
    return () => {
      bus.removeEventListener('confetti', on)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />
}

/* ---------------- Staggered, springy entrances ---------------- */

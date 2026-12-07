import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'motion/react'
import { Kancil } from './Kancil.jsx'
import { cx } from '../lib/util.js'

/* =================================================================
   FX kit — the app's motion language in one place.
   Springy entrances, a live mascot, confetti, sparkles and glow.
   Everything respects prefers-reduced-motion (MotionConfig + CSS).
   ================================================================= */

export const SPRING = { type: 'spring', stiffness: 380, damping: 28, mass: 0.8 }
export const BOUNCY = { type: 'spring', stiffness: 520, damping: 18 }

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

/* ---------------- Ambient motion ---------------- */
export function Float({ children, amp = 6, dur = 3.4, delay = 0, rotate = 0, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{ y: [0, -amp, 0], rotate: rotate ? [0, rotate, 0, -rotate, 0] : 0 }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  )
}

/** Soft, slowly drifting colour blobs for hero backgrounds. */
export function Blobs({ colors = ['#D2F46C', '#1D8A69', '#FFB938'], className }) {
  return (
    <div className={cx('blobs', className)} aria-hidden="true">
      {colors.map((c, i) => <i key={i} style={{ background: c }} />)}
    </div>
  )
}

function rng(seed) {
  let s = seed * 9301 + 49297
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

/** Twinkling four-point stars scattered over a parent (position: relative). */
export function Twinkles({ n = 7, color = '#D2F46C', seed = 3, className }) {
  const pts = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: n }, () => ({ x: 4 + r() * 92, y: 6 + r() * 86, s: 7 + r() * 9, d: r() * 3.2, t: 2.4 + r() * 2 }))
  }, [n, seed])
  return (
    <div className={cx('twinkles', className)} aria-hidden="true">
      {pts.map((p, i) => (
        <svg key={i} viewBox="0 0 10 10" style={{ left: p.x + '%', top: p.y + '%', width: p.s, height: p.s, color, animationDelay: p.d + 's', animationDuration: p.t + 's' }}>
          <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9Z" fill="currentColor" />
        </svg>
      ))}
    </div>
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

/* ---------------- Live Kancil ----------------
   Bobs while idle, hops when tapped or when `cheer` changes,
   and can show a little speech bubble. */
const TAP_LINES = {
  en: ['Hehe, that tickles!', 'Ready when you are!', 'You’ve got this 💪', 'One step at a time.', 'Mistakes help me help you!'],
  ms: ['Hehe, geli!', 'Saya dah sedia!', 'Kamu boleh! 💪', 'Satu langkah demi satu.', 'Silap pun membantu!'],
}

export function LiveKancil({ size = 120, mood = 'happy', variant = 'full', light, cheer = 0, lang = 'en', say, tappable = true, talking, className, style }) {
  const ctl = useAnimationControls()
  const [line, setLine] = useState(null)
  const [hopMood, setHopMood] = useState(null)
  const lines = TAP_LINES[lang] || TAP_LINES.en
  const n = useRef(0)

  const hop = (times = 1) => {
    setHopMood('joy')
    ctl.start({
      y: [0, -size * 0.2, 0, -size * 0.08, 0],
      scaleY: [1, 1.08, 0.9, 1.03, 1],
      scaleX: [1, 0.94, 1.08, 0.98, 1],
      rotate: [0, -4, 0, 3, 0],
      transition: { duration: 0.75, repeat: times - 1, ease: 'easeOut' },
    }).then(() => setHopMood(null))
  }

  useEffect(() => {
    if (cheer) hop(2)
  }, [cheer]) // eslint-disable-line

  const onTap = () => {
    if (!tappable) return
    hop(1)
    setLine(lines[n.current++ % lines.length])
  }
  useEffect(() => {
    if (!line) return
    const t = setTimeout(() => setLine(null), 1800)
    return () => clearTimeout(t)
  }, [line])

  const bubble = line || say
  return (
    <div className={cx('live-kancil', className)} style={style}>
      {bubble && (
        <motion.div key={bubble} className="lk-bubble" initial={{ opacity: 0, scale: 0.6, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={BOUNCY}>
          {bubble}
        </motion.div>
      )}
      <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
        <motion.div animate={ctl} style={{ transformOrigin: '50% 100%', cursor: tappable ? 'pointer' : undefined }} onClick={onTap} whileTap={tappable ? { scale: 0.92 } : undefined}>
          <Kancil size={size} variant={variant} light={light} mood={hopMood || mood} talking={talking} />
        </motion.div>
      </motion.div>
    </div>
  )
}

/** Wiggles its child every few seconds to draw the eye (used on the main CTA icon). */
export function Nudge({ children, every = 3.2 }) {
  return (
    <motion.span style={{ display: 'inline-flex' }} animate={{ rotate: [0, -12, 10, -6, 0], scale: [1, 1.15, 1.1, 1.05, 1] }} transition={{ duration: 0.7, repeat: Infinity, repeatDelay: every }}>
      {children}
    </motion.span>
  )
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, animate, useMotionValue, useTransform } from 'motion/react'
import { ArrowLeft, X } from '@phosphor-icons/react'
import { useNav } from '../lib/nav.jsx'
import { cx, initials } from '../lib/util.js'
import { ChemEq } from './Formula.jsx'

/* ---------- Button with press feedback ---------- */
export function Btn({ kind = 'ink', size, block, className, children, onClick, disabled, icon, iconRight, style, type }) {
  return (
    <motion.button
      type={type || 'button'}
      whileTap={disabled ? undefined : { scale: 0.95, y: 1 }}
      transition={{ type: 'spring', stiffness: 700, damping: 17 }}
      className={cx('btn', 'btn-' + kind, size, block && 'block', className)}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {icon}
      {children}
      {iconRight}
    </motion.button>
  )
}

export function IconBtn({ children, onClick, className, label, style }) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} className={cx('icon-btn', className)} onClick={onClick} aria-label={label} style={style}>
      {children}
    </motion.button>
  )
}

export function Tap({ children, onClick, className, style, scale = 0.975, as = 'div', ...rest }) {
  const M = as === 'button' ? motion.button : motion.div
  return (
    <M whileTap={{ scale }} transition={{ type: 'spring', stiffness: 520, damping: 32 }} className={cx('pressable', className)} onClick={onClick} style={style} {...rest}>
      {children}
    </M>
  )
}

/* ---------- Top bar that solidifies on scroll ---------- */
export function TopBar({ title, sub, left = 'back', right, dark, scrollRef, onBack, alwaysSolid, titleAlways }) {
  const nav = useNav()
  const [solid, setSolid] = useState(!!alwaysSolid)
  useEffect(() => {
    const el = scrollRef?.current
    if (!el || alwaysSolid) return
    const fn = () => setSolid(el.scrollTop > 12)
    fn()
    el.addEventListener('scroll', fn, { passive: true })
    return () => el.removeEventListener('scroll', fn)
  }, [scrollRef, alwaysSolid])
  const back = onBack || (() => nav.pop())
  return (
    <div className={cx('topbar', solid && 'solid', dark && 'dark')}>
      {left === 'back' && (
        <IconBtn className={dark ? 'glass' : 'white'} onClick={back} label="Back"><ArrowLeft size={20} weight="bold" /></IconBtn>
      )}
      {left === 'close' && (
        <IconBtn className={dark ? 'glass' : 'white'} onClick={back} label="Close"><X size={20} weight="bold" /></IconBtn>
      )}
      {left && typeof left !== 'string' && left}
      {!left && <div style={{ width: 42 }} />}
      <div className="topbar-title" style={{ opacity: solid || titleAlways ? 1 : 0 }}>
        {title}
        {sub && <span className="sub">{sub}</span>}
      </div>
      {right || <div style={{ width: 42 }} />}
    </div>
  )
}

/* ---------- Progress bar (animated) ---------- */
export function Bar({ value, color, className, delay = 0, from }) {
  return (
    <div className={cx('bar', className)}>
      <motion.i
        initial={{ width: `${from ?? 0}%` }}
        animate={{ width: `${Math.max(2, value)}%` }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: color }}
      />
    </div>
  )
}

/* ---------- Segmented control ---------- */
export function Seg({ options, value, onChange, dark }) {
  const idx = Math.max(0, options.findIndex((o) => o.value === value))
  return (
    <div className={cx('seg', dark && 'dark')}>
      <motion.div
        className="seg-thumb"
        initial={false}
        animate={{ left: `calc(${(idx / options.length) * 100}% + 4px)`, width: `calc(${100 / options.length}% - 8px)` }}
        transition={{ type: 'spring', stiffness: 500, damping: 38 }}
      />
      {options.map((o) => (
        <button key={o.value} className={cx(o.value === value && 'on')} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Switch({ on, onChange }) {
  return (
    <button className={cx('switch', on && 'on')} onClick={() => onChange(!on)} aria-pressed={on}>
      <i />
    </button>
  )
}

/* ---------- Avatar ---------- */
const AV_BG = ['#e4ddcd', '#efcbb9', '#d4dfee', '#dcdbef', '#eed5c7', '#d6e2d7', '#ecd8de']
export function Avatar({ name = '', emoji, size = 40, color, style }) {
  const bg = color || AV_BG[(name.charCodeAt(0) + name.length) % AV_BG.length]
  return (
    <div className="avatar" style={{ width: size, height: size, background: bg, fontSize: emoji ? size * 0.55 : size * 0.36, ...style }}>
      {emoji || initials(name)}
    </div>
  )
}

/* ---------- Count-up number ---------- */
export function CountUp({ to, from = 0, duration = 1.1, delay = 0, decimals = 0, suffix = '' }) {
  const mv = useMotionValue(from)
  const text = useTransform(mv, (v) => v.toFixed(decimals) + suffix)
  useEffect(() => {
    const c = animate(mv, to, { duration, delay, ease: [0.22, 1, 0.36, 1] })
    return () => c.stop()
  }, [to]) // eslint-disable-line
  return <motion.span>{text}</motion.span>
}

/* ---------- Rich text: **bold** and `math` ---------- */
/** Strips the **bold** / `math` markers, e.g. for speech or text sent to the tutor. */
export const plainText = (s = '') => String(s).replace(/\*\*|`/g, '')

export function parseRich(text = '') {
  const out = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: 'x', v: text.slice(last, m.index) })
    const s = m[0]
    if (s.startsWith('**')) out.push({ t: 'b', v: s.slice(2, -2) })
    else out.push({ t: 'm', v: s.slice(1, -1) })
    last = m.index + s.length
    // a drawn equation sits on its own line, so drop the "." or "," that followed it in the sentence
    if (s.startsWith('`') && /[→⇌]/.test(s)) {
      const p = /^\s*[.,;:]\s*/.exec(text.slice(last))
      if (p) last += p[0].length
      re.lastIndex = last
    }
  }
  if (last < text.length) out.push({ t: 'x', v: text.slice(last) })
  return out
}

function renderTokens(tokens, limit = Infinity) {
  let used = 0
  const nodes = []
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i]
    if (used >= limit) break
    const take = Math.min(tk.v.length, limit - used)
    const v = tk.v.slice(0, take)
    used += take
    if (tk.t === 'b') nodes.push(<b key={i}>{v}</b>)
    // a whole `A + B → C` token renders as a drawn equation; partial (streaming) text stays plain
    else if (tk.t === 'm' && take === tk.v.length && /[→⇌]/.test(v)) nodes.push(<ChemEq key={i} eq={v} small />)
    else if (tk.t === 'm') nodes.push(<span key={i} className="math">{v}</span>)
    else nodes.push(<span key={i}>{v}</span>)
  }
  return nodes
}

export function Rich({ text }) {
  const tokens = useMemo(() => parseRich(text), [text])
  return <>{renderTokens(tokens)}</>
}

/* Streams text like a live model response */
export function Stream({ text, speed = 1.35, onDone, instant }) {
  const tokens = useMemo(() => parseRich(text), [text])
  const total = useMemo(() => tokens.reduce((a, t) => a + t.v.length, 0), [tokens])
  const [n, setN] = useState(instant ? total : 0)
  const done = useRef(false)
  useEffect(() => {
    if (instant) { onDone?.(); return }
    let raf
    let last = performance.now()
    let acc = 0
    const tick = (now) => {
      const dt = now - last
      last = now
      acc += dt * speed * 0.06 * (1 + Math.random() * 0.6)
      const step = Math.floor(acc)
      if (step > 0) {
        acc -= step
        setN((c) => {
          const nx = Math.min(total, c + step * 2)
          return nx
        })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [total]) // eslint-disable-line
  useEffect(() => {
    if (n >= total && !done.current) {
      done.current = true
      onDone?.()
    }
  }, [n, total]) // eslint-disable-line
  return (
    <>
      {renderTokens(tokens, n)}
      {n < total && <span className="caret" />}
    </>
  )
}

/* ---------- Section header ---------- */
export function SectionHead({ title, action, onAction, style }) {
  return (
    <div className="section-head" style={style}>
      <h3 className="h3">{title}</h3>
      {action && (
        <button className="link" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  )
}

/* ---------- Auto height measure for collapsibles ---------- */
export function Collapse({ open, children }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  )
}

export function useScrollRef() {
  return useRef(null)
}

/* Stagger container for content entrance */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
}
export const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function Rise({ children, className, style, delay = 0, as = 'div', onClick }) {
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      onClick={onClick}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.8, delay }}
    >
      {children}
    </M>
  )
}

export function useMeasure() {
  const ref = useRef(null)
  const [rect, setRect] = useState({ width: 0, height: 0 })
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setRect(e.contentRect))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, rect]
}

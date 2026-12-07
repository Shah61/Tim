import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, SpeakerHigh, ArrowDown } from '@phosphor-icons/react'
import { MathText } from './MathText.jsx'
import { useT, useLang } from '../lib/i18n.js'
import { speak } from '../lib/speech.js'
import { Btn } from './ui.jsx'

const spring = { type: 'spring', stiffness: 420, damping: 28 }

/* ---------------- Rambutan (custom illustration) ---------------- */
export function Rambutan({ size = 44, dim }) {
  const hairs = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2
    const r1 = 15, r2 = 21
    return { x1: 24 + Math.cos(a) * r1, y1: 25 + Math.sin(a) * r1, x2: 24 + Math.cos(a + 0.25) * r2, y2: 25 + Math.sin(a + 0.25) * r2 }
  })
  return (
    <svg viewBox="0 0 48 50" width={size} height={size} style={{ opacity: dim ? 0.3 : 1 }}>
      {hairs.map((h, i) => (
        <path key={i} d={`M${h.x1} ${h.y1} Q${(h.x1 + h.x2) / 2 + 2} ${(h.y1 + h.y2) / 2 - 2} ${h.x2} ${h.y2}`} stroke={i % 3 ? '#E5484D' : '#7CC456'} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      ))}
      <circle cx="24" cy="25" r="15.5" fill="#E5484D" />
      <circle cx="24" cy="25" r="15.5" fill="url(#rg)" />
      <ellipse cx="18.5" cy="19" rx="4.5" ry="3" fill="#fff" opacity=".35" />
      <path d="M24 9 C24 6 26 4 28 3" stroke="#3E8E4F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <defs>
        <radialGradient id="rg" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FF7A6B" stopOpacity=".6" />
          <stop offset="1" stopColor="#B51F2A" stopOpacity=".5" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export function Shape({ kind, size = 64, color = '#6D5CE8' }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      {kind === 'circle' && <circle cx="32" cy="32" r="24" fill={color} />}
      {kind === 'square' && <rect x="10" y="10" width="44" height="44" rx="4" fill={color} />}
      {kind === 'rect' && <rect x="4" y="18" width="56" height="30" rx="4" fill={color} />}
      {kind === 'triangle' && <path d="M32 8 L58 54 L6 54 Z" fill={color} strokeLinejoin="round" />}
    </svg>
  )
}

/* ---------------- Question picture ---------------- */
export function Picture({ p, size = 40 }) {
  if (!p) return null
  const item = (k, dim) =>
    p.kind === 'rambutan' ? <Rambutan key={k} size={size + 4} dim={dim} /> : (
      <span key={k} style={{ fontSize: size * 0.82, lineHeight: 1, opacity: dim ? 0.25 : 1, filter: dim ? 'grayscale(1)' : 'none' }}>{p.emoji}</span>
    )
  if (p.groups) {
    return (
      <div className="pic-groups">
        {p.groups.map((n, gi) => (
          <div className="pic-group" key={gi}>
            {Array.from({ length: n }, (_, i) => item(gi + '-' + i))}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="pic-grid" style={{ maxWidth: p.n > 12 ? 300 : 260 }}>
      {Array.from({ length: p.n }, (_, i) => (
        <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: i * 0.03 }} style={{ display: 'grid', placeItems: 'center' }}>
          {item(i, p.away && i >= p.n - p.away)}
        </motion.span>
      ))}
    </div>
  )
}

/* ---------------- Fraction bar (static) ---------------- */
export function FractionBar({ parts, shaded, height = 30, color = 'var(--lilac)', width = '100%' }) {
  return (
    <div className="fbar" style={{ height, width }}>
      {Array.from({ length: parts }, (_, i) => (
        <span key={i} style={{ background: i < shaded ? color : 'transparent' }} />
      ))}
    </div>
  )
}

/* ---------------- Fraction bar (interactive shading) ---------------- */
export function ShadeBar({ parts, target, onDone, done }) {
  const t = useT()
  const [on, setOn] = useState([])
  const toggle = (i) => {
    if (done) return
    setOn((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))
  }
  return (
    <div className="shade-wrap">
      <div className="shade-label">
        <span className="shade-frac"><MathText>{`{${target}}/{${parts}}`}</MathText></span>
        <span className="faint small">{t('Tap the parts to colour them', 'Tekan bahagian untuk mewarnakan')}</span>
      </div>
      <div className="shade-bar">
        {Array.from({ length: parts }, (_, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.94 }}
            className={'shade-cell ' + (on.includes(i) ? 'on' : '')}
            onClick={() => toggle(i)}
          >
            <AnimatePresence>
              {on.includes(i) && <motion.span className="shade-fill" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} exit={{ scaleY: 0 }} transition={spring} />}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      {!done && (
        <Btn kind="ink" size="sm" block disabled={!on.length} onClick={() => onDone(on.length === target, on.length)} style={{ marginTop: 12 }}>
          {t('Done colouring', 'Siap mewarna')}
        </Btn>
      )}
    </div>
  )
}

/* ---------------- Grouping marbles into equal groups ---------------- */
export function Groups({ total, groups, take, emoji = '🔵' }) {
  const t = useT()
  const per = total / groups
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), 500)
    const b = setTimeout(() => setPhase(2), 1500)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])
  return (
    <div className="groups-vis">
      <div className="groups-row">
        {Array.from({ length: groups }, (_, g) => {
          const taken = phase >= 2 && g < take
          return (
            <motion.div
              key={g}
              className={'group-box ' + (taken ? 'taken' : '')}
              animate={{ y: phase >= 1 ? 0 : 6, opacity: phase >= 1 ? 1 : 0.5 }}
              transition={{ ...spring, delay: g * 0.08 }}
            >
              <div className="group-items">
                {Array.from({ length: per }, (_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.05 * (g * per + i) }}>{emoji}</motion.span>
                ))}
              </div>
              <div className="group-count">{per}</div>
            </motion.div>
          )
        })}
      </div>
      <div className="groups-caption">
        <span><b>{total}</b> ÷ {groups} = <b>{per}</b> {t('each', 'setiap satu')}</span>
        {phase >= 2 && take > 0 && (
          <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
            {' '}→ {take} × {per} = <b className="hl">{take * per}</b>
          </motion.span>
        )}
      </div>
    </div>
  )
}

export function DotArray({ rows, cols }) {
  return (
    <div className="dot-array">
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="dot-row">
          {Array.from({ length: cols }, (_, c) => (
            <motion.span key={c} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: (r * cols + c) * 0.06 }} />
          ))}
          <span className="dot-row-label">{cols}</span>
        </div>
      ))}
      <div className="dot-total">{rows} × {cols} = <b>{rows * cols}</b></div>
    </div>
  )
}

/* ---------------- Kantin debt analogy ---------------- */
export function Debt({ a = 6, b = 2 }) {
  const t = useT()
  const n = a / b
  return (
    <div className="debt">
      <div className="debt-head">
        <span className="debt-emoji">🧾</span>
        <div>
          <div className="debt-title"><MathText>{`−${a} ÷ (−${b})`}</MathText></div>
          <div className="debt-sub">{t(`How many RM${b} debts make a RM${a} debt?`, `Berapa hutang RM${b} untuk jadi hutang RM${a}?`)}</div>
        </div>
      </div>
      <div className="debt-row">
        {Array.from({ length: n }, (_, i) => (
          <motion.div key={i} className="debt-chip" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...spring, delay: 0.2 + i * 0.15 }}>
            −RM{b}
          </motion.div>
        ))}
      </div>
      <div className="debt-foot">
        {t(`${n} debts → a count, so it’s positive:`, `${n} hutang → ia satu bilangan, jadi positif:`)} <b className="math">−{a} ÷ (−{b}) = {n}</b>
      </div>
    </div>
  )
}

export function Signs() {
  const t = useT()
  const cells = [
    ['+', '+', '+'], ['−', '−', '+'], ['+', '−', '−'], ['−', '+', '−'],
  ]
  return (
    <div className="signs">
      <div className="signs-title">{t('Sign rules for × and ÷', 'Peraturan tanda untuk × dan ÷')}</div>
      <div className="signs-grid">
        {cells.map(([a, b, r], i) => (
          <motion.div key={i} className={'sign-cell ' + (r === '+' ? 'pos' : 'neg')} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * i }}>
            <span>({a})</span><span className="op">÷</span><span>({b})</span><span className="eq">=</span><b>({r})</b>
          </motion.div>
        ))}
      </div>
      <div className="signs-foot">{t('Same signs → positive · Different signs → negative', 'Tanda sama → positif · Tanda berbeza → negatif')}</div>
    </div>
  )
}

/* ---------------- Balance method ---------------- */
const BALANCES = {
  subject: [
    { l: 'y', r: '5 − 2x', op: null },
    { l: 'y + 2x', r: '5', op: '+ 2x' },
    { l: '2x', r: '5 − y', op: '− y' },
    { l: 'x', r: '{5 − y}/{2}', op: '÷ 2' },
  ],
  simple: [
    { l: 'a + 7', r: '12', op: null },
    { l: 'a', r: '12 − 7', op: '− 7' },
    { l: 'a', r: '5', op: null },
  ],
  root: [
    { l: 'x − 2', r: '0', op: null },
    { l: 'x', r: '0 + 2', op: '+ 2' },
    { l: 'x', r: '2', op: null },
  ],
}
export function Balance({ eq = 'subject' }) {
  const t = useT()
  const steps = BALANCES[eq]
  const [i, setI] = useState(0)
  const s = steps[i]
  const tilt = i === 0 ? 0 : 0
  return (
    <div className="balance">
      <div className="balance-stage">
        <motion.div className="balance-beam" animate={{ rotate: tilt }}>
          <div className="pan left"><AnimatePresence mode="wait"><motion.div key={s.l} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }}><MathText>{s.l}</MathText></motion.div></AnimatePresence></div>
          <div className="pan right"><AnimatePresence mode="wait"><motion.div key={s.r} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }}><MathText>{s.r}</MathText></motion.div></AnimatePresence></div>
        </motion.div>
        <div className="balance-pivot" />
      </div>
      <div className="balance-ops">
        {steps.map((st, k) => (
          <span key={k} className={'bop ' + (k <= i ? 'on' : '')}>{k === 0 ? t('start', 'mula') : st.op ? t(`${st.op} both sides`, `${st.op} kedua-dua belah`) : t('simplify', 'permudah')}</span>
        ))}
      </div>
      <Btn kind={i < steps.length - 1 ? 'ink' : 'ghost'} size="sm" block onClick={() => setI((v) => (v < steps.length - 1 ? v + 1 : 0))}>
        {i < steps.length - 1 ? t('Next move →', 'Langkah seterusnya →') : t('Replay', 'Main semula')}
      </Btn>
    </div>
  )
}

/* ---------------- Tap-to-count (Tunas) ---------------- */
export function CountTap({ picture, onDone, done }) {
  const t = useT()
  const lang = useLang()
  const total = picture.groups ? picture.groups.reduce((a, b) => a + b, 0) : picture.n
  const [tapped, setTapped] = useState([])
  const tap = (i) => {
    if (done || tapped.includes(i)) return
    const next = [...tapped, i]
    setTapped(next)
    speak(String(next.length), lang, { rate: 1 })
    if (next.length === total) setTimeout(() => onDone?.(), 700)
  }
  const items = Array.from({ length: total }, (_, i) => i)
  return (
    <div className="count-tap">
      <div className="count-grid">
        {items.map((i) => {
          const k = tapped.indexOf(i)
          return (
            <motion.button key={i} whileTap={{ scale: 0.88 }} className={'count-item ' + (k >= 0 ? 'on' : '')} onClick={() => tap(i)}>
              {picture.kind === 'rambutan' ? <Rambutan size={42} /> : <span style={{ fontSize: 34 }}>{picture.emoji}</span>}
              <AnimatePresence>
                {k >= 0 && (
                  <motion.span className="count-num" initial={{ scale: 0, y: 6 }} animate={{ scale: 1, y: 0 }} transition={spring}>{k + 1}</motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>
      <div className="count-total">
        <span className="num">{tapped.length}</span>
        <span className="faint"> / {done ? total : '?'}</span>
      </div>
      {!done && tapped.length === 0 && <div className="faint small center" style={{ marginTop: 6 }}>{t('Tap each one to count', 'Tekan setiap satu untuk mengira')}</div>}
    </div>
  )
}

export function TakeAway({ picture }) {
  return (
    <div className="pic-grid" style={{ maxWidth: 260 }}>
      {Array.from({ length: picture.n }, (_, i) => {
        const away = i >= picture.n - picture.away
        return (
          <motion.span key={i} style={{ position: 'relative', fontSize: 32, display: 'grid', placeItems: 'center' }} animate={away ? { opacity: 0.3, x: 10 } : {}} transition={{ delay: 0.3 + (i - (picture.n - picture.away)) * 0.25 }}>
            {picture.emoji}
            {away && <motion.span className="strike" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3 + (i - (picture.n - picture.away)) * 0.25 }} />}
          </motion.span>
        )
      })}
      <div className="takeaway-sum">{picture.n} − {picture.away} = <b>{picture.n - picture.away}</b></div>
    </div>
  )
}

export function CountOn({ a, b, emoji }) {
  return (
    <div className="count-on">
      <div className="count-on-row">
        {Array.from({ length: a + b }, (_, i) => (
          <motion.div key={i} className={'co-item ' + (i < a ? 'a' : 'b')} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.18 }}>
            <span style={{ fontSize: 24 }}>{emoji}</span>
            <span className="co-n">{i + 1}</span>
          </motion.div>
        ))}
      </div>
      <div className="takeaway-sum">{a} + {b} = <b>{a + b}</b></div>
    </div>
  )
}

export function Syllables({ word }) {
  const lang = useLang()
  useEffect(() => { speak(word.text, 'ms', { rate: 0.8 }) }, []) // eslint-disable-line
  return (
    <div className="syl">
      <div className="syl-pic">{word.emoji}</div>
      <div className="syl-parts">
        {word.parts.map((p, i) => (
          <motion.button key={i} className={'syl-part ' + (i === 0 ? 'first' : '')} whileTap={{ scale: 0.92 }} onClick={() => speak(p, 'ms', { rate: 0.7 })} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.25 }}>
            {p}
            <SpeakerHigh size={14} weight="fill" />
          </motion.button>
        ))}
      </div>
      <button className="syl-whole" onClick={() => speak(word.text, 'ms', { rate: 0.8 })}>
        <SpeakerHigh size={16} weight="fill" /> {word.text}
      </button>
    </div>
  )
}

export function ShapesInfo() {
  const t = useT()
  const shapes = [
    { k: 'circle', n: 0, label: t('circle', 'bulatan') },
    { k: 'triangle', n: 3, label: t('triangle', 'segi tiga') },
    { k: 'square', n: 4, label: t('square', 'segi empat sama') },
  ]
  return (
    <div className="shapes-info">
      {shapes.map((s, i) => (
        <motion.div key={s.k} className="shape-card" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.15 }}>
          <Shape kind={s.k} size={48} color={['#6D5CE8', '#F2603F', '#14966A'][i]} />
          <b>{s.label}</b>
          <span className="faint tiny">{s.n} {t('corners', 'bucu')}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------------- Number pattern (− × −) ---------------- */
export function Pattern() {
  const rows = [['3 × −2', '−6'], ['2 × −2', '−4'], ['1 × −2', '−2'], ['0 × −2', '0'], ['−1 × −2', '?']]
  return (
    <div className="pattern">
      {rows.map(([l, r], i) => (
        <motion.div key={i} className={'pattern-row ' + (r === '?' ? 'q' : '')} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.18 }}>
          <span className="math">{l}</span>
          <span className="pattern-eq">=</span>
          <span className="math pattern-r">{r}</span>
          {i > 0 && <span className="pattern-step">+2</span>}
        </motion.div>
      ))}
    </div>
  )
}

/* ---------------- Lesson illustrations ---------------- */
export function LessonVisual({ kind }) {
  const t = useT()
  if (kind === 'machine') {
    return (
      <div className="lv-machine">
        <div className="lv-io">x</div>
        <motion.div className="lv-box" animate={{ rotate: [0, -2, 2, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>
          <span>× (−2)</span><span>+ 5</span>
        </motion.div>
        <div className="lv-io out">y</div>
        <div className="lv-rev">
          <div className="lv-io out">y</div>
          <div className="lv-box rev"><span>− 5</span><span>÷ (−2)</span></div>
          <div className="lv-io">x</div>
        </div>
      </div>
    )
  }
  if (kind === 'socks') {
    return (
      <div className="lv-socks">
        <div className="lv-col"><span className="lv-cap">{t('Dressing', 'Berpakaian')}</span><span>🧦 {t('socks', 'stokin')}</span><ArrowDown size={14} /><span>👟 {t('shoes', 'kasut')}</span></div>
        <div className="lv-col rev"><span className="lv-cap">{t('Undoing', 'Menyongsang')}</span><span>👟 {t('shoes', 'kasut')}</span><ArrowDown size={14} /><span>🧦 {t('socks', 'stokin')}</span></div>
      </div>
    )
  }
  if (kind === 'glue') {
    return (
      <div className="lv-glue">
        <MathText size={28}>y = 5 </MathText>
        <motion.span className="lv-glued" animate={{ boxShadow: ['0 0 0 0 rgba(242,96,63,0.4)', '0 0 0 10px rgba(242,96,63,0)'] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <MathText size={28}>−2x</MathText>
        </motion.span>
      </div>
    )
  }
  if (kind === 'kuih') {
    return (
      <div className="lv-kuih">
        {Array.from({ length: 12 }, (_, i) => (
          <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: i * 0.04 }}>🍰</motion.span>
        ))}
        <div className="lv-friends">🧒🏽 👧🏻 🧒🏾</div>
      </div>
    )
  }
  if (kind === 'divmul') {
    return (
      <div className="lv-divmul">
        <div className="lv-frac"><MathText size={44}>{'{2}/{3}'}</MathText></div>
        <div className="lv-arrows">
          <span className="lv-tag top">× {t('top', 'atas')}</span>
          <span className="lv-tag bot">÷ {t('bottom', 'bawah')}</span>
        </div>
      </div>
    )
  }
  return null
}

export function CheckDraw({ size = 22, color = '#fff' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <motion.path d="M5 12.5 L10 17 L19 7.5" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, ease: 'easeOut' }} />
    </svg>
  )
}

export { Check }

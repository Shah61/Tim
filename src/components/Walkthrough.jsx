import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Play, Pause, ArrowCounterClockwise, CaretRight, ChalkboardTeacher } from '@phosphor-icons/react'
import { Rich } from './ui.jsx'
import { ChemEq, Formula } from './Formula.jsx'
import { cx } from '../lib/util.js'

/* "Show answer" walkthrough, offered once every hint has been used.
   It plays the solution like a teacher at a board:
     calculation questions (q.work): the formula drops in, then each working line is
       "written" by a pen sweeping across it and underlined, earlier lines shrink upward;
     other questions: each hint is replayed as a numbered step;
   and finally the answer letter flips in, followed by the explanation (q.why).
   Plays by itself; the student can pause, step forward or replay. */

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export function buildSteps(q) {
  const steps = []
  const math = Array.isArray(q.math) ? q.math : []
  if (q.work?.length) {
    if (math.length) steps.push({ kind: 'formula', rows: math })
    q.work.forEach((w) => steps.push({ kind: 'work', ...w }))
  } else {
    if (math.length) steps.push({ kind: 'formula', rows: math })
    ;(q.hints || []).forEach((h) => steps.push({ kind: 'think', text: h }))
  }
  steps.push({ kind: 'answer' })
  return steps
}

const DUR = { formula: 1700, work: 1900, think: 2600 }

export function Walkthrough({ q, tc, t, onAnswer }) {
  const steps = useRef(buildSteps(q)).current
  const last = steps.length - 1
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [run, setRun] = useState(0) // bumps on replay so every step animates again
  const told = useRef(false)
  const curRef = useRef(null)
  const rightIdx = q.options.findIndex((o) => o.correct)

  useEffect(() => {
    if (at === last && !told.current) { told.current = true; onAnswer?.() }
    curRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    if (!playing || at >= last) return
    const id = setTimeout(() => setAt((a) => Math.min(last, a + 1)), DUR[steps[at].kind] || 1800)
    return () => clearTimeout(id)
  }, [at, playing]) // eslint-disable-line

  const replay = () => { setRun((r) => r + 1); setAt(0); setPlaying(true) }
  const done = at >= last
  let n = 0

  return (
    <motion.div className="wt" initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}>
      <div className="wt-head">
        <span className="wt-icon"><ChalkboardTeacher size={17} weight="fill" /></span>
        <b>{t('Let’s solve it together', 'Jom selesaikan bersama')}</b>
        <div className="wt-dots" aria-hidden="true">
          {steps.map((_, i) => <i key={i} className={cx(i < at && 'past', i === at && 'cur')} />)}
        </div>
      </div>

      <div className="wt-board" key={run}>
        {steps.slice(0, at + 1).map((s, i) => {
          const cur = i === at
          const num = s.kind === 'work' || s.kind === 'think' ? ++n : null
          return (
            <motion.div
              key={i}
              ref={cur ? curRef : null}
              className={cx('wt-step', 'k-' + s.kind, cur ? 'cur' : 'past')}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              layout="position"
            >
              {s.kind === 'formula' && (
                <>
                  <span className="wt-lbl">{t('Start from what you know', 'Mula dengan apa yang diketahui')}</span>
                  {s.rows.map((r, k) => (
                    <motion.div key={k} className="wt-frow" initial={{ opacity: 0, scale: 0.6, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.15 + k * 0.35 }}>
                      {r.label && <span className="wt-flabel">{tc(r.label)}</span>}
                      {r.eq ? <ChemEq eq={r.eq} /> : <Formula expr={tc(r.expr)} />}
                    </motion.div>
                  ))}
                </>
              )}

              {s.kind === 'work' && (
                <>
                  <span className="wt-n">{num}</span>
                  <div className="wt-body">
                    {s.label && <span className="wt-lbl">{tc(s.label)}</span>}
                    <WriteIn>{s.eq ? <ChemEq eq={s.eq} small /> : <Formula expr={tc(s.expr)} />}</WriteIn>
                  </div>
                </>
              )}

              {s.kind === 'think' && (
                <>
                  <span className="wt-n">{num}</span>
                  <motion.div className="wt-body wt-txt" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.7, ease: 'easeOut' }}>
                    <Rich text={tc(s.text)} />
                  </motion.div>
                </>
              )}

              {s.kind === 'answer' && (
                <div className="wt-ans">
                  <div className="wt-ans-row">
                    <motion.span className="wt-letter" initial={{ rotateY: 90, scale: 0.5 }} animate={{ rotateY: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}>
                      {LETTERS[rightIdx]}
                    </motion.span>
                    <motion.div className="wt-ans-txt" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }}>
                      <span className="wt-lbl">{t('Answer', 'Jawapan')}</span>
                      <b><Rich text={tc(q.options[rightIdx].text)} /></b>
                    </motion.div>
                  </div>
                  <motion.div className="wt-why" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                    <Rich text={tc(q.why)} />
                  </motion.div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="wt-ctrl">
        {done ? (
          <button className="wt-btn" onClick={replay}><ArrowCounterClockwise size={14} weight="bold" /> {t('Replay', 'Main semula')}</button>
        ) : (
          <>
            <button className="wt-btn" onClick={() => setPlaying((p) => !p)}>
              {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />} {playing ? t('Pause', 'Jeda') : t('Play', 'Main')}
            </button>
            <button className="wt-btn solid" onClick={() => setAt((a) => Math.min(last, a + 1))}>
              {t('Next step', 'Langkah seterusnya')} <CaretRight size={13} weight="bold" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}

/** Writes its content left to right with a pen dot, then sweeps a highlight under it. */
function WriteIn({ children }) {
  return (
    <span className="wt-write">
      <motion.span className="wt-ink" initial={{ clipPath: 'inset(-30% 100% -30% 0)' }} animate={{ clipPath: 'inset(-30% 0% -30% 0)' }} transition={{ duration: 1, ease: [0.45, 0, 0.3, 1], delay: 0.15 }}>
        {children}
      </motion.span>
      <motion.i className="wt-pen" initial={{ left: '0%', opacity: 0 }} animate={{ left: '100%', opacity: [0, 1, 1, 0] }} transition={{ duration: 1, ease: [0.45, 0, 0.3, 1], delay: 0.15 }} />
      <motion.i className="wt-hl" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.45, ease: 'easeOut', delay: 1.1 }} />
    </span>
  )
}

/** The button that replaces "Show next hint" once every hint is out. */
export function ShowAnswerBtn({ onClick, t, className }) {
  return (
    <motion.button
      className={cx('wt-show', className)}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: [1, 1.04, 1] }}
      transition={{ scale: { repeat: 2, duration: 0.9, delay: 0.4 }, opacity: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
    >
      <ChalkboardTeacher size={16} weight="fill" /> {t('Show answer & explain', 'Tunjuk jawapan & terangkan')}
    </motion.button>
  )
}

import { useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SpeakerHigh, Check, X } from '@phosphor-icons/react'
import { MathText } from './MathText.jsx'
import { Picture, FractionBar, Shape } from './Visuals.jsx'
import { useStore } from '../lib/store.jsx'
import { useLang, tr } from '../lib/i18n.js'
import { contentLang } from '../data/packs.js'
import { Rich, plainText } from './ui.jsx'
import { ChemFigure } from './ChemFigure.jsx'
import { FormulaCard } from './Formula.jsx'
import { SUBJECTS } from '../data/curriculum.js'
import { speak } from '../lib/speech.js'
import { cx } from '../lib/util.js'

/** Returns a translator that respects the subject's teaching medium (DLP etc.) */
export function useContentT(subj) {
  const { state } = useStore()
  const ui = useLang()
  const medium = SUBJECTS[subj]?.medium || 'dlp'
  const cl = contentLang(medium, state.profile, ui)
  const tc = (v) => tr(v, undefined, cl)
  return { tc, cl, differs: cl !== ui }
}

export function QuestionStem({ q, big, autoSpeak }) {
  const { mode } = useStore()
  const { tc, cl } = useContentT(q.subj)
  const kid = mode !== 'secondary'
  const sayText = plainText(tc(q.say || q.prompt))
  useEffect(() => {
    if (autoSpeak) speak(sayText, cl)
  }, [q.id, autoSpeak]) // eslint-disable-line
  return (
    <div className={cx('q-stem', big && 'big')}>
      {q.figure && <ChemFigure fig={q.figure} tc={tc} />}
      <div className="q-prompt-row">
        <p className="q-prompt"><Rich text={tc(q.prompt)} /></p>
        {kid && (
          <motion.button whileTap={{ scale: 0.9 }} className="q-speak" onClick={() => speak(sayText, cl)} aria-label="Read aloud">
            <SpeakerHigh size={20} weight="fill" />
          </motion.button>
        )}
      </div>
      {Array.isArray(q.math) && <FormulaCard math={q.math} tc={tc} />}
      {q.math && !Array.isArray(q.math) && (
        <div className="q-math">
          <MathText>{q.math}</MathText>
        </div>
      )}
      {q.picture && (
        <div className="q-picture">
          <Picture p={q.picture} size={mode === 'tunas' ? 40 : 30} />
        </div>
      )}
      {q.word && (
        <div className="q-word">
          <span>{q.word.emoji}</span>
          <button onClick={() => speak(q.word.text, 'ms', { rate: 0.8 })} className="q-word-say"><SpeakerHigh size={16} weight="fill" /> {q.word.text}</button>
        </div>
      )}
    </div>
  )
}

const LETTERS = ['A', 'B', 'C', 'D', 'E']

/**
 * Options list. state: { selected, result: null | 'correct' | 'wrong', correctId }
 */
export function Options({ q, selected, onSelect, result, disabled, compact }) {
  const { mode } = useStore()
  const { tc } = useContentT(q.subj)
  const grid = mode === 'tunas' || q.visualOptions || q.shapeOptions
  return (
    <div className={cx('opts', grid && 'grid', mode === 'tunas' && 'kid', compact && 'compact')}>
      {q.options.map((o, i) => {
        const id = o.id ?? String(i)
        const isSel = selected === id
        const showRight = result && o.correct
        const showWrong = result === 'wrong' && isSel
        return (
          <motion.button
            key={id}
            className={cx('opt', isSel && 'sel', showRight && 'right', showWrong && 'wrong', result && !isSel && !o.correct && 'dim')}
            onClick={() => !disabled && onSelect?.(id, o)}
            whileTap={disabled ? undefined : { scale: 0.975 }}
            animate={showWrong ? { x: [0, -8, 7, -4, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.45 }}
            layout
          >
            {!grid && <span className="opt-letter">{showRight ? <Check size={14} weight="bold" /> : showWrong ? <X size={14} weight="bold" /> : LETTERS[i]}</span>}
            <span className="opt-body">
              {o.bar ? (
                <FractionBar parts={o.bar.parts} shaded={o.bar.shaded} height={34} />
              ) : o.shape ? (
                <Shape kind={o.shape} size={64} color={['#6D5CE8', '#F2603F', '#14966A', '#2F86E0'][i % 4]} />
              ) : q.subj === 'km' ? (
                // chemistry options are words + formulae: no italic math variables (e.g. "a weak acid")
                <Rich text={tc(o.text)} />
              ) : (
                <MathText>{tc(o.text)}</MathText>
              )}
            </span>
            {grid && (showRight || showWrong) && (
              <span className={cx('opt-badge', showRight ? 'r' : 'w')}>{showRight ? <Check size={14} weight="bold" /> : <X size={14} weight="bold" />}</span>
            )}
            <AnimatePresence>{showRight && <Burst />}</AnimatePresence>
          </motion.button>
        )
      })}
    </div>
  )
}

function Burst() {
  const parts = useMemo(() => Array.from({ length: 10 }, (_, i) => ({ a: (i / 10) * Math.PI * 2 + Math.random() * 0.4, d: 26 + Math.random() * 26, c: ['#D2F46C', '#14966A', '#FFB938', '#6D5CE8'][i % 4] })), [])
  return (
    <span className="burst">
      {parts.map((p, i) => (
        <motion.i key={i} style={{ background: p.c }} initial={{ x: 0, y: 0, scale: 1, opacity: 1 }} animate={{ x: Math.cos(p.a) * p.d, y: Math.sin(p.a) * p.d, scale: 0.2, opacity: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} />
      ))}
    </span>
  )
}

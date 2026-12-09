import { useState } from 'react'
import { motion } from 'motion/react'
import { SpeakerHigh, BookOpenText } from '@phosphor-icons/react'
import { MathText } from './MathText.jsx'
import { Figure } from './Figure.jsx'
import { useLang } from '../lib/i18n.js'
import { cx } from '../lib/util.js'
import '../styles/kbat.css'

/** The story alone, small, for recaps. `look` lights up the line Tim points back to. */
export function KbatLines({ q, tc, look }) {
  return (
    <ol className="kb-story kb-mini">
      {q.story.map((s, i) => (
        <li key={i} className={cx(look === i && 'look')}>
          <span className="kb-n" aria-hidden="true">{i + 1}</span>
          <span className="kb-t"><MathText prose>{tc(s)}</MathText></span>
        </li>
      ))}
    </ol>
  )
}

/**
 * A KBAT (higher-order) question: the story first, one sentence per line,
 * then the picture, then the question on its own line. Tapping a line
 * underlines it, the way students mark the key facts on paper.
 * BM / EN switches the whole question (story, picture, answers), like the
 * two-language SPM papers.
 */
export function KbatStory({ q, tc, lang, onLang, onSpeak }) {
  const ui = useLang()
  const [marked, setMarked] = useState(() => new Set())
  const toggle = (i) =>
    setMarked((m) => {
      const n = new Set(m)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })
  const ms = ui === 'ms'
  return (
    <div className="q-stem kb">
      <div className="kb-head">
        <span className="kb-badge"><BookOpenText size={14} weight="fill" />KBAT</span>
        <span className="kb-tip">{ms ? 'Baca setiap baris. Ketik untuk garis.' : 'Read every line. Tap to underline.'}</span>
        {onLang && (
          <span className="kb-lang" role="group" aria-label={ms ? 'Bahasa soalan' : 'Question language'}>
            {['ms', 'en'].map((l) => (
              <button key={l} type="button" lang={l} className={cx(lang === l && 'on')} aria-pressed={lang === l} onClick={() => onLang(l)}>
                {l === 'ms' ? 'BM' : 'EN'}
              </button>
            ))}
          </span>
        )}
        {onSpeak && (
          <motion.button whileTap={{ scale: 0.9 }} className="q-speak kb-speak" onClick={onSpeak} aria-label={ms ? 'Baca kuat' : 'Read aloud'}>
            <SpeakerHigh size={18} weight="fill" />
          </motion.button>
        )}
      </div>
      <ol className="kb-story">
        {q.story.map((s, i) => (
          <li key={i}>
            <button type="button" className={cx('kb-line', marked.has(i) && 'on')} onClick={() => toggle(i)} aria-pressed={marked.has(i)}>
              <span className="kb-n" aria-hidden="true">{i + 1}</span>
              <span className="kb-t"><MathText prose>{tc(s)}</MathText></span>
            </button>
          </li>
        ))}
      </ol>
      {q.fig && <Figure q={q} />}
      <p className="q-prompt kb-q"><MathText prose>{tc(q.prompt)}</MathText></p>
    </div>
  )
}

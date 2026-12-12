import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Lightning, Fire, Timer, ArrowRight, Trophy, Check } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn } from '../../components/ui.jsx'
import { useContentT } from '../../components/Question.jsx'
import { MathText } from '../../components/MathText.jsx'
import { fx } from '../../components/fx.jsx'
import { saveSpeedResult, speedBest, shuffle } from '../../lib/practiceLocal.js'
import { cx } from '../../lib/util.js'
import { findChapter } from './Flashcards.jsx'

const ROUND = 15

/** Rapid-fire one-tap quiz. Each chapter carries its own: chapter.speed = { title, blurb, sets, items }.
 *  The first set is "Mixed" (mix: true), which spreads a round evenly across the other sets. */
export function SpeedQuiz({ topicId = 'f4-b6', set }) {
  const nav = useNav()
  const t = useT()
  const { tc } = useContentT('km')
  const { pack } = useStore()
  const speed = findChapter(pack, topicId)?.speed || { sets: [], items: [] }
  if (!set) set = speed.sets[0]?.id
  const meta = speed.sets.find((s) => s.id === set)

  const [seed, setSeed] = useState(0)
  const items = useMemo(() => buildRound(speed.items, set, !!meta?.mix), [set, seed]) // eslint-disable-line
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [results, setResults] = useState([])
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [secs, setSecs] = useState(0)
  const [final, setFinal] = useState(null)
  const started = useRef(Date.now())
  const log = useRef([])
  const bodyRef = useRef(null)
  const item = items[i]
  const done = !!final

  useEffect(() => {
    if (done) return
    const id = setInterval(() => setSecs(Math.floor((Date.now() - started.current) / 1000)), 250)
    return () => clearInterval(id)
  }, [done, seed])

  const answer = (key, el) => {
    if (pick) return
    const ok = key === item.answer
    setPick(key)
    log.current = [...log.current, { item, key, ok }]
    setResults(log.current)
    if (ok) {
      const s = streak + 1
      setStreak(s)
      setBestStreak((b) => Math.max(b, s))
      fx.confetti({ from: el, count: s >= 5 ? 40 : 16, power: 8 })
      setTimeout(() => advance(), 650)
    } else {
      setStreak(0)
    }
  }

  const advance = () => {
    setPick(null)
    if (i + 1 >= items.length) finish()
    else setI(i + 1)
  }

  const finish = () => {
    const r = log.current
    const score = r.filter((x) => x.ok).length
    const total = Math.floor((Date.now() - started.current) / 1000)
    const isBest = saveSpeedResult(set, score, r.length, total)
    setFinal({ score, total, isBest })
    if (score >= Math.ceil(r.length * 0.8)) setTimeout(() => fx.celebrate(), 250)
  }

  const again = () => {
    started.current = Date.now()
    log.current = []
    setSeed((s) => s + 1)
    setI(0)
    setPick(null)
    setResults([])
    setStreak(0)
    setBestStreak(0)
    setSecs(0)
    setFinal(null)
  }

  const best = done ? speedBest(set) : null
  const wrong = results.filter((r) => !r.ok)

  return (
    <Screen tone="dark" bg="var(--paper)">
      <div className="practice sq">
        <div className="pr-top">
          <IconBtn className="white" onClick={() => nav.pop()} label="Close"><X size={20} weight="bold" /></IconBtn>
          <div className="pr-progress">
            {items.map((_, k) => {
              const r = results[k]
              return (
                <span key={k} className={cx(r && (r.ok ? 'ok' : 'no'))}>
                  <motion.i initial={false} animate={{ scaleX: k < results.length ? 1 : 0 }} transition={{ duration: 0.3 }} />
                </span>
              )
            })}
          </div>
        </div>

        <div className="sq-stats">
          <span className="sq-stat"><Lightning size={14} weight="fill" /> {meta ? t(meta.label.en, meta.label.ms) : ''}</span>
          <span className={cx('sq-stat', streak >= 3 && 'hot')}><Fire size={14} weight="fill" /> {streak}</span>
          <span className="sq-stat num"><Timer size={14} weight="bold" /> {fmt(done ? final.total : secs)}</span>
        </div>

        <div className="pr-body" ref={bodyRef}>
          <AnimatePresence mode="wait">
            {!done && item ? (
              <motion.div key={item.id + ':' + seed} initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                <div className="sq-card">
                  <span className="sq-n num">{t(`Q${i + 1} of ${items.length}`, `S${i + 1} / ${items.length}`)}</span>
                  <p className="sq-prompt">{topicId === 'F3-1' ? <MathText prose>{tc(item.prompt)}</MathText> : tc(item.prompt)}</p>
                  <p className="sq-ask">{tc(item.ask)}</p>
                </div>
                {/* same answer buttons as objective questions (.opts / .opt) */}
                <div className="opts sq-opts">
                  {item.choices.map((c, k) => {
                    const state = !pick ? null : c.key === item.answer ? 'right' : c.key === pick ? 'wrong' : 'dim'
                    return (
                      <motion.button key={c.key} type="button" whileTap={pick ? undefined : { scale: 0.98 }} className={cx('opt', state)} onClick={(e) => answer(c.key, e.currentTarget)}>
                        <span className="opt-letter">{state === 'right' ? <Check size={14} weight="bold" /> : state === 'wrong' ? <X size={14} weight="bold" /> : 'ABCD'[k]}</span>
                        <span className="opt-body">{tc(c.label)}</span>
                      </motion.button>
                    )
                  })}
                </div>
                {pick && pick !== item.answer && (
                  <motion.div className="sq-why" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    {tc(item.why)}
                  </motion.div>
                )}
              </motion.div>
            ) : done ? (
              <motion.div key="end" className="fc-end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="fc-end-score num">{final.score}<span>/{results.length}</span></div>
                <h2 className="h2">{verdict(final.score / results.length, t)}</h2>
                <div className="sq-endstats">
                  <span><Timer size={15} weight="bold" /> {fmt(final.total)}</span>
                  <span><Fire size={15} weight="fill" /> {t(`Best streak ${bestStreak}`, `Rentetan terbaik ${bestStreak}`)}</span>
                  {best && <span><Trophy size={15} weight="fill" /> {final.isBest ? t('New best!', 'Rekod baharu!') : t(`Best ${best.score}/${best.of}`, `Terbaik ${best.score}/${best.of}`)}</span>}
                </div>
                {wrong.length > 0 && (
                  <div className="fc-missed">
                    <div className="tiny faint" style={{ fontWeight: 700, marginBottom: 2 }}>{t('Fix these', 'Betulkan ini')}</div>
                    {wrong.map(({ item: w }) => (
                      <div key={w.id} className="fc-missed-row">
                        <b>{topicId === 'F3-1' ? <MathText prose>{tc(w.prompt)}</MathText> : tc(w.prompt)} — {tc(w.choices.find((c) => c.key === w.answer).label)}</b>
                        <span>{tc(w.why)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="pr-dock">
          {!done ? (
            pick && pick !== item.answer ? (
              <Btn kind="ink" block onClick={advance} iconRight={<ArrowRight size={18} weight="bold" />}>{i + 1 >= items.length ? t('See score', 'Lihat markah') : t('Next', 'Seterusnya')}</Btn>
            ) : (
              <div className="sq-tip tiny faint">{t('Tap fast — right answers move on by themselves.', 'Tekan pantas — jawapan betul terus ke soalan seterusnya.')}</div>
            )
          ) : (
            <div className="fc-rate col">
              <Btn kind="jade" block onClick={again} icon={<Lightning size={18} weight="fill" />}>{t('Play again', 'Main lagi')}</Btn>
              <Btn kind="ink" block onClick={() => nav.pop()}>{t('Done', 'Selesai')}</Btn>
            </div>
          )}
        </div>
      </div>
    </Screen>
  )
}

function buildRound(pool, set, mix) {
  let items
  if (mix) {
    // even spread across the four sets so "Mixed" never ends up all solubility
    const by = {}
    for (const x of shuffle(pool)) (by[x.set] ||= []).push(x)
    const sets = Object.values(by)
    items = []
    for (let k = 0; items.length < ROUND && sets.some((s) => s.length); k++) {
      const s = sets[k % sets.length]
      if (s.length) items.push(s.shift())
    }
    items = shuffle(items)
  } else {
    items = shuffle(pool.filter((x) => x.set === set)).slice(0, ROUND)
  }
  return items.map((x) => (x.fixed ? x : { ...x, choices: shuffle(x.choices) }))
}

function fmt(s) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function verdict(r, t) {
  if (r === 1) return t('Perfect round! ⚡', 'Pusingan sempurna! ⚡')
  if (r >= 0.8) return t('Sharp! Almost there', 'Tajam! Hampir sempurna')
  if (r >= 0.5) return t('Good start — go again', 'Permulaan baik — cuba lagi')
  return t('Review the cards, then retry', 'Ulang kaji kad, kemudian cuba lagi')
}

import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'motion/react'
import { CheckCircle, Clock, ArrowRight, ChartLineUp, Cards } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Btn, CountUp, Rise } from '../../components/ui.jsx'
import { fx, DrawCheck, BOUNCY } from '../../components/fx.jsx'

export function Summary({ results = [], before = {}, minutes = 1, mode: pmode, fixed = 0 }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, actions } = useStore()
  const did = useRef(false)
  const total = results.length
  const correct = results.filter((r) => r.correct).length
  const pct = Math.round((correct / Math.max(1, total)) * 100)
  // Offer the flash cards of the chapter just practised (if that chapter has a deck).
  const skill = pack.questions[results[0]?.qid]?.skill
  const cardTopic = skill && pack.subjects.flatMap((s) => s.topics).find((x) => x.skill === skill && x.flashcards)

  useEffect(() => {
    if (did.current) return
    did.current = true
    actions.finishSession({ correct, total, fixed, minutes, session: pmode === 'session' })
    setTimeout(() => fx.rain(110), 220)
  }, []) // eslint-disable-line

  const deltas = useMemo(() => {
    return Object.keys(progress.skills)
      // a chapter never practised before starts from the same 50% Practice assumes
      .filter((id) => (progress.skills[id] ?? 0) > (before[id] ?? 50) && pack.skills[id])
      .map((id) => ({ id, from: before[id] ?? 50, to: progress.skills[id] }))
      .sort((a, b) => b.to - b.from - (a.to - a.from))
      .slice(0, 3)
  }, []) // eslint-disable-line

  return (
    <Screen tone="light" bg="var(--deep)">
      <div className="scroll summary">
        <div className="sum-hero">
          <div className="sum-rays" />
          <DrawCheck size={68} />
          <Rise delay={0.2}>
            <div className="sum-eyebrow">{t('Quiz complete', 'Kuiz selesai')}</div>
          </Rise>
          <Rise delay={0.28}>
            <h1 className="sum-title">
              {correct === total
                ? t('Perfect score! 🎉', 'Markah penuh! 🎉')
                : pct >= 70
                  ? t('Great job!', 'Syabas!')
                  : t('Good practice!', 'Latihan yang baik!')}
            </h1>
          </Rise>
          <div className="sum-stats" style={{ gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: 280 }}>
            <Stat icon={<CheckCircle size={16} weight="fill" />} v={<><CountUp to={correct} delay={0.3} />/{total}</>} l={t('correct', 'betul')} />
            <Stat icon={<Clock size={16} weight="fill" />} v={<><CountUp to={minutes} delay={0.4} /><small>m</small></>} l={t('time', 'masa')} />
          </div>
        </div>

        <div className="sum-body">
          {deltas.length > 0 && (
            <Rise delay={0.35} className="sum-card">
              <div className="sum-card-head"><ChartLineUp size={16} weight="bold" /> {t('Mastery up', 'Peningkatan')}</div>
              {deltas.map((d, i) => (
                <div key={d.id} className="sum-delta">
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="sum-delta-name">{tr(pack.skills[d.id].name, undefined, lang)}</span>
                    <motion.span className="sum-delta-num num" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay: 0.6 + i * 0.1 }}>+{d.to - d.from}%</motion.span>
                  </div>
                  <div className="sum-track">
                    <i className="from" style={{ width: d.from + '%' }} />
                    <motion.i className="to" initial={{ width: d.from + '%' }} animate={{ width: d.to + '%' }} transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }} />
                  </div>
                </div>
              ))}
            </Rise>
          )}

          <div className="sum-cta">
            <Btn kind="lime" block onClick={() => nav.pop()} iconRight={<ArrowRight size={18} weight="bold" />}>{t('Done', 'Selesai')}</Btn>
            {cardTopic && (
              <Btn kind="glass" block icon={<Cards size={18} weight="fill" />} onClick={() => nav.replace('Flashcards', { topicId: cardTopic.id }, 'fade')}>{t('Quick Flashcard Quiz', 'Kuiz Kad Imbas')}</Btn>
            )}
          </div>
        </div>
      </div>
    </Screen>
  )
}

function Stat({ icon, v, l }) {
  return (
    <div className="sum-stat">
      <span className="sum-stat-ico">{icon}</span>
      <b className="num">{v}</b>
      <span>{l}</span>
    </div>
  )
}

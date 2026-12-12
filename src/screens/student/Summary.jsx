import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'motion/react'
import { CheckCircle, ShieldCheck, Clock, ArrowRight, Brain, Lightning, ChartLineUp, Cards } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Btn, CountUp, Rise } from '../../components/ui.jsx'
import { TutorGreeting, BOUNCY } from '../../components/fx.jsx'
import { speak } from '../../lib/speech.js'
import { FORM3_TOPICS } from '../../data/maths/form3/index.js'

const STICKERS = ['🐅', '🦜', '🐘', '🌴', '🥭', '🪁', '🛶', '🦋', '🐢', '🌺', '🐒', '🍍']

export function Summary({ results = [], before = {}, minutes = 1, mode: pmode, fixed = 0, drillLevel }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, actions, mode, state } = useStore()
  const did = useRef(false)
  const total = results.length
  const correct = results.filter((r) => r.correct).length
  const wrong = total - correct
  const nextLevel = drillLevel && FORM3_TOPICS.find(topic => topic.id === 'F3-1')
    ?.drillLevels.find(level => level.number === drillLevel + 1)
  const kid = mode !== 'secondary'
  const sticker = useMemo(() => (kid ? STICKERS.find((s) => !progress.stickers.includes(s)) : null), []) // eslint-disable-line

  // If the student just practised a chapter that carries its own flash cards (e.g. a KSSM Chemistry chapter), offer them directly.
  const cardTopic = useMemo(() => {
    const skills = new Set(results.map((r) => pack.questions[r.qid]?.skill).filter(Boolean))
    for (const s of pack.subjects) {
      const hit = s.topics.find((x) => x.flashcards && skills.has(x.skill))
      if (hit) return hit
    }
    return FORM3_TOPICS.find(x => x.flashcards && skills.has(x.skill))
  }, []) // eslint-disable-line

  useEffect(() => {
    if (did.current) return
    did.current = true
    actions.finishSession({ correct, total, fixed, minutes, sticker, session: pmode === 'session' })
    if (kid && state.settings.readAloud) setTimeout(() => speak(t('Great work today! You earned a new sticker!', 'Hebat hari ini! Kamu dapat pelekat baharu!'), lang), 700)
  }, []) // eslint-disable-line

  const deltas = useMemo(() => {
    const startingScore = id => before[id] ?? (FORM3_TOPICS.some(x => x.flashcards && x.skill === id) ? 0 : 50)
    return Object.keys(progress.skills)
      .filter((id) => (progress.skills[id] ?? 0) > startingScore(id) && pack.skills[id])
      .map((id) => ({ id, from: startingScore(id), to: progress.skills[id] }))
      .sort((a, b) => b.to - b.from - (a.to - a.from))
      .slice(0, 4)
  }, []) // eslint-disable-line

  const fixedMis = results.filter((r) => r.fixed && r.mis).map((r) => r.mis)
  const uniqueFixed = [...new Set(fixedMis)]
  const recheck = lang === 'ms' ? 'Khamis' : 'Thursday'

  const hinted = results.filter((r) => r.hints > 0).length
  const insight = wrong > 0
    ? wrong === 1
      ? t('One wrong answer. It shows me which idea to fix, so it’s in your *Buku Silap* now.', 'Satu jawapan salah. Ia menunjukkan idea yang perlu dibaiki, jadi ia kini dalam *Buku Silap* kamu.')
      : t(`${wrong} wrong answers. Each one shows me which idea to fix, so they’re in your *Buku Silap* now.`, `${wrong} jawapan salah. Setiap satu menunjukkan idea yang perlu dibaiki, jadi semuanya kini dalam *Buku Silap* kamu.`)
    : hinted > 0
      ? t(`All correct, with hints on ${hinted}. Next time, try ${hinted === 1 ? 'that one' : 'those'} on your own first.`, `Semua betul, dengan petunjuk pada ${hinted} soalan. Lain kali, cuba sendiri dahulu.`)
      : t('All correct, with no hints. That’s what real understanding looks like.', 'Semua betul, tanpa petunjuk. Itulah rupa kefahaman sebenar.')

  const done = () => {
    nav.pop()
  }

  return (
    <Screen tone="light" bg="var(--deep)">
      <div className="scroll summary">
        <div className="sum-hero">
          <motion.div initial={{ scale: 0.3, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 13, delay: 0.1 }}>
            <TutorGreeting size={kid ? 70 : 52} light mood="joy" lang={lang} />
          </motion.div>
          {sticker && (
            <motion.div className="sum-sticker" initial={{ scale: 0, rotate: -40, y: 30 }} animate={{ scale: 1, rotate: 10, y: 0 }} transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 12 }}>
              {sticker}
              <span>{t('New!', 'Baharu!')}</span>
            </motion.div>
          )}
          <Rise delay={0.25}><div className="sum-eyebrow">{pmode === 'session' ? t('Session complete', 'Sesi selesai') : t('Practice complete', 'Latihan selesai')}</div></Rise>
          <Rise delay={0.32}>
            <h1 className="sum-title">
              {uniqueFixed.length
                ? t(`You fixed ${uniqueFixed.length} misunderstanding${uniqueFixed.length > 1 ? 's' : ''} today.`, `Kamu baiki ${uniqueFixed.length} salah faham hari ini.`)
                : correct === total
                  ? t('Clean sweep. Nicely done.', 'Semua betul. Syabas.')
                  : t('Every mistake today made you sharper.', 'Setiap kesilapan hari ini menjadikan kamu lebih tajam.')}
            </h1>
          </Rise>
          <div className="sum-stats">
            <Stat icon={<CheckCircle size={16} weight="fill" />} v={<><CountUp to={correct} delay={0.4} />/{total}</>} l={t('first try', 'cubaan pertama')} />
            <Stat icon={<ShieldCheck size={16} weight="fill" />} v={<CountUp to={uniqueFixed.length} delay={0.5} />} l={t('fixed', 'dibaiki')} />
            <Stat icon={<Clock size={16} weight="fill" />} v={<><CountUp to={minutes} delay={0.6} /><small>m</small></>} l={t('focused', 'fokus')} />
          </div>
        </div>

        <div className="sum-body">
          {deltas.length > 0 && (
            <Rise delay={0.45} className="sum-card">
              <div className="sum-card-head"><ChartLineUp size={16} weight="bold" /> {t('What got better', 'Apa yang bertambah baik')}</div>
              {deltas.map((d, i) => (
                <div key={d.id} className="sum-delta">
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="sum-delta-name">{tr(pack.skills[d.id].name, undefined, lang)}</span>
                    <motion.span className="sum-delta-num num" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay: 1 + i * 0.15 }}>+{d.to - d.from}%</motion.span>
                  </div>
                  <div className="sum-track">
                    <i className="from" style={{ width: d.from + '%' }} />
                    <motion.i className="to" initial={{ width: d.from + '%' }} animate={{ width: d.to + '%' }} transition={{ delay: 0.7 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </div>
              ))}
            </Rise>
          )}

          <Rise delay={0.55} className="sum-card">
            <div className="sum-card-head"><Brain size={16} weight="bold" /> {t('Tim noticed', 'Tim perasan')}</div>
            <div className="sum-insight">{insight.split('*').map((x, i) => (i % 2 ? <em key={i}>{x}</em> : x))}</div>
          </Rise>

          <Rise delay={0.62} className="sum2-next">
            <span className="e">📅</span>
            <div>
              <b>{t(`Tim will check again on ${recheck}`, `Tim akan semak semula pada ${recheck}`)}</b>
              <span>{t('So it sticks for good. Tomorrow’s practice is made from today.', 'Supaya ia kekal. Latihan esok dibina daripada hari ini.')}</span>
            </div>
          </Rise>

          <div className="sum-cta">
            {nextLevel && <Btn kind="lime" block iconRight={<ArrowRight size={18} weight="bold" />} onClick={() => nav.replace('Practice', {
              mode: 'topic', qids: nextLevel.qids, title: nextLevel.label, drillLevel: nextLevel.number,
            }, 'fade')}>
              {t(`Level ${nextLevel.number} · ${nextLevel.label.en}`, `Tahap ${nextLevel.number} · ${nextLevel.label.ms}`)}
            </Btn>}
            <Btn kind={nextLevel ? 'glass' : 'lime'} block onClick={done} iconRight={<ArrowRight size={18} weight="bold" />} className={kid ? 'chunky' : ''}>
              {pmode === 'topic' ? t('Back to chapter', 'Kembali ke bab') : t('Back to home', 'Kembali ke utama')}
            </Btn>
            {cardTopic && (
              <Btn kind="glass" block icon={<Cards size={18} weight="fill" />} onClick={() => nav.replace('Flashcards', { topicId: cardTopic.id }, 'fade')}>
                {t('Quick Flashcard Quiz', 'Kuiz Kad Imbas')}
              </Btn>
            )}
            <Btn kind="glass" block onClick={() => { nav.pop(); setTimeout(() => nav.setTab('progress'), 120) }}>{t('See my progress', 'Lihat kemajuan saya')}</Btn>
            {pmode === 'session' && (
              <button className="sum-extra" onClick={() => nav.replace('Practice', { mode: 'challenge' }, 'fade')}>
                <Lightning size={14} weight="fill" /> {t('Got energy left? Bonus challenge', 'Masih bertenaga? Cabaran bonus')}
              </button>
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

import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Lightbulb, ArrowRight, CaretDown, Check, Sparkle, XCircle, ChalkboardTeacher } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn, Collapse, Rich, plainText } from '../../components/ui.jsx'
import { QuestionStem, Options, useContentT } from '../../components/Question.jsx'
import { TutorAvatar } from '../../components/Kancil.jsx'
import { fx, DrawCheck } from '../../components/fx.jsx'
import { TAGS } from '../../components/bits.jsx'
import { Working } from '../../components/Formula.jsx'
import { Walkthrough, ShowAnswerBtn } from '../../components/Walkthrough.jsx'
import { cx } from '../../lib/util.js'

function planFor(pack, progress, params) {
  const all = pack.questions
  if (params.mode === 'single') return [params.qid]
  if (params.mode === 'topic' && params.qids) return params.qids
  if (params.mode === 'mistakes') return progress.mistakes.map((m) => m.qid).filter((id) => all[id]).slice(0, 5)
  if (params.mode === 'refresh') {
    const fading = pack.fading.map((f) => f.skill)
    const qs = Object.values(all).filter((q) => fading.includes(q.skill) || q.tag === 'refresh').map((q) => q.id)
    return qs.slice(0, 3).length ? qs.slice(0, 3) : pack.session.items.slice(0, 2)
  }
  if (params.mode === 'challenge') return [...pack.session.items].reverse().slice(0, 4)
  return pack.session.items
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
const HINT_LABELS = [['Nudge', 'Dorongan'], ['Strategy', 'Strategi'], ['First step', 'Langkah pertama']]

export function Practice(params) {
  const nav = useNav()
  const t = useT()
  const { pack, progress, actions, mode } = useStore()
  const plan = useMemo(() => planFor(pack, progress, params), []) // eslint-disable-line
  const before = useRef({ skills: { ...progress.skills }, started: Date.now() })
  const [idx, setIdx] = useState(0)
  const [sel, setSel] = useState(null)
  const [phase, setPhase] = useState('answer') // answer | correct | wrong | revealed (asked to be shown the answer)
  const [revealShown, setRevealShown] = useState(false) // the walkthrough has reached the answer
  const [results, setResults] = useState([])
  const [hints, setHints] = useState(0)
  const [showWhy, setShowWhy] = useState(false)
  const bodyRef = useRef(null)
  const q = pack.questions[plan[idx]]
  const { tc } = useContentT(q.subj)
  const tunas = mode === 'tunas'
  const tag = TAGS[q.tag] || TAGS.advance
  const totalHints = q.hints?.length || 0

  const optObj = q.options.find((o, i) => (o.id ?? String(i)) === sel)
  const rightIdx = q.options.findIndex((o) => o.correct)
  const rightOpt = q.options[rightIdx]

  const check = () => {
    if (!sel) return
    const correct = !!optObj?.correct
    actions.recordAnswer({ qid: q.id, correct, conf: 'think', mis: optObj?.mis, skill: q.skill })
    if (correct) {
      actions.bumpSkills([{ id: q.skill, to: Math.min(100, (progress.skills[q.skill] ?? 50) + 3) }])
      setPhase('correct')
      fx.confetti({ from: bodyRef.current?.querySelector('.opt.sel'), count: hints ? 30 : 60, power: 11 })
    } else {
      setPhase('wrong')
      // make sure the explanation is on screen
      setTimeout(() => bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' }), 250)
    }
  }

  const next = () => {
    const r = [...results, { qid: q.id, correct: phase === 'correct', conf: 'think', mis: optObj?.mis, hints, revealed: phase === 'revealed' }]
    setResults(r)
    if (idx + 1 >= plan.length) {
      const elapsed = Math.max(1, Math.round((Date.now() - before.current.started) / 60000))
      nav.replace('Summary', { results: r, before: before.current.skills, minutes: elapsed, mode: params.mode, fixed: 0 }, 'fade')
      return
    }
    setIdx(idx + 1)
    setSel(null)
    setPhase('answer')
    setHints(0)
    setRevealShown(false)
    setShowWhy(false)
    bodyRef.current?.scrollTo({ top: 0 })
  }

  // Placeholder hand-off to the AI tutor (to be connected to a real model later).
  const askAI = () => {
    const mine = optObj ? plainText(tc(optObj.text)) : ''
    const answer = rightOpt ? plainText(tc(rightOpt.text)) : ''
    nav.push('TutorChat', {
      prompt: t(
        `I answered "${mine}" but the answer is "${answer}". Explain why: ${plainText(tc(q.prompt))}`,
        `Saya jawab "${mine}" tetapi jawapannya "${answer}". Terangkan sebabnya: ${plainText(tc(q.prompt))}`,
      ),
    }, 'up')
  }

  const revealHint = () => {
    setHints((h) => Math.min(totalHints, h + 1))
    setTimeout(() => bodyRef.current?.querySelector('.hintbox')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80)
  }

  // After the last hint: play the worked answer. It counts as not answered correctly, so it lands in the mistake book.
  const showAnswer = () => {
    if (phase !== 'answer') return
    actions.recordAnswer({ qid: q.id, correct: false, conf: 'think', skill: q.skill })
    setPhase('revealed')
    setTimeout(() => bodyRef.current?.querySelector('.wt')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }
  const hintsOut = totalHints > 0 && hints >= totalHints

  const leave = () => {
    if (idx === 0 && phase === 'answer') return nav.pop()
    nav.openSheet((close) => (
      <div className="leave-sheet">
        <TutorAvatar mode={mode} size={56} />
        <h3 className="h3">{t('Leave this session?', 'Tinggalkan sesi ini?')}</h3>
        <p className="faint small">{t(`You’ve done ${idx} of ${plan.length}. Your progress is saved — you can finish later.`, `Kamu telah buat ${idx} daripada ${plan.length}. Kemajuan disimpan — boleh sambung kemudian.`)}</p>
        <Btn kind="ink" block onClick={close}>{t('Keep going', 'Teruskan')}</Btn>
        <Btn kind="ghost" block onClick={() => { close(); nav.pop() }}>{t('Leave', 'Keluar')}</Btn>
      </div>
    ))
  }

  const isLast = idx + 1 >= plan.length

  return (
    <Screen tone="dark" bg={tunas ? '#FFF8E8' : 'var(--paper)'}>
      <div className="practice">
        <div className="pr-top">
          <IconBtn className="white" onClick={leave} label="Close"><X size={20} weight="bold" /></IconBtn>
          <div className="pr-progress">
            {plan.map((_, i) => {
              const r = results[i]
              return (
                <span key={i} className={cx(r && (r.correct ? 'ok' : 'no'), i === idx && 'cur')}>
                  <motion.i initial={false} animate={{ scaleX: i < idx ? 1 : i === idx ? 0.5 : 0 }} transition={{ duration: 0.5 }} />
                </span>
              )
            })}
          </div>
          {totalHints > 0 ? (
            <motion.button
              whileTap={{ scale: 0.92 }}
              className={cx('hint-btn', hints && 'on', hintsOut && phase === 'answer' && 'ans')}
              onClick={hintsOut ? showAnswer : revealHint}
              disabled={phase !== 'answer'}
              aria-label={hintsOut ? 'Show answer' : 'Hint'}
            >
              {hintsOut
                ? <><ChalkboardTeacher size={19} weight="fill" /> {t('Answer', 'Jawapan')}</>
                : <><Lightbulb size={19} weight="fill" color="var(--kunyit)" /> {hints ? `${hints}/${totalHints}` : t('Hint', 'Bantu')}</>}
            </motion.button>
          ) : <div style={{ width: 42 }} />}
        </div>

        <div className="pr-body" ref={bodyRef}>
          <AnimatePresence mode="wait">
            <motion.div key={q.id} initial={{ opacity: 0, x: 60, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -60, rotate: -1.5 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }}>
              <div className="pr-meta" style={{ justifyContent: 'space-between' }}>
                <span className="pr-topic2"><i style={{ background: tag.color }} />{t(q.topic.en, q.topic.ms)}</span>
                <span className="pr-count">{t(`Question ${idx + 1} of ${plan.length}`, `Soalan ${idx + 1} / ${plan.length}`)}</span>
              </div>
              <QuestionStem q={q} autoSpeak={tunas} />
              <Options q={q} selected={sel} onSelect={(id) => phase === 'answer' && setSel(id)} result={phase === 'answer' ? null : phase === 'revealed' ? (revealShown ? 'revealed' : null) : phase} disabled={phase !== 'answer'} />

              {hints > 0 && phase === 'answer' && (
                <motion.div className="hintbox" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="hintbox-head">
                    <span className="hintbox-bulb"><Lightbulb size={16} weight="fill" /></span>
                    <b>{t('Hints', 'Petunjuk')}</b>
                    <span className="hintbox-n num">{hints}/{totalHints}</span>
                  </div>
                  {q.hints.slice(0, hints).map((h, i) => (
                    <motion.div key={i} className="hintbox-step" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}>
                      <span className="hintbox-lbl">{t(...(HINT_LABELS[i] || ['Hint', 'Petunjuk']))}</span>
                      <div className="hintbox-txt"><Rich text={tc(h)} /></div>
                    </motion.div>
                  ))}
                  {hints < totalHints ? (
                    <button className="hintbox-more" onClick={revealHint}>{t('Show next hint', 'Petunjuk seterusnya')} <ArrowRight size={13} weight="bold" /></button>
                  ) : (
                    <ShowAnswerBtn onClick={showAnswer} t={t} />
                  )}
                </motion.div>
              )}

              {phase === 'revealed' && <Walkthrough q={q} tc={tc} t={t} onAnswer={() => setRevealShown(true)} />}

              {phase === 'wrong' && (
                <motion.div className="explain no" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <div className="explain-head">
                    <XCircle size={20} weight="fill" />
                    <b>{t('Not quite', 'Belum tepat')}</b>
                    <span className="explain-ans">{t('Answer', 'Jawapan')}: <b>{LETTERS[rightIdx]}</b></span>
                  </div>
                  <div className="explain-body"><Rich text={tc(q.why)} /></div>
                  {q.work && <Working steps={q.work} tc={tc} />}
                  <button className="ask-ai" onClick={askAI}><Sparkle size={14} weight="fill" /> {t('Still confused? Ask Kancil', 'Masih keliru? Tanya Kancil')}</button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* -------- bottom dock -------- */}
        <div className="pr-dock">
          <AnimatePresence mode="wait">
            {phase === 'answer' && (
              <motion.div key="ans" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.25 }}>
                <Btn kind={sel ? 'jade' : 'ink'} block size={tunas ? 'big' : undefined} disabled={!sel} onClick={check} icon={<Check size={18} weight="bold" />}>
                  {sel ? t('Check', 'Semak') : t('Pick an answer', 'Pilih jawapan')}
                </Btn>
              </motion.div>
            )}

            {phase === 'correct' && (
              <motion.div key="ok" className="fb fb-ok" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
                <div className="fb-ok2">
                  <DrawCheck size={52} />
                  <div className="grow">
                    <b>{CHEERS[idx % CHEERS.length](t)}</b>
                    <span>{hints ? t('Got there with a hint — nice.', 'Berjaya dengan petunjuk — bagus.') : t('No hints needed.', 'Tanpa petunjuk.')}</span>
                  </div>
                  {!tunas && <button className="fb-why" onClick={() => setShowWhy((w) => !w)}>{t('Why?', 'Kenapa?')} <CaretDown size={12} weight="bold" style={{ transform: showWhy ? 'rotate(180deg)' : 'none' }} /></button>}
                </div>
                <Collapse open={showWhy || tunas}>
                  <div className="fb-why-body">
                    <Rich text={tc(q.why)} />
                    {q.work && <Working steps={q.work} tc={tc} />}
                  </div>
                </Collapse>
                <Btn kind="ink" block onClick={next} iconRight={<ArrowRight size={18} weight="bold" />} style={{ marginTop: 12 }}>
                  {isLast ? t('See what changed', 'Lihat perubahan') : t('Next question', 'Soalan seterusnya')}
                </Btn>
              </motion.div>
            )}

            {(phase === 'wrong' || phase === 'revealed') && (
              <motion.div key="no" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.25 }}>
                <Btn kind="ink" block onClick={next} iconRight={<ArrowRight size={18} weight="bold" />}>
                  {isLast ? t('See what changed', 'Lihat perubahan') : t('Next question', 'Soalan seterusnya')}
                </Btn>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Screen>
  )
}

const CHEERS = [(t) => t('Correct! 🎉', 'Betul! 🎉'), (t) => t('Nailed it!', 'Tepat sekali!'), (t) => t('Yes! Well done', 'Ya! Syabas'), (t) => t('Spot on! ✨', 'Tepat! ✨')]


import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Lightbulb, ArrowRight, MagnifyingGlass, Eye, CaretDown, Check } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn, Collapse, Rich } from '../../components/ui.jsx'
import { QuestionStem, Options } from '../../components/Question.jsx'
import { TutorAvatar } from '../../components/Brand.jsx'
import { DrawCheck } from '../../components/fx.jsx'
import { MathText } from '../../components/MathText.jsx'
import { TAGS } from '../../components/bits.jsx'
import { cx } from '../../lib/util.js'
import { yearIdOf, yearLoaded, loadYear, isBankQid } from '../../data/maths/index.js'

/* Text is either the same in both languages or { en, ms }. Maths text with
   fractions, roots or matrices is typeset; everything else stays rich text. */
const pick = (t, v) => (v == null ? '' : typeof v === 'string' ? v : t(v.en, v.ms))
const MATHY = /\{[^{}]*\}\/\{|√\(|\[[^\]]*[,;][^\]]*\]/
function Prose({ text }) {
  return MATHY.test(text) ? <MathText prose>{text}</MathText> : <Rich text={text} />
}

function planFor(pack, progress, params) {
  const all = pack.questions
  if (params.mode === 'single') return [params.qid]
  if (params.mode === 'topic' && params.qids) return params.qids
  if (params.mode === 'mistakes') return progress.mistakes.map((m) => m.qid).filter((id) => all[id] || isBankQid(id)).slice(0, 5)
  if (params.mode === 'refresh') {
    const fading = pack.fading.map((f) => f.skill)
    const qs = Object.values(all).filter((q) => fading.includes(q.skill) || q.tag === 'refresh').map((q) => q.id)
    return qs.slice(0, 3).length ? qs.slice(0, 3) : pack.session.items.slice(0, 2)
  }
  if (params.mode === 'challenge') return [...pack.session.items].reverse().slice(0, 4)
  return pack.session.items
}

/* Bank questions load a year at a time: wait for the years this session needs,
   then drop anything that still can't be found rather than crash mid-session. */
export function Practice(params) {
  const nav = useNav()
  const t = useT()
  const { pack: livePack, progress } = useStore()
  const pack = useRef(livePack).current
  const [ids] = useState(() => planFor(pack, progress, params))
  const years = [...new Set(ids.map(yearIdOf).filter((y) => y && !yearLoaded(y)))]
  const [ready, setReady] = useState(!years.length)
  useEffect(() => {
    if (ready) return
    let live = true
    Promise.all(years.map(loadYear)).then(() => live && setReady(true))
    return () => { live = false }
  }, []) // eslint-disable-line
  if (!ready) return <Screen><div className="pr-wait"><span className="spinner" /></div></Screen>
  const plan = ids.filter((id) => pack.questions[id])
  if (!plan.length) {
    return (
      <Screen>
        <div className="pr-wait">
          <p>{t('These questions aren’t available right now.', 'Soalan ini tidak tersedia buat masa ini.')}</p>
          <Btn kind="ink" onClick={() => nav.pop()}>{t('Go back', 'Kembali')}</Btn>
        </div>
      </Screen>
    )
  }
  return <PracticeRun {...params} plan={plan} pack={pack} />
}

function PracticeRun({ plan, pack, ...params }) {
  const nav = useNav()
  const t = useT()
  const { progress, actions, mode, state } = useStore()
  const before = useRef({ skills: { ...progress.skills }, started: Date.now() })
  const [idx, setIdx] = useState(0)
  const [sel, setSel] = useState(null)
  const [phase, setPhase] = useState('answer') // answer | correct | wrong
  const [results, setResults] = useState([])
  const [hints, setHints] = useState(0)
  const [showWhy, setShowWhy] = useState(false)
  const bodyRef = useRef(null)
  const q = pack.questions[plan[idx]]
  const tunas = mode === 'tunas'
  const tag = TAGS[q.tag] || TAGS.advance

  const optObj = q.options.find((o, i) => (o.id ?? String(i)) === sel)
  // on small phones the feedback card can cover the answer: keep the chosen answer in view
  // (the card mounts after the dock's exit animation, so follow the body's size, not a timer)
  useEffect(() => {
    if (phase === 'answer') return
    const body = bodyRef.current
    if (!body) return
    const show = () => {
      const sel = body.querySelector('.opt.sel')
      if (!sel) return
      const b = body.getBoundingClientRect()
      const r = sel.getBoundingClientRect()
      const k = b.height ? body.clientHeight / b.height : 1 // the desktop preview scales the phone
      if (r.bottom > b.bottom - 8) body.scrollBy({ top: (r.bottom - b.bottom + 14) * k, behavior: 'smooth' })
      else if (r.top < b.top) body.scrollBy({ top: (r.top - b.top - 14) * k, behavior: 'smooth' })
    }
    const ro = new ResizeObserver(show)
    ro.observe(body)
    return () => ro.disconnect()
  }, [phase])
  const runnerAt = Math.min(96, Math.max(4, ((idx + (phase === 'answer' ? 0.5 : 1)) / plan.length) * 100))
  // answers in a row (including this one) — a small, satisfying streak
  const streak = useMemo(() => {
    if (phase !== 'correct') return 0
    let n = 1
    for (let i = results.length - 1; i >= 0 && results[i].correct; i--) n++
    return n
  }, [phase, results])

  const submit = () => {
    if (!sel) return
    const correct = !!optObj?.correct
    actions.recordAnswer({ qid: q.id, correct, mis: optObj?.mis, skill: q.skill })
    if (correct) {
      actions.bumpSkills([{ id: q.skill, to: Math.min(100, (progress.skills[q.skill] ?? 50) + 3) }])
      setPhase('correct')
    } else {
      setPhase('wrong')
    }
  }

  const next = (extra = {}) => {
    const r = [...results, { qid: q.id, correct: phase === 'correct', mis: optObj?.mis, hints, ...extra }]
    setResults(r)
    if (idx + 1 >= plan.length) {
      const fixed = r.filter((x) => x.fixed).length
      const elapsed = Math.max(1, Math.round((Date.now() - before.current.started) / 60000))
      nav.replace('Summary', { results: r, before: before.current.skills, minutes: elapsed, mode: params.mode, fixed }, 'fade')
      return
    }
    setIdx(idx + 1)
    setSel(null)
    setPhase('answer')
    setHints(0)
    setShowWhy(false)
  }

  const openTutor = (showAnswer) => {
    nav.push('TutorFlow', {
      qid: q.id,
      optId: sel,
      showAnswer,
      onResolve: (res) => {
        next({ fixed: !!res?.mis, tutor: true, path: res?.path, shown: showAnswer })
      },
    })
  }

  const openHints = () => {
    const n = Math.max(1, hints || 1)
    setHints(n)
    nav.openSheet((close) => <HintSheet q={q} start={n} onMore={(k) => setHints(k)} close={close} />)
  }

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

  return (
    <Screen tone="dark" bg={tunas ? '#FFF8E8' : 'var(--paper)'}>
      <div className="practice">
        <div className="pr-top">
          <IconBtn className="white" onClick={leave} label="Close"><X size={20} weight="bold" /></IconBtn>
          <div className="pr-track">
            <div className="pr-progress">
              {plan.map((_, i) => {
                const r = results[i]
                return (
                  <span key={i} className={cx(r && (r.correct ? 'ok' : r.fixed ? 'fixed' : 'no'), i === idx && 'cur')}>
                    <motion.i initial={false} animate={{ scaleX: i < idx ? 1 : i === idx ? (phase === 'answer' ? 0.5 : 1) : 0 }} transition={{ duration: 0.5 }} />
                  </span>
                )
              })}
            </div>

            <motion.div className="pr-runner" initial={false} animate={{ left: `${runnerAt}%` }} transition={{ type: 'spring', stiffness: 140, damping: 17 }}>
              <span className="track-index" />
            </motion.div>
          </div>
          {!tunas ? (
            <motion.button whileTap={{ scale: 0.92 }} className={cx('hint-btn', hints && 'on')} onClick={openHints} aria-label="Hint">
              <motion.span style={{ display: 'inline-flex' }}>
                <Lightbulb size={19} weight="fill" color="var(--kunyit)" />
              </motion.span>
              {t('Hint', 'Bantu')}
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
              <Options q={q} selected={sel} onSelect={(id) => phase === 'answer' && setSel(id)} result={phase === 'answer' ? null : phase} disabled={phase !== 'answer'} />
              {hints > 0 && phase === 'answer' && (
                <motion.div className="hint-inline" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} onClick={openHints}>
                  <Lightbulb size={16} weight="fill" color="var(--kunyit)" />
                  <span><Prose text={pick(t, q.hints[hints - 1])} /></span>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* -------- bottom dock -------- */}
        <div className="pr-dock">
          <AnimatePresence mode="wait">
            {phase === 'answer' && (
              <motion.div key="ans" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3 }}>
                {tunas ? (
                  <Btn kind="jade" block disabled={!sel} onClick={submit}>{t('Check!', 'Semak!')}</Btn>
                ) : (
                  <>
                    <motion.div key={sel ? 'confirm' : 'pick'} className="conf-label2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{sel ? t('Confirm?', 'Sahkan?') : t('Tap an answer first', 'Pilih jawapan dahulu')}</motion.div>
                    {/* No puts the answer back, so the student can choose again */}
                    <div className="confirm-row">
                      <Btn kind="outline" block disabled={!sel} onClick={() => setSel(null)}>{t('No', 'Tidak')}</Btn>
                      <Btn kind="jade" block disabled={!sel} onClick={submit}>{t('Yes', 'Ya')}</Btn>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {phase === 'correct' && (
              <motion.div key="ok" className="fb fb-ok" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
                {streak >= 2 && (
                  <motion.div className="streak-pill" initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 14, delay: 0.25 }}>
                    <motion.span animate={{ scale: [1, 1.35, 1], rotate: [0, -12, 0] }} transition={{ duration: 0.6, delay: 0.5, repeat: 2, repeatDelay: 0.4 }}>🔥</motion.span>
                    {t(`${streak} in a row!`, `${streak} berturut-turut!`)}
                  </motion.div>
                )}
                <div className="fb-ok2">
                  <DrawCheck size={52} />
                  <div className="grow">
                    <b>{CHEERS[idx % CHEERS.length](t)}</b>
                    <span>{t('You worked it out.', 'Kamu berjaya menyelesaikannya.')}</span>
                  </div>
                  {!tunas && <button className="fb-why" onClick={() => setShowWhy((w) => !w)}>{t('Why?', 'Kenapa?')} <CaretDown size={12} weight="bold" style={{ transform: showWhy ? 'rotate(180deg)' : 'none' }} /></button>}
                </div>
                <Collapse open={showWhy || tunas}>
                  <div className="fb-why-body"><Prose text={pick(t, q.why)} /></div>
                </Collapse>
                <Btn kind="ink" block onClick={() => next()} iconRight={<ArrowRight size={18} weight="bold" />} style={{ marginTop: 12 }}>
                  {idx + 1 >= plan.length ? t('See what changed', 'Lihat perubahan') : t('Continue', 'Teruskan')}
                </Btn>
              </motion.div>
            )}

            {phase === 'wrong' && (
              <motion.div key="no" className="fb fb-no" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
                <div className="fb-head">
                  <span className="fb-kancil"><MoodSeq mode={mode} size={48} seq={['oops', 'think']} /></span>
                  <div className="grow">
                    <b>{tunas ? t('Oops! Let’s try together.', 'Alamak! Jom cuba sama-sama.') : t('Not quite. That’s OK!', 'Belum tepat. Tak apa!')}</b>
                    <span>{t('Your answer tells Tim something. Let’s find out what.', 'Jawapan kamu memberitahu Tim sesuatu. Jom kita cari.')}</span>
                  </div>
                </div>
                <Btn kind="ink" block onClick={() => openTutor(false)} icon={<MagnifyingGlass size={18} weight="bold" />} style={{ marginTop: 14 }}>
                  {tunas ? t('Help me, Tim!', 'Tolong saya, Tim!') : t('Figure it out with Tim', 'Selesaikan bersama Tim')}
                </Btn>
                {/* never a dead end: the slip is already in the mistake book, so moving on is always allowed */}
                <div className="fb-alt">
                  {!tunas && (
                    <button className="fb-skip" onClick={() => openTutor(true)}><Eye size={15} /> {t('Show me the answer', 'Tunjuk jawapan')}</button>
                  )}
                  <button className="fb-skip" onClick={() => next({ skipped: true })}>
                    {idx + 1 >= plan.length ? t('Finish for now', 'Tamat dahulu') : t('Next question', 'Soalan seterusnya')} <ArrowRight size={14} weight="bold" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Screen>
  )
}

/** Plays a short run of moods: Tim feels it with you first, then starts thinking. */
function MoodSeq({ mode, size, seq, gap = 1200 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (i >= seq.length - 1) return
    const id = setTimeout(() => setI(i + 1), gap)
    return () => clearTimeout(id)
  }, [i]) // eslint-disable-line
  return <TutorAvatar mode={mode} size={size} mood={seq[i]} />
}

const CHEERS = [(t) => t('Correct! 🎉', 'Betul! 🎉'), (t) => t('Nailed it!', 'Tepat sekali!'), (t) => t('Yes! Well done', 'Ya! Syabas'), (t) => t('Spot on! ✨', 'Tepat! ✨')]

function HintSheet({ q, start, onMore, close }) {
  const t = useT()
  const [n, setN] = useState(start)
  const total = q.hints?.length || 0
  const labels = [t('Nudge', 'Dorongan'), t('Strategy', 'Strategi'), t('First step', 'Langkah pertama')]
  return (
    <div className="hint-sheet">
      <div className="row gap-10">
        <span className="hint-bulb"><Lightbulb size={22} weight="fill" /></span>
        <div className="grow">
          <h3 className="h3">{t('Hint ladder', 'Tangga petunjuk')}</h3>
          <span className="tiny faint">{t('Each step gives a little more. Use only what you need.', 'Setiap langkah beri sedikit lagi. Guna yang perlu sahaja.')}</span>
        </div>
      </div>
      <div className="hint-steps">
        {q.hints?.map((h, i) => (
          <motion.div key={i} className={cx('hint-step', i < n ? 'open' : 'locked')} layout>
            <span className="hint-n">{i + 1}</span>
            <div className="grow">
              <div className="hint-lbl">{labels[i] || t('Hint', 'Petunjuk')}</div>
              {i < n ? <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hint-txt"><Prose text={pick(t, h)} /></motion.div> : <div className="hint-txt faint">•••</div>}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="row gap-8" style={{ marginTop: 14 }}>
        {n < total && <Btn kind="ghost" className="grow" onClick={() => { setN(n + 1); onMore(n + 1) }}>{t('Next hint', 'Petunjuk seterusnya')}</Btn>}
        <Btn kind="ink" className="grow" onClick={close}>{t('Back to question', 'Kembali ke soalan')}</Btn>
      </div>
      <p className="tiny faint" style={{ textAlign: 'center', marginTop: 12 }}>{t('Hints never cost marks. They help Tim see how independent you are getting.', 'Petunjuk tidak menolak markah. Ia membantu Tim melihat sejauh mana kamu berdikari.')}</p>
    </div>
  )
}

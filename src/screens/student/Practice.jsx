import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Lightbulb, ArrowRight, MagnifyingGlass, Eye, CaretDown, Check, Sparkle, Lock } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn, Collapse, Rich } from '../../components/ui.jsx'
import { QuestionStem, Options, useContentT } from '../../components/Question.jsx'
import { Kancil, TutorAvatar } from '../../components/Kancil.jsx'
import { fx, DrawCheck } from '../../components/fx.jsx'
import { MathText } from '../../components/MathText.jsx'
import { TAGS } from '../../components/bits.jsx'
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

export function Practice(params) {
  const nav = useNav()
  const t = useT()
  const { pack, progress, actions, mode, state } = useStore()
  const plan = useMemo(() => planFor(pack, progress, params), []) // eslint-disable-line
  const before = useRef({ skills: { ...progress.skills }, started: Date.now() })
  const [idx, setIdx] = useState(0)
  const [sel, setSel] = useState(null)
  const [phase, setPhase] = useState('answer') // answer | correct | wrong
  const [conf, setConf] = useState(null)
  const [results, setResults] = useState([])
  const [hints, setHints] = useState(0)
  const [showWhy, setShowWhy] = useState(false)
  const [check, setCheck] = useState(null) // null | 'open' | 'right' | 'wrong'
  const bodyRef = useRef(null)
  const q = pack.questions[plan[idx]]
  const tunas = mode === 'tunas'
  const tag = TAGS[q.tag] || TAGS.advance

  const optObj = q.options.find((o, i) => (o.id ?? String(i)) === sel)

  const submit = (c) => {
    if (!sel) return
    const correct = !!optObj?.correct
    setConf(c)
    actions.recordAnswer({ qid: q.id, correct, conf: c, mis: optObj?.mis, skill: q.skill })
    if (correct) {
      actions.bumpSkills([{ id: q.skill, to: Math.min(100, (progress.skills[q.skill] ?? 50) + 3) }])
      setPhase('correct')
      fx.confetti({ from: bodyRef.current?.querySelector('.opt.sel'), count: c === 'guess' ? 24 : 60, power: 11 })
      if (c === 'guess' && q.check) setCheck('open')
    } else {
      setPhase('wrong')
    }
  }

  const next = (extra = {}) => {
    const r = [...results, { qid: q.id, correct: phase === 'correct', conf, mis: optObj?.mis, hints, ...extra }]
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
    setConf(null)
    setHints(0)
    setShowWhy(false)
    setCheck(null)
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
          <div className="pr-progress">
            {plan.map((_, i) => {
              const r = results[i]
              return (
                <span key={i} className={cx(r && (r.correct ? 'ok' : r.fixed ? 'fixed' : 'no'), i === idx && 'cur')}>
                  <motion.i initial={false} animate={{ scaleX: i < idx ? 1 : i === idx ? 0.5 : 0 }} transition={{ duration: 0.5 }} />
                </span>
              )
            })}
          </div>
          {!tunas ? (
            <motion.button whileTap={{ scale: 0.92 }} className={cx('hint-btn', hints && 'on')} onClick={openHints} aria-label="Hint">
              <motion.span style={{ display: 'inline-flex' }} animate={phase === 'answer' && !hints ? { rotate: [0, -14, 12, 0] } : {}} transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 7, delay: 6 }}>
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
                  <span><Rich text={t(q.hints[hints - 1].en, q.hints[hints - 1].ms)} /></span>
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
                  <Btn kind="jade" block disabled={!sel} onClick={() => submit('sure')}>{t('Check!', 'Semak!')}</Btn>
                ) : (
                  <>
                    <motion.div key={sel ? 'sure' : 'pick'} className="conf-label2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{sel ? t('How sure are you? Tap one 👇', 'Sejauh mana kamu yakin? Tekan satu 👇') : t('Tap an answer first', 'Pilih jawapan dahulu')}</motion.div>
                    <div className="conf-row">
                      {[
                        { k: 'sure', e: '💪', l: t('Sure', 'Pasti') },
                        { k: 'think', e: '🤔', l: t('Think so', 'Rasanya') },
                        { k: 'guess', e: '🎲', l: t('Guessing', 'Teka') },
                      ].map((c) => (
                        <motion.button key={c.k} className={cx('conf-btn', c.k)} disabled={!sel} whileTap={{ scale: 0.92 }} animate={sel ? { y: [0, -6, 0] } : { y: 0 }} transition={{ duration: 0.4, delay: ['sure', 'think', 'guess'].indexOf(c.k) * 0.06 }} onClick={() => submit(c.k)}>
                          <span>{c.e}</span>{c.l}
                        </motion.button>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {phase === 'correct' && (
              <motion.div key="ok" className="fb fb-ok" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
                <div className="fb-ok2">
                  <DrawCheck size={52} />
                  <div className="grow">
                    <b>{conf === 'guess' ? t('Correct… lucky?', 'Betul… nasib?') : CHEERS[(idx + (conf === 'sure' ? 0 : 2)) % CHEERS.length](t)}</b>
                    <span>{conf === 'guess' ? t('Let’s check it wasn’t luck.', 'Jom pastikan bukan nasib.') : conf === 'sure' ? t('You knew it — and you were sure.', 'Kamu tahu — dan kamu yakin.') : t('Right! The confidence will come.', 'Betul! Keyakinan akan datang.')}</span>
                  </div>
                  {!tunas && <button className="fb-why" onClick={() => setShowWhy((w) => !w)}>{t('Why?', 'Kenapa?')} <CaretDown size={12} weight="bold" style={{ transform: showWhy ? 'rotate(180deg)' : 'none' }} /></button>}
                </div>
                <Collapse open={showWhy || tunas}>
                  <div className="fb-why-body"><Rich text={t(q.why.en, q.why.ms)} /></div>
                </Collapse>
                {check && q.check && <QuickCheck q={q} state={check} setState={setCheck} />}
                {(!check || check !== 'open') && (
                  <Btn kind="ink" block onClick={() => next({ locked: check === 'right' })} iconRight={<ArrowRight size={18} weight="bold" />} style={{ marginTop: 12 }}>
                    {idx + 1 >= plan.length ? t('See what changed', 'Lihat perubahan') : t('Continue', 'Teruskan')}
                  </Btn>
                )}
              </motion.div>
            )}

            {phase === 'wrong' && (
              <motion.div key="no" className="fb fb-no" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
                <div className="fb-head">
                  <span className="fb-kancil"><TutorAvatar mode={mode} size={44} mood="think" /></span>
                  <div className="grow">
                    <b>{tunas ? t('Oops! Let’s try together.', 'Alamak! Jom cuba sama-sama.') : t('Not quite. That’s OK!', 'Belum tepat. Tak apa!')}</b>
                    <span>{conf === 'sure' && !tunas ? t('You were sure — so something’s mixed up. Let’s find it together.', 'Kamu yakin — jadi ada yang terkeliru. Jom cari bersama.') : t('Your answer tells Kancil something. Let’s find out what.', 'Jawapan kamu memberitahu Kancil sesuatu. Jom kita cari.')}</span>
                  </div>
                </div>
                <Btn kind="ink" block onClick={() => openTutor(false)} icon={<MagnifyingGlass size={18} weight="bold" />} style={{ marginTop: 14 }}>
                  {tunas ? t('Help me, Kancil!', 'Tolong saya, Kancil!') : t('Figure it out with Kancil', 'Selesaikan bersama Kancil')}
                </Btn>
                {!tunas && (
                  <button className="fb-skip" onClick={() => openTutor(true)}><Eye size={15} /> {t('Just show me the answer', 'Tunjuk jawapan sahaja')}</button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Screen>
  )
}

const CHEERS = [(t) => t('Correct! 🎉', 'Betul! 🎉'), (t) => t('Nailed it!', 'Tepat sekali!'), (t) => t('Yes! Well done', 'Ya! Syabas'), (t) => t('Spot on! ✨', 'Tepat! ✨')]

function QuickCheck({ q, state, setState }) {
  const t = useT()
  const { tc } = useContentT(q.subj)
  const [sel, setSel] = useState(null)
  return (
    <div className="qcheck">
      <div className="qcheck-head"><Sparkle size={14} weight="fill" /> {t('20-second check — was it luck?', 'Semakan 20 saat — nasib atau faham?')}</div>
      <div className="qcheck-q">{tc(q.check.prompt)} {q.check.math && <MathText>{q.check.math}</MathText>}</div>
      <div className="qcheck-opts">
        {q.check.options.map((o, i) => (
          <button
            key={i}
            className={cx('qcheck-opt', sel === i && (o.correct ? 'right' : 'wrong'))}
            onClick={() => {
              if (sel != null) return
              setSel(i)
              setTimeout(() => setState(o.correct ? 'right' : 'wrong'), 500)
            }}
          >
            <MathText>{tc(o.text)}</MathText>
          </button>
        ))}
      </div>
      {state === 'right' && <div className="qcheck-res ok"><Lock size={14} weight="fill" /> {t('Locked in — not luck. 🔒', 'Dikunci — bukan nasib. 🔒')}</div>}
      {state === 'wrong' && <div className="qcheck-res no">{t('Glad we checked — I’ve added this to tomorrow’s session.', 'Nasib baik kita semak — saya tambah ini ke sesi esok.')}</div>}
    </div>
  )
}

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
              {i < n ? <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hint-txt"><Rich text={t(h.en, h.ms)} /></motion.div> : <div className="hint-txt faint">•••</div>}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="row gap-8" style={{ marginTop: 14 }}>
        {n < total && <Btn kind="ghost" className="grow" onClick={() => { setN(n + 1); onMore(n + 1) }}>{t('Next hint', 'Petunjuk seterusnya')}</Btn>}
        <Btn kind="ink" className="grow" onClick={close}>{t('Back to question', 'Kembali ke soalan')}</Btn>
      </div>
      <p className="tiny faint" style={{ textAlign: 'center', marginTop: 12 }}>{t('Hints never cost marks. They help Kancil see how independent you are getting.', 'Petunjuk tidak menolak markah. Ia membantu Kancil melihat sejauh mana kamu berdikari.')}</p>
    </div>
  )
}

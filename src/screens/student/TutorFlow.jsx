import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, Microphone, PaperPlaneRight, MagnifyingGlass, Warning, Lightbulb, TreeStructure, CalendarCheck, Notebook, Sparkle, ArrowUp, CheckCircle, XCircle, Plant, ShieldCheck } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Btn, IconBtn, Stream, Rich, CountUp } from '../../components/ui.jsx'
import { TutorAvatar, TutorMark } from '../../components/Brand.jsx'
import { useTalkAfter } from '../../components/fx.jsx'
import { MathText } from '../../components/MathText.jsx'
import { Figure } from '../../components/Figure.jsx'
import { Options, QuestionStem, useContentT } from '../../components/Question.jsx'
import { KbatLines } from '../../components/KbatStory.jsx'
import { Debt, Signs, Balance, Groups, DotArray, ShadeBar, CountTap, Syllables, ShapesInfo, TakeAway, CountOn, CheckDraw } from '../../components/Visuals.jsx'
import { buildFlow, solutionFlow } from '../../data/tutor.js'
import { tpFromMastery } from '../../data/curriculum.js'
import { speak } from '../../lib/speech.js'
import { cx } from '../../lib/util.js'

const INTERACTIVE = new Set(['probe', 'shade', 'count', 'choices', 'twin'])
let uid = 0

export function TutorFlow({ qid, optId, showAnswer, onResolve }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, actions, mode, state } = useStore()
  const q = pack.questions[qid]
  const opt = q.options.find((o, i) => (o.id ?? String(i)) === optId)
  const flow = useMemo(() => (showAnswer ? solutionFlow(pack, q) : buildFlow(pack, q, optId)), []) // eslint-disable-line
  const { tc } = useContentT(q.subj, q.id)

  const [log, setLog] = useState(() => [{ id: ++uid, kind: 'recap' }])
  const [typing, setTyping] = useState(false)
  const talk = useTalkAfter(typing)
  const [waiting, setWaiting] = useState(null)
  const [input, setInput] = useState('')
  const queue = useRef([])
  const busy = useRef(false)
  const lastTwin = useRef(null)
  const twinFails = useRef(0)
  const scrollRef = useRef(null)
  const skillsAtStart = useRef({ ...progress.skills })
  const speakOn = mode !== 'secondary' && state.settings.readAloud

  const append = useCallback((item) => setLog((l) => [...l, { id: ++uid, ...item }]), [])

  const pump = useCallback(() => {
    if (busy.current) return
    const b = queue.current.shift()
    if (!b) return
    busy.current = true
    if (b.type === 'goto') {
      busy.current = false
      queue.current = [...(flow[b.node] || [])]
      return pump()
    }
    if (b.type === 'twinRetry') {
      const base = lastTwin.current
      const clone = { ...base, retry: true, next: { correct: b.correct || base.next.correct, wrong: 'retryFail' } }
      setTimeout(() => {
        append({ kind: 'beat', beat: clone })
        setWaiting(clone)
      }, 350)
      return
    }
    if (b.type === 'ai') {
      setTyping(true)
      const delay = 520 + Math.min(900, (tr(b.text, undefined, lang).length || 40) * 6)
      setTimeout(() => {
        setTyping(false)
        if (speakOn || b.speak) speak(tr(b.text, undefined, lang), lang)
        append({ kind: 'beat', beat: b, onDone: () => { busy.current = false; setTimeout(pump, 180) } })
      }, delay)
      return
    }
    if (INTERACTIVE.has(b.type) || (b.type === 'steps' && b.pick)) {
      setTimeout(() => {
        if (b.type === 'twin') lastTwin.current = b
        append({ kind: 'beat', beat: b })
        setWaiting(b)
      }, 380)
      return
    }
    setTimeout(() => {
      append({ kind: 'beat', beat: b })
      busy.current = false
      setTimeout(pump, b.type === 'visual' || b.type === 'rootmap' ? 1100 : b.type === 'resolve' ? 0 : 650)
    }, 360)
  }, [flow, lang, append, speakOn])

  const load = useCallback((node) => {
    if (node === 'retryFail') {
      queue.current = [
        { type: 'ai', text: { en: 'That’s okay — this one is tricky. I’ve marked it for a re-check, and we’ll come back to it with a fresh example.', ms: 'Tak mengapa — soalan ini mencabar. Saya tandakan untuk semakan semula, dan kita akan kembali dengan contoh baharu.' } },
        ...(flow.resolve || flow.resolveRoot || []),
      ]
    } else {
      queue.current = [...(flow[node] || [])]
    }
    busy.current = false
    pump()
  }, [flow, pump])

  useEffect(() => {
    const tm = setTimeout(() => load('start'), 450)
    return () => clearTimeout(tm)
  }, []) // eslint-disable-line

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const tm = setTimeout(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }), 60)
    return () => clearTimeout(tm)
  }, [log.length, typing])

  /* -------- interaction handlers -------- */
  const answered = (beat, meText, next, fb) => {
    setWaiting(null)
    if (meText) append({ kind: 'me', text: meText })
    if (fb) {
      queue.current = [{ type: 'ai', text: fb }, { type: 'goto', node: next }]
      busy.current = false
      setTimeout(pump, 250)
    } else {
      setTimeout(() => load(next), 250)
    }
  }

  const onProbe = (beat, o) => {
    const text = typeof o.text === 'object' ? tr(o.text, undefined, lang) : o.text
    answered(beat, text, o.correct ? beat.next.correct : beat.next.wrong, o.fb)
  }
  const onChoice = (beat, item) => answered(beat, tr(item.label, undefined, lang), item.next)
  const onShade = (beat, ok, n) => answered(beat, t(`Coloured ${n} part${n > 1 ? 's' : ''}`, `Warnakan ${n} bahagian`), ok ? beat.next.correct : beat.next.wrong)
  const onCount = (beat) => answered(beat, null, beat.next)
  const onTwin = (beat, o) => {
    const correct = !!o.correct
    if (!correct) twinFails.current++
    setWaiting(null)
    setTimeout(() => load(correct ? beat.next.correct : beat.next.wrong), correct ? 900 : 700)
  }
  const onStepsPicked = () => {
    setWaiting(null)
    busy.current = false
    setTimeout(pump, 700)
  }

  /* -------- composer -------- */
  const send = () => {
    const v = input.trim()
    if (!v) return
    setInput('')
    append({ kind: 'me', text: v })
    const norm = (s) => String(s).replace(/[\s{}]/g, '').replace(/−/g, '-').toLowerCase()
    if (waiting?.type === 'probe') {
      const hit = waiting.options.find((o) => norm(typeof o.text === 'object' ? tr(o.text, undefined, lang) : o.text) === norm(v))
      if (hit) {
        setWaiting(null)
        return setTimeout(() => load(hit.correct ? waiting.next.correct : waiting.next.wrong), 300)
      }
    }
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      append({ kind: 'beat', beat: { type: 'ai', text: { en: 'Good thought — hold onto it! Let’s finish this step first: tap one of the options above so I can see your thinking. 🙂', ms: 'Idea yang bagus — simpan dulu! Jom habiskan langkah ini: tekan salah satu pilihan di atas supaya saya nampak cara kamu berfikir. 🙂' } }, instant: false, onDone: () => {} })
    }, 800)
  }

  const finish = (res) => {
    onResolve?.(res)
    nav.pop()
  }

  return (
    <Screen tone="dark" bg={mode === 'tunas' ? '#FFF8E8' : 'var(--paper)'}>
      <div className="tf">
        <div className="tf-top">
          <IconBtn className="white" onClick={() => nav.pop()} label="Close"><X size={20} weight="bold" /></IconBtn>
          <div className="tf-title">
            <TutorAvatar mode={mode} size={36} mood={typing ? 'think' : input ? 'listen' : 'happy'} talking={talk} />
            <div>
              <b>Tim</b>
              <span>{typing ? t('thinking…', 'sedang berfikir…') : t('Personal tutor · diagnosing', 'Tutor peribadi · mendiagnosis')}</span>
            </div>
          </div>
          <div style={{ width: 42 }} />
        </div>

        <div className="tf-scroll scroll" ref={scrollRef}>
          <div className="tf-log">
            {log.map((it, i) => {
              const prev = log[i - 1]
              const showAv = it.kind === 'beat' && (!prev || prev.kind !== 'beat')
              if (it.kind === 'recap') return <Recap key={it.id} q={q} opt={opt} tc={tc} showAnswer={showAnswer} />
              if (it.kind === 'me') return <MeBubble key={it.id} text={it.text} />
              return (
                <BeatView
                  key={it.id}
                  item={it}
                  showAv={showAv}
                  mode={mode}
                  waiting={waiting === it.beat}
                  onProbe={onProbe}
                  onChoice={onChoice}
                  onShade={onShade}
                  onCount={onCount}
                  onTwin={onTwin}
                  onStepsPicked={onStepsPicked}
                  onFinish={finish}
                  q={q}
                  skillsAtStart={skillsAtStart.current}
                  twinFails={twinFails.current}
                />
              )
            })}
            <AnimatePresence>
              {typing && (
                <motion.div className="tf-row ai" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="tf-av"><TutorAvatar mode={mode} size={30} mood="think" /></div>
                  <div className="bubble ai typing-bubble"><span className="typing"><i /><i /><i /></span></div>
                </motion.div>
              )}
            </AnimatePresence>
            <div style={{ height: 24 }} />
          </div>
        </div>

        {mode !== 'tunas' && (
          <div className="tf-composer">
            <div className="composer">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={t('Reply to Tim…', 'Balas kepada Tim…')} />
              {input ? (
                <motion.button whileTap={{ scale: 0.9 }} className="composer-send" onClick={send}><PaperPlaneRight size={18} weight="fill" /></motion.button>
              ) : (
                <button className="composer-mic" onClick={() => nav.toast(t('Voice input works in the app', 'Input suara berfungsi dalam aplikasi'), { icon: <Microphone size={16} weight="fill" /> })}><Microphone size={19} /></button>
              )}
            </div>
          </div>
        )}
      </div>
    </Screen>
  )
}

/* ================= Pieces ================= */

function Recap({ q, opt, tc, showAnswer }) {
  const t = useT()
  return (
    <motion.div className="recap" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
      <div className="recap-q">
        <span className="eyebrow">{t('The question', 'Soalan')}</span>
        {q.story && <KbatLines q={q} tc={tc} look={showAnswer ? undefined : opt?.look} />}
        <div className="recap-prompt">{q.subj === 'mt' ? <MathText prose>{tc(q.prompt)}</MathText> : <Rich text={tc(q.prompt)} />}</div>
        {q.math && <div className="recap-math"><MathText>{q.math}</MathText></div>}
        {q.fig && <Figure q={q} />}
      </div>
      {opt && !showAnswer && (
        <div className="recap-ans">
          <span className="tiny faint">{t('You answered', 'Jawapan kamu')}</span>
          <span className="recap-chip">{opt.bar ? `${opt.text}` : <MathText>{tc(opt.text)}</MathText>}</span>
        </div>
      )}
    </motion.div>
  )
}

function MeBubble({ text }) {
  return (
    <motion.div className="tf-row me" initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
      <div className="bubble me"><MathText>{text}</MathText></div>
    </motion.div>
  )
}

function BeatView({ item, showAv, mode, waiting, onProbe, onChoice, onShade, onCount, onTwin, onStepsPicked, onFinish, q, skillsAtStart, twinFails }) {
  const t = useT()
  const lang = useLang()
  const b = item.beat
  const tt = (v) => tr(v, undefined, lang)

  const wrap = (child, wide) => (
    <motion.div className={cx('tf-row ai', wide && 'wide')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <div className="tf-av">{showAv && <TutorAvatar mode={mode} size={30} still />}</div>
      <div className="tf-content">{child}</div>
    </motion.div>
  )

  switch (b.type) {
    case 'ai':
      return wrap(
        <div className="bubble ai">
          <Stream text={tt(b.text)} onDone={item.onDone} />
        </div>,
      )
    case 'diag': {
      const meta = {
        slip: { icon: <Lightbulb size={16} weight="fill" />, label: t('Diagnosis · application slip', 'Diagnosis · silap aplikasi'), cls: 'slip' },
        root: { icon: <TreeStructure size={16} weight="fill" />, label: t('Diagnosis · root gap found', 'Diagnosis · jurang asas dijumpai'), cls: 'root' },
        concept: { icon: <MagnifyingGlass size={16} weight="bold" />, label: t('Diagnosis · concept', 'Diagnosis · konsep'), cls: 'concept' },
      }[b.kind]
      return wrap(
        <div className={cx('diag', meta.cls)}>
          <div className="diag-label">{meta.icon}{meta.label}</div>
          <div className="diag-title">{tt(b.title)}</div>
          <div className="diag-body"><Rich text={tt(b.body)} /></div>
        </div>, true,
      )
    }
    case 'rootmap':
      return wrap(<RootMap chain={b.chain} caption={tt(b.caption)} />, true)
    case 'steps':
      return wrap(<StepsCard b={b} waiting={waiting} onPicked={onStepsPicked} />, true)
    case 'visual':
      return wrap(<div className="vis-card"><VisualSwitch b={b} /></div>, true)
    case 'compare':
      return wrap(<CompareCard b={b} />, true)
    case 'probe':
      return wrap(<ProbeCard b={b} waiting={waiting} onPick={(o) => onProbe(b, o)} />, true)
    case 'shade':
      return wrap(<div className="vis-card"><ShadeBar parts={b.parts} target={b.target} done={!waiting} onDone={(ok, n) => onShade(b, ok, n)} /></div>, true)
    case 'count':
      return wrap(<div className="vis-card"><CountTap picture={b.picture} done={!waiting} onDone={() => onCount(b)} /></div>, true)
    case 'choices':
      return (
        <motion.div className="tf-choices" initial={{ opacity: 0, y: 8 }} animate={{ opacity: waiting ? 1 : 0.4, y: 0 }}>
          {b.items.map((it, i) => (
            <motion.button key={i} whileTap={{ scale: 0.95 }} className={cx('qr', i === 0 && 'primary')} disabled={!waiting} onClick={() => onChoice(b, it)}>
              {tt(it.label)}
            </motion.button>
          ))}
        </motion.div>
      )
    case 'twin':
      return wrap(<TwinCard b={b} waiting={waiting} onAnswer={(o) => onTwin(b, o)} />, true)
    case 'resolve':
      return wrap(<ResolveCard b={b} q={q} onFinish={onFinish} skillsAtStart={skillsAtStart} partial={twinFails > 1} />, true)
    default:
      return null
  }
}

function VisualSwitch({ b }) {
  switch (b.kind) {
    case 'debt': return <Debt a={b.a || 6} b={b.b || 2} />
    case 'signs': return <Signs />
    case 'balance': return <Balance eq={b.eq} />
    case 'groups': return <Groups total={b.total} groups={b.groups} take={b.take} emoji={b.emoji} />
    case 'array': return <DotArray rows={b.rows} cols={b.cols} />
    case 'syllables': return <Syllables word={b.word} />
    case 'shapes': return <ShapesInfo />
    case 'takeaway': return <TakeAway picture={b.picture} />
    case 'countOn': return <CountOn a={b.a} b={b.b} emoji={b.emoji} />
    default: return null
  }
}

function RootMap({ chain, caption }) {
  const t = useT()
  const lang = useLang()
  return (
    <div className="rootmap">
      <div className="rootmap-head"><TreeStructure size={16} weight="fill" /> {t('Root-cause trace', 'Jejak punca')}</div>
      <div className="rootmap-chain">
        {chain.map((n, i) => (
          <motion.div key={i} className={cx('rm-node', n.state)} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.35 }}>
            <span className="rm-dot" />
            <div className="grow">
              <b>{tr(n.label, undefined, lang)}</b>
              <span>{tr(n.sub, undefined, lang)}</span>
            </div>
            <span className={cx('rm-tag', n.state)}>{n.state === 'here' ? t('struggle shows here', 'kesukaran di sini') : n.state === 'root' ? t('root', 'punca') : t('depends on', 'bergantung pada')}</span>
            {i < chain.length - 1 && <motion.span className="rm-line" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.45 + i * 0.35, duration: 0.4 }} />}
          </motion.div>
        ))}
      </div>
      <div className="rootmap-cap">{caption}</div>
    </div>
  )
}

function StepsCard({ b, waiting, onPicked }) {
  const t = useT()
  const lang = useLang()
  const pickAt = b.pick ? b.pick.at : Infinity
  const [shown, setShown] = useState(0)
  const [picked, setPicked] = useState(null)
  const [bad, setBad] = useState(null)
  useEffect(() => {
    if (shown < Math.min(b.steps.length, pickAt)) {
      const tm = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 150 : 650)
      return () => clearTimeout(tm)
    }
    if (picked != null && shown < b.steps.length) {
      const tm = setTimeout(() => setShown((s) => s + 1), 600)
      return () => clearTimeout(tm)
    }
    if (picked != null && shown >= b.steps.length) {
      const tm = setTimeout(() => onPicked?.(), 300)
      return () => clearTimeout(tm)
    }
  }, [shown, picked]) // eslint-disable-line
  const choose = (i) => {
    if (picked != null) return
    if (i === b.pick.correct) {
      setPicked(i)
      setShown((s) => s + 1)
    } else {
      setBad(i)
      setTimeout(() => setBad(null), 900)
    }
  }
  return (
    <div className="steps-card">
      <div className="steps-title">{tr(b.title, undefined, lang)}</div>
      <div className="steps-list">
        {b.steps.slice(0, shown).map((s, i) => (
          <motion.div key={i} className={cx('step', i === pickAt && 'picked')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <span className="step-n">{i + 1}</span>
            <div className="grow">
              <div className={cx('step-math', s.prose && 'prose')}><MathText prose={s.prose}>{typeof s.m === 'object' ? tr(s.m, undefined, lang) : s.m}</MathText></div>
              {s.n && <div className="step-note">{tr(s.n, undefined, lang)}</div>}
            </div>
            {i === pickAt && <CheckDraw size={18} color="var(--good)" />}
          </motion.div>
        ))}
        {b.pick && shown === pickAt && picked == null && (
          <motion.div className="step-pick" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="step-pick-q">{t('Your move — which comes next?', 'Giliran kamu — apa langkah seterusnya?')}</div>
            <div className="step-pick-opts">
              {b.pick.options.map((o, i) => (
                <motion.button key={i} className={cx('step-opt', bad === i && 'bad')} animate={bad === i ? { x: [0, -6, 6, -3, 0] } : {}} whileTap={{ scale: 0.96 }} onClick={() => choose(i)} disabled={!waiting}>
                  <MathText>{o}</MathText>
                </motion.button>
              ))}
            </div>
            <AnimatePresence>{bad != null && <motion.div className="step-bad" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{t('Look at the sign 👀', 'Lihat tandanya 👀')}</motion.div>}</AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function CompareCard({ b }) {
  const lang = useLang()
  const side = (s) => (
    <div className={cx('cmp-side', s.ok ? 'ok' : 'no')}>
      <div className="cmp-label">{s.ok ? <CheckCircle size={15} weight="fill" /> : <XCircle size={15} weight="fill" />} {tr(s.label, undefined, lang)}</div>
      <div className="cmp-expr"><MathText>{s.expr}</MathText></div>
      <div className="cmp-calc"><MathText>{s.calc}</MathText></div>
    </div>
  )
  return (
    <div className="cmp">
      <div className="cmp-row">{side(b.left)}{side(b.right)}</div>
      <div className="cmp-verdict">{tr(b.verdict, undefined, lang)}</div>
    </div>
  )
}

function ProbeCard({ b, waiting, onPick }) {
  const t = useT()
  const lang = useLang()
  const [sel, setSel] = useState(null)
  return (
    <div className={cx('probe', b.diagnostic && 'diagnostic')}>
      {b.diagnostic && <div className="probe-tag"><MagnifyingGlass size={13} weight="bold" /> {t('Diagnostic question', 'Soalan diagnostik')}</div>}
      <div className="probe-prompt">{tr(b.prompt, undefined, lang)}</div>
      {b.math && <div className="probe-math"><MathText>{b.math}</MathText></div>}
      <div className="probe-opts">
        {b.options.map((o, i) => {
          const txt = typeof o.text === 'object' ? tr(o.text, undefined, lang) : o.text
          const state = sel === i ? (o.correct ? 'right' : 'wrong') : sel != null && o.correct ? 'right-ghost' : ''
          return (
            <motion.button key={i} className={cx('probe-opt', state)} whileTap={{ scale: 0.95 }} disabled={!waiting || sel != null} onClick={() => { setSel(i); setTimeout(() => onPick(o), 450) }}>
              <MathText>{txt}</MathText>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function TwinCard({ b, waiting, onAnswer }) {
  const t = useT()
  const { pack } = useStore()
  const orig = pack.questions[b.q.twinOf]
  const q = { ...b.q, id: 'twin-' + b.q.twinOf, subj: orig?.subj || 'mt', options: b.q.options.map((o, i) => ({ ...o, id: String(i) })) }
  const [sel, setSel] = useState(null)
  const [result, setResult] = useState(null)
  const choose = (id, o) => {
    if (!waiting || sel) return
    setSel(id)
    setResult(o.correct ? 'correct' : 'wrong')
    onAnswer(o)
  }
  return (
    <div className={cx('twin', result)}>
      <div className="twin-tag"><Sparkle size={13} weight="fill" /> {b.retry ? t('Try again', 'Cuba lagi') : t('Twin question · same idea, new numbers', 'Soalan kembar · idea sama, nombor baharu')}</div>
      <QuestionStem q={q} />
      <Options q={q} selected={sel} onSelect={choose} result={result} disabled={!waiting || !!sel} compact />
    </div>
  )
}

function ResolveCard({ b, q, onFinish, skillsAtStart, partial }) {
  const t = useT()
  const lang = useLang()
  const { pack, actions, progress, mode, state } = useStore()
  const done = useRef(false)
  const rows = useMemo(() => (b.skills || []).map(({ id, delta }) => {
    const from = skillsAtStart[id] ?? progress.skills[id] ?? 40
    const to = Math.min(95, from + Math.round(delta * (partial ? 0.5 : 1)))
    return { id, from, to }
  }), []) // eslint-disable-line
  const mis = b.mis ? pack.mis[b.mis] : null

  useEffect(() => {
    if (done.current) return
    done.current = true
    actions.resolveMis({ qid: q.id, mis: b.shown ? null : b.mis, skills: rows.map((r) => ({ id: r.id, to: r.to })), path: b.path })
    actions.tour('tutor')
    if (progress.paths.length >= 1 && !progress.paths.includes(b.path)) actions.tour('paths2')
    if (mode !== 'secondary' && state.settings.readAloud) speak(t('Well done! You fixed it!', 'Syabas! Kamu berjaya membaikinya!'), lang)
  }, []) // eslint-disable-line

  const main = rows[0]
  const tpFrom = main ? tpFromMastery(main.from) : null
  const tpTo = main ? tpFromMastery(main.to) : null
  const title = b.shown
    ? t('Answer shown — we’ll check again', 'Jawapan ditunjukkan — kita akan semak semula')
    : mode === 'tunas' ? t('You did it! 🌟', 'Kamu berjaya! 🌟')
    : mis ? (mode === 'primary' ? t('Tricky bit fixed!', 'Bahagian sukar dibaiki!') : t('Mistake fixed! 🎉', 'Kesilapan dibaiki! 🎉')) : t('Skill strengthened', 'Kemahiran diperkukuh')

  return (
    <motion.div className="resolve" initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
      <div className="resolve-burst">
        {mode === 'secondary' ? <TutorMark variant="mark" size={54} mood="joy" /> : <TutorMark size={84} mood="joy" />}
        {b.sticker && <motion.span className="resolve-sticker" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 8 }} transition={{ delay: 0.6, type: 'spring' }}>{b.sticker}</motion.span>}
      </div>
      <div className="resolve-title">{title}</div>
      {mis && !b.shown && <div className="resolve-mis"><ShieldCheck size={15} weight="fill" /> {tr(mis.name, undefined, lang)}</div>}
      <div className="resolve-skills">
        {rows.map((r, i) => (
          <div key={r.id} className="rs-row">
            <div className="rs-name">{tr(pack.skills[r.id]?.name, undefined, lang)}<span>{tr(pack.skills[r.id]?.where, undefined, lang)}</span></div>
            <div className="rs-bar">
              <div className="rs-track">
                <motion.i className="rs-from" style={{ width: r.from + '%' }} />
                <motion.i className="rs-to" initial={{ width: r.from + '%' }} animate={{ width: r.to + '%' }} transition={{ delay: 0.5 + i * 0.25, duration: 1, ease: [0.22, 1, 0.36, 1] }} />
              </div>
              <span className="rs-num num"><CountUp from={r.from} to={r.to} delay={0.5 + i * 0.25} />%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="resolve-facts">
        {b.rootFixed && <span className="rf coral"><TreeStructure size={14} weight="fill" /> {t('Root gap repaired', 'Jurang asas dibaiki')}</span>}
        {main && tpTo > tpFrom && mode !== 'tunas' && <span className="rf jade"><ArrowUp size={13} weight="bold" /> {t('PBD evidence', 'Eviden PBD')} TP{tpFrom} → TP{tpTo}</span>}
        {mode === 'tunas'
          ? <span className="rf"><CalendarCheck size={14} weight="fill" /> {t('Tim will play this again with you soon', 'Tim akan main ini lagi dengan kamu nanti')}</span>
          : <>
            <span className="rf"><CalendarCheck size={14} weight="fill" /> {t(`Re-check: ${tr(b.recheck, undefined, 'en')}`, `Semak semula: ${tr(b.recheck, undefined, 'ms')}`)}</span>
            <span className="rf"><Notebook size={14} weight="fill" /> {t('Saved to Buku Silap', 'Disimpan dalam Buku Silap')}</span>
          </>}
        {b.marks && <span className="rf kunyit">≈ +{b.marks} {t('SPM marks protected', 'markah SPM dilindungi')}</span>}
        {b.note && <span className="rf">{tr(b.note, undefined, lang)}</span>}
      </div>
      <Btn kind="ink" block onClick={() => onFinish({ mis: b.shown ? null : b.mis, path: b.path })} style={{ marginTop: 14 }}>
        {t('Continue session', 'Teruskan sesi')}
      </Btn>
    </motion.div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CaretDown, Camera, PaperPlaneRight, Microphone, Lightning, DotsThree, Trash, Scan, X, CalendarCheck, Target, ArrowRight, Sparkle } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { IconBtn, Stream, Rich } from '../../components/ui.jsx'
import { TutorAvatar } from '../../components/Brand.jsx'
import { useTalkAfter, TutorGreeting } from '../../components/fx.jsx'
import { MathText } from '../../components/MathText.jsx'
import { Ring } from '../../components/charts.jsx'
import { QuestionStem, Options } from '../../components/Question.jsx'
import { TAGS } from '../../components/bits.jsx'
import { reply, suggestions } from '../../data/chat.js'
import { cx } from '../../lib/util.js'

const SNAP = { lower: '3(x − 2) = 12', spm: 'Mg + 2HCl → MgCl₂ + H₂', primary: '{3}/{4} × 20', tunas: '4 + 2 = ?' }
const SNAP_META = {
  lower: { en: 'Maths · Form 1 · Linear equations', ms: 'Matematik · T1 · Persamaan linear' },
  spm: { en: 'Kimia KSSM · Form 4 Ch 3 · Mole Concept', ms: 'Kimia KSSM · T4 Bab 3 · Konsep Mol' },
  primary: { en: 'Maths · Year 4 · Fractions', ms: 'Matematik · Tahun 4 · Pecahan' },
  tunas: { en: 'Maths · Year 2 · Adding', ms: 'Matematik · Tahun 2 · Tambah' },
}

export function TutorChat({ photo, prompt }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions, pack, mode } = useStore()
  const pid = state.profile.pack
  const msgs = state.chat[pid] || []
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const talk = useTalkAfter(typing)
  const [chips, setChips] = useState([])
  const [pending, setPending] = useState(null)
  const [camera, setCamera] = useState(!!photo)
  const [fresh, setFresh] = useState(() => new Set())
  const scrollRef = useRef(null)
  const kid = mode !== 'secondary'

  const scrollDown = () => setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }), 50)
  useEffect(() => { const tm = scrollDown(); return () => clearTimeout(tm) }, [msgs.length, typing, chips.length]) // eslint-disable-line

  useEffect(() => {
    if (!prompt || photo) return
    const tm = setTimeout(() => send(prompt), 350)
    return () => clearTimeout(tm) // StrictMode mounts twice in dev — don't send the prompt twice
  }, []) // eslint-disable-line

  const runReply = (raw) => {
    setChips([])
    setTyping(true)
    const r = reply(raw, { packId: pid, lang, name: state.profile.name, pending, pack })
    let delay = 650
    r.replies.forEach((m, i) => {
      const d = delay
      setTimeout(() => {
        const id = Date.now() + Math.random()
        setFresh((f) => new Set(f).add(id))
        actions.pushChat({ role: 'ai', id, ...m })
        if (i === r.replies.length - 1) {
          setTyping(false)
          setTimeout(() => setChips(r.chips || []), 300)
        }
      }, d)
      delay += m.widget ? 900 : 500 + Math.min(1400, (m.text || '').length * 14)
    })
    setPending(r.pending || null)
  }

  const send = (text, key) => {
    const v = (text ?? input).trim()
    if (!v) return
    setInput('')
    actions.pushChat({ role: 'me', text: v })
    runReply(key || v)
  }

  const onChip = (c) => {
    if (c.action === 'session') return nav.replace('Practice', { mode: 'session' }, 'up')
    if (c.action === 'tutor') return nav.push('TutorFlow', { qid: c.qid, optId: c.optId, onResolve: () => actions.pushChat({ role: 'ai', text: t('Welcome back! That one’s fixed and saved to your Buku Silap. 💪', 'Selamat kembali! Yang itu sudah dibaiki dan disimpan dalam Buku Silap. 💪') }) })
    if (c.send === '__photo__') { setChips([]); return setCamera(true) }
    send(c.label, c.send)
  }

  const snapped = () => {
    setCamera(false)
    actions.pushChat({ role: 'me', widget: { type: 'snap' } })
    actions.tour('chat')
    runReply('__photo__')
  }

  const onQuiz = (qid, optId, o) => {
    if (o.correct) {
      actions.pushChat({ role: 'ai', text: t('✓ Spot on. And you didn’t need a hint — that’s real understanding.', '✓ Tepat. Dan tanpa petunjuk — itu kefahaman sebenar.') })
      setChips([{ label: t('Another one', 'Satu lagi'), send: '__quiz' }])
    } else {
      actions.pushChat({ role: 'ai', text: t('Interesting choice — that answer tells me something about how you’re thinking. Want to dig in together?', 'Pilihan yang menarik — jawapan itu memberitahu saya sesuatu tentang cara kamu berfikir. Nak kita selidik bersama?') })
      setChips([{ label: t('Yes — find out why', 'Ya — cari puncanya'), action: 'tutor', qid, optId }, { label: t('Another one', 'Satu lagi'), send: '__quiz' }])
    }
  }

  const menu = () => nav.openSheet((close) => (
    <div className="sheet-body">
      <div className="h3">{t('Chat options', 'Pilihan sembang')}</div>
      <p className="sheet-p">{t('Tim remembers this chat to personalise your sessions. Your teacher sees topics you asked about — never the chat itself.', 'Tim mengingati sembang ini untuk memperibadikan sesi kamu. Guru melihat topik yang kamu tanya — bukan sembang itu sendiri.')}</p>
      <button className="list-row danger" style={{ marginTop: 14, width: '100%', borderRadius: 16 }} onClick={() => { actions.clearChat(); setChips([]); close() }}>
        <span className="list-ico"><Trash size={18} weight="duotone" /></span><span className="list-title">{t('Clear chat', 'Padam sembang')}</span>
      </button>
    </div>
  ))

  const sugg = suggestions(pid, lang)

  return (
    <Screen tone="dark" bg={kid ? '#FBF6EA' : 'var(--paper)'}>
      <div className="chat">
        <div className="chat-top">
          <IconBtn className="white" onClick={() => nav.pop()} label="Close"><CaretDown size={20} weight="bold" /></IconBtn>
          <div className="tf-title">
            <TutorAvatar mode={mode} size={36} mood={typing ? 'think' : input ? 'listen' : 'happy'} talking={talk} />
            <div>
              <b>Tim</b>
              <span>{typing ? t('typing…', 'sedang menaip…') : t('BM · English · rojak OK', 'BM · English · rojak OK')}</span>
            </div>
          </div>
          <IconBtn className="white" onClick={menu} label="Menu"><DotsThree size={22} weight="bold" /></IconBtn>
        </div>

        <div className="chat-scroll scroll" ref={scrollRef}>
          {msgs.length === 0 && !typing && (
            <motion.div className="chat-empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <ChatGreeting kid={kid} lang={lang} />
              <h2>{t(`Hi ${state.profile.name}! What are you stuck on?`, `Hai ${state.profile.name}! Apa yang kamu tersekat?`)}</h2>
              <p>{t('I’ll help you work it out, not just give the answer. Type in BM or English, or snap your homework.', 'Saya bantu kamu faham, bukan beri jawapan sahaja. Taip dalam BM atau English, atau tangkap gambar kerja rumah.')}</p>
              <button className="snap-cta" onClick={() => setCamera(true)}><Camera size={20} weight="fill" /> {t('Snap a question', 'Tangkap gambar soalan')}</button>
              <div className="sugg">
                {sugg.slice(0, 3).map((s, i) => (
                  <motion.button key={i} className="sugg-chip" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }} whileTap={{ scale: 0.96 }} onClick={() => send(s)}>{s}</motion.button>
                ))}
              </div>
            </motion.div>
          )}

          <div className="chat-log">
            {msgs.map((m, i) => {
              const prev = msgs[i - 1]
              const showAv = m.role === 'ai' && (!prev || prev.role !== 'ai')
              if (m.role === 'me') {
                return (
                  <motion.div key={m.id} className="tf-row me" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    {m.widget?.type === 'snap' ? <SnapThumb pid={pid} /> : <div className="bubble me">{m.text}</div>}
                  </motion.div>
                )
              }
              return (
                <motion.div key={m.id} className={cx('tf-row ai', m.widget && 'wide')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="tf-av">{showAv && <TutorAvatar mode={mode} size={30} still />}</div>
                  <div className="tf-content">
                    {m.widget ? (
                      <Widget w={m.widget} pid={pid} onQuiz={onQuiz} onStart={() => nav.replace('Practice', { mode: 'session' }, 'up')} />
                    ) : (
                      <div className="bubble ai">{fresh.has(m.id) ? <Stream text={m.text} onDone={scrollDown} /> : <Rich text={m.text} />}</div>
                    )}
                  </div>
                </motion.div>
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
            {chips.length > 0 && (
              <div className="tf-choices">
                {chips.map((c, i) => (
                  <motion.button key={i} className={cx('qr', i === 0 && 'primary')} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileTap={{ scale: 0.95 }} onClick={() => onChip(c)}>
                    {c.action === 'session' && <Lightning size={14} weight="fill" />} {c.label}
                  </motion.button>
                ))}
              </div>
            )}
            <div style={{ height: 16 }} />
          </div>
        </div>

        <div className="tf-composer">
          <div className="composer">
            <button className="composer-cam" onClick={() => setCamera(true)} aria-label="Camera"><Camera size={20} weight="fill" /></button>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={t('Ask anything…', 'Tanya apa sahaja…')} />
            {input ? (
              <motion.button whileTap={{ scale: 0.9 }} className="composer-send" onClick={() => send()}><PaperPlaneRight size={18} weight="fill" /></motion.button>
            ) : (
              <button className="composer-mic" onClick={() => nav.toast(t('Voice input works in the app', 'Input suara berfungsi dalam aplikasi'), { icon: <Microphone size={16} weight="fill" /> })}><Microphone size={19} /></button>
            )}
          </div>
        </div>

        <AnimatePresence>{camera && <CameraView pid={pid} onClose={() => setCamera(false)} onSnap={snapped} />}</AnimatePresence>
      </div>
    </Screen>
  )
}

/* ---------------- Camera ---------------- */
function CameraView({ pid, onClose, onSnap }) {
  const t = useT()
  const [flash, setFlash] = useState(false)
  const [locked, setLocked] = useState(false)
  useEffect(() => { const tm = setTimeout(() => setLocked(true), 1100); return () => clearTimeout(tm) }, [])
  const shoot = () => {
    setFlash(true)
    setTimeout(onSnap, 420)
  }
  return (
    <motion.div className="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="camera-top">
        <IconBtn className="glass" onClick={onClose} label="Close"><X size={20} weight="bold" /></IconBtn>
        <span className="camera-hint">{locked ? t('Question found — tap to snap', 'Soalan dijumpai — tekan untuk tangkap') : t('Point at one question', 'Halakan pada satu soalan')}</span>
        <div style={{ width: 42 }} />
      </div>
      <div className="camera-view">
        <motion.div className="paper" initial={{ rotate: -4, scale: 1.08 }} animate={{ rotate: -2, scale: 1 }} transition={{ duration: 1.2 }}>
          <div className="paper-lines" />
          <div className="paper-q" style={pid === 'spm' ? { fontSize: 18 } : undefined}>
            <span className="paper-n">4.</span>
            <span className="hand"><MathText>{SNAP[pid] || SNAP.lower}</MathText></span>
          </div>
          <div className="paper-sub hand">{pid === 'tunas' ? '🍎🍎🍎🍎 + 🍎🍎' : pid === 'spm' ? t('4.8 g Mg · Find V(H₂).', '4.8 g Mg · Hitung V(H₂).') : t('Solve.', 'Selesaikan.')}</div>
          <div className="paper-other">5. ______________</div>
        </motion.div>
        <motion.div className={cx('scan-frame', locked && 'locked')} animate={locked ? { scale: 1 } : { scale: [1.08, 1.02, 1.08] }} transition={locked ? { type: 'spring' } : { repeat: Infinity, duration: 1.6 }}>
          <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
          {!locked && <span className="scan-line" />}
        </motion.div>
      </div>
      <div className="camera-bottom">
        <span className="camera-mode">{t('Homework', 'Kerja rumah')}</span>
        <motion.button className="shutter" whileTap={{ scale: 0.9 }} onClick={shoot}><i /></motion.button>
        <span className="camera-mode dim">{t('Gallery', 'Galeri')}</span>
      </div>
      <AnimatePresence>{flash && <motion.div className="camera-flash" initial={{ opacity: 0.95 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} />}</AnimatePresence>
    </motion.div>
  )
}

function SnapThumb({ pid }) {
  return (
    <div className="snap-thumb">
      <div className="paper mini">
        <div className="paper-lines" />
        <div className="paper-q"><span className="paper-n">4.</span><span className="hand"><MathText>{SNAP[pid] || SNAP.lower}</MathText></span></div>
      </div>
    </div>
  )
}

/* ---------------- Widgets ---------------- */
function Widget({ w, pid, onQuiz, onStart }) {
  const t = useT()
  const lang = useLang()
  const { pack, progress } = useStore()
  if (w.type === 'photo') {
    return (
      <div className="w-card w-photo">
        <div className="w-photo-head"><Scan size={16} weight="bold" /> {t('Read from your photo', 'Dibaca daripada gambar kamu')}</div>
        <div className="w-photo-math"><MathText>{SNAP[pid] || SNAP.lower}</MathText></div>
        <div className="w-photo-meta">{tr(SNAP_META[pid] || SNAP_META.lower, undefined, lang)}</div>
      </div>
    )
  }
  if (w.type === 'pattern') {
    const rows = [['3', '−2', '−6'], ['2', '−2', '−4'], ['1', '−2', '−2'], ['0', '−2', '0'], ['−1', '−2', '?']]
    return (
      <div className="w-card w-pattern">
        {rows.map((r, i) => (
          <motion.div key={i} className={cx('wp-row', i === 4 && 'q')} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 * i }}>
            <span className="num">{r[0]}</span><span>×</span><span className="num">{r[1]}</span><span>=</span><b className="num">{r[2]}</b>
            {i < 4 && i > 0 && <em>+2</em>}
          </motion.div>
        ))}
      </div>
    )
  }
  if (w.type === 'plan') {
    return (
      <div className="w-card w-plan">
        <div className="w-plan-head"><CalendarCheck size={16} weight="bold" /> {t(`Today · ${pack.session.minutes} min`, `Hari ini · ${pack.session.minutes} min`)}</div>
        {pack.session.reasons.map((r, i) => (
          <div key={i} className="w-plan-row"><i style={{ background: TAGS[r.tag].color }} /><span>{tr(r.text, undefined, lang)}</span></div>
        ))}
        <button className="w-plan-go" onClick={onStart}>{t('Start session', 'Mula sesi')} <ArrowRight size={14} weight="bold" /></button>
      </div>
    )
  }
  if (w.type === 'exam' && pack.exam) {
    const weak = pack.fading.slice(0, 2)
    return (
      <div className="w-card w-exam">
        <div className="row gap-12">
          <Ring value={pack.exam.readiness} size={58} stroke={6} color="var(--jade-2)"><b className="num" style={{ fontSize: 14 }}>{pack.exam.readiness}%</b></Ring>
          <div className="grow">
            <div className="eyebrow">{tr(pack.exam.name, undefined, lang)}</div>
            <b style={{ fontSize: 15 }}>{t(`${pack.exam.days} days to go`, `${pack.exam.days} hari lagi`)}</b>
          </div>
        </div>
        <div className="w-exam-list">
          <div className="tiny faint" style={{ fontWeight: 700 }}>{t('BIGGEST WINS AVAILABLE', 'PELUANG TERBESAR')}</div>
          {weak.map((f) => (
            <div key={f.skill} className="w-exam-row"><Target size={14} weight="bold" /><span className="grow">{tr(pack.skills[f.skill]?.name, undefined, lang)}</span><span className="num tiny">{progress.skills[f.skill] ?? f.strength}%</span></div>
          ))}
        </div>
      </div>
    )
  }
  if (w.type === 'quiz') return <QuizWidget qid={w.qid} onQuiz={onQuiz} />
  return null
}

function QuizWidget({ qid, onQuiz }) {
  const { pack } = useStore()
  const q = pack.questions[qid]
  const [sel, setSel] = useState(null)
  const [res, setRes] = useState(null)
  if (!q) return null
  return (
    <div className="w-card w-quiz">
      <QuestionStem q={q} />
      <Options q={q} compact selected={sel} result={res} disabled={!!sel} onSelect={(id, o) => { setSel(id); setRes(o.correct ? 'correct' : 'wrong'); setTimeout(() => onQuiz(qid, id, o), 600) }} />
    </div>
  )
}

function ChatGreeting({ kid, lang }) {
  return <TutorGreeting size={kid ? 72 : 52} lang={lang} />
}

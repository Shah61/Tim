import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ArrowRight, ArrowLeft, Lightbulb, Warning, PencilSimpleLine, Sparkle, CheckCircle, Play, SpeakerHigh } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Btn, IconBtn, Rich } from '../../components/ui.jsx'
import { fx } from '../../components/fx.jsx'
import { Kancil } from '../../components/Kancil.jsx'
import { MathText } from '../../components/MathText.jsx'
import { LessonVisual, Groups } from '../../components/Visuals.jsx'
import { speak } from '../../lib/speech.js'
import { cx } from '../../lib/util.js'

const KIND = {
  hook: { icon: Sparkle, en: 'The big idea', ms: 'Idea utama', cls: 'hook' },
  idea: { icon: Lightbulb, en: 'Key idea', ms: 'Idea penting', cls: 'idea' },
  example: { icon: PencilSimpleLine, en: 'Worked example', ms: 'Contoh', cls: 'example' },
  trap: { icon: Warning, en: 'Watch out', ms: 'Awas', cls: 'trap' },
  check: { icon: CheckCircle, en: 'Check yourself', ms: 'Semak diri', cls: 'check' },
}

export function Lesson({ id, subj, qids = [] }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, mode, actions } = useStore()
  const L = pack.lessons[id]
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [ans, setAns] = useState(null)
  const [finished, setFinished] = useState(false)
  const card = L.cards[i]
  const K = KIND[card.kind]
  const last = i === L.cards.length - 1
  const kid = mode !== 'secondary'

  const go = (d) => {
    if (d > 0 && last) { setFinished(true); setTimeout(() => fx.celebrate(), 200); return }
    setDir(d)
    setI((v) => Math.max(0, Math.min(L.cards.length - 1, v + d)))
  }

  const practise = () => {
    actions.tour('lesson')
    if (qids.length) nav.replace('Practice', { mode: 'topic', qids }, 'up')
    else nav.pop()
  }

  return (
    <Screen tone="light" bg="var(--deep)">
      <div className="lesson">
        <div className="lesson-top">
          <div className="lesson-segs">
            {L.cards.map((_, k) => (
              <span key={k}><motion.i initial={false} animate={{ width: k < i || finished ? '100%' : k === i ? '100%' : '0%' }} transition={{ duration: 0.4 }} style={{ opacity: k === i && !finished ? 1 : k < i || finished ? 0.95 : 0 }} /></span>
            ))}
          </div>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 12 }}>
            <div className="lesson-title">{tr(L.title, undefined, lang)}</div>
            <IconBtn className="glass" onClick={() => nav.pop()} label="Close"><X size={18} weight="bold" /></IconBtn>
          </div>
        </div>

        <div className="lesson-stage">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            {!finished ? (
              <motion.div
                key={i}
                className={cx('lesson-card', K.cls)}
                custom={dir}
                initial={{ x: dir * 340, opacity: 0, rotate: dir * 4 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                exit={{ x: -dir * 340, opacity: 0, rotate: -dir * 4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -70 && (card.kind !== 'check' || ans === 'right')) go(1)
                  else if (info.offset.x > 70) go(-1)
                }}
              >
                <div className="lc-kind"><K.icon size={14} weight="fill" /> {t(K.en, K.ms)}<span className="grow" />
                  {kid && <button className="lc-say" onClick={() => speak(tr(card.title, undefined, lang) + '. ' + tr(card.body || card.q?.prompt, undefined, lang), lang)}><SpeakerHigh size={16} weight="fill" /></button>}
                </div>
                <h2 className="lc-title">{tr(card.title, undefined, lang)}</h2>
                {card.body && <p className="lc-body"><Rich text={tr(card.body, undefined, lang)} /></p>}

                {card.visual && <div className="lc-visual"><LessonVisual kind={card.visual} /></div>}
                {card.groups && <div className="lc-visual"><Groups {...card.groups} /></div>}
                {card.steps && (
                  <div className="lc-steps">
                    {card.steps.map((s, k) => (
                      <motion.div key={k} className="lc-step" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + k * 0.45 }}>
                        <span className="num">{k + 1}</span>
                        <div className="grow"><MathText>{s[0]}</MathText>{s[1] && <small>{tr(s[1], undefined, lang)}</small>}</div>
                      </motion.div>
                    ))}
                  </div>
                )}
                {card.q && (
                  <div className="lc-check">
                    <div className="lc-check-q"><MathText>{tr(card.q.prompt, undefined, lang)}</MathText></div>
                    <div className="lc-opts">
                      {card.q.options.map((o, k) => {
                        const st = ans != null && (o.correct ? 'right' : ans === k ? 'wrong' : '')
                        return (
                          <motion.button key={k} className={cx('lc-opt', st)} whileTap={{ scale: 0.96 }} animate={st === 'wrong' ? { x: [0, -6, 6, -3, 0] } : {}}
                            onClick={() => { if (ans === 'right') return; setAns(o.correct ? 'right' : k) }}>
                            <MathText>{o.text}</MathText>
                          </motion.button>
                        )
                      })}
                    </div>
                    <AnimatePresence>
                      {ans != null && (
                        <motion.div className={cx('lc-fb', ans === 'right' ? 'ok' : 'no')} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                          {ans === 'right' ? t('Yes! That’s exactly it.', 'Ya! Tepat sekali.') : t('Not quite — look back at the trick on the last card, then try again.', 'Belum tepat — lihat semula helah pada kad sebelum ini, kemudian cuba lagi.')}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="done" className="lesson-card done" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 22 }}>
                {kid ? <Kancil size={120} mood="joy" /> : <Kancil variant="mark" size={64} mood="joy" />}
                <h2 className="lc-title" style={{ textAlign: 'center', marginTop: 18 }}>{t('Lesson done.', 'Pelajaran selesai.')}</h2>
                <p className="lc-body" style={{ textAlign: 'center' }}>{t('Ideas stick when you use them straight away. Try a few questions now — I’ll be right there if you get stuck.', 'Idea melekat apabila digunakan serta-merta. Cuba beberapa soalan sekarang — saya ada jika kamu tersekat.')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lesson-dock">
          {!finished ? (
            <>
              <IconBtn className="glass" onClick={() => go(-1)} label="Back" style={{ opacity: i === 0 ? 0.35 : 1 }}><ArrowLeft size={20} weight="bold" /></IconBtn>
              <Btn kind="lime" className="grow" onClick={() => go(1)} disabled={card.kind === 'check' && ans !== 'right'} iconRight={<ArrowRight size={18} weight="bold" />}>
                {last ? t('Finish', 'Selesai') : t('Next', 'Seterusnya')}
              </Btn>
            </>
          ) : (
            <>
              <Btn kind="glass" onClick={() => nav.pop()}>{t('Later', 'Nanti')}</Btn>
              <Btn kind="lime" className="grow" icon={<Play size={18} weight="fill" />} onClick={practise}>{qids.length ? t(`Practise now · ${qids.length}`, `Latih sekarang · ${qids.length}`) : t('Done', 'Selesai')}</Btn>
            </>
          )}
        </div>
      </div>
    </Screen>
  )
}

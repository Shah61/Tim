import { useRef } from 'react'
import { motion } from 'motion/react'
import { BookOpen, Play, ChatCircleDots, Warning, ShieldCheck, ArrowsClockwise, Clock } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Tap, Bar, Btn, Rise } from '../../components/ui.jsx'
import { Ring } from '../../components/charts.jsx'
import { SUBJECTS, TP, tpFromMastery } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'

export function Topic({ subj, topicId }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode } = useStore()
  const ref = useRef(null)
  const s = pack.subjects.find((x) => x.id === subj)
  const x = s.topics.find((y) => y.id === topicId)
  const S = SUBJECTS[subj]
  const qids = x.qs || []
  const lesson = x.lesson ? pack.lessons[x.lesson] : null
  const tp = x.tp || tpFromMastery(x.mastery)

  // misconceptions that this topic's questions can reveal
  const misIds = [...new Set(qids.flatMap((id) => pack.questions[id]?.options.map((o) => o.mis).filter(Boolean) || []))]
  const misRows = misIds.map((k) => ({ k, m: pack.mis[k], st: progress.mis[k] })).filter((r) => r.m)

  return (
    <Screen>
      <TopBar title={tr(x.name, undefined, lang)} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 58px)' }}>
          <div className="eyebrow" style={{ color: S.color }}>{tr(S.name, undefined, lang)} · {t('Chapter', 'Bab')} {x.ch}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{tr(x.name, undefined, lang)}</h1>
        </div>

        <div className="pad" style={{ marginTop: 16 }}>
          <div className="card pad topic-tp">
            <Ring value={x.mastery} size={64} stroke={6} color={S.color} track={S.soft}>
              <span className="num" style={{ fontWeight: 750, fontSize: 16 }}>{x.mastery}%</span>
            </Ring>
            <div className="grow">
              <div className="row gap-6"><span className="tp">TP{tp}</span><span className="tiny faint">{t('of 6 · PBD mastery', 'daripada 6 · penguasaan PBD')}</span></div>
              <div className="small" style={{ marginTop: 6, fontWeight: 600 }}>{tr(TP[tp], undefined, lang)}</div>
              <div className="tp-steps">
                {[1, 2, 3, 4, 5, 6].map((n) => <i key={n} className={cx(n <= tp && 'on', n === tp + 1 && 'next')} />)}
              </div>
              <div className="tiny faint" style={{ marginTop: 6 }}>{t(`Next: TP${Math.min(6, tp + 1)} — ${tr(TP[Math.min(6, tp + 1)], undefined, 'en').toLowerCase()}`, `Seterusnya: TP${Math.min(6, tp + 1)} — ${tr(TP[Math.min(6, tp + 1)], undefined, 'ms').toLowerCase()}`)}</div>
            </div>
          </div>
        </div>

        <div className="pad topic-actions">
          {lesson && (
            <Tap className="ta-card learn" onClick={() => nav.push('Lesson', { id: x.lesson, subj, qids })}>
              <span className="ta-ico"><BookOpen size={22} weight="fill" /></span>
              <b>{t('Learn it', 'Belajar')}</b>
              <span><Clock size={12} weight="bold" /> {lesson.minutes} min · {lesson.cards.length} {t('cards', 'kad')}</span>
            </Tap>
          )}
          {qids.length > 0 && (
            <Tap className="ta-card practise" onClick={() => nav.push('Practice', { mode: 'topic', qids, title: x.name }, 'up')}>
              <span className="ta-ico"><Play size={22} weight="fill" /></span>
              <b>{t('Practise', 'Latih')}</b>
              <span>{t(`${qids.length} adaptive questions`, `${qids.length} soalan adaptif`)}</span>
            </Tap>
          )}
          <Tap className="ta-card ask" onClick={() => nav.push('TutorChat', { prompt: t(`Help me understand ${tr(x.name, undefined, 'en')}`, `Bantu saya faham ${tr(x.name, undefined, 'ms')}`) }, 'up')}>
            <span className="ta-ico"><ChatCircleDots size={22} weight="fill" /></span>
            <b>{t('Ask Tim', 'Tanya Tim')}</b>
            <span>{t('Any doubt, any language', 'Apa-apa soalan, apa-apa bahasa')}</span>
          </Tap>
        </div>

        {x.sps && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Learning standards', 'Standard pembelajaran')}</h3>
              <span className="tiny faint">KSSM</span>
            </div>
            <div className="pad">
              <div className="card sp-list">
                {x.sps.map((sp, i) => {
                  const v = sp.skill ? progress.skills[sp.skill] ?? 0 : sp.m ?? 0
                  return (
                    <div key={sp.code} className="sp-row">
                      <span className="sp-code num">{sp.code}</span>
                      <div className="grow">
                        <div className="sp-name">{tr(sp.name, undefined, lang)}</div>
                        <div className="row gap-8" style={{ marginTop: 7 }}>
                          <Bar value={v} className="thin grow" color={v < 50 ? 'var(--coral)' : S.color} delay={0.15 + i * 0.06} />
                          <span className="tp sm">TP{tpFromMastery(v)}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {misRows.length > 0 && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Common traps here', 'Perangkap biasa')}</h3>
            </div>
            <div className="pad col gap-8">
              {misRows.map((r, i) => (
                <Rise key={r.k} delay={i * 0.04} className={cx('trap-row', r.st || 'none')}>
                  <span className="trap-ico">
                    {r.st === 'fixed' ? <ShieldCheck size={18} weight="fill" /> : r.st === 'checking' ? <ArrowsClockwise size={18} weight="bold" /> : <Warning size={18} weight="fill" />}
                  </span>
                  <div className="grow">
                    <div className="small" style={{ fontWeight: 650 }}>{tr(r.m.name, undefined, lang)}</div>
                    <div className="tiny faint" style={{ marginTop: 2 }}>
                      {r.st === 'fixed' ? t('You’ve beaten this one ✓', 'Kamu sudah atasi ini ✓') : r.st === 'checking' ? t('Fixed recently — re-checking soon', 'Baru dibaiki — akan disemak semula') : r.st === 'active' ? t('Still catching you sometimes', 'Masih kadang-kadang memerangkap kamu') : t('Many students fall for this', 'Ramai murid terjebak')}
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
          </>
        )}
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

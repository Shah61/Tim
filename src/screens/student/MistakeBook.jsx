import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Play, ShieldCheck, ArrowsClockwise, Warning, CalendarCheck, Notebook } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Seg, Btn, Rich } from '../../components/ui.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { MathText } from '../../components/MathText.jsx'
import { FormulaCard } from '../../components/Formula.jsx'
import { TutorMark } from '../../components/Brand.jsx'
import { MathRich, useContentT } from '../../components/Question.jsx'
import { cx } from '../../lib/util.js'

export function MistakeBook() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode } = useStore()
  const ref = useRef(null)
  const [f, setF] = useState('all')
  const items = progress.mistakes.filter((m) => pack.questions[m.qid])
  const shown = items.filter((m) => f === 'all' || (f === 'open' ? m.status === 'new' : m.status !== 'new'))
  const fixedMis = Object.entries(progress.mis).filter(([, s]) => s === 'fixed').map(([k]) => k).filter((k) => pack.mis[k])
  const open = items.filter((m) => m.status === 'new').length

  return (
    <Screen>
      <TopBar title={t('Buku Silap', 'Buku Silap')} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 58px)' }}>
          <div className="mb-hero">
            <div className="mb-ico"><Notebook size={26} weight="duotone" /></div>
            <h1 className="h1" style={{ marginTop: 12 }}>{t('Your mistake book', 'Buku silap kamu')}</h1>
            <p className="muted" style={{ marginTop: 6 }}>{t('Every mistake is saved with the reason behind it. Tim brings each one back until it’s gone for good.', 'Setiap kesilapan disimpan bersama puncanya. Tim bawa semula setiap satu sehingga ia hilang sepenuhnya.')}</p>
          </div>
        </div>
        <div className="pad" style={{ marginTop: 16 }}>
          <Seg value={f} onChange={setF} options={[{ value: 'all', label: t('All', 'Semua') }, { value: 'open', label: t('To fix', 'Perlu dibaiki') }, { value: 'fixing', label: t('Re-checking', 'Disemak') }]} />
        </div>

        <div className="pad col gap-10" style={{ marginTop: 14 }}>
          <AnimatePresence initial={false}>
            {shown.map((m) => <MistakeCard key={m.qid} m={m} />)}
          </AnimatePresence>
          {shown.length === 0 && (
            <div className="empty">
              <TutorMark variant={mode === 'secondary' ? 'mark' : 'full'} size={mode === 'secondary' ? 50 : 90} mood="joy" />
              <p>{t('Nothing here. Clean page! ✨', 'Tiada apa-apa. Halaman bersih! ✨')}</p>
            </div>
          )}
        </div>

        {fixedMis.length > 0 && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Beaten for good', 'Sudah diatasi')}</h3>
              <span className="tiny faint">{fixedMis.length}</span>
            </div>
            <div className="pad col gap-8">
              {fixedMis.map((k) => (
                <div key={k} className="beaten"><ShieldCheck size={18} weight="fill" /><span>{tr(pack.mis[k].name, undefined, lang)}</span></div>
              ))}
            </div>
          </>
        )}
        <div style={{ height: 110 }} />
      </div>
      {open > 0 && (
        <div className="float-cta">
          <Btn kind="ink" block icon={<Play size={18} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'mistakes' }, 'up')}>{t(`Fix ${open} now · ~${open * 2} min`, `Baiki ${open} sekarang · ~${open * 2} min`)}</Btn>
        </div>
      )}
    </Screen>
  )
}

function MistakeCard({ m }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, mode } = useStore()
  const q = pack.questions[m.qid]
  const { tc } = useContentT(q.subj, q.id)
  const mis = m.mis ? pack.mis[m.mis] : null
  const days = Math.max(0, Math.round((Date.now() - m.at) / 86400000))
  const wrongOpt = m.mis ? q.options.find((o) => o.mis === m.mis) : null
  const st = m.status === 'new' ? 'open' : m.status === 'fixed' ? 'fixed' : 'fixing'
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className={cx('mb-card', st)}>
      <div className="row gap-10">
        <SubjBadge id={q.subj} size={32} radius={10} />
        <div className="grow">
          <div className="tiny faint" style={{ fontWeight: 700 }}>{tr(q.topic, undefined, lang)}{mode === 'secondary' && q.sp ? ` · ${q.sp}` : ''}</div>
          <div className="tiny faint">{days === 0 ? t('today', 'hari ini') : days === 1 ? t('yesterday', 'semalam') : t(`${days} days ago`, `${days} hari lalu`)}</div>
        </div>
        <span className={cx('mb-status', st)}>
          {st === 'open' ? <><Warning size={12} weight="fill" /> {t('To fix', 'Perlu dibaiki')}</> : st === 'fixing' ? <><ArrowsClockwise size={12} weight="bold" /> {t('Re-check Thu', 'Semak Khamis')}</> : <><ShieldCheck size={12} weight="fill" /> {t('Fixed', 'Dibaiki')}</>}
        </span>
      </div>
      <div className="mb-q">
        <span>{q.cp ? <MathRich text={tc(q.prompt)} upright={q.upright} /> : q.subj === 'mt' ? tc(q.prompt) : <Rich text={tc(q.prompt)} />}</span>
        {Array.isArray(q.math) && <FormulaCard math={q.math} tc={tc} />}
        {q.math && !Array.isArray(q.math) && <div className="mb-math"><MathText>{q.math}</MathText></div>}
      </div>
      {m.written && <div className="mb-wrong">
        <span className="tiny faint">{t('You wrote', 'Kamu tulis')}</span>
        <span className="mb-wrong-ans">{m.written}</span>
      </div>}
      {wrongOpt && (
        <div className="mb-wrong">
          <span className="tiny faint">{t('You wrote', 'Kamu tulis')}</span>
          <span className="mb-wrong-ans">{q.subj === 'km' ? <Rich text={tc(wrongOpt.text)} /> : <MathText>{tc(wrongOpt.text)}</MathText>}</span>
        </div>
      )}
      {mis && (
        <div className="mb-why">
          <b>{t('Why it happened', 'Kenapa ia berlaku')}</b>
          <span>{tr(mis.name, undefined, lang)}</span>
        </div>
      )}
      <div className="row gap-8" style={{ marginTop: 12 }}>
        {st === 'open' ? (
          <Btn kind="ink" size="sm" className="grow" icon={<Play size={15} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'single', qid: q.id }, 'up')}>{t('Fix it with Tim', 'Baiki dengan Tim')}</Btn>
        ) : (
          <div className="mb-next"><CalendarCheck size={15} weight="duotone" /> {t('Coming back in your session on Thursday', 'Akan muncul semula dalam sesi Khamis')}</div>
        )}
      </div>
    </motion.div>
  )
}

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Play, ShieldCheck, ArrowsClockwise, Warning } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Seg, Btn, Rich } from '../../components/ui.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { MathText } from '../../components/MathText.jsx'
import { TutorMark } from '../../components/Brand.jsx'
import { useContentT } from '../../components/Question.jsx'
import { cx } from '../../lib/util.js'

export function MistakeBook() {
  const nav = useNav()
  const t = useT()
  const { pack, progress, mode } = useStore()
  const ref = useRef(null)
  const [f, setF] = useState('all')
  const items = progress.mistakes.filter((m) => pack.questions[m.qid])
  const shown = items.filter((m) => f === 'all' || (f === 'open' ? m.status === 'new' : m.status !== 'new'))
  const open = items.filter((m) => m.status === 'new').length

  return (
    <Screen>
      <TopBar title="Buku Silap" scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 56px)' }}>
          <h1 className="h1">Buku Silap</h1>
        </div>
        <div className="pad" style={{ marginTop: 14 }}>
          <Seg value={f} onChange={setF} options={[{ value: 'all', label: t('All', 'Semua') }, { value: 'open', label: t('To fix', 'Baiki') }, { value: 'fixing', label: t('Checking', 'Semak') }]} />
        </div>

        <div className="pad col gap-10" style={{ marginTop: 14 }}>
          <AnimatePresence initial={false}>
            {shown.map((m) => <MistakeCard key={m.qid} m={m} />)}
          </AnimatePresence>
          {shown.length === 0 && (
            <div className="empty">
              <TutorMark variant={mode === 'secondary' ? 'mark' : 'full'} size={mode === 'secondary' ? 48 : 84} mood="joy" />
              <p>{t('All clear! ✨', 'Semua selesai! ✨')}</p>
            </div>
          )}
        </div>
        <div style={{ height: 110 }} />
      </div>
      {open > 0 && (
        <div className="float-cta">
          <Btn kind="ink" block icon={<Play size={18} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'mistakes' }, 'up')}>{t(`Fix ${open} now`, `Baiki ${open} sekarang`)}</Btn>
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
  const st = m.status === 'new' ? 'open' : m.status === 'fixed' ? 'fixed' : 'fixing'
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className={cx('mb-card', st)}>
      <div className="row gap-10">
        <SubjBadge id={q.subj} size={30} radius={9} />
        <div className="grow tiny faint" style={{ fontWeight: 700 }}>{tr(q.topic, undefined, lang)}</div>
        <span className={cx('mb-status', st)}>
          {st === 'open' ? <><Warning size={12} weight="fill" /> {t('To fix', 'Baiki')}</> : st === 'fixing' ? <><ArrowsClockwise size={12} weight="bold" /> {t('Checking', 'Semak')}</> : <><ShieldCheck size={12} weight="fill" /> {t('Fixed', 'Selesai')}</>}
        </span>
      </div>
      <div className="mb-q">
        <span><Rich text={tc(q.prompt)} /></span>
        {q.math && <div className="mb-math"><MathText>{q.math}</MathText></div>}
      </div>
      {mis && (
        <div className="mb-why">
          <span>{tr(mis.name, undefined, lang)}</span>
        </div>
      )}
      {st === 'open' && (
        <div style={{ marginTop: 10 }}>
          <Btn kind="ink" size="sm" block icon={<Play size={15} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'single', qid: q.id }, 'up')}>{t('Fix now', 'Baiki sekarang')}</Btn>
        </div>
      )}
    </motion.div>
  )
}

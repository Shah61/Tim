import { useState } from 'react'
import { motion } from 'motion/react'
import { MagnifyingGlass, Camera, Notebook } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Bar } from '../../components/ui.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { TutorMark } from '../../components/Brand.jsx'
import { Stagger, Pop } from '../../components/fx.jsx'
import { SUBJECTS } from '../../data/curriculum.js'
import { SyllabusLink } from './Syllabus.jsx'
import { forStudent } from '../../lib/forms.js'

export function Learn() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode, state } = useStore()
  const [q, setQ] = useState('')
  const kid = mode !== 'secondary'
  const tunas = mode === 'tunas'
  const match = (s) => !q || tr(SUBJECTS[s.id].name, undefined, lang).toLowerCase().includes(q.toLowerCase()) || s.topics.some((x) => tr(x.name, undefined, lang).toLowerCase().includes(q.toLowerCase()))
  const subjects = pack.subjects.filter(match)
  const openMistakes = progress.mistakes.filter((m) => m.status !== 'fixed').length

  return (
    <Screen>
      <div className="scroll">
        <motion.div className="pad tab-head" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="h1">{tunas ? t('What shall we learn?', 'Nak belajar apa?') : t('Learn', 'Belajar')}</h1>
        </motion.div>

        {!tunas && (
          <motion.div className="pad" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <div className="search">
              <MagnifyingGlass size={18} weight="bold" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search a subject or topic', 'Cari subjek atau topik')} />
            </div>
          </motion.div>
        )}

        {!q && (
          <Stagger className="pad learn2-tools" delay={0.08}>
            <Pop className="tool2 snap" onClick={() => nav.push('TutorChat', { photo: true }, 'up')}>
              <span className="tool2-ico"><Camera size={24} weight="fill" /></span>
              <div>
                <b>{t('Snap a question', 'Tangkap soalan')}</b>
                <span>{t('Stuck on homework?', 'Tersekat kerja rumah?')}</span>
              </div>
              <span className="tool2-deco">📸</span>
            </Pop>
            <Pop className="tool2 book" onClick={() => nav.push('MistakeBook')}>
              <span className="tool2-ico"><Notebook size={24} weight="fill" color="var(--coral)" /></span>
              <div>
                <b>{t('My mistakes', 'Kesilapan saya')}</b>
                <span>{openMistakes ? t(`${openMistakes} to fix`, `${openMistakes} untuk dibaiki`) : t('All clear!', 'Semua selesai!')}</span>
              </div>
              {openMistakes > 0 && <i className="todo-badge">{openMistakes}</i>}
              <span className="tool2-deco">📒</span>
            </Pop>
          </Stagger>
        )}

        {!q && (
          <motion.div className="pad" style={{ marginTop: 12 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
            <SyllabusLink />
          </motion.div>
        )}

        <div className="pad sec-title">{q ? t('Results', 'Hasil') : t('My subjects', 'Subjek saya')}</div>

        <Stagger className="pad subj-grid" delay={0.15} gap={0.05}>
          {subjects.map((s) => {
            const S = SUBJECTS[s.id]
            return (
              <Pop as="button" type="button" key={s.id} className="subj-tile" style={{ '--s': S.soft }} onClick={() => nav.push('Subject', { id: s.id })}>
                <motion.span style={{ display: 'inline-flex', width: 'fit-content' }} whileTap={{ rotate: [0, -14, 12, 0], scale: 1.1 }}>
                  <SubjBadge id={s.id} size={46} radius={15} />
                </motion.span>
                {s.mustPass && !tunas && <span className="st-flag">{t('Must pass', 'Wajib lulus')}</span>}
                <b>{tr(S.name, undefined, lang)}</b>
                {!tunas && <span className="st-now">{t('Now:', 'Kini:')} {tr(forStudent(s, state.profile).current, undefined, lang)}</span>}
                <div className="st-foot">
                  <Bar value={s.mastery} className="thin" color={S.color} delay={0.3} />
                  <span className="st-pct num">{s.grade ? s.grade.now : s.mastery + '%'}</span>
                </div>
              </Pop>
            )
          })}
        </Stagger>
        {subjects.length === 0 && (
          <div className="empty">
            <TutorMark variant={kid ? 'full' : 'mark'} size={kid ? 80 : 48} mood="think" />
            <p>{t('Nothing found. Try “algebra” or “Sejarah”.', 'Tiada hasil. Cuba “algebra” atau “Sejarah”.')}</p>
          </div>
        )}
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

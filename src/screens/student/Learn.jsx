import { useState } from 'react'
import { motion } from 'motion/react'
import { MagnifyingGlass, Camera, Notebook, TreeStructure, CaretRight, CheckCircle, X } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Bar, Seg, Tap } from '../../components/ui.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { TutorMark } from '../../components/Brand.jsx'
import { Stagger, Pop } from '../../components/fx.jsx'
import { SUBJECTS } from '../../data/curriculum.js'
import { SyllabusLink } from './Syllabus.jsx'
import { cx } from '../../lib/util.js'

/* The Learn tab. A pack built around Kimia (SPM) gets the Kimia chapter list,
   with the Form 4 / Form 5 filter and topic search; every other pack gets the
   subject grid. */
export function Learn() {
  const { pack } = useStore()
  return pack.subjects.some((s) => s.id === 'km') ? <KimiaLearn /> : <SubjectsLearn />
}

function SubjectsLearn() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode } = useStore()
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
                {!tunas && <span className="st-now">{t('Now:', 'Kini:')} {tr(s.current, undefined, lang)}</span>}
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

function KimiaLearn() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, actions } = useStore()
  const [q, setQ] = useState('')
  const [formFilter, setFormFilter] = useState('4')

  const kimia = pack.subjects.find((s) => s.id === 'km') || pack.subjects[0]
  const S = SUBJECTS[kimia.id]

  const needle = q.trim().toLowerCase()
  const matchSp = (sp) =>
    needle &&
    (sp.code.toLowerCase().includes(needle) ||
      sp.name.en.toLowerCase().includes(needle) ||
      sp.name.ms.toLowerCase().includes(needle))

  const matchChapter = (ch) => {
    if (!needle && formFilter !== 'all' && String(ch.form) !== formFilter) return false
    if (!needle) return true
    return (
      ch.name.en.toLowerCase().includes(needle) ||
      ch.name.ms.toLowerCase().includes(needle) ||
      `bab ${ch.ch}`.includes(needle) ||
      `ch ${ch.ch}`.includes(needle) ||
      ch.sps?.some(matchSp)
    )
  }

  const filtered = kimia.topics.filter(matchChapter)
  const forms = formFilter === 'all' || needle ? [4, 5] : [Number(formFilter)]

  return (
    <Screen>
      <div className="scroll">
        <motion.div className="pad tab-head" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ paddingBottom: 10 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <h1 className="h1" style={{ margin: 0 }}>Kimia</h1>
            <div className="row gap-8">
              <button className="map-pill" onClick={() => nav.push('Subject', { id: 'km', view: 'map' })}>
                <TreeStructure size={15} weight="bold" /> {t('Map', 'Peta')}
              </button>
              <div style={{ width: 96 }}>
                <Seg value={lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pad">
          <div className="search">
            <MagnifyingGlass size={18} weight="bold" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('Search topic…', 'Cari topik…')}
            />
            {q && (
              <button onClick={() => setQ('')} aria-label="Clear" style={{ color: 'var(--ink-3)', display: 'grid', placeItems: 'center' }}>
                <X size={16} weight="bold" />
              </button>
            )}
          </div>
        </div>

        {!needle && (
          <div className="pad" style={{ marginTop: 12 }}>
            <Seg
              value={formFilter}
              onChange={setFormFilter}
              options={[
                { value: '4', label: t('Form 4 (8)', 'Ting. 4 (8)') },
                { value: '5', label: t('Form 5 (5)', 'Ting. 5 (5)') },
                { value: 'all', label: t('All (13)', 'Semua (13)') },
              ]}
            />
          </div>
        )}

        <div className="pad" style={{ marginTop: 14 }}>
          {forms.map((fm) => {
            const list = filtered.filter((c) => c.form === fm)
            if (!list.length) return null
            return (
              <div key={fm} className="simple-form-group">
                {(formFilter === 'all' || needle) && (
                  <div className="simple-form-lbl">{t(`Form ${fm}`, `Tingkatan ${fm}`)}</div>
                )}
                <div className="simple-ch-list">
                  {list.map((ch) => {
                    const hits = needle ? ch.sps.filter(matchSp) : []
                    return (
                      <Tap
                        key={ch.id}
                        className={cx('simple-ch-row', ch.status)}
                        onClick={() => nav.push('Topic', { subj: kimia.id, topicId: ch.id })}
                      >
                        <span className="simple-ch-num num" style={ch.status === 'done' ? undefined : { background: S.soft, color: S.color }}>
                          {ch.status === 'done' ? <CheckCircle size={19} weight="fill" /> : ch.ch}
                        </span>
                        <div className="grow" style={{ minWidth: 0 }}>
                          <div className="simple-ch-name">{tr(ch.name, undefined, lang)}</div>
                          <div className="row gap-8" style={{ marginTop: 6 }}>
                            <Bar value={ch.mastery} className="thin grow" color={ch.status === 'gap' ? 'var(--coral)' : S.color} />
                            <span className="tiny faint num" style={{ fontWeight: 700 }}>
                              {ch.sps.length} {t('topics', 'topik')}
                            </span>
                          </div>
                          {hits.length > 0 && (
                            <div className="simple-hits">
                              {hits.slice(0, 3).map((sp) => (
                                <span key={sp.code} className="simple-hit">
                                  <b className="num">{sp.code}</b> {tr(sp.name, undefined, lang)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <CaretRight size={16} weight="bold" className="faint" />
                      </Tap>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="empty">
            <TutorMark variant="mark" size={44} mood="think" />
            <p>{t('No topic found.', 'Tiada topik dijumpai.')}</p>
          </div>
        )}
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

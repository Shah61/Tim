import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { CaretRight, Play, ImageSquare, Shuffle, BookOpenText, MathOperations } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Tap, Bar, Btn } from '../../components/ui.jsx'
import { useContentT } from '../../components/Question.jsx'
import { figFor } from '../../components/Figure.jsx'
import { YEARS, AREAS, chapterById, yearName } from '../../data/maths/syllabus.js'
import { useYear, bankCountFor, countFor, yearCount, totalCount } from '../../data/maths/index.js'
import { form3Practice } from '../../data/maths/form3/index.js'
import { cx } from '../../lib/util.js'

const BASE = import.meta.env.BASE_URL
export const AREA_COLOR = { no: 'var(--jade-3)', mg: 'var(--lilac)', ra: 'var(--coral)', sp: 'var(--sky)', dm: 'var(--kunyit)' }
const AREA_SOFT = { no: 'var(--good-soft)', mg: 'var(--lilac-soft)', ra: 'var(--coral-soft)', sp: 'var(--sky-soft)', dm: 'var(--kunyit-soft)' }

const ownYearId = (profile) => (profile ? (profile.level === 'primary' ? 'T' : 'F') + profile.year : 'F1')

/** The whole Mathematics syllabus, Tahun 1 → Tingkatan 5, chapter by chapter. */
export function Syllabus({ year }) {
  const t = useT()
  const lang = useLang()
  const nav = useNav()
  const { state, progress } = useStore()
  const ref = useRef(null)
  const chipsRef = useRef(null)
  const [yid, setYid] = useState(year || ownYearId(state.profile))
  const y = YEARS.find((x) => x.id === yid) || YEARS[0]
  const [nq, nf] = yearCount(y.id)
  const yl = useYear(y.id) // start fetching while the student reads the list
  const kb = useMemo(() => (yl || []).filter((q) => q.kbat).map((q) => q.id), [yl])

  useEffect(() => {
    const el = chipsRef.current?.querySelector('.on')
    el?.scrollIntoView?.({ block: 'nearest', inline: 'center' })
  }, [yid])

  return (
    <Screen>
      <TopBar title={t('Maths syllabus', 'Sukatan Matematik')} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 58px)' }}>
          <div className="eyebrow">KSSR · KSSM</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{t('Mathematics, Year 1 to Form 5', 'Matematik, Tahun 1 hingga Tingkatan 5')}</h1>
          <p className="small faint" style={{ marginTop: 6 }}>{t('Every chapter from the Ministry’s syllabus, with questions and diagrams for each.', 'Setiap bab daripada DSKP KPM, dengan soalan dan rajah untuk setiap satu.')}</p>
        </div>

        <div className="syl-years" ref={chipsRef} role="tablist" aria-label={t('School year', 'Tahun persekolahan')}>
          {YEARS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === yid} className={cx('syl-year', x.level, x.id === yid && 'on')} onClick={() => setYid(x.id)}>
              {yearName(x, lang)}
              {x.id === ownYearId(state.profile) && <i className="syl-me" aria-label={t('your year', 'tahun kamu')} />}
            </button>
          ))}
        </div>

        <div className="pad syl-sum">
          <span className="chip xs ghost">{y.curriculum}{y.curriculum === 'KSSR' ? ' (Semakan 2017)' : ''}</span>
          <span className="tiny faint">{t(`${y.chapters.length} chapters · ${nq} questions · ${nf} diagrams`, `${y.chapters.length} bab · ${nq} soalan · ${nf} rajah`)}</span>
        </div>

        {y.id === 'T1' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="jade" block icon={<Play weight="fill" size={20} />} onClick={() => nav.push('YearOne')}>
            {t('Play Year 1 Maths', 'Jom main Matematik Tahun 1')}
          </Btn>
        </div>}
        {y.id === 'T2' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="jade" block icon={<Play weight="fill" size={20} />} onClick={() => nav.push('YearTwo')}>
            {t('Play Year 2 Maths', 'Jom main Matematik Tahun 2')}
          </Btn>
        </div>}
        {y.id === 'T3' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="jade" block icon={<Play weight="fill" size={20} />} onClick={() => nav.push('YearThree')}>
            {t('Play Year 3 Maths', 'Jom main Matematik Tahun 3')}
          </Btn>
        </div>}
        {y.id === 'T4' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="ink" block icon={<Play weight="fill" size={18} />} onClick={() => nav.push('YearFour')}>
            {t('Open Year 4 Mathematics Studio', 'Buka Studio Matematik Tahun 4')}
          </Btn>
        </div>}
        {y.id === 'T5' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="ink" block icon={<Play weight="fill" size={18} />} onClick={() => nav.push('YearFive')}>
            {t('Open Year 5 Mathematics Studio', 'Buka Studio Matematik Tahun 5')}
          </Btn>
        </div>}
        {y.id === 'T6' && <div className="pad" style={{ marginBottom: 12 }}>
          <Btn kind="ink" block icon={<Play weight="fill" size={18} />} onClick={() => nav.push('YearSix')}>
            {t('Open Year 6 Mathematics Studio', 'Buka Studio Matematik Tahun 6')}
          </Btn>
        </div>}
        <div className="pad" style={{ marginBottom: 12 }}>
          <KbatCard n={kb.length} loading={!yl} onClick={() => kb.length && nav.push('Practice', { mode: 'topic', qids: kb, title: t('KBAT questions', 'Soalan KBAT') }, 'up')} />
        </div>

        <motion.div key={y.id} className="pad syl-list" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {y.chapters.map((c) => {
            const [n, f] = countFor(c.id)
            const v = progress?.skills[`mt.${y.id}.${c.n}`]
            return (
              <Tap key={c.id} className="syl-ch" onClick={() => y.id === 'T1'
                ? nav.push('YearOne', { chapter: c.n }) : y.id === 'T2'
                ? nav.push('YearTwo', { chapter: c.n }) : y.id === 'T3'
                ? nav.push('YearThree', { chapter: c.n }) : y.id === 'T4'
                ? nav.push('YearFour', { chapter: c.n }) : y.id === 'T5'
                ? nav.push('YearFive', { chapter: c.n }) : y.id === 'T6'
                ? nav.push('YearSix', { chapter: c.n }) : form3Practice(c.id)
                ? nav.push('Topic', { subj: 'mt', topicId: c.id })
                : nav.push('SyllabusChapter', { id: c.id })} style={{ '--a': AREA_COLOR[c.area], '--as': AREA_SOFT[c.area] }}>
                <span className="syl-n num">{c.n}</span>
                <div className="grow">
                  <div className="syl-name">{tr(c.name, undefined, lang)}</div>
                  <div className="syl-meta">
                    <span className="syl-area">{tr(AREAS[c.area], undefined, lang)}</span>
                    <span>{t(`${n} questions`, `${n} soalan`)}{f ? <> · <ImageSquare size={12} weight="bold" /> {f}</> : null}</span>
                  </div>
                  {v != null && <Bar value={v} className="thin" color={AREA_COLOR[c.area]} />}
                </div>
                <CaretRight size={16} weight="bold" className="faint" />
              </Tap>
            )
          })}
        </motion.div>
        <div style={{ height: 40 }} />
      </div>
    </Screen>
  )
}

/** One chapter: its content standards, its diagrams, and practice. */
export function SyllabusChapter({ id }) {
  const t = useT()
  const lang = useLang()
  const nav = useNav()
  const { progress } = useStore()
  const { cl } = useContentT('mt')
  const ref = useRef(null)
  const c = chapterById(id)
  const y = YEARS.find((x) => x.id === c.yearId)
  const list = useYear(y.id)
  const qs = useMemo(() => (list || []).filter((q) => q.id.startsWith(id + '-')), [list, id])
  // one tile per picture: questions that share a figure are practised together
  const figs = useMemo(() => {
    const by = new Map()
    qs.forEach((q) => {
      const f = figFor(q)
      if (!f) return
      if (!by.has(f.key)) by.set(f.key, { f, sp: q.sp, ids: [] })
      by.get(f.key).ids.push(q.id)
    })
    return [...by.values()]
  }, [qs])
  const [n] = bankCountFor(id)
  const kq = qs.filter((q) => q.kbat).map((q) => q.id)
  const skill = `mt.${y.id}.${c.n}`
  const v = progress?.skills[skill] ?? 0
  const practise = (ids, title) => ids.length && nav.push('Practice', { mode: 'topic', qids: ids, title }, 'up')
  const mixed = () => practise([...qs].sort(() => Math.random() - 0.5).slice(0, 8).map((q) => q.id), c.name)

  return (
    <Screen>
      <TopBar title={tr(c.name, undefined, lang)} scrollRef={ref} />
      <div className="scroll" ref={ref} style={{ '--a': AREA_COLOR[c.area], '--as': AREA_SOFT[c.area] }}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 58px)' }}>
          <div className="eyebrow" style={{ color: 'var(--a)' }}>{yearName(y, lang)} · {t('Chapter', 'Bab')} {c.n} · {tr(AREAS[c.area], undefined, lang)}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{tr(c.name, undefined, lang)}</h1>
          <div className="row gap-8" style={{ marginTop: 12 }}>
            <Bar value={v} className="thin grow" color="var(--a)" />
            <span className="tiny faint num">{v}%</span>
          </div>
        </div>

        <div className="pad syl-go">
          <Btn kind="ink" block icon={<Play size={18} weight="fill" />} disabled={!qs.length} onClick={() => practise(qs.map((q) => q.id), c.name)}>
            {list ? t(`Practise all ${qs.length}`, `Latih semua ${qs.length}`) : t('Loading questions…', 'Memuatkan soalan…')}
          </Btn>
          {qs.length > 8 && <Btn kind="ghost" icon={<Shuffle size={18} weight="bold" />} onClick={mixed}>{t('Quick 8', 'Pantas 8')}</Btn>}
        </div>
        {kq.length > 0 && (
          <div className="pad" style={{ marginTop: 12 }}>
            <KbatCard n={kq.length} onClick={() => practise(kq, c.name)} />
          </div>
        )}

        {figs.length > 0 && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Diagrams', 'Rajah')}</h3>
              <span className="tiny faint">{t('Tap one to try it', 'Ketik untuk mencuba')}</span>
            </div>
            <div className="syl-figs">
              {figs.map(({ f, sp, ids }, i) => (
                <motion.button key={f.key} className="syl-fig" onClick={() => practise(ids, c.name)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 6) * 0.04 }}
                  aria-label={t(`Diagram, ${ids.length} question${ids.length > 1 ? 's' : ''}`, `Rajah, ${ids.length} soalan`)}>
                  <img src={`${BASE}fig/${f.key}${cl === 'ms' && f.ms ? '.ms' : ''}.webp`} width={f.w} height={f.h} alt="" loading="lazy" decoding="async" />
                  <span className="syl-fig-sk num">{sp?.replace('SK ', '')}{ids.length > 1 ? ` · ${ids.length}` : ''}</span>
                </motion.button>
              ))}
            </div>
          </>
        )}

        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('Content standards', 'Standard kandungan')}</h3>
          <span className="tiny faint">{y.curriculum} · {t(`${n} questions`, `${n} soalan`)}</span>
        </div>
        <div className="pad">
          <div className="card sp-list">
            {c.sks.map((sk) => {
              const ids = qs.filter((q) => q.sp === `SK ${sk.code}`).map((q) => q.id)
              return (
                <Tap key={sk.code} className={cx('sp-row', 'syl-sk', !ids.length && 'syl-none')} onClick={() => practise(ids, sk.name)}>
                  <span className="sp-code num">{sk.code}</span>
                  <div className="grow">
                    <div className="sp-name">{tr(sk.name, undefined, lang)}</div>
                    <div className="tiny faint" style={{ marginTop: 3 }}>
                      {ids.length ? t(`${ids.length} question${ids.length > 1 ? 's' : ''}`, `${ids.length} soalan`) : list ? t('Covered in class', 'Dibincang di dalam kelas') : '…'}
                    </div>
                  </div>
                  {ids.length > 0 && <Play size={14} weight="fill" className="faint" />}
                </Tap>
              )
            })}
          </div>
        </div>

        <div className="pad" style={{ marginTop: 18 }}>
          <Tap className="syl-ask" onClick={() => nav.push('TutorChat', { prompt: t(`Help me understand ${tr(c.name, undefined, 'en')}`, `Bantu saya faham ${tr(c.name, undefined, 'ms')}`) }, 'up')}>
            <BookOpenText size={20} weight="duotone" />
            <span className="grow">{t('Ask Tim to explain this chapter', 'Minta Tim terangkan bab ini')}</span>
            <CaretRight size={14} weight="bold" />
          </Tap>
        </div>
        <div style={{ height: 40 }} />
      </div>
    </Screen>
  )
}

/** KBAT: long questions to read carefully, with traps for the careless reader. */
function KbatCard({ n, loading, onClick }) {
  const t = useT()
  return (
    <Tap className="syl-kbat" onClick={onClick}>
      <span className="syl-kbat-i"><BookOpenText size={20} weight="fill" /></span>
      <div className="grow">
        <div className="syl-kbat-t">{t('KBAT · read carefully', 'KBAT · baca dengan teliti')}</div>
        <div className="tiny faint">
          {loading ? '…' : n === 1 ? t('1 long question. One missed line changes the answer.', '1 soalan panjang. Satu baris terlepas mengubah jawapan.') : t(`${n} long questions. One missed line changes the answer.`, `${n} soalan panjang. Satu baris terlepas mengubah jawapan.`)}
        </div>
      </div>
      <Play size={14} weight="fill" className="faint" />
    </Tap>
  )
}

/** The way in: a card on Learn and on the Maths subject page. */
export function SyllabusLink() {
  const t = useT()
  const nav = useNav()
  const [n, f] = totalCount()
  return (
    <Tap className="syl-link" onClick={() => nav.push('Syllabus')}>
      <span className="syl-link-ico"><MathOperations size={22} weight="bold" /></span>
      <div className="grow">
        <b>{t('Maths syllabus · Year 1 to Form 5', 'Sukatan Matematik · Tahun 1 hingga Tingkatan 5')}</b>
        <span>{t(`${n} questions · ${f} diagrams · every chapter`, `${n} soalan · ${f} rajah · setiap bab`)}</span>
      </div>
      <CaretRight size={16} weight="bold" />
    </Tap>
  )
}

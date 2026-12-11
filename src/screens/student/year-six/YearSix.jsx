import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, CaretRight, Check, CheckCircle, Lightbulb, Play, Pause, SpeakerHigh, BookOpen, ChalkboardTeacher } from '@phosphor-icons/react'
import { useReducedMotion } from 'motion/react'
import { Screen, useNav } from '../../../lib/nav.jsx'
import { useStore } from '../../../lib/store.jsx'
import { useT, useLang } from '../../../lib/i18n.js'
import { canSpeak, speak, stopSpeaking } from '../../../lib/speech.js'
import { useYear } from '../../../data/maths/index.js'
import { chapterById } from '../../../data/maths/syllabus.js'
import { tasksFor, activities } from './activities.js'
import { Board } from './Boards.jsx'
import { initial, solved, example } from './model.js'
import '../year-four/year-four.css'

const names = [
  ['Whole Numbers & Operations', 'Nombor Bulat & Operasi Asas'],
  ['Fractions, Decimals & %', 'Pecahan, Perpuluhan & %'],
  ['Money', 'Wang'],
  ['Time', 'Masa dan Waktu'],
  ['Measurement', 'Ukuran dan Sukatan'],
  ['Space', 'Ruang'],
  ['Coordinates, Ratio & Proportion', 'Koordinat, Nisbah & Kadaran'],
  ['Data Handling & Likelihood', 'Pengurusan Data & Kebolehjadian'],
]

function Header({ title, done, total }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { actions } = useStore()
  return (
    <div className="y4-head">
      <button className="y4-iconbtn" onClick={() => nav.pop()} aria-label={t('Back', 'Kembali')}><ArrowLeft size={20} weight="bold" /></button>
      <strong>{title}</strong>
      {done != null && <span className="y4-pill">{done}/{total}</span>}
      <button className="y4-iconbtn" onClick={() => actions.setLang(lang === 'en' ? 'ms' : 'en')}>{t('BM', 'EN')}</button>
    </div>
  )
}

function Studio({ stars }) {
  const t = useT()
  const nav = useNav()
  const next = activities.find((a) => !stars[a.id])
  const chapter = next ? Number(next.sk[0]) : 1
  const count = activities.filter((a) => stars[a.id]).length
  const pct = Math.round((count / activities.length) * 100)
  return (
    <>
      <Header title={t('Year 6 Mathematics', 'Matematik Tahun 6')} done={count} total={activities.length} />
      <section className="y4-hero" style={{ background: 'linear-gradient(135deg, #111827 0%, #065f46 100%)' }}>
        <span className="y4-eyebrow">KSSR · {t('Year 6 Exam Prep', 'Persediaan Tahun 6')}</span>
        <h1>{next ? t('Master primary mathematics', 'Kuasai matematik sekolah rendah') : t('Year 6 complete!', 'Tahun 6 selesai!')}</h1>
        <p>{next ? `${next.sk} · ${t(next.title)}` : t('Ready for Form 1!', 'Sedia ke Tingkatan 1!')}</p>
        <div className="y4-bar"><i style={{ width: `${pct}%` }} /></div>
        <button className="y4-cta" onClick={() => nav.push('YearSix', { chapter, activity: next?.id || activities[0].id })}>
          <Play weight="fill" />{next ? (count ? t('Continue practice', 'Teruskan latihan') : t('Start Chapter 1', 'Mula Bab 1')) : t('Review from start', 'Ulang kaji semula')}
        </button>
      </section>

      <div className="y4-sec">
        <h2>{t('Chapters', 'Bab')}</h2>
        <span>{pct}% {t('completed', 'selesai')}</span>
      </div>
      <div className="y4-list">
        {names.map((name, i) => {
          const set = tasksFor(i + 1)
          const done = set.filter((a) => stars[a.id]).length
          const allDone = done === set.length
          return (
            <button key={i} className={'y4-row' + (allDone ? ' won' : '')} onClick={() => nav.push('YearSix', { chapter: i + 1 })}>
              <span className="y4-num">{allDone ? <Check size={18} weight="bold" /> : i + 1}</span>
              <div className="y4-row-body">
                <strong>{t(name)}</strong>
                <small>{done} / {set.length} {t('skills completed', 'kemahiran selesai')}</small>
              </div>
              <CaretRight size={16} weight="bold" color="#6c8580" />
            </button>
          )
        })}
      </div>
      <button className="y4-link" onClick={() => (nav.stack.at(-2)?.name === 'Syllabus' ? nav.pop() : nav.push('Syllabus', { year: 'T6' }))}>
        <BookOpen size={18} />{t('All school years', 'Semua tahun persekolahan')}<CaretRight size={16} />
      </button>
    </>
  )
}

function Chapter({ chapter, stars }) {
  const nav = useNav()
  const t = useT()
  const set = tasksFor(chapter)
  const count = set.filter((a) => stars[a.id]).length
  const id = 'T6-' + chapter
  const questions = useYear('T6')
  const qids = (questions || []).filter((q) => q.id.startsWith(id + '-')).map((q) => q.id)
  const title = chapterById(id).name
  const allTopics = () => (nav.stack.at(-2)?.name === 'Syllabus' ? nav.replace('YearSix') : nav.pop())

  return (
    <>
      <Header title={t('Chapter ', 'Bab ') + chapter} done={count} total={set.length} />
      <section className="y4-hero" style={{ background: 'linear-gradient(135deg, #111827 0%, #065f46 100%)' }}>
        <span className="y4-eyebrow">{t('Year 6 · Chapter ', 'Tahun 6 · Bab ') + chapter}</span>
        <h1>{t(title)}</h1>
        <p>{t(`${set.length} interactive skills · ${qids.length || '…'} exam-style questions`, `${set.length} kemahiran interaktif · ${qids.length || '…'} soalan latihan`)}</p>
        <button className="y4-cta wide" disabled={!qids.length} onClick={() => nav.push('Practice', { mode: 'topic', qids, title }, 'up')}>
          <BookOpen weight="fill" />{qids.length ? t('Practise · ' + qids.length + ' questions', 'Latihan · ' + qids.length + ' soalan') : t('Loading…', 'Memuatkan…')}<ArrowRight weight="bold" />
        </button>
      </section>

      <div className="y4-sec">
        <h2>{t('Interactive workbook', 'Buku kerja interaktif')}</h2>
        <span>{count} / {set.length}</span>
      </div>
      <div className="y4-list">
        {set.map((a, i) => (
          <button key={a.id} className={'y4-row' + (stars[a.id] ? ' won' : '')} onClick={() => nav.push('YearSix', { chapter, activity: a.id })}>
            <span className="y4-num">{stars[a.id] ? <Check size={16} weight="bold" /> : i + 1}</span>
            <div className="y4-row-body">
              <strong>{t(a.title)}</strong>
              <small>SP {a.sk}</small>
            </div>
            <CaretRight size={16} weight="bold" color="#6c8580" />
          </button>
        ))}
      </div>
      <button className="y4-link" onClick={() => nav.push('SyllabusChapter', { id })}><BookOpen size={18} />{t('Learning standards & diagrams', 'Standard pembelajaran & rajah')}<CaretRight size={16} /></button>
      <button className="y4-link" onClick={allTopics}>{t('All eight chapters', 'Semua lapan bab')}<CaretRight size={16} /></button>
    </>
  )
}

function Activity({ a, chapter, stars }) {
  const t = useT()
  const lang = useLang()
  const nav = useNav()
  const reduce = useReducedMotion()
  const { actions } = useStore()
  const set = tasksFor(chapter)
  const ix = set.indexOf(a)
  const [v, setV] = useState(() => initial(a))
  const [feedback, setFeedback] = useState('')
  const [frame, setFrame] = useState(null)
  const [playing, setPlaying] = useState(false)
  const frames = example(a)
  const demo = frame !== null
  const end = frame === frames.length
  const done = feedback === 'win'
  const help = feedback === 'hint' || feedback === 'retry'
  const footer = useRef(null)
  const ask = t(a.ask)
  const message = done || end ? t(a.why) : help || demo ? t(a.hint) : ''
  const show = (n) => { setFrame(n); setPlaying(!reduce && n === 0) }

  useEffect(() => {
    if (!playing || end) return
    const timer = setTimeout(() => setFrame((f) => f + 1), 950)
    return () => clearTimeout(timer)
  }, [playing, frame, end])
  useEffect(() => () => stopSpeaking(), [lang])
  useEffect(() => {
    if (done || help || demo) footer.current?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'instant' : 'smooth' })
  }, [feedback, demo, end]) // eslint-disable-line

  const change = (next) => { setV(next); setFeedback('') }
  const reset = () => { stopSpeaking(); show(null); change(initial(a)) }
  const check = () => {
    if (!solved(a, v)) return setFeedback('retry')
    setFeedback('win')
    actions.finishYearSixActivity(a.id)
  }
  const next = set[ix + 1] || set.find((item) => !stars[item.id])
  const goNext = () => {
    if (next) nav.replace('YearSix', { chapter, activity: next.id }, 'fade')
    else if (nav.stack.at(-2)?.params.chapter === chapter) nav.pop()
    else nav.replace('YearSix', { chapter }, 'fade')
  }

  return (
    <>
      <Header title={`${t('Ch', 'Bab')} ${chapter} · SP ${a.sk}`} />
      <div className="y4-prog" aria-label={`${ix + 1} / ${set.length}`}>
        {set.map((item, i) => <i key={item.id} className={i === ix ? 'active' : stars[item.id] ? 'won' : ''} />)}
      </div>
      <div className="y4-q">
        <h1>{ask}</h1>
        {canSpeak() && <button className="y4-iconbtn" aria-label={t('Read aloud', 'Bacakan')} onClick={() => speak([ask, message].join(' '), lang, { rate: 0.95 })}><SpeakerHigh size={20} weight="fill" /></button>}
      </div>
      <div className="y4-board" inert={demo || done ? '' : undefined}>
        <Board a={a} t={t} v={demo ? (frame ? frames[frame - 1] : initial(a)) : v} change={change} miss={() => setFeedback('retry')} />
      </div>
      <div ref={footer} className="y4-footer">
        <div aria-live="polite">
          {message && (
            <div className={'y4-fb' + (done ? ' yay' : '')}>
              {done ? <CheckCircle size={22} weight="fill" color="#047857" /> : demo ? <ChalkboardTeacher size={22} weight="fill" color="#111827" /> : <Lightbulb size={22} weight="fill" color="#d97706" />}
              <div>
                <strong>{done ? t('Correct!', 'Betul!') : end ? t('Worked solution', 'Jalan kerja') : demo ? t('Step-by-step', 'Langkah demi langkah') : feedback === 'retry' ? t('Check your working', 'Semak semula') : t('Hint', 'Petunjuk')}</strong>
                <p>{message}</p>
              </div>
            </div>
          )}
        </div>
        {demo ? (
          <div className="y4-actions">
            {!end && <button onClick={() => setPlaying(!playing)}>{playing ? <Pause weight="fill" /> : <Play weight="fill" />}</button>}
            {end ? <button onClick={() => show(0)}><ArrowCounterClockwise />{t('Replay', 'Ulang')}</button> : <button onClick={() => { setPlaying(false); setFrame(frame + 1) }}>{frame}/{frames.length}<ArrowRight /></button>}
            <button className="primary" onClick={reset}>{t('Try myself', 'Cuba sendiri')}</button>
          </div>
        ) : done ? (
          <div className="y4-actions">
            <button onClick={reset}><ArrowCounterClockwise />{t('Retry', 'Ulang')}</button>
            <button className="primary" onClick={goNext}>{next ? t('Next skill', 'Seterusnya') : t('Done', 'Selesai')}<ArrowRight weight="bold" /></button>
          </div>
        ) : (
          <div className="y4-actions">
            <button onClick={reset} aria-label={t('Reset', 'Set semula')}><ArrowCounterClockwise weight="bold" /></button>
            <button onClick={() => (help ? show(0) : setFeedback('hint'))}>{help ? <ChalkboardTeacher weight="fill" /> : <Lightbulb weight="fill" />}{help ? t('Worked step', 'Tunjuk langkah') : t('Hint', 'Petunjuk')}</button>
            <button className="primary" onClick={check}><CheckCircle weight="fill" />{t('Check', 'Semak')}</button>
          </div>
        )}
      </div>
    </>
  )
}

export function YearSix({ chapter, activity }) {
  const { progress } = useStore()
  const stars = progress?.yearSixStars || {}
  const a = activities.find((x) => x.id === activity)
  return (
    <Screen className="y4">
      <div className="scroll">
        <div className="y4-body">
          {a ? <Activity key={a.id} a={a} stars={stars} chapter={chapter} /> : chapter ? <Chapter chapter={chapter} stars={stars} /> : <Studio stars={stars} />}
        </div>
      </div>
    </Screen>
  )
}

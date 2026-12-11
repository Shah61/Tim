import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, CaretRight, Check, CheckCircle, Lightbulb, Play, SpeakerHigh, Star, BookOpen, Pause } from '@phosphor-icons/react'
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
import { Badge3, Pip, tones } from './Art.jsx'
import '../year-one/year-one.css'
import '../year-two/year-two.css'
import './year-three.css'

const names = [
  ['Numbers to 10 000', 'Nombor hingga 10 000'],
  ['Basic operations', 'Operasi asas'],
  ['Fractions, decimals & %', 'Pecahan, perpuluhan & %'],
  ['Money', 'Wang'],
  ['Time', 'Masa dan waktu'],
  ['Measurement', 'Ukuran dan sukatan'],
  ['Space', 'Ruang'],
  ['Coordinates', 'Koordinat'],
  ['Data handling', 'Pengurusan data'],
]

function Header({ title, stars }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { actions } = useStore()
  return (
    <div className="y-head">
      <button className="y-round" onClick={() => nav.pop()} aria-label={t('Back', 'Kembali')}><ArrowLeft size={22} weight="bold" /></button>
      <strong>{title}</strong>
      {stars != null && <span className="y-total"><Star weight="fill" />{stars}</span>}
      <button className="y-round" aria-label={t('Switch to Malay', 'Tukar ke bahasa Inggeris')} onClick={() => actions.setLang(lang === 'en' ? 'ms' : 'en')}>{t('BM', 'EN')}</button>
    </div>
  )
}

function Meadow({ children }) {
  return (
    <section className="y-meadow">
      <svg viewBox="0 0 360 180" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="301" cy="54" r="37" fill="#ffdd75" />
        <path d="M183 55Q176 38 194 37Q202 11 221 34Q241 31 243 55Z M303 78Q311 51 329 63Q348 27 366 70V78" fill="white" opacity=".88" />
        <path d="M0 145Q148 81 210 126T360 101V180H0" fill="#a7df95" />
        <path d="M0 114Q75 125 132 146T265 145Q315 128 360 137V180H0" fill="#70be83" />
        <path d="M0 160Q40 128 143 161T360 155V180H0" fill="#49a478" />
        {[[172, 153], [183, 162], [333, 144], [347, 153], [212, 138]].map(([x, y]) => (
          <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
            <path stroke="#397d59" strokeWidth="2" d="M0 0V10" />
            <circle r="5" fill="white" />
            <circle r="2.5" fill="#ffcd49" />
          </g>
        ))}
      </svg>
      <Pip />
      <div>{children}</div>
    </section>
  )
}

function Garden({ stars }) {
  const t = useT()
  const nav = useNav()
  const next = activities.find((a) => !stars[a.id])
  const chapter = next ? Number(next.sk[0]) : 1
  const count = activities.filter((a) => stars[a.id]).length
  return (
    <>
      <Header title={t('Year 3 Maths', 'Matematik Tahun 3')} stars={count} />
      <Meadow>
        <h1>{next ? t('Explore with Pip!', 'Teroka dengan Pip!') : t('You did it!', 'Kamu berjaya!')}</h1>
        <p>{next ? t(next.title) : t('All stars collected.', 'Semua bintang dikumpul.')}</p>
        <button className="y-go" onClick={() => nav.push('YearThree', { chapter, activity: next?.id || activities[0].id })}>
          <Play weight="fill" />{next ? (count ? t('Keep going', 'Teruskan') : t('Let’s play', 'Jom main')) : t('Play again', 'Main lagi')}
        </button>
      </Meadow>
      <div className="y-sub"><h2>{t('Pick a topic', 'Pilih topik')}</h2><span>{count} / {activities.length} <Star weight="fill" /></span></div>
      <div className="y-grid">
        {names.map((name, i) => {
          const set = tasksFor(i + 1)
          const done = set.filter((a) => stars[a.id]).length
          return (
            <button key={i} className="y-tile" style={{ '--wash': tones[i] }} onClick={() => nav.push('YearThree', { chapter: i + 1 })}>
              <span className="y-no">{i + 1}</span><Badge3 n={i + 1} /><strong>{t(name)}</strong>
              <span className="y-small"><Star weight="fill" />{done} / {set.length}</span>
            </button>
          )
        })}
      </div>
      <button className="y-link" onClick={() => (nav.stack.at(-2)?.name === 'Syllabus' ? nav.pop() : nav.push('Syllabus', { year: 'T3' }))}>
        <BookOpen />{t('All school years', 'Semua tahun persekolahan')}<CaretRight />
      </button>
    </>
  )
}

function Chapter({ chapter, stars }) {
  const nav = useNav()
  const t = useT()
  const set = tasksFor(chapter)
  const count = set.filter((a) => stars[a.id]).length
  const id = 'T3-' + chapter
  const questions = useYear('T3')
  const qids = (questions || []).filter((q) => q.id.startsWith(id + '-')).map((q) => q.id)
  const title = chapterById(id).name
  const allTopics = () => (nav.stack.at(-2)?.name === 'Syllabus' ? nav.replace('YearThree') : nav.pop())
  const open = (a) => nav.push('YearThree', { chapter, activity: a.id })
  return (
    <>
      <Header title={t('Topic ', 'Topik ') + chapter} stars={count} />
      <div className="y-chapter">
        <Badge3 n={chapter} />
        <div>
          <h1>{t(title)}</h1>
          <div className="y-stars">{set.map((a) => <Star key={a.id} weight={stars[a.id] ? 'fill' : 'regular'} className={stars[a.id] ? 'won' : ''} />)}</div>
        </div>
      </div>
      <button className="y-go y-wide" disabled={!qids.length} onClick={() => nav.push('Practice', { mode: 'topic', qids, title }, 'up')}>
        <BookOpen weight="fill" />{qids.length ? t('Practise · ' + qids.length + ' questions', 'Latihan · ' + qids.length + ' soalan') : t('Loading…', 'Memuatkan…')}<ArrowRight />
      </button>
      <div className="y-sub"><h2>{count === set.length ? t('All stars collected!', 'Semua bintang dikumpul!') : t('Let’s explore', 'Jom teroka')}</h2><span>{count} / {set.length}</span></div>
      <div className="y-menu">
        {set.map((a, i) => (
          <button key={a.id} onClick={() => open(a)} className={stars[a.id] ? 'won' : ''}>
            <span>{stars[a.id] ? <Star weight="fill" /> : i + 1}</span>{t(a.title)}<CaretRight weight="bold" />
          </button>
        ))}
      </div>
      <button className="y-link" onClick={() => nav.push('SyllabusChapter', { id })}><BookOpen />{t('Pictures and skills', 'Gambar dan kemahiran')}<CaretRight /></button>
      <button className="y-link" onClick={allTopics}>{t('All nine topics', 'Semua sembilan topik')}<CaretRight /></button>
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
    actions.finishYearThreeActivity(a.id)
  }
  const next = set[ix + 1] || set.find((item) => !stars[item.id])
  const goNext = () => {
    if (next) nav.replace('YearThree', { chapter, activity: next.id }, 'fade')
    else if (nav.stack.at(-2)?.params.chapter === chapter) nav.pop()
    else nav.replace('YearThree', { chapter }, 'fade')
  }
  const read = () => speak([ask, a.word ? t(a.word) : '', message].join(' '), lang, { rate: 0.86 })

  return (
    <>
      <Header title={t(names[chapter - 1])} />
      <div className="y-progress" aria-label={t('Activity ', 'Aktiviti ') + (ix + 1) + ' / ' + set.length}>
        {set.map((item, i) => <i key={item.id} className={i === ix ? 'active' : stars[item.id] ? 'won' : ''} />)}
      </div>
      <div className="y-question">
        <h1>{ask}</h1>
        {canSpeak() && <button className="y-round" aria-label={t('Read aloud', 'Bacakan')} onClick={read}><SpeakerHigh size={23} weight="fill" /></button>}
      </div>
      <div className="y-board" data-kind={a.kind} inert={demo || done ? '' : undefined}>
        <Board a={a} t={t} v={demo ? (frame ? frames[frame - 1] : initial(a)) : v} change={change} help={help || demo} done={done || end} miss={() => setFeedback('retry')} />
      </div>
      <div ref={footer} className="y-footer">
        <div aria-live="polite">
          {message && (
            <div className={'y-feedback ' + (done ? 'yay' : '')}>
              {done ? <Star weight="fill" /> : demo ? <Pip /> : <Lightbulb weight="fill" />}
              <div>
                <strong>{done ? t('Well done!', 'Syabas!') : end ? t('See how it works?', 'Sudah faham?') : demo ? t('Watch Pip', 'Lihat Pip') : feedback === 'retry' ? t('Try again', 'Cuba lagi') : t('A little hint', 'Petunjuk')}</strong>
                <p>{message}</p>
              </div>
            </div>
          )}
        </div>
        {demo ? (
          <div className="y-actions">
            {!end && <button aria-label={playing ? t('Pause', 'Jeda') : t('Play', 'Main')} onClick={() => setPlaying(!playing)}>{playing ? <Pause weight="fill" /> : <Play weight="fill" />}</button>}
            {end ? <button onClick={() => show(0)}><ArrowCounterClockwise />{t('Replay', 'Ulang')}</button> : <button onClick={() => { setPlaying(false); setFrame(frame + 1) }}>{frame} / {frames.length}<ArrowRight /></button>}
            <button className="y-go" onClick={reset}>{t('My turn', 'Giliran saya')}</button>
          </div>
        ) : done ? (
          <div className="y-actions">
            <button onClick={reset}><ArrowCounterClockwise />{t('Again', 'Ulang')}</button>
            <button className="y-go" onClick={goNext}>{next ? t('Next', 'Seterusnya') : t('Finish', 'Selesai')}<ArrowRight weight="bold" /></button>
          </div>
        ) : (
          <>
            <div className="y-actions">
              <button onClick={reset} aria-label={t('Start over', 'Mula semula')}><ArrowCounterClockwise weight="bold" /></button>
              <button onClick={() => (help ? show(0) : setFeedback('hint'))}>{help ? <Play weight="fill" /> : <Lightbulb weight="fill" />}{help ? t('Show me', 'Tunjuk') : t('Hint', 'Petunjuk')}</button>
              <button className="y-go" onClick={check}><CheckCircle weight="fill" />{t('Check', 'Semak')}</button>
            </div>
            {stars[a.id] && <span className="y-earned"><Check />{t('Star collected', 'Bintang dikumpul')}</span>}
          </>
        )}
      </div>
    </>
  )
}

export function YearThree({ chapter, activity }) {
  const { progress } = useStore()
  const stars = progress?.yearThreeStars || {}
  const a = activities.find((x) => x.id === activity)
  return (
    <Screen className="y-one" style={{ '--wash': tones[chapter - 1] || '#d9efe4' }}>
      <div className="scroll">
        <div className="y-body">
          {a ? <Activity key={a.id} a={a} stars={stars} chapter={chapter} /> : chapter ? <Chapter chapter={chapter} stars={stars} /> : <Garden stars={stars} />}
        </div>
      </div>
    </Screen>
  )
}

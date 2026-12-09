import { motion } from 'motion/react'
import { Play, Lightning, Clock, SpeakerHigh, ArrowsClockwise, Notebook, Check, ArrowCounterClockwise, BookOpenText, Camera } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Btn, Tap, Avatar, Seg, CountUp } from '../../components/ui.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { SUBJECTS, yearLabel } from '../../data/curriculum.js'
import { DAYS, todayIdx, cx } from '../../lib/util.js'
import { speak } from '../../lib/speech.js'
import { Stagger, Pop, Blobs, Twinkles, LiveKancil, Nudge, BOUNCY } from '../../components/fx.jsx'

export function Home() {
  const { mode } = useStore()
  if (mode === 'tunas') return <KidHome />
  return <MainHome />
}

function MainHome() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions, progress, pack, mode } = useStore()
  const p = state.profile
  const items = pack.session.items.map((id) => pack.questions[id])
  const done = progress.sessionDone
  const kid = mode === 'primary'
  const openMistakes = progress.mistakes.filter((m) => m.status !== 'fixed').length
  const totalChapters = pack.subjects[0]?.topics?.length || 13

  const quick = [
    {
      k: 'syllabus',
      icon: <BookOpenText size={22} weight="fill" />,
      tone: 'lilac',
      title: t('Syllabus', 'Silibus'),
      sub: t(`${totalChapters} chapters`, `${totalChapters} bab`),
      go: () => nav.setTab('learn'),
    },
    {
      k: 'mistakes',
      icon: <Notebook size={22} weight="fill" />,
      tone: 'coral',
      title: t('Mistakes', 'Buku Silap'),
      sub: openMistakes ? t(`${openMistakes} to fix`, `${openMistakes} silap`) : t('All clear', 'Selesai'),
      badge: openMistakes,
      go: () => nav.push('MistakeBook'),
    },
    {
      k: 'refresh',
      icon: <ArrowsClockwise size={22} weight="bold" />,
      tone: 'sky',
      title: t('Quick Refresh', 'Ulang Pantas'),
      sub: '2 min',
      go: () => nav.push('Practice', { mode: 'refresh' }, 'up'),
    },
    {
      k: 'snap',
      icon: <Camera size={22} weight="fill" />,
      tone: 'jade',
      title: t('Snap Question', 'Tangkap Soalan'),
      sub: t('Photo help', 'Bantuan foto'),
      go: () => nav.push('TutorChat', { photo: true }, 'up'),
    },
  ]

  return (
    <Screen>
      <div className="scroll home2">
        <motion.div className="h2-head pad" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Tap onClick={() => nav.setTab('me')} scale={0.9}>
            <Avatar name={p.name} emoji={p.avatar} color={p.avatarBg} size={44} />
          </Tap>
          <div className="grow">
            <div className="h2-hi">
              {t('Hi', 'Hai')}, {p.name}{' '}
              <motion.span className="wave" animate={{ rotate: [0, 18, -8, 18, 0] }} transition={{ duration: 1.2, delay: 0.4 }}>👋</motion.span>
            </div>
            <div className="h2-date">{yearLabel(p.level, p.year, lang)} · Kimia KSSM</div>
          </div>
          <div style={{ width: 98 }}>
            <Seg value={lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} />
          </div>
        </motion.div>

        {/* ---------- Main daily card ---------- */}
        <div className="pad">
          <motion.div className={cx('hero2 simple-hero', done && 'done')} initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 250, damping: 22 }}>
            <Blobs colors={done ? ['#D2F46C', '#FFB938', '#1D8A69'] : ['#D2F46C', '#1D8A69', '#2F86E0']} />
            <Twinkles n={7} seed={done ? 11 : 4} />
            {!done ? (
              <>
                <div className="hero2-body">
                  <span className="hero2-chip">
                    <Clock size={13} weight="bold" /> {items.length} {t('questions', 'soalan')} · {pack.session.minutes}m
                  </span>
                  <h2 className="hero2-title" style={{ marginTop: 14 }}>
                    {t('Today’s', 'Latihan')}
                    <br />
                    <span>{t('Kimia', 'Kimia')}</span>
                  </h2>
                </div>
                <div className={cx('hero2-kancil', !kid && 'mark')}>
                  <LiveKancil size={kid ? 110 : 82} variant={kid ? 'full' : 'mark'} light lang={lang} />
                </div>
                <div className="hero2-cta">
                  <Btn kind="lime" block className="shine big" onClick={() => nav.push('Practice', { mode: 'session' }, 'up')} icon={<Nudge><Play size={20} weight="fill" /></Nudge>}>
                    {t('Start', 'Mula')}
                  </Btn>
                </div>
              </>
            ) : (
              <DoneHero kid={kid} />
            )}
          </motion.div>
        </div>

        {/* ---------- 2x2 simple tiles ---------- */}
        <Stagger className="pad quick-grid" delay={0.12}>
          {quick.map((x) => (
            <Pop key={x.k} className="quick-tile" onClick={x.go}>
              <span className={cx('todo-ico', x.tone)}>
                {x.icon}
                {x.badge > 0 && <i className="todo-badge">{x.badge}</i>}
              </span>
              <div>
                <b>{x.title}</b>
                <span>{x.sub}</span>
              </div>
            </Pop>
          ))}
        </Stagger>

        {/* ---------- Compact week strip ---------- */}
        <div className="pad" style={{ marginTop: 14 }}>
          <WeekCard />
        </div>

        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

function DoneHero({ kid }) {
  const t = useT()
  const nav = useNav()
  const lang = useLang()
  const { progress, actions, state } = useStore()
  const last = progress.lastSession
  return (
    <>
      <div className="hero2-body">
        <span className="hero2-chip lime"><Check size={14} weight="bold" /> {t('Done today', 'Selesai')}</span>
        <h2 className="hero2-title">
          {t('Nice work,', 'Syabas,')}
          <br />
          <span>{state.profile.name}!</span>
        </h2>
        {last && (
          <div className="hero2-stats">
            <div><b className="num"><CountUp to={last.correct} delay={0.2} />/{last.total}</b><span>{t('right', 'betul')}</span></div>
            <div><b className="num"><CountUp to={last.fixed} delay={0.3} /></b><span>{t('fixed', 'dibaiki')}</span></div>
            <div><b className="num"><CountUp to={last.minutes} delay={0.4} />m</b><span>{t('time', 'masa')}</span></div>
          </div>
        )}
      </div>
      <div className={cx('hero2-kancil', !kid && 'mark')}>
        <LiveKancil size={kid ? 110 : 82} variant={kid ? 'full' : 'mark'} light mood="joy" cheer={1} lang={lang} />
      </div>
      <div className="hero2-cta row gap-8">
        <Btn kind="lime" className="grow shine" icon={<Lightning size={18} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'challenge' }, 'up')}>{t('Bonus', 'Bonus')}</Btn>
        <Btn kind="glass" onClick={() => actions.resetToday()} icon={<ArrowCounterClockwise size={18} weight="bold" />}>{t('Again', 'Lagi')}</Btn>
      </div>
    </>
  )
}

function WeekCard() {
  const t = useT()
  const lang = useLang()
  const { progress } = useStore()
  const ti = todayIdx()
  const daysOn = progress.rhythm.filter(Boolean).length
  const order = progress.rhythm.map((_, k) => (ti + 1 + k) % 7)
  return (
    <div className="week2">
      <div className="week2-top">
        <b>{t('This week', 'Minggu ini')}</b>
        <span>{daysOn}/4 {t('days', 'hari')} {daysOn >= 4 ? '✓' : ''}</span>
      </div>
      <div className="week2-days">
        {order.map((i, k) => {
          const on = progress.rhythm[i]
          return (
            <div key={i} className={cx('wd', on && 'on', i === ti && 'today')}>
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay: 0.2 + k * 0.04 }}>
                {on ? <Check size={15} weight="bold" /> : null}
              </motion.span>
              <small>{i === ti ? t('Today', 'Kini') : DAYS[lang][i].slice(0, 3)}</small>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function KidHome() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { progress, pack, state } = useStore()
  const p = state.profile
  const done = progress.sessionDone
  const hello = done ? t(`Great job, ${p.name}!`, `Hebat, ${p.name}!`) : t(`Ready, ${p.name}?`, `Sedia, ${p.name}?`)
  return (
    <Screen>
      <div className="scroll kid-home">
        <div className="kid-top pad">
          <Avatar emoji={p.avatar} color={p.avatarBg} size={46} />
          <div className="grow"><b className="kid-name">{p.name}</b><span className="tiny faint">{p.className}</span></div>
        </div>
        <div className="kid-hero">
          <div className="kid-bubble">
            {hello}
            <button className="kid-speak" onClick={() => speak(hello, lang)}><SpeakerHigh size={20} weight="fill" /></button>
          </div>
          <LiveKancil size={160} mood={done ? 'joy' : 'happy'} cheer={done ? 1 : 0} lang={lang} />
        </div>
        <div className="pad">
          <Btn kind="jade" block className="shine" onClick={() => nav.push('Practice', { mode: 'session' }, 'up')} icon={<Play size={22} weight="fill" />} style={{ height: 66, fontSize: 20 }}>
            {done ? t('Play again!', 'Main lagi!') : t('Start!', 'Mula!')}
          </Btn>
        </div>
        <Stagger className="pad kid-subjects" delay={0.2}>
          {pack.subjects.map((s) => (
            <Pop key={s.id} className="kid-subj" style={{ background: SUBJECTS[s.id].soft }} onClick={() => nav.push('Subject', { id: s.id })}>
              <SubjBadge id={s.id} size={50} radius={16} />
              <b>{t(SUBJECTS[s.id].name.en, SUBJECTS[s.id].name.ms)}</b>
            </Pop>
          ))}
        </Stagger>
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

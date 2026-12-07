import { motion } from 'motion/react'
import { Bell, Play, CaretRight, Lightning, Target, Users, Clock, SpeakerHigh, NotePencil, ArrowsClockwise, Notebook, Check, ArrowCounterClockwise, Question } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Btn, Tap, Avatar, Bar, IconBtn, CountUp } from '../../components/ui.jsx'
import { SubjBadge, TAGS } from '../../components/bits.jsx'
import { SUBJECTS } from '../../data/curriculum.js'
import { DAYS, DAYS_LONG, todayIdx, greetingKey, cx } from '../../lib/util.js'
import { speak } from '../../lib/speech.js'
import { Stagger, Pop, Blobs, Twinkles, LiveKancil, Nudge, BOUNCY } from '../../components/fx.jsx'

export function Home() {
  const { mode } = useStore()
  if (mode === 'tunas') return <KidHome />
  return <MainHome />
}

function useHomeData() {
  const { state, progress, pack } = useStore()
  const lang = useLang()
  const p = state.profile
  const items = pack.session.items.map((id) => pack.questions[id])
  return { p, progress, pack, items, lang }
}

/* =================================================================
   Primary (Jelajah) + Secondary (Fokus) home
   One big thing to do, a short "up next" list, and your week.
   ================================================================= */
function MainHome() {
  const nav = useNav()
  const t = useT()
  const { mode } = useStore()
  const { p, progress, pack, items, lang } = useHomeData()
  const g = greetingKey()
  const ti = todayIdx()
  const done = progress.sessionDone
  const kid = mode === 'primary'
  const tt = pack.teacherTask
  const openMistakes = progress.mistakes.filter((m) => m.status !== 'fixed').length
  const fadeSkill = pack.fading[0] && pack.skills[pack.fading[0].skill]

  const start = () => nav.push('Practice', { mode: 'session' }, 'up')

  const todo = [
    {
      k: 'hw', icon: <NotePencil size={22} weight="fill" />, tone: 'kunyit',
      title: t(tt.title.en, tt.title.ms),
      sub: t(`From ${tt.from} · ${tt.due.en}`, `Daripada ${tt.from} · ${tt.due.ms}`),
      prog: (tt.done / tt.total) * 100, right: `${tt.done}/${tt.total}`,
      go: () => nav.push('Practice', { mode: 'topic', qids: pack.subjects[0].topics.find((x) => x.status === 'current')?.qs || pack.session.items, title: tt.title }, 'up'),
    },
    pack.exam && {
      k: 'exam', icon: <Target size={22} weight="fill" />, tone: 'jade',
      title: t(pack.exam.name.en, pack.exam.name.ms),
      sub: t(`${pack.exam.days} days to go · you’re ${pack.exam.readiness}% ready`, `${pack.exam.days} hari lagi · ${pack.exam.readiness}% bersedia`),
      prog: pack.exam.readiness,
      go: () => nav.push('TutorChat', { prompt: t('How ready am I for the exam?', 'Sejauh mana saya bersedia untuk peperiksaan?') }, 'up'),
    },
    fadeSkill && {
      k: 'refresh', icon: <ArrowsClockwise size={22} weight="bold" />, tone: 'sky',
      title: t('2-minute refresh', 'Ulang kaji 2 minit'),
      sub: t(`${fadeSkill.name.en} is getting rusty`, `${fadeSkill.name.ms} semakin pudar`),
      go: () => nav.push('Practice', { mode: 'refresh' }, 'up'),
    },
    openMistakes > 0 && {
      k: 'mistakes', icon: <Notebook size={22} weight="fill" />, tone: 'coral',
      title: t('Fix my mistakes', 'Baiki kesilapan saya'),
      sub: t(`${openMistakes} waiting in your Buku Silap`, `${openMistakes} menunggu dalam Buku Silap`),
      badge: openMistakes,
      go: () => nav.push('MistakeBook'),
    },
  ].filter(Boolean)

  return (
    <Screen>
      <div className="scroll home2">
        <motion.div className="h2-head pad" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Tap onClick={() => nav.setTab('me')} scale={0.9}>
            <Avatar name={p.name} emoji={p.avatar} color={p.avatarBg} size={46} />
          </Tap>
          <div className="grow">
            <div className="h2-hi">
              {t(g[0], g[1])}, {p.name}!{' '}
              <motion.span className="wave" animate={{ rotate: [0, 18, -8, 18, 0] }} transition={{ duration: 1.2, delay: 0.5, repeat: 1, repeatDelay: 2.5 }}>👋</motion.span>
            </div>
            <div className="h2-date">{DAYS_LONG[lang][ti]} · {p.className}</div>
          </div>
          <IconBtn className="white round" onClick={() => nav.openSheet((c) => <Inbox close={c} />)} label="Notifications">
            <motion.span style={{ display: 'inline-flex' }} animate={{ rotate: [0, 16, -14, 10, -6, 0] }} transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, repeatDelay: 6 }}>
              <Bell size={21} weight="fill" />
            </motion.span>
            <span className="notif-dot" />
          </IconBtn>
        </motion.div>

        {/* ---------- The one big thing ---------- */}
        <div className="pad">
          <motion.div className={cx('hero2', done && 'done')} initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.05 }}>
            <Blobs colors={done ? ['#D2F46C', '#FFB938', '#1D8A69'] : ['#D2F46C', '#1D8A69', '#2F86E0']} />
            <Twinkles n={9} seed={done ? 11 : 4} />
            {!done ? (
              <>
                <div className="hero2-body">
                  <motion.span className="hero2-chip" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                    <Clock size={14} weight="bold" /> {pack.session.minutes} min · {items.length} {t('questions', 'soalan')}
                  </motion.span>
                  <h2 className="hero2-title">
                    <Words text={t('Today’s practice', 'Latihan hari ini')} delay={0.25} />
                    <br />
                    <span><Words text={t('is ready!', 'sudah sedia!')} delay={0.45} /></span>
                  </h2>
                  <button className="hero2-why" onClick={() => nav.openSheet(() => <WhySheet />)}>
                    <Question size={14} weight="bold" /> {t('Why these questions?', 'Kenapa soalan ini?')}
                  </button>
                </div>
                <div className={cx('hero2-kancil', !kid && 'mark')}>
                  <LiveKancil size={kid ? 120 : 88} variant={kid ? 'full' : 'mark'} light lang={lang} />
                </div>
                <motion.div className="hero2-cta pulse-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...BOUNCY }}>
                  <Btn kind="lime" block className="shine big" onClick={start} icon={<Nudge><Play size={20} weight="fill" /></Nudge>}>
                    {t('Start', 'Mula')}
                  </Btn>
                </motion.div>
              </>
            ) : (
              <DoneHero kid={kid} />
            )}
          </motion.div>
        </div>

        {/* ---------- Up next ---------- */}
        <div className="pad sec-title">{t('Up next', 'Seterusnya')}</div>
        <Stagger className="pad todo" delay={0.35}>
          {todo.map((x) => (
            <Pop key={x.k} className="todo-row" onClick={x.go}>
              <span className={cx('todo-ico', x.tone)}>
                {x.icon}
                {x.badge > 0 && <i className="todo-badge">{x.badge}</i>}
              </span>
              <div className="grow todo-txt">
                <b>{x.title}</b>
                <span>{x.sub}</span>
                {x.prog != null && <Bar value={x.prog} className="thin" color="var(--ink)" delay={0.6} />}
              </div>
              {x.right ? <span className="todo-right num">{x.right}</span> : <CaretRight size={18} weight="bold" className="faint" />}
            </Pop>
          ))}
        </Stagger>

        {/* ---------- My week ---------- */}
        <div className="pad sec-title">{t('My week', 'Minggu saya')}</div>
        <div className="pad">
          <WeekCard />
        </div>

        {/* ---------- Class mission ---------- */}
        <div className="pad" style={{ marginTop: 12 }}>
          <MissionCard />
        </div>

        {kid && progress.stickers.length > 0 && (
          <div className="pad" style={{ marginTop: 12 }}>
            <StickerCard />
          </div>
        )}

        <div style={{ height: 130 }} />
      </div>
    </Screen>
  )
}

/** Splits a line into words that rise in one by one. */
function Words({ text, delay = 0 }) {
  return text.split(' ').map((w, i) => (
    <motion.span key={i} style={{ display: 'inline-block', whiteSpace: 'pre' }} initial={{ opacity: 0, y: 18, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20, delay: delay + i * 0.08 }}>
      {w}{i < text.split(' ').length - 1 ? ' ' : ''}
    </motion.span>
  ))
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
        <span className="hero2-chip lime"><Check size={14} weight="bold" /> {t('Done for today', 'Selesai hari ini')}</span>
        <h2 className="hero2-title">
          <Words text={t('Amazing work,', 'Hebat,')} delay={0.2} />
          <br />
          <span><Words text={`${state.profile.name}!`} delay={0.4} /></span>
        </h2>
        {last && (
          <div className="hero2-stats">
            <div><b className="num"><CountUp to={last.correct} delay={0.4} />/{last.total}</b><span>{t('first try', 'cubaan pertama')}</span></div>
            <div><b className="num"><CountUp to={last.fixed} delay={0.5} /></b><span>{t('fixed', 'dibaiki')}</span></div>
            <div><b className="num"><CountUp to={last.minutes} delay={0.6} />m</b><span>{t('focused', 'fokus')}</span></div>
          </div>
        )}
      </div>
      <div className={cx('hero2-kancil', !kid && 'mark')}>
        <LiveKancil size={kid ? 120 : 88} variant={kid ? 'full' : 'mark'} light mood="joy" cheer={1} lang={lang} />
      </div>
      <div className="hero2-cta row gap-8">
        <Btn kind="lime" className="grow shine" icon={<Lightning size={18} weight="fill" />} onClick={() => nav.push('Practice', { mode: 'challenge' }, 'up')}>{t('Bonus round', 'Pusingan bonus')}</Btn>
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
  // rolling 7-day window that ends today
  const order = progress.rhythm.map((_, k) => (ti + 1 + k) % 7)
  return (
    <div className="week2">
      <div className="week2-top">
        <b>{t(`${daysOn} of 4 days`, `${daysOn} daripada 4 hari`)}</b>
        <span>{daysOn >= 4 ? t('Goal reached 🎉', 'Sasaran tercapai 🎉') : t('Rest days are OK 😌', 'Hari rehat pun okey 😌')}</span>
      </div>
      <div className="week2-days">
        {order.map((i, k) => {
          const on = progress.rhythm[i]
          return (
            <div key={i} className={cx('wd', on && 'on', i === ti && 'today')}>
              <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...BOUNCY, delay: 0.5 + k * 0.06 }}>
                {on ? <Check size={16} weight="bold" /> : null}
              </motion.span>
              <small>{i === ti ? t('Today', 'Kini') : DAYS[lang][i].slice(0, 3)}</small>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function MissionCard() {
  const t = useT()
  const { progress, pack } = useStore()
  return (
    <div className="mission2">
      <span className="m2-ico"><Users size={22} weight="fill" /></span>
      <div className="grow">
        <b>{t('Class mission', 'Misi kelas')}</b>
        <span>{t(pack.mission.label.en, pack.mission.label.ms)}</span>
        <Bar value={(progress.classMission / pack.mission.goal) * 100} className="thin" color="var(--jade-2)" delay={0.4} />
      </div>
      <span className="num m2-n">{progress.classMission}<small>/{pack.mission.goal}</small></span>
    </div>
  )
}

function StickerCard() {
  const t = useT()
  const { progress } = useStore()
  return (
    <div className="card pad">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <b>{t('My stickers', 'Pelekat saya')}</b>
        <span className="tiny faint">{progress.stickers.length}/24</span>
      </div>
      <div className="stickers">
        {progress.stickers.map((s, i) => (
          <motion.span key={s} className="sticker" initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: i % 2 ? 6 : -5 }} viewport={{ once: true }} whileTap={{ scale: 1.25, rotate: 0 }} transition={{ delay: 0.08 * i, ...BOUNCY }}>{s}</motion.span>
        ))}
        {Array.from({ length: Math.max(0, 6 - progress.stickers.length) }, (_, i) => <span key={'e' + i} className="sticker empty">?</span>)}
      </div>
    </div>
  )
}

function WhySheet() {
  const t = useT()
  const { pack } = useStore()
  const icon = { repair: '🛠️', refresh: '🔁', advance: '🚀' }
  return (
    <div className="sheet-body">
      <div className="h3">{t('Why these questions?', 'Kenapa soalan ini?')}</div>
      <p className="sheet-p">{t('Kancil picked them just for you last night.', 'Kancil pilih khas untuk kamu malam tadi.')}</p>
      <Stagger className="why-list">
        {pack.session.reasons.map((r, i) => (
          <Pop key={i} className="why-row">
            <span className="why-e" style={{ background: TAGS[r.tag].soft }}>{icon[r.tag] || '✨'}</span>
            <div>
              <b>{t(TAGS[r.tag].en, TAGS[r.tag].ms)}</b>
              <span>{t(r.text.en, r.text.ms)}</span>
            </div>
          </Pop>
        ))}
      </Stagger>
    </div>
  )
}

function Inbox() {
  const t = useT()
  const items = [
    { e: '🧠', title: t('Kancil noticed a pattern', 'Kancil perasan satu corak'), sub: t('You slip on signs when dividing. Today’s practice works on it.', 'Kamu tergelincir pada tanda semasa membahagi. Latihan hari ini fokus padanya.'), when: '7:02' },
    { e: '📝', title: t('New from your teacher', 'Baharu daripada guru'), sub: t('Homework: due Thursday', 'Kerja rumah: hantar Khamis'), when: t('Yesterday', 'Semalam') },
    { e: '🌱', title: t('You’ve grown!', 'Kamu dah berkembang!'), sub: t('5 weeks ago integers were your weakest skill. Not anymore.', '5 minggu lalu integer ialah kemahiran paling lemah. Bukan lagi.'), when: t('Mon', 'Isn') },
  ]
  return (
    <div>
      <h3 className="h3" style={{ marginBottom: 14 }}>{t('Notifications', 'Notifikasi')}</h3>
      <Stagger className="col gap-8">
        {items.map((it, i) => (
          <Pop key={i} className="inbox-row">
            <span className="inbox-e">{it.e}</span>
            <div className="grow"><b>{it.title}</b><span>{it.sub}</span></div>
            <span className="tiny faint">{it.when}</span>
          </Pop>
        ))}
      </Stagger>
      <p className="tiny faint" style={{ marginTop: 14, textAlign: 'center' }}>{t('Max 1 nudge a day. Never after 9:30 pm.', 'Maksimum 1 peringatan sehari. Tidak selepas 9:30 malam.')}</p>
    </div>
  )
}

/* =================================================================
   Tunas (Tahun 1–3) home — picture-first, read-aloud
   ================================================================= */
function KidHome() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { progress, pack, state } = useStore()
  const p = state.profile
  const done = progress.sessionDone
  const hello = done
    ? t(`Great job today, ${p.name}! See you tomorrow!`, `Hebat hari ini, ${p.name}! Jumpa esok!`)
    : t(`Hi ${p.name}! Ready to learn with me?`, `Hai ${p.name}! Jom belajar dengan saya?`)
  return (
    <Screen>
      <div className="scroll kid-home">
        <motion.div className="kid-top pad" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Avatar emoji={p.avatar} color={p.avatarBg} size={48} />
          <div className="grow">
            <b className="kid-name">{p.name}</b>
            <span className="tiny faint">{p.className}</span>
          </div>
          <motion.div className="kid-stars" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay: 0.3 }}>
            <motion.span animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.3, 1] }} transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 3 }}>⭐</motion.span>
            <b className="num">{progress.classMission}</b>
          </motion.div>
        </motion.div>
        <div className="kid-hero">
          <Twinkles n={8} color="#FFB938" seed={7} />
          <motion.div className="kid-bubble" initial={{ scale: 0.6, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ ...BOUNCY, delay: 0.25 }}>
            {hello}
            <button className="kid-speak" onClick={() => speak(hello, lang)}><SpeakerHigh size={20} weight="fill" /></button>
          </motion.div>
          <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.1 }}>
            <LiveKancil size={170} mood={done ? 'joy' : 'happy'} cheer={done ? 1 : 0} lang={lang} />
          </motion.div>
        </div>
        <motion.div className="pad pulse-wrap jade" style={{ marginLeft: 20, marginRight: 20, padding: 0, borderRadius: 22 }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...BOUNCY, delay: 0.45 }}>
          <Btn kind="jade" block className="shine" onClick={() => nav.push('Practice', { mode: 'session' }, 'up')} icon={<Nudge><Play size={22} weight="fill" /></Nudge>} style={{ height: 70, fontSize: 21 }}>
            {done ? t('Play again!', 'Main lagi!') : t('Let’s learn!', 'Jom belajar!')}
          </Btn>
        </motion.div>
        <Stagger className="pad kid-subjects" delay={0.55}>
          {pack.subjects.map((s) => (
            <Pop key={s.id} className="kid-subj" style={{ background: SUBJECTS[s.id].soft }} onClick={() => nav.push('Subject', { id: s.id })}>
              <motion.span style={{ display: 'inline-flex' }} whileTap={{ rotate: [0, -12, 12, 0] }}><SubjBadge id={s.id} size={54} radius={18} /></motion.span>
              <b>{t(SUBJECTS[s.id].name.en, SUBJECTS[s.id].name.ms)}</b>
              <div className="kid-subj-stars">{'★'.repeat(Math.round(s.mastery / 25))}<span>{'★'.repeat(4 - Math.round(s.mastery / 25))}</span></div>
            </Pop>
          ))}
        </Stagger>
        <div className="pad" style={{ marginTop: 6 }}>
          <StickerCard />
        </div>
        <div style={{ height: 130 }} />
      </div>
    </Screen>
  )
}

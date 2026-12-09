import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ArrowLeft, Student, ChalkboardTeacher, UsersThree, Buildings, QrCode, Key, IdentificationCard, Check, SpeakerHigh, ArrowUp, ArrowDown, Sparkle, CheckCircle } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Btn, IconBtn, Seg, Tap, Rise, Avatar } from '../../components/ui.jsx'
import { TutorMark, Logo } from '../../components/Brand.jsx'
import { Stagger, Pop, BOUNCY } from '../../components/fx.jsx'
import { LaunchFilm } from '../../components/LaunchFilm.jsx'
import { CurriculumPlate } from '../../components/CurriculumPlate.jsx'
import { GlobeStudy } from '../../components/GlobeStudy.jsx'
import { MathText } from '../../components/MathText.jsx'
import { Picture } from '../../components/Visuals.jsx'
import { PACKS, PERSONAS, packFor } from '../../data/packs.js'
import { yearLabel } from '../../data/curriculum.js'
import { speak } from '../../lib/speech.js'
import { cx } from '../../lib/util.js'
import { useScreenH } from '../../lib/frame.js'

/* ---------------- shared layout ---------------- */
function OnbLayout({ step, total = 4, title, sub, children, cta, onBack, tone = 'dark', bg }) {
  const nav = useNav()
  return (
    <Screen tone={tone} bg={bg}>
      <div className="onb">
        <div className="onb-top">
          <IconBtn className="white" onClick={onBack || (() => nav.pop())} label="Back"><ArrowLeft size={20} weight="bold" /></IconBtn>
          {step != null && (
            <div className="onb-steps">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={cx(i < step && 'done', i === step - 1 && 'cur')}>
                  <motion.i initial={false} animate={{ scaleX: i < step ? 1 : 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
                </span>
              ))}
            </div>
          )}
          <div style={{ width: 42 }} />
        </div>
        <div className="onb-body">
          <Rise>
            <h1 className="h1 onb-title">{title}</h1>
          </Rise>
          {sub && <Rise delay={0.06}><p className="onb-sub">{sub}</p></Rise>}
          <div className="onb-content">{children}</div>
        </div>
        {cta && <div className="onb-cta">{cta}</div>}
      </div>
    </Screen>
  )
}

/* ---------------- Splash ---------------- */
export function Splash({ replayFilm = false }) {
  return <LaunchFilm replay={replayFilm}><Welcome /></LaunchFilm>
}

export function Welcome() {
  const nav = useNav()
  const { state, actions } = useStore()
  const t = useT()
  return (
    <Screen tone="light">
      <main className="folio-welcome">
        <header className="folio-mast">
          <Logo size={35} mark={false} color="#fff9ea" />
          <div className="folio-language" aria-label={t('Language', 'Bahasa')}>
            {[['ms', 'BM', 'Bahasa Melayu'], ['en', 'EN', 'English']].map(([key, short, name]) => (
              <button key={key} aria-label={name} aria-pressed={state.lang === key} onClick={() => actions.setLang(key)}>{short}</button>
            ))}
          </div>
        </header>
        <GlobeStudy />
        <div className="folio-intro">
          <h1>{t('Not just answers.', 'Bukan sekadar jawapan.')}<br/><em>{t('Understanding.', 'Kefahaman.')}</em></h1>
          <p>{t('A personal tutor that finds where you got stuck and helps you work through it.', 'Tutor peribadi yang mengenal pasti kesukaran kamu dan membimbing kamu langkah demi langkah.')}</p>
          <Btn kind="ink" block onClick={() => nav.push('RolePick')} iconRight={<ArrowRight size={19} />}>{t('Get started', 'Mula')}</Btn>
        </div>
      </main>
    </Screen>
  )
}

/* ---------------- Role pick ---------------- */
export function RolePick() {
  const nav = useNav()
  const t = useT()
  const { actions } = useStore()
  const roles = [
    { k: 'student', icon: <Student size={26} weight="duotone" />, title: t('Student', 'Murid'), sub: t('Learn with Tim, your personal tutor', 'Belajar bersama Tim, tutor peribadi kamu'), bg: 'var(--lime)' },
    { k: 'teacher', icon: <ChalkboardTeacher size={26} weight="duotone" />, title: t('Teacher', 'Guru'), sub: t('See what your class really understands', 'Lihat apa yang kelas anda benar-benar faham'), bg: '#C9E4FF' },
    { k: 'parent', icon: <UsersThree size={26} weight="duotone" />, title: t('Parent', 'Ibu bapa'), sub: t('Weekly updates on your child’s growth', 'Laporan mingguan perkembangan anak'), bg: '#FFD9C9' },
    { k: 'school', icon: <Buildings size={26} weight="duotone" />, title: t('School leader', 'Pentadbir sekolah'), sub: t('School-wide academic intelligence', 'Kecerdasan akademik seluruh sekolah'), bg: '#E3DAFF' },
  ]
  const pick = (k) => {
    if (k === 'student') return nav.push('SignIn')
    nav.openSheet((close) => <SsoSheet role={k} onDone={() => {
      close()
      actions.setRole(k)
      nav.setTab(k === 'teacher' ? 'today' : 'home')
      nav.reset(k === 'teacher' ? 'TeacherTabs' : k === 'school' ? 'SchoolHome' : 'ParentHome')
    }} />, { dismissable: false })
  }
  return (
    <OnbLayout title={t('Who are you?', 'Siapa kamu?')} sub={t('Tim. looks different for each person, built for what they need.', 'Tim. berbeza untuk setiap orang, ikut keperluan masing-masing.')}>
      <div className="col gap-10">
        {roles.map((r, i) => (
          <Rise key={r.k} delay={0.08 + i * 0.05}>
            <Tap className="role-card" onClick={() => pick(r.k)}>
              <span className="role-ico" style={{ background: r.bg }}>{r.icon}</span>
              <span className="grow">
                <b>{r.title}</b>
                <span>{r.sub}</span>
              </span>
            </Tap>
          </Rise>
        ))}
      </div>
    </OnbLayout>
  )
}

function SsoSheet({ role, onDone }) {
  const t = useT()
  const [stage, setStage] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setStage(1), 1100)
    const b = setTimeout(() => onDone(), 2000)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, []) // eslint-disable-line
  const ids = { teacher: 'g-farahnadia@moe-dl.edu.my', parent: '+60 12-345 6789', school: 'pengetua.smktsm@moe-dl.edu.my' }
  return (
    <div className="sso">
      <div className="sso-ico">{stage === 0 ? <span className="spinner" /> : <CheckCircle size={40} weight="fill" color="var(--good)" />}</div>
      <h3 className="h3">{stage === 0 ? t('Connecting securely…', 'Menyambung dengan selamat…') : t('Signed in', 'Log masuk berjaya')}</h3>
      <p className="faint small">{role === 'parent' ? t('Verified by phone number', 'Disahkan melalui nombor telefon') : t('Single sign-on with your DELIMa account', 'Log masuk tunggal dengan akaun DELIMa')}</p>
      <div className="sso-id">{ids[role]}</div>
    </div>
  )
}

/* ---------------- Sign in (student) ---------------- */
export function SignIn() {
  const nav = useNav()
  const t = useT()
  const [busy, setBusy] = useState(null)
  const go = (k) => {
    setBusy(k)
    setTimeout(() => { setBusy(null); nav.push('LevelPick', { via: k }) }, k === 'qr' ? 1500 : 900)
  }
  return (
    <OnbLayout step={1} title={t('Sign in', 'Log masuk')} sub={t('Use the account your school gave you. No new passwords to remember.', 'Guna akaun yang diberi oleh sekolah. Tiada kata laluan baharu untuk diingat.')}>
      <div className="col gap-10">
        <Tap className="signin-opt primary" onClick={() => go('delima')}>
          <span className="signin-ico"><IdentificationCard size={24} weight="duotone" /></span>
          <span className="grow"><b>{t('Continue with DELIMa', 'Teruskan dengan DELIMa')}</b><span>{t('Your MOE student ID', 'ID murid KPM kamu')} <span style={{ whiteSpace: 'nowrap' }}>(m-xxxx@moe-dl.edu.my)</span></span></span>
          {busy === 'delima' && <span className="spinner sm" />}
        </Tap>
        <Tap className="signin-opt" onClick={() => go('code')}>
          <span className="signin-ico"><Key size={24} weight="duotone" /></span>
          <span className="grow"><b>{t('I have a class code', 'Saya ada kod kelas')}</b><span>{t('From your teacher, e.g.', 'Daripada guru, cth.')} <span style={{ whiteSpace: 'nowrap' }}>2AMN-7K3</span></span></span>
          {busy === 'code' && <span className="spinner sm" />}
        </Tap>
        <Tap className="signin-opt" onClick={() => go('qr')}>
          <span className="signin-ico"><QrCode size={24} weight="duotone" /></span>
          <span className="grow"><b>{t('Scan my QR card', 'Imbas kad QR saya')}</b><span>{t('For Tahun 1–3 — no typing needed', 'Untuk Tahun 1–3 — tak perlu menaip')}</span></span>
          {busy === 'qr' && <span className="spinner sm" />}
        </Tap>
        <AnimatePresence>
          {busy === 'qr' && (
            <motion.div className="qr-scan" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 170 }} exit={{ opacity: 0, height: 0 }}>
              <div className="qr-frame"><motion.div className="qr-line" animate={{ y: [0, 110, 0] }} transition={{ duration: 1.4, repeat: Infinity }} /><QrCode size={84} weight="thin" /></div>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="tiny faint" style={{ textAlign: 'center', marginTop: 8 }}>{t('Protected under PDPA 2010. Your data is never sold or used for ads.', 'Dilindungi di bawah PDPA 2010. Data kamu tidak dijual atau digunakan untuk iklan.')}</p>
      </div>
    </OnbLayout>
  )
}

/* ---------------- Level + year in one tap ---------------- */
export function LevelPick({ via }) {
  const nav = useNav()
  const t = useT()
  const [busy, setBusy] = useState(null)
  const pick = (level, year) => {
    if (busy) return
    setBusy(level + year)
    setTimeout(() => nav.push('ClassFound', { draft: { level, year, via, stream: level === 'secondary' && year >= 4 ? 'stem' : undefined } }), 260)
  }
  const groups = [
    { level: 'primary', name: t('Primary school', 'Sekolah Rendah'), sub: 'KSSR', years: [1, 2, 3, 4, 5, 6], word: t('Year', 'Tahun'), art: <TutorMark size={40} mood="joy" /> },
    { level: 'secondary', name: t('Secondary school', 'Sekolah Menengah'), sub: 'KSSM · SPM', years: [1, 2, 3, 4, 5], word: t('Form', 'Tingkatan'), art: <TutorMark variant="mark" size={34} /> },
  ]
  return (
    <OnbLayout step={2} title={t('What year are you in?', 'Kamu tahun berapa?')} sub={t('Tap your year. Tim. changes to suit your age.', 'Tekan tahun kamu. Tim. akan ikut umur kamu.')}>
      {groups.map((g, gi) => (
        <div key={g.level} className="yp-group">
          <motion.div className="yp-head" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + gi * 0.2 }}>
            {g.art}
            <div><b>{g.name}</b><br /><span>{g.sub}</span></div>
          </motion.div>
          <Stagger className={cx('yp-grid', g.years.length === 5 && 'five')} delay={0.15 + gi * 0.2} gap={0.04}>
            {g.years.map((y) => (
              <Pop key={y} as="button" aria-label={`${g.word} ${y}`} className={cx('yp-chip', g.level, busy === g.level + y && 'busy')} onClick={() => pick(g.level, y)}>
                <span>{g.word}</span>
                <b>{y}</b>
              </Pop>
            ))}
          </Stagger>
        </div>
      ))}
    </OnbLayout>
  )
}

/* ---------------- Year ---------------- */
export function YearPick({ draft }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const years = draft.level === 'primary' ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5]
  const [year, setYear] = useState(draft.level === 'primary' ? 4 : 2)
  const [stream, setStream] = useState('stem')
  const age = (y) => (draft.level === 'primary' ? y + 6 : y + 12)
  const mode = draft.level === 'primary' ? (year <= 3 ? 'tunas' : 'primary') : 'secondary'
  const MODES = {
    tunas: { name: 'Tunas', desc: t('Big buttons, pictures, read-aloud, and Tim by your side.', 'Butang besar, gambar, bacaan suara dan Tim di sisi.'), color: '#BFEBD6' },
    primary: { name: 'Jelajah', desc: t('Friendly and visual, with stickers to collect and fun challenges.', 'Mesra dan visual, dengan pelekat untuk dikumpul dan cabaran menyeronokkan.'), color: '#E3DAFF' },
    secondary: { name: 'Fokus', desc: t('Clean and calm. Exam-ready insights, no childish stuff.', 'Kemas dan tenang. Analisis sedia peperiksaan, tanpa unsur keanak-anakan.'), color: '#D2F46C' },
  }
  return (
    <OnbLayout
      step={3}
      title={draft.level === 'primary' ? t('Which year?', 'Tahun berapa?') : t('Which form?', 'Tingkatan berapa?')}
      sub={t('You can change this later in your profile.', 'Kamu boleh tukar kemudian dalam profil.')}
      cta={<Btn kind="ink" block onClick={() => nav.push('ClassFound', { draft: { ...draft, year, stream: year >= 4 && draft.level === 'secondary' ? stream : undefined } })}>{t('Continue', 'Teruskan')}</Btn>}
    >
      <div className={cx('year-grid', draft.level)}>
        {years.map((y) => (
          <Tap key={y} className={cx('year-chip', y === year && 'on')} onClick={() => setYear(y)} scale={0.94}>
            <span className="year-num">{y}</span>
            <span className="year-lbl">{yearLabel(draft.level, y, lang).split(' ')[0]}</span>
            <span className="year-age">{t(`age ${age(y)}`, `${age(y)} tahun`)}</span>
          </Tap>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={mode} className="mode-preview" style={{ background: MODES[mode].color }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          <div className="mode-preview-art">{mode === 'secondary' ? <TutorMark variant="mark" size={44} /> : <TutorMark size={56} mood={mode === 'tunas' ? 'joy' : 'happy'} />}</div>
          <div>
            <div className="eyebrow" style={{ color: 'var(--ink-2)' }}>{t('Your experience', 'Pengalaman kamu')} · {t(`${MODES[mode].name} mode`, `Mod ${MODES[mode].name}`)}</div>
            <div className="small" style={{ marginTop: 4, fontWeight: 600 }}>{MODES[mode].desc}</div>
          </div>
        </motion.div>
      </AnimatePresence>
      {draft.level === 'secondary' && year >= 4 && (
        <Rise className="stream-pick">
          <div className="eyebrow" style={{ marginBottom: 8 }}>{t('Your stream', 'Aliran kamu')}</div>
          <Seg value={stream} onChange={setStream} options={[{ value: 'stem', label: 'STEM' }, { value: 'arts', label: t('Arts & Humanities', 'Sastera & Kemanusiaan') }]} />
        </Rise>
      )}
    </OnbLayout>
  )
}

/* ---------------- Class found + name/avatar ---------------- */
const CODES = { tunas: '2MLR-4Q1', primary: '4CMP-2R8', lower: '2AMN-7K3', spm: '5SN1-9T4' }
const KID_AVATARS = ['✦', '◒', '✿', '★', '◈', '☀', '☾', '♥']
const TEEN_COLORS = ['#D2F46C', '#FFD38A', '#B9E3FF', '#D9CCFF', '#FFC6B8', '#BFEBD6']

export function ClassFound({ draft }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const pack = packFor(draft.level, draft.year)
  const persona = PERSONAS[pack]
  const { state } = useStore()
  const [found, setFound] = useState(false)
  const [name, setName] = useState(persona.name)
  const [av, setAv] = useState(draft.level === 'primary' ? persona.avatar : TEEN_COLORS[0])
  useEffect(() => {
    const tm = setTimeout(() => setFound(true), 900)
    return () => clearTimeout(tm)
  }, [])
  const className = draft.level === 'primary' ? `${draft.year} ${persona.className.split(' ')[1]}` : `${draft.year} ${persona.className.split(' ').slice(1).join(' ')}`
  const kid = draft.level === 'primary'
  return (
    <OnbLayout
      step={3}
      title={t('Found your class!', 'Kelas kamu dijumpai!')}
      sub={t('Your teacher will see your progress — never your private chats with Tim.', 'Guru akan nampak kemajuan kamu — bukan perbualan peribadi dengan Tim.')}
      cta={<Btn kind="ink" block disabled={!found || !name.trim()} onClick={() => nav.push('WarmupIntro', { draft: { ...draft, name: name.trim(), className, avatar: kid ? av : null, avatarBg: kid ? persona.avatarBg : av, prefs: draft.level === 'primary' && draft.year <= 3 ? ['audio', 'picture'] : ['hint', 'steps'], dlp: state.lang === 'en' } })}>{t('That’s me', 'Itu saya')}</Btn>}
    >
      <div className="code-box">
        <span className="faint small">{t('Class code', 'Kod kelas')}</span>
        <span className="code">{CODES[pack].split('').map((c, i) => <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>{c}</motion.span>)}</span>
      </div>
      <AnimatePresence>
        {found ? (
          <motion.div className="class-card" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
            <div className="class-card-top">
              <span className="class-badge">{className}</span>
              <CheckCircle size={22} weight="fill" color="var(--good)" />
            </div>
            <b>{persona.school}</b>
            <span className="faint small">{yearLabel(draft.level, draft.year, lang)} · {t('Class teacher', 'Guru kelas')}: {persona.teacher}</span>
          </motion.div>
        ) : (
          <div className="class-card shimmer" style={{ height: 96 }} />
        )}
      </AnimatePresence>
      <div className="eyebrow" style={{ margin: '22px 0 8px' }}>{t('What should Tim call you?', 'Tim patut panggil kamu apa?')}</div>
      <input className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={18} />
      <div className="eyebrow" style={{ margin: '18px 0 10px' }}>{t('Pick your look', 'Pilih rupa kamu')}</div>
      <div className="avatar-pick">
        {(kid ? KID_AVATARS : TEEN_COLORS).map((a) => (
          <Tap key={a} className={cx('avatar-opt', a === av && 'on')} onClick={() => setAv(a)} scale={0.9}>
            {kid ? <Avatar emoji={a} size={46} color="#fff" /> : <Avatar name={name || 'A'} size={46} color={a} />}
          </Tap>
        ))}
      </div>
    </OnbLayout>
  )
}

/* ---------------- Preferences ---------------- */
export function Prefs({ draft }) {
  const nav = useNav()
  const t = useT()
  const { state } = useStore()
  const tunas = draft.level === 'primary' && draft.year <= 3
  const [dlp, setDlp] = useState(state.lang === 'en')
  const [prefs, setPrefs] = useState(tunas ? ['audio', 'picture'] : ['hint', 'steps'])
  const toggle = (k) => setPrefs((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))
  const opts = [
    { k: 'hint', e: '💡', l: t('Give me a hint first', 'Beri petunjuk dahulu') },
    { k: 'picture', e: '🖼️', l: t('Show me a picture', 'Tunjuk gambar') },
    { k: 'steps', e: '🪜', l: t('Walk me through the steps', 'Tunjuk langkah demi langkah') },
    { k: 'examples', e: '🛒', l: t('Real-life examples', 'Contoh kehidupan sebenar') },
    { k: 'audio', e: '🔊', l: t('Read it out to me', 'Bacakan untuk saya') },
    { k: 'retry', e: '🔁', l: t('Let me try again on my own', 'Biar saya cuba sendiri dulu') },
  ]
  return (
    <OnbLayout
      step={5}
      title={t('When you’re stuck…', 'Bila kamu tersekat…')}
      sub={t('Pick what helps you most. Tim will learn the rest as you go.', 'Pilih yang paling membantu. Tim akan belajar selebihnya.')}
      cta={<Btn kind="ink" block onClick={() => nav.push('WarmupIntro', { draft: { ...draft, prefs, dlp } })}>{t('Continue', 'Teruskan')}</Btn>}
    >
      <div className="pref-grid">
        {opts.map((o) => (
          <Tap key={o.k} className={cx('pref-chip', prefs.includes(o.k) && 'on')} onClick={() => toggle(o.k)} scale={0.95}>
            <span className="pref-e">{o.e}</span>
            <span>{o.l}</span>
            {prefs.includes(o.k) && <motion.span className="pref-check" initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={12} weight="bold" /></motion.span>}
          </Tap>
        ))}
      </div>
      {!tunas && (
        <div className="dlp-box">
          <div className="eyebrow">{t('Maths & Science are taught in', 'Matematik & Sains diajar dalam')}</div>
          <Seg value={dlp ? 'en' : 'ms'} onChange={(v) => setDlp(v === 'en')} options={[{ value: 'en', label: t('English (DLP)', 'Bahasa Inggeris (DLP)') }, { value: 'ms', label: 'Bahasa Melayu' }]} />
          <span className="tiny faint">{t('This only changes question language. The app stays in your chosen language.', 'Ini hanya menukar bahasa soalan. Aplikasi kekal dalam bahasa pilihan kamu.')}</span>
        </div>
      )}
    </OnbLayout>
  )
}

/* ---------------- Warm-up intro ---------------- */
export function WarmupIntro({ draft }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const tunas = draft.level === 'primary' && draft.year <= 3
  const kid = draft.level === 'primary'
  const n = tunas ? 3 : 5
  const short = useScreenH() < 700
  useEffect(() => {
    if (tunas) speak(t(`Hi ${draft.name}! Let's play ${n} quick questions!`, `Hai ${draft.name}! Jom main ${n} soalan pantas!`), lang)
  }, []) // eslint-disable-line
  return (
    <OnbLayout
      step={4}
      title={t(`Nice to meet you, ${draft.name}!`, `Selamat berkenalan, ${draft.name}!`)}
      cta={
        <div className="col gap-4">
          <Btn kind="ink" block className="big" onClick={() => nav.push('Warmup', { draft })}>{t('Let’s go', 'Jom mula')}</Btn>
          <button className="fb-skip" onClick={() => nav.push('MapReveal', { draft, results: [] })}>{t('Skip for now', 'Langkau dahulu')}</button>
        </div>
      }
    >
      <div className="warm-intro">
        <div className="warm-bubble">
          <p>{t(`I’m Tim 👋 Before we start, ${n} quick questions so I know where you are.`, `Saya Tim 👋 Sebelum mula, ${n} soalan pantas supaya saya tahu tahap kamu.`)}</p>
          {!short && <p className="faint">{t('No marks. No pressure. Wrong answers actually help me more.', 'Tiada markah. Tiada tekanan. Jawapan salah sebenarnya lebih membantu saya.')}</p>}
        </div>
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 }}>
          {kid ? <TutorMark size={short ? 60 : 80} mood="happy" gesture="wave" talking /> : <TutorMark variant="mark" className="mark-hero" size={short ? 60 : 80} gesture="wave" talking />}
        </motion.div>
        <div className="warm-facts" style={short ? { display: 'none' } : undefined}>
          <span><Sparkle size={14} weight="fill" /> {t('Adapts after every answer', 'Menyesuaikan selepas setiap jawapan')}</span>
          <span><Sparkle size={14} weight="fill" /> {t(`About ${tunas ? 1 : 2} minutes`, `Kira-kira ${tunas ? 1 : 2} minit`)}</span>
        </div>
      </div>
    </OnbLayout>
  )
}

/* ---------------- Warm-up (adaptive) ---------------- */
export function Warmup({ draft }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const packId = packFor(draft.level, draft.year)
  const pack = PACKS[packId]
  const tunas = packId === 'tunas'
  const total = tunas ? 3 : 5
  const [cur, setCur] = useState(pack.warmup.start)
  const [results, setResults] = useState([])
  const [picked, setPicked] = useState(null)
  const [adapt, setAdapt] = useState(null)
  const q = pack.warmup.items[cur]
  const idx = results.length

  useEffect(() => {
    if (tunas) speak(tr2(q.prompt, lang), lang)
  }, [cur]) // eslint-disable-line

  const choose = (o, i) => {
    if (picked != null) return
    setPicked(i)
    const correct = !!o.correct
    const next = [...results, { id: cur, skill: q.skill, correct, level: q.level }]
    setAdapt(correct ? 'up' : 'down')
    setTimeout(() => {
      if (next.length >= total) {
        nav.replace('MapReveal', { draft, results: next }, 'fade')
        return
      }
      setResults(next)
      setPicked(null)
      setAdapt(null)
      let n = correct ? q.up : q.down
      if (next.find((r) => r.id === n)) n = Object.keys(pack.warmup.items).find((k) => !next.find((r) => r.id === k)) || n
      setCur(n)
    }, 1100)
  }

  return (
    <Screen>
      <div className="onb">
        <div className="onb-top">
          <IconBtn className="white" onClick={() => nav.pop()}><ArrowLeft size={20} weight="bold" /></IconBtn>
          <div className="warm-dots">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={cx(i < idx && (results[i]?.correct ? 'ok' : 'no'), i === idx && 'cur')} />
            ))}
          </div>
          <div style={{ width: 42 }} />
        </div>
        <div className="onb-body">
          <div className="warm-meta">
            <span className="eyebrow">{t('Warm-up', 'Memanaskan badan')} · {idx + 1}/{total}</span>
            <AnimatePresence>
              {adapt && (
                <motion.span className={cx('chip sm', adapt === 'up' ? 'good' : 'kunyit')} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {adapt === 'up' ? <ArrowUp size={12} weight="bold" /> : <ArrowDown size={12} weight="bold" />}
                  {adapt === 'up' ? t('Adapting · a bit harder', 'Menyesuaikan · lebih mencabar') : t('Adapting · noted', 'Menyesuaikan · dicatat')}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
              <div className="warm-q">
                <div className="row gap-8" style={{ justifyContent: 'space-between' }}>
                  <h2 className="h2 q-prompt">{tr2(q.prompt, lang)}</h2>
                  {tunas && <IconBtn className="white round" onClick={() => speak(tr2(q.prompt, lang), lang)}><SpeakerHigh size={20} weight="fill" /></IconBtn>}
                </div>
                {q.math && <div className="q-math"><MathText>{q.math}</MathText></div>}
                {q.picture && <div className="q-picture"><Picture p={q.picture} size={36} /></div>}
                {q.word && <div className="q-word">{q.word.emoji}</div>}
              </div>
              <div className={cx('warm-opts', tunas && 'kid')}>
                {q.options.map((o, i) => {
                  const state = picked == null ? '' : i === picked ? (o.correct ? 'right' : 'noted') : ''
                  return (
                    <Tap key={i} className={cx('warm-opt', state)} onClick={() => choose(o, i)} scale={0.97}>
                      <MathText>{tr2(o.text, lang)}</MathText>
                      {state === 'right' && <Check size={18} weight="bold" />}
                    </Tap>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Screen>
  )
}

const tr2 = (v, lang) => (typeof v === 'object' && v ? (lang === 'ms' ? v.ms ?? v.en : v.en ?? v.ms) : v)

/* ---------------- Map reveal ---------------- */
export function MapReveal({ draft, results = [] }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { actions } = useStore()
  const packId = packFor(draft.level, draft.year)
  const pack = PACKS[packId]
  const seed = useMemo(() => pack.seed(), [pack])
  const strong = Object.entries(seed.skills).filter(([k, v]) => pack.skills[k] && v >= 70).sort((a, b) => b[1] - a[1]).slice(0, 2)
  const rootSkill = pack.skills[pack.map.root]
  const currentSkill = pack.skills[pack.map.current]

  const finish = () => {
    actions.completeOnboarding(draft)
    nav.setTab('home')
    nav.reset('StudentTabs', {}, 'fade')
    setTimeout(() => nav.toast(t(`Welcome, ${draft.name}!`, `Selamat datang, ${draft.name}!`), { icon: '🌱', sub: t('Your first session is ready', 'Sesi pertama kamu sudah sedia') }), 500)
  }

  return (
    <Screen tone="light" className="map-notebook">
      <main className="map-scroll">
        <header className="map-cover">
          <div className="map-imprint"><span>{yearLabel(draft.level, draft.year, lang)}</span><span>{t('Mathematics', 'Matematik')}</span></div>
          <h1>{t('Your Understanding Map', 'Peta Kefahaman kamu')}</h1>
          <p>{t('Follow the ink from an earlier skill to your class topic.', 'Ikuti jejak dakwat daripada kemahiran asas ke topik kelas kamu.')}</p>
        </header>
        <div className="map-page">
          <CurriculumPlate pack={pack} />
          <section className="map-report">
            <h2>{t('Your starting point', 'Titik mula kamu')}</h2>
            <dl>
              {strong.length > 0 && <div><dt>{t('Strong skills', 'Kemahiran kukuh')}</dt><dd>{strong.map(([k]) => tr2(pack.skills[k].name, lang)).join(' · ')}</dd></div>}
              <div><dt>{t('Practise first', 'Latih dahulu')}</dt><dd>{tr2(rootSkill.name, lang)}<small>{tr2(rootSkill.where, lang)}</small></dd></div>
              <div><dt>{t('Then in class', 'Kemudian di kelas')}</dt><dd>{tr2(currentSkill.name, lang)}</dd></div>
            </dl>
            {results.length > 0 && <p>{t(`${results.length} warm-up questions completed`, `${results.length} soalan pemanasan selesai`)}</p>}
          </section>
        </div>
      </main>
      <footer className="map-footer"><Btn kind="ink" block onClick={finish} iconRight={<ArrowRight size={18}/>}>{t('Start learning', 'Mula belajar')}</Btn></footer>
    </Screen>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, Student, ChalkboardTeacher, UsersThree, Buildings, QrCode, Key, IdentificationCard, Check, SpeakerHigh, ArrowUp, ArrowDown, Sparkle, CheckCircle } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Btn, IconBtn, Seg, Tap, Rise, Avatar } from '../../components/ui.jsx'
import { Kancil, BrandMark, Logo } from '../../components/Kancil.jsx'
import { fx, LiveKancil, Twinkles, Stagger, Pop, BOUNCY } from '../../components/fx.jsx'
import { MathText } from '../../components/MathText.jsx'
import { Picture } from '../../components/Visuals.jsx'
import { PACKS, PERSONAS, packFor } from '../../data/packs.js'
import { yearLabel } from '../../data/curriculum.js'
import { speak } from '../../lib/speech.js'
import { cx } from '../../lib/util.js'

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
const GLYPHS = [
  { c: '+', x: 14, y: 22, r: -20 }, { c: '÷', x: 78, y: 18, r: 25 }, { c: '×', x: 86, y: 52, r: -15 },
  { c: 'π', x: 10, y: 60, r: 18 }, { c: '√', x: 70, y: 78, r: -10 }, { c: 'A', x: 24, y: 82, r: 12 },
  { c: '=', x: 50, y: 12, r: 0 }, { c: '%', x: 90, y: 34, r: 20 }, { c: '?', x: 6, y: 40, r: -12 },
]

function AnimatedMark({ size = 96 }) {
  const svgT = { transformBox: 'view-box' }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} style={{ overflow: 'visible' }}>
      <motion.rect width="64" height="64" rx="19" fill="#D2F46C" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 13 }} style={{ ...svgT, transformOrigin: '32px 32px' }} />
      <motion.g initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 9, delay: 0.42 }} style={{ ...svgT, transformOrigin: '26px 29px' }}>
        <ellipse cx="22.5" cy="20" rx="4.6" ry="10" transform="rotate(-28 22.5 20)" fill="#0E4F3D" />
      </motion.g>
      <motion.g initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 9, delay: 0.52 }} style={{ ...svgT, transformOrigin: '38px 29px' }}>
        <ellipse cx="41.5" cy="20" rx="4.6" ry="10" transform="rotate(28 41.5 20)" fill="#0E4F3D" />
      </motion.g>
      <motion.circle cx="32" cy="38" r="14" fill="#0E4F3D" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 12, delay: 0.22 }} style={{ ...svgT, transformOrigin: '32px 38px' }} />
      <motion.g initial={{ scaleY: 0 }} animate={{ scaleY: [0, 1, 1, 0.1, 1] }} transition={{ duration: 1.6, times: [0, 0.2, 0.75, 0.85, 1], delay: 0.7 }} style={{ ...svgT, transformOrigin: '32px 36px' }}>
        <circle cx="26.5" cy="36" r="2.6" fill="#D2F46C" />
        <circle cx="37.5" cy="36" r="2.6" fill="#D2F46C" />
      </motion.g>
      <motion.ellipse cx="32" cy="43" rx="2.4" ry="1.7" fill="#D2F46C" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} />
    </svg>
  )
}

export function Splash() {
  const nav = useNav()
  useEffect(() => {
    const t = setTimeout(() => nav.replace('Welcome', {}, 'fade'), 2700)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line
  return (
    <Screen tone="light" bg="var(--jade-deep)">
      <div className="splash grain">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="splash-ring" initial={{ scale: 0.3, opacity: 0.7 }} animate={{ scale: 3.4, opacity: 0 }} transition={{ duration: 2.4, delay: 0.25 + i * 0.4, ease: 'easeOut' }} />
        ))}
        {GLYPHS.map((g, i) => (
          <motion.span key={i} className="splash-glyph" style={{ left: g.x + '%', top: g.y + '%' }} initial={{ opacity: 0, y: 30, scale: 0.4 }} animate={{ opacity: [0, 0.55, 0.55, 0], y: -36, scale: 1, rotate: g.r }} transition={{ duration: 2.6, delay: 0.15 + i * 0.07, ease: 'easeOut' }}>
            {g.c}
          </motion.span>
        ))}
        <motion.div initial={{ y: 10 }} animate={{ y: [10, 0, -4, 0] }} transition={{ duration: 1.6, delay: 0.2 }}>
          <AnimatedMark size={100} />
        </motion.div>
        <div className="splash-word">
          {'faham'.split('').map((ch, i) => (
            <motion.b key={i} initial={{ y: 44, opacity: 0, rotate: 14 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 17, delay: 0.6 + i * 0.065 }}>{ch}</motion.b>
          ))}
          <motion.span initial={{ y: -70, opacity: 0 }} animate={{ y: [-70, 0, -16, 0], opacity: 1 }} transition={{ delay: 1.05, duration: 0.75, times: [0, 0.5, 0.75, 1] }}>.</motion.span>
        </div>
        <motion.div className="splash-tag" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          Bukan sekadar jawapan. Kefahaman.
        </motion.div>
        <motion.div className="splash-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 2, ease: 'easeInOut' }} />
      </div>
    </Screen>
  )
}

/* ---------------- Welcome ---------------- */
const FLOATERS = [
  { x: 16, y: 112, r: -8, el: <span className="fl-card"><span className="tp">TP5</span> <b>↑</b></span>, d: 0.2 },
  { x: 214, y: 92, r: 6, el: <span className="fl-card math">H₂SO₄ · pH 1</span>, d: 0.35 },
  { x: 224, y: 214, r: -5, el: <span className="fl-card">ΔH = −57 kJ mol⁻¹</span>, d: 0.5 },
  { x: 14, y: 302, r: 7, el: <span className="fl-card">6.02 × 10²³ mol⁻¹</span>, d: 0.65 },
]

export function Welcome() {
  const nav = useNav()
  const { state, actions } = useStore()
  const t = useT()
  return (
    <Screen tone="dark">
      <div className="welcome">
        <div className="welcome-art">
          <div style={{ position: 'relative', width: '100%', maxWidth: 390, height: '100%', margin: '0 auto' }}>
            <div className="welcome-blob" />
            <div className="welcome-ring" />
            <Twinkles n={8} color="#0E4F3D" seed={5} />
            {FLOATERS.map((f, i) => (
              <motion.div key={i} className="floater" style={{ left: f.x, top: f.y, rotate: f.r }} initial={{ opacity: 0, y: 20, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: f.d, type: 'spring', stiffness: 200, damping: 18 }}>
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>{f.el}</motion.div>
              </motion.div>
            ))}
            <motion.div className="welcome-kancil" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 160, damping: 16 }}>
              <LiveKancil size={190} lang={state.lang} />
            </motion.div>
          </div>
        </div>
        <div className="welcome-bottom">
          <Rise delay={0.2}><Logo size={22} /></Rise>
          <Rise delay={0.28}>
            <h1 className="welcome-h">{t('Not just answers.', 'Bukan sekadar jawapan.')}<br /><span>{t('Understanding.', 'Kefahaman.')}</span></h1>
          </Rise>
          <Rise delay={0.36}>
            <p className="welcome-p">{t('A personal tutor that finds out why you got it wrong — then helps you fix it for good.', 'Tutor peribadi yang mencari punca kamu silap — kemudian membantu kamu membaikinya untuk selamanya.')}</p>
          </Rise>
          <Rise delay={0.44}>
            <Seg value={state.lang} onChange={actions.setLang} options={[{ value: 'ms', label: 'Bahasa Melayu' }, { value: 'en', label: 'English' }]} />
          </Rise>
          <Rise delay={0.5}>
            <Btn kind="ink" block onClick={() => nav.push('RolePick')} style={{ marginTop: 14 }}>{t('Get started', 'Mula')}</Btn>
          </Rise>
        </div>
      </div>
    </Screen>
  )
}

/* ---------------- Role pick ---------------- */
export function RolePick() {
  const nav = useNav()
  const t = useT()
  const { actions } = useStore()
  const roles = [
    { k: 'student', icon: <Student size={26} weight="duotone" />, title: t('Student', 'Murid'), sub: t('Learn with Kancil, your personal tutor', 'Belajar bersama Kancil, tutor peribadi kamu'), bg: 'var(--lime)' },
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
    <OnbLayout title={t('Who’s using Faham?', 'Siapa yang menggunakan Faham?')} sub={t('Each role sees a different app, built for what they need.', 'Setiap peranan melihat aplikasi berbeza, dibina untuk keperluan masing-masing.')}>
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
          <span className="grow"><b>{t('Continue with DELIMa', 'Teruskan dengan DELIMa')}</b><span>{t('Your MOE student ID (m-xxxx@moe-dl.edu.my)', 'ID murid KPM kamu (m-xxxx@moe-dl.edu.my)')}</span></span>
          {busy === 'delima' && <span className="spinner sm" />}
        </Tap>
        <Tap className="signin-opt" onClick={() => go('code')}>
          <span className="signin-ico"><Key size={24} weight="duotone" /></span>
          <span className="grow"><b>{t('I have a class code', 'Saya ada kod kelas')}</b><span>{t('From your teacher, e.g. 2AMN-7K3', 'Daripada guru, cth. 2AMN-7K3')}</span></span>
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
    { level: 'primary', name: t('Primary school', 'Sekolah Rendah'), sub: 'KSSR', years: [1, 2, 3, 4, 5, 6], word: t('Year', 'Tahun'), art: <Kancil size={40} mood="joy" /> },
    { level: 'secondary', name: t('Secondary school', 'Sekolah Menengah'), sub: 'KSSM · SPM', years: [1, 2, 3, 4, 5], word: t('Form', 'Tingkatan'), art: <Kancil variant="mark" size={34} /> },
  ]
  return (
    <OnbLayout step={2} title={t('What year are you in?', 'Kamu tahun berapa?')} sub={t('Tap your year. Faham changes to suit your age.', 'Tekan tahun kamu. Faham menyesuaikan dengan umur kamu.')}>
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
    tunas: { name: 'Tunas', desc: t('Big buttons, pictures, read-aloud, and Kancil by your side.', 'Butang besar, gambar, bacaan suara dan Kancil di sisi.'), color: '#BFEBD6' },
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
          <div className="mode-preview-art">{mode === 'secondary' ? <Kancil variant="mark" size={44} /> : <Kancil size={56} mood={mode === 'tunas' ? 'joy' : 'happy'} />}</div>
          <div>
            <div className="eyebrow" style={{ color: 'var(--ink-2)' }}>{t('Your experience', 'Pengalaman kamu')} · Mod {MODES[mode].name}</div>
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
const KID_AVATARS = ['🐢', '🦋', '🐯', '🦉', '🐘', '🐱', '🐼', '🦊']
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
    const tc = setTimeout(() => fx.confetti({ from: document.querySelector('.class-card:not(.shimmer)'), count: 36, power: 9 }), 1050)
    return () => { clearTimeout(tm); clearTimeout(tc) }
  }, [])
  const className = draft.level === 'primary' ? `${draft.year} ${persona.className.split(' ')[1]}` : `${draft.year} ${persona.className.split(' ').slice(1).join(' ')}`
  const kid = draft.level === 'primary'
  return (
    <OnbLayout
      step={3}
      title={t('Found your class!', 'Kelas kamu dijumpai!')}
      sub={t('Your teacher will see your progress — never your private chats with Kancil.', 'Guru akan nampak kemajuan kamu — bukan perbualan peribadi dengan Kancil.')}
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
      <div className="eyebrow" style={{ margin: '22px 0 8px' }}>{t('What should Kancil call you?', 'Kancil patut panggil kamu apa?')}</div>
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
      sub={t('Pick what helps you most. Kancil will learn the rest as you go.', 'Pilih yang paling membantu. Kancil akan belajar selebihnya.')}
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
  useEffect(() => {
    if (tunas) speak(t(`Hi ${draft.name}! Let's play ${n} quick questions!`, `Hai ${draft.name}! Jom main ${n} soalan pantas!`), lang)
  }, []) // eslint-disable-line
  return (
    <OnbLayout
      step={4}
      title={t(`Nice to meet you, ${draft.name}!`, `Selamat berkenalan, ${draft.name}!`)}
      cta={
        <div className="col gap-8">
          <Btn kind="ink" block onClick={() => nav.push('Warmup', { draft })}>{t('Let’s go', 'Jom mula')}</Btn>
          <Btn kind="ghost" block onClick={() => nav.push('MapReveal', { draft, results: [] })}>{t('Skip for now', 'Langkau dahulu')}</Btn>
        </div>
      }
    >
      <div className="warm-intro">
        <div className="warm-bubble">
          <p>{t(`I’m Kancil 👋 Before we start, ${n} quick questions so I know where you are.`, `Saya Kancil 👋 Sebelum mula, ${n} soalan pantas supaya saya tahu tahap kamu.`)}</p>
          <p className="faint">{t('No marks. No pressure. Wrong answers actually help me more.', 'Tiada markah. Tiada tekanan. Jawapan salah sebenarnya lebih membantu saya.')}</p>
        </div>
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 }}>
          {kid ? <Kancil size={180} mood="happy" talking /> : <div className="mark-hero"><Kancil variant="mark" size={120} talking /></div>}
        </motion.div>
        <div className="warm-facts">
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
    if (correct) fx.confetti({ from: document.querySelectorAll('.warm-opt')[i], count: 34, power: 9 })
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
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), 1900)
    return () => clearTimeout(a)
  }, [])
  const nodes = pack.map.nodes
  const W = 350
  const H = pack.map.height
  const sx = (x) => (x / 380) * W
  const scaleY = 300 / H
  const strong = Object.entries(seed.skills).filter(([k, v]) => pack.skills[k] && v >= 70).sort((a, b) => b[1] - a[1]).slice(0, 2)
  const rootSkill = pack.skills[pack.map.root]
  const currentSkill = pack.skills[pack.map.current]
  const wrongs = results.filter((r) => !r.correct)

  const finish = () => {
    fx.celebrate()
    actions.completeOnboarding(draft)
    nav.setTab('home')
    nav.reset('StudentTabs', {}, 'fade')
    setTimeout(() => nav.toast(t(`Welcome, ${draft.name}!`, `Selamat datang, ${draft.name}!`), { icon: '🌱', sub: t('Your first session is ready', 'Sesi pertama kamu sudah sedia') }), 500)
  }

  return (
    <Screen tone="light" bg="var(--jade-deep)">
      <div className="reveal grain">
        <motion.div className="reveal-head" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <span className="chip sm glass"><Sparkle size={12} weight="fill" /> {t('Built just now', 'Baru dibina')}</span>
          <h1 className="h1" style={{ color: '#fff', marginTop: 12 }}>{t('Your Understanding Map', 'Peta Kefahaman kamu')}</h1>
          <p className="reveal-sub">{t('Every dot is a skill. Lines show what each skill is built on.', 'Setiap titik ialah satu kemahiran. Garis menunjukkan asas setiap kemahiran.')}</p>
        </motion.div>
        <div className="reveal-map">
          <svg viewBox={`0 0 ${W} 300`} width="100%">
            {pack.map.edges.map(([a, b], i) => {
              const A = nodes.find((n) => n.id === a)
              const B = nodes.find((n) => n.id === b)
              if (!A || !B) return null
              return <motion.line key={i} x1={sx(A.x)} y1={A.y * scaleY} x2={sx(B.x)} y2={B.y * scaleY} stroke="rgba(255,255,255,.18)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }} />
            })}
            {nodes.map((n, i) => {
              const v = seed.skills[n.id] ?? 0
              const isRoot = n.id === pack.map.root
              const isCur = n.id === pack.map.current
              const fill = v === 0 ? 'rgba(255,255,255,.12)' : isRoot ? 'var(--coral)' : v >= 70 ? 'var(--lime)' : v >= 50 ? '#9ED58B' : '#FFB938'
              return (
                <motion.g key={n.id} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 + i * 0.08, type: 'spring', stiffness: 300, damping: 18 }} style={{ transformOrigin: `${sx(n.x)}px ${n.y * scaleY}px` }}>
                  {(isRoot || isCur) && <circle cx={sx(n.x)} cy={n.y * scaleY} r="15" fill="none" stroke={isRoot ? 'var(--coral)' : 'var(--lime)'} strokeWidth="1.5" opacity=".6"><animate attributeName="r" values="11;18;11" dur="2s" repeatCount="indefinite" /><animate attributeName="opacity" values=".7;0;.7" dur="2s" repeatCount="indefinite" /></circle>}
                  <circle cx={sx(n.x)} cy={n.y * scaleY} r={isCur || isRoot ? 9 : 7} fill={fill} />
                </motion.g>
              )
            })}
          </svg>
        </div>
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div className="reveal-cards" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 24 }}>
              <div className="reveal-card">
                <span className="rc-dot" style={{ background: 'var(--lime)' }} />
                <div><b>{t('Strong', 'Kukuh')}</b><span>{strong.map(([k]) => tr2(pack.skills[k].name, lang)).join(' · ')}</span></div>
              </div>
              <div className="reveal-card">
                <span className="rc-dot" style={{ background: 'var(--coral)' }} />
                <div><b>{t('Hidden root gap', 'Jurang tersembunyi')}</b><span>{tr2(rootSkill.name, lang)} · {tr2(rootSkill.where, lang)}</span></div>
              </div>
              <div className="reveal-card">
                <span className="rc-dot" style={{ background: '#fff' }} />
                <div><b>{t('Kancil will start with', 'Kancil akan mula dengan')}</b><span>{t(`Fixing the root gap, then your class topic: ${tr2(currentSkill.name, lang)}`, `Membaiki jurang itu, kemudian topik kelas: ${tr2(currentSkill.name, lang)}`)}</span></div>
              </div>
              {wrongs.length > 0 && <div className="tiny" style={{ color: 'rgba(255,255,255,.55)', marginTop: 2 }}>{t(`Based on your ${results.length} warm-up answers + what students like you usually find tricky.`, `Berdasarkan ${results.length} jawapan kamu + apa yang biasanya sukar bagi murid seperti kamu.`)}</div>}
              <Btn kind="lime" block onClick={finish} style={{ marginTop: 10 }}>{t('Enter Faham', 'Masuk Faham')}</Btn>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Screen>
  )
}

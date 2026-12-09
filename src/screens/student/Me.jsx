import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Translate, SpeakerHigh, TextAa, WifiSlash, DownloadSimple, CheckCircle, ChatCircleText, ShieldCheck, Brain, ArrowsClockwise, SignOut, CaretRight, GraduationCap, Flask, CellSignalLow, Users } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Avatar, Seg, Switch, Tap, Btn, Rise, Collapse } from '../../components/ui.jsx'
import { TutorMark, Wordmark } from '../../components/Brand.jsx'
import { yearLabel, LEVELS } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'

export function Me() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions, progress, mode } = useStore()
  const p = state.profile
  const s = state.settings
  const kid = mode !== 'secondary'
  const [dl, setDl] = useState(null)
  // young students see only what they'd change themselves; the rest is for grown-ups
  const [more, setMore] = useState(!kid)

  const download = () => {
    if (s.offlinePack === 'done' || dl != null) return
    setDl(0)
  }
  useEffect(() => {
    if (dl == null) return
    if (dl >= 100) { actions.downloadPack('done'); setDl(null); nav.toast(t('Offline pack ready', 'Pek luar talian sedia'), { icon: <WifiSlash size={16} weight="bold" />, sub: t('Works with no data for 2 weeks', 'Berfungsi tanpa data selama 2 minggu') }); return }
    const tm = setTimeout(() => setDl((v) => Math.min(100, v + 7 + Math.random() * 12)), 120)
    return () => clearTimeout(tm)
  }, [dl]) // eslint-disable-line

  const signOut = () => nav.openSheet((close) => (
    <div className="sheet-body">
      <div className="h3">{t('Switch student?', 'Tukar murid?')}</div>
      <p className="sheet-p">{t('This replays first launch so you can try a different year or level. Your demo progress is kept per level.', 'Ini mengulang pelancaran pertama supaya kamu boleh cuba tahun atau tahap lain. Kemajuan demo disimpan mengikut tahap.')}</p>
      <div className="col gap-8" style={{ marginTop: 16 }}>
        <Btn kind="ink" block onClick={() => { close(); actions.restartOnboarding(); nav.setTab('home'); nav.reset('Splash', { replayFilm: true }) }}>{t('Replay first launch', 'Ulang pelancaran pertama')}</Btn>
        <Btn kind="ghost" block onClick={close}>{t('Cancel', 'Batal')}</Btn>
      </div>
    </div>
  ))

  return (
    <Screen>
      <div className="scroll">
        <div className="pad tab-head">
          <h1 className="h1">{t('Me', 'Saya')}</h1>
        </div>
        <div className="pad">
          <Rise className="me-card">
            <motion.span whileTap={{ scale: 0.9, rotate: -8 }} style={{ display: 'inline-flex' }}>
              <Avatar name={p.name} emoji={p.avatar} color={p.avatarBg} size={64} />
            </motion.span>
            <div className="grow">
              <div className="me-name">{p.name}</div>
              <div className="me-sub">{yearLabel(p.level, p.year, lang)} · {p.className}</div>
              {!kid && <div className="me-sub faint">{p.school}</div>}
            </div>
            {!kid && <span className="chip sm ink">{LEVELS[p.level].curriculum}</span>}
          </Rise>
          <div className="me-stats">
            <div><b className="num">{progress.sessionsCompleted}</b><span>{t('sessions', 'sesi')}</span></div>
            <div><b className="num">{progress.answered}</b><span>{t('questions', 'soalan')}</span></div>
            <div><b className="num">{Object.values(progress.mis).filter((x) => x === 'fixed').length}</b><span>{t('fixed', 'dibaiki')}</span></div>
          </div>
        </div>

        <Group title={t('Language', 'Bahasa')}>
          <Row icon={<Translate size={19} weight="duotone" />} title={t('App language', 'Bahasa aplikasi')}>
            <div className="list-seg"><Seg value={state.lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} /></div>
          </Row>
          {!kid && (p.level === 'secondary' || p.year >= 1) && (
            <Row icon={<Flask size={19} weight="duotone" />} title={t('Maths & Science in English (DLP)', 'Matematik & Sains dalam BI (DLP)')} sub={t('Matches how your class is taught', 'Sepadan dengan cara kelas kamu diajar')}>
              <Switch on={!!p.dlp} onChange={(v) => actions.setProfile({ dlp: v })} />
            </Row>
          )}
        </Group>

        <Group title={t('Learning', 'Pembelajaran')}>
          <Row icon={<SpeakerHigh size={19} weight="duotone" />} title={t('Read questions aloud', 'Bacakan soalan')} sub={kid ? t('Tim reads to you', 'Tim bacakan untuk kamu') : t('Useful for long questions', 'Berguna untuk soalan panjang')}>
            <Switch on={s.readAloud} onChange={(v) => actions.setSetting('readAloud', v)} />
          </Row>
          <Row icon={<TextAa size={19} weight="duotone" />} title={t('Text size', 'Saiz teks')}>
            <div className="list-seg"><Seg value={s.textSize} onChange={(v) => actions.setSetting('textSize', v)} options={[{ value: 'md', label: 'A' }, { value: 'lg', label: 'A+' }]} /></div>
          </Row>
          <Row icon={<Brain size={19} weight="duotone" />} title={t('How Tim teaches', 'Cara Tim mengajar')} onClick={() => nav.openSheet(() => <HowSheet />)} chevron />
        </Group>

        {kid && (
          <div className="pad" style={{ marginTop: 14 }}>
            <button className="me-more" onClick={() => setMore((m) => !m)} aria-expanded={more}>
              <Users size={18} weight="duotone" />
              <span className="grow">{t('For parents & teachers', 'Untuk ibu bapa & guru')}</span>
              <CaretRight size={16} weight="bold" style={{ transform: more ? 'rotate(90deg)' : 'none', transition: 'transform .25s' }} />
            </button>
          </div>
        )}

        <Collapse open={more}>
        {kid && (p.level === 'secondary' || p.year >= 1) && (
          <Group title={t('Language', 'Bahasa')}>
            <Row icon={<Flask size={19} weight="duotone" />} title={t('Maths & Science in English (DLP)', 'Matematik & Sains dalam BI (DLP)')} sub={t('Matches how your class is taught', 'Sepadan dengan cara kelas kamu diajar')}>
              <Switch on={!!p.dlp} onChange={(v) => actions.setProfile({ dlp: v })} />
            </Row>
          </Group>
        )}
        <Group title={t('Data & offline', 'Data & luar talian')}>
          <Row icon={<CellSignalLow size={19} weight="duotone" />} title={t('Data saver', 'Penjimat data')} sub={t('Text-first, ~2 MB a week', 'Teks dahulu, ~2 MB seminggu')}>
            <Switch on={s.dataSaver} onChange={(v) => actions.setSetting('dataSaver', v)} />
          </Row>
          <Row icon={<WifiSlash size={19} weight="duotone" />} title={t('Offline pack · 2 weeks', 'Pek luar talian · 2 minggu')} sub={s.offlinePack === 'done' ? t('Downloaded · 18 MB · syncs when online', 'Dimuat turun · 18 MB · segerak apabila dalam talian') : t('For school Wi-Fi → home with no data', 'Muat di Wi-Fi sekolah → guna di rumah tanpa data')}>
            {s.offlinePack === 'done' ? (
              <span className="dl-done"><CheckCircle size={22} weight="fill" /></span>
            ) : dl != null ? (
              <span className="dl-ring"><svg width="30" height="30"><circle cx="15" cy="15" r="12" stroke="rgba(19,34,28,.1)" strokeWidth="3" fill="none" /><circle cx="15" cy="15" r="12" stroke="var(--jade-2)" strokeWidth="3" fill="none" strokeDasharray={75.4} strokeDashoffset={75.4 * (1 - dl / 100)} strokeLinecap="round" transform="rotate(-90 15 15)" /></svg></span>
            ) : (
              <button className="dl-btn" onClick={download}><DownloadSimple size={16} weight="bold" /> 18 MB</button>
            )}
          </Row>
        </Group>

        <Group title={t('Family & privacy', 'Keluarga & privasi')}>
          <Row icon={<ChatCircleText size={19} weight="duotone" />} title={t('Weekly report to parents', 'Laporan mingguan kepada ibu bapa')} sub={t('Via WhatsApp, every Sunday', 'Melalui WhatsApp, setiap Ahad')}>
            <Switch on={s.parentReports} onChange={(v) => actions.setSetting('parentReports', v)} />
          </Row>
          {s.parentReports && <Row icon={<Users size={19} weight="duotone" />} title={t('Preview what they see', 'Pratonton apa yang mereka lihat')} onClick={() => nav.push('ParentPreview')} chevron />}
          <Row icon={<ShieldCheck size={19} weight="duotone" />} title={t('Privacy & your data', 'Privasi & data kamu')} onClick={() => nav.openSheet(() => <PrivacySheet />)} chevron />
        </Group>

        <Group title={t('Demo', 'Demo')}>
          <Row icon={<ArrowsClockwise size={19} weight="duotone" />} title={t('Reset today’s session', 'Set semula sesi hari ini')} onClick={() => { actions.resetToday(); nav.toast(t('Today’s session is fresh again', 'Sesi hari ini baharu semula'), { icon: <ArrowsClockwise size={16} weight="bold" /> }) }} chevron />
          <Row icon={<GraduationCap size={19} weight="duotone" />} title={t('Switch student / level', 'Tukar murid / tahap')} onClick={signOut} chevron />
          <Row icon={<SignOut size={19} weight="duotone" />} title={t('Sign out', 'Log keluar')} onClick={signOut} danger />
        </Group>
        </Collapse>

        <div className="me-foot">
          <Wordmark size={18} />
          <span>v0.1 demo · {t('Made in Malaysia 🇲🇾', 'Dibuat di Malaysia 🇲🇾')}</span>
        </div>
        <div style={{ height: 110 }} />
      </div>
    </Screen>
  )
}

function Group({ title, children }) {
  return (
    <Rise className="pad" style={{ marginTop: 22 }}>
      <div className="group-title">{title}</div>
      <div className="list">{children}</div>
    </Rise>
  )
}

function Row({ icon, title, sub, children, onClick, chevron, danger }) {
  const C = onClick ? Tap : 'div'
  return (
    <C className={cx('list-row', danger && 'danger')} onClick={onClick}>
      <span className="list-ico">{icon}</span>
      <div className="grow">
        <div className="list-title">{title}</div>
        {sub && <div className="list-sub">{sub}</div>}
      </div>
      {children}
      {chevron && <CaretRight size={16} weight="bold" className="faint" />}
    </C>
  )
}

export function HowSheet() {
  const t = useT()
  const items = [
    [t('It never just gives the answer', 'Ia tidak sekadar memberi jawapan'), t('It asks what you were thinking first, because the same wrong answer can come from very different gaps.', 'Ia tanya apa yang kamu fikirkan dahulu, kerana jawapan salah yang sama boleh datang daripada jurang yang berbeza.')],
    [t('It traces the root', 'Ia menjejak punca'), t('If a Form 2 mistake comes from a Form 1 gap, it fixes the Form 1 idea first.', 'Jika kesilapan T2 berpunca daripada jurang T1, ia baiki idea T1 dahulu.')],
    [t('It checks again later', 'Ia menyemak semula kemudian'), t('Fixed ideas come back days later — that’s how we know it stuck, not just that you remembered for 5 minutes.', 'Idea yang dibaiki muncul semula beberapa hari kemudian — itulah cara kita tahu ia melekat.')],
    [t('It follows your syllabus', 'Ia mengikut sukatan kamu'), t('Every question maps to KSSR/KSSM standards, so you’re never learning something your teacher won’t test.', 'Setiap soalan dipetakan kepada standard KSSR/KSSM, jadi kamu tidak belajar sesuatu yang tidak akan diuji.')],
  ]
  return (
    <div className="sheet-body">
      <div className="row gap-12"><TutorMark variant="mark" size={40} /><div className="h3">{t('How Tim teaches', 'Cara Tim mengajar')}</div></div>
      <div className="how-list">
        {items.map(([a, b], i) => (
          <motion.div key={i} className="how-item" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}>
            <span className="num">{i + 1}</span>
            <div><b>{a}</b><p>{b}</p></div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function PrivacySheet() {
  const t = useT()
  return (
    <div className="sheet-body">
      <div className="row gap-12"><span className="sheet-ico" style={{ background: 'var(--jade-soft)' }}><ShieldCheck size={24} weight="duotone" color="var(--jade)" /></span><div className="h3">{t('Your data, your learning', 'Data kamu, pembelajaran kamu')}</div></div>
      <ul className="privacy">
        <li>{t('Your answers are only seen by you, your teacher and (weekly summary) your parents.', 'Jawapan kamu hanya dilihat oleh kamu, guru dan (ringkasan mingguan) ibu bapa kamu.')}</li>
        <li>{t('No ads. No selling data. Ever. Compliant with PDPA 2010.', 'Tiada iklan. Tiada penjualan data. Selamanya. Mematuhi PDPA 2010.')}</li>
        <li>{t('No class rankings or public leaderboards.', 'Tiada ranking kelas atau papan pendahulu awam.')}</li>
        <li>{t('Data stored in Malaysia. Your school can export or delete it anytime.', 'Data disimpan di Malaysia. Sekolah boleh eksport atau padam pada bila-bila masa.')}</li>
      </ul>
    </div>
  )
}

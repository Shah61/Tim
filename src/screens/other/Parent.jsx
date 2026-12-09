import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, Phone, DotsThreeVertical, Checks, SealCheck, Plus, Camera, Microphone, Info } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore, seedProgress } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { BrandMark } from '../../components/Kancil.jsx'
import { useDemoJumps } from '../../components/DemoPanels.jsx'
import { PACKS, PERSONAS } from '../../data/packs.js'
import { SUBJECTS } from '../../data/curriculum.js'
import { PARENT } from '../../data/classroom.js'
import { cx } from '../../lib/util.js'

const ASK = {
  lower: { en: '“Why is −12 ÷ (−3) a positive number?”', ms: '“Kenapa −12 ÷ (−3) jadi nombor positif?”' },
  primary: { en: '“How do you find ⅔ of 18 marbles?”', ms: '“Macam mana nak cari ⅔ daripada 18 guli?”' },
  tunas: { en: '“Can you count the rambutans on the table — touching each one once?”', ms: '“Boleh kira rambutan atas meja — sentuh setiap satu sekali?”' },
  spm: { en: '“Why does dissolving ammonium nitrate in a cold pack make the bag feel cold?”', ms: '“Kenapa melarutkan ammonium nitrat dalam pek sejuk menjadikan pek itu terasa sejuk?”' },
}

/* Parent role home — a messaging-app style digest */
export function ParentHome() {
  const jump = useDemoJumps()
  const t = useT()
  return <Digest packId="spm" name={PARENT.child} teacher="Cikgu Farah" onBack={null} footer={
    <div className="pd-switch">
      <button onClick={() => jump.student('spm')}>{t('Open Aiman’s app', 'Buka aplikasi Aiman')}</button>
      <button onClick={() => jump.teacher()}>{t('Teacher view', 'Paparan guru')}</button>
    </div>
  } />
}

/* Student-side preview of what parents receive */
export function ParentPreview() {
  const nav = useNav()
  const { state } = useStore()
  const p = state.profile
  return <Digest packId={p.pack} name={p.name} teacher={p.teacher} onBack={() => nav.pop()} preview />
}

function Digest({ packId, name, teacher, onBack, preview, footer }) {
  const t = useT()
  const lang = useLang()
  const { progress: myProg, state } = useStore()
  const pack = PACKS[packId]
  const prog = (state.progress[packId]) || seedProgress(packId)
  const subj = pack.subjects[0]
  const root = pack.skills[pack.map.root]
  const days = prog.rhythm.filter(Boolean).length
  const fixed = Object.values(prog.mis).filter((x) => x === 'fixed').length + prog.fixedToday.length
  const [extra, setExtra] = useState([])
  const [typing, setTyping] = useState(false)
  const ref = useRef(null)
  useEffect(() => { setTimeout(() => ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' }), 60) }, [extra.length, typing])

  const replies = [
    { me: t('Thank you 🙏', 'Terima kasih 🙏'), bot: t(`You’re welcome! A small “well done” to ${name} tonight goes a long way. 🌱`, `Sama-sama! Ucapan “syabas” kepada ${name} malam ini sangat bermakna. 🌱`) },
    { me: t(`Message ${teacher}`, `Mesej ${teacher}`), bot: t(`I’ve opened a note to ${teacher}. Teachers usually reply within one school day.`, `Saya telah buka nota kepada ${teacher}. Guru biasanya membalas dalam satu hari persekolahan.`) },
    { me: t('How can I help at home?', 'Macam mana saya boleh bantu di rumah?'), bot: t(`You don’t need to know the subject! Just ask ${name} to *teach you* the question above. Explaining it is the best practice there is.`, `Tuan/Puan tak perlu tahu subjek ini! Minta ${name} *mengajar* soalan di atas. Menerangkan ialah latihan terbaik.`) },
  ]
  const tap = (r) => {
    if (extra.find((e) => e.me === r.me)) return
    setExtra((x) => [...x, { me: r.me }])
    setTyping(true)
    setTimeout(() => { setTyping(false); setExtra((x) => [...x, { bot: r.bot, at: nowTime() }]) }, 1200)
  }

  return (
    <Screen tone="light">
      <div className="wa">
        <div className="wa-top">
          {onBack && <button className="wa-back" onClick={onBack}><ArrowLeft size={22} weight="bold" /></button>}
          <div className="wa-av"><BrandMark size={22} light /></div>
          <div className="grow">
            <b>faham. <SealCheck size={14} weight="fill" style={{ verticalAlign: -2 }} /></b>
            <span>{t('Business account', 'Akaun perniagaan')}</span>
          </div>
          <Phone size={20} weight="fill" />
          <DotsThreeVertical size={22} weight="bold" />
        </div>
        <div className="wa-body scroll" ref={ref}>
          {preview && (
            <div className="wa-preview"><Info size={15} weight="bold" /> {t('Preview: your parents get this every Sunday at 8pm. No marks, no rankings — just effort and growth.', 'Pratonton: ibu bapa kamu terima ini setiap Ahad jam 8 mlm. Tiada markah, tiada ranking — hanya usaha dan kemajuan.')}</div>
          )}
          <div className="wa-day">{t('Sunday', 'Ahad')}</div>
          <Bubble delay={0.1}>
            <div className="wa-card">
              <div className="wa-card-head">
                <span>📊</span>
                <div><b>{t(`${name}’s week`, `Minggu ${name}`)}</b><small>{state.profile && packId === state.profile.pack ? state.profile.className : PERSONAS[packId].className} · {state.profile && packId === state.profile.pack ? state.profile.school : PERSONAS[packId].school}</small></div>
              </div>
              <div className="wa-stats">
                <div><b>{days}/4</b><span>{t('days learning', 'hari belajar')}</span></div>
                <div><b>{Math.round(prog.minutes / 4)}m</b><span>{t('this week', 'minggu ini')}</span></div>
                <div><b>{fixed}</b><span>{t('mistakes fixed', 'silap dibaiki')}</span></div>
              </div>
              <div className="wa-growth">
                <span>{tr(SUBJECTS[subj.id].name, undefined, lang)}</span>
                <div className="wa-bar"><i style={{ width: subj.mastery + '%' }} /></div>
                <b>{subj.mastery}% <em>+{Math.max(1, subj.trend)}</em></b>
              </div>
            </div>
            <Time />
          </Bubble>
          <Bubble delay={0.25}>
            <p>{t(`🔎 This week ${name} worked on *${tr(subj.current, undefined, 'en')}*. Kancil noticed the hard part actually came from *${tr(root.name, undefined, 'en').toLowerCase()}* (${tr(root.where, undefined, 'en')}) — and ${name} went back and fixed it.`, `🔎 Minggu ini ${name} belajar *${tr(subj.current, undefined, 'ms')}*. Kancil dapati bahagian sukar sebenarnya berpunca daripada *${tr(root.name, undefined, 'ms').toLowerCase()}* (${tr(root.where, undefined, 'ms')}) — dan ${name} kembali membaikinya.`).split('*').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x))}</p>
            <Time />
          </Bubble>
          <Bubble delay={0.4}>
            <p>{t('💬 *Ask at dinner:* ', '💬 *Tanya semasa makan malam:* ').split('*').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x))}{tr(ASK[packId], undefined, lang)}</p>
            <p className="wa-sub">{t(`If ${name} can explain it to you, it’s really understood.`, `Jika ${name} boleh terangkan kepada anda, ia benar-benar difahami.`)}</p>
            <Time />
          </Bubble>
          <Bubble delay={0.55}>
            <p>{t(`🌱 *Effort we noticed:* ${name} chose to fix mistakes instead of skipping them ${3 + fixed} times this week.`, `🌱 *Usaha yang kami nampak:* ${name} memilih untuk membaiki kesilapan dan bukan melangkaunya sebanyak ${3 + fixed} kali minggu ini.`).split('*').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x))}</p>
            <Time />
          </Bubble>
          {extra.map((e, i) => e.me ? (
            <motion.div key={i} className="wa-row me" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <div className="wa-bubble me">{e.me}<span className="wa-time">{nowTime()} <Checks size={14} weight="bold" color="#53BDEB" /></span></div>
            </motion.div>
          ) : (
            <Bubble key={i} delay={0}><p>{e.bot.split('*').map((x, k) => (k % 2 ? <b key={k}>{x}</b> : x))}</p><Time at={e.at} /></Bubble>
          ))}
          {typing && <div className="wa-row"><div className="wa-bubble typing-bubble"><span className="typing"><i /><i /><i /></span></div></div>}
          <div className="wa-quick">
            {replies.map((r) => <motion.button key={r.me} whileTap={{ scale: 0.95 }} onClick={() => tap(r)} disabled={!!extra.find((e) => e.me === r.me)}>{r.me}</motion.button>)}
          </div>
          {footer}
          <div style={{ height: 20 }} />
        </div>
        <div className="wa-compose">
          <Plus size={22} weight="bold" />
          <div className="wa-input">{t('Message', 'Mesej')}</div>
          <Camera size={22} />
          <span className="wa-mic"><Microphone size={20} weight="fill" /></span>
        </div>
      </div>
    </Screen>
  )
}

function Bubble({ children, delay }) {
  return (
    <motion.div className="wa-row" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
      <div className="wa-bubble">{children}</div>
    </motion.div>
  )
}
function Time({ at = '8:00 pm' }) {
  return <span className="wa-time">{at}</span>
}
function nowTime() {
  const d = new Date()
  return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${d.getHours() >= 12 ? 'pm' : 'am'}`
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { SUBJECTS } from '../../data/curriculum.js'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { LITE } from '../../lib/device.js'
import { useNav } from '../../lib/nav.jsx'
import '../../styles/subject-entry.css'

const Subject = lazy(() => import('./Subject.jsx').then(module => ({ default: module.Subject })))

const exhibits = {
  bm: ['ber + main → bermain', 'ber + main → bermain'],
  bi: ['One leaf. Two leaves.', 'Satu daun disebut “leaf”, dua daun disebut “leaves”.'],
  mt: ['Three beads and two more make five.', 'Tiga manik ditambah dua menjadi lima.'],
  amt: ['A point traces the curve of y = x².', 'Satu titik menjejaki lengkung y = x².'],
  sn: ['A prism separates white light into colours.', 'Prisma menguraikan cahaya putih kepada spektrum warna.'],
  sj: ['31 August 1957. Independence for the Federation of Malaya.', '31 Ogos 1957. Kemerdekaan Persekutuan Tanah Melayu.'],
  gg: ['Each contour follows one elevation.', 'Setiap garis kontur menghubungkan titik yang sama tinggi.'],
  pi: ['A rehal unfolds to support the Quran.', 'Rehal dibuka untuk meletakkan al-Quran.'],
  pm: ['Fairness starts with weighing both sides.', 'Untuk berlaku adil, pertimbangkan kedua-dua belah pihak.'],
  rbt: ['The smaller gear turns faster.', 'Gear yang lebih kecil berputar lebih laju.'],
  ask: ['In binary, 0101 means five.', 'Dalam sistem perduaan, 0101 bermaksud lima.'],
  fz: ['One ball strikes. The ball at the other end swings out.', 'Satu bebola menghentam. Bebola di hujung bertentangan berayun keluar.'],
  km: ['Two hydrogen atoms bond to one oxygen atom.', 'Dua atom hidrogen terikat pada satu atom oksigen.'],
  bio: ['Water moves from the midrib into smaller veins.', 'Air mengalir daripada urat tengah ke urat daun yang lebih kecil.'],
}

function SubjectFilm({ id, finish }) {
  const t = useT()
  const nav = useNav()
  const video = useRef(null)
  const base = import.meta.env.BASE_URL + 'subjects/' + id

  useEffect(() => {
    const el = video.current
    let active = true
    const done = () => { if (active) finish(true) }
    // A delayed decoder, interrupted stream or unsupported codec must release the page.
    const startup = setTimeout(done, 800)
    const deadline = setTimeout(done, 2700)
    const ready = () => clearTimeout(startup)
    el.addEventListener('playing', ready)
    el.play().catch(done)
    return () => {
      active = false
      clearTimeout(startup)
      clearTimeout(deadline)
      el.removeEventListener('playing', ready)
      el.pause()
    }
  }, [finish])

  return <motion.section className="subject-intro" aria-labelledby="subject-intro-title"
    initial={false} exit={{ opacity: 0 }} transition={{ duration: .14 }}>
    <button className="subject-film-back" onClick={() => nav.pop()} aria-label={t('Back','Kembali')}><ArrowLeft size={20} /></button>
    <div className="subject-film-body">
      <div className="subject-film-stage">
        <video ref={video} src={base+'.mp4'} poster={base+'.webp'} playsInline muted aria-hidden="true"
          onEnded={() => finish(true)} onError={() => finish(true)} />
      </div>
      <div className="subject-film-caption">
        <h1 id="subject-intro-title">{t(SUBJECTS[id].name)}</h1>
        <p>{t(...exhibits[id])}</p>
      </div>
    </div>
    <button className="subject-film-open" onClick={() => finish(true)}>{t('Open subject', 'Buka subjek')} <ArrowRight size={16} /></button>
  </motion.section>
}

export function SubjectEntry({ id, view }) {
  const { state } = useStore()
  const reduce = useReducedMotion()
  const t = useT()
  const nav = useNav()
  const skip = reduce || LITE || state.settings.dataSaver || navigator.connection?.saveData
  const [finished, finish] = useState(false)
  useEffect(() => { if (skip) finish(true) }, [skip])
  const showing = Boolean(exhibits[id]) && !view && !finished && !skip
  // Start fetching the real route on the same render as the film. Preserve the
  // mounted subject so returning from a chapter restores the student's place.
  return <>
    <div hidden={showing}>
      <Suspense fallback={<div className="screen-root subject-wait">
        <button className="subject-wait-back" onClick={() => nav.pop()} aria-label={t('Back','Kembali')}><ArrowLeft size={20} /></button>
        <p role="status">{t('Opening subject…','Membuka subjek…')}</p>
      </div>}>
        <Subject id={id} view={view} />
      </Suspense>
    </div>
    <AnimatePresence initial={false}>
      {showing && <SubjectFilm key={id} id={id} finish={finish} />}
    </AnimatePresence>
  </>
}

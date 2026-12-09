import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Pause, Play, ArrowUpRight, X } from '@phosphor-icons/react'
import { useNav, useScreen } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useT } from '../lib/i18n.js'
import { LITE } from '../lib/device.js'

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribeMotion(listener) {
  motionPreference.addEventListener('change', listener)
  return () => motionPreference.removeEventListener('change', listener)
}
const prefersStill = () => motionPreference.matches

const globeAsset = (name) => import.meta.env.BASE_URL + 'globe/' + name

function phaseAt(hour) {
  const h = hour % 24
  if (h === 6) return 'sunrise'
  if (h === 18) return 'sunset'
  return h > 6 && h < 18 ? 'day' : 'night'
}

function phaseLabel(phase, t) {
  const labels = { sunrise: ['Sunrise', 'Matahari terbit'], sunset: ['Sunset', 'Matahari terbenam'],
    day: ['Daylight', 'Siang'], night: ['Night', 'Malam'] }
  return t(...labels[phase])
}

/** One hardware-decoded film. While scrolling, the same timeline follows the
 * Earth’s rotation. Keep a poster behind the decoder, including on autoplay failure. */
export function GlobeStudy({ compact = false }) {
  const host = useRef(null)
  const video = useRef(null)
  const { state } = useStore()
  const { isTop } = useScreen()
  const nav = useNav()
  const { sheet } = nav
  const reduce = useSyncExternalStore(subscribeMotion, prefersStill)
  const t = useT()
  const [visible, setVisible] = useState(false)
  const [entered, setEntered] = useState(false)
  const [foreground, setForeground] = useState(!document.hidden)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const [phase, setPhase] = useState('day')
  const still = reduce || LITE || state.settings.dataSaver || navigator.connection?.saveData || failed
  const active = visible && isTop && !sheet && foreground

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setEntered(true)
    }, { threshold: .03 })
    observer.observe(host.current)
    const onVisibility = () => setForeground(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el || still || !active || paused) return
    let cancelled = false
    let timeout, raf
    const play = () => el.play().catch((error) => {
      if (!cancelled && error.name === 'NotAllowedError') setPaused(true)
    })
    play()
    const parent = compact ? host.current.closest('.scroll') : null
    let previous = parent?.scrollTop || 0
    let target = null
    const seek = () => {
      raf = 0
      if (target !== null && Number.isFinite(el.duration) && !el.seeking) {
        el.currentTime = ((target % el.duration) + el.duration) % el.duration
      }
    }
    const scrub = () => {
      const distance = parent.scrollTop - previous
      previous = parent.scrollTop
      if (!Number.isFinite(el.duration)) return
      el.pause()
      target = (target ?? el.currentTime) + distance * .012
      if (!raf) raf = requestAnimationFrame(seek)
      clearTimeout(timeout)
      timeout = setTimeout(() => { target = null; play() }, 180)
    }
    parent?.addEventListener('scroll', scrub, { passive: true })
    return () => {
      cancelled = true
      clearTimeout(timeout)
      cancelAnimationFrame(raf)
      parent?.removeEventListener('scroll', scrub)
      el.pause()
    }
  }, [still, active, paused, compact, entered])

  const explore = () => {
    const el = video.current
    const hour = el && Number.isFinite(el.duration)
      ? Math.round(15 + 24 * el.currentTime / el.duration) % 24 : 15
    nav.openSheet(close => <RotationLesson initialHour={hour} close={close} />, { className: 'earth-sheet', dismissable: false })
  }
  return (
    <section className={compact ? 'globe-study compact' : 'globe-study'} aria-label={t('Day and night', 'Siang dan malam')} ref={host}>
      <div className="globe-camera">
        <img src={globeAsset('daylight.webp')} alt={t('A tilted globe with sunlight from the left. An orange pin marks Kuala Lumpur.', 'Glob yang condong disinari cahaya dari kiri. Pin jingga menandakan Kuala Lumpur.')} />
        {!still && entered && <video ref={video} muted playsInline loop preload="none" poster={globeAsset('daylight.webp')} src={globeAsset('rotation.mp4')} aria-hidden="true" onTimeUpdate={({ currentTarget: el }) => {
          if (Number.isFinite(el.duration)) setPhase(phaseAt(Math.round(15 + 24 * el.currentTime / el.duration)))
        }} onError={() => setFailed(true)} />}
      </div>
      <div className="globe-caption">
        <span className="globe-location"><i />Kuala Lumpur · {phaseLabel(still ? 'day' : phase, t)}</span>
        <button className="globe-explore" onClick={explore}>{t('Explore day and night', 'Terokai siang dan malam')} <ArrowUpRight size={16} weight="bold" /></button>
      </div>
      {!still && <button className="film-control" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t('Play animation', 'Mainkan animasi') : t('Pause animation', 'Jeda animasi')}>
        {paused ? <Play size={13} weight="fill" /> : <Pause size={13} weight="fill" />}
      </button>}
    </section>
  )
}

function RotationLesson({ initialHour, close }) {
  const t = useT()
  const [hour, setHour] = useState(initialHour)
  const closeButton = useRef(null)
  const slider = useRef(null)
  useEffect(() => {
    const trigger = document.activeElement
    closeButton.current?.focus({ preventScroll: true })
    return () => { if (trigger?.isConnected) trigger.focus({ preventScroll: true }) }
  }, [])
  const handleKey = (event) => {
    if (event.key === 'Escape') close()
    if (event.key !== 'Tab') return
    if (event.shiftKey && event.target === closeButton.current) {
      event.preventDefault()
      slider.current.focus()
    } else if (!event.shiftKey && event.target === slider.current) {
      event.preventDefault()
      closeButton.current.focus()
    }
  }
  const h = hour % 24
  const key = phaseAt(h)
  const phase = phaseLabel(key, t)
  // Seen from above the North Pole, Earth turns anticlockwise. The Sun is on the left.
  const polarAngle = h * Math.PI / 12
  const captions = {
    sunrise: ['The pin is turning into sunlight. A new day begins in Kuala Lumpur.', 'Pin sedang memasuki kawasan yang disinari Matahari. Hari baharu bermula di Kuala Lumpur.'],
    sunset: ['The pin is crossing into shadow. The Sun is setting in Kuala Lumpur.', 'Pin sedang memasuki kawasan bayang. Matahari sedang terbenam di Kuala Lumpur.'],
    day: ['Kuala Lumpur faces the Sun. Turn Earth until the orange pin reaches the shadow.', 'Kuala Lumpur menghadap Matahari. Putarkan Bumi sehingga pin jingga memasuki kawasan bayang.'],
    night: ['Kuala Lumpur faces away from the Sun. Keep turning Earth to bring morning back.', 'Kuala Lumpur membelakangi Matahari. Teruskan memutar Bumi sehingga pagi kembali.'],
  }
  const explanation = t(...captions[key])
  return <div className="rotation-lesson" role="dialog" aria-modal="true" aria-labelledby="earth-lesson-title" onKeyDown={handleKey}>
    <header>
      <h2 id="earth-lesson-title">{t('Why does night fall?', 'Mengapa malam tiba?')}</h2>
      <button ref={closeButton} onClick={close} aria-label={t('Close', 'Tutup')}><X size={20}/></button>
    </header>
    <figure>
      <img src={globeAsset(`hours/${String(h).padStart(2, '0')}.webp`)} alt={t(`Earth with sunlight from the left. ${phase} in Kuala Lumpur.`, `Bumi disinari cahaya dari kiri. ${phase} di Kuala Lumpur.`)} />
      <figcaption>{t('Sunlight', 'Cahaya Matahari')} →</figcaption>
      <div className="polar-view" aria-hidden="true">
        <div className="polar-disc"><i style={{ left: (50 + 43 * Math.cos(polarAngle)) + '%', top: (50 - 43 * Math.sin(polarAngle)) + '%' }} /></div>
        <span>{t('From above', 'Dari atas')}</span>
      </div>
    </figure>
    <div className="rotation-control">
      <label htmlFor="earth-hour">{t('Turn Earth', 'Putarkan Bumi')}</label>
      <output htmlFor="earth-hour">{phase}</output>
      <input ref={slider} id="earth-hour" type="range" min="0" max="24" step="1" value={hour}
        aria-valuetext={`${phase}, ${hour} / 24`} onChange={event => setHour(Number(event.target.value))} />
      <div className="rotation-ticks"><span>{t('Midnight', 'Tengah malam')}</span><span>{t('Noon', 'Tengah hari')}</span><span>{t('Midnight', 'Tengah malam')}</span></div>
    </div>
    <p>{explanation}</p>
    <p className="rotation-fact">{t('Sunlight reaches half of Earth at a time. One full turn takes about 24 hours.', 'Cahaya Matahari menyinari separuh Bumi pada satu-satu masa. Satu putaran penuh mengambil kira-kira 24 jam.')}</p>
  </div>
}

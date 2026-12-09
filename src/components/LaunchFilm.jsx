import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useStore } from '../lib/store.jsx'
import { useT } from '../lib/i18n.js'
import { LITE } from '../lib/device.js'
import { Screen } from '../lib/nav.jsx'

const seenKey = 'tim.signature.seen'
let seenThisVisit = false
function hasSeenFilm() {
  try { return seenThisVisit || localStorage.getItem(seenKey) === '1' }
  catch { return seenThisVisit }
}

export function LaunchFilm({ replay, children }) {
  const t = useT()
  const { state } = useStore()
  const reduced = useReducedMotion()
  const [finished, setFinished] = useState(() => !replay && hasSeenFilm())
  const film = useRef(null)
  const skip = reduced || state.settings.dataSaver || LITE || navigator.connection?.saveData

  useEffect(() => {
    seenThisVisit = true
    try { localStorage.setItem(seenKey, '1') } catch { /* Private browsing */ }
    if (skip) setFinished(true)
    const el = film.current
    if (!el || finished || skip) return
    let active = true
    const finish = () => { if (active) setFinished(true) }
    const deadline = setTimeout(finish, 3200)
    el.play().catch(finish)
    return () => { active = false; clearTimeout(deadline) }
  }, [finished, skip])

  return <>
    {(finished || skip) && children}
    <AnimatePresence initial={false}>
      {!finished && !skip && <motion.div key="film" className="signature-overlay" exit={{ opacity: 0 }}
        transition={{ duration: skip ? 0 : .16 }}><Screen tone="dark" className="signature-screen">
    <video ref={film} muted playsInline aria-label={t('A pen signs Tim’s name in an exercise book.', 'Sebatang pen menulis nama Tim dalam buku latihan.')}
      src={import.meta.env.BASE_URL + 'launch/signature.mp4'} onEnded={() => setFinished(true)} onError={() => setFinished(true)} />
    <button onClick={() => setFinished(true)}>{t('Skip', 'Langkau')}</button>
      </Screen></motion.div>}
    </AnimatePresence>
  </>
}

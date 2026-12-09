import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowsOut, X } from '@phosphor-icons/react'
import FIGS from '../data/maths/figs.json'
import { useContentT } from './Question.jsx'
import { useLang } from '../lib/i18n.js'

const BASE = import.meta.env.BASE_URL

/** figs.json: question id → [file key, width, height, has a Malay version] */
export function figFor(q) {
  const f = q?.fig && FIGS[q.fig]
  return f ? { key: f[0], w: f[1], h: f[2], ms: !!f[3] } : null
}

/**
 * A rendered diagram for a question (graphs, shapes, clocks …), made in Blender.
 * Tap to see it full screen.
 */
export function Figure({ q }) {
  const { cl } = useContentT(q.subj, q.id)
  const ui = useLang()
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)
  const f = figFor(q)
  if (!f) return null
  const src = `${BASE}fig/${f.key}${cl === 'ms' && f.ms ? '.ms' : ''}.webp`
  const alt = ui === 'ms' ? 'Rajah untuk soalan ini' : 'Diagram for this question'
  const host = typeof document !== 'undefined' ? document.querySelector('.screen') || document.body : null
  return (
    <>
      <button type="button" className="q-fig" onClick={() => { setZoom(false); setOpen(true) }} aria-label={(ui === 'ms' ? 'Besarkan rajah' : 'Enlarge diagram')}>
        <img src={src} width={f.w} height={f.h} alt={alt} loading="eager" decoding="async" draggable={false} />
        <span className="q-fig-zoom" aria-hidden="true"><ArrowsOut size={14} weight="bold" /></span>
      </button>
      {host && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="fig-box"
              role="dialog"
              aria-modal="true"
              aria-label={alt}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className={'fig-box-scroll' + (zoom ? ' zoomed' : '')} onClick={(e) => zoom && e.stopPropagation()}>
                <motion.img
                  src={src}
                  width={f.w}
                  height={f.h}
                  alt={alt}
                  initial={{ scale: 0.92 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                  onClick={(e) => { e.stopPropagation(); setZoom((z) => !z) }}
                  style={{ aspectRatio: `${f.w} / ${f.h}` }}
                />
              </div>
              <p className="fig-box-tip">{zoom ? (ui === 'ms' ? 'Ketik untuk kecilkan' : 'Tap to zoom out') : (ui === 'ms' ? 'Ketik rajah untuk zum' : 'Tap the diagram to zoom')}</p>
              <button type="button" className="fig-box-x" onClick={() => setOpen(false)} aria-label={ui === 'ms' ? 'Tutup' : 'Close'}>
                <X size={20} weight="bold" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        host,
      )}
    </>
  )
}

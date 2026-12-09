import { useEffect, useState } from 'react'
import { ANIM, reducedMotion } from '../lib/device.js'
import { freshUrl } from './Tim.jsx'
import { cx } from '../lib/util.js'

/**
 * A small rendered clay moment that plays once, after `delay` seconds, and
 * holds its last frame (art/bits.py → public/anim/bits). Reduced motion shows
 * that last frame straight away.
 */
export function ClayOnce({ name, delay = 0, size = 40, className }) {
  const reduce = reducedMotion()
  const still = `${ANIM}bits/${name}-still.webp`
  const [src, setSrc] = useState(reduce ? still : null)
  useEffect(() => {
    if (reduce) return
    let url = null
    let dead = false
    const t = setTimeout(() => {
      freshUrl(`${ANIM}bits/${name}.webp`)
        .then((u) => { if (dead) URL.revokeObjectURL(u); else { url = u; setSrc(u) } })
        .catch(() => !dead && setSrc(still))
    }, delay * 1000)
    return () => { dead = true; clearTimeout(t); if (url) URL.revokeObjectURL(url) }
  }, [name, delay, reduce]) // eslint-disable-line
  return (
    <span className={cx('clay-once', className)} style={{ width: size, height: size }} aria-hidden="true">
      {(reduce || src) && <img src={reduce ? still : src} alt="" draggable="false" />}
    </span>
  )
}

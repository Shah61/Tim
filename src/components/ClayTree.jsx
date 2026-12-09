import { useEffect, useRef, useState } from 'react'
import { ANIM, LITE, reducedMotion } from '../lib/device.js'
import { cx } from '../lib/util.js'

/**
 * Pokok Ilmu, the knowledge tree, in clay (art/tree.py).
 *
 * 61 rendered frames of one growth: Tim's own two-leaf sprout pushes out of a
 * floating island, the trunk rises, branches reach out, leaves pop on with a
 * little overshoot and golden fruit appears near mastery. Frame = understanding:
 * round(pct × 0.6). On entry it grows from `from` to `pct` (eased, a bit
 * like a time-lapse), so the child watches their own progress grow.
 */
const N = 61
const pad = (i) => String(i).padStart(2, '0')
const url = (i) => `${ANIM}tree/${pad(i)}.webp`
const frameOf = (pct) => Math.max(0, Math.min(N - 1, Math.round((pct / 100) * (N - 1))))

export function ClayTree({ pct = 50, from = 0, delay = 0.2, duration = 1.8, height = 200, className }) {
  const end = frameOf(pct)
  const start = Math.min(end, frameOf(from))
  const reduce = reducedMotion() || LITE
  const [f, setF] = useState(reduce ? end : start)
  const img = useRef(null)

  useEffect(() => {
    if (reduce || end === start) { setF(end); return }
    let dead = false
    let raf = 0
    let t0 = 0
    // preload exactly the frames this growth will show, then play them
    const need = Array.from({ length: end - start + 1 }, (_, k) => start + k)
    const ready = Promise.all(need.map((i) => { const im = new Image(); im.src = url(i); return im.decode().catch(() => {}) }))
    const wait = new Promise((r) => setTimeout(r, delay * 1000))
    Promise.all([ready, wait]).then(() => {
      if (dead) return
      const tick = (now) => {
        if (!t0) t0 = now
        const k = Math.min(1, (now - t0) / (duration * 1000))
        // ease-out: quick sprouting, a gentle settle into the final leaves
        const e = 1 - Math.pow(1 - k, 2.4)
        setF(Math.round(start + (end - start) * e))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    return () => { dead = true; cancelAnimationFrame(raf) }
  }, [start, end, reduce, delay, duration])

  return (
    <div className={cx('clay-tree', className)} style={{ height }} aria-hidden="true">
      <img ref={img} src={url(f)} alt="" draggable="false" />
    </div>
  )
}

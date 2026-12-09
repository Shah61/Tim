import { useEffect, useRef } from 'react'
import { ANIM, LITE, reducedMotion } from '../lib/device.js'
import { cx } from '../lib/util.js'

/**
 * Tim's kampung, in clay: the diorama behind "Today's practice"
 * (art/home.py). Tim flies a wau bulan by a rumah kampung, a butterfly
 * loops past the bunga raya, clouds hang on their wires.
 *
 *  - at rest: a 2 s seamless loop (H.264, ~24 fps, boils on twos)
 *  - as you scroll the home screen: the camera cranes down to grass level and
 *    tilts up at the sky. That move is 24 rendered frames scrubbed by scroll,
 *    drawn to a canvas. Scroll frame 0 is the loop's frame 0, so the hand-back
 *    at the top is seamless.
 *  - reduced motion: the poster frame only. Lite phones: the loop, no scrub.
 */
const N = 24
const pad = (i) => String(i).padStart(2, '0')

export function ClayScene({ range = 220, focus = 0.5, className }) {
  const box = useRef(null)
  const vid = useRef(null)
  const cvs = useRef(null)
  const reduce = reducedMotion()

  useEffect(() => {
    const el = box.current
    const v = vid.current
    const c = cvs.current
    if (reduce || !v) return
    v.muted = true
    let onScreen = true
    let scrubbing = false
    const play = () => {
      if (onScreen && !scrubbing && document.visibilityState === 'visible') v.play().catch(() => {})
      else v.pause()
    }
    play()

    // pause whenever the scene isn't on screen (scrolled away, tab hidden, screen covered)
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; play() })
    io.observe(el)
    const onVis = () => play()
    document.addEventListener('visibilitychange', onVis)

    const scroller = el.closest('.scroll')
    if (LITE || !scroller || !c) {
      return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis) }
    }

    // ---- the scroll-scrubbed crane move
    const frames = []
    let cancelled = false
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 700))
    const cancelIdle = window.cancelIdleCallback || clearTimeout
    const idleId = idle(() => {
      for (let i = 0; i < N; i++) {
        const im = new Image()
        im.src = `${ANIM}home/scroll/${pad(i)}.webp`
        im.decode().then(() => { if (!cancelled) frames[i] = im }).catch(() => {})
      }
    })
    const ctx = c.getContext('2d')
    let shown = -1
    const fit = () => {
      const w = el.offsetWidth
      const h = el.offsetHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      shown = -1
    }
    const draw = (i) => {
      let im = frames[i]
      for (let d = 1; !im && d < N; d++) im = frames[i - d] || frames[i + d]
      if (!im) return false
      if (!c.width) fit()
      // object-fit: cover, anchored like the video (bottom, `focus` across)
      const s = Math.max(c.width / im.naturalWidth, c.height / im.naturalHeight)
      const w = im.naturalWidth * s
      const h = im.naturalHeight * s
      ctx.drawImage(im, (c.width - w) * focus, c.height - h, w, h)
      return true
    }
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, scroller.scrollTop / range))
      const i = Math.round(p * (N - 1))
      if (i === 0) {
        if (scrubbing) {
          draw(0)
          shown = 0
          scrubbing = false
          el.classList.remove('scrubbing')
          v.currentTime = 0
          play()
        }
        return
      }
      if (i === shown) return
      if (!draw(i)) return
      shown = i
      if (!scrubbing) {
        scrubbing = true
        el.classList.add('scrubbing')
        play()
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const ro = new ResizeObserver(() => { fit(); update() })
    ro.observe(el)
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelled = true
      cancelIdle(idleId)
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      scroller.removeEventListener('scroll', onScroll)
    }
  }, [reduce, range, focus])

  const poster = `${ANIM}home/poster.webp`
  return (
    <div ref={box} className={cx('clay-scene', className)} aria-hidden="true">
      {reduce ? (
        <img src={poster} alt="" />
      ) : (
        <>
          <video ref={vid} src={`${ANIM}home/loop.mp4`} poster={poster} muted playsInline loop autoPlay preload="auto" disablePictureInPicture disableRemotePlayback />
          <canvas ref={cvs} />
        </>
      )}
    </div>
  )
}

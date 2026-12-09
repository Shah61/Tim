import { useEffect, useRef, useState } from 'react'
import { ANIM, LITE, reducedMotion } from '../lib/device.js'

/**
 * Tim, rendered.
 *
 * Tim is a plasticine kancil, built, lit and animated in Blender (art/tim.py)
 * and played back here as animated WebP with alpha. The motion is
 * keyframed by hand in code (anticipation, squash and stretch, follow-through)
 * on ones, and the clay "boils" on twos like real stop-motion.
 *
 * Clips (24 fps):
 *   idle · listen · think · talk     loop
 *   wave · cheer · oops               play once, then settle into a loop clip
 *
 * Every play gets its own object URL, so a one-shot always starts at frame 0
 * (browsers share one timeline per image URL). The <img> keeps showing the
 * old clip until the new one is decoded, so switching never flashes.
 */
export const FRAMES = { idle: 48, listen: 48, think: 48, talk: 48, wave: 48, cheer: 44, oops: 40 }
const SETTLE = { wave: 'idle', cheer: 'idle', oops: 'think' }
const ms = (clip) => (FRAMES[clip] * 1000) / 24

const blobs = new Map()
function load(url) {
  let p = blobs.get(url)
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(url)
      return r.blob()
    })
    p.catch(() => blobs.delete(url))
    blobs.set(url, p)
  }
  return p
}

/** A fresh object URL for an animated image, so it plays from frame 0 (revoke when done). */
export function freshUrl(url) {
  return load(url).then((blob) => URL.createObjectURL(blob))
}

const clipUrl = (tier, clip) => `${ANIM}tim/${tier}/${clip}.webp`
const stillUrl = (tier, clip) => `${ANIM}tim/still/${tier}/${clip}.webp`

/** Fetch clips ahead of time (e.g. the reactions a tap can trigger). */
export function preloadTim(tier, clips = ['idle']) {
  if (reducedMotion()) return
  clips.forEach((c) => load(clipUrl(tier, c)).catch(() => {}))
}

/** lg 360×440 for big moments, sm 144×176 for small ones, face 160×160 for avatars. */
export const tierFor = (size, face) => (face ? 'face' : size <= (LITE ? 110 : 64) ? 'sm' : 'lg')

/**
 * Plays `clip`, then `then` (or the clip's natural settle) for one-shots.
 * Bump `playKey` to replay the same clip. Returns the src to show.
 */
function useClip({ tier, clip, then, playKey, still, onEnd }) {
  const reduce = still || reducedMotion()
  const [run, setRun] = useState({ clip, id: 0 })
  const cur = useRef(run)
  cur.current = run
  const thenRef = useRef(then)
  thenRef.current = then
  const endRef = useRef(onEnd)
  endRef.current = onEnd
  const [src, setSrc] = useState(() => (reduce ? stillUrl(tier, clip) : null))
  const made = useRef([])

  // a new request restarts, unless it asks for what is already playing
  const asked = useRef({ clip, playKey })
  useEffect(() => {
    const a = asked.current
    asked.current = { clip, playKey }
    if (a.clip === clip && a.playKey === playKey) return
    if (a.playKey === playKey && cur.current.clip === clip) return
    setRun((r) => ({ clip, id: r.id + 1 }))
  }, [clip, playKey])

  useEffect(() => {
    if (reduce) {
      setSrc(stillUrl(tier, run.clip))
      return
    }
    let dead = false
    let timer = 0
    load(clipUrl(tier, run.clip))
      .then((blob) => {
        if (dead) return
        const url = URL.createObjectURL(blob)
        made.current.push(url)
        const im = new Image()
        im.src = url
        return im.decode().catch(() => {}).then(() => {
          if (dead) return
          setSrc(url)
          if (SETTLE[run.clip]) {
            timer = setTimeout(() => {
              endRef.current?.(run.clip)
              const next = thenRef.current || SETTLE[run.clip]
              setRun((r) => ({ clip: next, id: r.id + 1 }))
            }, ms(run.clip))
          }
        })
      })
      .catch(() => !dead && setSrc(stillUrl(tier, run.clip)))
    return () => {
      dead = true
      clearTimeout(timer)
    }
  }, [run, tier, reduce])

  // free the object URLs we no longer show
  const shown = (url) => {
    made.current = made.current.filter((u) => {
      if (u === url) return true
      URL.revokeObjectURL(u)
      return false
    })
  }
  useEffect(() => () => made.current.forEach((u) => URL.revokeObjectURL(u)), [])
  return [src, shown]
}

/**
 * Full-body Tim. Lays out as a `size`×`size` box with Tim standing on its
 * bottom edge; the transparent canvas around him (room for jumps and his
 * shadow) overflows the box without taking space.
 */
export function Tim({ size = 96, clip = 'idle', then, playKey = 0, still, onEnd, className, style, title }) {
  const tier = tierFor(size)
  const [src, shown] = useClip({ tier, clip, then, playKey, still, onEnd })
  const h = size * 1.44
  return (
    <span className={['tim', className].filter(Boolean).join(' ')} style={{ width: size, height: size, ...style }} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {src && (
        <img
          src={src}
          alt=""
          draggable="false"
          onLoad={(e) => shown(e.currentTarget.getAttribute('src'))}
          style={{ height: h, width: h * (360 / 440), bottom: -h * 0.091 }}
        />
      )}
    </span>
  )
}

/** Head-and-shoulders Tim on a tile (avatars, chat, the secondary-school mark). */
export function TimFace({ size = 40, clip = 'idle', then, playKey = 0, still, tone = 'cream', radius, className, style }) {
  const [src, shown] = useClip({ tier: 'face', clip, then, playKey, still })
  return (
    <span className={['tim-face', 'tf-' + tone, className].filter(Boolean).join(' ')} style={{ width: size, height: size, borderRadius: radius ?? size * 0.34, ...style }} aria-hidden="true">
      {src && <img src={src} alt="" draggable="false" onLoad={(e) => shown(e.currentTarget.getAttribute('src'))} />}
    </span>
  )
}

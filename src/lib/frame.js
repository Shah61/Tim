import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * Phone frames for the desktop preview (#/preview). The app always renders at
 * a real phone size, never full width: these let a reviewer check small, old,
 * Android and large phones without leaving the page.
 *
 * kind:
 *  - classic: home-button phone (thick bezels, 20px status bar, no home bar)
 *  - punch:   Android with a punch-hole camera and a gesture bar
 *  - island:  modern iPhone with a Dynamic Island and home indicator
 */
export const FRAMES = [
  { id: 'xs', label: 'Small', sub: '320 × 568', w: 320, h: 568, kind: 'classic', safeTop: 22, safeBottom: 6 },
  { id: 'se', label: 'iPhone SE', sub: '375 × 667', w: 375, h: 667, kind: 'classic', safeTop: 22, safeBottom: 6 },
  { id: 'android', label: 'Android', sub: '360 × 780', w: 360, h: 780, kind: 'punch', safeTop: 34, safeBottom: 16 },
  { id: 'std', label: 'iPhone', sub: '390 × 844', w: 390, h: 844, kind: 'island', safeTop: 54, safeBottom: 34 },
  { id: 'max', label: 'Large', sub: '430 × 932', w: 430, h: 932, kind: 'island', safeTop: 58, safeBottom: 34 },
]

const KEY = 'tim-frame'
const subs = new Set()
let current = (() => {
  try { return localStorage.getItem(KEY) || 'std' } catch { return 'std' }
})()

export function setFrame(id) {
  current = id
  try { localStorage.setItem(KEY, id) } catch { /* private mode */ }
  subs.forEach((f) => f())
}

function subscribe(f) {
  subs.add(f)
  return () => subs.delete(f)
}

export function useFrame() {
  const id = useSyncExternalStore(subscribe, () => current)
  return FRAMES.find((f) => f.id === id) || FRAMES[3]
}

/** Outer size of the frame (screen plus bezel) so the stage can scale it to fit. */
export function frameOuter(f) {
  if (f.kind === 'classic') return { w: f.w + 28, h: f.h + 150 }
  if (f.kind === 'punch') return { w: f.w + 20, h: f.h + 20 }
  return { w: f.w + 24, h: f.h + 24 }
}

/* true while #/preview draws the app inside a phone frame; otherwise the app fills the window */
let framed = false
const framedSubs = new Set()
export function setFramed(on) {
  if (framed === on) return
  framed = on
  framedSubs.forEach((f) => f())
}
function subscribeFramed(f) {
  framedSubs.add(f)
  return () => framedSubs.delete(f)
}

/** Height of the screen the app is drawn in (the frame in the preview, the real window otherwise). */
export function useScreenH() {
  const f = useFrame()
  const inFrame = useSyncExternalStore(subscribeFramed, () => framed)
  const [vh, setVh] = useState(() => window.innerHeight)
  useEffect(() => {
    const fn = () => setVh(window.innerHeight)
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])
  return inFrame ? f.h : vh
}

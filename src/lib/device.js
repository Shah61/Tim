/**
 * Device hints shared by the motion code.
 *
 * LITE: low-end phones (≤2 GB RAM or ≤2 cores, or ?lite to try it). They get
 * a single still frame in place of the rotating globe.
 */
export const LITE = typeof navigator !== 'undefined' && (
  (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
  (typeof location !== 'undefined' && /[?&]lite\b/.test(location.search))
)

/** prefers-reduced-motion, read when asked (it can change while the app is open). */
export const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Archived media used only by the development clip sheet. */
export const ANIM = (import.meta.env.BASE_URL || '/') + 'art/clay-renders/'

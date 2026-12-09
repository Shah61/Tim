/* Small localStorage helpers for the practice modes (flash cards + speed quiz).
   Kept apart from the main store so these modes don't change its state shape. */

const KEY = 'faham.practice.v1'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

function write(v) {
  try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* quota */ }
}

/** Card ids the student has marked "Got it". */
export function knownCards() {
  return new Set(read().known || [])
}

export function setCardKnown(id, known) {
  const s = read()
  const set = new Set(s.known || [])
  if (known) set.add(id)
  else set.delete(id)
  write({ ...s, known: [...set] })
}

/** Best speed-quiz score per set: { [setId]: { score, of, secs } } */
export function speedBest(setId) {
  return (read().best || {})[setId] || null
}

/** Saves the result if it beats the stored best; returns true when it is a new best. */
export function saveSpeedResult(setId, score, of, secs) {
  const s = read()
  const best = s.best || {}
  const prev = best[setId]
  const better = !prev || score / of > prev.score / prev.of || (score / of === prev.score / prev.of && secs < prev.secs)
  if (better) write({ ...s, best: { ...best, [setId]: { score, of, secs } } })
  return better
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

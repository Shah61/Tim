export const range = (n) => Array.from({ length: n }, (_, i) => i)

export function initial(a) {
  if (a.kind === 'keypad' || a.kind === 'lazim' || a.kind === 'anu' || a.kind === 'time24') return ''
  if (a.kind === 'coordxy') return null
  if (a.kind === 'angle') return a.start ?? 30
  if (a.kind === 'sort') return 0
  return a.choices || a.kind === 'compare' ? null : a.start ?? 0
}

export function solved(a, v) {
  if (['keypad', 'lazim', 'anu', 'time24'].includes(a.kind)) return v === String(a.goal)
  if (a.kind === 'coordxy') return v === a.goal
  return v === a.goal
}

// Step-by-step worked demonstration (no mascot — crisp workbook steps).
export function example(a) {
  const { kind, goal } = a
  const build = (n, fn) => range(n).map((i) => fn(i + 1))

  if (['keypad', 'lazim', 'anu', 'time24'].includes(kind)) {
    const s = String(goal)
    return range(s.length).map((i) => s.slice(0, i + 1))
  }
  if (kind === 'angle') {
    const start = a.start ?? 30
    const step = goal >= start ? 15 : -15
    const steps = Math.abs(goal - start) / 15
    return steps > 0 ? build(steps, (n) => start + n * step) : [goal]
  }
  if (kind === 'sort') return build(a.items.length, (n) => n)
  return [goal]
}

export const range = (n) => Array.from({ length: n }, (_, i) => i)

export function initial(a) {
  if (['lazim', 'anu'].includes(a.kind)) return ''
  if (a.kind === 'sort') return 0
  return a.choices ? null : a.start ?? 0
}

export function solved(a, v) {
  if (['lazim', 'anu'].includes(a.kind)) return v === String(a.goal)
  return v === a.goal
}

export function example(a) {
  const { kind, goal } = a
  const build = (n, fn) => range(n).map((i) => fn(i + 1))
  if (['lazim', 'anu'].includes(kind)) {
    const s = String(goal)
    return range(s.length).map((i) => s.slice(0, i + 1))
  }
  if (kind === 'sort') return build(a.items.length, (n) => n)
  return [goal]
}

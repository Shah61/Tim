export const range = (n) => Array.from({ length: n }, (_, i) => i)

export function initial(a) {
  if (a.kind === 'grid100' || a.kind === 'sym') return 0
  if (a.kind === 'coord') return null
  if (a.kind === 'digits' || a.kind === 'lazim' || a.kind === 'anu') return ''
  if (a.kind === 'blocks4') return 0
  if (a.kind === 'frac') return []
  if (a.kind === 'sort') return 0
  return a.choices || a.kind === 'compare' || a.kind === 'calgrid' || a.kind === 'pie' ? null : a.start ?? 0
}

export function solved(a, v) {
  if (a.kind === 'frac') return v.length === a.goal
  if (a.kind === 'digits' || a.kind === 'lazim' || a.kind === 'anu') return v === String(a.goal)
  if (a.kind === 'coord') return v === a.goal
  return v === a.goal
}

// Step-by-step animated demonstration ("Watch Pip") driving the same board controls.
export function example(a) {
  const { kind, goal } = a
  const build = (n, fn) => range(n).map((i) => fn(i + 1))

  if (kind === 'blocks4') {
    const th = Math.floor(goal / 1000)
    const h = Math.floor((goal % 1000) / 100)
    const t = Math.floor((goal % 100) / 10)
    const o = goal % 10
    return [
      ...build(th, (n) => n * 1000),
      ...build(h, (n) => th * 1000 + n * 100),
      ...build(t, (n) => th * 1000 + h * 100 + n * 10),
      ...build(o, (n) => th * 1000 + h * 100 + t * 10 + n),
    ]
  }
  if (kind === 'grid100') {
    const tens = Math.floor(goal / 10)
    const ones = goal % 10
    return [
      ...build(tens, (n) => n * 10),
      ...build(ones, (n) => tens * 10 + n),
    ]
  }
  if (kind === 'digits' || kind === 'lazim' || kind === 'anu') {
    const s = String(goal)
    return range(s.length).map((i) => s.slice(0, i + 1))
  }
  if (kind === 'frac') return build(goal, range)
  if (kind === 'sym') return build(goal, (n) => n)
  if (kind === 'sort') return build(a.items.length, (n) => n)
  if (initial(a) === 0 && typeof goal === 'number' && goal > 0) {
    const step = a.step || 1
    return build(goal / step, (n) => n * step)
  }
  return [goal]
}

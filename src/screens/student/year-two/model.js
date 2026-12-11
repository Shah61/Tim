export const range = (n) => Array.from({ length: n }, (_, i) => i)

const picked = ['frac', 'tenths', 'share']

export function initial(a) {
  if (picked.includes(a.kind) || a.kind === 'cash') return []
  if (a.kind === 'digits' || a.kind === 'lazim') return ''
  if (a.kind === 'bar') return a.start ?? 0
  if (a.kind === 'tally') return 0
  return a.choices || a.kind === 'compare' ? null : a.start ?? 0
}

export function solved(a, v) {
  if (a.kind === 'cash') return v.reduce((sum, n) => sum + n, 0) === a.goal
  if (picked.includes(a.kind)) return v.length === a.goal
  if (a.kind === 'digits' || a.kind === 'lazim') return v === String(a.goal)
  if (a.kind === 'clock') return v % 720 === a.goal
  return v === a.goal
}

// Step-by-step animated demonstration ("Watch Pip") using the exact same board controls.
export function example(a) {
  const { kind, goal } = a
  const build = (n, fn) => range(n).map((i) => fn(i + 1))

  if (kind === 'cash') {
    const out = []
    let rem = goal
    const denoms = [...a.coins].sort((x, y) => y - x)
    const bag = []
    for (const c of denoms) {
      while (rem >= c) {
        bag.push(c)
        rem -= c
        out.push([...bag])
      }
    }
    return out.length ? out : [[goal]]
  }
  if (kind === 'blocks') {
    const h = Math.floor(goal / 100)
    const t = Math.floor((goal % 100) / 10)
    const o = goal % 10
    return [
      ...build(h, (n) => n * 100),
      ...build(t, (n) => h * 100 + n * 10),
      ...build(o, (n) => h * 100 + t * 10 + n),
    ]
  }
  if (kind === 'digits' || kind === 'lazim') {
    const s = String(goal)
    return range(s.length).map((i) => s.slice(0, i + 1))
  }
  if (kind === 'clock') {
    const start = a.start ?? 0
    const diff = (goal - start + 720) % 720
    const hrs = Math.floor(diff / 60)
    const mins = (diff % 60) / 5
    return [
      ...build(hrs, (n) => (start + n * 60) % 720),
      ...build(mins, (n) => (start + hrs * 60 + n * 5) % 720),
    ]
  }
  if (kind === 'jump') {
    return build(Math.abs(goal - a.start) / Math.abs(a.step), (n) => a.start + n * a.step)
  }
  if (kind === 'tally') return build(a.items.length, (n) => n)
  if (kind === 'bar') {
    const step = a.step || 1
    return build(goal / step, (n) => n * step)
  }
  if (Array.isArray(initial(a))) return build(goal, range)
  if (initial(a) === 0 && typeof goal === 'number' && goal > 0) {
    const step = a.step || 1
    return build(goal / step, (n) => n * step)
  }
  return [goal]
}

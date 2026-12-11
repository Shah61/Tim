export const range = n => Array.from({ length: n }, (_,i) => i)

const picked = ['count','pizza','corners','plot']
export function initial(a) {
  if (picked.includes(a.kind) || a.kind==='cash') return []
  if (a.kind==='digits') return ''
  return a.choices || a.kind==='compare' ? null : a.start ?? 0
}
export function solved(a,v) {
  if (a.kind==='cash') return v.reduce((sum,n)=>sum+n,0)===a.goal
  if (picked.includes(a.kind)) return v.length===a.goal
  if (a.kind==='digits') return v===String(a.goal)
  if (a.kind==='clock') return v%720===a.goal
  return v===a.goal
}

// A demonstration drives the same controls and model as a child. It never awards a star.
export function example(a) {
  const {kind,goal}=a
  const build=(n,fn)=>range(n).map(i=>fn(i+1))
  if (kind==='cash') return ({coins:[[50],[50,10],[50,10,5]],ringgit:[[50],[50,50]],savings:build(4,n=>Array(n).fill(1)),pay:build(4,n=>[5,...Array(n-1).fill(1)])})[a.id]
  if (kind==='blocks') {
    const tens=Math.floor(goal/10)
    return [...build(tens,n=>n*10),...build(goal%10,n=>tens*10+n)]
  }
  if (kind==='digits') return [String(goal)[0],String(goal)]
  if (kind==='clock') {
    const first=a.sk==='5.2'?60:0
    return [...(first?[a.start+first]:[]),...build((goal-a.start-first)/15,n=>a.start+first+n*15)]
  }
  if (kind==='jump') return build((goal-a.start)/a.step,n=>a.start+n*a.step)
  if (Array.isArray(initial(a))) return build(goal,range)
  if (kind==='length'&&a.extra) return [...build(goal+a.extra,n=>n),goal+1,goal]
  if (initial(a)===0) return build(goal,n=>n)
  return [goal]
}

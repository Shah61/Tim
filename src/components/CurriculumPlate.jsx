import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowClockwise } from '@phosphor-icons/react'
import { useReducedMotion } from 'motion/react'
import { useT } from '../lib/i18n.js'
import { LITE } from '../lib/device.js'
import { useStore } from '../lib/store.jsx'

// Follow prerequisites in their recorded direction. Some skills sit on separate branches.
function routeBetween(edges, start, end) {
  const paths = [[start]]
  const seen = new Set([start])
  for (const path of paths) {
    const last = path[path.length - 1]
    if (last === end) return path
    for (const [from, to] of edges) {
      if (from !== last || seen.has(to)) continue
      seen.add(to)
      paths.push([...path, to])
    }
  }
  return []
}

function curve(a, b) {
  const mid = (a.x + b.x) / 2
  return 'C' + [mid, a.y, mid, b.y, b.x, b.y].join(' ')
}

export function CurriculumPlate({ pack, map: mapProp, onOpen }) {
  const t = useT()
  const { state } = useStore()
  const map = mapProp || pack.map
  const [selected, setSelected] = useState(map.current)
  const [pass, setPass] = useState(0)
  const pathRef = useRef(null)
  const penRef = useRef(null)
  const patternId = useId()
  const reduce = useReducedMotion()
  const still = reduce || LITE || state.settings.dataSaver || navigator.connection?.saveData
  const pos = useMemo(() => Object.fromEntries(map.nodes.map(n => [
    n.id, { x: 22 + n.y / map.height * 278, y: 12 + n.x / 380 * 114 },
  ])), [map])
  const target = selected === map.root ? map.current : selected
  const route = useMemo(() => routeBetween(map.edges, map.root, target), [map, target])
  const d = route.map((id, i) => i ? curve(pos[route[i-1]], pos[id]) : 'M' + pos[id].x + ' ' + pos[id].y).join(' ')
  const dependencies = map.edges.filter(([, to]) => to === selected).map(([from]) => t(pack.skills[from].name))

  useEffect(() => {
    const line = pathRef.current
    const pen = penRef.current
    if (!line || !pen || !d || still) return
    const length = line.getTotalLength()
    if (!length) return
    let frame
    let started
    function trace(now) {
      started ??= now
      const phase = Math.min(1, (now - started) / 1250)
      const along = length * (phase * phase * (3 - 2 * phase))
      line.style.strokeDasharray = length + ' ' + length
      line.style.strokeDashoffset = length - along
      const p = line.getPointAtLength(along)
      pen.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ')')
      pen.style.opacity = Math.min(1, phase * 12, (1 - phase) * 12)
      if (phase < 1) frame = requestAnimationFrame(trace)
    }
    frame = requestAnimationFrame(trace)
    return () => {
      cancelAnimationFrame(frame)
      line.style.strokeDasharray = ''
      line.style.strokeDashoffset = ''
      pen.style.opacity = 0
    }
  }, [d, pass, still])

  return <section className="curriculum-plate" aria-label={t('Skill connections', 'Hubungan kemahiran')}>
    <header className="plate-tools">
      <span>{t('Skill connections', 'Hubungan kemahiran')}</span>
      {!still && route.length > 1 && <button type="button" onClick={() => setPass(n => n + 1)}>
        <ArrowClockwise size={15} />{t('Trace path', 'Jejak laluan')}
      </button>}
    </header>
    <svg className="plate-drawing" viewBox="0 0 322 144" aria-hidden="true">
      <defs><pattern id={patternId} width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 14V0H14" fill="none" stroke="#d8d8ca" strokeWidth=".8" />
      </pattern></defs>
      <rect width="322" height="144" fill={'url(#'+patternId+')'} />
      {map.edges.map(([a,b]) => <path key={a+b} d={'M'+pos[a].x+' '+pos[a].y+' '+curve(pos[a],pos[b])} fill="none" stroke="#b0b5ab" strokeWidth="1.3" />)}
      <path ref={pathRef} d={d} fill="none" stroke="#263f84" strokeWidth="3.4" strokeLinecap="round"/>
      {map.nodes.map(({id}) => {
        const {x,y}=pos[id]
        const root=id===map.root, current=id===map.current, marked=root || current
        return <g key={id} className="plate-stop" onClick={() => setSelected(id)}>
          <circle cx={x} cy={y} r="11" fill="transparent" />
          {id===selected && <circle cx={x} cy={y} r="13" fill="none" stroke="#263f84" strokeWidth="1" />}
          <circle cx={x} cy={y} r={marked ? 8.5 : 3.7} fill={root ? '#a84028' : current || selected===id ? '#253c80' : '#f5f2e5'} stroke={marked ? '#f6f2e4' : '#81877d'} strokeWidth={marked ? 1.5 : 1.2}/>
          {marked && <text x={x} y={y+3.1} textAnchor="middle" fill="white" fontSize="9" fontWeight="700">{root ? 'A' : 'B'}</text>}
        </g>
      })}
      {!still && <g ref={penRef} style={{ opacity:0, pointerEvents:'none' }}>
        <image href={import.meta.env.BASE_URL+'launch/nib.webp'} x="-5.13" y="-57.78" width="49.68" height="62.64" />
      </g>}
    </svg>
    <div className="plate-key">
      <button aria-pressed={selected===map.root} onClick={()=>setSelected(map.root)}><b>A</b><span><small>{t('Foundation','Asas')}</small>{t(pack.skills[map.root].name)}</span></button>
      <button aria-pressed={selected===map.current} onClick={()=>setSelected(map.current)}><b>B</b><span><small>{t('Class topic','Topik kelas')}</small>{t(pack.skills[map.current].name)}</span></button>
    </div>
    <div className="plate-reading">
      <label><span>{t('Explore a skill','Terokai kemahiran')}</span>
        <select value={selected} onChange={e=>setSelected(e.target.value)}>
          {map.nodes.map(({id}) => <option key={id} value={id}>{t(pack.skills[id].name)}</option>)}
        </select>
      </label>
      <p aria-live="polite">{t(pack.skills[selected].where)}{dependencies.length > 0 && <><br/>{t('Builds on','Dibina atas')} {dependencies.join(' · ')}</>}</p>
      {onOpen && <button className="plate-open" onClick={() => onOpen(selected)}>{t('Open skill', 'Buka kemahiran')} <span aria-hidden="true">↗</span></button>}
    </div>
  </section>
}

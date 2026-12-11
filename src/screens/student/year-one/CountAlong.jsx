import { useState } from 'react'
import { useT } from '../../../lib/i18n.js'
import { Rambutan } from '../../../components/Visuals.jsx'
import { Fruit } from './Art.jsx'
import { range } from './model.js'
import './count-along.css'

const names = {
  rambutan: ['Rambutan', 'Rambutan'], apple: ['Apple', 'Epal'], durian: ['Durian', 'Durian'],
  sweet: ['Sweet', 'Gula-gula'], star: ['Star', 'Bintang'], car: ['Car', 'Kereta'], ball: ['Ball', 'Bola'],
}

function Item({icon}) {
  if (icon === 'rambutan') return <Rambutan size={36}/>
  if (icon === 'apple') return <Fruit width="34"/>
  if (icon === 'durian') return <svg width="38" viewBox="0 0 50 54" aria-hidden="true">
    <path d="M24 16L32 3" stroke="#734226" strokeWidth="5" strokeLinecap="round"/>
    <path d="M23 13L28 9L31 14L39 13L38 20L46 22L43 28L49 34L43 37L44 44L37 44L34 51L26 48L21 53L16 47L8 48L9 41L2 38L5 31L1 26L8 22L7 16L15 17L18 10Z" fill="#81982c" stroke="#49681e" strokeWidth="2"/>
    <path d="M11 31L16 22L21 30M22 40L28 29L32 39M27 24L32 18L37 26" fill="#d0d959"/>
  </svg>
  return <span aria-hidden="true">{{sweet:'🍬',star:'⭐',car:'🚗',ball:'⚽'}[icon]}</span>
}

// Keep the original group sizes and operations from the question. Each tap
// labels one object, and tapping again removes it from the count.
export default function CountAlong({spec}) {
  const t=useT()
  const [picked,setPicked]=useState([])
  return <div className="count-along">
    <div>{t('Tap to count','Ketik untuk membilang')}</div>
    {spec.groups.map(({icon,n,ring},group)=><div key={group}>
      {spec.ops?.[group-1]&&<strong>{spec.ops[group-1]}</strong>}
      <div className={ring?'grouped':''} style={{'--cols':Math.min(n, n===8?4:5)}}>
        {range(n).map(i=>{
          const key=group+'-'+i
          const on=picked.includes(key)
          const index=spec.ops?picked.indexOf(key):picked.filter(k=>k.startsWith(group+'-')).indexOf(key)
          return <button type="button" key={key} aria-label={t(names[icon])+' '+(i+1)} aria-pressed={on}
            onClick={()=>setPicked(on?picked.filter(k=>k!==key):[...picked,key])}>
            <Item icon={icon}/>{on&&<b>{index+1}</b>}
          </button>
        })}
      </div>
    </div>)}
  </div>
}

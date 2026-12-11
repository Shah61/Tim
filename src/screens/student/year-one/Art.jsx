// Small, reusable illustrations. The same objects appear on the map and in the activities.
import { range } from './model.js'
export const tones = ['#ffe3c3','#dcecff','#ffdfde','#d8f2db','#e7e2ff','#ffedbb','#d6f2ef','#fce0ec']

export function Fruit({pear=false, ...props}) {
  return <svg viewBox="0 0 56 58" aria-hidden="true" {...props}>
    <path d="M28 22Q27 10 34 5" fill="none" stroke="#744331" strokeWidth="4" strokeLinecap="round"/>
    <path d="M28 14Q15 16 12 4Q26 1 28 14" fill="#338658"/>
    <path d={pear?'M28 12C15 12 21 22 10 32C-1 48 14 55 28 55S57 47 46 32C35 22 41 12 28 12':'M28 18C11 8 -2 24 8 44Q15 58 28 53Q41 58 48 44C58 24 45 8 28 18'} fill={pear?'#95be33':'#ee5849'}/>
    <path d="M10 43Q28 56 48 36Q45 55 29 53Q16 57 10 43" fill="#862d25" opacity=".14"/>
    <path d={pear?'M16 37L20 32':'M14 30Q14 25 19 24'} fill="none" stroke="#fff" opacity=".63" strokeLinecap="round" strokeWidth="5"/>
  </svg>
}

export function Pip() {
  return <svg viewBox="0 0 156 166" className="y-pip" aria-hidden="true">
    <ellipse cx="77" cy="155" rx="62" ry="7" fill="#306c59" opacity=".15"/>
    <g stroke="#603f3a" strokeWidth="3.2" strokeLinejoin="round">
      <path d="M44 122Q32 157 53 156H104Q125 154 104 120" fill="#f9ba49"/>
      <path d="M43 71C29 50 13 10 31 6Q47 1 66 57M80 54C80 28 88 0 103 5Q122 13 100 67" fill="#fffdf5"/>
      <path d="M47 56Q27 14 35 17Q43 20 56 54M87 52Q95 11 102 18Q108 27 95 56" fill="#ffb6ac" stroke="none"/>
      <path d="M22 100C16 62 43 46 74 47Q126 48 126 97C133 149 17 148 22 100Z" fill="#fffdf5"/>
      <path d="M123 132Q133 110 144 116Q157 126 130 147Q117 151 123 132ZM43 134Q20 120 22 139Q24 151 44 150" fill="#fffdf5"/>
      <path d="M53 139L53 154H100V137" fill="#328b80"/>
    </g>
    <g fill="#482f2a"><ellipse cx="52" cy="90" rx="4.5" ry="6"/><ellipse cx="95" cy="90" rx="4.5" ry="6"/><path d="M68 96Q74 93 80 96L74 102Z"/></g>
    <path d="M64 104Q68 111 74 102Q81 111 85 104" stroke="#563831" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <g fill="#ffb9ac"><ellipse cx="40" cy="103" rx="9" ry="5"/><ellipse cx="107" cy="103" rx="9" ry="5"/></g>
    <circle cx="62" cy="145" r="3" fill="#fff0a5"/><circle cx="91" cy="145" r="3" fill="#fff0a5"/>
  </svg>
}

export function Clock({minutes}) {
  const angle = minutes * 6
  return <svg viewBox="0 0 200 200" aria-hidden="true" className="y-clock">
    <circle cx="100" cy="104" r="94" fill="#403b83"/>
    <circle cx="100" cy="98" r="94" fill="#7262cb"/>
    <circle cx="100" cy="98" r="83" fill="#fffdf7"/>
    {range(12).map(i => <g key={i}><path d="M100 20v5" stroke="#867d95" strokeWidth="2" transform={'rotate('+i*30+' 100 98)'}/>
      <text x={100+63*Math.sin(i*Math.PI/6)} y={104-63*Math.cos(i*Math.PI/6)} textAnchor="middle" fontSize="18" fontWeight="bold" fill="#243854">{i||12}</text></g>)}
    <g strokeLinecap="round">
      <path d="M100 98V60" stroke="#243854" strokeWidth="9" style={{transform:'rotate('+minutes/2+'deg)'}}/>
      <path d="M100 98V46" stroke="#ec5b41" strokeWidth="5" style={{transform:'rotate('+angle+'deg)'}}/>
    </g>
    <circle cx="100" cy="98" r="7" fill="#243854"/><circle cx="100" cy="98" r="3" fill="white"/>
  </svg>
}

export function Shape({type}) {
  return <svg viewBox="0 0 100 100" aria-hidden="true">
    {type==='cube'||type==='cuboid' ? <g transform={type==='cube'?'translate(0 0)':'translate(0 32) scale(1 .62)'}>
      <path d="M6 27L50 5L94 27L50 50Z" fill="#84c3fa"/><path d="M6 27L50 50V97L6 74Z" fill="#388bd7"/>
      <path d="M50 50L94 27V74L50 97Z" fill="#275aa9"/></g>
    : type==='sphere'? <><circle cx="50" cy="50" r="43" fill="#f18755"/><path d="M10 64Q72 94 90 35A43 43 0 0 1 10 64" fill="#c84f39"/><path d="M24 36Q28 26 41 23" fill="none" stroke="#ffd0ac" strokeLinecap="round" strokeWidth="9"/></>
    : type==='cone'? <><path d="M9 76L50 4L91 76Z" fill="#f3b636"/><ellipse cx="50" cy="76" rx="41" ry="16" fill="#df8827"/></>
    : type==='triangle'? <path d="M50 8L96 87H4Z" fill="#ed6655"/>
    : type==='circle'? <circle cx="50" cy="50" r="42" fill="#8565d4"/>
    : <rect x="10" y="10" width="80" height="80" fill="#41af8f"/>}
  </svg>
}

export function PizzaArt({parts,selected=[],toggle,label}) {
  return <svg viewBox="-104 -104 208 208" className="y-pizza" aria-hidden={toggle?undefined:true}>
    <circle cy="4" r="100" fill="#dfad73"/>
    {range(parts).map(i=>{
      const d=parts===2?'M0 -98 A98 98 0 0 1 0 98Z':'M0 0V-98A98 98 0 0 1 98 0Z'
      const on=selected.includes(i)
      return <g key={i} role={toggle?'button':undefined} tabIndex={toggle?0:undefined} aria-label={label?.(i)} aria-pressed={toggle?on:undefined}
        onClick={()=>toggle?.(i)} onKeyDown={e=>{if(toggle&&['Enter',' '].includes(e.key)){e.preventDefault();toggle(i)}}}
        transform={'rotate('+360*i/parts+')'}>
        <path d={d} stroke="#fffcf3" strokeWidth="4" fill={on?'#228265':'#e68c36'}/>
        <path d={d} transform="scale(.85)" fill={on?'#acf1bc':'#ffdb72'} stroke="#fff2c8" strokeWidth="3"/>
        {(parts===2?[0,90]:[0]).map(r=><g key={r} transform={'rotate('+r+')'}>
          <circle cx="28" cy="-56" r="12" fill="#e85443"/><circle cx="59" cy="-24" r="11" fill="#e85443"/>
          <path d="M23 -20Q14 -35 35 -34Q38 -20 23 -20M51 -44Q42 -60 59 -56Q64 -44 51 -44" fill="#438253"/></g>)}
        {on&&<g transform={'translate(39 '+(parts===2?0:-39)+') rotate('+(-360*i/parts)+')'}><circle r="20" fill="#07644f"/><path d="M-10 0L-3 8L11 -8" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/></g>}
      </g>
    })}
  </svg>
}

export function Pencil({width=100}) {
  return <svg aria-hidden="true" viewBox="0 0 240 42" preserveAspectRatio="none" style={{width:width+'%'}}>
    <rect x="0" y="4" width="40" height="34" fill="#f87979" rx="9"/>
    <path d="M25 4H206L240 21L206 38H25Z" fill="#ffca4c"/><path d="M25 28H206V38H25Z" fill="#ef9e2b"/>
    <path d="M206 4L240 21L206 38Z" fill="#f5cb9b"/><path d="M226 14L240 21L226 28Z" fill="#3d3546"/>
    <rect x="24" y="3" width="19" height="36" fill="#7fadb8" rx="3"/>
  </svg>
}

export function Badge({n}) {
  return <span className={'y-badge y-art'+n} aria-hidden="true">
    {n===1?<><Fruit/><Fruit pear/></>:n===2?<><i>+</i><i>−</i></>:n===3?<PizzaArt parts={4}/>:n===4?<><i>10</i><i>50</i></>:n===5?<Clock minutes={495}/>:n===6?<Pencil/>:n===7?<><Shape type="cube"/><Shape type="sphere"/></>:<>{range(3).map(i=><i key={i}/>)}</>}
  </span>
}

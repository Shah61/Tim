import { ArrowCounterClockwise, Minus, Plus, ArrowRight, ArrowLeft, Check } from '@phosphor-icons/react'
import { Fruit, Clock, PizzaArt, Shape, Pencil, Pip } from './Art.jsx'
import { range } from './model.js'

function Stepper({label,minus,plus,value,lower,upper}) {
  return <div className="y-step">
    <button aria-label={minus.name} disabled={lower} onClick={minus.act}><Minus weight="bold"/></button>
    <span>{value} {label}</span>
    <button aria-label={plus.name} disabled={upper} onClick={plus.act}><Plus weight="bold"/></button>
  </div>
}

function Measuring({a,v}) {
  const tilt=(v-a.goal)*4
  if (a.kind==='balance') return <svg className="y-measure" viewBox="0 0 300 198" aria-hidden="true">
    <path d="M150 100L120 182H180Z" fill="#338c83"/>
    <rect x="97" y="179" width="106" height="10" rx="5" fill="#236556"/>
    <path d="M48 111H252" stroke="#193e49" strokeWidth="10" strokeLinecap="round" style={{transformOrigin:'150px 111px',transform:'rotate('+tilt+'deg)',transition:'transform .3s'}}/>
    <circle cx="150" cy="111" r="9" fill="#ffc454" stroke="#235460" strokeWidth="3"/>
    {[0,1].map(i=><g key={i} style={{transform:'translate('+(i?249:51)+'px,'+(111+Math.sin(tilt*Math.PI/180)*(i?99:-99))+'px)',transition:'transform .3s'}}>
      {i===0?<Fruit x="-31" y="-73" width="62" height="64"/>:range(v).map(j=><rect key={j} x={-39+j%3*27} y={-34-26*Math.floor(j/3)} width="25" height="25" rx="4" fill="#569ce3" stroke="#2466b9" strokeWidth="2"/>)}
      <path d="M-49 -9H49L39 5H-39Z" fill="#f6a943"/>
    </g>)}
  </svg>
  if (a.kind==='water') return <svg className="y-measure" viewBox="0 0 300 198" aria-hidden="true">
    <path d="M209 40Q279 36 238 103L213 132" fill="none" stroke="#276686" strokeWidth="10"/>
    <path d="M61 16H210V181H90V48Z" fill="#f7ffff" stroke="#276686" strokeLinejoin="round" strokeWidth="5"/>
    <rect x="93" width="114" height={v*25} y={178-v*25} fill="#5fbbef" style={{transition:'all .35s'}}/>
    {range(6).map(i=><path key={i} d={'M91 '+(153-i*25)+'h18'} stroke="#246488" strokeWidth="3"/>)}
    <path d={'M77 '+(178-a.goal*25)+'h143'} stroke="#c53135" strokeWidth="4" strokeDasharray="8 4"/>
  </svg>
  return <div className="y-ruler">
    <Pencil width={(a.goal+(a.extra||0))*12.5}/>
    <div>{range(8).map(i=><i className={i<v?'in':''} key={i}>{i<v?i+1:''}</i>)}</div>
  </div>
}

const shapeNames={cube:['Cube','Kubus'],cuboid:['Cuboid','Kuboid'],sphere:['Sphere','Sfera'],cone:['Cone','Kon'],circle:['Circle','Bulatan'],triangle:['Triangle','Segi tiga'],square:['Square','Segi empat sama']}
export function Board({a,v,change,t,help,done,miss}) {
  const toggle=i=>change(v.includes(i)?v.filter(j=>i!==j):[...v,i])
  const pick=(n,body,label)=> <button key={n} aria-label={label} aria-pressed={v===n} className="y-option" onClick={()=>change(n)}>{body}</button>
  const stepper=(unit,max,step=1,label=unit)=> <Stepper label={label} value={v} lower={v<step} upper={v+step>max}
    minus={{name:t('Remove ','Keluarkan ')+unit,act:()=>change(v-step)}} plus={{name:t('Add ','Tambah ')+unit,act:()=>change(v+step)}}/>
  const fruit=(i,pear=false)=> <button className="y-fruit" key={i} aria-label={t(pear?'Pear ':'Apple ',pear?'Pir ':'Epal ')+(i+1)} aria-pressed={!pear&&v.includes(i)}
    onClick={()=>pear?miss():toggle(i)}><Fruit pear={pear}/>{!pear&&v.includes(i)&&<b>{a.take?'−':v.indexOf(i)+1}</b>}</button>
  const choices=()=> <div className="y-picks">{a.choices.map(n=>pick(n,n))}</div>
  switch(a.kind) {
    case 'compare': return <div className="y-picks y-compare">{a.groups.map((n,i)=>pick(i,<><span className="y-bunch">{range(n).map(j=><Fruit key={j}/>)}</span><span className="y-basket">{help||done?n:i?'B':'A'}</span></>,t('Basket ','Bakul ')+(i?'B':'A')))}</div>
    case 'count': return <>
      <div className={'y-orchard'+(a.take?' take':'')}>{range(a.total).map(i=>fruit(i))}</div>
      <output>{a.take?a.total+' − '+v.length+' = '+(a.total-v.length):t(v.length+' picked',v.length+' dipetik')}</output>
    </>
    case 'digits': return <>
      <strong className="y-word">{t(a.word)}</strong><output>{v||'__'}</output>
      <div className="y-digits">{[1,2,3,4,5,6,7,8,9,0].map(n=><button key={n} onClick={()=>change((v.length===2?'':v)+n)}>{n}</button>)}</div>
    </>
    case 'sequence': return <>
      <div className="y-sequence">{a.values.map((n,i)=><span className={n===null?'gap':''} key={i}>{n??v??'?'}</span>)}</div>{choices()}
    </>
    case 'estimate': return <>
      <div className="y-estimate">{[5,20].map(n=><div key={n}><div>{range(n).map(i=><Fruit key={i}/>)}</div><strong>{n===5?5:done?20:'?'}</strong></div>)}</div>{choices()}
    </>
    case 'round': return <>
      <div className="y-numberline">{range(11).map(i=><span key={i} className={i+a.start===a.at?'mark':''}>{[0,10].includes(i)||i+a.start===a.at?<b>{a.start+i}</b>:null}</span>)}</div>
      {choices()}
    </>
    case 'blocks': return <>
      <div className="y-blocks">{v===0?<section className="y-block-key">
        <span>{range(10).map(i=><i key={i}/>)}<b> = 10</b></span><span><i/><b> = 1</b></span>
      </section>:<>{range(Math.floor(v/10)).map(i=><div key={i}>{range(10).map(j=><i key={j}/>)}</div>)}<div>{range(v%10).map(i=><i key={i}/>)}</div></>}</div>
      <output>{Math.floor(v/10)*10} + {v%10} = {v}</output>
      <div className="y-block-buttons">{[-10,-1,1,10].map(n=><button key={n} onClick={()=>change(v+n)} disabled={v+n<0||v+n>100}>{n>0?'+':'−'}{Math.abs(n)}</button>)}</div>
    </>
    case 'jump': {
      const hops=(v-a.start)/a.step
      const max=Math.min(8,Math.floor((a.step>0?100-a.start:a.start)/Math.abs(a.step)))
      const back=a.step<0
      return <>
        <output>{a.start} {back?'−':'+'} {Math.abs(v-a.start)} = {v}</output>
        <div className={'y-jumps'+(back?' reverse':'')}>{range(max+1).map(i=><span className={i===hops?'here':i<hops?'jumped':''} key={i}>
          {i===hops&&<i key={v}><Pip/></i>}{a.start+i*a.step}</span>)}</div>
        <b>{t('Hops','Lompatan')} · {hops}</b>
        <div className="y-picks"><button disabled={!hops} onClick={()=>change(v-a.step)}><ArrowCounterClockwise/>{t('Undo','Undur')}</button>
          <button disabled={hops===max} onClick={()=>change(v+a.step)}>{back?<ArrowLeft/>:null}{back?'−':'+'}{Math.abs(a.step)}{!back?<ArrowRight/>:null}</button></div>
      </>
    }
    case 'pizza': return <>
      <PizzaArt parts={a.parts} selected={v} toggle={toggle} label={i=>t('Slice ','Kepingan ')+(i+1)}/>
      <output>{v.length} / {a.parts}</output>
    </>
    case 'cash': {
      const total=v.reduce((s,n)=>s+n,0)
      const amount=n=>a.notes?'RM'+n:n+' sen'
      return <>
        <div className="y-wallet"><b>{amount(total)}</b><div>{v.map((n,i)=><span key={i}>{amount(n)}</span>)}</div></div>
        <div className={'y-money'+(a.notes?' notes':'')}>{a.coins.map(n=><button key={n} aria-label={amount(n)} className={'coin'+n} disabled={total+n>(a.notes?20:150)} onClick={()=>change([...v,n])}>{a.notes?'RM'+n:<>{n}<small>sen</small></>}</button>)}</div>
        <button className="y-undo" onClick={()=>change(v.slice(0,-1))} disabled={!v.length}><ArrowCounterClockwise/>{t('Take one back','Ambil semula satu')}</button>
      </>
    }
    case 'calendar': return <>
      <div className="y-calendar"><b>{t(a.before)}</b><ArrowRight size={28}/><b>{v===null?'?':t(a.choices[v])}</b></div>
      <div className="y-picks words">{a.choices.map((name,i)=>pick(i,t(name)))}</div>
    </>
    case 'clock': return <>
      <Clock minutes={v}/>
      <output>{Math.floor(v/60)%12||12}:{String(v%60).padStart(2,'0')}</output>
      <div className="y-clock-controls">{[60,15].map(step=><Stepper key={step} label={step===60?t('Hour','Jam'):t('15 min','15 min')} minus={{name:step===60?t('Back one hour','Undur sejam'):t('Back 15 minutes','Undur 15 minit'),act:()=>change((v-step+720)%720)}} plus={{name:step===60?t('Add one hour','Tambah sejam'):t('Add 15 minutes','Tambah 15 minit'),act:()=>change((v+step)%720)}}/>)}</div>
    </>
    case 'length':case 'balance':case 'water': {
      const water=a.kind==='water'
      return <><Measuring a={a} v={v}/>{stepper(water?t('a cup','secawan'):t('a block','satu blok'),water||a.kind==='balance'?6:8,1,water?t(v===1?'cup':'cups','cawan'):t(v===1?'block':'blocks','blok'))}</>
    }
    case 'shape': return <>
      {a.id==='roof'&&<div className="y-house">{v!==null?<Shape type={a.choices[v]}/>:<b>?</b>}<i/></div>}
      <div className="y-picks y-shapes">{a.choices.map((name,i)=>pick(i,<><Shape type={name}/><small>{t(shapeNames[name])}</small></>))}</div>
    </>
    case 'corners': {
      const pts=a.sides===3?[[50,10],[95,88],[5,88]]:[[12,12],[88,12],[88,88],[12,88]]
      return <><div className="y-corners">
        <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points={pts.map(p=>p.join(',')).join(' ')} fill="#ffe099" stroke="#e59128" strokeWidth="2"/></svg>
        {pts.map(([x,y],i)=><button aria-label={t('Corner ','Bucu ')+(i+1)} aria-pressed={v.includes(i)} key={i} style={{left:x+'%',top:y+'%'}} onClick={()=>toggle(i)}>{v.includes(i)?v.indexOf(i)+1:'+'}</button>)}
      </div><output>{v.length} {t(v.length===1?'corner':'corners','bucu')}</output></>
    }
    case 'sort': return <>
      <div className="y-sort-next">{v===a.items.length?<Check size={48}/>:<Fruit key={v} pear={a.items[v]==='pear'}/>}</div>
      <div className="y-picks y-sort">{['apple','pear'].map((name,i)=><button key={name} disabled={v===a.items.length} onClick={()=>a.items[v]===name?change(v+1):miss()}>
        <Fruit pear={!!i}/><span className="y-basket">{t(i?'Pears':'Apples',i?'Pir':'Epal')} · {a.items.slice(0,v).filter(x=>x===name).length}</span>
      </button>)}</div>
    </>
    case 'difference':case 'plot': return <>
      <div className="y-plot">{a.groups.map((n,row)=><div key={row}>{range(n).map(i=>a.kind==='plot'?fruit(i,!!row):<span key={i} className={(help||done)&&i>=a.groups[1]?'extra':''}><Fruit pear={!!row}/></span>)}</div>)}</div>
      <small>{t('1 picture = 1 fruit','1 gambar = 1 buah')}</small>
      {a.choices?choices():<output>{v.length}</output>}
    </>
  }
}

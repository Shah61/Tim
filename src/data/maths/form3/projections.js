import { poolsFor } from './shared.js'
import { lesson, choices, line, label, shift } from './geometry.js'

const views = {
  front:['front elevation','dongakan depan'], side:['right elevation','dongakan kanan'], plan:['plan','pelan'],
}
const face = (points,fill) => ({...line(...points,points[0]),fill,width:1.35})
const rect = (x,y,w,h,fill) => face([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill)
const ink = ['#c6e8d9','#90c9b4','#e4f7ed']
function arrow(from,to) {
  const dx=to[0]-from[0],dy=to[1]-from[1]
  return line(from,to,shift(to,-.28*dx+.16*dy,-.28*dy-.16*dx),to,shift(to,-.28*dx-.16*dy,-.28*dy+.16*dx))
}

// x runs left to right across the front, y runs from front to back, z is height.
function solid(grid,view,block=false) {
  const w=grid[0].length,d=grid.length,h=Math.max(...grid.flat())
  const s=Math.min(141/(w+d),123/((w+d)*.48+h*1.08))
  const p=(x,y,z)=>[17+(x+y)*s,136+((x-w-y)*.48-z*1.08)*s]
  const base=[], highlight=[]
  function box(x,y,z,a,b,c) {
    const surfaces=[
      [p(x,y,z),p(a,y,z),p(a,y,c),p(x,y,c)],
      [p(a,y,z),p(a,b,z),p(a,b,c),p(a,y,c)],
      [p(x,y,c),p(a,y,c),p(a,b,c),p(x,b,c)],
    ]
    surfaces.forEach((points,i)=>base.push(face(points,ink[i])))
    const k=['front','side','plan'].indexOf(view)
    if(block || (view==='plan'?z===grid[y][x]-1:view==='front'?grid.slice(0,y).every(row=>row[x]<=z):grid[y].slice(x+1).every(v=>v<=z))) {
      highlight.push(face(surfaces[k],'#cbea82'))
    }
  }
  if(block) box(0,0,0,w,d,h)
  else for(let y=d-1;y>=0;y--) for(let x=0;x<w;x++) for(let z=0;z<grid[y][x];z++) box(x,y,z,x+1,y+1,z+1)
  const front=arrow(shift(p(w/2,0,0),-27,14),shift(p(w/2,0,0),-4,2))
  const side=arrow(shift(p(w,d/2,0),27,14),shift(p(w,d/2,0),4,2))
  const top=arrow([87,9],[87,33])
  base.push(front,side,label([45,161],['Front','Depan']),label([140,161],['Right','Kanan']))
  const aim={front,side,plan:top}[view]
  const gridW=view==='side'?d:w,gridH=view==='plan'?d:h
  const step=Math.min(109/gridW,111/gridH)
  const loc=(x,y)=>[247+(x-gridW/2)*step,87+(gridH/2-y-1)*step]
  const project=(x,y)=>rect(...loc(x,y),step,step,'#cef2df')
  const cells=[],counts=[]
  for(let x=0;x<gridW;x++){
    const levels=view==='side'?grid[x]:grid.map(row=>row[x])
    const n=view==='plan'?levels.filter(Boolean).length:Math.max(...levels)
    counts.push(n)
    for(let y=0;y<gridH;y++){
      if(view==='plan'?levels[y]>0:y<n) cells.push(project(x,y))
    }
  }
  const outline=rect(...loc(0,gridH-1),gridW*step,gridH*step,'#daf3e9')
  const guides=[0,gridH].map(y=>({...line([178,87+(gridH/2-y)*step],[247-gridW*step/2,87+(gridH/2-y)*step]),dash:'4 3',width:1.2}))
  const totals=counts.map((v,i)=>label([247+(i-(gridW-1)/2)*step,158],String(v)))
  return {base,highlight,aim,counts,cells,guides,outline,gridW,gridH,totals}
}
function blocks(rows,view,area=false) {
  const heights=rows.map(r=>[...r].join(', ')).join(' / ')
  const grid=rows.map(r=>[...r].map(Number))
  const {base,highlight,aim,counts,cells,guides,totals}=solid(grid,view)
  const [en,ms]=views[view],plan=view==='plan',side=view==='side'
  const n=cells.length,total=grid.flat().reduce((a,b)=>a+b,0),unit=area?2:1,result=n*unit**2
  const direction=plan?['Look vertically down. Each occupied position gives one square.','Pandang tegak ke bawah. Setiap kedudukan berisi memberikan satu petak.']:
    side?['Look from the right. Use the tallest stack in each row from front to back.','Pandang dari kanan. Gunakan turus tertinggi setiap baris dari depan ke belakang.']:
    ['Look from the front. Keep the tallest stack in each column from left to right.','Pandang dari depan. Ambil turus tertinggi setiap lajur dari kiri ke kanan.']
  return lesson({
    sp:2,tag:area?'advance':'refresh',h:182,stemBox:'-48 0 274 182',
    prompt:area?[`Each cube has an edge of **2 cm**. Find the **area of the ${en}**.`,`Panjang tepi setiap kubus **2 cm**. Cari **luas ${ms}**.`]:
      [`How many **unit squares** appear in the **${en}** of this stack?`,`Berapakah **petak unit** yang kelihatan pada **${ms}** susunan ini?`],
    context:[`Stack heights by row, front first (${heights}).`,`Tinggi turus mengikut baris dari depan (${heights}).`],
    options:choices(result,[total*unit**2,n*unit,n,n+1,n-1,(n+1)*unit**2,(n-1)*unit**2],v=>area?v+' cm²':String(v)),
    hints:[['Find the viewing direction before counting.','Tentukan arah pandangan sebelum mengira.'],direction],
    guide:direction,
    rule:plan?['1 occupied position → 1 square','1 kedudukan berisi → 1 petak']:['Column height = tallest stack','Tinggi lajur = turus tertinggi'],
    base,focus:['Choose the viewing direction','Tentukan arah pandangan',aim],
    method:['Highlight faces visible from this direction','Tandakan muka yang kelihatan dari arah ini',...highlight],
    moves:[
      [plan?'Project the occupied positions onto the plan':'Project the heights onto a flat view',plan?'Unjurkan kedudukan berisi pada pelan':'Unjurkan ketinggian pada pandangan rata',counts.join('  |  '),...guides,...cells],
      ['Add the squares column by column','Jumlahkan petak mengikut lajur',`${counts.join(' + ')} = ${n}`,...cells,...totals],
      ...(area?[['Multiply by the area of one face','Darab dengan luas satu muka',`${n} × 2² = ${result} cm²`,...cells]]:[]),
    ],
    why:[`There are ${n} projected squares. Faces directly behind one another count once. ${area?'Each square covers 4 cm².':'Counting all cubes gives volume instead.'}`,
      `Terdapat ${n} petak unjuran. Muka yang bertindih dikira sekali. ${area?'Setiap petak meliputi 4 cm².':'Mengira semua kubus memberikan isi padu.'}`],
  })
}

function projection(w,d,h,view,ask='area') {
  const grid=Array.from({length:d},()=>Array(w).fill(h))
  const {base,highlight,aim,outline,gridW:u,gridH:v,guides}=solid(grid,view,true)
  const [en,ms]=views[view]
  const width=view==='side'?['depth','kedalaman']:['width','lebar']
  const height=view==='plan'?['depth','kedalaman']:['height','tinggi']
  const omit=view==='plan'?['height','tinggi']:view==='front'?['depth','kedalaman']:['width','lebar']
  const perimeter=ask==='perimeter',area=ask==='area',length=ask==='span'
  const answer=area?u*v:perimeter?2*(u+v):u
  const noun=area?['area','luas']:perimeter?['perimeter','perimeter']:['horizontal span','ukuran mengufuk']
  const suffix=area?' cm²':' cm'
  const calculated=area?`${u} × ${v} = ${answer} cm²`:perimeter?`2(${u} + ${v}) = ${answer} cm`:`${u} cm`
  return lesson({
    sp:1,tag:length?'refresh':'advance',h:182,stemBox:'-48 0 274 182',
    prompt:[`A cuboid is **${w} cm wide, ${d} cm deep and ${h} cm high**. Find the **${noun[0]} of the ${en}**.`,
      `Sebuah kuboid mempunyai **lebar ${w} cm, kedalaman ${d} cm dan tinggi ${h} cm**. Cari **${noun[1]} ${ms}**.`],
    options:choices(answer,area?[w*h,d*h,w*d,2*(u+v),w*d*h,u+v]:perimeter?[u+v,u*v,2*(w+d),2*(d+h),2*(w+h),w+d+h]:[w,d,h,u+v,u*v],n=>n+suffix),
    hints:[['Imagine looking straight at the required face.','Bayangkan pandangan tegak ke arah muka yang diminta.'],
      [`The ${omit[0]} runs along your line of sight. Leave it out.`,`Arah ${omit[1]} selari dengan arah pandangan. Abaikannya.`]],
    guide:[`Orthogonal projection removes the ${omit[0]}. The rectangle keeps its ${width[0]} and ${height[0]}.`,
      `Unjuran ortogon menghapuskan dimensi ${omit[1]}. Segi empat tepat mengekalkan ${width[1]} dan ${height[1]}.`],
    rule:area?'A = uv':perimeter?'P = 2(u + v)':['Horizontal span = u','Ukuran mengufuk = u'],
    base,focus:['Look perpendicular to the selected face','Pandang berserenjang dengan muka yang dipilih',aim],
    method:['Keep only the face parallel to the viewing plane','Kekalkan muka yang selari dengan satah unjuran',...highlight],
    moves:[
      [`Read the ${width[0]} horizontally`,`Baca ${width[1]} secara mengufuk`,`u = ${u} cm`,...guides,outline,label([247,157],`${u} cm`)],
      [`Read the ${height[0]} vertically`,`Baca ${height[1]} secara mencancang`,`v = ${v} cm`,outline,label([247,87],`${v} cm ↕`)],
      [`Calculate the ${noun[0]}`,`Tentukan ${noun[1]}`,calculated,outline,label([247,87],`${u} × ${v}`)],
    ],
    why:[`The ${en} is a ${u} cm by ${v} cm rectangle. Using the ${omit[0]} would describe another view.`,
      `${ms[0].toUpperCase()+ms.slice(1)} ialah segi empat tepat ${u} cm × ${v} cm. Menggunakan ${omit[1]} akan memberikan pandangan lain.`],
  })
}
const front=(...dims)=>projection(...dims.slice(0,3),'front',dims[3])
const side=(...dims)=>projection(...dims.slice(0,3),'side',dims[3])
const plan=(...dims)=>projection(...dims.slice(0,3),'plan',dims[3])
const F=(rows,a)=>blocks(rows,'front',a)
const S=(rows,a)=>blocks(rows,'side',a)
const P=(rows,a)=>blocks(rows,'plan',a)
const objective = [
  F(['211','322']),front(6,3,4,'span'),side(5,3,4),plan(8,4,3),front(7,3,5,'perimeter'),side(8,5,3,'span'),plan(6,4,5,'perimeter'),side(7,4,5,'perimeter'),
  S(['111','221','321']),P(['110','321']),F(['211','331'],true),S(['21','32'],true),P(['210','221','331'],true),F(['111','222','321']),
]
const orthogonal=[
  front(5,2,3),side(6,2,4,'span'),plan(7,5,4,'span'),front(8,3,4,'perimeter'),side(9,4,6),
  plan(8,3,5,'perimeter'),side(6,4,3,'perimeter'),front(7,4,2,'span'),plan(5,4,3),side(7,3,5),
  front(9,4,5),plan(9,6,4,'span'),side(8,6,5,'perimeter'),front(6,5,4,'perimeter'),plan(7,4,3),
]
const silhouettes=[
  F(['11','32']),S(['111','211','332']),P(['100','211','322']),F(['211','321'],true),S(['11','21','32'],true),
  P(['110','211'],true),S(['21','31']),F(['111','332']),P(['100','220','331']),F(['21','32'],true),
  S(['111','322'],true),P(['11','32'],true),F(['111','211','332']),S(['11','22','33']),P(['100','210','321'],true),
]
export const { questions: MT3C7_QUESTIONS, sets: MT3C7_SETS, practiceQids: MT3C7_PRACTICE_QIDS } =
  poolsFor(7,objective,orthogonal,silhouettes)

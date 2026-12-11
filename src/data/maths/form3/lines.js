import { poolsFor } from './shared.js'
import { lesson, choices, dot, label, shift, line } from './geometry.js'

const signed = x => String(x).replace('-','−')
const plus = x => x<0?' − '+(-x):x>0?' + '+x:''
const slope = m => m===1?'x':m===-1?'−x':signed(m)+'x'
const eq = (m,c) => 'y = '+slope(m)+plus(c)
const coord = (x,y) => `(${signed(x)}, ${signed(y)})`
const p = (x,y) => [160+19*x,116-19*y]
const tag = (at,s)=>({...label(at,s),size:12})
function grid() {
  const base=[]
  for(let i=-5;i<=5;i++) {
    const style={color:i?'#d5e4df':'#213c34',width:i?1:1.8}
    base.push({...line(p(i,-5),p(i,5)),...style},{...line(p(-5,i),p(5,i)),...style})
    if(i%2===0 && i) base.push(tag(shift(p(i,0),0,11),signed(i)),tag(shift(p(0,i),-13,0),signed(i)))
  }
  return [...base,label(p(5.8,0),'x'),label(p(0,5.65),'y'),tag(shift(p(0,0),-10,11),'0')]
}
// Clip each line to the square grid, including negative gradients.
function plot(m,c) {
  const [a,b]=[(-5-c)/m,(5-c)/m].sort((u,v)=>u-v)
  const pt=x=>p(x,m*x+c)
  return line(pt(Math.max(a,-5)),pt(Math.min(b,5)))
}
const blue = l=>({...l,color:'#3659a3',width:2.6})
const graph = (base,task)=>lesson({...task,sp:1,h:232,base:[...grid(),...base],
  caption:['Each square represents 1 unit.','Setiap petak mewakili 1 unit.']})

function gradient(x,y,dx,dy,askLine=false) {
  const u=x+dx,v=y+dy, m=dy/dx,c=y-m*x
  const A=p(x,y), B=p(u,v), elbow=p(u,y), run=line(A,elbow),rise=line(elbow,B)
  const full=plot(m,c)
  return graph([blue(full),dot(A),dot(B)],{
    tag:askLine?'advance':'refresh',
    prompt:[`A line passes through **${coord(x,y)} and ${coord(u,v)}**. Find its **${askLine?'equation':'gradient'}**.`,
      `Garis melalui **${coord(x,y)} dan ${coord(u,v)}**. Cari **${askLine?'persamaan':'kecerunan'}** garis itu.`],
    options:askLine?choices(eq(m,c),[eq(-m,c),eq(m,-c),eq(m,c+1),eq(-m,-c),eq(m,c-1)]):
      choices(m,[-m,1/m,-1/m,dy,dx,dy+dx,dy-dx],signed),
    hints:[['Read both points from left to right.','Baca kedua-dua titik dari kiri ke kanan.'],
      ['Divide the signed vertical change by the horizontal change.','Bahagi perubahan mencancang bertanda dengan perubahan mengufuk.']],
    guide:['Use the same point order for both differences. A downward move has a negative vertical change.','Gunakan urutan titik yang sama bagi kedua-dua beza. Pergerakan ke bawah memberikan perubahan mencancang negatif.'],
    rule:'m = {y₂ − y₁}/{x₂ − x₁}',
    focus:['Locate the two points','Tandakan kedua-dua titik',dot(A),dot(B)],
    method:['Trace the horizontal and vertical changes','Jejak perubahan mengufuk dan mencancang',run,rise],
    moves:[
      ['Move horizontally first','Bergerak secara mengufuk dahulu',`Δx = ${signed(u)} − (${signed(x)}) = ${dx}`,run,dot(elbow)],
      [dy>0?'Move up to the second point':'Move down to the second point',dy>0?'Naik ke titik kedua':'Turun ke titik kedua',`Δy = ${signed(v)} − (${signed(y)}) = ${signed(dy)}`,rise,dot(B)],
      ['Divide rise by run','Bahagi perubahan mencancang dengan perubahan mengufuk',`m = {${signed(dy)}}/{${dx}} = ${signed(m)}`,run,rise],
      ...(askLine?[['Read c at x = 0','Baca c apabila x = 0',`c = ${signed(c)}`,dot(p(0,c)),line(p(0,0),p(0,c))],
        ['Substitute m and c into y = mx + c','Gantikan m dan c dalam y = mx + c',eq(m,c),full,dot(p(0,c))]]:[]),
    ],
    why:[`Moving ${dx} units right changes y by ${signed(dy)}. ${askLine?'The line crosses the y-axis at '+signed(c)+'.':'Reversing just one subtraction changes the sign.'}`,
      `Bergerak ${dx} unit ke kanan mengubah y sebanyak ${signed(dy)}. ${askLine?'Garis memotong paksi-y pada '+signed(c)+'.':'Menyongsangkan satu penolakan sahaja menukar tanda.'}`],
  })
}

function intercept(m,c,xAxis) {
  const axis=xAxis?'x':'y',other=xAxis?'y':'x', n=xAxis?-c/m:c
  const A=xAxis?p(n,0):p(0,n), full=plot(m,c)
  const direction=xAxis?line(p(-5,0),p(5,0)):line(p(0,-5),p(0,5))
  return graph([blue(full)],{
    tag:xAxis?'advance':'refresh',
    prompt:[`Find the **${axis}-intercept** of **${eq(m,c)}**.`,`Cari **pintasan-${axis}** bagi **${eq(m,c)}**.`],
    options:choices(n,[-n,c,-c,m,-m,-c/m,0,n+1],signed),
    hints:[['Identify the requested axis.','Kenal pasti paksi yang diminta.'],[`Every point on this axis has ${other} = 0.`,`Setiap titik pada paksi ini mempunyai ${other} = 0.`]],
    guide:[`At the ${axis}-intercept, the ${other}-coordinate is zero. Substitute zero for ${other}, then read ${axis}.`,
      `Pada pintasan-${axis}, koordinat ${other} ialah sifar. Gantikan ${other} dengan sifar dan baca nilai ${axis}.`],
    rule:`${other} = 0`, focus:['Trace the given line','Jejak garis yang diberi',full],
    method:[`Follow the ${axis}-axis`,`Ikut paksi-${axis}`,direction],
    moves:[['Substitute zero','Gantikan sifar',xAxis?`0 = ${slope(m)}${plus(c)}`:`y = ${signed(m)}(0)${plus(c)}`,direction,dot(A)],
      ...(xAxis?[['Move the constant to the other side','Pindahkan pemalar ke sebelah lagi',`${slope(m)} = ${signed(-c)}`,dot(A),line(p(0,c),A)]]:[]),
      ['Read the intercept','Baca pintasan',xAxis?`x = {${signed(-c)}}/{${signed(m)}} = ${signed(n)}`:`y = ${signed(n)}`,line(p(0,0),A),dot(A)]],
    why:[`The crossing is ${xAxis?coord(n,0):coord(0,n)}. Setting ${axis} to zero would locate the other intercept.`,`Titik persilangan ialah ${xAxis?coord(n,0):coord(0,n)}. Menetapkan ${axis} sebagai sifar memberikan pintasan yang lain.`],
  })
}

function intersection(m,k,x,y) {
  const c=y-m*x, d=y-k*x, A=plot(m,c),B=plot(k,d),X=p(x,y)
  return graph([blue(A),{...B,color:'#a74736',width:2.5}],{
    prompt:[`Find the **intersection** of **${eq(m,c)}** and **${eq(k,d)}**.`,`Cari **titik persilangan** bagi **${eq(m,c)}** dan **${eq(k,d)}**.`],
    options:choices(coord(x,y),[coord(y,x),coord(-x,y),coord(x,-y),coord(0,c),coord(0,d)]),
    hints:[['The point must satisfy both equations.','Titik itu mesti memenuhi kedua-dua persamaan.'],['Equate the two expressions for y.','Samakan kedua-dua ungkapan bagi y.']],
    guide:['At the crossing both lines have the same x and y. Equate their heights, then substitute x into either line.','Di persilangan, kedua-dua garis mempunyai x dan y yang sama. Samakan nilai y, kemudian gantikan x dalam salah satu persamaan.'],
    rule:'y₁ = y₂',
    focus:['Trace both lines','Jejak kedua-dua garis',A,B],
    method:['Locate their common point','Cari titik sepunya',dot(X)],
    moves:[['Set both expressions equal','Samakan kedua-dua ungkapan',`${slope(m)}${plus(c)} = ${slope(k)}${plus(d)}`,A,B,dot(X)],
      ['Collect the x terms','Kumpulkan sebutan x',`${slope(m-k)} = ${signed(d-c)}`,dot(X)],
      ['Project down or up to the x-axis','Unjurkan ke paksi-x',`x = ${signed(d-c)} ÷ ${m-k} = ${signed(x)}`,line(X,p(x,0)),dot(X)],
      ['Substitute into the first line','Gantikan dalam garis pertama',`y = ${m}(${signed(x)})${plus(c)} = ${signed(y)}`,line(X,p(0,y)),dot(X)],
      ['Write x before y','Tulis x sebelum y',coord(x,y),line(p(x,0),X,p(0,y)),dot(X)]],
    why:[`The second equation also gives ${signed(k)} × (${signed(x)})${plus(d)} = ${signed(y)}. A point on only one line cannot be the intersection.`,`Persamaan kedua juga memberikan ${signed(k)} × (${signed(x)})${plus(d)} = ${signed(y)}. Titik pada satu garis sahaja bukan titik persilangan.`],
  })
}

function parallel(m,b,x,y) {
  const c=y-m*x, A=p(x,y), given=plot(m,b),result=plot(m,c)
  return graph([blue(given),dot(A)],{
    prompt:[`Find the line **parallel to ${eq(m,b)}** through **${coord(x,y)}**.`,`Cari garis **selari dengan ${eq(m,b)}** melalui **${coord(x,y)}**.`],
    options:choices(eq(m,c),[eq(-m,c),eq(m,b),eq(m,y),eq(m,-c),eq(-m,y)]),
    hints:[['What stays the same for parallel lines?','Apakah yang sama bagi garis selari?'],['Use the point to find the new constant c.','Gunakan titik untuk mencari pemalar c yang baharu.']],
    guide:['Parallel lines have the same gradient. The given point fixes where the new line crosses the y-axis.','Garis selari mempunyai kecerunan yang sama. Titik yang diberi menentukan tempat garis baharu memotong paksi-y.'],
    rule:'y = mx + c',focus:['Mark the point on the new line','Tandakan titik pada garis baharu',dot(A)],
    method:['Read the gradient of the original line','Baca kecerunan garis asal',given],
    moves:[['Keep the same gradient','Kekalkan kecerunan yang sama',`m = ${signed(m)}`,line(A,p(x+1,y),p(x+1,y+m))],
      ['Substitute the point','Gantikan koordinat titik',`${signed(y)} = ${signed(m)}(${signed(x)}) + c`,dot(A)],
      ['Solve for the new intercept','Cari pintasan baharu',`c = ${signed(y)} − (${signed(m*x)}) = ${signed(c)}`,dot(p(0,c)),line(A,p(0,c))],
      ['Draw the parallel through the point','Lukis garis selari melalui titik itu',eq(m,c),result,dot(A)]],
    why:[`Keeping c = ${signed(b)} gives the original line. The new line needs c = ${signed(c)} to pass through ${coord(x,y)}.`,`Mengekalkan c = ${signed(b)} memberikan garis asal. Garis baharu memerlukan c = ${signed(c)} untuk melalui ${coord(x,y)}.`],
  })
}
const X=(m,c)=>intercept(m,c,true),Y=(m,c)=>intercept(m,c,false)
const objective=[gradient(-2,-3,3,6,true),X(-2,4),Y(2,-3),intersection(1,-1,1,3),parallel(2,1,2,1),
  gradient(-3,3,4,-2),X(1,3),gradient(-2,3,3,-3,true),intersection(2,-1,-1,2),Y(-1,4),
  parallel(-1,2,1,-2),gradient(-2,-1,4,2),intersection(1,-2,2,1),X(2,-4)]
const practice=[gradient(-3,4,4,-4),Y(3,2),parallel(1,-2,-1,2),X(-1,-3),intersection(1,-1,-2,1),
  gradient(-1,3,3,-6,true),Y(-2,-4),X(2,3),gradient(-3,-3,2,4,true),parallel(-2,3,-1,1),
  intersection(2,-1,1,-2),gradient(-2,4,2,-6),X(-2,-2),Y(1,-2),intersection(1,-1,3,-1)]
export const { questions: MT3C9_QUESTIONS, sets: MT3C9_SETS, practiceQids: MT3C9_PRACTICE_QIDS } =
  poolsFor(9,objective,practice)

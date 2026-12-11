import { poolsFor } from './shared.js'
import { lesson, choices, dot, label, shift, line, circle, square, arc } from './geometry.js'

const O=[160,106], P=[91,106], Q=[229,106]
const named=(p,n)=>[dot(p),label(shift(p,-13,-15),n)]
const cm=x=>x+' cm'
const count=[0,1,2,4]
const axis=y=>line([35,y],[285,y])
const upright=x=>line([x,14],[x,198])

function orbit(r,mode='shape') {
  const shape=mode==='shape', diameter=mode==='diameter',distance=mode==='distance'
  const A=[228,106], B=[92,106], path=circle(O,68), radius=line(O,A)
  const result=diameter?2*r:distance?2*r*22/7:r
  const ask=shape?['shape of its locus','bentuk lokusnya']:diameter?['greatest distance between two positions','jarak terbesar antara dua kedudukan']:distance?['distance travelled in one turn','jarak yang dilalui dalam satu pusingan']:['radius of its locus','jejari lokusnya']
  return lesson({
    sp:1,tag:shape||mode==='radius'?'refresh':'advance',
    prompt:[`A point moves in a plane, always **${r} cm from O**, through one full turn. Find the **${ask[0]}**.${distance?' Use π = 22/7.':''}`,
      `Satu titik bergerak pada satah, sentiasa **${r} cm dari O**, untuk satu pusingan lengkap. Tentukan **${ask[1]}**.${distance?' Guna π = 22/7.':''}`],
    options:shape?[['Circle','Bulatan'],['Semicircle','Semibulatan'],['Straight line','Garis lurus'],['Disc including its interior','Cakera termasuk bahagian dalam']]:
      choices(result,[r,2*r,r/2,4*r,3*r,r*r],cm),
    hints:[['Which point stays fixed?','Titik manakah yang tetap?'],['Imagine rotating the segment without changing its length.','Bayangkan segmen diputar tanpa mengubah panjangnya.']],
    guide:['The distance to O stays fixed. A rotating segment sweeps out every possible direction while its tip stays on the boundary.','Jarak ke O adalah tetap. Segmen berputar dalam semua arah dan hujungnya kekal pada sempadan.'],
    rule:distance?'C = 2πr':diameter?'d = 2r':['Constant radius → circle','Jejari tetap → bulatan'],
    base:[...named(O,'O'),radius,dot(A),label([194,88],cm(r))],
    focus:['Locate the fixed centre','Cari pusat tetap',dot(O),radius],
    method:['Swing the radius through half a turn','Putarkan jejari setengah pusingan',arc(O,68,0,-180),line(O,B)],
    moves:[['Complete the turn around O','Lengkapkan pusingan mengelilingi O',`r = ${r} cm`,path,radius],
      distance?['Measure the full path','Ukur keseluruhan lintasan',`2 × {22}/{7} × ${r} = ${result} cm`,path]:
      diameter?['Join opposite positions through O','Sambungkan kedudukan bertentangan melalui O',`2 × ${r} = ${result} cm`,path,line(A,B)]:
      shape?['Identify the boundary','Kenal pasti sempadan',['Circle centred at O','Bulatan berpusat di O'],path]:
      ['Read the centre-to-edge distance','Baca jarak dari pusat ke lilitan',`r = ${r} cm`,path,radius]],
    why:[`Every point on the circle is ${r} cm from O. ${distance?'The circumference measures the full turn.':diameter?'Only a diameter spans two full radii.':'Interior points are too close to O.'}`,
      `Setiap titik pada bulatan berjarak ${r} cm dari O. ${distance?'Lilitan mengukur satu pusingan lengkap.':diameter?'Diameter merentasi dua jejari penuh.':'Titik di bahagian dalam terlalu dekat dengan O.'}`],
  })
}

function bisect(d,mid=false) {
  const bisector=upright(160), A=[160,50], equal=line(P,A,Q)
  return lesson({
    sp:1,tag:mid?'advance':'refresh',
    prompt:[`PQ = ${d} cm. X is **equidistant from P and Q**. ${mid?'Where does its locus cross PQ, **measured from P**?':'Which construction gives the **whole locus** of X?'}`,
      `PQ = ${d} cm. X **berjarak sama dari P dan Q**. ${mid?'Berapakah **jarak dari P** ke titik persilangan lokus dengan PQ?':'Binaan manakah memberikan **seluruh lokus** X?'}`],
    options:mid?choices(d/2,[d,2*d,d/4],cm):[['Perpendicular bisector of PQ','Pembahagi dua sama serenjang PQ'],['Midpoint only','Titik tengah sahaja'],['Line PQ','Garis PQ'],['Circle centred at P','Bulatan berpusat di P']],
    hints:[['Find one point between P and Q that works.','Cari satu titik antara P dengan Q yang memenuhi syarat.'],['Draw equal arcs from P and Q above and below the segment.','Lukis lengkok yang sama dari P dan Q di atas dan di bawah segmen.']],
    guide:['Equal distances to two fixed points give the perpendicular bisector. Construct it using arcs of equal radius.','Jarak sama dari dua titik tetap menghasilkan pembahagi dua sama serenjang. Bina dengan lengkok berjejari sama.'],
    rule:'XP = XQ',
    base:[...named(P,'P'),...named(Q,'Q'),line(P,Q),label([160,126],cm(d))],
    focus:['Identify the two fixed points','Kenal pasti dua titik tetap',dot(P),dot(Q)],
    method:['Draw equal arcs from both ends','Lukis lengkok yang sama dari kedua-dua hujung',arc(P,Math.hypot(69,56),-58,116),arc(Q,Math.hypot(69,56),122,116)],
    moves:[['Join the two arc intersections','Sambungkan dua titik persilangan lengkok','PM = MQ',dot(A),dot([160,162]),bisector,label([176,91],'M'),square(P,O,A)],
      mid?['Halve PQ at M','Bahagikan PQ kepada dua di M',`PM = ${d} ÷ 2 = ${d/2} cm`,line(P,O),dot(O),label([176,91],'M')]:
      ['Check a point above the midpoint','Semak satu titik di atas titik tengah','XP = XQ',bisector,equal,label([177,42],'X')]],
    why:[`The line crosses PQ at 90°, ${d/2} cm from P. The midpoint is only one of infinitely many possible positions.`,`Garis itu memotong PQ pada 90°, sejauh ${d/2} cm dari P. Titik tengah hanya satu daripada tak terhingga kedudukan yang mungkin.`],
  })
}

function parallel(d,mode) {
  const both=mode==='both', gap=mode==='gap', top=axis(55), bottom=axis(157),perp=line([160,55],[160,157])
  return lesson({
    sp:1,tag:gap?'advance':'refresh',
    prompt:[`X moves **${d} cm from the infinite line AB** ${both||gap?'on either side':'above it only'}. Find **${gap?'the distance between the two locus lines':'the number of locus lines'}**.`,
      `X bergerak **${d} cm dari garis lurus AB yang memanjang tanpa had** ${both||gap?'pada kedua-dua belah':'di atasnya sahaja'}. Cari **${gap?'jarak antara dua garis lokus':'bilangan garis lokus'}**.`],
    options:gap?choices(2*d,[d,d/2,4*d],cm):choices(both?2:1,count),
    hints:[['Measure at right angles to AB.','Ukur secara serenjang dengan AB.'],['Check which sides are allowed.','Semak bahagian yang dibenarkan.']],
    guide:['A fixed perpendicular distance gives a parallel line on each permitted side.','Jarak serenjang yang tetap menghasilkan satu garis selari pada setiap bahagian yang dibenarkan.'],
    rule:['Constant distance → parallel lines','Jarak tetap → garis selari'],
    base:[axis(106),label([22,106],'A'),label([298,106],'B')],
    focus:['Trace the reference line','Jejak garis rujukan',axis(106)],
    method:['Measure perpendicular to AB','Ukur serenjang dengan AB',line(O,[160,55]),square(P,O,[160,55]),label([194,80],cm(d))],
    moves:[['Draw the upper parallel','Lukis garis selari di atas',`d = ${d} cm`,top,line(O,[160,55])],
      gap?['Add both offsets','Tambah kedua-dua jarak',`${d} + ${d} = ${2*d} cm`,top,bottom,perp]:
      both?['Reflect the line below AB','Pantulkan garis ke bawah AB','1 + 1 = 2',top,bottom,perp]:
      ['Keep only the permitted side','Kekalkan bahagian yang dibenarkan sahaja',['1 line','1 garis'],top]],
    why:[`AB itself has distance zero. ${both||gap?'Both sides are allowed, so the two lines are '+2*d+' cm apart.':'The lower parallel is outside the allowed region.'}`,
      `Jarak pada AB sendiri ialah sifar. ${both||gap?'Kedua-dua belah dibenarkan, maka jarak antara garis ialah '+2*d+' cm.':'Garis selari di bawah berada di luar rantau yang dibenarkan.'}`],
  })
}

function intersections(r,d,straight=false) {
  const distance=straight?d:d/2, n=distance>r?0:distance===r?1:2
  const s=Math.min(79/r,134/(r+distance),82/d)
  const A=straight?O:[160-distance*s,106],B=[160+distance*s,106]
  const first=circle(A,r*s),second=straight?upright(B[0]):circle(B,r*s)
  const height=s*Math.sqrt(Math.max(0,r*r-distance*distance))
  const hits=Array.from({length:n},(_,i)=>dot([B[0]-(straight?0:distance*s),106+(i?height:-height)]))
  const issue=straight?['line AB','garis AB']:['the other circle','bulatan kedua']
  const sign=n===0?'>':n===1?'=':'<'
  return lesson({
    sp:2,tag:n===1?'refresh':'advance',
    prompt:straight?[`O is ${d} cm from line AB. How many points **on AB** are **${r} cm from O**?`,`O berjarak ${d} cm dari garis AB. Berapakah bilangan titik **pada AB** yang berjarak **${r} cm dari O**?`]:
      [`PQ = ${d} cm. How many points are **${r} cm from P** and **${r} cm from Q**?`,`PQ = ${d} cm. Berapakah bilangan titik yang berjarak **${r} cm dari P** dan **${r} cm dari Q**?`],
    options:choices(n,count),
    hints:[['Draw the circle for the fixed distance.','Lukis bulatan bagi jarak tetap.'],straight?['Compare the radius with the shortest distance to AB.','Bandingkan jejari dengan jarak terpendek ke AB.']:['Compare PQ with the sum of the two radii.','Bandingkan PQ dengan hasil tambah dua jejari.']],
    guide:[`Every solution must lie on the first circle and on ${issue[0]}. Count only their common points.`,`Setiap penyelesaian mesti berada pada bulatan pertama dan ${issue[1]}. Kira titik sepunya sahaja.`],
    rule:straight?['Compare distance with radius','Bandingkan jarak dengan jejari']:['Compare PQ with 2r','Bandingkan PQ dengan 2r'],
    base:straight?[...named(A,'O'),second,label([B[0]+14,20],'A'),label([B[0]+14,192],'B'),{...line(A,B),dash:'4 3'},square(A,B,[B[0],20],7)]:
      [...named(A,'P'),...named(B,'Q'),{...line(A,B),dash:'4 3'}],
    focus:['Locate the reference distance','Kenal pasti jarak rujukan',line(A,B)],
    method:['Draw the first locus','Lukis lokus pertama',first],
    moves:[['Add the second condition','Tambahkan syarat kedua',straight?`d = ${d} cm`:`2r = 2 × ${r} = ${2*r} cm`,first,second],
      ['Compare the distances','Bandingkan jarak',`${d} ${sign} ${straight?r:2*r}`,first,second,line(A,B)],
      ['Count the common points','Kira titik sepunya',[`${n} intersection${n===1?'':'s'}`,`${n} titik persilangan`],first,second,...hits.map(m=>({...m,color:'#b33916'}))]],
    why:n===0?['The gap is too wide. No point satisfies both conditions.','Jarak terlalu besar. Tiada titik memenuhi kedua-dua syarat.']:
      n===1?['The two loci just touch. Count the contact point once.','Kedua-dua lokus bersentuhan. Kira titik sentuhan sekali sahaja.']:
      ['The loci cross twice, once above the joining segment and once below it.','Lokus bersilang dua kali, sekali di atas segmen penghubung dan sekali di bawahnya.'],
  })
}

function corner(a) {
  const V=[65,176], A=[271,176]
  const ray=(n,r)=>[V[0]+r*Math.cos(n*Math.PI/180),V[1]-r*Math.sin(n*Math.PI/180)]
  const B=ray(a,147), X=ray(a/2,120), projection=120*Math.cos(a*Math.PI/360)
  const lower=ray(0,projection),upper=ray(a,projection),bisector=line(V,ray(a/2,175))
  return lesson({
    sp:2,tag:'refresh',prompt:[`∠AVB = ${a}°. X is **inside the angle** and **equidistant from its sides**. Find ∠AVX.`,`∠AVB = ${a}°. X **di dalam sudut** dan **sama jarak dari kedua-dua sisinya**. Cari ∠AVX.`],
    options:choices(a/2,[a,180-a,90-a/2,180-a/2,a/2+10],n=>n+'°'),
    hints:[['Measure the shortest distance to each side.','Ukur jarak terpendek ke setiap sisi.'],['Which ray divides the angle into equal parts?','Sinar manakah yang membahagi sudut kepada dua sama besar?']],
    guide:['Equal perpendicular distances to two intersecting lines give angle bisectors. X is inside this angle, so choose its internal bisector.','Jarak serenjang sama ke dua garis bersilang menghasilkan pembahagi dua sama sudut. X berada di dalam sudut ini, jadi pilih pembahagi dua sama sudut pedalaman.'],
    rule:'∠AVX = ∠XVB',
    base:[line(A,V,B),label([285,176],'A'),label(shift(B,0,-14),'B'),label(shift(V,-13,12),'V'),arc(V,33,-a,a)],
    focus:['Trace both sides of the angle','Jejak kedua-dua sisi sudut',line(A,V,B)],
    method:['Construct the internal bisector','Bina pembahagi dua sama sudut pedalaman',bisector,dot(X),label(shift(X,14,-3),'X')],
    moves:[['Check the equal perpendicular distances','Semak jarak serenjang yang sama','2 × ∠AVX = '+a+'°',line(lower,X,upper),square(V,lower,X),square(V,upper,X)],
      ['Divide the angle equally','Bahagikan sudut sama rata',`∠AVX = ${a}° ÷ 2 = ${a/2}°`,bisector,arc(V,46,-a/2,a/2),label(shift(X,14,-3),'X')]],
    why:['The distance is measured to the sides, not to the endpoints A and B. The ray through X halves the angle at V.','Jarak diukur ke sisi, bukan ke titik A dan B. Sinar melalui X membahagikan sudut di V kepada dua sama besar.'],
  })
}

const diameter=r=>orbit(r,'diameter'),travel=r=>orbit(r,'distance'),radius=r=>orbit(r,'radius')
const gap=d=>parallel(d,'gap'),mid=d=>bisect(d,true)
const cross=(r,d)=>intersections(r,d,true)
const objective=[orbit(4),mid(12),parallel(3,'both'),travel(7),diameter(8),bisect(9),gap(4),
  intersections(5,8),cross(4,4),corner(72),intersections(3,8),cross(6,3),corner(90),intersections(4,8)]
const paths=[radius(5),parallel(5,'above'),mid(14),diameter(6),gap(7),travel(14),bisect(16),orbit(9),
  parallel(2,'both'),mid(18),diameter(11),gap(3),travel(21),parallel(6,'above'),radius(8)]
const combined=[cross(3,5),intersections(6,9),corner(60),cross(6,6),intersections(7,14),corner(84),cross(5,2),
  intersections(4,10),corner(48),cross(4,6),intersections(5,6),corner(96),cross(8,5),intersections(6,14),corner(80)]
export const { questions: MT3C8_QUESTIONS, sets: MT3C8_SETS, practiceQids: MT3C8_PRACTICE_QIDS } =
  poolsFor(8,objective,paths,combined)

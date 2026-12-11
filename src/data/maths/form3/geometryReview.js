import { build, theme } from './review.js'

const three = n => [n,n+1,n-1]
const degrees = n => n+'°'
const turn = n => [n,n+5,n-5].map(degrees)
const angleTheme=(label,ask,why,fn)=>theme(label,ask,why,i=>{
  const [x,y,op]=fn(i)
  return [degrees(x),turn(y),op]
})
const circles=[
  angleTheme(['At the centre','Di pusat'],['Same arc. Angle on the circle?','Lengkok sama. Sudut pada lilitan?'],['Halve the central angle.','Bahagi sudut pusat dengan dua.'],i=>[64+6*i,32+3*i]),
  angleTheme(['On the circle','Pada lilitan'],['Central angle on the same arc?','Sudut pusat bagi lengkok sama?'],['Double the angle at the circumference.','Darab sudut pada lilitan dengan dua.'],i=>[22+4*i,44+8*i]),
  angleTheme(['Cyclic quadrilaterals','Sisi empat kitaran'],['Opposite angle?','Sudut bertentangan?'],['Subtract the given angle from 180°.','Tolak sudut diberi daripada 180°.'],i=>[57+4*i,123-4*i]),
  theme(['Tangents','Tangen'],['Other tangent length from P?','Panjang tangen lain dari P?'],['Tangent segments from P are equal.','Panjang tangen dari P adalah sama.'],i=>[`PA = ${i+4} cm`,three(i+4).map(n=>n+' cm')]),
]
const circleIdeas=[
  ['Angle in a semicircle?','Sudut dalam semibulatan?','90°'],
  ['Radius meets tangent at what angle?','Sudut antara jejari dengan tangen?','90°'],
  ['Number of contact points for a tangent?','Bilangan titik sentuhan bagi tangen?','1'],
  ['Line cutting a circle twice?','Garis yang memotong bulatan dua kali?','Secant','Sekan'],
  ['A chord through the centre?','Perentas melalui pusat?','Diameter'],
  ['Angles in the same segment?','Sudut dalam tembereng yang sama?','Equal','Sama besar'],
  ['Opposite angles of a cyclic quadrilateral sum to…','Hasil tambah sudut bertentangan sisi empat kitaran…','180°'],
  ['Exterior angle of a cyclic quadrilateral equals…','Sudut peluaran sisi empat kitaran sama dengan…','Opposite interior angle','Sudut pedalaman bertentangan'],
  ['Tangent–chord angle equals…','Sudut antara tangen dan perentas sama dengan…','Angle in the alternate segment','Sudut dalam tembereng selang-seli'],
  ['Where are all four vertices of a cyclic quadrilateral?','Di manakah empat bucu sisi empat kitaran?','On one circle','Pada satu bulatan'],
  ['Two tangents meet at 72°. Angle between the radii?','Dua tangen bertemu pada 72°. Sudut antara jejari?','180° − 72° = 108°'],
  ['OP = 10, radius OT = 6. Tangent PT?','OP = 10, jejari OT = 6. Tangen PT?','√(100 − 36) = 8'],
]
const viewTheme=(name,ms,a,b,rule,malay)=>theme([name,ms],[`Area of the ${name.toLowerCase()} (cm²)?`,`Luas ${ms.toLowerCase()} (cm²)?`],[rule,malay],i=>{
  const dims=[4+i%5,2+Math.floor(i/5),3+i%3]
  const [w,d,h]=dims, values=dims.join(' × ')
  const correct=dims[a]*dims[b]
  return [[`Width × depth × height (cm)\n${values}`,`Lebar × kedalaman × tinggi (cm)\n${values}`],
    [...new Set([correct,w*d,w*h,d*h,correct+2,correct-2])].slice(0,3),`${dims[a]} × ${dims[b]} = ${correct}`]
})
const plans=[
  viewTheme('Plan','Pelan',0,1,'Width × depth','Lebar × kedalaman'),
  viewTheme('Front elevation','Dongakan depan',0,2,'Width × height','Lebar × tinggi'),
  viewTheme('Side elevation','Dongakan sisi',1,2,'Depth × height','Kedalaman × tinggi'),
  theme(['Stack heights','Tinggi turus'],['Visible height in one column?','Tinggi yang kelihatan dalam satu lajur?'],['Take the largest height.','Pilih tinggi maksimum.'],i=>{
    const row=[1+i%3,2+Math.floor(i/3),1+i%4]
    return [[`Front to back: ${row.join(', ')}`,`Depan ke belakang: ${row.join(', ')}`],three(Math.max(...row))]
  }),
]
const planIdeas=[
  ['View from above?','Pandangan dari atas?','Plan','Pelan'],
  ['View from the right?','Pandangan dari kanan?','Right elevation','Dongakan kanan'],
  ['Which dimension disappears in a plan?','Dimensi yang hilang dalam pelan?','Height','Tinggi'],
  ['Which dimension disappears in front elevation?','Dimensi yang hilang dalam dongakan depan?','Depth','Kedalaman'],
  ['Which dimension disappears in side elevation?','Dimensi yang hilang dalam dongakan sisi?','Width','Lebar'],
  ['Angle between projector and projection plane?','Sudut antara garis unjuran dengan satah unjuran?','90°'],
  ['Line type for hidden edges?','Jenis garisan bagi tepi tersembunyi?','Dashed line','Garis putus-putus'],
  ['Plan of an upright cylinder?','Pelan silinder tegak?','Circle','Bulatan'],
  ['Front elevation of an upright cone?','Dongakan depan kon tegak?','Triangle','Segi tiga'],
  ['Orthogonal projection of a sphere?','Unjuran ortogon sfera?','Circle','Bulatan'],
  ['How many plan squares for a vertical stack of 6 cubes?','Berapa petak pelan bagi 6 kubus bertindih menegak?','1'],
  ['Square face of side 3 cm. Area?','Muka segi empat sama bersisi 3 cm. Luas?','9 cm²'],
]

const locusThemes=[
  theme(['Fixed point','Titik tetap'],['Diameter of the locus of P?','Diameter lokus P?'],['Double the radius.','Darab jejari dengan dua.'],i=>[[`O fixed, OP = ${i+2} cm`,`O tetap, OP = ${i+2} cm`],three(2*(i+2)).map(n=>n+' cm')]),
  theme(['Equal distances','Jarak sama'],['Midpoint M. Find PM.','M titik tengah. Cari PM.'],['Halve PQ.','Bahagi PQ dengan dua.'],i=>[`PQ = ${2*(i+3)} cm`,three(i+3).map(n=>n+' cm')]),
  angleTheme(['Angle bisector','Pembahagi dua sama sudut'],['Angle after bisection?','Sudut selepas dibahagi dua sama?'],['Divide the angle by two.','Bahagi sudut dengan dua.'],i=>[36+8*i,18+4*i]),
  theme(['Circle intersections','Persilangan bulatan'],['How many common points?','Berapa titik sepunya?'],['Compare the separation with twice the radius.','Bandingkan jarak antara pusat dengan dua kali jejari.'],i=>{
    const r=3+Math.floor(i/3),d=2*r+i%3-1,n=2-i%3
    return [[`Both radii ${r} cm, centres ${d} cm apart`,`Kedua-dua jejari ${r} cm, jarak pusat ${d} cm`],[n,(n+1)%3,(n+2)%3],`${d} ${n===2?'<':n===1?'=':'>'} ${2*r}`]
  }),
]
const locusIdeas=[
  ['What is a locus?','Apakah lokus?','All points satisfying a condition','Semua titik yang memenuhi syarat'],
  ['Fixed distance from one point?','Jarak tetap dari satu titik?','Circle','Bulatan'],
  ['Equidistant from two fixed points?','Sama jarak dari dua titik tetap?','Perpendicular bisector','Pembahagi dua sama serenjang'],
  ['Equidistant from two parallel lines?','Sama jarak dari dua garis selari?','Parallel line midway between them','Garis selari di tengah-tengahnya'],
  ['Equidistant from the sides inside an angle?','Sama jarak dari dua sisi di dalam sudut?','Internal angle bisector','Pembahagi dua sama sudut pedalaman'],
  ['Fixed distance from a line on both sides?','Jarak tetap dari garis di kedua-dua belah?','Two parallel lines','Dua garis selari'],
  ['Shortest route to a straight line?','Laluan terpendek ke garis lurus?','Perpendicular segment','Segmen serenjang'],
  ['What satisfies two loci at once?','Apakah yang memenuhi dua lokus serentak?','Their common points','Titik sepunya'],
  ['A line tangent to a circle has how many common points?','Bilangan titik sepunya bagi tangen dan bulatan?','1'],
  ['Can two concentric circles of different radii meet?','Bolehkah dua bulatan sepusat berlainan jejari bertemu?','No','Tidak'],
  ['OP < 4 cm. Where is P relative to a circle of radius 4 cm at O?','OP < 4 cm. Di manakah P bagi bulatan berpusat O berjejari 4 cm?','Inside','Di dalam'],
  ['Path length for one full revolution?','Panjang lintasan satu pusingan penuh?','2πr'],
]

const eq=(m,c)=>`y = ${m}x ${c<0?'−':'+'} ${Math.abs(c)}`
const lineThemes=[
  theme(['Gradient','Kecerunan'],['Find m','Cari m'],['Divide vertical change by horizontal change.','Bahagi perubahan mencancang dengan perubahan mengufuk.'],i=>{
    const m=i-7,d=2+i%3
    return [`Δy = ${m*d}, Δx = ${d}`,three(m),`${m*d} ÷ ${d} = ${m}`]
  }),
  theme(['Vertical intercept','Pintasan-y'],['Find the y-intercept','Cari pintasan-y'],['Set x = 0.','Tetapkan x = 0.'],i=>[eq(2+i%4,i-7),three(i-7)]),
  theme(['Horizontal intercept','Pintasan-x'],['Find the x-intercept','Cari pintasan-x'],['Set y = 0.','Tetapkan y = 0.'],i=>{
    const m=2+i%3,x=i-7
    return [eq(m,-m*x),three(x),`${m*x} ÷ ${m} = ${x}`]
  }),
  theme(['Parallel lines','Garis selari'],['Gradient of a parallel line?','Kecerunan garis selari?'],['Parallel lines share the same gradient.','Garis selari mempunyai kecerunan yang sama.'],i=>[eq(i<7?i-8:i-5,i+2),three(i<7?i-8:i-5)]),
]
const lineIdeas=[
  ['Gradient–intercept form?','Bentuk kecerunan-pintasan?','y = mx + c'],
  ['Gradient from two points?','Kecerunan daripada dua titik?','(y₂ − y₁) ÷ (x₂ − x₁)'],
  ['Gradient of a horizontal line?','Kecerunan garis mengufuk?','0'],
  ['Gradient of a vertical line?','Kecerunan garis mencancang?','Undefined','Tidak tertakrif'],
  ['Line through the origin. Find c.','Garis melalui asalan. Cari c.','0'],
  ['Vertical line through (3, 2)?','Garis mencancang melalui (3, 2)?','x = 3'],
  ['Horizontal line through (3, 2)?','Garis mengufuk melalui (3, 2)?','y = 2'],
  ['At the x-intercept…','Pada pintasan-x…','y = 0'],
  ['At the y-intercept…','Pada pintasan-y…','x = 0'],
  ['Line falling from left to right?','Garis menurun dari kiri ke kanan?','m < 0'],
  ['How many intersections for distinct parallel lines?','Berapa titik persilangan bagi dua garis selari berlainan?','0'],
  ['How do you check an intersection?','Bagaimanakah titik persilangan disemak?','Substitute in both equations','Gantikan dalam kedua-dua persamaan'],
]

export const {cards:MT3C6_FLASHCARDS,decks:MT3C6_DECKS,speed:circleSpeed}=build(6,circles,['Circles speed quiz','Kuiz pantas bulatan'],['Angles, chords and tangents','Sudut, perentas dan tangen'],circleIdeas)
export const {cards:MT3C7_FLASHCARDS,decks:MT3C7_DECKS,speed:planSpeed}=build(7,plans,['Projections speed quiz','Kuiz pantas unjuran'],['Views, dimensions and stacks','Pandangan, dimensi dan turus'],planIdeas)
export const {cards:MT3C8_FLASHCARDS,decks:MT3C8_DECKS,speed:locusSpeed}=build(8,locusThemes,['Loci speed quiz','Kuiz pantas lokus'],['Distance, bisectors and intersections','Jarak, pembahagi dua sama dan persilangan'],locusIdeas)
export const {cards:MT3C9_FLASHCARDS,decks:MT3C9_DECKS,speed:lineSpeed}=build(9,lineThemes,['Straight lines speed quiz','Kuiz pantas garis lurus'],['Gradients, intercepts and parallels','Kecerunan, pintasan dan garis selari'],lineIdeas)

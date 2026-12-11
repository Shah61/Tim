import { poolsFor } from './shared.js'
import { lesson, line, circle, arc, polar, shift, angle, square, dot, label, choices, rad } from './geometry.js'

const deg = n => n+'°'
const cm = n => n+' cm'
const O=[160,108], R=81
const rim = a => polar(O,R,a)
const named = (name,a) => [dot(rim(a)),label(polar(O,R+16,a),name)]
const ring = circle(O,R)
const angles = (n,a) => choices(n,[a,180-a,90-a,2*a,a/2,90,180-n,n+10,n-10].filter(x=>x>0&&x<180),deg)

function central(a, reverse=false) {
  const A=rim(90+a), B=rim(90-a), C=rim(270), chord=arc(O,R,90-a,2*a)
  const inner=line(A,O,B), outer=line(A,C,B), ans=reverse?2*a:a
  return lesson({
    sp:1,tag:reverse?'advance':'refresh',
    prompt:reverse ? [`O is the centre. **∠ACB = ${a}°**. Find **∠AOB**.`,`O ialah pusat. **∠ACB = ${a}°**. Cari **∠AOB**.`]
      : [`O is the centre. **∠AOB = ${2*a}°**. Find **∠ACB**.`,`O ialah pusat. **∠AOB = ${2*a}°**. Cari **∠ACB**.`],
    options:angles(ans,reverse?a:2*a),
    hints:[['Follow each pair of rays to the circle.','Ikut setiap pasangan sinar hingga ke bulatan.'],['For the same arc, the central angle is twice the angle at the circumference.','Bagi lengkok yang sama, sudut pusat ialah dua kali sudut pada lilitan.']],
    guide:['Both angles span arc AB. Check which vertex is at the centre before choosing whether to double or halve.','Kedua-dua sudut mencangkum lengkok AB. Kenal pasti bucu di pusat sebelum memilih untuk mendarab atau membahagi dengan dua.'],
    rule:'∠AOB = 2 × ∠ACB',
    base:[ring,inner,outer,...named('A',90+a),...named('B',90-a),...named('C',270),dot(O),label(shift(O,15,-10),'O'),
      ...angle(A,C,B,reverse?deg(a):'x',18,37,deg(a)),...angle(A,O,B,reverse?'x':deg(2*a),16,34,deg(2*a))],
    focus:['Locate the given vertex','Kenal pasti bucu yang diberi',reverse?outer:inner],
    method:['Trace the shared arc AB','Jejak lengkok AB yang sama',chord,dot(A),dot(B)],
    moves:[
      ['Substitute the known angle','Gantikan sudut yang diketahui',reverse?`x = 2 × ${a}°`:`${2*a}° = 2x`,inner,outer],
      [reverse?'Double the angle at C':'Halve the angle at O',reverse?'Darab sudut di C dengan dua':'Bahagi sudut di O dengan dua',reverse?`x = ${ans}°`:`x = ${2*a}° ÷ 2 = ${ans}°`,chord,reverse?inner:outer],
    ],
    why:[`The centre angle is ${2*a}° and the angle on the circle is ${a}°. Equal angles would require both vertices on the same segment.`,`Sudut pusat ialah ${2*a}° dan sudut pada lilitan ialah ${a}°. Sudut sama jika kedua-dua bucu berada pada tembereng yang sama.`],
  })
}

function segment(a) {
  const A=rim(90+a),B=rim(90-a),C=rim(228),D=rim(312)
  const left=line(A,C,B), right=line(A,D,B)
  return lesson({
    sp:1,tag:'refresh',
    prompt:[`**C and D lie on the same segment**. If ∠ACB = ${a}°, find **∠ADB**.`,`**C dan D pada tembereng yang sama**. Jika ∠ACB = ${a}°, cari **∠ADB**.`],
    options:angles(a,a),hints:[['Find the ends of the two angles.','Cari titik hujung kedua-dua sudut.'],['Both vertices lie on the same side of chord AB.','Kedua-dua bucu berada pada sisi yang sama bagi perentas AB.']],
    guide:['Join A to B. The rays from C and D end at the same two points on the circle.','Sambungkan A kepada B. Sinar dari C dan D berakhir pada dua titik yang sama pada bulatan.'],
    rule:'∠ACB = ∠ADB',
    base:[ring,left,right,...named('A',90+a),...named('B',90-a),...named('C',228),...named('D',312),...angle(A,C,B,deg(a),15,31),...angle(A,D,B,'x',15,31,deg(a))],
    focus:['Follow the rays from C','Ikut sinar dari C',left],
    method:['Draw the common chord AB','Lukis perentas sepunya AB',line(A,B)],
    moves:[['Match the endpoints of both angles','Padankan titik hujung kedua-dua sudut','∠ADB = ∠ACB',left,right],
      ['Transfer the angle to D','Pindahkan nilai sudut ke D',`x = ${a}°`,line(A,B),right]],
    why:['Both vertices are on the circumference in the same segment. Doubling applies only when moving to the centre.','Kedua-dua bucu pada lilitan dalam tembereng yang sama. Darab dengan dua hanya apabila mencari sudut pusat.'],
  })
}

function cyclic(a,mode='opposite') {
  const exterior=mode==='outside', algebra=mode==='twice'
  // Symmetric endpoints of arc BD give angle BAD = a.
  const A=rim(180), C=rim(0)
  const U=rim(-a), V=rim(a)
  const E=shift(C, (C[0]-U[0])*.55,(C[1]-U[1])*.55)
  const given=deg(a), ans=exterior?a:(180-a)/(algebra?2:1)
  const target=exterior?'∠DCE':'∠BCD'
  const left=line(U,A,V),right=line(U,C,V),out=line(V,C,E)
  return lesson({
    sp:2,tag:mode==='opposite'?'refresh':'advance',
    prompt:exterior ? [`ABCD is **cyclic**. BC extends to E and ∠BAD = ${a}°. Find the **exterior angle x**.`,`ABCD ialah **sisi empat kitaran**. BC dipanjangkan ke E dan ∠BAD = ${a}°. Cari **sudut peluaran x**.`]
      :[`ABCD is **cyclic**. ∠BAD = ${a}° and ∠BCD = ${algebra?'2x':'x'}. Find **x**.`,`ABCD ialah **sisi empat kitaran**. ∠BAD = ${a}° dan ∠BCD = ${algebra?'2x':'x'}. Cari **x**.`],
    options:angles(ans,a),
    hints:[['Which vertex is opposite A?','Bucu manakah yang bertentangan dengan A?'],['Opposite interior angles add to 180°.','Hasil tambah sudut pedalaman bertentangan ialah 180°.']],
    guide:exterior?['First find the interior angle at C. Its neighbour on the straight line BCE is x.','Cari sudut pedalaman di C dahulu. Sudut bersebelahan pada garis lurus BCE ialah x.']:
      ['All four vertices lie on the circle. A and C form an opposite pair, so their angles are supplementary.','Keempat-empat bucu terletak pada bulatan. A dan C bertentangan, maka hasil tambah sudutnya ialah 180°.'],
    rule:'∠BAD + ∠BCD = 180°',
    base:[ring,left,right,...named('A',180),...named('B',-a),...named('D',a),label(shift(C,16,-8),'C'),dot(C),
      ...angle(U,A,V,given,15,35),...(exterior?[line(C,E),label(shift(E,8,13),'E'),...angle(V,C,E,'x',16,32,deg(a))]:angle(U,C,V,algebra?'2x':'x',17,36,deg(180-a)))],
    focus:['Locate opposite vertices A and C','Cari bucu bertentangan A dan C',dot(A),dot(C)],
    method:['Trace the opposite interior angles','Jejak sudut pedalaman bertentangan',left,right],
    moves:[['Subtract the angle at A','Tolak sudut di A',`∠BCD = 180° − ${a}°`,left],
      ['Find the interior angle at C','Cari sudut pedalaman di C',`∠BCD = ${180-a}°`,right],
      ...(exterior?[['Use the straight line through C','Gunakan garis lurus melalui C',`x = 180° − ${180-a}° = ${a}°`,line(U,E),out]]:
        algebra?[['Divide both sides by 2','Bahagi kedua-dua belah dengan 2',`x = ${180-a}° ÷ 2 = ${ans}°`,right]]:[])],
    why:[`${target} is ${exterior?a:180-a}°. ${exterior?'The exterior angle equals the opposite interior angle.':algebra?'That is twice x, so halve it.':'Adjacent angles do not generally add to 180°.'}`,
      `${target} ialah ${exterior?a:180-a}°. ${exterior?'Sudut peluaran sama dengan sudut pedalaman bertentangan.':algebra?'Nilai ini dua kali x, maka bahagi dengan dua.':'Sudut bersebelahan tidak semestinya berjumlah 180°.'}`],
  })
}

function tangent(r,t,h,findRadius=false) {
  const o=[108,108], P=[274,108], radius=166*r/h
  const T=polar(o,radius,-Math.acos(r/h)*180/Math.PI)
  const known=findRadius?t:r, result=findRadius?r:t
  const radiusLine=line(o,T), tangentLine=line(P,T), hyp=line(o,P), mark=square(o,T,P)
  const target=findRadius?'OT':'PT', side=findRadius?'PT':'OT'
  return lesson({
    sp:3, prompt:[`**PT is tangent at T**. O is the centre, OP = ${h} cm and ${side} = ${known} cm. Find **${target}**.`,`**PT ialah tangen di T**. O ialah pusat, OP = ${h} cm dan ${side} = ${known} cm. Cari **${target}**.`],
    options:choices(result,[h-known,h+known,h,known],cm),
    hints:[['Join the centre to the point of contact.','Sambungkan pusat kepada titik sentuhan.'],['OP lies opposite the right angle. Subtract the known leg squared from OP².','OP bertentangan dengan sudut tegak. Tolak kuasa dua sisi yang diberi daripada OP².']],
    guide:['The radius at the point of contact is perpendicular to the tangent. That gives a right triangle with OP as its hypotenuse.','Jejari di titik sentuhan berserenjang dengan tangen. Maka OP ialah hipotenus segi tiga bersudut tegak.'],
    rule:'OP² = OT² + PT²',
    base:[circle(o,radius),radiusLine,tangentLine,hyp,dot(o),label(shift(o,-13,13),'O'),label(shift(P,14,0),'P'),label(shift(T,0,-14),'T')],
    focus:['Trace PT to its point of contact','Jejak PT hingga titik sentuhan',tangentLine,dot(T)],
    method:['Mark the right angle at T','Tandakan sudut tegak di T',radiusLine,tangentLine,mark],
    moves:[['Identify the hypotenuse','Kenal pasti hipotenus',`OP = ${h} cm`,hyp,mark],
      ['Isolate the unknown square','Asingkan kuasa dua yang tidak diketahui',`${target}² = ${h}² − ${known}²`,hyp,findRadius?tangentLine:radiusLine],
      ['Subtract the squares','Tolak kuasa dua',`${h*h} − ${known*known} = ${result*result}`,line(o,T,P,o),mark],
      ['Take the positive square root','Cari punca kuasa dua positif',`${target} = √(${result*result}) = ${result} cm`,findRadius?radiusLine:tangentLine]],
    why:[`${result}² + ${known}² = ${h}². Subtracting lengths directly would ignore the right angle at T.`,`${result}² + ${known}² = ${h}². Menolak panjang secara terus mengabaikan sudut tegak di T.`],
  })
}

function pair(a,b,mode) {
  const o=[106,108],P=[274,108],length=mode!=='angle', algebra=mode==='solve'
  const r=length?72:168*Math.sin(rad(a/2)),theta=Math.acos(r/168)*180/Math.PI
  const A=polar(o,r,-theta), B=polar(o,r,theta), upper=line(P,A),lower=line(P,B),radii=line(A,o,B)
  const total=a+b
  return lesson({
    sp:length?3:4,tag:mode==='equal'?'refresh':'advance',
    prompt:length ? [`**PA and PB are tangents**. PA = ${total} cm. ${algebra?`PB = (x + ${b}) cm. Find **x**.`:'Find **PB**.'}`,`**PA dan PB ialah tangen**. PA = ${total} cm. ${algebra?`PB = (x + ${b}) cm. Cari **x**.`:'Cari **PB**.'}`]
      : [`PA and PB are **tangents**. O is the centre. If ∠APB = ${a}°, find **∠AOB**.`,`PA dan PB ialah **tangen**. O ialah pusat. Jika ∠APB = ${a}°, cari **∠AOB**.`],
    options:length?choices(a,[a+2*b,a+b,2*a,a/2,a+1,a+3],algebra?String:cm):angles(180-a,a),
    hints:[['Locate the two points of contact.','Cari dua titik sentuhan.'],length?['Compare the lengths from the same external point.','Bandingkan panjang dari titik luar yang sama.']:['Each radius makes 90° with its tangent.','Setiap jejari membentuk sudut 90° dengan tangennya.']],
    guide:length?['Both segments start at P and touch the same circle. Their lengths must match.','Kedua-dua tembereng garis bermula di P dan menyentuh bulatan yang sama. Panjangnya mesti sama.']:
      ['Join O to A and B to make a quadrilateral with two right angles.','Sambungkan O kepada A dan B untuk membentuk sisi empat dengan dua sudut tegak.'],
    rule:length?'PA = PB':'∠AOB + ∠APB + 2(90°) = 360°',
    base:[circle(o,r),upper,lower,dot(P),label(shift(P,14,0),'P'),label(shift(A,1,-14),'A'),label(shift(B,1,14),'B'),
      ...(length?[]:[dot(o),label(shift(o,-14,0),'O'),...angle(A,P,B,deg(a),19,45)])],
    focus:['Start at the external point P','Mula di titik luar P',dot(P),upper,lower],
    method:length?['Pair the two tangent lengths','Padankan panjang kedua-dua tangen',upper,lower]:['Draw both radii','Lukis kedua-dua jejari',radii],
    moves:length?[['Read the length of PA','Baca panjang PA',`PA = ${total} cm`,upper],
      ['Set PB equal to PA','Samakan PB dengan PA',algebra?`x + ${b} = ${total}`:`PB = ${total} cm`,upper,lower],
      ...(algebra?[['Subtract the constant','Tolak pemalar',`x = ${total} − ${b} = ${a}`,lower]]:[])]:
      [['Remove the two right angles','Tolak dua sudut tegak','360° − 90° − 90° = 180°',radii,square(o,A,P),square(o,B,P)],
        ['Subtract the angle at P','Tolak sudut di P',`∠AOB = 180° − ${a}°`,radii,upper,lower],
        ['Mark the central angle','Tandakan sudut pusat',`∠AOB = ${180-a}°`,radii,...angle(A,o,B,'x',17,37,deg(180-a))]],
    why:length?[`Each tangent is ${total} cm. ${algebra?`Substituting ${a} gives ${a} + ${b} = ${total}.`:'Adding both gives the combined length.'}`,
      `Setiap tangen ialah ${total} cm. ${algebra?`Gantikan ${a} untuk mendapat ${a} + ${b} = ${total}.`:'Menambah kedua-duanya memberikan jumlah panjang.'}`]:
      ['The angles at O and P share the remaining 180°. They are supplementary, not necessarily equal.','Baki 180° dikongsi oleh sudut di O dan P. Kedua-duanya tidak semestinya sama.'],
  })
}

function alternate(a,extra=false) {
  const A=rim(90), B=rim(90-2*a), C=rim(208), T=[293,189]
  const tangent=line([27,189],T),chord=line(A,B),opposite=line(A,C,B)
  // Arc AC measures 118°, so ABC = 59°.
  const ans=extra?121-a:a
  return lesson({
    sp:4,tag:extra?'advance':'refresh',
    prompt:[`**AT is tangent** at A and ∠TAB = ${a}°. ${extra?'Given ∠ABC = 59°, find **∠BAC**.':'Find **∠ACB**.'}`,`**AT ialah tangen** di A dan ∠TAB = ${a}°. ${extra?'Diberi ∠ABC = 59°, cari **∠BAC**.':'Cari **∠ACB**.'}`],
    options:angles(ans,a), hints:[['Identify the chord touching the tangent.','Kenal pasti perentas yang bertemu tangen.'],['Look across chord AB for the angle at C.','Lihat sudut di C pada sebelah lain perentas AB.']],
    guide:['The tangent and chord AB form an angle equal to the angle subtended by AB in the alternate segment.','Sudut antara tangen dengan perentas AB sama dengan sudut yang dicangkum oleh AB dalam tembereng selang-seli.'],
    rule:'∠TAB = ∠ACB',
    base:[ring,tangent,chord,opposite,...named('A',90),...named('B',90-2*a),...named('C',208),label(shift(T,0,14),'T'),...angle(T,A,B,deg(a),21,48),...(extra?angle(A,B,C,'59°',14,30):[])],
    focus:['Trace the tangent and chord AB','Jejak tangen dan perentas AB',line(T,A,B)],
    method:['Find the angle across AB','Cari sudut di seberang AB',chord,opposite],
    moves:[['Read the tangent–chord angle','Baca sudut antara tangen dengan perentas',`∠TAB = ${a}°`,line(T,A,B)],
      ['Transfer it to C','Pindahkan nilainya ke C',`∠ACB = ${a}°`,opposite,...angle(A,C,B,deg(a),16,35)],
      ...(extra?[['Use the triangle angle sum','Gunakan hasil tambah sudut segi tiga',`∠BAC = 180° − ${a}° − 59°`,line(A,C,B,A)],
        ['Find the remaining angle','Cari sudut yang tinggal',`∠BAC = ${ans}°`,line(C,A,B),...angle(C,A,B,'x',17,36,deg(ans))]]:[])],
    why:[`AB subtends ${a}° at C. ${extra?`The three angles check because ${ans}° + 59° + ${a}° = 180°.`:'The radius would be perpendicular to the tangent, but AB is a chord.'}`,
      `AB mencangkum ${a}° di C. ${extra?`Semakan memberikan ${ans}° + 59° + ${a}° = 180°.`:'Jejari berserenjang dengan tangen tetapi AB ialah perentas.'}`],
  })
}

function semicircle(a) {
  const A=rim(180), B=rim(0), C=rim(-2*a), diameter=line(A,B), sides=line(A,C,B)
  return lesson({
    sp:1, prompt:[`**AB is a diameter** and ∠CAB = ${a}°. Find **∠ABC**.`,`**AB ialah diameter** dan ∠CAB = ${a}°. Cari **∠ABC**.`],
    options:angles(90-a,a),
    hints:[['Which angle faces the diameter?','Sudut manakah yang menghadap diameter?'],['An angle in a semicircle is a right angle.','Sudut dalam semibulatan ialah sudut tegak.']],
    guide:['The ends of the diameter meet at C through two chords. The right angle leaves 90° for the two acute angles.','Dua perentas dari hujung diameter bertemu di C. Selepas menolak sudut tegak, baki bagi dua sudut tirus ialah 90°.'],
    rule:'∠ACB = 90°',
    base:[ring,diameter,sides,...named('A',180),...named('B',0),...named('C',-2*a),dot(O),label(shift(O,0,15),'O'),...angle(C,A,B,deg(a),17,39)],
    focus:['Trace the diameter through O','Jejak diameter melalui O',diameter],
    method:['Join its ends to C','Sambung kedua-dua hujung ke C',sides,square(A,C,B)],
    moves:[['Remove the right angle','Tolak sudut tegak','180° − 90° = 90°',square(A,C,B),sides],
      ['Subtract the angle at A','Tolak sudut di A',`∠ABC = 90° − ${a}° = ${90-a}°`,line(A,B,C),...angle(A,B,C,'x',17,39,deg(90-a))]],
    why:['Only C faces the diameter. The other two angles must add to 90°.','Hanya C menghadap diameter. Jumlah dua sudut yang lain mestilah 90°.'],
  })
}
const outside = a => cyclic(a,'outside')
const twice = a => cyclic(a,'twice')
const double = a => central(a,true)
const solve = (a,b) => pair(a,b,'solve')
const equal = a => pair(a,0,'equal')
const both = a => pair(a,0,'angle')
const triangle = a => alternate(a,true)

const objective = [
  central(55),segment(42),semicircle(37),double(38),
  cyclic(76),outside(68),twice(104),
  tangent(5,12,13),equal(12),solve(8,4),tangent(6,8,10,true),
  alternate(56),both(48),triangle(44),
]
const rimSet = [central(36),double(43),segment(48),semicircle(32),central(58),double(64),segment(52),
  semicircle(56),central(42),double(52),segment(36),semicircle(41),central(67),double(46),semicircle(52)]
const cyclicSet = [cyclic(68),outside(71),twice(82),cyclic(105),outside(63),twice(110),cyclic(83),
  outside(78),twice(94),cyclic(112),outside(74),twice(72),cyclic(98),outside(67),twice(88)]
const tangentSet = [equal(8),tangent(3,4,5),solve(12,5),tangent(8,15,17,true),equal(18),tangent(7,24,25),
  solve(9,7),tangent(10,24,26,true),equal(14),tangent(9,12,15),solve(15,4),tangent(15,36,39),
  equal(21),solve(6,8),tangent(16,30,34,true)]
const combined = [alternate(38),both(52),triangle(51),alternate(62),both(44),triangle(36),alternate(48),
  both(60),triangle(55),alternate(41),both(40),triangle(47),alternate(53),both(56),triangle(58)]
export const { questions: MT3C6_QUESTIONS, sets: MT3C6_SETS, practiceQids: MT3C6_PRACTICE_QIDS } =
  poolsFor(6,objective,rimSet,cyclicSet,tangentSet,combined)

import { power, step, table, plot, poolsFor } from './shared.js'

const sf = s => s.replace('.', '').replace(/^0+/, '')
const sci = (a,n) => `${a} × ${power(10,n)}`
const decimal = n => Number(n.toPrecision(12)).toString()
const readings = (a,b) => table([['Sample','Sampel'], ['Mass (g)','Jisim (g)']], ['P',a], ['Q',b])
const start = ['Start at the first non-zero digit','Mula pada digit bukan sifar pertama']
const zeros = ['Include zeros between digits and final zeros after the decimal point.', 'Kira sifar di antara digit dan sifar di hujung selepas titik perpuluhan.']

function count(s,other) {
  const digits = sf(s), n = digits.length
  const x = other ? 'P' : s
  return {
    sp:1, tag:'refresh', figure:other && readings(s,other),
    prompt:[`How many **significant figures** are recorded for **${x}**?`, `Berapakah bilangan **angka bererti** yang dicatat bagi **${x}**?`],
    options:[n,n-1,n+1,n+2], hints:[start,zeros],
    guide:[`For ${s}, leading zeros only locate the decimal point. Count from ${digits[0]} onwards.`,`Bagi ${s}, sifar di hadapan hanya menentukan kedudukan titik perpuluhan. Kira bermula dari ${digits[0]}.`],
    rule:start,work:[step('Keep all digits from there','Kekalkan semua digit mulai kedudukan itu',digits.split('').join('  |  ')),
      step('Count the digits, skipping the decimal point','Kira digit tanpa titik perpuluhan',[`${n} significant figures`,`${n} angka bererti`])],
    why:[`${s} has ${n} significant figures. ${zeros[0]}`,`${s} mempunyai ${n} angka bererti. ${zeros[1]}`],
  }
}

function round(s,k,other) {
  const digits = sf(s), next = +digits[k], up = next >= 5
  const places = k-1-Math.floor(Math.log10(+s))
  const kept = digits.slice(0,k)
  const ans = Number(s).toFixed(places)
  const unit = 10 ** -places
  const target = other ? 'Q' : s
  return {
    sp:1, figure:other && readings(other,s),
    prompt:[`Round **${target}** to **${k} significant figures**.`,`Bundarkan **${target}** kepada **${k} angka bererti**.`],
    options:[ans, (+ans + (up ? -unit : unit)).toFixed(places), (+s).toPrecision(k-1), (+s).toPrecision(k+1)]
      .map((v,i,all) => all.slice(0,i).some(prev => +prev === +v) ? (+ans+i*unit).toFixed(places) : v),
    hints:[start,[`Keep ${k} digits. Check the digit immediately after them.`,`Kekalkan ${k} digit. Semak digit yang berikutnya.`]],
    guide:[`For ${s}, the ${k} significant digits start at ${digits[0]}. The decimal point does not start the count.`,`Bagi ${s}, ${k} angka bererti bermula pada ${digits[0]}. Kiraan tidak bermula pada titik perpuluhan.`],
    rule:['Next digit ≥ 5 → round up', 'Digit berikutnya ≥ 5 → bundar ke atas'],
    work:[step('Mark the digits to retain','Tandakan digit yang dikekalkan',kept.split('').join('  |  ')),
      step('Compare the next digit with 5','Bandingkan digit berikutnya dengan 5',`${next} ${up?'≥':'<'} 5`),
      step(up?'Increase the last retained digit by one':'Keep the last retained digit unchanged',up?'Tambah satu pada digit terakhir yang dikekalkan':'Kekalkan digit terakhir tanpa perubahan', `${s} ≈ ${ans}`),
      ...(ans.endsWith('0') ? [step('Keep the final zero to show the requested precision','Kekalkan sifar terakhir untuk menunjukkan ketepatan yang diminta',sf(ans).split('').join(' | '))] : [])],
    why:[`${ans} keeps exactly ${k} significant figures. The digit ${next} decides the rounding but is omitted from the result.`,`${ans} mengekalkan tepat ${k} angka bererti. Digit ${next} menentukan pembundaran tetapi digugurkan daripada hasilnya.`],
  }
}

function compare(values,k) {
  const names = ['P','Q','R','S']
  const match = values.findIndex(v=>sf(v).length===k)
  return {
    sp:1, figure:table([['Reading','Bacaan'],['Length (cm)','Panjang (cm)']], ...values.map((v,i)=>[names[i],v])),
    prompt:[`Which **reading** has exactly **${k} significant figures**?`,`**Bacaan** manakah yang mempunyai tepat **${k} angka bererti**?`],
    options:[names[match],...names.filter((_,i)=>i!==match)], hints:[start,zeros],
    guide:['Compare the counts. A longer display can simply have more leading zeros.', 'Bandingkan bilangan digit bererti. Paparan yang lebih panjang mungkin hanya mempunyai lebih banyak sifar di hadapan.'],
    rule:start,
    work:values.map((v,i)=>step(`Count the digits in ${names[i]}`,`Kira digit dalam ${names[i]}`,`${v} → ${sf(v).length}`)),
    why:[`Only ${names[match]} has ${k} significant digits (${sf(values[match]).split('').join(', ')}). Counting decimal places alone gives a different result.`,`Hanya ${names[match]} mempunyai ${k} digit bererti (${sf(values[match]).split('').join(', ')}). Mengira tempat perpuluhan sahaja memberikan hasil yang berlainan.`],
  }
}

function convert(a,n,mode='write',other) {
  const number = decimal(a * 10**n), term = sci(a,n), small = n<0
  const read = mode === 'read', index = mode === 'index'
  const x = other ? 'P' : read ? term : number
  const prompt = read ? [`Write **${x}** as an **ordinary number**.`,`Tulis **${x}** sebagai **nombor biasa**.`]
    : index ? [`If **${x}** = ${a} × 10ⁿ, find **n**.`,`Jika **${x}** = ${a} × 10ⁿ, cari **n**.`]
    : [`Express **${x}** in **standard form**.`,`Ungkapkan **${x}** dalam **bentuk piawai**.`]
  const right = read ? !small : small
  const move = right ? ['Move the decimal point right','Gerakkan titik perpuluhan ke kanan'] : ['Move the decimal point left','Gerakkan titik perpuluhan ke kiri']
  return {
    sp:2, tag: read || index ? 'refresh':'advance', prompt, figure:other && readings(read?term:number,other),
    options:read ? [number,...[-n,n-1,n+1].map(i=>decimal(a*10**i))] : index ? [n,-n,n+1,n-1] : [term,sci(a,-n),sci(a,n-1),sci(decimal(a*10),n-1)],
    hints:[read ? ['Look at the sign on the power of ten.', 'Lihat tanda pada kuasa sepuluh.'] : ['Place one non-zero digit before the decimal point.', 'Letakkan satu digit bukan sifar sebelum titik perpuluhan.'], move],
    guide:read ? [`The index ${n} tells us how to scale ${a}. A negative index means division by a power of ten.`,`Indeks ${n} menentukan cara menskalakan ${a}. Indeks negatif bermaksud pembahagian dengan kuasa sepuluh.`] :
      [`We need a coefficient from 1 up to, but excluding, 10. The power of ten must restore ${number}.`,`Pekali mestilah sekurang-kurangnya 1 dan kurang daripada 10. Kuasa sepuluh mesti mengembalikan nilai ${number}.`],
    rule:'A × 10ⁿ,  1 ≤ A < 10',
    work:[step(...move, [`${Math.abs(n)} places`,`${Math.abs(n)} tempat`]),
      step('Check the scale factor','Semak faktor skala', `${power(10,n)} = ${decimal(10**n)}`),
      step('Match the two forms','Padankan kedua-dua bentuk',read ? `${term} = ${number}` : `${number} = ${term}`),
      ...(index ? [step('Read the index','Baca indeks',`n = ${n}`)] : [])],
    why:[`${a} lies between 1 and 10. Reversing the sign of ${n} would give ${decimal(a*10**(-n))}, on the wrong side of 1.`,`${a} berada antara 1 dengan 10. Menukar tanda ${n} akan memberikan ${decimal(a*10**(-n))}, di sebelah 1 yang salah.`],
  }
}

function calculate(a,m,b,n,op,shown=false) {
  const x=sci(a,m), y=sci(b,n), mul=op==='×', div=op==='÷', align=!mul&&!div
  const scaled = decimal(b*10**(n-m))
  const raw = decimal(mul?a*b:div?a/b:op==='+'?a+(+scaled):a-scaled)
  const e = mul?m+n:div?m-n:m
  const shift = Math.floor(Math.log10(+raw))
  const coeff=decimal(+raw/10**shift), exp=e+shift
  const given = shown ? `P ${op} Q` : `(${x}) ${op} (${y})`
  const guide = align ? ['To add or subtract, first express both quantities using the same power of ten.', 'Untuk menambah atau menolak, tulis kedua-dua kuantiti dengan kuasa sepuluh yang sama dahulu.']
    : mul ? ['Multiplication joins factors of ten. Multiply the coefficients and add their indices.', 'Pendaraban menggabungkan faktor sepuluh. Darab pekali dan tambah indeks kuasa sepuluh.']
      : ['Division cancels factors of ten. Divide the coefficients and subtract the second index.', 'Pembahagian membatalkan faktor sepuluh. Bahagi pekali dan tolak indeks kedua.']
  return {
    sp:2, figure:shown && table([['Quantity','Kuantiti'],['Value','Nilai']],['P',x],['Q',y]),
    prompt:[`Calculate **${given}** in **standard form**.`,`Hitung **${given}** dalam **bentuk piawai**.`],
    options:[sci(coeff,exp),sci(coeff,exp+1),sci(coeff,exp-1),sci(decimal(+coeff*10),exp-1)],
    hints:[guide, ['Check that the final coefficient is at least 1 and less than 10.', 'Semak bahawa pekali akhir sekurang-kurangnya 1 dan kurang daripada 10.']],
    guide, rule:align?`a × 10ᵐ ${op} b × 10ᵐ = (a ${op} b) × 10ᵐ`:mul?'10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ':'10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ',
    work:[align ? step('Match the powers of ten','Samakan kuasa sepuluh',`${y} = ${sci(scaled,m)}`) : step('Combine the indices','Gabungkan indeks',`${m} ${mul?'+':'−'} (${n}) = ${e}`),
      step('Calculate the coefficient','Hitung pekali', `${a} ${op} ${align?scaled:b} = ${raw}`),
      step('Combine both parts','Gabungkan kedua-dua bahagian',sci(raw,e)),
      ...(shift?[step(shift>0?'Divide the coefficient by 10 and increase the index':'Multiply the coefficient by 10 and decrease the index',shift>0?'Bahagi pekali dengan 10 dan tambah satu pada indeks':'Darab pekali dengan 10 dan tolak satu daripada indeks',sci(coeff,exp))]:[])],
    why:[`${sci(coeff,exp)} has a valid coefficient. ${sci(decimal(+coeff*10),exp-1)} has the same value but its coefficient is too large.`,`Pekali ${sci(coeff,exp)} sah. Nilai ${sci(decimal(+coeff*10),exp-1)} sama tetapi pekalinya terlalu besar.`],
  }
}

function graph(a,n) {
  const values = [0,a,2*a,3*a,4*a].map(x=>x*1000)
  const task = convert(a*n,3)
  return {...task, figure:plot(['Time (min)','Masa (min)'],['Volume (ml)','Isi padu (ml)'],values,n),
    prompt:[`Read the **volume at minute ${n}**. Express the number of millilitres in **standard form**.`,`Baca **isi padu pada minit ke-${n}**. Ungkapkan bilangan mililiter dalam **bentuk piawai**.`],
    hints:[['Trace upwards from the given time, then across to the volume axis.', 'Jejak ke atas dari masa yang diberi, kemudian ke paksi isi padu.'],task.hints[0]],
    guide:['Time is on the horizontal axis. Read the volume where the vertical guide meets the line.', 'Masa ditunjukkan pada paksi mengufuk. Baca isi padu di tempat garis panduan menegak bertemu graf.'],
    work:[step('Read across to the vertical axis','Baca pada paksi mencancang',`${n} min → ${values[n]} ml`),...task.work]}
}

const objective = [
  count('0.03050','0.305'), round('0.007863',2),compare(['0.005','5.0','0.500','5.000'],3),
  round('61.274',3,'61.237'), count('100.02'), round('8.9047',4), compare(['10.01','0.010','10.0','0.1'],2),
  graph(2,3), convert(4.7,-5,'write','0.0047'),convert(8.3,4,'read'),convert(6.1,-3,'index','0.061'),
  calculate(4,3,6,2,'×',true), calculate(6,5,3,2,'÷'),calculate(3,4,2,3,'+',true),
]
const significant = [
  count('0.000702'),count('4.0100','4.01'), round('0.05837',2), round('7.3264',3,'7.3624'),
  compare(['2.0','2.003','0.002','2.00'],4),round('120.914',4),count('20.0050'),round('0.009482',2,'0.009428'),
  compare(['0.0040','4.001','0.0004','4.01'],1),round('83.612',3),count('0.01020','0.102'),
  round('5.2093',3),round('0.80263',3,'0.82063'),compare(['0.703','7.003','0.070','7.0003'],3),round('46.997',3),
]
const standard = [
  convert(3.6,5),convert(7.4,-4,'read'),convert(2.8,6,'index','28000'),convert(5.04,-3),
  graph(1,2),calculate(2,4,3,3,'×'),calculate(8,6,2,4,'÷',true),calculate(6,3,4,2,'−',true),
  convert(9.12,-5,'index'),calculate(3,-2,5,4,'×',true),calculate(2,6,5,2,'÷'),convert(1.25,4,'read','1.25 × 10³'),
  calculate(7,5,6,4,'+'),calculate(8,-3,2,-5,'÷',true),graph(2,4),
]
export const { questions: MT3C2_QUESTIONS, sets: MT3C2_SETS, practiceQids: MT3C2_PRACTICE_QIDS } = poolsFor(2, objective, significant, standard)

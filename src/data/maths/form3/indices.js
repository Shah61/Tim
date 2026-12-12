import { power as p, step as s, table, poolsFor } from './shared.js'

// Original exercises aligned to KSSM Form 3, Mind Tests 1.1a–c, 1.2a–j
// and Dynamic Challenge. Students work on paper, then choose A–D.
const formula = value => '`' + value + '`'
const frac = (a,b) => '{'+a+'}/{'+b+'}'
const pow = (base,index) => base+'^{'+index+'}'
const fp = (base,m,n) => pow(base,frac(m,n))
const sign = n => String(n).replace('-', '−')
const value = n => ({'':String(n)})
const single = (k,n) => ({[k]:String(n)})
const given = (en,ms,expr) => [en+' '+formula(expr)+'.',ms+' '+formula(expr)+'.']
const calc = expr => given('**Evaluate** without a calculator.', '**Nilaikan** tanpa kalkulator.', expr)
const solve = expr => given('**Solve for x**.', '**Cari nilai x**.', expr)
const asAnswer = fields => Object.entries(fields).map(([key,v])=>{
  const [n,d]=String(v).split('/')
  return (key?key+' = ':'')+(d?frac(sign(n),d):sign(n))
}).join(', ')

function exercise(sp, prompt, fields, guide, rule, work, why, figure, tag='advance') {
  const first=work[0], second=work[1]
  // Hints give a strategy, then just the opening transformation, never the final line.
  const hint = lang => first.label[lang] + '. ' + formula(first.expr[lang] ?? first.expr)
  return {
    sp, prompt, tag, guide, rule, work, why, figure: figure && {...figure, typeset:true},
    fields,
    hints:[[...guide], [hint('en')+'. '+second.label.en+'.',hint('ms')+'. '+second.label.ms+'.']],
  }
}
function objective({fields, ...item}, ...distractors) {
  return {...item, prefix:'m3c1d', options:[asAnswer(fields), ...distractors]}
}
const repeated = ['The brackets tell you which factors repeat. Count the sign and the coefficient as part of each factor.',
  'Kurungan menunjukkan faktor yang berulang. Sertakan tanda dan pekali dalam setiap faktor.']
const powerRule = ['aⁿ = a × … × a (n factors)','aⁿ = a × … × a (n faktor)']
const sameBase = ['Rewrite every term with the same base before comparing the indices.',
  'Tulis setiap sebutan dengan asas yang sama sebelum membandingkan indeks.']
const equalRule = 'aᵐ = aⁿ ⇒ m = n  (a > 1)'

// 1.1. Include signed, fractional, decimal and algebraic bases.
function matchBase(base, n, result, trail) {
  const eq=pow(base,'k')+' = '+result
  const question=given('Find the **missing index k**.','Cari **indeks k yang belum diketahui**.',eq)
  return exercise(1,question,single('k',n),
    ['Build a list of powers using the entire stated base. Watch the sign after each multiplication.',
      'Senaraikan kuasa bagi keseluruhan asas yang diberi. Perhatikan tanda selepas setiap pendaraban.'],
    powerRule,[
      s('Start with two equal factors','Mulakan dengan dua faktor yang sama',p(base,2)+' = '+trail[0]),
      ...trail.slice(1).map((v,i)=>s('Multiply by the same base again','Darab dengan asas yang sama lagi',p(base,i+3)+' = '+v)),
      s('Match the result and read the index','Padankan hasil dan baca indeks','k = '+n),
    ],['The first factor counts as power 1. There are '+n+' factors, even though there are only '+(n-1)+' multiplication signs.',
       'Faktor pertama ialah kuasa 1. Terdapat '+n+' faktor walaupun hanya ada '+(n-1)+' tanda darab.'],
    undefined,'refresh')
}
function signed(b,n) {
  const base='(−'+b+')', a=p(base,n), c='−'+p(b,n), v=b**n, first=(-b)**n
  const result=first+v
  return exercise(1,[
    'A calculator gives different results for '+formula(a)+' and '+formula(c)+'. **How much larger** is the first result?',
    'Kalkulator memberikan hasil yang berbeza bagi '+formula(a)+' dan '+formula(c)+'. **Berapakah beza** apabila hasil kedua ditolak daripada hasil pertama?',
  ],value(result),
    ['Look at the position of the minus sign in each expression. Only one sign is inside the brackets.',
     'Perhatikan kedudukan tanda negatif dalam setiap ungkapan. Hanya satu tanda berada di dalam kurungan.'],
    '−aⁿ = −(aⁿ)',[
      s('Include the negative sign in every factor of the first power','Sertakan tanda negatif dalam setiap faktor kuasa pertama',a+' = '+Array(n).fill(base).join(' × ')),
      s('Count pairs of negative factors','Kira pasangan faktor negatif',a+' = '+sign(first)),
      s('Apply the minus sign after raising the second power','Kenakan tanda negatif selepas mengira kuasa kedua',c+' = −('+v+') = −'+v),
      s('Substitute both signed values','Gantikan kedua-dua nilai bertanda',sign(first)+' − (−'+v+') = '+sign(result)),
    ],['Brackets make the first base negative. In the second expression, the minus sign applies after the power.',
       'Kurungan menjadikan asas pertama negatif. Dalam ungkapan kedua, kenakan tanda negatif selepas mengira kuasa.'])
}
function expand(b,n,x) {
  const factor='('+sign(b)+x+')', product=Array(n).fill(factor).join(' × '), result=b**n
  const form='A'+pow(x,'k')
  return exercise(1,['Write '+formula(product)+' as '+formula(form)+'. **Find A and k**.','Tulis '+formula(product)+' sebagai '+formula(form)+'. **Cari A dan k**.'],
    {A:result,k:n},repeated,powerRule,[
      s('Group identical factors','Kumpulkan faktor yang sama',p(factor,n)),
      s('Separate the numbers from the letters','Asingkan nombor daripada huruf',p('('+sign(b)+')',n)+' × '+p(x,n)),
      s('Multiply the numerical factors','Darab faktor nombor',Array(n).fill('('+sign(b)+')').join(' × ')+' = '+sign(result)),
      s('Read the coefficient and index','Baca pekali dan indeks',sign(result)+p(x,n)),
    ],['The number also repeats '+n+' times. Keeping it unchanged would raise only the variable.',
       'Nombor juga berulang '+n+' kali. Jika nombor dikekalkan, hanya pemboleh ubah dikuasakan.'])
}
function evaluateFraction(a,b,n) {
  const base='('+frac(sign(a),b)+')', num=a**n, den=b**n
  return exercise(1,calc(p(base,n)),value(num+'/'+den),repeated,'('+frac('a','b')+')ⁿ = '+frac('aⁿ','bⁿ'),[
    s('Raise the top and bottom separately','Kuasakan pengangka dan penyebut secara berasingan',frac(p('('+sign(a)+')',n),p(b,n))),
    s('Evaluate the signed numerator','Hitung pengangka bertanda',p('('+sign(a)+')',n)+' = '+sign(num)),
    s('Evaluate the denominator','Hitung penyebut',p(b,n)+' = '+den),
    s('Combine the two values','Gabungkan kedua-dua nilai',frac(sign(num),den)),
  ],['Every factor contains a denominator. Raising only the numerator loses those factors.',
     'Setiap faktor mengandungi penyebut. Jika hanya pengangka dikuasakan, faktor pada penyebut akan hilang.'])
}
function comparePowers(b,n,m) {
  const left=(-b)**n, right=b**m
  const a=p('(−'+b+')',n), c=p(b,m)
  return exercise(1,[
    'Your starting score is '+formula(a)+' points. The game then deducts '+formula(c)+' points for each of **two penalties**. What is your **final score**?',
    'Skor awal kamu ialah '+formula(a)+' mata. Permainan menolak '+formula(c)+' mata bagi setiap satu daripada **dua penalti**. Berapakah **skor akhir** kamu?',
  ],value(left-2*right),
    ['Evaluate both powers before doing the subtraction. Each penalty has the same cost.',
     'Hitung kedua-dua kuasa sebelum menolak. Setiap penalti menolak bilangan mata yang sama.'],powerRule,[
      s('Expand the starting score','Kembangkan skor awal',a+' = '+Array(n).fill('(−'+b+')').join(' × ')),
      s('Find both powers','Cari kedua-dua kuasa',a+' = '+sign(left)+', '+c+' = '+right),
      s('Find the total penalty','Cari jumlah penalti','2 × '+right+' = '+2*right),
      s('Subtract the whole product','Tolak seluruh hasil darab',sign(left)+' − '+2*right+' = '+sign(left-2*right)),
    ],['Twice a power means two copies of its value. Squaring the value would give a different result.',
       'Dua kali suatu kuasa bermaksud dua kali nilainya. Mengkuasa duakan nilai itu memberikan hasil yang berlainan.'])
}
function mixedNumber(whole,num,den,n) {
  const u=whole*den+num
  const base='(−'+whole+' '+frac(num,den)+')'
  return exercise(1,calc(p(base,n)),value((-u)**n+'/'+den**n),
    ['Convert the mixed number to one improper fraction before expanding the power.',
     'Tukar nombor bercampur kepada pecahan tak wajar sebelum mengembangkan kuasa.'],powerRule,[
      s('Convert the magnitude','Tukar nilai mutlak',whole+' × '+den+' + '+num+' = '+u),
      s('Restore the minus sign','Masukkan semula tanda negatif',base+' = '+frac('−'+u,den)),
      s('Raise both parts to the power','Kuasakan kedua-dua bahagian',frac(p('(−'+u+')',n),p(den,n))),
      s('Evaluate and check the sign','Hitung dan semak tanda',frac(sign((-u)**n),den**n)),
    ],['The minus applies to the entire mixed number. Its sign after expansion depends on whether the index is odd or even.',
       'Tanda negatif melibatkan seluruh nombor bercampur. Tanda hasil bergantung pada indeks ganjil atau genap.'])
}
const mosaic = exercise(1,[
  'A square mosaic is made of identical square panels. Each panel is `x` tiles wide, and the mosaic is `x` panels wide. There are **1,296 tiles** altogether. What is **x**?',
  'Sebuah mozek segi empat sama dibina daripada panel segi empat sama yang serupa. Setiap panel selebar `x` jubin, dan mozek itu selebar `x` panel. Jumlahnya **1,296 jubin**. Berapakah **x**?',
],single('x',6),[
  'Work out how many tiles are in a single row across the whole mosaic. Then use the fact that the mosaic is square.',
  'Cari bilangan jubin dalam satu baris yang merentasi seluruh mozek. Kemudian gunakan fakta bahawa mozek itu berbentuk segi empat sama.',
],'(a²)² = a⁴',[
  s('Multiply panels per row by tiles per panel','Darab bilangan panel sebaris dengan bilangan jubin pada sisi panel','x × x = x²'),
  s('Square the number of tiles in one row','Kuasa duakan bilangan jubin dalam satu baris','(x²)² = x⁴ = 1296'),
  s('Take the square root to get the tiles per row','Cari punca kuasa dua untuk memperoleh bilangan jubin sebaris','x² = √(1296) = 36'),
  s('Find the positive length','Cari panjang positif','x = √(36) = 6'),
],['There are six panels in each row, with six tiles along the side of each panel. That gives 36 tiles in each of 36 rows.',
    'Terdapat enam panel dalam sebaris, dengan enam jubin pada sisi setiap panel. Maka setiap satu daripada 36 baris mengandungi 36 jubin.'])

function unknownBase(n,b) {
  const v=b**n
  return exercise(1,given('Find the **real base** x if','Cari **asas nyata** x jika',p('x',n)+' = '+sign(v)),single('x',b),
    ['Factor the magnitude into equal groups. Use the sign of the result to check your choice.',
     'Faktorkan nilai mutlak kepada kumpulan yang sama. Semak pilihan menggunakan tanda hasil.'],powerRule,[
      s('Factor the magnitude','Faktorkan nilai mutlak',Math.abs(v)+' = '+Array(n).fill(Math.abs(b)).join(' × ')),
      s('Choose the sign required by the question','Pilih tanda yang dikehendaki soalan',p('('+sign(b)+')',n)+' = '+sign(v)),
      s('Read the base, not the index','Baca asas, bukan indeks','x = '+sign(b)),
    ],['An odd number of negative factors gives a negative product.',
       'Bilangan faktor negatif yang ganjil menghasilkan nilai negatif.'])
}
const notation = [
  expand(-3,3,'x'), signed(4,4), matchBase('(−3)',5,'−243',[9,'−27',81,'−243']),
  evaluateFraction(-3,5,3), matchBase('0.2',4,'0.0016',['0.04','0.008','0.0016']),
  expand(2,4,'y'), mixedNumber(1,1,2,3), mosaic,
  comparePowers(3,3,4), matchBase('('+frac(2,3)+')',4,frac(16,81),[frac(4,9),frac(8,27),frac(16,81)]),
  evaluateFraction(-2,3,5), unknownBase(5,-4), mixedNumber(2,1,3,2),
  exercise(1,calc('(−0.4)³ + (−0.2)²'),value('-0.024'),
    ['Work out the sign of each term before adding.','Tentukan tanda setiap sebutan sebelum menambah.'],powerRule,[
      s('Square the first decimal first','Kuasa duakan perpuluhan pertama dahulu','(−0.4)² = 0.16'),
      s('Multiply once more for the cube','Darab sekali lagi untuk kuasa tiga','0.16 × (−0.4) = −0.064'),
      s('Evaluate the other square','Hitung kuasa dua yang satu lagi','(−0.2)² = 0.04'),
      s('Align decimal places and add','Sejajarkan tempat perpuluhan dan tambah','−0.064 + 0.040 = −0.024'),
    ],['A negative cube and a positive square have opposite signs. The cube has the larger magnitude.','Kuasa tiga negatif dan kuasa dua positif berlainan tanda. Nilai mutlak kuasa tiga lebih besar.']),
  exercise(1,[
    'Two switches can each be on or off, giving `2² = 4` possible settings. Two control panels have `512` and `128` settings, respectively. **How many switches** does each panel have (m, n)?',
    'Dua suis boleh dihidupkan atau dimatikan secara berasingan, memberikan `2² = 4` tetapan. Dua panel masing-masing mempunyai `512` dan `128` tetapan. **Berapakah bilangan suis** pada setiap panel (m, n)?',
  ],{m:9,n:7},
    ['Divide each value by 2 repeatedly until 1 remains.','Bahagi setiap nilai dengan 2 berulang kali sehingga berbaki 1.'],powerRule,[
      s('Halve the first count four times','Bahagi bilangan pertama dengan 2 sebanyak empat kali','512 → 256 → 128 → 64 → 32'),
      s('Keep halving down to one','Terus bahagi dengan 2 hingga satu','32 → 16 → 8 → 4 → 2 → 1'),
      s('Count the halvings for the first panel','Kira bilangan pembahagian bagi panel pertama','512 = 2⁹'),
      s('Count from 128 for the second panel','Kira dari 128 bagi panel kedua','128 = 2⁷'),
    ],['Each extra switch doubles the number of settings. The exponent counts the switches.','Setiap suis tambahan menggandakan bilangan tetapan. Indeks menunjukkan bilangan suis.']),
]

// 1.2 Set 1. Work with the coefficient and each variable independently.
const combinedRule='(aᵐ)ⁿ = aᵐⁿ'
const quotientRule='aᵐ ÷ aⁿ = a^{m−n}'
const coeffGuide=['Apply the outside power to every factor inside its brackets. Keep the coefficient, x and y separate.',
  'Kenakan kuasa luar pada setiap faktor di dalam kurungan. Asingkan pekali, x dan y.']
const algebraWhy=['The outer power multiplies each inner index. For a quotient, subtract only the index of the matching base.',
  'Kuasa luar mendarab setiap indeks di dalam kurungan. Bagi hasil bahagi, tolak indeks bagi asas yang sepadan sahaja.']
const unit=(b,e)=>e===0?'':e===1?b:p(b,e)
const term=(c,i,j)=> (c===1?'':sign(c))+unit('x',i)+unit('y',j)
const exponent=(v,n)=>n===1?v:p('('+v+')',n)
function collect([a,i,j,n],[b,k,l,m],op) {
  const left=exponent(term(a,i,j),n),right=exponent(term(b,k,l),m)
  const div=op==='÷', A=div?a**n/b**m:a**n*b**m
  const r=i*n+(div?-1:1)*k*m, z=j*n+(div?-1:1)*l*m
  const expr=div?frac(left,right):left+' × '+right
  const question=['**Simplify** '+formula(expr)+' in the form `Ax^{r}y^{s}`. Find **A, r and s**.',
    '**Permudahkan** '+formula(expr)+' dalam bentuk `Ax^{r}y^{s}`. Cari **A, r dan s**.']
  const line=(v,h,g)=>v+' = '+h*n+(div?' − ':' + ')+g*m+' = '+(h*n+(div?-1:1)*g*m)
  const plain = n*m===1
  const guide = plain ? ['Group the numbers, the powers of x and the powers of y separately.',
    'Kumpulkan nombor, kuasa x dan kuasa y secara berasingan.'] : coeffGuide
  const law = div ? quotientRule : 'aᵐ × aⁿ = a^{m+n}'
  return exercise(2,question,{A,r,s:z},guide,plain?law:combinedRule,[
    s(plain?'Separate the variable factors':'Apply each outer index to the variables',
      plain?'Asingkan faktor pemboleh ubah':'Kenakan setiap indeks luar pada pemboleh ubah',
      term(1,i*n,j*n)+' '+op+' '+term(1,k*m,l*m)),
    s('Calculate the coefficient separately','Hitung pekali secara berasingan','A = '+sign(a**n)+' '+op+' '+sign(b**m)+' = '+sign(A)),
    s('Combine only the indices of x','Gabungkan indeks x sahaja',line('r',i,k)),
    s('Repeat for y','Ulang untuk y',line('s',j,l)),
    s('Put the three parts together','Gabungkan ketiga-tiga bahagian',term(A,r,z)),
  ],plain ? (div ? ['Divide the coefficients and subtract the matching indices.','Bahagi pekali dan tolak indeks bagi asas yang sama.']
    : ['Multiply the coefficients and add the matching indices.','Darab pekali dan tambah indeks bagi asas yang sama.']) : algebraWhy,
    undefined,plain?'refresh':'advance')
}
function common(b,i,j,k,m,n) {
  const u=i*m+j*n-k
  const expr=frac(p(b**i,m)+' × '+p(b**j,n),p(b,k))
  return exercise(2,['Write '+formula(expr)+' as '+formula(pow(b,'r'))+'. **Find r**.',
    'Tulis '+formula(expr)+' sebagai '+formula(pow(b,'r'))+'. **Cari r**.'],single('r',u),sameBase,combinedRule,[
    s('Rewrite the two larger bases','Tulis semula dua asas yang lebih besar',b**i+' = '+p(b,i)+', '+b**j+' = '+p(b,j)),
    s('Multiply each pair of indices','Darab setiap pasangan indeks',p(b,i*m)+' × '+p(b,j*n)+' ÷ '+p(b,k)),
    s('Add above and subtract below','Tambah di atas dan tolak di bawah','r = '+i*m+' + '+j*n+' − '+k),
    s('Express as one power','Ungkapkan sebagai satu kuasa',p(b,u)),
  ],['A base change multiplies the old index. You can add or subtract only after making the bases equal.',
     'Perubahan asas mendarab indeks asal. Tambah atau tolak hanya selepas asas disamakan.'])
}
function factorPower(a,b,n) {
  const k=2**a*3**b
  return exercise(2,['Express '+formula(p(k,n))+' as `2^{r} × 3^{s}`. Find **r and s**.',
    'Ungkapkan '+formula(p(k,n))+' sebagai `2^{r} × 3^{s}`. Cari **r dan s**.'],{r:a*n,s:b*n},
    ['Break the composite base into prime factors first.','Pecahkan asas gubahan kepada faktor perdana dahulu.'],'(ab)ⁿ = aⁿbⁿ',[
      s('Factor the base','Faktorkan asas',k+' = '+unit('2',a)+' × '+unit('3',b)),
      s('Apply the power to both primes','Kenakan kuasa pada kedua-dua nombor perdana',p('('+unit('2',a)+')',n)+' × '+p('('+unit('3',b)+')',n)),
      s('Multiply the indices for each base','Darab indeks bagi setiap asas','r = '+a+' × '+n+', s = '+b+' × '+n),
      s('Write the product of prime powers','Tulis hasil darab kuasa perdana',p(2,a*n)+' × '+p(3,b*n)),
    ],['The outer power repeats the entire product. Both prime factors must receive it.',
       'Kuasa luar mengulangi seluruh hasil darab. Kedua-dua faktor perdana mesti dikuasakan.'])
}
function cancel(b,m,n,k,r) {
  const j=m*n-k*r
  const left=p('('+p('a',m)+')',n),right=p('('+p('a',k)+')',r)
  const ratio = formula(frac(left,right))
  return exercise(2,[
    'Given '+formula('a = '+b)+', find the value of '+ratio+'. **Cancel common factors first**.',
    'Diberi '+formula('a = '+b)+', cari nilai '+ratio+'. **Batalkan faktor sepunya dahulu**.',
  ],value(b**j),
    ['Simplify with letters before substituting the number. The large powers cancel.',
     'Permudahkan sebutan algebra sebelum menggantikan nombor. Kuasa yang besar saling dibatalkan.'],quotientRule,[
      s('Multiply the indices in each bracket','Darab indeks dalam setiap kurungan',frac(p('a',m*n),p('a',k*r))),
      s('Subtract the denominator index','Tolak indeks penyebut',pow('a',m*n+'−'+k*r)+' = '+p('a',j)),
      s('Substitute the value of a','Gantikan nilai a',p(b,j)+' = '+b**j),
    ],j===0?['The numerator and denominator are equal and non-zero, so the quotient is 1. Zero is the index.','Pengangka dan penyebut sama dan bukan sifar, maka hasil bahagi ialah 1. Sifar ialah indeks.']:
      ['The quotient cancels equal factors, so the indices are subtracted rather than divided.',
       'Pembahagian membatalkan faktor sepunya. Oleh itu indeks ditolak dan bukannya dibahagi.'])
}
function simplifyRatio(a,b,i,j,k,l,n) {
  const A=(a/b)**n,r=(i-k)*n,z=(j-l)*n
  const v=p('('+frac(term(a,i,j),term(b,k,l))+')',n)
  return exercise(2,['**Simplify** '+formula(v)+' to `Ax^{r}y^{s}`. Find **A, r and s**.',
    '**Permudahkan** '+formula(v)+' kepada `Ax^{r}y^{s}`. Cari **A, r dan s**.'],{A,r,s:z},
    ['Cancel common factors inside the fraction first. The outer power acts on what remains.',
     'Batalkan faktor sepunya dalam pecahan dahulu. Kuasa luar bertindak pada baki.'],quotientRule,[
      s('Reduce the coefficient inside','Ringkaskan pekali di dalam',a+' ÷ '+b+' = '+a/b),
      s('Subtract matching indices','Tolak indeks yang sepadan',pow('x',i+'−'+k)+pow('y',j+'−'+l)+' = '+term(1,i-k,j-l)),
      s('Apply the outer power to all three factors','Kenakan kuasa luar pada ketiga-tiga faktor',p('('+term(a/b,i-k,j-l)+')',n)),
      s('Simplify the coefficient and both powers','Permudahkan pekali dan kedua-dua kuasa',term(A,r,z)),
    ],algebraWhy)
}
const products = [
  collect([3,4,2,1],[5,3,5,1],'×'), collect([24,9,8,1],[6,4,2,1],'÷'),
  collect([-2,3,2,3],[3,2,4,1],'×'), factorPower(2,1,5), common(2,2,3,5,4,2),
  collect([3,2,3,2],[2,3,1,3],'×'), cancel(3,5,4,3,6),
  collect([-4,3,4,2],[2,2,3,2],'÷'), simplifyRatio(12,4,7,5,3,2,2), common(3,2,3,8,5,2),
  collect([2,3,2,4],[2,5,3,2],'÷'), factorPower(3,2,4),
  simplifyRatio(15,5,6,8,4,3,3), cancel(7,6,4,8,3),
  collect([-3,4,5,3],[3,3,2,2],'÷'),
]

// 1.2 Set 2. Roots, reciprocals and mixed signs.
const rootGuide=['The denominator gives the root. The numerator gives the power. A minus sign also requires a reciprocal.',
  'Penyebut menentukan punca. Pengangka menentukan kuasa. Tanda negatif juga memerlukan salingan.']
const rootRule='a^{{m}/{n}} = (a^{{1}/{n}})ᵐ'
function rootProduct(b,n,m,c,k,j,op) {
  const u=fp(b**n,sign(m),n),v=fp(c**k,sign(j),k)
  const a=b**Math.abs(m),d=c**Math.abs(j)
  const num=(m<0?1:a)*((op==='×'?j:-j)<0?1:d)
  const den=(m<0?a:1)*((op==='×'?j:-j)<0?d:1)
  const gcd=(x,y)=>y?gcd(y,x%y):x
  const g=gcd(num,den)
  const final=den===g?String(num/g):frac(num/g,den/g)
  const answer=den===g?num/g:num/g+'/'+den/g
  return exercise(2,calc(op==='÷'?frac(u,v):u+' × '+v),
    value(answer),rootGuide,rootRule,[
      s('Find the two perfect powers','Cari dua kuasa sempurna',b**n+' = '+p(b,n)+', '+c**k+' = '+p(c,k)),
      s('Take each root before applying its numerator','Cari setiap punca sebelum menggunakan pengangkanya',p(b,m)+' '+op+' '+p(c,j)),
      s('Use reciprocals for negative powers','Gunakan salingan bagi kuasa negatif',(m<0?frac(1,a):a)+' '+op+' '+(j<0?frac(1,d):d)),
      s(op==='÷'?'Multiply by the reciprocal of the divisor':'Multiply and reduce',op==='÷'?'Darab dengan salingan pembahagi':'Darab dan ringkaskan',frac(num,den)+(g>1||den===1?' = '+final:'')),
    ],['Taking the roots first keeps the arithmetic small. A negative index reverses a fraction without making it negative.',
       'Cari punca dahulu untuk mengecilkan nombor. Indeks negatif menyongsangkan pecahan tanpa menjadikan nilainya negatif.'])
}
function negativeFraction(a,b,n) {
  const expr=p('('+frac(a,b)+')',-n)
  return exercise(2,calc(expr),value(b**n+'/'+a**n),
    ['Take the reciprocal of the entire fraction first. Keep the size of the index.','Ambil salingan seluruh pecahan dahulu. Kekalkan magnitud indeks.'],
    '(a ÷ b)⁻ⁿ = (b ÷ a)ⁿ',[
      s('Interchange numerator and denominator','Tukar tempat pengangka dengan penyebut',p('('+frac(b,a)+')',n)),
      s('Raise both parts to the positive power','Kuasakan kedua-dua bahagian dengan indeks positif',frac(p(b,n),p(a,n))),
      s('Evaluate in lowest terms','Hitung dalam sebutan terendah',frac(b**n,a**n)),
    ],['Inverting only one part changes the value. The entire base is the fraction.','Menyongsangkan satu bahagian sahaja mengubah nilainya. Seluruh pecahan ialah asas.'],undefined,'refresh')
}
function negativeRatio(a,b,i,j,k,l,n) {
  const top=term(a,-i,j),bottom=term(b,k,-l)
  const A=(b/a)**n,r=(i+k)*n,z=(j+l)*n
  const expr=p('('+frac(top,bottom)+')',-n)
  const question=['**Simplify** '+formula(expr)+' as `{Ax^{r}}/{y^{s}}` using **positive indices**. Find A, r and s.',
    '**Permudahkan** '+formula(expr)+' sebagai `{Ax^{r}}/{y^{s}}` dengan **indeks positif**. Cari A, r dan s.']
  return exercise(2,question,{A,r,s:z},
    ['The outer negative index reverses the entire quotient. Simplify inside the new brackets before raising to the power.',
     'Indeks negatif di luar menyongsangkan seluruh hasil bahagi. Permudahkan dalam kurungan baharu sebelum mengkuasakan.'],
    '(a ÷ b)⁻ⁿ = (b ÷ a)ⁿ',[
      s('Invert the whole fraction','Songsangkan seluruh pecahan',p('('+frac(bottom,top)+')',n)),
      s('Subtract the negative index of x','Tolak indeks negatif bagi x',pow('x',k+'−(−'+i+')')+' = '+p('x',i+k)),
      s('Find the net power of y','Cari kuasa bersih bagi y',pow('y','−'+l+'−'+j)+' = '+frac(1,p('y',j+l))),
      s('Reduce the coefficient and collect','Ringkaskan pekali dan kumpul',p('('+frac(term(b/a,i+k,0),unit('y',j+l))+')',n)),
      s('Raise the numerator and denominator','Kuasakan pengangka dan penyebut',frac(term(A,r,0),unit('y',z))),
    ],['Subtracting a negative index adds its magnitude. The remaining negative power of y belongs below the fraction bar.',
       'Menolak indeks negatif menambah magnitudnya. Kuasa negatif y yang tinggal mesti ditulis pada penyebut.'])
}
function algebraRoot(b,n,m,i,j,k,l) {
  const expr=frac(fp('('+term(b**n,i*n,j*n)+')',m,n),term(1,k,l))
  const A=b**m,r=i*m-k,z=j*m-l
  return exercise(2,['For `x, y > 0`, **simplify** '+formula(expr)+' to `Ax^{r}y^{s}`. Find A, r and s.',
    'Bagi `x, y > 0`, **permudahkan** '+formula(expr)+' kepada `Ax^{r}y^{s}`. Cari A, r dan s.'],{A,r,s:z},rootGuide,rootRule,[
      s('Recognise the perfect power inside','Kenal pasti kuasa sempurna di dalam',term(b**n,i*n,j*n)+' = '+p('('+term(b,i,j)+')',n)),
      s('Take the root and keep the numerator of the index','Cari punca dan kekalkan pengangka indeks',p('('+term(b,i,j)+')',m)),
      s('Expand the power above the fraction bar','Kembangkan kuasa pada pengangka',term(A,i*m,j*m)),
      s('Subtract matching indices below','Tolak indeks sepadan pada penyebut',term(A,r,z)),
    ],['The root acts on the numerical factor too. The denominator outside the brackets is unchanged until the final division.',
       'Punca juga melibatkan faktor nombor. Penyebut di luar kurungan kekal hingga pembahagian terakhir.'])
}
function zeroMix(b,k,m) {
  const v=b**k
  return exercise(2,calc(p('('+b+' − '+m+')',0)+' + '+p(b,-k)+' ÷ '+p(b,-(k+1))),value(1+b),
    ['Check whether the zero power has a non-zero base. Finish the division before adding.',
     'Semak sama ada asas bagi kuasa sifar bukan sifar. Selesaikan pembahagian sebelum menambah.'],quotientRule,[
      s('Evaluate the zero power','Hitung kuasa sifar',p('('+sign(b-m)+')',0)+' = 1'),
      s('Subtract the second negative index','Tolak indeks negatif kedua','−'+k+' − (−'+(k+1)+') = 1'),
      s('Add the two terms','Tambah kedua-dua sebutan','1 + '+b+' = '+(1+b)),
    ],['The division is equivalent to dividing 1/'+v+' by 1/'+(v*b)+'. The zero power contributes 1, not 0.',
       'Pembahagian ini sama dengan membahagikan 1/'+v+' dengan 1/'+(v*b)+'. Kuasa sifar bernilai 1, bukan 0.'])
}
const roots=[
  negativeFraction(3,5,3),zeroMix(5,2,9),rootProduct(3,4,3,2,3,-2,'×'),
  rootProduct(2,5,3,5,2,3,'÷'),negativeRatio(2,6,2,4,3,1,2),
  rootProduct(5,3,-2,2,4,-3,'÷'),negativeFraction(4,7,4),
  algebraRoot(3,2,3,2,3,4,5),rootProduct(4,3,2,3,2,-3,'×'),negativeRatio(3,6,4,2,2,5,3),
  rootProduct(2,6,-5,3,4,3,'÷'),zeroMix(7,3,2),algebraRoot(2,3,2,4,3,2,3),
  rootProduct(3,5,-2,5,3,-2,'÷'),negativeRatio(4,12,1,3,4,5,2),
]

// 1.2 Set 3. Move between exponential and ordinary equations.
function linear(b,k,m,n,h) {
  // b^(x+m) × (b^k)^(x−n) = b^h
  const x=(h-m+k*n)/(k+1)
  const expr=pow(b,'x+'+m)+' × '+pow(b**k,'x−'+n)+' = '+p(b,h)
  return exercise(2,solve(expr),single('x',x),sameBase,equalRule,[
    s('Use a single base','Gunakan satu asas',b**k+' = '+p(b,k)),
    s('Multiply the entire second index by '+k,'Darab seluruh indeks kedua dengan '+k,pow(b**k,'x−'+n)+' = '+pow(b,k+'(x−'+n+')')),
    s('Add indices, then equate','Tambah indeks, kemudian samakan','x + '+m+' + '+k+'(x − '+n+') = '+h),
    s('Collect the terms in x','Kumpulkan sebutan x',(k+1)+'x = '+h+' − '+m+' + '+k*n),
    s('Divide and check the exponent','Bahagi dan semak indeks','x = '+sign(x)+',   '+sign(x+m)+' + ('+sign(k*(x-n))+') = '+h),
  ],['The multiplier applies to both terms in the brackets. Substituting the result gives index '+h+' on both sides.',
     'Pendarab melibatkan kedua-dua sebutan dalam kurungan. Penggantian memberikan indeks '+h+' pada kedua-dua belah.'])
}
function inverseEq(b,k,m,n) {
  // (b^k)^(x+m) / b^n = 1/b
  const x=(n-1)/k-m
  return exercise(2,solve(frac(pow(b**k,'x+'+m),p(b,n))+' = '+frac(1,b)),single('x',x),
    ['The right side is a reciprocal. Write its index as a negative number before equating indices.',
     'Sebelah kanan ialah salingan. Tulis indeksnya sebagai nombor negatif sebelum menyamakan indeks.'],equalRule,[
      s('Use one base on both sides','Gunakan satu asas pada kedua-dua belah',b**k+' = '+p(b,k)+', '+frac(1,b)+' = '+p(b,-1)),
      s('Subtract the denominator index','Tolak indeks penyebut',k+'(x + '+m+') − '+n+' = −1'),
      s('Isolate the term in x','Asingkan sebutan x',k+'x = '+n+' − 1 − '+k*m),
      s('Divide by the coefficient','Bahagi dengan pekali','x = '+sign(x)),
      s('Check the left index','Semak indeks di sebelah kiri',k+'('+sign(x)+' + '+m+') − '+n+' = −1'),
    ],['A reciprocal of the base has index −1. Zero would give a value of 1 instead.',
       'Salingan asas berindeks −1. Indeks sifar pula menghasilkan nilai 1.'])
}
function quadratic(b,u,v) {
  const k=v-u, h=u*v
  const eq=pow(b,'x²')+' × '+pow(b,k+'x')+' = '+p(b,h)
  return exercise(2,['Find **both values of x** satisfying '+formula(eq)+'. Put the smaller value in **p** and the larger in **q**.',
    'Cari **kedua-dua nilai x** yang memenuhi '+formula(eq)+'. Tulis nilai lebih kecil sebagai **p** dan nilai lebih besar sebagai **q**.'],
    {p:-v,q:u},['Combine the powers first. The indices give a quadratic equation, so look for two roots.',
      'Gabungkan kuasa dahulu. Indeks memberikan persamaan kuadratik, jadi cari dua punca.'],equalRule,[
      s('Add the two indices','Tambah kedua-dua indeks',pow(b,'x²+'+k+'x')+' = '+p(b,h)),
      s('Equate indices and move all terms to the left','Samakan indeks dan pindahkan semua sebutan ke kiri','x² + '+k+'x − '+h+' = 0'),
      s('Find two numbers with product −'+h+' and sum '+k,'Cari dua nombor dengan hasil darab −'+h+' dan hasil tambah '+k,'(x − '+u+')(x + '+v+') = 0'),
      s('Set each factor equal to zero','Samakan setiap faktor dengan sifar','x = '+u+',  x = −'+v),
      s('Check the negative root','Semak punca negatif',v*v+' − '+k*v+' = '+h),
      s('Check the positive root','Semak punca positif',u*u+' + '+k*u+' = '+h),
    ],['Both roots give the required index. Dividing by x or taking just the positive root can lose a solution.',
       'Kedua-dua punca memberikan indeks yang dikehendaki. Mengambil punca positif sahaja menghilangkan satu penyelesaian.'])
}
function simultaneous(b,c,k,x,y) {
  const m=k*x+y,n=x-y
  const first = formula(pow(b**k,'x')+' × '+pow(b,'y')+' = '+p(b,m))
  const second = formula(frac(pow(c,'x'),pow(c,'y'))+' = '+p(c,n))
  return exercise(2,[
    'Find **one pair (x, y)** that satisfies both '+first+' and '+second+'.',
    'Cari **satu pasangan (x, y)** yang memenuhi kedua-dua persamaan '+first+' dan '+second+'.',
  ],{x,y},
    ['Each equation has its own common base. Change each equation into a linear equation in x and y.',
     'Setiap persamaan mempunyai asas sepunya sendiri. Tukar setiap persamaan kepada persamaan linear dalam x dan y.'],
    equalRule,[
      s('Rewrite the first base as a power','Tulis semula asas pertama sebagai kuasa',b**k+' = '+p(b,k)),
      s('Add the indices in the first equation','Tambah indeks dalam persamaan pertama',k+'x + y = '+m),
      s('Subtract the indices in the second equation','Tolak indeks dalam persamaan kedua','x − y = '+sign(n)),
      s('Add the equations to eliminate y','Tambah persamaan untuk menghapuskan y',(k+1)+'x = '+m+' + ('+sign(n)+') = '+(m+n)),
      s('Divide to find x','Bahagi untuk mencari x','x = '+x),
      s('Substitute into the first equation','Gantikan ke dalam persamaan pertama','y = '+m+' − '+k+'('+x+') = '+sign(y)),
      s('Check the second equation','Semak persamaan kedua',x+' − ('+sign(y)+') = '+sign(n)),
    ],['The product in the first equation adds the indices while the quotient in the second equation subtracts them. The pair must satisfy both.',
       'Hasil darab dalam persamaan pertama menambah indeks manakala hasil bahagi dalam persamaan kedua menolak indeks. Pasangan itu mesti memenuhi kedua-duanya.'])
}
function substitute(a,b,m,n) {
  const e=a*m+b*n, expr=pow(2**a,'m')+' × '+pow(2**b,'n')
  const inputs = formula('m = '+sign(m)+', n = '+sign(n))
  return exercise(2,[
    'An app takes the inputs '+inputs+' and returns '+formula(expr)+'. **What is the output?**',
    'Satu aplikasi menerima input '+inputs+' dan mengembalikan '+formula(expr)+'. **Apakah nilai outputnya?**',
  ],value(e<0?'1/'+2**(-e):2**e),
    ['Use powers of 2 and substitute each signed value in brackets.',
     'Gunakan kuasa bagi 2 dan gantikan setiap nilai bertanda dalam kurungan.'],combinedRule,[
      s('Express the bases as powers of 2','Ungkapkan asas sebagai kuasa bagi 2',2**a+' = '+p(2,a)+', '+2**b+' = '+p(2,b)),
      s('Combine the two powers','Gabungkan kedua-dua kuasa',pow(2,a+'m+'+b+'n')),
      s('Substitute before simplifying the signs','Gantikan sebelum meringkaskan tanda',a+'('+sign(m)+') + '+b+'('+sign(n)+') = '+sign(e)),
      s('Evaluate the resulting power','Hitung kuasa yang terhasil',p(2,e)+' = '+(e<0?frac(1,2**(-e)):2**e)),
    ],['The signed exponent multiplies the power of the base. A negative final index calls for a reciprocal.',
       'Indeks bertanda mendarab kuasa asas. Indeks akhir yang negatif memerlukan salingan.'])
}
function growth(start,base,end) {
  const total=start*base**end
  return exercise(2,[
    'This lab log tracks a cell culture that grows by a **constant multiplier** each round. In which round n does it reach **'+total+' cells**?',
    'Jadual ini merekodkan kultur sel yang bertambah dengan **faktor pendaraban tetap** pada setiap pusingan. Pada pusingan n yang manakah bilangannya mencapai **'+total+' sel**?',
  ],
    single('n',end),['Find the multiplier between consecutive cell counts. The initial count is a factor, not an extra round.',
      'Cari faktor pendaraban antara bilangan sel yang berturutan. Bilangan awal ialah faktor, bukan pusingan tambahan.'],start+' × '+pow(base,'n')+' = '+total,[
      s('Divide consecutive counts','Bahagi bilangan berturutan',start*base+' ÷ '+start+' = '+base),
      s('Write the number after n rounds','Tulis bilangan selepas n pusingan',start+' × '+pow(base,'n')+' = '+total),
      s('Divide out the initial count','Bahagi dengan bilangan awal',pow(base,'n')+' = '+total/start),
      s('Write both sides with the same base','Tulis kedua-dua belah dengan asas sama',pow(base,'n')+' = '+p(base,end)),
      s('Read the number of rounds','Baca bilangan pusingan','n = '+end),
    ],['Round zero already contains '+start+' cells. Only the growth factor is raised to the power n.',
       'Pusingan sifar sudah mempunyai '+start+' sel. Hanya faktor pertumbuhan dikuasakan dengan n.'],
    table([['Round','Pusingan'],'0','1','2','n'],[['Cells','Sel'],String(start),String(start*base),String(start*base**2),String(total)]))
}
function radical(b,c) {
  const expr=frac('√('+b*b*c+') × √('+c+')',p(c,2))
  return exercise(2,calc(expr),value(b+'/'+c),['Look for a square factor under the first radical. The two remaining square roots can be paired.',
    'Cari faktor kuasa dua di bawah tanda punca pertama. Dua punca kuasa dua yang tinggal boleh dipasangkan.'],
    '√(a²b) = a√(b)   (a, b > 0)',[
      s('Separate the square factor','Asingkan faktor kuasa dua',b*b*c+' = '+p(b,2)+' × '+c),
      s('Take the square root of the square factor','Cari punca kuasa dua bagi faktor kuasa dua','√('+b*b*c+') = '+b+'√('+c+')'),
      s('Multiply the two equal roots','Darab dua punca yang sama',b+'√('+c+') × √('+c+') = '+b*c),
      s('Cancel the common factor','Batalkan faktor sepunya',frac(b*c,c*c)+' = '+frac(b,c)),
    ],['Two identical square roots multiply to the radicand. Adding the roots would change the operation.',
       'Hasil darab dua punca kuasa dua yang sama ialah nombor di bawah tanda punca. Jangan tambah kedua-dua punca.'])
}
const mixed=[
  substitute(3,2,4,-5),linear(2,2,3,2,8),inverseEq(3,2,4,5),
  radical(5,3),linear(3,3,1,2,11),substitute(4,3,-3,2),
  exercise(2,[
    'Mei says `81^{a} × 32^{b} ÷ 9` is greater than 1. **Check her claim** by finding the exact value for `a = {3}/{4}` and `b = {−2}/{5}`.',
    'Mei mengatakan `81^{a} × 32^{b} ÷ 9` lebih besar daripada 1. **Semak dakwaannya** dengan mencari nilai tepat bagi `a = {3}/{4}` dan `b = {−2}/{5}`.',
  ],value('3/4'),
    ['Use the denominator of each index to identify the root. Keep the negative sign on b.',
     'Gunakan penyebut setiap indeks untuk mengenal pasti punca. Kekalkan tanda negatif pada b.'],rootRule,[
      s('Identify the perfect powers','Kenal pasti kuasa sempurna','81 = 3⁴, 32 = 2⁵'),
      s('Multiply by the given indices','Darab dengan indeks yang diberi','3³ × 2⁻² ÷ 9'),
      s('Convert the negative power','Tukar kuasa negatif','27 × {1}/{4} ÷ 9'),
      s('Cancel the factor of 9','Batalkan faktor 9','{27}/{36} = {3}/{4}'),
    ],['Mei’s claim fails because 3/4 is less than 1. The negative index turns the power of 32 into 1/4.',
       'Dakwaan Mei salah kerana 3/4 kurang daripada 1. Indeks negatif menukarkan kuasa bagi 32 kepada 1/4.']),
  inverseEq(2,3,5,4),exercise(2,[
    'In a puzzle game, you start with **6 points**. Each upgrade triples your entire score. **How many upgrades** take you to **1,458 points**?',
    'Dalam permainan teka-teki, kamu bermula dengan **6 mata**. Setiap naik taraf menjadikan skor kamu tiga kali ganda. **Berapakah bilangan naik taraf** untuk mencapai **1,458 mata**?',
  ],single('n',5),[
    'Divide the target score by the starting score. Then ask how often you must multiply by 3.',
    'Bahagi skor sasaran dengan skor awal. Kemudian tentukan bilangan kali kamu perlu mendarab dengan 3.',
  ],'6 × 3^{n} = 1458',[
    s('Model the score after n upgrades','Wakilkan skor selepas n naik taraf','6 × 3^{n} = 1458'),
    s('Remove the starting factor of 6','Bahagi kedua-dua belah dengan faktor awal 6','3^{n} = 1458 ÷ 6 = 243'),
    s('Factor the multiplier to count the upgrades','Faktorkan faktor pendaraban untuk mengira naik taraf','243 = 3 × 3 × 3 × 3 × 3 = 3⁵'),
  ],['The first 6 points are already there at upgrade zero. Each later upgrade contributes one factor of 3.',
     'Enam mata awal sudah ada sebelum sebarang naik taraf. Setiap naik taraf berikutnya menyumbang satu faktor 3.']),quadratic(2,2,5),simultaneous(3,2,2,4,3),
  exercise(2,['A square has **area** `2^{3x+1}` cm² and **side length** `4^{x−1}` cm. Find **x**.',
    'Sebuah segi empat sama mempunyai **luas** `2^{3x+1}` cm² dan **panjang sisi** `4^{x−1}` cm. Cari **x**.'],
    single('x',5),['Square the whole side length first. Then express the area using base 2.',
    'Kuasa duakan seluruh panjang sisi dahulu. Kemudian ungkapkan luas menggunakan asas 2.'],'A = s²',[
      s('Square the side length','Kuasa duakan panjang sisi','(4^{x−1})² = 4^{2x−2}'),
      s('Change the base to 2','Tukar asas kepada 2','4^{2x−2} = 2^{4x−4}'),
      s('Equate the two area indices','Samakan kedua-dua indeks luas','3x + 1 = 4x − 4'),
      s('Collect like terms','Kumpulkan sebutan serupa','x = 1 + 4 = 5'),
      s('Check both exponents','Semak kedua-dua indeks','3(5) + 1 = 4(5) − 4 = 16'),
    ],['A square’s area is its side squared. Equating its side directly to its area misses a factor of two in the index.',
       'Luas segi empat sama ialah kuasa dua panjang sisinya. Menyamakan sisi dengan luas secara terus mengabaikan faktor dua pada indeks.']),
  quadratic(5,3,7),simultaneous(2,5,3,2,4),simultaneous(5,3,2,3,-2),
]

// End-of-chapter exercises deliberately mix representations and strategies.
const challenge = (expr, fields, guide, rule, lines, why) =>
  exercise(2,expr,fields,guide,rule,lines.map(line=>s(...line)),why)
const simplify = (expr,form,fields) => [
  '**Simplify** '+formula(expr)+' to '+formula(form)+'. Find **'+fields+'**.',
  '**Permudahkan** '+formula(expr)+' kepada '+formula(form)+'. Cari **'+fields+'**.',
]
const distribute = ['Work out the power of each factor before you combine terms with the same base.',
  'Cari kuasa setiap faktor sebelum menggabungkan sebutan dengan asas yang sama.']
const radicalRule='√(a) = a^{{1}/{2}}'
const mastery = [
  challenge(simplify('√(x⁷) × √(x) ÷ x⁻²','x^{k}','k'),single('k',6),
    ['For positive x, replace both square roots with powers of x.','Bagi x positif, tukar kedua-dua punca kuasa dua kepada kuasa bagi x.'],radicalRule,[
      ['Halve each index under a square root','Bahagi dua setiap indeks di bawah punca kuasa dua','x^{{7}/{2}} × x^{{1}/{2}} ÷ x⁻²'],
      ['Add the fractional indices','Tambah indeks pecahan','{7}/{2} + {1}/{2} = 4'],
      ['Subtract the negative index','Tolak indeks negatif','k = 4 − (−2) = 6'],
    ],['Dividing by the reciprocal of x² has the same effect as multiplying by x².',
       'Membahagi dengan salingan x² sama dengan mendarab dengan x².']),
  challenge(calc('{√(48) × √(27)}/{2⁻² × 3³}'),value('16/3'),
    ['Factor a perfect square from each root. The two remaining roots match.',
     'Keluarkan faktor kuasa dua sempurna daripada setiap punca. Kedua-dua punca yang tinggal adalah sama.'],radicalRule,[
      ['Separate the square factors','Asingkan faktor kuasa dua','√(48) = 4√(3),  √(27) = 3√(3)'],
      ['Multiply the numerator','Darab pengangka','4 × 3 × 3 = 36'],
      ['Evaluate the denominator','Hitung penyebut','2⁻² × 3³ = {27}/{4}'],
      ['Invert the divisor and reduce','Songsangkan pembahagi dan ringkaskan','36 × {4}/{27} = {16}/{3}'],
    ],['The two square roots of 3 give a factor of 3. Dividing by 27/4 multiplies by 4/27.',
       'Kedua-dua punca kuasa dua bagi 3 menghasilkan faktor 3. Bahagi dengan 27/4 bermaksud darab dengan 4/27.']),
  challenge(simplify('{(2x²y⁻¹)³ × (3x⁻¹y²)²}/{6xy⁴}','{Ax^{r}}/{y^{s}}','A, r, s'),{A:12,r:3,s:3},distribute,combinedRule,[
    ['Expand the cube','Kembangkan kuasa tiga','(2x²y⁻¹)³ = 8x⁶y⁻³'],
    ['Expand the square','Kembangkan kuasa dua','(3x⁻¹y²)² = 9x⁻²y⁴'],
    ['Collect factors in the numerator','Kumpulkan faktor pada pengangka','8 × 9 × x^{6−2}y^{−3+4} = 72x⁴y'],
    ['Divide by the lower term','Bahagi dengan sebutan penyebut','{72x⁴y}/{6xy⁴} = 12x³y⁻³'],
    ['Use positive indices','Gunakan indeks positif','{12x³}/{y³}'],
  ],algebraWhy),
  challenge(calc('{(2⁸ × 3⁴)^{{3}/{4}}}/{(2⁶ × 3⁹)^{{1}/{3}}}'),value(16),distribute,combinedRule,[
    ['Apply three quarters to each upper index','Darab setiap indeks atas dengan tiga perempat','2^{8 × {3}/{4}} × 3^{4 × {3}/{4}}'],
    ['Apply one third to each lower index','Darab setiap indeks bawah dengan satu pertiga','2^{6 × {1}/{3}} × 3^{9 × {1}/{3}}'],
    ['Cancel the powers of 3','Batalkan kuasa bagi 3','{2⁶ × 3³}/{2² × 3³} = 2⁴'],
    ['Evaluate the remaining power','Hitung kuasa yang tinggal','2⁴ = 16'],
  ],['The common power of 3 cancels to 1. Only the power of 2 remains.','Kuasa sepunya bagi 3 dibatalkan menjadi 1. Hanya kuasa bagi 2 yang tinggal.']),
  challenge(solve('8^{2x−1} = 4^{x+2}'),single('x','7/4'),sameBase,equalRule,[
    ['Use base 2','Gunakan asas 2','2^{3(2x−1)} = 2^{2(x+2)}'],
    ['Expand both indices','Kembangkan kedua-dua indeks','6x − 3 = 2x + 4'],
    ['Collect the x terms','Kumpulkan sebutan x','4x = 7'],
    ['Keep the exact fraction','Kekalkan pecahan tepat','x = {7}/{4}'],
    ['Check both indices','Semak kedua-dua indeks','6({7}/{4}) − 3 = 2({7}/{4}) + 4 = {15}/{2}'],
  ],['Both sides have base 2, so the exponents agree even though x is a fraction.',
     'Kedua-dua belah berasas 2. Indeks adalah sama walaupun x ialah pecahan.']),
  challenge(solve('({1}/{9})^{x−1} = 27^{x+2}'),single('x','-4/5'),sameBase,equalRule,[
    ['Write the reciprocal as a negative power','Tulis salingan sebagai kuasa negatif','{1}/{9} = 3⁻²,  27 = 3³'],
    ['Multiply each entire index','Darab setiap indeks dalam kurungan','−2(x − 1) = 3(x + 2)'],
    ['Expand the negative bracket carefully','Kembangkan kurungan negatif dengan teliti','−2x + 2 = 3x + 6'],
    ['Solve the linear equation','Selesaikan persamaan linear','−5x = 4 ⇒ x = {−4}/{5}'],
  ],['Multiplying −2 by −1 gives +2. A sign error here changes the solution.',
     'Hasil darab −2 dengan −1 ialah +2. Kesilapan tanda mengubah penyelesaian.']),
  challenge(calc('({16^{{3}/{4}} × 25^{{−1}/{2}}}/{8^{{2}/{3}}})⁻²'),value('25/4'),rootGuide,rootRule,[
    ['Evaluate the upper powers','Hitung kuasa pada pengangka','16^{{3}/{4}} = 8,  25^{{−1}/{2}} = {1}/{5}'],
    ['Evaluate the lower power','Hitung kuasa pada penyebut','8^{{2}/{3}} = 2² = 4'],
    ['Simplify the whole base','Permudahkan seluruh asas','{8 × {1}/{5}}/{4} = {2}/{5}'],
    ['Invert before squaring','Songsangkan sebelum mengkuasa duakan','({5}/{2})² = {25}/{4}'],
  ],['The outer −2 acts on the reduced fraction, so both 2 and 5 change places before squaring.',
     'Indeks luar −2 melibatkan seluruh pecahan. Tukar tempat 2 dan 5 sebelum mengkuasa duakan.']),
  challenge(['For **positive x and y**, write `{√(x⁵y³) × (x²y⁴)^{{1}/{2}}}/{x⁻¹y²}` as `x^{r}y^{s}`. Find **r and s**.',
    'Bagi **x dan y positif**, tulis `{√(x⁵y³) × (x²y⁴)^{{1}/{2}}}/{x⁻¹y²}` sebagai `x^{r}y^{s}`. Cari **r dan s**.'],
    {r:'9/2',s:'3/2'},distribute,radicalRule,[
      ['Write the first root as powers','Tulis punca pertama dalam bentuk indeks','x^{{5}/{2}}y^{{3}/{2}}'],
      ['Halve both indices in the second factor','Bahagi dua kedua-dua indeks dalam faktor kedua','(x²y⁴)^{{1}/{2}} = xy²'],
      ['Collect all powers of x','Kumpulkan semua kuasa x','r = {5}/{2} + 1 − (−1) = {9}/{2}'],
      ['Collect all powers of y','Kumpulkan semua kuasa y','s = {3}/{2} + 2 − 2 = {3}/{2}'],
    ],['The two y² factors cancel. The x⁻¹ in the denominator contributes +1 to the index of x.',
       'Kedua-dua faktor y² dibatalkan. Sebutan x⁻¹ pada penyebut menambah 1 kepada indeks x.']),
  challenge(['Given `a = −2` and `b = 3`, **evaluate** `{64^{a/b} × 16^{b/2}}/{8^{a+1}}`.',
    'Diberi `a = −2` dan `b = 3`, **nilaikan** `{64^{a/b} × 16^{b/2}}/{8^{a+1}}`.'],value(32),sameBase,combinedRule,[
      ['Substitute into each index','Gantikan nilai dalam setiap indeks','a/b = {−2}/{3}, b/2 = {3}/{2}, a + 1 = −1'],
      ['Write all bases as powers of 2','Tulis semua asas sebagai kuasa bagi 2','{(2⁶)^{{−2}/{3}} × (2⁴)^{{3}/{2}}}/{(2³)⁻¹}'],
      ['Multiply each pair of indices','Darab setiap pasangan indeks','{2⁻⁴ × 2⁶}/{2⁻³}'],
      ['Subtract the negative denominator index','Tolak indeks negatif penyebut','2^{−4+6−(−3)} = 2⁵ = 32'],
    ],['The last term contributes +3 because it divides the whole numerator.','Sebutan terakhir menyumbang +3 kerana seluruh pengangka dibahagi dengan sebutan itu.']),
  challenge(['Given `2^{x} = 5`, **evaluate** `{8^{x+1}}/{4^{x−1}}` without finding x.',
    'Diberi `2^{x} = 5`, **nilaikan** `{8^{x+1}}/{4^{x−1}}` tanpa mencari x.'],value(160),sameBase,quotientRule,[
      ['Express both powers using base 2','Ungkapkan kedua-dua kuasa menggunakan asas 2','{2^{3x+3}}/{2^{2x−2}}'],
      ['Subtract the entire lower index','Tolak seluruh indeks bawah','3x + 3 − (2x − 2) = x + 5'],
      ['Split the power to expose the given value','Pisahkan kuasa untuk menggunakan nilai diberi','2^{x+5} = 2^{x} × 2⁵'],
      ['Substitute the known power','Gantikan kuasa yang diketahui','5 × 32 = 160'],
    ],['The value of the power is enough. Substituting 5 for x itself would change the equation.',
       'Nilai kuasa sudah mencukupi. Menggantikan x dengan 5 akan mengubah persamaan.']),
  challenge(['**Solve simultaneously** `4^{x+1} × 2^{y} = 128` and `27^{x} ÷ 9^{y} = 81`.',
    '**Selesaikan serentak** `4^{x+1} × 2^{y} = 128` dan `27^{x} ÷ 9^{y} = 81`.'],{x:2,y:1},sameBase,equalRule,[
      ['Use base 2 in the first equation','Gunakan asas 2 dalam persamaan pertama','2(x + 1) + y = 7'],
      ['Use base 3 in the second equation','Gunakan asas 3 dalam persamaan kedua','3x − 2y = 4'],
      ['Double the reduced first equation','Gandakan persamaan pertama yang diringkaskan','4x + 2y = 10'],
      ['Add to eliminate y','Tambah untuk menghapuskan y','7x = 14 ⇒ x = 2'],
      ['Substitute into the first equation','Gantikan ke dalam persamaan pertama','y = 5 − 2(2) = 1'],
    ],['Check the second equation. The left side is 3⁶ ÷ 3², which equals 81.',
       'Semak persamaan kedua. Sebelah kiri ialah 3⁶ ÷ 3², bersamaan dengan 81.']),
  challenge(['Find **both roots** of `{4^{x²}}/{8^{2x}} = 256`. Let p be the smaller root and q the larger root.',
    'Cari **kedua-dua punca** bagi `{4^{x²}}/{8^{2x}} = 256`. Tulis yang lebih kecil sebagai p dan yang lebih besar sebagai q.'],{p:-1,q:4},sameBase,equalRule,[
      ['Write the quotient in base 2','Tulis hasil bahagi dalam asas 2','2^{2x²−6x} = 2⁸'],
      ['Equate indices and divide by 2','Samakan indeks dan bahagi dengan 2','x² − 3x = 4'],
      ['Move 4 to the left and factorise','Pindahkan 4 ke kiri dan faktorkan','(x − 4)(x + 1) = 0'],
      ['Find both roots','Cari kedua-dua punca','x = −1,  x = 4'],
      ['Check each index','Semak setiap indeks','2 + 6 = 8,  32 − 24 = 8'],
    ],['Both roots give index 8. A negative value of x is allowed because the base is positive.',
       'Kedua-dua punca memberikan indeks 8. Nilai x negatif dibenarkan kerana asas positif.']),
  challenge(['A cube has **volume** `27x⁶y⁹` cm³, where `x,y > 0`. Write its **total surface area** as `Ax^{r}y^{s}` cm². Find A, r and s.',
    'Sebuah kubus mempunyai **isi padu** `27x⁶y⁹` cm³ dengan `x,y > 0`. Tulis **jumlah luas permukaan** sebagai `Ax^{r}y^{s}` cm². Cari A, r dan s.'],
    {A:54,r:4,s:6},['Find the edge from the volume. Square the edge for one face before counting all the faces.',
    'Cari panjang tepi daripada isi padu. Kuasa duakan panjang tepi untuk satu muka sebelum mengira semua muka.'],'V = l³, A = 6l²',[
      ['Express the volume as a cube','Ungkapkan isi padu sebagai kuasa tiga','27x⁶y⁹ = (3x²y³)³'],
      ['Take the cube root','Cari punca kuasa tiga','l = 3x²y³'],
      ['Square to find the area of one face','Kuasa duakan untuk mencari luas satu muka','l² = 9x⁴y⁶'],
      ['Multiply by six equal faces','Darab dengan enam muka yang sama','6 × 9x⁴y⁶ = 54x⁴y⁶'],
    ],['Squaring the volume would square the wrong quantity. Start with the edge length.',
       'Mengkuasa duakan isi padu menggunakan kuantiti yang salah. Mulakan dengan panjang tepi.']),
  challenge(['**Solve for x** if `5^{x+2} − 5^{x} = 600`.','**Cari nilai x** jika `5^{x+2} − 5^{x} = 600`.'],single('x',2),
    ['Subtraction separates two terms. Look for a common factor before using the laws of indices.',
     'Penolakan memisahkan dua sebutan. Cari faktor sepunya dahulu sebelum menggunakan hukum indeks.'],'a^{m+n} = aᵐ × aⁿ',[
      ['Split the first power','Pisahkan kuasa pertama','5^{x} × 25 − 5^{x} = 600'],
      ['Factor out the common power','Keluarkan faktor kuasa sepunya','5^{x}(25 − 1) = 600'],
      ['Divide by 24','Bahagi dengan 24','5^{x} = 600 ÷ 24 = 25'],
      ['Match the indices','Padankan indeks','5^{x} = 5² ⇒ x = 2'],
    ],['Subtracting exponents works for division of powers. Here the terms are subtracted, so factorise first.',
       'Indeks ditolak apabila kuasa dibahagi. Di sini sebutan ditolak, maka faktorkan dahulu.']),
  challenge(['A sample **halves every 3 hours**. Its mass falls from 640 g to 5 g. Find the elapsed time in **hours**.',
    'Jisim sampel **menjadi separuh setiap 3 jam**. Jisimnya turun daripada 640 g kepada 5 g. Cari tempoh dalam **jam**.'],value(21),
    ['Let n count the number of halvings. Convert to hours only at the end.',
     'Biarkan n mewakili bilangan kali jisim menjadi separuh. Tukar kepada jam pada akhir pengiraan.'],'M = 640 × ({1}/{2})^{n}',[
      ['Divide the remaining mass by the initial mass','Bahagi jisim akhir dengan jisim awal','({1}/{2})^{n} = {5}/{640} = {1}/{128}'],
      ['Write both sides with base 2','Tulis kedua-dua belah dengan asas 2','2^{−n} = 2⁻⁷'],
      ['Count the intervals','Cari bilangan selang','−n = −7 ⇒ n = 7'],
      ['Convert the intervals to hours','Tukar selang kepada jam','7 × 3 = 21'],
    ],['Seven is the number of intervals. Each interval lasts three hours.',
       'Tujuh ialah bilangan selang. Setiap selang mengambil masa tiga jam.']),
]

// A separate whole-chapter paper. Distractors reflect errors in sign,
// reciprocals, base conversion and applying the power only to a variable.
const paper=[
  objective(signed(3,4),'0','−162','81'),
  objective(expand(-2,3,'x'),'A = −2, k = 3','A = 8, k = 3','A = −6, k = 3'),
  objective(matchBase('0.5',5,'0.03125',['0.25','0.125','0.0625','0.03125']),'k = 4','k = 6','k = 3'),
  objective(mixedNumber(1,2,3,3),frac(125,27),frac('−25',9),frac('−27',125)),
  objective(comparePowers(2,4,3),'32','−16','8'),
  objective(factorPower(2,3,3),'r = 5, s = 6','r = 2, s = 9','r = 6, s = 3'),
  objective(common(2,3,4,7,2,3),'r = 10','r = 25','r = 5'),
  objective(cancel(2,7,3,4,5),'0','4','1'),
  objective(rootProduct(3,3,-2,2,4,3,'×'),frac('−8',9),frac(9,8),'72'),
  objective(zeroMix(3,3,5),'3',frac(4,3),'−2'),
  objective(substitute(2,3,3,-3),'8',frac('−1',8),'1'),
  objective(inverseEq(2,2,3,9),'x = 2','x = −1','x = 3'),
  objective(growth(4,2,7),'n = 6','n = 8','n = 9'),
  objective(simultaneous(2,3,2,5,2),'x = 2, y = 5','x = 3, y = 6','x = 4, y = 4'),
]

// Each row contains three tempting mistakes, in the same variable order
// as the worked answer. Keep each group with its 15-question subtopic set.
function practiceSet(items, alternatives) {
  return items.map((item, i) => {
    const labels = Object.keys(item.fields)
    const choices = alternatives[i].map(choice => {
      const values = Array.isArray(choice) ? choice : [choice]
      return asAnswer(Object.fromEntries(labels.map((key,j) => [key, values[j]])))
    })
    return objective(item, ...choices)
  })
}

const practice = [
  practiceSet(notation, [
    [[27,3], [-9,3], [-27,1]],
    [0, -512, 256],
    [3, -5, 6],
    ['27/125', '-9/25', '-125/27'],
    [3, 5, 8],
    [[8,4], [16,1], [2,4]],
    ['27/8', '-9/4', '-3/8'],
    [36, 9, 12],
    [-135, 135, -108],
    [2, 8, 3],
    ['32/243', '-10/15', '-243/32'],
    [4, -2, -8],
    ['-49/9', '25/9', '37/9'],
    ['0.024', '-0.104', '0.104'],
    [[8,6], [7,9], [10,8]],
  ]),
  practiceSet(products, [
    [[8,7,7], [15,12,10], [15,7,10]],
    [[4,13,10], [18,5,6], [4,5,4]],
    [[24,11,10], [-6,11,10], [-24,11,6]],
    [[7,5], [10,1], [5,10]],
    [19, 7, 1],
    [[36,13,9], [72,10,9], [72,13,7]],
    [1, 6, '1/9'],
    [[-4,2,2], [4,1,1], [2,2,2]],
    [[3,8,6], [9,4,3], [9,8,3]],
    [24, 7, 4],
    [[4,22,14], [1,2,2], [4,2,5]],
    [[7,6], [8,12], [12,2]],
    [[3,6,15], [27,2,5], [27,6,5]],
    [0, 7, 49],
    [[3,6,11], [-3,6,19], [-9,6,11]],
  ]),
  practiceSet(roots, [
    ['27/125', '-125/27', '25/9'],
    [5, '6/5', 4],
    ['4/27', 108, '9/4'],
    ['125/8', '8/25', '4/125'],
    [[3,10,10], [9,5,5], [9,2,6]],
    ['25/8', '1/200', '8/5'],
    ['256/2401', '-2401/256', '49/16'],
    [[3,2,4], [27,6,9], [27,2,9]],
    ['27/16', 432, '4/27'],
    [[2,18,21], [8,6,7], [8,6,9]],
    ['32/27', '27/32', '1/216'],
    [7, '8/7', 6],
    [[2,6,3], [4,8,6], [4,2,3]],
    ['9/25', '1/225', '5/3'],
    [[9,5,8], [3,10,16], [9,6,4]],
  ]),
  practiceSet(mixed, [
    ['1/4', 2, 16],
    ['7/3', '9/2', 2],
    [-1, 2, -4],
    ['5/9', 5, '3/5'],
    [3, '11/4', 5],
    [64, '1/8', '1/4'],
    [12, '1/12', '27/4'],
    [-3, 4, -2],
    [4, 6, 7],
    [[-2,5], [-5,-2], [2,5]],
    [[3,4], [5,1], [6,5]],
    [-3, 3, 1],
    [[-3,7], [-7,-3], [3,7]],
    [[4,2], [3,1], [1,3]],
    [[-2,3], [2,0], [4,-1]],
  ]),
  practiceSet(mastery, [
    [2, 4, 10],
    ['4/3', '1/3', '16/9'],
    [[6,3,3], [12,5,3], [12,3,5]],
    [4, 64, '1/16'],
    ['5/4', '7/8', '1/4'],
    ['4/5', '-8/5', '-4'],
    ['4/25', '5/2', '-25/4'],
    [['5/2','3/2'], ['9/2','7/2'], ['7/2','3/2']],
    [2, 8, 512],
    [10, 40, 80],
    [[1,3], [3,-1], [2,3]],
    [[-4,1], [-1,3], [1,4]],
    [[9,4,6], [54,2,3], [18,4,6]],
    [1, 3, 4],
    [7, 18, 24],
  ]),
]

export const { questions: MT3C1_QUESTIONS, sets: MT3C1_SETS, practiceQids: MT3C1_PRACTICE_QIDS } =
  poolsFor(1, paper, ...practice)

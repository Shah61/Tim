import { L } from '../../dsl.js'
import { power, step, poolsFor } from './shared.js'

const frac = (a, b) => '{'+a+'}/{'+b+'}'
const raised = (a, n) => a+'^{'+n+'}'
const repeat = (base, count) => Array(count).fill(base).join(' × ')
const root = (n, a) => (n === 2 ? '' : power('', n))+'√('+a+')'
const eq = (en, ms, expr) => [en+' `'+expr+'`', ms+' `'+expr+'`']
const choosePower = ['Choose the equivalent power.', 'Pilih kuasa yang setara.']
const evaluate = ['Find the exact value.', 'Cari nilai tepat.']
const rule = 'aⁿ = a × … × a'
const law = (prompt, options, guide, rule, work, why) => ({
  prefix: 'm3c1l', sp: 2, tag: 'refresh', prompt, options, guide, rule,
  hints: [guide, eq(work[0].label.en+'.', work[0].label.ms+'.', work[0].expr)],
  work, why,
})
const notation = (...args) => ({...law(...args), sp: 1})
const level = (en, ms, questions) => ({label: L(en, ms), questions})

const levels = [
  level('Count the factors', 'Kira faktor', [['5',3],['(−4)',4],['y',5],['(0.3)',4],['('+frac(3,8)+')',3]].map(([base,n]) =>
    notation(eq('Write in **index form**.', 'Tulis dalam **bentuk indeks**.',repeat(base,n)),
      [power(base,n),power(base,n-1),power(base,n+1),power(base,2*n)],
      ['Point to one whole factor at a time. Start counting with the first factor.', 'Tunjukkan satu faktor lengkap pada satu masa. Mula mengira daripada faktor pertama.'],rule,[
        step('Identify one whole factor','Kenal pasti satu faktor lengkap',base),
        step('Count every copy of that factor','Kira setiap salinan faktor itu',repeat(base,n)),
        step('Write the count as the index','Tulis bilangan itu sebagai indeks',power(base,n)),
      ],eq('There are '+n+' identical factors, so the index is '+n+'. The entire factor is the base.',
            'Terdapat '+n+' faktor yang sama, jadi indeksnya '+n+'. Seluruh faktor ialah asas.',power(base,n))))),
  level('Read and expand a power', 'Baca dan kembangkan kuasa', [['(−6)',3],['w',4],['(1.4)',3],['('+frac('−3',7)+')',4],['(2t)',3]].map(([base,n],i) =>
    notation(eq(i%2===0?'Choose the **base** and **index**.':'Choose the **repeated multiplication**.',
                i%2===0?'Pilih **asas** dan **indeks**.':'Pilih **pendaraban berulang**.',power(base,n)),
      i%2===0?[base+', '+n,n+', '+base,base+', '+(n-1),base+', '+(n+1)]:
        [repeat(base,n),repeat(base,n-1),repeat(base,n+1),base+' × '+n],
      ['The base is the whole factor. The raised number tells you how many times to write it.', 'Asas ialah faktor lengkap. Nombor di atas menunjukkan berapa kali faktor itu ditulis.'],rule,[
        step('Read the base','Baca asas',base),
        step('Read the raised index','Baca indeks di atas',String(n)),
        step('Expand the power','Kembangkan kuasa',power(base,n)+' = '+repeat(base,n)),
      ],['Each copy uses the same base, including anything inside its brackets.', 'Setiap salinan menggunakan asas yang sama, termasuk semua yang berada di dalam kurungannya.']))),
  level('Write a number as a power', 'Tulis nombor sebagai kuasa', [['3',5,'243'],['(−5)',3,'−125'],['(0.4)',3,'0.064'],['('+frac(3,7)+')',3,frac(27,343)],['4',4,'256']].map(([base,n,total]) =>
    notation(eq('Use the **given base**. Choose the power equal to the number on the left.','Gunakan **asas yang diberi**. Pilih kuasa yang sama dengan nombor di sebelah kiri.',total+' = '+raised(base,'k')),
      [power(base,n),power(base,n-1),power(base,n+1),power(base,2*n)],
      ['Build the value one factor at a time using the stated base.', 'Bina nilai satu faktor pada satu masa menggunakan asas yang diberi.'],rule,[
        step('Start with two copies of the base','Mulakan dengan dua salinan asas',repeat(base,2)),
        step('Continue until you reach the target','Teruskan sehingga mencapai nilai sasaran',repeat(base,n)+' = '+total),
        step('Count the factors','Kira faktor',total+' = '+power(base,n)),
      ],['Different bases can sometimes produce the same value. Use the base given in the question.', 'Asas yang berbeza kadangkala memberikan nilai yang sama. Gunakan asas yang diberi dalam soalan.']))),
  level('Evaluate a power', 'Nilaikan kuasa', [
    ['7',3,'343',['21','49','2401']],['(−6)',3,'−216',['216','−18','−36']],
    ['(−0.4)',4,'0.0256',['−0.0256','0.064','0.16']],['('+frac('−3',8)+')',3,frac('−27',512),[frac(27,512),frac('−9',64),frac('−27',8)]],
    ['(−1 '+frac(1,3)+')',3,frac('−64',27),[frac(64,27),frac('−16',9),frac('−1',27)],'('+frac('−4',3)+')'],
  ].map(([base,n,total,wrong,converted]) =>
    notation(eq(...evaluate,power(base,n)),[total,...wrong],
      ['Expand the whole base into equal factors. Watch the sign and convert a mixed number to a fraction first.',
       'Kembangkan seluruh asas menjadi faktor yang sama. Perhatikan tanda dan tukar nombor bercampur kepada pecahan terlebih dahulu.'],rule,[
        step('Identify the factor to repeat','Kenal pasti faktor yang diulang',converted ? base+' = '+converted : base),
        step('Write the repeated multiplication','Tulis pendaraban berulang',repeat(converted || base,n)),
        step('Multiply the factors','Darab semua faktor',power(base,n)+' = '+total),
      ],['The brackets keep the sign and all parts of the base together.', 'Kurungan mengekalkan tanda dan semua bahagian asas sebagai satu faktor.']))),
  ...[
    ['Multiply powers', 'Darab kuasa','×', (m,n)=>m+n, 'aᵐ × aⁿ = a^{m+n}',
      ['Join the two groups of equal factors.','Gabungkan kedua-dua kumpulan faktor yang sama.']],
    ['Divide powers', 'Bahagi kuasa','÷', (m,n)=>m-n, 'aᵐ ÷ aⁿ = a^{m−n}',
      ['Cancel one matching factor from each side of the fraction bar.','Batalkan satu faktor yang sepadan daripada pengangka dan penyebut.']],
    ['Raise a power to a power', 'Kuasa bagi kuasa','nested', (m,n)=>m*n, '(aᵐ)ⁿ = a^{mn}',
      ['The outside index tells you how many groups of the inside power to write.','Indeks luar menentukan bilangan kumpulan kuasa di dalam.']],
  ].map(([en,ms,op,calculate,formula,guide])=>level(en,ms,[['3',4,2],['b',5,3],['(0.2)',5,2],['(−2)',6,4],['t',7,3]].map(([base,m,n])=>{
    const nested = op === 'nested'
    const divide = op === '÷'
    const left = power(base,m), right = power(base,n)
    const target = nested ? power('('+left+')',n) : left+' '+op+' '+right
    const result = calculate(m,n)
    const expanded = nested ? repeat('('+left+')',n)
      : divide ? frac(repeat(base,m),repeat(base,n)) : '('+repeat(base,m)+') × ('+repeat(base,n)+')'
    const operation = divide ? '−' : nested ? '×' : '+'
    return law(eq(...choosePower,target),
      [result,result+1,result-1,divide ? m+n : m-n].map(e=>power(base,e)),
      guide,formula,[
        step('Show the groups of factors','Tunjukkan kumpulan faktor',expanded),
        step('Work out the number of factors left','Kira bilangan faktor yang tinggal',m+' '+operation+' '+n+' = '+result),
        step('Write one power with the same base','Tulis satu kuasa dengan asas yang sama',power(base,result)),
      ],eq('The base stays the same. The index is the result of this calculation.',
            'Asas kekal sama. Indeks ialah hasil pengiraan ini.',m+' '+operation+' '+n+' = '+result))
  }))),
  level('Power of a product or quotient', 'Kuasa hasil darab atau hasil bahagi', [
    ['3x',2,'9x²',['3x²','6x²','9x'],'3² × x²'],
    ['−2y',3,'−8y³',['8y³','−2y³','−8y'],'(−2)³ × y³'],
    [frac('x',4),2,frac('x²',16),[frac('x²',4),frac('x',16),frac('x²',8)],frac('x²','4²')],
    ['2mn',3,'8m³n³',['2m³n³','8mn³','6m³n³'],'2³ × m³ × n³'],
    [frac('3x','y'),2,frac('9x²','y²'),[frac('3x²','y²'),frac('9x²','y'),frac('9x','y²')],frac('3² × x²','y²')],
  ].map(([base,n,answer,wrong,split])=>law(eq('Choose the **simplified expression**.','Pilih **ungkapan yang dipermudah**.',power('('+base+')',n)),
    [answer,...wrong],['Apply the outside index to every factor in the brackets.','Kenakan indeks luar kepada setiap faktor dalam kurungan.'],
    base.includes('/')?'(a ÷ b)ⁿ = aⁿ ÷ bⁿ':'(ab)ⁿ = aⁿbⁿ',[
      step('Repeat the whole bracket','Ulang seluruh kurungan',repeat('('+base+')',n)),
      step('Raise each factor separately','Kuasakan setiap faktor secara berasingan',split),
      step('Simplify','Permudahkan',answer),
    ],['For a quotient, raise both the numerator and denominator to the power.','Bagi hasil bahagi, kuasakan kedua-dua pengangka dan penyebut.']))),
  level('Zero and negative indices', 'Indeks sifar dan negatif', [
    ['6',0],['(−5)',0],['3',-3],['(−2)',-3],['4',-2],
  ].map(([a,e])=>{
    const base = Number(a.replace(/[()−]/g,c=>c==='−'?'-':''))
    const denominator = base ** -e
    const reciprocal = frac(denominator<0?'−1':'1',Math.abs(denominator))
    return law(eq(...evaluate,power(a,e)),
      e === 0 ? ['1','0',String(Math.abs(base)),String(base**2)] : [reciprocal,String(denominator),frac(denominator<0?'1':'−1',Math.abs(denominator)),frac('1',Math.abs(base))],
      ['Follow what happens as the index goes down by one. Divide by the same base at each step.','Perhatikan apabila indeks berkurang satu. Bahagi dengan asas yang sama pada setiap langkah.'],
      e === 0 ? 'a⁰ = 1, a ≠ 0' : 'a⁻ⁿ = '+frac(1,'aⁿ')+', a ≠ 0',[
        step('Write a power with that base','Tulis kuasa dengan asas itu',e===0?power(a,2)+' ÷ '+power(a,2):power(a,0)+' ÷ '+power(a,-e)),
        step('Subtract the index of the divisor','Tolak indeks pembahagi',e===0?'2 − 2 = 0':'0 − '+(-e)+' = '+e),
        step('Evaluate the quotient','Nilaikan hasil bahagi',power(a,e)+' = '+(e===0?'1':reciprocal)),
      ],e===0?['A non-zero number divided by itself gives 1.','Nombor bukan sifar dibahagi dengan dirinya memberikan 1.']:
        ['A negative index means a reciprocal. The sign of the value still depends on the base and the power.',
         'Indeks negatif bermaksud salingan. Tanda nilai masih bergantung pada asas dan kuasa.'])
  })),
  level('Roots and fractional indices', 'Punca dan indeks pecahan', [[7,2,1],[4,3,1],[3,4,1],[2,5,3],[2,6,5]].map(([a,n,m])=>{
    const v=a**n, answer=a**m
    const expression = m===1 ? root(n,v)+' = '+raised(v,frac(1,n)) : raised(v,frac(m,n))
    return law(eq(...evaluate,expression),[answer,answer+1,answer-1,v],
      ['The lower number in the index tells you which root to take. The upper number tells you the power.', 'Penyebut indeks menentukan jenis punca. Pengangka menentukan kuasa.'],
      raised('a',frac('m','n'))+' = (ⁿ√(a))ᵐ',[
        step('Find the perfect power under the root','Cari kuasa sempurna di bawah tanda punca',v+' = '+power(a,n)),
        step('Take the root','Cari punca',root(n,v)+' = '+a),
        step('Use the numerator as a power','Gunakan pengangka sebagai kuasa',power(a,m)+' = '+answer),
      ],['Take the root first to keep the numbers small.','Cari punca dahulu supaya nombor yang digunakan kecil.'])
  })),
  level('Combine the laws', 'Gabungkan hukum indeks', [[2,4,3],[3,4,2],[4,3,2],[5,3,2],[6,4,3]].map(([b,m,n])=>{
    const e=m-n
    const expression = frac(power('('+power(b,m)+')',2),power(b,m+n))
    return law(eq(...choosePower,expression),[e,e+1,e-1,2*m+m+n].map(i=>power(b,i)),
      ['Simplify the power of a power first. Then subtract the index below the fraction bar.', 'Permudahkan kuasa bagi kuasa dahulu. Kemudian tolak indeks di bawah garis pecahan.'],
      '(aᵐ)ⁿ = a^{mn},  aᵐ ÷ aⁿ = a^{m−n}',[
        step('Multiply the two numerator indices','Darab kedua-dua indeks pengangka',power('('+power(b,m)+')',2)+' = '+power(b,2*m)),
        step('Subtract the entire denominator index','Tolak seluruh indeks penyebut',2*m+' − '+(m+n)+' = '+e),
        step('Keep the original base','Kekalkan asas asal',power(b,e)),
      ],['This expression uses two different rules in order. The brackets tell you where to start.',
        'Ungkapan ini menggunakan dua hukum yang berbeza mengikut turutan. Kurungan menunjukkan langkah pertama.'])
  })),
]

const { questions, practiceQids } = poolsFor(1, [], ...levels.map(({questions}) => questions))
export const INDEX_DRILL_QUESTIONS = questions
let offset = 0
export const INDEX_DRILL_LEVELS = levels.map(({label, questions}, i) => {
  const qids = practiceQids.slice(offset, offset + questions.length)
  offset += questions.length
  return {id: 'indices-level-'+(i+1), number: i+1, label, qids}
})

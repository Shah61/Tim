import { power as p, times, step, table, plot, poolsFor } from './shared.js'

function notation(b, n, ask, shown = false) {
  const product = times(b, n), term = p(b, n), value = b ** n
  const expanded = ask === 'power'
  const given = expanded ? product : term
  const figure = shown ? table([['Quantity', 'Kuantiti'], ['Expression', 'Ungkapan']], ['P', given], ['Q', p(n,b)]) : null
  const x = shown ? 'P' : given
  const questions = {
    power: [`Write **${x}** in **index notation**.`, `Tulis **${x}** dalam **tatatanda indeks**.`],
    base: [`What is the **base** of **${x}**?`, `Apakah **asas** bagi **${x}**?`],
    index: [`What is the **index** of **${x}**?`, `Apakah **indeks** bagi **${x}**?`],
    value: [`Find the **value** of **${x}**.`, `Cari **nilai** bagi **${x}**.`],
    expand: [`Which **product** represents **${x}**?`, `**Hasil darab** manakah yang mewakili **${x}**?`],
  }
  const options = {
    power: [term, p(n,b), p(b,n-1), p(b,n+1)],
    base: [b,n,b*n,value], index: [n,b,b*n,value],
    value: [value,b*n,b+n,b**(n+1)],
    expand: [product,times(b,n+1),times(n,n),`${b} × ${n}`],
  }
  const answer = options[ask][0]
  const work = [
    step('Identify the repeated factor', 'Kenal pasti faktor berulang', [`Base = ${b}`, `Asas = ${b}`]),
    step('Count factors, including the first one', 'Kira faktor termasuk yang pertama', `${product} = ${term}`),
  ]
  if (ask === 'value') {
    for (let k = 2; k <= n; k++) work.push(step('Multiply by the base', 'Darab dengan asas', `${b**(k-1)} × ${b} = ${b**k}`))
  } else if (ask === 'index') work.push(step('Read the raised number', 'Baca nombor di atas', [`Index = ${n}`, `Indeks = ${n}`]))
  return {
    sp: 1, tag: ask === 'value' ? 'advance' : 'refresh', prompt: questions[ask], options: options[ask], figure,
    hints: [['Which number repeats as a factor?', 'Nombor manakah yang berulang sebagai faktor?'],
      [`Write ${given} as equal factors. Count the factors, including the first.`, `Tulis ${given} sebagai faktor yang sama. Kira faktor termasuk yang pertama.`]],
    guide: [`${given} uses equal factors. The base tells us which number repeats and the index tells us how often.`, `${given} melibatkan faktor yang sama. Asas menunjukkan nombor yang berulang dan indeks menunjukkan bilangannya.`],
    rule: ['aⁿ = a × … × a (n factors)', 'aⁿ = a × … × a (n faktor)'], work,
    why: [`${answer} is correct because ${term} contains ${n} factors of ${b}. Multiplying ${b} by ${n} only gives ${b*n}.`, `Jawapannya ${answer} kerana ${term} mempunyai ${n} faktor ${b}. Mendarab ${b} dengan ${n} hanya memberikan ${b*n}.`],
  }
}

function growth(b, n, graph = true) {
  const values = Array.from({ length: n + 1 }, (_, i) => b ** i)
  return {
    sp: 1, figure: graph ? plot(['Round','Pusingan'], ['Cells','Sel'], values, n) :
      table([['Round','Pusingan'], ...values.map((_,i) => String(i))], [['Cells','Sel'], ...values.map((v,i) => i === n ? '?' : String(v))]),
    prompt: [`One cell becomes **${b} cells each round**. Which power of ${b} gives the count after **${n} rounds**?`, `Satu sel menjadi **${b} sel setiap pusingan**. Kuasa ${b} manakah yang memberikan bilangan sel selepas **${n} pusingan**?`],
    options: [p(b,n), p(b,n-1), p(b,n+1), p(b,n+2)],
    hints: [['Start with one cell at round zero.', 'Mula dengan satu sel pada pusingan sifar.'], [`Multiply by ${b} once per round.`, `Darab dengan ${b} sekali setiap pusingan.`]],
    guide: [`Each round contributes one factor of ${b}. Round zero is the starting count.`, `Setiap pusingan menyumbang satu faktor ${b}. Pusingan sifar ialah permulaan.`],
    rule: [`Count = 1 × ${b}ⁿ`, `Bilangan = 1 × ${b}ⁿ`],
    work: [step('Follow the changes in order', 'Ikut perubahan mengikut urutan', values.join(' → ')), step('Write one factor per round','Tulis satu faktor setiap pusingan', times(b,n)), step('Use the round number as the index','Gunakan nombor pusingan sebagai indeks', `${p(b,n)} = ${b**n}`)],
    why: [`The base is ${b} and the index is ${n}. Including round zero as a multiplication would add one extra factor.`, `Asasnya ${b} dan indeksnya ${n}. Jika pusingan sifar dikira sebagai pendaraban, terdapat satu faktor berlebihan.`],
  }
}

function missing(b,n) {
  return {
    sp: 1, prompt: [`Find the **missing index** in **${b}ˣ = ${b**n}**.`, `Cari **indeks yang hilang** dalam **${b}ˣ = ${b**n}**.`],
    options: [n,n+1,n-1,b**(n-1)],
    hints: [['Undo the repeated multiplication.', 'Songsangkan pendaraban berulang.'], [`Divide ${b**n} by ${b} repeatedly until you reach 1.`, `Bahagi ${b**n} dengan ${b} berulang kali sehingga mendapat 1.`]],
    guide: [`We know the base ${b} and the result. Each division removes one factor.`, `Kita tahu asas ${b} dan hasilnya. Setiap pembahagian menyingkirkan satu faktor.`],
    rule: ['aˣ = product of x factors of a', 'aˣ = hasil darab x faktor a'],
    work: [step(`Divide by ${b} each time`, `Bahagi dengan ${b} setiap kali`, Array.from({length:n+1},(_,i)=>b**(n-i)).join(' → ')),
      step('Count the divisions','Kira bilangan pembahagian', `${b**n} = ${p(b,n)}`),step('Match the indices','Padankan indeks', `x = ${n}`)],
    why: [`There are ${n} divisions. Counting the starting value would give one too many.`, `Terdapat ${n} pembahagian. Mengira nilai awal sekali akan melebihkan bilangannya sebanyak satu.`],
  }
}

function law(b,m,n,op,shown = false) {
  const a = p(b,m), c = p(b,n)
  const product = op === '×', quotient = op === '÷'
  const expr = product || quotient ? `${a} ${op} ${c}` : p(`(${a})`,n)
  const sign = product ? '+' : quotient ? '−' : '×'
  const e = product ? m+n : quotient ? m-n : m*n
  const action = product ? ['Add the indices','Tambah indeks'] : quotient ? ['Subtract the divisor’s index','Tolak indeks pembahagi'] : ['Multiply the indices','Darab indeks']
  const guide = product ? ['Both powers have the same base. Joining the products combines their factors.', 'Kedua-dua kuasa mempunyai asas yang sama. Gabungkan faktor dalam kedua-dua hasil darab.']
    : quotient ? ['Each matching factor above and below cancels. Subtract the number removed.', 'Setiap pasangan faktor yang sama pada pengangka dan penyebut boleh dibatalkan. Tolak bilangan yang dibatalkan.']
    : ['The outer index repeats the entire power in brackets.', 'Indeks di luar mengulangi keseluruhan kuasa dalam kurungan.']
  const rule = product ? 'aᵐ × aⁿ = aᵐ⁺ⁿ' : quotient ? 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' : '(aᵐ)ⁿ = aᵐⁿ'
  const figure = shown ? table([['Expression','Ungkapan'],['Value','Nilai']],['P',a],['Q',c]) : null
  const given = shown ? `P ${op} Q` : expr
  return {
    sp: 2, tag: shown || op === '^' ? 'advance' : 'refresh', figure,
    prompt: [`Express **${given}** as a **single power** of ${b}.`, `Ungkapkan **${given}** sebagai **satu kuasa** bagi ${b}.`],
    options: [...new Set([e,m+n,m*n,m-n,m+n+1,m*n+1,m])].slice(0,4).map(k=>p(b,k)),
    hints: [['Look at the operation between the powers or outside the brackets.', 'Lihat operasi antara kuasa atau di luar kurungan.'], action],
    guide, rule, work: [step('Keep the common base','Kekalkan asas yang sama', expr), step(...action, `${m} ${sign} ${n} = ${e}`),step('Attach the new index','Tulis indeks baharu', p(b,e))],
    why: [`The base stays ${b}. The indices combine as ${m} ${sign} ${n}, giving ${e}. Changing the base changes the product.`, `Asas kekal ${b}. Gabungkan indeks sebagai ${m} ${sign} ${n} untuk mendapat ${e}. Menukar asas mengubah hasil darab.`],
  }
}

function reciprocal(b,n) {
  const a = p(b,-n), d = b**n
  return {
    sp: 2, tag:'refresh', prompt: [`Evaluate **${a}** as a **fraction**.`, `Nilaikan **${a}** sebagai **pecahan**.`],
    options: [`1/${d}`, `−1/${d}`, String(d), `−${d}`],
    hints: [['The negative sign is on the index.', 'Tanda negatif terletak pada indeks.'], ['Move the power into the denominator and change the index to positive.', 'Pindahkan kuasa ke penyebut dan tukar indeks kepada positif.']],
    guide: ['A negative index asks for a reciprocal. The base is positive, so the fraction stays positive.', 'Indeks negatif bermaksud salingan. Asas positif menghasilkan pecahan positif.'],
    rule: 'a⁻ⁿ = {1}/{aⁿ}', work: [step('Take the reciprocal','Ambil salingan', `${a} = {1}/{${p(b,n)}}`),step('Evaluate the denominator','Hitung penyebut', `${times(b,n)} = ${d}`),step('Keep 1 on top','Kekalkan 1 sebagai pengangka', `{1}/{${d}}`)],
    why: [`Multiplying by ${d} gives 1. A negative answer would give −1 instead.`, `Darab dengan ${d} memberikan 1. Jawapan negatif pula memberikan −1.`],
  }
}

function root(b,n,m) {
  const v = b**n, expr = `${v}^{{${m}}/{${n}}}`
  return {
    sp: 2, prompt: [`Evaluate the **fractional power** \`${expr}\`.`, `Nilaikan **kuasa pecahan** \`${expr}\`.`],
    options: [b**m, v*m, b*m + 1, v**(m+1)],
    hints: [['The denominator tells you which root to take.', 'Penyebut menunjukkan punca yang perlu dicari.'], [`Find a number whose power of ${n} is ${v}.`, `Cari nombor yang apabila dikuasakan dengan ${n} menghasilkan ${v}.`]],
    guide: [`The denominator ${n} gives the root. The numerator ${m} gives the power to apply afterwards.`, `Penyebut ${n} menentukan punca. Pengangka ${m} menentukan kuasa selepas itu.`],
    rule: 'a^{{m}/{n}} = (a^{{1}/{n}})ᵐ',
    work: [step('Identify the perfect power','Kenal pasti kuasa sempurna', `${v} = ${p(b,n)}`),step('Take the root','Cari punca', `${v}^{{1}/{${n}}} = ${b}`),step('Apply the numerator','Gunakan pengangka', `${p(b,m)} = ${b**m}`)],
    why: [`The root reduces ${v} to ${b} before raising it to ${m}. Multiplying by the fraction would solve a different expression.`, `Punca menurunkan ${v} kepada ${b} sebelum dikuasakan dengan ${m}. Mendarab dengan pecahan akan menyelesaikan ungkapan yang berlainan.`],
  }
}

function zero(b,n) {
  const a = p(b,n)
  return {
    sp:2, tag:'refresh', figure: table([['Dividend','Nombor dibahagi'],['Divisor','Pembahagi']],[a,a]),
    prompt:['What is the **quotient** in the table as a **number**?', 'Berapakah **hasil bahagi** dalam jadual sebagai **nombor**?'],
    options:[1,0,b,b**n], hints:[['Compare both entries.', 'Bandingkan kedua-dua nilai.'], ['Divide a non-zero number by itself.', 'Bahagikan nombor bukan sifar dengan dirinya sendiri.']],
    guide:['Equal powers cancel completely, leaving an index of zero.', 'Kuasa yang sama dibatalkan sepenuhnya dan menghasilkan indeks sifar.'],
    rule:'aᵐ ÷ aⁿ = aᵐ⁻ⁿ',work:[step('Subtract equal indices','Tolak indeks yang sama', `${n} − ${n} = 0`),step('Check by direct division','Semak melalui pembahagian', `${b**n} ÷ ${b**n} = 1`),step('Connect the two results','Hubungkan kedua-dua hasil', `${b}⁰ = 1`)],
    why:['Zero is the index. The value of any non-zero base raised to zero is 1.', 'Sifar ialah indeks. Nilai sebarang asas bukan sifar yang dikuasakan dengan sifar ialah 1.'],
  }
}

const objective = [
  growth(2,4), notation(5,3,'base',true), notation(3,4,'power',true), notation(4,3,'value'),
  notation(6,2,'expand',true), missing(2,6), growth(3,2,false),
  law(2,5,3,'×',true), law(3,7,2,'÷',true), law(5,3,2,'^'), zero(6,3), reciprocal(4,2), root(3,3,2), law(7,3,5,'÷',true),
]
const notationSet = [
  notation(3,2,'index',true), notation(7,3,'base'), notation(2,5,'power',true), notation(4,2,'expand'),
  notation(5,2,'value',true), missing(3,4), growth(2,3), notation(6,3,'power'), notation(9,2,'base',true),
  notation(8,3,'index'), notation(3,5,'expand',true), missing(4,3), notation(2,4,'value'), growth(3,4,false), growth(4,3),
]
const lawsSet = [
  law(3,4,5,'×',true), law(2,8,3,'÷'), law(4,2,3,'^'), zero(5,4), reciprocal(2,3),
  root(4,2,1), law(7,2,6,'×'), law(5,3,6,'÷',true), law(3,4,3,'^'), reciprocal(3,2),
  root(2,3,2), law(2,6,4,'×',true), zero(9,2), law(6,9,4,'÷'), root(5,2,3),
]
export const { questions: MT3C1_QUESTIONS, sets: MT3C1_SETS, practiceQids: MT3C1_PRACTICE_QIDS } = poolsFor(1, objective, notationSet, lawsSet)

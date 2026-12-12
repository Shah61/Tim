import { L } from '../../dsl.js'
import { T } from '../../mtq.js'
import { power as p } from './shared.js'

// Each drill doubles as a recall card. Four quick-answer decks and one concept deck.
const series = fn => Array.from({ length:15 }, (_,i)=>fn(i))
export const theme = (label, ask, why, make) => ({ label, ask, why, rows:series(make) })
const money = n => 'RM' + n
const numbers = n => [n,n+1,n-1]
const decimal = n => Number(n.toPrecision(9)).toString()
const indices = [
  theme(['Signs and reciprocals','Tanda dan salingan'],['Evaluate','Nilaikan'],['Check the sign before taking the reciprocal.','Semak tanda sebelum mencari salingan.'],i=>{
    const b=2+i%5, n=2+Math.floor(i/5), d=b**n
    const minus=n%2?'−':''
    return [p('(−'+b+')',-n),[minus+'1/'+d,(minus?'':'−')+'1/'+d,minus+d],
      '1/'+p('(−'+b+')',n)+' = '+minus+'1/'+d]
  }),
  theme(['Combined laws','Gabungan hukum'],['Find k for all x > 0','Cari k bagi semua x > 0'],['Expand the bracket first.','Kembangkan kurungan dahulu.'],i=>{
    const m=2+i%5, n=2+Math.floor(i/5), r=3+i%3, t=5+i%7, k=m*n+r-t
    return [p('('+p('x',m)+')',n)+' × '+p('x',r)+' ÷ '+p('x',t)+' = xᵏ',
      [k,m*n+r+t,m*n-t],m+' × '+n+' + '+r+' − '+t+' = '+k]
  }),
  theme(['Roots and powers','Punca dan kuasa'],['Evaluate','Nilaikan'],['Start with the root.','Mulakan dengan punca.'],i=>{
    const a=2+i%5, b=2+Math.floor(i/5), k=a*a+b
    return ['(∛('+a**3+'))² + √('+b**2+')',[k,a+b,a**3+b],p(a,2)+' + '+b+' = '+k]
  }),
  theme(['Index equations','Persamaan indeks'],['Find x','Cari x'],['Change to a common base.','Tukar kepada asas sepunya.'],i=>{
    const b=2+i%3, n=2+i%2, m=2+i%5, x=1+Math.floor(i/3), k=n*x+m
    return [b**n+'ˣ × '+p(b,m)+' = '+p(b,k),[x,k-m,k],
      n+'x + '+m+' = '+k+' ⇒ x = '+x]
  }),
]
const standard = [
  theme(['Significant figures','Angka bererti'],['How many significant figures?','Berapa angka bererti?'],['Ignore only leading zeros here.','Abaikan sifar di hadapan sahaja di sini.'],i=>{
    const v=['0.010','20.05','7.00','0.004','5.1020','0.0402','0.00340','60.00','0.2005','10.0','0.00091','4.0007','8.5','0.09040','12.030'][i]
    const digits=v.replace('.','').replace(/^0+/,'')
    return [v,numbers(digits.length),digits.split('').join(', ')]
  }),
  theme(['Rounding','Pembundaran'],['Round to 2 significant figures','Bundar kepada 2 angka bererti'],['Look at the third significant digit.','Lihat digit bererti ketiga.'],i=>{
    const v=[3.82,7.49,6.13,8.76,5.34,2.08,4.61,9.17,1.73,2.91,8.24,5.68,3.37,4.92,6.06][i]
    return [v,[0,0.1,-0.1].map(d=>(Number(v.toFixed(1))+d).toFixed(1))]
  }),
  theme(['Powers of ten','Kuasa sepuluh'],['Index in standard form?','Indeks dalam bentuk piawai?'],['Count places from a coefficient between 1 and 10.','Kira tempat daripada pekali antara 1 dengan 10.'],i=>{
    const n=(i%5+1)*(i%2?-1:1),a=2+i%7
    return [decimal(a*10**n),[n,-n,n+1],`${a} × ${p(10,n)}`]
  }),
  theme(['Ordinary numbers','Nombor biasa'],['Write as an ordinary number','Tulis sebagai nombor biasa'],['Positive moves right, negative moves left.','Positif ke kanan, negatif ke kiri.'],i=>{
    const a=(13+i)/10,n=(2+i%3)*(i%2?-1:1)
    return [`${a} × ${p(10,n)}`,[n,n-1,n+1].map(e=>decimal(a*10**e))]
  }),
]
const consumer = [
  theme(['Annual interest','Faedah tahunan'],['Simple interest for 1 year?','Faedah mudah untuk 1 tahun?'],['Multiply the principal by the annual rate.','Darab prinsipal dengan kadar tahunan.'],i=>{
    const P=100*(2+i%5), r=3+Math.floor(i/5),a=P*r/100
    return [`RM${P} × ${r}%`,[a,a*10,a/10].map(money),`${P} × ${r/100} = ${a}`]
  }),
  theme(['Investment gain','Untung pelaburan'],['Gain before fees?','Untung sebelum fi?'],['Sale price minus purchase cost.','Harga jualan tolak kos belian.'],i=>{
    const cost=100*(i%5+1),sale=cost+20+10*i
    return [[`Buy RM${cost}, sell RM${sale}`,`Beli RM${cost}, jual RM${sale}`],[sale-cost,sale,cost+sale].map(money),`${sale} − ${cost} = ${sale-cost}`]
  }),
  theme(['Instalments','Ansuran'],['Equal monthly payment?','Bayaran bulanan sama rata?'],['Divide the total by the number of months.','Bahagi jumlah dengan bilangan bulan.'],i=>{
    const n=[6,12,24][i%3],M=20+5*i
    return [[`RM${n*M} over ${n} months`,`RM${n*M} selama ${n} bulan`],[M,M*2,M+5].map(money),`${n*M} ÷ ${n} = ${M}`]
  }),
  theme(['Debt balance','Baki hutang'],['Balance before fees?','Baki sebelum fi?'],['Subtract the payment from the debt.','Tolak bayaran daripada hutang.'],i=>{
    const B=500+100*i,P=50+20*i
    return [[`Owe RM${B}, pay RM${P}`,`Hutang RM${B}, bayar RM${P}`],[B-P,B+P,P].map(money),`${B} − ${P} = ${B-P}`]
  }),
]

const scale = [
  theme(['Scale 1 : n','Skala 1 : n'],['Write the scale 1 : n','Tulis skala 1 : n'],['Divide both sides by the drawing length.','Bahagi kedua-dua belah dengan panjang lukisan.'],i=>{
    const d=2+(i%4), n=2+Math.floor(i/3), o=d*n
    return [[`Drawing ${d} cm, object ${o} cm`,`Lukisan ${d} cm, objek ${o} cm`],[`1 : ${n}`,`${n} : 1`,`1 : ${o-d}`],`${d} : ${o} = 1 : ${n}`]
  }),
  theme(['Drawing length','Panjang lukisan'],['Length on the drawing?','Panjang pada lukisan?'],['Divide actual length by n for a reduction.','Bahagi panjang sebenar dengan n bagi pengecilan.'],i=>{
    const n=2+(i%5), d=3+(i%6), o=d*n
    return [[`Object ${o} cm, scale 1 : ${n}`,`Objek ${o} cm, skala 1 : ${n}`],[`${d} cm`,`${o*n} cm`,`${d+1} cm`],`${o} ÷ ${n} = ${d} cm`]
  }),
  theme(['Actual length','Panjang sebenar'],['Actual length in metres?','Panjang sebenar dalam meter?'],['Multiply by n, then divide by 100 for metres.','Darab dengan n, kemudian bahagi 100 untuk meter.'],i=>{
    const k=1+(i%5), d=2+Math.floor(i/3), m=d*k
    return [[`${d} cm at 1 : ${k*100}`,`${d} cm pada 1 : ${k*100}`],[`${m} m`,`${m*10} m`,`${m/10} m`],`${d} × ${k} m = ${m} m`]
  }),
  theme(['Map km','Jarak peta (km)'],['Actual distance in km?','Jarak sebenar dalam km?'],['100 000 cm = 1 km.','100 000 cm = 1 km.'],i=>{
    const k=1+(i%4), d=2+(i%6), km=d*k
    return [[`${d} cm at 1 : ${k*100} 000`,`${d} cm pada 1 : ${k*100} 000`],[`${km} km`,`${km*10} km`,`${km+k} km`],`${d} × ${k} km = ${km} km`]
  }),
]

const trig = [
  theme(['SOH CAH TOA','SOH CAH TOA'],['Which trigonometric ratio?','Nisbah trigonometri manakah?'],['SOH = O/H, CAH = A/H, TOA = O/A.','SOH = T/H, CAH = S/H, TOA = T/S.'],i=>{
    const bank=[
      [['Opposite / Hypotenuse','Bertentangan / Hipotenus'],['sin θ','cos θ','tan θ']],
      [['Adjacent / Hypotenuse','Bersebelahan / Hipotenus'],['cos θ','sin θ','tan θ']],
      [['Opposite / Adjacent','Bertentangan / Bersebelahan'],['tan θ','sin θ','cos θ']],
      [['O / H','T / H'],['sin θ','cos θ','tan θ']],
      [['A / H','S / H'],['cos θ','tan θ','sin θ']],
      [['O / A','T / S'],['tan θ','cos θ','sin θ']],
      [['3 / 5 (O = 3, H = 5)','3 / 5 (T = 3, H = 5)'],['sin θ','cos θ','tan θ']],
      [['4 / 5 (A = 4, H = 5)','4 / 5 (S = 4, H = 5)'],['cos θ','sin θ','tan θ']],
      [['3 / 4 (O = 3, A = 4)','3 / 4 (T = 3, S = 4)'],['tan θ','sin θ','cos θ']],
      [['5 / 13 (O = 5, H = 13)','5 / 13 (T = 5, H = 13)'],['sin θ','cos θ','tan θ']],
      [['12 / 13 (A = 12, H = 13)','12 / 13 (S = 12, H = 13)'],['cos θ','sin θ','tan θ']],
      [['5 / 12 (O = 5, A = 12)','5 / 12 (T = 5, S = 12)'],['tan θ','cos θ','sin θ']],
      [['8 / 17 (O = 8, H = 17)','8 / 17 (T = 8, H = 17)'],['sin θ','cos θ','tan θ']],
      [['15 / 17 (A = 15, H = 17)','15 / 17 (S = 15, H = 17)'],['cos θ','sin θ','tan θ']],
      [['8 / 15 (O = 8, A = 15)','8 / 15 (T = 8, S = 15)'],['tan θ','sin θ','cos θ']],
    ][i]
    return [bank[0],bank[1]]
  }),
  theme(['Special angles','Sudut khas'],['Exact value?','Nilai tepat?'],['Use the 30°, 45°, 60° exact table.','Guna jadual nilai tepat 30°, 45°, 60°.'],i=>{
    const bank=[
      ['sin 30°',['1/2','√3/2','1']],['cos 60°',['1/2','√3/2','1']],['tan 45°',['1','1/2','√3']],
      ['sin 60°',['√3/2','1/2','√3']],['cos 30°',['√3/2','1/2','1/√2']],['tan 60°',['√3','1/√3','1']],
      ['tan 30°',['1/√3','√3','1/2']],['sin 45°',['1/√2','1/2','1']],['cos 45°',['1/√2','√3/2','1']],
      ['2 sin 30°',['1','2','1/2']],['2 cos 60°',['1','√3','2']],['sin 0°',['0','1','1/2']],
      ['cos 0°',['1','0','1/2']],['sin 90°',['1','0','√3/2']],['cos 90°',['0','1','1/2']],
    ][i]
    return [bank[0],bank[1]]
  }),
  theme(['Degrees → minutes','Darjah → minit'],['Convert to degrees and minutes','Tukar kepada darjah dan minit'],['Multiply the decimal part by 60′.','Darab bahagian perpuluhan dengan 60′.'],i=>{
    const d=12+i*3, mins=[6,12,15,18,24,30,36,42,45,48,54,6,18,30,45][i]
    const dec=Number((d+mins/60).toFixed(2))
    return [`${dec}°`,[`${d}° ${mins}′`,`${d}° ${Math.round((dec-d)*100)}′`,`${d}° ${(mins+10)%60}′`],`${Number((dec-d).toFixed(2))} × 60 = ${mins}′`]
  }),
  theme(['Minutes → degrees','Minit → darjah'],['Convert to decimal degrees','Tukar kepada darjah perpuluhan'],['Divide the minutes by 60.','Bahagi minit dengan 60.'],i=>{
    const d=15+i*4, mins=[6,12,18,24,30,36,42,48,54,15,45,12,30,36,48][i]
    const ans=Number((d+mins/60).toFixed(2))
    return [`${d}° ${mins}′`,[`${ans}°`,`${d}.${mins}°`,`${Number((ans+0.1).toFixed(2))}°`],`${mins} ÷ 60 = ${Number((mins/60).toFixed(2))}`]
  }),
]

const concepts = [
  [
    ['Compare (−3)⁴ and −3⁴','Bandingkan (−3)⁴ dengan −3⁴','81, −81'],
    ['(−2x)³ ÷ 4x, x ≠ 0','(−2x)³ ÷ 4x, x ≠ 0','−8x³ ÷ 4x = −2x²'],
    ['Simplify (a³)⁴ × a²','Permudahkan (a³)⁴ × a²','a¹² × a² = a¹⁴'],
    ['(a − b)⁰ if a ≠ b','(a − b)⁰ jika a ≠ b','1'],
    ['Write (2/3)⁻³ as a fraction','Tulis (2/3)⁻³ sebagai pecahan','(3/2)³ = 27/8'],
    ['Simplify x² ÷ x⁻³, x ≠ 0','Permudahkan x² ÷ x⁻³, x ≠ 0','x⁵'],
    ['Evaluate 27 to the power −2/3','Nilaikan 27 kuasa −2/3','(∛(27))⁻² = 1/9'],
    ['Evaluate 16 to the power 3/4','Nilaikan 16 kuasa 3/4','(∜(16))³ = 8'],
    ['Expand (3x²y³)²','Kembangkan (3x²y³)²','9x⁴y⁶'],
    ['Simplify √(25x⁶) for x > 0','Permudahkan √(25x⁶) bagi x > 0','5x³'],
    ['4ˣ × 2³ = 128. Find x.','4ˣ × 2³ = 128. Cari x.','2x + 3 = 7 ⇒ x = 2'],
    ['If 2ˣ = 3, find 8ˣ','Jika 2ˣ = 3, cari 8ˣ','(2ˣ)³ = 3³ = 27'],
  ],
  [
    ['Standard form of a positive number?','Bentuk piawai nombor positif?','A × 10ⁿ, 1 ≤ A < 10'],
    ['What type of number is n?','Apakah jenis nombor n dalam bentuk piawai?','An integer','Integer'],
    ['Is 10 a valid coefficient?','Adakah 10 pekali yang sah?','No, A < 10','Tidak, A < 10'],
    ['Write 1 in standard form','Tulis 1 dalam bentuk piawai','1 × 10⁰'],['Rewrite 42 × 10³','Tulis semula 42 × 10³ dalam bentuk piawai','4.2 × 10⁴'],
    ['Rewrite 0.6 × 10⁵','Tulis semula 0.6 × 10⁵ dalam bentuk piawai','6 × 10⁴'],
    ['Before adding two standard forms?','Sebelum menambah dua bentuk piawai?','Match the powers of ten','Samakan kuasa sepuluh'],
    ['Multiply 10⁴ by 10⁻²','Darab 10⁴ dengan 10⁻²','10²'],['Divide 10³ by 10⁵','Bahagi 10³ dengan 10⁵','10⁻²'],
    ['Which zeros never count?','Sifar manakah yang tidak dikira?','Leading zeros','Sifar di hadapan'],
    ['Round 2.998 to 3 significant figures','Bundar 2.998 kepada 3 angka bererti','3.00'],
    ['Why keep the final zeros in 3.00?','Mengapa kekalkan sifar terakhir dalam 3.00?','They show precision','Menunjukkan ketepatan'],
  ],
  [
    ['What is principal?','Apakah prinsipal?','Original sum saved or borrowed','Wang asal yang disimpan atau dipinjam'],
    ['Simple interest formula?','Rumus faedah mudah?','I = Prt'],['Convert 9 months to years','Tukar 9 bulan kepada tahun','9/12 = 0.75'],
    ['What earns compound interest?','Apakah yang memperoleh faedah kompaun?','Principal and past interest','Prinsipal dan faedah terdahulu'],
    ['What is liquidity?','Apakah kecairan?','Ease of converting to cash','Kemudahan menukar aset kepada tunai'],
    ['An account for frequent withdrawals?','Akaun untuk pengeluaran kerap?','Savings account','Akaun simpanan'],
    ['What is a dividend?','Apakah dividen?','Profit distributed to shareholders','Keuntungan diagih kepada pemegang saham'],
    ['How can you spread investment risk?','Bagaimanakah risiko pelaburan boleh diagihkan?','Diversify investments','Pelbagaikan pelaburan'],
    ['What is credit?','Apakah kredit?','Buy now and pay later','Beli dahulu dan bayar kemudian'],
    ['Does a minimum payment clear all debt?','Adakah bayaran minimum melangsaikan semua hutang?','Only if it covers the full balance','Hanya jika meliputi seluruh baki'],
    ['A possible cost of late payment?','Kos yang mungkin timbul jika lewat membayar?','Late payment charge','Caj lewat bayar'],
    ['Compare two loans of equal size using what cost?','Apakah kos untuk membandingkan dua pinjaman sama nilai?','Total repayment including fees','Jumlah bayaran balik termasuk fi'],
  ],
  [
    ['Formula for scale?','Rumus bagi skala?','Drawing length : Object length','Panjang lukisan : Panjang objek'],
    ['Scale 1 : n when n > 1?','Skala 1 : n apabila n > 1?','Reduction (smaller drawing)','Pengecilan (lukisan lebih kecil)'],
    ['Scale 1 : n when n < 1?','Skala 1 : n apabila n < 1?','Enlargement (larger drawing)','Pembesaran (lukisan lebih besar)'],
    ['Scale 1 : 1 means?','Maksud skala 1 : 1?','Same size as object','Sama saiz dengan objek'],
    ['Do angles change in a scale drawing?','Adakah sudut berubah dalam lukisan berskala?','No, angles stay equal','Tidak, sudut kekal sama'],
    ['1 m in centimetres?','1 m dalam sentimeter?','100 cm'],
    ['1 km in centimetres?','1 km dalam sentimeter?','100 000 cm'],
    ['If scale is 1 : n, area scales by?','Jika skala 1 : n, luas berskala dengan?','1 : n²'],
    ['Actual length from drawing at 1 : n?','Panjang sebenar daripada lukisan 1 : n?','Drawing × n','Lukisan × n'],
    ['Drawing length from object at 1 : n?','Panjang lukisan daripada objek 1 : n?','Object ÷ n','Objek ÷ n'],
    ['Which gives a bigger drawing: 1 : 50 or 1 : 200?','Mana beri lukisan lebih besar: 1 : 50 atau 1 : 200?','1 : 50'],
    ['Grid squares = ?','Bilangan petak grid = ?','Drawing length ÷ grid size','Panjang lukisan ÷ saiz grid'],
  ],
  [
    ['Hypotenuse is opposite which angle?','Hipotenus bertentangan dengan sudut mana?','90° (right angle)','90° (sudut tegak)'],
    ['sin θ = ?','sin θ = ?','Opposite / Hypotenuse','Sisi bertentangan / Hipotenus'],
    ['cos θ = ?','kos θ = ?','Adjacent / Hypotenuse','Sisi bersebelahan / Hipotenus'],
    ['tan θ = ?','tan θ = ?','Opposite / Adjacent','Sisi bertentangan / Sisi bersebelahan'],
    ['As θ rises 0° → 90°, sin θ?','Apabila θ naik 0° → 90°, sin θ?','Increases from 0 to 1','Bertambah dari 0 ke 1'],
    ['As θ rises 0° → 90°, cos θ?','Apabila θ naik 0° → 90°, kos θ?','Decreases from 1 to 0','Berkurang dari 1 ke 0'],
    ['As θ rises 0° → 90°, tan θ?','Apabila θ naik 0° → 90°, tan θ?','Increases from 0 to ∞','Bertambah dari 0 ke ∞'],
    ['When does sin θ = cos θ?','Bilakah sin θ = kos θ?','θ = 45°'],
    ['How many minutes in 1°?','Berapa minit dalam 1°?','60′'],
    ['Value of tan 45°?','Nilai tan 45°?','1'],
    ['Value of sin 30° and cos 60°?','Nilai sin 30° dan kos 60°?','1/2'],
    ['tan θ in terms of sin θ and cos θ?','tan θ dalam sebutan sin θ dan kos θ?','sin θ / cos θ','sin θ / kos θ'],
  ],
]

const local = x => L(T(typeof x === 'number' ? String(x) : x))
export function build(n, themes, title, blurb, keyIdeas = concepts[n-1]) {
  // Keep the previous recall scores separate from the new Indices drills.
  const prefix = n === 1 ? 'm3c1d' : 'm3c'+n
  const decks = [{id:'all',label:L('All','Semua')}]
  const sets = [{id:prefix+'_mix',mix:true,label:L('Mixed','Campuran'),sub:L('All four skills','Keempat-empat kemahiran')}]
  const items=[], cards=[]
  const addCard = (deck,tag,front,back,tip=null) => cards.push({id:prefix+'f_'+(cards.length+1),deck,tag,front,back,tip})
  themes.forEach(({label,ask,why,rows},i)=>{
    const id=prefix+'_'+(i+1)
    decks.push({id,label:T(label)})
    sets.push({id,label:T(label),sub:T(ask)})
    rows.forEach(([value,answers,tip],j)=>{
      const prompt=local(value), question=T(ask), reason=local(tip||why)
      const choices=answers.map((a,k)=>({key:String(k),label:local(a)}))
      items.push({id:`${id}s_${j}`,set:id,prompt,ask:question,choices,answer:'0',why:reason})
      addCard(id,T(label),L(prompt.en+'\n'+question.en,prompt.ms+'\n'+question.ms),choices[0].label,reason)
    })
  })
  const last={id:prefix+'_5',label:L('Key ideas','Konsep utama')}
  decks.push(last)
  for(const [en,ms,a,b] of keyIdeas) addCard(last.id,last.label,L(en,ms),L(a,b))
  return {cards,decks,speed:{title:T(title),blurb:T(blurb),sets,items}}
}

export const {cards:MT3C1_FLASHCARDS,decks:MT3C1_DECKS,speed:indicesSpeed} = build(1,indices,['Indices speed quiz','Kuiz pantas indeks'],['Reciprocals, combined laws, roots and equations','Salingan, gabungan hukum, punca dan persamaan'])
export const {cards:MT3C2_FLASHCARDS,decks:MT3C2_DECKS,speed:standardSpeed} = build(2,standard,['Standard form speed quiz','Kuiz pantas bentuk piawai'],['Count, round and convert','Kira, bundar dan tukar'])
export const {cards:MT3C3_FLASHCARDS,decks:MT3C3_DECKS,speed:consumerSpeed} = build(3,consumer,['Money speed quiz','Kuiz pantas kewangan'],['Interest, returns and repayments','Faedah, pulangan dan bayaran balik'])
export const {cards:MT3C4_FLASHCARDS,decks:MT3C4_DECKS,speed:scaleSpeed} = build(4,scale,['Scale drawing speed quiz','Kuiz pantas lukisan berskala'],['Scales, lengths, plans and maps','Skala, panjang, pelan dan peta'])
export const {cards:MT3C5_FLASHCARDS,decks:MT3C5_DECKS,speed:trigSpeed} = build(5,trig,['Trigonometry speed quiz','Kuiz pantas trigonometri'],['SOH CAH TOA, special angles and degrees–minutes','SOH CAH TOA, sudut khas dan darjah–minit'])

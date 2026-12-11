import { step, table, plot, poolsFor } from './shared.js'

const rm = x => 'RM' + x.toFixed(2)
const cash = (...values) => values.map(rm)
const rateStep = r => step('Convert the percentage to a decimal','Tukar peratus kepada perpuluhan',`${r}% = ${r} ÷ 100 = ${r/100}`)
const data = (...rows) => table([['Item','Perkara'],['Value','Nilai']], ...rows)
const principal = ['Principal','Prinsipal']
const annual = ['Annual rate','Kadar tahunan']
const term = ['Years','Tahun']
const interest = ['Interest','Faedah']
const instalment = ['Instalment','Ansuran']
const price = ['Cash price','Harga tunai']
const deposit = ['Deposit','Deposit']
const months = ['Months','Bulan']
const years = ['Year','Tahun']
const amount = ['Balance (RM)','Baki (RM)']

function simple(P,r,t,total=false,shown=true) {
  const one = P*r/100, I=one*t
  const given = shown ? ['Use the savings plan shown.', 'Gunakan pelan simpanan yang ditunjukkan.'] :
    [`Mira saves **RM${P} at ${r}% a year** for ${t} years.`,`Mira menyimpan **RM${P} pada kadar ${r}% setahun** selama ${t} tahun.`]
  return {
    sp:1,tag:total?'advance':'refresh',figure:shown && data([principal,rm(P)],[annual,r+'%'],[term,String(t)]),
    prompt:[`${given[0]} With **simple interest**, find the **${total?'final balance':'interest earned'}**.`,`${given[1]} Dengan **faedah mudah**, cari **${total?'baki akhir':'faedah yang diperoleh'}**.`],
    options:cash(total?P+I:I,total?I:P+I,one,P+one),
    hints:[['Simple interest uses the original deposit each year.', 'Faedah mudah menggunakan simpanan asal setiap tahun.'],[`Find ${r}% of RM${P}, then multiply by ${t}.`,`Cari ${r}% daripada RM${P}, kemudian darab dengan ${t}.`]],
    guide:[`The principal is RM${P}. The annual interest is fixed for ${t} years. ${total?'Include the principal in the balance.':'Only the extra money is requested.'}`,`Prinsipal ialah RM${P}. Faedah tahunan tetap selama ${t} tahun. ${total?'Masukkan prinsipal dalam baki.':'Hanya wang tambahan diperlukan.'}`],
    rule:total?'I = Prt,  A = P + I':'I = Prt',
    work:[rateStep(r),step('Find one year’s interest','Cari faedah setahun',`${P} × ${r/100} = ${one}`),
      step('Multiply by the number of years','Darab dengan bilangan tahun',`${one} × ${t} = ${rm(I)}`),
      ...(total?[step('Add the principal','Tambah prinsipal',`${P} + ${I} = ${rm(P+I)}`)]:[])],
    why:[`The interest alone is ${rm(I)}. The account holds ${rm(P+I)} including the original deposit. ${rm(one)} covers just one year.`,`Faedah sahaja ialah ${rm(I)}. Baki akaun termasuk simpanan asal ialah ${rm(P+I)}. ${rm(one)} hanya untuk setahun.`],
  }
}

function compound(P,r,t,k=1) {
  const f=1+r/(100*k), end=P*f**(k*t)
  return {
    sp:1, figure:data([principal,rm(P)],[annual,r+'%'],[term,String(t)]),
    prompt:[`Interest is **compounded ${k===1?'annually':'every six months'}**. What is the **final balance**?`,`Faedah **dikompaun ${k===1?'setiap tahun':'setiap enam bulan'}**. Berapakah **baki akhir**?`],
    options:cash(end,P*(1+r*t/100),end-P,P*f),
    hints:[['Interest is added to the balance after each period.', 'Faedah ditambah kepada baki selepas setiap tempoh.'],[`Use ${k} period(s) per year. Divide the annual rate by ${k}.`,`Gunakan ${k} tempoh setahun. Bahagi kadar tahunan dengan ${k}.`]],
    guide:[`Each new period earns interest on the previous balance. There are ${k} compounding periods per year.`,`Setiap tempoh baharu memperoleh faedah atas baki terdahulu. Terdapat ${k} tempoh pengkompaunan setahun.`],
    rule:'A = P(1 + r/k)^{kt}',
    work:[rateStep(r),step('Find the growth factor per period','Cari faktor pertumbuhan setiap tempoh',`1 + ${r/100} ÷ ${k} = ${f}`),
      step('Count the periods','Kira bilangan tempoh',`${k} × ${t} = ${k*t}`),
      step('Apply the factor for every period','Gunakan faktor bagi setiap tempoh',`${P} × ${f}^{${k*t}} ≈ ${rm(end)}`)],
    why:[`${rm(P*(1+r*t/100))} uses simple interest. Compounding earns interest on earlier interest too. Round only the final balance to the nearest sen.`,`${rm(P*(1+r*t/100))} menggunakan faedah mudah. Faedah kompaun turut mengambil kira faedah terdahulu. Bundarkan baki akhir sahaja kepada sen terdekat.`],
  }
}

function investment(cost,sale,dividend) {
  const gain=sale-cost, net=gain+dividend, pct=x=>Number((100*x/cost).toFixed(2))+'%'
  return {
    sp:1,figure:data([['Purchase','Belian'],rm(cost)],[['Sale','Jualan'],rm(sale)],[['Dividend','Dividen'],rm(dividend)]),
    prompt:['Find the **return on investment** as a **percentage** of the purchase cost. Ignore fees.', 'Cari **pulangan atas pelaburan** sebagai **peratus** kos belian. Abaikan fi.'],
    options:[pct(net),pct(gain),pct(dividend),pct(net+cost)],
    hints:[['Find the change in price first.', 'Cari perubahan harga dahulu.'],['Include the dividend before dividing by the original cost.', 'Masukkan dividen sebelum membahagi dengan kos asal.']],
    guide:['The return includes the change in share value and the dividend. Use the money invested as the denominator.', 'Pulangan merangkumi perubahan nilai saham dan dividen. Gunakan modal asal sebagai penyebut.'],
    rule:['ROI = {net gain}/{cost} × 100%', 'ROI = {untung bersih}/{kos} × 100%'],
    work:[step('Subtract the purchase cost','Tolak kos belian',`${sale} − ${cost} = ${gain}`),step('Include dividend income','Masukkan pendapatan dividen',`${gain} + ${dividend} = ${net}`),
      step('Convert the return to a percentage','Tukar pulangan kepada peratus',`{${net}}/{${cost}} × 100% = ${pct(net)}`)],
    why:[`${pct(gain)} captures only the price change. The dividend adds ${pct(dividend)} of the original investment.`,`${pct(gain)} hanya mengambil kira perubahan harga. Dividen menambah ${pct(dividend)} daripada modal asal.`],
  }
}

function balance(P,d,n,debt=false) {
  const values=Array.from({length:5},(_,i)=>P+(debt?-d:d)*i)
  const end=values[n]
  return {
    sp:debt?2:1,tag:'refresh',figure:plot(debt?['Month','Bulan']:years,amount,values,n),
    prompt:debt?[`With no interest or fees, how much **debt was repaid** by the end of **month ${n}**?`,`Tanpa faedah atau fi, berapakah **hutang yang telah dibayar** pada akhir **bulan ke-${n}**?`]:
      [`With no withdrawals or extra deposits, how much **interest was earned** by the end of **year ${n}**?`,`Tanpa pengeluaran atau simpanan tambahan, berapakah **faedah yang diperoleh** pada akhir **tahun ke-${n}**?`],
    options:cash(n*d,end,P,d),
    hints:[['Read the starting balance at zero.', 'Baca baki awal pada sifar.'],['Compare that value with the balance at the requested time.', 'Bandingkan nilai itu dengan baki pada masa yang diminta.']],
    guide:debt?['Repayments reduce the debt. Find the drop from the starting balance.', 'Bayaran balik mengurangkan hutang. Cari penurunan daripada baki awal.']:
      ['Only interest changes the savings. Find the rise from the starting balance.', 'Hanya faedah mengubah simpanan. Cari kenaikan daripada baki awal.'],
    rule:debt?['Repaid = start − end', 'Bayaran = awal − akhir']:['Interest = end − start','Faedah = akhir − awal'],
    work:[step('Read the starting point','Baca titik permulaan',`0 → ${rm(P)}`),step('Trace the selected point to the balance axis','Jejak titik yang dipilih ke paksi baki',`${n} → ${rm(end)}`),
      step('Calculate the change','Hitung perubahan',`${Math.max(P,end)} − ${Math.min(P,end)} = ${rm(n*d)}`)],
    why:[`${rm(end)} is the balance at that time. The change is ${rm(d)} per interval over ${n} intervals.`,`${rm(end)} ialah baki pada masa itu. Perubahan ialah ${rm(d)} setiap selang bagi ${n} selang.`],
  }
}

function loan(P,r,t,monthly=true) {
  const I=P*r*t/100, sum=P+I, pay=sum/(12*t)
  return {
    sp:2,figure:data([['Loan','Pinjaman'],rm(P)],[annual,r+'%'],[term,String(t)]),
    prompt:[`A loan charges **flat interest**. Find the **${monthly?'monthly instalment':'total repayment'}** with no fees.`,`Pinjaman dikenakan **faedah kadar rata**. Cari **${monthly?'ansuran bulanan':'jumlah bayaran balik'}** tanpa fi.`],
    options:cash(monthly?pay:sum,monthly?P/(12*t):I,monthly?sum/t:P,monthly?I/(12*t):pay),
    hints:[['Flat interest is based on the initial loan.', 'Faedah kadar rata berdasarkan pinjaman asal.'],monthly?['Divide principal plus interest by the number of months.', 'Bahagi jumlah prinsipal dan faedah dengan bilangan bulan.']:['Include both the loan and interest.', 'Masukkan pinjaman dan faedah.']],
    guide:[`At a flat rate, RM${P} is the base every year. ${monthly?'Split the repayment equally across all months.':'We need the sum of all payments.'}`,`Pada kadar rata, RM${P} ialah asas setiap tahun. ${monthly?'Bahagikan bayaran balik sama rata mengikut bilangan bulan.':'Kita perlukan jumlah semua bayaran.'}`],
    rule:'I = Prt,  A = P + I',
    work:[rateStep(r),step('Calculate interest for the full term','Hitung faedah sepanjang tempoh',`${P} × ${r/100} × ${t} = ${I}`),
      step('Add the loan amount','Tambah jumlah pinjaman',`${P} + ${I} = ${rm(sum)}`),
      ...(monthly?[step('Convert years to months','Tukar tahun kepada bulan',`${t} × 12 = ${12*t}`),step('Divide into equal payments','Bahagi kepada bayaran yang sama',`${sum} ÷ ${12*t} = ${rm(pay)}`)]:[])],
    why:[`The full repayment is ${rm(sum)} including ${rm(I)} interest. Dividing the loan alone by ${12*t} months leaves out that interest.`,`Jumlah bayaran balik ialah ${rm(sum)} termasuk faedah ${rm(I)}. Membahagi pinjaman sahaja dengan ${12*t} bulan akan mengabaikan faedah itu.`],
  }
}

function purchase(C,D,M,N,extra) {
  const sum=M*N, total=D+sum
  return {
    sp:2, tag:extra?'advance':'refresh',figure:data([price,rm(C)],[deposit,rm(D)],[instalment,rm(M)],[months,String(N)]),
    prompt:extra?['How much **more** does the **instalment plan** cost than paying cash?', 'Berapakah **kos tambahan** bagi **pelan ansuran** berbanding bayaran tunai?']:
      ['What is the **total cost** including the **deposit** under this instalment plan?', 'Berapakah **jumlah kos** termasuk **deposit** bagi pelan ansuran ini?'],
    options:cash(extra?total-C:total,extra?total:total-C,sum,extra?Math.abs(C-sum):C),
    hints:[['Multiply the monthly payment by the number of months.', 'Darabkan bayaran bulanan dengan bilangan bulan.'],['The deposit is a separate payment made once.', 'Deposit ialah bayaran berasingan yang dibuat sekali.']],
    guide:extra?['First find every payment made under the plan. Subtract the cash price to isolate the extra cost.', 'Cari semua bayaran di bawah pelan dahulu. Tolak harga tunai untuk mendapatkan kos tambahan.']:
      ['Total cost includes the first deposit and every monthly payment.', 'Jumlah kos merangkumi deposit awal dan setiap bayaran bulanan.'],
    rule:['Total = deposit + instalments','Jumlah = deposit + semua ansuran'],
    work:[step('Add all monthly payments','Jumlahkan semua bayaran bulanan',`${M} × ${N} = ${sum}`),step('Include the deposit once','Masukkan deposit sekali',`${D} + ${sum} = ${rm(total)}`),
      ...(extra?[step('Subtract the cash price','Tolak harga tunai',`${total} − ${C} = ${rm(total-C)}`)]:[])],
    why:[`${rm(sum)} misses the deposit. The full plan costs ${rm(total)}, which is ${rm(total-C)} above the cash price.`,`${rm(sum)} tidak termasuk deposit. Kos penuh pelan ialah ${rm(total)}, iaitu ${rm(total-C)} melebihi harga tunai.`],
  }
}

function card(B,payment,r,askFee=false) {
  const left=B-payment,fee=left*r/100
  return {
    sp:2,tag:askFee?'refresh':'advance',
    prompt:[`A cardholder pays **RM${payment}** towards RM${B}. The bank charges **${r}% on the unpaid balance** once. Find the **${askFee?'charge':'new balance'}**.`,`Pemegang kad membayar **RM${payment}** daripada RM${B}. Bank mengenakan **${r}% atas baki belum dibayar** sekali. Cari **${askFee?'caj':'baki baharu'}**.`],
    options:cash(askFee?fee:left+fee,askFee?left+fee:fee,askFee?B*r/100:left+B*r/100,left),
    hints:[['Subtract the payment before calculating any charge.', 'Tolak bayaran sebelum mengira caj.'],[`Multiply the remainder by ${r/100}.`,`Darabkan baki dengan ${r/100}.`]],
    guide:['Only the unpaid part attracts this charge. The payment reduces the amount used in the percentage calculation.', 'Caj hanya dikenakan atas baki belum dibayar. Bayaran mengurangkan amaun yang digunakan dalam pengiraan peratus.'],
    rule:['Charge = unpaid balance × rate','Caj = baki belum dibayar × kadar'],
    work:[step('Deduct the payment','Tolak bayaran',`${B} − ${payment} = ${left}`),rateStep(r),step('Charge only the remainder','Kenakan caj atas baki sahaja',`${left} × ${r/100} = ${rm(fee)}`),
      ...(askFee?[]:[step('Add the charge to the balance','Tambah caj kepada baki',`${left} + ${fee} = ${rm(left+fee)}`)])],
    why:[`The charge is ${rm(fee)} on ${rm(left)}. Applying the rate to the full RM${B} would also charge the amount already paid.`,`Caj ialah ${rm(fee)} atas ${rm(left)}. Menggunakan kadar pada RM${B} akan mengenakan caj atas amaun yang sudah dibayar juga.`],
  }
}

function minimum(B,r,floor) {
  const pct=B*r/100
  return {
    sp:2,tag:'refresh',prompt:[`The **minimum payment** is **${r}% or RM${floor}, whichever is higher**. What is the minimum on RM${B}?`,`**Bayaran minimum** ialah **${r}% atau RM${floor}, yang mana lebih tinggi**. Berapakah bayaran minimum bagi RM${B}?`],
    options:cash(Math.max(pct,floor),Math.min(pct,floor),pct+floor,B-pct),
    hints:[['Compute the percentage amount.', 'Hitung amaun peratus.'],['Compare the two amounts and choose the larger one.', 'Bandingkan kedua-dua amaun dan pilih yang lebih besar.']],
    guide:['“Minimum” names the required payment. “Whichever is higher” tells us how to choose it.', '“Minimum” merujuk kepada bayaran yang diperlukan. “Yang mana lebih tinggi” menentukan cara memilihnya.'],
    rule:['Payment = larger amount','Bayaran = amaun lebih besar'],
    work:[rateStep(r),step('Calculate the percentage amount','Hitung amaun peratus',`${B} × ${r/100} = ${rm(pct)}`),step('Compare both candidates','Bandingkan kedua-dua amaun',`${rm(Math.max(pct,floor))} > ${rm(Math.min(pct,floor))}`)],
    why:[`The rule requires ${rm(Math.max(pct,floor))}. Adding the amounts would count two payments.`,`Syarat ini menetapkan ${rm(Math.max(pct,floor))}. Menambah kedua-duanya akan mengira dua bayaran.`],
  }
}

function choosePlan(urgent) {
  const account = ['Savings account', 'Akaun simpanan']
  const fixed = ['Fixed deposit', 'Simpanan tetap']
  const shares = ['Shares', 'Saham']
  const land = ['Land', 'Tanah']
  const fast = ['Immediate', 'Serta-merta']
  return {
    sp:1, tag:'refresh',
    figure:table([['Plan','Pelan'], ['Access','Akses'], ['Return','Pulangan']],
      [account,fast,['Fixed 2%','Tetap 2%']], [fixed,['12 months','12 bulan'],['Fixed 4%','Tetap 4%']], [shares,['2 days','2 hari'],['Variable','Berubah']], [land,['Several months','Beberapa bulan'],['Variable','Berubah']]),
    prompt:urgent ? ['Hana may need her **emergency fund today**. Which plan offers **immediate access**?', 'Hana mungkin memerlukan **dana kecemasan hari ini**. Pelan manakah yang memberikan **akses serta-merta**?']
      : ['Ravi can leave his money for **12 months**. Which plan offers the **highest stated fixed return**?', 'Ravi boleh menyimpan wang selama **12 bulan**. Pelan manakah yang menawarkan **pulangan tetap tertinggi** seperti yang dinyatakan?'],
    options:urgent?[account,fixed,shares,land]:[fixed,account,shares,land],
    hints:urgent ? [['Focus on when the money is needed.', 'Fokus pada masa wang diperlukan.'],['Compare each waiting time with one day.', 'Bandingkan setiap tempoh menunggu dengan satu hari.']]
      : [['Which returns are known in advance?', 'Pulangan manakah yang diketahui terlebih dahulu?'],['Compare the two stated percentages.', 'Bandingkan dua peratus yang dinyatakan.']],
    guide:urgent ? ['An emergency requires liquidity. A high return cannot make up for a wait when money is needed today.', 'Kecemasan memerlukan kecairan. Pulangan tinggi tidak membantu jika wang diperlukan hari ini.']
      : ['A fixed return can be compared in advance. A variable return could rise or fall.', 'Pulangan tetap boleh dibandingkan lebih awal. Pulangan berubah boleh naik atau turun.'],
    rule:urgent?['Shorter wait → higher liquidity','Tempoh lebih singkat → kecairan lebih tinggi']:['Compare fixed rates over one year','Bandingkan kadar tetap untuk setahun'],
    work:urgent ? [
      step('Set the maximum waiting time','Tetapkan had masa menunggu',['0 days','0 hari']),
      step('Exclude plans requiring a sale or a wait','Ketepikan pelan yang memerlukan jualan atau tempoh menunggu', [shares[0]+', '+land[0]+', '+fixed[0],shares[1]+', '+land[1]+', '+fixed[1]]),
      step('Match the remaining plan to the deadline','Padankan pelan yang tinggal dengan had masa',account),
    ] : [
      step('Keep only the quoted rates','Pilih kadar yang dinyatakan sahaja',['2% and 4%','2% dan 4%']),
      step('Compare rates for the same duration','Bandingkan kadar untuk tempoh yang sama','4% > 2%'),
      step('Check that the waiting period fits','Semak kesesuaian tempoh menunggu',['12 months = 1 year','12 bulan = 1 tahun']),
    ],
    why:urgent ? ['Only the savings account allows access today. The 4% deposit ties up the money for a year.', 'Hanya akaun simpanan membenarkan akses hari ini. Simpanan 4% mengikat wang selama setahun.']
      : ['The fixed deposit offers 4% for the full year. Neither shares nor land guarantees a higher rate in this table.', 'Simpanan tetap menawarkan 4% untuk setahun. Saham dan tanah dalam jadual ini tidak menjamin kadar yang lebih tinggi.'],
  }
}

const objective = [
  balance(1000,50,3),simple(2000,4,3),compound(1000,5,2),investment(2000,2200,80),simple(1500,3,4,true,false),
  compound(2500,4,2,2),choosePlan(true),
  purchase(1200,200,95,12,true),loan(12000,5,2),minimum(800,5,50),card(1500,500,1.5),
  balance(2400,300,3,true),purchase(1800,400,130,12,false),loan(6000,4,3,false),
]
const savings = [
  simple(1200,5,2,false,false),simple(4000,3,3,true),balance(2000,80,2),compound(2000,3,3),investment(5000,5400,100),
  simple(800,4,5,false,false),compound(3000,6,1,2),investment(2500,2400,150),simple(3200,5,2,true,false),balance(1500,60,4),
  compound(5000,4,3),choosePlan(false),simple(2500,6,3),compound(1600,5,2,2),investment(1200,1320,60),
]
const credit = [
  minimum(2400,5,50),card(800,300,2,true),loan(9000,4,3),purchase(2200,500,160,12,true),balance(5000,500,2,true),
  card(2000,800,1.5),loan(15000,6,5,false),minimum(600,4,40),purchase(3200,600,125,24,false),card(1200,400,1.5,true),
  loan(24000,3,4),balance(3600,400,4,true),purchase(2500,400,200,12,true),minimum(1500,4,30),card(3000,1500,2),
]
export const { questions: MT3C3_QUESTIONS, sets: MT3C3_SETS, practiceQids: MT3C3_PRACTICE_QIDS } = poolsFor(3, objective, savings, credit)

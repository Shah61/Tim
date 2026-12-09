import { L } from './dsl.js'
import { q, ECELL, MC, SC, TAB } from './bab9q.js'

/* ================================================================
   KSSM KIMIA T5 · BAB 1 — SUBTOPIC PRACTICE (part B)
   1.3 Voltaic Cell: b9_45 – b9_59
   1.4 Electrolytic Cell: b9_60 – b9_74
   ================================================================ */

const daniell = (left, right) => ({ kind: 'voltcell', setup: 'daniell', left, right })

export const BAB9_PRACTICE_B = Object.fromEntries([
  /* ===================== 1.3 Voltaic Cell ===================== */
  q('b9_45', '1.3', 'refresh', ['1.3 Energy Change', '1.3 Perubahan Tenaga'],
    ['What is the **energy change** in a chemical (voltaic) cell?', 'Apakah **perubahan tenaga** dalam sel kimia (sel volta)?'],
    [
      ['Chemical energy → electrical energy', 'Tenaga kimia → tenaga elektrik'],
      ['Electrical energy → chemical energy', 'Tenaga elektrik → tenaga kimia'],
      ['Heat energy → electrical energy', 'Tenaga haba → tenaga elektrik'],
      ['Light energy → chemical energy', 'Tenaga cahaya → tenaga kimia'],
    ],
    [
      ['A battery lights a bulb without being plugged in.', 'Bateri menyalakan mentol tanpa disambung ke soket.'],
      ['The reverse change happens in an electrolytic cell.', 'Perubahan sebaliknya berlaku dalam sel elektrolisis.'],
    ],
    ['In a voltaic cell, a spontaneous redox reaction turns **chemical energy into electrical energy**. In an electrolytic cell, electrical energy from a battery drives a chemical change.', 'Dalam sel volta, tindak balas redoks spontan menukar **tenaga kimia kepada tenaga elektrik**. Dalam sel elektrolisis, tenaga elektrik daripada bateri memacu perubahan kimia.']),

  q('b9_46', '1.3', 'refresh', ['1.3 Terminals of a Cell', '1.3 Terminal Sel'],
    ['In a voltaic cell, the **negative terminal** is', 'Dalam sel volta, **terminal negatif** ialah'],
    [
      ['the anode, where oxidation occurs', 'anod, tempat pengoksidaan berlaku'],
      ['the cathode, where oxidation occurs', 'katod, tempat pengoksidaan berlaku'],
      ['the anode, where reduction occurs', 'anod, tempat penurunan berlaku'],
      ['the cathode, where reduction occurs', 'katod, tempat penurunan berlaku'],
    ],
    [
      ['The negative terminal sends electrons out into the wire.', 'Terminal negatif menghantar elektron keluar ke wayar.'],
      ['Losing electrons is oxidation.', 'Kehilangan elektron ialah pengoksidaan.'],
    ],
    ['The metal with the more negative E° loses electrons (**oxidation**), and that electrode is called the **anode**. The electrons build up there, making it the **negative terminal**. Reduction happens at the cathode, the positive terminal.', 'Logam dengan E° lebih negatif kehilangan elektron (**pengoksidaan**), dan elektrod itu dinamakan **anod**. Elektron terkumpul di situ, menjadikannya **terminal negatif**. Penurunan berlaku di katod, terminal positif.']),

  q('b9_47', '1.3', 'refresh', ['1.3 Salt Bridge', '1.3 Titian Garam'],
    ['**Diagram 1** shows a Daniell cell. What is the function of the **salt bridge**?', '**Rajah 1** menunjukkan sel Daniell. Apakah fungsi **titian garam**?'],
    [
      ['To allow ions to move so the circuit is complete', 'Membenarkan ion bergerak supaya litar lengkap'],
      ['To allow electrons to flow between the two solutions', 'Membenarkan elektron mengalir antara dua larutan'],
      ['To let the two solutions mix', 'Membenarkan kedua-dua larutan bercampur'],
      ['To supply Cu²⁺ ions to the copper half-cell', 'Membekalkan ion Cu²⁺ kepada sel setengah kuprum'],
    ],
    [
      ['Electrons only travel through the wire.', 'Elektron hanya bergerak melalui wayar.'],
      ['Without it, the needle drops to zero.', 'Tanpanya, jarum voltmeter jatuh ke sifar.'],
    ],
    ['The salt bridge (filter paper soaked in saturated KNO₃ solution) lets **ions move** between the half-cells, completing the circuit and keeping each solution electrically neutral. It also keeps the two solutions **apart**. Electrons travel only through the external wire.', 'Titian garam (kertas turas yang direndam dalam larutan KNO₃ tepu) membenarkan **ion bergerak** antara sel setengah, melengkapkan litar dan mengekalkan keneutralan elektrik setiap larutan. Ia juga **memisahkan** kedua-dua larutan. Elektron hanya bergerak melalui wayar luar.'],
    {
      figure: daniell(
        { metal: L('Zinc', 'Zink'), solution: ['ZnSO₄(aq)'], color: SC.pale, metalColor: MC.Zn },
        { metal: L('Copper', 'Kuprum'), solution: ['CuSO₄(aq)'], color: SC.blue, metalColor: MC.Cu },
      ),
    }),

  q('b9_48', '1.3', 'refresh', ['1.3 Making a Salt Bridge', '1.3 Menyediakan Titian Garam'],
    ['Which material is suitable as a **salt bridge**?', 'Bahan manakah yang sesuai sebagai **titian garam**?'],
    [
      ['Filter paper soaked in saturated potassium nitrate solution', 'Kertas turas yang direndam dalam larutan kalium nitrat tepu'],
      ['A copper wire', 'Dawai kuprum'],
      ['Filter paper soaked in glucose solution', 'Kertas turas yang direndam dalam larutan glukosa'],
      ['Filter paper soaked in ethanol', 'Kertas turas yang direndam dalam etanol'],
    ],
    [
      ['It must contain free-moving ions.', 'Ia mesti mengandungi ion yang bebas bergerak.'],
      ['Glucose and ethanol are non-electrolytes.', 'Glukosa dan etanol ialah bukan elektrolit.'],
    ],
    ['A salt bridge needs **free-moving ions**, so it is made from filter paper or a U-tube filled with an electrolyte such as **saturated KNO₃** (or KCl / Na₂SO₄). A copper wire conducts electrons, not ions. Glucose and ethanol contain only molecules.', 'Titian garam memerlukan **ion yang bebas bergerak**, jadi ia dibuat daripada kertas turas atau tiub-U berisi elektrolit seperti **KNO₃ tepu** (atau KCl / Na₂SO₄). Dawai kuprum mengkonduksikan elektron, bukan ion. Glukosa dan etanol hanya mengandungi molekul.']),

  q('b9_49', '1.3', 'advance', ['1.3 Cell Notation', '1.3 Notasi Sel'],
    ['**Diagram 1** shows a voltaic cell made of iron and silver half-cells. What is the **cell notation**?', '**Rajah 1** menunjukkan sel volta yang terdiri daripada sel setengah ferum dan argentum. Apakah **notasi sel** tersebut?'],
    [
      'Fe(s) | Fe²⁺(aq) || Ag⁺(aq) | Ag(s)',
      'Ag(s) | Ag⁺(aq) || Fe²⁺(aq) | Fe(s)',
      'Fe²⁺(aq) | Fe(s) || Ag(s) | Ag⁺(aq)',
      'Fe(s) | Fe²⁺(aq) | Ag⁺(aq) | Ag(s)',
    ],
    [
      ['The anode is written on the left, the cathode on the right.', 'Anod ditulis di sebelah kiri, katod di sebelah kanan.'],
      ['|| stands for the salt bridge.', '|| mewakili titian garam.'],
    ],
    ['Iron (−0.44 V) is the anode and silver (+0.80 V) the cathode. The anode half-cell goes on the **left** written as metal | ion, then **||** for the salt bridge, then the cathode as ion | metal: **Fe(s) | Fe²⁺(aq) || Ag⁺(aq) | Ag(s)**. A single bar in the middle would mean there is no salt bridge.', 'Ferum (−0.44 V) ialah anod dan argentum (+0.80 V) ialah katod. Sel setengah anod di **kiri** ditulis logam | ion, kemudian **||** bagi titian garam, kemudian katod ditulis ion | logam: **Fe(s) | Fe²⁺(ak) || Ag⁺(ak) | Ag(p)**. Satu garis tunggal di tengah bermaksud tiada titian garam.'],
    {
      figure: daniell(
        { metal: L('Iron', 'Ferum'), solution: ['FeSO₄(aq)'], color: SC.green, metalColor: MC.Fe },
        { metal: L('Silver', 'Argentum'), solution: ['AgNO₃(aq)'], color: '#EEF3F6', metalColor: MC.Ag },
      ),
    }),

  q('b9_50', '1.3', 'advance', ['1.3 Fe/Ag Cell Voltage', '1.3 Voltan Sel Fe/Ag'],
    ['Calculate the standard cell voltage of the iron–silver cell. E°(Fe²⁺/Fe) = −0.44 V; E°(Ag⁺/Ag) = +0.80 V.', 'Hitung voltan sel piawai bagi sel ferum–argentum. E°(Fe²⁺/Fe) = −0.44 V; E°(Ag⁺/Ag) = +0.80 V.'],
    ['+1.24 V', '+0.36 V', '−1.24 V', '+2.04 V'],
    [
      ['Silver has the more positive E°, so it is the cathode.', 'Argentum mempunyai E° lebih positif, jadi ia katod.'],
      ['E°cell = E°(cathode) − E°(anode).', 'E°sel = E°(katod) − E°(anod).'],
    ],
    ['E°cell = +0.80 − (−0.44) = **+1.24 V**. +0.36 V comes from adding the two values. A real cell voltage is always positive. Do not multiply E° by the 2 in Fe + 2Ag⁺: E° values are not multiplied.', 'E°sel = +0.80 − (−0.44) = **+1.24 V**. +0.36 V terhasil daripada menambah kedua-dua nilai. Voltan sel sebenar sentiasa positif. Jangan darab E° dengan 2 dalam Fe + 2Ag⁺: nilai E° tidak didarab.'],
    {
      math: [{ expr: ECELL }],
      work: [
        { label: L('Cathode and anode', 'Katod dan anod'), expr: L('Ag (+0.80 V) cathode; Fe (−0.44 V) anode', 'Ag (+0.80 V) katod; Fe (−0.44 V) anod') },
        { label: L('Subtract', 'Tolak'), expr: L('E°cell = +0.80 − (−0.44) = +1.24 V', 'E°sel = +0.80 − (−0.44) = +1.24 V') },
      ],
    }),

  q('b9_51', '1.3', 'advance', ['1.3 Mg/Cu Cell Voltage', '1.3 Voltan Sel Mg/Cu'],
    ['A voltaic cell is built from Mg | Mg²⁺ and Cu²⁺ | Cu half-cells under standard conditions. E°(Mg²⁺/Mg) = −2.38 V; E°(Cu²⁺/Cu) = +0.34 V. What is the **cell voltage**?', 'Sel volta dibina daripada sel setengah Mg | Mg²⁺ dan Cu²⁺ | Cu pada keadaan piawai. E°(Mg²⁺/Mg) = −2.38 V; E°(Cu²⁺/Cu) = +0.34 V. Berapakah **voltan sel**?'],
    ['2.72 V', '2.04 V', '1.10 V', '−2.72 V'],
    [
      ['Copper is the cathode.', 'Kuprum ialah katod.'],
      ['Subtract the anode value from the cathode value.', 'Tolak nilai anod daripada nilai katod.'],
    ],
    ['E°cell = +0.34 − (−2.38) = **+2.72 V**. This is bigger than the Daniell cell (1.10 V) because Mg and Cu are **further apart** in the electrochemical series.', 'E°sel = +0.34 − (−2.38) = **+2.72 V**. Nilai ini lebih besar daripada sel Daniell (1.10 V) kerana Mg dan Cu **lebih jauh** dalam siri elektrokimia.'],
    {
      math: [{ expr: ECELL }],
      work: [{ label: L('Subtract', 'Tolak'), expr: L('E°cell = +0.34 − (−2.38) = +2.72 V', 'E°sel = +0.34 − (−2.38) = +2.72 V') }],
    }),

  q('b9_52', '1.3', 'refresh', ['1.3 Biggest Voltage', '1.3 Voltan Paling Besar'],
    ['Which pair of metals produces the **highest voltage** when used as the electrodes of a voltaic cell?', 'Pasangan logam manakah menghasilkan **voltan paling tinggi** apabila digunakan sebagai elektrod sel volta?'],
    [['Magnesium and silver', 'Magnesium dan argentum'], ['Zinc and copper', 'Zink dan kuprum'], ['Iron and copper', 'Ferum dan kuprum'], ['Lead and silver', 'Plumbum dan argentum']],
    [
      ['The further apart the metals are in the electrochemical series, the higher the voltage.', 'Lebih jauh jarak logam dalam siri elektrokimia, lebih tinggi voltannya.'],
      ['Find the pair with the largest difference in E°.', 'Cari pasangan dengan perbezaan E° paling besar.'],
    ],
    ['Mg (−2.38 V) and Ag (+0.80 V) differ by **3.18 V**, the largest gap. Zn/Cu gives 1.10 V, Fe/Cu gives 0.78 V and Pb/Ag gives 0.93 V.', 'Mg (−2.38 V) dan Ag (+0.80 V) berbeza sebanyak **3.18 V**, jurang paling besar. Zn/Cu memberikan 1.10 V, Fe/Cu memberikan 0.78 V dan Pb/Ag memberikan 0.93 V.']),

  q('b9_53', '1.3', 'refresh', ['1.3 Positive Terminal', '1.3 Terminal Positif'],
    ['**Diagram 1** shows a simple cell using zinc and copper in copper(II) sulphate solution. Which electrode is the **positive terminal**, and what happens there?', '**Rajah 1** menunjukkan sel ringkas menggunakan zink dan kuprum dalam larutan kuprum(II) sulfat. Elektrod manakah **terminal positif**, dan apakah yang berlaku di situ?'],
    [
      ['Copper; Cu²⁺ ions gain electrons to form copper', 'Kuprum; ion Cu²⁺ menerima elektron membentuk kuprum'],
      ['Copper; copper atoms lose electrons to form Cu²⁺ ions', 'Kuprum; atom kuprum kehilangan elektron membentuk ion Cu²⁺'],
      ['Zinc; zinc atoms lose electrons to form Zn²⁺ ions', 'Zink; atom zink kehilangan elektron membentuk ion Zn²⁺'],
      ['Zinc; Cu²⁺ ions gain electrons to form copper', 'Zink; ion Cu²⁺ menerima elektron membentuk kuprum'],
    ],
    [
      ['The less electropositive metal is the positive terminal.', 'Logam yang kurang elektropositif ialah terminal positif.'],
      ['Reduction occurs at the positive terminal (cathode).', 'Penurunan berlaku di terminal positif (katod).'],
    ],
    ['Copper is less electropositive, so it is the **positive terminal (cathode)**. Electrons arrive there from zinc and Cu²⁺ ions in the solution are **reduced**: Cu²⁺ + 2e⁻ → Cu, so the copper electrode becomes thicker. Zinc is the negative terminal and dissolves.', 'Kuprum kurang elektropositif, jadi ia **terminal positif (katod)**. Elektron tiba di situ dari zink dan ion Cu²⁺ dalam larutan **diturunkan**: Cu²⁺ + 2e⁻ → Cu, jadi elektrod kuprum semakin tebal. Zink ialah terminal negatif dan melarut.'],
    {
      figure: {
        kind: 'voltcell',
        setup: 'simple',
        left: { metal: L('Zinc', 'Zink'), metalColor: MC.Zn },
        right: { metal: L('Copper', 'Kuprum'), metalColor: MC.Cu },
        solution: [L('Copper(II) sulphate solution', 'Larutan kuprum(II) sulfat')],
        color: SC.blue,
      },
    }),

  q('b9_54', '1.3', 'refresh', ['1.3 Daniell Cell Over Time', '1.3 Sel Daniell Selepas Beberapa Ketika'],
    ['**Diagram 1** shows a Daniell cell. After the cell has been used for some time, what happens to the **copper(II) sulphate solution**?', '**Rajah 1** menunjukkan sel Daniell. Selepas sel digunakan untuk beberapa ketika, apakah yang berlaku kepada **larutan kuprum(II) sulfat**?'],
    [
      ['The blue colour becomes paler', 'Warna biru menjadi semakin pudar'],
      ['The blue colour becomes darker', 'Warna biru menjadi semakin pekat'],
      ['It turns colourless at once', 'Ia terus menjadi tidak berwarna'],
      ['The blue colour does not change', 'Warna biru tidak berubah'],
    ],
    [
      ['At the copper electrode, Cu²⁺ + 2e⁻ → Cu.', 'Di elektrod kuprum, Cu²⁺ + 2e⁻ → Cu.'],
      ['The blue colour comes from Cu²⁺ ions.', 'Warna biru datang daripada ion Cu²⁺.'],
    ],
    ['Cu²⁺ ions are **reduced and deposited** as copper, so their concentration falls and the **blue colour fades** slowly. At the same time, the zinc electrode becomes thinner as Zn²⁺ ions form.', 'Ion Cu²⁺ **diturunkan dan terenap** sebagai kuprum, jadi kepekatannya berkurang dan **warna biru semakin pudar** secara perlahan. Pada masa yang sama, elektrod zink menipis kerana ion Zn²⁺ terbentuk.'],
    {
      figure: daniell(
        { metal: L('Zinc', 'Zink'), solution: ['ZnSO₄(aq)'], color: SC.pale, metalColor: MC.Zn },
        { metal: L('Copper', 'Kuprum'), solution: ['CuSO₄(aq)'], color: SC.blue, metalColor: MC.Cu },
      ),
    }),

  q('b9_55', '1.3', 'advance', ['1.3 Reading a Cell Notation', '1.3 Membaca Notasi Sel'],
    ['The cell notation of a voltaic cell is `Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s)`. What is the **overall ionic equation**?', 'Notasi sel bagi suatu sel volta ialah `Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s)`. Apakah **persamaan ion keseluruhan**?'],
    ['Mg + 2Ag⁺ → Mg²⁺ + 2Ag', 'Mg²⁺ + 2Ag → Mg + 2Ag⁺', 'Mg + Ag⁺ → Mg²⁺ + Ag', 'Mg + 2Ag → Mg²⁺ + 2Ag⁺'],
    [
      ['The left side is the anode: Mg is oxidised.', 'Sebelah kiri ialah anod: Mg dioksidakan.'],
      ['Balance the electrons: Mg gives 2, each Ag⁺ takes 1.', 'Seimbangkan elektron: Mg memberi 2, setiap Ag⁺ menerima 1.'],
    ],
    ['Anode: Mg → Mg²⁺ + 2e⁻. Cathode: Ag⁺ + e⁻ → Ag, doubled to take 2 electrons. Adding them: **Mg + 2Ag⁺ → Mg²⁺ + 2Ag**. "Mg + Ag⁺ → Mg²⁺ + Ag" is unbalanced in charge.', 'Anod: Mg → Mg²⁺ + 2e⁻. Katod: Ag⁺ + e⁻ → Ag, digandakan untuk menerima 2 elektron. Jumlahkan: **Mg + 2Ag⁺ → Mg²⁺ + 2Ag**. "Mg + Ag⁺ → Mg²⁺ + Ag" tidak seimbang dari segi cas.']),

  q('b9_56', '1.3', 'refresh', ['1.3 Electron and Current Flow', '1.3 Aliran Elektron dan Arus'],
    ['Which statement about the flow in the **external circuit** of a voltaic cell is **correct**?', 'Pernyataan manakah yang **betul** tentang aliran dalam **litar luar** sel volta?'],
    [
      ['Electrons flow from the negative terminal to the positive terminal', 'Elektron mengalir dari terminal negatif ke terminal positif'],
      ['Electrons flow from the positive terminal to the negative terminal', 'Elektron mengalir dari terminal positif ke terminal negatif'],
      ['Current flows from the negative terminal to the positive terminal', 'Arus mengalir dari terminal negatif ke terminal positif'],
      ['Ions flow through the connecting wire', 'Ion mengalir melalui wayar penyambung'],
    ],
    [
      ['Electrons leave the anode, where they are released.', 'Elektron meninggalkan anod, tempat elektron dibebaskan.'],
      ['Conventional current is opposite to electron flow.', 'Arus konvensional berlawanan arah dengan aliran elektron.'],
    ],
    ['Electrons are released at the anode (negative terminal) and flow through the wire to the cathode (positive terminal). **Current** is taken to flow the opposite way, from + to −. Ions move only through the solution and salt bridge.', 'Elektron dibebaskan di anod (terminal negatif) dan mengalir melalui wayar ke katod (terminal positif). **Arus** dianggap mengalir ke arah sebaliknya, dari + ke −. Ion hanya bergerak melalui larutan dan titian garam.']),

  q('b9_57', '1.3', 'refresh', ['1.3 Potato Cell', '1.3 Sel Kentang'],
    ['Copper and zinc plates pushed into a potato can light an LED. What is the role of the **potato**?', 'Kepingan kuprum dan zink yang dicucuk ke dalam kentang boleh menyalakan LED. Apakah peranan **kentang**?'],
    [
      ['Its juice contains ions that act as the electrolyte', 'Jusnya mengandungi ion yang bertindak sebagai elektrolit'],
      ['It supplies electrons to the copper plate', 'Ia membekalkan elektron kepada kepingan kuprum'],
      ['It is the negative terminal of the cell', 'Ia terminal negatif sel'],
      ['It stores electrical energy like a battery', 'Ia menyimpan tenaga elektrik seperti bateri'],
    ],
    [
      ['A cell needs two different metals and an electrolyte.', 'Sel memerlukan dua logam berbeza dan elektrolit.'],
      ['Which part provides the free-moving ions?', 'Bahagian manakah membekalkan ion yang bebas bergerak?'],
    ],
    ['The potato juice contains **dissolved ions**, so it acts as the **electrolyte**. Zinc is the negative terminal (it is oxidised) and copper is the positive terminal. The potato does not store energy: the energy comes from the redox reaction.', 'Jus kentang mengandungi **ion terlarut**, jadi ia bertindak sebagai **elektrolit**. Zink ialah terminal negatif (dioksidakan) dan kuprum ialah terminal positif. Kentang tidak menyimpan tenaga: tenaga datang daripada tindak balas redoks.']),

  q('b9_58', '1.3', 'advance', ['1.3 Order from Cell Voltages', '1.3 Susunan daripada Voltan Sel'],
    ['**Table 1** shows the voltage and the negative terminal of three cells made by pairing metals P, Q and R with copper. Which arrangement shows the metals in order of **increasing electropositivity**?', '**Jadual 1** menunjukkan voltan dan terminal negatif bagi tiga sel yang dibina dengan memasangkan logam P, Q dan R dengan kuprum. Susunan manakah yang menunjukkan logam mengikut **keelektropositifan menaik**?'],
    ['R, Cu, P, Q', 'Q, P, Cu, R', 'Cu, R, P, Q', 'R, P, Cu, Q'],
    [
      ['If copper is the negative terminal, the other metal is below copper.', 'Jika kuprum ialah terminal negatif, logam lain berada di bawah kuprum.'],
      ['A bigger voltage means the metals are further apart.', 'Voltan lebih besar bermaksud logam lebih jauh antara satu sama lain.'],
    ],
    ['P and Q are negative terminals, so both are **more electropositive than Cu**; Q gives the bigger voltage (2.7 V), so Q is furthest above copper. In the R–Cu cell, copper is negative, so **R is less electropositive than Cu**. Increasing electropositivity: **R, Cu, P, Q**.', 'P dan Q ialah terminal negatif, jadi kedua-duanya **lebih elektropositif daripada Cu**; Q memberikan voltan lebih besar (2.7 V), jadi Q paling jauh di atas kuprum. Dalam sel R–Cu, kuprum ialah negatif, jadi **R kurang elektropositif daripada Cu**. Keelektropositifan menaik: **R, Cu, P, Q**.'],
    {
      figure: {
        kind: 'table',
        caption: TAB,
        head: [L('Pair of metals', 'Pasangan logam'), L('Voltage / V', 'Voltan / V'), L('Negative terminal', 'Terminal negatif')],
        rows: [['P, Cu', '0.5', 'P'], ['Q, Cu', '2.7', 'Q'], ['R, Cu', '0.4', 'Cu']],
      },
    }),

  q('b9_59', '1.3', 'advance', ['1.3 Tin and Chlorine Cell', '1.3 Sel Stanum dan Klorin'],
    ['A voltaic cell is made from a Sn²⁺/Sn half-cell and a Cl₂/Cl⁻ half-cell (platinum electrode). E°(Sn²⁺/Sn) = −0.14 V; E°(Cl₂/Cl⁻) = +1.36 V. Which statement is **correct**?', 'Sel volta dibina daripada sel setengah Sn²⁺/Sn dan sel setengah Cl₂/Cl⁻ (elektrod platinum). E°(Sn²⁺/Sn) = −0.14 V; E°(Cl₂/Cl⁻) = +1.36 V. Pernyataan manakah yang **betul**?'],
    [
      ['Tin is the negative terminal and E°cell = +1.50 V', 'Stanum ialah terminal negatif dan E°sel = +1.50 V'],
      ['Tin is the positive terminal and E°cell = +1.50 V', 'Stanum ialah terminal positif dan E°sel = +1.50 V'],
      ['Tin is the negative terminal and E°cell = +1.22 V', 'Stanum ialah terminal negatif dan E°sel = +1.22 V'],
      ['Chlorine is oxidised at the platinum electrode', 'Klorin dioksidakan di elektrod platinum'],
    ],
    [
      ['Which half-cell has the more negative E°?', 'Sel setengah manakah mempunyai E° lebih negatif?'],
      ['Chlorine is a strong oxidising agent, so it is reduced.', 'Klorin ialah agen pengoksidaan kuat, jadi ia diturunkan.'],
    ],
    ['Tin has the more negative E°, so Sn → Sn²⁺ + 2e⁻: **tin is the anode, the negative terminal**. Chlorine is reduced at the platinum: Cl₂ + 2e⁻ → 2Cl⁻. E°cell = +1.36 − (−0.14) = **+1.50 V**. +1.22 V comes from adding the values.', 'Stanum mempunyai E° lebih negatif, jadi Sn → Sn²⁺ + 2e⁻: **stanum ialah anod, terminal negatif**. Klorin diturunkan di platinum: Cl₂ + 2e⁻ → 2Cl⁻. E°sel = +1.36 − (−0.14) = **+1.50 V**. +1.22 V terhasil daripada menambah nilai.'],
    {
      math: [{ expr: ECELL }],
      work: [
        { label: L('Anode', 'Anod'), expr: L('Sn (−0.14 V) is more negative → anode', 'Sn (−0.14 V) lebih negatif → anod') },
        { label: L('Subtract', 'Tolak'), expr: L('E°cell = +1.36 − (−0.14) = +1.50 V', 'E°sel = +1.36 − (−0.14) = +1.50 V') },
      ],
    }),

  /* ===================== 1.4 Electrolytic Cell ===================== */
  q('b9_60', '1.4', 'refresh', ['1.4 Electrolyte or Not?', '1.4 Elektrolit atau Bukan?'],
    ['Which substance is a **non-electrolyte**?', 'Bahan manakah ialah **bukan elektrolit**?'],
    [['Glucose solution', 'Larutan glukosa'], ['Molten lead(II) bromide', 'Leburan plumbum(II) bromida'], ['Sodium chloride solution', 'Larutan natrium klorida'], ['Dilute hydrochloric acid', 'Asid hidroklorik cair']],
    [
      ['An electrolyte conducts electricity because it has free-moving ions.', 'Elektrolit mengkonduksikan elektrik kerana mempunyai ion yang bebas bergerak.'],
      ['Which substance is made of molecules only?', 'Bahan manakah hanya terdiri daripada molekul?'],
    ],
    ['Glucose is a covalent compound that dissolves as **molecules**, with no free ions, so it is a **non-electrolyte** (like acetamide in the textbook). Molten PbBr₂, NaCl solution and dilute HCl all contain free-moving ions.', 'Glukosa ialah sebatian kovalen yang larut sebagai **molekul**, tanpa ion bebas, jadi ia **bukan elektrolit** (seperti asetamida dalam buku teks). Leburan PbBr₂, larutan NaCl dan HCl cair semuanya mengandungi ion yang bebas bergerak.']),

  q('b9_61', '1.4', 'refresh', ['1.4 What Carries the Charge?', '1.4 Apakah yang Membawa Cas?'],
    ['Which particles carry the electric charge through **molten lead(II) bromide**?', 'Zarah manakah yang membawa cas elektrik melalui **leburan plumbum(II) bromida**?'],
    [['Free-moving ions', 'Ion yang bebas bergerak'], ['Free electrons', 'Elektron bebas'], ['Molecules', 'Molekul'], ['Atoms', 'Atom']],
    [
      ['Lead(II) bromide is an ionic compound.', 'Plumbum(II) bromida ialah sebatian ion.'],
      ['Metals conduct with electrons; electrolytes do not.', 'Logam mengkonduksi dengan elektron; elektrolit tidak.'],
    ],
    ['When PbBr₂ melts, its **Pb²⁺ and Br⁻ ions** become free to move and carry the charge, and the compound is decomposed. A metal conductor such as copper carries charge with **free electrons** and is not chemically changed (Table 1.8).', 'Apabila PbBr₂ melebur, **ion Pb²⁺ dan Br⁻** menjadi bebas bergerak dan membawa cas, dan sebatian itu diuraikan. Konduktor logam seperti kuprum membawa cas dengan **elektron bebas** dan tidak berubah secara kimia (Jadual 1.8).']),

  q('b9_62', '1.4', 'refresh', ['1.4 Molten PbBr₂ at the Cathode', '1.4 Leburan PbBr₂ di Katod'],
    ['What is the half-equation at the **cathode** during the electrolysis of molten lead(II) bromide?', 'Apakah persamaan setengah di **katod** semasa elektrolisis leburan plumbum(II) bromida?'],
    ['Pb²⁺ + 2e⁻ → Pb', '2Br⁻ → Br₂ + 2e⁻', 'Pb → Pb²⁺ + 2e⁻', '2H⁺ + 2e⁻ → H₂'],
    [
      ['The cathode attracts cations.', 'Katod menarik kation.'],
      ['Reduction (gain of electrons) happens at the cathode.', 'Penurunan (penerimaan elektron) berlaku di katod.'],
    ],
    ['Pb²⁺ ions move to the cathode and **gain electrons**: **Pb²⁺ + 2e⁻ → Pb**, forming grey lead. Bromide ions are discharged at the anode. There are no H⁺ ions because there is no water.', 'Ion Pb²⁺ bergerak ke katod dan **menerima elektron**: **Pb²⁺ + 2e⁻ → Pb**, membentuk plumbum kelabu. Ion bromida dinyahcas di anod. Tiada ion H⁺ kerana tiada air.']),

  q('b9_63', '1.4', 'refresh', ['1.4 Why Melt It?', '1.4 Mengapa Dileburkan?'],
    ['Why does **solid** lead(II) bromide **not** conduct electricity?', 'Mengapakah plumbum(II) bromida **pepejal** **tidak** mengkonduksikan elektrik?'],
    [
      ['Its ions are held in fixed positions and cannot move freely', 'Ionnya berada pada kedudukan tetap dan tidak bebas bergerak'],
      ['It has no ions in the solid state', 'Ia tiada ion dalam keadaan pepejal'],
      ['It is a covalent compound', 'Ia sebatian kovalen'],
      ['Its electrons are held too strongly', 'Elektronnya dipegang terlalu kuat'],
    ],
    [
      ['Solid PbBr₂ is still made of ions.', 'PbBr₂ pepejal masih terdiri daripada ion.'],
      ['What changes when it melts?', 'Apakah yang berubah apabila ia melebur?'],
    ],
    ['Solid PbBr₂ **does contain ions**, but they are locked in a lattice and **cannot move**. Heating it until molten frees the ions, so it then conducts and is electrolysed. It is an ionic compound, not covalent.', 'PbBr₂ pepejal **memang mengandungi ion**, tetapi ion itu terikat dalam kekisi dan **tidak boleh bergerak**. Pemanasan sehingga melebur membebaskan ion, jadi ia mengkonduksi dan dielektrolisiskan. Ia sebatian ion, bukan kovalen.']),

  q('b9_64', '1.4', 'advance', ['1.4 CuSO₄ with Carbon Electrodes', '1.4 CuSO₄ dengan Elektrod Karbon'],
    ['**Diagram 1** shows the electrolysis of copper(II) sulphate solution using **carbon electrodes**. What is the half-equation at the **anode**?', '**Rajah 1** menunjukkan elektrolisis larutan kuprum(II) sulfat menggunakan **elektrod karbon**. Apakah persamaan setengah di **anod**?'],
    ['4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Cu²⁺ + 2e⁻ → Cu', 'Cu → Cu²⁺ + 2e⁻', 'SO₄²⁻ → SO₂ + O₂ + 2e⁻'],
    [
      ['SO₄²⁻ and OH⁻ move to the anode.', 'SO₄²⁻ dan OH⁻ bergerak ke anod.'],
      ['Sulphate ions are not discharged in aqueous solution.', 'Ion sulfat tidak dinyahcas dalam larutan akueus.'],
    ],
    ['At the carbon anode, OH⁻ (E° = +0.40 V) is discharged rather than SO₄²⁻: **4OH⁻ → O₂ + 2H₂O + 4e⁻**, giving bubbles of **colourless gas** that relights a glowing wooden splint. Cu → Cu²⁺ + 2e⁻ would only happen with a copper anode.', 'Di anod karbon, OH⁻ (E° = +0.40 V) dinyahcas dan bukan SO₄²⁻: **4OH⁻ → O₂ + 2H₂O + 4e⁻**, menghasilkan gelembung **gas tidak berwarna** yang menyalakan kayu uji berbara. Cu → Cu²⁺ + 2e⁻ hanya berlaku dengan anod kuprum.'],
    {
      figure: {
        kind: 'electrolysis',
        left: { label: [L('Carbon', 'Karbon'), L('(anode)', '(anod)')] },
        right: { label: [L('Carbon', 'Karbon'), L('(cathode)', '(katod)')] },
        electrolyte: L('Copper(II) sulphate solution', 'Larutan kuprum(II) sulfat'),
        color: SC.blue,
      },
    }),

  q('b9_65', '1.4', 'refresh', ['1.4 Colour of CuSO₄', '1.4 Warna CuSO₄'],
    ['During the electrolysis of copper(II) sulphate solution with **carbon electrodes**, what happens to the blue colour and why?', 'Semasa elektrolisis larutan kuprum(II) sulfat dengan **elektrod karbon**, apakah yang berlaku kepada warna biru dan mengapa?'],
    [
      ['It fades, because Cu²⁺ ions are discharged at the cathode', 'Ia pudar, kerana ion Cu²⁺ dinyahcas di katod'],
      ['It stays the same, because Cu²⁺ ions form at the anode', 'Ia tidak berubah, kerana ion Cu²⁺ terbentuk di anod'],
      ['It becomes darker, because water is removed', 'Ia menjadi lebih pekat, kerana air dikeluarkan'],
      ['It fades, because SO₄²⁻ ions are discharged at the anode', 'Ia pudar, kerana ion SO₄²⁻ dinyahcas di anod'],
    ],
    [
      ['Carbon is inert: it does not dissolve.', 'Karbon lengai: ia tidak melarut.'],
      ['Which ion gives the blue colour?', 'Ion manakah memberikan warna biru?'],
    ],
    ['Cu²⁺ ions are discharged at the cathode (Cu²⁺ + 2e⁻ → Cu) and nothing replaces them, because the carbon anode is inert. The Cu²⁺ concentration falls, so the **blue colour fades**. With a copper anode the colour would stay the same.', 'Ion Cu²⁺ dinyahcas di katod (Cu²⁺ + 2e⁻ → Cu) dan tiada yang menggantikannya, kerana anod karbon lengai. Kepekatan Cu²⁺ berkurang, jadi **warna biru semakin pudar**. Dengan anod kuprum, warnanya tidak berubah.']),

  q('b9_66', '1.4', 'advance', ['1.4 Copper Electrodes', '1.4 Elektrod Kuprum'],
    ['**Diagram 1** shows the electrolysis of copper(II) sulphate solution using **copper electrodes**. What happens at the **anode**?', '**Rajah 1** menunjukkan elektrolisis larutan kuprum(II) sulfat menggunakan **elektrod kuprum**. Apakah yang berlaku di **anod**?'],
    [
      ['Copper atoms ionise: Cu → Cu²⁺ + 2e⁻', 'Atom kuprum mengion: Cu → Cu²⁺ + 2e⁻'],
      ['Oxygen gas is released: 4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Gas oksigen terbebas: 4OH⁻ → O₂ + 2H₂O + 4e⁻'],
      ['Copper is deposited: Cu²⁺ + 2e⁻ → Cu', 'Kuprum terenap: Cu²⁺ + 2e⁻ → Cu'],
      ['Sulphate ions are discharged', 'Ion sulfat dinyahcas'],
    ],
    [
      ['Copper is an active electrode.', 'Kuprum ialah elektrod aktif.'],
      ['The type of electrode is one of the three factors.', 'Jenis elektrod ialah salah satu daripada tiga faktor.'],
    ],
    ['With an **active copper anode**, the anode itself is oxidised: **Cu → Cu²⁺ + 2e⁻**, so the anode becomes thinner and no gas is released. At the cathode, Cu²⁺ + 2e⁻ → Cu. Cu²⁺ forms and is discharged at the same rate, so the blue colour stays the same.', 'Dengan **anod kuprum yang aktif**, anod itu sendiri dioksidakan: **Cu → Cu²⁺ + 2e⁻**, jadi anod menipis dan tiada gas terbebas. Di katod, Cu²⁺ + 2e⁻ → Cu. Cu²⁺ terbentuk dan dinyahcas pada kadar yang sama, jadi warna biru tidak berubah.'],
    {
      figure: {
        kind: 'electrolysis',
        left: { label: [L('Copper', 'Kuprum'), L('(anode)', '(anod)')], color: MC.Cu },
        right: { label: [L('Copper', 'Kuprum'), L('(cathode)', '(katod)')], color: MC.Cu },
        electrolyte: L('Copper(II) sulphate solution', 'Larutan kuprum(II) sulfat'),
        color: SC.blue,
      },
    }),

  q('b9_67', '1.4', 'advance', ['1.4 Very Dilute Acid', '1.4 Asid Sangat Cair'],
    ['**0.0001 mol dm⁻³** hydrochloric acid is electrolysed with carbon electrodes. Which test **identifies** the gas collected at the anode?', 'Asid hidroklorik **0.0001 mol dm⁻³** dielektrolisiskan dengan elektrod karbon. Ujian manakah yang **mengenal pasti** gas yang terkumpul di anod?'],
    [
      ['It relights a glowing wooden splint', 'Ia menyalakan kayu uji berbara'],
      ['It bleaches moist blue litmus paper', 'Ia melunturkan kertas litmus biru lembap'],
      ['It burns with a "pop" sound', 'Ia terbakar dengan bunyi "pop"'],
      ['It turns limewater chalky', 'Ia mengeruhkan air kapur'],
    ],
    [
      ['In very dilute HCl, the Cl⁻ concentration is low.', 'Dalam HCl sangat cair, kepekatan Cl⁻ rendah.'],
      ['Then E° decides: OH⁻ (+0.40 V) beats Cl⁻ (+1.36 V).', 'Maka E° menentukan: OH⁻ (+0.40 V) mengatasi Cl⁻ (+1.36 V).'],
    ],
    ['In very dilute acid, Cl⁻ is not concentrated enough, so OH⁻ ions (less positive E°) are discharged: 4OH⁻ → O₂ + 2H₂O + 4e⁻. **Oxygen relights a glowing splint**. Bleaching litmus is the test for chlorine, which forms in 1.0 mol dm⁻³ HCl. The "pop" test is for hydrogen, made at the cathode.', 'Dalam asid sangat cair, kepekatan Cl⁻ tidak cukup tinggi, jadi ion OH⁻ (E° kurang positif) dinyahcas: 4OH⁻ → O₂ + 2H₂O + 4e⁻. **Oksigen menyalakan kayu uji berbara**. Pelunturan litmus ialah ujian bagi klorin, yang terbentuk dalam HCl 1.0 mol dm⁻³. Ujian "pop" ialah bagi hidrogen, yang terhasil di katod.']),

  q('b9_68', '1.4', 'advance', ['1.4 Cathode Product', '1.4 Hasil di Katod'],
    ['Sodium chloride solution is electrolysed using carbon electrodes. What is formed at the **cathode**, and why?', 'Larutan natrium klorida dielektrolisiskan menggunakan elektrod karbon. Apakah yang terbentuk di **katod**, dan mengapa?'],
    [
      ['Hydrogen gas, because H⁺ has a more positive E° than Na⁺', 'Gas hidrogen, kerana H⁺ mempunyai E° lebih positif daripada Na⁺'],
      ['Sodium metal, because Na⁺ is more concentrated than H⁺', 'Logam natrium, kerana Na⁺ lebih pekat daripada H⁺'],
      ['Hydrogen gas, because H⁺ has a more negative E° than Na⁺', 'Gas hidrogen, kerana H⁺ mempunyai E° lebih negatif daripada Na⁺'],
      ['Chlorine gas, because Cl⁻ is attracted to the cathode', 'Gas klorin, kerana Cl⁻ tertarik ke katod'],
    ],
    [
      ['At the cathode, the cation with the more positive E° is discharged.', 'Di katod, kation dengan E° lebih positif dinyahcas.'],
      ['E°(Na⁺/Na) = −2.71 V; E°(H⁺/H₂) = 0.00 V.', 'E°(Na⁺/Na) = −2.71 V; E°(H⁺/H₂) = 0.00 V.'],
    ],
    ['Na⁺ and H⁺ both move to the cathode. H⁺ has the **more positive E° (0.00 V vs −2.71 V)**, so it is discharged: 2H⁺ + 2e⁻ → H₂. Concentration only matters for halide ions at the anode, so Na⁺ is not discharged even though it is more concentrated.', 'Na⁺ dan H⁺ kedua-duanya bergerak ke katod. H⁺ mempunyai **E° lebih positif (0.00 V berbanding −2.71 V)**, jadi ia dinyahcas: 2H⁺ + 2e⁻ → H₂. Kepekatan hanya penting bagi ion halida di anod, jadi Na⁺ tidak dinyahcas walaupun lebih pekat.']),

  q('b9_69', '1.4', 'refresh', ['1.4 Concentrated CuCl₂', '1.4 CuCl₂ Pekat'],
    ['**1.0 mol dm⁻³** copper(II) chloride solution is electrolysed with carbon electrodes. What is **observed at the anode**?', 'Larutan kuprum(II) klorida **1.0 mol dm⁻³** dielektrolisiskan dengan elektrod karbon. Apakah yang **diperhatikan di anod**?'],
    [
      ['A yellowish-green gas is released', 'Gas kuning kehijauan terbebas'],
      ['A colourless gas that relights a glowing splint is released', 'Gas tidak berwarna yang menyalakan kayu uji berbara terbebas'],
      ['A brown solid is deposited', 'Pepejal perang terenap'],
      ['The anode becomes thinner', 'Anod menjadi semakin nipis'],
    ],
    [
      ['Cl⁻ is concentrated here.', 'Cl⁻ pekat di sini.'],
      ['Carbon is inert, so the anode does not dissolve.', 'Karbon lengai, jadi anod tidak melarut.'],
    ],
    ['In concentrated CuCl₂, **Cl⁻ ions** are discharged: 2Cl⁻ → Cl₂ + 2e⁻, so **yellowish-green chlorine** bubbles off. In 0.0001 mol dm⁻³ CuCl₂, oxygen (colourless) forms instead. The brown solid forms at the cathode, and the anode only thins if it is copper.', 'Dalam CuCl₂ pekat, **ion Cl⁻** dinyahcas: 2Cl⁻ → Cl₂ + 2e⁻, jadi **klorin kuning kehijauan** terbebas. Dalam CuCl₂ 0.0001 mol dm⁻³, oksigen (tidak berwarna) terbentuk. Pepejal perang terbentuk di katod, dan anod hanya menipis jika ia kuprum.']),

  q('b9_70', '1.4', 'refresh', ['1.4 Anode in Potassium Nitrate', '1.4 Anod dalam Kalium Nitrat'],
    ['Potassium nitrate solution is electrolysed using carbon electrodes. Which ion is **discharged at the anode**?', 'Larutan kalium nitrat dielektrolisiskan menggunakan elektrod karbon. Ion manakah yang **dinyahcas di anod**?'],
    ['OH⁻', 'NO₃⁻', 'K⁺', 'H⁺'],
    [
      ['Only anions move to the anode.', 'Hanya anion bergerak ke anod.'],
      ['Nitrate and sulphate ions are not discharged in aqueous solution.', 'Ion nitrat dan sulfat tidak dinyahcas dalam larutan akueus.'],
    ],
    ['NO₃⁻ and OH⁻ (from water) move to the anode. **OH⁻** is discharged: 4OH⁻ → O₂ + 2H₂O + 4e⁻, so oxygen is released. K⁺ and H⁺ are cations and move to the cathode, where hydrogen forms.', 'NO₃⁻ dan OH⁻ (daripada air) bergerak ke anod. **OH⁻** dinyahcas: 4OH⁻ → O₂ + 2H₂O + 4e⁻, jadi oksigen terbebas. K⁺ dan H⁺ ialah kation dan bergerak ke katod, tempat hidrogen terbentuk.']),

  q('b9_71', '1.4', 'advance', ['1.4 Electroplating', '1.4 Penyaduran'],
    ['**Diagram 1** shows an iron spoon being **electroplated with copper**. Why does the blue colour of the solution **stay the same**?', '**Rajah 1** menunjukkan sudu besi sedang **disadur dengan kuprum**. Mengapakah warna biru larutan **tidak berubah**?'],
    [
      ['Cu²⁺ ions form at the anode at the same rate as they are discharged at the cathode', 'Ion Cu²⁺ terbentuk di anod pada kadar yang sama dengan ion Cu²⁺ dinyahcas di katod'],
      ['No ions are discharged during electroplating', 'Tiada ion dinyahcas semasa penyaduran'],
      ['Iron ions replace the copper(II) ions', 'Ion ferum menggantikan ion kuprum(II)'],
      ['The current is too small to change the colour', 'Arus terlalu kecil untuk mengubah warna'],
    ],
    [
      ['The copper plate is the anode. Is copper active or inert?', 'Kepingan kuprum ialah anod. Adakah kuprum aktif atau lengai?'],
      ['Count the Cu²⁺ ions gained and lost.', 'Kira ion Cu²⁺ yang bertambah dan berkurang.'],
    ],
    ['The copper **anode** ionises (Cu → Cu²⁺ + 2e⁻) while Cu²⁺ is deposited on the **spoon (cathode)** (Cu²⁺ + 2e⁻ → Cu). Both happen at the **same rate**, so the Cu²⁺ concentration and the blue colour do not change. The spoon is the cathode, so the iron does not dissolve.', '**Anod** kuprum mengion (Cu → Cu²⁺ + 2e⁻) manakala Cu²⁺ terenap pada **sudu (katod)** (Cu²⁺ + 2e⁻ → Cu). Kedua-duanya berlaku pada **kadar yang sama**, jadi kepekatan Cu²⁺ dan warna biru tidak berubah. Sudu ialah katod, jadi besi tidak melarut.'],
    {
      figure: {
        kind: 'electrolysis',
        ammeter: true,
        left: { label: [L('Copper', 'Kepingan'), L('plate', 'kuprum')], color: MC.Cu },
        right: { label: [L('Iron', 'Sudu'), L('spoon', 'besi')], color: MC.Fe },
        electrolyte: L('Copper(II) sulphate solution', 'Larutan kuprum(II) sulfat'),
        color: SC.blue,
      },
    }),

  q('b9_72', '1.4', 'refresh', ['1.4 Silver Plating', '1.4 Penyaduran Argentum'],
    ['An iron key is to be **electroplated with silver**. Which set-up is **correct**?', 'Sebatang kunci besi hendak **disadur dengan argentum**. Susunan manakah yang **betul**?'],
    [
      ['Anode: silver; Cathode: iron key; Electrolyte: silver nitrate solution', 'Anod: argentum; Katod: kunci besi; Elektrolit: larutan argentum nitrat'],
      ['Anode: iron key; Cathode: silver; Electrolyte: silver nitrate solution', 'Anod: kunci besi; Katod: argentum; Elektrolit: larutan argentum nitrat'],
      ['Anode: silver; Cathode: iron key; Electrolyte: iron(II) sulphate solution', 'Anod: argentum; Katod: kunci besi; Elektrolit: larutan ferum(II) sulfat'],
      ['Anode: carbon; Cathode: silver; Electrolyte: sodium nitrate solution', 'Anod: karbon; Katod: argentum; Elektrolit: larutan natrium nitrat'],
    ],
    [
      ['The object to be plated is where metal is deposited.', 'Objek yang hendak disadur ialah tempat logam terenap.'],
      ['The electrolyte must contain ions of the plating metal.', 'Elektrolit mesti mengandungi ion logam penyadur.'],
    ],
    ['The **object (key) is the cathode**, where Ag⁺ + e⁻ → Ag deposits silver. The **plating metal (silver) is the anode**, which dissolves to replace the Ag⁺ ions. The **electrolyte contains Ag⁺ ions** (silver nitrate). A small current gives an even, firm coating.', '**Objek (kunci) ialah katod**, tempat Ag⁺ + e⁻ → Ag mengenapkan argentum. **Logam penyadur (argentum) ialah anod**, yang melarut untuk menggantikan ion Ag⁺. **Elektrolit mengandungi ion Ag⁺** (argentum nitrat). Arus kecil memberikan salutan yang rata dan kukuh.']),

  q('b9_73', '1.4', 'refresh', ['1.4 Why Purify Copper?', '1.4 Mengapa Menulenkan Kuprum?'],
    ['Copper from smelting is about 99.5% pure. Why must copper used in **electrical wiring** be purified to 99.99%?', 'Kuprum daripada peleburan berketulenan kira-kira 99.5%. Mengapakah kuprum untuk **pendawaian elektrik** mesti ditulenkan kepada 99.99%?'],
    [
      ['Impurities lower the electrical conductivity of copper', 'Bendasing mengurangkan kekonduksian elektrik kuprum'],
      ['Impurities make copper more expensive to sell', 'Bendasing menjadikan kuprum lebih mahal'],
      ['Pure copper rusts more slowly than impure copper', 'Kuprum tulen berkarat lebih perlahan daripada kuprum tak tulen'],
      ['Impure copper cannot be drawn into wires', 'Kuprum tak tulen tidak boleh ditarik menjadi dawai'],
    ],
    [
      ['Wires must carry current with as little resistance as possible.', 'Wayar mesti membawa arus dengan rintangan yang serendah mungkin.'],
      ['Copper does not rust; only iron rusts.', 'Kuprum tidak berkarat; hanya besi berkarat.'],
    ],
    ['Even small amounts of impurities **reduce copper\'s electrical conductivity**, wasting energy as heat. Electrolytic purification gives very pure copper at the cathode. "Rusting" applies only to iron.', 'Sedikit bendasing pun **mengurangkan kekonduksian elektrik kuprum**, membazirkan tenaga sebagai haba. Penulenan secara elektrolisis menghasilkan kuprum yang sangat tulen di katod. "Pengaratan" hanya untuk besi.']),

  q('b9_74', '1.4', 'advance', ['1.4 Comparing Cells', '1.4 Membandingkan Sel'],
    ['Which statement is true for **both** a voltaic cell and an electrolytic cell?', 'Pernyataan manakah yang benar bagi **kedua-dua** sel volta dan sel elektrolisis?'],
    [
      ['Oxidation occurs at the anode', 'Pengoksidaan berlaku di anod'],
      ['The anode is the positive terminal', 'Anod ialah terminal positif'],
      ['Electrical energy is changed into chemical energy', 'Tenaga elektrik ditukar kepada tenaga kimia'],
      ['A battery is needed for the reaction', 'Bateri diperlukan untuk tindak balas'],
    ],
    [
      ['The names anode and cathode are defined by the reaction, not by the sign.', 'Nama anod dan katod ditentukan oleh tindak balas, bukan tanda terminal.'],
      ['The anode is positive in an electrolytic cell but negative in a voltaic cell.', 'Anod positif dalam sel elektrolisis tetapi negatif dalam sel volta.'],
    ],
    ['In **every** cell, **oxidation happens at the anode** and reduction at the cathode. The anode\'s sign differs: negative in a voltaic cell, positive in an electrolytic cell. Only the electrolytic cell needs a battery and changes electrical energy into chemical energy.', 'Dalam **setiap** sel, **pengoksidaan berlaku di anod** dan penurunan di katod. Tanda anod berbeza: negatif dalam sel volta, positif dalam sel elektrolisis. Hanya sel elektrolisis memerlukan bateri dan menukar tenaga elektrik kepada tenaga kimia.']),
])

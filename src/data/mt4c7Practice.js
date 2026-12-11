import { L } from './dsl.js'
import { mq } from './mtq.js'
import { motionFig, mk } from './mt4c7Fig.js'

/* ================================================================
   KSSM MATEMATIK T4 · BAB 7: GRAPHS OF MOTION · subtopic practice
   15 per subtopic, never in an objective set:
   7.1 Distance-time graphs (m4c7_15 – 29) · 7.2 Speed-time graphs (m4c7_30 – 44)
   ================================================================ */

const q = mq('f4.graph')
const TABLE1 = L('Table 1', 'Jadual 1')
const DT = ['7.1 Distance-Time Graphs', '7.1 Graf Jarak-Masa']
const AV = ['7.1 Average Speed', '7.1 Laju Purata']
const ST = ['7.2 Speed-Time Graphs', '7.2 Graf Laju-Masa']
const AR = ['7.2 Area under the Graph', '7.2 Luas di Bawah Graf']

// Ahmad walks to a shop and back: km against minutes
const WALK = motionFig([[0, 0], [15, 1.2], [25, 1.2], [40, 0]], { x: 44, y: 1.5 })
// Two runners from the same point
const TWO = motionFig([[0, 0], [2, 100]], {
  x: 4.6, y: 120, xt: [1, 2, 3, 4], yt: [50, 100], guides: false,
  more: [{ pts: [[0, 0], [4, 100]], color: '#C73A2B', label: 'Q', at: [4.2, 96] }],
  notes: [['P', [1.75, 104]]],
})
// Train approaching station Q: distance from Q in km against hours
const TRAIN = motionFig([[0, 240], [3, 0]], { x: 3.6, y: 280 })
// Particle out and back: m against seconds
const OUTBACK = motionFig([[0, 0], [20, 100], [45, 0]], { x: 50, y: 120 })
// Cars X (from P) and Y (from Q towards P): distance from P in km against hours
const MEET = motionFig([[0, 0], [3, 180]], {
  x: 3.4, y: 210, xt: [1, 1.5, 2, 3], yt: [60, 120, 180], guides: false,
  more: [{ pts: [[0, 180], [1.5, 0]], color: '#C73A2B', label: 'Y', at: [0.55, 175] }],
  notes: [['X', [2.6, 128]]],
})
// Speed-time graphs: m/s against seconds
const RUN = motionFig([[0, 0], [10, 15], [30, 15], [40, 0]], { x: 44, y: 18, v: true })
const RAMP = motionFig([[0, 4], [8, 20]], { x: 10, y: 24, v: true })
const RT = motionFig([[0, 0], [4, 16], [14, 16]], { x: 16, y: 20, v: true, xt: [4], marks: mk([[0, 0, 'P', { dx: 6, dy: -6 }], [4, 16, 'Q'], [14, 16, 'R']]) })
const SHADED = motionFig([[0, 0], [6, 12], [10, 12]], { x: 12, y: 15, v: true, shade: [[0, 0], [6, 12], [6, 0]] })
const PEAK = motionFig([[0, 0], [5, 15], [20, 0]], { x: 22, y: 18, v: true, yt: [], notes: [['v', [-0.7, 15]]] })

export const MT4C7_PRACTICE = Object.fromEntries([
  /* ===================== 7.1 Distance-time graphs ===================== */
  q('m4c7_15', '7.1', 'refresh', DT,
    ['A distance-time graph has a **horizontal** section. What does it show?', 'Suatu graf jarak-masa mempunyai bahagian **mengufuk**. Apakah yang ditunjukkan?'],
    [['The object is stationary.', 'Objek itu pegun.'], ['The object moves at uniform speed.', 'Objek itu bergerak dengan laju seragam.'], ['The object is speeding up.', 'Laju objek itu bertambah.'], ['The object returns to the start.', 'Objek itu kembali ke titik mula.']],
    [
      ['On a horizontal line, the time changes but the distance does not.', 'Pada garis mengufuk, masa berubah tetapi jarak tidak.'],
      ['Its gradient (speed) is zero.', 'Kecerunannya (laju) ialah sifar.'],
    ],
    ['No change in distance means speed 0: the object is **stationary**. Uniform speed would be a sloping straight line.', 'Tiada perubahan jarak bermaksud laju 0: objek itu **pegun**. Laju seragam ialah garis lurus yang condong.']),

  q('m4c7_16', '7.1', 'advance', DT,
    ['**Table 1** shows the distance travelled by a cyclist. What is the speed of the cyclist, in km/h?', '**Jadual 1** menunjukkan jarak yang dilalui oleh seorang penunggang basikal. Berapakah laju penunggang basikal itu, dalam km/j?'],
    [['18 km/h', '18 km/j'], ['0.3 km/h', '0.3 km/j'], ['9 km/h', '9 km/j'], ['3 km/h', '3 km/j']],
    [
      ['Every 10 minutes the distance goes up by 3 km, so the speed is uniform.', 'Setiap 10 minit jarak bertambah 3 km, maka lajunya seragam.'],
      ['10 minutes = 1/6 hour, so the speed is 3 ÷ 1/6.', '10 minit = 1/6 jam, maka laju ialah 3 ÷ 1/6.'],
    ],
    ['3 km every 10 minutes = 18 km every 60 minutes = **18 km/h**. 0.3 is km per minute; 9 km/h is the distance after 30 minutes.', '3 km setiap 10 minit = 18 km setiap 60 minit = **18 km/j**. 0.3 ialah km per minit; 9 km/j ialah jarak selepas 30 minit.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Time (min)', 'Masa (min)'), '0', '10', '20', '30'], rows: [[L('Distance (km)', 'Jarak (km)'), '0', '3', '6', '9']] }, work: [{ expr: L('3 km in 10 min', '3 km dalam 10 min') }, { expr: '3 ÷ (10/60)' }, { expr: '= 18 km/h' }] }),

  q('m4c7_17', '7.1', 'refresh', DT,
    ['**Diagram 1** shows the distance-time graph of Ahmad walking from his house to a shop and back. Distance is in km and time is in minutes. How far is the shop from his house?', '**Rajah 1** menunjukkan graf jarak-masa Ahmad berjalan dari rumahnya ke sebuah kedai dan kembali. Jarak dalam km dan masa dalam minit. Berapa jauhkah kedai itu dari rumahnya?'],
    ['1.2 km', '2.4 km', '15 km', '0.6 km'],
    [
      ['The vertical axis gives the distance from his house.', 'Paksi menegak memberi jarak dari rumahnya.'],
      ['Read the height of the horizontal part.', 'Baca ketinggian bahagian mengufuk.'],
    ],
    ['He stays at the shop where the graph is flat, at **1.2 km**. 2.4 km is the total distance there and back; 15 is a time.', 'Dia berada di kedai apabila graf mendatar, pada **1.2 km**. 2.4 km ialah jumlah jarak pergi dan balik; 15 ialah masa.'],
    { figure: WALK }),

  q('m4c7_18', '7.1', 'refresh', DT,
    ['Using **Diagram 1**, how long does Ahmad spend at the shop?', 'Menggunakan **Rajah 1**, berapa lamakah Ahmad berada di kedai itu?'],
    [['10 minutes', '10 minit'], ['25 minutes', '25 minit'], ['15 minutes', '15 minit'], ['40 minutes', '40 minit']],
    [
      ['He is at the shop while the graph is horizontal.', 'Dia berada di kedai semasa graf mengufuk.'],
      ['From t = 15 to t = 25.', 'Dari t = 15 hingga t = 25.'],
    ],
    ['25 − 15 = **10 minutes**. 25 minutes is when he leaves; 15 minutes is the walk there.', '25 − 15 = **10 minit**. 25 minit ialah masa dia beredar; 15 minit ialah tempoh berjalan ke sana.'],
    { figure: WALK }),

  q('m4c7_19', '7.1', 'advance', DT,
    ['Using **Diagram 1**, find Ahmad\'s walking speed from his house to the shop, in **km/h**.', 'Menggunakan **Rajah 1**, cari laju berjalan Ahmad dari rumahnya ke kedai, dalam **km/j**.'],
    [['4.8 km/h', '4.8 km/j'], ['0.08 km/h', '0.08 km/j'], ['12.5 km/h', '12.5 km/j'], ['18 km/h', '18 km/j']],
    [
      ['He walks 1.2 km in 15 minutes.', 'Dia berjalan 1.2 km dalam 15 minit.'],
      ['15 minutes = 0.25 hour. Speed = 1.2 ÷ 0.25.', '15 minit = 0.25 jam. Laju = 1.2 ÷ 0.25.'],
    ],
    ['1.2 ÷ 0.25 = **4.8 km/h**. 0.08 is km per minute; 12.5 is 15 ÷ 1.2 (upside down); 18 multiplies 1.2 by 15.', '1.2 ÷ 0.25 = **4.8 km/j**. 0.08 ialah km per minit; 12.5 ialah 15 ÷ 1.2 (terbalik); 18 mendarab 1.2 dengan 15.'],
    { figure: WALK, work: [{ label: L('Time', 'Masa'), expr: L('15 min = 0.25 h', '15 min = 0.25 jam') }, { expr: '1.2 ÷ 0.25 = 4.8 km/h' }] }),

  q('m4c7_20', '7.1', 'refresh', DT,
    ['Using **Diagram 1**, what is the **total distance** Ahmad walks?', 'Menggunakan **Rajah 1**, berapakah **jumlah jarak** yang Ahmad berjalan?'],
    ['2.4 km', '1.2 km', '0 km', '3.6 km'],
    [
      ['He walks to the shop and then all the way back.', 'Dia berjalan ke kedai kemudian kembali sepenuhnya.'],
      ['Add the distance there and the distance back.', 'Tambah jarak pergi dan jarak balik.'],
    ],
    ['1.2 + 1.2 = **2.4 km**. 1.2 km is only one way; 0 km is how far he ends from home, not how far he walked.', '1.2 + 1.2 = **2.4 km**. 1.2 km hanya satu hala; 0 km ialah jaraknya dari rumah di akhir, bukan jarak yang dijalani.'],
    { figure: WALK }),

  q('m4c7_21', '7.1', 'refresh', ['7.1 Comparing Gradients', '7.1 Membandingkan Kecerunan'],
    ['**Diagram 1** shows the distance-time graphs of two runners, P and Q, who start together. Which statement is true?', '**Rajah 1** menunjukkan graf jarak-masa dua pelari, P dan Q, yang bermula bersama. Pernyataan manakah yang benar?'],
    [['P runs faster than Q.', 'P berlari lebih laju daripada Q.'], ['Q runs faster than P.', 'Q berlari lebih laju daripada P.'], ['P and Q run at the same speed.', 'P dan Q berlari dengan laju yang sama.'], ['P is slowing down.', 'Laju P semakin berkurang.']],
    [
      ['A steeper distance-time line means a greater speed.', 'Garis jarak-masa yang lebih curam bermaksud laju lebih tinggi.'],
      ['P covers 100 m in 2 s; Q takes 4 s.', 'P melalui 100 m dalam 2 s; Q mengambil 4 s.'],
    ],
    ['P\'s line is steeper (50 m/s against 25 m/s), so **P runs faster**. Both lines are straight, so neither is slowing down.', 'Garis P lebih curam (50 m/s berbanding 25 m/s), maka **P berlari lebih laju**. Kedua-dua garis lurus, maka tiada yang semakin perlahan.'],
    { figure: TWO }),

  q('m4c7_22', '7.1', 'refresh', ['7.1 Units of Speed', '7.1 Unit Laju'],
    ['Convert **15 m/s** to km/h.', 'Tukarkan **15 m/s** kepada km/j.'],
    [['54 km/h', '54 km/j'], ['4.17 km/h', '4.17 km/j'], ['900 km/h', '900 km/j'], ['0.9 km/h', '0.9 km/j']],
    [
      ['1 m/s = 3600 m per hour = 3.6 km/h.', '1 m/s = 3600 m sejam = 3.6 km/j.'],
      ['Multiply by 3.6.', 'Darab dengan 3.6.'],
    ],
    ['15 × 3.6 = **54 km/h**. 4.17 divides by 3.6 (that is km/h → m/s); 900 multiplies by 60 only.', '15 × 3.6 = **54 km/j**. 4.17 membahagi dengan 3.6 (itu km/j → m/s); 900 hanya didarab dengan 60.'],
    { work: [{ expr: '15 m/s = 15 × 3600 m/h' }, { expr: '= 54 000 m/h' }, { expr: '= 54 km/h' }] }),

  q('m4c7_23', '7.1', 'advance', AV,
    ['A bus travels 120 km in 1.5 hours, stops for 30 minutes, then travels another 80 km in 1 hour. Find its average speed for the whole journey.', 'Sebuah bas bergerak 120 km dalam 1.5 jam, berhenti selama 30 minit, kemudian bergerak 80 km lagi dalam 1 jam. Cari laju puratanya bagi seluruh perjalanan.'],
    [['66.7 km/h', '66.7 km/j'], ['80 km/h', '80 km/j'], ['40 km/h', '40 km/j'], ['26.7 km/h', '26.7 km/j']],
    [
      ['Total distance = 120 + 80 = 200 km.', 'Jumlah jarak = 120 + 80 = 200 km.'],
      ['Total time = 1.5 + 0.5 + 1 = 3 hours (the stop counts).', 'Jumlah masa = 1.5 + 0.5 + 1 = 3 jam (masa berhenti dikira).'],
    ],
    ['200 ÷ 3 = **66.7 km/h**. 80 km/h leaves out the 30-minute stop (200 ÷ 2.5); 40 km/h and 26.7 km/h use only one part of the distance (120 ÷ 3 and 80 ÷ 3).', '200 ÷ 3 = **66.7 km/j**. 80 km/j tidak mengira 30 minit berhenti (200 ÷ 2.5); 40 km/j dan 26.7 km/j hanya menggunakan sebahagian jarak (120 ÷ 3 dan 80 ÷ 3).'],
    { work: [{ label: L('Total distance', 'Jumlah jarak'), expr: '120 + 80 = 200 km' }, { label: L('Total time', 'Jumlah masa'), expr: '1.5 + 0.5 + 1 = 3 h' }, { expr: '200 ÷ 3 = 66.7 km/h' }] }),

  q('m4c7_24', '7.1', 'advance', DT,
    ['**Diagram 1** shows the graph of the distance of a train **from station Q** against time. Distance is in km and time is in hours. What does the graph show?', '**Rajah 1** menunjukkan graf jarak sebuah kereta api **dari stesen Q** melawan masa. Jarak dalam km dan masa dalam jam. Apakah yang ditunjukkan oleh graf itu?'],
    [['The train moves towards Q at 80 km/h.', 'Kereta api bergerak ke arah Q dengan laju 80 km/j.'], ['The train moves away from Q at 80 km/h.', 'Kereta api bergerak menjauhi Q dengan laju 80 km/j.'], ['The train moves towards Q at 240 km/h.', 'Kereta api bergerak ke arah Q dengan laju 240 km/j.'], ['The train is slowing down.', 'Kereta api semakin perlahan.']],
    [
      ['The distance from Q falls from 240 km to 0, so the train is getting closer to Q.', 'Jarak dari Q menurun dari 240 km ke 0, maka kereta api semakin dekat dengan Q.'],
      ['Speed = 240 ÷ 3. A straight line means the speed is uniform.', 'Laju = 240 ÷ 3. Garis lurus bermaksud laju seragam.'],
    ],
    ['Falling distance from Q means it moves **towards Q**, at 240 ÷ 3 = **80 km/h**. The line is straight, so it is not slowing down; 240 km is a distance.', 'Jarak dari Q yang menurun bermaksud ia bergerak **ke arah Q**, dengan laju 240 ÷ 3 = **80 km/j**. Garisnya lurus, maka ia tidak semakin perlahan; 240 km ialah jarak.'],
    { figure: TRAIN }),

  q('m4c7_25', '7.1', 'advance', DT,
    ['A car moves at a uniform speed of **72 km/h**. How long does it take to travel **54 km**?', 'Sebuah kereta bergerak dengan laju seragam **72 km/j**. Berapa lamakah masa untuk bergerak sejauh **54 km**?'],
    [['45 minutes', '45 minit'], ['75 minutes', '75 minit'], ['1.33 minutes', '1.33 minit'], ['18 minutes', '18 minit']],
    [
      ['Time = distance ÷ speed.', 'Masa = jarak ÷ laju.'],
      ['54 ÷ 72 = 0.75 hour. Change it to minutes.', '54 ÷ 72 = 0.75 jam. Tukarkan kepada minit.'],
    ],
    ['0.75 × 60 = **45 minutes**. 1.33 is 72 ÷ 54 (upside down); 18 is 72 − 54.', '0.75 × 60 = **45 minit**. 1.33 ialah 72 ÷ 54 (terbalik); 18 ialah 72 − 54.'],
    { work: [{ expr: L('time = 54 ÷ 72 = 0.75 h', 'masa = 54 ÷ 72 = 0.75 jam') }, { expr: L('0.75 × 60 = 45 min', '0.75 × 60 = 45 minit') }] }),

  q('m4c7_26', '7.1', 'advance', DT,
    ['**Diagram 1** shows the distance-time graph of a particle that moves away from O and then returns. Distance is in m and time is in seconds. Find its speed in the last 25 seconds.', '**Rajah 1** menunjukkan graf jarak-masa suatu zarah yang bergerak menjauhi O kemudian kembali. Jarak dalam m dan masa dalam saat. Cari lajunya dalam 25 saat terakhir.'],
    ['4 m/s', '−4 m/s', '5 m/s', '2.2 m/s'],
    [
      ['In the last 25 s it covers 100 m back to O.', 'Dalam 25 s terakhir ia melalui 100 m kembali ke O.'],
      ['Speed is a size, so it is never negative.', 'Laju ialah magnitud, maka ia tidak pernah negatif.'],
    ],
    ['100 ÷ 25 = **4 m/s**. The gradient is −4, but the minus sign only shows the direction (returning), not a negative speed. 5 m/s is the speed going out; 2.2 is 100 ÷ 45.', '100 ÷ 25 = **4 m/s**. Kecerunannya −4, tetapi tanda negatif hanya menunjukkan arah (kembali), bukan laju negatif. 5 m/s ialah laju semasa pergi; 2.2 ialah 100 ÷ 45.'],
    { figure: OUTBACK, work: [{ label: L('Time', 'Masa'), expr: '45 − 20 = 25 s' }, { expr: '100 ÷ 25 = 4 m/s' }] }),

  q('m4c7_27', '7.1', 'advance', ['7.1 Drawing a Graph', '7.1 Melukis Graf'],
    ['A lorry travels 60 km in 1 hour, stops for 30 minutes, then travels a further 30 km in 30 minutes in the same direction. Which point lies on its distance-time graph? (time in hours, distance in km)', 'Sebuah lori bergerak 60 km dalam 1 jam, berhenti selama 30 minit, kemudian bergerak 30 km lagi dalam 30 minit dalam arah yang sama. Titik manakah terletak pada graf jarak-masanya? (masa dalam jam, jarak dalam km)'],
    ['(1.5, 60)', '(1.5, 90)', '(2, 60)', '(1, 90)'],
    [
      ['Plot the corners: (0, 0), (1, 60), then the stop.', 'Plot bucu-bucu: (0, 0), (1, 60), kemudian berhenti.'],
      ['During the stop the distance stays at 60 km until t = 1.5.', 'Semasa berhenti, jarak kekal 60 km hingga t = 1.5.'],
    ],
    ['The corners are (0, 0), (1, 60), **(1.5, 60)** and (2, 90). (1.5, 90) forgets the stop; (2, 60) puts the end of the stop too late.', 'Bucu-bucunya (0, 0), (1, 60), **(1.5, 60)** dan (2, 90). (1.5, 90) terlupa masa berhenti; (2, 60) meletakkan akhir masa berhenti terlalu lewat.']),

  q('m4c7_28', '7.1', 'advance', ['7.1 Two Vehicles', '7.1 Dua Kenderaan'],
    ['**Diagram 1** shows the distance-time graphs of car X, which leaves town P, and car Y, which leaves town Q at the same time and drives towards P. Distance from P is in km and time is in hours. How far from P do the cars meet?', '**Rajah 1** menunjukkan graf jarak-masa kereta X yang bertolak dari bandar P, dan kereta Y yang bertolak dari bandar Q pada masa yang sama menuju ke P. Jarak dari P dalam km dan masa dalam jam. Berapa jauhkah dari P kedua-dua kereta itu bertemu?'],
    ['60 km', '120 km', '90 km', '180 km'],
    [
      ['X: 180 km in 3 h = 60 km/h. Y: 180 km in 1.5 h = 120 km/h.', 'X: 180 km dalam 3 jam = 60 km/j. Y: 180 km dalam 1.5 jam = 120 km/j.'],
      ['They meet when 60t = 180 − 120t.', 'Mereka bertemu apabila 60t = 180 − 120t.'],
    ],
    ['180t = 180 gives t = 1, so they meet 60 × 1 = **60 km** from P. 120 km is how far Y has driven; 90 km assumes equal speeds.', '180t = 180 memberi t = 1, maka mereka bertemu 60 × 1 = **60 km** dari P. 120 km ialah jarak yang dipandu oleh Y; 90 km menganggap laju sama.'],
    { figure: MEET, work: [{ expr: '60t = 180 − 120t' }, { expr: '180t = 180' }, { expr: 't = 1' }, { expr: L('distance from P = 60 × 1 = 60 km', 'jarak dari P = 60 × 1 = 60 km') }] }),

  q('m4c7_29', '7.1', 'refresh', ['7.1 Units of Speed', '7.1 Unit Laju'],
    ['The gradient of a distance-time graph is **0.5 km per minute**. What is the speed in km/h?', 'Kecerunan suatu graf jarak-masa ialah **0.5 km per minit**. Berapakah laju dalam km/j?'],
    [['30 km/h', '30 km/j'], ['0.5 km/h', '0.5 km/j'], ['120 km/h', '120 km/j'], ['3 km/h', '3 km/j']],
    [
      ['There are 60 minutes in an hour.', 'Terdapat 60 minit dalam sejam.'],
      ['0.5 km every minute → how many km in 60 minutes?', '0.5 km setiap minit → berapa km dalam 60 minit?'],
    ],
    ['0.5 × 60 = **30 km/h**. 120 km/h divides by 0.5 instead; 0.5 km/h forgets to convert.', '0.5 × 60 = **30 km/j**. 120 km/j membahagi dengan 0.5; 0.5 km/j terlupa menukar unit.']),

  /* ===================== 7.2 Speed-time graphs ===================== */
  q('m4c7_30', '7.2', 'refresh', ST,
    ['What does the **gradient** of a speed-time graph represent?', 'Apakah yang diwakili oleh **kecerunan** graf laju-masa?'],
    [['Acceleration (rate of change of speed)', 'Pecutan (kadar perubahan laju)'], ['Distance travelled', 'Jarak yang dilalui'], ['Speed', 'Laju'], ['Average speed', 'Laju purata']],
    [
      ['Gradient = change in speed ÷ change in time.', 'Kecerunan = perubahan laju ÷ perubahan masa.'],
      ['That is how fast the speed changes.', 'Itulah betapa cepat laju berubah.'],
    ],
    ['Change in speed ÷ time = **acceleration**. Speed is the gradient of a **distance**-time graph; distance is the **area** under a speed-time graph.', 'Perubahan laju ÷ masa = **pecutan**. Laju ialah kecerunan graf **jarak**-masa; jarak ialah **luas** di bawah graf laju-masa.']),

  q('m4c7_31', '7.2', 'refresh', AR,
    ['What does the **area under** a speed-time graph represent?', 'Apakah yang diwakili oleh **luas di bawah** graf laju-masa?'],
    [['Distance travelled', 'Jarak yang dilalui'], ['Acceleration', 'Pecutan'], ['Average speed', 'Laju purata'], ['Time taken', 'Masa yang diambil']],
    [
      ['Think of a rectangle: speed × time.', 'Fikirkan segi empat tepat: laju × masa.'],
      ['Speed × time = ?', 'Laju × masa = ?'],
    ],
    ['Area = speed × time = **distance travelled**. Acceleration is the gradient, not the area.', 'Luas = laju × masa = **jarak yang dilalui**. Pecutan ialah kecerunan, bukan luas.']),

  q('m4c7_32', '7.2', 'refresh', ST,
    ['A speed-time graph has a **horizontal** section above the time axis. What does it show?', 'Suatu graf laju-masa mempunyai bahagian **mengufuk** di atas paksi masa. Apakah yang ditunjukkan?'],
    [['The object moves at a uniform speed.', 'Objek bergerak dengan laju seragam.'], ['The object is stationary.', 'Objek pegun.'], ['The object accelerates uniformly.', 'Objek memecut secara seragam.'], ['The object decelerates.', 'Objek mengalami nyahpecutan.']],
    [
      ['On a speed-time graph the height is the speed.', 'Pada graf laju-masa ketinggian ialah laju.'],
      ['A horizontal line means the speed stays the same.', 'Garis mengufuk bermaksud laju kekal sama.'],
    ],
    ['The speed stays the same and is not zero: **uniform speed** (zero acceleration). "Stationary" is the meaning on a **distance**-time graph — a common mix-up.', 'Laju kekal sama dan bukan sifar: **laju seragam** (pecutan sifar). "Pegun" ialah maksud pada graf **jarak**-masa — kekeliruan biasa.']),

  q('m4c7_33', '7.2', 'refresh', ['7.2 Acceleration', '7.2 Pecutan'],
    ['**Diagram 1** shows the speed-time graph of a cyclist. Speed is in m/s and time is in seconds. Find the acceleration in the first 10 seconds.', '**Rajah 1** menunjukkan graf laju-masa seorang penunggang basikal. Laju dalam m/s dan masa dalam saat. Cari pecutan dalam 10 saat pertama.'],
    ['1.5 m/s²', '15 m/s²', '0.67 m/s²', '150 m/s²'],
    [
      ['Acceleration = gradient = change in speed ÷ time.', 'Pecutan = kecerunan = perubahan laju ÷ masa.'],
      ['15 ÷ 10.', '15 ÷ 10.'],
    ],
    ['15 ÷ 10 = **1.5 m/s²**. 0.67 is 10 ÷ 15; 150 is 15 × 10, an area.', '15 ÷ 10 = **1.5 m/s²**. 0.67 ialah 10 ÷ 15; 150 ialah 15 × 10, iaitu luas.'],
    { figure: RUN }),

  q('m4c7_34', '7.2', 'refresh', AR,
    ['Using **Diagram 1**, find the distance travelled while the cyclist moves at a uniform speed.', 'Menggunakan **Rajah 1**, cari jarak yang dilalui semasa penunggang basikal bergerak dengan laju seragam.'],
    ['300 m', '450 m', '15 m', '20 m'],
    [
      ['Uniform speed: from t = 10 to t = 30, at 15 m/s.', 'Laju seragam: dari t = 10 hingga t = 30, pada 15 m/s.'],
      ['Area of the rectangle = 15 × 20.', 'Luas segi empat tepat = 15 × 20.'],
    ],
    ['15 × 20 = **300 m**. 450 m is the whole journey; 20 is only the time.', '15 × 20 = **300 m**. 450 m ialah seluruh perjalanan; 20 hanya masa.'],
    { figure: RUN, work: [{ expr: '15 × (30 − 10)' }, { expr: '= 300 m' }] }),

  q('m4c7_35', '7.2', 'advance', AR,
    ['Using **Diagram 1**, find the total distance travelled by the cyclist in 40 seconds.', 'Menggunakan **Rajah 1**, cari jumlah jarak yang dilalui oleh penunggang basikal itu dalam 40 saat.'],
    ['450 m', '600 m', '300 m', '375 m'],
    [
      ['The whole shape is a trapezium.', 'Seluruh bentuk ialah trapezium.'],
      ['Parallel sides 20 and 40, height 15.', 'Sisi selari 20 dan 40, tinggi 15.'],
    ],
    ['½ × (20 + 40) × 15 = **450 m**. 600 m treats it as a 40 × 15 rectangle; 300 m is only the middle part.', '½ × (20 + 40) × 15 = **450 m**. 600 m menganggapnya segi empat tepat 40 × 15; 300 m hanya bahagian tengah.'],
    { figure: RUN, work: [{ expr: '½ × (20 + 40) × 15' }, { expr: '= 450 m' }] }),

  q('m4c7_36', '7.2', 'advance', ['7.2 Average Speed', '7.2 Laju Purata'],
    ['Using **Diagram 1**, find the average speed of the cyclist for the 40 seconds.', 'Menggunakan **Rajah 1**, cari laju purata penunggang basikal itu bagi 40 saat itu.'],
    ['11.25 m/s', '15 m/s', '7.5 m/s', '10 m/s'],
    [
      ['Average speed = total distance ÷ total time.', 'Laju purata = jumlah jarak ÷ jumlah masa.'],
      ['Total distance = 450 m (area of the trapezium).', 'Jumlah jarak = 450 m (luas trapezium).'],
    ],
    ['450 ÷ 40 = **11.25 m/s**. 15 m/s is the top speed; 7.5 m/s averages 0 and 15.', '450 ÷ 40 = **11.25 m/s**. 15 m/s ialah laju maksimum; 7.5 m/s ialah purata 0 dan 15.'],
    { figure: RUN, work: [{ label: L('Distance', 'Jarak'), expr: '½ × (20 + 40) × 15 = 450 m' }, { expr: '450 ÷ 40 = 11.25 m/s' }] }),

  q('m4c7_37', '7.2', 'advance', ['7.2 Deceleration', '7.2 Nyahpecutan'],
    ['Using **Diagram 1**, find the rate of change of speed in the last 10 seconds.', 'Menggunakan **Rajah 1**, cari kadar perubahan laju dalam 10 saat terakhir.'],
    ['−1.5 m/s²', '1.5 m/s²', '−15 m/s²', '−0.67 m/s²'],
    [
      ['Gradient = (final speed − initial speed) ÷ time.', 'Kecerunan = (laju akhir − laju awal) ÷ masa.'],
      ['(0 − 15) ÷ (40 − 30).', '(0 − 15) ÷ (40 − 30).'],
    ],
    ['−15 ÷ 10 = **−1.5 m/s²** (the speed decreases). 1.5 m/s² loses the sign that shows deceleration.', '−15 ÷ 10 = **−1.5 m/s²** (laju berkurang). 1.5 m/s² kehilangan tanda yang menunjukkan nyahpecutan.'],
    { figure: RUN, work: [{ expr: '(0 − 15) ÷ (40 − 30)' }, { expr: '= −1.5 m/s²' }] }),

  q('m4c7_38', '7.2', 'advance', AR,
    ['**Diagram 1** shows the speed-time graph of a car. Speed is in m/s and time is in seconds. Find the distance travelled in the 8 seconds.', '**Rajah 1** menunjukkan graf laju-masa sebuah kereta. Laju dalam m/s dan masa dalam saat. Cari jarak yang dilalui dalam 8 saat itu.'],
    ['96 m', '80 m', '160 m', '64 m'],
    [
      ['The area under the line is a trapezium, not a triangle: the car starts at 4 m/s.', 'Luas di bawah garis ialah trapezium, bukan segi tiga: kereta bermula pada 4 m/s.'],
      ['½ × (4 + 20) × 8.', '½ × (4 + 20) × 8.'],
    ],
    ['½ × 24 × 8 = **96 m**. 80 m treats it as a triangle (½ × 20 × 8); 160 m uses 20 × 8.', '½ × 24 × 8 = **96 m**. 80 m menganggapnya segi tiga (½ × 20 × 8); 160 m menggunakan 20 × 8.'],
    { figure: RAMP, work: [{ expr: '½ × (4 + 20) × 8' }, { expr: '= 96 m' }] }),

  q('m4c7_39', '7.2', 'advance', ['7.2 Finding an Unknown Time', '7.2 Mencari Masa yang Tidak Diketahui'],
    ['**Diagram 1** shows the speed-time graph of a particle. Speed is in m/s and time is in seconds. It moves at a uniform speed from Q to R. The total distance from P to R is 192 m. Find the time at R.', '**Rajah 1** menunjukkan graf laju-masa suatu zarah. Laju dalam m/s dan masa dalam saat. Zarah itu bergerak dengan laju seragam dari Q ke R. Jumlah jarak dari P ke R ialah 192 m. Cari masa di R.'],
    [['14 s', '14 s'], ['12 s', '12 s'], ['10 s', '10 s'], ['16 s', '16 s']],
    [
      ['Let the time at R be T. Area = ½ × 4 × 16 + 16(T − 4).', 'Biarkan masa di R ialah T. Luas = ½ × 4 × 16 + 16(T − 4).'],
      ['32 + 16(T − 4) = 192, so 16(T − 4) = 160.', '32 + 16(T − 4) = 192, maka 16(T − 4) = 160.'],
    ],
    ['T − 4 = 10, so T = **14 s**. 12 s uses 192 ÷ 16 and ignores the triangle; 10 s is only the time from Q to R.', 'T − 4 = 10, maka T = **14 s**. 12 s menggunakan 192 ÷ 16 dan mengabaikan segi tiga; 10 s hanya masa dari Q ke R.'],
    { figure: RT, work: [{ expr: '½ × 4 × 16 + 16(T − 4) = 192' }, { expr: '32 + 16(T − 4) = 192' }, { expr: 'T − 4 = 10' }, { expr: 'T = 14' }] }),

  q('m4c7_40', '7.2', 'refresh', ['7.2 Deceleration', '7.2 Nyahpecutan'],
    ['A car moving at **25 m/s** slows down uniformly and stops in **5 s**. Find its deceleration.', 'Sebuah kereta yang bergerak pada **25 m/s** memperlahankan secara seragam dan berhenti dalam **5 s**. Cari nyahpecutannya.'],
    ['5 m/s²', '125 m/s²', '0.2 m/s²', '20 m/s²'],
    [
      ['Deceleration = decrease in speed ÷ time.', 'Nyahpecutan = pengurangan laju ÷ masa.'],
      ['25 ÷ 5.', '25 ÷ 5.'],
    ],
    ['25 ÷ 5 = **5 m/s²** (a rate of change of −5 m/s²). 125 is 25 × 5; 0.2 is 5 ÷ 25.', '25 ÷ 5 = **5 m/s²** (kadar perubahan −5 m/s²). 125 ialah 25 × 5; 0.2 ialah 5 ÷ 25.']),

  q('m4c7_41', '7.2', 'refresh', ['7.2 Acceleration', '7.2 Pecutan'],
    ['**Table 1** shows the speed of a particle at different times. The speed increases uniformly. Find the acceleration.', '**Jadual 1** menunjukkan laju suatu zarah pada masa berlainan. Laju bertambah secara seragam. Cari pecutannya.'],
    ['3 m/s²', '6 m/s²', '18 m/s²', '0.33 m/s²'],
    [
      ['Every 2 s the speed goes up by 6 m/s.', 'Setiap 2 s laju bertambah 6 m/s.'],
      ['Acceleration = 6 ÷ 2.', 'Pecutan = 6 ÷ 2.'],
    ],
    ['6 ÷ 2 = **3 m/s²** (or 18 ÷ 6). 6 m/s² ignores the 2-second step; 18 is the final speed.', '6 ÷ 2 = **3 m/s²** (atau 18 ÷ 6). 6 m/s² mengabaikan selang 2 saat; 18 ialah laju akhir.'],
    { figure: { kind: 'table', caption: TABLE1, head: [L('Time (s)', 'Masa (s)'), '0', '2', '4', '6'], rows: [[L('Speed (m/s)', 'Laju (m/s)'), '0', '6', '12', '18']] } }),

  q('m4c7_42', '7.2', 'refresh', AR,
    ['**Diagram 1** shows the speed-time graph of a trolley. What does the **shaded region** represent?', '**Rajah 1** menunjukkan graf laju-masa sebuah troli. Apakah yang diwakili oleh **rantau berlorek**?'],
    [['The distance travelled in the first 6 s', 'Jarak yang dilalui dalam 6 s pertama'], ['The acceleration in the first 6 s', 'Pecutan dalam 6 s pertama'], ['The total distance travelled', 'Jumlah jarak yang dilalui'], ['The average speed in the first 6 s', 'Laju purata dalam 6 s pertama']],
    [
      ['An area under a speed-time graph is a distance.', 'Luas di bawah graf laju-masa ialah jarak.'],
      ['The shading stops at t = 6.', 'Lorekan berhenti pada t = 6.'],
    ],
    ['It is the area under the graph from 0 to 6 s: the **distance travelled in the first 6 s**. The total distance would also need the area from 6 to 10 s.', 'Ia ialah luas di bawah graf dari 0 hingga 6 s: **jarak yang dilalui dalam 6 s pertama**. Jumlah jarak memerlukan juga luas dari 6 hingga 10 s.'],
    { figure: SHADED }),

  q('m4c7_43', '7.2', 'advance', ['7.2 Finding an Unknown Speed', '7.2 Mencari Laju yang Tidak Diketahui'],
    ['**Diagram 1** shows the speed-time graph of a particle for 20 seconds. Speed is in m/s. The particle travels 150 m. Find the value of `v`.', '**Rajah 1** menunjukkan graf laju-masa suatu zarah bagi 20 saat. Laju dalam m/s. Zarah itu bergerak sejauh 150 m. Cari nilai `v`.'],
    ['15', '7.5', '30', '10'],
    [
      ['The area is one triangle with base 20 and height v.', 'Luasnya satu segi tiga dengan tapak 20 dan tinggi v.'],
      ['½ × 20 × v = 150.', '½ × 20 × v = 150.'],
    ],
    ['10v = 150, so v = **15**. 7.5 forgets the ½ (150 ÷ 20); 30 doubles instead of halving.', '10v = 150, maka v = **15**. 7.5 terlupa ½ (150 ÷ 20); 30 menggandakan dan bukan membahagi dua.'],
    { figure: PEAK, work: [{ expr: '½ × 20 × v = 150' }, { expr: '10v = 150' }, { expr: 'v = 15' }] }),

  q('m4c7_44', '7.2', 'refresh', ['7.2 Units', '7.2 Unit'],
    ['A speed-time graph is drawn in m/s. A car moves at **72 km/h**. What is this speed in m/s?', 'Suatu graf laju-masa dilukis dalam m/s. Sebuah kereta bergerak pada **72 km/j**. Berapakah laju ini dalam m/s?'],
    ['20 m/s', '259.2 m/s', '1.2 m/s', '72 m/s'],
    [
      ['72 km/h = 72 000 m in 3600 s.', '72 km/j = 72 000 m dalam 3600 s.'],
      ['Divide by 3.6.', 'Bahagi dengan 3.6.'],
    ],
    ['72 ÷ 3.6 = **20 m/s**. 259.2 multiplies by 3.6 (the m/s → km/h direction); 1.2 divides by 60 only.', '72 ÷ 3.6 = **20 m/s**. 259.2 mendarab dengan 3.6 (arah m/s → km/j); 1.2 hanya dibahagi dengan 60.'],
    { work: [{ expr: '72 000 m ÷ 3600 s' }, { expr: '= 20 m/s' }] }),
])

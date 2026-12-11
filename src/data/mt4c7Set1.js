import { L } from './dsl.js'
import { mq } from './mtq.js'
import { motionFig, mk } from './mt4c7Fig.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 7: GRAPHS OF MOTION
   Objective Set 1: whole chapter (7.1 – 7.2), SPM Paper 1 style · m4c7_1 – m4c7_14
   Correct answer written FIRST; mt4c7.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.graph')
const DT = ['7.1 Distance-Time Graphs', '7.1 Graf Jarak-Masa']
const ST = ['7.2 Speed-Time Graphs', '7.2 Graf Laju-Masa']

// Car from town P and back: km against hours
const G1 = motionFig([[0, 0], [1.5, 90], [2.5, 90], [4.5, 0]], { x: 5, y: 110 })
// Motorcyclist: km against minutes
const G2 = motionFig([[0, 0], [20, 12], [30, 12], [50, 30]], { x: 55, y: 34, marks: mk([[0, 0, 'P'], [20, 12, 'Q', { dx: -4, dy: -9, anchor: 'end' }], [30, 12, 'R', { dy: 14 }], [50, 30, 'S']]) })
// Lorry and car leaving the same town
const G_MEET = motionFig([[0, 0], [4, 240]], {
  x: 4.6, y: 280, xt: [1, 3, 4], yt: [240], guides: false,
  more: [
    { pts: [[1, 0], [3, 240]], color: '#C73A2B', label: L('Car', 'Kereta'), at: [2.25, 230] },
    { pts: [[3, 240], [4, 240]], dash: true, color: '#A3ABB5' },
  ],
  notes: [[L('Lorry', 'Lori'), [3.55, 165]]],
})
// Particle: m/s against seconds
const G3 = motionFig([[0, 0], [5, 20], [15, 20], [20, 0]], { x: 22, y: 25, v: true })
const G_V = motionFig([[0, 0], [6, 20], [16, 20]], { x: 18, y: 25, v: true, yt: [], notes: [['v', [-0.55, 20]]] })
const G4 = motionFig([[0, 8], [4, 8], [10, 20], [14, 0]], { x: 16, y: 24, v: true, marks: mk([[0, 8, 'P', { dx: 6, dy: 14 }], [4, 8, 'Q', { dy: 14 }], [10, 20, 'R'], [14, 0, 'S', { dy: -6 }]]) })

export const MT4C7_SET1 = Object.fromEntries([
  q('m4c7_1', '7.1', 'refresh', DT,
    ['**Diagram 1** shows the distance-time graph of a car that travels from town P and back to P. Distance, `s`, is in km and time, `t`, is in hours. Find the speed of the car in the first 1.5 hours.', '**Rajah 1** menunjukkan graf jarak-masa sebuah kereta yang bergerak dari bandar P dan kembali ke P. Jarak, `s`, dalam km dan masa, `t`, dalam jam. Cari laju kereta itu dalam 1.5 jam pertama.'],
    [['60 km/h', '60 km/j'], ['90 km/h', '90 km/j'], ['45 km/h', '45 km/j'], ['135 km/h', '135 km/j']],
    [
      ['Speed is the gradient of a distance-time graph.', 'Laju ialah kecerunan graf jarak-masa.'],
      ['Gradient = 90 km ÷ 1.5 h.', 'Kecerunan = 90 km ÷ 1.5 jam.'],
    ],
    ['90 km in 1.5 h: 90 ÷ 1.5 = **60 km/h**. 90 km/h mistakes the distance for the speed; 45 km/h is the speed on the way back.', '90 km dalam 1.5 jam: 90 ÷ 1.5 = **60 km/j**. 90 km/j mengelirukan jarak dengan laju; 45 km/j ialah laju semasa kembali.'],
    { figure: G1, work: [{ label: L('Gradient', 'Kecerunan'), expr: '90 ÷ 1.5' }, { expr: '= 60 km/h' }] }),

  q('m4c7_2', '7.1', 'refresh', DT,
    ['Using **Diagram 1**, how long does the car stop at town Q?', 'Menggunakan **Rajah 1**, berapa lamakah kereta itu berhenti di bandar Q?'],
    [['1 hour', '1 jam'], ['2.5 hours', '2.5 jam'], ['1.5 hours', '1.5 jam'], ['2 hours', '2 jam']],
    [
      ['The car is stationary where the graph is horizontal.', 'Kereta pegun apabila graf mengufuk.'],
      ['The horizontal part runs from t = 1.5 to t = 2.5.', 'Bahagian mengufuk adalah dari t = 1.5 hingga t = 2.5.'],
    ],
    ['The distance stays at 90 km from t = 1.5 to t = 2.5, so it stops for 2.5 − 1.5 = **1 hour**. 2.5 hours is the time at which it leaves Q.', 'Jarak kekal 90 km dari t = 1.5 hingga t = 2.5, maka ia berhenti selama 2.5 − 1.5 = **1 jam**. 2.5 jam ialah masa ia bertolak dari Q.'],
    { figure: G1 }),

  q('m4c7_3', '7.1', 'advance', ['7.1 Average Speed', '7.1 Laju Purata'],
    ['Using **Diagram 1**, find the **average speed** of the car for the whole journey.', 'Menggunakan **Rajah 1**, cari **laju purata** kereta itu bagi seluruh perjalanan.'],
    [['40 km/h', '40 km/j'], ['51.4 km/h', '51.4 km/j'], ['45 km/h', '45 km/j'], ['20 km/h', '20 km/j']],
    [
      ['Average speed = total distance ÷ total time.', 'Laju purata = jumlah jarak ÷ jumlah masa.'],
      ['Total distance = 90 + 90 = 180 km; total time = 4.5 h, including the stop.', 'Jumlah jarak = 90 + 90 = 180 km; jumlah masa = 4.5 jam, termasuk masa berhenti.'],
    ],
    ['180 ÷ 4.5 = **40 km/h**. 51.4 km/h leaves out the 1-hour stop; 20 km/h uses only one way (90 km).', '180 ÷ 4.5 = **40 km/j**. 51.4 km/j tidak mengira 1 jam berhenti; 20 km/j hanya menggunakan satu hala (90 km).'],
    { figure: G1, work: [{ label: L('Total distance', 'Jumlah jarak'), expr: '90 + 90 = 180 km' }, { label: L('Total time', 'Jumlah masa'), expr: '4.5 h' }, { expr: '180 ÷ 4.5 = 40 km/h' }] }),

  q('m4c7_4', '7.1', 'advance', ['7.1 Two Vehicles', '7.1 Dua Kenderaan'],
    ['**Diagram 1** shows the distance-time graphs of a lorry and a car that leave the same town. Distance is in km and time is in hours. The car leaves 1 hour after the lorry. How many hours after the **lorry** leaves does the car catch up with it?', '**Rajah 1** menunjukkan graf jarak-masa sebuah lori dan sebuah kereta yang bertolak dari bandar yang sama. Jarak dalam km dan masa dalam jam. Kereta bertolak 1 jam selepas lori. Berapa jam selepas **lori** bertolak kereta itu memintasnya?'],
    [['2 hours', '2 jam'], ['1 hour', '1 jam'], ['3 hours', '3 jam'], ['1.5 hours', '1.5 jam']],
    [
      ['Lorry: 240 km in 4 h = 60 km/h. Car: 240 km in 2 h = 120 km/h.', 'Lori: 240 km dalam 4 jam = 60 km/j. Kereta: 240 km dalam 2 jam = 120 km/j.'],
      ['They meet when 60t = 120(t − 1).', 'Mereka bertemu apabila 60t = 120(t − 1).'],
    ],
    ['60t = 120t − 120 gives t = **2 hours** (both are 120 km from town). 1 hour is how long the car has been driving at that moment.', '60t = 120t − 120 memberi t = **2 jam** (kedua-duanya 120 km dari bandar). 1 jam ialah tempoh kereta itu telah bergerak pada ketika itu.'],
    { figure: G_MEET, work: [{ label: L('Speeds', 'Laju'), expr: L('lorry 60 km/h, car 120 km/h', 'lori 60 km/j, kereta 120 km/j') }, { expr: '60t = 120(t − 1)' }, { expr: '60t = 120' }, { expr: 't = 2' }] }),

  q('m4c7_5', '7.1', 'refresh', ['7.1 Gradient', '7.1 Kecerunan'],
    ['What does the **gradient** of a distance-time graph represent?', 'Apakah yang diwakili oleh **kecerunan** graf jarak-masa?'],
    [['Speed', 'Laju'], ['Distance travelled', 'Jarak yang dilalui'], ['Acceleration', 'Pecutan'], ['Time taken', 'Masa yang diambil']],
    [
      ['Gradient = change in the vertical value ÷ change in the horizontal value.', 'Kecerunan = perubahan nilai menegak ÷ perubahan nilai mengufuk.'],
      ['Here that is distance ÷ time.', 'Di sini ia ialah jarak ÷ masa.'],
    ],
    ['Gradient = distance ÷ time = **speed**. Acceleration is the gradient of a **speed**-time graph.', 'Kecerunan = jarak ÷ masa = **laju**. Pecutan ialah kecerunan graf **laju**-masa.']),

  q('m4c7_6', '7.1', 'refresh', ['7.1 Interpreting Segments', '7.1 Mentafsir Segmen'],
    ['**Diagram 1** shows the distance-time graph of a motorcyclist. Distance is in km and time is in minutes. Which statement describes the motion from Q to R?', '**Rajah 1** menunjukkan graf jarak-masa seorang penunggang motosikal. Jarak dalam km dan masa dalam minit. Pernyataan manakah yang menerangkan gerakan dari Q ke R?'],
    [['He is stationary for 10 minutes.', 'Dia pegun selama 10 minit.'], ['He moves at a uniform speed of 12 km/h.', 'Dia bergerak dengan laju seragam 12 km/j.'], ['He is stationary for 30 minutes.', 'Dia pegun selama 30 minit.'], ['He moves back towards P.', 'Dia bergerak kembali ke arah P.']],
    [
      ['Is the distance changing between Q and R?', 'Adakah jarak berubah antara Q dan R?'],
      ['A horizontal line means no change in distance. Read the times at Q and R.', 'Garis mengufuk bermaksud tiada perubahan jarak. Baca masa di Q dan R.'],
    ],
    ['QR is horizontal at 12 km from t = 20 to t = 30, so he is **stationary for 10 minutes**. 30 minutes is the time at R; moving back would need a falling line.', 'QR mengufuk pada 12 km dari t = 20 hingga t = 30, maka dia **pegun selama 10 minit**. 30 minit ialah masa di R; bergerak kembali memerlukan garis menurun.'],
    { figure: G2 }),

  q('m4c7_7', '7.1', 'advance', ['7.1 Speed in km/h', '7.1 Laju dalam km/j'],
    ['Using **Diagram 1**, find the speed of the motorcyclist from R to S, in **km/h**.', 'Menggunakan **Rajah 1**, cari laju penunggang motosikal itu dari R ke S, dalam **km/j**.'],
    [['54 km/h', '54 km/j'], ['0.9 km/h', '0.9 km/j'], ['18 km/h', '18 km/j'], ['36 km/h', '36 km/j']],
    [
      ['From R to S he travels 30 − 12 = 18 km in 50 − 30 = 20 minutes.', 'Dari R ke S dia bergerak 30 − 12 = 18 km dalam 50 − 30 = 20 minit.'],
      ['20 minutes = 1/3 hour. Divide 18 by 1/3.', '20 minit = 1/3 jam. Bahagikan 18 dengan 1/3.'],
    ],
    ['18 ÷ (20/60) = **54 km/h**. 0.9 is km per **minute**; 36 km/h is the speed from P to Q.', '18 ÷ (20/60) = **54 km/j**. 0.9 ialah km per **minit**; 36 km/j ialah laju dari P ke Q.'],
    { figure: G2, work: [{ label: L('Distance', 'Jarak'), expr: '30 − 12 = 18 km' }, { label: L('Time', 'Masa'), expr: L('20 min = 1/3 h', '20 min = 1/3 jam') }, { expr: '18 ÷ 1/3 = 54 km/h' }] }),

  q('m4c7_8', '7.2', 'refresh', ['7.2 Acceleration', '7.2 Pecutan'],
    ['**Diagram 1** shows the speed-time graph of a particle. Speed, `v`, is in m/s and time, `t`, is in seconds. Find the acceleration of the particle in the first 5 seconds.', '**Rajah 1** menunjukkan graf laju-masa suatu zarah. Laju, `v`, dalam m/s dan masa, `t`, dalam saat. Cari pecutan zarah itu dalam 5 saat pertama.'],
    ['4 m/s²', '20 m/s²', '0.25 m/s²', '100 m/s²'],
    [
      ['Acceleration is the gradient of a speed-time graph.', 'Pecutan ialah kecerunan graf laju-masa.'],
      ['Gradient = 20 ÷ 5.', 'Kecerunan = 20 ÷ 5.'],
    ],
    ['(20 − 0) ÷ 5 = **4 m/s²**. 0.25 is 5 ÷ 20 (upside down); 100 is 20 × 5, which is an area.', '(20 − 0) ÷ 5 = **4 m/s²**. 0.25 ialah 5 ÷ 20 (terbalik); 100 ialah 20 × 5, iaitu luas.'],
    { figure: G3, work: [{ label: L('Gradient', 'Kecerunan'), expr: '(20 − 0) ÷ (5 − 0)' }, { expr: '= 4 m/s²' }] }),

  q('m4c7_9', '7.2', 'advance', ['7.2 Distance from Area', '7.2 Jarak daripada Luas'],
    ['Using **Diagram 1**, find the total distance travelled by the particle in 20 seconds.', 'Menggunakan **Rajah 1**, cari jumlah jarak yang dilalui oleh zarah itu dalam 20 saat.'],
    ['300 m', '400 m', '200 m', '150 m'],
    [
      ['Distance = area under a speed-time graph.', 'Jarak = luas di bawah graf laju-masa.'],
      ['The shape is a trapezium: parallel sides 10 and 20, height 20.', 'Bentuknya trapezium: sisi selari 10 dan 20, tinggi 20.'],
    ],
    ['½ × (10 + 20) × 20 = **300 m**. 400 m treats it as a 20 × 20 rectangle; 200 m counts only the middle rectangle.', '½ × (10 + 20) × 20 = **300 m**. 400 m menganggapnya segi empat tepat 20 × 20; 200 m hanya mengira segi empat tepat di tengah.'],
    { figure: G3, work: [{ label: L('Area of trapezium', 'Luas trapezium'), expr: '½ × (10 + 20) × 20' }, { expr: '= 300 m' }] }),

  q('m4c7_10', '7.2', 'advance', ['7.2 Average Speed', '7.2 Laju Purata'],
    ['Using **Diagram 1**, find the average speed of the particle for the 20 seconds.', 'Menggunakan **Rajah 1**, cari laju purata zarah itu bagi 20 saat itu.'],
    ['15 m/s', '20 m/s', '10 m/s', '13.3 m/s'],
    [
      ['Average speed = total distance ÷ total time.', 'Laju purata = jumlah jarak ÷ jumlah masa.'],
      ['The total distance is the area, 300 m.', 'Jumlah jarak ialah luas, 300 m.'],
    ],
    ['300 ÷ 20 = **15 m/s**. 20 m/s is the top speed; 10 m/s averages only 0 and 20.', '300 ÷ 20 = **15 m/s**. 20 m/s ialah laju maksimum; 10 m/s hanya purata 0 dan 20.'],
    { figure: G3, work: [{ label: L('Distance', 'Jarak'), expr: '½ × (10 + 20) × 20 = 300 m' }, { expr: '300 ÷ 20 = 15 m/s' }] }),

  q('m4c7_11', '7.2', 'advance', ['7.2 Finding an Unknown Speed', '7.2 Mencari Laju yang Tidak Diketahui'],
    ['**Diagram 1** shows the speed-time graph of a car for 16 seconds. The total distance travelled is 260 m. Find the value of `v`.', '**Rajah 1** menunjukkan graf laju-masa sebuah kereta bagi 16 saat. Jumlah jarak yang dilalui ialah 260 m. Cari nilai `v`.'],
    ['20', '26', '16.25', '13'],
    [
      ['Area = triangle (0 to 6 s) + rectangle (6 to 16 s).', 'Luas = segi tiga (0 hingga 6 s) + segi empat tepat (6 hingga 16 s).'],
      ['½ × 6 × v + 10 × v = 13v = 260.', '½ × 6 × v + 10 × v = 13v = 260.'],
    ],
    ['13v = 260, so v = **20**. 26 uses only the rectangle (260 ÷ 10); 16.25 treats the whole graph as a rectangle (260 ÷ 16).', '13v = 260, maka v = **20**. 26 hanya menggunakan segi empat tepat (260 ÷ 10); 16.25 menganggap seluruh graf segi empat tepat (260 ÷ 16).'],
    { figure: G_V, work: [{ expr: '½ × 6 × v + 10v = 260' }, { expr: '3v + 10v = 260' }, { expr: '13v = 260' }, { expr: 'v = 20' }] }),

  q('m4c7_12', '7.2', 'refresh', ['7.2 Uniform Speed', '7.2 Laju Seragam'],
    ['**Diagram 1** shows the speed-time graph of a particle. Which part of the graph shows the particle moving at a **uniform speed**?', '**Rajah 1** menunjukkan graf laju-masa suatu zarah. Bahagian manakah graf itu menunjukkan zarah bergerak dengan **laju seragam**?'],
    ['PQ', 'QR', 'RS', ['None of the parts', 'Tiada bahagian']],
    [
      ['On a speed-time graph, uniform speed means the speed does not change.', 'Pada graf laju-masa, laju seragam bermaksud laju tidak berubah.'],
      ['Look for the horizontal part.', 'Cari bahagian yang mengufuk.'],
    ],
    ['PQ is horizontal at 8 m/s, so the speed is **uniform** there. QR shows speeding up and RS shows slowing down.', 'PQ mengufuk pada 8 m/s, maka laju adalah **seragam** di situ. QR menunjukkan laju bertambah dan RS menunjukkan laju berkurang.'],
    { figure: G4 }),

  q('m4c7_13', '7.2', 'advance', ['7.2 Rate of Change of Speed', '7.2 Kadar Perubahan Laju'],
    ['Using **Diagram 1**, find the rate of change of speed of the particle from R to S.', 'Menggunakan **Rajah 1**, cari kadar perubahan laju zarah itu dari R ke S.'],
    ['−5 m/s²', '5 m/s²', '−0.2 m/s²', '−20 m/s²'],
    [
      ['Rate of change of speed = gradient = (final speed − initial speed) ÷ time.', 'Kadar perubahan laju = kecerunan = (laju akhir − laju awal) ÷ masa.'],
      ['(0 − 20) ÷ (14 − 10).', '(0 − 20) ÷ (14 − 10).'],
    ],
    ['−20 ÷ 4 = **−5 m/s²**: the negative sign shows the speed is decreasing (deceleration of 5 m/s²). 5 m/s² drops the sign; −0.2 is the reciprocal.', '−20 ÷ 4 = **−5 m/s²**: tanda negatif menunjukkan laju berkurang (nyahpecutan 5 m/s²). 5 m/s² tertinggal tanda; −0.2 ialah salingan.'],
    { figure: G4, work: [{ expr: '(0 − 20) ÷ (14 − 10)' }, { expr: '= −20 ÷ 4' }, { expr: '= −5 m/s²' }] }),

  q('m4c7_14', '7.2', 'advance', ['7.2 Distance over Two Stages', '7.2 Jarak bagi Dua Peringkat'],
    ['Using **Diagram 1**, find the distance travelled by the particle in the first **10 seconds**.', 'Menggunakan **Rajah 1**, cari jarak yang dilalui oleh zarah itu dalam **10 saat** pertama.'],
    ['116 m', '84 m', '200 m', '32 m'],
    [
      ['Split the area: rectangle from 0 to 4 s, trapezium from 4 to 10 s.', 'Pecahkan luas: segi empat tepat dari 0 hingga 4 s, trapezium dari 4 hingga 10 s.'],
      ['8 × 4 = 32 and ½ × (8 + 20) × 6 = 84.', '8 × 4 = 32 dan ½ × (8 + 20) × 6 = 84.'],
    ],
    ['32 + 84 = **116 m**. 84 m is only the trapezium and 32 m only the rectangle; 200 m uses 20 × 10.', '32 + 84 = **116 m**. 84 m hanya trapezium dan 32 m hanya segi empat tepat; 200 m menggunakan 20 × 10.'],
    { figure: G4, work: [{ label: L('Rectangle', 'Segi empat tepat'), expr: '8 × 4 = 32' }, { label: L('Trapezium', 'Trapezium'), expr: '½ × (8 + 20) × 6 = 84' }, { expr: '32 + 84 = 116 m' }] }),
])

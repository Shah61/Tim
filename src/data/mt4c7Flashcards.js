import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 7: GRAPHS OF MOTION
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c7f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C7_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'gdt', label: L('Distance-time', 'Jarak-masa') },
  { id: 'gunit', label: L('Speed & units', 'Laju & unit') },
  { id: 'gst', label: L('Speed-time', 'Laju-masa') },
  { id: 'garea', label: L('Area = distance', 'Luas = jarak') },
  { id: 'gsolve', label: L('Problems', 'Masalah') },
]

const D = ['7.1 Distance-Time Graphs', '7.1 Graf Jarak-Masa']
const U = ['7.1 Speed', '7.1 Laju']
const S = ['7.2 Speed-Time Graphs', '7.2 Graf Laju-Masa']
const A = ['7.2 Area under the Graph', '7.2 Luas di Bawah Graf']
const P = ['7 Problem Solving', '7 Penyelesaian Masalah']

export const MT4C7_FLASHCARDS = [
  /* ---------- Distance-time ---------- */
  f('m4c7f_1', 'gdt', D, ['Axes of a distance-time graph', 'Paksi graf jarak-masa'], ['Vertical: distance\nHorizontal: time', 'Menegak: jarak\nMengufuk: masa'], null),
  f('m4c7f_2', 'gdt', D, ['Gradient of a distance-time graph', 'Kecerunan graf jarak-masa'], ['Speed', 'Laju'], ['Gradient = distance ÷ time.', 'Kecerunan = jarak ÷ masa.']),
  f('m4c7f_3', 'gdt', D, ['Horizontal line on a distance-time graph', 'Garis mengufuk pada graf jarak-masa'], ['Stationary (speed 0)', 'Pegun (laju 0)'], null),
  f('m4c7f_4', 'gdt', D, ['Straight sloping line on a distance-time graph', 'Garis lurus condong pada graf jarak-masa'], ['Uniform speed', 'Laju seragam'], null),
  f('m4c7f_5', 'gdt', D, ['Steeper distance-time line', 'Garis jarak-masa lebih curam'], ['Greater speed', 'Laju lebih tinggi'], null),
  f('m4c7f_6', 'gdt', D, ['Line falling back to the time axis', 'Garis menurun kembali ke paksi masa'], ['Returning to the starting point', 'Kembali ke titik mula'], null),
  f('m4c7f_7', 'gdt', D, ['Negative gradient of −4 on a distance-time graph: the speed?', 'Kecerunan negatif −4 pada graf jarak-masa: lajunya?'], ['4 (speed is never negative)', '4 (laju tidak pernah negatif)'], ['The sign shows direction only.', 'Tanda hanya menunjukkan arah.']),
  f('m4c7f_8', 'gdt', D, ['Time spent stationary', 'Masa pegun'], ['Length of the horizontal part', 'Panjang bahagian mengufuk'], null),
  f('m4c7f_9', 'gdt', D, ['Where two distance-time lines cross', 'Titik dua garis jarak-masa bersilang'], ['The objects meet\n(same place, same time)', 'Objek bertemu\n(tempat sama, masa sama)'], null),
  f('m4c7f_10', 'gdt', D, ['A later start on a distance-time graph', 'Mula lewat pada graf jarak-masa'], ['The line starts further along the time axis', 'Garis bermula lebih jauh pada paksi masa'], null),
  f('m4c7f_11', 'gdt', D, ['Distance "from Q" falling to 0', 'Jarak "dari Q" menurun ke 0'], ['Moving towards Q', 'Bergerak ke arah Q'], null),
  f('m4c7f_12', 'gdt', D, ['Total distance for a trip there and back', 'Jumlah jarak bagi perjalanan pergi dan balik'], ['Distance there + distance back', 'Jarak pergi + jarak balik'], null),

  /* ---------- Speed & units ---------- */
  f('m4c7f_13', 'gunit', U, ['Speed formula', 'Rumus laju'], ['Speed = distance ÷ time', 'Laju = jarak ÷ masa'], null),
  f('m4c7f_14', 'gunit', U, ['Time formula', 'Rumus masa'], ['Time = distance ÷ speed', 'Masa = jarak ÷ laju'], null),
  f('m4c7f_15', 'gunit', U, ['Distance formula', 'Rumus jarak'], ['Distance = speed × time', 'Jarak = laju × masa'], null),
  f('m4c7f_16', 'gunit', U, ['Average speed', 'Laju purata'], ['Total distance ÷ total time', 'Jumlah jarak ÷ jumlah masa'], ['Include the time spent stopped.', 'Masukkan masa berhenti.']),
  f('m4c7f_17', 'gunit', U, ['m/s → km/h', 'm/s → km/j'], ['Multiply by 3.6', 'Darab dengan 3.6'], null),
  f('m4c7f_18', 'gunit', U, ['km/h → m/s', 'km/j → m/s'], ['Divide by 3.6', 'Bahagi dengan 3.6'], null),
  f('m4c7f_19', 'gunit', U, ['20 m/s in km/h', '20 m/s dalam km/j'], ['72 km/h', '72 km/j'], null),
  f('m4c7f_20', 'gunit', U, ['90 km/h in m/s', '90 km/j dalam m/s'], ['25 m/s', '25 m/s'], null),
  f('m4c7f_21', 'gunit', U, ['15 minutes in hours', '15 minit dalam jam'], ['0.25 hour', '0.25 jam'], null),
  f('m4c7f_22', 'gunit', U, ['40 minutes in hours', '40 minit dalam jam'], ['2/3 hour', '2/3 jam'], null),
  f('m4c7f_23', 'gunit', U, ['Speed in km per minute → km/h', 'Laju dalam km per minit → km/j'], ['Multiply by 60', 'Darab dengan 60'], null),
  f('m4c7f_24', 'gunit', U, ['Why not average the two speeds?', 'Mengapa tidak purata dua laju?'], ['The times at each speed may differ', 'Masa pada setiap laju mungkin berbeza'], null),

  /* ---------- Speed-time ---------- */
  f('m4c7f_25', 'gst', S, ['Axes of a speed-time graph', 'Paksi graf laju-masa'], ['Vertical: speed\nHorizontal: time', 'Menegak: laju\nMengufuk: masa'], null),
  f('m4c7f_26', 'gst', S, ['Gradient of a speed-time graph', 'Kecerunan graf laju-masa'], ['Rate of change of speed (acceleration)', 'Kadar perubahan laju (pecutan)'], null),
  f('m4c7f_27', 'gst', S, ['Horizontal line on a speed-time graph', 'Garis mengufuk pada graf laju-masa'], ['Uniform speed', 'Laju seragam'], ['Not stationary! That is the distance-time meaning.', 'Bukan pegun! Itu maksud graf jarak-masa.']),
  f('m4c7f_28', 'gst', S, ['Positive gradient on a speed-time graph', 'Kecerunan positif pada graf laju-masa'], ['Acceleration (speeding up)', 'Pecutan (laju bertambah)'], null),
  f('m4c7f_29', 'gst', S, ['Negative gradient on a speed-time graph', 'Kecerunan negatif pada graf laju-masa'], ['Deceleration (slowing down)', 'Nyahpecutan (laju berkurang)'], null),
  f('m4c7f_30', 'gst', S, ['Speed-time line on the time axis', 'Garis laju-masa pada paksi masa'], ['Stationary (speed 0)', 'Pegun (laju 0)'], null),
  f('m4c7f_31', 'gst', S, ['Acceleration formula', 'Rumus pecutan'], ['(final speed − initial speed) ÷ time', '(laju akhir − laju awal) ÷ masa'], null),
  f('m4c7f_32', 'gst', S, ['Unit of acceleration', 'Unit pecutan'], ['m/s² (or km/h²)', 'm/s² (atau km/j²)'], null),
  f('m4c7f_33', 'gst', S, ['Speed falls from 20 to 0 m/s in 4 s', 'Laju turun dari 20 ke 0 m/s dalam 4 s'], ['Rate −5 m/s²\nDeceleration 5 m/s²', 'Kadar −5 m/s²\nNyahpecutan 5 m/s²'], null),
  f('m4c7f_34', 'gst', S, ['Speed rises from 4 to 16 m/s in 3 s', 'Laju naik dari 4 ke 16 m/s dalam 3 s'], ['Acceleration 4 m/s²', 'Pecutan 4 m/s²'], null),
  f('m4c7f_35', 'gst', S, ['Steeper speed-time line', 'Garis laju-masa lebih curam'], ['Speed changes faster', 'Laju berubah lebih cepat'], null),
  f('m4c7f_36', 'gst', S, ['Zero acceleration means', 'Pecutan sifar bermaksud'], ['Speed does not change', 'Laju tidak berubah'], null),

  /* ---------- Area = distance ---------- */
  f('m4c7f_37', 'garea', A, ['Area under a speed-time graph', 'Luas di bawah graf laju-masa'], ['Distance travelled', 'Jarak yang dilalui'], null),
  f('m4c7f_38', 'garea', A, ['Area of a rectangle part', 'Luas bahagian segi empat tepat'], ['speed × time', 'laju × masa'], null),
  f('m4c7f_39', 'garea', A, ['Area of a triangle part', 'Luas bahagian segi tiga'], ['½ × time × speed', '½ × masa × laju'], null),
  f('m4c7f_40', 'garea', A, ['Area of a trapezium part', 'Luas bahagian trapezium'], ['½ × (sum of parallel sides) × height', '½ × (hasil tambah sisi selari) × tinggi'], null),
  f('m4c7f_41', 'garea', A, ['Starting speed is not zero: the shape under the first line', 'Laju awal bukan sifar: bentuk di bawah garis pertama'], ['A trapezium, not a triangle', 'Trapezium, bukan segi tiga'], null),
  f('m4c7f_42', 'garea', A, ['0 → 20 m/s in 5 s, then 20 m/s for 10 s, then stop in 5 s: distance', '0 → 20 m/s dalam 5 s, kemudian 20 m/s selama 10 s, kemudian berhenti dalam 5 s: jarak'], ['½ × (10 + 20) × 20 = 300 m', '½ × (10 + 20) × 20 = 300 m'], null),
  f('m4c7f_43', 'garea', A, ['Triangle: 0 → 12 m/s in 6 s', 'Segi tiga: 0 → 12 m/s dalam 6 s'], ['36 m', '36 m'], null),
  f('m4c7f_44', 'garea', A, ['Average speed from a speed-time graph', 'Laju purata daripada graf laju-masa'], ['Total area ÷ total time', 'Jumlah luas ÷ jumlah masa'], null),
  f('m4c7f_45', 'garea', A, ['Distance in only part of the journey', 'Jarak bagi sebahagian perjalanan'], ['Area between those two times only', 'Luas antara dua masa itu sahaja'], null),
  f('m4c7f_46', 'garea', A, ['Unknown speed v, given the distance', 'Laju v tidak diketahui, jarak diberi'], ['Write the area in terms of v\nSet it equal to the distance', 'Tulis luas dalam sebutan v\nSamakan dengan jarak'], null),
  f('m4c7f_47', 'garea', A, ['Unknown time T, given the distance', 'Masa T tidak diketahui, jarak diberi'], ['Write the area in terms of T\nSolve the equation', 'Tulis luas dalam sebutan T\nSelesaikan persamaan'], null),
  f('m4c7f_48', 'garea', A, ['Units of the area when v is in m/s and t in s', 'Unit luas apabila v dalam m/s dan t dalam s'], ['metres (m)', 'meter (m)'], null),

  /* ---------- Problems ---------- */
  f('m4c7f_49', 'gsolve', P, ['Slip: speed-time horizontal line read as "stopped"', 'Kesilapan: garis mengufuk laju-masa dibaca "berhenti"'], ['It means uniform speed', 'Ia bermaksud laju seragam'], null),
  f('m4c7f_50', 'gsolve', P, ['Slip: dividing time by distance', 'Kesilapan: membahagi masa dengan jarak'], ['Speed is distance ÷ time', 'Laju ialah jarak ÷ masa'], null),
  f('m4c7f_51', 'gsolve', P, ['Slip: leaving out the stop in average speed', 'Kesilapan: tidak mengira masa berhenti dalam laju purata'], ['Total time includes stops', 'Jumlah masa termasuk masa berhenti'], null),
  f('m4c7f_52', 'gsolve', P, ['Slip: minutes left as minutes in km/h', 'Kesilapan: minit dibiarkan dalam km/j'], ['Change minutes to hours first', 'Tukar minit kepada jam dahulu'], null),
  f('m4c7f_53', 'gsolve', P, ['Slip: forgetting ½ for a triangle area', 'Kesilapan: terlupa ½ bagi luas segi tiga'], ['Triangle = ½ × base × height', 'Segi tiga = ½ × tapak × tinggi'], null),
  f('m4c7f_54', 'gsolve', P, ['Two vehicles from the same place, B starts 1 h later', 'Dua kenderaan dari tempat sama, B mula 1 jam lewat'], ['Use t for A and (t − 1) for B', 'Guna t bagi A dan (t − 1) bagi B'], null),
  f('m4c7f_55', 'gsolve', P, ['Two vehicles driving towards each other from 180 km apart', 'Dua kenderaan bergerak bertentangan, 180 km jaraknya'], ['They meet when the distances add to 180', 'Mereka bertemu apabila jarak dijumlah menjadi 180'], null),
  f('m4c7f_56', 'gsolve', P, ['Reading "speed from 4 s to 10 s"', 'Membaca "laju dari 4 s hingga 10 s"'], ['Use the change over that interval only', 'Guna perubahan dalam selang itu sahaja'], null),
  f('m4c7f_57', 'gsolve', P, ['Gradient sign on a distance-time graph', 'Tanda kecerunan pada graf jarak-masa'], ['+ moving away\n− moving back', '+ bergerak menjauh\n− bergerak kembali'], null),
  f('m4c7f_58', 'gsolve', P, ['Gradient sign on a speed-time graph', 'Tanda kecerunan pada graf laju-masa'], ['+ speeding up\n− slowing down', '+ laju bertambah\n− laju berkurang'], null),
  f('m4c7f_59', 'gsolve', P, ['Which graph gives distance by area?', 'Graf manakah memberi jarak melalui luas?'], ['Speed-time graph', 'Graf laju-masa'], null),
  f('m4c7f_60', 'gsolve', P, ['Which graph gives speed by gradient?', 'Graf manakah memberi laju melalui kecerunan?'], ['Distance-time graph', 'Graf jarak-masa'], null),
]

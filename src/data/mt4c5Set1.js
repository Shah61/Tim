import { L } from './dsl.js'
import { mq } from './mtq.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 5: NETWORK IN GRAPH THEORY
   Objective Set 1: whole chapter (5.1), SPM Paper 1 style · m4c5_1 – m4c5_14
   Correct answer written FIRST; mt4c5.js spreads it across A–D.
   ================================================================ */

const q = mq('f4.network', { upright: true })
const net = (nodes, edges, h) => ({ kind: 'network', nodes: nodes.map(([id, x, y]) => ({ id, x, y })), edges: edges.map(([a, b, w, more]) => ({ a, b, ...(w != null ? { w } : {}), ...more })), ...(h ? { h } : {}) })

/* G1: five vertices, seven edges */
export const G1 = net([['A', 40, 40], ['B', 150, 30], ['C', 260, 50], ['D', 80, 150], ['E', 220, 150]],
  [['A', 'B'], ['B', 'C'], ['A', 'D'], ['B', 'D'], ['B', 'E'], ['C', 'E'], ['D', 'E']], 180)
/* G3: a loop at R and two edges between P and Q */
const G3 = net([['P', 60, 50], ['Q', 230, 50], ['R', 230, 150], ['S', 60, 150]],
  [['P', 'Q', null, { bend: 14 }], ['P', 'Q', null, { bend: -14 }], ['Q', 'R'], ['R', 'S'], ['S', 'P'], ['R', 'R', null, { loop: 'right' }]], 190)
/* G5: directed */
export const G5 = net([['K', 60, 45], ['L', 240, 45], ['M', 240, 155], ['N', 60, 155]],
  [['K', 'L', null, { dir: true }], ['L', 'M', null, { dir: true }], ['M', 'K', null, { dir: true }], ['K', 'N', null, { dir: true }], ['N', 'M', null, { dir: true }]], 190)
/* W1: weighted */
export const W1 = net([['A', 30, 100], ['B', 110, 35], ['C', 110, 165], ['D', 200, 35], ['E', 275, 100]],
  [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 3]], 195)
const W2 = net([['P', 40, 50], ['Q', 150, 30], ['R', 260, 60], ['S', 90, 160], ['T', 220, 160]],
  [['P', 'Q', 6], ['Q', 'R', 4], ['P', 'S', 3], ['Q', 'S', 5], ['Q', 'T', 7], ['R', 'T', 2], ['S', 'T', 8]], 190)
const W3 = net([['H', 30, 100], ['A', 110, 35], ['B', 110, 165], ['C', 200, 100], ['S', 280, 100]],
  [['H', 'A', '5 min'], ['H', 'B', '8 min'], ['A', 'B', '2 min'], ['A', 'C', '7 min'], ['B', 'C', '3 min'], ['B', 'S', '9 min'], ['C', 'S', '4 min']], 195)

export const MT4C5_SET1 = Object.fromEntries([
  q('m4c5_1', '5.1', 'refresh', ['5.1 Degree of a Vertex', '5.1 Darjah Bucu'],
    ['**Diagram 1** shows a graph. State the degree of vertex B.', '**Rajah 1** menunjukkan sebuah graf. Nyatakan darjah bucu B.'],
    ['4', '3', '5', '2'],
    [['The degree is the number of edges that meet at the vertex.', 'Darjah ialah bilangan tepi yang bertemu di bucu itu.'], ['Count the edges BA, BC, BD and BE.', 'Bilang tepi BA, BC, BD dan BE.']],
    ['Four edges meet at B (to A, C, D and E), so deg(B) = **4**.', 'Empat tepi bertemu di B (ke A, C, D dan E), maka darjah B = **4**.'],
    { figure: G1 }),

  q('m4c5_2', '5.1', 'refresh', ['5.1 Sum of Degrees', '5.1 Hasil Tambah Darjah'],
    ['Find the **sum of the degrees** of all the vertices in **Diagram 1**.', 'Cari **hasil tambah darjah** semua bucu dalam **Rajah 1**.'],
    ['14', '7', '12', '10'],
    [['Every edge has two ends, so it adds 2 to the total.', 'Setiap tepi mempunyai dua hujung, maka ia menambah 2 kepada jumlah.'], ['Count the edges, then double.', 'Bilang tepi, kemudian gandakan.']],
    ['There are 7 edges, so the sum of degrees = 2 × 7 = **14**. Check: 2 + 4 + 2 + 3 + 3 = 14. 7 is the number of edges.', 'Terdapat 7 tepi, maka hasil tambah darjah = 2 × 7 = **14**. Semak: 2 + 4 + 2 + 3 + 3 = 14. 7 ialah bilangan tepi.'],
    { figure: G1 }),

  q('m4c5_3', '5.1', 'advance', ['5.1 Degree with a Loop', '5.1 Darjah dengan Gelung'],
    ['**Diagram 1** shows a graph with a loop at R. State the degree of R.', '**Rajah 1** menunjukkan sebuah graf dengan gelung di R. Nyatakan darjah R.'],
    ['4', '3', '2', '5'],
    [['A loop starts and ends at the same vertex.', 'Gelung bermula dan berakhir di bucu yang sama.'], ['So a loop adds 2 to the degree.', 'Maka gelung menambah 2 kepada darjah.']],
    ['Edges RQ and RS give 2, and the loop gives 2 more: deg(R) = **4**. 3 counts the loop only once.', 'Tepi RQ dan RS memberi 2, dan gelung memberi 2 lagi: darjah R = **4**. 3 mengira gelung sekali sahaja.'],
    { figure: G3 }),

  q('m4c5_4', '5.1', 'refresh', ['5.1 Simple Graph', '5.1 Graf Mudah'],
    ['Which statement about the graph in **Diagram 1** is **true**?', 'Pernyataan manakah tentang graf dalam **Rajah 1** yang **benar**?'],
    [['It is not a simple graph because it has a loop and multiple edges.', 'Ia bukan graf mudah kerana ia mempunyai gelung dan tepi berbilang.'], ['It is a simple graph because every vertex is joined.', 'Ia graf mudah kerana setiap bucu dihubungkan.'], ['It is a directed graph.', 'Ia graf terarah.'], ['It is a tree.', 'Ia sebuah pokok.']],
    [['A simple graph has no loops and no multiple edges.', 'Graf mudah tiada gelung dan tiada tepi berbilang.'], ['Look at R and at the two edges between P and Q.', 'Lihat R dan dua tepi antara P dan Q.']],
    ['The loop at R and the two P–Q edges stop it being simple: **not a simple graph**. It has no arrows, so it is not directed, and it has cycles, so it is not a tree.', 'Gelung di R dan dua tepi P–Q menjadikannya bukan graf mudah. Ia tiada anak panah, maka bukan graf terarah, dan ia ada kitaran, maka bukan pokok.'],
    { figure: G3 }),

  q('m4c5_5', '5.1', 'refresh', ['5.1 In-degree', '5.1 Darjah Masuk'],
    ['**Diagram 1** shows a directed graph. State the **in-degree** of vertex M.', '**Rajah 1** menunjukkan sebuah graf terarah. Nyatakan **darjah masuk** bucu M.'],
    ['2', '1', '3', '0'],
    [['In-degree counts the arrows pointing INTO the vertex.', 'Darjah masuk membilang anak panah yang menghala MASUK ke bucu.'], ['Look at L → M and N → M.', 'Lihat L → M dan N → M.']],
    ['Two arrows end at M (from L and from N), so the in-degree is **2**. M → K points out, so it counts for the out-degree.', 'Dua anak panah berakhir di M (dari L dan dari N), maka darjah masuk ialah **2**. M → K menghala keluar, maka ia dikira untuk darjah keluar.'],
    { figure: G5 }),

  q('m4c5_6', '5.1', 'advance', ['5.1 Shortest Path', '5.1 Laluan Terpendek'],
    ['**Diagram 1** shows a network of roads with distances in km. Find the **shortest distance** from A to E.', '**Rajah 1** menunjukkan rangkaian jalan dengan jarak dalam km. Cari **jarak terpendek** dari A ke E.'],
    ['11 km', '12 km', '13 km', '10 km'],
    [['List the routes: A–B–D–E, A–C–E, A–C–B–D–E, A–C–D–E.', 'Senaraikan laluan: A–B–D–E, A–C–E, A–C–B–D–E, A–C–D–E.'], ['A–C–B costs 2 + 1 = 3, less than A–B = 4.', 'A–C–B memberi 2 + 1 = 3, kurang daripada A–B = 4.']],
    ['A–C–B–D–E = 2 + 1 + 5 + 3 = **11 km**. A–B–D–E and A–C–E are both 12 km; A–C–D–E is 13 km.', 'A–C–B–D–E = 2 + 1 + 5 + 3 = **11 km**. A–B–D–E dan A–C–E kedua-duanya 12 km; A–C–D–E ialah 13 km.'],
    { figure: W1 }),

  q('m4c5_7', '5.1', 'refresh', ['5.1 Edges of a Tree', '5.1 Tepi Pokok'],
    ['A tree has 9 vertices. How many edges does it have?', 'Sebuah pokok mempunyai 9 bucu. Berapakah bilangan tepinya?'],
    ['8', '9', '10', '18'],
    [['A tree with n vertices has n − 1 edges.', 'Pokok dengan n bucu mempunyai n − 1 tepi.'], ['9 − 1.', '9 − 1.']],
    ['9 − 1 = **8** edges. One more edge would make a cycle.', '9 − 1 = **8** tepi. Satu tepi lagi akan membentuk kitaran.']),

  q('m4c5_8', '5.1', 'advance', ['5.1 Spanning Tree', '5.1 Pokok Rentang'],
    ['Which set of edges from **Diagram 1** forms a **tree** that includes every vertex?', 'Set tepi manakah daripada **Rajah 1** membentuk **pokok** yang merangkumi setiap bucu?'],
    ['AB, BC, BD, DE', 'AB, BD, AD, CE', 'AB, BC, CE, AE', 'AB, BC, BD'],
    [['A tree on 5 vertices needs exactly 4 edges, with no cycle.', 'Pokok dengan 5 bucu memerlukan tepat 4 tepi, tanpa kitaran.'], ['Every edge must exist in the graph, and every vertex must be reached.', 'Setiap tepi mesti ada dalam graf, dan setiap bucu mesti dicapai.']],
    ['**AB, BC, BD, DE** joins all five vertices with no cycle. AB, BD, AD makes a cycle; AE is not an edge of the graph; AB, BC, BD misses E.', '**AB, BC, BD, DE** menghubungkan kelima-lima bucu tanpa kitaran. AB, BD, AD membentuk kitaran; AE bukan tepi graf itu; AB, BC, BD tertinggal E.'],
    { figure: G1 }),

  q('m4c5_9', '5.1', 'advance', ['5.1 Minimum Spanning Tree', '5.1 Pokok Rentang Minimum'],
    ['**Diagram 1** shows the cost (RM thousand) of laying cable between five buildings. Find the **minimum total cost** to connect all the buildings.', '**Rajah 1** menunjukkan kos (RM ribu) memasang kabel antara lima bangunan. Cari **jumlah kos minimum** untuk menghubungkan semua bangunan.'],
    [['RM14 thousand', 'RM14 ribu'], ['RM15 thousand', 'RM15 ribu'], ['RM17 thousand', 'RM17 ribu'], ['RM12 thousand', 'RM12 ribu']],
    [['Pick the cheapest edges one by one, skipping any that makes a cycle.', 'Pilih tepi termurah satu demi satu, langkau yang membentuk kitaran.'], ['RT 2, PS 3, QR 4, then QS 5 joins the two groups.', 'RT 2, PS 3, QR 4, kemudian QS 5 menyambung dua kumpulan.']],
    ['2 + 3 + 4 + 5 = **14**: four edges join five buildings with no cycle. Using PQ 6 instead of QS 5 gives 15.', '2 + 3 + 4 + 5 = **14**: empat tepi menghubungkan lima bangunan tanpa kitaran. Menggunakan PQ 6 dan bukan QS 5 memberi 15.'],
    { figure: W2 }),

  q('m4c5_10', '5.1', 'refresh', ['5.1 Edges from Degrees', '5.1 Tepi daripada Darjah'],
    ['A graph has six vertices with degrees 1, 2, 2, 3, 3 and 3. How many edges does it have?', 'Sebuah graf mempunyai enam bucu dengan darjah 1, 2, 2, 3, 3 dan 3. Berapakah bilangan tepinya?'],
    ['7', '14', '6', '8'],
    [['Sum of degrees = 2 × number of edges.', 'Hasil tambah darjah = 2 × bilangan tepi.'], ['1 + 2 + 2 + 3 + 3 + 3 = 14.', '1 + 2 + 2 + 3 + 3 + 3 = 14.']],
    ['14 ÷ 2 = **7** edges. 14 is the sum of degrees, not the number of edges.', '14 ÷ 2 = **7** tepi. 14 ialah hasil tambah darjah, bukan bilangan tepi.']),

  q('m4c5_11', '5.1', 'refresh', ['5.1 Out-degree', '5.1 Darjah Keluar'],
    ['In the directed graph in **Diagram 1**, which vertex has **out-degree 2**?', 'Dalam graf terarah dalam **Rajah 1**, bucu manakah mempunyai **darjah keluar 2**?'],
    ['K', 'L', 'M', 'N'],
    [['Out-degree counts the arrows leaving the vertex.', 'Darjah keluar membilang anak panah yang keluar dari bucu.'], ['K → L and K → N both start at K.', 'K → L dan K → N kedua-duanya bermula di K.']],
    ['Two arrows leave **K**. L, M and N each have out-degree 1.', 'Dua anak panah keluar dari **K**. L, M dan N masing-masing mempunyai darjah keluar 1.'],
    { figure: G5 }),

  q('m4c5_12', '5.1', 'advance', ['5.1 Graph from a Table', '5.1 Graf daripada Jadual'],
    ['**Table 1** shows who is friends with whom in a group. The friendships are drawn as a graph. How many **edges** does it have?', '**Jadual 1** menunjukkan siapa berkawan dengan siapa dalam satu kumpulan. Persahabatan dilukis sebagai graf. Berapakah bilangan **tepi** graf itu?'],
    ['4', '8', '5', '3'],
    [['Each friendship appears twice in the table: once for each friend.', 'Setiap persahabatan muncul dua kali dalam jadual: sekali bagi setiap kawan.'], ['Add the friends column and halve it.', 'Tambah lajur kawan dan bahagi dua.']],
    ['2 + 3 + 2 + 1 = 8 entries, each friendship counted twice, so 8 ÷ 2 = **4** edges: AB, AC, BC, BD.', '2 + 3 + 2 + 1 = 8 catatan, setiap persahabatan dikira dua kali, maka 8 ÷ 2 = **4** tepi: AB, AC, BC, BD.'],
    { figure: { kind: 'table', caption: L('Table 1', 'Jadual 1'), head: [L('Pupil', 'Murid'), L('Friends with', 'Berkawan dengan')], rows: [['A', 'B, C'], ['B', 'A, C, D'], ['C', 'A, B'], ['D', 'B']] } }),

  q('m4c5_13', '5.1', 'refresh', ['5.1 Properties of a Tree', '5.1 Sifat Pokok'],
    ['Which statement about a **tree** is **true**?', 'Pernyataan manakah tentang **pokok** yang **benar**?'],
    [['It is connected and has no cycles.', 'Ia bersambung dan tiada kitaran.'], ['It has the same number of edges as vertices.', 'Bilangan tepinya sama dengan bilangan bucu.'], ['It may contain a loop.', 'Ia boleh mengandungi gelung.'], ['It must be a directed graph.', 'Ia mesti graf terarah.']],
    [['Think of a family tree: every branch is reached, nothing goes round in a circle.', 'Fikirkan salasilah keluarga: setiap cabang dicapai, tiada yang berpusing dalam bulatan.'], ['A tree with n vertices has n − 1 edges.', 'Pokok dengan n bucu mempunyai n − 1 tepi.']],
    ['A tree is **connected and has no cycles**. It has one edge fewer than vertices, and a loop would be a cycle.', 'Pokok **bersambung dan tiada kitaran**. Bilangan tepinya kurang satu daripada bucu, dan gelung ialah satu kitaran.']),

  q('m4c5_14', '5.1', 'advance', ['5.1 Quickest Route', '5.1 Laluan Terpantas'],
    ['**Diagram 1** shows the time to cycle along each road from home H to school S. Find the **shortest time** from H to S.', '**Rajah 1** menunjukkan masa berbasikal di sepanjang setiap jalan dari rumah H ke sekolah S. Cari **masa terpendek** dari H ke S.'],
    [['14 minutes', '14 minit'], ['15 minutes', '15 minit'], ['16 minutes', '16 minit'], ['17 minutes', '17 minit']],
    [['Reaching B through A takes 5 + 2 = 7 min, less than H–B = 8 min.', 'Sampai ke B melalui A mengambil 5 + 2 = 7 min, kurang daripada H–B = 8 min.'], ['From B, compare B–S (9) with B–C–S (3 + 4).', 'Dari B, bandingkan B–S (9) dengan B–C–S (3 + 4).']],
    ['H–A–B–C–S = 5 + 2 + 3 + 4 = **14 minutes**. H–B–C–S takes 15; H–A–C–S and H–A–B–S take 16.', 'H–A–B–C–S = 5 + 2 + 3 + 4 = **14 minit**. H–B–C–S mengambil 15; H–A–C–S dan H–A–B–S mengambil 16.'],
    { figure: W3 }),
])

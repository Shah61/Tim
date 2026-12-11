import { L } from './dsl.js'
import { mq } from './mtq.js'
import { G1, W1 } from './mt4c5Set1.js'

/* ================================================================
   KSSM MATEMATIK TINGKATAN 4 · BAB 5 · Subtopic practice
   5.1 Network (m4c5_15 – m4c5_29). Practice only: never in an objective set.
   The diagrams G1 and W1 are shared with Set 1, but every question here is new.
   ================================================================ */

const q = mq('f4.network', { upright: true })
const net = (nodes, edges, h) => ({ kind: 'network', nodes: nodes.map(([id, x, y]) => ({ id, x, y })), edges: edges.map(([a, b, w, more]) => ({ a, b, ...(w != null ? { w } : {}), ...more })), ...(h ? { h } : {}) })

const MULTI = net([['X', 70, 100], ['Y', 235, 45], ['Z', 235, 155]],
  [['X', 'X', null, { loop: 'left' }], ['X', 'Y'], ['X', 'Z'], ['Y', 'Z', null, { bend: 14 }], ['Y', 'Z', null, { bend: -14 }]], 195)
const DIR = net([['A', 50, 45], ['B', 250, 45], ['C', 250, 160], ['D', 50, 160]],
  [['A', 'B', null, { dir: true }], ['A', 'C', null, { dir: true }], ['B', 'C', null, { dir: true }], ['C', 'D', null, { dir: true }], ['D', 'A', null, { dir: true }], ['B', 'D', null, { dir: true }]], 195)
const FLY = net([['P', 35, 100], ['Q', 155, 35], ['R', 155, 165], ['S', 275, 100]],
  [['P', 'Q', 'RM120', { dir: true }], ['P', 'R', 'RM90', { dir: true }], ['R', 'Q', 'RM20', { dir: true }], ['Q', 'S', 'RM100', { dir: true }], ['R', 'S', 'RM150', { dir: true }]], 200)

export const MT4C5_PRACTICE = Object.fromEntries([
  q('m4c5_15', '5.1', 'refresh', ['5.1 Vertices and Edges', '5.1 Bucu dan Tepi'],
    ['How many **vertices** and **edges** does the graph in **Diagram 1** have?', 'Berapakah bilangan **bucu** dan **tepi** bagi graf dalam **Rajah 1**?'],
    [['5 vertices, 7 edges', '5 bucu, 7 tepi'], ['7 vertices, 5 edges', '7 bucu, 5 tepi'], ['5 vertices, 14 edges', '5 bucu, 14 tepi'], ['5 vertices, 6 edges', '5 bucu, 6 tepi']],
    [['Vertices are the dots; edges are the lines joining them.', 'Bucu ialah titik; tepi ialah garis yang menghubungkannya.'], ['Count A to E, then count the lines.', 'Bilang A hingga E, kemudian bilang garis.']],
    ['A, B, C, D and E are **5 vertices**, joined by **7 edges**. 14 is the sum of the degrees.', 'A, B, C, D dan E ialah **5 bucu**, dihubungkan oleh **7 tepi**. 14 ialah hasil tambah darjah.'],
    { figure: G1 }),

  q('m4c5_16', '5.1', 'refresh', ['5.1 Degree of a Vertex', '5.1 Darjah Bucu'],
    ['State the degree of vertex D in **Diagram 1**.', 'Nyatakan darjah bucu D dalam **Rajah 1**.'],
    ['3', '2', '4', '1'],
    [['Count the edges that touch D.', 'Bilang tepi yang menyentuh D.'], ['DA, DB and DE.', 'DA, DB dan DE.']],
    ['Three edges meet at D, so its degree is **3**.', 'Tiga tepi bertemu di D, maka darjahnya **3**.'],
    { figure: G1 }),

  q('m4c5_17', '5.1', 'advance', ['5.1 Degree with a Loop', '5.1 Darjah dengan Gelung'],
    ['State the degree of vertex X in **Diagram 1**.', 'Nyatakan darjah bucu X dalam **Rajah 1**.'],
    ['4', '3', '2', '5'],
    [['The loop at X counts twice.', 'Gelung di X dikira dua kali.'], ['XY + XZ + loop = 1 + 1 + 2.', 'XY + XZ + gelung = 1 + 1 + 2.']],
    ['1 + 1 + 2 = **4**. 3 counts the loop once.', '1 + 1 + 2 = **4**. 3 mengira gelung sekali.'],
    { figure: MULTI }),

  q('m4c5_18', '5.1', 'refresh', ['5.1 Counting Edges', '5.1 Membilang Tepi'],
    ['How many **edges** does the graph in **Diagram 1** have?', 'Berapakah bilangan **tepi** graf dalam **Rajah 1**?'],
    ['5', '4', '3', '10'],
    [['A loop is one edge.', 'Gelung ialah satu tepi.'], ['Each of the two Y–Z lines is its own edge.', 'Setiap dua garis Y–Z ialah tepi tersendiri.']],
    ['Loop + XY + XZ + two YZ edges = **5**. 10 is the sum of the degrees.', 'Gelung + XY + XZ + dua tepi YZ = **5**. 10 ialah hasil tambah darjah.'],
    { figure: MULTI }),

  q('m4c5_19', '5.1', 'refresh', ['5.1 Simple Graph', '5.1 Graf Mudah'],
    ['What is a **simple graph**?', 'Apakah **graf mudah**?'],
    [['A graph with no loops and no multiple edges', 'Graf tanpa gelung dan tanpa tepi berbilang'], ['A graph with fewer than five vertices', 'Graf dengan kurang daripada lima bucu'], ['A graph with no cycles', 'Graf tanpa kitaran'], ['A graph whose edges have no weights', 'Graf yang tepinya tiada pemberat']],
    [['"Simple" is about loops and repeated edges.', '"Mudah" berkaitan gelung dan tepi berulang.'], ['A graph with no cycles that is connected is a tree.', 'Graf bersambung tanpa kitaran ialah pokok.']],
    ['A simple graph has **no loops and no multiple edges**. "No cycles" describes a tree.', 'Graf mudah **tiada gelung dan tiada tepi berbilang**. "Tiada kitaran" menerangkan pokok.']),

  q('m4c5_20', '5.1', 'refresh', ['5.1 In-degree', '5.1 Darjah Masuk'],
    ['**Diagram 1** shows a directed graph. State the **in-degree** of D.', '**Rajah 1** menunjukkan sebuah graf terarah. Nyatakan **darjah masuk** D.'],
    ['2', '1', '3', '0'],
    [['Count the arrows ending at D.', 'Bilang anak panah yang berakhir di D.'], ['C → D and B → D.', 'C → D dan B → D.']],
    ['Two arrows point into D, so the in-degree is **2**. D → A points out.', 'Dua anak panah menghala ke D, maka darjah masuk ialah **2**. D → A menghala keluar.'],
    { figure: DIR }),

  q('m4c5_21', '5.1', 'advance', ['5.1 Sum of In-degrees', '5.1 Hasil Tambah Darjah Masuk'],
    ['Find the **sum of the in-degrees** of all the vertices in **Diagram 1**.', 'Cari **hasil tambah darjah masuk** semua bucu dalam **Rajah 1**.'],
    ['6', '12', '3', '4'],
    [['Every arrow points into exactly one vertex.', 'Setiap anak panah menghala ke tepat satu bucu.'], ['So the sum of in-degrees = the number of edges.', 'Maka hasil tambah darjah masuk = bilangan tepi.']],
    ['There are 6 arrows, so the sum of in-degrees is **6**. 12 adds the in-degrees and out-degrees together.', 'Terdapat 6 anak panah, maka hasil tambah darjah masuk ialah **6**. 12 menambah darjah masuk dan darjah keluar sekali.'],
    { figure: DIR }),

  q('m4c5_22', '5.1', 'refresh', ['5.1 Vertices of a Tree', '5.1 Bucu Pokok'],
    ['A tree has 12 edges. How many vertices does it have?', 'Sebuah pokok mempunyai 12 tepi. Berapakah bilangan bucunya?'],
    ['13', '12', '11', '24'],
    [['Edges = vertices − 1.', 'Tepi = bucu − 1.'], ['So vertices = edges + 1.', 'Maka bucu = tepi + 1.']],
    ['12 + 1 = **13** vertices.', '12 + 1 = **13** bucu.']),

  q('m4c5_23', '5.1', 'refresh', ['5.1 Spanning Tree Size', '5.1 Saiz Pokok Rentang'],
    ['A connected graph has 8 vertices and 13 edges. How many edges does a **spanning tree** of this graph have?', 'Sebuah graf bersambung mempunyai 8 bucu dan 13 tepi. Berapakah bilangan tepi bagi **pokok rentang** graf ini?'],
    ['7', '8', '13', '6'],
    [['A spanning tree reaches every vertex.', 'Pokok rentang mencapai setiap bucu.'], ['It is a tree, so it has n − 1 edges.', 'Ia sebuah pokok, maka ia mempunyai n − 1 tepi.']],
    ['8 − 1 = **7** edges. The 13 edges of the full graph do not matter.', '8 − 1 = **7** tepi. 13 tepi bagi graf penuh tidak penting.']),

  q('m4c5_24', '5.1', 'advance', ['5.1 Missing Degree', '5.1 Darjah yang Hilang'],
    ['A graph has 8 edges and five vertices with degrees 2, 3, 3, 4 and x. Find x.', 'Sebuah graf mempunyai 8 tepi dan lima bucu dengan darjah 2, 3, 3, 4 dan x. Cari x.'],
    ['4', '8', '2', '16'],
    [['Sum of degrees = 2 × 8 = 16.', 'Hasil tambah darjah = 2 × 8 = 16.'], ['2 + 3 + 3 + 4 = 12.', '2 + 3 + 3 + 4 = 12.']],
    ['16 − 12 = **4**. 16 is the sum of all the degrees.', '16 − 12 = **4**. 16 ialah hasil tambah semua darjah.']),

  q('m4c5_25', '5.1', 'advance', ['5.1 Shortest Path', '5.1 Laluan Terpendek'],
    ['Using **Diagram 1** (distances in km), find the shortest distance from A to D.', 'Menggunakan **Rajah 1** (jarak dalam km), cari jarak terpendek dari A ke D.'],
    ['8 km', '9 km', '10 km', '7 km'],
    [['Compare A–B–D, A–C–D and A–C–B–D.', 'Bandingkan A–B–D, A–C–D dan A–C–B–D.'], ['A–C–B is 3, cheaper than A–B = 4.', 'A–C–B ialah 3, lebih murah daripada A–B = 4.']],
    ['A–C–B–D = 2 + 1 + 5 = **8 km**. A–B–D = 9 km and A–C–D = 10 km.', 'A–C–B–D = 2 + 1 + 5 = **8 km**. A–B–D = 9 km dan A–C–D = 10 km.'],
    { figure: W1 }),

  q('m4c5_26', '5.1', 'advance', ['5.1 Minimum Spanning Tree', '5.1 Pokok Rentang Minimum'],
    ['Using **Diagram 1**, find the total weight of the **minimum spanning tree**.', 'Menggunakan **Rajah 1**, cari jumlah pemberat bagi **pokok rentang minimum**.'],
    ['11', '12', '10', '14'],
    [['Take edges from the smallest weight: BC 1, AC 2, DE 3.', 'Ambil tepi bermula pemberat terkecil: BC 1, AC 2, DE 3.'], ['AB 4 would close the cycle A–B–C, so skip it and take BD 5.', 'AB 4 akan menutup kitaran A–B–C, maka langkau dan ambil BD 5.']],
    ['1 + 2 + 3 + 5 = **11**. Taking AB 4 instead of AC 2 or BC 1 leaves a heavier tree.', '1 + 2 + 3 + 5 = **11**. Mengambil AB 4 menggantikan AC 2 atau BC 1 memberi pokok yang lebih berat.'],
    { figure: W1 }),

  q('m4c5_27', '5.1', 'refresh', ['5.1 Subgraph', '5.1 Subgraf'],
    ['Which statement about a **subgraph** of a graph G is **true**?', 'Pernyataan manakah tentang **subgraf** bagi graf G yang **benar**?'],
    [['Its vertices and edges all come from G.', 'Semua bucu dan tepinya datang daripada G.'], ['It must contain every vertex of G.', 'Ia mesti mengandungi setiap bucu G.'], ['It may add new edges not in G.', 'Ia boleh menambah tepi baharu yang tiada dalam G.'], ['It must have more edges than G.', 'Ia mesti mempunyai lebih banyak tepi daripada G.']],
    [['"Sub" means part of.', '"Sub" bermaksud sebahagian.'], ['A spanning subgraph is the special kind that keeps every vertex.', 'Subgraf rentang ialah jenis khas yang menyimpan setiap bucu.']],
    ['A subgraph uses only **vertices and edges from G**. It does not have to keep every vertex.', 'Subgraf hanya menggunakan **bucu dan tepi daripada G**. Ia tidak perlu menyimpan setiap bucu.']),

  q('m4c5_28', '5.1', 'refresh', ['5.1 Weighted Graph', '5.1 Graf Berpemberat'],
    ['A graph has a number on each edge showing a distance, a time or a cost. What is this graph called?', 'Sebuah graf mempunyai nombor pada setiap tepi yang menunjukkan jarak, masa atau kos. Apakah nama graf ini?'],
    [['A weighted graph', 'Graf berpemberat'], ['A directed graph', 'Graf terarah'], ['A simple graph', 'Graf mudah'], ['A tree', 'Pokok']],
    [['The numbers are called weights.', 'Nombor itu dipanggil pemberat.'], ['Arrows, not numbers, make a graph directed.', 'Anak panah, bukan nombor, menjadikan graf terarah.']],
    ['Numbers on the edges are weights: a **weighted graph**.', 'Nombor pada tepi ialah pemberat: **graf berpemberat**.']),

  q('m4c5_29', '5.1', 'advance', ['5.1 Cheapest Flights', '5.1 Penerbangan Termurah'],
    ['**Diagram 1** shows one-way flights and their fares. Find the **cheapest** fare from P to S.', '**Rajah 1** menunjukkan penerbangan sehala dan tambangnya. Cari tambang **termurah** dari P ke S.'],
    ['RM210', 'RM220', 'RM240', 'RM230'],
    [['Follow the arrows only.', 'Ikut anak panah sahaja.'], ['P → R → Q costs 90 + 20 = 110, cheaper than P → Q = 120.', 'P → R → Q berharga 90 + 20 = 110, lebih murah daripada P → Q = 120.']],
    ['P → R → Q → S = 90 + 20 + 100 = **RM210**. P → Q → S = RM220 and P → R → S = RM240.', 'P → R → Q → S = 90 + 20 + 100 = **RM210**. P → Q → S = RM220 dan P → R → S = RM240.'],
    { figure: FLY }),
])

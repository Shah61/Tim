import { L } from './dsl.js'
import { card as f } from './mtq.js'

/* ================================================================
   QUICK FLASH CARDS — KSSM MATEMATIK T4 · BAB 5: NETWORK IN GRAPH THEORY
   One idea per card; "\n" puts each part of an answer on its own row.
   Ids start with m4c5f so they never clash with other chapters' cards.
   ================================================================ */

export const MT4C5_DECKS = [
  { id: 'all', label: L('All', 'Semua') },
  { id: 'nbasic', label: L('Vertices, edges, degree', 'Bucu, tepi, darjah') },
  { id: 'ntype', label: L('Kinds of graph', 'Jenis graf') },
  { id: 'ndir', label: L('Directed & weighted', 'Terarah & berpemberat') },
  { id: 'ntree', label: L('Trees & subgraphs', 'Pokok & subgraf') },
  { id: 'npath', label: L('Routes & problems', 'Laluan & masalah') },
]

const B = ['5.1 Graphs', '5.1 Graf']
const T = ['5.1 Kinds of Graph', '5.1 Jenis Graf']
const D = ['5.1 Directed & Weighted', '5.1 Terarah & Berpemberat']
const E = ['5.1 Trees', '5.1 Pokok']
const P = ['5.1 Problem Solving', '5.1 Penyelesaian Masalah']

export const MT4C5_FLASHCARDS = [
  /* ---------- Vertices, edges, degree ---------- */
  f('m4c5f_1', 'nbasic', B, ['What is a graph (in graph theory)?', 'Apakah graf (dalam teori graf)?'], ['A set of vertices joined by edges', 'Satu set bucu yang dihubungkan oleh tepi'], null),
  f('m4c5f_2', 'nbasic', B, ['What is a vertex?', 'Apakah bucu?'], ['A point (dot) in the graph', 'Titik dalam graf'], null),
  f('m4c5f_3', 'nbasic', B, ['What is an edge?', 'Apakah tepi?'], ['A line joining two vertices\n(or a vertex to itself)', 'Garis yang menghubungkan dua bucu\n(atau bucu kepada dirinya)'], null),
  f('m4c5f_4', 'nbasic', B, ['What is a network?', 'Apakah rangkaian?'], ['A graph that models real links:\nroads, friends, cables', 'Graf yang memodelkan hubungan sebenar:\njalan, kawan, kabel'], null),
  f('m4c5f_5', 'nbasic', B, ['Degree of a vertex', 'Darjah bucu'], ['The number of edges meeting at it', 'Bilangan tepi yang bertemu di bucu itu'], null),
  f('m4c5f_6', 'nbasic', B, ['How much does a loop add to the degree?', 'Berapakah gelung menambah kepada darjah?'], ['2\nIt leaves and returns', '2\nIa keluar dan kembali'], null),
  f('m4c5f_7', 'nbasic', B, ['Sum of all degrees = ?', 'Hasil tambah semua darjah = ?'], ['2 × number of edges', '2 × bilangan tepi'], ['Every edge has two ends.', 'Setiap tepi mempunyai dua hujung.']),
  f('m4c5f_8', 'nbasic', B, ['7 edges. Sum of degrees?', '7 tepi. Hasil tambah darjah?'], ['14', '14'], null),
  f('m4c5f_9', 'nbasic', B, ['Degrees 1, 2, 2, 3, 3, 3. Edges?', 'Darjah 1, 2, 2, 3, 3, 3. Tepi?'], ['7\n14 ÷ 2', '7\n14 ÷ 2'], null),
  f('m4c5f_10', 'nbasic', B, ['Can the sum of degrees be odd?', 'Bolehkah hasil tambah darjah ganjil?'], ['No\nIt is always 2 × edges, so even', 'Tidak\nIa sentiasa 2 × tepi, maka genap'], null),
  f('m4c5f_11', 'nbasic', B, ['Degree of a vertex with no edges', 'Darjah bucu tanpa tepi'], ['0', '0'], null),
  f('m4c5f_12', 'nbasic', B, ['Friendship table entries: 8. Edges?', 'Catatan jadual persahabatan: 8. Tepi?'], ['4\nEach friendship is listed twice', '4\nSetiap persahabatan disenarai dua kali'], null),

  /* ---------- Kinds of graph ---------- */
  f('m4c5f_13', 'ntype', T, ['What is a loop?', 'Apakah gelung?'], ['An edge that starts and ends at the same vertex', 'Tepi yang bermula dan berakhir di bucu yang sama'], null),
  f('m4c5f_14', 'ntype', T, ['What are multiple edges?', 'Apakah tepi berbilang?'], ['Two or more edges joining the same pair of vertices', 'Dua atau lebih tepi yang menghubungkan pasangan bucu yang sama'], null),
  f('m4c5f_15', 'ntype', T, ['What is a simple graph?', 'Apakah graf mudah?'], ['No loops\nNo multiple edges', 'Tiada gelung\nTiada tepi berbilang'], null),
  f('m4c5f_16', 'ntype', T, ['A graph has a loop. Is it simple?', 'Graf mempunyai gelung. Adakah ia mudah?'], ['No', 'Tidak'], null),
  f('m4c5f_17', 'ntype', T, ['What is an undirected graph?', 'Apakah graf tak terarah?'], ['Edges have no arrows\nYou can go both ways', 'Tepi tiada anak panah\nBoleh bergerak dua arah'], null),
  f('m4c5f_18', 'ntype', T, ['What is a directed graph?', 'Apakah graf terarah?'], ['Each edge has an arrow showing its direction', 'Setiap tepi mempunyai anak panah yang menunjukkan arah'], null),
  f('m4c5f_19', 'ntype', T, ['What is a weighted graph?', 'Apakah graf berpemberat?'], ['Each edge carries a number\n(distance, time, cost)', 'Setiap tepi membawa nombor\n(jarak, masa, kos)'], null),
  f('m4c5f_20', 'ntype', T, ['Which graph suits one-way streets?', 'Graf manakah sesuai untuk jalan sehala?'], ['A directed graph', 'Graf terarah'], null),
  f('m4c5f_21', 'ntype', T, ['Which graph suits road distances?', 'Graf manakah sesuai untuk jarak jalan?'], ['A weighted graph', 'Graf berpemberat'], null),
  f('m4c5f_22', 'ntype', T, ['Which graph suits "who is friends with whom"?', 'Graf manakah sesuai untuk "siapa berkawan dengan siapa"?'], ['An undirected graph\nFriendship goes both ways', 'Graf tak terarah\nPersahabatan dua hala'], null),
  f('m4c5f_23', 'ntype', T, ['Which graph suits "who follows whom" online?', 'Graf manakah sesuai untuk "siapa mengikuti siapa" dalam talian?'], ['A directed graph\nFollowing may be one way', 'Graf terarah\nMengikuti mungkin sehala'], null),
  f('m4c5f_24', 'ntype', T, ['Can a graph be directed and weighted?', 'Bolehkah graf terarah dan berpemberat?'], ['Yes\ne.g. one-way flights with fares', 'Ya\ncth. penerbangan sehala dengan tambang'], null),

  /* ---------- Directed & weighted ---------- */
  f('m4c5f_25', 'ndir', D, ['In-degree of a vertex', 'Darjah masuk bucu'], ['Arrows pointing into it', 'Anak panah yang menghala masuk'], null),
  f('m4c5f_26', 'ndir', D, ['Out-degree of a vertex', 'Darjah keluar bucu'], ['Arrows leaving it', 'Anak panah yang keluar'], null),
  f('m4c5f_27', 'ndir', D, ['Sum of all in-degrees = ?', 'Hasil tambah semua darjah masuk = ?'], ['The number of edges', 'Bilangan tepi'], ['Each arrow ends at exactly one vertex.', 'Setiap anak panah berakhir di tepat satu bucu.']),
  f('m4c5f_28', 'ndir', D, ['Sum of in-degrees vs sum of out-degrees', 'Hasil tambah darjah masuk lawan darjah keluar'], ['Equal\nBoth equal the number of edges', 'Sama\nKedua-duanya sama dengan bilangan tepi'], null),
  f('m4c5f_29', 'ndir', D, ['In-degree + out-degree of a vertex = ?', 'Darjah masuk + darjah keluar bucu = ?'], ['Its degree', 'Darjahnya'], null),
  f('m4c5f_30', 'ndir', D, ['K → L, K → N, M → K. Out-degree of K?', 'K → L, K → N, M → K. Darjah keluar K?'], ['2', '2'], null),
  f('m4c5f_31', 'ndir', D, ['K → L, K → N, M → K. In-degree of K?', 'K → L, K → N, M → K. Darjah masuk K?'], ['1', '1'], null),
  f('m4c5f_32', 'ndir', D, ['What is a weight?', 'Apakah pemberat?'], ['The value on an edge', 'Nilai pada tepi'], null),
  f('m4c5f_33', 'ndir', D, ['Weight of a route', 'Pemberat suatu laluan'], ['Add the weights of its edges', 'Tambah pemberat tepinya'], null),
  f('m4c5f_34', 'ndir', D, ['In a directed graph, can you go against an arrow?', 'Dalam graf terarah, bolehkah bergerak melawan anak panah?'], ['No', 'Tidak'], null),
  f('m4c5f_35', 'ndir', D, ['A vertex with in-degree 0', 'Bucu dengan darjah masuk 0'], ['Nothing leads to it\nYou can only start there', 'Tiada yang menuju ke situ\nHanya boleh bermula di situ'], null),
  f('m4c5f_36', 'ndir', D, ['A loop in a directed graph adds …', 'Gelung dalam graf terarah menambah …'], ['1 to in-degree\n1 to out-degree', '1 kepada darjah masuk\n1 kepada darjah keluar'], null),

  /* ---------- Trees & subgraphs ---------- */
  f('m4c5f_37', 'ntree', E, ['What is a tree?', 'Apakah pokok?'], ['A connected graph with no cycles', 'Graf bersambung tanpa kitaran'], null),
  f('m4c5f_38', 'ntree', E, ['Edges of a tree with n vertices', 'Tepi pokok dengan n bucu'], ['n − 1', 'n − 1'], null),
  f('m4c5f_39', 'ntree', E, ['Tree with 9 vertices. Edges?', 'Pokok dengan 9 bucu. Tepi?'], ['8', '8'], null),
  f('m4c5f_40', 'ntree', E, ['Tree with 12 edges. Vertices?', 'Pokok dengan 12 tepi. Bucu?'], ['13', '13'], null),
  f('m4c5f_41', 'ntree', E, ['What is a cycle?', 'Apakah kitaran?'], ['A route that returns to its start\nwithout repeating an edge', 'Laluan yang kembali ke permulaan\ntanpa mengulang tepi'], null),
  f('m4c5f_42', 'ntree', E, ['Add one edge to a tree. What happens?', 'Tambah satu tepi kepada pokok. Apa berlaku?'], ['A cycle appears\nIt is no longer a tree', 'Kitaran terbentuk\nIa bukan lagi pokok'], null),
  f('m4c5f_43', 'ntree', E, ['Remove one edge from a tree', 'Buang satu tepi daripada pokok'], ['It splits into two pieces', 'Ia terbahagi kepada dua bahagian'], null),
  f('m4c5f_44', 'ntree', E, ['What is a subgraph?', 'Apakah subgraf?'], ['A graph made only of vertices and edges taken from the original', 'Graf yang dibina hanya daripada bucu dan tepi graf asal'], null),
  f('m4c5f_45', 'ntree', E, ['What is a spanning tree?', 'Apakah pokok rentang?'], ['A subgraph that is a tree\nand includes every vertex', 'Subgraf yang ialah pokok\ndan merangkumi setiap bucu'], null),
  f('m4c5f_46', 'ntree', E, ['8 vertices, 13 edges. Spanning tree edges?', '8 bucu, 13 tepi. Tepi pokok rentang?'], ['7', '7'], null),
  f('m4c5f_47', 'ntree', E, ['Minimum spanning tree', 'Pokok rentang minimum'], ['The spanning tree with the smallest total weight', 'Pokok rentang dengan jumlah pemberat terkecil'], null),
  f('m4c5f_48', 'ntree', E, ['How to build a minimum spanning tree', 'Cara membina pokok rentang minimum'], ['Take the lightest edge each time\nSkip any edge that makes a cycle', 'Ambil tepi paling ringan setiap kali\nLangkau tepi yang membentuk kitaran'], null),

  /* ---------- Routes & problems ---------- */
  f('m4c5f_49', 'npath', P, ['Shortest path', 'Laluan terpendek'], ['The route between two vertices with the smallest total weight', 'Laluan antara dua bucu dengan jumlah pemberat terkecil'], null),
  f('m4c5f_50', 'npath', P, ['First step for a shortest-path question', 'Langkah pertama soalan laluan terpendek'], ['List the possible routes', 'Senaraikan laluan yang mungkin'], null),
  f('m4c5f_51', 'npath', P, ['A–B 4, A–C 2, C–B 1. Shortest A to B?', 'A–B 4, A–C 2, C–B 1. Terpendek A ke B?'], ['3\nthrough C', '3\nmelalui C'], ['A longer route can be cheaper than the direct edge.', 'Laluan lebih panjang boleh lebih murah daripada tepi terus.']),
  f('m4c5f_52', 'npath', P, ['Fewest edges = shortest path?', 'Tepi paling sedikit = laluan terpendek?'], ['Not always\nCompare the total weights', 'Tidak semestinya\nBandingkan jumlah pemberat'], null),
  f('m4c5f_53', 'npath', P, ['Connect all towns with least cable: which idea?', 'Hubungkan semua bandar dengan kabel paling sedikit: idea apa?'], ['Minimum spanning tree', 'Pokok rentang minimum'], null),
  f('m4c5f_54', 'npath', P, ['Fastest way from home to school: which idea?', 'Cara terpantas dari rumah ke sekolah: idea apa?'], ['Shortest path', 'Laluan terpendek'], null),
  f('m4c5f_55', 'npath', P, ['Network model for a bus map', 'Model rangkaian untuk peta bas'], ['Stops = vertices\nRoutes = edges', 'Hentian = bucu\nLaluan = tepi'], null),
  f('m4c5f_56', 'npath', P, ['Network model for a family tree', 'Model rangkaian untuk salasilah keluarga'], ['A tree\nPeople = vertices, parent-child = edges', 'Pokok\nAhli = bucu, ibu bapa-anak = tepi'], null),
  f('m4c5f_57', 'npath', P, ['Network with one-way flights and fares', 'Rangkaian penerbangan sehala dengan tambang'], ['Directed weighted graph', 'Graf terarah berpemberat'], null),
  f('m4c5f_58', 'npath', P, ['Common slip with loops', 'Kesilapan biasa dengan gelung'], ['Counting a loop as 1 degree instead of 2', 'Mengira gelung sebagai 1 darjah, bukan 2'], null),
  f('m4c5f_59', 'npath', P, ['Common slip with degree sums', 'Kesilapan biasa dengan hasil tambah darjah'], ['Giving the sum of degrees as the number of edges', 'Memberi hasil tambah darjah sebagai bilangan tepi'], null),
  f('m4c5f_60', 'npath', P, ['Common slip with directed routes', 'Kesilapan biasa dengan laluan terarah'], ['Travelling against an arrow', 'Bergerak melawan anak panah'], null),
]

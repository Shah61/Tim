/* ================================================================
   Malaysian Mathematics syllabus, Tahun 1 → Tingkatan 5
   KSSR (Semakan 2017) for primary, KSSM for secondary.

   Chapters (Tajuk / Bab) and content standards (Standard Kandungan)
   follow the Ministry's DSKP documents, Matematik Tahun 1–6 and
   Mathematics Form 1–5; Form 3 follows the KSSM textbook's chapters,
   which are arranged by its DSKP. Sources are listed in the README.
   ================================================================ */
import { L } from '../dsl.js'

export const AREAS = {
  no: L('Numbers & Operations', 'Nombor dan Operasi'),
  mg: L('Measurement & Geometry', 'Sukatan dan Geometri'),
  ra: L('Relationship & Algebra', 'Perkaitan dan Algebra'),
  sp: L('Statistics & Probability', 'Statistik dan Kebarangkalian'),
  dm: L('Discrete Mathematics', 'Matematik Diskret'),
}

const sk = (code, en, ms) => ({ code, name: L(en, ms) })
const ch = (n, area, en, ms, sks) => ({ n, area, name: L(en, ms), sks: sks.map((s) => sk(...s)) })

const PRIMARY = {
  T1: [
    ch(1, 'no', 'Whole Numbers up to 100', 'Nombor Bulat hingga 100', [
      ['1.1', 'Quantity by intuition', 'Kuantiti secara intuitif'], ['1.2', 'Number value', 'Nilai nombor'], ['1.3', 'Writing numbers', 'Menulis nombor'],
      ['1.4', 'Number sequences', 'Rangkaian nombor'], ['1.5', 'Place value', 'Nilai tempat'], ['1.6', 'Estimation', 'Menganggar'],
      ['1.7', 'Rounding off to the nearest ten', 'Membundarkan nombor'], ['1.8', 'Number patterns', 'Pola nombor'], ['1.9', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Basic Operations', 'Operasi Asas', [
      ['2.1', 'Addition within 100', 'Tambah dalam lingkungan 100'], ['2.2', 'Subtraction within 100', 'Tolak dalam lingkungan 100'],
      ['2.4', 'Problem solving', 'Penyelesaian masalah'], ['2.5', 'Repeated addition (2s, 5s, 10s, 4s)', 'Tambah berulang'], ['2.6', 'Repeated subtraction', 'Tolak berturut-turut'],
    ]),
    ch(3, 'no', 'Fractions', 'Pecahan', [['3.1', 'Halves and quarters', 'Konsep perdua dan perempat'], ['3.2', 'Problem solving', 'Penyelesaian masalah']]),
    ch(4, 'no', 'Money', 'Wang', [
      ['4.1', 'Notes and coins (sen to RM1, ringgit to RM10)', 'Wang kertas dan duit syiling'], ['4.2', 'Sources of money and savings', 'Sumber kewangan dan simpanan'],
      ['4.3', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(5, 'mg', 'Time', 'Masa dan Waktu', [['5.1', 'Days and months', 'Hari dan bulan'], ['5.2', 'Clock face (hour, half, quarter)', 'Muka jam'], ['5.3', 'Problem solving', 'Penyelesaian masalah']]),
    ch(6, 'mg', 'Measurement', 'Ukuran dan Sukatan', [
      ['6.1', 'Length, mass and volume with non-standard units', 'Unit relatif untuk panjang, jisim dan isi padu cecair'], ['6.2', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(7, 'mg', 'Space', 'Ruang', [['7.1', '3D shapes', 'Bentuk tiga dimensi'], ['7.2', '2D shapes', 'Bentuk dua dimensi'], ['7.3', 'Problem solving', 'Penyelesaian masalah']]),
    ch(8, 'sp', 'Data Handling', 'Pengurusan Data', [['8.1', 'Collecting and sorting data', 'Mengumpul, mengelas dan menyusun data'], ['8.2', 'Pictographs', 'Piktograf'], ['8.3', 'Problem solving', 'Penyelesaian masalah']]),
  ],
  T2: [
    ch(1, 'no', 'Whole Numbers up to 1000', 'Nombor Bulat hingga 1000', [
      ['1.1', 'Number value', 'Nilai nombor'], ['1.2', 'Writing numbers', 'Menulis nombor'], ['1.3', 'Number sequences', 'Rangkaian nombor'], ['1.4', 'Place value', 'Nilai tempat'],
      ['1.5', 'Estimation', 'Menganggar'], ['1.6', 'Rounding off to the nearest hundred', 'Membundarkan nombor'], ['1.7', 'Number patterns', 'Pola nombor'], ['1.8', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Basic Operations', 'Operasi Asas', [
      ['2.1', 'Addition within 1000', 'Tambah dalam lingkungan 1000'], ['2.2', 'Subtraction within 1000', 'Tolak dalam lingkungan 1000'],
      ['2.3', 'Multiplication (basic facts, × 10)', 'Darab dalam lingkungan 1000'], ['2.4', 'Division (basic facts, ÷ 10)', 'Bahagi dalam lingkungan 1000'], ['2.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(3, 'no', 'Fractions and Decimals', 'Pecahan dan Perpuluhan', [
      ['3.1', 'Proper fractions', 'Pecahan wajar'], ['3.2', 'Decimals 0.1 to 0.9', 'Perpuluhan'], ['3.3', 'Fractions and decimals', 'Pecahan dan perpuluhan'], ['3.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(4, 'no', 'Money', 'Wang', [
      ['4.1', 'Notes and coins up to RM100', 'Wang kertas dan duit syiling'], ['4.2', 'Adding money', 'Tambah wang'], ['4.3', 'Subtracting money', 'Tolak wang'],
      ['4.4', 'Multiplying money', 'Darab wang'], ['4.5', 'Dividing money', 'Bahagi wang'], ['4.6', 'Savings and investment', 'Simpanan dan pelaburan'], ['4.7', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(5, 'mg', 'Time', 'Masa dan Waktu', [['5.1', 'Time in hours and minutes', 'Waktu dalam jam dan minit'], ['5.2', 'Relationships in time', 'Perkaitan dalam waktu'], ['5.3', 'Problem solving', 'Penyelesaian masalah']]),
    ch(6, 'mg', 'Measurement', 'Ukuran dan Sukatan', [['6.1', 'Length (cm, m)', 'Panjang'], ['6.2', 'Mass (g, kg)', 'Jisim'], ['6.3', 'Volume of liquid (mℓ, ℓ)', 'Isi padu cecair'], ['6.4', 'Problem solving', 'Penyelesaian masalah']]),
    ch(7, 'mg', 'Space', 'Ruang', [['7.1', '3D shapes and their nets', 'Bentuk tiga dimensi'], ['7.2', '2D shapes', 'Bentuk dua dimensi'], ['7.3', 'Problem solving', 'Penyelesaian masalah']]),
    ch(8, 'sp', 'Data Handling', 'Pengurusan Data', [['8.1', 'Collecting and sorting data', 'Mengumpul, mengelas dan menyusun data'], ['8.2', 'Bar charts', 'Carta palang'], ['8.3', 'Problem solving', 'Penyelesaian masalah']]),
  ],
  T3: [
    ch(1, 'no', 'Whole Numbers up to 10 000', 'Nombor Bulat hingga 10 000', [
      ['1.1', 'Number value', 'Nilai nombor'], ['1.2', 'Writing numbers', 'Menulis nombor'], ['1.3', 'Number sequences', 'Rangkaian nombor'], ['1.4', 'Place value', 'Nilai tempat'],
      ['1.5', 'Estimation', 'Menganggar'], ['1.6', 'Rounding off to the nearest thousand', 'Membundarkan nombor'], ['1.7', 'Number patterns', 'Pola nombor'], ['1.8', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Basic Operations', 'Operasi Asas', [
      ['2.1', 'Addition within 10 000', 'Tambah dalam lingkungan 10 000'], ['2.2', 'Subtraction within 10 000', 'Tolak dalam lingkungan 10 000'], ['2.3', 'Multiplication', 'Darab'],
      ['2.4', 'Division', 'Bahagi'], ['2.5', 'Mixed operations (+, −)', 'Operasi bergabung'], ['2.6', 'Using unknowns', 'Penggunaan anu'], ['2.7', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(3, 'no', 'Fractions, Decimals and Percentages', 'Pecahan, Perpuluhan dan Peratus', [
      ['3.1', 'Fractions', 'Pecahan'], ['3.2', 'Decimals (to 2 places)', 'Perpuluhan'], ['3.3', 'Percentages', 'Peratus'],
      ['3.4', 'Fractions, decimals and percentages', 'Perkaitan pecahan, perpuluhan dan peratus'], ['3.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(4, 'no', 'Money', 'Wang', [
      ['4.1', 'Adding money', 'Tambah wang'], ['4.2', 'Subtracting money', 'Tolak wang'], ['4.3', 'Mixed operations', 'Operasi bergabung'], ['4.4', 'Multiplying money', 'Darab wang'],
      ['4.5', 'Dividing money', 'Bahagi wang'], ['4.6', 'Foreign currencies (ASEAN)', 'Mata wang asing'], ['4.7', 'Savings and investment', 'Simpanan dan pelaburan'], ['4.8', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(5, 'mg', 'Time', 'Masa dan Waktu', [
      ['5.1', 'Hours and minutes, schedules', 'Waktu dalam jam dan minit'], ['5.2', 'Relationships in time', 'Perkaitan dalam masa'], ['5.3', 'Calendar', 'Kalendar'],
      ['5.4', 'Adding time', 'Tambah masa'], ['5.5', 'Subtracting time', 'Tolak masa'], ['5.7', 'Multiplying time', 'Darab masa'], ['5.8', 'Dividing time', 'Bahagi masa'], ['5.9', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(6, 'mg', 'Measurement', 'Ukuran dan Sukatan', [['6.1', 'Length (m, cm)', 'Panjang'], ['6.2', 'Mass (kg, g)', 'Jisim'], ['6.3', 'Volume of liquid (ℓ, mℓ)', 'Isi padu cecair'], ['6.4', 'Problem solving', 'Penyelesaian masalah']]),
    ch(7, 'mg', 'Space', 'Ruang', [
      ['7.1', 'Prisms', 'Prisma'], ['7.2', 'Prisms and non-prisms', 'Prisma dan bukan prisma'], ['7.3', 'Regular polygons', 'Poligon sekata'], ['7.4', 'Axes of symmetry', 'Paksi simetri'], ['7.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(8, 'ra', 'Coordinates', 'Koordinat', [['8.1', 'Location on a grid (first quadrant)', 'Koordinat dalam sukuan pertama'], ['8.2', 'Problem solving', 'Penyelesaian masalah']]),
    ch(9, 'sp', 'Data Handling', 'Pengurusan Data', [
      ['9.1', 'Collecting, classifying and sorting data', 'Mengumpul, mengelas dan menyusun data'], ['9.2', 'Pie charts', 'Carta pai'],
      ['9.3', 'Pictographs, bar charts and pie charts', 'Hubungan piktograf, carta palang dan carta pai'], ['9.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
  ],
  T4: [
    ch(1, 'no', 'Whole Numbers and Basic Operations', 'Nombor Bulat dan Operasi Asas', [
      ['1.1', 'Numbers up to 100 000', 'Nilai nombor hingga 100 000'], ['1.2', 'Odd and even numbers', 'Nombor genap dan nombor ganjil'], ['1.3', 'Estimation', 'Penganggaran'],
      ['1.4', 'Rounding off to the nearest ten thousand', 'Pembundaran'], ['1.5', 'Number patterns', 'Pola nombor'], ['1.6', 'Basic operations within 100 000', 'Operasi asas dalam lingkungan 100 000'],
      ['1.7', 'Mixed operations', 'Operasi bergabung'], ['1.8', 'Using unknowns', 'Penggunaan anu'], ['1.9', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Fractions, Decimals and Percentages', 'Pecahan, Perpuluhan dan Peratus', [
      ['2.1', 'Fractions (mixed numbers, of a quantity)', 'Pecahan'], ['2.2', 'Decimals (to 3 places)', 'Perpuluhan'], ['2.3', 'Percentages', 'Peratus'], ['2.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(3, 'no', 'Money', 'Wang', [
      ['3.1', 'Basic operations with money', 'Operasi asas wang'], ['3.2', 'Mixed operations with money', 'Operasi bergabung wang'], ['3.3', 'Financial management', 'Pengurusan kewangan'],
      ['3.4', 'Responsible financial decisions', 'Tanggungjawab dalam membuat keputusan kewangan'], ['3.5', 'Foreign currencies', 'Mata wang asing'], ['3.6', 'Payment instruments', 'Instrumen pembayaran'], ['3.7', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(4, 'mg', 'Time', 'Masa dan Waktu', [
      ['4.1', '12-hour and 24-hour systems', 'Sistem 12 jam dan 24 jam'], ['4.2', 'Duration', 'Tempoh masa'], ['4.3', 'Estimating time', 'Anggaran masa'],
      ['4.4', 'Relationships in time (decade, century, millennium)', 'Perkaitan dalam masa'], ['4.5', 'Basic operations with time', 'Operasi asas masa'], ['4.6', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(5, 'mg', 'Measurement', 'Ukuran dan Sukatan', [['5.1', 'Length (mm, km)', 'Panjang'], ['5.2', 'Mass', 'Jisim'], ['5.3', 'Volume of liquid', 'Isi padu cecair'], ['5.4', 'Problem solving', 'Penyelesaian masalah']]),
    ch(6, 'mg', 'Space', 'Ruang', [
      ['6.1', 'Angles', 'Sudut'], ['6.2', 'Parallel and perpendicular lines', 'Garis selari dan garis serenjang'], ['6.3', 'Perimeter and area', 'Perimeter dan luas'],
      ['6.4', 'Volume of cubes and cuboids', 'Isi padu pepejal'], ['6.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(7, 'ra', 'Coordinates, Ratio and Proportion', 'Koordinat, Nisbah dan Kadaran', [
      ['7.1', 'Coordinates in the first quadrant', 'Koordinat pada sukuan pertama'], ['7.2', 'Ratio', 'Nisbah'], ['7.3', 'Proportion (unitary method)', 'Kadaran'], ['7.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(8, 'sp', 'Data Handling', 'Pengurusan Data', [['8.1', 'Pictographs and bar charts', 'Piktograf dan carta palang'], ['8.2', 'Problem solving', 'Penyelesaian masalah']]),
  ],
  T5: [
    ch(1, 'no', 'Whole Numbers and Basic Operations', 'Nombor Bulat dan Operasi Asas', [
      ['1.1', 'Numbers up to 1 000 000', 'Nilai nombor hingga 1 000 000'], ['1.2', 'Prime numbers', 'Nombor perdana'], ['1.3', 'Estimation', 'Penganggaran'],
      ['1.4', 'Rounding off to the nearest hundred thousand', 'Pembundaran'], ['1.5', 'Number patterns', 'Pola nombor'], ['1.6', 'Basic operations', 'Operasi asas'],
      ['1.7', 'Mixed operations with brackets', 'Operasi bergabung'], ['1.8', 'Using unknowns', 'Penggunaan anu'], ['1.9', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Fractions, Decimals and Percentages', 'Pecahan, Perpuluhan dan Peratus', [
      ['2.1', 'Multiplying fractions', 'Pecahan'], ['2.2', 'Decimals', 'Perpuluhan'], ['2.3', 'Percentages (beyond 100%)', 'Peratus'], ['2.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(3, 'no', 'Money', 'Wang', [
      ['3.1', 'Basic operations with money', 'Operasi asas melibatkan wang'], ['3.2', 'Mixed operations with money', 'Operasi bergabung melibatkan wang'],
      ['3.3', 'Savings and investment (simple and compound interest)', 'Simpanan dan pelaburan'], ['3.4', 'Credit and debt', 'Kredit dan pengurusan hutang'], ['3.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(4, 'mg', 'Time', 'Masa dan Waktu', [['4.1', 'Duration', 'Tempoh masa'], ['4.2', 'Converting units of time', 'Perkaitan dalam masa'], ['4.3', 'Operations with time', 'Operasi asas melibatkan masa'], ['4.4', 'Problem solving', 'Penyelesaian masalah']]),
    ch(5, 'mg', 'Measurement', 'Ukuran dan Sukatan', [['5.1', 'Length', 'Panjang'], ['5.2', 'Mass', 'Jisim'], ['5.3', 'Volume of liquid', 'Isi padu cecair'], ['5.4', 'Problem solving', 'Penyelesaian masalah']]),
    ch(6, 'mg', 'Space', 'Ruang', [
      ['6.1', 'Regular polygons', 'Poligon sekata'], ['6.2', 'Interior angles', 'Sudut'], ['6.3', 'Perimeter and area of combined shapes', 'Perimeter dan luas'],
      ['6.4', 'Volume of combined cubes and cuboids', 'Isi padu pepejal'], ['6.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(7, 'ra', 'Coordinates, Ratio and Proportion', 'Koordinat, Nisbah dan Kadaran', [
      ['7.1', 'Horizontal and vertical distance', 'Koordinat pada sukuan pertama'], ['7.2', 'Ratio a : b', 'Nisbah'], ['7.3', 'Proportion', 'Kadaran'], ['7.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(8, 'sp', 'Data Handling', 'Pengurusan Data', [['8.1', 'Pie charts', 'Carta pai'], ['8.2', 'Mode, median, mean and range', 'Mod, median, min dan julat'], ['8.3', 'Problem solving', 'Penyelesaian masalah']]),
  ],
  T6: [
    ch(1, 'no', 'Whole Numbers and Basic Operations', 'Nombor Bulat dan Operasi Asas', [
      ['1.1', 'Numbers up to 10 000 000', 'Nombor bulat hingga 10 000 000'], ['1.2', 'Operations with millions (fractions and decimals of a million)', 'Operasi asas dan operasi bergabung'],
      ['1.3', 'Prime and composite numbers', 'Nombor perdana dan nombor gubahan'], ['1.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(2, 'no', 'Fractions, Decimals and Percentages', 'Pecahan, Perpuluhan dan Peratus', [
      ['2.1', 'Dividing fractions', 'Pecahan'], ['2.2', 'Multiplying and dividing decimals', 'Perpuluhan'], ['2.3', 'Percentages', 'Peratus'], ['2.4', 'Mixed operations', 'Operasi bergabung'], ['2.5', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(3, 'no', 'Money', 'Wang', [
      ['3.1', 'Financial management: cost, profit, discount, interest, tax', 'Pengurusan kewangan'], ['3.2', 'Insurance and takaful', 'Insurans dan takaful'], ['3.3', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(4, 'mg', 'Time', 'Masa dan Waktu', [['4.1', 'Time zones', 'Zon masa'], ['4.2', 'Problem solving', 'Penyelesaian masalah']]),
    ch(5, 'mg', 'Measurement', 'Ukuran dan Sukatan', [['5.1', 'Length, mass and volume problems', 'Penyelesaian masalah']]),
    ch(6, 'mg', 'Space', 'Ruang', [['6.1', 'Angles in regular polygons', 'Sudut'], ['6.2', 'Circles: centre, radius, diameter', 'Bulatan'], ['6.3', 'Problem solving', 'Penyelesaian masalah']]),
    ch(7, 'ra', 'Coordinates, Ratio and Proportion', 'Koordinat, Nisbah dan Kadaran', [
      ['7.1', 'Distances on a grid', 'Koordinat pada sukuan pertama'], ['7.2', 'Ratio in simplest form', 'Nisbah'], ['7.3', 'Proportion', 'Kadaran'], ['7.4', 'Problem solving', 'Penyelesaian masalah'],
    ]),
    ch(8, 'sp', 'Data Handling and Likelihood', 'Pengurusan Data dan Kebolehjadian', [['8.1', 'Pie charts (45°, 90°, 180°)', 'Carta pai'], ['8.2', 'Likelihood', 'Kebolehjadian'], ['8.3', 'Problem solving', 'Penyelesaian masalah']]),
  ],
}

const SECONDARY = {
  F1: [
    ch(1, 'no', 'Rational Numbers', 'Nombor Nisbah', [['1.1', 'Integers', 'Integer'], ['1.2', 'Basic operations on integers', 'Operasi asas aritmetik yang melibatkan integer'], ['1.3', 'Positive and negative fractions', 'Pecahan positif dan pecahan negatif'], ['1.4', 'Positive and negative decimals', 'Perpuluhan positif dan perpuluhan negatif'], ['1.5', 'Rational numbers', 'Nombor nisbah']]),
    ch(2, 'no', 'Factors and Multiples', 'Faktor dan Gandaan', [['2.1', 'Factors, prime factors and HCF', 'Faktor, faktor perdana dan FSTB'], ['2.2', 'Multiples, common multiples and LCM', 'Gandaan, gandaan sepunya dan GSTK']]),
    ch(3, 'no', 'Squares, Square Roots, Cubes and Cube Roots', 'Kuasa Dua, Punca Kuasa Dua, Kuasa Tiga dan Punca Kuasa Tiga', [['3.1', 'Squares and square roots', 'Kuasa dua dan punca kuasa dua'], ['3.2', 'Cubes and cube roots', 'Kuasa tiga dan punca kuasa tiga']]),
    ch(4, 'ra', 'Ratios, Rates and Proportions', 'Nisbah, Kadar dan Kadaran', [['4.1', 'Ratios', 'Nisbah'], ['4.2', 'Rates', 'Kadar'], ['4.3', 'Proportions', 'Kadaran'], ['4.4', 'Ratios, rates and proportions', 'Nisbah, kadar dan kadaran'], ['4.5', 'Ratios, rates, proportions and percentages', 'Hubung kait nisbah, kadar dan kadaran dengan peratusan']]),
    ch(5, 'ra', 'Algebraic Expressions', 'Ungkapan Algebra', [['5.1', 'Variables and algebraic expressions', 'Pemboleh ubah dan ungkapan algebra'], ['5.2', 'Operations on algebraic expressions', 'Ungkapan algebra yang melibatkan operasi asas aritmetik']]),
    ch(6, 'ra', 'Linear Equations', 'Persamaan Linear', [['6.1', 'Linear equations in one variable', 'Persamaan linear dalam satu pemboleh ubah'], ['6.2', 'Linear equations in two variables', 'Persamaan linear dalam dua pemboleh ubah'], ['6.3', 'Simultaneous linear equations', 'Persamaan linear serentak dalam dua pemboleh ubah']]),
    ch(7, 'ra', 'Linear Inequalities', 'Ketaksamaan Linear', [['7.1', 'Inequalities', 'Ketaksamaan'], ['7.2', 'Linear inequalities in one variable', 'Ketaksamaan linear dalam satu pemboleh ubah']]),
    ch(8, 'mg', 'Lines and Angles', 'Garis dan Sudut', [['8.1', 'Lines and angles', 'Garis dan sudut'], ['8.2', 'Angles related to intersecting lines', 'Sudut yang berkaitan dengan garis bersilang'], ['8.3', 'Parallel lines and transversals', 'Sudut yang berkaitan dengan garis selari dan garis rentas lintang']]),
    ch(9, 'mg', 'Basic Polygons', 'Poligon Asas', [['9.1', 'Polygons', 'Poligon'], ['9.2', 'Properties of triangles', 'Sifat dan hasil tambah sudut pedalaman segi tiga'], ['9.3', 'Properties of quadrilaterals', 'Sifat dan hasil tambah sudut pedalaman sisi empat']]),
    ch(10, 'mg', 'Perimeter and Area', 'Perimeter dan Luas', [['10.1', 'Perimeter', 'Perimeter'], ['10.2', 'Area of triangles, parallelograms, kites and trapeziums', 'Luas segi tiga, segi empat selari, lelayang dan trapezium'], ['10.3', 'Perimeter and area', 'Hubungan antara perimeter dan luas']]),
    ch(11, 'dm', 'Introduction to Sets', 'Pengenalan Set', [['11.1', 'Sets', 'Set'], ['11.2', 'Venn diagrams, universal sets, complements and subsets', 'Gambar rajah Venn, set semesta, pelengkap set dan subset']]),
    ch(12, 'sp', 'Data Handling', 'Pengendalian Data', [['12.1', 'Data collection, organisation and representation', 'Proses pengumpulan, pengorganisasian dan perwakilan data, serta pentafsiran perwakilan data']]),
    ch(13, 'mg', 'The Pythagoras Theorem', 'Teorem Pythagoras', [['13.1', 'The Pythagoras theorem', 'Teorem Pythagoras'], ['13.2', 'The converse of the Pythagoras theorem', 'Akas teorem Pythagoras']]),
  ],
  F2: [
    ch(1, 'ra', 'Patterns and Sequences', 'Pola dan Jujukan', [['1.1', 'Patterns', 'Pola'], ['1.2', 'Sequences', 'Jujukan'], ['1.3', 'Patterns and sequences', 'Pola dan jujukan']]),
    ch(2, 'ra', 'Factorisation and Algebraic Fractions', 'Pemfaktoran dan Pecahan Algebra', [['2.1', 'Expansion', 'Kembangan'], ['2.2', 'Factorisation', 'Pemfaktoran'], ['2.3', 'Algebraic expressions and basic operations', 'Ungkapan algebra dan hukum operasi asas aritmetik']]),
    ch(3, 'ra', 'Algebraic Formulae', 'Rumus Algebra', [['3.1', 'Algebraic formulae', 'Rumus algebra']]),
    ch(4, 'mg', 'Polygons', 'Poligon', [['4.1', 'Regular polygons', 'Poligon sekata'], ['4.2', 'Interior and exterior angles of polygons', 'Sudut pedalaman dan sudut peluaran poligon']]),
    ch(5, 'mg', 'Circles', 'Bulatan', [['5.1', 'Properties of circles', 'Sifat bulatan'], ['5.2', 'Symmetry and chords', 'Sifat simetri perentas'], ['5.3', 'Circumference, arc length and sector area', 'Lilitan dan luas bulatan']]),
    ch(6, 'mg', '3D Geometrical Shapes', 'Bentuk Geometri Tiga Dimensi', [['6.1', 'Geometric properties of 3D shapes', 'Sifat geometri bentuk tiga dimensi'], ['6.2', 'Nets', 'Bentangan bentuk tiga dimensi'], ['6.3', 'Surface area', 'Luas permukaan'], ['6.4', 'Volume', 'Isi padu']]),
    ch(7, 'ra', 'Coordinates', 'Koordinat', [['7.1', 'Distance', 'Jarak dalam sistem koordinat Cartes'], ['7.2', 'Midpoint', 'Titik tengah dalam sistem koordinat Cartes'], ['7.3', 'The Cartesian coordinate system', 'Sistem koordinat Cartes']]),
    ch(8, 'ra', 'Graphs of Functions', 'Graf Fungsi', [['8.1', 'Functions', 'Fungsi'], ['8.2', 'Graphs of functions', 'Graf fungsi']]),
    ch(9, 'ra', 'Speed and Acceleration', 'Laju dan Pecutan', [['9.1', 'Speed', 'Laju'], ['9.2', 'Acceleration', 'Pecutan']]),
    ch(10, 'ra', 'Gradient of a Straight Line', 'Kecerunan Garis Lurus', [['10.1', 'Gradient', 'Kecerunan']]),
    ch(11, 'mg', 'Isometric Transformations', 'Transformasi Isometri', [['11.1', 'Transformations', 'Transformasi'], ['11.2', 'Translation', 'Translasi'], ['11.3', 'Reflection', 'Pantulan'], ['11.4', 'Rotation', 'Putaran'], ['11.5', 'Isometry and congruence', 'Isometri dan kekongruenan'], ['11.6', 'Rotational symmetry', 'Simetri putaran']]),
    ch(12, 'sp', 'Measures of Central Tendency', 'Sukatan Kecenderungan Memusat', [['12.1', 'Mean, median and mode', 'Sukatan kecenderungan memusat']]),
    ch(13, 'sp', 'Simple Probability', 'Kebarangkalian Mudah', [['13.1', 'Experimental probability', 'Kebarangkalian eksperimen'], ['13.2', 'Theoretical probability', 'Kebarangkalian teori'], ['13.3', 'Complementary events', 'Kebarangkalian peristiwa pelengkap'], ['13.4', 'Problem solving', 'Kebarangkalian mudah']]),
  ],
  F3: [
    ch(1, 'ra', 'Indices', 'Indeks', [['1.1', 'Index notation', 'Tatatanda indeks'], ['1.2', 'Laws of indices', 'Hukum indeks']]),
    ch(2, 'no', 'Standard Form', 'Bentuk Piawai', [['2.1', 'Significant figures', 'Angka bererti'], ['2.2', 'Standard form', 'Bentuk piawai']]),
    ch(3, 'no', 'Consumer Mathematics: Savings and Investments, Credit and Debt', 'Matematik Pengguna: Simpanan dan Pelaburan, Kredit dan Hutang', [['3.1', 'Savings and investments', 'Simpanan dan pelaburan'], ['3.2', 'Credit and debt management', 'Pengurusan kredit dan hutang']]),
    ch(4, 'mg', 'Scale Drawings', 'Lukisan Berskala', [['4.1', 'Scale drawings', 'Lukisan berskala']]),
    ch(5, 'mg', 'Trigonometric Ratios', 'Nisbah Trigonometri', [['5.1', 'Sine, cosine and tangent of acute angles', 'Sinus, kosinus dan tangen bagi sudut tirus dalam segi tiga bersudut tegak']]),
    ch(6, 'mg', 'Angles and Tangents of Circles', 'Sudut dan Tangen bagi Bulatan', [['6.1', 'Angles at the circumference and centre', 'Sudut pada lilitan dan sudut pusat yang dicangkum oleh suatu lengkok'], ['6.2', 'Cyclic quadrilaterals', 'Sisi empat kitaran'], ['6.3', 'Tangents to circles', 'Tangen kepada bulatan'], ['6.4', 'Angles and tangents', 'Sudut dan tangen bagi bulatan']]),
    ch(7, 'mg', 'Plans and Elevations', 'Pelan dan Dongakan', [['7.1', 'Orthogonal projections', 'Unjuran ortogon'], ['7.2', 'Plans and elevations', 'Pelan dan dongakan']]),
    ch(8, 'mg', 'Loci in Two Dimensions', 'Lokus dalam Dua Dimensi', [['8.1', 'Loci', 'Lokus'], ['8.2', 'Loci in two dimensions', 'Lokus dalam dua dimensi']]),
    ch(9, 'ra', 'Straight Lines', 'Garis Lurus', [['9.1', 'Straight lines: y = mx + c, intercepts, intersections', 'Garis lurus']]),
  ],
  F4: [
    ch(1, 'ra', 'Quadratic Functions and Equations in One Variable', 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', [['1.1', 'Quadratic functions and equations', 'Fungsi dan persamaan kuadratik']]),
    ch(2, 'no', 'Number Bases', 'Asas Nombor', [['2.1', 'Number bases', 'Asas nombor']]),
    ch(3, 'dm', 'Logical Reasoning', 'Penaakulan Logik', [['3.1', 'Statements', 'Pernyataan'], ['3.2', 'Arguments', 'Hujah']]),
    ch(4, 'dm', 'Operations on Sets', 'Operasi Set', [['4.1', 'Intersection of sets', 'Persilangan set'], ['4.2', 'Union of sets', 'Kesatuan set'], ['4.3', 'Combined operations on sets', 'Gabungan operasi set']]),
    ch(5, 'dm', 'Network in Graph Theory', 'Rangkaian dalam Teori Graf', [['5.1', 'Networks', 'Rangkaian']]),
    ch(6, 'ra', 'Linear Inequalities in Two Variables', 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', [['6.1', 'Linear inequalities in two variables', 'Ketaksamaan linear dalam dua pemboleh ubah'], ['6.2', 'Systems of linear inequalities', 'Sistem ketaksamaan linear dalam dua pemboleh ubah']]),
    ch(7, 'ra', 'Graphs of Motion', 'Graf Gerakan', [['7.1', 'Distance-time graphs', 'Graf jarak-masa'], ['7.2', 'Speed-time graphs', 'Graf laju-masa']]),
    ch(8, 'sp', 'Measures of Dispersion for Ungrouped Data', 'Sukatan Serakan Data Tak Terkumpul', [['8.1', 'Dispersion', 'Serakan'], ['8.2', 'Measures of dispersion', 'Sukatan serakan']]),
    ch(9, 'sp', 'Probability of Combined Events', 'Kebarangkalian Peristiwa Bergabung', [['9.1', 'Combined events', 'Peristiwa bergabung'], ['9.2', 'Dependent and independent events', 'Peristiwa bersandar dan peristiwa tak bersandar'], ['9.3', 'Mutually exclusive events', 'Peristiwa saling eksklusif dan peristiwa tidak saling eksklusif'], ['9.4', 'Application', 'Aplikasi kebarangkalian peristiwa bergabung']]),
    ch(10, 'no', 'Consumer Mathematics: Financial Management', 'Matematik Pengguna: Pengurusan Kewangan', [['10.1', 'Financial planning and management', 'Perancangan dan pengurusan kewangan']]),
  ],
  F5: [
    ch(1, 'ra', 'Variation', 'Ubahan', [['1.1', 'Direct variation', 'Ubahan langsung'], ['1.2', 'Inverse variation', 'Ubahan songsang'], ['1.3', 'Combined variation', 'Ubahan bergabung']]),
    ch(2, 'ra', 'Matrices', 'Matriks', [['2.1', 'Matrices', 'Matriks'], ['2.2', 'Basic operations on matrices', 'Operasi asas matriks']]),
    ch(3, 'no', 'Consumer Mathematics: Insurance', 'Matematik Pengguna: Insurans', [['3.1', 'Risk and insurance protection', 'Risiko dan perlindungan insurans']]),
    ch(4, 'no', 'Consumer Mathematics: Taxation', 'Matematik Pengguna: Percukaian', [['4.1', 'Taxation', 'Percukaian']]),
    ch(5, 'mg', 'Congruency, Enlargement and Combined Transformations', 'Kekongruenan, Pembesaran dan Gabungan Transformasi', [['5.1', 'Congruency', 'Kekongruenan'], ['5.2', 'Enlargement', 'Pembesaran'], ['5.3', 'Combined transformations', 'Gabungan transformasi'], ['5.4', 'Tessellation', 'Teselasi']]),
    ch(6, 'ra', 'Ratios and Graphs of Trigonometric Functions', 'Nisbah dan Graf Fungsi Trigonometri', [['6.1', 'Sine, cosine and tangent of angles 0° to 360°', 'Nilai sinus, kosinus dan tangen bagi sudut θ, 0° ≤ θ ≤ 360°'], ['6.2', 'Graphs of sine, cosine and tangent', 'Graf fungsi sinus, kosinus dan tangen']]),
    ch(7, 'sp', 'Measures of Dispersion for Grouped Data', 'Sukatan Serakan Data Terkumpul', [['7.1', 'Dispersion: histograms, frequency polygons, ogives', 'Serakan'], ['7.2', 'Measures of dispersion', 'Sukatan serakan']]),
    ch(8, 'ra', 'Mathematical Modeling', 'Pemodelan Matematik', [['8.1', 'Mathematical modeling', 'Pemodelan matematik']]),
  ],
}

/** Years in order. id: T1…T6 (Tahun), F1…F5 (Tingkatan). */
export const YEARS = [
  ...Object.entries(PRIMARY).map(([id, chapters], i) => ({ id, level: 'primary', year: i + 1, curriculum: 'KSSR', chapters })),
  ...Object.entries(SECONDARY).map(([id, chapters], i) => ({ id, level: 'secondary', year: i + 1, curriculum: 'KSSM', chapters })),
]
YEARS.forEach((y) => y.chapters.forEach((c) => { c.id = `${y.id}-${c.n}`; c.yearId = y.id }))

export const yearOf = (level, year) => YEARS.find((y) => y.level === level && y.year === year)
export const chapterById = (id) => { const [y] = id.split('-'); return YEARS.find((x) => x.id === y)?.chapters.find((c) => c.id === id) }
export const yearName = (y, lang) => (y.level === 'primary' ? (lang === 'ms' ? `Tahun ${y.year}` : `Year ${y.year}`) : lang === 'ms' ? `Tingkatan ${y.year}` : `Form ${y.year}`)

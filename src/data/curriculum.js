/* Subject catalogue — names, identity colours and teaching medium.
   medium: 'ms' = always taught in BM, 'en' = always English,
           'dlp' = Maths/Science: follows the class's DLP setting (English or BM). */
export const SUBJECTS = {
  bm: { name: { en: 'Bahasa Melayu', ms: 'Bahasa Melayu' }, short: 'BM', color: '#E8613C', soft: '#FFE7DE', icon: 'Translate', medium: 'ms' },
  bi: { name: { en: 'English', ms: 'Bahasa Inggeris' }, short: 'BI', color: '#2F86E0', soft: '#E1EFFD', icon: 'ChatTeardropText', medium: 'en' },
  mt: { name: { en: 'Mathematics', ms: 'Matematik' }, short: 'MT', color: '#6D5CE8', soft: '#ECE9FF', icon: 'Function', medium: 'dlp' },
  sn: { name: { en: 'Science', ms: 'Sains' }, short: 'SN', color: '#14966A', soft: '#DBF3E8', icon: 'Flask', medium: 'dlp' },
  sj: { name: { en: 'History', ms: 'Sejarah' }, short: 'SJ', color: '#B7791F', soft: '#F8EBD6', icon: 'Scroll', medium: 'ms' },
  gg: { name: { en: 'Geography', ms: 'Geografi' }, short: 'GG', color: '#0F9AA0', soft: '#D7F2F1', icon: 'Compass', medium: 'ms' },
  pi: { name: { en: 'Islamic Education', ms: 'Pendidikan Islam' }, short: 'PI', color: '#2E7D4F', soft: '#DCEFE3', icon: 'BookOpenText', medium: 'ms' },
  pm: { name: { en: 'Moral Education', ms: 'Pendidikan Moral' }, short: 'PM', color: '#D2508F', soft: '#FBE3EF', icon: 'HandHeart', medium: 'ms' },
  rbt: { name: { en: 'Design & Technology', ms: 'Reka Bentuk & Teknologi' }, short: 'RBT', color: '#E8851A', soft: '#FFEBD2', icon: 'Wrench', medium: 'ms' },
  ask: { name: { en: 'Computer Science', ms: 'Asas Sains Komputer' }, short: 'ASK', color: '#3C4B5C', soft: '#E3E8EE', icon: 'Code', medium: 'ms' },
  fz: { name: { en: 'Physics', ms: 'Fizik' }, short: 'FZ', color: '#3D63DD', soft: '#E3E9FD', icon: 'Atom', medium: 'dlp' },
  km: { name: { en: 'Kimia · Chemistry', ms: 'Kimia' }, short: 'KIMIA', color: '#D9480F', soft: '#FDE4D8', icon: 'Flask', medium: 'dlp' },
  bio: { name: { en: 'Biology', ms: 'Biologi' }, short: 'BIO', color: '#2B9348', soft: '#DDF2E2', icon: 'Leaf', medium: 'dlp' },
  amt: { name: { en: 'Additional Maths', ms: 'Matematik Tambahan' }, short: 'AMT', color: '#7048E8', soft: '#EAE3FF', icon: 'Sigma', medium: 'dlp' },
}

export const LEVELS = {
  primary: {
    name: { en: 'Primary school', ms: 'Sekolah Rendah' },
    curriculum: 'KSSR',
    years: [1, 2, 3, 4, 5, 6],
    yearLabel: { en: 'Year', ms: 'Tahun' },
  },
  secondary: {
    name: { en: 'Secondary school', ms: 'Sekolah Menengah' },
    curriculum: 'KSSM',
    years: [1, 2, 3, 4, 5],
    yearLabel: { en: 'Form', ms: 'Tingkatan' },
  },
}

export const yearLabel = (level, year, lang) =>
  level === 'primary' ? (lang === 'ms' ? `Tahun ${year}` : `Year ${year}`) : lang === 'ms' ? `Tingkatan ${year}` : `Form ${year}`

/* TP — Tahap Penguasaan (PBD mastery levels) */
export const TP = {
  1: { en: 'Knows basic facts', ms: 'Tahu perkara asas' },
  2: { en: 'Shows understanding', ms: 'Menunjukkan kefahaman' },
  3: { en: 'Applies understanding', ms: 'Mengaplikasi kefahaman' },
  4: { en: 'Applies in routine problems', ms: 'Mengaplikasi dalam situasi rutin' },
  5: { en: 'Solves complex routine problems', ms: 'Menyelesaikan situasi rutin kompleks' },
  6: { en: 'Solves non-routine problems creatively', ms: 'Menyelesaikan situasi bukan rutin secara kreatif' },
}
export const tpFromMastery = (m) => (m >= 92 ? 6 : m >= 80 ? 5 : m >= 64 ? 4 : m >= 46 ? 3 : m >= 28 ? 2 : 1)

export const masteryLabel = (m) =>
  m >= 85 ? { en: 'Mastered', ms: 'Mahir', tone: 'good' }
    : m >= 65 ? { en: 'Secure', ms: 'Faham', tone: 'good' }
      : m >= 45 ? { en: 'Developing', ms: 'Sedang membina', tone: 'kunyit' }
        : m > 0 ? { en: 'Shaky', ms: 'Belum kukuh', tone: 'coral' }
          : { en: 'Not started', ms: 'Belum mula', tone: '' }

import lower from './packs/lower.js'
import primary from './packs/primary.js'
import tunas from './packs/tunas.js'
import spm from './packs/spm.js'

export const PACKS = { tunas, primary, lower, spm }

/* Demo personas — one per age experience */
export const PERSONAS = {
  tunas: {
    pack: 'tunas', name: 'Aisyah', level: 'primary', year: 2, className: '2 Melur', school: 'SK Taman Seri Murni',
    teacher: 'Cikgu Lina', avatar: '✦', avatarBg: '#BFEBD6', prefs: ['picture', 'audio'], dlp: false, religion: 'pi',
  },
  primary: {
    pack: 'primary', name: 'Hana', level: 'primary', year: 4, className: '4 Cempaka', school: 'SK Taman Seri Murni',
    teacher: 'Cikgu Ravi', avatar: '◒', avatarBg: '#D9CCFF', prefs: ['picture', 'hint'], dlp: false, religion: 'pi',
  },
  lower: {
    pack: 'lower', name: 'Aiman', level: 'secondary', year: 2, className: '2 Amanah', school: 'SMK Taman Seri Murni',
    teacher: 'Cikgu Farah', avatar: null, avatarBg: '#e4ddcd', prefs: ['hint', 'steps'], dlp: true, religion: 'pi',
  },
  spm: {
    pack: 'spm', name: 'Aiman', level: 'secondary', year: 5, className: '5 Sains 1', school: 'SMK Taman Seri Murni',
    teacher: 'Cikgu Farah', avatar: null, avatarBg: '#D2F46C', prefs: ['steps', 'examples'], dlp: true, religion: 'pi', stream: 'stem',
  },
}

export function packFor(level, year) {
  if (level === 'primary') return year <= 3 ? 'tunas' : 'primary'
  return year <= 3 ? 'spm' : 'spm'
}

/** Which language should a question be shown in? */
export function contentLang(subjectMedium, profile, uiLang) {
  if (subjectMedium === 'ms') return 'ms'
  if (subjectMedium === 'en') return 'en'
  if (!profile) return uiLang
  if (profile.dlp === true) return 'en'
  if (profile.dlp === false) return 'ms'
  return uiLang
}

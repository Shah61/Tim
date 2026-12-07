export const cx = (...a) => a.filter(Boolean).join(' ')
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function greetingKey(d = new Date()) {
  const h = d.getHours()
  if (h < 12) return ['Good morning', 'Selamat pagi']
  if (h < 15) return ['Good afternoon', 'Selamat tengah hari']
  if (h < 19) return ['Good afternoon', 'Selamat petang']
  return ['Good evening', 'Selamat malam']
}

export const DAYS = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ms: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'],
}
export const DAYS_LONG = {
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ms: ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'],
}
export const todayIdx = () => (new Date().getDay() + 6) % 7

export function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
}

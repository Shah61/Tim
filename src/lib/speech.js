let voices = []
function loadVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  voices = window.speechSynthesis.getVoices()
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
}

function pickVoice(lang) {
  if (!voices.length) loadVoices()
  if (lang === 'ms') {
    return voices.find((v) => /ms[-_]MY/i.test(v.lang)) || voices.find((v) => /^ms/i.test(v.lang)) || voices.find((v) => /id[-_]ID/i.test(v.lang))
  }
  return voices.find((v) => /en[-_](GB|AU|SG)/i.test(v.lang) && /female|samantha|karen|kate|serena|moira/i.test(v.name)) ||
    voices.find((v) => /en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang))
}

export function canSpeak() {
  return typeof window !== 'undefined' && !!window.speechSynthesis
}

export function speak(text, lang = 'en', { rate = 0.95, pitch = 1.08 } = {}) {
  if (!canSpeak() || !text) return
  const clean = String(text).replace(/\*\*/g, '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(clean)
    const v = pickVoice(lang)
    if (v) u.voice = v
    u.lang = v?.lang || (lang === 'ms' ? 'ms-MY' : 'en-GB')
    u.rate = rate
    u.pitch = pitch
    window.speechSynthesis.speak(u)
  } catch (e) { /* ignore */ }
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel()
}

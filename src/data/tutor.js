import { L, ai, diag, steps, twin, resolve, choices } from './dsl.js'

/**
 * Simulated "AI tutor" planner. Given a question, the student's chosen option
 * and their profile, it returns a branching conversation graph.
 * Questions with a bespoke flow get a deep diagnostic path; everything else
 * gets a solid generic Socratic walk-through built from the question data.
 */
export function buildFlow(pack, q, optId) {
  const o = q.options.find((x) => x.id === optId) || q.options[0]
  if (q.flow && pack.flows[q.flow]) return pack.flows[q.flow](q, o)
  return genericFlow(pack, q, o)
}

const MATHY = /\{[^{}]*\}\/\{|√\(|\[[^\]]*[,;][^\]]*\]/

function genericFlow(pack, q, o) {
  const m = o.mis ? pack.mis[o.mis] : null
  const optText = typeof o.text === 'object' ? o.text : { en: o.text, ms: o.text }
  // a matrix or stacked fraction can't sit inside a chat sentence: the recap card above shows it
  const said = !MATHY.test(optText.en)
  const intro = m
    ? ai(
      `${said ? `You chose **${optText.en}**. ` : ''}That answer usually means one specific thing — let me check if that’s what happened.`,
      `${said ? `Kamu pilih **${optText.ms}**. ` : ''}Jawapan itu biasanya bermaksud satu perkara khusus — biar saya semak sama ada itu yang berlaku.`,
    )
    : ai(`${said ? `You chose **${optText.en}**. ` : ''}Let’s slow down and walk it through together.`, `${said ? `Kamu pilih **${optText.ms}**. ` : ''}Jom perlahan-lahan dan lalui bersama.`)

  const nodes = {
    start: [
      intro,
      ...lookAgain(q, o),
      ...(m ? [diag('slip', L(`Likely cause: ${m.name.en.toLowerCase()}`, `Kemungkinan punca: ${m.name.ms.toLowerCase()}`), L('Spotted from your answer pattern. Here’s the clean way through:', 'Dikesan daripada corak jawapan kamu. Ini cara yang betul:'))] : []),
      ...(q.steps ? [steps(L('Step by step', 'Langkah demi langkah'), q.steps, q.pick)] : []),
      ai('Makes sense? Try a fresh one on your own:', 'Faham? Cuba soalan baharu sendiri:'),
      ...(q.twin ? [twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })] : [choices([L('Got it', 'Faham'), 'resolve'])]),
    ],
    twinHelp: [
      ai('Nearly! Look at the steps above once more — same moves, new numbers.', 'Hampir! Lihat langkah di atas sekali lagi — langkah sama, nombor baharu.'),
      { type: 'twinRetry' },
    ],
    resolve: [resolve({ mis: o.mis, path: q.id + '-' + o.id, skills: [{ id: q.skill, delta: 12 }], recheck: L('in 3 days', 'dalam 3 hari') })],
  }
  return nodes
}

/** KBAT: point the student back to the sentence (or the question, or the picture)
    a careless reader skips past to land on this answer. */
function lookAgain(q, o) {
  if (!q.story || o.look === undefined) return []
  const pair = (v) => (typeof v === 'object' ? v : { en: v, ms: v })
  if (o.look === 'fig') return [ai('Look at the picture again, carefully. One detail there changes the answer.', 'Lihat rajah sekali lagi dengan teliti. Satu butiran di situ mengubah jawapan.')]
  if (o.look === 'q') {
    const p = pair(q.prompt)
    return MATHY.test(p.en)
      ? [ai('Read the question line again, word by word. What exactly does it ask for?', 'Baca baris soalan sekali lagi, perkataan demi perkataan. Apakah sebenarnya yang ditanya?')]
      : [ai(`Read the question again, word by word: **“${p.en}”** What exactly does it ask for?`, `Baca soalan sekali lagi, perkataan demi perkataan: **“${p.ms}”** Apakah sebenarnya yang ditanya?`)]
  }
  const s = q.story[o.look]
  if (!s) return []
  const t = pair(s)
  const n = o.look + 1
  return MATHY.test(t.en)
    ? [ai(`Read line ${n} of the story again, slowly. It changes the answer.`, `Baca baris ${n} cerita itu sekali lagi, perlahan-lahan. Ia mengubah jawapan.`)]
    : [ai(`Read line ${n} again, slowly: **“${t.en}”** Did your working use it?`, `Baca baris ${n} sekali lagi, perlahan-lahan: **“${t.ms}”** Adakah jalan kira kamu menggunakannya?`)]
}

/** Worked solution shown when the student taps "Just show me" */
export function solutionFlow(pack, q) {
  return {
    start: [
      q.twin
        ? ai('Here’s the full solution. I’ll still ask you one similar question after — that’s how we know it stuck. 🙂', 'Ini penyelesaian penuh. Saya tetap akan tanya satu soalan serupa selepas ini — itu cara kita tahu ia melekat. 🙂')
        : ai('Here’s the full solution. I’ve saved this one to your mistake book so we can try it again later. 🙂', 'Ini penyelesaian penuh. Saya simpan soalan ini dalam buku kesilapan supaya kita boleh cuba lagi nanti. 🙂'),
      ...(q.steps ? [steps(L('Full solution', 'Penyelesaian penuh'), q.steps)] : []),
      ...(!q.steps && q.why ? [steps(L('Full solution', 'Penyelesaian penuh'), [{ m: q.why, prose: true }])] : []),
      // with no twin to try, the student still needs a way back to their practice
      ...(q.twin ? [twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })] : [choices([L('Got it', 'Faham'), 'resolve'])]),
    ],
    twinHelp: [ai('Have another look at the solution above, then try again.', 'Lihat semula penyelesaian di atas, kemudian cuba lagi.'), { type: 'twinRetry' }],
    resolve: [resolve({ path: q.id + '-shown', shown: true, skills: [{ id: q.skill, delta: 6 }], recheck: L('tomorrow', 'esok') })],
  }
}

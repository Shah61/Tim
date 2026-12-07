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

function genericFlow(pack, q, o) {
  const m = o.mis ? pack.mis[o.mis] : null
  const optText = typeof o.text === 'object' ? o.text : { en: o.text, ms: o.text }
  const intro = m
    ? ai(
      `You chose **${optText.en}**. That answer usually means one specific thing — let me check if that’s what happened.`,
      `Kamu pilih **${optText.ms}**. Jawapan itu biasanya bermaksud satu perkara khusus — biar saya semak sama ada itu yang berlaku.`,
    )
    : ai(`You chose **${optText.en}**. Let’s slow down and walk it through together.`, `Kamu pilih **${optText.ms}**. Jom perlahan-lahan dan lalui bersama.`)

  const nodes = {
    start: [
      intro,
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

/** Worked solution shown when the student taps "Just show me" */
export function solutionFlow(pack, q) {
  return {
    start: [
      ai('Here’s the full solution. I’ll still ask you one similar question after — that’s how we know it stuck. 🙂', 'Ini penyelesaian penuh. Saya tetap akan tanya satu soalan serupa selepas ini — itu cara kita tahu ia melekat. 🙂'),
      ...(q.steps ? [steps(L('Full solution', 'Penyelesaian penuh'), q.steps)] : []),
      ...(q.twin ? [twin({ ...q.twin, twinOf: q.id }, { correct: 'resolve', wrong: 'twinHelp' })] : []),
    ],
    twinHelp: [ai('Have another look at the solution above, then try again.', 'Lihat semula penyelesaian di atas, kemudian cuba lagi.'), { type: 'twinRetry' }],
    resolve: [resolve({ path: q.id + '-shown', shown: true, skills: [{ id: q.skill, delta: 6 }], recheck: L('tomorrow', 'esok') })],
  }
}

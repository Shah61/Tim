/* Tiny authoring DSL for tutor flows.
   A flow is a map of nodes → arrays of "beats". Beats are rendered in order;
   interactive beats pause the conversation and branch to another node. */

export const L = (en, ms) => (typeof en === 'object' && en !== null ? en : { en, ms: ms ?? en })

export const ai = (en, ms, extra) => ({ type: 'ai', text: L(en, ms), ...extra })
export const speakAi = (en, ms) => ({ type: 'ai', text: L(en, ms), speak: true })

/** MCQ probe inside the conversation */
export const probe = (prompt, options, next, extra = {}) => ({
  type: 'probe',
  prompt: L(prompt),
  options: options.map((o) => (typeof o === 'string' ? { text: o } : o)),
  next, // { correct: nodeId, wrong: nodeId }
  ...extra,
})
export const opt = (text, correct, fb) => ({ text, correct: !!correct, fb: fb ? L(fb) : undefined })

export const choices = (...items) => ({ type: 'choices', items: items.map(([label, next, extra]) => ({ label: L(label), next, ...extra })) })

export const diag = (kind, title, body) => ({ type: 'diag', kind, title: L(title), body: L(body) })
export const insight = (good, slip) => ({ type: 'insight', good: L(good), slip: L(slip) })

export const rootmap = (chain, caption) => ({ type: 'rootmap', chain, caption: L(caption) })
export const node = (label, sub, state) => ({ label: L(label), sub: L(sub), state })

/** Worked steps. pick = { at: index, options: [...], correct: idx } turns one step into a choice */
export const steps = (title, list, pick) => ({ type: 'steps', title: L(title), steps: list.map((s) => (Array.isArray(s) ? { m: s[0], n: s[1] ? L(s[1]) : null } : s && typeof s === 'object' && 'm' in s ? s : { m: s })), pick })

export const visual = (kind, props = {}) => ({ type: 'visual', kind, ...props })
export const compare = (left, right, verdict) => ({ type: 'compare', left, right, verdict: L(verdict) })

export const twin = (q, next) => ({ type: 'twin', q, next })
export const resolve = (props) => ({ type: 'resolve', ...props })
export const goto = (nodeId) => ({ type: 'goto', node: nodeId })

import { Fragment } from 'react'

/**
 * Lightweight math renderer.
 *  {a}/{b}  → stacked fraction
 *  single latin letters → italic variables
 *  √(…)     → radical with overline
 *  a^{…}    → raised index (may hold {1}/{n}, letters, signs)
 *  [a, b; c, d] → matrix (rows split by “;”)
 *  prose    → flows inline inside a sentence instead of a flex row
 */
export function MathText({ children, className = '', size, upright, prose }) {
  const s = typeof children === 'string' ? children : String(children ?? '')
  return (
    <span className={(prose ? 'mt-prose ' : 'mt ') + className} style={size ? { fontSize: size } : undefined}>
      {parse(s, upright, prose)}
    </span>
  )
}

function parse(s, up = false, prose = false) {
  const out = []
  let i = 0
  let buf = ''
  const flush = () => {
    if (buf) out.push(...vars(buf, out.length, up, prose))
    buf = ''
  }
  while (i < s.length) {
    const ch = s[i]
    if (ch === '{') {
      const a = readGroup(s, i)
      if (a && s[a.end] === '/' && s[a.end + 1] === '{') {
        const b = readGroup(s, a.end + 1)
        if (b) {
          flush()
          out.push(
            <span className="mt-frac" key={'f' + i}>
              <span className="mt-num">{parse(a.body, up)}</span>
              <span className="mt-den">{parse(b.body, up)}</span>
            </span>,
          )
          i = b.end
          continue
        }
      }
    }
    if (ch === '[') {
      const close = s.indexOf(']', i)
      const body = close > 0 ? s.slice(i + 1, close) : ''
      if (close > 0 && !body.includes('[') && /[,;]/.test(body)) {
        flush()
        const rows = body.split(';').map((r) => r.split(',').map((c) => c.trim()))
        const cols = Math.max(...rows.map((r) => r.length))
        out.push(
          <span className="mt-mat" key={'m' + i} role="math" aria-label={'matrix ' + rows.map((r) => r.join(' ')).join(', ')}>
            <span className="mt-mat-grid" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
              {rows.flatMap((r, ri) => Array.from({ length: cols }, (_, ci) => (
                <span className="mt-cell" key={ri + '-' + ci}>{parse(r[ci] ?? '')}</span>
              )))}
            </span>
          </span>,
        )
        i = close + 1
        continue
      }
    }
    const rootDegrees = '⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ'
    const index = rootDegrees.indexOf(ch)
    const indexed = index >= 0 && s[i + 1] === '√'
    const degree = ch === '∛' ? '3' : ch === '∜' ? '4' : indexed ? (index === 10 ? 'n' : String(index)) : null
    const opening = i + (indexed ? 2 : 1)
    if ((ch === '√' || degree) && s[opening] === '(') {
      const close = matchParen(s, opening)
      if (close > 0) {
        flush()
        out.push(
          <span className={'mt-root'+(degree ? ' mt-root-indexed' : '')} key={'r' + i}>
            {degree && <span className="mt-root-degree" aria-hidden="true">{degree}</span>}
            <svg className="mt-radic" viewBox="0 0 10 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0.6 14.5 L2.8 13 L5.6 23.2 L9.6 0.9 L10 0.9" />
            </svg>
            <span className="mt-sr">{degree ? degree+'√' : '√'}</span>
            <span className="mt-rad">{parse(s.slice(opening + 1, close), up)}</span>
          </span>,
        )
        i = close + 1
        continue
      }
    }
    if (ch === '×') {
      flush()
      out.push(<span className="mt-times" key={'times'+i}>×</span>)
      i++
      continue
    }
    // a^{m + n}, 8^{{2}/{3}}: a raised index (may hold a fraction or letters)
    if (ch === '^' && s[i + 1] === '{') {
      const g = readGroup(s, i + 1)
      if (g) {
        flush()
        out.push(<sup className="mt-sup" key={'p' + i}>{parse(g.body, up, prose)}</sup>)
        i = g.end
        continue
      }
    }
    if (ch === '_' && /[A-Za-z0-9]/.test(s[i + 1] || '')) {
      flush()
      out.push(<sub className="mt-sub" key={'s' + i}>{s[i + 1]}</sub>)
      i += 2
      continue
    }
    buf += ch
    i++
  }
  flush()
  return out
}

function readGroup(s, start) {
  if (s[start] !== '{') return null
  let depth = 0
  for (let j = start; j < s.length; j++) {
    if (s[j] === '{') depth++
    else if (s[j] === '}') {
      depth--
      if (depth === 0) return { body: s.slice(start + 1, j), end: j + 1 }
    }
  }
  return null
}

function matchParen(s, start) {
  let depth = 0
  for (let j = start; j < s.length; j++) {
    if (s[j] === '(') depth++
    else if (s[j] === ')') {
      depth--
      if (depth === 0) return j
    }
  }
  return -1
}

const WORDS = /^(or|atau|and|dan|vs|of|RM|kg|cm|g|s|J|V|M|L|H|C|N|O|F|P|S|K|I|B|U|W|Y)$/
/** `up` (upright) skips the italic variables — chemistry formulas are words and symbols, not algebra.
 *  `prose` leaves words, units and prose alone. */
function vars(text, keyBase, up, prose) {
  // italicise standalone single letters (variables like x, y, n, m) — keep chemical elements, units and answer labels upright
  if (/^\s*[A-E]\s*$/.test(text)) return [<Fragment key={keyBase}>{text}</Fragment>] // an answer label
  // labels from a table ("P", "P and R", "Q, R dan S sahaja") are names, not variables
  if (/^\s*[A-Z](\s*(,|&|and|dan|or|atau)\s*[A-Z])*(\s+(only|sahaja))?\s*$/.test(text)) return [<Fragment key={keyBase}>{text}</Fragment>]
  const parts = text.split(/([A-Za-z]+)/)
  return parts.map((p, k) => {
    const next = parts[k + 1] || ''
    const isChem = /^[A-Z]$/.test(p) && /^[₀-₉⁺⁻²³°]/.test(next)
    if (!up && /^[A-Za-z]$/.test(p) && !WORDS.test(p) && !isChem && !upright(parts, k)) return <i key={keyBase + '-' + k}>{p}</i>
    // flex containers drop whitespace at the edges of text runs — keep it visible
    // (prose flows inline, where ordinary spaces must stay so lines can wrap)
    const kept = prose ? p : p.replace(/^\s+/, '\u00A0').replace(/\s+$/, '\u00A0')
    return <Fragment key={keyBase + '-' + k}>{kept}</Fragment>
  })
}

/* parts alternates [between, letters, between, letters, …]: is the single
   letter at k a unit (5 m, 20 m/s) or an English article (a box, A shop, I)? */
function upright(parts, k) {
  const p = parts[k]
  const before = parts[k - 1] ?? ''
  const after = parts[k + 1] ?? ''
  const next = parts[k + 2] ?? ''
  if (/[mgshl]/.test(p) && (/\d\s$/.test(before) || (/^\/$/.test(before) && /^[mk]?m$/.test(parts[k - 2] ?? ''))) && !/^[²³]?[A-Za-z]/.test(after)) return true
  if (/^[ap]$/.test(p) && after === '.' && next === 'm') return true // 7:00 a.m.
  if (p === 'm' && before === '.' && /^[ap]$/.test(parts[k - 2] ?? '')) return true
  const word = after === ' ' && next.length > 1 && /^[a-z]/.test(next) && !WORDS.test(next)
  if (p === 'a' && word) return true
  // “A shop sells…” is prose; “A is a set”, “A ada 5 unsur” name a set or point
  const named = /^(is|has|ada|boleh|ialah|mempunyai|fills|memenuhi|sudut)$/.test(next)
  if ((p === 'A' || p === 'I') && word && !named && (k === 1 && before === '' || /[.?!:]\s*$/.test(before))) return true
  return false
}

/** Plain words for text-to-speech: {3}/{4} → 3/4, matrices lose their brackets. */
export function speakable(s) {
  return String(s ?? '')
    .replace(/\{([^{}]*)\}\/\{([^{}]*)\}/g, '$1/$2')
    .replace(/\^\{([^{}]*)\}/g, ' to the power $1 ')
    .replace(/[[\]]/g, ' ')
    .replace(/;/g, ',')
}

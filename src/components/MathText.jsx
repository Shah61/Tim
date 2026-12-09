import { Fragment } from 'react'

/**
 * Lightweight math renderer.
 *  {a}/{b}  → stacked fraction
 *  single latin letters → italic variables
 *  √(…)     → radical with overline
 */
export function MathText({ children, className = '', size, upright }) {
  const s = typeof children === 'string' ? children : String(children ?? '')
  return (
    <span className={'mt ' + className} style={size ? { fontSize: size } : undefined}>
      {parse(s, upright)}
    </span>
  )
}

function parse(s, up = false) {
  const out = []
  let i = 0
  let buf = ''
  const flush = () => {
    if (buf) out.push(...vars(buf, out.length, up))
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
    if (ch === '√' && s[i + 1] === '(') {
      const close = matchParen(s, i + 1)
      if (close > 0) {
        flush()
        out.push(
          <span className="mt-root" key={'r' + i}>
            <svg className="mt-radic" viewBox="0 0 10 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0.6 14.5 L2.8 13 L5.6 23.2 L9.6 0.9 L10 0.9" />
            </svg>
            <span className="mt-sr">√</span>
            <span className="mt-rad">{parse(s.slice(i + 2, close), up)}</span>
          </span>,
        )
        i = close + 1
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
/** `up` (upright) skips the italic variables — chemistry formulas are words and symbols, not algebra. */
function vars(text, keyBase, up) {
  // italicise standalone single letters (variables like x, y, n, m) — keep chemical elements & units upright
  const parts = text.split(/([A-Za-z]+)/)
  return parts.map((p, k) => {
    const next = parts[k + 1] || ''
    const isChem = /^[A-Z]$/.test(p) && /^[₀-₉⁺⁻²³°]/.test(next)
    if (!up && /^[A-Za-z]$/.test(p) && !WORDS.test(p) && !isChem) return <i key={keyBase + '-' + k}>{p}</i>
    // flex containers drop whitespace at the edges of text runs — keep it visible
    const kept = p.replace(/^\s+/, '\u00A0').replace(/\s+$/, '\u00A0')
    return <Fragment key={keyBase + '-' + k}>{kept}</Fragment>
  })
}

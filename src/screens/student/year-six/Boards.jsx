import { Check } from '@phosphor-icons/react'

function Geom6({ show }) {
  if (show === 'circle') {
    return (
      <svg className="y4-svg" viewBox="0 0 220 144" aria-hidden="true">
        <circle cx="110" cy="72" r="52" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" />
        <line x1="58" y1="72" x2="162" y2="72" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <line x1="110" y1="72" x2="162" y2="72" stroke="#047857" strokeWidth="3.2" />
        <circle cx="110" cy="72" r="4" fill="#111827" />
        <text x="104" y="64" textAnchor="end" fontSize="12" fontWeight="900" fill="#111827">O</text>
        <text x="136" y="65" textAnchor="middle" fontSize="12" fontWeight="850" fill="#047857">r = 7 cm</text>
        <text x="110" y="138" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#475569">Diameter = ?</text>
      </svg>
    )
  }
  // 90° / 180° / 90° Pie Chart
  return (
    <svg className="y4-svg" viewBox="0 0 220 144" aria-hidden="true">
      <circle cx="110" cy="72" r="54" fill="#e2e8f0" stroke="#111827" strokeWidth="2.2" />
      <path d="M110 72 L110 18 A54 54 0 0 1 164 72 Z" fill="#047857" stroke="#fff" strokeWidth="2.5" />
      <path d="M110 58 H124 V72" fill="none" stroke="#fff" strokeWidth="1.8" />
      <text x="136" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">90°</text>
      <text x="80" y="96" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">Total = 40</text>
    </svg>
  )
}

export function Board({ a, v, change, t, miss }) {
  const pick = (n, body, label) => (
    <button key={n} aria-label={label} aria-pressed={v === n} className="y4-opt" onClick={() => change(n)}>{body}</button>
  )
  const choices = (indexMode = false) => (
    <div className="y4-picks">
      {a.choices.map((c, i) => {
        const val = indexMode ? i : (typeof c === 'number' || typeof c === 'string' ? c : i)
        const text = Array.isArray(c) ? t(c) : c
        return pick(val, text, String(text))
      })}
    </div>
  )

  switch (a.kind) {
    case 'sort': {
      const doneSort = v === a.items.length
      const cur = a.items[v]
      return (
        <>
          <div className="y4-sort-card">{doneSort ? <Check size={34} weight="bold" color="#047857" /> : <b>{cur}</b>}</div>
          <div className="y4-picks">
            {a.labels.map((lbl, idx) => (
              <button key={idx} className="y4-opt" disabled={doneSort} onClick={() => (a.map[cur] === idx ? change(v + 1) : miss())}>
                {t(lbl)}
              </button>
            ))}
          </div>
          <output className="y4-out">{v} / {a.items.length}</output>
        </>
      )
    }

    case 'sequence':
      return (
        <>
          <div className="y4-seq">
            {a.values.map((n, i) => <span className={n === null ? 'gap' : ''} key={i}>{n ?? (typeof v === 'number' && Array.isArray(a.choices?.[v]) ? t(a.choices[v]) : v) ?? '?'}</span>)}
          </div>
          {choices()}
        </>
      )

    case 'tablepick':
      return (
        <>
          <table className="y4-table">
            <thead><tr>{a.head.map((h, i) => <th key={i}>{t(h)}</th>)}</tr></thead>
            <tbody>
              {a.rows.map((r, i) => <tr key={i}>{r.map((cell, j) => <td key={j}>{Array.isArray(cell) ? t(cell) : cell}</td>)}</tr>)}
            </tbody>
          </table>
          {choices(true)}
        </>
      )

    case 'geom6':
      return (
        <>
          <Geom6 show={a.show} />
          {choices(true)}
        </>
      )
  }
}

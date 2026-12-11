import { ArrowCounterClockwise, Check } from '@phosphor-icons/react'
import { range } from './model.js'

function Geom5({ show }) {
  if (show === 'hex') {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 6 - Math.PI / 2
      return `${(110 + 46 * Math.cos(a)).toFixed(1)},${(66 + 46 * Math.sin(a)).toFixed(1)}`
    }).join(' ')
    return (
      <svg className="y4-svg" viewBox="0 0 220 132" aria-hidden="true">
        <polygon points={pts} fill="#eef2ff" stroke="#4338ca" strokeWidth="2.8" />
        <text x="110" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e293b">6 sides · ?</text>
      </svg>
    )
  }
  if (show === 'lshape') {
    return (
      <svg className="y4-svg" viewBox="0 0 240 138" aria-hidden="true">
        <rect x="34" y="24" width="112" height="56" fill="#eef2ff" stroke="#4338ca" strokeWidth="2.4" />
        <rect x="146" y="38" width="56" height="42" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.4" />
        <text x="90" y="56" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">8 × 4</text>
        <text x="174" y="63" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">4 × 3</text>
        <text x="90" y="98" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="#475569">8 cm</text>
        <text x="174" y="98" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="#475569">4 cm</text>
      </svg>
    )
  }
  return (
    <svg className="y4-svg" viewBox="0 0 250 136" aria-hidden="true">
      <rect x="30" y="42" width="56" height="56" fill="#eef2ff" stroke="#4338ca" strokeWidth="2.4" />
      <rect x="86" y="42" width="108" height="56" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.4" />
      <text x="58" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">27 cm³</text>
      <text x="140" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">45 cm³</text>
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
  const maxLen = String(a.goal).length

  switch (a.kind) {
    case 'place6': {
      const ds = String(a.num).split('')
      const cols = [t('HTh', 'RRb'), t('TTh', 'PRb'), t('Th', 'Rb'), t('H', 'R'), t('T', 'P'), t('O', 'S')]
      return (
        <>
          <div className="y4-pv5" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
            {ds.map((d, i) => (
              <div key={i} className={i === a.hi ? 'hi' : ''}>
                <small>{cols[i]}</small>
                <b>{d}</b>
              </div>
            ))}
          </div>
          {choices()}
        </>
      )
    }

    case 'sort': {
      const doneSort = v === a.items.length
      const cur = a.items[v]
      return (
        <>
          <div className="y4-sort-card">{doneSort ? <Check size={34} weight="bold" color="#4338ca" /> : <b>{cur}</b>}</div>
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
            {a.values.map((n, i) => <span className={n === null ? 'gap' : ''} key={i}>{n ?? v ?? '?'}</span>)}
          </div>
          {choices()}
        </>
      )

    case 'round':
      return (
        <>
          <div className="y4-numline">
            {range(11).map((i) => {
              const val = a.start + i * a.step
              const show = i === 0 || i === 5 || i === 10 || val === a.at
              return (
                <span key={i} className={val === a.at ? 'mark' : i === 5 ? 'mid' : ''}>
                  {show ? <b>{val.toLocaleString()}</b> : null}
                </span>
              )
            })}
          </div>
          {choices()}
        </>
      )

    case 'lazim': {
      const press = (k) => change((v.length >= maxLen ? '' : v) + k)
      return (
        <>
          {a.op === '÷' ? (
            <div className="y4-div">
              <div className="y4-div-q">{a.prefix || ''}{v || '_'.repeat(maxLen)}</div>
              <div className="y4-div-row">
                <span className="y4-div-d">{a.b}</span>
                <span className="y4-div-br">{a.prefix || ''}{a.a}</span>
              </div>
            </div>
          ) : (
            <div className="y4-lazim">
              <div><span className="y4-pre">{a.prefix || ''}</span><b>{a.a}</b></div>
              <div className="line"><span className="y4-op">{a.op}</span><b>{a.b}</b></div>
              <div className="ans"><span className="y4-pre">{a.prefix || ''}</span><b>{v || '_'.repeat(maxLen)}</b></div>
            </div>
          )}
          <div className="y4-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}
            <button aria-label={t('Clear', 'Padam')} onClick={() => change('')}><ArrowCounterClockwise weight="bold" /></button>
          </div>
        </>
      )
    }

    case 'anu':
      return (
        <>
          <div className="y4-anu">
            <span>{a.left}</span>
            <b className="y4-box">{v || '?'}</b>
            <span>{a.right}</span>
          </div>
          <div className="y4-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= maxLen ? '' : v) + n)}>{n}</button>
            ))}
            <button aria-label={t('Clear', 'Padam')} onClick={() => change('')}><ArrowCounterClockwise weight="bold" /></button>
          </div>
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

    case 'geom5':
      return (
        <>
          <Geom5 show={a.show} />
          {choices(true)}
        </>
      )
  }
}

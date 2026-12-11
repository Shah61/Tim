import { ArrowCounterClockwise, Minus, Plus, Check } from '@phosphor-icons/react'
import { range } from './model.js'

function Protractor({ deg, t }) {
  const rad = ((180 - deg) * Math.PI) / 180
  const cx = 130, cy = 126, r = 92
  const rx = cx + r * Math.cos(rad)
  const ry = cy - r * Math.sin(rad)
  const ax = cx + 34 * Math.cos(rad)
  const ay = cy - 34 * Math.sin(rad)
  const kind = deg < 90 ? t('Acute', 'Tirus') : deg === 90 ? t('Right angle', 'Sudut tegak') : t('Obtuse', 'Cakah')
  return (
    <svg className="y4-svg" viewBox="0 0 260 154" aria-hidden="true">
      <path d="M32 126 A98 98 0 0 1 228 126 Z" fill="#f2f7f5" stroke="#9bb5ae" strokeWidth="2" />
      {[0, 30, 60, 90, 120, 150, 180].map((d) => {
        const a = ((180 - d) * Math.PI) / 180
        const x1 = cx + 86 * Math.cos(a), y1 = cy - 86 * Math.sin(a)
        const x2 = cx + 98 * Math.cos(a), y2 = cy - 98 * Math.sin(a)
        const tx = cx + 74 * Math.cos(a), ty = cy - 74 * Math.sin(a)
        return (
          <g key={d}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#476661" strokeWidth="1.6" />
            <text x={tx} y={ty + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#476661">{d}°</text>
          </g>
        )
      })}
      <path d={`M${cx + 34} ${cy} A34 34 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`} fill="none" stroke="#0f766e" strokeWidth="3" />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#102a2e" strokeWidth="3" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="5" fill="#102a2e" />
      <text x={cx} y="147" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">{deg}° · {kind}</text>
    </svg>
  )
}

function GeomArt({ a }) {
  if (a.show === 'perp') {
    return (
      <svg className="y4-svg" viewBox="0 0 220 140" aria-hidden="true">
        <line x1="30" y1="90" x2="190" y2="90" stroke="#102a2e" strokeWidth="3" strokeLinecap="round" />
        <line x1="110" y1="20" x2="110" y2="124" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
        <path d="M110 74 H126 V90" fill="none" stroke="#d94b38" strokeWidth="2.2" />
        <text x="133" y="82" fontSize="11.5" fontWeight="800" fill="#d94b38">90°</text>
      </svg>
    )
  }
  if (a.show === 'rect') {
    return (
      <svg className="y4-svg" viewBox="0 0 240 136" aria-hidden="true">
        <rect x="46" y="24" width="148" height="76" rx="2" fill="#e6f4f1" stroke="#0f766e" strokeWidth="2.6" />
        <text x="120" y="118" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102a2e">{a.w}</text>
        <text x="36" y="66" textAnchor="end" fontSize="13" fontWeight="800" fill="#102a2e">{a.h}</text>
      </svg>
    )
  }
  if (a.show === 'tri') {
    return (
      <svg className="y4-svg" viewBox="0 0 240 140" aria-hidden="true">
        <polygon points="56,110 192,110 56,26" fill="#e6f4f1" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M56 96 H70 V110" fill="none" stroke="#102a2e" strokeWidth="1.8" />
        <text x="124" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102a2e">{a.w}</text>
        <text x="48" y="72" textAnchor="end" fontSize="13" fontWeight="800" fill="#102a2e">{a.h}</text>
      </svg>
    )
  }
  // 3D Isometric Cuboid
  return (
    <svg className="y4-svg" viewBox="0 0 250 150" aria-hidden="true">
      <polygon points="48,54 156,54 156,118 48,118" fill="#e6f4f1" stroke="#0f766e" strokeWidth="2.4" />
      <polygon points="48,54 88,26 196,26 156,54" fill="#cde8e2" stroke="#0f766e" strokeWidth="2.4" />
      <polygon points="156,54 196,26 196,90 156,118" fill="#a8d5cb" stroke="#0f766e" strokeWidth="2.4" />
      <text x="102" y="136" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#102a2e">{a.l}</text>
      <text x="184" y="114" textAnchor="start" fontSize="12.5" fontWeight="800" fill="#102a2e">{a.w}</text>
      <text x="40" y="90" textAnchor="end" fontSize="12.5" fontWeight="800" fill="#102a2e">{a.h}</text>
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
    case 'place5': {
      const ds = String(a.num).split('')
      const cols = [t('TTh', 'PRb'), t('Th', 'Rb'), t('H', 'R'), t('T', 'P'), t('O', 'S')]
      return (
        <>
          <div className="y4-pv5">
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
          <div className="y4-sort-card">
            {doneSort ? <Check size={34} weight="bold" color="#0f766e" /> : <b>{cur}</b>}
          </div>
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
      const keys = a.dot ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '.'] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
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
          {a.suffix && <small className="y4-unit">{t('Unit:', 'Unit:')}{a.suffix}</small>}
          <div className="y4-pad">
            {keys.map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}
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

    case 'time24':
      return (
        <>
          <div className="y4-clock24">
            <small>{t('12-hour system', 'Sistem 12 jam')}</small>
            <strong>{a.prompt12}</strong>
            <div className="y4-dig">{v ? v.padEnd(4, '_') : '____'} <span>{t('hours', 'jam')}</span></div>
          </div>
          <div className="y4-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= 4 ? '' : v) + n)}>{n}</button>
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

    case 'angle':
      return (
        <>
          <Protractor deg={v} t={t} />
          <div className="y4-step">
            <button aria-label={t('Decrease 15°', 'Kurang 15°')} disabled={v <= 15} onClick={() => change(v - 15)}><Minus weight="bold" /></button>
            <span>{v}°</span>
            <button aria-label={t('Increase 15°', 'Tambah 15°')} disabled={v >= 165} onClick={() => change(v + 15)}><Plus weight="bold" /></button>
          </div>
        </>
      )

    case 'geom':
      return (
        <>
          <GeomArt a={a} />
          {choices(true)}
        </>
      )

    case 'coordxy': {
      const xs = [1, 2, 3, 4, 5]
      const ys = [5, 4, 3, 2, 1]
      return (
        <>
          <div className="y4-plane">
            <div className="y4-axis-y">y</div>
            {ys.map((y) => (
              <div key={y} className="y4-prow">
                <span className="y4-plbl">{y}</span>
                {xs.map((x) => {
                  const id = `(${x}, ${y})`
                  return (
                    <button key={id} className={v === id ? 'on' : ''} aria-label={id} aria-pressed={v === id} onClick={() => change(id)}>
                      {v === id ? '●' : ''}
                    </button>
                  )
                })}
              </div>
            ))}
            <div className="y4-prow foot">
              <span className="y4-plbl">0</span>
              {xs.map((x) => <span key={x} className="y4-plbl">{x}</span>)}
            </div>
            <div className="y4-axis-x">x</div>
          </div>
          <output className="y4-out">{v || t('Tap point (x, y)', 'Ketik titik (x, y)')}</output>
        </>
      )
    }

    case 'bar4': {
      const max = Math.ceil(Math.max(...a.vals) / 10) * 10
      return (
        <>
          <div className="y4-bars">
            {a.cats.map((c, i) => (
              <div key={i} className="y4-bar-col">
                <div className="y4-bar-track">
                  <i style={{ height: `${(a.vals[i] / max) * 100}%` }}><b>{a.vals[i]}</b></i>
                </div>
                <small>{Array.isArray(c) ? t(c) : c}</small>
              </div>
            ))}
          </div>
          {choices(true)}
        </>
      )
    }
  }
}

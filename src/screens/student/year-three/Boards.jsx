import { Minus, Plus, Check, ArrowCounterClockwise } from '@phosphor-icons/react'
import { PolyArt, SymmetryArt, PieArt } from './Art.jsx'
import { range } from './model.js'

const SORT_EMOJI = {
  rice: '🍚', shoes: '👟', toy: '🧸', game: '🎮',
  cube: '🧊', sphere: '⚽', triprism: '⛺', cone: '🍦',
  cat: '🐱', fish: '🐟',
}

export function Board({ a, v, change, t, help, done, miss }) {
  const toggle = (i) => change(v.includes(i) ? v.filter((j) => i !== j) : [...v, i])
  const pick = (n, body, label) => (
    <button key={n} aria-label={label} aria-pressed={v === n} className="y-option" onClick={() => change(n)}>{body}</button>
  )
  const choices = () => (
    <div className="y-picks">
      {a.choices.map((c, i) => {
        const val = typeof c === 'number' || typeof c === 'string' ? c : i
        return pick(val, Array.isArray(c) ? t(c) : c, String(Array.isArray(c) ? t(c) : c))
      })}
    </div>
  )
  const maxLen = String(a.goal).length

  switch (a.kind) {
    /* ---- 4-Digit Bead / Abacus Place-Value Builder (Th | H | T | O) ---- */
    case 'blocks4': {
      const th = Math.floor(v / 1000)
      const h = Math.floor((v % 1000) / 100)
      const tens = Math.floor((v % 100) / 10)
      const o = v % 10
      const cols = [
        [t('Th', 'Rb'), th, '#8d6ce8'],
        [t('H', 'R'), h, '#2fa36b'],
        [t('T', 'P'), tens, '#4b8fe2'],
        [t('O', 'S'), o, '#eb9334'],
      ]
      return (
        <>
          <div className="y3-abacus">
            {cols.map(([lbl, cnt, col], idx) => (
              <div key={idx} className="y3-rod">
                <small>{lbl}</small>
                <div className="y3-beads">
                  {range(cnt).map((k) => <i key={k} style={{ background: col }} />)}
                </div>
                <b>{cnt}</b>
              </div>
            ))}
          </div>
          <output>{th * 1000} + {h * 100} + {tens * 10} + {o} = {v}</output>
          <div className="y3-bgrid">
            {[1000, 100, 10, 1].map((n) => (
              <button key={'+' + n} onClick={() => change(v + n)} disabled={v + n > 9999}>+{n}</button>
            ))}
            {[-1000, -100, -10, -1].map((n) => (
              <button key={n} onClick={() => change(v + n)} disabled={v + n < 0}>−{Math.abs(n)}</button>
            ))}
          </div>
        </>
      )
    }

    /* ---- 4-Column Place Value Chart ---- */
    case 'place4': {
      const ds = String(a.num).split('')
      const cols = [t('Th', 'Ribu'), t('H', 'Ratus'), t('T', 'Puluh'), t('O', 'Sa')]
      return (
        <>
          <div className="y3-pv4">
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

    /* ---- Compare two 4-digit numbers ---- */
    case 'compare':
      return (
        <div className="y-picks y2-compare">
          {a.nums.map((n, i) => pick(i, (
            <div className="y2-pv-mini">
              <b>{n}</b>
              {(help || done) && <small>{String(n).split('').join(' · ')}</small>}
            </div>
          ), String(n)))}
        </div>
      )

    /* ---- 4-Digit Numeral Keypad ---- */
    case 'digits':
      return (
        <>
          <strong className="y-word">{t(a.word)}</strong>
          <output>{v || '____'}</output>
          <div className="y-digits">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= maxLen ? '' : v) + n)}>{n}</button>
            ))}
          </div>
        </>
      )

    /* ---- Bentuk Lazim (+, −, ×, Long Division ⟌, RM.sen) ---- */
    case 'lazim': {
      const keys = a.dot ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '.'] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
      const press = (k) => change((v.length >= maxLen ? '' : v) + k)
      return (
        <>
          {a.op === '÷' ? (
            <div className="y3-divbox">
              <div className="y3-div-q">{a.prefix || ''}{v || '__'}</div>
              <div className="y3-div-row">
                <span className="y3-div-d">{a.b}</span>
                <span className="y3-div-br">{a.prefix || ''}{a.a}</span>
              </div>
            </div>
          ) : (
            <div className="y3-lazim">
              <div><span className="y3-pre">{a.prefix || ''}</span><b>{a.a}</b></div>
              <div className="line"><span className="y3-op">{a.op}</span><b>{a.b}</b></div>
              <div className="ans"><span className="y3-pre">{a.prefix || ''}</span><b>{v || '_'.repeat(maxLen)}</b></div>
            </div>
          )}
          {a.suffix && <small className="y2-unit">{t('Answer in', 'Jawapan dalam')}{a.suffix}</small>}
          <div className="y-digits">
            {keys.map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}
            <button aria-label={t('Clear', 'Padam')} onClick={() => change('')}><ArrowCounterClockwise weight="bold" /></button>
          </div>
        </>
      )
    }

    /* ---- Unknown Box (Anu □) ---- */
    case 'anu':
      return (
        <>
          <div className="y3-anu">
            <span>{a.left}</span>
            <b className="y3-box">{v || '□'}</b>
            <span>{a.right}</span>
          </div>
          <div className="y-digits">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= maxLen ? '' : v) + n)}>{n}</button>
            ))}
          </div>
        </>
      )

    /* ---- Sequence / Conversion strip ---- */
    case 'sequence':
      return (
        <>
          <div className="y-sequence">
            {a.values.map((n, i) => <span className={n === null ? 'gap' : ''} key={i}>{n ?? v ?? '?'}</span>)}
          </div>
          {choices()}
        </>
      )

    /* ---- Estimation Jars ---- */
    case 'estimate':
      return (
        <>
          <div className="y2-jars">
            <div className="y2-jar">
              <div className="y2-jar-body"><i style={{ height: '42%' }} /></div>
              <strong>A · {a.ref}</strong>
            </div>
            <div className="y2-jar">
              <div className="y2-jar-body"><i style={{ height: '84%' }} /></div>
              <strong>B · {done ? a.goal : '?'}</strong>
            </div>
          </div>
          {choices()}
        </>
      )

    /* ---- Rounding to Nearest Thousand ---- */
    case 'round':
      return (
        <>
          <div className="y-numberline">
            {range(11).map((i) => {
              const val = a.start + i * a.step
              const show = i === 0 || i === 5 || i === 10 || val === a.at
              return (
                <span key={i} className={val === a.at ? 'mark' : i === 5 ? 'mid' : ''}>
                  {show ? <b>{val}</b> : null}
                </span>
              )
            })}
          </div>
          {choices()}
        </>
      )

    /* ---- Interactive 100-Square Grid (Decimals 0.01–0.99 & Percentages 1–100%) ---- */
    case 'grid100':
      return (
        <>
          <div className="y3-grid100" aria-hidden="true">
            {range(100).map((i) => <i key={i} className={i < v ? (a.mode === 'pct' ? 'pct' : 'dec') : ''} />)}
          </div>
          <output>
            {a.mode === 'pct'
              ? `${v}%  (${v}/100)`
              : `${(v / 100).toFixed(2)}  (${v}/100)`}
          </output>
          <div className="y-block-buttons">
            {[-10, -1, 1, 10].map((n) => (
              <button key={n} onClick={() => change(v + n)} disabled={v + n < 0 || v + n > 100}>
                {n > 0 ? '+' : '−'}{Math.abs(n)}
              </button>
            ))}
          </div>
        </>
      )

    /* ---- Fraction Bar (Equivalent / Like Fractions) ---- */
    case 'frac':
      return (
        <>
          {a.ref && <div className="y3-ref">{a.ref}</div>}
          <div className="y2-strip" style={{ '--parts': a.parts }}>
            {range(a.parts).map((i) => (
              <button key={i} className={v.includes(i) ? 'on' : ''} aria-pressed={v.includes(i)} onClick={() => toggle(i)} />
            ))}
          </div>
          <output>{v.length} / {a.parts}</output>
        </>
      )

    /* ---- ASEAN Foreign Currency Card ---- */
    case 'currency':
      return (
        <>
          <div className="y3-flag">
            <span>{a.flag}</span>
            <b>{t(a.country)}</b>
          </div>
          {choices()}
        </>
      )

    /* ---- School Timetable Card ---- */
    case 'tablepick':
      return (
        <>
          <table className="y3-table">
            <thead><tr>{a.head.map((h, i) => <th key={i}>{t(h)}</th>)}</tr></thead>
            <tbody>
              {a.rows.map((r, i) => <tr key={i}><td>{r[0]}</td><td>{t(r[1])}</td></tr>)}
            </tbody>
          </table>
          {choices()}
        </>
      )

    /* ---- Interactive Monthly Calendar ---- */
    case 'calgrid':
      return (
        <>
          <div className="y3-cal">
            <div className="y3-cal-head">{t(a.month)}</div>
            <div className="y3-cal-days">
              {range(a.days).map((i) => {
                const d = i + 1
                return (
                  <button key={d} className={d === a.mark ? 'marked' : d === v ? 'picked' : ''} onClick={() => change(d)}>
                    {d}
                  </button>
                )
              })}
            </div>
          </div>
          <output>{v ? `${v} ${t(a.month)}` : t('Tap a date', 'Ketik satu tarikh')}</output>
        </>
      )

    /* ---- Prisms & Regular Polygons ---- */
    case 'poly':
      return (
        <>
          <PolyArt show={a.show} />
          {choices()}
        </>
      )

    /* ---- Interactive Symmetry Line Builder ---- */
    case 'sym':
      return (
        <>
          <SymmetryArt count={v} />
          <output>{v} {t(v === 1 ? 'axis of symmetry' : 'axes of symmetry', 'paksi simetri')}</output>
          <div className="y-step">
            <button aria-label={t('Remove line', 'Buang garis')} disabled={v <= 0} onClick={() => change(v - 1)}><Minus weight="bold" /></button>
            <span>{t('Fold line', 'Garis lipatan')}</span>
            <button aria-label={t('Add fold line', 'Tambah garis lipatan')} disabled={v >= a.max} onClick={() => change(v + 1)}><Plus weight="bold" /></button>
          </div>
        </>
      )

    /* ---- Interactive 5×5 Coordinate Grid (A–E, 1–5) ---- */
    case 'coord': {
      const cols = ['A', 'B', 'C', 'D', 'E']
      const rows = [5, 4, 3, 2, 1]
      return (
        <>
          <div className="y3-coord">
            {rows.map((r) => (
              <div key={r} className="y3-crow">
                <span className="y3-clbl">{r}</span>
                {cols.map((c) => {
                  const id = c + r
                  return (
                    <button key={id} className={v === id ? 'on' : ''} aria-label={id} aria-pressed={v === id} onClick={() => change(id)}>
                      {a.items[id] || ''}
                    </button>
                  )
                })}
              </div>
            ))}
            <div className="y3-crow foot">
              <span />
              {cols.map((c) => <span key={c} className="y3-clbl">{c}</span>)}
            </div>
          </div>
          <output>{v || t('Tap a square', 'Ketik satu petak')}</output>
        </>
      )
    }

    /* ---- Category Sorter (Needs/Wants, Prism/Non-prism, Pets) ---- */
    case 'sort': {
      const doneSort = v === a.items.length
      const cur = a.items[v]
      return (
        <>
          <div className="y-sort-next">
            {doneSort ? <Check size={44} /> : <span style={{ fontSize: 44 }}>{SORT_EMOJI[cur] || '⭐'}</span>}
          </div>
          <div className="y-picks words">
            {a.labels.map((lbl, idx) => (
              <button key={idx} className="y-option" disabled={doneSort} onClick={() => (a.map[cur] === idx ? change(v + 1) : miss())}>
                {t(lbl)}
              </button>
            ))}
          </div>
          <output>{v} / {a.items.length}</output>
        </>
      )
    }

    /* ---- Pie Chart (Carta Pai) ---- */
    case 'pie':
      return (
        <>
          <PieArt slices={a.slices} t={t} />
          <div className="y-picks words">
            {a.choices.map((c, i) => pick(i, Array.isArray(c) ? t(c) : c, String(Array.isArray(c) ? t(c) : c)))}
          </div>
        </>
      )
  }
}

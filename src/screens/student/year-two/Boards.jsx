import { ArrowCounterClockwise, Minus, Plus, ArrowRight, ArrowLeft, Check } from '@phosphor-icons/react'
import { Fruit, Clock, Shape2, NetArt, ScaleDial, BeakerArt, Pencil, Pip } from './Art.jsx'
import { range } from './model.js'

function Stepper({ label, minus, plus, value, lower, upper }) {
  return (
    <div className="y-step">
      <button aria-label={minus.name} disabled={lower} onClick={minus.act}><Minus weight="bold" /></button>
      <span>{value} {label}</span>
      <button aria-label={plus.name} disabled={upper} onClick={plus.act}><Plus weight="bold" /></button>
    </div>
  )
}

const shapeNames = {
  cube: ['Cube', 'Kubus'],
  cuboid: ['Cuboid', 'Kuboid'],
  pyramid: ['Pyramid', 'Piramid'],
  cylinder: ['Cylinder', 'Silinder'],
  sphere: ['Sphere', 'Sfera'],
  cone: ['Cone', 'Kon'],
  circle: ['Circle', 'Bulatan'],
  triangle: ['Triangle', 'Segi tiga'],
  square: ['Square', 'Segi empat sama'],
  rectangle: ['Rectangle', 'Segi empat tepat'],
}

export function Board({ a, v, change, t, help, done, miss }) {
  const toggle = (i) => change(v.includes(i) ? v.filter((j) => i !== j) : [...v, i])
  const pick = (n, body, label) => (
    <button key={n} aria-label={label} aria-pressed={v === n} className="y-option" onClick={() => change(n)}>{body}</button>
  )
  const choices = () => <div className="y-picks">{a.choices.map((n) => pick(n, n))}</div>
  const maxLen = String(a.goal).length

  switch (a.kind) {
    /* ---- Dienes blocks: 100-flats, 10-rods, 1-cubes ---- */
    case 'blocks': {
      const h = Math.floor(v / 100)
      const tens = Math.floor((v % 100) / 10)
      const ones = v % 10
      return (
        <>
          <div className="y2-blocks">
            {v === 0 ? (
              <div className="y2-bkey">
                <span><i className="y2-flat" /><b> = 100</b></span>
                <span><i className="y2-rod" /><b> = 10</b></span>
                <span><i className="y2-cube" /><b> = 1</b></span>
              </div>
            ) : (
              <>
                <div className="y2-col">{range(h).map((i) => <i key={i} className="y2-flat" />)}</div>
                <div className="y2-col">{range(tens).map((i) => <i key={i} className="y2-rod" />)}</div>
                <div className="y2-col y2-ones">{range(ones).map((i) => <i key={i} className="y2-cube" />)}</div>
              </>
            )}
          </div>
          <output>{h * 100} + {tens * 10} + {ones} = {v}</output>
          <div className="y-block-buttons y2-bgrid">
            {[-100, -10, -1, 1, 10, 100].map((n) => (
              <button key={n} onClick={() => change(v + n)} disabled={v + n < 0 || v + n > 999}>
                {n > 0 ? '+' : '−'}{Math.abs(n)}
              </button>
            ))}
          </div>
        </>
      )
    }

    /* ---- Compare two 3-digit numbers in place-value cards ---- */
    case 'compare':
      return (
        <div className="y-picks y2-compare">
          {a.nums.map((n, i) => pick(i, (
            <div className="y2-pv-mini">
              <b>{n}</b>
              {(help || done) && (
                <small>{Math.floor(n / 100)}H · {Math.floor((n % 100) / 10)}T · {n % 10}O</small>
              )}
            </div>
          ), String(n)))}
        </div>
      )

    /* ---- Place-value chart (H | T | O / R | P | S) ---- */
    case 'place': {
      const ds = String(a.num).split('')
      const cols = [t('Hundreds', 'Ratus'), t('Tens', 'Puluh'), t('Ones', 'Sa')]
      return (
        <>
          <div className="y2-pv">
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

    /* ---- 3-digit numeral keypad with textbook word card ---- */
    case 'digits':
      return (
        <>
          <strong className="y-word">{t(a.word)}</strong>
          <output>{v || '___'}</output>
          <div className="y-digits">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= maxLen ? '' : v) + n)}>{n}</button>
            ))}
          </div>
        </>
      )

    /* ---- Bentuk Lazim (Standard written method: vertical H | T | O) ---- */
    case 'lazim': {
      const cols = String(a.goal).length === 3
        ? [t('H', 'R'), t('T', 'P'), t('O', 'S')]
        : [t('T', 'P'), t('O', 'S')]
      const pad = (n) => String(n).padStart(cols.length, ' ').split('')
      const top = pad(a.a), bot = pad(a.b)
      return (
        <>
          <div className="y2-lazim">
            <div className="y2-lrow head">
              <span />
              {cols.map((c, i) => <small key={i}>{c}</small>)}
            </div>
            <div className="y2-lrow">
              <span className="y2-pre">{a.prefix || ''}</span>
              {top.map((d, i) => <b key={i}>{d}</b>)}
            </div>
            <div className="y2-lrow line">
              <span className="y2-op">{a.op}</span>
              {bot.map((d, i) => <b key={i}>{d}</b>)}
            </div>
            <div className="y2-lrow ans">
              <span className="y2-pre">{a.prefix || ''}</span>
              {range(cols.length).map((i) => (
                <b key={i} className="slot">{v[i] ?? '_'}</b>
              ))}
            </div>
          </div>
          {a.suffix && <small className="y2-unit">{t('Answer in', 'Jawapan dalam')}{a.suffix}</small>}
          <div className="y-digits">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} onClick={() => change((v.length >= maxLen ? '' : v) + n)}>{n}</button>
            ))}
          </div>
        </>
      )
    }

    /* ---- Sequence / Pattern / Equation strip ---- */
    case 'sequence':
      return (
        <>
          <div className="y-sequence">
            {a.values.map((n, i) => (
              <span className={n === null ? 'gap' : ''} key={i}>{n ?? v ?? '?'}</span>
            ))}
          </div>
          {choices()}
        </>
      )

    /* ---- Estimation Jars (Textbook jar comparison) ---- */
    case 'estimate':
      return (
        <>
          <div className="y2-jars">
            <div className="y2-jar">
              <div className="y2-jar-body"><i style={{ height: '80%' }} /></div>
              <strong>{t('Jar A', 'Balang A')} · {a.ref}</strong>
            </div>
            <div className="y2-jar">
              <div className="y2-jar-body"><i style={{ height: (80 * a.ratio) + '%' }} /></div>
              <strong>{t('Jar B', 'Balang B')} · {done ? a.goal : '?'}</strong>
            </div>
          </div>
          {choices()}
        </>
      )

    /* ---- Rounding to nearest hundred on a number line ---- */
    case 'round':
      return (
        <>
          <div className="y-numberline">
            {range(11).map((i) => {
              const val = a.start + i * (a.step || 10)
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

    /* ---- Multiplication equal groups (textbook trays/arrays) ---- */
    case 'groups':
      return (
        <>
          <div className="y2-groups">
            {range(a.rows).map((r) => (
              <div key={r} className="y2-tray">
                {range(a.cols).map((c) => (
                  a.unit ? <span key={c} className="y2-tag">{a.unit}</span> : <Fruit key={c} width="26" />
                ))}
              </div>
            ))}
          </div>
          <output>{a.rows} × {a.cols} = {v ?? '?'}</output>
          {choices()}
        </>
      )

    /* ---- Number line jump (× 10) ---- */
    case 'jump': {
      const hops = (v - a.start) / a.step
      const max = 8
      return (
        <>
          <output>{hops} × {a.step} = {v}</output>
          <div className="y-jumps">
            {range(max + 1).map((i) => (
              <span className={i === hops ? 'here' : i < hops ? 'jumped' : ''} key={i}>
                {i === hops && <i key={v}><Pip /></i>}{a.start + i * a.step}
              </span>
            ))}
          </div>
          <b>{t('Hops', 'Lompatan')} · {hops}</b>
          <div className="y-picks">
            <button disabled={!hops} onClick={() => change(v - a.step)}><ArrowCounterClockwise />{t('Undo', 'Undur')}</button>
            <button disabled={hops === max} onClick={() => change(v + a.step)}>+{a.step}<ArrowRight /></button>
          </div>
        </>
      )
    }

    /* ---- Division equal sharing ---- */
    case 'share':
      return (
        <>
          <div className="y2-share-info">
            <span>{a.total} {t('apples', 'epal')} ÷ {a.bags} {t('baskets', 'bakul')}</span>
          </div>
          <div className="y-orchard">
            {range(Math.min(a.total, 8)).map((i) => (
              <button key={i} className="y-fruit" aria-pressed={v.includes(i)} onClick={() => toggle(i)}>
                <Fruit />{v.includes(i) && <b>{v.indexOf(i) + 1}</b>}
              </button>
            ))}
          </div>
          <output>{v.length} {t('in each basket', 'dalam setiap bakul')}</output>
        </>
      )

    /* ---- Fraction strip (3/5, 5/8, 2/6) ---- */
    case 'frac':
      return (
        <>
          <div className="y2-strip" style={{ '--parts': a.parts }}>
            {range(a.parts).map((i) => (
              <button key={i} className={v.includes(i) ? 'on' : ''} aria-pressed={v.includes(i)}
                aria-label={t('Part ', 'Bahagian ') + (i + 1)} onClick={() => toggle(i)} />
            ))}
          </div>
          <output>{v.length} / {a.parts}</output>
        </>
      )

    /* ---- Tenths grid for decimals 0.1 – 0.9 ---- */
    case 'tenths':
      return (
        <>
          <div className="y2-tenths">
            {range(10).map((i) => (
              <button key={i} className={v.includes(i) ? 'on' : ''} aria-pressed={v.includes(i)}
                aria-label={t('Tenth ', 'Persepuluh ') + (i + 1)} onClick={() => toggle(i)}>
                {v.includes(i) ? '0.1' : ''}
              </button>
            ))}
          </div>
          <output>{(v.length / 10).toFixed(1)}</output>
        </>
      )

    /* ---- 0-to-1 Fraction & Decimal Number Line ---- */
    case 'fracline':
      return (
        <>
          <div className="y2-fline">
            {range(11).map((i) => (
              <div key={i} className={i === a.mark ? 'mark' : ''}>
                <small>{i === 0 ? '0' : i === 10 ? '1' : i === a.mark ? `${i}/10` : ''}</small>
                <i />
                <b>{i === 0 ? '0' : i === 10 ? '1' : i === a.mark ? (v === null ? '?' : a.choices[v]) : ''}</b>
              </div>
            ))}
          </div>
          <div className="y-picks">{a.choices.map((c, i) => pick(i, c))}</div>
        </>
      )

    /* ---- Ringgit Notes up to RM100 ---- */
    case 'cash': {
      const total = v.reduce((s, n) => s + n, 0)
      return (
        <>
          <div className="y-wallet">
            <b>RM{total}</b>
            <div>{v.map((n, i) => <span key={i}>RM{n}</span>)}</div>
          </div>
          <div className="y-money notes y2-notes">
            {a.coins.map((n) => (
              <button key={n} aria-label={'RM' + n} className={'rm' + n} disabled={total + n > 120} onClick={() => change([...v, n])}>
                RM{n}
              </button>
            ))}
          </div>
          <button className="y-undo" onClick={() => change(v.slice(0, -1))} disabled={!v.length}>
            <ArrowCounterClockwise />{t('Take one back', 'Ambil semula satu')}
          </button>
        </>
      )
    }

    /* ---- Time conversion cards ---- */
    case 'calendar':
      return (
        <>
          <div className="y-calendar">
            <b>{t(a.before)}</b><ArrowRight size={26} /><b>{v === null ? '?' : t(a.choices[v])}</b>
          </div>
          <div className="y-picks words">{a.choices.map((name, i) => pick(i, t(name)))}</div>
        </>
      )

    /* ---- 5-minute Analogue Clock ---- */
    case 'clock':
      return (
        <>
          <Clock minutes={v} />
          <output>{Math.floor(v / 60) % 12 || 12}:{String(v % 60).padStart(2, '0')}</output>
          <div className="y-clock-controls">
            {[60, 5].map((step) => (
              <Stepper
                key={step}
                label={step === 60 ? t('Hour', 'Jam') : t('5 min', '5 min')}
                value={step === 60 ? (Math.floor(v / 60) % 12 || 12) : v % 60}
                lower={false}
                upper={false}
                minus={{ name: step === 60 ? t('Back 1 hour', 'Undur 1 jam') : t('Back 5 min', 'Undur 5 min'), act: () => change((v - step + 720) % 720) }}
                plus={{ name: step === 60 ? t('Add 1 hour', 'Tambah 1 jam') : t('Add 5 min', 'Tambah 5 min'), act: () => change((v + step) % 720) }}
              />
            ))}
          </div>
        </>
      )

    /* ---- cm Ruler ---- */
    case 'ruler':
      return (
        <>
          <div className="y-ruler y2-ruler">
            <Pencil width={(a.goal / a.max) * 100} />
            <div className="y2-ticks">
              {range(a.max + 1).map((i) => (
                <span key={i} className={i === v ? 'on' : ''}>{i}</span>
              ))}
            </div>
          </div>
          <Stepper
            label="cm"
            value={v}
            lower={v <= 0}
            upper={v >= a.max}
            minus={{ name: t('Minus 1 cm', 'Tolak 1 cm'), act: () => change(v - 1) }}
            plus={{ name: t('Plus 1 cm', 'Tambah 1 cm'), act: () => change(v + 1) }}
          />
        </>
      )

    /* ---- Weighing Scale Dial (g) ---- */
    case 'scale':
      return (
        <>
          <ScaleDial value={v} goal={a.goal} />
          <Stepper
            label={a.unit || 'g'}
            value={v}
            lower={v < a.step}
            upper={v + a.step > a.max}
            minus={{ name: t('Remove 100 g', 'Kurang 100 g'), act: () => change(v - a.step) }}
            plus={{ name: t('Add 100 g', 'Tambah 100 g'), act: () => change(v + a.step) }}
          />
        </>
      )

    /* ---- Measuring Cylinder (mℓ) ---- */
    case 'beaker':
      return (
        <>
          <BeakerArt value={v} goal={a.goal} />
          <Stepper
            label="mℓ"
            value={v}
            lower={v < a.step}
            upper={v + a.step > a.max}
            minus={{ name: t('Pour out', 'Tuang keluar'), act: () => change(v - a.step) }}
            plus={{ name: t('Pour in', 'Tuang masuk'), act: () => change(v + a.step) }}
          />
        </>
      )

    /* ---- 3D Nets (Bentangan) ---- */
    case 'net':
      return (
        <>
          <NetArt net={a.net} />
          <div className="y-picks y-shapes">
            {a.choices.map((name, i) => pick(i, <><Shape2 type={name} /><small>{t(shapeNames[name])}</small></>))}
          </div>
        </>
      )

    /* ---- 2D / 3D Shape property clues ---- */
    case 'shape':
      return (
        <div className="y-picks y-shapes">
          {a.choices.map((name, i) => pick(i, <><Shape2 type={name} /><small>{t(shapeNames[name])}</small></>))}
        </div>
      )

    /* ---- Tally Chart (Jadual Gundal) ---- */
    case 'tally': {
      const doneSort = v === a.items.length
      const cur = a.items[v]
      const countOf = (k) => a.items.slice(0, v).filter((x) => x === k).length
      const marks = (n) => '|'.repeat(n)
      return (
        <>
          <div className="y-sort-next">
            {doneSort ? <Check size={44} /> : cur === 'apple' ? <Fruit width="46" /> : <span style={{ fontSize: 40 }}>⭐</span>}
          </div>
          <div className="y2-tally">
            {[['apple', t('Apples', 'Epal'), '🍎'], ['star', t('Stars', 'Bintang'), '⭐']].map(([k, lbl, emo]) => (
              <button key={k} disabled={doneSort} onClick={() => (cur === k ? change(v + 1) : miss())}>
                <span>{emo} {lbl}</span>
                <b className="y2-marks">{marks(countOf(k)) || '—'}</b>
                <small>{countOf(k)}</small>
              </button>
            ))}
          </div>
        </>
      )
    }

    /* ---- Build a Bar Chart (Carta Palang) ---- */
    case 'bar': {
      const vals = [...a.fixed, v]
      return (
        <>
          <div className="y2-bars">
            {a.cats.map((c, i) => (
              <div key={i} className="y2-bar-col">
                <div className="y2-bar-track">
                  <i className={i === 2 ? 'live' : ''} style={{ height: `${(vals[i] / a.max) * 100}%` }}>
                    <b>{vals[i]}</b>
                  </i>
                </div>
                <small>{t(c)}</small>
              </div>
            ))}
          </div>
          <Stepper
            label={t(a.cats[2])}
            value={v}
            lower={v <= 0}
            upper={v >= a.max}
            minus={{ name: t('Lower bar', 'Turunkan palang'), act: () => change(v - 1) }}
            plus={{ name: t('Raise bar', 'Naikkan palang'), act: () => change(v + 1) }}
          />
        </>
      )
    }

    /* ---- Read a Bar Chart ---- */
    case 'barread': {
      const max = Math.max(...a.vals)
      return (
        <>
          <div className="y2-bars">
            {a.cats.map((c, i) => (
              <div key={i} className="y2-bar-col">
                <div className="y2-bar-track">
                  <i style={{ height: `${(a.vals[i] / max) * 100}%` }}><b>{a.vals[i]}</b></i>
                </div>
                <small>{t(c)}</small>
              </div>
            ))}
          </div>
          {choices()}
        </>
      )
    }
  }
}

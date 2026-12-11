import { useId } from 'react'
import { motion } from 'motion/react'
import { GeometryDiagram } from './GeometryDiagram.jsx'
import { MathText } from './MathText.jsx'
/* SPM-paper style chemistry & maths diagrams, drawn as SVG so they stay sharp and bilingual.
   A question opts in with `figure: { kind, ... }`; labels may be plain strings or L(en, ms).
   Pass `animate` (used inside Walkthrough.jsx) to progressively draw curves, scale arrows and trig sides. */

const INK = '#13221C'
const SOFT = '#47564F'
const GLASS = '#F3F8FA'
const CAPTION = { en: 'Diagram 1', ms: 'Rajah 1' }

export function ChemFigure({ fig, tc, animate = false }) {
  const Fig = FIGS[fig.kind]
  if (!Fig) return null
  return (
    <figure className={'chemfig chemfig-' + fig.kind + (animate ? ' is-anim' : '')}>
      <Fig fig={fig} tc={tc} animate={animate} />
      {!animate && <figcaption>{tc(fig.caption || CAPTION)}</figcaption>}
    </figure>
  )
}

/* ---------- helpers ---------- */
function Lines({ x, y, lines, anchor = 'start', size = 11, weight = 600, fill = SOFT, tc }) {
  const arr = Array.isArray(lines) ? lines : [lines]
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill} fontFamily="var(--font-ui)">
      {arr.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size + 3}>{tc(l)}</tspan>
      ))}
    </text>
  )
}

function Leader({ x1, y1, x2, y2 }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SOFT} strokeWidth="1" />
}

function Svg({ w, h, children }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w * 1.35, display: 'block', margin: '0 auto' }} role="img">
      {children}
    </svg>
  )
}

/** Upright test/boiling tube; returns the outline path. */
const tubePath = (x, top, w, bottom) => `M${x} ${top} V${bottom - w / 2} A${w / 2} ${w / 2} 0 0 0 ${x + w} ${bottom - w / 2} V${top}`
/** Liquid inside a tube, from `from` (y) down to the rounded bottom. */
const tubeFill = (x, w, bottom, from) => `M${x + 1} ${from} V${bottom - w / 2} A${w / 2 - 1} ${w / 2 - 1} 0 0 0 ${x + w - 1} ${bottom - w / 2} V${from} Z`

function Burner({ cx, y }) {
  return (
    <g>
      <path d={`M${cx} ${y - 26} C${cx - 8} ${y - 14} ${cx - 8} ${y - 4} ${cx} ${y} C${cx + 8} ${y - 4} ${cx + 8} ${y - 14} ${cx} ${y - 26} Z`} fill="#F7A23B" />
      <path d={`M${cx} ${y - 14} C${cx - 4} ${y - 8} ${cx - 4} ${y - 3} ${cx} ${y} C${cx + 4} ${y - 3} ${cx + 4} ${y - 8} ${cx} ${y - 14} Z`} fill="#5B8DEF" />
      <rect x={cx - 9} y={y + 2} width="18" height="30" fill="#D9DDD8" stroke={INK} strokeWidth="1.4" />
      <rect x={cx - 24} y={y + 32} width="48" height="7" rx="2" fill="#C3C9C4" stroke={INK} strokeWidth="1.4" />
    </g>
  )
}

/* ---------- 1. Heating a solid (limewater or glowing splinter) ---------- */
function Heat({ fig, tc }) {
  const tx = 78, tw = 32, top = 34, bottom = 146
  const lime = fig.receiver !== 'splinter'
  return (
    <Svg w={340} h={232}>
      {/* boiling tube */}
      <path d={tubePath(tx, top, tw, bottom)} fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <path d={tubeFill(tx, tw, bottom, 116)} fill={fig.solid || '#fff'} stroke={fig.solid === '#FFFFFF' || !fig.solid ? '#B7BEBA' : 'none'} strokeWidth="0.8" />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={tx + 7 + (i * 4.3)} cy={124 + (i % 3) * 4} r="1.2" fill="rgba(0,0,0,.18)" />)}
      <Burner cx={tx + tw / 2} y={180} />
      <Lines x={tx + tw / 2 + 22} y={182} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} />

      {lime ? (
        <g>
          <rect x={tx - 3} y={top - 9} width={tw + 6} height="11" rx="2" fill="#9B7B55" stroke={INK} strokeWidth="1.2" />
          <polyline points={`${tx + tw / 2},${top - 9} ${tx + tw / 2},14 238,14 238,152`} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <polyline points={`${tx + tw / 2},${top - 9} ${tx + tw / 2},14 238,14 238,152`} fill="none" stroke={GLASS} strokeWidth="2.4" strokeLinejoin="round" />
          <path d={tubePath(220, 70, 36, 196)} fill={GLASS} stroke={INK} strokeWidth="1.6" />
          <path d={tubeFill(220, 36, 196, 112)} fill={fig.limewater || '#E4EFF2'} />
          {[[234, 160], [242, 146], [236, 132], [244, 172]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="none" stroke={SOFT} strokeWidth="1" />)}
          <Leader x1={256} y1={150} x2={272} y2={150} />
          <Lines x={276} y={154} lines={{ en: 'Limewater', ms: 'Air kapur' }} tc={tc} />
        </g>
      ) : (
        <g>
          {fig.gas && (
            <g opacity="0.8">
              <ellipse cx={tx + tw / 2} cy={top - 8} rx="20" ry="9" fill={fig.gas} />
              <ellipse cx={tx + tw / 2 + 12} cy={top - 20} rx="16" ry="8" fill={fig.gas} />
            </g>
          )}
          <line x1={178} y1={6} x2={tx + tw / 2 + 6} y2={top - 2} stroke="#A8794A" strokeWidth="5" strokeLinecap="round" />
          <circle cx={tx + tw / 2 + 6} cy={top - 2} r="4" fill="#F26B1D" />
          <Leader x1={182} y1={10} x2={198} y2={10} />
          <Lines x={202} y={14} lines={{ en: 'Glowing splinter', ms: 'Kayu uji berbara' }} tc={tc} />
          {fig.gasLabel && (
            <>
              <Leader x1={tx + tw / 2 + 28} y1={top - 20} x2={198} y2={44} />
              <Lines x={202} y={48} lines={fig.gasLabel} tc={tc} />
            </>
          )}
        </g>
      )}

      <Leader x1={tx + tw} y1={128} x2={lime ? 138 : 196} y2={128} />
      <Lines x={lime ? 142 : 202} y={132} lines={fig.solidLabel || { en: 'Solid X', ms: 'Pepejal X' }} tc={tc} />
    </Svg>
  )
}

/* ---------- 2. Titration set-up ---------- */
function Titration({ fig, tc }) {
  const bx = 150
  const flaskLiquid = fig.flaskLiquid || '#F5F7F6'
  return (
    <Svg w={330} h={250}>
      {/* burette */}
      <rect x={bx} y="8" width="16" height="150" fill={GLASS} stroke={INK} strokeWidth="1.5" />
      <rect x={bx + 1} y="30" width="14" height="127" fill={fig.buretteLiquid || '#EEF3F8'} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={bx} x2={bx + (i % 5 === 0 ? 8 : 5)} y1={20 + i * 11} y2={20 + i * 11} stroke={SOFT} strokeWidth="0.8" />)}
      <rect x={bx - 8} y="158" width="32" height="7" rx="2" fill="#C3C9C4" stroke={INK} strokeWidth="1.2" />
      <path d={`M${bx + 4} 165 L${bx + 12} 165 L${bx + 8} 182 Z`} fill={GLASS} stroke={INK} strokeWidth="1.2" />
      {/* conical flask */}
      <path d={`M${bx} 190 V202 L${bx - 30} 240 H${bx + 46} L${bx + 16} 202 V190`} fill={GLASS} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={`M${bx - 13} 219 L${bx - 29} 239 H${bx + 45} L${bx + 29} 219 Z`} fill={flaskLiquid} />
      <rect x={bx - 44} y="240" width="104" height="6" fill="#fff" stroke={INK} strokeWidth="1" />
      {/* labels */}
      <Leader x1={bx} y1={70} x2={bx - 22} y2={70} />
      <Lines x={bx - 26} y={66} lines={fig.burette} tc={tc} anchor="end" />
      <Leader x1={bx + 30} y1={226} x2={bx + 56} y2={210} />
      <Lines x={bx + 60} y={206} lines={fig.flask} tc={tc} />
      <Lines x={bx - 46} y={246} lines={{ en: 'White tile', ms: 'Jubin putih' }} tc={tc} anchor="end" size={10} />
    </Svg>
  )
}

/* ---------- 3. Brown ring test ---------- */
function BrownRing({ fig, tc }) {
  const x = 128, w = 34
  return (
    <Svg w={330} h={214}>
      <path d={tubePath(x, 20, w, 196)} fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <path d={`M${x + 1} 78 H${x + w - 1} V140 H${x + 1} Z`} fill="#DDEFD6" />
      <path d={tubeFill(x, w, 196, 146)} fill="#FBFBF7" />
      <rect x={x + 1} y="139" width={w - 2} height="8" fill="#8B5A2B" />
      {/* dropper running conc. acid down the side */}
      <line x1="196" y1="18" x2={x + w - 4} y2="70" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="202" cy="12" rx="9" ry="6" transform="rotate(-38 202 12)" fill="#E2504B" stroke={INK} strokeWidth="1.2" />
      <Lines x={214} y={18} lines={fig.dropper || [{ en: 'Concentrated', ms: 'H₂SO₄' }, { en: 'H₂SO₄', ms: 'pekat' }]} tc={tc} />
      <Leader x1={x + w} y1={143} x2={x + w + 30} y2={143} />
      <Lines x={x + w + 34} y={147} lines={{ en: 'Brown ring', ms: 'Cincin perang' }} tc={tc} weight={750} fill={INK} />
      <Leader x1={x + w} y1={172} x2={x + w + 30} y2={172} />
      <Lines x={x + w + 34} y={176} lines={{ en: 'Concentrated H₂SO₄', ms: 'H₂SO₄ pekat' }} tc={tc} />
      <Leader x1={x} y1={104} x2={x - 24} y2={104} />
      <Lines x={x - 28} y={92} lines={fig.solution} tc={tc} anchor="end" />
    </Svg>
  )
}

/* ---------- 4. Row of test tubes (optional dropper + precipitate; noArrow: separate tubes, no arrow between) ----------
   item extras: strip (colour of a metal strip in the tube), layers: [upper, lower] liquid colours,
   nail: true (iron nail), coil (colour of a metal wound round the nail), spots: [colour, …] around the nail */
function Tubes({ fig, tc }) {
  const step = 120
  const W = fig.items.length * step
  return (
    <Svg w={Math.max(W, 200)} h={214}>
      {fig.items.map((it, i) => {
        const cx = (Math.max(W, 200) - W) / 2 + i * step + step / 2
        const x = cx - 16
        const topN = Array.isArray(it.top) ? it.top.length : 1
        const dropY = 22 + (topN - 1) * 14
        return (
          <g key={i}>
            {it.top && (
              <>
                <Lines x={cx} y={12} lines={it.top} tc={tc} anchor="middle" weight={700} fill={INK} />
                <line x1={cx} y1={dropY + 4} x2={cx} y2={52} stroke={INK} strokeWidth="3" strokeLinecap="round" />
                <ellipse cx={cx} cy={dropY + 2} rx="6" ry="5" fill="#E2504B" stroke={INK} strokeWidth="1" />
              </>
            )}
            <path d={tubePath(x, 56, 32, 172)} fill={GLASS} stroke={INK} strokeWidth="1.6" />
            <path d={tubeFill(x, 32, 172, 100)} fill={(it.layers && it.layers[0]) || it.liquid || '#E3EDF0'} />
            {it.layers && <path d={tubeFill(x, 32, 172, 136)} fill={it.layers[1]} />}
            {it.strip && <rect x={x + 11} y="40" width="10" height="122" rx="1.5" fill={it.strip} stroke={INK} strokeWidth="1" />}
            {it.nail && (
              <g>
                {(it.spots || []).map((c, k) => <circle key={'s' + k} cx={cx + (k % 2 ? 7 : -7)} cy={108 + k * 13} r="4.5" fill={c} opacity="0.85" />)}
                <rect x={cx - 2.5} y="70" width="5" height="88" fill="#8E979C" stroke={INK} strokeWidth="0.9" />
                <rect x={cx - 7} y="66" width="14" height="5" rx="1" fill="#8E979C" stroke={INK} strokeWidth="0.9" />
                <path d={`M${cx - 2.5} 158 L${cx} 165 L${cx + 2.5} 158`} fill="#8E979C" stroke={INK} strokeWidth="0.9" />
                {it.coil && <path d={`M${cx - 5} 112 L${cx + 5} 116 M${cx - 5} 118 L${cx + 5} 122 M${cx - 5} 124 L${cx + 5} 128 M${cx - 5} 130 L${cx + 5} 134`} stroke={it.coil} strokeWidth="3" strokeLinecap="round" />}
              </g>
            )}
            {it.ppt && (
              <>
                <path d={tubeFill(x, 32, 172, 148)} fill={it.ppt} />
                {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + 7 + k * 4.5} cy={142 - (k % 2) * 6} r="1.6" fill={it.ppt} />)}
              </>
            )}
            <Lines x={cx} y={190} lines={it.caption} tc={tc} anchor="middle" />
            {i < fig.items.length - 1 && !fig.noArrow && (
              <g>
                <line x1={cx + 26} y1={118} x2={cx + step - 30} y2={118} stroke={INK} strokeWidth="1.6" />
                <path d={`M${cx + step - 30} 113 L${cx + step - 22} 118 L${cx + step - 30} 123 Z`} fill={INK} />
              </g>
            )}
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 5. Beakers (pH meter reading or litmus strip) ---------- */
function Beakers({ fig, tc }) {
  const step = 140
  const W = fig.items.length * step
  return (
    <Svg w={W} h={206}>
      {fig.items.map((it, i) => {
        const x = i * step + 26
        return (
          <g key={i}>
            <path d={`M${x} 52 V158 Q${x} 168 ${x + 10} 168 H${x + 78} Q${x + 88} 168 ${x + 88} 158 V52`} fill={GLASS} stroke={INK} strokeWidth="1.6" />
            <path d={`M${x + 1} 92 V158 Q${x + 1} 167 ${x + 10} 167 H${x + 78} Q${x + 87} 167 ${x + 87} 158 V92 Z`} fill={it.liquid || '#EAF2F7'} />
            {it.reading && (
              <g>
                <rect x={x + 44} y="6" width="44" height="26" rx="5" fill={INK} />
                <text x={x + 66} y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#D2F46C" fontFamily="var(--font-ui)">{it.reading}</text>
                <line x1={x + 66} y1="32" x2={x + 66} y2="148" stroke={INK} strokeWidth="3" />
                <rect x={x + 62} y="140" width="8" height="12" rx="2" fill={SOFT} />
              </g>
            )}
            {it.strip && (
              <g>
                <rect x={x + 30} y="40" width="12" height="96" rx="1.5" fill={it.strip} stroke={INK} strokeWidth="1" />
                {it.stripLabel && <Lines x={x + 46} y={36} lines={it.stripLabel} tc={tc} size={10} />}
              </g>
            )}
            <Lines x={x + 44} y={186} lines={it.label} tc={tc} anchor="middle" weight={700} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 6. Observation table (like the tables in SPM Paper 2) ---------- */
function Table({ fig, tc }) {
  return (
    <table className="chemfig-table">
      <thead>
        <tr>{fig.head.map((h, i) => <th key={i}>{tc(h)}</th>)}</tr>
      </thead>
      <tbody>
        {fig.rows.map((r, i) => (
          <tr key={i}>{r.map((c, k) => <td key={k}>{fig.typeset ? <MathText prose>{tc(c)}</MathText> : tc(c)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

/* ---------- 7. Electron arrangement (atoms or ions, Bohr shells) ----------
   items: [{ sym, shells: [2, 8, 1], charge?: '+' | '2−' …, label? }], sep?: '+' | '→' between items */
function Shells({ fig, tc }) {
  const R0 = fig.items.some((it) => it.nuc) ? 22 : 15, GAP = 11
  const sizes = fig.items.map((it) => R0 + it.shells.length * GAP + (it.charge ? 12 : 4))
  const sepW = fig.sep ? 30 : 16
  const W = sizes.reduce((n, r) => n + r * 2, 0) + sepW * (fig.items.length - 1) + 8
  const H = Math.max(...sizes) * 2 + 30
  let x = 4
  return (
    <Svg w={Math.max(W, 180)} h={H}>
      {fig.items.map((it, i) => {
        const r = sizes[i]
        const cx = x + r + (Math.max(W, 180) - W) / 2
        const cy = Math.max(...sizes) + 2
        x += r * 2 + sepW
        const outer = R0 + it.shells.length * GAP
        return (
          <g key={i}>
            {it.shells.map((n, k) => {
              const rr = R0 + (k + 1) * GAP
              return (
                <g key={k}>
                  <circle cx={cx} cy={cy} r={rr} fill="none" stroke={SOFT} strokeWidth="1" />
                  {Array.from({ length: n }, (_, e) => {
                    const a = (Math.PI * 2 * e) / n - Math.PI / 2 + k * 0.35
                    return <circle key={e} cx={cx + rr * Math.cos(a)} cy={cy + rr * Math.sin(a)} r="2.7" fill={INK} />
                  })}
                </g>
              )
            })}
            <circle cx={cx} cy={cy} r={R0} fill="#E9F3D2" stroke={INK} strokeWidth="1.3" />
            {it.nuc ? (
              it.nuc.map((t, k) => (
                <text key={k} x={cx} y={cy - 2 + k * 12} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{t}</text>
              ))
            ) : (
              <text x={cx} y={cy + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{it.sym}</text>
            )}
            {it.charge && (
              <g fill="none" stroke={INK} strokeWidth="1.4">
                <path d={`M${cx - outer - 3} ${cy - outer - 2} h-5 v${outer * 2 + 4} h5`} />
                <path d={`M${cx + outer + 3} ${cy - outer - 2} h5 v${outer * 2 + 4} h-5`} />
                <text x={cx + outer + 10} y={cy - outer + 2} fontSize="12" fontWeight="800" fill={INK} stroke="none" fontFamily="var(--font-ui)">{it.charge}</text>
              </g>
            )}
            {it.label && <Lines x={cx} y={cy + outer + 20} lines={it.label} tc={tc} anchor="middle" weight={700} fill={INK} />}
            {fig.sep && i < fig.items.length - 1 && (
              <text x={cx + r + sepW / 2} y={cy + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={SOFT} fontFamily="var(--font-ui)">{fig.sep}</text>
            )}
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 8. Metallic bond: positive ions in a sea of electrons ---------- */
function Metal({ fig, tc }) {
  const cols = 5, rows = 3, step = 46, x0 = 40, y0 = 34
  const dots = []
  for (let r = 0; r < rows + 1; r++) for (let c = 0; c < cols + 1; c++) {
    dots.push([x0 - step / 2 + c * step + ((r * 13) % 17) - 3, y0 - step / 2 + r * step + ((c * 11) % 13) + 3])
  }
  return (
    <Svg w={330} h={196}>
      <rect x={x0 - 32} y={y0 - 30} width={cols * step + 18} height={rows * step + 26} rx="12" fill="#EEF5FB" />
      {dots.map(([dx, dy], i) => (
        <text key={i} x={dx} y={dy} fontSize="10" fontWeight="700" fill="#3B6FB6" fontFamily="var(--font-ui)">e⁻</text>
      ))}
      {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (
        <g key={`${r}-${c}`}>
          <circle cx={x0 + c * step} cy={y0 + r * step} r="15" fill="#F5E6C8" stroke={INK} strokeWidth="1.3" />
          <text x={x0 + c * step} y={y0 + r * step + 4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{fig.ion || '+'}</text>
        </g>
      )))}
      <Leader x1={x0 + (cols - 1) * step + 16} y1={y0} x2={268} y2={y0} />
      <Lines x={272} y={y0 + 4} lines={fig.ionLabel || 'P'} tc={tc} weight={750} fill={INK} />
      <Leader x1={x0 + (cols - 1) * step + 6} y1={y0 + step * 1.5 + 2} x2={268} y2={y0 + step * 1.5 + 2} />
      <Lines x={272} y={y0 + step * 1.5 + 6} lines={fig.seaLabel || 'Q'} tc={tc} weight={750} fill={INK} />
    </Svg>
  )
}

/* ---------- 9. Displayed organic structural formula (1 or 2 molecules) ----------
   chain: [{ c?: 'C'|'O', l?, r?, t?, b?, bond?: 1|2|3 }]  (t: '=O' draws vertical C=O double bond)
   polymer?: true draws [ ... ]ₙ repeat brackets; molecules?: [{ chain, label?, polymer? }] */
function Struct({ fig, tc }) {
  const mols = fig.molecules || [{ chain: fig.chain, label: fig.label, polymer: fig.polymer }]
  const DX = 42
  const hasTop = mols.some((m) => m.chain.some((a) => a.t))
  const hasBot = mols.some((m) => m.chain.some((a) => a.b))
  const hasLbl = mols.some((m) => m.label)
  const cy = hasTop ? 50 : 24
  const H = cy + (hasBot ? 52 : 24) + (hasLbl ? 22 : 0)
  const widths = mols.map((m) => {
    const leftPad = m.polymer ? 38 : m.chain[0]?.l ? 46 : 20
    const rEnd = m.chain[m.chain.length - 1]?.r
    const rightPad = m.polymer ? 44 : rEnd ? Math.max(50, 36 + String(rEnd).length * 9) : 20
    return leftPad + (m.chain.length - 1) * DX + rightPad
  })
  const GAP = 26
  const totalW = widths.reduce((a, b) => a + b, 0) + GAP * (mols.length - 1)
  const W = Math.max(totalW, 190)
  let xCursor = (W - totalW) / 2

  return (
    <Svg w={W} h={H}>
      {mols.map((m, mi) => {
        const leftPad = m.polymer ? 38 : m.chain[0]?.l ? 46 : 20
        const x0 = xCursor + leftPad
        const mw = widths[mi]
        const mx = xCursor + mw / 2
        xCursor += mw + GAP
        const xLast = x0 + (m.chain.length - 1) * DX
        const bTop = cy - (hasTop ? 38 : 16)
        const bBot = cy + (hasBot ? 38 : 16)
        return (
          <g key={mi}>
            {m.polymer && (
              <g stroke={INK} strokeWidth="1.5" fill="none">
                <line x1={x0 - 30} y1={cy} x2={x0 - 10} y2={cy} />
                <line x1={xLast + 10} y1={cy} x2={xLast + 30} y2={cy} />
                <path d={`M${x0 - 17} ${bTop} h-5 v${bBot - bTop} h5`} />
                <path d={`M${xLast + 17} ${bTop} h5 v${bBot - bTop} h-5`} />
                <text x={xLast + 27} y={bBot + 3} fontSize="12" fontWeight="800" fill={INK} stroke="none" fontFamily="var(--font-ui)">n</text>
              </g>
            )}
            {m.chain.map((at, i) => {
              const cx = x0 + i * DX
              const sym = at.c || 'C'
              const bond = at.bond || 1
              return (
                <g key={i}>
                  <text x={cx} y={cy + 4.5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{sym}</text>
                  {i === 0 && at.l && !m.polymer && (
                    <>
                      <line x1={cx - 23} y1={cy} x2={cx - 10} y2={cy} stroke={INK} strokeWidth="1.5" />
                      <text x={cx - 26} y={cy + 4.5} textAnchor="end" fontSize="13" fontWeight="700" fill={INK} fontFamily="var(--font-ui)">{at.l}</text>
                    </>
                  )}
                  {i === m.chain.length - 1 && at.r && !m.polymer && (
                    <>
                      <line x1={cx + 10} y1={cy} x2={cx + 23} y2={cy} stroke={INK} strokeWidth="1.5" />
                      <text x={cx + 26} y={cy + 4.5} textAnchor="start" fontSize="13" fontWeight="700" fill={INK} fontFamily="var(--font-ui)">{at.r}</text>
                    </>
                  )}
                  {i < m.chain.length - 1 && (
                    <g stroke={INK} strokeWidth="1.5">
                      {bond === 1 && <line x1={cx + 10} y1={cy} x2={cx + DX - 10} y2={cy} />}
                      {bond === 2 && (
                        <>
                          <line x1={cx + 10} y1={cy - 2.6} x2={cx + DX - 10} y2={cy - 2.6} />
                          <line x1={cx + 10} y1={cy + 2.6} x2={cx + DX - 10} y2={cy + 2.6} />
                        </>
                      )}
                      {bond === 3 && (
                        <>
                          <line x1={cx + 10} y1={cy - 4.2} x2={cx + DX - 10} y2={cy - 4.2} />
                          <line x1={cx + 10} y1={cy} x2={cx + DX - 10} y2={cy} />
                          <line x1={cx + 10} y1={cy + 4.2} x2={cx + DX - 10} y2={cy + 4.2} />
                        </>
                      )}
                    </g>
                  )}
                  {at.t && (
                    at.t === '=O' ? (
                      <>
                        <line x1={cx - 2.2} y1={cy - 10} x2={cx - 2.2} y2={cy - 24} stroke={INK} strokeWidth="1.5" />
                        <line x1={cx + 2.2} y1={cy - 10} x2={cx + 2.2} y2={cy - 24} stroke={INK} strokeWidth="1.5" />
                        <text x={cx} y={cy - 28} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">O</text>
                      </>
                    ) : (
                      <>
                        <line x1={cx} y1={cy - 10} x2={cx} y2={cy - 24} stroke={INK} strokeWidth="1.5" />
                        <text x={cx} y={cy - 28} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} fontFamily="var(--font-ui)">{at.t}</text>
                      </>
                    )
                  )}
                  {at.b && (
                    <>
                      <line x1={cx} y1={cy + 10} x2={cx} y2={cy + 24} stroke={INK} strokeWidth="1.5" />
                      <text x={cx} y={cy + 37} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} fontFamily="var(--font-ui)">{at.b}</text>
                    </>
                  )}
                </g>
              )
            })}
            {m.label && (
              <Lines x={mx} y={H - 5} lines={m.label} tc={tc} anchor="middle" weight={750} fill={INK} />
            )}
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 10. Reaction conversion flow diagram ----------
   nodes: [{ id, x, y, w?, h?, label, hi? }], edges: [{ from, to, label?, lx?, ly?, anchor? }] */
function boxEdge(n, tx, ty) {
  const dx = tx - n.x, dy = ty - n.y
  const hw = (n.w || 104) / 2 + 2, hh = (n.h || 36) / 2 + 2
  const s = Math.min(hw / (Math.abs(dx) || 1e-6), hh / (Math.abs(dy) || 1e-6))
  return [n.x + dx * s, n.y + dy * s]
}

function FlowMap({ fig, tc }) {
  const W = fig.w || 356, H = fig.h || 176
  const byId = Object.fromEntries(fig.nodes.map((n) => [n.id, n]))
  return (
    <Svg w={W} h={H}>
      {fig.edges.map((e, i) => {
        const a = byId[e.from], b = byId[e.to]
        const [x1, y1] = boxEdge(a, b.x, b.y)
        const [x2, y2] = boxEdge(b, a.x, a.y)
        const ang = Math.atan2(y2 - y1, x2 - x1)
        const ax1 = x2 - 7 * Math.cos(ang - 0.48), ay1 = y2 - 7 * Math.sin(ang - 0.48)
        const ax2 = x2 - 7 * Math.cos(ang + 0.48), ay2 = y2 - 7 * Math.sin(ang + 0.48)
        const lx = e.lx ?? (x1 + x2) / 2
        const ly = e.ly ?? (y1 + y2) / 2 - 7
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1.5" />
            <path d={`M${ax1} ${ay1} L${x2} ${y2} L${ax2} ${ay2} Z`} fill={INK} />
            {e.label && (
              <Lines x={lx} y={ly} lines={e.label} tc={tc} anchor={e.anchor || 'middle'} size={10.5} weight={750} fill={SOFT} />
            )}
          </g>
        )
      })}
      {fig.nodes.map((n) => {
        const w = n.w || 104, h = n.h || 36
        const arr = Array.isArray(n.label) ? n.label : [n.label]
        const y0 = n.y + 4 - ((arr.length - 1) * 13) / 2
        return (
          <g key={n.id}>
            <rect x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx="9" fill={n.hi ? '#E9F3D2' : '#F5F8F6'} stroke={INK} strokeWidth="1.5" />
            <Lines x={n.x} y={y0} lines={arr} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 11. Dehydration of alcohol / catalytic cracking over porcelain chips ---------- */
function Dehydrate({ fig, tc }) {
  return (
    <Svg w={356} h={210}>
      {/* horizontal boiling tube */}
      <path d="M164 56 H38 A14 14 0 0 0 38 84 H164" fill={GLASS} stroke={INK} strokeWidth="1.6" />
      {/* soaked glass wool at closed left end */}
      <rect x="27" y="58" width="28" height="24" rx="9" fill="#E3EAE6" stroke={SOFT} strokeWidth="1" strokeDasharray="2 2" />
      {/* porcelain chips / catalyst in middle */}
      <polygon points="94,82 103,72 112,82" fill="#D8C3A0" stroke={INK} strokeWidth="1.1" />
      <polygon points="108,82 118,70 127,82" fill="#E4D2B4" stroke={INK} strokeWidth="1.1" />
      <polygon points="121,82 130,73 137,82" fill="#D8C3A0" stroke={INK} strokeWidth="1.1" />
      {/* bung + delivery tube */}
      <rect x="162" y="54" width="10" height="32" rx="2" fill="#9B7B55" stroke={INK} strokeWidth="1.2" />
      <polyline points="172,70 196,70 196,172 252,172 252,158" fill="none" stroke={INK} strokeWidth="4.6" strokeLinejoin="round" />
      <polyline points="172,70 196,70 196,172 252,172 252,158" fill="none" stroke={GLASS} strokeWidth="2.2" strokeLinejoin="round" />
      {/* burner under porcelain chips */}
      <Burner cx={115} y={122} />
      <Lines x={135} y={128} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} size={10.5} />
      {/* water trough */}
      <path d="M214 128 V182 H294 V128" fill="none" stroke={INK} strokeWidth="1.6" />
      <rect x="215" y="140" width="78" height="41" fill="#DCEEF5" />
      {/* inverted gas-collection test tube */}
      <path d="M236 164 V54 A16 16 0 0 1 268 54 V164" fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <rect x="237" y="96" width="30" height="68" fill="#DCEEF5" />
      <line x1="237" y1="96" x2="267" y2="96" stroke={SOFT} strokeWidth="1" />
      {[[250, 144], [254, 128], [249, 112]].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r="2.5" fill="#fff" stroke={SOFT} strokeWidth="0.9" />
      ))}
      {/* labels */}
      <Leader x1={41} y1={56} x2={41} y2={34} />
      <Lines x={12} y={16} lines={fig.woolLabel || [{ en: 'Glass wool soaked', ms: 'Wul kaca direndam' }, { en: 'in ethanol', ms: 'dalam etanol' }]} tc={tc} size={10.5} />
      <Leader x1={115} y1={70} x2={132} y2={34} />
      <Lines x={135} y={24} lines={fig.catalystLabel || { en: 'Porcelain chips', ms: 'Serpihan porselin' }} tc={tc} size={10.5} weight={750} fill={INK} />
      <Leader x1={268} y1={72} x2={284} y2={72} />
      <Lines x={288} y={70} lines={fig.gasLabel || { en: 'Gas X', ms: 'Gas X' }} tc={tc} size={10.5} weight={750} fill={INK} />
      <Leader x1={294} y1={160} x2={306} y2={160} />
      <Lines x={310} y={164} lines={{ en: 'Water', ms: 'Air' }} tc={tc} size={10.5} />
    </Svg>
  )
}

/* ---------- Periodic table outline (SPM "Diagram shows part of the Periodic Table") ----------
   marks: [{ g: 1-18, p: 1-7, label: 'W' }], periods?: 4, shadeGroups?: [3, …, 12] */
function PTable({ fig, tc }) {
  const P = fig.periods || 4
  const C = 17, G = 1.5, X0 = 22, Y0 = 18
  const exists = (g, p) => (p === 1 ? g === 1 || g === 18 : p <= 3 ? g <= 2 || g >= 13 : true)
  const mark = (g, p) => (fig.marks || []).find((m) => m.g === g && m.p === p)
  const shade = new Set(fig.shadeGroups || [])
  const W = X0 + 18 * (C + G) + 4
  const H = Y0 + P * (C + G) + 6
  const cells = []
  for (let p = 1; p <= P; p++) {
    for (let g = 1; g <= 18; g++) {
      if (!exists(g, p)) continue
      const m = mark(g, p)
      const x = X0 + (g - 1) * (C + G)
      const y = Y0 + (p - 1) * (C + G)
      cells.push(
        <g key={g + '-' + p}>
          <rect x={x} y={y} width={C} height={C} rx="2" fill={m ? '#D2F46C' : shade.has(g) ? '#E7E1F7' : '#F3F6F4'} stroke={m ? INK : '#B9C2BD'} strokeWidth={m ? 1.3 : 0.8} />
          {m && <text x={x + C / 2} y={y + C / 2 + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{m.label}</text>}
        </g>,
      )
    }
  }
  return (
    <Svg w={W} h={H}>
      {[1, 2, 13, 14, 15, 16, 17, 18].map((g) => (
        <text key={g} x={X0 + (g - 1) * (C + G) + C / 2} y={Y0 - 5} textAnchor="middle" fontSize="8" fontWeight="700" fill={SOFT} fontFamily="var(--font-ui)">{g}</text>
      ))}
      {P >= 4 && <text x={X0 + 6.5 * (C + G) + C / 2} y={Y0 + 3 * (C + G) - 5} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={SOFT} fontFamily="var(--font-ui)">3 – 12</text>}
      {Array.from({ length: P }, (_, k) => (
        <text key={k} x={X0 - 8} y={Y0 + k * (C + G) + C / 2 + 3.5} textAnchor="middle" fontSize="8" fontWeight="700" fill={SOFT} fontFamily="var(--font-ui)">{k + 1}</text>
      ))}
      {cells}
    </Svg>
  )
}

/* ---------- 12. KSSM Energy level diagram (exothermic vs endothermic) ----------
   exo: boolean, reactants: L | string, products: L | string, dh?: L | string */
function EnergyLevel({ fig, tc }) {
  const exo = fig.exo !== false
  const yR = exo ? 54 : 134
  const yP = exo ? 134 : 54
  return (
    <Svg w={352} h={172}>
      {/* vertical Energy axis */}
      <line x1="36" y1="154" x2="36" y2="18" stroke={INK} strokeWidth="1.7" />
      <path d="M31.5 25 L36 16 L40.5 25 Z" fill={INK} />
      <Lines x={36} y={11} lines={{ en: 'Energy', ms: 'Tenaga' }} tc={tc} anchor="middle" size={11} weight={800} fill={INK} />

      {/* Reactants shelf (left) */}
      <line x1="54" y1={yR} x2="182" y2={yR} stroke={INK} strokeWidth="2" />
      <Lines x={118} y={yR - 9} lines={fig.reactants} tc={tc} anchor="middle" size={11.5} weight={750} fill={INK} />

      {/* Dashed reference across from Reactants shelf */}
      <line x1="182" y1={yR} x2="216" y2={yR} stroke={SOFT} strokeWidth="1" strokeDasharray="3 3" />

      {/* Vertical ΔH arrow */}
      {exo ? (
        <g>
          <line x1="202" y1={yR + 2} x2="202" y2={yP - 5} stroke="#C73A2B" strokeWidth="1.8" />
          <path d={`M197.5 ${yP - 9} L202 ${yP - 1} L206.5 ${yP - 9} Z`} fill="#C73A2B" />
        </g>
      ) : (
        <g>
          <line x1="202" y1={yR - 2} x2="202" y2={yP + 5} stroke="#2364AA" strokeWidth="1.8" />
          <path d={`M197.5 ${yP + 9} L202 ${yP + 1} L206.5 ${yP + 9} Z`} fill="#2364AA" />
        </g>
      )}
      {fig.dh && (
        <Lines x={210} y={(yR + yP) / 2 + 4} lines={fig.dh} tc={tc} size={11} weight={800} fill={exo ? '#C73A2B' : '#2364AA'} />
      )}

      {/* Products shelf (right) */}
      <line x1="192" y1={yP} x2="338" y2={yP} stroke={INK} strokeWidth="2" />
      <Lines x={265} y={yP + (exo ? 16 : -9)} lines={fig.products} tc={tc} anchor="middle" size={11.5} weight={750} fill={INK} />
    </Svg>
  )
}

/* ---------- 13. Polystyrene cup calorimeter (precipitation, displacement, neutralisation) ---------- */
function Calorimeter({ fig, tc }) {
  return (
    <Svg w={348} h={196}>
      {/* tapered polystyrene cup */}
      <polygon points="104,64 118,174 198,174 212,64" fill="#FAFBF8" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="108,64 121,170 195,170 208,64" fill="none" stroke="#D5DDD8" strokeWidth="1.2" strokeDasharray="3 2" />
      {/* solution inside */}
      <polygon points="113,104 121,170 195,170 203,104" fill={fig.liquid || '#DCEEF7'} />
      <line x1="113" y1="104" x2="203" y2="104" stroke={SOFT} strokeWidth="1" />
      {/* optional solid powder / precipitate at bottom */}
      {fig.solid && (
        <g>
          <polygon points="120,158 121,170 195,170 196,158" fill={fig.solid} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={131 + i * 11} cy={154 + (i % 2) * 2} r="2" fill={fig.solid} />
          ))}
        </g>
      )}
      {/* thermometer */}
      <rect x="154" y="14" width="8" height="136" rx="4" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <rect x="156.5" y="48" width="3" height="102" fill="#E0463A" />
      <circle cx="158" cy="152" r="6" fill="#E0463A" stroke={INK} strokeWidth="1.3" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <line key={k} x1="154" x2="158" y1={28 + k * 14} y2={28 + k * 14} stroke={SOFT} strokeWidth="0.9" />
      ))}

      {/* labels */}
      <Leader x1={162} y1={32} x2={224} y2={32} />
      <Lines x={228} y={36} lines={{ en: 'Thermometer', ms: 'Termometer' }} tc={tc} size={10.5} />

      <Leader x1={108} y1={84} x2={84} y2={84} />
      <Lines x={80} y={80} lines={fig.cupLabel || [{ en: 'Polystyrene', ms: 'Cawan' }, { en: 'cup', ms: 'polistirena' }]} tc={tc} anchor="end" size={10.5} weight={750} fill={INK} />

      <Leader x1={200} y1={126} x2={224} y2={126} />
      <Lines x={228} y={122} lines={fig.liquidLabel || { en: 'Aqueous solution', ms: 'Larutan akueus' }} tc={tc} size={10.5} />

      {fig.solidLabel && (
        <>
          <Leader x1={196} y1={164} x2={224} y2={164} />
          <Lines x={228} y={168} lines={fig.solidLabel} tc={tc} size={10.5} weight={750} fill={INK} />
        </>
      )}
    </Svg>
  )
}

/* ---------- 14. Heat of combustion apparatus (copper can + windshield + spirit lamp) ---------- */
function Combust({ fig, tc }) {
  return (
    <Svg w={356} h={222}>
      {/* left & right windshields */}
      <line x1="88" y1="36" x2="88" y2="206" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="232" y1="36" x2="232" y2="206" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* copper can */}
      <rect x="120" y="54" width="80" height="68" rx="3" fill="#F3D6BE" stroke="#8C4A27" strokeWidth="2" />
      {/* water in copper can */}
      <rect x="122" y="78" width="76" height="42" fill="#DCEEF7" />
      <line x1="122" y1="78" x2="198" y2="78" stroke={SOFT} strokeWidth="1" />
      {/* thermometer */}
      <rect x="156" y="10" width="7" height="96" rx="3.5" fill="#fff" stroke={INK} strokeWidth="1.3" />
      <rect x="158.2" y="38" width="2.6" height="68" fill="#E0463A" />
      <circle cx="159.5" cy="107" r="5" fill="#E0463A" stroke={INK} strokeWidth="1.2" />
      {/* flame touching base of copper can (no wire gauze!) */}
      <path d="M160 123 C151 135 152 146 160 151 C168 146 169 135 160 123 Z" fill="#F7A23B" />
      <path d="M160 133 C156 140 156 146 160 150 C164 146 164 140 160 133 Z" fill="#5B8DEF" />
      {/* wick + spirit lamp + wooden block */}
      <rect x="157" y="149" width="6" height="9" fill="#555" />
      <polygon points="138,158 130,190 190,190 182,158" fill={GLASS} stroke={INK} strokeWidth="1.5" />
      <polygon points="134,172 131,189 189,189 186,172" fill="#F6E5B8" />
      <rect x="120" y="190" width="80" height="16" rx="2" fill="#C9A276" stroke={INK} strokeWidth="1.3" />

      {/* labels */}
      <Leader x1={163} y1={22} x2={244} y2={22} />
      <Lines x={248} y={26} lines={{ en: 'Thermometer', ms: 'Termometer' }} tc={tc} size={10.5} />

      <Leader x1={88} y1={68} x2={72} y2={68} />
      <Lines x={68} y={64} lines={fig.shieldLabel || [{ en: 'Windshield', ms: 'Pengadang' }, { en: '', ms: 'angin' }]} tc={tc} anchor="end" size={10.5} weight={750} fill={INK} />

      <Leader x1={200} y1={64} x2={244} y2={64} />
      <Lines x={248} y={68} lines={fig.canLabel || { en: 'Copper can', ms: 'Bekas kuprum' }} tc={tc} size={10.5} weight={750} fill={INK} />

      <Leader x1={194} y1={98} x2={244} y2={98} />
      <Lines x={248} y={102} lines={fig.waterLabel || { en: 'Water', ms: 'Air' }} tc={tc} size={10.5} />

      <Leader x1={188} y1={178} x2={244} y2={178} />
      <Lines x={248} y={176} lines={fig.fuelLabel || [{ en: 'Spirit lamp +', ms: 'Pelita +' }, { en: 'alcohol', ms: 'alkohol' }]} tc={tc} size={10.5} weight={750} fill={INK} />
    </Svg>
  )
}

/* ---------- 15. Empirical formula experiments ----------
   setup: 'mgo' (magnesium ribbon heated in a crucible with a lid) or
          'cuo' (copper(II) oxide in a combustion tube, dry hydrogen passed over it).
   solidLabel?: overrides the label on the solid (e.g. L('Metal oxide M', 'Oksida logam M')). */
function Empirical({ fig, tc }) {
  if (fig.setup === 'cuo') {
    const solid = fig.solidLabel || { en: 'Copper(II) oxide', ms: 'Kuprum(II) oksida' }
    return (
      <Svg w={360} h={200}>
        {/* combustion tube */}
        <path d="M64 70 H300 Q312 70 312 82 V96 Q312 108 300 108 H64" fill={GLASS} stroke={INK} strokeWidth="1.6" />
        <rect x="46" y="74" width="20" height="30" rx="3" fill="#9B7B55" stroke={INK} strokeWidth="1.2" />
        <rect x="8" y="85" width="40" height="8" fill={GLASS} stroke={INK} strokeWidth="1.2" />
        {/* jet + flame at the small hole */}
        <rect x="312" y="86" width="14" height="6" fill={GLASS} stroke={INK} strokeWidth="1.1" />
        <path d="M326 89 C336 80 344 84 352 89 C344 94 336 98 326 89 Z" fill="#F7A23B" />
        <path d="M326 89 C332 85 337 87 341 89 C337 91 332 93 326 89 Z" fill="#5B8DEF" />
        {/* porcelain dish with black solid */}
        <path d="M150 96 H214 Q210 106 182 106 Q154 106 150 96 Z" fill="#fff" stroke={INK} strokeWidth="1.3" />
        <path d="M156 96 H208 Q196 90 182 90 Q168 90 156 96 Z" fill="#26231F" />
        <Burner cx={182} y={150} />
        <Lines x={204} y={168} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} />
        {/* labels */}
        <path d="M10 62 L40 62 M34 57 L40 62 L34 67" fill="none" stroke={INK} strokeWidth="1.5" />
        <Lines x={8} y={34} lines={[{ en: 'Dry hydrogen', ms: 'Gas hidrogen' }, { en: 'gas', ms: 'kering' }]} tc={tc} weight={700} fill={INK} />
        <Leader x1={182} y1={90} x2={182} y2={36} />
        <Lines x={182} y={30} lines={solid} tc={tc} anchor="middle" />
        <Leader x1={250} y1={70} x2={262} y2={50} />
        <Lines x={240} y={44} lines={{ en: 'Combustion tube', ms: 'Tiub pembakaran' }} tc={tc} />
        <Leader x1={344} y1={82} x2={344} y2={124} />
        <Lines x={356} y={138} lines={[{ en: 'Excess hydrogen', ms: 'Hidrogen berlebihan' }, { en: 'burnt', ms: 'dibakar' }]} tc={tc} anchor="end" />
      </Svg>
    )
  }
  const solid = fig.solidLabel || { en: 'Magnesium ribbon', ms: 'Pita magnesium' }
  return (
    <Svg w={340} h={214}>
      {/* lid, slightly raised */}
      <rect x="118" y="34" width="84" height="7" rx="3" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <rect x="154" y="27" width="12" height="8" rx="2" fill="#fff" stroke={INK} strokeWidth="1.2" />
      {/* crucible */}
      <path d="M124 48 H196 L186 104 Q160 112 134 104 Z" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M140 92 C146 82 154 100 160 90 C166 80 172 98 180 88" fill="none" stroke="#9BA5A0" strokeWidth="3" strokeLinecap="round" />
      {/* pipe-clay triangle + tripod */}
      <line x1="112" y1="106" x2="208" y2="106" stroke={INK} strokeWidth="2.4" />
      <line x1="120" y1="106" x2="102" y2="192" stroke={INK} strokeWidth="2.4" />
      <line x1="200" y1="106" x2="218" y2="192" stroke={INK} strokeWidth="2.4" />
      <line x1="160" y1="106" x2="160" y2="118" stroke={INK} strokeWidth="2.4" />
      <Burner cx={160} y={148} />
      <Lines x={182} y={176} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} />
      {/* labels */}
      <Leader x1={202} y1={37} x2={226} y2={30} />
      <Lines x={230} y={34} lines={{ en: 'Lid', ms: 'Penutup' }} tc={tc} />
      <Leader x1={192} y1={70} x2={226} y2={70} />
      <Lines x={230} y={74} lines={{ en: 'Crucible', ms: 'Mangkuk pijar' }} tc={tc} />
      <Leader x1={146} y1={88} x2={60} y2={50} />
      <Lines x={6} y={44} lines={solid} tc={tc} />
      <Leader x1={112} y1={106} x2={90} y2={118} />
      <Lines x={86} y={122} lines={[{ en: 'Pipe-clay', ms: 'Segi tiga' }, { en: 'triangle', ms: 'tanah liat paip' }]} tc={tc} anchor="end" />
    </Svg>
  )
}

/* ---------- 16. Rate of reaction graph ----------
   x, y: { label, max, ticks?: [numbers] }
   curves: [{ pts: [[x, y], …], label?, at?: [x, y] (label position), line?: true (straight), dash?: true }]
   tangent?: { p1: [x, y], p2: [x, y], at?: [x, y] (touch point), tri?: true (right-angled triangle) }
   guides?: [[x, y]] dashed lines down/across to the axes · hline?: { y, label } dashed level · marks?: [{ x, y, label, dx?, dy? }] */
const CURVE_INK = [INK, '#2364AA', '#C73A2B', '#7A4BC2']
const f1 = (n) => Math.round(n * 10) / 10
/** Smooth path through screen points without overshoot (monotone cubic). */
function smoothPath(P) {
  const n = P.length
  if (n < 3) return 'M' + P.map((p) => p.map(f1).join(' ')).join(' L')
  const d = []
  const m = []
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]))
  m[0] = d[0]
  m[n - 1] = d[n - 2]
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i] }
  }
  let s = `M${f1(P[0][0])} ${f1(P[0][1])}`
  for (let i = 0; i < n - 1; i++) {
    const h = (P[i + 1][0] - P[i][0]) / 3
    s += ` C${f1(P[i][0] + h)} ${f1(P[i][1] + m[i] * h)} ${f1(P[i + 1][0] - h)} ${f1(P[i + 1][1] - m[i + 1] * h)} ${f1(P[i + 1][0])} ${f1(P[i + 1][1])}`
  }
  return s
}
function RateGraph({ fig, tc }) {
  const W = fig.w || 340, H = fig.h || 226
  const x0 = 56, x1 = W - 22, y0 = 16, y1 = H - 42
  const sx = (x) => x0 + (x / fig.x.max) * (x1 - x0)
  const ymin = fig.y.min || 0
  const sy = (y) => y1 - ((y - ymin) / (fig.y.max - ymin)) * (y1 - y0)
  const pt = ([x, y]) => [sx(x), sy(y)]
  const tan = fig.tangent
  return (
    <Svg w={W} h={H}>
      {/* axes */}
      <line x1={x0} y1={y1} x2={x0} y2={y0 - 8} stroke={INK} strokeWidth="1.7" />
      <path d={`M${x0 - 4.5} ${y0 - 1} L${x0} ${y0 - 10} L${x0 + 4.5} ${y0 - 1} Z`} fill={INK} />
      <line x1={x0} y1={y1} x2={x1 + 10} y2={y1} stroke={INK} strokeWidth="1.7" />
      <path d={`M${x1 + 3} ${y1 - 4.5} L${x1 + 12} ${y1} L${x1 + 3} ${y1 + 4.5} Z`} fill={INK} />
      {(!ymin || fig.reading) && <text x={x0 - 6} y={y1 + 14} textAnchor="end" fontSize="10.5" fontWeight="700" fill={SOFT} fontFamily="var(--font-ui)">0</text>}
      {(fig.x.ticks || []).map((t) => (
        <g key={'x' + t}>
          <line x1={sx(t)} x2={sx(t)} y1={y1} y2={y1 + 4} stroke={INK} strokeWidth="1" />
          <text x={sx(t)} y={y1 + 15} textAnchor="middle" fontSize="10.5" fontWeight="650" fill={SOFT} fontFamily="var(--font-ui)">{t}</text>
        </g>
      ))}
      {(fig.y.ticks || []).map((t) => (
        <g key={'y' + t}>
          <line x1={x0 - 4} x2={x0} y1={sy(t)} y2={sy(t)} stroke={INK} strokeWidth="1" />
          <text x={x0 - 7} y={sy(t) + 3.5} textAnchor="end" fontSize="10.5" fontWeight="650" fill={SOFT} fontFamily="var(--font-ui)">{t}</text>
        </g>
      ))}
      <Lines x={(x0 + x1) / 2} y={H - 8} lines={fig.x.label} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />
      <g transform={`translate(13 ${(y0 + y1) / 2}) rotate(-90)`}>
        <Lines x={0} y={0} lines={fig.y.label} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />
      </g>

      {fig.hline && (
        <g>
          <line x1={x0} x2={x1} y1={sy(fig.hline.y)} y2={sy(fig.hline.y)} stroke={SOFT} strokeWidth="1" strokeDasharray="4 3" />
          {fig.hline.label && <Lines x={x1} y={sy(fig.hline.y) - 6} lines={fig.hline.label} tc={tc} anchor="end" size={10} />}
        </g>
      )}
      {(fig.guides || []).map(([gx, gy], i) => (
        <polyline key={'g' + i} points={`${x0},${sy(gy)} ${sx(gx)},${sy(gy)} ${sx(gx)},${y1}`} fill="none" stroke={SOFT} strokeWidth="1" strokeDasharray="3 3" />
      ))}

      {fig.curves.map((c, i) => {
        const P = c.pts.map(pt)
        const d = c.line ? 'M' + P.map((p) => p.map(f1).join(' ')).join(' L') : smoothPath(P)
        const [lx, ly] = c.at ? pt(c.at) : [P[P.length - 1][0] - 4, P[P.length - 1][1] - 8]
        return (
          <g key={'c' + i}>
            <path d={d} className={fig.trace ? 'wt-curve' : undefined} pathLength={fig.trace ? 1 : undefined} fill="none" stroke={c.color || CURVE_INK[i % 4]} strokeWidth="2.2" strokeDasharray={c.dash ? '6 4' : undefined} strokeLinecap="round" />
            {c.label && <Lines x={lx} y={ly} lines={c.label} tc={tc} anchor={c.at ? 'middle' : 'end'} size={11} weight={800} fill={c.color || CURVE_INK[i % 4]} />}
          </g>
        )
      })}

      {fig.trace && fig.reading && (
        <g stroke="#087252" strokeWidth="2.5" fill="none">
          <path className="wt-up" pathLength="1" d={`M${sx(fig.reading[0])} ${y1} V${sy(fig.reading[1])}`} />
          <path className="wt-across" pathLength="1" d={`M${sx(fig.reading[0])} ${sy(fig.reading[1])} H${x0}`} />
          <circle className="wt-point" cx={sx(fig.reading[0])} cy={sy(fig.reading[1])} r="7" fill="var(--lime)" />
        </g>
      )}
      {tan && (
        <g>
          {tan.tri && (
            <polyline points={`${sx(tan.p1[0])},${sy(tan.p1[1])} ${sx(tan.p2[0])},${sy(tan.p1[1])} ${sx(tan.p2[0])},${sy(tan.p2[1])}`} fill="none" stroke="#2364AA" strokeWidth="1.2" strokeDasharray="4 3" />
          )}
          <line x1={sx(tan.p1[0])} y1={sy(tan.p1[1])} x2={sx(tan.p2[0])} y2={sy(tan.p2[1])} stroke="#C73A2B" strokeWidth="1.6" />
          {tan.at && <circle cx={sx(tan.at[0])} cy={sy(tan.at[1])} r="3.4" fill="#C73A2B" />}
          {tan.label && <Lines x={sx(tan.p2[0]) + 4} y={sy(tan.p2[1]) + 4} lines={tan.label} tc={tc} size={10.5} weight={750} fill="#C73A2B" />}
        </g>
      )}
      {(fig.marks || []).map((m, i) => (
        <g key={'m' + i}>
          <circle cx={sx(m.x)} cy={sy(m.y)} r="3.4" fill={INK} />
          <Lines x={sx(m.x) + (m.dx ?? 7)} y={sy(m.y) + (m.dy ?? -6)} lines={m.label} tc={tc} size={11} weight={800} fill={INK} />
        </g>
      ))}
    </Svg>
  )
}

/* ---------- 17. Rate of reaction apparatus ----------
   setup: 'burette' (gas over water into an inverted burette) | 'syringe' (gas syringe)
        | 'balance' (flask with cotton wool on an electronic balance) | 'xmark' (flask over a mark X on white paper)
   liquid: label of the solution · solid?: label of the solid · powder?: true · cloudy?: true · reading?: '205.40 g' */
function Flask({ cx, top, base, liquidTop, fill, solid, powder }) {
  const neck = top + 26
  const xAt = (y) => 8 + 36 * ((y - neck) / (base - neck))
  return (
    <g>
      <path d={`M${cx - 8} ${top} V${neck} L${cx - 44} ${base} H${cx + 44} L${cx + 8} ${neck} V${top}`} fill={GLASS} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={`M${cx - xAt(liquidTop) + 1} ${liquidTop} L${cx - 43} ${base - 1} H${cx + 43} L${cx + xAt(liquidTop) - 1} ${liquidTop} Z`} fill={fill} />
      {solid && (powder
        ? Array.from({ length: 22 }, (_, i) => <circle key={i} cx={cx - 30 + (i * 2.9)} cy={base - 3 - (i % 3) * 2} r="1.6" fill="#8E8A80" />)
        : [[-24, 0], [-8, -2], [8, 0], [22, -1], [0, -9]].map(([dx, dy], i) => (
          <path key={i} d={`M${cx + dx - 6} ${base - 2 + dy} l3 -7 h7 l3 7 Z`} fill="#E9E5DA" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
        )))}
    </g>
  )
}
function RateApp({ fig, tc }) {
  const setup = fig.setup || 'burette'
  const liquid = fig.cloudy ? '#F4EBB5' : fig.liquidColor || '#E3EDF0'
  const flaskLabels = (cx, base) => (
    <g>
      {fig.liquid && (
        <>
          <Leader x1={cx - 30} y1={base - 20} x2={cx - 52} y2={base - 44} />
          <Lines x={cx - 54} y={base - 62} lines={fig.liquid} tc={tc} anchor="end" />
        </>
      )}
      {fig.solid && (
        <>
          <Leader x1={cx + 20} y1={base - 5} x2={cx + 56} y2={base + 12} />
          <Lines x={cx + 60} y={base + 16} lines={fig.solid} tc={tc} />
        </>
      )}
    </g>
  )
  if (setup === 'syringe') {
    const cx = 140, top = 74, base = 172
    return (
      <Svg w={400} h={214}>
        <Flask cx={cx} top={top} base={base} liquidTop={132} fill={liquid} solid={fig.solid} powder={fig.powder} />
        <rect x={cx - 11} y={top - 12} width="22" height="14" rx="2" fill="#9B7B55" stroke={INK} strokeWidth="1.2" />
        <polyline points={`${cx},${top - 12} ${cx},40 ${200},40`} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <polyline points={`${cx},${top - 12} ${cx},40 ${200},40`} fill="none" stroke={GLASS} strokeWidth="2.4" strokeLinejoin="round" />
        {/* gas syringe */}
        <rect x="200" y="28" width="140" height="24" rx="3" fill={GLASS} stroke={INK} strokeWidth="1.6" />
        <rect x="201" y="29" width="62" height="22" fill="#FFFFFF" />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={210 + i * 10} x2={210 + i * 10} y1="28" y2={i % 5 === 0 ? 37 : 33} stroke={SOFT} strokeWidth="0.8" />)}
        <rect x="263" y="30" width="6" height="20" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
        <line x1="269" y1="40" x2="372" y2="40" stroke={INK} strokeWidth="3" />
        <rect x="372" y="30" width="6" height="20" rx="1.5" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
        <Leader x1={300} y1={52} x2={300} y2={74} />
        <Lines x={300} y={88} lines={{ en: 'Gas syringe', ms: 'Picagari gas' }} tc={tc} anchor="middle" weight={750} fill={INK} />
        {flaskLabels(cx, base)}
      </Svg>
    )
  }
  if (setup === 'balance') {
    const cx = 130, top = 46, base = 150
    return (
      <Svg w={360} h={212}>
        <Flask cx={cx} top={top} base={base} liquidTop={106} fill={liquid} solid={fig.solid} powder={fig.powder} />
        {[[-6, -6], [3, -9], [8, -3], [-2, -1]].map(([dx, dy], i) => <circle key={i} cx={cx + dx} cy={top + dy} r="6" fill="#FFFFFF" stroke="#B7BEBA" strokeWidth="1" />)}
        <rect x={cx - 74} y={base} width="148" height="34" rx="4" fill="#D9DDD8" stroke={INK} strokeWidth="1.5" />
        <rect x={cx - 34} y={base + 8} width="68" height="19" rx="3" fill={INK} />
        <text x={cx} y={base + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill="#D2F46C" fontFamily="var(--font-ui)">{fig.reading || '000.00 g'}</text>
        <Leader x1={cx + 12} y1={top - 8} x2={cx + 54} y2={top - 22} />
        <Lines x={cx + 58} y={top - 18} lines={{ en: 'Cotton wool', ms: 'Kapas' }} tc={tc} weight={750} fill={INK} />
        <Leader x1={cx + 74} y1={base + 18} x2={cx + 96} y2={base + 18} />
        <Lines x={cx + 100} y={base + 16} lines={[{ en: 'Electronic', ms: 'Penimbang' }, { en: 'balance', ms: 'elektronik' }]} tc={tc} />
        {fig.liquid && (
          <>
            <Leader x1={cx - 30} y1={base - 20} x2={cx - 52} y2={base - 44} />
            <Lines x={cx - 54} y={base - 62} lines={fig.liquid} tc={tc} anchor="end" />
          </>
        )}
        {fig.solid && (
          <>
            <Leader x1={cx + 24} y1={base - 6} x2={cx + 56} y2={base - 40} />
            <Lines x={cx + 60} y={base - 44} lines={fig.solid} tc={tc} />
          </>
        )}
      </Svg>
    )
  }
  if (setup === 'xmark') {
    const cx = 150, top = 56, base = 160
    return (
      <Svg w={380} h={208}>
        {/* white paper with the mark X, drawn in perspective */}
        <path d="M58 150 L262 150 L288 194 L32 194 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
        <Flask cx={cx} top={top} base={base + 8} liquidTop={118} fill={liquid} />
        <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity={fig.cloudy ? 0.25 : 0.9}>
          <line x1={cx - 8} y1={174} x2={cx + 8} y2={186} />
          <line x1={cx + 8} y1={174} x2={cx - 8} y2={186} />
        </g>
        {/* eye looking down */}
        <path d={`M${cx - 16} 18 Q${cx} 4 ${cx + 16} 18 Q${cx} 30 ${cx - 16} 18 Z`} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
        <circle cx={cx} cy={18} r="5" fill={INK} />
        <line x1={cx} y1={32} x2={cx} y2={52} stroke={SOFT} strokeWidth="1.2" strokeDasharray="3 3" />
        <path d={`M${cx - 4} 46 L${cx} 54 L${cx + 4} 46`} fill="none" stroke={SOFT} strokeWidth="1.2" />
        <Leader x1={cx + 14} y1={180} x2={298} y2={180} />
        <Lines x={302} y={176} lines={[{ en: 'Mark X on', ms: 'Tanda X pada' }, { en: 'white paper', ms: 'kertas putih' }]} tc={tc} />
        {fig.liquid && (
          <>
            <Leader x1={cx - 26} y1={144} x2={44} y2={96} />
            <Lines x={6} y={70} lines={fig.liquid} tc={tc} />
          </>
        )}
      </Svg>
    )
  }
  /* burette over water */
  const cx = 100, top = 76, base = 176
  const tube = `${cx},${top - 12} ${cx},30 214,30 214,200 246,200 246,186`
  return (
    <Svg w={392} h={232}>
      <Flask cx={cx} top={top} base={base} liquidTop={134} fill={liquid} solid={fig.solid} powder={fig.powder} />
      <rect x={cx - 11} y={top - 12} width="22" height="14" rx="2" fill="#9B7B55" stroke={INK} strokeWidth="1.2" />
      {/* basin of water */}
      <path d="M190 124 V210 Q190 216 196 216 H330 Q336 216 336 210 V124" fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <rect x="191" y="146" width="144" height="69" fill="#DCEBF4" />
      {/* inverted burette */}
      <rect x="238" y="14" width="16" height="174" fill={GLASS} stroke={INK} strokeWidth="1.5" />
      <rect x="239" y="64" width="14" height="123" fill="#DCEBF4" />
      <rect x="240" y="6" width="12" height="9" rx="2" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={254} x2={254 - (i % 5 === 0 ? 8 : 5)} y1={24 + i * 11} y2={24 + i * 11} stroke={SOFT} strokeWidth="0.8" />)}
      {/* retort stand + clamp */}
      <line x1="372" y1="14" x2="372" y2="222" stroke={INK} strokeWidth="3" />
      <rect x="350" y="220" width="40" height="7" rx="2" fill="#C3C9C4" stroke={INK} strokeWidth="1.2" />
      <line x1="254" y1="52" x2="372" y2="52" stroke={INK} strokeWidth="2.4" />
      <rect x="234" y="46" width="24" height="12" rx="2" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* delivery tube */}
      <polyline points={tube} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <polyline points={tube} fill="none" stroke={GLASS} strokeWidth="2.4" strokeLinejoin="round" />
      {[[246, 176], [243, 160], [248, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#fff" stroke={SOFT} strokeWidth="1" />)}
      {/* labels */}
      <Leader x1={254} y1={28} x2={290} y2={22} />
      <Lines x={294} y={20} lines={fig.gas || { en: 'Gas', ms: 'Gas' }} tc={tc} weight={750} fill={INK} />
      <Leader x1={254} y1={100} x2={290} y2={100} />
      <Lines x={294} y={104} lines={{ en: 'Burette', ms: 'Buret' }} tc={tc} />
      <Leader x1={320} y1={190} x2={344} y2={160} />
      <Lines x={346} y={150} lines={{ en: 'Water', ms: 'Air' }} tc={tc} anchor="end" />
      {fig.liquid && (
        <>
          <Leader x1={cx - 24} y1={160} x2={24} y2={110} />
          <Lines x={6} y={86} lines={fig.liquid} tc={tc} />
        </>
      )}
      {fig.solid && (
        <>
          <Leader x1={cx + 20} y1={170} x2={cx + 40} y2={196} />
          <Lines x={cx + 2} y={212} lines={fig.solid} tc={tc} />
        </>
      )}
    </Svg>
  )
}

/* ---------- 18. Energy profile diagram (with E_a, optional catalyst path) ----------
   exo: boolean · reactants, products: labels · cat?: true draws the catalysed (dashed, lower) hump
   arrows?: [{ kind: 'ea' | 'eacat' | 'dh' | 'top' | 'base', label? }] — default: Eₐ (+ Eₐ′ with cat) (+ ΔH if dh)
   dh?: label for the ΔH arrow when arrows are not given */
function EnergyProfile({ fig, tc }) {
  const exo = fig.exo !== false
  const yR = exo ? 112 : 160, yP = exo ? 160 : 112, yPk = 40, yCat = 82, base = 190, px = 176, end = 360
  const hump = (peak) => `M52 ${yR} H112 C144 ${yR} 150 ${peak} ${px} ${peak} C202 ${peak} 208 ${yP} 240 ${yP} H${end}`
  const arrows = fig.arrows || [{ kind: 'ea' }, ...(fig.cat ? [{ kind: 'eacat' }] : []), ...(fig.dh ? [{ kind: 'dh', label: fig.dh }] : [])]
  /* Eₐ arrows stand on the reactants shelf, left of the hump, with the peak level dashed across to them. */
  const spec = {
    ea: { x: 96, from: yR, to: yPk, text: 'Eₐ', dash: [[90, yPk, px, yPk]], anchor: 'start', dx: 6 },
    eacat: { x: 70, from: yR, to: yCat, text: 'Eₐ′', dash: [[64, yCat, px, yCat]], anchor: 'end', dx: -6 },
    dh: { x: 256, from: yR, to: yP, text: 'ΔH', dash: [[112, yR, 264, yR]], anchor: 'start', dx: 7 },
    top: { x: 352, from: yP, to: yPk, text: '', dash: [[px, yPk, end, yPk]], anchor: 'end', dx: -6 },
    base: { x: px, from: base, to: yPk, text: '', dash: [], anchor: 'start', dx: 6 },
  }
  const arrow = (x, from, to, color) => {
    const up = to < from
    return (
      <g>
        <line x1={x} y1={from} x2={x} y2={to + (up ? 3 : -3)} stroke={color} strokeWidth="1.6" />
        <path d={up ? `M${x - 4} ${to + 8} L${x} ${to} L${x + 4} ${to + 8} Z` : `M${x - 4} ${to - 8} L${x} ${to} L${x + 4} ${to - 8} Z`} fill={color} />
        <path d={up ? `M${x - 4} ${from - 8} L${x} ${from} L${x + 4} ${from - 8}` : `M${x - 4} ${from + 8} L${x} ${from} L${x + 4} ${from + 8}`} fill="none" stroke={color} strokeWidth="1.4" />
      </g>
    )
  }
  return (
    <Svg w={376} h={214}>
      <line x1="36" y1={base} x2="36" y2="14" stroke={INK} strokeWidth="1.7" />
      <path d="M31.5 21 L36 12 L40.5 21 Z" fill={INK} />
      <line x1="36" y1={base} x2="364" y2={base} stroke={INK} strokeWidth="1.7" />
      <path d={`M357 ${base - 4.5} L366 ${base} L357 ${base + 4.5} Z`} fill={INK} />
      <g transform={`translate(22 ${(base + 14) / 2}) rotate(-90)`}>
        <Lines x={0} y={0} lines={{ en: 'Energy', ms: 'Tenaga' }} tc={tc} anchor="middle" size={11} weight={800} fill={INK} />
      </g>
      <Lines x={190} y={base + 16} lines={{ en: 'Reaction path', ms: 'Lintasan tindak balas' }} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />

      <path d={hump(yPk)} fill="none" stroke={INK} strokeWidth="2.2" />
      {fig.cat && <path d={hump(yCat)} fill="none" stroke="#2364AA" strokeWidth="2" strokeDasharray="6 4" />}

      <Lines x={88} y={yR + 16} lines={fig.reactants} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />
      <Lines x={exo ? 300 : 292} y={yP + (exo ? 16 : -8)} lines={fig.products} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />

      {arrows.map((a, i) => {
        const s = spec[a.kind]
        const color = a.kind === 'eacat' ? '#2364AA' : a.kind === 'dh' ? '#C73A2B' : INK
        const txt = a.label || s.text
        return (
          <g key={i}>
            {s.dash.map(([xa, ya, xb, yb], k) => <line key={k} x1={xa} y1={ya} x2={xb} y2={yb} stroke={SOFT} strokeWidth="1" strokeDasharray="3 3" />)}
            {arrow(s.x, s.from, s.to, color)}
            {txt && <Lines x={s.x + s.dx} y={(s.from + s.to) / 2 + 4} lines={txt} tc={tc} anchor={s.anchor} size={11.5} weight={800} fill={color} />}
          </g>
        )
      })}
      {fig.cat && !fig.arrows?.length && (
        <Lines x={214} y={72} lines={{ en: 'With catalyst', ms: 'Dengan mangkin' }} tc={tc} size={10} weight={700} fill="#2364AA" />
      )}
    </Svg>
  )
}

/* ---------- 19. Particle boxes (collision theory) ----------
   items: [{ label, n: number of particles, speed?: 'slow' | 'fast', lump?: 'big' | 'small' }] */
function Particles({ fig, tc }) {
  const BW = 132, BH = 112, GAP = 26
  const W = fig.items.length * BW + (fig.items.length - 1) * GAP + 8
  const rnd = (s) => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
  return (
    <Svg w={W} h={BH + 40}>
      {fig.items.map((it, b) => {
        const ox = 4 + b * (BW + GAP)
        const cells = []
        for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) cells.push([c, r])
        const order = cells.map((cell, i) => [rnd(i * 7.3 + b * 3.1 + it.n), cell]).sort((p, q) => p[0] - q[0]).map((p) => p[1])
        const lumpBox = it.lump === 'big' ? [[ox + BW / 2 - 22, 4 + BH / 2 - 22, 44]] : it.lump === 'small' ? [[ox + 28, 28, 18], [ox + 86, 24, 18], [ox + 30, 72, 18], [ox + 88, 70, 18]] : []
        const free = order.filter(([c, r]) => {
          const x = ox + 12 + c * 18, y = 16 + r * 20
          return !lumpBox.some(([lx, ly, s]) => x > lx - 8 && x < lx + s + 8 && y > ly - 8 && y < ly + s + 8)
        })
        const len = it.speed === 'fast' ? 13 : it.speed === 'slow' ? 6 : 0
        return (
          <g key={b}>
            <rect x={ox} y="4" width={BW} height={BH} rx="6" fill="#FBFCFA" stroke={INK} strokeWidth="1.5" />
            {lumpBox.map(([x, y, s], k) => <rect key={'l' + k} x={x} y={y} width={s} height={s} rx="2" fill="#F6B8C8" stroke={INK} strokeWidth="1.1" />)}
            {free.slice(0, it.n).map(([c, r], k) => {
              const x = ox + 12 + c * 18 + (rnd(k + b * 11) - 0.5) * 6
              const y = 16 + r * 20 + (rnd(k * 3 + b) - 0.5) * 6
              const a = rnd(k * 5.7 + b * 2) * Math.PI * 2
              return (
                <g key={k}>
                  {len > 0 && <line x1={x} y1={y} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke={SOFT} strokeWidth="1.2" />}
                  <circle cx={x} cy={y} r="5" fill="#7BC47F" stroke={INK} strokeWidth="1" />
                </g>
              )
            })}
            <Lines x={ox + BW / 2} y={BH + 24} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 21. Particle arrangement (states of matter, kinds of particle) ----------
   items: [{ show: 'solid' | 'liquid' | 'gas' | 'atoms' | 'molecules' | 'water' | 'ions', label }]
   arrows: optional labels for arrows between the boxes (one fewer than items). */
const SCAT = [[24, 26], [72, 20], [102, 46], [44, 56], [86, 80], [22, 88], [58, 94]]
function States({ fig, tc }) {
  const BW = 120, BH = 104, GAP = fig.arrows ? 64 : 22
  const n = fig.items.length
  const W = n * BW + (n - 1) * GAP + 8
  const rnd = (k) => { const v = Math.sin(k * 91.7 + 47.3) * 43758.5453; return v - Math.floor(v) }
  const ball = (x, y, r, fill, key, txt) => (
    <g key={key}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth="1" />
      {txt && <text x={x} y={y + 3.2} textAnchor="middle" fontSize="9" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{txt}</text>}
    </g>
  )
  const draw = (show, ox, b) => {
    const out = []
    if (show === 'solid' || show === 'atoms' || show === 'ions') {
      for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
        const x = ox + 15 + c * 18, y = 20 + r * 18
        if (show === 'ions') {
          const plus = (r + c) % 2 === 0
          out.push(ball(x, y, plus ? 5.5 : 7.6, plus ? '#C9B6F2' : '#9ED39F', r + '-' + c, plus ? '+' : '−'))
        } else out.push(ball(x, y, 8, show === 'atoms' ? '#E8B04B' : '#7BC47F', r + '-' + c))
      }
    } else if (show === 'liquid') {
      let k = 0
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
        k++
        if ([3, 10, 17].includes(k)) continue
        out.push(ball(ox + 15 + c * 18 + (rnd(k + b) - 0.5) * 5, 44 + r * 18 + (rnd(k * 3 + b) - 0.5) * 5, 7.5, '#7BC47F', k))
      }
    } else if (show === 'gas') {
      SCAT.forEach(([x, y], k) => {
        const a = rnd(k * 5 + b) * Math.PI * 2
        out.push(
          <g key={k}>
            <line x1={ox + x} y1={y + 4} x2={ox + x + Math.cos(a) * 16} y2={y + 4 + Math.sin(a) * 16} stroke={SOFT} strokeWidth="1.2" />
            {ball(ox + x, y + 4, 7.5, '#7BC47F', 'b')}
          </g>,
        )
      })
    } else if (show === 'molecules') {
      SCAT.slice(0, 6).forEach(([x, y], k) => {
        const a = rnd(k * 7 + b) * Math.PI
        const dx = Math.cos(a) * 5.5, dy = Math.sin(a) * 5.5
        out.push(<g key={k}>{ball(ox + x - dx, y + 4 - dy, 6.5, '#F28B82', 'p')}{ball(ox + x + dx, y + 4 + dy, 6.5, '#F28B82', 'q')}</g>)
      })
    } else if (show === 'water') {
      SCAT.slice(0, 6).forEach(([x, y], k) => {
        const a = rnd(k * 7 + b) * Math.PI * 2
        out.push(
          <g key={k}>
            {ball(ox + x + Math.cos(a) * 8, y + 4 + Math.sin(a) * 8, 4.5, '#FFFFFF', 'h1')}
            {ball(ox + x + Math.cos(a + 1.85) * 8, y + 4 + Math.sin(a + 1.85) * 8, 4.5, '#FFFFFF', 'h2')}
            {ball(ox + x, y + 4, 7, '#F28B82', 'o')}
          </g>,
        )
      })
    }
    return out
  }
  return (
    <Svg w={W} h={BH + 44}>
      {fig.items.map((it, b) => {
        const ox = 4 + b * (BW + GAP)
        return (
          <g key={b}>
            <rect x={ox} y="4" width={BW} height={BH} rx="6" fill="#FBFCFA" stroke={INK} strokeWidth="1.5" />
            {draw(it.show, ox, b)}
            <Lines x={ox + BW / 2} y={BH + 24} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
            {fig.arrows && b < n - 1 && (
              <g>
                <line x1={ox + BW + 8} y1={56} x2={ox + BW + GAP - 12} y2={56} stroke={INK} strokeWidth="1.6" />
                <path d={`M${ox + BW + GAP - 14} 51 L${ox + BW + GAP - 6} 56 L${ox + BW + GAP - 14} 61 Z`} fill={INK} />
                {fig.arrows[b] && <Lines x={ox + BW + GAP / 2} y={44} lines={fig.arrows[b]} tc={tc} anchor="middle" size={10.5} weight={750} fill={INK} />}
              </g>
            )}
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 22. Atomic models: Dalton, Thomson, Rutherford, Bohr, Chadwick ----------
   items: [{ model: 'dalton' | 'thomson' | 'rutherford' | 'bohr' | 'chadwick', label }] */
function AtomModel({ fig, tc }) {
  const BW = 116, n = fig.items.length
  const e = (x, y, k) => <circle key={'e' + k} cx={x} cy={y} r="3.2" fill="#2364AA" />
  const plus = (x, y, k, size = 11) => <text key={'p' + k} x={x} y={y + size / 3} textAnchor="middle" fontSize={size} fontWeight="800" fill="#C73A2B" fontFamily="var(--font-ui)">+</text>
  const orbit = (cx, cy, r, count, rot, key) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={SOFT} strokeWidth="1" />
      {Array.from({ length: count }, (_, k) => {
        const a = (Math.PI * 2 * k) / count + rot
        return e(cx + r * Math.cos(a), cy + r * Math.sin(a), key + k)
      })}
    </g>
  )
  const model = (m, cx, cy) => {
    if (m === 'dalton') return (
      <g>
        <circle cx={cx} cy={cy} r="34" fill="#AFC3D9" stroke={INK} strokeWidth="1.4" />
        <ellipse cx={cx - 11} cy={cy - 12} rx="10" ry="6" fill="#FFFFFF" opacity="0.6" />
      </g>
    )
    if (m === 'thomson') return (
      <g>
        <circle cx={cx} cy={cy} r="38" fill="#FDE7CF" stroke={INK} strokeWidth="1.4" />
        {[[-18, -20], [10, -26], [24, -4], [-26, 6], [2, 4], [-8, 24], [18, 20]].map(([x, y], k) => plus(cx + x, cy + y, k))}
        {[[-4, -16], [-16, -4], [14, 6], [6, -10], [-14, 16], [6, 22], [26, -18]].map(([x, y], k) => e(cx + x, cy + y, k))}
      </g>
    )
    if (m === 'rutherford') return (
      <g>
        <circle cx={cx} cy={cy} r="38" fill="none" stroke={SOFT} strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r="8" fill="#F6C14B" stroke={INK} strokeWidth="1.2" />
        {plus(cx, cy, 'n', 12)}
        {[[-24, -18], [20, -26], [30, 8], [-30, 12], [4, 30], [-10, -32]].map(([x, y], k) => e(cx + x, cy + y, k))}
      </g>
    )
    if (m === 'bohr') return (
      <g>
        {orbit(cx, cy, 22, 2, 0.4, 'a')}
        {orbit(cx, cy, 38, 6, 0.2, 'b')}
        <circle cx={cx} cy={cy} r="9" fill="#F6C14B" stroke={INK} strokeWidth="1.2" />
        {plus(cx, cy, 'n', 12)}
      </g>
    )
    return (
      <g>
        {orbit(cx, cy, 24, 2, 0.4, 'a')}
        {orbit(cx, cy, 39, 6, 0.2, 'b')}
        <circle cx={cx} cy={cy} r="13" fill="#FFF6DC" stroke={INK} strokeWidth="1.2" />
        {[[-5, -5, 1], [5, -5, 0], [-5, 5, 0], [5, 5, 1], [0, 0, 1]].map(([x, y, p], k) => (
          <circle key={'n' + k} cx={cx + x} cy={cy + y} r="4" fill={p ? '#F28B82' : '#B9C1BC'} stroke={INK} strokeWidth="0.8" />
        ))}
      </g>
    )
  }
  return (
    <Svg w={n * BW + 8} h={150}>
      {fig.items.map((it, i) => {
        const cx = 4 + i * BW + BW / 2
        return (
          <g key={i}>
            {model(it.model, cx, 56)}
            <Lines x={cx} y={118} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 23. Melting / freezing point apparatus (Activity 2.2) ----------
   setup: 'heat' (boiling tube in a water bath) | 'cool' (boiling tube in a conical flask)
   substance: label; liquid: true draws the substance as a liquid. */
function MeltApp({ fig, tc }) {
  const cool = fig.setup === 'cool'
  const tx = 96, tw = 30, top = 34, bottom = cool ? 176 : 156
  const subTop = bottom - 46
  const sub = fig.substance || { en: 'Naphthalene, C₁₀H₈', ms: 'Naftalena, C₁₀H₈' }
  return (
    <Svg w={340} h={254}>
      {/* retort stand and clamp */}
      <rect x="22" y="12" width="6" height="232" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
      <rect x="8" y="242" width="70" height="8" rx="2" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
      <rect x="28" y="56" width={tx - 26} height="6" fill="#C3C9C4" stroke={INK} strokeWidth="1.1" />
      {cool ? (
        <path d={`M${tx - 4} 92 V112 L48 214 Q46 222 56 222 H${tx + tw + 74 - 10} Q${tx + tw + 76} 222 ${tx + tw + 74} 214 L${tx + tw + 4} 112 V92`} fill={GLASS} stroke={INK} strokeWidth="1.6" />
      ) : (
        <g>
          <path d="M58 92 V178 Q58 184 64 184 H158 Q164 184 164 178 V92" fill={GLASS} stroke={INK} strokeWidth="1.6" />
          <path d="M59.5 110 V178 Q59.5 182.5 64 182.5 H158 Q162.5 182.5 162.5 178 V110 Z" fill="#CFE6F5" />
          <rect x="46" y="185" width="130" height="4" fill="#8A928D" />
          <path d="M54 189 L40 244 M168 189 L182 244 M111 189 V200" stroke={INK} strokeWidth="2.4" fill="none" />
          <Burner cx={111} y={214} />
          <Lines x={190} y={232} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} />
        </g>
      )}
      {/* boiling tube with the substance */}
      <path d={tubePath(tx, top, tw, bottom)} fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <path d={tubeFill(tx, tw, bottom, subTop)} fill={fig.liquid ? '#F4F1E4' : '#FFFFFF'} stroke="#B7BEBA" strokeWidth="0.8" />
      {!fig.liquid && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={tx + 6 + (i % 4) * 6} cy={subTop + 10 + Math.floor(i / 4) * 12} r="1.3" fill="rgba(0,0,0,.2)" />)}
      {/* thermometer */}
      <rect x={tx + tw / 2 - 3} y="6" width="6" height={bottom - 20} rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.1" />
      <line x1={tx + tw / 2} y1={bottom - 70} x2={tx + tw / 2} y2={bottom - 14} stroke="#C73A2B" strokeWidth="2" />
      <circle cx={tx + tw / 2} cy={bottom - 12} r="4" fill="#C73A2B" />
      {/* labels */}
      <Leader x1={tx + tw / 2 + 4} y1={22} x2={208} y2={22} />
      <Lines x={212} y={26} lines={{ en: 'Thermometer', ms: 'Termometer' }} tc={tc} />
      <Leader x1={tx + tw} y1={74} x2={208} y2={74} />
      <Lines x={212} y={78} lines={{ en: 'Boiling tube', ms: 'Tabung didih' }} tc={tc} />
      <Leader x1={tx + tw - 2} y1={subTop + 22} x2={208} y2={subTop + 22} />
      <Lines x={212} y={subTop + 26} lines={sub} tc={tc} />
      {cool ? (
        <>
          <Leader x1={tx + tw + 50} y1={190} x2={208} y2={190} />
          <Lines x={212} y={194} lines={{ en: 'Conical flask', ms: 'Kelalang kon' }} tc={tc} />
        </>
      ) : (
        <>
          <Leader x1={164} y1={168} x2={208} y2={168} />
          <Lines x={212} y={172} lines={{ en: 'Water', ms: 'Air' }} tc={tc} />
        </>
      )}
    </Svg>
  )
}

/* ---------- 24. Standard representation of atoms: nucleon number over proton number ----------
   items: [{ A, Z, sym, label? }] */
function Nuclide({ fig, tc }) {
  const BW = 92, n = fig.items.length
  const anyLabel = fig.items.some((it) => it.label)
  return (
    <Svg w={n * BW + 8} h={anyLabel ? 84 : 62}>
      {fig.items.map((it, i) => {
        const cx = 4 + i * BW + BW / 2
        return (
          <g key={i} fontFamily="var(--font-ui)" fill={INK}>
            <text x={cx - 8} y={22} textAnchor="end" fontSize="14" fontWeight="750">{it.A}</text>
            <text x={cx - 8} y={52} textAnchor="end" fontSize="14" fontWeight="750">{it.Z}</text>
            <text x={cx - 4} y={46} fontSize="32" fontWeight="800">{it.sym}</text>
            {it.label && <Lines x={cx} y={76} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />}
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 25. Chemical (voltaic) cell ----------
   setup: 'simple' (two metals in one electrolyte) | 'daniell' (two half-cells + salt bridge)
   left / right: { metal, solution?, color? }, solution (simple only), meter: 'V' | 'G', electrons: 'lr' | 'rl' */
function VoltCell({ fig, tc }) {
  const dan = fig.setup === 'daniell'
  const L0 = fig.left, R0 = fig.right
  const ex = dan ? [84, 276] : [146, 214]
  const top = 70, bot = 180
  const beaker = (x0, x1, fill, k) => (
    <g key={'b' + k}>
      <path d={`M${x0} 96 V196 Q${x0} 204 ${x0 + 8} 204 H${x1 - 8} Q${x1} 204 ${x1} 196 V96`} fill={GLASS} stroke={INK} strokeWidth="1.6" />
      <path d={`M${x0 + 1.5} 118 V196 Q${x0 + 1.5} 202.5 ${x0 + 8} 202.5 H${x1 - 8} Q${x1 - 1.5} 202.5 ${x1 - 1.5} 196 V118 Z`} fill={fill || '#DCEBF5'} />
    </g>
  )
  const arrow = fig.electrons && (
    <g>
      <text x={fig.electrons === 'lr' ? 122 : 238} y={30} textAnchor="middle" fontSize="11" fontWeight="800" fill="#2364AA" fontFamily="var(--font-ui)">e⁻</text>
      {fig.electrons === 'lr'
        ? <path d="M108 36 H134 M130 32 L136 36 L130 40" stroke="#2364AA" strokeWidth="1.6" fill="none" />
        : <path d="M252 36 H226 M230 32 L224 36 L230 40" stroke="#2364AA" strokeWidth="1.6" fill="none" />}
    </g>
  )
  return (
    <Svg w={dan ? 440 : 360} h={dan ? 248 : 244}>
      <g transform={dan ? 'translate(40 0)' : undefined}>
      {dan ? (
        <>
          {beaker(30, 140, L0.color, 0)}
          {beaker(220, 330, R0.color, 1)}
          <path d="M112 132 V84 H248 V132" fill="none" stroke={INK} strokeWidth="15" strokeLinejoin="round" />
          <path d="M112 133 V84 H248 V133" fill="none" stroke="#F4F1E4" strokeWidth="12" strokeLinejoin="round" />
          <Lines x={180} y={102} lines={{ en: 'Salt bridge', ms: 'Titian garam' }} tc={tc} anchor="middle" size={10.5} weight={700} />
        </>
      ) : (
        beaker(110, 250, fig.color, 0)
      )}
      {[L0, R0].map((e, i) => (
        <rect key={'e' + i} x={ex[i] - 5} y={top} width="10" height={bot - top} rx="1.5" fill={e.metalColor || (i ? '#C98A5B' : '#A9B4BA')} stroke={INK} strokeWidth="1.1" />
      ))}
      {/* wires and meter */}
      <path d={`M${ex[0]} ${top} V36 H166 M194 36 H${ex[1]} V${top}`} fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx="180" cy="36" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <text x="180" y="41" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{fig.meter || 'V'}</text>
      {arrow}
      {/* labels */}
      <Leader x1={ex[0] - 6} y1={dan ? 78 : 84} x2={dan ? 40 : 96} y2={dan ? 62 : 68} />
      <Lines x={dan ? 38 : 94} y={dan ? 58 : 64} lines={L0.metal} tc={tc} anchor="end" />
      <Leader x1={ex[1] + 6} y1={dan ? 78 : 84} x2={dan ? 320 : 264} y2={dan ? 62 : 68} />
      <Lines x={dan ? 322 : 266} y={dan ? 58 : 64} lines={R0.metal} tc={tc} />
      {dan ? (
        <>
          <Lines x={85} y={222} lines={L0.solution} tc={tc} anchor="middle" size={10.5} />
          <Lines x={275} y={222} lines={R0.solution} tc={tc} anchor="middle" size={10.5} />
        </>
      ) : (
        <Lines x={180} y={222} lines={fig.solution} tc={tc} anchor="middle" size={10.5} />
      )}
      </g>
    </Svg>
  )
}

/* ---------- 26. Electrolytic cell ----------
   electrolyte (label), color, left / right: { label?, color? } (left joins the + terminal: the anode),
   tags: ['P', 'Q'] by the electrodes, gas: true (test tubes over the electrodes), molten: true (crucible + heat), ammeter */
function Electrolysis({ fig, tc }) {
  const molten = fig.molten
  const ex = [130, 210]
  const L0 = fig.left || {}, R0 = fig.right || {}
  const carbon = '#4A4F4C'
  return (
    <Svg w={370} h={molten ? 270 : 236}>
      {molten ? (
        <g>
          <path d="M104 124 L116 184 Q118 190 126 190 H214 Q222 190 224 184 L236 124" fill="#E9E1D3" stroke={INK} strokeWidth="1.6" />
          <path d="M108.5 140 L117.5 183 Q119 188 126 188 H214 Q221 188 222.5 183 L231.5 140 Z" fill={fig.color || '#F3E3B8'} />
          <rect x="96" y="194" width="148" height="4" fill="#8A928D" />
          <path d="M104 198 L88 256 M236 198 L252 256" stroke={INK} strokeWidth="2.4" />
          <Burner cx={170} y={226} />
          <Lines x={196} y={252} lines={{ en: 'Heat', ms: 'Panaskan' }} tc={tc} weight={750} />
        </g>
      ) : (
        <g>
          <path d="M84 92 V200 Q84 208 92 208 H248 Q256 208 256 200 V92" fill={GLASS} stroke={INK} strokeWidth="1.6" />
          <path d="M85.5 112 V200 Q85.5 206.5 92 206.5 H248 Q254.5 206.5 254.5 200 V112 Z" fill={fig.color || '#DCEBF5'} />
        </g>
      )}
      {[L0, R0].map((e, i) => (
        <rect key={'e' + i} x={ex[i] - 5} y="58" width="10" height={molten ? 118 : 128} rx="1.5" fill={e.color || carbon} stroke={INK} strokeWidth="1.1" />
      ))}
      {fig.gas && !molten && ex.map((x, i) => (
        <path key={'t' + i} d={`M${x - 13} 196 V128 A13 13 0 0 1 ${x + 13} 128 V196`} fill="rgba(255,255,255,.35)" stroke={INK} strokeWidth="1.3" />
      ))}
      {/* wires, battery (+ on the left, long plate) and optional ammeter */}
      {(() => {
        const bx = fig.ammeter ? 150 : 164
        return (
          <g>
            <path d={`M${ex[0]} 58 V30 H${bx} M${bx + 12} 30 H${fig.ammeter ? 177 : ex[1]} ${fig.ammeter ? `M199 30 H${ex[1]}` : ''} V58`} fill="none" stroke={INK} strokeWidth="1.6" />
            {fig.ammeter && (
              <g>
                <circle cx="188" cy="30" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
                <text x="188" y="34.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">A</text>
              </g>
            )}
            <line x1={bx} y1="18" x2={bx} y2="42" stroke={INK} strokeWidth="1.6" />
            <line x1={bx + 12} y1="23" x2={bx + 12} y2="37" stroke={INK} strokeWidth="4" />
            <text x={bx - 6} y="16" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">+</text>
            <text x={bx + 19} y="16" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">−</text>
          </g>
        )
      })()}
      {/* labels */}
      {L0.label && (
        <>
          <Leader x1={ex[0] - 6} y1={76} x2={78} y2={76} />
          <Lines x={74} y={80} lines={L0.label} tc={tc} anchor="end" />
        </>
      )}
      {R0.label && (
        <>
          <Leader x1={ex[1] + 6} y1={76} x2={262} y2={76} />
          <Lines x={266} y={80} lines={R0.label} tc={tc} />
        </>
      )}
      {fig.tags && fig.tags.map((t, i) => (
        <text key={'g' + i} x={ex[i] + (i ? 14 : -14)} y={molten ? 116 : 192} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{t}</text>
      ))}
      {fig.electrolyte && (molten ? (
        <>
          <Leader x1={226} y1={160} x2={262} y2={150} />
          <Lines x={266} y={146} lines={fig.electrolyte} tc={tc} size={10.5} />
        </>
      ) : (
        <Lines x={170} y={226} lines={fig.electrolyte} tc={tc} anchor="middle" size={10.5} />
      ))}
    </Svg>
  )
}

/* ---------- 27. Electron transfer at a distance (U-tube, Activity 1A) ----------
   left / right: { label, color }, acid (label), tags: ['X', 'Y'], meter: 'G' */
function UTube({ fig, tc }) {
  const c = 'M135 60 V160 A45 45 0 0 0 225 160 V60'
  const L0 = fig.left, R0 = fig.right
  return (
    <Svg w={380} h={236}>
      <path d={c} fill="none" stroke={INK} strokeWidth="32" />
      <path d={c} fill="none" stroke={GLASS} strokeWidth="28" />
      <path d="M135 130 V160 A45 45 0 0 0 225 160 V130" fill="none" stroke={fig.acidColor || '#EEF3F6'} strokeWidth="28" />
      <path d="M135 92 V130" fill="none" stroke={L0.color} strokeWidth="28" />
      <path d="M225 92 V130" fill="none" stroke={R0.color} strokeWidth="28" />
      {[135, 225].map((x, i) => <rect key={i} x={x - 4} y="34" width="8" height="84" rx="1.5" fill="#4A4F4C" stroke={INK} strokeWidth="1" />)}
      <path d="M135 34 V22 H167 M193 22 H225 V34" fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx="180" cy="22" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <text x="180" y="27" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{fig.meter || 'G'}</text>
      {(fig.tags || []).map((t, i) => (
        <text key={'t' + i} x={i ? 248 : 112} y={52} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">{t}</text>
      ))}
      <Leader x1={119} y1={110} x2={98} y2={110} />
      <Lines x={94} y={114} lines={L0.label} tc={tc} anchor="end" />
      <Leader x1={241} y1={110} x2={262} y2={110} />
      <Lines x={266} y={114} lines={R0.label} tc={tc} />
      <Leader x1={226} y1={196} x2={262} y2={196} />
      <Lines x={266} y={200} lines={fig.acid || [{ en: 'Sulphuric acid,', ms: 'Asid sulfurik,' }, 'H₂SO₄']} tc={tc} />
    </Svg>
  )
}

/* ---------- 28. Rusting: a water drop on iron ----------
   tags: { centre, edge } letters instead of the anode / cathode names */
function RustDrop({ fig, tc }) {
  const t = fig.tags
  return (
    <Svg w={340} h={196}>
      <path d="M56 122 Q170 18 284 122 Z" fill="#DCEBF5" stroke={INK} strokeWidth="1.4" />
      <rect x="20" y="122" width="300" height="30" fill="#AEB6BB" stroke={INK} strokeWidth="1.4" />
      {[[62, 118], [270, 118]].map(([x, y], i) => <ellipse key={i} cx={x + 4} cy={y} rx="14" ry="5" fill="#A0522D" />)}
      {[[92, 40], [248, 40]].map(([x, y], i) => (
        <g key={'o' + i}>
          <text x={x} y={y} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="var(--font-ui)">O₂</text>
          <path d={`M${x} ${y + 6} L${x + (i ? -10 : 10)} ${y + 46}`} stroke={INK} strokeWidth="1.4" />
          <path d={`M${x + (i ? -14 : 6)} ${y + 40} L${x + (i ? -10 : 10)} ${y + 48} L${x + (i ? -5 : 15)} ${y + 41}`} fill="none" stroke={INK} strokeWidth="1.4" />
        </g>
      ))}
      <text x="170" y="112" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2F7A3A" fontFamily="var(--font-ui)">Fe²⁺</text>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${170 + d * 14} 138 H${170 + d * 76}`} stroke="#2364AA" strokeWidth="1.6" />
          <path d={`M${170 + d * 70} 133 L${170 + d * 78} 138 L${170 + d * 70} 143`} fill="none" stroke="#2364AA" strokeWidth="1.6" />
          <text x={170 + d * 46} y="134" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#2364AA" fontFamily="var(--font-ui)">e⁻</text>
        </g>
      ))}
      <Lines x={170} y={172} lines={t ? t.centre : { en: 'Anode (centre)', ms: 'Anod (tengah)' }} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Lines x={62} y={172} lines={t ? t.edge : { en: 'Cathode', ms: 'Katod' }} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Lines x={278} y={172} lines={t ? t.edge : { en: 'Cathode', ms: 'Katod' }} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Lines x={170} y={190} lines={{ en: 'Iron', ms: 'Besi' }} tc={tc} anchor="middle" size={10} />
      <Lines x={170} y={60} lines={{ en: 'Water droplet', ms: 'Titisan air' }} tc={tc} anchor="middle" size={10} />
    </Svg>
  )
}

/* ---------- 29. Blast furnace ----------
   zones: labels for the top, middle and bottom zones (default Zone 3, 2, 1) */
function Furnace({ fig, tc }) {
  const z = fig.zones || ['3', '2', '1'].map((n) => ({ en: 'Zone ' + n, ms: 'Zon ' + n }))
  return (
    <Svg w={360} h={262}>
      <path d="M140 40 L110 150 L124 214 H236 L250 150 L220 40 Z" fill="#F3E6D8" stroke={INK} strokeWidth="1.8" />
      <path d="M126 196 H234 L236 214 H124 Z" fill="#E06A2C" />
      <path d="M121 180 H239 L235 196 H125 Z" fill="#9C8F7A" />
      {[[100, 'top'], [150, 'mid']].map(([y]) => <line key={y} x1={y === 100 ? 124 : 112} x2={y === 100 ? 236 : 248} y1={y} y2={y} stroke={SOFT} strokeDasharray="4 3" />)}
      <Lines x={180} y={76} lines={z[0]} tc={tc} anchor="middle" weight={800} fill={INK} />
      <Lines x={180} y={128} lines={z[1]} tc={tc} anchor="middle" weight={800} fill={INK} />
      <Lines x={180} y={168} lines={z[2]} tc={tc} anchor="middle" weight={800} fill={INK} />
      {/* charge in at the top, waste gas out */}
      <path d="M180 4 V34 M175 28 L180 36 L185 28" stroke={INK} strokeWidth="1.6" fill="none" />
      <Lines x={192} y={14} lines={{ en: 'Iron ore, coke, limestone', ms: 'Bijih besi, arang kok, batu kapur' }} tc={tc} size={10.5} />
      <path d="M146 48 L100 32 M104 28 L98 32 L104 36" stroke={INK} strokeWidth="1.4" fill="none" />
      <Lines x={94} y={30} lines={{ en: 'Waste gas', ms: 'Gas buangan' }} tc={tc} anchor="end" size={10.5} />
      {/* hot air in, slag and iron out */}
      <path d="M70 170 H114 M108 165 L116 170 L108 175 M290 170 H246 M252 165 L244 170 L252 175" stroke={INK} strokeWidth="1.6" fill="none" />
      <Lines x={68} y={174} lines={{ en: 'Hot air', ms: 'Udara panas' }} tc={tc} anchor="end" size={10.5} />
      <Lines x={292} y={174} lines={{ en: 'Hot air', ms: 'Udara panas' }} tc={tc} size={10.5} />
      <path d="M238 188 H290" stroke={INK} strokeWidth="1.4" />
      <Lines x={292} y={192} lines={{ en: 'Slag', ms: 'Sanga' }} tc={tc} size={10.5} />
      <path d="M126 206 H70" stroke={INK} strokeWidth="1.4" />
      <Lines x={68} y={210} lines={{ en: 'Molten iron', ms: 'Leburan besi' }} tc={tc} anchor="end" size={10.5} />
    </Svg>
  )
}

/* ---------- 30. Hazard symbols (red diamond pictograms on chemical labels) ----------
   items: [{ sym: 'flame' | 'skull' | 'corrosive' | 'exclaim' | 'explode' | 'oxidiser' | 'gas' | 'env' | 'health', label }] */
function HazardIcon({ sym, cx, cy }) {
  const flame = (x, y, s = 1) => `M${x} ${y - 20 * s} C${x + 16 * s} ${y - 4 * s} ${x + 14 * s} ${y + 14 * s} ${x} ${y + 16 * s} C${x - 14 * s} ${y + 14 * s} ${x - 14 * s} ${y} ${x - 4 * s} ${y - 6 * s} C${x - 4 * s} ${y + 2 * s} ${x} ${y + 4 * s} ${x + 2 * s} ${y + 2 * s} C${x + 4 * s} ${y - 6 * s} ${x} ${y - 12 * s} ${x} ${y - 20 * s} Z`
  if (sym === 'flame') return (
    <g fill={INK}><path d={flame(cx, cy - 2)} /><rect x={cx - 16} y={cy + 18} width="32" height="4" /></g>
  )
  if (sym === 'oxidiser') return (
    <g><path d={flame(cx, cy - 8, 0.8)} fill={INK} /><circle cx={cx} cy={cy + 10} r="9" fill="none" stroke={INK} strokeWidth="4" /><rect x={cx - 16} y={cy + 22} width="32" height="3" fill={INK} /></g>
  )
  if (sym === 'skull') return (
    <g>
      <path d={`M${cx - 18} ${cy + 6} L${cx + 18} ${cy + 20} M${cx + 18} ${cy + 6} L${cx - 18} ${cy + 20}`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx={cx} cy={cy - 8} r="12" fill={INK} />
      <rect x={cx - 7} y={cy - 2} width="14" height="9" rx="2" fill={INK} />
      <circle cx={cx - 5} cy={cy - 9} r="3.2" fill="#fff" /><circle cx={cx + 5} cy={cy - 9} r="3.2" fill="#fff" />
    </g>
  )
  if (sym === 'corrosive') return (
    <g fill={INK}>
      <rect x={cx - 20} y={cy - 24} width="8" height="18" rx="2" transform={`rotate(-35 ${cx - 16} ${cy - 15})`} />
      <rect x={cx + 6} y={cy - 24} width="8" height="18" rx="2" transform={`rotate(-35 ${cx + 10} ${cy - 15})`} />
      {[[-11, -4], [-11, 3], [15, -4], [15, 3]].map(([dx, dy], i) => <circle key={i} cx={cx + dx} cy={cy + dy} r="1.9" />)}
      <path d={`M${cx - 22} ${cy + 18} V${cy + 9} L${cx - 18} ${cy + 12} L${cx - 14} ${cy + 8} L${cx - 10} ${cy + 12} L${cx - 6} ${cy + 9} V${cy + 18} Z`} />
      <path d={`M${cx + 4} ${cy + 18} V${cy + 11} Q${cx + 6} ${cy + 7} ${cx + 10} ${cy + 10} L${cx + 14} ${cy + 8} L${cx + 18} ${cy + 11} Q${cx + 24} ${cy + 12} ${cx + 22} ${cy + 18} Z`} />
      <rect x={cx - 24} y={cy + 19} width="48" height="3" />
    </g>
  )
  if (sym === 'exclaim') return (
    <text x={cx} y={cy + 15} textAnchor="middle" fontSize="44" fontWeight="900" fill={INK} fontFamily="var(--font-ui)">!</text>
  )
  if (sym === 'explode') {
    const pts = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2, r = i % 2 ? 7 : 16
      return `${cx + Math.cos(a) * r},${cy + 4 + Math.sin(a) * r}`
    }).join(' ')
    return (
      <g fill={INK}>
        <polygon points={pts} />
        {[[-20, -14], [18, -16], [-22, 16], [20, 14], [0, -22]].map(([dx, dy], i) => <rect key={i} x={cx + dx - 2.5} y={cy + dy - 2.5} width="5" height="5" transform={`rotate(${i * 30} ${cx + dx} ${cy + dy})`} />)}
      </g>
    )
  }
  if (sym === 'gas') return (
    <g fill={INK}>
      <rect x={cx - 20} y={cy - 6} width="34" height="14" rx="7" />
      <rect x={cx + 13} y={cy - 3} width="6" height="8" />
      <rect x={cx + 19} y={cy - 5} width="3" height="12" />
    </g>
  )
  if (sym === 'env') return (
    <g fill={INK}>
      <path d={`M${cx - 12} ${cy - 24} L${cx - 22} ${cy - 2} H${cx - 2} Z`} />
      <rect x={cx - 14} y={cy - 2} width="4" height="10" />
      <ellipse cx={cx + 6} cy={cy + 12} rx="12" ry="6" />
      <path d={`M${cx + 16} ${cy + 12} L${cx + 24} ${cy + 6} V${cy + 18} Z`} />
      <circle cx={cx + 1} cy={cy + 10} r="1.8" fill="#fff" />
      <rect x={cx - 24} y={cy + 20} width="48" height="2.5" />
    </g>
  )
  if (sym === 'health') return (
    <g fill={INK}>
      <circle cx={cx} cy={cy - 15} r="7" />
      <path d={`M${cx - 16} ${cy + 22} V${cy + 2} Q${cx - 16} ${cy - 6} ${cx - 6} ${cy - 6} H${cx + 6} Q${cx + 16} ${cy - 6} ${cx + 16} ${cy + 2} V${cy + 22} Z`} />
      <polygon fill="#fff" points={Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 3 : 8; return `${cx + Math.cos(a) * r},${cy + 8 + Math.sin(a) * r}` }).join(' ')} />
    </g>
  )
  return null
}
function Hazard({ fig, tc }) {
  const step = 112
  const W = fig.items.length * step
  return (
    <Svg w={W} h={152}>
      {fig.items.map((it, i) => {
        const cx = i * step + step / 2, cy = 56
        return (
          <g key={i}>
            <path d={`M${cx} ${cy - 46} L${cx + 46} ${cy} L${cx} ${cy + 46} L${cx - 46} ${cy} Z`} fill="#fff" stroke="#D92B2B" strokeWidth="5" strokeLinejoin="round" />
            <HazardIcon sym={it.sym} cx={cx} cy={cy} />
            <Lines x={cx} y={126} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 31. Dissolving salt in water at different temperatures (beaker, rod, thermometer) ----------
   items: [{ temp: '10.0 °C', left: 0–4 (undissolved lumps), label }] */
function Dissolve({ fig, tc }) {
  const step = 128
  const W = fig.items.length * step
  return (
    <Svg w={W} h={216}>
      {fig.items.map((it, i) => {
        const x = i * step + 22
        const lumps = [[24, 158], [44, 160], [62, 157], [34, 152], [54, 151]].slice(0, Math.min(it.left || 0, 5))
        return (
          <g key={i}>
            <line x1={x + 66} y1="22" x2={x + 66} y2="150" stroke={INK} strokeWidth="3" />
            <circle cx={x + 66} cy="152" r="4" fill="#D94141" stroke={INK} strokeWidth="1" />
            <line x1={x + 22} y1="30" x2={x + 36} y2="158" stroke="#9FB4BD" strokeWidth="4" strokeLinecap="round" />
            <path d={`M${x} 56 V158 Q${x} 168 ${x + 10} 168 H${x + 78} Q${x + 88} 168 ${x + 88} 158 V56`} fill="none" stroke={INK} strokeWidth="1.6" />
            <path d={`M${x + 1} 90 V158 Q${x + 1} 167 ${x + 10} 167 H${x + 78} Q${x + 87} 167 ${x + 87} 158 V90 Z`} fill={it.liquid || '#DCEBF5'} opacity="0.85" />
            {lumps.map(([dx, y], k) => <rect key={k} x={x + dx - 6} y={y - 6} width="12" height="9" rx="2" fill="#FFFFFF" stroke={SOFT} strokeWidth="1" />)}
            <rect x={x + 44} y="4" width="44" height="18" rx="4" fill={INK} />
            <text x={x + 66} y="17" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#D2F46C" fontFamily="var(--font-ui)">{it.temp}</text>
            <Lines x={x + 44} y={188} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 32. Atoms in a pure metal and in an alloy ----------
   items: [{ type: 'pure' | 'alloy', foreign: 'big' | 'small', force: bool, slid: bool, label }] */
function Alloy({ fig, tc }) {
  const BW = 156, BH = 116, GAP = 28
  const W = fig.items.length * BW + (fig.items.length - 1) * GAP + 8
  const FOREIGN = [[1, 1], [4, 1], [2, 3], [5, 3]]
  return (
    <Svg w={W} h={BH + 44}>
      {fig.items.map((it, b) => {
        const ox = 4 + b * (BW + GAP)
        const atoms = []
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
          const isF = it.type === 'alloy' && FOREIGN.some(([fc, fr]) => fc === c && fr === r)
          const shift = it.slid && r === 0 ? 11 : 0
          atoms.push({ x: ox + 28 + c * 21 + shift, y: 34 + r * 21, f: isF })
        }
        return (
          <g key={b}>
            <rect x={ox} y="4" width={BW} height={BH} rx="6" fill="#FBFCFA" stroke={INK} strokeWidth="1.5" />
            {atoms.map((a, k) => (
              <circle key={k} cx={a.x} cy={a.y} r={a.f ? (it.foreign === 'small' ? 5.5 : 13) : 10} fill={a.f ? '#5E6B78' : '#E8C57A'} stroke={INK} strokeWidth="1" />
            ))}
            {it.force && (
              <g>
                <line x1={ox + 6} y1="34" x2={ox + 15} y2="34" stroke="#D92B2B" strokeWidth="2.4" />
                <path d={`M${ox + 13} 30 L${ox + 18} 34 L${ox + 13} 38 Z`} fill="#D92B2B" />
              </g>
            )}
            <Lines x={ox + BW / 2} y={BH + 22} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 33. Hardness test: weight dropped on a steel ball taped to a block ----------
   block: label for the block, e.g. L('Bronze block', 'Blok gangsa') */
function Dent({ fig, tc }) {
  return (
    <Svg w={330} h={214}>
      <rect x="30" y="196" width="120" height="8" fill="#C3C9C4" stroke={INK} strokeWidth="1.3" />
      <rect x="44" y="18" width="7" height="178" fill="#AEB6BB" stroke={INK} strokeWidth="1.2" />
      <rect x="44" y="24" width="70" height="6" fill="#AEB6BB" stroke={INK} strokeWidth="1.2" />
      <line x1="104" y1="30" x2="104" y2="62" stroke={INK} strokeWidth="1.2" />
      <rect x="88" y="62" width="32" height="26" rx="3" fill="#5E6B78" stroke={INK} strokeWidth="1.3" />
      <text x="104" y="79" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="var(--font-ui)">1 kg</text>
      <rect x="128" y="40" width="10" height="150" fill="#F4E3B5" stroke={INK} strokeWidth="1" />
      {Array.from({ length: 15 }, (_, i) => <line key={i} x1="128" x2={i % 5 ? 132 : 135} y1={46 + i * 10} y2={46 + i * 10} stroke={INK} strokeWidth="0.8" />)}
      <rect x="72" y="176" width="64" height="20" fill="#D9A25A" stroke={INK} strokeWidth="1.3" />
      <circle cx="104" cy="170" r="6" fill="#B8C2C8" stroke={INK} strokeWidth="1.1" />
      <rect x="94" y="166" width="20" height="4" fill="#F2EBC8" opacity="0.85" />
      <Leader x1={122} y1={74} x2={170} y2={74} />
      <Lines x={174} y={78} lines={{ en: 'Weight', ms: 'Pemberat' }} tc={tc} />
      <Leader x1={140} y1={110} x2={170} y2={110} />
      <Lines x={174} y={114} lines={{ en: 'Metre rule', ms: 'Pembaris meter' }} tc={tc} />
      <Leader x1={110} y1={166} x2={170} y2={150} />
      <Lines x={174} y={154} lines={{ en: 'Steel ball bearing', ms: 'Bebola keluli' }} tc={tc} />
      <Leader x1={136} y1={188} x2={170} y2={188} />
      <Lines x={174} y={192} lines={fig.block || { en: 'Block', ms: 'Blok' }} tc={tc} />
    </Svg>
  )
}

/* ---------- 34. Composite materials ----------
   type: 'optical' (cut-away fibre), tags: [core, cladding, jacket] replace the names (e.g. ['P', 'Q', 'R'])
   type: 'concrete' (steel bars in concrete) */
function Composite({ fig, tc }) {
  if (fig.type === 'concrete') return (
    <Svg w={320} h={150}>
      <path d="M40 40 L80 14 H290 L250 40 Z" fill="#D5D8D3" stroke={INK} strokeWidth="1.4" />
      <path d="M250 40 L290 14 V100 L250 126 Z" fill="#BFC3BD" stroke={INK} strokeWidth="1.4" />
      <rect x="40" y="40" width="210" height="86" fill="#CDD1CB" stroke={INK} strokeWidth="1.4" />
      {[[62, 66], [62, 102], [228, 66], [228, 102]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#6F4B2E" stroke={INK} strokeWidth="1" />)}
      {Array.from({ length: 14 }, (_, i) => <circle key={'g' + i} cx={70 + (i * 37) % 160} cy={52 + (i * 23) % 66} r="1.8" fill="#8D938A" />)}
      <Leader x1={68} y1={66} x2={100} y2={140} />
      <Lines x={104} y={144} lines={fig.tags ? fig.tags[0] : { en: 'Steel bars', ms: 'Tetulang keluli' }} tc={tc} />
      <Leader x1={240} y1={120} x2={270} y2={140} />
      <Lines x={274} y={144} lines={fig.tags ? fig.tags[1] : { en: 'Concrete', ms: 'Konkrit' }} tc={tc} />
    </Svg>
  )
  const t = fig.tags || [{ en: 'Core', ms: 'Teras' }, { en: 'Cladding', ms: 'Lapisan salutan' }, { en: 'Protective jacket', ms: 'Jaket pelindung' }]
  return (
    <Svg w={340} h={150}>
      <rect x="30" y="40" width="130" height="60" rx="8" fill="#2E3A44" stroke={INK} strokeWidth="1.4" />
      <rect x="120" y="52" width="110" height="36" rx="6" fill="#9CC7E0" stroke={INK} strokeWidth="1.4" />
      <rect x="190" y="62" width="110" height="16" rx="4" fill="#EAF6FF" stroke={INK} strokeWidth="1.4" />
      <path d="M200 70 L230 64 L260 76 L290 66" fill="none" stroke="#F2B200" strokeWidth="1.6" />
      <Leader x1={280} y1={70} x2={300} y2={118} />
      <Lines x={300} y={132} lines={t[0]} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Leader x1={205} y1={86} x2={200} y2={118} />
      <Lines x={200} y={132} lines={t[1]} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Leader x1={80} y1={98} x2={80} y2={118} />
      <Lines x={80} y={132} lines={t[2]} tc={tc} anchor="middle" weight={750} fill={INK} />
      <Lines x={230} y={30} lines={{ en: 'Light', ms: 'Cahaya' }} tc={tc} size={10} />
    </Svg>
  )
}

/* ---------- 35. Polymer chains, latex particles and graphene ----------
   items: [{ type: 'linear' | 'thermoset' | 'elastomer' | 'vulcan' | 'monomer' | 'latex' | 'coag' | 'graphene', label }] */
const wave = (x0, x1, y, amp = 5, seg = 12, ph = 0) => {
  let d = `M${x0} ${y}`
  for (let x = x0, k = 0; x < x1; x += seg, k++) d += ` Q${x + seg / 2} ${y + ((k + ph) % 2 ? amp : -amp)} ${Math.min(x + seg, x1)} ${y}`
  return d
}
function Chains({ fig, tc }) {
  const BW = 146, BH = 112, GAP = 24
  const W = fig.items.length * BW + (fig.items.length - 1) * GAP + 8
  return (
    <Svg w={W} h={BH + 44}>
      {fig.items.map((it, b) => {
        const ox = 4 + b * (BW + GAP)
        const ys = [24, 48, 72, 96]
        const links = it.type === 'thermoset' ? [[30, 0], [70, 0], [110, 0], [50, 1], [90, 1], [124, 1], [36, 2], [80, 2], [116, 2]]
          : it.type === 'elastomer' ? [[60, 0], [96, 2]]
          : it.type === 'vulcan' ? [[44, 0], [104, 1], [66, 2]] : []
        return (
          <g key={b}>
            <rect x={ox} y="4" width={BW} height={BH} rx="6" fill="#FBFCFA" stroke={INK} strokeWidth="1.5" />
            {['linear', 'thermoset', 'elastomer', 'vulcan'].includes(it.type) && (
              <g>
                {ys.map((y, k) => <path key={k} d={wave(ox + 12, ox + BW - 12, y, it.type === 'elastomer' || it.type === 'vulcan' ? 7 : 4, 12, k)} fill="none" stroke="#2364AA" strokeWidth="2" />)}
                {links.map(([dx, r], k) => (
                  <g key={'x' + k}>
                    <line x1={ox + dx} y1={ys[r] + 3} x2={ox + dx} y2={ys[r + 1] - 3} stroke={it.type === 'vulcan' ? '#C98A00' : '#D92B2B'} strokeWidth="2.2" />
                    {it.type === 'vulcan' && <text x={ox + dx + 4} y={(ys[r] + ys[r + 1]) / 2 + 4} fontSize="10" fontWeight="800" fill="#8A5F00" fontFamily="var(--font-ui)">S</text>}
                  </g>
                ))}
              </g>
            )}
            {it.type === 'monomer' && [[24, 26], [70, 22], [112, 34], [40, 62], [92, 58], [28, 94], [70, 92], [116, 88]].map(([x, y], k) => (
              <g key={k}>
                <line x1={ox + x} y1={y} x2={ox + x + 14} y2={y} stroke={INK} strokeWidth="1.4" />
                <line x1={ox + x} y1={y + 3} x2={ox + x + 14} y2={y + 3} stroke={INK} strokeWidth="1.4" />
                <circle cx={ox + x} cy={y + 1.5} r="5" fill="#7BC47F" stroke={INK} strokeWidth="1" />
                <circle cx={ox + x + 14} cy={y + 1.5} r="5" fill="#7BC47F" stroke={INK} strokeWidth="1" />
              </g>
            ))}
            {(it.type === 'latex' || it.type === 'coag') && (
              <g>
                <rect x={ox + 1} y="5" width={BW - 2} height={BH - 2} rx="5" fill="#F4F1E6" />
                {(it.type === 'latex' ? [[36, 34], [104, 30], [70, 66], [32, 92], [112, 90]] : [[60, 50], [82, 56], [68, 72], [90, 76], [52, 72]]).map(([x, y], k) => (
                  <g key={k}>
                    <circle cx={ox + x} cy={y} r="13" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
                    {it.type === 'latex' && [0, 1, 2, 3, 4, 5].map((m) => {
                      const a = (m / 6) * Math.PI * 2
                      return <text key={m} x={ox + x + Math.cos(a) * 18} y={y + Math.sin(a) * 18 + 3.5} textAnchor="middle" fontSize="10" fontWeight="900" fill="#D92B2B" fontFamily="var(--font-ui)">−</text>
                    })}
                  </g>
                ))}
                {it.type === 'coag' && [[22, 22], [124, 24], [20, 100], [126, 100], [112, 52]].map(([x, y], k) => (
                  <text key={'h' + k} x={ox + x} y={y} textAnchor="middle" fontSize="10" fontWeight="800" fill="#2364AA" fontFamily="var(--font-ui)">H⁺</text>
                ))}
              </g>
            )}
            {it.type === 'graphene' && (() => {
              const hexes = []
              const R = 11, hw = R * Math.sqrt(3)
              for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
                const cx = ox + 22 + c * hw + (r % 2 ? hw / 2 : 0), cy = 22 + r * R * 1.5
                if (cx + hw / 2 < ox + BW - 6) hexes.push(Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return `${cx + Math.cos(a) * R},${cy + Math.sin(a) * R}` }).join(' '))
              }
              return hexes.map((p, k) => <polygon key={k} points={p} fill="none" stroke={INK} strokeWidth="1.3" />)
            })()}
            <Lines x={ox + BW / 2} y={BH + 22} lines={it.label} tc={tc} anchor="middle" weight={750} fill={INK} />
          </g>
        )
      })}
    </Svg>
  )
}

/* ---------- 36. Soap / detergent anion and its cleansing action ----------
   view: 'ion' (anion with two parts; tags: [tail, head] replace the names) | 'grease' (tails in grease on cloth) | 'emulsion' (grease droplets with heads outwards) */
function Soap({ fig, tc }) {
  const head = (x, y, k) => (
    <g key={k}>
      <circle cx={x} cy={y} r="5" fill="#F2B200" stroke={INK} strokeWidth="1" />
      <text x={x} y={y + 3.4} textAnchor="middle" fontSize="8.5" fontWeight="900" fill={INK} fontFamily="var(--font-ui)">−</text>
    </g>
  )
  const anion = (x, y, ang, k) => {
    const c = Math.cos(ang), s = Math.sin(ang)
    const pts = [0, 1, 2, 3, 4].map((i) => [x + c * i * 5 - s * (i % 2 ? 3 : -3), y + s * i * 5 + c * (i % 2 ? 3 : -3)])
    return (
      <g key={k}>
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth="1.5" />
        {head(x + c * 25, y + s * 25, 'h')}
      </g>
    )
  }
  if (fig.view === 'ion') {
    const t = fig.tags || [{ en: 'Hydrophobic part', ms: 'Bahagian hidrofobik' }, { en: 'Hydrophilic part', ms: 'Bahagian hidrofilik' }]
    const pts = Array.from({ length: 13 }, (_, i) => `${40 + i * 16},${60 + (i % 2 ? 10 : -10)}`).join(' ')
    return (
      <Svg w={340} h={130}>
        <polyline points={pts} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx={250} cy={60} r="16" fill="#F2B200" stroke={INK} strokeWidth="1.5" />
        <text x={250} y={66} textAnchor="middle" fontSize="18" fontWeight="900" fill={INK} fontFamily="var(--font-ui)">−</text>
        <path d="M40 88 V96 H232 V88" fill="none" stroke={SOFT} strokeWidth="1.2" />
        <Lines x={136} y={114} lines={t[0]} tc={tc} anchor="middle" weight={750} fill={INK} />
        <path d="M234 88 V96 H266 V88" fill="none" stroke={SOFT} strokeWidth="1.2" />
        <Lines x={250} y={124} lines={t[1]} tc={tc} anchor="middle" weight={750} fill={INK} />
      </Svg>
    )
  }
  if (fig.view === 'grease') return (
    <Svg w={320} h={170}>
      <rect x="10" y="4" width="300" height="122" rx="4" fill="#E6F1F8" />
      <rect x="10" y="126" width="300" height="20" fill="#C9B79C" stroke={INK} strokeWidth="1.3" />
      <path d="M100 126 Q100 76 160 72 Q220 76 220 126 Z" fill="#8C6A3E" stroke={INK} strokeWidth="1.3" />
      {[Math.PI * 1.05, Math.PI * 1.25, Math.PI * 1.5, Math.PI * 1.75, Math.PI * 1.95].map((a, k) => anion(160 + Math.cos(a) * 30, 116 + Math.sin(a) * 26, a, k))}
      {[[40, 40], [276, 60], [60, 92]].map(([x, y], k) => <text key={k} x={x} y={y} fontSize="10" fontWeight="800" fill="#2364AA" fontFamily="var(--font-ui)">Na⁺</text>)}
      <Lines x={160} y={162} lines={{ en: 'Cloth', ms: 'Kain' }} tc={tc} anchor="middle" size={10} />
      <Leader x1={190} y1={110} x2={240} y2={110} />
      <Lines x={244} y={114} lines={fig.greaseLabel || { en: 'Grease', ms: 'Gris' }} tc={tc} />
    </Svg>
  )
  return (
    <Svg w={320} h={150}>
      <rect x="10" y="4" width="300" height="120" rx="4" fill="#E6F1F8" />
      {[[100, 64], [220, 64]].map(([cx, cy], d) => (
        <g key={d}>
          <circle cx={cx} cy={cy} r="20" fill="#8C6A3E" stroke={INK} strokeWidth="1.3" />
          {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return anion(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10, a, k) })}
        </g>
      ))}
      <path d="M140 64 H180 M146 59 L140 64 L146 69 M174 59 L180 64 L174 69" stroke="#D92B2B" strokeWidth="1.6" fill="none" />
      <Lines x={160} y={142} lines={fig.label || { en: 'Grease droplets in water', ms: 'Titisan gris dalam air' }} tc={tc} anchor="middle" weight={750} fill={INK} />
    </Svg>
  )
}

/* ---------- Maths: Cartesian plane ----------
   Axes through the origin (negative ranges allowed), SPM-paper style.
   x / y: { min, max, ticks?: [..], label?: 'x' }
   curves: [{ quad: [a, b, c] (y = ax² + bx + c) | pts: [[x, y], …] (straight segments), label?, at?: [x, y], color?, dash? }]
   marks: [{ x, y, label?, dx?, dy?, open? }] · vline: { x, label? } (axis of symmetry) · hline: { y, label? } */
function Cartesian({ fig, tc, animate }) {
  const W = fig.w || 300, H = fig.h || 236
  const L0 = 26, R0 = W - 20, T0 = 16, B0 = H - 24
  const { x, y } = fig
  const sx = (v) => L0 + ((v - x.min) / (x.max - x.min)) * (R0 - L0)
  const sy = (v) => B0 - ((v - y.min) / (y.max - y.min)) * (B0 - T0)
  const ox = sx(Math.min(Math.max(0, x.min), x.max))
  const oy = sy(Math.min(Math.max(0, y.min), y.max))
  const font = { fontFamily: 'var(--font-ui)', fontWeight: 650, fill: SOFT }
  const path = (c) => {
    if (c.pts) return 'M' + c.pts.map(([a, b]) => `${f1(sx(a))} ${f1(sy(b))}`).join(' L')
    const [a, b, k] = c.quad
    let d = '', pen = false
    for (let i = 0; i <= 160; i++) {
      const vx = x.min + ((x.max - x.min) * i) / 160
      const vy = a * vx * vx + b * vx + k
      const inside = vy >= y.min - 1e-9 && vy <= y.max + 1e-9
      if (inside) { d += `${pen ? ' L' : ' M'}${f1(sx(vx))} ${f1(sy(vy))}`; pen = true } else pen = false
    }
    return d.trim()
  }
  return (
    <Svg w={W} h={H}>
      {/* axes with arrows */}
      <line x1={L0 - 6} y1={oy} x2={R0 + 8} y2={oy} stroke={INK} strokeWidth="1.5" />
      <path d={`M${R0 + 3} ${oy - 4} L${R0 + 11} ${oy} L${R0 + 3} ${oy + 4} Z`} fill={INK} />
      <line x1={ox} y1={B0 + 6} x2={ox} y2={T0 - 8} stroke={INK} strokeWidth="1.5" />
      <path d={`M${ox - 4} ${T0 - 3} L${ox} ${T0 - 11} L${ox + 4} ${T0 - 3} Z`} fill={INK} />
      <text x={R0 + 6} y={oy + 16} fontSize="12" fontStyle="italic" fontFamily="Georgia, serif" fill={INK}>{x.label || 'x'}</text>
      <text x={ox + 7} y={T0 - 2} fontSize="12" fontStyle="italic" fontFamily="Georgia, serif" fill={INK}>{y.label || 'y'}</text>
      {x.min < 0 && y.min < 0 && <text x={ox - 5} y={oy + 13} textAnchor="end" fontSize="10.5" {...font}>O</text>}
      {(x.ticks || []).filter((t) => t !== 0).map((t) => (
        <g key={'x' + t}>
          <line x1={sx(t)} x2={sx(t)} y1={oy - 3} y2={oy + 3} stroke={INK} strokeWidth="1" />
          <text x={sx(t)} y={oy + 14} textAnchor="middle" fontSize="10.5" {...font}>{String(t).replace('-', '−')}</text>
        </g>
      ))}
      {(y.ticks || []).filter((t) => t !== 0).map((t) => (
        <g key={'y' + t}>
          <line x1={ox - 3} x2={ox + 3} y1={sy(t)} y2={sy(t)} stroke={INK} strokeWidth="1" />
          <text x={ox - 6} y={sy(t) + 3.5} textAnchor="end" fontSize="10.5" {...font}>{String(t).replace('-', '−')}</text>
        </g>
      ))}
      {fig.vline && (
        <g>
          <line x1={sx(fig.vline.x)} x2={sx(fig.vline.x)} y1={T0} y2={B0} stroke="#C73A2B" strokeWidth="1.3" strokeDasharray="5 4" />
          {fig.vline.label && <Lines x={sx(fig.vline.x) + 5} y={T0 + 10} lines={fig.vline.label} tc={tc} size={10.5} weight={750} fill="#C73A2B" />}
        </g>
      )}
      {fig.hline && (
        <g>
          <line x1={L0} x2={R0} y1={sy(fig.hline.y)} y2={sy(fig.hline.y)} stroke={SOFT} strokeWidth="1.2" strokeDasharray="4 3" />
          {fig.hline.label && <Lines x={R0} y={sy(fig.hline.y) - 5} lines={fig.hline.label} tc={tc} anchor="end" size={10.5} />}
        </g>
      )}
      {(fig.shade || []).map((p, i) => {
        const d = 'M' + p.pts.map(([a, b]) => `${f1(sx(a))} ${f1(sy(b))}`).join(' L') + ' Z'
        return animate ? (
          <motion.path key={'s' + i} d={d} fill={p.color || '#6FAEE3'} stroke="none" initial={{ fillOpacity: 0 }} animate={{ fillOpacity: p.opacity ?? 0.32 }} transition={{ duration: 0.6, delay: 0.8 + i * 0.2 }} />
        ) : (
          <path key={'s' + i} d={d} fill={p.color || '#6FAEE3'} fillOpacity={p.opacity ?? 0.32} stroke="none" />
        )
      })}
      {(fig.curves || []).map((c, i) => {
        const col = c.color || CURVE_INK[(i + 1) % 4]
        const d = path(c)
        return (
          <g key={'c' + i}>
            {animate ? (
              <motion.path d={d} fill="none" stroke={col} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={c.dash ? '6 4' : undefined} initial={{ pathLength: 0, opacity: 0.4 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.95, ease: 'easeInOut', delay: 0.15 + i * 0.35 }} />
            ) : (
              <path d={d} fill="none" stroke={col} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={c.dash ? '6 4' : undefined} />
            )}
            {c.label && c.at && (
              animate ? (
                <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.9 + i * 0.3 }}>
                  <Lines x={sx(c.at[0])} y={sy(c.at[1])} lines={c.label} tc={tc} anchor="middle" size={11} weight={800} fill={col} />
                </motion.g>
              ) : (
                <Lines x={sx(c.at[0])} y={sy(c.at[1])} lines={c.label} tc={tc} anchor="middle" size={11} weight={800} fill={col} />
              )
            )}
          </g>
        )
      })}
      {(fig.notes || []).map((n, i) => (
        <Lines key={'n' + i} x={sx(n.at[0])} y={sy(n.at[1]) + 4} lines={n.text} tc={tc} anchor="middle" size={12.5} weight={800} fill={INK} />
      ))}
      {(fig.marks || []).map((m, i) => (
        animate ? (
          <motion.g key={'m' + i} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.95 + i * 0.18 }} style={{ transformOrigin: `${sx(m.x)}px ${sy(m.y)}px` }}>
            <circle cx={sx(m.x)} cy={sy(m.y)} r="4" fill={m.open ? '#fff' : '#14966A'} stroke={INK} strokeWidth="1.5" />
            {m.label && <Lines x={sx(m.x) + (m.dx ?? 7)} y={sy(m.y) + (m.dy ?? -7)} lines={m.label} tc={tc} anchor={m.anchor || 'start'} size={11} weight={800} fill={INK} />}
          </motion.g>
        ) : (
          <g key={'m' + i}>
            <circle cx={sx(m.x)} cy={sy(m.y)} r="3.3" fill={m.open ? '#fff' : INK} stroke={INK} strokeWidth="1.4" />
            {m.label && <Lines x={sx(m.x) + (m.dx ?? 7)} y={sy(m.y) + (m.dy ?? -7)} lines={m.label} tc={tc} anchor={m.anchor || 'start'} size={11} weight={800} fill={INK} />}
          </g>
        )
      ))}
    </Svg>
  )
}

/* ---------- Maths: shapes with labelled sides ----------
   shape: 'rect' (w, h labels; inside?) | 'tri' (right-angled: base, height, hyp labels)
        | 'frame' (rectangle inside a border of even width: w, h for the inside, border label, outerLabel?) */
function Dims({ fig, tc }) {
  const lab = (x, y, l, anchor = 'middle', fill = INK) => l ? <Lines x={x} y={y} lines={l} tc={tc} anchor={anchor} size={12} weight={750} fill={fill} /> : null
  if (fig.shape === 'tri') {
    return (
      <Svg w={260} h={170}>
        <path d="M60 140 L200 140 L60 30 Z" fill="#EAF4EF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M60 128 H72 V140" fill="none" stroke={INK} strokeWidth="1.2" />
        {lab(130, 160, fig.base)}
        {lab(52, 90, fig.height, 'end')}
        {lab(140, 80, fig.hyp, 'start')}
      </Svg>
    )
  }
  if (fig.shape === 'frame') {
    return (
      <Svg w={280} h={180}>
        <rect x="40" y="20" width="200" height="132" fill="#F4E9D8" stroke={INK} strokeWidth="1.6" />
        <rect x="70" y="46" width="140" height="80" fill="#DDF0E4" stroke={INK} strokeWidth="1.6" />
        {lab(140, 90, fig.inside)}
        {lab(140, 141, fig.w)}
        {lab(204, 90, fig.h, 'end')}
        <line x1="210" y1="41" x2="240" y2="41" stroke="#C73A2B" strokeWidth="1.2" />
        {lab(225, 36, fig.border, 'middle', '#C73A2B')}
        {fig.outerLabel && lab(140, 172, fig.outerLabel)}
      </Svg>
    )
  }
  return (
    <Svg w={260} h={160}>
      <rect x="50" y="22" width="160" height="96" rx="2" fill="#EAF4EF" stroke={INK} strokeWidth="1.8" />
      {lab(130, 75, fig.inside, 'middle', SOFT)}
      {lab(130, 138, fig.w)}
      {lab(44, 74, fig.h, 'end')}
    </Svg>
  )
}

/* ---------- Logic: Venn diagram for "All A are B" arguments ----------
   mode: 'subset' (inner set inside outer set) | 'overlap' | 'disjoint'
   outer / inner (subset) or left / right (overlap, disjoint): set labels
   point?: { at: 'inner' | 'outer' | 'left' | 'right' | 'both' | 'none', label } */
function Venn({ fig, tc }) {
  const W = 300, H = 180
  const set = (cx, cy, r, fill, label, lx, ly) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="1.6" fillOpacity=".75" />
      <Lines x={lx} y={ly} lines={label} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />
    </g>
  )
  const C = {
    subset: { inner: [170, 112], outer: [100, 104], both: [170, 112], none: [266, 150] },
    overlap: { left: [100, 92], right: [200, 92], both: [150, 92], none: [266, 150] },
    disjoint: { left: [92, 92], right: [208, 92], none: [150, 156] },
  }[fig.mode || 'subset']
  const pt = fig.point && C[fig.point.at]
  return (
    <Svg w={W} h={H}>
      <rect x="6" y="6" width={W - 12} height={H - 12} rx="6" fill="#FBFAF4" stroke={SOFT} strokeWidth="1.2" />
      <text x="16" y="24" fontSize="13" fontFamily="Georgia, serif" fill={SOFT}>ξ</text>
      {fig.mode === 'overlap' ? (
        <g>
          {set(122, 92, 62, '#DDF0E4', fig.left, 94, 44)}
          {set(178, 92, 62, '#DCE8F7', fig.right, 206, 44)}
        </g>
      ) : fig.mode === 'disjoint' ? (
        <g>
          {set(92, 92, 52, '#DDF0E4', fig.left, 92, 52)}
          {set(208, 92, 52, '#DCE8F7', fig.right, 208, 52)}
        </g>
      ) : (
        <g>
          {set(150, 90, 80, '#DCE8F7', fig.outer, 150, 44)}
          {set(170, 104, 46, '#DDF0E4', fig.inner, 170, 98)}
        </g>
      )}
      {pt && (
        <g>
          <circle cx={pt[0]} cy={pt[1] + 6} r="3.6" fill="#C73A2B" />
          {fig.point.label && <Lines x={pt[0]} y={pt[1] + 22} lines={fig.point.label} tc={tc} anchor="middle" size={11} weight={800} fill="#C73A2B" />}
        </g>
      )}
    </Svg>
  )
}

/* ---------- Maths: Venn diagram of sets, with shaded regions and elements ----------
   layout: 'two' | 'three' | 'subset' (second set inside the first) | 'apart'
   names: set labels, e.g. ['P', 'Q', 'R'] (default A, B, C)
   shade: region codes — letters of the sets the region is IN, 'o' for outside all of them:
          two / apart: 'a' 'b' 'ab' 'o' · three: 'a' 'b' 'c' 'ab' 'ac' 'bc' 'abc' 'o' · subset: 'a' 'ab' 'o'
   items: { a: ['1', '3'], ab: ['5'], … } — elements written in each region */
const VENN = {
  two: { h: 184, c: [[116, 94, 64], [184, 94, 64]], at: { a: [84, 94], b: [216, 94], ab: [150, 94], o: [34, 166] }, lab: [[62, 38], [238, 38]] },
  apart: { h: 184, c: [[92, 94, 52], [208, 94, 52]], at: { a: [92, 94], b: [208, 94], o: [150, 166] }, lab: [[46, 46], [254, 46]] },
  subset: { h: 196, c: [[150, 100, 82], [176, 112, 40]], at: { a: [106, 92], ab: [176, 112], o: [34, 178] }, lab: [[84, 30], [176, 64]] },
  three: { h: 218, c: [[120, 84, 56], [180, 84, 56], [150, 136, 56]], at: { a: [94, 70], b: [206, 70], c: [150, 172], ab: [150, 60], ac: [116, 126], bc: [184, 126], abc: [150, 104], o: [30, 202] }, lab: [[66, 34], [234, 34], [218, 186]] },
}
function SetVenn({ fig, tc }) {
  const uid = 'v' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const G = VENN[fig.layout || 'two']
  const W = 300, H = G.h
  const names = fig.names || ['A', 'B', 'C']
  const idx = (code) => (code === 'o' ? [] : code.split('').map((ch) => 'abc'.indexOf(ch)))
  return (
    <Svg w={W} h={H}>
      <defs>
        {G.c.map(([cx, cy, r], i) => <clipPath key={i} id={`${uid}c${i}`}><circle cx={cx} cy={cy} r={r} /></clipPath>)}
        {(fig.shade || []).map((code) => (
          <mask key={code} id={`${uid}m${code}`}>
            <rect x="0" y="0" width={W} height={H} fill="white" />
            {G.c.map(([cx, cy, r], i) => (idx(code).includes(i) || (fig.layout === 'subset' && code === 'a' && i === 0) ? null : <circle key={i} cx={cx} cy={cy} r={r} fill="black" />))}
          </mask>
        ))}
      </defs>
      <rect x="6" y="6" width={W - 12} height={H - 12} rx="6" fill="#FBFAF4" stroke={SOFT} strokeWidth="1.2" />
      {(fig.shade || []).map((code) => {
        let el = <rect x="6" y="6" width={W - 12} height={H - 12} fill="#8FC3EE" />
        const inside = fig.layout === 'subset' && code === 'ab' ? [1] : idx(code)
        for (const i of inside) el = <g clipPath={`url(#${uid}c${i})`}>{el}</g>
        return <g key={code} mask={`url(#${uid}m${code})`} opacity=".75">{el}</g>
      })}
      <text x="16" y="25" fontSize="14" fontFamily="Georgia, serif" fill={SOFT}>ξ</text>
      {G.c.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="1.6" />)}
      {G.c.map((_, i) => <Lines key={'l' + i} x={G.lab[i][0]} y={G.lab[i][1]} lines={names[i]} tc={tc} anchor="middle" size={13} weight={800} fill={INK} />)}
      {Object.entries(fig.items || {}).map(([code, list]) => {
        const [ax, ay] = G.at[code]
        const per = code.length > 1 || code === 'o' ? 2 : 3
        const rows = Math.ceil(list.length / per)
        return list.map((v, k) => {
          const r = Math.floor(k / per), inRow = Math.min(per, list.length - r * per), col = k % per
          return <text key={code + k} x={ax + (col - (inRow - 1) / 2) * 19} y={ay + (r - (rows - 1) / 2) * 16 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-ui)" fill={INK}>{tc(v)}</text>
        })
      })}
    </Svg>
  )
}

/* ---------- Maths: network (graph theory) ----------
   nodes: [{ id, x, y, label? }] in a 300 × h box
   edges: [{ a, b, w?, dir?: true (arrow a → b), bend?: px sideways for multiple edges }]; a === b draws a loop
   (loop?: 'up' | 'down' | 'left' | 'right'). */
function Network({ fig, tc }) {
  const W = 300, H = fig.h || 190
  const N = Object.fromEntries(fig.nodes.map((n) => [n.id, n]))
  const LOOP = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
  return (
    <Svg w={W} h={H}>
      {fig.edges.map((e, i) => {
        const A = N[e.a], B = N[e.b]
        const col = e.color || INK
        if (e.a === e.b) {
          const [dx, dy] = LOOP[e.loop || 'up']
          const cx = A.x + dx * 20, cy = A.y + dy * 20
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="12" fill="none" stroke={col} strokeWidth="1.8" />
              {e.w != null && <EdgeLabel x={A.x + dx * 40} y={A.y + dy * 40 + 4} text={e.w} tc={tc} />}
            </g>
          )
        }
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2
        const len = Math.hypot(B.x - A.x, B.y - A.y) || 1
        const nx = -(B.y - A.y) / len, ny = (B.x - A.x) / len
        const bend = e.bend || 0
        const C = [mx + nx * bend * 2, my + ny * bend * 2]
        const mid = [0.25 * A.x + 0.5 * C[0] + 0.25 * B.x, 0.25 * A.y + 0.5 * C[1] + 0.25 * B.y]
        let arrow = null
        if (e.dir) {
          const tx = B.x - C[0], ty = B.y - C[1], tl = Math.hypot(tx, ty) || 1
          const ux = tx / tl, uy = ty / tl
          const px = B.x - ux * 13, py = B.y - uy * 13
          arrow = <path d={`M${f1(px)} ${f1(py)} L${f1(px - ux * 9 - uy * 4.5)} ${f1(py - uy * 9 + ux * 4.5)} L${f1(px - ux * 9 + uy * 4.5)} ${f1(py - uy * 9 - ux * 4.5)} Z`} fill={col} />
        }
        return (
          <g key={i}>
            <path d={`M${A.x} ${A.y} Q${f1(C[0])} ${f1(C[1])} ${B.x} ${B.y}`} fill="none" stroke={col} strokeWidth="1.8" />
            {arrow}
            {e.w != null && <EdgeLabel x={mid[0]} y={mid[1] + 4} text={e.w} tc={tc} />}
          </g>
        )
      })}
      {fig.nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="11" fill="#fff" stroke={INK} strokeWidth="1.6" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-ui)" fill={INK}>{tc(n.label ?? n.id)}</text>
        </g>
      ))}
    </Svg>
  )
}
function EdgeLabel({ x, y, text, tc }) {
  const s = String(tc(text))
  const w = s.length * 6.6 + 8
  return (
    <g>
      <rect x={x - w / 2} y={y - 12} width={w} height="15" rx="4" fill="#fff" stroke="#E6E1D3" />
      <text x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="750" fontFamily="var(--font-ui)" fill="#2364AA">{s}</text>
    </g>
  )
}

/* ---------- Maths F3 Ch 4: Scale Drawings (pair | grid | map) ---------- */
function ScaleDraw({ fig, tc, animate }) {
  const mode = fig.mode || 'pair'
  if (mode === 'grid') {
    const cols = fig.cols || 8, rows = fig.rows || 5, S = 26
    const x0 = 26, y0 = 20, W = x0 * 2 + cols * S, H = y0 + rows * S + 34
    const poly = (pts) => 'M' + pts.map(([a, b]) => `${x0 + a * S} ${y0 + b * S}`).join(' L') + ' Z'
    const d = poly(fig.pts || [[1, 1], [5, 1], [5, 4], [1, 4]])
    const d2 = fig.pts2 ? poly(fig.pts2) : null
    return (
      <Svg w={Math.max(W, 240)} h={H}>
        {Array.from({ length: cols + 1 }, (_, i) => (
          <line key={'v' + i} x1={x0 + i * S} y1={y0} x2={x0 + i * S} y2={y0 + rows * S} stroke="#CBD6D0" strokeWidth="1" />
        ))}
        {Array.from({ length: rows + 1 }, (_, i) => (
          <line key={'h' + i} x1={x0} y1={y0 + i * S} x2={x0 + cols * S} y2={y0 + i * S} stroke="#CBD6D0" strokeWidth="1" />
        ))}
        {animate ? (
          <>
            <motion.path d={d} fill="#D2F46C" stroke="#14966A" strokeWidth="2.4" strokeLinejoin="round" initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 0.32 }} transition={{ duration: 0.9, ease: 'easeInOut' }} />
            {d2 && <motion.path d={d2} fill="#6FAEE3" stroke="#2364AA" strokeWidth="2.2" strokeLinejoin="round" initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 0.28 }} transition={{ duration: 0.9, delay: 0.5, ease: 'easeInOut' }} />}
          </>
        ) : (
          <>
            <path d={d} fill="#DDF0E4" fillOpacity="0.65" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            {d2 && <path d={d2} fill="#DCEEF7" fillOpacity="0.6" stroke="#2364AA" strokeWidth="2" strokeLinejoin="round" />}
          </>
        )}
        {fig.gridLabel && (
          <g>
            <line x1={x0} y1={y0 + rows * S + 14} x2={x0 + S} y2={y0 + rows * S + 14} stroke={INK} strokeWidth="1.6" />
            <line x1={x0} y1={y0 + rows * S + 10} x2={x0} y2={y0 + rows * S + 18} stroke={INK} strokeWidth="1.2" />
            <line x1={x0 + S} y1={y0 + rows * S + 10} x2={x0 + S} y2={y0 + rows * S + 18} stroke={INK} strokeWidth="1.2" />
            <Lines x={x0 + S + 8} y={y0 + rows * S + 18} lines={fig.gridLabel} tc={tc} size={11} weight={700} fill={INK} />
          </g>
        )}
        {fig.label && <Lines x={x0 + (cols * S) / 2} y={y0 - 6} lines={fig.label} tc={tc} anchor="middle" size={11} weight={750} fill={INK} />}
        {fig.note && <Lines x={x0 + cols * S} y={y0 + rows * S + 18} lines={fig.note} tc={tc} anchor="end" size={10.5} weight={700} fill={SOFT} />}
      </Svg>
    )
  }

  if (mode === 'map') {
    const W = 330, H = 166
    const pts = fig.pts || []
    const byName = Object.fromEntries(pts.map((p) => [p.id || p.name, p]))
    return (
      <Svg w={W} h={H}>
        <rect x="8" y="8" width={W - 16} height={H - 36} rx="12" fill="#F5F8F3" stroke="#D5E0D9" strokeWidth="1.2" />
        {(fig.segs || []).map((s, i) => {
          const a = byName[s.from], b = byName[s.to]
          if (!a || !b) return null
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
          return (
            <g key={i}>
              {animate ? (
                <motion.line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#14966A" strokeWidth="2.6" strokeDasharray={s.dash ? '5 4' : undefined} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.75, delay: 0.15 + i * 0.3 }} />
              ) : (
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#2364AA" strokeWidth="2.2" strokeDasharray={s.dash ? '5 4' : undefined} />
              )}
              {s.label && <Lines x={mx + (s.dx || 0)} y={my + (s.dy ?? -8)} lines={s.label} tc={tc} anchor="middle" size={11} weight={800} fill={INK} />}
            </g>
          )
        })}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4.5" fill={INK} />
            <circle cx={p.x} cy={p.y} r="2" fill="#D2F46C" />
            <Lines x={p.x + (p.dx || 0)} y={p.y + (p.dy ?? 17)} lines={p.name} tc={tc} anchor="middle" size={11.5} weight={800} fill={INK} />
          </g>
        ))}
        {fig.scaleBar && (
          <g>
            <rect x="18" y={H - 20} width="120" height="16" rx="6" fill="#E9F3D2" stroke="#14966A" strokeWidth="1" />
            <Lines x={78} y={H - 8} lines={fig.scaleBar} tc={tc} anchor="middle" size={10.5} weight={800} fill={INK} />
          </g>
        )}
      </Svg>
    )
  }

  const obj = fig.obj || {}
  const draw = fig.draw || {}
  const bigObj = obj.size !== 'small'
  const bigDraw = draw.size === 'big'
  const ow = bigObj ? 102 : 58, oh = bigObj ? 70 : 40
  const dw = bigDraw ? 102 : 58, dh = bigDraw ? 70 : 40
  const ox = 28 + (102 - ow) / 2, oy = 42 + (70 - oh) / 2
  const dx = 212 + (102 - dw) / 2, dy = 42 + (70 - dh) / 2
  const shapeEl = (sh, x, y, w, h, fill, stroke) => {
    if (sh === 'tri') {
      return (
        <>
          <polygon points={`${x},${y + h} ${x + w},${y + h} ${x},${y}`} fill={fill} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d={`M${x} ${y + h - 9} H${x + 9} V${y + h}`} fill="none" stroke={stroke} strokeWidth="1.1" />
        </>
      )
    }
    return <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} stroke={stroke} strokeWidth="1.8" />
  }
  return (
    <Svg w={344} h={158}>
      <Lines x={ox + ow / 2} y={20} lines={obj.title || { en: 'Object', ms: 'Objek' }} tc={tc} anchor="middle" size={11.5} weight={800} fill={INK} />
      {shapeEl(obj.shape, ox, oy, ow, oh, '#EAF4EF', INK)}
      {obj.w && <Lines x={ox + ow / 2} y={oy + oh + 16} lines={obj.w} tc={tc} anchor="middle" size={11.5} weight={750} fill={INK} />}
      {obj.h && <Lines x={ox - 6} y={oy + oh / 2 + 4} lines={obj.h} tc={tc} anchor="end" size={11.5} weight={750} fill={INK} />}
      {obj.hyp && <Lines x={ox + ow / 2 + 8} y={oy + oh / 2 - 4} lines={obj.hyp} tc={tc} anchor="start" size={11} weight={750} fill={INK} />}

      {animate ? (
        <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.25 }}>
          <line x1="142" y1="77" x2="196" y2="77" stroke="#14966A" strokeWidth="2.2" />
          <path d="M192 71 L202 77 L192 83 Z" fill="#14966A" />
          {fig.scale && (
            <>
              <rect x="143" y="48" width="58" height="20" rx="7" fill="#D2F46C" stroke="#14966A" strokeWidth="1.1" />
              <Lines x={172} y={62} lines={fig.scale} tc={tc} anchor="middle" size={10.5} weight={850} fill={INK} />
            </>
          )}
        </motion.g>
      ) : (
        <g>
          <line x1="142" y1="77" x2="196" y2="77" stroke={SOFT} strokeWidth="1.8" />
          <path d="M192 72 L201 77 L192 82 Z" fill={SOFT} />
          {fig.scale && <Lines x={172} y={67} lines={fig.scale} tc={tc} anchor="middle" size={10.5} weight={800} fill="#14966A" />}
        </g>
      )}

      {animate ? (
        <motion.g initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.5 }} style={{ transformOrigin: `${dx + dw / 2}px ${dy + dh / 2}px` }}>
          <Lines x={dx + dw / 2} y={20} lines={draw.title || { en: 'Scale drawing', ms: 'Lukisan berskala' }} tc={tc} anchor="middle" size={11.5} weight={800} fill="#14966A" />
          {shapeEl(draw.shape || obj.shape, dx, dy, dw, dh, '#E9F3D2', '#14966A')}
          {draw.w && <Lines x={dx + dw / 2} y={dy + dh + 16} lines={draw.w} tc={tc} anchor="middle" size={11.5} weight={800} fill="#14966A" />}
          {draw.h && <Lines x={dx - 6} y={dy + dh / 2 + 4} lines={draw.h} tc={tc} anchor="end" size={11.5} weight={800} fill="#14966A" />}
          {draw.hyp && <Lines x={dx + dw / 2 + 8} y={dy + dh / 2 - 4} lines={draw.hyp} tc={tc} anchor="start" size={11} weight={800} fill="#14966A" />}
        </motion.g>
      ) : (
        <g>
          <Lines x={dx + dw / 2} y={20} lines={draw.title || { en: 'Scale drawing', ms: 'Lukisan berskala' }} tc={tc} anchor="middle" size={11.5} weight={800} fill={INK} />
          {shapeEl(draw.shape || obj.shape, dx, dy, dw, dh, '#E6EFF8', '#2364AA')}
          {draw.w && <Lines x={dx + dw / 2} y={dy + dh + 16} lines={draw.w} tc={tc} anchor="middle" size={11.5} weight={750} fill={INK} />}
          {draw.h && <Lines x={dx - 6} y={dy + dh / 2 + 4} lines={draw.h} tc={tc} anchor="end" size={11.5} weight={750} fill={INK} />}
          {draw.hyp && <Lines x={dx + dw / 2 + 8} y={dy + dh / 2 - 4} lines={draw.hyp} tc={tc} anchor="start" size={11} weight={750} fill={INK} />}
        </g>
      )}
    </Svg>
  )
}

/* ---------- Maths F3 Ch 5: Right-angled Triangle for Trigonometry ---------- */
function Trig({ fig, tc, animate }) {
  const W = 310, H = fig.ratio && animate ? 210 : 186
  const A = [72, 34], B = [72, 148], C = [244, 148]
  const v = fig.v || ['P', 'Q', 'R']
  const atTop = fig.at === 'top'
  const hi = new Set(fig.highlight || (animate ? ['opp', 'adj', 'hyp'] : []))
  const oppCol = animate && hi.has('opp') ? '#14966A' : INK
  const adjCol = animate && hi.has('adj') ? '#2364AA' : INK
  const hypCol = animate && hi.has('hyp') ? '#D94B38' : INK
  const vCol = atTop ? adjCol : oppCol
  const bCol = atTop ? oppCol : adjCol
  const D = fig.split ? [154, 148] : null

  return (
    <Svg w={W} h={H}>
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="#F2F7F4" stroke="none" />
      <path d={`M${B[0]} ${B[1] - 13} H${B[0] + 13} V${B[1]}`} fill="none" stroke={INK} strokeWidth="1.4" />

      {fig.angle && !atTop && (
        <g>
          <path d={`M${C[0] - 32} ${C[1]} A32 32 0 0 1 ${C[0] - 26.5} ${C[1] - 17.5}`} fill="none" stroke="#C73A2B" strokeWidth="1.8" />
          <Lines x={C[0] - 42} y={C[1] - 7} lines={fig.angle} tc={tc} anchor="end" size={12.5} weight={800} fill="#C73A2B" />
        </g>
      )}
      {fig.angle && atTop && (
        <g>
          <path d={`M${A[0]} ${A[1] + 28} A28 28 0 0 0 ${A[0] + 23.2} ${A[1] + 15.5}`} fill="none" stroke="#C73A2B" strokeWidth="1.8" />
          <Lines x={A[0] + 16} y={A[1] + 38} lines={fig.angle} tc={tc} anchor="start" size={12.5} weight={800} fill="#C73A2B" />
        </g>
      )}

      {D && (
        <g>
          <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={SOFT} strokeWidth="1.5" strokeDasharray={fig.split.dash ? '4 3' : undefined} />
          <circle cx={D[0]} cy={D[1]} r="2.8" fill={INK} />
          <Lines x={D[0]} y={D[1] + 15} lines={fig.split.label || 'S'} tc={tc} anchor="middle" size={11.5} weight={800} fill={INK} />
          {fig.split.inner && <Lines x={(A[0] + D[0]) / 2 + 12} y={(A[1] + D[1]) / 2 + 4} lines={fig.split.inner} tc={tc} anchor="start" size={11} weight={750} fill={SOFT} />}
        </g>
      )}

      {animate ? (
        <>
          <motion.line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={vCol} strokeWidth={vCol !== INK ? 3.2 : 1.8} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: 0.1 }} />
          <motion.line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={bCol} strokeWidth={bCol !== INK ? 3.2 : 1.8} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: 0.35 }} />
          <motion.line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={hypCol} strokeWidth={hypCol !== INK ? 3.2 : 1.8} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.65, delay: 0.6 }} />
        </>
      ) : (
        <>
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}

      <Lines x={A[0] - 8} y={A[1] - 4} lines={v[0]} tc={tc} anchor="end" size={12.5} weight={800} fill={INK} />
      <Lines x={B[0] - 10} y={B[1] + 14} lines={v[1]} tc={tc} anchor="end" size={12.5} weight={800} fill={INK} />
      <Lines x={C[0] + 8} y={C[1] + 14} lines={v[2]} tc={tc} anchor="start" size={12.5} weight={800} fill={INK} />

      {fig.opp && <Lines x={atTop ? (B[0] + C[0]) / 2 : B[0] - 10} y={atTop ? B[1] + 20 : (A[1] + B[1]) / 2 + 4} lines={fig.opp} tc={tc} anchor={atTop ? 'middle' : 'end'} size={12} weight={800} fill={oppCol} />}
      {fig.adj && !D && <Lines x={atTop ? B[0] - 10 : (B[0] + C[0]) / 2} y={atTop ? (A[1] + B[1]) / 2 + 4 : B[1] + 20} lines={fig.adj} tc={tc} anchor={atTop ? 'end' : 'middle'} size={12} weight={800} fill={adjCol} />}
      {D && fig.split.left && <Lines x={(B[0] + D[0]) / 2} y={B[1] + 28} lines={fig.split.left} tc={tc} anchor="middle" size={11} weight={750} fill={bCol} />}
      {D && fig.split.right && <Lines x={(D[0] + C[0]) / 2} y={B[1] + 28} lines={fig.split.right} tc={tc} anchor="middle" size={11} weight={750} fill={bCol} />}
      {fig.hyp && <Lines x={(A[0] + C[0]) / 2 + 12} y={(A[1] + C[1]) / 2 - 8} lines={fig.hyp} tc={tc} anchor="start" size={12} weight={800} fill={hypCol} />}

      {animate && fig.ratio && (
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.95 }}>
          <rect x="44" y="176" width="222" height="26" rx="10" fill="#13221C" />
          <Lines x={155} y={193} lines={fig.ratio} tc={tc} anchor="middle" size={11.5} weight={800} fill="#D2F46C" />
        </motion.g>
      )}
    </Svg>
  )
}

const FIGS = { scaledraw: ScaleDraw, trig: Trig, geometry: GeometryDiagram, cartesian: Cartesian, dims: Dims, venn: Venn, sets: SetVenn, network: Network, hazard: Hazard, dissolve: Dissolve, alloy: Alloy, dent: Dent, composite: Composite, chains: Chains, soap: Soap, ptable: PTable, heat: Heat, titration: Titration, brownring: BrownRing, tubes: Tubes, beakers: Beakers, table: Table, shells: Shells, metal: Metal, struct: Struct, flowmap: FlowMap, dehydrate: Dehydrate, energylevel: EnergyLevel, calorimeter: Calorimeter, combust: Combust, empirical: Empirical, rategraph: RateGraph, rateapp: RateApp, energyprofile: EnergyProfile, particles: Particles, states: States, atommodel: AtomModel, meltapp: MeltApp, nuclide: Nuclide, voltcell: VoltCell, electrolysis: Electrolysis, utube: UTube, rustdrop: RustDrop, furnace: Furnace }

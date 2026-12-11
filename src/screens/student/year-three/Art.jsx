import { Pip, Badge as BaseBadge, tones as baseTones } from '../year-one/Art.jsx'

export { Pip }
export const tones = [...baseTones, '#dff3e4'] // 9 topic tones for Year 3's 9 chapters

export function Badge3({ n }) {
  if (n <= 8) return <BaseBadge n={n} />
  // Topic 9: Pie chart badge
  return (
    <svg className="y-badge" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="#4b8fe2" stroke="#193e49" strokeWidth="3" />
      <path d="M32 32 L32 8 A24 24 0 0 1 56 32 Z" fill="#f6b243" stroke="#193e49" strokeWidth="2.5" />
      <path d="M32 32 L56 32 A24 24 0 0 1 32 56 Z" fill="#48b885" stroke="#193e49" strokeWidth="2.5" />
    </svg>
  )
}

/** Year 3 Prisms & Regular Polygons */
export function PolyArt({ show }) {
  if (show === 'triprism') {
    return (
      <svg className="y3-poly" viewBox="0 0 180 120" aria-hidden="true">
        <polygon points="34,94 94,94 64,30" fill="#a8e0c9" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="64,30 144,18 170,82 94,94" fill="#77cfba" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
        <line x1="34" y1="94" x2="114" y2="82" stroke="#193e49" strokeWidth="2" strokeDasharray="5 4" />
      </svg>
    )
  }
  const sides = show === 'pentagon' ? 5 : show === 'octagon' ? 8 : 6
  const pts = Array.from({ length: sides }, (_, i) => {
    const a = (Math.PI * 2 * i) / sides - Math.PI / 2
    return `${(60 + 46 * Math.cos(a)).toFixed(1)},${(60 + 46 * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <svg className="y3-poly" viewBox="0 0 120 120" aria-hidden="true">
      <polygon points={pts} fill="#ffe18d" stroke="#b56d14" strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  )
}

/** Interactive Symmetry Folder on a Square (0..4 axes of symmetry) */
export function SymmetryArt({ count }) {
  const lines = [
    [60, 10, 60, 110],   // vertical
    [10, 60, 110, 60],   // horizontal
    [16, 16, 104, 104],  // diag 1
    [104, 16, 16, 104],  // diag 2
  ]
  return (
    <svg className="y3-poly" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="20" y="20" width="80" height="80" rx="4" fill="#dcecff" stroke="#1e5fa0" strokeWidth="3.5" />
      {lines.slice(0, count).map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d94b38" strokeWidth="3" strokeDasharray="6 4" />
      ))}
    </svg>
  )
}

/** Colour-coded SVG Pie Chart (Carta Pai) */
export function PieArt({ slices, t }) {
  const total = slices.reduce((s, x) => s + x.v, 0)
  let acc = -Math.PI / 2
  const cx = 70, cy = 70, r = 56
  return (
    <div className="y3-pie-wrap">
      <svg viewBox="0 0 140 140" className="y3-pie" aria-hidden="true">
        {slices.map((s, i) => {
          const a0 = acc
          const a1 = acc + (s.v / total) * Math.PI * 2
          acc = a1
          const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0)
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1)
          const large = a1 - a0 > Math.PI ? 1 : 0
          const mid = (a0 + a1) / 2
          const tx = cx + r * 0.62 * Math.cos(mid), ty = cy + r * 0.62 * Math.sin(mid)
          return (
            <g key={i}>
              <path d={`M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`} fill={s.color} stroke="#fff" strokeWidth="2.5" />
              <text x={tx} y={ty + 4} textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">{s.v}</text>
            </g>
          )
        })}
      </svg>
      <div className="y3-legend">
        {slices.map((s, i) => (
          <div key={i}><i style={{ background: s.color }} /><span>{t(s.label)} ({s.v})</span></div>
        ))}
      </div>
    </div>
  )
}

import { Fruit, Clock, Shape as BaseShape, Pencil, Pip, Badge, tones } from '../year-one/Art.jsx'

export { Fruit, Clock, Pencil, Pip, Badge, tones }

/** Extended shapes for Year 2: adds pyramid, cylinder and rectangle alongside Year 1 shapes. */
export function Shape2({ type }) {
  if (type === 'rectangle') {
    return (
      <svg className="y-shape" viewBox="0 0 96 96" aria-hidden="true">
        <rect x="10" y="24" width="76" height="48" rx="4" fill="#82c4f8" stroke="#1e5fa0" strokeWidth="4" />
      </svg>
    )
  }
  if (type === 'cylinder') {
    return (
      <svg className="y-shape" viewBox="0 0 96 96" aria-hidden="true">
        <path d="M22 24V70A26 11 0 0 0 74 70V24Z" fill="#77cfba" stroke="#186b58" strokeWidth="3.5" />
        <ellipse cx="48" cy="24" rx="26" ry="11" fill="#b7f0e2" stroke="#186b58" strokeWidth="3.5" />
      </svg>
    )
  }
  if (type === 'pyramid') {
    return (
      <svg className="y-shape" viewBox="0 0 96 96" aria-hidden="true">
        <polygon points="48,14 14,72 52,82" fill="#ffd977" stroke="#9e6212" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="48,14 52,82 84,66" fill="#f2ad3b" stroke="#9e6212" strokeWidth="3.2" strokeLinejoin="round" />
      </svg>
    )
  }
  return <BaseShape type={type} />
}

/** 3D Net (Bentangan) diagrams as printed in KSSR Tahun 2 textbook. */
export function NetArt({ net }) {
  if (net === 'pyramid') {
    return (
      <svg className="y2-net" viewBox="0 0 180 180" aria-hidden="true">
        <rect x="65" y="65" width="50" height="50" fill="#ffe18d" stroke="#193e49" strokeWidth="3" />
        <polygon points="65,65 115,65 90,20" fill="#a8e0c9" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="115,65 115,115 160,90" fill="#a8e0c9" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="65,115 115,115 90,160" fill="#a8e0c9" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="65,65 65,115 20,90" fill="#a8e0c9" stroke="#193e49" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    )
  }
  // Default: Cube net (6 equal squares in classic cross layout)
  const cells = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]]
  return (
    <svg className="y2-net" viewBox="0 0 200 156" aria-hidden="true">
      {cells.map(([cx, cy], i) => (
        <rect key={i} x={18 + cx * 40} y={18 + cy * 40} width="40" height="40" fill="#9cd3f8" stroke="#193e49" strokeWidth="3" />
      ))}
    </svg>
  )
}

/** KSSR Year 2 Weighing Scale Dial (0 – 1000 g). */
export function ScaleDial({ value, goal }) {
  const angle = (value / 1000) * 360 - 90
  const goalAngle = (goal / 1000) * 360 - 90
  const pt = (deg, r) => [110 + r * Math.cos((deg * Math.PI) / 180), 118 + r * Math.sin((deg * Math.PI) / 180)]
  const [nx, ny] = pt(angle, 52)
  const [gx, gy] = pt(goalAngle, 66)
  return (
    <svg className="y2-dial" viewBox="0 0 220 200" aria-hidden="true">
      <rect x="66" y="16" width="88" height="14" rx="6" fill="#f6a943" stroke="#9e6212" strokeWidth="2.5" />
      <rect x="102" y="30" width="16" height="16" fill="#5c7c87" />
      <circle cx="110" cy="118" r="72" fill="#fff" stroke="#276686" strokeWidth="6" />
      {Array.from({ length: 10 }, (_, i) => {
        const deg = i * 36 - 90
        const [x1, y1] = pt(deg, 58)
        const [x2, y2] = pt(deg, 67)
        const [tx, ty] = pt(deg, 46)
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#193e49" strokeWidth="2.5" />
            <text x={tx} y={ty + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#193e49">
              {i === 0 ? '0' : i * 100}
            </text>
          </g>
        )
      })}
      <circle cx={gx} cy={gy} r="5" fill="#d94b38" />
      <line x1="110" y1="118" x2={nx} y2={ny} stroke="#d94b38" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="118" r="7" fill="#193e49" />
      <text x="110" y="152" textAnchor="middle" fontSize="12" fontWeight="800" fill="#276686">g</text>
    </svg>
  )
}

/** KSSR Year 2 Measuring Cylinder (0 – 500 mℓ). */
export function BeakerArt({ value, goal }) {
  const h = (value / 500) * 140
  const gh = (goal / 500) * 140
  return (
    <svg className="y2-beaker" viewBox="0 0 220 190" aria-hidden="true">
      <rect x="74" y="20" width="76" height="150" rx="6" fill="#f7ffff" stroke="#276686" strokeWidth="4" />
      <rect x="77" y={167 - h} width="70" height={h} fill="#5fbbef" style={{ transition: 'all .3s' }} />
      {[100, 200, 300, 400, 500].map((m) => {
        const y = 167 - (m / 500) * 140
        return (
          <g key={m}>
            <line x1="74" y1={y} x2="90" y2={y} stroke="#193e49" strokeWidth="2.2" />
            <text x="158" y={y + 4} fontSize="11" fontWeight="800" fill="#193e49">{m} mℓ</text>
          </g>
        )
      })}
      <line x1="66" y1={167 - gh} x2="154" y2={167 - gh} stroke="#d94b38" strokeWidth="3" strokeDasharray="6 4" />
    </svg>
  )
}

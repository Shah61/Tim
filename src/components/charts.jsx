import { useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'

/* Sequential ramp (one hue, light → dark) for mastery magnitude */
export const RAMP = ['#EAF1EC', '#CFE2D7', '#A9CDB9', '#7BB297', '#4E9476', '#277458', '#0E4F3D']
export function rampColor(v) {
  const i = Math.max(0, Math.min(RAMP.length - 1, Math.floor((v / 100) * RAMP.length)))
  return RAMP[i]
}
export const rampInk = (v) => (v >= 58 ? '#fff' : 'var(--ink)')

/* ---------------- Progress ring ---------------- */
export function Ring({ value, size = 56, stroke = 6, color = 'var(--jade-2)', track = 'rgba(19,34,28,.08)', children, delay = 0, from = 0 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c * (1 - from / 100) }}
          animate={{ strokeDashoffset: c * (1 - Math.max(0.5, value) / 100) }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>{children}</div>
    </div>
  )
}

/* ---------------- Sparkline ---------------- */
export function Sparkline({ data, width = 72, height = 26, color = 'var(--jade-2)' }) {
  const { d, last } = useMemo(() => {
    const min = Math.min(...data) - 2
    const max = Math.max(...data) + 2
    const pts = data.map((v, i) => [(i / (data.length - 1)) * (width - 4) + 2, height - 3 - ((v - min) / (max - min)) * (height - 6)])
    return { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '), last: pts[pts.length - 1] }
  }, [data, width, height])
  return (
    <svg width={width} height={height}>
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="3" fill={color} stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
}

/* ---------------- Line chart with hover crosshair ---------------- */
export function LineChart({ data, labels, width = 330, height = 150, color = 'var(--jade-2)', min, max, format = (v) => v, target, targetLabel, dark, invert, selectedIndex = data.length - 1 }) {
  const pad = { l: 28, r: 12, t: 14, b: 22 }
  const lo = min ?? Math.min(...data, target ?? Infinity) - 4
  const hi = max ?? Math.max(...data, target ?? -Infinity) + 4
  const W = width - pad.l - pad.r
  const H = height - pad.t - pad.b
  const x = (i) => pad.l + (i / (data.length - 1)) * W
  const y = (v) => (invert ? pad.t + ((v - lo) / (hi - lo)) * H : pad.t + H - ((v - lo) / (hi - lo)) * H)
  const d = data.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ')
  const area = d + ` L${x(data.length - 1)} ${pad.t + H} L${x(0)} ${pad.t + H} Z`
  const [hover, setHover] = useState(null)
  const ref = useRef(null)
  const ticks = [lo, (lo + hi) / 2, hi]
  const ink = dark ? 'rgba(255,255,255,.55)' : 'var(--ink-3)'
  const grid = dark ? 'rgba(255,255,255,.08)' : 'rgba(19,34,28,.07)'
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const scale = r.width / width
    const px = (e.clientX - r.left) / scale
    const i = Math.round(((px - pad.l) / W) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }
  const gid = useMemo(() => 'lg' + Math.random().toString(36).slice(2), [])
  return (
    <div style={{ position: 'relative' }}>
      <svg ref={ref} viewBox={`0 0 ${width} ${height}`} width="100%" onPointerMove={onMove} onPointerLeave={() => setHover(null)} style={{ touchAction: 'none', overflow: 'visible' }}>
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity=".18" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((tv, i) => (
          <g key={i}>
            <line x1={pad.l} x2={width - pad.r} y1={y(tv)} y2={y(tv)} stroke={grid} strokeWidth="1" />
            <text x={pad.l - 6} y={y(tv) + 3.5} textAnchor="end" fontSize="10" fill={ink} fontWeight="600">{format(Math.round(tv * 10) / 10)}</text>
          </g>
        ))}
        {labels && labels.map((l, i) => (i % Math.ceil(labels.length / 6) === 0 || i === labels.length - 1) && (
          <text key={i} x={x(i)} y={height - 5} textAnchor="middle" fontSize="10" fill={ink} fontWeight="600">{l}</text>
        ))}
        {target != null && (
          <g>
            <line x1={pad.l} x2={width - pad.r} y1={y(target)} y2={y(target)} stroke={dark ? 'var(--lime)' : 'var(--ink)'} strokeWidth="1.5" strokeDasharray="4 4" opacity=".7" />
            {targetLabel && <text x={width - pad.r} y={y(target) - 5} textAnchor="end" fontSize="10" fontWeight="700" fill={dark ? 'var(--lime)' : 'var(--ink)'}>{targetLabel}</text>}
          </g>
        )}
        <motion.path d={area} fill={`url(#${gid})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />
        <motion.path d={d} fill="none" stroke={color} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
        <circle cx={x(selectedIndex)} cy={y(data[selectedIndex])} r="4.5" fill={color} stroke={dark ? 'var(--jade-deep)' : '#fff'} strokeWidth="2" />
        {hover != null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + H} stroke={ink} strokeWidth="1" />
            <circle cx={x(hover)} cy={y(data[hover])} r="5" fill={color} stroke={dark ? 'var(--jade-deep)' : '#fff'} strokeWidth="2" />
          </g>
        )}
      </svg>
      {hover != null && (
        <div className={'chart-tip ' + (dark ? 'dark' : '')} style={{ left: `${(x(hover) / width) * 100}%`, top: `${(y(data[hover]) / height) * 100}%` }}>
          <b>{format(data[hover])}</b>
          {labels && <span>{labels[hover]}</span>}
        </div>
      )}
    </div>
  )
}

/* ---------------- Week rhythm dots ---------------- */
export function RhythmDots({ days, labels, today, dark }) {
  return (
    <div className="rhythm">
      {/* rolling 7-day window that ends today */}
      {days.map((_, k) => (today + 1 + k) % 7).map((i) => [days[i], i]).map(([on, i]) => (
        <div key={i} className={'rhythm-day ' + (i === today ? 'today' : '')}>
          <motion.div
            className={'rhythm-dot ' + (on ? 'on' : '') + (dark ? ' dark' : '')}
            initial={false}
            animate={{ scale: on ? [1.25, 1] : 1 }}
            transition={{ duration: 0.4 }}
          >
            {on ? '✓' : ''}
          </motion.div>
          <span>{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}

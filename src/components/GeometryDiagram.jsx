/** The same construction is used for the stem, each worked line and the recap.
 * Overlay paths are drawn in their authored order. Labels stay above all strokes. */
function Marks({ marks, tc, trace = false }) {
  return marks.map(({ d, at, r, text, fill, dash, color, width, size }, i) => {
    const style = trace ? { '--trace-delay': Math.min(i * .34, 1.35) + 's' } : undefined
    if (d) return <path key={i} d={d} stroke={color} strokeWidth={width} fill={fill || 'none'} strokeDasharray={dash} pathLength={trace ? 1 : undefined} style={style} />
    if (text != null) return <text key={i} x={at[0]} y={at[1]} style={{...style, fontSize:size, color}}>{tc(text)}</text>
    return <circle key={i} cx={at[0]} cy={at[1]} r={r || 3} stroke={color} fill={r ? 'none' : 'currentColor'} pathLength={trace && r ? 1 : undefined} style={style} />
  })
}

export function GeometryDiagram({ fig, tc, stage, solved = false }) {
  const focus = fig.frames[stage]
  const words = m => m.text != null
  const labels = marks => marks.filter(words).map(m => solved && m.solution
    ? { ...m, text:m.solution, color:'#006546', size:15 } : m)
  return (
    <div className="geo-lesson">
      <svg viewBox={(!focus && fig.stemBox) || '0 0 320 ' + fig.h} role="img" aria-label={tc(focus?.caption || fig.caption)}>
        <Marks marks={fig.base.filter(m => !words(m))} tc={tc} />
        {focus && <g className="geo-trace" key={stage}><Marks marks={focus.marks.filter(m => !words(m))} trace tc={tc} /></g>}
        <Marks marks={labels(fig.base)} tc={tc} />
        {focus && <g className="geo-note" key={'note'+stage}><Marks marks={labels(focus.marks)} tc={tc} /></g>}
      </svg>
      {focus && <div className="geo-caption" key={stage}>{tc(focus.caption)}</div>}
    </div>
  )
}

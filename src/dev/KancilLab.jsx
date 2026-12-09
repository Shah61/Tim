import '../styles/clay.css'
import { useState } from 'react'
import { Tim, TimFace, FRAMES } from '../components/Tim.jsx'
import { ClayTree } from '../components/ClayTree.jsx'

// Dev-only sheet of Tim's clay clips. Open the app with ?kancil-lab
const CLIPS = Object.keys(FRAMES)
export default function KancilLab() {
  const [key, setKey] = useState(0)
  const [pct, setPct] = useState(70)
  return (
    <div style={{ padding: 24, background: '#F4F1E9', minHeight: '100vh', overflow: 'auto', height: '100vh', fontFamily: 'system-ui' }}>
      <button onClick={() => setKey((k) => k + 1)} style={{ padding: 8, background: '#fff', borderRadius: 8 }}>replay one-shots</button>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 36, marginTop: 40, alignItems: 'flex-end' }}>
        {CLIPS.map((c) => (
          <div key={c} style={{ textAlign: 'center' }}>
            <Tim size={150} clip={c} then={c} playKey={key} />
            <div style={{ fontWeight: 700, marginTop: 8 }}>{c}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, marginTop: 40, alignItems: 'flex-end' }}>
        {CLIPS.map((c) => <Tim key={c} size={48} clip={c} then={c} playKey={key} />)}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 30, padding: 16, background: '#fff', borderRadius: 20 }}>
        {CLIPS.map((c) => <TimFace key={c} size={56} clip={c} then={c} playKey={key} />)}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 12, padding: 16, background: '#0A3B2E', borderRadius: 20 }}>
        {CLIPS.map((c) => <TimFace key={c} size={40} clip={c} then={c} playKey={key} tone="jade" />)}
      </div>
      <div style={{ display: 'flex', gap: 30, marginTop: 30, alignItems: 'flex-end' }}>
        <Tim size={180} clip="wave" playKey={key} />
        <div>
          <input type="range" min="0" max="100" value={pct} onChange={(e) => setPct(+e.target.value)} />
          <ClayTree key={pct} pct={pct} from={Math.max(0, pct - 30)} height={240} />
        </div>
      </div>
    </div>
  )
}

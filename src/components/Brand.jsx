// The shared tutor mark also identifies the tutor in saved conversations.
import { Check, DotsThree, Ear, Waveform } from '@phosphor-icons/react'

export function BrandMark({ size = 28, light, style, className }) {
  return <svg className={className} style={style} aria-hidden="true" viewBox="0 0 48 48" width={size} height={size}>
    <rect width="48" height="48" rx="13" fill={light ? '#E6E9FF' : '#223789'} />
    <path d="M16 10h7v8h9v6h-9v7c0 2 1 3 3 3h3v6h-5c-6 0-8-3-8-8v-8h-5v-6h5z" fill={light ? '#263C94' : '#FAF5E7'} />
    <circle cx="35" cy="36" r="3" fill={light ? '#BF492C' : '#FF8861'} />
  </svg>
}

export function TutorMark({ size = 40, light, mood, talking, still, gesture, style, className }) {
  const Status = !still && (talking ? Waveform : mood === 'think' ? DotsThree : mood === 'listen' ? Ear : mood === 'joy' || gesture === 'cheer' ? Check : null)
  return <span className={'tutor-seal ' + (className || '')} style={{ width: size, height: size, ...style }}>
    <BrandMark size={size} light={light} />
    {Status && <span className="seal-status"><Status size="75%" weight="bold" /></span>}
  </span>
}

export function Wordmark({ size = 28, dot = 'var(--accent)', style }) {
  return <span className="wordmark display" aria-label="Tim." style={{ fontSize: size, ...style }}>tim<i className="wm-dot" style={{ background: dot }} /></span>
}

export function Logo({ size = 28, color = 'var(--ink)', mark = true, word = true }) {
  return <div className="row" style={{ gap: size * .28, color }}>
    {mark && <BrandMark size={size} />}
    {word && <Wordmark size={size * 1.02} />}
  </div>
}

export function TutorAvatar(props) {
  return <TutorMark {...props} />
}

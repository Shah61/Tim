import { motion } from 'motion/react'

/**
 * Kancil — the Faham tutor. Inspired by Sang Kancil, the clever mouse-deer of
 * Malay folk tales who out-thinks problems instead of overpowering them.
 * `variant="full"` is the illustrated character (primary school),
 * `variant="mark"` is the calm, grown-up glyph (secondary school).
 */
export function Kancil({ size = 96, mood = 'happy', talking = false, variant = 'full', light, style, className }) {
  if (variant === 'mark') return <KancilMark size={size} talking={talking} mood={mood} light={light} style={style} className={className} />

  const body = '#C98A52'
  const bodyDark = '#A86D3B'
  const inner = '#F4CFA6'
  const muzzle = '#F7E7D0'
  const dark = '#231811'

  const eyesClosed = mood === 'joy'
  const look = mood === 'think' ? { x: 2, y: -2.5 } : { x: 0, y: 0 }

  return (
    <motion.svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      style={{ overflow: 'visible', ...style }}
      className={className}
      animate={talking ? { y: [0, -2.5, 0, -1.5, 0] } : { y: 0 }}
      transition={talking ? { duration: 0.9, repeat: Infinity } : { duration: 0.3 }}
    >
      {/* shadow */}
      <ellipse cx="60" cy="114" rx="30" ry="4.5" fill="rgba(19,34,28,0.10)" />

      {/* sprout */}
      <motion.g
        style={{ transformOrigin: '60px 26px', transformBox: 'view-box' }}
        animate={{ rotate: [0, 6, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M60 30 C60 22 60 18 60 14" stroke="#3E8E4F" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M60 17 C52 16 47 10 47 4 C55 4 60 9 60 17Z" fill="#7CC456" />
        <path d="M60 15 C67 15 73 10 74 3 C66 3 60 8 60 15Z" fill="#9BD86A" />
      </motion.g>

      {/* ears */}
      <motion.g
        style={{ transformOrigin: '44px 44px', transformBox: 'view-box' }}
        animate={{ rotate: [0, 0, -9, 0, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, times: [0, 0.7, 0.76, 0.84, 1] }}
      >
        <ellipse cx="34" cy="30" rx="11" ry="23" transform="rotate(-30 34 30)" fill={body} />
        <ellipse cx="35" cy="32" rx="5.6" ry="15" transform="rotate(-30 35 32)" fill={inner} />
      </motion.g>
      <motion.g
        style={{ transformOrigin: '76px 44px', transformBox: 'view-box' }}
        animate={{ rotate: [0, 0, 8, 0, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 1], delay: 0.8 }}
      >
        <ellipse cx="86" cy="30" rx="11" ry="23" transform="rotate(30 86 30)" fill={body} />
        <ellipse cx="85" cy="32" rx="5.6" ry="15" transform="rotate(30 85 32)" fill={inner} />
      </motion.g>

      {/* head */}
      <path d="M60 32 C83 32 96 48 96 66 C96 88 80 104 60 104 C40 104 24 88 24 66 C24 48 37 32 60 32Z" fill={body} />
      <path d="M60 32 C70 32 77 35 82 40 C74 38 66 40 60 46 C54 40 46 38 38 40 C43 35 50 32 60 32Z" fill={bodyDark} opacity=".55" />
      {/* muzzle */}
      <ellipse cx="60" cy="86" rx="22" ry="16" fill={muzzle} />

      {/* cheeks */}
      <ellipse cx="35" cy="80" rx="6.5" ry="4" fill="#FF8E76" opacity=".38" />
      <ellipse cx="85" cy="80" rx="6.5" ry="4" fill="#FF8E76" opacity=".38" />

      {/* eyes */}
      {eyesClosed ? (
        <g stroke={dark} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M40 66 Q46 59 52 66" />
          <path d="M68 66 Q74 59 80 66" />
        </g>
      ) : (
        <motion.g
          style={{ transformOrigin: '60px 65px', transformBox: 'view-box' }}
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }}
        >
          <ellipse cx="46" cy="65" rx="6.6" ry="7.4" fill={dark} />
          <ellipse cx="74" cy="65" rx="6.6" ry="7.4" fill={dark} />
          <circle cx={48.4 + look.x} cy={62 + look.y} r="2.4" fill="#fff" />
          <circle cx={76.4 + look.x} cy={62 + look.y} r="2.4" fill="#fff" />
          <circle cx={44.6 + look.x} cy={68 + look.y} r="1.1" fill="#fff" opacity=".7" />
          <circle cx={72.6 + look.x} cy={68 + look.y} r="1.1" fill="#fff" opacity=".7" />
        </motion.g>
      )}

      {/* nose */}
      <path d="M54.5 79 C54.5 76.5 65.5 76.5 65.5 79 C65.5 82 62 84 60 84 C58 84 54.5 82 54.5 79Z" fill={dark} />
      <ellipse cx="58" cy="78.4" rx="1.8" ry="1" fill="#fff" opacity=".55" />

      {/* mouth */}
      {mood === 'wow' ? (
        <ellipse cx="60" cy="93" rx="4" ry="4.6" fill={dark} />
      ) : mood === 'think' ? (
        <path d="M55 92 Q60 91 65 92.5" stroke={dark} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      ) : talking ? (
        <motion.ellipse
          cx="60" cy="92" rx="5" fill={dark}
          animate={{ ry: [1.5, 4.2, 2, 3.6, 1.5] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      ) : (
        <path d={mood === 'joy' ? 'M52 89 Q60 99 68 89 Q60 93 52 89Z' : 'M53 89.5 Q60 96 67 89.5'} stroke={dark} strokeWidth="2.6" strokeLinecap="round" fill={mood === 'joy' ? dark : 'none'} />
      )}
    </motion.svg>
  )
}

function KancilMark({ size = 40, talking, style, className, mood, light }) {
  // light = lime tile with a jade face (for dark backgrounds)
  const bg = light ? '#D2F46C' : '#0E4F3D'
  const fg = light ? '#0E4F3D' : '#D2F46C'
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      style={{ overflow: 'visible', ...style }}
      className={className}
      animate={talking ? { scale: [1, 1.04, 1] } : { scale: 1 }}
      transition={talking ? { duration: 1.1, repeat: Infinity } : { duration: 0.3 }}
    >
      <rect x="0" y="0" width="64" height="64" rx="20" fill={bg} />
      <g fill={fg}>
        <motion.ellipse cx="22" cy="19" rx="5" ry="11" transform="rotate(-28 22 19)" animate={{ ry: [11, 11, 9.5, 11, 11] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.7, 0.75, 0.8, 1] }} />
        <motion.ellipse cx="42" cy="19" rx="5" ry="11" transform="rotate(28 42 19)" animate={{ ry: [11, 11, 9.5, 11, 11] }} transition={{ duration: 5.6, repeat: Infinity, times: [0, 0.5, 0.55, 0.6, 1], delay: 0.6 }} />
        <circle cx="32" cy="37" r="15" />
      </g>
      <motion.g
        style={{ transformOrigin: '32px 36px', transformBox: 'view-box' }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ duration: 4.6, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }}
      >
        {mood === 'joy' ? (
          <g stroke={bg} strokeWidth="2.4" strokeLinecap="round" fill="none">
            <path d="M23.5 36 Q26 32.5 28.5 36" />
            <path d="M35.5 36 Q38 32.5 40.5 36" />
          </g>
        ) : (
          <>
            <circle cx="26" cy="35" r="2.8" fill={bg} />
            <circle cx="38" cy="35" r="2.8" fill={bg} />
          </>
        )}
      </motion.g>
      <ellipse cx="32" cy="42.5" rx="2.6" ry="1.9" fill={bg} />
    </motion.svg>
  )
}

/* Brand mark + wordmark */
export function Logo({ size = 28, color = 'var(--ink)', mark = true, word = true }) {
  return (
    <div className="row" style={{ gap: size * 0.32, color }}>
      {mark && <BrandMark size={size} />}
      {word && (
        <span className="display" style={{ fontWeight: 800, fontSize: size * 0.95, letterSpacing: '-0.05em', lineHeight: 1 }}>
          faham<span style={{ color: 'var(--jade-3)' }}>.</span>
        </span>
      )}
    </div>
  )
}

export function BrandMark({ size = 28, light }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <rect width="64" height="64" rx="19" fill={light ? '#D2F46C' : '#0E4F3D'} />
      <ellipse cx="22.5" cy="20" rx="4.6" ry="10" transform="rotate(-28 22.5 20)" fill={light ? '#0E4F3D' : '#D2F46C'} />
      <ellipse cx="41.5" cy="20" rx="4.6" ry="10" transform="rotate(28 41.5 20)" fill={light ? '#0E4F3D' : '#D2F46C'} />
      <circle cx="32" cy="38" r="14" fill={light ? '#0E4F3D' : '#D2F46C'} />
    </svg>
  )
}

/** Tutor avatar that adapts to the student's age mode */
export function TutorAvatar({ mode, size = 36, talking, mood }) {
  if (mode === 'secondary') return <Kancil variant="mark" size={size} talking={talking} mood={mood} />
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.36, background: 'var(--lime-2)', display: 'grid', placeItems: 'center', overflow: 'hidden', flex: 'none' }}>
      <Kancil size={size * 1.05} talking={talking} mood={mood} style={{ marginTop: size * 0.12 }} />
    </div>
  )
}

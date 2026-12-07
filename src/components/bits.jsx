import { Translate, ChatTeardropText, Function as Fn, Flask, Scroll, Compass, BookOpenText, HandHeart, Wrench, Code, Atom, Drop, Leaf, Sigma } from '@phosphor-icons/react'
import { SUBJECTS } from '../data/curriculum.js'

const ICONS = { Translate, ChatTeardropText, Function: Fn, Flask, Scroll, Compass, BookOpenText, HandHeart, Wrench, Code, Atom, Drop, Leaf, Sigma }

export function SubjIcon({ id, size = 22, weight = 'duotone', color }) {
  const s = SUBJECTS[id]
  const I = ICONS[s?.icon] || BookOpenText
  return <I size={size} weight={weight} color={color || s?.color} />
}

export function SubjBadge({ id, size = 44, radius = 14 }) {
  const s = SUBJECTS[id]
  return (
    <span style={{ width: size, height: size, borderRadius: radius, background: s?.soft, display: 'grid', placeItems: 'center', flex: 'none' }}>
      <SubjIcon id={id} size={size * 0.5} />
    </span>
  )
}

export const TAGS = {
  repair: { en: 'Repair', ms: 'Baiki', color: 'var(--coral)', soft: 'var(--coral-soft)', ink: '#B23E22' },
  refresh: { en: 'Refresh', ms: 'Ingat semula', color: 'var(--kunyit)', soft: 'var(--kunyit-soft)', ink: '#8A5A00' },
  advance: { en: 'Advance', ms: 'Maju', color: 'var(--lime)', soft: 'var(--lime-2)', ink: '#3F5A00' },
}

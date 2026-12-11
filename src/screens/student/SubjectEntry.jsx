import { lazy, Suspense } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import { useT } from '../../lib/i18n.js'
import { useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import '../../styles/subject-entry.css'

const Subject = lazy(() => import('./Subject.jsx').then(module => ({ default: module.Subject })))
const YearOne = lazy(() => import('./year-one/YearOne.jsx').then(module => ({ default: module.YearOne })))
const YearTwo = lazy(() => import('./year-two/YearTwo.jsx').then(module => ({ default: module.YearTwo })))
const YearThree = lazy(() => import('./year-three/YearThree.jsx').then(module => ({ default: module.YearThree })))
const YearFour = lazy(() => import('./year-four/YearFour.jsx').then(module => ({ default: module.YearFour })))
const YearFive = lazy(() => import('./year-five/YearFive.jsx').then(module => ({ default: module.YearFive })))
const YearSix = lazy(() => import('./year-six/YearSix.jsx').then(module => ({ default: module.YearSix })))

// Opens a subject straight away. The short intro film that used to play first
// was removed; the clips are still in public/subjects/ if it ever comes back.
export function SubjectEntry({ id, view }) {
  const t = useT()
  const nav = useNav()
  const { state: {profile} } = useStore()
  const yr = profile?.level === 'primary' ? Number(profile.year) : null
  const primaryMath = id === 'mt' && yr >= 1 && yr <= 6
  const Primary = primaryMath ? [null, YearOne, YearTwo, YearThree, YearFour, YearFive, YearSix][yr] : null
  return <Suspense fallback={<div className="screen-root subject-wait">
    <button className="subject-wait-back" onClick={() => nav.pop()} aria-label={t('Back','Kembali')}><ArrowLeft size={20} /></button>
    <p role="status">{t('Opening subject…','Membuka subjek…')}</p>
  </div>}>
    {Primary ? <Primary /> : <Subject id={id} view={view} />}
  </Suspense>
}

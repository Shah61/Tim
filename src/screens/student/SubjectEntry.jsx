import { lazy, Suspense } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import { useT } from '../../lib/i18n.js'
import { useNav } from '../../lib/nav.jsx'
import '../../styles/subject-entry.css'

const Subject = lazy(() => import('./Subject.jsx').then(module => ({ default: module.Subject })))

// Opens a subject straight away. The short intro film that used to play first
// was removed; the clips are still in public/subjects/ if it ever comes back.
export function SubjectEntry({ id, view }) {
  const t = useT()
  const nav = useNav()
  return <Suspense fallback={<div className="screen-root subject-wait">
    <button className="subject-wait-back" onClick={() => nav.pop()} aria-label={t('Back','Kembali')}><ArrowLeft size={20} /></button>
    <p role="status">{t('Opening subject…','Membuka subjek…')}</p>
  </div>}>
    <Subject id={id} view={view} />
  </Suspense>
}

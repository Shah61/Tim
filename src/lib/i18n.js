import { useCallback } from 'react'
import { useStore } from './store.jsx'

/** Pick a string in the current language.
 *  tr('Hello', 'Helo', lang) · tr({en, ms}, undefined, lang) · tr(['Hello','Helo'], undefined, lang) */
export function tr(a, b, lang) {
  if (a == null) return ''
  if (typeof a === 'object' && !Array.isArray(a)) return lang === 'ms' ? (a.ms ?? a.en ?? '') : (a.en ?? a.ms ?? '')
  if (Array.isArray(a)) return lang === 'ms' ? (a[1] ?? a[0]) : a[0]
  if (b === undefined) return a
  return lang === 'ms' ? b : a
}

export function useT() {
  const { state } = useStore()
  const lang = state.lang
  return useCallback((a, b) => tr(a, b, lang), [lang])
}

export function useLang() {
  return useStore().state.lang
}

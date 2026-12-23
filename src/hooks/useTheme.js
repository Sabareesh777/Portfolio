import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-projects-theme'
const LIGHT_QUERY = '(prefers-color-scheme: light)'
const VALID_PREFS = new Set(['dark', 'light', 'system'])

function readStoredPreference() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved && VALID_PREFS.has(saved) ? saved : 'dark'
  } catch {
    return 'dark'
  }
}

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark'
}

export function useTheme() {
  const [preference, setPreferenceState] = useState(readStoredPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined

    const mq = window.matchMedia(LIGHT_QUERY)
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'light' : 'dark')
    }

    mq.addEventListener('change', handleChange)
    return () => {
      mq.removeEventListener('change', handleChange)
    }
  }, [])

  const setPreference = useCallback((nextPref) => {
    if (!VALID_PREFS.has(nextPref)) return
    setPreferenceState(nextPref)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextPref)
    } catch {
      // Storage unavailable (private browsing / restricted context); keep in-memory state
    }
  }, [])

  const resolvedTheme = preference === 'system' ? systemTheme : preference

  return { preference, resolvedTheme, setPreference }
}

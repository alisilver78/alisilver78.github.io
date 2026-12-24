import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import type { Language } from '../content'

export type Theme = 'lime' | 'cyan'

interface Preferences {
  language: Language
  theme: Theme
  setLanguage: (language: Language) => void
  setTheme: (theme: Theme) => void
  toggleLanguage: () => void
  toggleTheme: () => void
}

const PreferencesContext = createContext<Preferences | null>(null)

const safeGetItem = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    // Storage can throw in Safari with "Block All Cookies".
    return null
  }
}

const safeSetItem = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can throw in Safari with "Block All Cookies".
  }
}

export const readLanguage = (): Language => {
  if (safeGetItem('cv-language') === 'fa') return 'fa'
  // Storage can be blocked (Safari "Block All Cookies"); fall back to the
  // document attribute, which the provider keeps in sync.
  return document.documentElement.lang === 'fa' ? 'fa' : 'en'
}

const readTheme = (): Theme => (safeGetItem('cv-theme') === 'cyan' ? 'cyan' : 'lime')

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage)
  const [theme, setTheme] = useState<Theme>(readTheme)

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    safeSetItem('cv-language', language)
  }, [language])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    safeSetItem('cv-theme', theme)
  }, [theme])

  const value = useMemo<Preferences>(
    () => ({
      language,
      theme,
      setLanguage,
      setTheme,
      toggleLanguage: () => setLanguage((current) => (current === 'en' ? 'fa' : 'en')),
      toggleTheme: () => setTheme((current) => (current === 'lime' ? 'cyan' : 'lime')),
    }),
    [language, theme],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences(): Preferences {
  const context = useContext(PreferencesContext)
  if (!context) throw new Error('usePreferences must be used within PreferencesProvider')
  return context
}

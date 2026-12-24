import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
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

const readLanguage = (): Language =>
  localStorage.getItem('cv-language') === 'fa' ? 'fa' : 'en'

const readTheme = (): Theme =>
  localStorage.getItem('cv-theme') === 'cyan' ? 'cyan' : 'lime'

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage)
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    localStorage.setItem('cv-language', language)
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('cv-theme', theme)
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

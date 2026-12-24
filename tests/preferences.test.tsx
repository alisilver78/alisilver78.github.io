import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PreferencesProvider, usePreferences } from '../src/context/PreferencesContext'

function Probe() {
  const { language, theme, toggleLanguage, toggleTheme } = usePreferences()
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleLanguage}>toggle language</button>
      <button onClick={toggleTheme}>toggle theme</button>
    </div>
  )
}

const renderProbe = () =>
  render(
    <PreferencesProvider>
      <Probe />
    </PreferencesProvider>,
  )

describe('PreferencesContext', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    document.documentElement.dataset.theme = 'lime'
  })

  it('defaults to English and the lime theme', () => {
    renderProbe()
    expect(screen.getByTestId('language')).toHaveTextContent('en')
    expect(screen.getByTestId('theme')).toHaveTextContent('lime')
    expect(document.documentElement.dir).toBe('ltr')
    expect(document.documentElement.dataset.theme).toBe('lime')
  })

  it('switches to Persian RTL and persists the language', () => {
    renderProbe()
    fireEvent.click(screen.getByRole('button', { name: 'toggle language' }))
    expect(screen.getByTestId('language')).toHaveTextContent('fa')
    expect(document.documentElement.lang).toBe('fa')
    expect(document.documentElement.dir).toBe('rtl')
    expect(localStorage.getItem('cv-language')).toBe('fa')
  })

  it('switches to the cyan theme and persists it', () => {
    renderProbe()
    fireEvent.click(screen.getByRole('button', { name: 'toggle theme' }))
    expect(screen.getByTestId('theme')).toHaveTextContent('cyan')
    expect(document.documentElement.dataset.theme).toBe('cyan')
    expect(localStorage.getItem('cv-theme')).toBe('cyan')
  })

  it('honors pre-seeded preferences on mount', () => {
    localStorage.setItem('cv-language', 'fa')
    localStorage.setItem('cv-theme', 'cyan')
    renderProbe()
    expect(screen.getByTestId('language')).toHaveTextContent('fa')
    expect(screen.getByTestId('theme')).toHaveTextContent('cyan')
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.dataset.theme).toBe('cyan')
  })

  it('falls back to defaults when storage access throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage blocked')
      },
      setItem: () => {
        throw new Error('storage blocked')
      },
    })
    try {
      renderProbe()
      expect(screen.getByTestId('language')).toHaveTextContent('en')
      expect(screen.getByTestId('theme')).toHaveTextContent('lime')
      fireEvent.click(screen.getByRole('button', { name: 'toggle language' }))
      expect(screen.getByTestId('language')).toHaveTextContent('fa')
      expect(document.documentElement.dir).toBe('rtl')
    } finally {
      vi.unstubAllGlobals()
    }
  })
})

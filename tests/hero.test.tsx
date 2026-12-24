import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, renderHook, screen } from '@testing-library/react'
import { useCountUp } from '../src/hooks/useCountUp'
import { Hero } from '../src/components/Hero'
import { PreferencesProvider, usePreferences } from '../src/context/PreferencesContext'
import { cvByLanguage } from '../src/content'

function Harness() {
  const { language, toggleLanguage } = usePreferences()
  return (
    <>
      <Hero data={cvByLanguage[language]} />
      <button onClick={toggleLanguage}>change language</button>
    </>
  )
}

const renderHero = () =>
  render(
    <PreferencesProvider>
      <Harness />
    </PreferencesProvider>,
  )

describe('Hero and motion primitives', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    document.documentElement.dataset.theme = 'lime'
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    )
  })

  it('returns the final value immediately under reduced motion', () => {
    const { result } = renderHook(() => useCountUp(350))
    expect(result.current).toBe(350)
  })

  it('renders the statement, impact metrics, and English PDF link', () => {
    renderHero()
    expect(screen.getByText('Systems that stay up.')).toBeInTheDocument()
    expect(screen.getByText('350%')).toBeInTheDocument()
    expect(screen.getByText('99.99%')).toBeInTheDocument()
    expect(screen.getByText('44k+')).toBeInTheDocument()
    expect(screen.getByLabelText('44,000+')).toBeInTheDocument()
    expect(screen.getByTestId('hero-pdf-link')).toHaveAttribute('href', '/Alireza_CV.pdf')
  })

  it('invokes onNavigate with the about id for the About control when provided', () => {
    const onNavigate = vi.fn()
    render(
      <PreferencesProvider>
        <Hero data={cvByLanguage.en} onNavigate={onNavigate} />
      </PreferencesProvider>,
    )
    fireEvent.click(screen.getByRole('link', { name: /About ↓/ }))
    expect(onNavigate).toHaveBeenCalledWith('about')
  })

  it('mirrors to RTL and renders the Persian statement when language switches', () => {
    renderHero()
    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByText('سیستمی که پایدار می‌ماند.')).toBeInTheDocument()
    expect(screen.getByTestId('hero-pdf-link')).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
  })
})

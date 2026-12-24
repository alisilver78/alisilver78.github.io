import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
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

describe('Hero as a CV header', () => {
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

  it('renders the name as the main heading with role and statement sublines', () => {
    renderHero()
    // The hero renders two h1s: the screen headline and the print-only header block.
    for (const heading of screen.getAllByRole('heading', { level: 1 })) {
      expect(heading).toHaveTextContent('Alireza Mohammad Gholizadegan')
    }
    expect(screen.getByText('Software Engineer | Backend Engineer')).toBeInTheDocument()
    expect(screen.getByText('Focused on building reliable backend services with Go.')).toBeInTheDocument()
    expect(screen.getByText('Tehran / Ardabil, Iran · Available for remote work')).toBeInTheDocument()
  })

  it('renders the contact row as links', () => {
    renderHero()
    expect(screen.getByRole('link', { name: 'alireza.mg.g@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:alireza.mg.g@gmail.com',
    )
    expect(screen.getByRole('link', { name: '+98 935 889 8309' })).toHaveAttribute('href', 'tel:+989358898309')
    expect(screen.getByRole('link', { name: 'github.com/alisilver78' })).toHaveAttribute(
      'href',
      'https://github.com/alisilver78',
    )
    expect(screen.getByRole('link', { name: 'linkedin.com/in/alireza-gholizadean' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/alireza-gholizadean/',
    )
  })

  it('renders the portrait in the hero', () => {
    renderHero()
    expect(screen.getByRole('img', { name: 'Alireza Mohammad Gholizadegan' })).toHaveAttribute('src', '/photo.jpg')
  })

  it('renders the focus areas strip instead of impact metrics', () => {
    renderHero()
    expect(screen.queryByLabelText('44,000+')).not.toBeInTheDocument()
    expect(screen.getByText('Go')).toBeInTheDocument()
    expect(screen.getByText('Full-Stack')).toBeInTheDocument()
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('AI-Assisted Development')).toBeInTheDocument()
  })

  it('renders the English PDF link', () => {
    renderHero()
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
    expect(screen.getByText('متمرکز بر ساخت سرویس‌های بک‌اند پایدار با Go.')).toBeInTheDocument()
    expect(screen.getByText('مهندس نرم‌افزار | مهندس بک‌اند')).toBeInTheDocument()
    expect(screen.getByText('فول‌استک')).toBeInTheDocument()
    expect(screen.getByText('توسعه با کمک هوش مصنوعی')).toBeInTheDocument()
    expect(screen.getByTestId('hero-pdf-link')).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
  })
})

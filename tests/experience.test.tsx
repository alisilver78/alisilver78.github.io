import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { PreferencesProvider } from '../src/context/PreferencesContext'
import { Experience } from '../src/components/Experience'
import { cvByLanguage } from '../src/content'

const renderExperience = (lang: 'en' | 'fa') =>
  render(
    <PreferencesProvider>
      <Experience data={cvByLanguage[lang]} />
    </PreferencesProvider>,
  )

describe('Experience timeline', () => {
  beforeEach(() => {
    localStorage.clear()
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

  it('lists every company from the CV', () => {
    renderExperience('en')
    for (const company of ['AEC', 'NPG', 'SternX', 'Davilo']) {
      expect(screen.getAllByText(company).length).toBeGreaterThan(0)
    }
  })

  it('starts project cards collapsed and expands bullets on click', () => {
    renderExperience('en')
    const button = screen.getByRole('button', { name: /Mashhad Municipality/ })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    const panelId = button.getAttribute('aria-controls')
    expect(panelId).toBeTruthy()
    expect(document.getElementById(panelId!)).not.toBeInTheDocument()

    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    const expandedPanel = document.getElementById(panelId!)
    expect(expandedPanel).toBeInTheDocument()
    expect(within(expandedPanel!).getByText(/Citizen App \(Shahreman\)/)).toBeVisible()
  })

  it('renders the Persian timeline and project names', () => {
    renderExperience('fa')
    expect(screen.getByRole('button', { name: /شهرداری مشهد/ })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getAllByText(/ایرانسل/).length).toBeGreaterThan(0)
  })
})

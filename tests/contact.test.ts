import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { PreferencesProvider, usePreferences } from '../src/context/PreferencesContext'
import { Contact } from '../src/components/Contact'
import { cvByLanguage } from '../src/content'

function Harness() {
  const { language, toggleLanguage } = usePreferences()
  return createElement(
    'div',
    null,
    createElement(Contact, { data: cvByLanguage[language] }),
    createElement('button', { onClick: toggleLanguage }, 'change language'),
  )
}

const renderContact = () =>
  render(createElement(PreferencesProvider, null, createElement(Harness)))

describe('Contact section', () => {
  const writeText = vi.fn()
  const print = vi.fn()

  beforeEach(() => {
    localStorage.clear()
    writeText.mockClear()
    print.mockClear()
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    vi.stubGlobal('print', print)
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

  it('links to the English PDF and copies the email', () => {
    renderContact()
    expect(screen.getByTestId('contact-pdf-link')).toHaveAttribute('href', '/Alireza_CV.pdf')
    fireEvent.click(screen.getByRole('button', { name: /copy email/i }))
    expect(writeText).toHaveBeenCalledWith('alireza.mg.g@gmail.com')
  })

  it('calls window.print from the Print CV button', () => {
    renderContact()
    fireEvent.click(screen.getByRole('button', { name: /print cv/i }))
    expect(print).toHaveBeenCalledTimes(1)
  })

  it('follows the active language for the PDF link', () => {
    renderContact()
    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    expect(screen.getByTestId('contact-pdf-link')).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
  })

  it('localizes the contact card labels in Persian', () => {
    renderContact()
    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    expect(screen.getByText('ایمیل')).toBeInTheDocument()
    expect(screen.getByText('تلفن')).toBeInTheDocument()
    expect(screen.getByText('لینکدین')).toBeInTheDocument()
    expect(screen.getByText('گیت‌هاب')).toBeInTheDocument()
  })

  it('resets the copied feedback after ~2 seconds and announces it politely', async () => {
    vi.useFakeTimers()
    try {
      renderContact()
      const button = screen.getByRole('button', { name: /copy email/i })
      fireEvent.click(button)
      await act(async () => {
        await Promise.resolve()
        await Promise.resolve()
        await Promise.resolve()
      })
      expect(screen.getByText('Copied')).toBeInTheDocument()
      act(() => {
        vi.advanceTimersByTime(2000)
      })
      expect(screen.getByText('Copy email')).toBeInTheDocument()
      expect(document.querySelector('[aria-live="polite"]')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })

  it('provides a compact print stylesheet with light paper and hidden chrome', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/global.css'), 'utf8')
    const printBlock = css.slice(css.indexOf('@media print'))
    expect(printBlock).toContain('@media print')
    expect(printBlock).toContain('[data-print-hide]')
    expect(printBlock).toContain('display: none')
    expect(printBlock).toContain('#ffffff')
  })

  it('neutralizes reveal motion styles in print and clips horizontal overflow', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/global.css'), 'utf8')
    expect(css).toContain('overflow-x: clip')
    const printBlock = css.slice(css.indexOf('@media print'))
    expect(printBlock).toContain('main,')
    expect(printBlock).toContain('main *')
    expect(printBlock).toContain('opacity: 1 !important')
    expect(printBlock).toContain('transform: none !important')
    expect(printBlock).toContain('visibility: visible !important')
    expect(printBlock).toContain('animation: none !important')
    expect(printBlock).toContain('.print-role')
    expect(printBlock).toContain('break-inside: auto')
    expect(printBlock).toContain('.print-project')
    expect(printBlock).toContain('break-inside: avoid')
    expect(printBlock).toContain('#about .print-grid')
    expect(printBlock).toContain('display: block')
    expect(printBlock).toContain('#hero [data-print-only]')
    expect(printBlock).toContain('max-width: none')
    expect(printBlock).toContain('padding: 0')
  })
})

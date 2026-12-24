import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { PreferencesProvider, usePreferences } from '../src/context/PreferencesContext'
import { Contact } from '../src/components/Contact'
import { cvByLanguage } from '../src/content'

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Declarations of the print rule whose complete selector is exactly `selector`. */
const printRule = (printBlock: string, selector: string): string => {
  const match = printBlock.match(new RegExp(`(?:^|\\n)\\s*${escapeRegExp(selector)}\\s*\\{([^}]*)\\}`))
  expect(match, `print stylesheet must declare a "${selector}" rule`).not.toBeNull()
  return match![1]
}

/** Lets pending promise callbacks (clipboard -> fallback -> state) run to completion. */
const flushPromises = async () => {
  await act(async () => {
    for (let i = 0; i < 5; i++) await Promise.resolve()
  })
}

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
  // jsdom ships no document.execCommand; install a mock around every test.
  const execCommand = vi.fn()

  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'en'
    writeText.mockReset()
    print.mockClear()
    execCommand.mockReset().mockReturnValue(true)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      writable: true,
      value: execCommand,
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

  afterEach(() => {
    delete (document as unknown as { execCommand?: unknown }).execCommand
    vi.unstubAllGlobals()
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

  it('names the copy button by its visible text, not an overriding aria-label', () => {
    renderContact()
    const button = screen.getByRole('button', { name: 'Copy email' })
    expect(button).not.toHaveAttribute('aria-label')
    expect(button).toHaveTextContent('Copy email')

    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    expect(screen.getByRole('button', { name: 'کپی ایمیل' })).not.toHaveAttribute('aria-label')
  })

  it('announces the copied feedback in Persian', async () => {
    renderContact()
    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    fireEvent.click(screen.getByRole('button', { name: 'کپی ایمیل' }))
    await flushPromises()
    expect(screen.getByText('کپی شد')).toBeInTheDocument()
  })

  it('reports "Copied" through the execCommand fallback when the clipboard API rejects', async () => {
    writeText.mockRejectedValue(new Error('NotAllowedError'))
    renderContact()

    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
    await flushPromises()

    expect(writeText).toHaveBeenCalledWith('alireza.mg.g@gmail.com')
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(screen.getByText('Copied')).toBeInTheDocument()
  })

  it.each([
    ['returns false', () => false],
    ['throws', () => {
      throw new Error('The document has been terminated.')
    }],
  ])('does not claim "Copied" when the fallback copy %s', async (_case, fallback) => {
    writeText.mockRejectedValue(new Error('NotAllowedError'))
    execCommand.mockImplementation(fallback)
    renderContact()

    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
    await flushPromises()

    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(screen.queryByText('Copied')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument()
  })

  it('does not claim "Copied" when no copy mechanism exists at all', async () => {
    writeText.mockRejectedValue(new Error('NotAllowedError'))
    delete (document as unknown as { execCommand?: unknown }).execCommand
    renderContact()

    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
    await flushPromises()

    expect(screen.queryByText('Copied')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument()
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

  it('lets the experience timeline paginate as normal block flow in print', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/global.css'), 'utf8')
    const printBlock = css.slice(css.indexOf('@media print'))

    // A column flex container is laid out as one unbreakable unit on paper, which
    // pushes the whole timeline to the next page and leaves page one mostly blank.
    const list = printRule(printBlock, '#experience .space-y-12')
    expect(list).toContain('display: block')
    expect(list).not.toContain('flex')
    expect(list).not.toContain('gap')
    expect(list).toContain('margin-top: 6pt')
    expect(list).toContain('padding-inline-start: 12pt')

    // Roles may break across pages; the margin replaces the lost flex gap.
    const role = printRule(printBlock, '.print-role')
    expect(role).toContain('margin: 0 0 8pt')
    expect(role).toContain('break-inside: auto')

    // A role heading must stay attached to the content that follows it. The
    // company/period row alone is not enough: the role title is a sibling <p>,
    // so without it the title is what gets stranded at the bottom of a page.
    const keepWithNext = '#experience .print-role > div, #experience .print-role > p'
    expect(printRule(printBlock, keepWithNext)).toContain('break-after: avoid')
  })
})

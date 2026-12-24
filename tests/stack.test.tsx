import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { PreferencesProvider, usePreferences } from '../src/context/PreferencesContext'
import { StackExplorer } from '../src/components/StackExplorer'
import { Recognition } from '../src/components/Recognition'
import { cvByLanguage } from '../src/content'

const renderSections = () =>
  render(
    <PreferencesProvider>
      <StackExplorer data={cvByLanguage.en} />
      <Recognition data={cvByLanguage.en} />
    </PreferencesProvider>,
  )

describe('StackExplorer and Recognition', () => {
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

  it('shows every skill group and item initially', () => {
    renderSections()
    const skills = screen.getByTestId('skill-panels')
    for (const group of cvByLanguage.en.skillGroups) {
      expect(within(skills).getByText(group.name)).toBeInTheDocument()
      for (const item of group.items) {
        expect(within(skills).getByText(item)).toBeInTheDocument()
      }
    }
  })

  it('filters to a single group and restores all items', () => {
    renderSections()
    const skills = screen.getByTestId('skill-panels')
    fireEvent.click(screen.getByRole('button', { name: 'Backend' }))

    for (const item of cvByLanguage.en.skillGroups[0].items) {
      expect(within(skills).getByText(item)).toBeInTheDocument()
    }
    for (const group of cvByLanguage.en.skillGroups.slice(1)) {
      expect(within(skills).queryByText(group.name)).not.toBeInTheDocument()
      for (const item of group.items) {
        expect(within(skills).queryByText(item)).not.toBeInTheDocument()
      }
    }

    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    for (const group of cvByLanguage.en.skillGroups) {
      expect(within(skills).getByText(group.name)).toBeInTheDocument()
    }
  })

  it('renders the technology flow diagram labels', () => {
    renderSections()
    const diagram = screen.getByTestId('stack-diagram')
    for (const node of cvByLanguage.en.stackNodes) {
      expect(within(diagram).getByText(node.label)).toBeInTheDocument()
    }
  })

  it('renders Latin flow group indices in English', () => {
    renderSections()
    const diagram = screen.getByTestId('stack-diagram')
    expect(within(diagram).getByText('01 / Service')).toBeInTheDocument()
    expect(within(diagram).getByText('02 / Messaging')).toBeInTheDocument()
    expect(within(diagram).getByText('03 / Cache')).toBeInTheDocument()
    expect(within(diagram).getByText('04 / Data')).toBeInTheDocument()
  })

  it('renders localized flow group labels with Persian digits in Persian', () => {
    function Harness() {
      const { language, toggleLanguage } = usePreferences()
      return (
        <>
          <StackExplorer data={cvByLanguage[language]} />
          <button onClick={toggleLanguage}>change language</button>
        </>
      )
    }
    render(
      <PreferencesProvider>
        <Harness />
      </PreferencesProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'change language' }))
    const diagram = screen.getByTestId('stack-diagram')
    expect(within(diagram).getByText('۰۱ / سرویس')).toBeInTheDocument()
    expect(within(diagram).getByText('۰۲ / پیامرسانی')).toBeInTheDocument()
    expect(within(diagram).getByText('۰۳ / کش')).toBeInTheDocument()
    expect(within(diagram).getByText('۰۴ / داده')).toBeInTheDocument()
    // No Latin step indices may survive a language switch.
    expect(within(diagram).queryByText(/^0\d \//)).not.toBeInTheDocument()
  })

  it('renders education and recognition', () => {
    renderSections()
    expect(screen.getByText('Payame Noor University')).toBeInTheDocument()
    expect(screen.getByText(/Certificate of Appreciation, MTN Irancell/)).toBeInTheDocument()
  })
})

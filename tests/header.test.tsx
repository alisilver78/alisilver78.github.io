import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { PreferencesProvider } from '../src/context/PreferencesContext'
import { Header } from '../src/components/Header'

const renderHeader = (activeSection = 'about', onNavigate = vi.fn()) =>
  render(
    <PreferencesProvider>
      <Header activeSection={activeSection} onNavigate={onNavigate} />
    </PreferencesProvider>,
  )

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
    document.documentElement.dataset.theme = 'lime'
  })

  it('links to the English PDF and marks the active section', () => {
    renderHeader('about')
    expect(screen.getByTestId('pdf-link')).toHaveAttribute('href', '/Alireza_CV.pdf')
    expect(screen.getByTestId('pdf-link')).toHaveAttribute('download')
    expect(screen.getByTestId('section-progress')).toHaveAttribute('data-active', 'about')
  })

  it('follows the active language for the PDF and sets RTL', () => {
    renderHeader()
    fireEvent.click(screen.getByRole('button', { name: /toggle language/i }))
    expect(screen.getByTestId('pdf-link')).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
    expect(document.documentElement.dir).toBe('rtl')
  })

  it('toggles to the cyan theme', () => {
    renderHeader()
    fireEvent.click(screen.getByRole('button', { name: /toggle theme/i }))
    expect(document.documentElement.dataset.theme).toBe('cyan')
  })

  it('calls onNavigate with the section id', () => {
    const onNavigate = vi.fn()
    renderHeader('about', onNavigate)
    fireEvent.click(screen.getByRole('link', { name: 'Experience' }))
    expect(onNavigate).toHaveBeenCalledWith('experience')
  })

  it('localizes the toggle aria-labels and theme title in Persian', () => {
    renderHeader()
    fireEvent.click(screen.getByRole('button', { name: /toggle language/i }))
    expect(screen.getByRole('button', { name: 'تغییر زبان' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'تغییر تمایز' })).toBeInTheDocument()
    expect(screen.getByTitle('آب تیره + سیرخ‌ونیل')).toBeInTheDocument()
  })
})

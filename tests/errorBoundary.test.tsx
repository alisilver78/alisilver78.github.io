import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { ErrorBoundary } from '../src/ErrorBoundary'

function Boom(): never {
  throw new Error('boom')
}

const renderFallback = () =>
  render(
    <ErrorBoundary>
      <Boom />
    </ErrorBoundary>,
  )

const getPdfLink = () => screen.getByRole('link', { name: /download cv \(pdf\)/i })

describe('ErrorBoundary', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders a fallback UI when a child throws during render', () => {
    renderFallback()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
  })

  it('renders children when nothing throws', () => {
    render(
      <ErrorBoundary>
        <p>healthy</p>
      </ErrorBoundary>,
    )
    expect(screen.getByText('healthy')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /reload/i })).not.toBeInTheDocument()
  })

  it('offers a reload action in the fallback', () => {
    const reload = vi.fn()
    vi.stubGlobal('location', { reload })
    renderFallback()

    fireEvent.click(screen.getByRole('button', { name: /reload/i }))

    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('links straight to the English CV PDF download when no language is persisted', () => {
    renderFallback()

    const pdf = getPdfLink()

    expect(pdf).toHaveAttribute('href', '/Alireza_CV.pdf')
    expect(pdf).toHaveAttribute('download')
  })

  it('links to the Persian CV PDF when Persian is the persisted language', () => {
    // A Persian visitor must never be handed the English PDF. The fallback is
    // rendered outside the preferences provider, so <html lang> still holds the
    // static value from index.html and cannot be trusted; only storage knows.
    document.documentElement.lang = 'en'
    localStorage.setItem('cv-language', 'fa')

    renderFallback()

    const pdf = getPdfLink()

    expect(pdf).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
    expect(pdf).toHaveAttribute('download')
  })

  it('falls back to the English CV PDF when storage access throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage blocked')
      },
    })

    renderFallback()

    expect(getPdfLink()).toHaveAttribute('href', '/Alireza_CV.pdf')
  })
})

  it('links to the Persian CV PDF when html lang is fa even if storage is blocked', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage blocked')
      },
    })
    document.documentElement.lang = 'fa'

    renderFallback()

    expect(getPdfLink()).toHaveAttribute('href', '/Alireza_CV_FA.pdf')
  })

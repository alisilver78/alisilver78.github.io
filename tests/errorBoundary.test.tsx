import { afterEach, describe, expect, it, vi } from 'vitest'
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

describe('ErrorBoundary', () => {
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

  it('links straight to the CV PDF download in the fallback', () => {
    renderFallback()

    const pdf = screen.getByRole('link', { name: /download cv \(pdf\)/i })

    expect(pdf).toHaveAttribute('href', '/Alireza_CV.pdf')
    expect(pdf).toHaveAttribute('download')
  })
})

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import App from '../src/App'

class MockIntersectionObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): unknown[] {
    return []
  }
}

describe('App', () => {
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
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  })

  it('renders every section id', () => {
    render(<App />)
    for (const id of ['hero', 'about', 'experience', 'stack', 'recognition', 'contact']) {
      expect(document.getElementById(id)).toBeInTheDocument()
    }
  })
})

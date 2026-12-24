import { describe, expect, it } from 'vitest'
import { scrollProgress } from '../src/utils/scrollProgress'

describe('scrollProgress', () => {
  it('returns 0 at the top of the page', () => {
    expect(scrollProgress(0, 2000)).toBe(0)
  })

  it('returns 100 at the bottom of the page', () => {
    expect(scrollProgress(2000, 2000)).toBe(100)
  })

  it('returns a proportional percentage mid-scroll', () => {
    expect(scrollProgress(500, 2000)).toBe(25)
  })

  it('clamps negative and overscrolled values', () => {
    expect(scrollProgress(-50, 2000)).toBe(0)
    expect(scrollProgress(5000, 2000)).toBe(100)
  })

  it('returns 0 for a page without scrollable height', () => {
    expect(scrollProgress(100, 0)).toBe(0)
    expect(scrollProgress(100, -10)).toBe(0)
  })
})

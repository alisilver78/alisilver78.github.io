import { describe, expect, it } from 'vitest'
import { formatMetric } from '../src/hooks/useCountUp'

describe('formatMetric(value, target)', () => {
  it('renders an integer string for integer targets, even mid-count-up', () => {
    expect(formatMetric(0, 350)).toBe('0')
    expect(formatMetric(123.4, 350)).toBe('123')
    expect(formatMetric(349.9, 350)).toBe('350')
    expect(formatMetric(43.7, 44)).toBe('44')
    expect(formatMetric(350, 350)).toBe('350')
  })

  it('keeps two decimals for non-integer targets', () => {
    expect(formatMetric(0, 99.99)).toBe('0.00')
    expect(formatMetric(3.14159, 99.99)).toBe('3.14')
    expect(formatMetric(99.98, 99.99)).toBe('99.98')
    expect(formatMetric(99.999, 99.99)).toBe('100.00')
  })
})

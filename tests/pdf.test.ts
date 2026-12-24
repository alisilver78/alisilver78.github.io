import { describe, expect, it } from 'vitest'
import { pdfHref } from '../src/utils/pdf'

describe('pdfHref', () => {
  it('maps English to the English CV PDF', () => {
    expect(pdfHref('en')).toBe('/Alireza_CV.pdf')
  })

  it('maps Persian to the Persian CV PDF', () => {
    expect(pdfHref('fa')).toBe('/Alireza_CV_FA.pdf')
  })
})

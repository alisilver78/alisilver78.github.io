import { describe, expect, it } from 'vitest'
import { cvByLanguage } from '../src/content'

const assertNoEmptyStrings = (value: unknown, path = 'root'): void => {
  if (typeof value === 'string') {
    expect(value.trim().length, `${path} must not be empty`).toBeGreaterThan(0)
  } else if (Array.isArray(value)) {
    expect(value.length, `${path} must not be empty`).toBeGreaterThan(0)
    value.forEach((item, i) => assertNoEmptyStrings(item, `${path}[${i}]`))
  } else if (value && typeof value === 'object') {
    const entries = Object.entries(value)
    expect(entries.length, `${path} must not be empty`).toBeGreaterThan(0)
    for (const [key, child] of entries) assertNoEmptyStrings(child, `${path}.${key}`)
  }
}

describe('bilingual CV content', () => {
  it('provides exactly en and fa', () => {
    expect(Object.keys(cvByLanguage)).toEqual(['en', 'fa'])
  })

  it('has structural parity between languages', () => {
    const { en, fa } = cvByLanguage
    expect(en.roles.length).toBe(fa.roles.length)
    expect(en.skillGroups.length).toBe(fa.skillGroups.length)
    expect(en.skillGroups.map((g) => g.items.length)).toEqual(fa.skillGroups.map((g) => g.items.length))
    expect(en.roles.map((r) => (r.projects ?? []).length)).toEqual(
      fa.roles.map((r) => (r.projects ?? []).length),
    )
    expect(en.stackNodes.length).toBe(fa.stackNodes.length)
    expect(en.education.length).toBe(fa.education.length)
    expect(en.recognition.length).toBe(fa.recognition.length)
  })

  it('pins the CV impact metrics in both languages', () => {
    for (const lang of ['en', 'fa'] as const) {
      const metrics = cvByLanguage[lang].metrics
      expect(metrics.length).toBe(3)
      expect(metrics.map((m) => m.exact)).toEqual(['350%', '99.99%', '44,000+'])
    }
  })

  it('pins contact details in both languages', () => {
    for (const lang of ['en', 'fa'] as const) {
      const { contact } = cvByLanguage[lang]
      expect(contact.email).toBe('alireza.mg.g@gmail.com')
      expect(contact.phone).toBe('+98 935 889 8309')
      expect(contact.linkedin).toBe('https://www.linkedin.com/in/alireza-gholizadean/')
      expect(contact.github).toBe('https://github.com/alisilver78')
    }
  })

  it('has the correct Persian name and no empty content', () => {
    expect(cvByLanguage.fa.name).toBe('علیرضا محمد قلی‌زادگان')
    for (const lang of ['en', 'fa'] as const) assertNoEmptyStrings(cvByLanguage[lang], lang)
  })
})

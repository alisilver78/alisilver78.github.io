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

  it('keeps per-role and per-project bullet counts in parity', () => {
    const { en, fa } = cvByLanguage
    expect(en.roles.length).toBe(fa.roles.length)
    for (let i = 0; i < en.roles.length; i++) {
      expect((en.roles[i].bullets ?? []).length).toBe((fa.roles[i].bullets ?? []).length)
      expect((en.roles[i].projects ?? []).length).toBe((fa.roles[i].projects ?? []).length)
      for (let j = 0; j < (en.roles[i].projects ?? []).length; j++) {
        expect(en.roles[i].projects![j].bullets.length).toBe(fa.roles[i].projects![j].bullets.length)
      }
    }
  })

  it('keeps stack node parity (ids and groups)', () => {
    const { en, fa } = cvByLanguage
    expect(en.stackNodes.map((node) => node.id)).toEqual(fa.stackNodes.map((node) => node.id))
    expect(en.stackNodes.map((node) => node.group)).toEqual(fa.stackNodes.map((node) => node.group))
  })

  it('pins the stack node labels per language', () => {
    const { en, fa } = cvByLanguage
    expect(en.stackNodes.map((node) => node.label)).toEqual([
      'Go',
      'Fiber & Echo',
      'gRPC',
      'Kafka',
      'RabbitMQ',
      'Redis',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Elasticsearch',
    ])
    expect(fa.stackNodes.map((node) => node.label)).toEqual([
      'Go',
      'Fiber و Echo',
      'gRPC',
      'Kafka',
      'RabbitMQ',
      'Redis',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Elasticsearch',
    ])
  })

  it('pins the hero role and statement in both languages', () => {
    expect(cvByLanguage.en.role).toBe('Software Engineer | Backend Engineer')
    expect(cvByLanguage.fa.role).toBe('مهندس نرم‌افزار | مهندس بک‌اند')
    expect(cvByLanguage.en.statement).toBe('Focused on building reliable backend services with Go.')
    expect(cvByLanguage.fa.statement).toBe('متمرکز بر ساخت سرویس‌های بک‌اند پایدار با Go.')
  })

  it('pins the focus areas in both languages', () => {
    expect(cvByLanguage.en.focusAreas).toEqual(['Go', 'Full-Stack', 'Frontend', 'AI-Assisted Development'])
    expect(cvByLanguage.fa.focusAreas).toEqual(['Go', 'فول‌استک', 'فرانت‌اند', 'توسعه با کمک هوش مصنوعی'])
  })

  it('pins the early AEC projects and the smart city naming', () => {
    const enProjects = cvByLanguage.en.roles[0].projects!
    expect(enProjects[0].name).toBe('Mashhad Municipality | Smart city platforms')
    const early = enProjects.at(-1)!
    expect(early.name).toBe('Early projects | Websites, streaming platforms and services')
    expect(early.bullets).toEqual([
      'Built the backend for the XVision, TCL and Goldiran websites.',
      'Developed the backend for the Moodio streaming platform and for Wemeto, a streaming, ticket and album selling platform.',
      'Built the Mobinnet shortlink service.',
    ])
    const faProjects = cvByLanguage.fa.roles[0].projects!
    expect(faProjects[0].name).toBe('شهرداری مشهد | پلتفرم‌های شهر هوشمند')
    const faEarly = faProjects.at(-1)!
    expect(faEarly.name).toBe('پروژه‌های نخست | وب‌سایت‌ها، پلتفرم‌های استریم و سرویس‌ها')
    expect(faEarly.bullets).toHaveLength(3)
    expect(faEarly.bullets[2]).toBe('سرویس شورت‌لینک مبین‌نت را ساختم.')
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

  it('moves the CV qualifier into the additional languages group name', () => {
    expect(cvByLanguage.en.skillGroups.at(-1)).toEqual({
      name: 'Additional languages (earlier and academic work)',
      items: ['C', 'C++', 'C#', 'Java'],
    })
    expect(cvByLanguage.fa.skillGroups.at(-1)).toEqual({
      name: 'زبان‌های دیگر (تجربه پیشین و دانشگاهی)',
      items: ['C', 'C++', 'C#', 'Java'],
    })
  })

  it('has the correct Persian name and no empty content', () => {
    expect(cvByLanguage.fa.name).toBe('علیرضا محمد قلی‌زادگان')
    for (const lang of ['en', 'fa'] as const) assertNoEmptyStrings(cvByLanguage[lang], lang)
  })
})

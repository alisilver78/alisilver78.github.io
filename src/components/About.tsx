import type { CVData } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { Reveal } from './Reveal'

export function About({ data }: { data: CVData }) {
  const { language } = usePreferences()
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div data-print-hide>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent">
            {language === 'fa' ? '۰۱ / درباره' : '01 / About'}
          </p>
        </Reveal>
      </div>
      <div className="mt-8">
        <Reveal>
          <h2 data-print-hide className="text-3xl font-bold tracking-tight text-cv-ink sm:text-4xl">
            {language === 'fa' ? 'مهندسی که پایداری را طراحی می‌کند' : 'Engineering for reliability at scale'}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cv-muted sm:text-lg">
            {data.summary}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

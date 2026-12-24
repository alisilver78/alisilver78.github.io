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
      <div className="mt-8 grid gap-10 md:grid-cols-[240px_1fr] md:items-start print-grid">
        <Reveal className="relative mx-auto w-48 md:mx-0 md:w-full" data-print-hide>
          <div className="overflow-hidden rounded-xl border border-cv-accent/30 bg-cv-surface">
            <img
              src="/photo.jpg"
              alt={data.name}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <div aria-hidden="true" data-print-hide className="absolute -bottom-3 -end-3 h-16 w-16 rounded-xl border border-cv-accent/40" />
        </Reveal>
        <Reveal delay={0.1}>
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

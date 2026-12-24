import type { CVData } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { Reveal } from './Reveal'

export function Recognition({ data }: { data: CVData }) {
  const { language } = usePreferences()

  return (
    <section id="recognition" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal data-print-hide>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent">
          {language === 'fa' ? '۰۴ / تحصیلات و تقدیرها' : '04 / Education & Recognition'}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-cv-accent">
            {language === 'fa' ? 'تحصیلات' : 'Education'}
          </h2>
          <div className="mt-5 space-y-4">
            {data.education.map((entry) => (
              <div key={entry.school} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-cv-ink">{entry.school}</h3>
                  <p className="mt-1 text-sm text-cv-muted">{entry.degree}</p>
                </div>
                <span className="text-xs font-semibold text-cv-accent">{entry.period}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-cv-accent">
            {language === 'fa' ? 'تقدیرها' : 'Recognition'}
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-cv-muted">
            {data.recognition.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="text-cv-accent">
                  ✦
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

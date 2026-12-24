import { useRef, type MouseEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { CVData, Metric } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { pdfHref } from '../utils/pdf'
import { formatMetric, useCountUp } from '../hooks/useCountUp'
import { Reveal } from './Reveal'

function MetricCard({ metric }: { metric: Metric }) {
  const count = useCountUp(metric.value)
  return (
    <div className="rounded-lg border border-cv-accent/25 bg-cv-accent/[0.04] p-4 backdrop-blur-sm sm:p-5">
      <div className="text-2xl font-bold tracking-tight text-cv-ink sm:text-3xl" aria-label={metric.exact}>
        {formatMetric(count, metric.value)}
        {metric.suffix}
      </div>
      <div className="mt-1 text-xs text-cv-muted">{metric.label}</div>
    </div>
  )
}

interface HeroProps {
  data: CVData
  onNavigate?: (id: string) => void
}

export function Hero({ data, onNavigate }: HeroProps) {
  const { language } = usePreferences()
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    sectionRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    sectionRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  const words = data.statement.split(' ')
  const lastWord = words.pop() ?? ''
  const headWords = words.join(' ')

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {!reduced && (
        <div
          aria-hidden="true"
          data-print-hide
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x, 78%) var(--spot-y, 22%), color-mix(in srgb, var(--cv-accent) 14%, transparent), transparent 68%)',
          }}
        />
      )}
      <div
        aria-hidden="true"
        data-print-hide
        className="pointer-events-none absolute -top-40 end-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--cv-accent), transparent 68%)' }}
      />

      <div data-print-only className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h1>{data.name}</h1>
        <p className="print-meta">
          {data.role} · {data.location} · {data.availability}
        </p>
        <p className="print-meta" dir="ltr">
          {data.contact.email} · {data.contact.phone} · {data.contact.linkedin} · {data.contact.github}
        </p>
        <p className="print-metrics">
          {data.metrics.map((metric) => `${metric.exact} ${metric.label}`).join(' · ')}
        </p>
      </div>

      <div data-print-hide className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent sm:text-sm">
            {data.role}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-5xl text-5xl font-extrabold leading-[1.04] tracking-tight text-cv-ink sm:text-7xl lg:text-8xl">
            <span className="sr-only">{data.statement}</span>
            <span aria-hidden="true">
              {headWords}{' '}
              <span className="text-cv-accent">{lastWord}</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.16} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-lg font-semibold text-cv-ink">{data.name}</p>
          <p className="text-sm text-cv-muted">
            {data.location} · {data.availability}
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {data.metrics.map((metric) => (
            <MetricCard key={metric.exact} metric={metric} />
          ))}
        </Reveal>

        <Reveal delay={0.32} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            data-testid="hero-pdf-link"
            href={pdfHref(language)}
            download
            className="rounded-full bg-cv-accent px-6 py-3 text-sm font-bold text-cv-bg transition-transform hover:-translate-y-0.5"
          >
            {data.pdfLabel}
          </a>
          <a
            href="#about"
            onClick={(event) => {
              if (!onNavigate) return
              event.preventDefault()
              onNavigate('about')
            }}
            className="rounded-full border border-cv-ink/20 px-6 py-3 text-sm font-medium text-cv-ink transition-colors hover:border-cv-accent hover:text-cv-accent"
          >
            {data.nav.about} ↓
          </a>
        </Reveal>
      </div>
    </section>
  )
}

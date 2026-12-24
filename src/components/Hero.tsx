import { useRef, type MouseEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { CVData, Metric } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { pdfHref } from '../utils/pdf'
import { formatMetric, useCountUp } from '../hooks/useCountUp'
import { Reveal } from './Reveal'

const displayLink = (url: string) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')

function StatItem({ metric }: { metric: Metric }) {
  const count = useCountUp(metric.value)
  return (
    <span>
      <span aria-label={metric.exact} className="font-semibold text-cv-ink">
        {formatMetric(count, metric.value)}
        {metric.suffix}
      </span>{' '}
      <span className="text-cv-muted">{metric.label}</span>
    </span>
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

  const contactLinks = [
    { label: data.contact.email, href: `mailto:${data.contact.email}` },
    { label: data.contact.phone, href: `tel:${data.contact.phone.replace(/\s+/g, '')}` },
    { label: displayLink(data.contact.linkedin), href: data.contact.linkedin },
    { label: displayLink(data.contact.github), href: data.contact.github },
  ]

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
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(320px circle at var(--spot-x, 78%) var(--spot-y, 22%), color-mix(in srgb, var(--cv-accent) 14%, transparent), transparent 68%)',
          }}
        />
      )}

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
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent sm:text-sm">
                {data.role}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-cv-ink sm:text-6xl">
                {data.name}
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 text-lg font-semibold text-cv-accent sm:text-xl">{data.statement}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-2 text-sm text-cv-muted sm:text-base">
                {data.location} · {data.availability}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {contactLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    dir="ltr"
                    className="text-cv-ink transition-colors hover:text-cv-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative mx-auto w-44 sm:w-52 lg:w-56">
            <div className="overflow-hidden rounded-xl border border-cv-accent/30 bg-cv-surface">
              <img src="/photo.jpg" alt={data.name} className="aspect-[3/4] w-full object-cover" />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -end-3 -z-10 h-16 w-16 rounded-xl border border-cv-accent/40"
            />
          </Reveal>
        </div>

        <Reveal delay={0.28}>
          <p className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-cv-ink/10 pt-5 text-sm">
            {data.metrics.map((metric, index) => (
              <span key={metric.exact} className="flex items-baseline gap-x-3">
                {index > 0 && (
                  <span aria-hidden="true" className="text-cv-muted">
                    ·
                  </span>
                )}
                <StatItem metric={metric} />
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={0.34} className="mt-8 flex flex-wrap items-center gap-3">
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

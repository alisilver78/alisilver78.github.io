import { useEffect, useRef, useState } from 'react'
import type { CVData, Language } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { pdfHref } from '../utils/pdf'
import { Reveal } from './Reveal'

const CONTACT_LINK_LABELS: Record<Language, { email: string; phone: string; linkedin: string; github: string }> = {
  en: { email: 'Email', phone: 'Phone', linkedin: 'LinkedIn', github: 'GitHub' },
  fa: { email: 'ایمیل', phone: 'تلفن', linkedin: 'لینکدین', github: 'گیت‌هاب' },
}

/** Legacy fallback for contexts without the async Clipboard API. Never throws. */
const copyWithExecCommand = (text: string): boolean => {
  const field = document.createElement('textarea')
  try {
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
  }
}

/** Resolves true only when a copy actually succeeded. */
const copyWithFallback = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithExecCommand(text)
  }
}

export function Contact({ data }: { data: CVData }) {
  const { language } = usePreferences()
  const [copied, setCopied] = useState(false)
  const copyResetRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current)
    }
  }, [])

  const handleCopy = () => {
    void copyWithFallback(data.contact.email).then((ok) => {
      if (!ok) return
      setCopied(true)
      if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current)
      copyResetRef.current = window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="contact" data-print-hide className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent">
          {language === 'fa' ? '۰۵ / تماس' : '05 / Contact'}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-cv-ink sm:text-5xl">
          {data.nav.contact}
        </h2>
        <p className="mt-4 text-sm text-cv-muted">
          {data.location} · {data.availability}
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={`mailto:${data.contact.email}`}
          className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-5 transition-colors hover:border-cv-accent"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cv-muted">
            {CONTACT_LINK_LABELS[language].email}
          </span>
          <span className="mt-3 block break-all text-sm font-semibold text-cv-ink">{data.contact.email}</span>
        </a>
        <a
          href={`tel:${data.contact.phone.replace(/\s/g, '')}`}
          className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-5 transition-colors hover:border-cv-accent"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cv-muted">
            {CONTACT_LINK_LABELS[language].phone}
          </span>
          <span className="mt-3 block text-sm font-semibold text-cv-ink" dir="ltr">
            {data.contact.phone}
          </span>
        </a>
        <a
          href={data.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-5 transition-colors hover:border-cv-accent"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cv-muted">
            {CONTACT_LINK_LABELS[language].linkedin}
          </span>
          <span className="mt-3 block break-all text-sm font-semibold text-cv-ink">in/alireza-gholizadean</span>
        </a>
        <a
          href={data.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-5 transition-colors hover:border-cv-accent"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cv-muted">
            {CONTACT_LINK_LABELS[language].github}
          </span>
          <span className="mt-3 block break-all text-sm font-semibold text-cv-ink">alisilver78</span>
        </a>
      </Reveal>

      <div data-print-hide aria-live="polite">
        <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border border-cv-ink/20 px-5 py-2.5 text-sm font-semibold text-cv-ink transition-colors hover:border-cv-accent hover:text-cv-accent"
        >
          {copied
            ? language === 'fa'
              ? 'کپی شد'
              : 'Copied'
            : language === 'fa'
              ? 'کپی ایمیل'
              : 'Copy email'}
        </button>
        <button
          type="button"
          aria-label={data.printLabel}
          onClick={() => window.print()}
          className="rounded-full border border-cv-ink/20 px-5 py-2.5 text-sm font-semibold text-cv-ink transition-colors hover:border-cv-accent hover:text-cv-accent"
        >
          {data.printLabel}
        </button>
        <a
          data-testid="contact-pdf-link"
          href={pdfHref(language)}
          download
          className="rounded-full bg-cv-accent px-5 py-2.5 text-sm font-bold text-cv-bg transition-transform hover:-translate-y-0.5"
        >
          {data.pdfLabel}
        </a>
        </Reveal>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { cvByLanguage, type Language } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { pdfHref } from '../utils/pdf'
import { scrollProgress } from '../utils/scrollProgress'

const NAV_IDS = ['about', 'experience', 'stack', 'contact'] as const

const THEME_META: Record<'lime' | 'cyan', { en: string; fa: string }> = {
  lime: { en: 'Deep Ink + Go Cyan', fa: 'جوهر عمیق + فیروزه‌ای Go' },
  cyan: { en: 'Monochrome + Acid Lime', fa: 'تک‌رنگ + لایم اسیدی' },
}

interface HeaderProps {
  activeSection: string
  onNavigate: (id: string) => void
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { language, theme, toggleLanguage, toggleTheme } = usePreferences()
  const data = cvByLanguage[language]
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const percent = scrollProgress(window.scrollY, maxScroll)
      if (barRef.current) barRef.current.style.width = `${percent}%`
    }

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      data-print-hide
      className="fixed inset-x-0 top-0 z-50 border-b border-cv-ink/10 bg-cv-bg/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('hero')
          }}
          className="shrink-0 text-xs font-bold tracking-[0.22em] text-cv-ink"
        >
          {language === 'fa' ? 'علیرضا // رزومه' : 'ALIREZA // CV'}
        </a>

        <nav aria-label={language === 'fa' ? 'بخش‌ها' : 'Sections'} className="hidden items-center gap-6 md:flex">
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(id)
              }}
              aria-current={activeSection === id ? 'location' : undefined}
              className={`text-xs tracking-wide transition-colors ${
                activeSection === id ? 'text-cv-accent' : 'text-cv-muted hover:text-cv-ink'
              }`}
            >
              {data.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label={language === 'fa' ? 'تغییر زبان' : 'Toggle language'}
            onClick={toggleLanguage}
            className="rounded-full border border-cv-ink/15 px-3 py-1.5 text-xs font-semibold text-cv-ink transition-colors hover:border-cv-accent hover:text-cv-accent"
          >
            {language === 'en' ? 'EN / فا' : 'فا / EN'}
          </button>
          <button
            type="button"
            aria-label={language === 'fa' ? 'تغییر تم' : 'Toggle theme'}
            onClick={toggleTheme}
            title={language === 'fa' ? THEME_META[theme].fa : THEME_META[theme].en}
            className="flex items-center gap-1.5 rounded-full border border-cv-ink/15 px-2.5 py-1.5 text-[11px] text-cv-muted transition-colors hover:border-cv-accent hover:text-cv-accent"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: theme === 'lime' ? '#c8ff3d' : '#22d3ee' }}
            />
            {theme === 'lime' ? 'LIME' : 'CYAN'}
          </button>
          <a
            data-testid="pdf-link"
            href={pdfHref(language)}
            download
            className="hidden rounded-full border border-cv-accent/60 px-3.5 py-1.5 text-xs font-semibold text-cv-accent transition-colors hover:bg-cv-accent hover:text-cv-bg sm:inline-block"
          >
            {data.pdfLabel}
          </a>
        </div>
      </div>

      <div data-testid="section-progress" data-active={activeSection} aria-hidden="true" className="h-px w-full bg-cv-ink/10">
        <div ref={barRef} className="h-full w-0 bg-cv-accent" />
      </div>
    </header>
  )
}

export type { Language }

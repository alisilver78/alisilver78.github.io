import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { CVData, Language, StackGroup } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { Reveal } from './Reveal'

const FLOW_GROUPS: StackGroup[] = ['service', 'messaging', 'cache', 'data']

const FLOW_GROUP_LABELS: Record<StackGroup, Record<Language, string>> = {
  service: { en: 'Service', fa: 'سرویس' },
  messaging: { en: 'Messaging', fa: 'پیامرسانی' },
  cache: { en: 'Cache', fa: 'کش' },
  data: { en: 'Data', fa: 'داده' },
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const

/** Zero-padded step number using the digits of the active language (01… / ۰۱…). */
const stepIndex = (step: number, language: Language): string => {
  const latin = String(step).padStart(2, '0')
  return language === 'fa' ? latin.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]) : latin
}

export function StackExplorer({ data }: { data: CVData }) {
  const { language } = usePreferences()
  const reduced = useReducedMotion()
  const [activeGroup, setActiveGroup] = useState<number | 'all'>('all')

  const visibleGroups =
    activeGroup === 'all' ? data.skillGroups : data.skillGroups.filter((_, index) => index === activeGroup)

  return (
    <section id="stack" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal data-print-hide>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent">
          {language === 'fa' ? '۰۳ / پلتفرم فناوری' : '03 / Stack Explorer'}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-cv-ink sm:text-4xl">
          {language === 'fa' ? 'ابزارها و فناوری‌ها' : 'Tools and technologies'}
        </h2>
      </Reveal>

      <Reveal data-print-hide delay={0.08} className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={activeGroup === 'all'}
          onClick={() => setActiveGroup('all')}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
            activeGroup === 'all'
              ? 'border-cv-accent bg-cv-accent text-cv-bg'
              : 'border-cv-ink/15 text-cv-muted hover:border-cv-accent hover:text-cv-accent'
          }`}
        >
          {language === 'fa' ? 'همه' : 'All'}
        </button>
        {data.skillGroups.map((group, index) => (
          <button
            key={group.name}
            type="button"
            aria-pressed={activeGroup === index}
            onClick={() => setActiveGroup(index)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              activeGroup === index
                ? 'border-cv-accent bg-cv-accent text-cv-bg'
                : 'border-cv-ink/15 text-cv-muted hover:border-cv-accent hover:text-cv-accent'
            }`}
          >
            {group.name}
          </button>
        ))}
      </Reveal>

      <div data-print-only className="print-skills">
        <div className="print-project-title">
          {language === 'fa' ? 'مهارت‌های فنی' : 'Technical skills'}
        </div>
        {data.skillGroups.map((group) => (
          <p key={group.name} className="print-skill-group">
            <strong>{group.name}:</strong> {group.items.join(', ')}
          </p>
        ))}
      </div>

      <div data-print-hide data-testid="skill-panels" className="mt-8 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleGroups.map((group) => (
            <motion.div
              key={group.name}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-cv-ink/10 bg-cv-surface/60 p-5"
            >
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-cv-accent">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-cv-ink/12 bg-cv-bg/60 px-3 py-1.5 text-sm text-cv-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Reveal data-print-hide delay={0.12} className="mt-14">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-cv-muted">
          {language === 'fa' ? 'نقشه فناوری‌های مورد استفاده' : 'Representative technology stack'}
        </p>
        <div
          data-testid="stack-diagram"
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FLOW_GROUPS.map((flowGroup, index) => {
            const nodes = data.stackNodes.filter((node) => node.group === flowGroup)
            return (
              <div key={flowGroup} className="relative rounded-xl border border-cv-accent/25 bg-cv-surface/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cv-muted">
                    {stepIndex(index + 1, language)} / {FLOW_GROUP_LABELS[flowGroup][language]}
                  </span>
                  {index < FLOW_GROUPS.length - 1 && (
                    <span aria-hidden="true" className="hidden text-cv-accent lg:inline">
                      {language === 'fa' ? '←' : '→'}
                    </span>
                  )}
                </div>
                <ul className="mt-4 space-y-2">
                  {nodes.map((node) => (
                    <li
                      key={node.id}
                      className="rounded-md border border-cv-ink/10 bg-cv-bg/70 px-3 py-2 text-sm font-medium text-cv-ink"
                    >
                      {node.label}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}

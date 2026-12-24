import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { CVData, Project } from '../content'
import { usePreferences } from '../context/PreferencesContext'
import { Reveal } from './Reveal'

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const panelId = useId()

  return (
    <>
      <div data-print-hide className="rounded-lg border border-cv-ink/10 bg-cv-surface/70 transition-colors hover:border-cv-accent/40">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-start text-sm font-semibold text-cv-ink"
        >
          <span>{project.name}</span>
          <span aria-hidden="true" className={`text-cv-accent transition-transform ${open ? 'rotate-45' : ''}`}>
            +
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              id={panelId}
              data-project-panel
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="list-disc space-y-2 px-4 pb-4 ps-8 text-sm leading-relaxed text-cv-muted marker:text-cv-accent">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div data-print-only className="print-project">
        <div className="print-project-title">{project.name}</div>
        <ul>
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export function Experience({ data }: { data: CVData }) {
  const { language } = usePreferences()

  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal data-print-hide>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cv-accent">
          {language === 'fa' ? '۰۲ / سوابق حرفه‌ای' : '02 / Experience'}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-cv-ink sm:text-4xl">
          {data.nav.experience}
        </h2>
      </Reveal>

      <div className="relative mt-12 space-y-12 border-s border-cv-ink/15 ps-8 sm:ps-12">
        {data.roles.map((role, index) => (
          <Reveal className="print-role" key={`${role.company}-${role.period}`} delay={Math.min(index * 0.05, 0.2)}>
            <span
              aria-hidden="true"
              data-print-hide
              className="absolute -start-[5px] top-2 h-2.5 w-2.5 rounded-full bg-cv-accent shadow-[0_0_12px_var(--cv-accent)]"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-bold text-cv-ink sm:text-2xl">{role.company}</h3>
              <span className="text-xs font-medium tracking-wide text-cv-accent">{role.period}</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-cv-ink/90">{role.title}</p>
            {role.note && <p className="mt-1 text-xs italic text-cv-muted">{role.note}</p>}

            {role.projects && (
              <div className="mt-5 space-y-2.5">
                {role.projects.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            )}

            {role.bullets && (
              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-cv-muted marker:text-cv-accent">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

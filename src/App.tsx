import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { cvByLanguage } from './content'
import { PreferencesProvider, usePreferences } from './context/PreferencesContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { StackExplorer } from './components/StackExplorer'
import { Recognition } from './components/Recognition'
import { Contact } from './components/Contact'

const SECTION_IDS = ['hero', 'about', 'experience', 'stack', 'recognition', 'contact'] as const

function CvPage() {
  const { language } = usePreferences()
  const data = cvByLanguage[language]
  const [activeSection, setActiveSection] = useState<string>('hero')
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    lenisRef.current = lenis
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [language])

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveSection(id)
  }, [])

  return (
    <div className="min-h-screen bg-cv-bg text-cv-ink">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero data={data} onNavigate={handleNavigate} />
        <About data={data} />
        <Experience data={data} />
        <StackExplorer data={data} />
        <Recognition data={data} />
        <Contact data={data} />
      </main>
      <footer
        data-print-hide
        className="border-t border-cv-ink/10 px-5 py-8 text-center text-xs text-cv-muted sm:px-8"
      >
        <span>{data.name}</span>
        <span className="mx-2">·</span>
        <span>{data.role}</span>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <PreferencesProvider>
      <CvPage />
    </PreferencesProvider>
  )
}

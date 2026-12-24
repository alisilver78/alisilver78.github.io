import { Component, type ErrorInfo, type ReactNode } from 'react'
import { readLanguage } from './context/PreferencesContext'
import { pdfHref } from './utils/pdf'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled React error:', error, info)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Last resort, rendered outside the preferences provider: the copy is
      // English only, but the PDF must still match the visitor's language.
      // <html lang> can't be trusted here (the provider never mounted to set
      // it), so read the persisted preference, which is guarded against
      // storage being blocked. With a way back (reload) and a way to the CV
      // without the app (PDF).
      const language = readLanguage()
      return (
        <div role="alert" className="flex min-h-screen items-center justify-center bg-cv-bg p-8 text-center">
          <div>
            <h1 className="text-xl font-bold">Something went wrong</h1>
            <p className="mt-2 text-sm text-cv-muted">The CV could not be displayed.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full border border-cv-ink/20 px-5 py-2.5 text-sm font-semibold text-cv-ink transition-colors hover:border-cv-accent hover:text-cv-accent"
              >
                Reload
              </button>
              <a
                href={pdfHref(language)}
                download
                className="rounded-full bg-cv-accent px-5 py-2.5 text-sm font-bold text-cv-bg transition-transform hover:-translate-y-0.5"
              >
                Download CV (PDF)
              </a>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

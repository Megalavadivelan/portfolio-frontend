import { useEffect, useMemo, useState } from 'react'
import AuthCard from './AuthCard'
import AuthIllustration from './AuthIllustration'
import '../styles/AuthPage.css'

function getInitialMode() {
  const path = window.location.pathname
  const params = new URLSearchParams(window.location.search)

  if (path === '/signup') return 'signup'
  if (path === '/forgot-password') return 'forgot'
  if (path.startsWith('/reset-password/') || params.has('reset')) return 'reset'
  return 'signin'
}

function getResetToken() {
  const pathMatch = window.location.pathname.match(/\/reset-password\/([^/]+)/)
  return pathMatch?.[1] || new URLSearchParams(window.location.search).get('reset') || ''
}

function AuthPage() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark',
  )
  const [mode, setMode] = useState(getInitialMode)
  const resetToken = useMemo(getResetToken, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const switchMode = (nextMode) => {
    setMode(nextMode)
    window.history.replaceState({}, '', '/auth')
  }

  return (
    <main className="auth-shell" data-theme={theme}>
      <button
        className="theme-toggle"
        type="button"
        onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        <span className={theme === 'light' ? 'active' : ''} aria-hidden="true">☀</span>
        <span className={theme === 'dark' ? 'active' : ''} aria-hidden="true">☾</span>
      </button>

      <section className="auth-layout">
        <AuthIllustration />
        <AuthCard
          mode={mode}
          resetToken={resetToken}
          switchMode={switchMode}
        />
      </section>

      <footer className="auth-footer">
        <span />
        <p>Thanks for visiting! <b>♥</b></p>
        <span />
      </footer>
    </main>
  )
}

export default AuthPage

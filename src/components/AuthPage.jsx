import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AuthCard from './AuthCard'
import AuthIllustration from './AuthIllustration'
import '../styles/AuthPage.css'

function getInitialMode(path, search) {
  const params = new URLSearchParams(search)

  if (path === '/signup') return 'signup'
  if (path === '/forgot-password') return 'forgot'
  if (path.startsWith('/reset-password/') || params.has('reset')) return 'reset'
  return 'signin'
}

function getResetToken(path, search) {
  const pathMatch = path.match(/\/reset-password\/([^/]+)/)
  return pathMatch?.[1] || new URLSearchParams(search).get('reset') || ''
}

function AuthPage({ logoutError = '' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark',
  )
  const mode = getInitialMode(location.pathname, location.search)
  const resetToken = useMemo(
    () => getResetToken(location.pathname, location.search),
    [location.pathname, location.search],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const switchMode = (nextMode) => {
    if (nextMode === 'signup') {
      navigate('/signup', { replace: true })
    } else if (nextMode === 'forgot') {
      navigate('/forgot-password', { replace: true })
    } else {
      navigate('/auth', { replace: true })
    }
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

      {logoutError && <p className="auth-notice" role="alert">{logoutError}</p>}

      <footer className="auth-footer">
        <span />
        <p>Thanks for visiting! <b>♥</b></p>
        <span />
      </footer>
    </main>
  )
}

export default AuthPage

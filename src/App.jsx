import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { flushSync } from 'react-dom'
import { authApi } from './api/auth'
import AuthPage from './components/AuthPage'
import CertificatesAdminPage from './components/CertificatesAdminPage'
import CertificatesPage from './components/CertificatesPage'
import PortfolioHome from './components/PortfolioHome'
import PortfolioNavbar from './components/PortfolioNavbar'
import ResumePage from './components/ResumePage'
import PortfolioSubpage from './components/PortfolioSubpage'
import ProtectedRoute from './components/ProtectedRoute'
import './styles/PortfolioHome.css'
import './styles/PortfolioImageBackground.css'

function isUserAuthPath(path) {
  return ['/auth', '/signup', '/forgot-password'].includes(path) ||
    path.startsWith('/reset-password/')
}

function LoadingState() {
  return <main className="session-message" role="status" aria-live="polite">Verifying your session…</main>
}

function SessionError({ message, onRetry }) {
  return (
    <main className="session-message session-error" role="alert">
      <p>Unable to verify your session: {message}</p>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </main>
  )
}

function PublicLayout({
  children,
  onLogout,
  subpage = false,
  animatedBackground = false,
  imageBackground = false,
  certificatePage = false,
}) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-dashboard-theme') || 'light',
  )
  const transitionInProgress = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.portfolioTheme = theme
    localStorage.setItem('portfolio-dashboard-theme', theme)
  }, [theme])

  const changeTheme = (nextTheme, toggleButton) => {
    if (transitionInProgress.current || nextTheme === theme) return
    transitionInProgress.current = true
    const root = document.documentElement
    const bounds = toggleButton.getBoundingClientRect()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height / 2
    const radius = Math.max(
      Math.hypot(centerX, centerY),
      Math.hypot(window.innerWidth - centerX, centerY),
      Math.hypot(centerX, window.innerHeight - centerY),
      Math.hypot(window.innerWidth - centerX, window.innerHeight - centerY),
    ) + 2

    root.style.setProperty('--theme-reveal-x', `${centerX}px`)
    root.style.setProperty('--theme-reveal-y', `${centerY}px`)
    root.style.setProperty('--theme-reveal-radius', `${radius}px`)

    const cleanupTransition = () => {
      root.removeAttribute('data-theme-transition')
      transitionInProgress.current = false
    }

    if (!document.startViewTransition) {
      flushSync(() => setTheme(nextTheme))
      cleanupTransition()
      return
    }

    root.dataset.themeTransition = nextTheme === 'dark' ? 'to-dark' : 'to-light'
    const viewTransition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme))
    })
    viewTransition.finished.then(cleanupTransition, cleanupTransition)
  }

  return (
    <div
      className={`portfolio-page${subpage ? ' subpage' : ''}${animatedBackground ? ' animated-subpage-background' : ''}${imageBackground ? ' image-background' : ''}${certificatePage ? ' certificate-page' : ''}`}
      data-theme={theme}
    >
      <PortfolioNavbar theme={theme} onThemeChange={changeTheme} onLogout={onLogout} />
      {children}
    </div>
  )
}

function LoginRoute({ status, error, logoutError, onRetry }) {
  const location = useLocation()

  if (status === 'checking') return <LoadingState />
  if (status === 'error') return <SessionError message={error} onRetry={onRetry} />
  if (status === 'authenticated') return <Navigate to="/dashboard" replace />

  return <AuthPage logoutError={logoutError} key={location.pathname} />
}

function AppRoutes() {
  const location = useLocation()
  const navigate = useNavigate()
  const locationRef = useRef(location)
  const navigateRef = useRef(navigate)
  const [authStatus, setAuthStatus] = useState('checking')
  const [authError, setAuthError] = useState('')
  const [logoutError, setLogoutError] = useState('')

  useEffect(() => {
    locationRef.current = location
  }, [location])

  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])

  const verifySession = useCallback(async () => {
    try {
      await authApi.profile()
      setAuthStatus('authenticated')
      setAuthError('')
      if (isUserAuthPath(locationRef.current.pathname)) {
        navigateRef.current('/dashboard', { replace: true })
      }
    } catch (error) {
      if (error.status === 401 || error.status === 403) {
        setAuthStatus('unauthenticated')
        setAuthError('')
        return
      }
      setAuthError(error.message || 'Unable to verify your session.')
      setAuthStatus('error')
    }
  }, [])

  useEffect(() => {
    void verifySession()
  }, [verifySession])

  useEffect(() => {
    const handleLogin = () => {
      setLogoutError('')
      setAuthStatus('checking')
      void verifySession()
    }
    const handleExpiredSession = () => {
      setAuthStatus('unauthenticated')
      setAuthError('')
    }

    window.addEventListener('auth:login', handleLogin)
    window.addEventListener('auth:expired', handleExpiredSession)
    return () => {
      window.removeEventListener('auth:login', handleLogin)
      window.removeEventListener('auth:expired', handleExpiredSession)
    }
  }, [verifySession])

  const logout = async () => {
    setLogoutError('')
    try {
      await authApi.logout()
    } catch (error) {
      setLogoutError(error.message || 'Unable to contact the logout service.')
    } finally {
      setAuthStatus('unauthenticated')
      navigate('/auth', { replace: true })
    }
  }

  const protectedProps = {
    status: authStatus,
    onRetry: () => {
      setAuthStatus('checking')
      void verifySession()
    },
    errorMessage: authError,
  }
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/auth"
        element={(
          <LoginRoute
            status={authStatus}
            error={authError}
            logoutError={logoutError}
            onRetry={protectedProps.onRetry}
          />
        )}
      />
      <Route path="/signup" element={<LoginRoute status={authStatus} error={authError} onRetry={protectedProps.onRetry} />} />
      <Route path="/forgot-password" element={<LoginRoute status={authStatus} error={authError} onRetry={protectedProps.onRetry} />} />
      <Route path="/reset-password/:token" element={<LoginRoute status={authStatus} error={authError} onRetry={protectedProps.onRetry} />} />
      <Route
        element={
          <ProtectedRoute {...protectedProps} redirectTo="/auth" />
        }
      >
        <Route
          path="/dashboard"
          element={(
            <PublicLayout onLogout={logout}>
              <PortfolioHome />
            </PublicLayout>
          )}
        />
        <Route
          path="/portfolio"
          element={(
            <PublicLayout onLogout={logout}>
              <PortfolioHome />
            </PublicLayout>
          )}
        />
        <Route
          path="/projects/:projectId"
          element={(
            <PublicLayout onLogout={logout} subpage>
              <PortfolioSubpage title="Projects" />
            </PublicLayout>
          )}
        />
        <Route
          path="/certificates/manage"
          element={(
            <PublicLayout onLogout={logout} subpage animatedBackground>
              <CertificatesAdminPage />
            </PublicLayout>
          )}
        />
        {[
          ['skills', 'Skills'],
          ['projects', 'Projects'],
          ['experience', 'Experience'],
          ['about', 'About'],
          ['education', 'Education'],
          ['certifications', 'Certifications'],
          ['certificates', 'Certificates'],
          ['contact', 'Contact'],
          ['contacts', 'Contact'],
          ['resume', 'Resume'],
        ].map(([path, title]) => (
          <Route
            key={path}
            path={`/${path}`}
            element={(
              <PublicLayout
                onLogout={logout}
                subpage
                animatedBackground={
                  path === 'experience' ||
                  path === 'about' ||
                  path === 'resume'
                }
                imageBackground={path === 'experience'}
                certificatePage={path === 'certifications' || path === 'certificates'}
              >
                {path === 'resume'
                  ? <ResumePage />
                  : path === 'certifications' || path === 'certificates'
                    ? <CertificatesPage />
                    : <PortfolioSubpage title={title} />}
              </PublicLayout>
            )}
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App

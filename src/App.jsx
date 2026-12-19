import { useCallback, useEffect, useRef, useState } from 'react'
import { authApi } from './api/auth'
import { flushSync } from 'react-dom'
import AuthPage from './components/AuthPage'
import PortfolioHome from './components/PortfolioHome'
import PortfolioNavbar from './components/PortfolioNavbar'
import PortfolioSubpage from './components/PortfolioSubpage'
import ProtectedRoute from './components/ProtectedRoute'
import './styles/PortfolioHome.css'

const protectedPaths = new Set([
  '/portfolio',
  '/dashboard',
  '/skills',
  '/projects',
  '/experience',
  '/certifications',
  '/resume',
  '/contact',
])

function LoadingState() {
  return <main role="status" aria-live="polite">Verifying your session…</main>
}

function PublicLayout({ children, onLogout, subpage = false }) {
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
    <div className={`portfolio-page${subpage ? ' subpage' : ''}`} data-theme={theme}>
      <PortfolioNavbar theme={theme} onThemeChange={changeTheme} onLogout={onLogout} />
      {children}
    </div>
  )
}

function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [authStatus, setAuthStatus] = useState('checking')
  const [authError, setAuthError] = useState('')
  const [logoutError, setLogoutError] = useState('')
  const isProtectedPath = protectedPaths.has(path)

  const navigate = useCallback((nextPath, { replace = false } = {}) => {
    const method = replace ? 'replaceState' : 'pushState'
    window.history[method]({}, '', nextPath)
    setPath(nextPath)
  }, [])

  const verifySession = useCallback(async () => {
    try {
      await authApi.profile()
      setAuthStatus('authenticated')
      setAuthError('')
      if (!protectedPaths.has(window.location.pathname)) {
        navigate('/dashboard', { replace: true })
      }
    } catch (error) {
      if (error.status === 401 || error.status === 403) {
        setAuthStatus('unauthenticated')
        return
      }
      setAuthError(error.message || 'Unable to verify your session.')
      setAuthStatus('error')
    }
  }, [navigate])

  useEffect(() => {
    void verifySession()
  }, [verifySession])

  useEffect(() => {
    const updatePath = () => {
      const nextPath = window.location.pathname
      if (authStatus === 'authenticated' && !protectedPaths.has(nextPath)) {
        navigate('/dashboard', { replace: true })
        return
      }
      setPath(nextPath)
    }
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [authStatus, navigate])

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
  }, [navigate, verifySession])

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

  if (authStatus === 'checking') return <LoadingState />
  if (authStatus === 'error') {
    return (
      <main role="alert">
        <p>Unable to verify your session: {authError}</p>
        <button
          type="button"
          onClick={() => {
            setAuthStatus('checking')
            void verifySession()
          }}
        >
          Try again
        </button>
      </main>
    )
  }

  if (authStatus === 'authenticated' && !isProtectedPath) return <LoadingState />
  if (!isProtectedPath) {
    return (
      <>
        {logoutError && <p role="alert">{logoutError}</p>}
        <AuthPage />
      </>
    )
  }

  const subpageTitles = {
    '/skills': 'Skills',
    '/projects': 'Projects',
    '/experience': 'Experience',
    '/certifications': 'Certifications',
    '/resume': 'Resume',
    '/contact': 'Contact',
  }

  return (
    <ProtectedRoute
      authenticated={authStatus === 'authenticated'}
      navigate={navigate}
    >
      <PublicLayout onLogout={logout} subpage={Boolean(subpageTitles[path])}>
        {subpageTitles[path] ? (
          <PortfolioSubpage title={subpageTitles[path]} />
        ) : (
          <PortfolioHome />
        )}
      </PublicLayout>
    </ProtectedRoute>
  )
}

export default App

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import AuthPage from './components/AuthPage'
import PortfolioHome from './components/PortfolioHome'
import PortfolioNavbar from './components/PortfolioNavbar'
import PortfolioSubpage from './components/PortfolioSubpage'
import './styles/PortfolioHome.css'

function PublicLayout({ children, subpage = false }) {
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
      <PortfolioNavbar theme={theme} onThemeChange={changeTheme} />
      {children}
    </div>
  )
}

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  const isPortfolioRoute = ['/portfolio', '/dashboard'].includes(path)
  const subpageTitles = {
    '/skills': 'Skills',
    '/projects': 'Projects',
    '/experience': 'Experience',
    '/certifications': 'Certifications',
    '/resume': 'Resume',
    '/contact': 'Contact',
  }

  if (isPortfolioRoute) {
    return (
      <PublicLayout>
        <PortfolioHome />
      </PublicLayout>
    )
  }
  if (subpageTitles[path]) {
    return (
      <PublicLayout subpage>
        <PortfolioSubpage title={subpageTitles[path]} />
      </PublicLayout>
    )
  }
  return <AuthPage />
}

export default App

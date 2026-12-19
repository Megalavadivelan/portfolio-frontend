import { useState } from 'react'

const links = [
  ['home', 'Home', '/dashboard'],
  ['skills', 'Skills', '/skills'],
  ['projects', 'Projects', '/projects'],
  ['experience', 'Experience', '/experience'],
  ['certifications', 'Certifications', '/certifications'],
  ['resume', 'Resume', '/resume'],
  ['contact', 'Contact', '/contact'],
]

function PortfolioNavbar({ theme, onThemeChange, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = window.location.pathname
  const closeMenu = () => setMenuOpen(false)
  const navigate = (event, href) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    closeMenu()
    if (window.location.pathname !== href) {
      window.history.pushState({}, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <header className="portfolio-navbar">
      <a className="portfolio-logo" href="/dashboard" onClick={(event) => navigate(event, '/dashboard')}>
        <span className="portfolio-logo-mark">M</span>
        <span>Megala <b>V</b></span>
      </a>

      <button
        className={`nav-menu-toggle ${menuOpen ? 'open' : ''}`}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>

      <nav className={menuOpen ? 'open' : ''} aria-label="Portfolio navigation">
        {links.map(([id, label, href]) => (
          <a
            key={id}
            className={currentPath === href ? 'active' : ''}
            href={href}
            onClick={(event) => navigate(event, href)}
            aria-current={currentPath === href ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
        <a
          href="/auth"
          onClick={(event) => {
            event.preventDefault()
            closeMenu()
            onLogout()
          }}
        >
          Log out
        </a>
      </nav>

      <a className="get-in-touch" href="/contact" onClick={(event) => navigate(event, '/contact')}>
        Get in Touch <span>→</span>
      </a>

      <button
        className="portfolio-theme-toggle"
        type="button"
        onClick={(event) => onThemeChange(theme === 'dark' ? 'light' : 'dark', event.currentTarget)}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        <span>{theme === 'dark' ? '☾' : '☀'}</span>
      </button>
    </header>
  )
}

export default PortfolioNavbar

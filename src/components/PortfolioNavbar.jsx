import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['home', 'Home', '/dashboard'],
  ['about', 'About', '/about'],
  ['education', 'Education', '/education'],
  ['skills', 'Skills', '/skills'],
  ['projects', 'Projects', '/projects'],
  ['experience', 'Experience', '/experience'],
  ['certifications', 'Certificates', '/certifications'],
  ['contact', 'Contacts', '/contact'],
]

function PortfolioNavbar({ theme, onThemeChange, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="portfolio-navbar">
      <Link className="portfolio-logo" to="/dashboard" onClick={closeMenu}>
        <img className="portfolio-logo-mark" src="/images/mv-logo.png" alt="" aria-hidden="true" />
        <span>Megala <b>V</b></span>
      </Link>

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
          <NavLink
            key={id}
            className={({ isActive }) => (isActive ? 'active' : '')}
            to={href}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
        <Link
          to="/auth"
          onClick={(event) => {
            event.preventDefault()
            closeMenu()
            onLogout()
          }}
        >
          Logout
        </Link>
      </nav>

      <Link className="get-in-touch" to="/contact" onClick={closeMenu}>
        Get in Touch <span>→</span>
      </Link>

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

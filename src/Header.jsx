import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => document.body.classList.contains('dark-theme'))
  const [bagCount, setBagCount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('everly-bag') || '[]').length
    } catch {
      return 0
    }
  })
  const [signedIn, setSignedIn] = useState(() => Boolean(localStorage.getItem('token')))

  useEffect(() => {
    const updateHeader = () => {
      try {
        setBagCount(JSON.parse(localStorage.getItem('everly-bag') || '[]').length)
      } catch {
        setBagCount(0)
      }
      setSignedIn(Boolean(localStorage.getItem('token')))
    }
    window.addEventListener('everly-bag-updated', updateHeader)
    window.addEventListener('storage', updateHeader)
    return () => {
      window.removeEventListener('everly-bag-updated', updateHeader)
      window.removeEventListener('storage', updateHeader)
    }
  })

  const toggleTheme = () => {
    document.body.classList.toggle('dark-theme')
    setDarkMode(document.body.classList.contains('dark-theme'))
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)} aria-label="Everly home">
          <span className="brand-mark">E</span>
          <span>ever<span style={{ color: 'var(--green)' }}>ly</span></span>
        </Link>
        <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</NavLink>
          <NavLink to="/support" onClick={() => setMenuOpen(false)}>Support</NavLink>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} theme`}>
            {darkMode ? '☀' : '◐'}
          </button>
          <button className="bag-button" type="button" aria-label={`Shopping bag with ${bagCount} items`}>
            Bag <span>{bagCount}</span>
          </button>
          <Link className="button header-signup" to={signedIn ? '/support' : '/register'}>
            {signedIn ? 'My account' : 'Get started'} <span aria-hidden="true">↗</span>
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
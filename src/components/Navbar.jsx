import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Placeholder from './Placeholder'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/layers', label: 'Courses' },
  { to: '/dashboard', label: 'Dashboard' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          <Placeholder as="span" label="LOGO" description="Delve logo" width="44px" height="44px" className="navbar__logo" />
          <span className="navbar__name">DELVE</span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`navbar__links ${isOpen ? 'is-open' : ''}`} aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
              onClick={close}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/dashboard" className="btn btn--primary btn--small" onClick={close}>
            Join now
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

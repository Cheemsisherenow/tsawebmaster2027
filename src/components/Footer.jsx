import { Link } from 'react-router-dom'
import Placeholder from './Placeholder'
import './Footer.css'

const YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Link to="/" className="footer__brand">
          <Placeholder as="span" label="LOGO" description="Delve logo" width="36px" height="36px" className="footer__logo" />
          <span>DELVE</span>
        </Link>

        <nav className="footer__links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/layers">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        <p className="footer__copy">&copy; {YEAR} Delve.</p>
      </div>
    </footer>
  )
}

export default Footer

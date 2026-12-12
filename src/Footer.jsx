
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand" to="/"><span className="brand-mark">E</span><span>ever<span style={{ color: 'var(--green)' }}>ly</span></span></Link>
          <p>Good finds for everyday living. Discover your next favorite with Everly.</p>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <h3>Explore</h3>
          <Link to="/products">Shop all</Link>
          <Link to="/pricing">Pricing</Link>
        </nav>
        <nav className="footer-column" aria-label="Company">
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/register">Create an account</Link>
        </nav>
        <nav className="footer-column" aria-label="Help">
          <h3>Need help?</h3>
          <Link to="/support">Support &amp; sign in</Link>
        </nav>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Everly. Made for everyday living.</div>
    </footer>
  )
}

export default Footer
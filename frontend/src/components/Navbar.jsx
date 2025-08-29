import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Perfume Shop Home">
          <span className="brand-badge">P</span>
          Perfume Shop
        </Link>

        <div className="nav-links">
          <Link to="/new">New</Link>
          <Link to="/bestsellers">Bestsellers</Link>
          <Link to="/collections">Collections</Link>
          <Link className="cta" to="/explore">Explore Now</Link>
        </div>
      </div>
    </nav>
  )
}

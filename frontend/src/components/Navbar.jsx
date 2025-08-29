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
          <a href="#new">New</a>
          <a href="#bestsellers">Bestsellers</a>
          <a href="#collections">Collections</a>
          <Link className="cta" to="/">Explore Now</Link>
        </div>
      </div>
    </nav>
  )
}

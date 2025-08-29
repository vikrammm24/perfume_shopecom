import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard.jsx'

export default function HomePage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data)).catch(() => setProducts([]))
  }, [])

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-card">
          <div>
            <h1>Find your signature scent.</h1>
            <p>Explore latest collections, exclusive releases, and timeless classics—curated to match your vibe.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#shop">Shop New Arrivals</a>
              <a className="btn" href="#bestsellers">View Bestsellers</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1960&auto=format&fit=crop" alt="Perfume bottles" />
          </div>
        </div>
      </section>

      <section id="shop" style={{padding: '22px 0 60px'}}>
        <h2 style={{margin: '0 0 12px'}}>Featured Perfumes</h2>
        <div className="grid">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>
    </div>
  )
}

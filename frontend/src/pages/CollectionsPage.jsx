import { useState } from 'react'
import CategoryPage from './CategoryPage.jsx'

const collections = ['Aquatic', 'Oriental', 'Citrus', 'Floral', 'Woody', 'Amber', 'Green', 'Aromatic']

export default function CollectionsPage() {
  const [active, setActive] = useState(collections[0])

  return (
    <div className="container" style={{ padding: '22px 0 60px' }}>
      <h2 style={{ margin: '0 0 12px' }}>Collections</h2>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        {collections.map(c => (
          <button key={c} className={`pill ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <CategoryPage collection={active} />
    </div>
  )
}
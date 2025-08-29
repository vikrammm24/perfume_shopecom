import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard.jsx'

// Generic listing page that can fetch by type=new|bestsellers or by collection name
export default function CategoryPage({ mode, collection }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const params = new URLSearchParams()
    if (mode) params.append('type', mode)
    if (collection) params.append('collection', collection)
    axios.get(`/api/products?${params.toString()}`)
      .then(res => setProducts(res.data))
      .catch(() => setProducts([]))
  }, [mode, collection])

  const getTitle = () => {
    if (mode === 'new') return 'New Arrivals'
    if (mode === 'bestsellers') return 'Bestsellers'
    if (collection) return `${collection} Collection`
    return 'Explore'
  }

  return (
    <div className="container" style={{ padding: '22px 0 60px' }}>
      <h2 style={{ margin: '0 0 12px' }}>{getTitle()}</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}
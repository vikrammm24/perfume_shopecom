import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product }) {
  const navigate = useNavigate()

  return (
    <div className="card" onClick={() => navigate(`/product/${product._id}`)}>
      <img className="card-img" src={product.images?.[0]} alt={product.name} />
      <div className="card-body">
        <div className="card-title">{product.name}</div>
        <div className="card-desc">{product.description?.slice(0, 80)}...</div>
        <div className="card-price">${product.price?.toFixed(2)}</div>
      </div>
    </div>
  )
}

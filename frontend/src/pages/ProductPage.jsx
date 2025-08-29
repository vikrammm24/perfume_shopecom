import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton, TelegramShareButton } from 'react-share'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [size, setSize] = useState('')
  const [form, setForm] = useState({ user: '', comment: '', rating: 5 })
  const [posting, setPosting] = useState(false)

  useEffect(() => {
    axios.get(`/api/products/${id}`).then(res => {
      setData(res.data)
      setSize(res?.data?.product?.sizes?.[0] || '')
      setActiveIdx(0)
    })
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setPosting(true)
    try {
      const res = await axios.post(`/api/products/${id}/review`, form)
      setData(prev => ({ ...prev, reviews: [res.data, ...prev.reviews] }))
      setForm({ user: '', comment: '', rating: 5 })
    } catch (e) { /* no-op */ }
    setPosting(false)
  }

  if (!data) return <div className="container" style={{padding: '32px 0'}}>Loading...</div>

  const { product, reviews } = data
  const shareUrl = window.location.href

  return (
    <div className="container product">
      <div className="gallery">
        <img className="gallery-main" src={product.images?.[activeIdx]} alt={product.name} />
        <div className="thumbs">
          {product.images?.map((img, i) => (
            <div key={i} className={`thumb ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)}>
              <img src={img} alt={`${product.name} ${i+1}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="product-info">
        <button className="btn" onClick={() => navigate(-1)}>&larr; Back</button>
        <h1 style={{margin: '12px 0 6px'}}>{product.name}</h1>
        <div className="price">${product.price?.toFixed(2)}</div>
        <p style={{color: 'var(--muted)'}}>{product.description}</p>

        <div className="size-row">
          {product.sizes?.map(s => (
            <button key={s} className={`pill ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>

        <div style={{display:'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px'}}>
          <FacebookShareButton url={shareUrl} quote={product.name} className="btn">Share on Facebook</FacebookShareButton>
          <TwitterShareButton url={shareUrl} title={product.name} className="btn">Share on X</TwitterShareButton>
          <WhatsappShareButton url={shareUrl} title={product.name} className="btn">Share on WhatsApp</WhatsappShareButton>
          <TelegramShareButton url={shareUrl} title={product.name} className="btn">Share on Telegram</TelegramShareButton>
        </div>

        <div className="reviews">
          <h3>Customer Reviews</h3>
          {reviews?.length === 0 && <p style={{color: 'var(--muted)'}}>No reviews yet. Be the first to review.</p>}
          {reviews?.map((r, idx) => (
            <div key={idx} className="review-item">
              <strong>{r.user}</strong> <span>— {new Date(r.createdAt).toLocaleDateString()}</span>
              <div>Rating: {r.rating} / 5</div>
              <div>{r.comment}</div>
            </div>
          ))}

          <form className="review-form" onSubmit={handleSubmit}>
            <h4>Add a Review</h4>
            <input placeholder="Your name" value={form.user} onChange={e => setForm(prev => ({...prev, user: e.target.value}))} required />
            <select value={form.rating} onChange={e => setForm(prev => ({...prev, rating: Number(e.target.value)}))}>
              {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <textarea placeholder="Your review" rows={4} value={form.comment} onChange={e => setForm(prev => ({...prev, comment: e.target.value}))} required />
            <button className="btn primary" disabled={posting}>{posting ? 'Posting...' : 'Submit Review'}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import CollectionsPage from './pages/CollectionsPage.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/new" element={<CategoryPage mode="new" />} />
        <Route path="/bestsellers" element={<CategoryPage mode="bestsellers" />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/explore" element={<CategoryPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

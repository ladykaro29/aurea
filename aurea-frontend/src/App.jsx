import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import ProductDetail from './pages/ProductDetail'
import Colecciones from './pages/Colecciones'
import OrdenesPersonalizadas from './pages/OrdenesPersonalizadas'
import Inspiracion from './pages/Inspiracion'
import Contacto from './pages/Contacto'
import ScrollToTop from './components/common/ScrollToTop'

function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos/:id" element={<ProductDetail />} />
          <Route path="/colecciones" element={<Colecciones />} />
          <Route path="/ordenes-personalizadas" element={<OrdenesPersonalizadas />} />
          <Route path="/blog" element={<Inspiracion />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

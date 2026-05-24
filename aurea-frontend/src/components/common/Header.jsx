import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110">
            <img src="/images/icono.jpeg" alt="Áurea" className="w-full h-full object-cover" />
          </div>
          <span className="font-serif text-2xl tracking-widest text-on-surface uppercase">ÁUREA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-primary transition-colors text-sm uppercase tracking-widest">Inicio</Link>
          <Link to="/colecciones" className="hover:text-primary transition-colors text-sm uppercase tracking-widest">Colecciones</Link>
          <Link to="/ordenes-personalizadas" className="hover:text-primary transition-colors text-sm uppercase tracking-widest">Personalizado</Link>
          <Link to="/blog" className="hover:text-primary transition-colors text-sm uppercase tracking-widest">Inspiración</Link>
          <Link to="/contacto" className="hover:text-primary transition-colors text-sm uppercase tracking-widest">Contacto</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button className="hover:text-secondary transition-colors relative">
            <ShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-secondary text-surface text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button 
            className="md:hidden hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 h-screen py-10 px-6 flex flex-col items-center gap-8 animate-in fade-in slide-in-from-top duration-300">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Inicio</Link>
          <Link to="/colecciones" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Colecciones</Link>
          <Link to="/ordenes-personalizadas" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Personalizado</Link>
          <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Inspiración</Link>
          <Link to="/contacto" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Contacto</Link>
        </div>
      )}
    </header>
  )
}

export default Header

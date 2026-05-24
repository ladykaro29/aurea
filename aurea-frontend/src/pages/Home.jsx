import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import { ArrowDown, Sparkles } from 'lucide-react'

const ProductCard = ({ product }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group bg-surface-lowest p-6 rounded-xl ambient-glow relative transition-transform hover:-translate-y-2 duration-500"
  >
    <div className="absolute top-4 right-4 z-10">
      <span className="bg-primary/10 text-primary text-[10px] px-3 py-1 rounded-full font-sans uppercase tracking-widest">{product.tag}</span>
    </div>
    
    <div className="aspect-[4/5] overflow-hidden rounded-lg bg-surface-low mb-6">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
      />
    </div>
    
    <div className="flex flex-col gap-2">
      <h3 className="font-serif text-2xl text-on-surface group-hover:text-primary transition-colors">{product.name}</h3>
      <p className="text-on-surface-variant text-sm font-sans tracking-wide truncate">{product.description}</p>
      <div className="mt-4 flex justify-between items-center">
        <span className="text-secondary font-serif text-lg">{product.price}</span>
        <Link to={`/productos/${product.id}`} className="text-sm uppercase tracking-widest text-primary font-sans hover:translate-x-1 transition-transform border-b border-primary/20">Ver Detalle</Link>
      </div>
    </div>
  </motion.div>
)

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section - The Digital Sanctuary */}
      <section className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden layer-base">
        {/* Sacred Geometry Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full scale-110 blur-sm">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.1" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.1" />
            {/* Symbolical lines */}
            {[...Array(12)].map((_, i) => (
              <line 
                key={i}
                x1="50" y1="50" 
                x2={50 + 45 * Math.cos((i * 30 * Math.PI) / 180)} 
                y2={50 + 45 * Math.sin((i * 30 * Math.PI) / 180)} 
                stroke="currentColor" strokeWidth="0.05" 
              />
            ))}
          </svg>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-8 max-w-2xl"
          >
            <div className="flex items-center gap-3 text-secondary tracking-widest uppercase text-sm font-sans">
              <Sparkles size={18} strokeWidth={1} />
              <span>Escultura Artesanal de Lujo</span>
            </div>
            
            <h1 className="display-lg text-on-surface">
              Despierta la <span className="italic text-primary">vibración</span> del espacio.
            </h1>
            
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-lg mb-4">
              Cada pieza de <strong className="text-on-surface">ÁUREA</strong> es un acto de sanación productiva. 
              Geometría sagrada, cristales naturales y alambre moldeado por las manos de Euno Azul.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <Link to="/colecciones" className="btn-primary">Explorar la Magia</Link>
              <Link to="/ordenes-personalizadas" className="btn-secondary">Obra por Encargo</Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-square relative flex items-center justify-center">
              {/* Main feature image - staggered layout effect */}
              <div className="w-4/5 h-4/5 rounded-xl overflow-hidden ambient-glow z-20">
                <img src="/images/Producto1.jpeg" alt="Respiración Turquesa" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 w-1/2 h-1/2 rounded-xl overflow-hidden ambient-glow z-30 border-8 border-surface-lowest">
                <img src="/images/Producto2.jpeg" alt="Danza Floral" className="w-full h-full object-cover" />
              </div>
              {/* Decorative accent */}
              <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-secondary-container/40 blur-2xl z-10 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-on-surface-variant animate-bounce hidden md:block">
          <ArrowDown size={32} strokeWidth={1} />
        </div>
      </section>

      {/* Featured Collection Section - No Line rule using background shift */}
      <section className="layer-low">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="flex flex-col gap-4 max-w-xl">
              <span className="text-sm uppercase tracking-widest text-secondary font-sans border-l-2 border-secondary pl-4">Colección Marina</span>
              <h2 className="text-5xl font-serif">Esculturas que <span className="italic">respiran</span> luz.</h2>
            </div>
            <Link to="/colecciones" className="text-sm uppercase tracking-widest pb-2 border-b-2 border-primary/40 hover:border-primary transition-all">Ver catálogo completo</Link>
          </div>
          
          <div className="staggered-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="layer-base relative overflow-hidden">
        <div className="container mx-auto px-6 flex flex-col items-center text-center gap-12 max-w-4xl relative z-10 py-12">
          <div className="w-20 h-px bg-secondary opacity-30"></div>
          <p className="font-serif text-3xl md:text-4xl text-on-surface leading-snug">
            "No creamos objetos decorativos. Creamos <span className="text-primary italic">puentes</span> entre la materia y el espíritu. Cada cristal cuenta una historia de millones de años."
          </p>
          <div className="flex flex-col items-center">
             <span className="text-sm tracking-[0.3em] font-sans uppercase mb-1">Euno Azul</span>
             <span className="text-xs text-on-surface-variant font-sans uppercase">Artista del Alambre y la Geometría</span>
          </div>
        </div>
      </section>

      {/* Second Collection - Móviles */}
      <section className="layer-low">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-4xl font-serif mb-6">Móviles Sagrados: <span className="italic">Alquimia en Movimiento</span></h2>
            <div className="w-24 h-px bg-primary/20 mb-12"></div>
          </div>
          
          <div className="staggered-grid">
            {products.slice(3, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Quote / Transformation Section */}
      <section className="layer-highest py-24">
        <div className="container mx-auto px-6 rounded-xl bg-surface-lowest p-12 md:p-24 shadow-sm flex flex-col items-center text-center gap-10">
           <h2 className="display-lg">¿Sientes la conexión?</h2>
           <p className="max-w-xl text-lg text-on-surface-variant leading-relaxed">
             Solicita una consulta personalizada con Euno para crear una pieza diseñada específicamente bajo tu intención y energía astral.
           </p>
           <Link to="/ordenes-personalizadas" className="btn-primary hover:scale-110">Comienza tu viaje personalizado</Link>
        </div>
      </section>
    </div>
  )
}

export default Home

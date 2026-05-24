import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '../data/products'
import { ChevronRight, Share2, Info, Sparkles, Wind, Hammer, ArrowLeft, Send } from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const found = products.find(p => p.id === parseInt(id))
    if (found) {
      setProduct(found)
    }
  }, [id])

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <Sparkles className="text-primary-container" size={48} />
        <p className="font-serif italic">Buscando la vibración de la pieza...</p>
      </div>
    </div>
  )

  // Use the same image for gallery since we only have one per product for now
  const gallery = [product.image, product.image, product.image]

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 layer-base">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-10 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/60 font-sans">
          <Link to="/" className="hover:text-primary transition-colors">Inicio</Link>
          <ChevronRight size={12} />
          <Link to="/colecciones" className="hover:text-primary transition-colors">Colecciones</Link>
          <ChevronRight size={12} />
          <span className="text-on-surface">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* IMAGE GALLERY - Left Column (8 cols on desktop) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="aspect-[4/5] rounded-xl overflow-hidden ambient-glow bg-surface-low relative group cursor-zoom-in"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  src={gallery[activeImage]} 
                  alt={product.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              <div className="absolute top-6 right-6 flex flex-col gap-4">
                <button className="glass p-3 rounded-full hover:bg-primary hover:text-surface transition-all">
                   <Share2 size={20} strokeWidth={1.5} />
                </button>
              </div>

              <div className="absolute top-6 left-6">
                <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] px-4 py-1 rounded-full font-sans uppercase tracking-[0.2em]">
                  {product.tag}
                </span>
              </div>
            </motion.div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-24 h-24 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImage === idx ? 'border-primary opacity-100 scale-105' : 'border-transparent opacity-60 grayscale hover:opacity-100 hover:grayscale-0'
                  }`}
                >
                  <img src={img} alt={`Angulo ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT INFO - Right Column (4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <span className="text-sm uppercase tracking-widest text-secondary font-sans border-l-2 border-secondary pl-4">Colección {product.category}</span>
              <h1 className="text-5xl font-serif text-on-surface leading-tight">"{product.name}"</h1>
              <p className="italic text-lg text-primary font-serif mt-2">"{product.description}"</p>
            </div>

            <div className="flex items-center justify-between py-6 border-y border-primary/5">
              <span className="text-3xl font-serif text-secondary">{product.price}</span>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-on-surface-variant font-sans">
                <Sparkles size={14} className="text-primary-container" />
                <span>Pieza Única Disponibles</span>
              </div>
            </div>

            {/* Technical Accordion / Info */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-on-surface/80">
                  < Hammer size={20} strokeWidth={1.5} className="text-primary" />
                  <h3 className="uppercase tracking-widest text-xs font-bold">Técnica y Materiales</h3>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed pl-8">
                  {product.materials}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-on-surface/80">
                  <Wind size={20} strokeWidth={1.5} className="text-primary" />
                  <h3 className="uppercase tracking-widest text-xs font-bold">Energía y Alquimia</h3>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed pl-8">
                  {product.energy}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-on-surface/80">
                  <Info size={20} strokeWidth={1.5} className="text-primary" />
                  <h3 className="uppercase tracking-widest text-xs font-bold">Dimensiones Aproximadas</h3>
                </div>
                <ul className="text-sm text-on-surface-variant leading-relaxed pl-8 list-disc list-inside">
                  <li>Altura: Variable 30cm - 45cm</li>
                  <li>Base: Elementos Orgánicos Naturales</li>
                  <li>Peso: 0.5kg - 2kg</li>
                </ul>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 pt-6">
              <button className="btn-primary w-full py-5 flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                 <Send size={18} />
                 <span>Esta pieza es mía</span>
              </button>
              <p className="text-center text-[10px] text-on-surface-variant/60 uppercase tracking-widest">
                Envío de lujo asegurado a todo el mundo
              </p>
            </div>
            
            <Link to="/" className="text-center text-xs uppercase tracking-widest hover:text-primary transition-colors flex items-center justify-center gap-2 group mt-4">
               <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
               <span>Volver a las colecciones</span>
            </Link>
          </div>
        </div>

        {/* Story Section - Centered and Poetic */}
        <section className="mt-32 max-w-4xl mx-auto border-t border-primary/10 pt-20 flex flex-col gap-12 text-center">
           <div className="flex flex-col gap-6">
             <h2 className="text-4xl font-serif">La historia detrás</h2>
             <div className="w-16 h-1 bg-secondary mx-auto opacity-30"></div>
           </div>
           
           <p className="text-xl font-serif italic text-on-surface/80 leading-relaxed">
             "Esta pieza nació durante una meditación profunda. El alambre se moldeó siguiendo los patrones de las olas, mientras los cristales reclamaban su lugar en la estructura sagrada. No es un objeto, es un canal."
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-on-surface-variant/70 text-[10px] uppercase tracking-widest">
              <div className="flex flex-col gap-2">
                <span className="text-primary text-sm font-serif italic mb-2">Curación</span>
                <p>Equilibrio Emocional</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-primary text-sm font-serif italic mb-2">Entorno</span>
                <p>Lugares de Meditación</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-primary text-sm font-serif italic mb-2">Luna</span>
                <p>Activado Luna Nueva</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  )
}

export default ProductDetail

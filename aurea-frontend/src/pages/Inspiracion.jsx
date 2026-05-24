import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Calendar, Clock, ArrowUpRight, CheckCircle2, ArrowRight } from 'lucide-react'

const Inspiracion = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
    }
  }

  const articles = [
    {
      title: "El Secreto Vibratorio de la Amatista",
      description: "Por qué las amatistas actúan como escudo transmutador de energía en tu hogar y cómo limpiar y recargar su vibración natural.",
      category: "Cristales",
      readTime: "4 min",
      date: "May 12, 2026",
      image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "El Silencio en el Moldeado del Cobre",
      description: "La meditación activa a través de la tensión y la flexión del metal puro en el taller artesanal de Mérida, Venezuela.",
      category: "Artesanía",
      readTime: "5 min",
      date: "Apr 28, 2026",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "La Danza del Aire: Móviles en Casa",
      description: "Cómo la colocación estratégica de esculturas cinéticas puede corregir y armonizar el flujo de corrientes energéticas en tus espacios.",
      category: "Espacios",
      readTime: "7 min",
      date: "Apr 15, 2026",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80"
    }
  ]

  return (
    <div className="pt-24 min-h-screen bg-surface overflow-hidden">
      
      {/* Hero Header */}
      <section className="py-20 md:py-28 flex flex-col items-center text-center max-w-4xl mx-auto px-6 relative">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/5 rounded-full blur-[60px] -z-10 animate-pulse" />
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-secondary uppercase tracking-[0.3em] mb-6 block text-sm font-semibold"
        >
          El Diario Sagrado
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-on-surface leading-tight mb-8 tracking-tighter italic"
        >
          Inspiración, Alquimia & Resonancia
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-lg md:text-xl text-on-surface-variant leading-relaxed opacity-80 max-w-3xl"
        >
          Un compendio de reflexiones sobre geometría sagrada, gemoterapia y meditación material. El arte de detener el tiempo y moldear la energía.
        </motion.p>
      </section>

      {/* Featured Article - Asymmetric Layout */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-surface-low p-8 md:p-12 rounded-xl border border-outline-variant/10 shadow-sm"
        >
          {/* Overlapping Staggered Image Container */}
          <div className="lg:col-span-7 relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-lg group">
            <div className="absolute inset-0 bg-primary/5 z-10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
            <img 
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80" 
              alt="Geometría sagrada en la naturaleza"
              className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 z-20 bg-surface-lowest/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-outline-variant/20 shadow-sm">
              <Sparkles size={14} className="text-secondary" />
              <span className="text-xs uppercase tracking-widest font-sans font-semibold text-secondary">Destacado de Euno</span>
            </div>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex gap-6 items-center text-xs text-on-surface-variant font-sans uppercase tracking-widest font-semibold">
              <span className="text-primary">Alquimia</span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                6 min de lectura
              </span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-4xl text-on-surface leading-tight hover:text-primary transition-colors cursor-pointer">
              La Geometría Sagrada de la Concha Iridiscente
            </h2>
            
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base font-sans">
              La concha iridiscente no es solo una coraza marina. Es un registro perfecto del crecimiento en espiral áurea. En este artículo, desvelamos la física espiritual detrás de nuestra colección Marina y cómo ayuda a calmar las corrientes mentales cotidianas.
            </p>

            <div className="flex items-center gap-4 text-xs text-on-surface-variant font-sans tracking-wide">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-primary-container">
                <img src="/images/icono.jpeg" alt="Euno Azul" className="w-full h-full object-cover" />
              </div>
              <span>Por <strong>Euno Azul</strong></span>
              <span>•</span>
              <span>Mayo 20, 2026</span>
            </div>
            
            <button className="self-start mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary font-sans font-bold hover:translate-x-1 transition-transform border-b border-primary/20 pb-1">
              Leer artículo completo
              <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Grid of Articles */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <h2 className="text-4xl font-serif">Últimas <span className="italic">frecuencias</span> del diario</h2>
          <div className="w-24 h-[1px] bg-primary/20 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.map((art, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group bg-surface-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-500 flex flex-col h-full border border-outline-variant/10"
            >
              <div className="aspect-[16/10] overflow-hidden bg-surface-low relative">
                <img 
                  src={art.image} 
                  alt={art.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-surface-lowest/90 backdrop-blur-sm text-primary text-[10px] px-3 py-1 rounded-full font-sans uppercase tracking-widest font-bold">
                  {art.category}
                </span>
              </div>

              <div className="p-8 flex flex-col gap-4 flex-grow">
                <div className="flex items-center gap-4 text-[10px] font-sans text-on-surface-variant uppercase tracking-widest font-semibold">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {art.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} />
                    {art.readTime}
                  </span>
                </div>
                
                <h3 className="font-serif text-2xl text-on-surface group-hover:text-primary transition-colors leading-snug cursor-pointer">
                  {art.title}
                </h3>
                
                <p className="text-on-surface-variant text-sm font-sans leading-relaxed flex-grow">
                  {art.description}
                </p>

                <button className="self-start mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-primary font-sans font-bold hover:translate-x-1 transition-transform border-b border-primary/20 pb-0.5">
                  Continuar leyendo
                  <ArrowRight size={12} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Newsletter Signup (Círculo de Resonancia) */}
      <section className="bg-surface-high py-24">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-10">
          <div className="w-16 h-[2px] bg-secondary opacity-30" />
          
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-4xl md:text-5xl text-on-surface">Únete al Círculo de Resonancia</h2>
            <p className="max-w-xl text-on-surface-variant font-sans leading-relaxed">
              Recibe reflexiones mensuales sobre geometría sagrada, rituales de cuidado de cristales y acceso prioritario a nuevas piezas únicas de Áurea antes de su lanzamiento al público.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.form 
                key="news-form"
                onSubmit={handleSubscribe} 
                className="w-full max-w-lg flex flex-col sm:flex-row gap-4 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Escribe tu correo espiritual"
                  className="w-full sm:flex-grow bg-surface-lowest px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 text-on-surface font-sans shadow-sm border border-outline-variant/10 text-center sm:text-left"
                />
                <button 
                  type="submit" 
                  className="btn-primary px-10 py-4 shadow-md flex items-center justify-center gap-2 select-none cursor-pointer whitespace-nowrap"
                >
                  Unirse
                  <ArrowRight size={16} />
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="news-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 pt-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-serif text-2xl italic text-on-surface">✨ Resonancia Activada</h3>
                <p className="text-sm text-on-surface-variant font-sans">
                  Hemos sintonizado tu buzón con la frecuencia del taller. ¡Bienvenido al círculo!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

    </div>
  )
}

export default Inspiracion

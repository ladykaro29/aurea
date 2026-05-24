import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, PenTool, CreditCard, Hammer, Truck, Send, CheckCircle2, ChevronRight } from 'lucide-react'

const OrdenesPersonalizadas = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    intencion: '',
    materiales: '',
    presupuesto: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate submission
    if (formData.nombre && formData.email && formData.intencion) {
      setSubmitted(true)
    }
  }

  const steps = [
    {
      number: '1',
      title: 'Intención',
      description: 'Compartes el propósito detrás de tu pieza y los sentimientos que deseas evocar.',
      icon: <Sparkles size={28} />
    },
    {
      number: '2',
      title: 'Diseño',
      description: 'Creamos bocetos y seleccionamos la paleta de materiales alineada a tu visión.',
      icon: <PenTool size={28} />
    },
    {
      number: '3',
      title: 'Presupuesto',
      description: 'Validamos la viabilidad y cerramos los detalles comerciales del proyecto.',
      icon: <CreditCard size={28} />
    },
    {
      number: '4',
      title: 'Creación',
      description: 'Nuestros artesanos dan vida a la pieza con técnicas ancestrales y cuidado sagrado.',
      icon: <Hammer size={28} />
    },
    {
      number: '5',
      title: 'Entrega',
      description: 'Tu pieza llega a tu santuario, lista para elevar la energía de tu espacio.',
      icon: <Truck size={28} />
    }
  ]

  return (
    <div className="pt-24 min-h-screen bg-surface relative overflow-hidden">
      {/* Sacred glow background elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full -z-10 bg-secondary/5 blur-[100px]" />
      <div className="absolute top-[60%] -left-40 w-96 h-96 rounded-full -z-10 bg-primary/5 blur-[100px]" />

      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-6 block"
        >
          Artesanía Sagrada
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-on-surface mb-8 tracking-tight max-w-4xl"
        >
          Tu visión, materializada en <span className="italic text-primary">arte</span>.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
        >
          Creamos piezas únicas que resuenan con tu historia personal. Desde altares de madera tallada hasta cristales cargados de intención, cada obra es un puente entre lo terrenal y lo sagrado.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-6 justify-center"
        >
          <a href="#solicitud" className="btn-primary select-none cursor-pointer">Comenzar Proceso</a>
          <a href="#proceso" className="btn-secondary select-none cursor-pointer">Ver El Camino</a>
        </motion.div>
      </section>

      {/* Image Showcase (Asymmetric) */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-12 gap-8 mb-32 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="col-span-12 md:col-span-7 relative group"
        >
          <div className="absolute inset-0 bg-primary/5 rounded-xl -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
          <img 
            className="relative z-10 w-full h-[500px] object-cover rounded-xl shadow-xl" 
            alt="Detalle artesanal en madera" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzpiIQp3xdxh7IjVJ1d9vLTHek7mGTJjWd5pVTXMXZSAjon6MmC92My5k-sxGr1oe5qiwQZhFDK01aDhCMa2cTcXpoVEWOsYwMNQXt3-Kw90t0MJjBKAcA4fFMLzbfKKElhLeH17wilwacJBHlzV-_ca1I4aZoEMSisfwjy4pK7ZNQEFy8U93HvjqONS1oTBygH89Jrq7_auZwraYmF1Zq_ipkJyDJf2wcrxD5mAWr1utFpwTzBnaGFHLT_3K9C4hoiEtM0JjiRlk"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="col-span-12 md:col-span-5 flex flex-col gap-8"
        >
          <div className="bg-surface-high p-8 md:p-10 rounded-xl relative overflow-hidden">
            <h3 className="font-serif text-2xl mb-4 text-on-surface">Materiales Nobles</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              Seleccionamos maderas recuperadas, metales puros y pigmentos naturales para que tu pieza no solo sea bella, sino energéticamente coherente.
            </p>
          </div>
          <img 
            className="w-full h-[280px] object-cover rounded-xl shadow-lg" 
            alt="Herramientas y cristales sagrados" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHDcCO8lL0-HZ0b_vE-J2U3OmtKWgTIfZqEIFxTEtptaUOCILgwl1eM511hYNLJA5ILjJQVEE03C4rTAOFtNQ10Ih8VexpVQj8lxVK8ba_MpVnimv-v9O0qZLfYmUOPDLMCHy6OnMFQE5ejG17XIG523ssNsN4674W8MBAIXNkZuNjno3asxpVxv25LQF22h7g9ZINiw-vr9AEsIeBDQ6A9mJIIklnizmMNCMWkxcPNHGR0xZwcNRScu-3zutBlemc12UzyOEzVJE"
          />
        </motion.div>
      </section>

      {/* 5-Step Process Walkthrough */}
      <section className="bg-surface-low py-24 mb-32" id="proceso">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-on-surface">El Proceso de Manifestación</h2>
            <div className="h-[2px] w-24 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-outline-variant/30 -z-0"></div>
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center px-4"
              >
                <div className="w-24 h-24 rounded-full bg-surface-lowest flex items-center justify-center text-primary mb-6 shadow-sm border border-outline-variant/15 transition-transform hover:scale-105 duration-300">
                  {step.icon}
                </div>
                <h4 className="font-serif text-xl mb-3 text-on-surface">{step.number}. {step.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-5xl mx-auto px-6 mb-32" id="solicitud">
        <div className="bg-surface-low p-8 md:p-16 rounded-xl border border-outline-variant/15 shadow-sm relative">
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-center mb-16">
                  <h2 className="font-serif text-4xl mb-4 italic text-on-surface">Solicitud de Arte Personalizado</h2>
                  <p className="text-on-surface-variant font-sans">Completa los campos a continuación para iniciar tu viaje creativo con nosotros.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Nombre Completo</label>
                    <input 
                      type="text" 
                      name="nombre" 
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      placeholder="Escribe tu nombre"
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Correo Electrónico</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="ejemplo@correo.com"
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Teléfono de Contacto</label>
                    <input 
                      type="tel" 
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="+58 412 000 0000"
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Fecha Deseada de Entrega</label>
                    <input 
                      type="date" 
                      name="fecha"
                      value={formData.fecha}
                      onChange={handleChange}
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg font-sans text-on-surface-variant"
                    />
                  </div>

                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">La Intención del Arte</label>
                    <textarea 
                      name="intencion"
                      value={formData.intencion}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder="¿Cuál es el propósito o energía que buscas manifestar en esta pieza?"
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 resize-none font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Materiales de Interés</label>
                    <select 
                      name="materiales"
                      value={formData.materiales}
                      onChange={handleChange}
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg appearance-none cursor-pointer font-sans text-on-surface-variant"
                    >
                      <option value="" className="bg-surface">Selecciona una preferencia</option>
                      <option value="madera" className="bg-surface">Maderas Sagradas</option>
                      <option value="cristales" className="bg-surface">Cristales y Piedras Naturales</option>
                      <option value="metales" className="bg-surface">Metales Nobles (Plata, Cobre)</option>
                      <option value="mixto" className="bg-surface">Fusión Artesanal Completa</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Inversión Estimada (USD)</label>
                    <div className="flex items-center">
                      <span className="text-outline-variant pr-2 font-sans text-lg">$</span>
                      <input 
                        type="number" 
                        name="presupuesto"
                        value={formData.presupuesto}
                        onChange={handleChange}
                        placeholder="Rango estimado"
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 font-sans"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 pt-8 flex justify-center">
                    <button 
                      type="submit"
                      className="btn-primary px-16 py-4 flex items-center gap-3 text-lg group hover:scale-105 active:scale-95 shadow-lg select-none cursor-pointer"
                    >
                      Enviar Solicitud
                      <Send size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>

                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center text-center py-10"
              >
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8">
                  <CheckCircle2 size={54} strokeWidth={1.5} />
                </div>
                <h2 className="font-serif text-4xl mb-4 italic text-on-surface">✨ Solicitud Recibida en Alta Frecuencia</h2>
                <p className="text-on-surface-variant max-w-lg leading-relaxed mb-8">
                  Gracias, <strong className="text-on-surface">{formData.nombre}</strong>. Hemos canalizado tu intención hacia nuestro espacio creativo. 
                  Euno Azul revisará la alineación astral y de materiales para tu obra y te contactará en <strong className="text-on-surface">{formData.email}</strong> en las próximas 48 horas.
                </p>
                <button 
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      nombre: '',
                      email: '',
                      telefono: '',
                      fecha: '',
                      intencion: '',
                      materiales: '',
                      presupuesto: ''
                    })
                  }}
                  className="btn-secondary select-none cursor-pointer flex items-center gap-2"
                >
                  Enviar otra intención
                  <ChevronRight size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </section>
    </div>
  )
}

export default OrdenesPersonalizadas

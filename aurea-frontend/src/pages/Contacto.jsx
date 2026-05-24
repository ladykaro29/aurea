import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Mail, Instagram, Send, CheckCircle2, ChevronRight, MessageSquare } from 'lucide-react'

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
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
    if (formData.nombre && formData.email && formData.mensaje) {
      setSubmitted(true)
    }
  }

  return (
    <div className="pt-24 min-h-screen bg-surface relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full -z-10 bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-20 -right-40 w-96 h-96 rounded-full -z-10 bg-secondary/5 blur-[120px]" />

      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-6 block font-sans"
        >
          Abre el Canal
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-on-surface mb-8 tracking-tight max-w-4xl"
        >
          Resonemos <span className="italic text-primary">juntos</span>.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed mb-12 font-sans"
        >
          ¿Tienes una consulta, deseas co-crear una obra personalizada o simplemente quieres compartir tu resonancia con Euno Azul? Escríbenos, cada mensaje es recibido con presencia y calma.
        </motion.p>
      </section>

      {/* Main asymmetric grid content */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Workshop context and info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-10 lg:sticky lg:top-32"
          >
            <div className="bg-surface-low p-10 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col gap-6 relative overflow-hidden">
              <div className="w-24 h-24 bg-secondary/5 rounded-full absolute -top-10 -right-10 blur-xl" />
              <h3 className="font-serif text-2xl text-on-surface">Taller Artisanal</h3>
              <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
                Nuestras piezas de alambre y gemología sagrada se conciben en el silencio y sosiego de Mérida, rodeados por el aire puro y la vibración pacífica de los Andes venezolanos. 
              </p>
            </div>

            <div className="flex flex-col gap-6 font-sans">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-low border border-outline-variant/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Ubicación física</span>
                  <span className="text-on-surface text-base">El Vigía, Mérida, Venezuela</span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-low border border-outline-variant/10 flex items-center justify-center text-primary shrink-0">
                  <Mail size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Correo de contacto</span>
                  <a href="mailto:hola@aureasanctuary.com" className="text-on-surface hover:text-primary transition-colors text-base">hola@aureasanctuary.com</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-low border border-outline-variant/10 flex items-center justify-center text-primary shrink-0">
                  <Instagram size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Comunidad digital</span>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-on-surface hover:text-primary transition-colors text-base">@aurea.sanctuary</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 bg-surface-low p-8 md:p-12 rounded-xl border border-outline-variant/10 shadow-sm relative min-h-[500px]"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">Nombre o Razón</label>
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
                    <label className="text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">Correo de Sintonía</label>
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
                    <label className="text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">Motivo del Acercamiento</label>
                    <select 
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg cursor-pointer font-sans text-on-surface-variant"
                    >
                      <option value="" className="bg-surface">Selecciona una intención</option>
                      <option value="consulta" className="bg-surface">Consulta General de Obras</option>
                      <option value="visita" className="bg-surface">Co-creación & Encargos Especiales</option>
                      <option value="prensa" className="bg-surface">Prensa y Colaboración Artística</option>
                      <option value="otro" className="bg-surface">Resonancia Libre</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">Tu Mensaje</label>
                    <textarea 
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      rows="4"
                      placeholder="Comparte con nosotros lo que vibra en tu interior..."
                      className="bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-outline-variant/50 resize-none font-sans"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="btn-primary mt-4 self-center sm:self-start px-12 py-4 flex items-center justify-center gap-3 group hover:scale-105 active:scale-95 shadow-md font-sans select-none cursor-pointer"
                  >
                    Enviar Mensaje
                    <Send size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>

                </motion.form>
              ) : (
                <motion.div 
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center text-center py-12 px-4 h-full justify-center"
                >
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8 shadow-sm">
                    <CheckCircle2 size={44} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-3xl mb-4 italic text-on-surface">✨ Mensaje Enviado en Armonía</h3>
                  <p className="text-on-surface-variant max-w-md leading-relaxed mb-10 font-sans text-sm md:text-base">
                    Gracias por conectar, <strong className="text-on-surface">{formData.nombre}</strong>. Hemos recibido tu sentir en nuestro santuario de comunicación. 
                    Te responderemos con total presencia a <strong className="text-on-surface">{formData.email}</strong> en el lapso de un ciclo solar (24-48 horas).
                  </p>
                  <button 
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        nombre: '',
                        email: '',
                        asunto: '',
                        mensaje: ''
                      })
                    }}
                    className="btn-secondary select-none cursor-pointer flex items-center gap-2"
                  >
                    Enviar otro mensaje
                    <ChevronRight size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
      
    </div>
  )
}

export default Contacto

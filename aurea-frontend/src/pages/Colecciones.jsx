import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Droplet, Waves, Wind, Sparkles, Gem, Shield, Flower2 } from 'lucide-react'

const Colecciones = () => {
  return (
    <div className="pt-24 min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="py-20 md:py-28 flex flex-col items-center text-center max-w-4xl mx-auto px-6">
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans text-secondary uppercase tracking-[0.3em] mb-6 block text-sm font-semibold"
        >
          Catálogo Sagrado
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-on-surface leading-tight mb-8 tracking-tighter italic"
        >
          Colecciones que elevan tu vibración
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-lg md:text-xl text-on-surface-variant leading-relaxed opacity-80"
        >
          Cada colección nace de la observación profunda de la naturaleza y la intención de transformar espacios y seres. Materializada con técnicas de alta vibración.
        </motion.p>
      </section>

      {/* Bento Grid Collections */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          
          {/* MARINO */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 group p-0 relative overflow-hidden rounded-xl bg-surface-low aspect-[4/5] md:aspect-auto md:h-[600px] transition-all duration-700 hover:shadow-2xl"
          >
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105 opacity-80 mix-blend-multiply" 
              alt="Colección Marina Áurea" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyxVECObwZ-HpdrpufVxuvgifHs9x6krzC9gxM1K9G6ZDgu9XvhAoiqphPx3l7Y1cmeEeP2gvt53HJt-LD-4MVjYWKrLDFLtftJbb-dyC-TZ1QMZWrTN5cvWSHDaQdR5HGZS05cXoCg2BU204tjU0gmewjd1TRLgJuifeblMGTNd4VOOwKkkdAY_GY6nbCa7KHnszjzv4Ud4Tck8eAtM_eAi_XaFaSha-dvJHSMDowOudJyXooCckooYMfm-aEGEs2KqHaE0A54vU"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col items-start z-10">
              <h2 className="font-serif text-3xl md:text-4xl text-surface mb-4 italic">Marino: El pulso del agua sagrada</h2>
              <p className="text-surface/90 mb-6 max-w-md font-sans leading-relaxed">
                Piezas que capturan la esencia del océano para traer calma y fluidez a tu entorno cotidiano.
              </p>
              <ul className="mb-8 space-y-2 text-surface/80 font-sans text-sm uppercase tracking-widest">
                <li className="flex items-center gap-3">
                  <Droplet size={14} className="text-primary-fixed" />
                  Promueve claridad mental y fluidez emocional
                </li>
                <li className="flex items-center gap-3">
                  <Waves size={14} className="text-primary-fixed" />
                  Conexión con los ciclos lunares
                </li>
              </ul>
              <Link 
                to="/#productos" 
                className="inline-flex items-center px-8 py-4 bg-primary text-surface rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105"
              >
                Ver colección Marino →
              </Link>
            </div>
          </motion.section>

          {/* MÓVILES */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 group p-0 relative overflow-hidden rounded-xl bg-surface-high aspect-[4/5] md:aspect-auto md:h-[600px] transition-all duration-700 hover:shadow-2xl"
          >
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105 opacity-40 grayscale group-hover:grayscale-0" 
              alt="Móviles Sagrados Áurea" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi5MvbpcDY2JUdmL_5KUT2m_bk4ng6qye3misw4pSTpmDmRXSINzXg3c59kgiS4KFzlboAIo0ZNOhBbtAQBhWRYp6K0pF9mR8FkP4poHj24zoAmHKQse0fB1VaIpGFpUzXSZciv7J4IHSrAU5J_FHl_t6xuZt70U4AktRDVb2yH-eyZfNwPFdZNRgxIVCU4jZWETtAvDKU9mjibGbdWrs3OCCGsNPe-de5YL7D9Kzq6NvIdiU0Tfg_jZgrzLJ_KNd2OdkUoRBSbro"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-secondary/35"></div>
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
              <h2 className="font-serif text-3xl text-on-surface mb-4 italic leading-tight">Móviles: La danza del universo en suspensión</h2>
              <p className="text-on-surface-variant mb-6 font-sans leading-relaxed">
                Geometría sagrada que se mueve con el susurro del viento, armonizando las corrientes de aire.
              </p>
              <ul className="mb-8 space-y-2 text-secondary font-sans text-xs uppercase tracking-widest font-bold">
                <li className="flex items-center gap-3">
                  <Wind size={14} />
                  Dinamismo y renovación energética
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles size={14} />
                  Foco en meditación visual
                </li>
              </ul>
              <Link 
                to="/#productos" 
                className="inline-flex items-center px-8 py-4 bg-secondary text-surface rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105"
              >
                Explorar móviles artísticos →
              </Link>
            </div>
          </motion.section>

          {/* BISUTERÍA ARTÍSTICA */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 group p-0"
          >
            <div className="bg-surface-high rounded-xl p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center transition-all duration-500 hover:bg-surface-highest h-full">
              <div className="flex-1 order-2 md:order-1">
                <h2 className="font-serif text-3xl text-tertiary mb-6 italic">Bisutería: Joyería que sana el cuerpo</h2>
                <p className="text-on-surface-variant mb-8 font-sans leading-relaxed">
                  Metales y gemas seleccionadas por su frecuencia vibratoria para acompañar tu sanación personal.
                </p>
                <ul className="mb-10 space-y-4">
                  <li className="flex items-start gap-3">
                    <Gem className="text-tertiary mt-1 shrink-0" size={18} />
                    <span className="text-on-surface font-sans text-sm">Gemas auténticas con carga intencionada.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="text-tertiary mt-1 shrink-0" size={18} />
                    <span className="text-on-surface font-sans text-sm">Protección del campo electromagnético.</span>
                  </li>
                </ul>
                <Link 
                  to="/#productos" 
                  className="inline-block border-b-2 border-tertiary text-tertiary font-sans text-xs uppercase tracking-[0.2em] pb-1 hover:text-tertiary-container hover:border-tertiary-container transition-colors"
                >
                  Descubre bisutería artística →
                </Link>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="aspect-square rounded-xl overflow-hidden shadow-lg transform group-hover:rotate-2 transition-transform duration-500">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Bisutería Áurea" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs21MqctOWHiDigdFBpdIbEksHr5Zl2Bb0pmdhdcQ_e-95IaxdQu0lGSkq0i0FNDgU7TqWlSSSo3E1T6hSfPx4ze7JY3__QcTrkOtMsVb33bvhrzNxuZWngV-iEwY1pRGUwVwkyA6FVL8QLppttfANIJC4H_o-XckB26ymY6UNgz1MLvTmBv7f48qaYsuNkEfLTR4MKwJQ7mvde2_Xm_CJMPuKGSaV0uuucIXlipe7zrSDRpRCu7mJ9pSdaG9JgclLxj4szeZMBb0"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* TEMÁTICOS PERSONALIZADOS */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 group p-0"
          >
            <div className="bg-surface-low rounded-xl p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center transition-all duration-500 border border-outline-variant/10 hover:border-outline-variant/30 h-full">
              <div className="w-full md:w-1/2">
                <div className="aspect-square rounded-full overflow-hidden shadow-inner border-8 border-surface-lowest transform group-hover:-rotate-3 transition-transform duration-500">
                  <img 
                    className="w-full h-full object-cover opacity-90" 
                    alt="Arte Temático Áurea" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6HbAtNExsQbCJh0iuo7Ug3h-JNMho_ln9Vh46maCr9djW5dLIQNYR1UNZ7jJS0RhB0xiqaaY8ybrKrf1BkqXE955g9VgNfKvNNIXJiq5GOENtgC2unHO4zNIEFGYxFVU_lBztRuzUNMcYYxEMHkRrF2Fp9O2XoPzxIMujADYyosXeuk6067u9RrqOODUkebTSLn38PlivV8I6awQfUuCGIlNR3uZ6Xhg3G1kLrKx0O1lv3qEmwX3a1aFop0BqAg4d022Hy-Uj-dM"
                  />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="font-serif text-3xl text-on-surface mb-6 italic">Temáticos: Tu historia en arte</h2>
                <p className="text-on-surface-variant mb-8 font-sans leading-relaxed">
                  Creamos piezas únicas bajo pedido para celebrar hitos, honrar ancestros o sellar promesas sagradas.
                </p>
                <div className="mb-10 space-y-4">
                  <div className="flex gap-4">
                    <div className="w-1 h-12 bg-secondary rounded-full"></div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Co-creación</p>
                      <p className="text-on-surface-variant font-sans text-sm leading-snug">Unimos tu visión con nuestra técnica artesanal.</p>
                    </div>
                  </div>
                </div>
                <Link 
                  to="/ordenes-personalizadas" 
                  className="w-full md:w-auto inline-block text-center px-8 py-4 bg-on-surface text-surface rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Solicitar creación personalizada →
                </Link>
              </div>
            </div>
          </motion.section>

        </div>
      </div>

      {/* Quote / Breathing Section */}
      <section className="py-24 text-center max-w-2xl mx-auto italic px-6">
        <Flower2 className="text-primary text-4xl mx-auto mb-6 opacity-30" />
        <p className="font-serif text-2xl text-primary leading-relaxed">
          "El arte no es una posesión, es una resonancia que habita el espacio y transforma el silencio en luz."
        </p>
      </section>
    </div>
  )
}

export default Colecciones

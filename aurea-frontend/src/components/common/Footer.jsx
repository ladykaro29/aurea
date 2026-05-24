import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Send } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="layer-highest pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-widest text-on-surface uppercase text-primary">ÁUREA</span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Arte de lujo artesanal que eleva la vibración de tus espacios. Hecho a mano con cristales naturales y geometría sagrada.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-surface-lowest flex items-center justify-center hover:bg-primary hover:text-surface transition-all ambient-glow">
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface-lowest flex items-center justify-center hover:bg-primary hover:text-surface transition-all ambient-glow">
                <Facebook size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-on-surface">Explorar</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/colecciones" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Colecciones</Link>
              <a href="/ordenes-personalizadas#proceso" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Proceso Creativo</a>
              <Link to="/ordenes-personalizadas" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Órdenes a Medida</Link>
              <Link to="/blog" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Blog de Alquimia</Link>
            </nav>
          </div>

          {/* More Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-on-surface">Ayuda</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/envios" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Envíos de Lujo</Link>
              <Link to="/cuidados" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Cuidado de Cristales</Link>
              <Link to="/terminos" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Términos y Condiciones</Link>
              <Link to="/contacto" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Contacto</Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-on-surface">Unirse al Santuario</h4>
            <p className="text-sm text-on-surface-variant">RECIBE INSPIRACIÓN Y ACCESO EXCLUSIVO A NUEVAS PIEZAS.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="w-full bg-surface py-3 px-4 rounded-full border-b border-primary/20 focus:border-primary outline-none text-sm transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-surface p-2 rounded-full hover:bg-primary-dim transition-colors">
                <Send size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-xs text-on-surface-variant uppercase tracking-widest">&copy; 2026 ÁUREA STUDIO. TODOS LOS DERECHOS RESERVADOS.</span>
          <span className="text-xs text-on-surface-variant uppercase tracking-widest italic">CRAFTED WITH SOUL BY EUNO AZUL</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer

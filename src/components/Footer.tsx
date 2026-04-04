import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = ({ setView }: { setView: (v: string) => void }) => {
  return (
    <footer className="bg-beige pt-32 pb-12 px-6 border-t border-chocolate/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8 mb-32">
          <div className="py-16 border-y border-chocolate/10">
            <h3 className="text-4xl md:text-7xl font-display italic mb-8 text-chocolate">¿Listo para fluir?</h3>
            <button 
              onClick={() => setView('listing')}
              className="inline-block px-12 py-6 bg-nude text-chocolate rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-lg"
            >
              Comprar Ahora
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="space-y-8 max-w-md">
            <h2 className="text-5xl font-display tracking-[0.2em] text-chocolate">MELTING</h2>
            <p className="text-chocolate/60 leading-relaxed font-light">
              Redefiniendo el lujo contemporáneo a través de la fluidez y la consciencia. 
              Únete a nuestra comunidad y sé parte del cambio.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-pearl transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-pearl transition-colors" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-pearl transition-colors" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-[11px] uppercase tracking-[0.2em] font-bold">
            <div className="space-y-6">
              <p className="text-chocolate/30">Tienda</p>
              <div className="space-y-3">
                <button onClick={() => setView('listing')} className="block hover:text-pearl transition-colors">Mujer</button>
                <button onClick={() => setView('listing')} className="block hover:text-pearl transition-colors">Hombre</button>
                <button onClick={() => setView('listing')} className="block hover:text-pearl transition-colors">Accesorios</button>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-chocolate/30">Compañía</p>
              <div className="space-y-3">
                <button onClick={() => setView('about')} className="block hover:text-pearl transition-colors">Historia</button>
                <button onClick={() => setView('about')} className="block hover:text-pearl transition-colors">Sostenibilidad</button>
                <button onClick={() => setView('about')} className="block hover:text-pearl transition-colors">Prensa</button>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-chocolate/30">Soporte</p>
              <div className="space-y-3">
                <a href="#" className="block hover:text-pearl transition-colors">FAQs</a>
                <a href="#" className="block hover:text-pearl transition-colors">Envíos</a>
                <a href="#" className="block hover:text-pearl transition-colors">Devoluciones</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-chocolate/5 text-center">
          <p className="text-[11px] uppercase tracking-[0.5em] text-chocolate/40">
            © 2026 Melting Clothing Co. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
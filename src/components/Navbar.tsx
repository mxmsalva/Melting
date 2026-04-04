import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = ({ setView }: { setView: (v: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-card px-6 py-4 flex justify-between items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-display tracking-[0.2em] text-chocolate cursor-pointer"
        onClick={() => setView('home')}
      >
        MELTING
      </motion.div>

      <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-chocolate">
        <button onClick={() => setView('home')} className="hover:text-pearl transition-colors">Inicio</button>
        <button onClick={() => setView('listing')} className="hover:text-pearl transition-colors">Colección</button>
        <button onClick={() => setView('personalize')} className="hover:text-pearl transition-colors">Personalizar</button>
        <button onClick={() => setView('about')} className="hover:text-pearl transition-colors">Nosotros</button>
      </div>

      <div className="flex items-center gap-4 text-chocolate">
        <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-pearl transition-colors" />
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-beige border-t border-chocolate/5 p-6 flex flex-col gap-4 md:hidden text-chocolate font-bold uppercase tracking-widest text-xs"
          >
            <button className="text-left" onClick={() => { setView('home'); setIsOpen(false); }}>Inicio</button>
            <button className="text-left" onClick={() => { setView('listing'); setIsOpen(false); }}>Colección</button>
            <button className="text-left" onClick={() => { setView('personalize'); setIsOpen(false); }}>Personalizar</button>
            <button className="text-left" onClick={() => { setView('about'); setIsOpen(false); }}>Nosotros</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
import { motion } from 'motion/react';

const ProductCategories = ({ setView }: { setView: (v: string) => void }) => {
  return (
    <section id="coleccion" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-2">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-medium tracking-tight text-chocolate"
        >
          Moda y Accesorios<span className="text-pearl">.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-chocolate/60 text-lg italic"
        >
          ¡Arma tu look!
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[600px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 relative group overflow-hidden rounded-sm cursor-pointer border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="/images/categories/category-placeholder.svg" 
            alt="Main Collection" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 flex items-center justify-start p-12 bg-chocolate/5">
            <h3 className="text-chocolate/80 text-6xl md:text-7xl font-display tracking-[0.2em]">MELTING</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative group overflow-hidden rounded-sm cursor-pointer h-[400px] md:h-full border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="/images/categories/category-placeholder.svg" 
            alt="Moda Mujer" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-chocolate/60 to-transparent" />
          <div className="absolute bottom-8 left-0 w-full text-center">
            <span className="text-beige text-xs font-bold uppercase tracking-[0.3em]">Moda Mujer</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative group overflow-hidden rounded-sm cursor-pointer h-[400px] md:h-full border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="/images/categories/category-placeholder.svg" 
            alt="Moda Infantil" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-chocolate/60 to-transparent" />
          <div className="absolute bottom-8 left-0 w-full text-center">
            <span className="text-beige text-xs font-bold uppercase tracking-[0.3em]">Moda Infantil</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCategories;
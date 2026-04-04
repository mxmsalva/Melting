import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const Proof = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="space-y-16"
      >
        <h2 className="text-4xl md:text-5xl font-display italic text-chocolate">Lo que dicen de nosotros</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-8 bg-nude/10 rounded-3xl shadow-sm border border-chocolate/5 space-y-4">
              <div className="flex justify-center gap-1 text-pearl">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="italic text-chocolate/70 font-light">"La mejor inversión en mi armario este año. La calidad es simplemente superior."</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">— Cliente Satisfecho</p>
            </div>
          ))}
        </div>

        <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-chocolate/10">
          <div>
            <p className="text-4xl font-bold text-chocolate">10k+</p>
            <p className="text-[10px] text-chocolate/40 uppercase tracking-widest font-bold">Clientes</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-chocolate">50+</p>
            <p className="text-[10px] text-chocolate/40 uppercase tracking-widest font-bold">Colecciones</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-chocolate">15</p>
            <p className="text-[10px] text-chocolate/40 uppercase tracking-widest font-bold">Países</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-chocolate">100%</p>
            <p className="text-[10px] text-chocolate/40 uppercase tracking-widest font-bold">Orgánico</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Proof;
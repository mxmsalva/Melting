import { motion } from 'motion/react';

const ValueProposition = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-display italic tracking-tight leading-tight text-chocolate">
            Estilo que fluye <br /> 
            <span className="font-light not-italic">sin esfuerzo.</span>
          </h2>
          <p className="text-xl text-chocolate/60 leading-relaxed font-light">
            Nuestra promesa es simple: prendas que se adaptan a tu ritmo de vida, 
            combinando la sofisticación editorial con la comodidad diaria. 
            No solo vestimos cuerpos, vestimos identidades en movimiento.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-chocolate/5 shadow-2xl shadow-chocolate/10"
        >
          <img 
            src="/images/home/home-placeholder.svg" 
            alt="Fashion Model" 
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;
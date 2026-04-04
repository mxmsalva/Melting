import { motion } from 'motion/react';

const AboutUs = () => {
  return (
    <div className="pt-20">
      <section className="relative h-[80vh] overflow-hidden">
        <img 
          src="/images/about/about-placeholder.svg" 
          alt="Our Team" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-4xl md:text-6xl font-light tracking-tight text-center max-w-4xl"
          >
            Donde pasión y propósito se cruzan
          </motion.h2>
        </div>
      </section>

      <section className="py-24 px-6 max-w-4xl mx-auto text-center space-y-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <p className="text-chocolate/80 text-lg md:text-xl leading-relaxed font-light">
            Como organización, el espíritu emprendedor que nos hizo crecer —de nuestros orígenes como 
            pequeña empresa familiar a ofrecer productos de la más alta calidad— sigue impregnando 
            todo cuanto hacemos. Cada empleado es, para nosotros, un individuo con potencial, 
            y su contribución, crucial para nuestro éxito. Fomentamos el pensamiento innovador 
            y la autonomía en la toma de decisiones en todos los niveles.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[3/4] overflow-hidden rounded-sm"
            >
              <img 
                src="/images/about/about-placeholder.svg" 
                alt="Process" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <p className="text-chocolate/80 text-lg md:text-xl leading-relaxed font-light">
            Queremos que Melting sea un el lugar idóneo para personas apasionadas, curiosas, 
            polifacéticas, motivadas y responsables, y que éstas no dejen de crecer dentro de un equipo 
            creativo e innovador que busca ofrecer siempre lo mejor a nuestros clientes.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutUs;
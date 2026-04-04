import { motion } from 'motion/react';
import { ShieldCheck, Leaf, Star } from 'lucide-react';

const DetailedValues = () => {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Calidad Atemporal",
      desc: "Materiales seleccionados para durar más allá de las tendencias pasajeras."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sostenibilidad Real",
      desc: "Procesos de producción conscientes que respetan el medio ambiente y a las personas."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Diseño Exclusivo",
      desc: "Cada pieza es una obra de arte diseñada para destacar en cualquier contexto."
    }
  ];

  return (
    <section className="py-32 bg-chocolate text-beige px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="space-y-6 p-8 border border-beige/10 rounded-3xl hover:bg-beige/5 transition-colors"
            >
              <div className="text-pearl">{v.icon}</div>
              <h3 className="text-2xl font-display italic">{v.title}</h3>
              <p className="text-beige/60 leading-relaxed font-light">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedValues;
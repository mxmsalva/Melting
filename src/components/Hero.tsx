import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[80vw] h-[80vw] bg-nude/20 rounded-full blur-[120px] animate-pulse" />
      </motion.div>

      <div className="z-10 text-center px-4">
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[15vw] md:text-[10vw] font-display tracking-[0.1em] leading-none mb-4 text-chocolate"
        >
          MELTING
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-2xl font-light italic text-chocolate/60 max-w-2xl mx-auto"
        >
          "Donde el diseño se funde con tu esencia."
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-chocolate/30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-chocolate/20" />
      </motion.div>
    </section>
  );
};

export default Hero;
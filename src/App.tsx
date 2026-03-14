/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Leaf, 
  MessageCircle,
  Instagram,
  Twitter,
  Facebook,
  ChevronLeft,
  ChevronRight,
  Heart,
  Plus,
  Minus,
  Filter,
  Search
} from 'lucide-react';

// --- Types ---

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  images: string[];
  description: string;
  details: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Cardigan Manga Corta Mujer",
    price: 189.90,
    category: "Mujer",
    image: "https://picsum.photos/seed/melting-p1/600/800",
    images: [
      "https://picsum.photos/seed/melting-p1/600/800",
      "https://picsum.photos/seed/melting-p1-2/600/800",
      "https://picsum.photos/seed/melting-p1-3/600/800",
      "https://picsum.photos/seed/melting-p1-4/600/800"
    ],
    description: "Un cardigan delicado y versátil, perfecto para capas ligeras. Tejido con hilos de alta calidad para un acabado suave.",
    details: ["Material: Viscosa", "Largo de mangas: Corta", "Fit: Regular fit"]
  },
  {
    id: 2,
    name: "Chompa Manga Larga Mujer",
    price: 189.90,
    category: "Mujer",
    image: "https://picsum.photos/seed/melting-p2/600/800",
    images: [
      "https://picsum.photos/seed/melting-p2/600/800",
      "https://picsum.photos/seed/melting-p2-2/600/800",
      "https://picsum.photos/seed/melting-p2-3/600/800"
    ],
    description: "Chompa de rayas clásicas con un toque moderno. Ideal para días frescos manteniendo la elegancia.",
    details: ["Material: Algodón Orgánico", "Largo de mangas: Larga", "Fit: Oversized"]
  },
  {
    id: 3,
    name: "Blusa de Seda Fluida",
    price: 149.90,
    category: "Mujer",
    image: "https://picsum.photos/seed/melting-p3/600/800",
    images: [
      "https://picsum.photos/seed/melting-p3/600/800",
      "https://picsum.photos/seed/melting-p3-2/600/800"
    ],
    description: "Blusa elegante con caída natural. La pieza central para un look sofisticado.",
    details: ["Material: Seda", "Largo de mangas: Larga", "Fit: Loose fit"]
  },
  {
    id: 4,
    name: "Pantalón de Lino Consciente",
    price: 189.90,
    category: "Mujer",
    image: "https://picsum.photos/seed/melting-p4/600/800",
    images: [
      "https://picsum.photos/seed/melting-p4/600/800"
    ],
    description: "Comodidad y estilo en una sola prenda. Pantalón de lino transpirable para cualquier ocasión.",
    details: ["Material: Lino", "Fit: Wide leg", "Cintura: Alta"]
  }
];

// --- Components ---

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
        <button 
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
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
        {/* Large Card - Main Brand */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 relative group overflow-hidden rounded-sm cursor-pointer border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="https://picsum.photos/seed/melting-main-cat/1200/800" 
            alt="Main Collection" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-start p-12 bg-chocolate/5">
             <h3 className="text-chocolate/80 text-6xl md:text-7xl font-display tracking-[0.2em]">MELTING</h3>
          </div>
        </motion.div>

        {/* Small Card 1 - Moda Mujer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative group overflow-hidden rounded-sm cursor-pointer h-[400px] md:h-full border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="https://picsum.photos/seed/melting-woman-cat/600/900" 
            alt="Moda Mujer" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-chocolate/60 to-transparent" />
          <div className="absolute bottom-8 left-0 w-full text-center">
            <span className="text-beige text-xs font-bold uppercase tracking-[0.3em]">Moda Mujer</span>
          </div>
        </motion.div>

        {/* Small Card 2 - Moda Infantil */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative group overflow-hidden rounded-sm cursor-pointer h-[400px] md:h-full border border-chocolate/5"
          onClick={() => setView('listing')}
        >
          <img 
            src="https://picsum.photos/seed/melting-kids-cat/600/900" 
            alt="Moda Infantil" 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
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

const ProductListing = ({ onProductClick }: { onProductClick: (p: Product) => void }) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 space-y-12">
        <div>
          <h3 className="text-2xl font-display italic text-chocolate mb-6">Mujer</h3>
          <p className="text-chocolate/40 text-[10px] uppercase tracking-widest font-bold mb-8">Resultados ({PRODUCTS.length})</p>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-chocolate/10 pb-2">
                <span className="text-[11px] uppercase tracking-widest font-bold">Filtro seleccionado</span>
                <X className="w-4 h-4 cursor-pointer text-chocolate/40" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-chocolate text-beige text-[10px] rounded-sm">
                MELTING <X className="w-3 h-3" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-chocolate/10 pb-2">
                <span className="text-[11px] uppercase tracking-widest font-bold">Tipo de Entrega</span>
                <ChevronRight className="w-4 h-4 rotate-90" />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-4 h-4 border border-chocolate/20 rounded-sm group-hover:border-chocolate transition-colors" />
                  <span className="text-xs text-chocolate/60">Envío a domicilio</span>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-chocolate/10 pb-2">
                <span className="text-[11px] uppercase tracking-widest font-bold">Categoría</span>
                <ChevronRight className="w-4 h-4 rotate-90" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["Pantalones", "Polos", "Vestidos", "Blusas", "Shorts", "Faldas"].map(cat => (
                  <span key={cat} className="px-3 py-1.5 border border-chocolate/10 text-[10px] rounded-sm hover:bg-chocolate hover:text-beige transition-colors cursor-pointer">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-8">
        <div className="flex justify-between items-center border-b border-chocolate/10 pb-6">
          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-chocolate/40">Ordenar por:</span>
            <div className="flex items-center gap-2 text-xs font-bold cursor-pointer">
              Recomendados <ChevronRight className="w-4 h-4 rotate-90" />
            </div>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold">
            <ChevronLeft className="w-4 h-4 text-chocolate/20" />
            <span className="w-6 h-6 bg-chocolate text-beige flex items-center justify-center rounded-full">1</span>
            <span className="text-chocolate/40">2</span>
            <span className="text-chocolate/40">3</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer space-y-4"
              onClick={() => onProductClick(product)}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-nude/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-chocolate" />
                </button>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-bold text-chocolate/40">MELTING</p>
                <h4 className="text-sm font-medium text-chocolate group-hover:text-pearl transition-colors">{product.name}</h4>
                <p className="text-lg font-bold text-chocolate">S/ {product.price.toFixed(2)}</p>
                <div className="flex gap-2 pt-2">
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-[9px] font-bold rounded-sm">Llega mañana</span>
                </div>
              </div>
              <button className="w-full py-3 bg-chocolate text-beige text-[10px] font-bold uppercase tracking-widest rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                Ver Detalle
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

const ProductDetail = ({ product, onBack }: { product: Product, onBack: () => void }) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  const handleWhatsApp = () => {
    const message = `Hola Melting! Estoy interesado en el producto: ${product.name} (S/ ${product.price.toFixed(2)}). Talla: ${selectedSize}.`;
    window.open(`https://wa.me/51900000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-chocolate/40 mb-12">
        <button onClick={onBack} className="hover:text-chocolate">Home</button>
        <ChevronRight className="w-3 h-3" />
        <button onClick={onBack} className="hover:text-chocolate">Colección</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-chocolate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Gallery */}
        <div className="lg:col-span-1 flex lg:flex-col gap-4 order-2 lg:order-1">
          {product.images.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setSelectedImage(img)}
              className={`w-20 aspect-[3/4] rounded-sm overflow-hidden border-2 transition-colors ${selectedImage === img ? 'border-chocolate' : 'border-transparent'}`}
            >
              <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
          ))}
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="aspect-[3/4] rounded-sm overflow-hidden bg-nude/5 relative group">
            <img src={selectedImage} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <button className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 space-y-8 order-3">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-chocolate/40 mb-2">MELTING | {product.name}</p>
                <h1 className="text-3xl font-display italic text-chocolate">{product.name}</h1>
              </div>
              <div className="flex items-center gap-1 text-pearl">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-xs font-bold text-chocolate/60">5 (4)</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-chocolate">S/ {product.price.toFixed(2)}</p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest font-bold">Talla:</span>
              <button className="text-[10px] uppercase tracking-widest font-bold underline flex items-center gap-2">
                <Filter className="w-3 h-3" /> Tabla de tallas
              </button>
            </div>
            <div className="flex gap-3">
              {['S', 'M', 'L', 'XL'].map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center border rounded-sm text-xs font-bold transition-colors ${selectedSize === size ? 'bg-chocolate text-beige border-chocolate' : 'border-chocolate/10 hover:border-chocolate'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center border border-chocolate/10 rounded-sm">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:bg-chocolate/5 transition-colors"><Minus className="w-4 h-4" /></button>
              <span className="w-12 text-center font-bold text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:bg-chocolate/5 transition-colors"><Plus className="w-4 h-4" /></button>
            </div>
            <button 
              onClick={handleWhatsApp}
              className="flex-1 py-4 bg-chocolate text-beige rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-chocolate/90 transition-all shadow-lg shadow-chocolate/20"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </button>
            <button className="p-4 border border-chocolate/10 rounded-sm hover:bg-chocolate/5 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6 pt-8 border-t border-chocolate/10">
            <div className="grid grid-cols-2 gap-4 text-xs">
              {product.details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2 text-chocolate/60">
                  <div className="w-1 h-1 bg-pearl rounded-full" />
                  {detail}
                </div>
              ))}
            </div>
            <p className="text-sm text-chocolate/60 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-4 text-xs text-chocolate/60">
              <ShieldCheck className="w-5 h-5 text-pearl" />
              <span>Stock disponible en tienda</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-chocolate/60">
              <Leaf className="w-5 h-5 text-pearl" />
              <span>Despacho a domicilio - <span className="text-green-600 font-bold">Llega mañana</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutUs = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/melting-team/1920/1080?grayscale" 
          alt="Our Team" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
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

      {/* Philosophy Section */}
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
                src={`https://picsum.photos/seed/melting-process-${i}/600/800`} 
                alt="Process" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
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
            src="https://picsum.photos/seed/melting-fashion/1200/1500" 
            alt="Fashion Model" 
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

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

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://hook.us2.make.com/fvqerb1fer5qlfxrq8p6fqldpl8i1v8p', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('¡Consulta enviada con éxito!');
        setSubmitted(true);
        setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
      } else {
        alert('Hubo un error al enviar la consulta. Por favor, inténtalo de nuevo.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error de conexión. Por favor, verifica tu internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-32 px-6 bg-nude/10">
      <div className="max-w-3xl mx-auto bg-beige p-12 rounded-[40px] shadow-2xl shadow-chocolate/5 border border-chocolate/5">
        <div className="text-center space-y-4 mb-12">
          <MessageCircle className="w-12 h-12 mx-auto text-chocolate/20" />
          <h2 className="text-4xl font-display italic text-chocolate">Habla con un asesor</h2>
          <p className="text-chocolate/50 font-light">¿Tienes dudas sobre tallas o materiales? Estamos aquí para ayudarte.</p>
        </div>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-4"
          >
            <div className="w-16 h-16 bg-pearl/20 text-chocolate rounded-full flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display italic text-chocolate">¡Mensaje enviado!</h3>
            <p className="text-chocolate/50 font-light">Un asesor se pondrá en contacto contigo en menos de 24 horas.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-[10px] font-bold uppercase tracking-widest underline underline-offset-8 text-chocolate/40"
            >
              Enviar otro mensaje
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Nombre</label>
                <input 
                  required 
                  type="text" 
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate placeholder:text-chocolate/20" 
                  placeholder="Tu nombre" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Email</label>
                <input 
                  required 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate placeholder:text-chocolate/20" 
                  placeholder="tu@email.com" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Teléfono</label>
              <input 
                required 
                type="tel" 
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate placeholder:text-chocolate/20" 
                placeholder="Tu número de teléfono" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Mensaje</label>
              <textarea 
                required 
                rows={4} 
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all resize-none text-chocolate placeholder:text-chocolate/20" 
                placeholder="¿En qué podemos ayudarte?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-5 bg-nude text-chocolate rounded-full font-bold uppercase tracking-[0.2em] hover:bg-nude/90 transition-all shadow-lg shadow-nude/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

const PersonalizationForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPrenda: '',
    color: '',
    talla: '',
    detallesPersonalizacion: ''
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('https://hook.us2.make.com/tj4obpcpj4bwf31c7d4dsxl95dtm2acw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipoPrenda: formData.tipoPrenda,
          tallaEstimada: formData.talla,
          colorPreferido: formData.color,
          detallesPersonalizacion: formData.detallesPersonalizacion,
          nombre: formData.nombre,
          email: formData.email,
          telefono: formData.telefono
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ 
          nombre: '', 
          email: '', 
          telefono: '', 
          tipoPrenda: '', 
          color: '', 
          talla: '', 
          detallesPersonalizacion: '' 
        });
      } else {
        setError('Hubo un error al enviar la solicitud. Por favor, inténtalo de nuevo.');
      }
    } catch (error) {
      console.error('Error submitting personalization form:', error);
      setError('Error de conexión. Por favor, verifica tu internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pt-32 pb-24 px-6 bg-beige min-h-screen">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display italic text-chocolate"
          >
            Personaliza tu Estilo
          </motion.h2>
          <p className="text-chocolate/60 text-lg font-light max-w-2xl mx-auto italic">
            Crea una pieza única que hable de ti. Cuéntanos tu idea y nuestros diseñadores la harán realidad.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-chocolate/5 border border-chocolate/5">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6"
            >
              <div className="w-20 h-20 bg-pearl/20 text-chocolate rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-display italic text-chocolate">¡Solicitud Recibida!</h3>
                <p className="text-chocolate/50 font-light">Estamos emocionados por tu idea. Un diseñador te contactará pronto.</p>
              </div>
              <button 
                onClick={() => setSubmitted(false)}
                className="px-8 py-4 bg-chocolate text-beige rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-chocolate/90 transition-all"
              >
                Crear otra personalización
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Nombre Completo</label>
                  <input 
                    required 
                    type="text" 
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" 
                    placeholder="Ej. Ana García" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Email de Contacto</label>
                  <input 
                    required 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" 
                    placeholder="tu@email.com" 
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Teléfono</label>
                  <input 
                    required 
                    type="tel" 
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" 
                    placeholder="+51 ..." 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Tipo de Prenda</label>
                  <select 
                    required
                    name="tipoPrenda"
                    value={formData.tipoPrenda}
                    onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate appearance-none"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Chompa">Chompa</option>
                    <option value="Cardigan">Cardigan</option>
                    <option value="Blusa">Blusa</option>
                    <option value="Pantalón">Pantalón</option>
                    <option value="Vestido">Vestido</option>
                    <option value="Otro">U otro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Talla Estimada</label>
                  <select 
                    required
                    name="talla"
                    value={formData.talla}
                    onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate appearance-none"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="S">Small (S)</option>
                    <option value="M">Medium (M)</option>
                    <option value="L">Large (L)</option>
                    <option value="XL">Extra Large (XL)</option>
                    <option value="A medida">A medida</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Color Preferido</label>
                <input 
                  type="text" 
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" 
                  placeholder="Ej. Azul Marino, Beige Arena..." 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Detalles de Personalización</label>
                <textarea 
                  required 
                  rows={5} 
                  name="detallesPersonalizacion"
                  value={formData.detallesPersonalizacion}
                  onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all resize-none text-chocolate" 
                  placeholder="Describe tu idea, bordados, cambios en el diseño, etc."
                ></textarea>
              </div>

              {error && (
                <p className="text-red-500 text-xs font-bold text-center">{error}</p>
              )}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-6 bg-chocolate text-beige rounded-full font-bold uppercase tracking-[0.2em] hover:bg-chocolate/90 transition-all shadow-xl shadow-chocolate/20 disabled:opacity-50"
              >
                {isSubmitting ? 'Enviando Solicitud...' : 'Enviar Solicitud de Diseño'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ setView }: { setView: (v: string) => void }) => {
  return (
    <footer className="bg-beige pt-32 pb-12 px-6 border-t border-chocolate/10">
      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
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

export default function App() {
  const [view, setView] = useState('home'); // 'home', 'listing', 'detail', 'about'
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('detail');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="font-sans selection:bg-chocolate selection:text-beige">
      <Navbar setView={setView} />
      <main>
        {view === 'home' && (
          <>
            <Hero />
            <ProductCategories setView={setView} />
            <ValueProposition />
            <DetailedValues />
            <Proof />
            <ContactForm />
          </>
        )}
        {view === 'listing' && (
          <ProductListing onProductClick={handleProductClick} />
        )}
        {view === 'personalize' && (
          <PersonalizationForm />
        )}
        {view === 'detail' && selectedProduct && (
          <ProductDetail product={selectedProduct} onBack={() => setView('listing')} />
        )}
        {view === 'about' && (
          <AboutUs />
        )}
      </main>
      <Footer setView={setView} />
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Heart, 
  Plus, 
  Minus, 
  Filter,
  Star,
  ShieldCheck,
  Leaf,
  MessageCircle
} from 'lucide-react';

const ProductDetail = ({ product, onBack }: { product: any, onBack: () => void }) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  const handleWhatsApp = () => {
    const message = `Hola Melting! Estoy interesado en el producto: ${product.name} (S/ ${Number(product.price).toFixed(2)}). Talla: ${selectedSize}.`;
    window.open(`https://wa.me/51928839275?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-chocolate/40 mb-12">
        <button onClick={onBack} className="hover:text-chocolate">Home</button>
        <ChevronRight className="w-3 h-3" />
        <button onClick={onBack} className="hover:text-chocolate">Colección</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-chocolate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Thumbnail */}
        <div className="lg:col-span-1 flex lg:flex-col gap-4 order-2 lg:order-1">
          <button className="w-20 aspect-[3/4] rounded-sm overflow-hidden border-2 border-chocolate">
            <img src={product.image} className="w-full h-full object-cover" />
          </button>
        </div>

        {/* Imagen principal */}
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
            <p className="text-3xl font-bold text-chocolate">S/ {Number(product.price).toFixed(2)}</p>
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
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:bg-chocolate/5 transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:bg-chocolate/5 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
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
            <p className="text-sm text-chocolate/60 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-4 text-xs text-chocolate/60">
              <ShieldCheck className="w-5 h-5 text-pearl" />
              <span>Stock disponible: {product.stock} unidades</span>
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

export default ProductDetail;
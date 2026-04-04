import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ChevronLeft, Heart, X } from 'lucide-react';
import { supabase } from '../supabase';

const ProductListing = ({ onProductClick }: { onProductClick: (p: any) => void }) => {
  const [productos, setProductos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function obtenerProductos() {
      const { data, error } = await supabase
        .from('productos')
        .select('*');
      if (error) {
        console.error('Error:', error);
      } else if (data) {
        setProductos(data);
      }
      setCargando(false);
    }
    obtenerProductos();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      <aside className="w-full md:w-64 space-y-12">
        <div>
          <h3 className="text-2xl font-display italic text-chocolate mb-6">Colección</h3>
          <p className="text-chocolate/40 text-[10px] uppercase tracking-widest font-bold mb-8">
            Resultados ({productos.length})
          </p>
          <div className="space-y-8">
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

      <main className="flex-1 space-y-8">
        <div className="flex justify-between items-center border-b border-chocolate/10 pb-6">
          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-chocolate/40">Ordenar por:</span>
            <div className="flex items-center gap-2 text-xs font-bold cursor-pointer">
              Recomendados <ChevronRight className="w-4 h-4 rotate-90" />
            </div>
          </div>
        </div>

        {cargando ? (
          <div className="text-center py-10 text-chocolate">Cargando colección...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {productos.map((product) => (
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
                  />
                  <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-4 h-4 text-chocolate" />
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-chocolate/40">MELTING</p>
                  <h4 className="text-sm font-medium text-chocolate group-hover:text-pearl transition-colors">{product.name}</h4>
                  <p className="text-lg font-bold text-chocolate">S/ {Number(product.price).toFixed(2)}</p>
                  <div className="flex gap-2 pt-2">
                    <span className="px-2 py-1 bg-green-50 text-green-700 text-[9px] font-bold rounded-sm">Stock: {product.stock}</span>
                  </div>
                </div>
                <button className="w-full py-3 bg-chocolate text-beige text-[10px] font-bold uppercase tracking-widest rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Ver Detalle
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductListing;
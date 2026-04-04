import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

const PersonalizationForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPrenda: '',
    color: '',
    talla: '',
    detallesPersonalizacion: ''
  });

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
        headers: { 'Content-Type': 'application/json' },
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
        setFormData({ nombre: '', email: '', telefono: '', tipoPrenda: '', color: '', talla: '', detallesPersonalizacion: '' });
      } else {
        setError('Hubo un error al enviar la solicitud. Por favor, inténtalo de nuevo.');
      }
    } catch (error) {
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
                  <input required type="text" name="nombre" value={formData.nombre} onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" placeholder="Ej. Ana García" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Email de Contacto</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" placeholder="tu@email.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Teléfono</label>
                  <input required type="tel" name="telefono" value={formData.telefono} onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" placeholder="+51 ..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Tipo de Prenda</label>
                  <select required name="tipoPrenda" value={formData.tipoPrenda} onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate appearance-none">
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
                  <select required name="talla" value={formData.talla} onChange={handleChange}
                    className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate appearance-none">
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
                <input type="text" name="color" value={formData.color} onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all text-chocolate" placeholder="Ej. Azul Marino, Beige Arena..." />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-chocolate/40">Detalles de Personalización</label>
                <textarea required rows={5} name="detallesPersonalizacion" value={formData.detallesPersonalizacion} onChange={handleChange}
                  className="w-full p-4 bg-chocolate/5 rounded-2xl focus:outline-none focus:ring-2 ring-pearl/20 transition-all resize-none text-chocolate" placeholder="Describe tu idea, bordados, cambios en el diseño, etc."></textarea>
              </div>

              {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}

              <button type="submit" disabled={isSubmitting}
                className="w-full py-6 bg-chocolate text-beige rounded-full font-bold uppercase tracking-[0.2em] hover:bg-chocolate/90 transition-all shadow-xl shadow-chocolate/20 disabled:opacity-50">
                {isSubmitting ? 'Enviando Solicitud...' : 'Enviar Solicitud de Diseño'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default PersonalizationForm;
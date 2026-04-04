import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ShieldCheck } from 'lucide-react';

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
        headers: { 'Content-Type': 'application/json' },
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

export default ContactForm;
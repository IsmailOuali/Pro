'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    status: 'idle', // idle, submitting, success, error
    message: ''
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: 'submitting', message: '' });
    
    // Simulate submission
    setTimeout(() => {
      setFormState({ 
        status: 'success', 
        message: 'Votre message a bien été envoyé. Nous vous recontacterons au plus vite.' 
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA] -mt-[85px] lg:-mt-[110px]">
      {/* Banner Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full z-0 bg-fixed bg-cover bg-center grayscale brightness-50"
          style={{ backgroundImage: `url('/images/hall-reacteur-vue-haute.jpg')` }}
        />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.2 }} className="absolute inset-0 bg-[#4b7ebb]/60 mix-blend-multiply z-0" />
        
        <div className="relative z-10 text-center px-6 pt-16 flex flex-col items-center justify-center h-full">
          <motion.h3 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-light text-white/80 mb-6"
          >
            ÉCHANGEONS
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white mb-4 tracking-wide"
          >
            Nous <span className="italic text-white/80">Contacter</span>
          </motion.h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-16 lg:gap-12">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="lg:col-span-2 space-y-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-heading text-[#1e2d3d] mb-6 font-light">
                  Parlons de votre projet.
                </h2>
                <p className="text-[#4a6072] font-light leading-relaxed">
                  Vous avez un besoin en qualité nucléaire, une certification à préparer ou un projet à auditer ? Nos consultants experts sont à votre écoute pour vous accompagner.
                </p>
              </div>

              <div className="space-y-8 border-t border-gray-200 pt-8">
                <div className="flex items-start gap-6 group">
                  <div className="text-[#9cb2c1] mt-1 group-hover:text-[#2a7de1] transition-colors">
                    <Mail strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#9cb2c1] mb-2 font-heading">Email</h3>
                    <a href="mailto:contact@prouv.fr" className="text-lg text-[#1e2d3d] font-light hover:text-[#2a7de1] transition-colors">
                      contact@prouv.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="text-[#9cb2c1] mt-1 group-hover:text-[#2a7de1] transition-colors">
                    <MapPin strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#9cb2c1] mb-2 font-heading">Localisation</h3>
                    <p className="text-[#1e2d3d] font-light leading-relaxed">
                      Interventions en France, pays frontaliers et en Afrique.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-3 bg-white p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="entreprise" className="text-[11px] uppercase tracking-[0.2em] text-[#4a6072] font-semibold">Entreprise</label>
                    <input 
                      type="text" 
                      id="entreprise" 
                      required
                      className="w-full px-4 py-3 bg-[#FAFAFA] border-b border-gray-200 focus:outline-none focus:border-[#263c55] transition-colors font-light text-[#1e2d3d]"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="nom" className="text-[11px] uppercase tracking-[0.2em] text-[#4a6072] font-semibold">Nom & prénom</label>
                    <input 
                      type="text" 
                      id="nom" 
                      required
                      className="w-full px-4 py-3 bg-[#FAFAFA] border-b border-gray-200 focus:outline-none focus:border-[#263c55] transition-colors font-light text-[#1e2d3d]"
                      placeholder="Votre nom complet"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label htmlFor="email" className="text-[11px] uppercase tracking-[0.2em] text-[#4a6072] font-semibold">Adresse mail</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 bg-[#FAFAFA] border-b border-gray-200 focus:outline-none focus:border-[#263c55] transition-colors font-light text-[#1e2d3d]"
                    placeholder="votre@email.com"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="message" className="text-[11px] uppercase tracking-[0.2em] text-[#4a6072] font-semibold">Votre message</label>
                  <textarea 
                    id="message" 
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[#FAFAFA] border-b border-gray-200 focus:outline-none focus:border-[#263c55] transition-colors font-light text-[#1e2d3d] resize-y"
                    placeholder="Décrivez votre besoin ou votre projet..."
                  />
                </div>

                {formState.message && (
                  <div className={`p-4 text-sm font-light ${formState.status === 'success' ? 'bg-[#FAFAFA] text-[#263c55] border-l-2 border-[#263c55]' : 'bg-[#FAFAFA] text-red-800 border-l-2 border-red-800'}`}>
                    {formState.message}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={formState.status === 'submitting'}
                  className="w-full md:w-auto px-12 py-4 bg-[#263c55] text-white text-[10px] uppercase tracking-[0.2em] hover:bg-[#344f6b] hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-4 mt-8"
                >
                  {formState.status === 'submitting' ? (
                    <div className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Envoyer <Send className="w-3 h-3" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}

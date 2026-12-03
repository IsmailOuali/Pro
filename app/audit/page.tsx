'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import ParallaxImage from '../components/ParallaxImage';
import BannerCta from '../components/BannerCta';

export default function AuditInterneExterne() {
  const services = [
    {
      id: "audit-projet",
      title: "Audit projet",
      description: "Prouv réalise des audits dédiés à vos projets nucléaires afin de vérifier la bonne application des exigences qualité à chaque phase clé. L'objectif est de s'assurer que le management de la qualité projet est conforme aux référentiels applicables (plan qualité, STA, spécifications). Un rapport détaillé est remis à l'issue de chaque intervention, identifiant les écarts et axes d'amélioration.",
      image: "/images/technicien-chaufferie.jpg"
    },
    {
      id: "processus",
      title: "Audit de processus",
      description: "Au titre de leur certification, les entreprises se doivent de veiller au bon fonctionnement de leur système annuellement, et ce également dans une démarche d'amélioration continue. Prouv propose ses services afin de réaliser les audits internes des processus de sa clientèle.",
      image: "/images/equipe-ingenieurs.jpg"
    },
    {
      id: "fournisseur",
      title: "Audit fournisseur",
      description: "Au titre de leur certification (ISO 9001, ISO 19443, etc.), les entreprises se doivent de maitriser leurs activités de sous-traitance. Cela passe souvent par une évaluation sur site. Prouv propose ses services d'auditeurs externes qualifiés afin de réaliser les audits fournisseurs de ses clients et émettre un rapport détaillé.",
      image: "/images/hall-echafaudages.jpg"
    },
    {
      id: "qualification",
      title: "Audit de qualification fournisseur nucléaire",
      description: "Pour répondre aux exigences spécifiques au nucléaire, notamment dans le cas de sous-traitance d'équipements ou d'activités IPSN, les donneurs d'ordres doivent qualifier rigoureusement leurs fournisseurs. Prouv réalise des audits de qualification afin de mesurer les capacités de vos partenaires à réaliser des projets à forts enjeux nucléaires.",
      image: "/images/centrale-chooz.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA] -mt-[85px] lg:-mt-[110px]">
      {/* Banner Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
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
            NOTRE EXPERTISE
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full text-center text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white mb-4 tracking-wide leading-tight"
          >
            Audit Interne <br className="hidden md:block"/>&amp; Externe
          </motion.h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-heading text-[#1e2d3d] leading-[1.3] mb-10 font-light"
        >
          Vérification et maîtrise de vos activités
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}
          className="text-lg text-[#4a6072] font-light leading-relaxed max-w-3xl mx-auto"
        >
          Qu&apos;il s&apos;agisse d&apos;évaluer vos propres processus internes pour l&apos;amélioration continue ou de qualifier vos fournisseurs sur des projets nucléaires à fort enjeu, nos auditeurs qualifiés vous apportent une vision objective et rigoureuse.
        </motion.p>
      </section>

      {/* Services Grid (Alternating styles) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 space-y-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={service.id} className={`flex flex-col-reverse ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 md:gap-14 lg:gap-20`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
                  className="w-full md:w-5/12 text-center md:text-left"
                >
                  <div className="text-[10px] md:text-xs text-[#9cb2c1] font-heading uppercase tracking-[0.3em] mb-5">
                    Offre {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading text-[#1e2d3d] mb-6 font-light">{service.title}</h3>
                  <p className="text-[#4a6072] font-light leading-relaxed text-[15px]">{service.description}</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
                  className="w-full md:w-7/12 aspect-[4/3] bg-[#FAFAFA] relative overflow-hidden rounded-[4px]"
                >
                   <ParallaxImage src={service.image} alt={service.title} enableGrayscale={false} />
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      <BannerCta />
    </div>
  );
}

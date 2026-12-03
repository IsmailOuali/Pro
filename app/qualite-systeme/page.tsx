'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import ParallaxImage from '../components/ParallaxImage';
import BannerCta from '../components/BannerCta';

export default function QualiteSysteme() {
  const services = [
    {
      id: "semi-autonomie",
      title: "Accompagnement en semi-autonomie",
      description: "Prouv intervient au début de votre démarche de certification afin d'établir un constat sur l'état du système existant vis-à-vis du référentiel désiré. À la suite de cet audit, un rapport détaillé est remis, constatant les potentiels écarts et bonnes pratiques. Prouv émet des conseils en guise de ligne de conduite, adaptés à chaque organisation pour que les collaborateurs puissent continuer la mise en place de la certification en toute autonomie avec le suivi régulier de nos consultants (réunions, vérification des documents rédigés...).",
      image: "/images/hall-reacteur-vue-haute.jpg"
    },
    {
      id: "accompagnement-complet",
      title: "Accompagnement complet",
      description: "Prouv intervient au début de votre démarche de certification afin d'établir un constat sur l'état du système existant. En collaboration avec nos clients, nous nous chargeons de l'ensemble des actions à mettre en œuvre afin que le système de management soit conforme et réponde aux objectifs de certification. Le cabinet accompagne l'entreprise jusqu'à l'audit de certification. Solution adaptée aux industriels n'ayant pas les ressources nécessaires en interne.",
      image: "/images/centrale-riviere.jpg"
    },
    {
      id: "culture-surete",
      title: "Sensibilisation à la culture sûreté",
      description: "Travailler dans le domaine du nucléaire nécessite d'être conscient des enjeux de ce milieu et des responsabilités que chaque collaborateur porte. Prouv propose des sessions de sensibilisations du personnel avec évaluation des acquis à l'issue de chaque session.",
      image: "/images/salle-turbines.jpg"
    },
    {
      id: "procedures",
      title: "Rédaction et vérification de procédures",
      description: "Prouv propose ses services de lecture, vérification ou de rédaction de procédures relatives à la gestion de vos processus qualité afin de s'assurer de leur conformité avec les référentiels applicables.",
      image: "/images/documentation.svg"
    },
    {
      id: "affiches",
      title: "Création et impression d'affiches de sensibilisation",
      description: "L'un des principaux enjeux qu'implique une démarche de certification, c'est d'arriver à faire embarquer l'ensemble du personnel dans cette nouvelle organisation. Parmi les outils à disposition, la communication visuelle joue un rôle non négligeable. Prouv propose ses services afin de créer des affiches qui vous ressemblent (personnalisées) et adaptées aux enjeux de sensibilisation du personnel.",
      image: "/images/hall-echafaudages.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA] -mt-[85px] lg:-mt-[110px]">
      {/* Banner Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full z-0 bg-fixed bg-cover bg-center grayscale brightness-50"
          style={{ backgroundImage: `url('/images/centrale-chooz.jpg')` }}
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
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white mb-4 tracking-wide"
          >
            Qualité <span className="italic text-white/80">Système</span>
          </motion.h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-heading text-[#1e2d3d] leading-[1.3] mb-10 font-light"
        >
          Accompagnement dans <br className="hidden md:block"/>vos démarches de certification
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}
          className="text-lg text-[#4a6072] font-light leading-relaxed max-w-3xl mx-auto"
        >
          La qualité dite « Système » concerne l&apos;audit, le conseil et l&apos;accompagnement dans les démarches de certification ou de maintien de certification. Prouv vous accompagne à chaque étape pour garantir la conformité de votre système de management.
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

      {/* Certifications Text Banner */}
      <section className="py-32 bg-[#FAFAFA] text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-[#9cb2c1] mb-12">Référentiels d&apos;intervention</h3>
          <div className="flex flex-wrap justify-center items-center gap-y-4 gap-x-6 max-w-4xl mx-auto text-[#1e2d3d] text-2xl md:text-3xl font-heading font-light">
            <span className="italic">ISO 9001</span>
            <span className="text-gray-300">/</span>
            <span>ISO 19443</span>
            <span className="text-gray-300">/</span>
            <span className="italic">ISO 14001</span>
            <span className="text-gray-300">/</span>
            <span>ISO 1090</span>
            <span className="text-gray-300">/</span>
            <span className="italic">ISO 3834</span>
            <span className="text-gray-300">/</span>
            <span>ISO 50001</span>
            <span className="text-gray-300">/</span>
            <span className="italic">CEFRI</span>
          </div>
        </motion.div>
      </section>

      <BannerCta />
    </div>
  );
}

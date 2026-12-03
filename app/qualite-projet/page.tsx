'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import BannerCta from '../components/BannerCta';

export default function QualiteProjet() {
  const services = [
    {
      id: "approvisionnements",
      title: "Contrôle des approvisionnements",
      description: "Les approvisionnements jouent un rôle crucial dans la conformité d'un projet. Leur contrôle est un levier indispensable pour répondre aux exigences du domaine. Prouv dispose des ressources et du savoir nécessaires pour faire la vérification physique et documentaire (RFF) des approvisionnements sous RCCM ou autre norme applicable, et selon les Spécifications Techniques d'Achat (STA) applicables.",
      image: "/images/technicien-chaufferie.jpg"
    },
    {
      id: "sta",
      title: "Rédaction et vérification de STA",
      description: "La mise en place d'une Spécification Technique d'Achat (STA) permet de cadrer l'aspect technique et le niveau de qualité exigé pour les approvisionnements. Elle permet également de faciliter la compréhension des requis aux fournisseurs, en charge de réaliser les approvisionnements. Ce document participe à la conformité des approvisionnements. Prouv dispose des ressources pour rédiger ou vérifier vos STA (RCCM, CODETI ou autre norme).",
      image: "/images/documentation.svg"
    },
    {
      id: "suivi-operationnel",
      title: "Suivi opérationnel qualité d'un projet",
      description: "Les projets du domaine nucléaire nécessitent une forte démonstration de conformité. L'implication d'un(e) Responsable Qualité Projet (RQP) est indispensable. Nous proposons nos services pour assurer les fonctions de RQP : interlocuteur qualité, rédaction et suivi des FNC, suivi de sous-traitance, suivi opérationnel (complétude DSI/PQR/LOFC), vérification documentaire des livrables et rédaction des DOE...",
      image: "/images/hall-reacteur-vue-haute.jpg"
    },
    {
      id: "inspection",
      title: "Inspection qualité",
      description: "La maîtrise de la sous-traitance passe notamment par une supervision terrain, permettant le suivi opérationnel des activités et de vérifier la bonne conformité. Prouv propose des activités d'inspection de type : levée des préalables, contrôle des approvisionnements, soudage, contrôles CND (ressuage, volumique, visuels, dimensionnels...) et épreuves hydrauliques...",
      image: "/images/centrale-chooz.jpg"
    },
    {
      id: "configuration",
      title: "Gestion de la configuration",
      description: "La gestion de la configuration permet à une organisation de démontrer sa capacité à gérer les différents états de configuration de ses produits, et des modifications qu'ils peuvent connaitre. Prouv propose ses services afin de mettre en place une stratégie efficace de gestion de la configuration pour vos projets complexes.",
      image: "/images/salle-turbines.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA] -mt-[85px] lg:-mt-[110px]">
      {/* Banner Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full z-0 bg-fixed bg-cover bg-center grayscale brightness-50"
          style={{ backgroundImage: `url('/images/equipe-ingenieurs.jpg')` }}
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
            Qualité <span className="italic text-white/80">Projet</span>
          </motion.h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-heading text-[#1e2d3d] leading-[1.3] mb-10 font-light"
        >
          Expertise opérationnelle pour <br className="hidden md:block"/>vos projets d&apos;envergure
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}
          className="text-lg text-[#4a6072] font-light leading-relaxed max-w-3xl mx-auto"
        >
          La qualité dite « Projet » est axée sur la démarche de suivi et de gestion opérationnelle d&apos;un projet à fort enjeu et à niveau de qualité élevé. Nos experts maîtrisent les codes et normes du nucléaire (RCC-M, RCC-Mx...) pour vous garantir une parfaite conformité de bout en bout sur vos réalisations nucléaires.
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
                   <div 
                     className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000"
                     style={{ backgroundImage: `url('${service.image}')` }}
                   />
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reference Codes Text Banner */}
      <section className="py-32 bg-[#FAFAFA] text-center border-t border-gray-100 px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-[#9cb2c1] mb-12">Référentiels applicables maîtrisés</h3>
          <div className="flex justify-center items-center gap-6 max-w-4xl mx-auto text-[#1e2d3d] text-3xl md:text-5xl font-heading font-light">
            <span className="italic">RCC-M</span>
            <span className="text-gray-300 font-sans mx-4">|</span>
            <span className="italic">CODETI</span>
          </div>
        </motion.div>
      </section>
      
      <BannerCta />
    </div>
  );
}

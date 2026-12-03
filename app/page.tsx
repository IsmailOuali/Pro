'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';


const ParallaxImage = ({ src, alt }: { src: string, alt: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full overflow-hidden group">
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0 w-full h-[120%]">
        <Image 
          src={src}
          alt={alt}
          fill
          className="object-cover transition-all duration-1000"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 w-full h-full z-0 bg-fixed bg-cover bg-center grayscale brightness-50"
        style={{ backgroundImage: `url('/images/centrale-chooz.jpg')` }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.2 }} className="absolute inset-0 bg-[#4b7ebb]/60 mix-blend-multiply z-0" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center text-white px-4"
      >
        <h1 className="text-xl md:text-2xl lg:text-3xl uppercase tracking-[0.3em] font-heading font-normal text-white/90 flex items-center justify-center max-w-5xl mx-auto text-center leading-relaxed drop-shadow-lg">
          <span className="hidden md:inline-block w-10 md:w-16 h-[1px] bg-white/60 mr-6 md:mr-8"></span>
          Respecter est une exigence, démontrer est une compétence
          <span className="hidden md:inline-block w-10 md:w-16 h-[1px] bg-white/60 ml-6 md:ml-8"></span>
        </h1>
      </motion.div>
    </section>
  );
};

const IntroSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto text-center bg-[#FAFAFA]">
      <motion.p 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
        className="text-[10px] uppercase tracking-[0.2em] text-[#9cb2c1] mb-8"
      >
        Votre partenaire dans le secteur nucléaire
      </motion.p>
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}
        className="text-3xl md:text-5xl lg:text-5xl font-heading text-[#1e2d3d] leading-[1.3] mb-16 md:mb-20 font-light"
      >
        ACCOMPAGNER ET <br className="hidden md:block" />
        <span className="italic text-[#4a6072]">PROUVER LA CONFORMITÉ.</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-24 text-left text-[#4a6072] font-light leading-relaxed text-[15px]">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.4 }}>
          <strong>Prouv</strong> est un cabinet de conseil spécialisé dans le domaine de la qualité pour le secteur du Nucléaire. Il accompagne principalement des industriels ou de grands donneurs d&apos;ordres dans leurs démarches QSSE au quotidien.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.5 }}>
          L&apos;objectif principal du cabinet est d&apos;aider les Clients à <strong>Prouv</strong>er la conformité de leur système et/ou de leur projet vis-à-vis d&apos;un référentiel réglementaire, normatif, interne ou contractuel.
        </motion.p>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-16">
        
        {/* Service 1: Qualite Systeme */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.2 }}
            className="w-full lg:w-1/2 aspect-[4/3] relative overflow-hidden rounded-[4px]"
          >
            <ParallaxImage src="/images/technicien-chaufferie.jpg" alt="Qualité Système" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2"
          >
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-light text-[#9cb2c1] mb-6">Expertise</h3>
            <h2 className="text-4xl md:text-5xl font-heading mb-8 text-[#1e2d3d] font-light">
              Qualité <span className="italic text-[#4a6072]">Système</span>
            </h2>
            <div className="space-y-6 text-[#4a6072] font-light leading-relaxed mb-12 text-[15px]">
              <p>Audit, conseil et accompagnement dans les démarches de certification ou de maintien de certification (ISO 9001, ISO 19443, etc.).</p>
              <p>Nous abordons votre système qualité comme un levier de performance durable, et non comme une contrainte documentaire.</p>
            </div>
            <Link href="/qualite-systeme" className="group inline-flex items-center text-[10px] tracking-[0.2em] uppercase border-b border-[#263c55] pb-2 text-[#263c55] hover:text-[#2a7de1] hover:border-[#2a7de1] transition-colors duration-300">
              Découvrir <ArrowRight size={14} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Service 2: Qualite Projet (Reversed) */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24 mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.2 }}
            className="w-full lg:w-1/2 aspect-[4/3] relative overflow-hidden rounded-[4px]"
          >
            <ParallaxImage src="/images/salle-turbines.jpg" alt="Qualité Projet" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2 lg:pl-12"
          >
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-light text-[#9cb2c1] mb-6">Opérationnel</h3>
            <h2 className="text-4xl md:text-5xl font-heading mb-8 text-[#1e2d3d] font-light">
              Qualité <span className="italic text-[#4a6072]">Projet</span>
            </h2>
            <div className="space-y-6 text-[#4a6072] font-light leading-relaxed mb-12 text-[15px]">
              <p>Démarche de suivi et de gestion opérationnelle d&apos;un projet à fort enjeu et à niveau de qualité élevé (RCCM, CODETI, ou autre...).</p>
              <p>Une présence terrain et un accompagnement rigoureux pour garantir la conformité dès la phase de conception jusqu&apos;à la livraison.</p>
            </div>
            <Link href="/qualite-projet" className="group inline-flex items-center text-[10px] tracking-[0.2em] uppercase border-b border-[#263c55] pb-2 text-[#263c55] hover:text-[#2a7de1] hover:border-[#2a7de1] transition-colors duration-300">
              Découvrir <ArrowRight size={14} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Service 3: Audit */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.2 }}
            className="w-full lg:w-1/2 aspect-[4/3] relative overflow-hidden rounded-[4px]"
          >
            <ParallaxImage src="/images/hall-reacteur-vue-haute.jpg" alt="Audit Interne et Externe" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2"
          >
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-light text-[#9cb2c1] mb-6">Évaluation</h3>
            <h2 className="text-4xl md:text-5xl font-heading mb-8 text-[#1e2d3d] font-light">
              Audit Interne <br className="hidden md:block"/> <span className="italic text-[#4a6072]">et Externe</span>
            </h2>
            <div className="space-y-6 text-[#4a6072] font-light leading-relaxed mb-12 text-[15px]">
              <p>Évaluation, vérification et maîtrise de vos activités de sous-traitance, de l&apos;état de vos systèmes, et des processus qualité.</p>
              <p>Un regard objectif et expert pour identifier les axes d&apos;amélioration et sécuriser vos processus.</p>
            </div>
            <Link href="/audit" className="group inline-flex items-center text-[10px] tracking-[0.2em] uppercase border-b border-[#263c55] pb-2 text-[#263c55] hover:text-[#2a7de1] hover:border-[#2a7de1] transition-colors duration-300">
              Découvrir <ArrowRight size={14} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
};


import BannerCta from './components/BannerCta';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAFAFA] -mt-[85px] lg:-mt-[110px]">
      <main className="flex-grow">
        <Hero />
        <IntroSection />
        <ServicesSection />
        <BannerCta />
      </main>
    </div>
  );
}


'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import ParallaxImage from '../components/ParallaxImage';
import BannerCta from '../components/BannerCta';

export default function APropos() {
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
            MON PARCOURS
          </motion.h3>
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.2 }}
             className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white mb-4 tracking-wide leading-tight"
          >
            À <span className="italic text-white/80">Propos</span>
          </motion.h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-heading text-[#1e2d3d] leading-[1.3] mb-12 font-light"
        >
          Une expertise <span className="italic text-[#4a6072]">nucléaire</span> au service <br className="hidden md:block"/>de vos projets
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}
          className="space-y-6 text-lg text-[#4a6072] font-light leading-relaxed max-w-3xl mx-auto"
        >
          <p>Avec 10 ans d’expérience dans le secteur nucléaire, j’accompagne les entreprises et les acteurs de la filière dans leurs enjeux de qualité, d’audit et de performance.</p>
          <p>Mon parcours m’a permis d’acquérir une vision à la fois technique, opérationnelle et stratégique du monde nucléaire. J’ai eu l’opportunité de travailler directement sur le terrain, au sein d’une entreprise de chaudronnerie, mais également du côté des donneurs d’ordre et clients. Cette double expérience me permet aujourd’hui de comprendre les réalités et les contraintes de chacun, et surtout de proposer des solutions adaptées aux situations concrètes.</p>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2 aspect-[4/5] lg:aspect-[3/4] relative overflow-hidden rounded-[4px]"
          >
             <ParallaxImage src="/images/technicien-chaufferie.jpg" alt="Notre philosophie" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="w-full lg:w-1/2"
          >
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-light text-[#9cb2c1] mb-6">Philosophie</h3>
            <h2 className="text-3xl md:text-5xl font-heading text-[#1e2d3d] mb-8 font-light">
              Une approche <span className="italic text-[#4a6072]">globale</span> de la qualité
            </h2>
            <div className="space-y-6 text-[#4a6072] font-light leading-relaxed text-[15px]">
              <p>Ma valeur ajoutée réside dans ma capacité à intervenir aussi bien sur des projets industriels que dans le cadre de démarches de certification et de systèmes de management de la qualité.</p>
              <p>Je considère la qualité comme un véritable outil au service de la performance, et non comme une simple exigence documentaire. Mon objectif est de vous aider à mettre en place des pratiques efficaces, pragmatiques et adaptées à votre réalité terrain, tout en répondant aux exigences élevées du secteur nucléaire.</p>
              <p>Que ce soit pour auditer, accompagner ou conseiller, je m’attache à comprendre votre organisation, vos enjeux et vos contraintes afin de construire avec vous des solutions concrètes et durables.</p>
              <p className="text-[#1e2d3d] font-normal italic border-l-2 border-[#9cb2c1] pl-5">Mon approche : comprendre le terrain, maîtriser les exigences et transformer la qualité en véritable levier de performance.</p>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#1e2d3d]">Y.GUIZANI</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-32 bg-[#FAFAFA] text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="max-w-4xl mx-auto">
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-[#9cb2c1] mb-12">Notre devise</h3>
          <div className="text-[#1e2d3d] text-2xl md:text-4xl lg:text-5xl font-heading font-light leading-relaxed text-center">
            « Respecter est une <span className="italic">exigence</span>,  <br className="hidden md:block"/> démontrer est une <span className="italic text-[#4a6072]">compétence</span>. »
          </div>
        </motion.div>
      </section>

      <BannerCta />
    </div>
  );
}

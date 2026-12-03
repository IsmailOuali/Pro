'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export default function BannerCta() {
  return (
    <section id="banner-cta" className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 w-full h-full z-0 bg-fixed bg-cover bg-center grayscale brightness-50"
        style={{ backgroundImage: `url('/images/salle-turbines.jpg')` }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.2 }} className="absolute inset-0 bg-[#4b7ebb]/60 mix-blend-multiply z-0"></motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
        className="relative text-white text-center z-10 px-6 max-w-4xl"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-light mb-12 leading-tight">
          Besoin <br className="md:hidden" /><span className="inline-block italic text-white/80 pr-[0.2em] pl-[0.1em]">d&apos;accompagnement&nbsp;?</span>
        </h2>
        <Link href="/contact" className="border border-white/60 px-12 py-4 text-[10px] md:text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-[#263c55] transition-colors duration-300 backdrop-blur-sm bg-white/10">
          Nous Contacter
        </Link>
      </motion.div>
    </section>
  );
}

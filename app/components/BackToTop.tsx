'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOverCta, setIsOverCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      if (window.innerWidth < 768) {
        const ctaElement = document.getElementById('banner-cta');
        const footerElement = document.querySelector('footer');
        
        let hideButton = false;
        const buttonY = window.innerHeight - 20;
        
        if (ctaElement) {
          const rect = ctaElement.getBoundingClientRect();
          if (rect.top <= buttonY) {
            hideButton = true;
          }
        } else if (footerElement) {
          const rect = footerElement.getBoundingClientRect();
          if (rect.top <= buttonY) {
            hideButton = true;
          }
        }
        
        setIsOverCta(hideButton);
      } else {
        setIsOverCta(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const showButton = isVisible && !isOverCta;

  return (
    <AnimatePresence>
      {showButton && (
        <motion.button
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 md:bottom-12 md:right-12 p-3 bg-[#9CB2C1] text-white rounded-full shadow-lg hover:bg-[#7a93a5] transition-colors duration-300 z-50 flex items-center justify-center focus:outline-none"
          aria-label="Retour en haut"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

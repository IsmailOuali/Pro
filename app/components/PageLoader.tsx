'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

export default function PageLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    setLoading(true);

    let isMounted = true;
    let fallbackTimer: NodeJS.Timeout;

    const hideLoader = () => {
      if (isMounted) setLoading(false);
    };

    // Give React a tick to mount the new page's DOM
    setTimeout(() => {
      const heroBackgrounds = document.querySelectorAll('.bg-fixed');
      const urlsToLoad: string[] = [];

      heroBackgrounds.forEach((el) => {
        const bg = window.getComputedStyle(el).backgroundImage;
        if (bg && bg !== 'none') {
          const match = bg.match(/url\(['"]?(.*?)['"]?\)/);
          if (match && match[1]) {
            urlsToLoad.push(match[1]);
          }
        }
      });

      if (urlsToLoad.length > 0) {
        let loadedCount = 0;
        let hasError = false;

        urlsToLoad.forEach((url) => {
          const img = new Image();
          img.onload = () => {
            loadedCount++;
            if (loadedCount === urlsToLoad.length && !hasError) {
              hideLoader();
            }
          };
          img.onerror = () => {
            hasError = true;
            hideLoader(); // Fallback if image fails
          };
          img.src = url;
        });

        // Safety fallback timer: max 3 seconds
        fallbackTimer = setTimeout(hideLoader, 3000);
      } else {
        // If no background image found, just hide after a short delay
        fallbackTimer = setTimeout(hideLoader, initialLoad ? 1000 : 400);
      }
      
      if (initialLoad) setInitialLoad(false);
    }, 50);

    return () => {
      isMounted = false;
      clearTimeout(fallbackTimer);
    };
  }, [pathname, initialLoad]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] bg-[#FAFAFA] flex flex-col items-center justify-center"
        >
          <div className="mb-8">
            <Logo variant="dark" className="h-12 md:h-16 w-auto" />
          </div>
          <div className="w-8 h-8 border-2 border-[#1e2d3d]/20 border-t-[#4b7ebb] rounded-full animate-spin"></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

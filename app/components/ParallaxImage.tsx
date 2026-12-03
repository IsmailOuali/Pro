'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  enableGrayscale?: boolean;
}

export default function ParallaxImage({ src, alt, className = "", priority = false, enableGrayscale = true }: ParallaxImageProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`absolute inset-0 w-full h-full overflow-hidden group ${className}`}>
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0 w-full h-[120%] z-0">
        <Image 
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-all duration-1000 ${enableGrayscale ? 'grayscale group-hover:grayscale-0' : ''}`}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={priority}
        />
      </motion.div>
    </div>
  );
}

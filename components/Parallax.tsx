'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function ParallaxHero({ src, alt }: { src: string; alt: string }) {
  const { scrollY } = useScroll();
  // Map scroll 0->800px to 0 -> -120px (gentle parallax)
  const y = useTransform(scrollY, [0, 800], [0, -120]);

  return (
    <div className="relative w-full overflow-hidden">
      <motion.div style={{ y }}>
        <Image
          src={src}
          alt={alt}
          width={2560}
          height={900}
          priority
          className="w-full h-auto select-none pointer-events-none"
        />
      </motion.div>
    </div>
  );
}

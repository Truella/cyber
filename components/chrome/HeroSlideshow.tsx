'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SLIDES = [
  { src: '/images/one.jpg', alt: 'Analysts monitoring security dashboards' },
  { src: '/images/two.jpg', alt: 'Analysts reviewing threat data at workstations' },
  { src: '/images/three.jpg', alt: 'Analyst investigating on a laptop in a security operations centre' },
];

const DURATION_MS = 6500;

export function HeroSlideshow() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION_MS);
    return () => clearInterval(t);
  }, [reduceMotion]);

  const go = useCallback((i: number) => setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length), []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: 'easeInOut' }}
        >
          <motion.div
            className="relative h-full w-full"
            initial={{ scale: 1 }}
            animate={{ scale: reduceMotion ? 1 : 1.09 }}
            transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
          >
            <Image
              src={SLIDES[index].src}
              alt=""
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      {/* Semi-opaque overlay for legibility */}
      <div className="absolute inset-0 bg-slate-900/70" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-900/60 to-transparent" />
      </div>
      {/* Slide dots */}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5" role="group" aria-label="Hero images">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            onClick={() => go(i)}
            aria-label={`Show image ${i + 1} of ${SLIDES.length}: ${s.alt}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
          />
        ))}
      </div>
    </div>
  );
}

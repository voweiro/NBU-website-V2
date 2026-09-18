'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useGetHeroSlidesQuery } from '@/store/services/heroSlidesService';
import HeroSlideContent from './HeroSlideContent';
import styles from './HeroSlider.module.css';

export default function HeroSlider() {
  const { data: slides, isLoading } = useGetHeroSlidesQuery();
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = slides?.length || 0;

  useEffect(() => {
    if (count < 2 || paused || hovered || reduceMotion) return;
    const timer = setInterval(() => setPage((value) => value + 1), 20000);
    return () => clearInterval(timer);
  }, [count, page, paused, hovered, reduceMotion]);

  if (isLoading) return <div className={styles.loading} aria-label="Loading university highlights" />;
  if (!slides?.length) return null;
  const current = ((page % count) + count) % count;
  const navigate = (direction: number) => {
    setPaused(true);
    setPage((value) => value + direction);
  };

  return (
    <section
      className={styles.slider + (slides[current].imageFit === 'contain' ? ' ' + styles.imageOnly : '')}
      aria-label="University highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
    >
      {count > 1 && (
        <button
          type="button"
          className={'sr-only focus:not-sr-only ' + styles.pause}
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Resume slideshow' : 'Pause slideshow'}
        </button>
      )}
      <div aria-live={paused || reduceMotion ? 'polite' : 'off'}>
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slides[current].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            role="group"
            aria-roledescription="slide"
            aria-label={(current + 1) + ' of ' + count + ': ' + slides[current].heading}
          >
            <HeroSlideContent slide={slides[current]} priority />
          </motion.div>
        </AnimatePresence>
      </div>
      {count > 1 && (
        <>
          <button type="button" aria-label="Previous slide" onClick={() => navigate(-1)} className={styles.arrow + ' ' + styles.previous}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => navigate(1)} className={styles.arrow + ' ' + styles.next}>
            <ArrowRight className="h-6 w-6" />
          </button>
        </>
      )}
    </section>
  );
}

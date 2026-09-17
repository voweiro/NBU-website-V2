'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useGetHeroSlidesQuery } from '@/store/services/heroSlidesService';
import HeroSlideContent from './HeroSlideContent';

export default function HeroSlider() {
  const { data: slides, isLoading } = useGetHeroSlidesQuery();
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = slides?.length || 0;

  useEffect(() => {
    if (count < 2 || paused || interacting || reduceMotion) return;
    const timer = setInterval(() => setPage((value) => value + 1), 8000);
    return () => clearInterval(timer);
  }, [count, page, paused, interacting, reduceMotion]);

  if (isLoading) return <div className="min-h-[640px] w-full animate-pulse bg-slate-900" />;
  if (!slides?.length) return null;
  const current = ((page % count) + count) % count;

  return (
    <section
      className="relative overflow-hidden bg-slate-900 pt-24 lg:pt-28 2xl:pt-40"
      aria-label="University highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteracting(false); }}
    >
      <div className="mx-auto max-w-screen-2xl">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slides[current].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            role="group"
            aria-roledescription="slide"
            aria-label={(current + 1) + ' of ' + count}
          >
            <HeroSlideContent slide={slides[current]} priority={current === 0} />
          </motion.div>
        </AnimatePresence>
        {count > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 pb-6 lg:px-16">
            <div className="flex flex-wrap gap-1" aria-label="Choose slide">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={'Show slide ' + (index + 1) + ': ' + slide.heading}
                  aria-current={index === current ? 'true' : undefined}
                  onClick={() => setPage(index)}
                  className="flex h-11 w-11 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className={'h-1.5 w-8 rounded-full ' + (index === current ? 'bg-red-500' : 'bg-white/40')} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous slide" onClick={() => setPage((value) => value - 1)} className="rounded-full border border-white/30 p-3 text-white hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
              {!reduceMotion && <button type="button" aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)} className="rounded-full border border-white/30 p-3 text-white hover:bg-white/10">{paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}</button>}
              <button type="button" aria-label="Next slide" onClick={() => setPage((value) => value + 1)} className="rounded-full border border-white/30 p-3 text-white hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

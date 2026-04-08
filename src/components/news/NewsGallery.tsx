'use client';

import { useState } from 'react';
import Image from 'next/image';
import { resolveImageUrl } from '@/lib/utils';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

interface NewsGalleryProps {
  images: string[];
}

export default function NewsGallery({ images }: NewsGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="mt-16 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-0.5 flex-1 bg-slate-100" />
        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 font-outfit">Event Gallery</h3>
        <div className="h-0.5 flex-1 bg-slate-100" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
        {images.map((url, index) => (
          <motion.div
            key={url}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-brand-red/10 transition-all duration-500"
            onClick={() => openLightbox(index)}
          >
            <Image
              src={resolveImageUrl(url)}
              alt={`Gallery image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white scale-50 group-hover:scale-100 transition-transform duration-500">
                <Maximize2 className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Portal */}
      {selectedIndex !== null && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:rotate-90"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </button>

            <button 
              className="absolute left-6 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all"
              onClick={showPrev}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="relative w-full max-w-6xl aspect-[4/3] md:aspect-[16/9]" onClick={(e) => e.stopPropagation()}>
              <Image
                src={resolveImageUrl(images[selectedIndex])}
                alt={`Selected image ${selectedIndex + 1}`}
                fill
                className="object-contain"
                priority
              />
            </div>

            <button 
              className="absolute right-6 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all"
              onClick={showNext}
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-white/10 text-white/60 text-xs font-black tracking-widest uppercase">
               {selectedIndex + 1} / {images.length}
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

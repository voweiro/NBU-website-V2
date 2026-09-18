'use client';

import { useEffect, useRef, useState } from 'react';
import HeroSlideContent, { type SlideContent } from '@/components/home/HeroSlideContent';
import { Label } from '@/components/ui/label';

export default function HeroImageSettings({ slide, onChange }: {
  slide: SlideContent;
  onChange: (key: 'imageFit' | 'imagePosition', value: string) => void;
}) {
  const [mobile, setMobile] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const canvasWidth = mobile ? 390 : 1440;
  const [frame, setFrame] = useState({ scale: 0.5, height: 410 });

  useEffect(() => {
    const outer = frameRef.current;
    const canvas = canvasRef.current;
    if (!outer || !canvas) return;
    const measure = () => {
      const scale = Math.min(1, outer.clientWidth / canvasWidth);
      setFrame({ scale, height: canvas.offsetHeight * scale });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(canvas);
    measure();
    return () => observer.disconnect();
  }, [canvasWidth, slide.src]);

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 p-5">
      <div>
        <h3 className="font-bold text-slate-900">Image display</h3>
        <p className="mt-1 text-sm text-slate-500">Full width places text and buttons over an edge-to-edge photo. Banner places text on the left and the complete image on the right.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="hero-image-fit">Slide style</Label>
          <select id="hero-image-fit" value={slide.imageFit || 'cover'} onChange={(e) => onChange('imageFit', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">
            <option value="cover">Full width (photo with overlaid text)</option>
            <option value="contain">Banner (text left, image right)</option>
          </select>
        </div>
        {slide.imageFit !== 'contain' && (
          <div className="space-y-2">
            <Label htmlFor="hero-image-position">Photo focus</Label>
            <select id="hero-image-position" value={slide.imagePosition || 'center'} onChange={(event) => onChange('imagePosition', event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">
              {['top left', 'top', 'top right', 'left', 'center', 'right', 'bottom left', 'bottom', 'bottom right'].map((position) => (
                <option key={position} value={position}>{position}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      {slide.src && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-700">Slide preview</p>
            <div className="flex gap-2" aria-label="Preview screen size">
              <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)} className={'rounded-lg px-3 py-2 text-xs font-bold ' + (!mobile ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600')}>Desktop</button>
              <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)} className={'rounded-lg px-3 py-2 text-xs font-bold ' + (mobile ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600')}>Mobile</button>
            </div>
          </div>
          <div ref={frameRef} className="overflow-hidden rounded-xl bg-slate-100" style={{ height: frame.height }}>
            <div
              ref={canvasRef}
              style={{ width: canvasWidth, transform: 'scale(' + frame.scale + ')', transformOrigin: 'top left', marginInline: 'auto' }}
            >
              <HeroSlideContent slide={slide} preview />
            </div>
          </div>
          <p className="text-xs text-slate-500">Banner uses a light blue background with dark text beside the uncropped image, stacking on mobile. Full width fills the hero with your photo and displays white text over it; use Photo focus to keep the subject visible.</p>
        </div>
      )}
    </div>
  );
}

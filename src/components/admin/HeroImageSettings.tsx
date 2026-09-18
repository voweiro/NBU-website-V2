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
        <p className="mt-1 text-sm text-slate-500">Choose how this slide appears: complete artwork, or a photo banner with text and action buttons.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="hero-image-fit">Slide style</Label>
          <select id="hero-image-fit" value={slide.imageFit || 'contain'} onChange={(e) => onChange('imageFit', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">
            <option value="contain">Full image ? artwork only</option>
            <option value="cover">Banner ? photo with text</option>
          </select>
        </div>
        {slide.imageFit === 'cover' && (
          <div className="space-y-2">
            <Label htmlFor="hero-image-position">Keep this area visible</Label>
            <select id="hero-image-position" value={slide.imagePosition || 'center'} onChange={(e) => onChange('imagePosition', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">
              {['top left', 'top', 'top right', 'left', 'center', 'right', 'bottom left', 'bottom', 'bottom right'].map((position) => (
                <option key={position} value={position}>{position.replace(/\b\w/g, (c) => c.toUpperCase())}</option>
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
          <p className="text-xs text-slate-500">Full image preserves the entire artwork on a neutral background. Landscape artwork (for example, 1920 ? 900) fills more of the banner; portrait images leave space at the sides. Banner style places your heading and buttons over the photo.</p>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import HeroSlideContent, { type SlideContent } from '@/components/home/HeroSlideContent';
import { Label } from '@/components/ui/label';

export default function HeroImageSettings({ slide, onChange }: {
  slide: SlideContent;
  onChange: (key: 'imageFit' | 'imagePosition', value: string) => void;
}) {
  const [mobile, setMobile] = useState(false);
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 p-5">
      <div>
        <h3 className="font-bold text-slate-900">Image display</h3>
        <p className="mt-1 text-sm text-slate-500">Use the full image for posters and announcements. Fill banner works best with wide photos.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="hero-image-fit">Display mode</Label>
          <select id="hero-image-fit" value={slide.imageFit || 'contain'} onChange={(e) => onChange('imageFit', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">
            <option value="contain">Show full image (no cropping)</option>
            <option value="cover">Fill banner (crop to fit)</option>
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
          <div className="overflow-x-auto rounded-xl bg-slate-100 p-2">
            <div className="mx-auto overflow-hidden rounded-lg" style={{ width: mobile ? 375 : 1024, maxWidth: mobile ? '100%' : undefined }}>
              <HeroSlideContent slide={slide} preview />
            </div>
          </div>
          <p className="text-xs text-slate-500">Full-image mode keeps the heading and buttons separate so they never cover your artwork. Scroll sideways to inspect the desktop preview.</p>
        </div>
      )}
    </div>
  );
}

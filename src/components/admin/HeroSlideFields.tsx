'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { SlideContent } from '@/components/home/HeroSlideContent';

export default function HeroSlideFields({ slide, onChange }: {
  slide: SlideContent;
  onChange: (key: keyof SlideContent, value: string) => void;
}) {
  const banner = slide.imageFit === 'contain';
  const field = (key: keyof SlideContent, label: string, placeholder: string, required = false) => (
    <div className="space-y-2">
      <Label htmlFor={'slide-' + key}>{label}</Label>
      <Input
        id={'slide-' + key}
        required={required}
        value={slide[key] || ''}
        onChange={(event) => onChange(key, event.target.value)}
        placeholder={placeholder}
        className="h-12 rounded-xl border-slate-200"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      {field('heading', 'Slide heading', 'Welcome to NBU', true)}
      {field('subheading', 'Slide description', banner ? 'Supporting text displayed beside the image' : 'Supporting text displayed over the photo')}
      <div className="grid gap-4 md:grid-cols-2">
        {field('primaryBtnText', 'Primary button text', 'Apply Now')}
        {field('primaryBtnLink', 'Primary button link', '/admission/undergraduate')}
        {field('secBtnText', 'Secondary button text', 'Explore Programs')}
        {field('secBtnLink', 'Secondary button link', '/academics/programs')}
      </div>
    </div>
  );
}

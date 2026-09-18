'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { SlideContent } from '@/components/home/HeroSlideContent';

export default function HeroSlideFields({ slide, onChange }: {
  slide: SlideContent;
  onChange: (key: keyof SlideContent, value: string) => void;
}) {
  const banner = slide.imageFit !== 'contain';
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
      {field('heading', banner ? 'Banner heading' : 'Image description', banner ? 'Welcome to NBU' : 'Describe the announcement in this image', true)}
      {banner ? (
        <>
          {field('subheading', 'Banner description', 'Supporting text displayed beside the image')}
          <div className="grid gap-4 md:grid-cols-2">
            {field('primaryBtnText', 'Primary button text', 'Apply Now')}
            {field('primaryBtnLink', 'Primary button link', '/admission/undergraduate')}
            {field('secBtnText', 'Secondary button text', 'Explore Programs')}
            {field('secBtnLink', 'Secondary button link', '/academics/programs')}
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-slate-500">The image contains the announcement. Its description is used for accessibility; no extra heading or buttons are displayed.</p>
          {field('primaryBtnLink', 'Image link (optional)', 'Page to open when someone clicks the image')}
        </>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateHeroSlideMutation } from '@/store/services/heroSlidesService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Loader2, ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import MediaUpload from '@/components/admin/MediaUpload';
import HeroImageSettings from '@/components/admin/HeroImageSettings';
import HeroSlideFields from '@/components/admin/HeroSlideFields';

export default function CreateHeroSlidePage() {
  const router = useRouter();
  const [createSlide, { isLoading }] = useCreateHeroSlideMutation();

  const [formData, setFormData] = useState({
    src: '',
    imageFit: 'cover',
    imagePosition: 'center',
    heading: '',
    subheading: '',
    primaryBtnText: '',
    primaryBtnLink: '',
    secBtnText: '',
    secBtnLink: '',
    order: 0,
    isActive: true,
  });

  const updateField = (key: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSlide(formData).unwrap();
      router.push('/admin/dashboard/hero-slides');
    } catch {
      alert('Failed to create slide');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/dashboard/hero-slides"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Create Hero Slide</h1>
            <p className="text-sm text-slate-500">Add a new homepage slide to your homepage</p>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 space-y-8">
          
          <MediaUpload 
            value={formData.src}
            onChange={(url) => updateField('src', url)}
            label="Slide Image"
          />

          <HeroImageSettings slide={formData} onChange={updateField} />

          <HeroSlideFields slide={formData} onChange={updateField} />

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-700 uppercase">Visibility</p>
                  <p className="text-[10px] text-slate-400">Should this slide be active now?</p>
                </div>
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => updateField('isActive', checked)}
                />
              </div>
            </div>
          </div>

        {/* Form Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 p-4 sm:p-8">
          <div className="flex items-center gap-4">
             <Label className="text-xs font-black uppercase text-slate-400 tracking-wider">Display Order</Label>
             <Input
                type="number"
                value={formData.order}
                onChange={(e) => updateField('order', parseInt(e.target.value) || 0)}
                className="w-20 rounded-xl border-slate-200"
             />
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard/hero-slides" className="text-sm font-bold text-slate-400 hover:text-slate-600 px-4">
              Cancel
            </Link>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs px-10 h-12 rounded-2xl shadow-xl shadow-red-600/20"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Save Slide
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

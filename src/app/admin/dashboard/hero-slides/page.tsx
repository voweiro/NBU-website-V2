'use client';

import { useState } from 'react';
import {
  useGetAllHeroSlidesQuery,
  useDeleteHeroSlideMutation,
} from '@/store/services/heroSlidesService';

import { Button } from '@/components/ui/button';
import { Card, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Pencil, Trash2 } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';

export default function HeroSlidesPage() {
  const { data: slides, isLoading } = useGetAllHeroSlidesQuery();
  const [deleteSlide, { isLoading: deleting }] = useDeleteHeroSlideMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteSlide(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert('Failed to delete');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Hero Slider</h2>
          <p className="text-sm text-slate-400">Manage your website&apos;s main landing slides</p>
        </div>
        <Link href="/admin/dashboard/hero-slides/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-red-600/20">
            <Plus className="w-4 h-4 mr-2" />
            Add New Slide
          </Button>
        </Link>
      </div>

      {/* Slides Grid */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-red-600" />
        </div>
      ) : !slides?.length ? (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <Plus className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No slides yet</h3>
          <p className="text-slate-400 mb-6">Create your first slide to start showing content on the homepage.</p>
          <Link href="/admin/dashboard/hero-slides/create">
            <Button className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl">
              Create First Slide
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          {slides.map((slide) => (
            <Card key={slide.id} className="overflow-hidden border-none shadow-md group transition-all duration-300 hover:shadow-xl rounded-[2rem] bg-white">
              <div className="relative h-56 bg-slate-200">
                {slide.src && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={resolveImageUrl(slide.src)} alt={slide.heading} className="w-full h-full" style={{ objectFit: slide.imageFit !== 'contain' ? 'cover' : 'contain' }} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white font-black text-xl leading-tight mb-1">{slide.heading}</h3>
                    <p className="text-white/70 text-sm line-clamp-1">{slide.subheading}</p>
                  </div>
                </div>
                <Badge variant={slide.isActive ? 'default' : 'secondary'} className={`absolute top-6 right-6 ${slide.isActive ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20 px-4 py-1.5' : 'px-4 py-1.5'}`}>
                  {slide.isActive ? 'ACTIVE' : 'INACTIVE'}
                </Badge>
              </div>
              <CardFooter className="p-6 flex items-center justify-between bg-white border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest leading-none mb-1">Priority</span>
                  <span className="text-sm font-bold text-slate-700">Order #{slide.order} ? {slide.imageFit !== 'contain' ? 'Banner' : 'Full image'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/dashboard/hero-slides/edit/${slide.id}`}>
                    <Button variant="outline" size="sm" className="rounded-xl border-slate-200 hover:bg-slate-50 font-black uppercase tracking-widest text-[10px] h-9 px-4">
                      <Pencil className="w-3.5 h-3.5 mr-1.5" /> Edit
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={() => setDeleteId(slide.id)} className="rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 font-black uppercase tracking-widest text-[10px] h-9 px-4">
                    <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        itemName={slides?.find(s => s.id === deleteId)?.heading || 'this slide'}
        isLoading={deleting}
      />
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateNewsMutation } from '@/store/services/newsService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, ArrowLeft, Save, Sparkles } from 'lucide-react';
import Link from 'next/link';
import MediaUpload from '@/components/admin/MediaUpload';
import MultipleMediaUpload from '@/components/admin/MultipleMediaUpload';

export default function CreateNewsPage() {
  const router = useRouter();
  const [createNews, { isLoading }] = useCreateNewsMutation();

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    body: '',
    coverImage: '',
    gallery: [] as string[],
    isPublished: true,
    author: '',
  });

  const updateField = (key: string, value: string | number | boolean | string[]) => {
    setFormData((prev) => {
      const newData = { ...prev, [key]: value };
      // Auto-generate slug from title if slug is empty or was auto-generated
      if (key === 'title' && typeof value === 'string' && (!prev.slug || prev.slug === prev.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''))) {
        newData.slug = value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      }
      return newData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createNews(formData).unwrap();
      router.push('/admin/dashboard/news');
    } catch (err: unknown) {
      const errorData = err as { data?: { error?: string } };
      alert(errorData.data?.error || 'Failed to create news item');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/dashboard/news"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Create news article</h1>
            <p className="text-sm text-slate-500">Publish a new update or announcement</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Main Content Areas */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Article Title</Label>
              <Input
                required
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Enter a catchy title..."
                className="rounded-xl border-slate-200 h-14 text-lg font-bold"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Article Slug (URL Path)</Label>
              <div className="relative">
                 <Input
                  required
                  value={formData.slug}
                  onChange={(e) => updateField('slug', e.target.value)}
                  placeholder="article-slug-here"
                  className="rounded-xl border-slate-200 h-10 bg-slate-50 font-mono text-sm"
                />
                <Sparkles className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Short Excerpt</Label>
              <Textarea
                value={formData.excerpt}
                onChange={(e) => updateField('excerpt', e.target.value)}
                placeholder="A brief summary for the news cards..."
                rows={3}
                className="rounded-xl border-slate-200 resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Article Body (Main Content)</Label>
              <Textarea
                required
                value={formData.body}
                onChange={(e) => updateField('body', e.target.value)}
                placeholder="Write your article here..."
                rows={15}
                className="rounded-xl border-slate-200 min-h-[400px]"
              />
            </div>

            <div className="pt-6 border-t border-slate-50">
              <MultipleMediaUpload 
                label="Event Photo Gallery"
                value={formData.gallery}
                onChange={(urls) => updateField('gallery', urls)}
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-8 sticky top-6">
            
            <MediaUpload 
              label="Cover Image"
              value={formData.coverImage}
              onChange={(url) => updateField('coverImage', url)}
            />

            <div className="space-y-4 pt-4 border-t border-slate-50">
               <div className="space-y-2">
                  <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Author Name</Label>
                  <Input
                    required
                    value={formData.author}
                    onChange={(e) => updateField('author', e.target.value)}
                    placeholder="e.g. Admin or PR Team"
                    className="rounded-xl border-slate-200 h-10"
                  />
               </div>

               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-slate-700 uppercase">Publish Status</p>
                    <p className="text-[10px] text-slate-400">Make it visible to everyone?</p>
                  </div>
                  <Switch
                    checked={formData.isPublished}
                    onCheckedChange={(checked) => updateField('isPublished', checked)}
                  />
               </div>
            </div>

            <div className="pt-4 space-y-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs h-14 rounded-2xl shadow-xl shadow-red-600/20"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Publish Article
              </Button>
              <Link href="/admin/dashboard/news" className="block text-center text-xs font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest py-2">
                Save as Draft
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

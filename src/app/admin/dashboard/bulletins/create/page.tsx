'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateBulletinMutation } from '@/store/services/bulletinsService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ArrowLeft, Save, BookOpen } from 'lucide-react';
import Link from 'next/link';
import MediaUpload from '@/components/admin/MediaUpload';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function CreateBulletinPage() {
  const router = useRouter();
  const [createBulletin, { isLoading }] = useCreateBulletinMutation();

  const [formData, setFormData] = useState({
    title: '',
    month: MONTHS[new Date().getMonth()] + ' ' + new Date().getFullYear(),
    description: '',
    image: '',
    url: '',
  });

  const updateField = (key: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) return alert('Please upload a cover image');
    if (!formData.url) return alert('Please upload the PDF bulletin');

    try {
      await createBulletin(formData).unwrap();
      router.push('/admin/dashboard/bulletins');
    } catch (err: unknown) {
      const errorData = err as { data?: { error?: string } };
      alert(errorData.data?.error || 'Failed to create bulletin');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/dashboard/bulletins"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Add New Bulletin</h1>
            <p className="text-sm text-slate-500">Upload a fresh monthly university bulletin</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Main Content Area */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-8">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Bulletin Title</Label>
              <Input
                required
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. NBU Highlights - Winter Edition"
                className="rounded-xl border-slate-200 h-14 text-lg font-bold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Publication Month/Period</Label>
                  <Input
                    required
                    value={formData.month}
                    onChange={(e) => updateField('month', e.target.value)}
                    placeholder="e.g. October 2024"
                    className="rounded-xl border-slate-200 h-12"
                  />
               </div>
               <div className="space-y-2">
                  <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Quick Select (Year)</Label>
                  <Select onValueChange={(val) => updateField('month', `${formData.month.split(' ')[0]} ${val}`)}>
                    <SelectTrigger className="rounded-xl border-slate-200 h-12">
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {[2024, 2025, 2026].map(y => (
                        <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
               </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Short Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Summary of what's inside this edition..."
                rows={4}
                className="rounded-xl border-slate-200 resize-none min-h-[120px]"
              />
            </div>

            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-red-600">
                   <BookOpen className="w-8 h-8" />
                </div>
                <div>
                   <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">Bulletin Content</h4>
                   <p className="text-[10px] text-slate-400 mt-1 uppercase leading-tight font-bold">Ensure you upload both a cover image and the PDF file</p>
                </div>
            </div>
          </div>
        </div>

        {/* Sidebar (File Uploads) */}
        <div className="space-y-6">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-8 sticky top-6">
            
            <MediaUpload 
              label="1. Cover Image"
              value={formData.image}
              onChange={(url) => updateField('image', url)}
            />

            <MediaUpload 
              label="2. PDF Document"
              accept=".pdf,application/pdf"
              typeLabel="PDF Documents Only (max. 15MB)"
              value={formData.url}
              onChange={(url) => updateField('url', url)}
            />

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
                Save Bulletin
              </Button>
              <Link href="/admin/dashboard/bulletins" className="block text-center text-xs font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest py-2">
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

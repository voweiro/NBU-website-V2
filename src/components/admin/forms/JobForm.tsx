'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { JobInput, JobPost } from '@/store/services/jobsService';

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const toLines = (value?: string[]) => (value || []).join('\n');
const fromLines = (value: string) => value.split('\n').map((line) => line.trim()).filter(Boolean);
const toDateInput = (value?: string | null) => value ? value.slice(0, 10) : '';

type FormState = {
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  workArrangement: string;
  summary: string;
  description: string;
  responsibilities: string;
  qualifications: string;
  requirements: string;
  benefits: string;
  closingDate: string;
  isPublished: boolean;
};

const initialState = (job?: JobPost): FormState => ({
  title: job?.title || '',
  slug: job?.slug || '',
  department: job?.department || '',
  location: job?.location || '',
  employmentType: job?.employmentType || '',
  workArrangement: job?.workArrangement || 'ONSITE',
  summary: job?.summary || '',
  description: job?.description || '',
  responsibilities: toLines(job?.responsibilities),
  qualifications: toLines(job?.qualifications),
  requirements: toLines(job?.requirements),
  benefits: toLines(job?.benefits),
  closingDate: toDateInput(job?.closingDate),
  isPublished: job?.isPublished ?? true,
});

type JobFormProps = {
  title: string;
  subtitle: string;
  submitLabel: string;
  job?: JobPost;
  isLoading: boolean;
  onSubmit: (input: JobInput) => Promise<void>;
};

export default function JobForm({ title, subtitle, submitLabel, job, isLoading, onSubmit }: JobFormProps) {
  const [form, setForm] = useState<FormState>(() => initialState(job));
  const [error, setError] = useState('');

  const updateField = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'title' && typeof value === 'string' && (!prev.slug || prev.slug === slugify(prev.title))) {
        next.slug = slugify(value);
      }
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      await onSubmit({
        title: form.title,
        slug: form.slug,
        department: form.department || null,
        location: form.location || null,
        employmentType: form.employmentType || null,
        workArrangement: form.workArrangement as JobInput['workArrangement'],
        summary: form.summary,
        description: form.description,
        responsibilities: fromLines(form.responsibilities),
        qualifications: fromLines(form.qualifications),
        requirements: fromLines(form.requirements),
        benefits: fromLines(form.benefits),
        closingDate: form.closingDate || null,
        isPublished: form.isPublished,
      });
    } catch (err) {
      const apiError = err as { data?: { error?: string } };
      setError(apiError.data?.error || 'Could not save job post');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <Link href="/admin/dashboard/jobs" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{title}</h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-6">
          {error && <div className="rounded-2xl bg-red-50 text-red-700 px-4 py-3 text-sm font-semibold">{error}</div>}
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Job Title</Label>
            <Input required value={form.title} onChange={(e) => updateField('title', e.target.value)} className="rounded-xl border-slate-200 h-12 text-lg font-bold" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Slug</Label>
            <Input required value={form.slug} onChange={(e) => updateField('slug', slugify(e.target.value))} className="rounded-xl border-slate-200 h-10 bg-slate-50 font-mono text-sm" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Department</Label>
              <Input value={form.department} onChange={(e) => updateField('department', e.target.value)} className="rounded-xl border-slate-200" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Location</Label>
              <Input value={form.location} onChange={(e) => updateField('location', e.target.value)} className="rounded-xl border-slate-200" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Employment Type</Label>
              <Input value={form.employmentType} onChange={(e) => updateField('employmentType', e.target.value)} placeholder="Full-time" className="rounded-xl border-slate-200" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Work Arrangement</Label>
              <Select value={form.workArrangement} onValueChange={(value) => updateField('workArrangement', value)}>
                <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ONSITE">Onsite</SelectItem>
                  <SelectItem value="REMOTE">Remote</SelectItem>
                  <SelectItem value="HYBRID">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Summary</Label>
            <Textarea required value={form.summary} onChange={(e) => updateField('summary', e.target.value)} rows={4} className="rounded-xl border-slate-200 resize-none" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Description</Label>
            <Textarea required value={form.description} onChange={(e) => updateField('description', e.target.value)} rows={8} className="rounded-xl border-slate-200" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextareaBlock label="Responsibilities" value={form.responsibilities} onChange={(value) => updateField('responsibilities', value)} />
            <TextareaBlock label="Qualifications" value={form.qualifications} onChange={(value) => updateField('qualifications', value)} />
            <TextareaBlock label="Requirements" value={form.requirements} onChange={(value) => updateField('requirements', value)} />
            <TextareaBlock label="Benefits" value={form.benefits} onChange={(value) => updateField('benefits', value)} />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 space-y-6 sticky top-6">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Closing Date</Label>
              <Input type="date" value={form.closingDate} onChange={(e) => updateField('closingDate', e.target.value)} className="rounded-xl border-slate-200" />
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <p className="text-xs font-black text-slate-700 uppercase">Publish Status</p>
                <p className="text-[10px] text-slate-400">Visible on Careers?</p>
              </div>
              <Switch checked={form.isPublished} onCheckedChange={(checked) => updateField('isPublished', checked)} />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs h-14 rounded-2xl shadow-xl shadow-red-600/20">
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {submitLabel}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}

function TextareaBlock({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">{label}</Label>
      <Textarea value={value} onChange={(e) => onChange(e.target.value)} rows={7} placeholder="One item per line" className="rounded-xl border-slate-200" />
    </div>
  );
}


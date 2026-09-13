'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Briefcase, Calendar, CheckCircle2, Loader2, MapPin, Monitor, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApplyForJobMutation, useGetJobBySlugQuery } from '@/store/services/jobsService';
import type { ApplicationInput } from '@/store/services/jobsService';

const formatArrangement = (value?: string) => value ? value.charAt(0) + value.slice(1).toLowerCase() : 'Onsite';

const emptyApplication: ApplicationInput = {
  fullName: '',
  email: '',
  phone: '',
  currentRole: '',
  yearsOfExperience: '',
  portfolioUrl: '',
  linkedInUrl: '',
  coverLetter: '',
};

export default function JobDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: job, isLoading, isError } = useGetJobBySlugQuery(slug, { skip: !slug });
  const [applyForJob, { isLoading: submitting }] = useApplyForJobMutation();
  const [form, setForm] = useState<ApplicationInput>(emptyApplication);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateField = (key: keyof ApplicationInput, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!job) return;
    setError('');
    try {
      if (!resumeFile) {
        setError('Please upload your CV or resume.');
        return;
      }
      const body = new FormData();
      Object.entries(form).forEach(([key, value]) => body.append(key, value || ''));
      body.append('resume', resumeFile);
      await applyForJob({ jobId: job.id, body }).unwrap();
      setSubmitted(true);
      setForm(emptyApplication);
      setResumeFile(null);
    } catch (err) {
      const apiError = err as { data?: { error?: string; errors?: Record<string, string> } };
      setError(apiError.data?.error || Object.values(apiError.data?.errors || {})[0] || 'Could not submit application');
    }
  };

  if (isLoading) {
    return <main className="min-h-screen bg-slate-50 pt-28 flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-red-600" /></main>;
  }

  if (isError || !job) {
    return (
      <main className="min-h-screen bg-slate-50 pt-28 flex items-center justify-center text-center px-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-3">Job Not Found</h1>
          <p className="text-slate-500 mb-6">This vacancy is no longer available.</p>
          <Link href="/careers" className="text-red-600 font-bold">Back to Careers</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pt-28">
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <Link href="/careers" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-bold mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Careers
          </Link>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-4xl">{job.title}</h1>
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-white/70">
            {job.department && <span className="inline-flex items-center gap-2"><Briefcase className="w-4 h-4 text-red-400" />{job.department}</span>}
            {job.location && <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-red-400" />{job.location}</span>}
            <span className="inline-flex items-center gap-2"><Monitor className="w-4 h-4 text-red-400" />{formatArrangement(job.workArrangement)}</span>
            {job.closingDate && <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4 text-red-400" />Closes {new Date(job.closingDate).toLocaleDateString()}</span>}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2 space-y-10">
          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
            <p className="text-lg leading-8 text-slate-700">{job.summary}</p>
            <div className="mt-8 whitespace-pre-line text-slate-700 leading-8">{job.description}</div>
          </div>
          <ListSection title="Key Responsibilities" items={job.responsibilities} />
          <ListSection title="Qualifications" items={job.qualifications} />
          <ListSection title="Requirements" items={job.requirements} />
          <ListSection title="Benefits" items={job.benefits} />
        </article>

        <aside className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm h-fit lg:sticky lg:top-28">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
              <h2 className="text-xl font-black text-slate-900">Application Submitted</h2>
              <p className="text-slate-500 mt-2">Thank you. The recruitment team will review your application.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-slate-900">Apply for this role</h2>
                <p className="text-sm text-slate-500 mt-1">Share your details and CV link.</p>
              </div>
              {error && <div className="rounded-2xl bg-red-50 text-red-700 px-4 py-3 text-sm font-semibold">{error}</div>}
              <Field label="Full Name" required value={form.fullName || ''} onChange={(value) => updateField('fullName', value)} />
              <Field label="Email" type="email" required value={form.email || ''} onChange={(value) => updateField('email', value)} />
              <Field label="Phone" value={form.phone || ''} onChange={(value) => updateField('phone', value)} />
              <Field label="Current Role" value={form.currentRole || ''} onChange={(value) => updateField('currentRole', value)} />
              <Field label="Years of Experience" value={form.yearsOfExperience || ''} onChange={(value) => updateField('yearsOfExperience', value)} />
              <Field label="Portfolio URL" type="url" value={form.portfolioUrl || ''} onChange={(value) => updateField('portfolioUrl', value)} />
              <Field label="LinkedIn URL" type="url" value={form.linkedInUrl || ''} onChange={(value) => updateField('linkedInUrl', value)} />
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-500">CV/Resume File</Label>
                <Input
                  type="file"
                  required
                  accept=".pdf,application/pdf"
                  onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
                  className="rounded-xl border-slate-200 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1 file:text-xs file:font-bold file:text-slate-700"
                />
                <p className="text-xs text-slate-400">PDF only. Maximum 5MB.</p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-500">Cover Letter</Label>
                <Textarea required minLength={40} rows={7} value={form.coverLetter || ''} onChange={(e) => updateField('coverLetter', e.target.value)} className="rounded-xl border-slate-200" />
              </div>
              <Button disabled={submitting} className="w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl h-12 font-black uppercase tracking-widest text-xs">
                {submitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                Submit Application
              </Button>
            </form>
          )}
        </aside>
      </section>
    </main>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
      <h2 className="text-xl font-black text-slate-900 mb-5">{title}</h2>
      <ul className="space-y-3 text-slate-700 leading-7">
        {items.map((item) => <li key={item} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />{item}</li>)}
      </ul>
    </section>
  );
}

function Field({ label, value, onChange, type = 'text', required }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-black uppercase tracking-widest text-slate-500">{label}</Label>
      <Input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl border-slate-200" />
    </div>
  );
}


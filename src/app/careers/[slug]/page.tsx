'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Briefcase, Calendar, CheckCircle2, Loader2, MapPin, Monitor, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApplyForJobMutation, useGetJobBySlugQuery } from '@/store/services/jobsService';
import type { ApplicationInput } from '@/store/services/jobsService';
import { applicationResponseIssue, checkApplication, COVER_LETTER_MAX, type FieldName, type FormErrors } from '@/lib/jobApplicationValidation';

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
  const { data: job, isLoading, isError, error: jobError, refetch } = useGetJobBySlugQuery(slug, { skip: !slug });
  const [applyForJob, { isLoading: submitting }] = useApplyForJobMutation();
  const [form, setForm] = useState<ApplicationInput>(emptyApplication);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<{ email: string; confirmationSent: boolean } | null>(null);
  const [optionalOpen, setOptionalOpen] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formMessage, setFormMessage] = useState('');
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  const updateField = (key: keyof ApplicationInput, value: string) => {
    const next = { ...form, [key]: value };
    setForm(next);
    setFormMessage('');
    if (errors[key]) setErrors(previous => ({ ...previous, [key]: checkApplication(next, resumeFile)[key] }));
  };
  const showError = (message: string, fields: FormErrors = {}) => {
    setErrors(fields);
    if (fields.phone || fields.currentRole || fields.yearsOfExperience || fields.portfolioUrl || fields.linkedInUrl) setOptionalOpen(true);
    setFormMessage(message);
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!job || sending.current) return;
    const fieldErrors = checkApplication(form, resumeFile);
    if (Object.keys(fieldErrors).length) {
      showError('Check the highlighted fields before submitting.', fieldErrors);
      return;
    }
    if (!resumeFile) return;
    setErrors({});
    setFormMessage('');
    sending.current = true;
    try {
      const body = new FormData();
      Object.entries(form).forEach(([key, value]) => body.append(key, value?.trim() || ''));
      const upload = resumeFile.type ? resumeFile : new File([resumeFile], resumeFile.name, { type: 'application/pdf' });
      body.append('resume', upload);
      const result = await applyForJob({ jobId: job.id, body }).unwrap();
      setSubmitted({ email: form.email.trim(), confirmationSent: result.mail?.applicant?.sent === true });
      setForm(emptyApplication);
      setResumeFile(null);
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (error) {
      const issue = applicationResponseIssue(error);
      showError(issue.message, issue.fields);
    } finally { sending.current = false; }
  };

  function field(key: Exclude<FieldName, 'resume' | 'coverLetter'>, label: string, props: { type?: string; required?: boolean; autoComplete?: string; maxLength?: number } = {}) {
    return <Field name={key} label={label} value={form[key] || ''} error={errors[key]} onChange={value => updateField(key, value)} {...props} />;
  }

  if (isLoading) {
    return <main className="min-h-screen bg-slate-50 pt-28 flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-red-600" /></main>;
  }

  if (isError || !job) {
    const notFound = (jobError as { status?: number } | undefined)?.status === 404;
    return (
      <main className="min-h-screen bg-slate-50 pt-28 flex items-center justify-center text-center px-6">
        <div>
          <h1 className="mb-3 text-3xl font-bold text-slate-950">{notFound ? 'Vacancy not found' : 'We couldn’t load this vacancy'}</h1>
          <p className="mb-6 text-slate-600">{notFound ? 'This vacancy may no longer be available.' : 'Check your connection or try again in a moment.'}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {!notFound && <Button type="button" onClick={() => refetch()}>Try again</Button>}
            <Link href="/careers" className="font-semibold text-red-700 underline">Back to careers</Link>
          </div>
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
          <a href="#job-application" className="mt-7 inline-flex min-h-11 items-center rounded-lg bg-white px-5 text-sm font-bold text-slate-950 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Go to application</a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-12">
        <article className="min-w-0 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm sm:p-7">
            <p className="text-lg leading-8 text-slate-700">{job.summary}</p>
            <div className="mt-8 whitespace-pre-line text-slate-700 leading-8">{job.description}</div>
          </div>
          <ListSection title="Key Responsibilities" items={job.responsibilities} />
          <ListSection title="Qualifications" items={job.qualifications} />
          <ListSection title="Requirements" items={job.requirements} />
          <ListSection title="Benefits" items={job.benefits} />
        </article>

        <aside id="job-application" aria-labelledby="job-application-title" className="min-w-0 scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          {submitted ? (
            <div ref={successRef} tabIndex={-1} className="rounded-lg py-7 text-center focus:outline-none">
              <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" aria-hidden />
              <h2 id="job-application-title" className="text-xl font-bold text-slate-950">Application submitted</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">The recruitment team will review your application.</p>
              {submitted.confirmationSent && <p className="mt-2 break-all text-sm text-slate-600">A confirmation email was sent to {submitted.email}.</p>}
              <Link href="/careers" className="mt-5 inline-block font-semibold text-red-700 underline">Browse all jobs</Link>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 id="job-application-title" className="text-2xl font-bold tracking-tight text-slate-950">Apply for this role</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">Tell us about yourself and upload your CV. Fields marked with an asterisk (*) are required.</p>
              </div>
              {formMessage && <div ref={summaryRef} role="alert" tabIndex={-1} className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 focus:outline-2 focus:outline-red-700">
                <p className="font-semibold">{formMessage}</p>
                {Object.entries(errors).some(([, detail]) => detail) && <ul className="mt-2 list-disc space-y-1 pl-5">
                  {Object.entries(errors).map(([name, detail]) => detail && <li key={name}><a className="underline" href={'#job-field-' + name}>{detail}</a></li>)}
                </ul>}
              </div>}
              <fieldset disabled={submitting} className="min-w-0 space-y-5 disabled:opacity-70">
                <div className="space-y-3">
                  <h3 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">Contact details</h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {field('fullName', 'Full name', { required: true, autoComplete: 'name', maxLength: 150 })}
                    {field('email', 'Email address', { type: 'email', required: true, autoComplete: 'email', maxLength: 254 })}
                  </div>
                  {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', maxLength: 35 })}
                </div>
                <details open={optionalOpen} onToggle={event => setOptionalOpen(event.currentTarget.open)} className="rounded-xl border border-slate-200 p-4">
                  <summary className="cursor-pointer rounded text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-red-700">Professional details (optional)</summary>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {field('currentRole', 'Current role', { maxLength: 150 })}
                    {field('yearsOfExperience', 'Years of experience', { maxLength: 30 })}
                    {field('portfolioUrl', 'Portfolio URL', { type: 'url', maxLength: 1000 })}
                    {field('linkedInUrl', 'LinkedIn URL', { type: 'url', maxLength: 1000 })}
                  </div>
                </details>
                <div className="space-y-3">
                  <h3 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">CV and cover letter</h3>
                  <div className="space-y-1.5">
                    <Label htmlFor="job-field-resume">CV (PDF) *</Label>
                    <Input id="job-field-resume" name="resume" type="file" required accept=".pdf,application/pdf"
                      aria-invalid={Boolean(errors.resume)} aria-describedby={errors.resume ? 'job-resume-hint job-error-resume' : 'job-resume-hint'}
                      onChange={event => {
                        const file = event.target.files?.[0] || null;
                        setResumeFile(file);
                        setFormMessage('');
                        setErrors(previous => ({ ...previous, resume: checkApplication(form, file).resume }));
                      }}
                      className="h-auto min-h-11 rounded-lg border-slate-300 p-2 aria-invalid:border-red-600" />
                    <p id="job-resume-hint" className="text-xs text-slate-600">Upload a PDF up to 5 MB.</p>
                    <FieldError name="resume" error={errors.resume} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="job-field-coverLetter">Cover letter *</Label>
                    <Textarea id="job-field-coverLetter" name="coverLetter" required rows={6} maxLength={COVER_LETTER_MAX}
                      value={form.coverLetter || ''} onChange={event => updateField('coverLetter', event.target.value)}
                      aria-invalid={Boolean(errors.coverLetter)} aria-describedby={errors.coverLetter ? 'job-letter-hint job-error-coverLetter' : 'job-letter-hint'}
                      className="rounded-lg border-slate-300 aria-invalid:border-red-600" />
                    <div className="flex flex-wrap justify-between gap-1 text-xs text-slate-600">
                      <p id="job-letter-hint">40 to 5,000 characters.</p><span>{form.coverLetter.length.toLocaleString()} / 5,000</span>
                    </div>
                    <FieldError name="coverLetter" error={errors.coverLetter} />
                  </div>
                </div>
                <Button type="submit" disabled={submitting} aria-busy={submitting} className="h-12 w-full rounded-lg bg-red-700 font-semibold text-white hover:bg-red-800">
                  {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> : <Send className="mr-2 h-4 w-4" aria-hidden />}
                  {submitting ? 'Submitting…' : 'Submit application'}
                </Button>
              </fieldset>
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
    <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-black text-slate-900 mb-5">{title}</h2>
      <ul className="space-y-3 text-slate-700 leading-7">
        {items.map((item) => <li key={item} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />{item}</li>)}
      </ul>
    </section>
  );
}

function FieldError({ name, error }: { name: FieldName; error?: string }) {
  return error ? <p id={'job-error-' + name} className="text-sm text-red-700">{error}</p> : null;
}

function Field({ name, label, value, onChange, type = 'text', autoComplete, maxLength, required, error }: {
  name: FieldName; label: string; value: string; onChange: (value: string) => void; type?: string;
  autoComplete?: string; maxLength?: number; required?: boolean; error?: string;
}) {
  const id = 'job-field-' + name;
  return (
    <div className="min-w-0 space-y-1.5">
      <Label htmlFor={id}>{label}{required && ' *'}</Label>
      <Input id={id} name={name} type={type} autoComplete={autoComplete} maxLength={maxLength} required={required}
        value={value} onChange={event => onChange(event.target.value)} aria-invalid={Boolean(error)}
        aria-describedby={error ? 'job-error-' + name : undefined}
        className="min-h-11 rounded-lg border-slate-300 aria-invalid:border-red-600" />
      <FieldError name={name} error={error} />
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Bookmark, ExternalLink, Loader2, MailCheck, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetJobApplicationByIdQuery, useSetJobApplicationSavedMutation, useUpdateJobApplicationStatusMutation } from '@/store/services/jobsService';
import type { ApplicationStatus } from '@/store/services/jobsService';
import { resolveImageUrl } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import DeleteJobApplicationButton from '@/components/admin/DeleteJobApplicationButton';

export default function JobApplicationReviewPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: application, isLoading, isError, refetch } = useGetJobApplicationByIdQuery(id, { skip: !id });
  const [updateStatus, { isLoading: saving }] = useUpdateJobApplicationStatusMutation();
  const [setSaved, { isLoading: savingCandidate }] = useSetJobApplicationSavedMutation();
  const [status, setStatus] = useState<ApplicationStatus>('SUBMITTED');
  const [adminNotes, setAdminNotes] = useState('');
  const [interviewLink, setInterviewLink] = useState('');
  const [nextStepInstructions, setNextStepInstructions] = useState('');
  const [message, setMessage] = useState('');
  const [downloadingCv, setDownloadingCv] = useState(false);
  const [cvError, setCvError] = useState('');
  const token = useAppSelector(state => state.auth.token);


  useEffect(() => {
    if (!application) return;
    setStatus(application.status);
    setAdminNotes(application.adminNotes || '');
    setInterviewLink(application.interviewLink || '');
    setNextStepInstructions(application.nextStepInstructions || '');
  }, [application]);

  const handleSave = async (sendEmail: boolean) => {
    if (!application) return;
    setMessage('');
    try {
      const result = await updateStatus({ id: application.id, status, adminNotes, interviewLink, nextStepInstructions, sendEmail }).unwrap();
      setMessage(sendEmail ? (result.mail.sent ? 'Status saved and email sent.' : 'Status saved. Email not sent: ' + (result.mail.reason || 'mail unavailable')) : 'Status saved without sending email.');
    } catch {
      setMessage('Could not save this application. Please try again.');
    }
  };

  async function downloadCv() {
    if (!token || !application || downloadingCv) return;
    setCvError('');
    setDownloadingCv(true);
    try {
      const base = (process.env.NEXT_PUBLIC_API_URL || '/api').replace(/\/+$/, '');
      const response = await fetch(base + '/jobs/admin/applications/' + encodeURIComponent(application.id) + '/resume', {
        headers: { Authorization: 'Bearer ' + token },
        redirect: 'error',
        cache: 'no-store',
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(typeof body?.error === 'string' ? body.error : 'The CV could not be downloaded.');
      }
      if (!response.headers.get('content-type')?.startsWith('application/pdf')) {
        throw new Error('The server did not return a PDF.');
      }
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'candidate-cv.pdf';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setCvError(err instanceof Error ? err.message : 'The CV could not be downloaded.');
    } finally {
      setDownloadingCv(false);
    }
  }

  const handleSavedCandidate = async () => {
    if (!application) return;
    setMessage('');
    try {
      await setSaved({ id: application.id, saved: !application.isSaved }).unwrap();
      setMessage(application.isSaved ? 'Candidate removed from saved.' : 'Candidate saved for later review.');
    } catch {
      setMessage('Could not update the saved candidate. Please try again.');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-24"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>;
  }

  if (isError || !application) {
    return <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center text-slate-600">Application could not be loaded. <Button type="button" variant="outline" onClick={() => refetch()}>Retry</Button></div>;
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-12">
      <Link href="/admin/dashboard/jobs" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-red-600">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <section className="min-w-0 space-y-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-red-600">{application.job?.title}</p>
              <h1 className="mt-2 break-words text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{application.fullName}</h1>
              <p className="break-all text-slate-600">{application.email}{application.phone ? ' / ' + application.phone : ''}</p>
            </div>
            <Button type="button" variant="outline" disabled={savingCandidate} aria-pressed={application.isSaved} onClick={handleSavedCandidate} className={application.isSaved ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100' : ''}>
              <Bookmark className={'mr-2 h-4 w-4 ' + (application.isSaved ? 'fill-current' : '')} />
              {savingCandidate ? 'Saving...' : application.isSaved ? 'Saved for later' : 'Save candidate'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <Info label="Current Role" value={application.currentRole} />
            <Info label="Experience" value={application.yearsOfExperience} />
            <Info label="Portfolio" value={application.portfolioUrl} link />
            <Info label="LinkedIn" value={application.linkedInUrl} link />
            <div>
              <p className="mb-1 text-slate-500">Resume</p>
              {application.resumeUrl ? <Button type="button" variant="outline" onClick={downloadCv} disabled={!token || downloadingCv}>
                {downloadingCv ? 'Downloading CV…' : 'Download CV'}
              </Button> : <p className="text-sm text-slate-500">No CV available</p>}
              {cvError && <p role="alert" className="mt-2 text-sm text-red-700">{cvError}</p>}
            </div>
          </div>

          {(application.submissionIp || application.submissionUserAgent) && (
            <details className="rounded-2xl border border-slate-200 p-4 text-sm">
              <summary className="cursor-pointer font-semibold text-slate-700">Submission security details</summary>
              <dl className="mt-3 space-y-3 break-all text-slate-600">
                {application.submissionIp && <div><dt className="font-semibold">Source IP</dt><dd>{application.submissionIp}</dd></div>}
                {application.submissionUserAgent && <div><dt className="font-semibold">Reported browser details</dt><dd>{application.submissionUserAgent}</dd></div>}
              </dl>
              <p className="mt-3 text-xs text-slate-500">These details describe the request and do not verify the applicant’s identity.</p>
            </details>
          )}

          <div>
            <h2 className="mb-3 text-sm font-semibold text-slate-700">Cover letter</h2>
            <div className="rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-700 whitespace-pre-line">{application.coverLetter}</div>
          </div>
        </section>

        <aside className="h-fit min-w-0 space-y-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Application Status</Label>
            <Select value={status} onValueChange={(value) => setStatus(value as ApplicationStatus)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="SUBMITTED">Submitted</SelectItem>
                <SelectItem value="REVIEWING">Reviewing</SelectItem>
                <SelectItem value="APPROVED">Proceed</SelectItem>
                <SelectItem value="REJECTED">Reject</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Google Calendar Booking Link</Label>
            <Input value={interviewLink} onChange={(e) => setInterviewLink(e.target.value)} placeholder="https://calendar.app.google/..." className="rounded-xl border-slate-200" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Next Step Instructions</Label>
            <Textarea value={nextStepInstructions} onChange={(e) => setNextStepInstructions(e.target.value)} rows={5} className="rounded-xl border-slate-200" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Internal Notes</Label>
            <Textarea value={adminNotes} onChange={(e) => setAdminNotes(e.target.value)} rows={5} className="rounded-xl border-slate-200" />
          </div>
          {message && <p role="status" className="rounded-2xl bg-slate-50 p-3 text-xs font-bold text-slate-600">{message}</p>}
          <div className="space-y-3">
            <Button onClick={() => handleSave(true)} disabled={saving} className="w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl h-12 font-black uppercase tracking-widest text-xs">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MailCheck className="w-4 h-4 mr-2" />}
              Save and Email
            </Button>
            <Button onClick={() => handleSave(false)} disabled={saving} variant="outline" className="w-full rounded-2xl h-12 font-black uppercase tracking-widest text-xs">
              <Save className="w-4 h-4 mr-2" /> Save Only
            </Button>
          </div>
          <DeleteJobApplicationButton id={application.id} />
        </aside>
      </div>
    </div>
  );
}

function Info({ label, value, link }: { label: string; value?: string | null; link?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-100 p-4">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</p>
      {value ? (
        link ? <a href={resolveImageUrl(value)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-red-600 break-all">Open <ExternalLink className="w-3 h-3" /></a> : <p className="text-sm font-bold text-slate-800">{value}</p>
      ) : <p className="text-sm text-slate-300">Not provided</p>}
    </div>
  );
}


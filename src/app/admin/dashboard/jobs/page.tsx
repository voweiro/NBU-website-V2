'use client';

import AdminPageHeader, { adminPrimaryAction } from '@/components/admin/AdminPageHeader';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Briefcase, Calendar, FileText, Loader2, Mail, Monitor, Pencil, Plus, Search, Trash2, User, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Pagination from '@/components/ui/pagination';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import { useDeleteJobMutation, useGetAllJobsQuery, useGetJobApplicationsQuery, useSetJobApplicationSavedMutation } from '@/store/services/jobsService';

const APPLICATIONS_PER_PAGE = 15;
const fieldClass = 'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600';

const formatArrangement = (value?: string) => value ? value.charAt(0) + value.slice(1).toLowerCase() : 'Onsite';

const statusStyles: Record<string, string> = {
  SUBMITTED: 'bg-blue-50 text-blue-700',
  REVIEWING: 'bg-amber-50 text-amber-700',
  APPROVED: 'bg-emerald-50 text-emerald-700',
  REJECTED: 'bg-red-50 text-red-700',
};

export default function JobsAdminPage() {
  const { data: jobs, isLoading, isError: jobsError, refetch: refetchJobs } = useGetAllJobsQuery();
  const { data: applications, isLoading: loadingApplications, isError: applicationsError, refetch: refetchApplications } = useGetJobApplicationsQuery();
  const [deleteJob, { isLoading: deleting }] = useDeleteJobMutation();
  const [setSaved] = useSetJobApplicationSavedMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [search, setSearch] = useState('');
  const [jobId, setJobId] = useState('all');
  const [employmentType, setEmploymentType] = useState('all');
  const [workArrangement, setWorkArrangement] = useState('all');
  const [status, setStatus] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [applicationsPage, setApplicationsPage] = useState(1);

  const jobsById = useMemo(() => new Map((jobs || []).map(job => [job.id, job])), [jobs]);
  const employmentTypes = useMemo(() => Array.from(new Set((jobs || []).map(job => job.employmentType?.trim()).filter((value): value is string => Boolean(value)))).sort(), [jobs]);
  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (applications || []).filter(application => {
      const job = jobsById.get(application.jobId);
      return (jobId === 'all' || application.jobId === jobId)
        && (employmentType === 'all' || job?.employmentType === employmentType)
        && (workArrangement === 'all' || job?.workArrangement === workArrangement)
        && (status === 'all' || application.status === status)
        && (!savedOnly || application.isSaved)
        && (!query || [application.fullName, application.email, application.job?.title, job?.title].some(value => value?.toLowerCase().includes(query)));
    });
  }, [applications, jobsById, search, jobId, employmentType, workArrangement, status, savedOnly]);
  const totalApplications = filteredApplications.length;
  const paginatedApplications = useMemo(() => {
    const start = (applicationsPage - 1) * APPLICATIONS_PER_PAGE;
    return filteredApplications.slice(start, start + APPLICATIONS_PER_PAGE);
  }, [filteredApplications, applicationsPage]);
  const savedCount = applications?.filter(application => application.isSaved).length ?? 0;
  const activeFilters = Boolean(search.trim() || jobId !== 'all' || employmentType !== 'all' || workArrangement !== 'all' || status !== 'all' || savedOnly);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(totalApplications / APPLICATIONS_PER_PAGE));
    if (applicationsPage > totalPages) setApplicationsPage(totalPages);
  }, [applicationsPage, totalApplications]);

  const changeFilter = (update: () => void) => { update(); setApplicationsPage(1); setFeedback(''); };
  const clearFilters = () => {
    setSearch(''); setJobId('all'); setEmploymentType('all'); setWorkArrangement('all'); setStatus('all'); setSavedOnly(false); setApplicationsPage(1);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await deleteJob(deleteId).unwrap(); setDeleteId(null); }
    catch { setFeedback('Could not delete the job post. Please try again.'); }
  };

  const toggleSaved = async (id: string, saved: boolean) => {
    setFeedback(''); setSavingId(id);
    try { await setSaved({ id, saved }).unwrap(); setFeedback(saved ? 'Candidate saved for later review.' : 'Candidate removed from saved.'); }
    catch { setFeedback('Could not update the saved candidate. Please try again.'); }
    finally { setSavingId(null); }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <AdminPageHeader title="Jobs & Applications" description="Manage vacancies, review applications, and save candidates for later.">
        <Link href="/admin/dashboard/jobs/create">
          <Button className={adminPrimaryAction}>
            <Plus className="w-4 h-4 mr-2" /> Create Job
          </Button>
        </Link>
      </AdminPageHeader>

      <section aria-label="Recruitment overview" className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Job posts</p><p className="mt-1 text-2xl font-black text-slate-900">{isLoading ? '…' : jobsError ? 'Unavailable' : jobs?.length ?? 0}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Applications</p><p className="mt-1 text-2xl font-black text-slate-900">{loadingApplications ? '…' : applicationsError ? 'Unavailable' : applications?.length ?? 0}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Saved candidates</p><p className="mt-1 text-2xl font-black text-slate-900">{loadingApplications ? '…' : applicationsError ? 'Unavailable' : savedCount}</p></div>
      </section>

      <section aria-labelledby="job-posts-title" className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <h2 id="job-posts-title" className="border-b border-slate-100 px-6 py-5 text-lg font-bold text-slate-900">Job posts</h2>
        {isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>
        ) : jobsError ? (
          <div className="p-8 text-center text-slate-600">Jobs could not be loaded. <Button type="button" variant="outline" onClick={() => refetchJobs()}>Retry</Button></div>
        ) : !jobs?.length ? (
          <div className="p-16 text-center">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No job posts yet</h3>
            <p className="text-slate-400 mb-6">Create the first role and start receiving applications.</p>
            <Link href="/admin/dashboard/jobs/create"><Button>Create Job</Button></Link>
          </div>
        ) : (
          <div className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-red-700" tabIndex={0} role="region" aria-label="Job posts table"><Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="pl-6 py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Role</TableHead>
                <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Closing</TableHead>
                <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
                <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Work Mode</TableHead>
                <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Applications</TableHead>
                <TableHead className="pr-6 py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id} className="group border-slate-50 hover:bg-slate-50/50">
                  <TableCell className="pl-6 py-5">
                    <div className="font-bold text-slate-900">{job.title}</div>
                    <div className="text-xs text-slate-400">{[job.department, job.location, job.employmentType].filter(Boolean).join(' / ') || 'No metadata'}</div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {job.closingDate ? new Date(job.closingDate).toLocaleDateString() : 'Open'}
                  </TableCell>
                  <TableCell>
                    <Badge className={job.isPublished ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}>
                      {job.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </Badge>
                  </TableCell>
                  <TableCell><span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500"><Monitor className="w-3.5 h-3.5" />{formatArrangement(job.workArrangement)}</span></TableCell>
                  <TableCell className="text-sm font-bold text-slate-700">{job._count?.applications ?? 0}</TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex justify-end gap-1">
                      <Link href={'/admin/dashboard/jobs/edit/' + job.id}>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl"><Pencil className="w-3.5 h-3.5 text-slate-500" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(job.id)} className="h-9 w-9 rounded-xl hover:bg-red-50"><Trash2 className="w-3.5 h-3.5 text-red-400" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table></div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="candidates-title" className="text-xl font-bold text-slate-900">Candidates</h2>
          <p className="text-sm text-slate-500">Showing {totalApplications} of {applications?.length ?? 0} applications</p>
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-1 text-sm font-semibold text-slate-700"><span>Search candidates</span><span className="relative block"><Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-slate-400" /><input type="search" value={search} onChange={event => changeFilter(() => setSearch(event.target.value))} placeholder="Name, email or role" className={fieldClass + ' pl-10'} /></span></label>
            <label className="space-y-1 text-sm font-semibold text-slate-700"><span>Job / role</span><select value={jobId} onChange={event => changeFilter(() => setJobId(event.target.value))} className={fieldClass}><option value="all">All roles</option>{jobs?.map(job => <option key={job.id} value={job.id}>{job.title}</option>)}</select></label>
            <label className="space-y-1 text-sm font-semibold text-slate-700"><span>Employment type</span><select value={employmentType} onChange={event => changeFilter(() => setEmploymentType(event.target.value))} className={fieldClass}><option value="all">All types</option>{employmentTypes.map(type => <option key={type} value={type}>{type}</option>)}</select></label>
            <label className="space-y-1 text-sm font-semibold text-slate-700"><span>Work arrangement</span><select value={workArrangement} onChange={event => changeFilter(() => setWorkArrangement(event.target.value))} className={fieldClass}><option value="all">All arrangements</option><option value="ONSITE">Onsite</option><option value="REMOTE">Remote</option><option value="HYBRID">Hybrid</option></select></label>
            <label className="space-y-1 text-sm font-semibold text-slate-700"><span>Review status</span><select value={status} onChange={event => changeFilter(() => setStatus(event.target.value))} className={fieldClass}><option value="all">All statuses</option><option value="SUBMITTED">Submitted</option><option value="REVIEWING">Reviewing</option><option value="APPROVED">Proceeding</option><option value="REJECTED">Rejected</option></select></label>
            <div className="flex items-end gap-2"><label className="flex h-11 flex-1 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700"><input type="checkbox" checked={savedOnly} onChange={event => changeFilter(() => setSavedOnly(event.target.checked))} className="h-4 w-4 accent-red-600" />Saved only ({savedCount})</label>{activeFilters && <button type="button" onClick={clearFilters} className="flex h-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"><X className="h-4 w-4" />Clear</button>}</div>
          </div>
          <p className="text-xs text-slate-500">Saving a candidate bookmarks them for later review. It does not change their status or send an email.</p>
        </div>
        {feedback && <p role="status" className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700">{feedback}</p>}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          {loadingApplications ? (
            <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-red-600" /></div>
          ) : applicationsError ? (
            <div className="p-8 text-center text-slate-600">Applications could not be loaded. <Button type="button" variant="outline" onClick={() => refetchApplications()}>Retry</Button></div>
          ) : !applications?.length ? (
            <div className="p-12 text-center text-slate-400"><FileText className="w-10 h-10 mx-auto mb-3 text-slate-300" />No applications yet.</div>
          ) : !totalApplications ? (
            <div className="p-12 text-center text-slate-500"><Search className="mx-auto mb-3 h-10 w-10 text-slate-300" /><p>No candidates match these filters.</p><button type="button" onClick={clearFilters} className="mt-3 font-semibold text-red-600 underline">Clear filters</button></div>
          ) : (
            <>
              <div className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-red-700" tabIndex={0} role="region" aria-label="Candidates table"><Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="pl-6 py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Applicant</TableHead>
                  <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Role</TableHead>
                  <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
                  <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Applied</TableHead>
                  <TableHead className="pr-6 py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest text-right">Review</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedApplications.map((application) => (
                  <TableRow key={application.id} className="border-slate-50 hover:bg-slate-50/50">
                    <TableCell className="pl-6 py-5">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-2 font-bold text-slate-900"><User className="w-4 h-4 text-slate-300" />{application.fullName}</span>
                        <span className="flex items-center gap-2 text-xs text-slate-400"><Mail className="w-3 h-3" />{application.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-slate-600">{application.job?.title || 'Job post'}</TableCell>
                    <TableCell><Badge className={statusStyles[application.status]}>{application.status === 'APPROVED' ? 'PROCEEDING' : application.status}</Badge></TableCell>
                    <TableCell className="text-sm text-slate-500">{new Date(application.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <button type="button" disabled={savingId !== null} aria-label={(application.isSaved ? 'Remove saved ' : 'Save ') + application.fullName} aria-pressed={Boolean(application.isSaved)} onClick={() => toggleSaved(application.id, !application.isSaved)} className={'inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-xs font-semibold disabled:opacity-50 ' + (application.isSaved ? 'border-red-200 bg-red-50 text-red-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50')}><Bookmark className={'h-4 w-4 ' + (application.isSaved ? 'fill-current' : '')} />{savingId === application.id ? 'Saving...' : application.isSaved ? 'Saved' : 'Save'}</button>
                        <Link href={'/admin/dashboard/jobs/applications/' + application.id} className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Calendar className="h-4 w-4" />Review</Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table></div>
              <Pagination
                page={applicationsPage}
                totalItems={totalApplications}
                pageSize={APPLICATIONS_PER_PAGE}
                onPageChange={setApplicationsPage}
                itemLabel="candidates"
              />
            </>
          )}
        </div>
      </section>

      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        itemName={jobs?.find((job) => job.id === deleteId)?.title || 'this job post'}
        isLoading={deleting}
      />
    </div>
  );
}


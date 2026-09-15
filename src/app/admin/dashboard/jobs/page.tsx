'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Briefcase, Calendar, FileText, Loader2, Mail, Monitor, Pencil, Plus, Trash2, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Pagination from '@/components/ui/pagination';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import { useDeleteJobMutation, useGetAllJobsQuery, useGetJobApplicationsQuery } from '@/store/services/jobsService';

const APPLICATIONS_PER_PAGE = 15;

const formatArrangement = (value?: string) => value ? value.charAt(0) + value.slice(1).toLowerCase() : 'Onsite';

const statusStyles: Record<string, string> = {
  SUBMITTED: 'bg-blue-50 text-blue-700',
  REVIEWING: 'bg-amber-50 text-amber-700',
  APPROVED: 'bg-emerald-50 text-emerald-700',
  REJECTED: 'bg-red-50 text-red-700',
};

export default function JobsAdminPage() {
  const { data: jobs, isLoading } = useGetAllJobsQuery();
  const { data: applications, isLoading: loadingApplications } = useGetJobApplicationsQuery();
  const [deleteJob, { isLoading: deleting }] = useDeleteJobMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [applicationsPage, setApplicationsPage] = useState(1);

  const totalApplications = applications?.length ?? 0;
  const paginatedApplications = useMemo(() => {
    const start = (applicationsPage - 1) * APPLICATIONS_PER_PAGE;
    return (applications || []).slice(start, start + APPLICATIONS_PER_PAGE);
  }, [applications, applicationsPage]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(totalApplications / APPLICATIONS_PER_PAGE));
    if (applicationsPage > totalPages) setApplicationsPage(totalPages);
  }, [applicationsPage, totalApplications]);

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteJob(deleteId).unwrap();
    setDeleteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Job Postings</h2>
          <p className="text-sm text-slate-400">Manage vacancies, applications, and applicant decisions</p>
        </div>
        <Link href="/admin/dashboard/jobs/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-red-600/20">
            <Plus className="w-4 h-4 mr-2" /> Create Job
          </Button>
        </Link>
      </div>

      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>
        ) : !jobs?.length ? (
          <div className="p-16 text-center">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No job posts yet</h3>
            <p className="text-slate-400 mb-6">Create the first role and start receiving applications.</p>
            <Link href="/admin/dashboard/jobs/create"><Button>Create Job</Button></Link>
          </div>
        ) : (
          <Table>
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
          </Table>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recent Applications</h3>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          {loadingApplications ? (
            <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-red-600" /></div>
          ) : !applications?.length ? (
            <div className="p-12 text-center text-slate-400"><FileText className="w-10 h-10 mx-auto mb-3 text-slate-300" />No applications yet.</div>
          ) : (
            <>
              <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="pl-6 py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Applicant</TableHead>
                  <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Role</TableHead>
                  <TableHead className="py-5 font-black text-[10px] uppercase text-slate-400 tracking-widest">Status</TableHead>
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
                    <TableCell><Badge className={statusStyles[application.status]}>{application.status}</Badge></TableCell>
                    <TableCell className="text-right pr-6">
                      <Link href={'/admin/dashboard/jobs/applications/' + application.id}>
                        <Button variant="outline" size="sm" className="rounded-xl"><Calendar className="w-3.5 h-3.5 mr-2" />Open</Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
              <Pagination
                page={applicationsPage}
                totalItems={totalApplications}
                pageSize={APPLICATIONS_PER_PAGE}
                onPageChange={setApplicationsPage}
                itemLabel="applications"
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


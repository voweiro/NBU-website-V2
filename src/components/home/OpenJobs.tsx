'use client';

import Link from 'next/link';
import { ArrowRight, Briefcase, MapPin, Monitor } from 'lucide-react';
import { useGetJobsQuery } from '@/store/services/jobsService';

const formatArrangement = (value?: string) => value ? value.charAt(0) + value.slice(1).toLowerCase() : 'Onsite';

export default function OpenJobs() {
  const { data: jobs, isLoading } = useGetJobsQuery();
  const visibleJobs = jobs?.slice(0, 3) || [];

  if (isLoading) {
    return <section className="bg-white py-10"><div className="max-w-7xl mx-auto px-6"><div className="h-24 rounded-2xl bg-slate-100 animate-pulse" /></div></section>;
  }

  if (!visibleJobs.length) return null;

  return (
    <section className="bg-white py-12 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-red-600 text-xs font-black uppercase tracking-[0.25em] mb-2">Now Hiring</p>
            <h2 className="text-3xl font-black text-slate-950">Open Roles at NBU</h2>
          </div>
          <Link href="/careers" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-red-600 hover:text-slate-950">
            View all jobs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleJobs.map((job) => (
            <Link key={job.id} href={'/careers/' + job.slug} className="group rounded-2xl border border-slate-100 bg-slate-50 p-6 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all">
              <h3 className="text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors">{job.title}</h3>
              <p className="text-sm text-slate-500 mt-3 line-clamp-2">{job.summary}</p>
              <div className="flex flex-wrap gap-3 mt-5 text-[11px] font-bold text-slate-500">
                {job.department && <span className="inline-flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.department}</span>}
                {job.location && <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>}
                <span className="inline-flex items-center gap-1"><Monitor className="w-3.5 h-3.5" />{formatArrangement(job.workArrangement)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

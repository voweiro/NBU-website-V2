'use client';

import Link from 'next/link';
import { ArrowRight, Briefcase, Calendar, Loader2, MapPin, Monitor } from 'lucide-react';
import { useGetJobsQuery } from '@/store/services/jobsService';

const formatArrangement = (value?: string) => value ? value.charAt(0) + value.slice(1).toLowerCase() : 'Onsite';

export default function CareersPage() {
  const { data: jobs, isLoading } = useGetJobsQuery();

  return (
    <main className="min-h-screen bg-slate-50 pt-28">
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p className="text-red-400 text-xs font-black uppercase tracking-[0.3em] mb-4">Careers at NBU</p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-3xl">Join Nigerian-British University</h1>
          <p className="text-white/70 mt-6 max-w-2xl leading-7">Explore current vacancies and submit your application through the university recruitment portal.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Open Positions</h2>
            <p className="text-slate-500 text-sm">Published roles currently accepting applications.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>
        ) : !jobs?.length ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-16 text-center">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-900">No open roles right now</h3>
            <p className="text-slate-500 mt-2">Please check back for future opportunities.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <Link key={job.id} href={'/careers/' + job.slug} className="group bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-red-600 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-3 text-xs font-bold text-slate-500">
                      {job.department && <span className="inline-flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.department}</span>}
                      {job.location && <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>}
                      <span className="inline-flex items-center gap-1"><Monitor className="w-3.5 h-3.5" />{formatArrangement(job.workArrangement)}</span>
                      {job.closingDate && <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Closes {new Date(job.closingDate).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-600 leading-7 mt-6 line-clamp-3">{job.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

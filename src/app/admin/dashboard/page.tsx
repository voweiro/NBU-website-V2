'use client';

import AdminDataState from '@/components/admin/AdminDataState';

import Link from 'next/link';
import { useGetAllNewsQuery } from '@/store/services/newsService';
import { useGetBulletinsQuery } from '@/store/services/bulletinsService';
import { useGetAllHeroSlidesQuery } from '@/store/services/heroSlidesService';
import { useGetStaffQuery } from '@/store/services/staffService';
import { useGetMediaQuery } from '@/store/services/mediaService';

const quickLinks = [
  {
    title: 'Hero Slides',
    desc: 'Manage homepage slider',
    href: '/admin/dashboard/hero-slides',
    color: '#e62627',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'News',
    desc: 'Write & publish articles',
    href: '/admin/dashboard/news',
    color: '#3b82f6',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2" />
      </svg>
    ),
  },
  {
    title: 'N-Bulletin',
    desc: 'Upload bulletin PDFs',
    href: '/admin/dashboard/bulletins',
    color: '#8b5cf6',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Staff Directory',
    desc: 'Manage staff profiles',
    href: '/admin/dashboard/staff',
    color: '#10b981',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Media Library',
    desc: 'Browse & upload files',
    href: '/admin/dashboard/media',
    color: '#f59e0b',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
  },
];

function StatCard({ label, value, color, loading }: { label: string; value: number | string; color: string; loading: boolean }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}18` }}>
        <span className="text-2xl font-black" style={{ color }}>
          {loading ? '…' : value}
        </span>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: news, isLoading: loadingNews, isError: newsError, refetch: reloadNews } = useGetAllNewsQuery();
  const { data: bulletins, isLoading: loadingBulletins, isError: bulletinsError } = useGetBulletinsQuery();
  const { data: slides, isLoading: loadingSlides, isError: slidesError } = useGetAllHeroSlidesQuery();
  const { data: staff, isLoading: loadingStaff, isError: staffError } = useGetStaffQuery({});
  const { data: media, isLoading: loadingMedia, isError: mediaError } = useGetMediaQuery();

  const stats = [
    { label: 'News Articles', value: newsError ? '—' : news?.length ?? 0, color: '#3b82f6', loading: loadingNews },
    { label: 'Bulletins', value: bulletinsError ? '—' : bulletins?.length ?? 0, color: '#8b5cf6', loading: loadingBulletins },
    { label: 'Hero Slides', value: slidesError ? '—' : slides?.length ?? 0, color: '#e62627', loading: loadingSlides },
    { label: 'Staff Members', value: staffError ? '—' : staff?.length ?? 0, color: '#10b981', loading: loadingStaff },
    { label: 'Media Files', value: mediaError ? '—' : media?.length ?? 0, color: '#f59e0b', loading: loadingMedia },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">

      {/* Welcome Banner */}
      <div
        className="relative overflow-hidden rounded-2xl p-5 text-white sm:p-8"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)' }}
      >
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #e62627, transparent)' }} />
        <div className="relative z-10">
          <p className="text-white/50 text-sm font-semibold uppercase tracking-widest mb-1">Welcome back</p>
          <h1 className="text-2xl font-black mb-1">Website overview</h1>
          <p className="text-white/60 text-sm">Manage website content, the university directory, and recruitment.</p>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Content Summary</h2>
        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                style={{ background: link.color }}
              >
                {link.icon}
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">{link.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{link.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold mt-auto" style={{ color: link.color }}>
                Manage
                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent News */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Recent News</h2>
          <Link href="/admin/dashboard/news" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">
            View all →
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {loadingNews ? (
            <div className="p-6 text-center text-slate-400 text-sm">Loading…</div>
          ) : newsError ? (
            <AdminDataState title="Couldn’t load recent news" onRetry={() => { void reloadNews(); }} />
          ) : !news?.length ? (
            <div className="p-8 text-center">
              <p className="text-slate-400 text-sm">No news articles yet.</p>
              <Link href="/admin/dashboard/news" className="text-blue-600 text-sm font-semibold hover:underline mt-1 inline-block">
                Create your first article →
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-red-700" role="region" aria-label="Recent news table" tabIndex={0}><table className="w-full min-w-[32rem]">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Title</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Author</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {news.slice(0, 5).map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-slate-800 max-w-xs truncate">{n.title}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{n.author}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${n.isPublished ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${n.isPublished ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {n.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          )}
        </div>
      </div>

    </div>
  );
}

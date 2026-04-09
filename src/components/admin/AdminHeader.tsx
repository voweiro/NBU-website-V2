'use client';

import { usePathname } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { 
  Bell, 
  ExternalLink,
} from 'lucide-react';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/admin/dashboard': { title: 'Analytics Overview', subtitle: 'Monitoring institutional growth and academic performance' },
  '/admin/dashboard/hero-slides': { title: 'Visual Experience', subtitle: 'Curating the university&apos;s digital first impression' },
  '/admin/dashboard/news': { title: 'Communications', subtitle: 'Disseminating critical campus updates and research breakthroughs' },
  '/admin/dashboard/bulletins': { title: 'Institutional Records', subtitle: 'Archiving official university bulletins and publications' },
  '/admin/dashboard/staff': { title: 'Human Capital', subtitle: 'Managing the intellectual wealth of our faculties' },
  '/admin/dashboard/media': { title: 'Digital Assets', subtitle: 'Centralized repository for all institutional media' },
};

export default function AdminHeader() {
  const pathname = usePathname();
  const user = useAppSelector((s) => s.auth.user);

  const matched = Object.keys(pageTitles)
    .filter((k) => pathname.startsWith(k))
    .sort((a, b) => b.length - a.length)[0];

  const { title, subtitle } = pageTitles[matched] ?? { title: 'Intelligence Hub', subtitle: 'Secure administrative interface' };

  return (
    <header
      className="flex items-center justify-between px-8 bg-white border-b border-border shrink-0 z-30 sticky top-0"
      style={{ height: '88px' }}
    >
      {/* Left Area: Intelligence Branding */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Enrolment Intelligence</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 leading-none font-outfit tracking-tight">
            {title}
          </h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5 opacity-80 decoration-brand-red/20">
             {subtitle}
          </p>
        </div>
      </div>

      {/* Right Area: Session & User Context */}
      <div className="flex items-center gap-4">

        {/* Super Admin Status */}
        <div className="flex items-center gap-3 px-1.5 py-1.5 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex flex-col items-end px-3">
             <span className="text-[9px] font-black uppercase tracking-[0.15em] text-brand-red">Super Administrator</span>
             <span className="text-[11px] font-black text-slate-500 uppercase tracking-tighter">{user?.name || 'Administrator'}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/20">
             <span className="text-white text-xs font-black">
                {user?.name?.charAt(0).toUpperCase() || 'SA'}
             </span>
          </div>
        </div>

        {/* Global Actions */}
        <div className="flex items-center gap-2 ml-2">
           <button className="p-3 rounded-2xl text-slate-400 hover:text-brand-red hover:bg-red-50 transition-all group" title="Notifications">
              <Bell className="w-5 h-5 group-hover:shake" />
           </button>
           <a 
             href="/" 
             target="_blank" 
             className="p-3 rounded-2xl text-slate-400 hover:text-brand-blue hover:bg-blue-50 transition-all" 
             title="View Public Site"
           >
              <ExternalLink className="w-5 h-5" />
           </a>
        </div>
      </div>
    </header>
  );
}

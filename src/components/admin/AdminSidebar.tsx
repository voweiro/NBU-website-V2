'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/authSlice';
import Image from 'next/image';
import { useState } from 'react';
import { 
  Image as ImageIcon, 
  Newspaper, 
  BookOpen, 
  Users, 
  Database, 
  ChevronRight, 
  ChevronLeft,
  LogOut,
  Settings,
  LayoutGrid,
  ShieldCheck,
  School,
  Building2,
  Calendar,
  Briefcase
} from 'lucide-react';

const navItems = [
  { label: 'Library', href: '/admin/dashboard/library', icon: <BookOpen className="w-5 h-5" /> },
  {
    label: 'Overview',
    href: '/admin/dashboard',
    icon: <LayoutGrid className="w-5 h-5" />,
  },
  {
    label: 'Hero Slides',
    href: '/admin/dashboard/hero-slides',
    icon: <ImageIcon className="w-5 h-5" />,
  },
  {
    label: 'News',
    href: '/admin/dashboard/news',
    icon: <Newspaper className="w-5 h-5" />,
  },
  {
    label: 'N-Bulletin',
    href: '/admin/dashboard/bulletins',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    label: 'Jobs',
    href: '/admin/dashboard/jobs',
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    label: 'Staff Directory',
    href: '/admin/dashboard/staff',
    icon: <Users className="w-5 h-5" />,
  },
  {
    label: 'Principal Officers',
    href: '/admin/dashboard/officers',
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    label: 'Academic Structure',
    href: '/admin/dashboard/academics',
    icon: <School className="w-5 h-5" />,
  },
  {
    label: 'Academic Sessions',
    href: '/admin/dashboard/academic-sessions',
    icon: <Calendar className="w-5 h-5" />,
  },
  {
    label: 'Non-Academic Units',
    href: '/admin/dashboard/units',
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    label: 'Media Library',
    href: '/admin/dashboard/media',
    icon: <Database className="w-5 h-5" />,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((s) => s.auth.user);
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/admin/login');
  };

  return (
    <aside
      className="flex flex-col h-full transition-all duration-500 bg-sidebar text-sidebar-foreground z-40 relative border-r border-sidebar-border"
      style={{
        width: collapsed ? '80px' : '280px',
        minWidth: collapsed ? '80px' : '280px',
      }}
    >
      {/* Branding Area */}
      <div className="flex items-center gap-3 p-6 mb-4 relative" style={{ minHeight: '88px' }}>
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xl shadow-black/20 ring-4 ring-white/5">
          <Image src="/logo.png" alt="NBU" width={32} height={32} className="object-contain" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden animate-in fade-in slide-in-from-left-2 duration-500">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 mb-0.5">Academic Portal</p>
            <p className="text-white font-black text-sm leading-tight whitespace-nowrap font-outfit">Nigerian-British University</p>
          </div>
        )}
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-4 py-2 overflow-y-auto space-y-1.5 custom-scrollbar">
        {!collapsed && (
          <p className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4 mt-2">Intelligence Hub</p>
        )}
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 group relative ${
                isActive
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`${isActive ? 'text-white scale-110' : 'text-white/40 group-hover:text-white group-hover:scale-110'} transition-transform duration-300`}>
                {item.icon}
              </span>
              {!collapsed && <span className="truncate">{item.label}</span>}
              
              {/* Active Dot */}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow animate-pulse" />
              )}
            </Link>
          );
        })}

        {/* System Settings Group */}
        {!collapsed && (
          <p className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4 mt-8">Architecture</p>
        )}
        <Link
          href="/admin/dashboard/settings"
          className="flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
        >
          <Settings className="w-5 h-5 text-white/40" />
          {!collapsed && <span>System Settings</span>}
        </Link>
      </nav>

      {/* User Area - The "Profile Card" from screenshot */}
      <div className="p-4 mt-auto">
        <div className={`p-4 rounded-[2rem] bg-white/5 border border-white/10 transition-all duration-500 overflow-hidden ${collapsed ? 'items-center justify-center p-2' : ''}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center shrink-0 shadow-lg shadow-brand-red/30 ring-4 ring-brand-red/10 group cursor-pointer hover:scale-110 transition-transform">
               <span className="text-white text-xs font-black">
                 {user?.name?.charAt(0).toUpperCase() || 'SA'}
               </span>
            </div>
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-white text-[11px] font-black uppercase tracking-wider truncate">{user?.name || 'Super Admin'}</p>
                <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest truncate">{user?.role || 'SUPER ADMINISTRATOR...'}</p>
              </div>
            )}
            {!collapsed && (
              <button onClick={handleLogout} className="p-2 text-white/40 hover:text-brand-red transition-colors group">
                <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-4 w-full flex items-center justify-center p-3 rounded-2xl text-white/20 hover:text-white transition-all bg-white/0 hover:bg-white/5"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
}

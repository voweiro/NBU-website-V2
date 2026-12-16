'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useWebsiteRole } from '@/store/services/websiteInvitations';
import { logout } from '@/store/authSlice';
import { adminHome, adminHref, adminNavigation, isAdminSection } from '@/lib/adminNavigation';
import { BookOpen, BookText, Briefcase, Building2, CalendarDays, FolderOpen, Image as ImageIcon, KeyRound, LayoutGrid, LogOut, Newspaper, School, ShieldCheck, Users, X } from 'lucide-react';

const icons = { overview: LayoutGrid, slides: ImageIcon, news: Newspaper, bulletins: BookText, library: BookOpen, media: FolderOpen, staff: Users, officers: ShieldCheck, academics: School, calendar: CalendarDays, units: Building2, jobs: Briefcase };

export default function AdminSidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);
  const { role: currentRole } = useWebsiteRole();
  const initials = user?.name?.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('') || 'N';
  const role = currentRole === 'SUPER_ADMIN' ? 'Super Admin' : user?.role === 'ADMIN' ? 'Administrator' : user?.role === 'EDITOR' ? 'Editor' : user?.role;

  function signOut() {
    onClose?.();
    dispatch(logout());
    router.replace('/admin/login');
  }

  return (
    <aside className={(mobile ? 'flex' : 'hidden lg:flex') + ' h-full w-[min(18rem,88vw)] shrink-0 flex-col border-r border-slate-800 bg-slate-950 text-white'}>
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-5 py-5">
        <Link href={adminHome} onClick={onClose} className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-red-300">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
            <Image src="/logo.png" alt="" width={28} height={28} className="object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">NBU Website Admin</span>
            <span className="block text-xs text-slate-400">Content management</span>
          </span>
        </Link>
        {mobile && <button type="button" onClick={onClose} aria-label="Close admin navigation" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-300 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-red-300"><X className="h-5 w-5" aria-hidden /></button>}
      </div>
      <nav aria-label="Admin navigation" className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {adminNavigation.map(group => (
          <section key={group.label}>
            <h2 className="mb-1.5 px-3 text-xs font-medium text-slate-400">{group.label}</h2>
            <ul className="space-y-0.5">
              {group.links.map(link => {
                const Icon = icons[link.icon];
                const href = adminHref(link.path);
                const active = isAdminSection(pathname, link.path);
                return (
                  <li key={href}>
                    <Link href={href} onClick={onClose} aria-current={active ? (pathname === href ? 'page' : 'location') : undefined}
                      className={'flex min-h-10 items-center gap-3 rounded-lg border-l-2 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-red-300 ' +
                        (active ? 'border-red-400 bg-slate-800 font-semibold text-white' : 'border-transparent text-slate-300 hover:bg-slate-900 hover:text-white')}>
                      <Icon className={'h-[18px] w-[18px] shrink-0 ' + (active ? 'text-red-300' : 'text-slate-400')} aria-hidden />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {currentRole === 'SUPER_ADMIN' && (
          <Link href="/admin/dashboard/user-management" onClick={onClose} aria-current={pathname === '/admin/dashboard/user-management' ? 'page' : undefined}
            className="flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white aria-[current=page]:bg-slate-800 aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-red-300">
            <Users className="h-[18px] w-[18px] shrink-0" aria-hidden /> User Management
          </Link>
        )}
        {(!user || user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
          <Link href="/admin/dashboard/change-password" onClick={onClose} aria-current={pathname === '/admin/dashboard/change-password' ? 'page' : undefined}
            className="flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white aria-[current=page]:bg-slate-800 aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-red-300">
            <KeyRound className="h-[18px] w-[18px] shrink-0" aria-hidden /> Change password
          </Link>
        )}
      </nav>
      <div className="flex items-center gap-3 border-t border-slate-800 px-4 py-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-800 text-xs font-semibold">{initials}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user?.name || 'Signed-in user'}</p>
          {role && <p className="truncate text-xs text-slate-400">{role}</p>}
        </div>
        <button type="button" onClick={signOut} aria-label="Sign out" title="Sign out" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-red-300"><LogOut className="h-[18px] w-[18px]" aria-hidden /></button>
      </div>
    </aside>
  );
}

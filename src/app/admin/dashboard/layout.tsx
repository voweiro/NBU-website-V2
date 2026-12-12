'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    function closeOnDesktop() { if (desktop.matches) menu.current?.close(); }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, token } = useAppSelector((s) => s.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Restore auth from localStorage on first render
  useEffect(() => {
    if (mounted && !isAuthenticated && !token) {
      router.replace('/admin/login');
    }
  }, [mounted, isAuthenticated, token, router]);

  // Initial render (server and first client pass)
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-slate-500 text-sm font-medium">Initializing CMS…</p>
        </div>
      </div>
    );
  }

  // If not authenticated, still show loading/redirecting until router takes over
  if (!isAuthenticated && !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-slate-500 text-sm font-medium">Checking authentication…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-50">
      <a href="#admin-main" className="sr-only z-50 rounded-lg bg-white px-4 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:outline-2 focus:outline-red-600">Skip to content</a>
      <AdminSidebar />
      <dialog ref={menu} aria-label="Admin navigation" onClick={event => {
        if (event.target === event.currentTarget) menu.current?.close();
      }} className="m-0 h-dvh max-h-none max-w-none border-0 bg-transparent p-0 backdrop:bg-slate-950/60 lg:hidden">
        <AdminSidebar mobile onClose={() => menu.current?.close()} />
      </dialog>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminHeader onOpenNavigation={() => { if (!menu.current?.open) menu.current?.showModal(); }} />
        <main id="admin-main" tabIndex={-1} className="min-w-0 flex-1 overflow-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

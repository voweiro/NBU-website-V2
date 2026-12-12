'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, ExternalLink, Menu } from 'lucide-react';
import { adminLocation } from '@/lib/adminNavigation';

export default function AdminHeader({ onOpenNavigation }: { onOpenNavigation: () => void }) {
  const location = adminLocation(usePathname());
  return (
    <header className="flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <button type="button" onClick={onOpenNavigation} aria-label="Open admin navigation" aria-haspopup="dialog"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-red-600 lg:hidden">
          <Menu className="h-5 w-5" aria-hidden />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden shrink-0 text-slate-500 sm:inline">{location.group}</span>
          <ChevronRight className="hidden h-4 w-4 shrink-0 text-slate-400 sm:block" aria-hidden />
          {location.detail ? <>
            <Link href={location.href} className="hidden shrink-0 rounded text-slate-700 hover:underline focus-visible:outline-2 focus-visible:outline-red-600 sm:inline">{location.label}</Link>
            <ChevronRight className="hidden h-4 w-4 shrink-0 text-slate-400 sm:block" aria-hidden />
            <span aria-current="page" className="truncate font-semibold text-slate-900">{location.detail}</span>
          </> : <span aria-current="page" className="truncate font-semibold text-slate-900">{location.label}</span>}
        </nav>
      </div>
      <a href="/" target="_blank" rel="noopener noreferrer" aria-label="View public website (opens in a new tab)"
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-red-600">
        <span className="hidden sm:inline">View website</span><ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </header>
  );
}

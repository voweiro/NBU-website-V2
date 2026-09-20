import Image from 'next/image';
import { UserRound } from 'lucide-react';
import { resolveImageUrl } from '@/lib/utils';
import type { LibraryContent } from '@/types/library';
export function LibraryStaff({ content }: { content: LibraryContent }) {
  if (!content.staff.length) return null;
  return <section id="library-team" className="scroll-mt-40 bg-slate-50 px-6 py-16"><div className="mx-auto max-w-7xl"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600">People behind the library</p><h2 className="mb-10 text-3xl font-black text-slate-900">Our library team</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{content.staff.map((member,index) => <article key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-[4/5] bg-slate-100">{member.image ? <Image src={resolveImageUrl(member.image)} alt={member.name} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain" /> : <div className="flex h-full items-center justify-center"><UserRound className="h-16 w-16 text-slate-400" aria-hidden="true" /></div>}</div><div className="p-5"><h3 className="text-lg font-bold text-slate-900">{member.name}</h3>{member.qualifications && <p className="mt-1 text-xs font-semibold text-slate-500">{member.qualifications}</p>}<p className="mt-3 text-sm leading-6 text-[#073b78]">{member.role}</p></div></article>)}</div></div></section>;
}

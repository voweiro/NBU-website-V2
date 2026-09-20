import { ArrowUpRight } from 'lucide-react';
import type { LibraryContent, LibraryResource } from '@/types/library';
function ResourceGroup({ title, resources }: { title: string; resources: LibraryResource[] }) {
  if (!resources.length) return null;
  return <div><h2 className="mb-7 text-3xl font-black text-slate-900">{title}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{resources.map((resource,index) => <a key={index} href={resource.url} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-slate-200 p-6 transition-colors hover:border-blue-700 hover:bg-blue-50"><div className="flex items-start justify-between gap-4"><h3 className="text-lg font-bold text-[#073b78]">{resource.name}</h3><ArrowUpRight className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" /></div>{resource.description && <p className="mt-3 leading-6 text-slate-600">{resource.description}</p>}<span className="mt-5 block text-sm font-semibold text-slate-500">Open resource<span className="sr-only"> in a new tab</span></span></a>)}</div></div>;
}
export function LibraryResources({ content }: { content: LibraryContent }) {
  return <section id="library-resources" className="mx-auto max-w-7xl scroll-mt-40 space-y-14 px-6 py-16 md:py-24"><ResourceGroup title="E-resources" resources={content.resources} /><ResourceGroup title="Recommended open access resources" resources={content.openResources} /></section>;
}

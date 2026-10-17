import Image from 'next/image';
import type { LibraryContent } from '@/types/library';
import { resolveImageUrl } from '@/lib/utils';
export function LibraryHero({ content }: { content: LibraryContent }) {
  return <section className="relative isolate overflow-hidden bg-[#073b78] px-6 pb-16 text-white" style={{ paddingTop: 'calc(var(--site-nav-bottom, 144px) + 64px)' }}>
    {content.heroImage && <><Image src={resolveImageUrl(content.heroImage)} alt="" fill priority sizes="100vw" className="-z-20 object-cover" /><div className="absolute inset-0 -z-10 bg-slate-950/75" /></>}
    <div className="mx-auto max-w-7xl">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">{content.title}</p>
      <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">{content.tagline || content.title}</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        {content.referenceServiceUrl && <a href={content.referenceServiceUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-red-600 px-6 py-4 font-bold text-white hover:bg-red-700">Library Reference Service</a>}
        <a href="#library-resources" className="rounded-xl border border-white/50 px-6 py-4 font-bold text-white hover:bg-white/10">Explore e-resources</a>
      </div>
      <nav aria-label="Library sections" className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-6 text-sm font-semibold text-blue-100">
        <a href="#library-about">About the library</a><a href="#library-services">Services & hours</a><a href="#library-team">Our team</a><a href="#library-contact">Contact</a>
      </nav>
    </div>
  </section>;
}

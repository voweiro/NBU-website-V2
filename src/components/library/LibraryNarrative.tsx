import type { LibraryContent } from '@/types/library';
export function LibraryNarrative({ content }: { content: LibraryContent }) {
  return <section id="library-about" className="mx-auto max-w-7xl scroll-mt-40 px-6 py-16 md:py-24">
    <div className="grid gap-12 lg:grid-cols-2">
      <div><p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600">Our story</p><h2 className="mb-6 text-3xl font-black text-slate-900">A growing home for knowledge</h2><p className="whitespace-pre-line leading-8 text-slate-600">{content.history}</p></div>
      <div className="space-y-5">{[['Our vision', content.vision], ['Our mission', content.mission]].map(([title,text]) => text && <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-7"><h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3><p className="whitespace-pre-line leading-7 text-slate-600">{text}</p></article>)}</div>
    </div>
    {content.values.length > 0 && <div className="mt-16"><h2 className="mb-6 text-2xl font-black text-slate-900">Our core values</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{content.values.map((value,index) => <article key={index} className="border-l-4 border-red-600 bg-slate-50 p-6"><h3 className="mb-2 font-bold text-slate-900">{value.title}</h3><p className="leading-6 text-slate-600">{value.description}</p></article>)}</div></div>}
  </section>;
}

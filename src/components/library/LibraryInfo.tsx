import type { LibraryContent } from '@/types/library';
export function LibraryInfo({ content }: { content: LibraryContent }) {
  return <section id="library-services" className="scroll-mt-40 bg-slate-50 px-6 py-16"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-3">
    <div><h2 className="mb-6 text-2xl font-black text-slate-900">Library services</h2><ul className="space-y-4">{content.services.map((service,index) => <li key={index} className="flex gap-3 leading-7 text-slate-600"><span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />{service}</li>)}</ul></div>
    <div><h2 className="mb-6 text-2xl font-black text-slate-900">Library sections</h2><ul className="space-y-3">{content.sections.map((section,index) => <li key={index} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700">{section}</li>)}</ul></div>
    <div><h2 className="mb-6 text-2xl font-black text-slate-900">Opening hours</h2><div className="rounded-2xl bg-[#073b78] p-6 text-white"><dl className="divide-y divide-white/20">{content.hours.map((hours,index) => <div key={index} className="flex flex-wrap justify-between gap-2 py-5 first:pt-0"><dt className="font-semibold">{hours.days}</dt><dd>{hours.time}</dd></div>)}</dl>{content.hoursNote && <p className="mt-4 text-sm leading-6 text-blue-100">{content.hoursNote}</p>}</div></div>
  </div></section>;
}

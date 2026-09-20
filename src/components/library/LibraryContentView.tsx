import type { LibraryContent } from '@/types/library';
import { LibraryHero } from './LibraryHero';
import { LibraryNarrative } from './LibraryNarrative';
import { LibraryInfo } from './LibraryInfo';
import { LibraryResources } from './LibraryResources';
import { LibraryStaff } from './LibraryStaff';
export default function LibraryContentView({ content }: { content: LibraryContent }) {
  return <div className="min-w-0 bg-white [overflow-wrap:anywhere]">
    <LibraryHero content={content} /><LibraryNarrative content={content} /><LibraryInfo content={content} /><LibraryResources content={content} /><LibraryStaff content={content} />
    <section id="library-contact" className="scroll-mt-40 bg-[#073b78] px-6 py-16 text-white"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2"><div><h2 className="mb-4 text-3xl font-black">Contact the library</h2>{content.email && <a className="text-lg underline underline-offset-4" href={'mailto:' + content.email}>{content.email}</a>}<address className="mt-5 max-w-xl whitespace-pre-line not-italic leading-7 text-blue-100">{content.address}</address></div>{content.catalogueUrl && <div className="self-center md:justify-self-end"><a href={content.catalogueUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-xl bg-white px-7 py-4 font-bold text-[#073b78] hover:bg-blue-50">Search the library catalogue</a></div>}</div></section>
  </div>;
}

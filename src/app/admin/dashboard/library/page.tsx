'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import MediaUpload from '@/components/admin/MediaUpload';
import LibraryContentView from '@/components/library/LibraryContentView';
import { useGetLibraryQuery, useSaveLibraryMutation } from '@/store/services/libraryService';
import type { LibraryContent, LibraryPageRecord, LibraryResource } from '@/types/library';

const librarySectionId = (title: string) => 'library-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const librarySections = ['Welcome & overview', 'Core values', 'Opening hours', 'Library services', 'Library sections', 'E-resources', 'Open access resources', 'Library team', 'Contact & links'];

const buttonClass = 'rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';
function Field({ label, value, onChange, multiline = false, required = false, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; required?: boolean; type?: string }) {
  const id = useId();
  const props = { id, value, required, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value), className: 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-blue-600' };
  return <div className="space-y-2"><label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}{required ? ' *' : ''}</label>{multiline ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}</div>;
}
function Collection<T>({ title, items, onChange, emptyItem, children }: { title: string; items: T[]; onChange: (items: T[]) => void; emptyItem: () => T; children: (item: T, update: (item: T) => void) => ReactNode }) {
  const move = (index: number, direction: number) => { const next = [...items]; [next[index], next[index + direction]] = [next[index + direction], next[index]]; onChange(next); };
  return <section id={librarySectionId(title)} className="scroll-mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 md:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold text-slate-900">{title} <span className="text-sm font-normal text-slate-500">({items.length})</span></h2><button type="button" disabled={items.length >= 100} onClick={() => onChange([...items, emptyItem()])} className={buttonClass}><Plus className="mr-1 inline h-4 w-4" />Add entry</button></div>
    {items.length === 0 && <p className="text-sm text-slate-500">No entries. Add one to display it on the library page.</p>}
    {items.map((item,index) => <div key={index} className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-wider text-slate-500">Entry {index + 1}</span><div className="flex gap-2"><button type="button" className={buttonClass} disabled={index === 0} aria-label={'Move ' + title + ' entry ' + (index + 1) + ' up'} onClick={() => move(index,-1)}><ArrowUp className="h-4 w-4" /></button><button type="button" className={buttonClass} disabled={index === items.length - 1} aria-label={'Move ' + title + ' entry ' + (index + 1) + ' down'} onClick={() => move(index,1)}><ArrowDown className="h-4 w-4" /></button><button type="button" className={buttonClass} aria-label={'Remove ' + title + ' entry ' + (index + 1)} onClick={() => onChange(items.filter((_,i) => i !== index))}><Trash2 className="h-4 w-4 text-red-600" /></button></div></div>{children(item, value => onChange(items.map((entry,i) => i === index ? value : entry)))}</div>)}
  </section>;
}
function ResourceFields({ item, update }: { item: LibraryResource; update: (item: LibraryResource) => void }) {
  return <div className="grid gap-4 md:grid-cols-2"><Field label="Resource name" value={item.name} required onChange={name => update({ ...item, name })} /><Field label="Website URL" type="url" value={item.url} required onChange={url => update({ ...item, url })} /><div className="md:col-span-2"><Field label="Description (optional)" value={item.description} onChange={description => update({ ...item, description })} /></div></div>;
}
function LibraryEditor({ initial }: { initial: LibraryPageRecord }) {
  const [draft, setDraft] = useState(initial.content);
  const [revision, setRevision] = useState(initial.revision);
  const [savedContent, setSavedContent] = useState(JSON.stringify(initial.content));
  const [save, { isLoading: saving }] = useSaveLibraryMutation();
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const dirty = JSON.stringify(draft) !== savedContent;
  const change = <K extends keyof LibraryContent>(key: K, value: LibraryContent[K]) => { setDraft(previous => ({ ...previous, [key]: value })); setMessage(''); };
  useEffect(() => {
    if (!dirty) return;
    const guard = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty]);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setMessage(''); setError('');
    try {
      const result = await save({ content: draft, revision }).unwrap();
      setDraft(result.content); setSavedContent(JSON.stringify(result.content)); setRevision(result.revision);
      setMessage('Library page saved and published.');
    } catch (failure) {
      const response = failure as { data?: { error?: string } };
      setError(response.data?.error || 'Unable to save the library page. Your edits are still here; please try again.');
    }
  }
  return <form onSubmit={submit} className="mx-auto max-w-6xl space-y-6 pb-16">
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"><div><h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Library</h1><p className="mt-1 text-sm text-slate-500">{dirty ? 'Unsaved changes' : 'All changes saved'}. Saving publishes the page.</p></div><div className="flex flex-wrap gap-2"><Link href="/library" target="_blank" rel="noopener noreferrer" className={buttonClass}>View website</Link><button type="button" onClick={() => setPreview(!preview)} className={buttonClass}>{preview ? 'Back to editing' : 'Preview changes'}</button><button type="submit" disabled={saving || !dirty} className="rounded-lg bg-red-600 px-5 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50">{saving ? 'Saving...' : 'Save & publish'}</button></div></div>
    {message && <p role="status" className="rounded-xl bg-green-50 p-4 text-green-800">{message}</p>}
    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"><p>{error}</p><button type="button" className="mt-3 underline" onClick={() => { if (!dirty || window.confirm('Discard unsaved changes and reload the latest library content?')) window.location.reload(); }}>Reload latest content</button></div>}
    {!preview && <nav aria-label="Library editor sections" className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3">{librarySections.map(section => <a key={section} href={'#' + librarySectionId(section)} className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-red-700">{section}</a>)}</nav>}
    {preview ? <div className="overflow-hidden rounded-2xl border border-slate-200" style={{ '--site-nav-bottom': '0px' } as React.CSSProperties}><LibraryContentView content={draft} /></div> : <fieldset disabled={saving} className="min-w-0 space-y-6">
      <section id={librarySectionId('Welcome & overview')} className="scroll-mt-5 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 md:p-7"><h2 className="text-xl font-bold text-slate-900">Welcome & overview</h2><Field label="Library name" value={draft.title} required onChange={value => change('title',value)} /><Field label="Headline / tagline" value={draft.tagline} onChange={value => change('tagline',value)} /><MediaUpload label="Hero image (optional)" value={draft.heroImage} onChange={value => change('heroImage',value)} /><Field label="History" value={draft.history} multiline onChange={value => change('history',value)} /><div className="grid gap-5 md:grid-cols-2"><Field label="Vision" value={draft.vision} multiline onChange={value => change('vision',value)} /><Field label="Mission" value={draft.mission} multiline onChange={value => change('mission',value)} /></div></section>
      <Collection title="Core values" items={draft.values} onChange={value => change('values',value)} emptyItem={() => ({ title:'', description:'' })}>{(item, update) => <div className="grid gap-4 md:grid-cols-2"><Field label="Value" value={item.title} required onChange={title => update({ ...item,title })} /><Field label="Description" value={item.description} onChange={description => update({ ...item,description })} /></div>}</Collection>
      <Collection title="Opening hours" items={draft.hours} onChange={value => change('hours',value)} emptyItem={() => ({ days:'', time:'' })}>{(item,update) => <div className="grid gap-4 md:grid-cols-2"><Field label="Days" value={item.days} required onChange={days => update({ ...item,days })} /><Field label="Hours" value={item.time} required onChange={time => update({ ...item,time })} /></div>}</Collection>
      <section className="rounded-2xl border border-slate-200 bg-white p-5"><Field label="Opening hours note (optional)" value={draft.hoursNote} onChange={value => change('hoursNote',value)} /></section>
      <Collection title="Library services" items={draft.services} onChange={value => change('services',value)} emptyItem={() => ''}>{(item,update) => <Field label="Service" value={item} required onChange={update} />}</Collection>
      <Collection title="Library sections" items={draft.sections} onChange={value => change('sections',value)} emptyItem={() => ''}>{(item,update) => <Field label="Section name" value={item} required onChange={update} />}</Collection>
      <Collection title="E-resources" items={draft.resources} onChange={value => change('resources',value)} emptyItem={() => ({ name:'',description:'',url:'' })}>{(item,update) => <ResourceFields item={item} update={update} />}</Collection>
      <Collection title="Open access resources" items={draft.openResources} onChange={value => change('openResources',value)} emptyItem={() => ({ name:'',description:'',url:'' })}>{(item,update) => <ResourceFields item={item} update={update} />}</Collection>
      <Collection title="Library team" items={draft.staff} onChange={value => change('staff',value)} emptyItem={() => ({ name:'',role:'',qualifications:'',image:'' })}>{(item,update) => <div className="grid gap-5 md:grid-cols-[1fr_2fr]"><MediaUpload label="Staff photograph" value={item.image} onChange={image => update({ ...item,image })} /><div className="space-y-4"><Field label="Full name" value={item.name} required onChange={name => update({ ...item,name })} /><Field label="Role" value={item.role} required onChange={role => update({ ...item,role })} /><Field label="Qualifications (optional)" value={item.qualifications} onChange={qualifications => update({ ...item,qualifications })} /></div></div>}</Collection>
      <section id={librarySectionId('Contact & links')} className="scroll-mt-5 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 md:p-7"><h2 className="text-xl font-bold text-slate-900">Contact & links</h2><Field label="Contact email" type="email" value={draft.email} onChange={value => change('email',value)} /><Field label="Postal address" multiline value={draft.address} onChange={value => change('address',value)} /><Field label="Library Reference Service form URL" type="url" value={draft.referenceServiceUrl || ''} onChange={value => change('referenceServiceUrl',value)} /><Field label="Catalogue / OPAC URL" type="url" value={draft.catalogueUrl} onChange={value => change('catalogueUrl',value)} /></section>
    </fieldset>}
  </form>;
}
export default function LibraryAdminPage() {
  const { data, isLoading, isError, refetch } = useGetLibraryQuery();
  if (isLoading) return <p role="status" className="p-10 text-slate-600">Loading library content...</p>;
  if (isError || !data) return <div role="alert" className="rounded-2xl bg-white p-8"><h1 className="text-xl font-bold">Unable to load the library CMS</h1><p className="my-4 text-slate-600">Check that the backend is deployed and the library content has been seeded.</p><button className={buttonClass} onClick={() => refetch()}>Retry</button></div>;
  return <LibraryEditor initial={data} />;
}

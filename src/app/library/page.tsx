'use client';
import LibraryContentView from '@/components/library/LibraryContentView';
import { useGetLibraryQuery } from '@/store/services/libraryService';
export default function LibraryPage() {
  const { data, isLoading, isError, refetch } = useGetLibraryQuery();
  if (isLoading) return <div role="status" className="min-h-screen px-6 pt-64 text-center text-slate-600">Loading library information...</div>;
  if (isError || !data) return <div role="alert" className="min-h-screen px-6 pt-64 text-center"><h1 className="text-3xl font-bold text-slate-900">University Library</h1><p className="my-5 text-slate-600">Library information is temporarily unavailable.</p><button onClick={() => refetch()} className="rounded-xl bg-[#073b78] px-6 py-3 font-bold text-white">Try again</button></div>;
  return <LibraryContentView content={data.content} />;
}

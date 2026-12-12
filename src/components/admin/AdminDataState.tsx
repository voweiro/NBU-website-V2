import { AlertCircle, Loader2 } from 'lucide-react';

export default function AdminDataState({ title, detail, loading, onRetry }: { title: string; detail?: string; loading?: boolean; onRetry?: () => void }) {
  return (
    <div role={onRetry ? 'alert' : 'status'} className="mx-auto flex min-h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-5 text-center sm:p-8">
      {loading ? <Loader2 className="h-6 w-6 animate-spin text-slate-500 motion-reduce:animate-none" aria-hidden /> : onRetry && <AlertCircle className="h-6 w-6 text-red-700" aria-hidden />}
      <p className="font-semibold text-slate-950">{title}</p>
      {detail && <p className="max-w-md text-sm leading-6 text-slate-600">{detail}</p>}
      {onRetry && <button type="button" onClick={onRetry} className="mt-1 min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-red-700">Try again</button>}
    </div>
  );
}

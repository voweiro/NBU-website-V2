import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type PaginationProps = {
  page: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
};

export default function Pagination({ page, totalItems, pageSize, onPageChange, itemLabel = 'items' }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(totalItems, safePage * pageSize);

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const visiblePages = pages.filter((pageNumber) => {
    return pageNumber === 1 || pageNumber === totalPages || Math.abs(pageNumber - safePage) <= 1;
  });

  return (
    <div className="flex flex-col gap-4 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs font-bold text-slate-400">
        Showing {start}-{end} of {totalItems} {itemLabel}
      </p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="rounded-xl"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </Button>
        <div className="hidden items-center gap-1 sm:flex">
          {visiblePages.map((pageNumber, index) => {
            const previous = visiblePages[index - 1];
            return (
              <div key={pageNumber} className="flex items-center gap-1">
                {previous && pageNumber - previous > 1 && <span className="px-2 text-xs font-bold text-slate-300">...</span>}
                <button
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={
                    pageNumber === safePage
                      ? 'h-9 min-w-9 rounded-xl bg-red-600 px-3 text-xs font-black text-white shadow-sm shadow-red-600/20'
                      : 'h-9 min-w-9 rounded-xl px-3 text-xs font-black text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }
                >
                  {pageNumber}
                </button>
              </div>
            );
          })}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="rounded-xl"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

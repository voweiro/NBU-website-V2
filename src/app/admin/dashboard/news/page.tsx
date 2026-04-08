'use client';

import { useState } from 'react';
import {
  useGetAllNewsQuery,
  useDeleteNewsMutation,
} from '@/store/services/newsService';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Pencil, Trash2, Calendar, User, FileText } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import Link from 'next/link';

export default function NewsPage() {
  const { data: news, isLoading } = useGetAllNewsQuery();
  const [deleteNews, { isLoading: deleting }] = useDeleteNewsMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteNews(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert('Failed to delete');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">News Archive</h2>
          <p className="text-sm text-slate-400">Compose and manage university announcements</p>
        </div>
        <Link href="/admin/dashboard/news/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-red-600/20">
            <Plus className="w-4 h-4 mr-2" />
            Create Article
          </Button>
        </Link>
      </div>

      {/* News Content */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-red-600" />
        </div>
      ) : !news?.length ? (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <FileText className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No articles yet</h3>
          <p className="text-slate-400 mb-6">Start by writing your first official university news update.</p>
          <Link href="/admin/dashboard/news/create">
            <Button className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl">
              Write First Article
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100 px-4">
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-6 py-5">Title & Summary</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Metadata</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Status</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-6 py-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {news.map((item) => (
                <TableRow key={item.id} className="group border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="pl-6 py-5">
                    <div className="flex flex-col gap-0.5">
                       <span className="font-bold text-slate-900 leading-tight group-hover:text-red-600 transition-colors">{item.title}</span>
                       <span className="text-xs text-slate-400 line-clamp-1">{item.excerpt || 'No summary provided.'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                       <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <User className="w-3 h-3" />
                          <span className="font-medium text-[11px]">{item.author}</span>
                       </div>
                       <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.isPublished ? 'default' : 'secondary'} className={`rounded-lg px-2.5 py-1 font-black text-[9px] uppercase tracking-wider ${item.isPublished ? 'bg-emerald-500 shadow-sm shadow-emerald-500/20' : 'bg-slate-100 text-slate-400 border-none'}`}>
                      {item.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex justify-end gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/admin/dashboard/news/edit/${item.id}`}>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white hover:shadow-md transition-all">
                          <Pencil className="w-3.5 h-3.5 text-slate-500" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(item.id)} className="h-9 w-9 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all">
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        itemName={news?.find(i => i.id === deleteId)?.title || 'this article'}
        isLoading={deleting}
      />
    </div>
  );
}

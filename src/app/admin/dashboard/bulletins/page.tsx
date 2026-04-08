'use client';

import { useState } from 'react';
import {
  useGetBulletinsQuery,
  useDeleteBulletinMutation,
} from '@/store/services/bulletinsService';

import { Button } from '@/components/ui/button';
import { Card, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Pencil, Trash2, Calendar, FileDown, BookText } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';

export default function BulletinsPage() {
  const { data: bulletins, isLoading } = useGetBulletinsQuery();
  const [deleteBulletin, { isLoading: deleting }] = useDeleteBulletinMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteBulletin(deleteId).unwrap();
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
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">University Bulletins</h2>
          <p className="text-sm text-slate-400">Manage monthly digital publications and newsletters</p>
        </div>
        <Link href="/admin/dashboard/bulletins/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-red-600/20">
            <Plus className="w-4 h-4 mr-2" />
            Add New Bulletin
          </Button>
        </Link>
      </div>

      {/* Bulletins Grid */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-red-600" />
        </div>
      ) : !bulletins?.length ? (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <BookText className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Library is empty</h3>
          <p className="text-slate-400 mb-6">Upload your first monthly bulletin to share it with the students and staff.</p>
          <Link href="/admin/dashboard/bulletins/create">
            <Button className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl">
              Upload First Bulletin
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
          {bulletins.map((bulletin) => (
            <Card key={bulletin.id} className="overflow-hidden border-none shadow-md group transition-all duration-300 hover:shadow-xl rounded-[2.5rem] bg-white flex flex-col">
              <div className="relative h-64 bg-slate-100 overflow-hidden">
                {bulletin.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={resolveImageUrl(bulletin.image)} alt={bulletin.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-200">
                    <BookText className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end p-8">
                  <div className="w-full">
                    <Badge className="bg-white/20 backdrop-blur-md text-white border-none mb-3 font-black text-[9px] uppercase tracking-widest px-3">
                         {bulletin.month}
                    </Badge>
                    <h3 className="text-white font-black text-lg leading-tight line-clamp-2">{bulletin.title}</h3>
                  </div>
                </div>
                
                {bulletin.url && (
                    <a 
                      href={resolveImageUrl(bulletin.url)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-600 shadow-lg hover:scale-110 transition-transform"
                    >
                        <FileDown className="w-5 h-5" />
                    </a>
                )}
              </div>
              
              <div className="p-8 flex-1">
                 <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                    {bulletin.description || 'No description provided for this month\'s edition.'}
                 </p>
                 <div className="mt-4 flex items-center gap-2 pt-4 border-t border-slate-50">
                    <Calendar className="w-3.5 h-3.5 text-slate-300" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Added {new Date(bulletin.createdAt).toLocaleDateString()}</span>
                 </div>
              </div>

              <CardFooter className="px-8 pb-8 pt-0 flex items-center justify-between mt-auto">
                <Link href={`/admin/dashboard/bulletins/edit/${bulletin.id}`} className="flex-1 mr-2">
                  <Button variant="ghost" className="w-full rounded-2xl bg-slate-50 group-hover:bg-red-50 text-slate-500 group-hover:text-red-600 font-black uppercase tracking-widest text-[9px] h-11">
                    <Pencil className="w-3.5 h-3.5 mr-2" /> Edit Details
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setDeleteId(bulletin.id)}
                  className="h-11 w-11 rounded-2xl hover:bg-red-50 text-slate-300 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        itemName={bulletins?.find(b => b.id === deleteId)?.title || 'this bulletin'}
        isLoading={deleting}
      />
    </div>
  );
}

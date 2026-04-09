'use client';

import { useState } from 'react';
import {
  useGetOfficersQuery,
  useDeleteOfficerMutation,
} from '@/store/services/officersService';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, Plus, Pencil, Trash2, ShieldCheck, UserCircle2 } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';
import Image from 'next/image';

export default function OfficersPage() {
  const { data: officers, isLoading } = useGetOfficersQuery();
  const [deleteOfficer, { isLoading: deleting }] = useDeleteOfficerMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteOfficer(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert('Failed to delete officer record');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Institutional Leadership</h2>
          <p className="text-sm text-slate-400">Manage principal officers and governance profiles</p>
        </div>
        <Link href="/admin/dashboard/officers/create">
          <Button className="bg-brand-red hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-brand-red/20 transition-all active:scale-95">
            <Plus className="w-4 h-4 mr-2" />
            Add New Officer
          </Button>
        </Link>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-brand-red" />
        </div>
      ) : !officers?.length ? (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <ShieldCheck className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No officers found</h3>
          <p className="text-slate-400 mb-6">Start building the institutional governance structure.</p>
          <Link href="/admin/dashboard/officers/create">
            <Button className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl">
              Initialize Governance
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100">
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-8 py-5">Officer Information</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Role / Designation</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Created</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-8 py-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {officers.map((officer) => (
                <TableRow key={officer.id} className="group border-slate-50 hover:bg-slate-50/30 transition-colors">
                  <TableCell className="pl-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="relative h-12 w-12 rounded-2xl border-2 border-white shadow-md overflow-hidden bg-slate-100 flex items-center justify-center">
                        {officer.image ? (
                          <Image
                            src={resolveImageUrl(officer.image)}
                            alt={officer.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <UserCircle2 className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                      <div className="flex flex-col">
                         <span className="font-bold text-slate-900 leading-tight group-hover:text-brand-red transition-colors">{officer.name}</span>
                         <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 mt-0.5">ID: {officer.id.substring(0, 8)}...</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="px-3 py-1 bg-slate-100 rounded-lg inline-block border border-slate-200">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">{officer.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-[11px] font-bold text-slate-400">{new Date(officer.createdAt).toLocaleDateString()}</span>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex justify-end gap-1.5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Link href={`/admin/dashboard/officers/edit/${officer.id}`}>
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-black/5 border border-transparent hover:border-slate-100 transition-all">
                          <Pencil className="w-3.5 h-3.5 text-slate-500" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setDeleteId(officer.id)} 
                        className="h-10 w-10 rounded-2xl hover:bg-red-50 hover:text-brand-red border border-transparent hover:border-red-100 transition-all"
                      >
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
        itemName={officers?.find(i => i.id === deleteId)?.name || 'this officer'}
        isLoading={deleting}
      />
    </div>
  );
}

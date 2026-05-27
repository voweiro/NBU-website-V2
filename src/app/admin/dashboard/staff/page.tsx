'use client';

import { useState } from 'react';
import {
  useGetStaffQuery,
  useDeleteStaffMutation,
} from '@/store/services/staffService';
import type { StaffQuery } from '@/store/services/staffService';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Pencil, Trash2, Filter, UserCog, ExternalLink } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';

export default function StaffPage() {
  const [filterType, setFilterType] = useState<StaffQuery['type'] | 'ALL'>('ALL');
  
  const queryParams = filterType !== 'ALL' ? { type: filterType } : {};
  const { data: staff, isLoading } = useGetStaffQuery(queryParams);
  const [deleteStaff, { isLoading: deleting }] = useDeleteStaffMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteStaff(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert('Failed to delete');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Staff Directory</h2>
          <p className="text-sm text-slate-400">Manage digital profiles for university personnel</p>
        </div>
        <div className="flex items-center gap-3">
           <Link href="/staff-submission" target="_blank" rel="noopener noreferrer">
             <Button variant="outline" className="border-slate-200 bg-white text-slate-600 hover:text-red-700 font-black uppercase tracking-widest text-[10px] px-4 h-11 rounded-xl">
               <ExternalLink className="w-4 h-4 mr-2" />
               Submission Link
             </Button>
           </Link>
           <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-2">
             <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
             <Select value={filterType} onValueChange={(v) => setFilterType(v as typeof filterType)}>
               <SelectTrigger className="w-[140px] border-none shadow-none focus:ring-0 text-xs font-bold text-slate-600 h-9">
                 <SelectValue placeholder="All Staff" />
               </SelectTrigger>
               <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                 <SelectItem value="ALL" className="text-xs font-bold">All Staff</SelectItem>
                 <SelectItem value="ACADEMIC" className="text-xs font-bold">Academic</SelectItem>
                 <SelectItem value="NON_ACADEMIC" className="text-xs font-bold">Non-Academic</SelectItem>
               </SelectContent>
             </Select>
           </div>
           <Link href="/admin/dashboard/staff/create">
             <Button className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-red-600/20">
               <Plus className="w-4 h-4 mr-2" />
               Add Member
             </Button>
           </Link>
        </div>
      </div>

      {/* Staff Content */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-red-600" />
        </div>
      ) : !staff?.length ? (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <UserCog className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No staff records</h3>
          <p className="text-slate-400 mb-6">Start building your university directory by adding your first staff member.</p>
          <Link href="/admin/dashboard/staff/create">
            <Button className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl">
              Register Staff
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100">
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-6 py-5">Profile & Identity</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Type</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Responsibility</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Division</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-6 py-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staff.map((item) => (
                <TableRow key={item.id} className="group border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="pl-6 py-5">
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 shadow-sm border border-white group-hover:border-red-500/20 transition-all duration-300">
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={resolveImageUrl(item.image)} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                           <div className="w-full h-full flex items-center justify-center text-sm font-black text-slate-300">
                               {item.name.charAt(0).toUpperCase()}
                           </div>
                        )}
                       </div>
                       <div className="flex flex-col">
                          <span className="font-bold text-slate-900 leading-tight group-hover:text-red-600 transition-colors">{item.name}</span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">ID: {item.id.split('-').pop()?.toUpperCase()}</span>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                     <Badge variant={item.type === 'ACADEMIC' ? 'default' : 'secondary'} className={`rounded-xl px-2.5 py-1 font-black text-[9px] uppercase tracking-widest ${item.type === 'ACADEMIC' ? 'bg-blue-600 shadow-sm shadow-blue-600/20' : 'bg-slate-100 text-slate-400 border-none'}`}>
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-bold text-slate-700">{item.position}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium text-slate-500">
                       {item.type === 'ACADEMIC' ? (
                         <div className="flex flex-col">
                            <span className="font-bold text-slate-900">{item.departmentRel?.name || item.department || 'No Dept'}</span>
                            <span className="text-[10px] text-slate-400 uppercase tracking-tight">{item.facultyRel?.name || item.faculty || 'No Faculty'}</span>
                         </div>
                       ) : (
                         <span className="font-bold text-slate-900">{item.unitRel?.name || item.unit || 'No Unit'}</span>
                       )}
                    </span>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex justify-end gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/admin/dashboard/staff/edit/${item.id}`}>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white hover:shadow-md transition-all text-slate-400 hover:text-red-700">
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(item.id)} className="h-9 w-9 rounded-xl hover:bg-red-50 hover:text-red-700 transition-all text-slate-400 hover:text-red-700">
                        <Trash2 className="w-3.5 h-3.5" />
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
        itemName={staff?.find(i => i.id === deleteId)?.name || 'this member'}
        isLoading={deleting}
      />
    </div>
  );
}

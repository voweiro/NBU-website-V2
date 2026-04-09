'use client';

import React, { useState } from 'react';
import {
  useGetNonAcademicUnitsQuery,
  useDeleteNonAcademicUnitMutation,
  useCreateNonAcademicUnitMutation,
  useUpdateNonAcademicUnitMutation,
  NonAcademicUnit,
} from '@/store/services/academicsService';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Loader2, Plus, Pencil, Trash2, Building2, Search, FileSpreadsheet } from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';

import AcademicFormModal from '@/components/admin/modals/AcademicFormModal';

export default function UnitsPage() {
  const { data: units, isLoading } = useGetNonAcademicUnitsQuery();
  const [deleteUnit, { isLoading: deleting }] = useDeleteNonAcademicUnitMutation();
  const [createUnit] = useCreateNonAcademicUnitMutation();
  const [updateUnit] = useUpdateNonAcademicUnitMutation();
  
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{ isOpen: boolean, initialData?: Record<string, unknown> }>({ isOpen: false });

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteUnit(deleteId).unwrap();
      setDeleteId(null);
    } catch {
      alert('Failed to delete unit');
    }
  };

  const handleFormSubmit = async (data: Record<string, unknown>) => {
    try {
      if (data.id) await updateUnit({ id: data.id as string, ...(data as unknown as Partial<NonAcademicUnit>) }).unwrap();
      else await createUnit(data as unknown as Partial<NonAcademicUnit>).unwrap();
      setModalState({ isOpen: false });
    } catch {
      alert('Failed to save unit');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Non-Academic Units</h2>
          <p className="text-sm text-slate-400">Manage administrative and support service departments</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="h-11 rounded-xl border-slate-200 font-bold text-[10px] uppercase tracking-wider">
               <FileSpreadsheet className="w-4 h-4 mr-2" />
               Export List
            </Button>
            <Button 
                onClick={() => setModalState({ isOpen: true })}
                className="bg-brand-red hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-6 h-11 rounded-xl shadow-lg shadow-brand-red/20 transition-all active:scale-95"
            >
                <Plus className="w-4 h-4 mr-2" />
                New Unit
            </Button>
        </div>
      </div>

      {/* Stats/Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
             <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
             </div>
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Units</p>
             <h3 className="text-3xl font-black text-slate-900">{units?.length || 0}</h3>
          </div>
          <div className="md:col-span-2 bg-slate-900 p-6 rounded-[2.5rem] relative overflow-hidden flex items-center">
             <div className="relative z-10">
                <h4 className="text-white font-black text-lg mb-1">Unified Infrastructure</h4>
                <p className="text-white/40 text-xs font-medium max-w-sm">Every support unit added here becomes available for staff assignment across the institution.</p>
             </div>
             <Building2 className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5 rotate-12" />
          </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-brand-red" />
        </div>
      ) : !units?.length ? (
        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
             <Search className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No units registered</h3>
          <p className="text-slate-400 mb-6">Create your first administrative or technical support unit.</p>
          <Button 
            onClick={() => setModalState({ isOpen: true })}
            className="bg-slate-900 hover:bg-black text-white px-8 h-12 rounded-2xl"
          >
            Register Unit
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100">
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-10 py-6">Unit Designation</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-6">Description</TableHead>
                <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-10 py-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {units.map((unit) => (
                <TableRow key={unit.id} className="group border-slate-50 hover:bg-slate-50/30 transition-all">
                  <TableCell className="pl-10 py-6">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-white group-hover:text-brand-red transition-all">
                            <Building2 className="w-5 h-5" />
                        </div>
                        <span className="font-black text-slate-900 uppercase tracking-tight leading-tight">{unit.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-xs text-slate-400 font-medium max-w-xs line-clamp-1">{unit.description || 'No description provided.'}</p>
                  </TableCell>
                  <TableCell className="text-right pr-10">
                    <div className="flex justify-end gap-1.5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Button 
                        variant="ghost" size="icon" 
                        onClick={() => setModalState({ isOpen: true, initialData: unit as unknown as Record<string, unknown> })}
                        className="h-10 w-10 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-black/5 border border-transparent hover:border-slate-100 transition-all"
                      >
                        <Pencil className="w-3.5 h-3.5 text-slate-500" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setDeleteId(unit.id)} 
                        className="h-10 w-10 rounded-2xl hover:bg-red-50 hover:text-brand-red border border-transparent hover:border-red-100 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Forms Modal */}
      <AcademicFormModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false })}
        type="unit"
        initialData={modalState.initialData}
        onSubmit={handleFormSubmit}
        isLoading={false}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        itemName={units?.find(i => i.id === deleteId)?.name || 'this unit'}
        isLoading={deleting}
      />
    </div>
  );
}

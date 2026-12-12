'use client';

import AdminDataState from '@/components/admin/AdminDataState';

import AdminPageHeader, { adminPrimaryAction } from '@/components/admin/AdminPageHeader';

import React, { useState } from 'react';
import {
  useGetFacultiesQuery,
  useGetDepartmentsQuery,
  useGetProgramsQuery,
  useGetProgramTypesQuery,
  useDeleteFacultyMutation,
  useDeleteDepartmentMutation,
  useDeleteProgramMutation,
  useCreateFacultyMutation,
  useUpdateFacultyMutation,
  useCreateDepartmentMutation,
  useUpdateDepartmentMutation,
  useCreateProgramMutation,
  useUpdateProgramMutation,
  useCreateProgramTypeMutation,
  useUpdateProgramTypeMutation,
  Faculty,
  Department,
  Program,
  ProgramType,
} from '@/store/services/academicsService';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Plus, 
  School, 
  Building2, 
  BookOpen, 
  GraduationCap, 
  Pencil, 
  Trash2,
  Loader2,
} from 'lucide-react';
import DeleteConfirmModal from '@/components/admin/modals/DeleteConfirmModal';

import AcademicFormModal from '@/components/admin/modals/AcademicFormModal';

export default function AcademicStructurePage() {
  const [activeTab, setActiveTab] = useState('faculties');
  const tabs = {
    faculties: { type: 'faculty', label: 'faculty' },
    departments: { type: 'department', label: 'department' },
    programs: { type: 'program', label: 'programme' },
    types: { type: 'type', label: 'programme type' },
  } as const;
  const activeTabItem = tabs[activeTab as keyof typeof tabs] ?? tabs.faculties;
  
  // Data
  const { data: faculties, isLoading: loadingFaculties, isError: facultiesError, refetch: reloadfaculties } = useGetFacultiesQuery();
  const { data: departments, isLoading: loadingDepts, isError: departmentsError, refetch: reloaddepartments } = useGetDepartmentsQuery();
  const { data: programs, isLoading: loadingPrograms, isError: programsError, refetch: reloadprograms } = useGetProgramsQuery();
  const { data: programTypes, isLoading: loadingTypes, isError: typesError, refetch: reloadTypes } = useGetProgramTypesQuery();

  // Deletions
  const [deleteFaculty] = useDeleteFacultyMutation();
  const [deleteDept] = useDeleteDepartmentMutation();
  const [deleteProgram] = useDeleteProgramMutation();

  // Mutations
  const [createFaculty] = useCreateFacultyMutation();
  const [updateFaculty] = useUpdateFacultyMutation();
  const [createDept] = useCreateDepartmentMutation();
  const [updateDept] = useUpdateDepartmentMutation();
  const [createProg] = useCreateProgramMutation();
  const [updateProg] = useUpdateProgramMutation();
  const [createType] = useCreateProgramTypeMutation();
  const [updateType] = useUpdateProgramTypeMutation();

  const [deleteItem, setDeleteItem] = useState<{ id: string, name: string, type: 'faculty' | 'department' | 'program' } | null>(null);
  
  // Modal State
  const [modalState, setModalState] = useState<{ 
    isOpen: boolean, 
    type: 'faculty' | 'department' | 'program' | 'type', 
    initialData?: Record<string, unknown> 
  }>({ isOpen: false, type: 'faculty' });

  const handleDelete = async () => {
    if (!deleteItem) return;
    try {
      if (deleteItem.type === 'faculty') await deleteFaculty(deleteItem.id).unwrap();
      if (deleteItem.type === 'department') await deleteDept(deleteItem.id).unwrap();
      if (deleteItem.type === 'program') await deleteProgram(deleteItem.id).unwrap();
      setDeleteItem(null);
    } catch {
      alert('Failed to delete item');
    }
  };

  const handleFormSubmit = async (data: Record<string, unknown>) => {
    try {
      if (modalState.type === 'faculty') {
        if (data.id) await updateFaculty({ id: data.id as string, ...(data as unknown as Partial<Faculty>) }).unwrap();
        else await createFaculty(data as unknown as Partial<Faculty>).unwrap();
      } else if (modalState.type === 'department') {
        if (data.id) await updateDept({ id: data.id as string, ...(data as unknown as Partial<Department>) }).unwrap();
        else await createDept(data as unknown as Partial<Department>).unwrap();
      } else if (modalState.type === 'program') {
        if (data.id) await updateProg({ id: data.id as string, ...(data as unknown as Partial<Program>) }).unwrap();
        else await createProg(data as unknown as Partial<Program>).unwrap();
      } else if (modalState.type === 'type') {
         if (data.id) await updateType({ id: data.id as string, ...(data as unknown as Partial<ProgramType>) }).unwrap();
         else await createType(data as unknown as Partial<ProgramType>).unwrap();
      }
      setModalState({ ...modalState, isOpen: false });
    } catch {
      alert('Failed to save changes');
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <AdminPageHeader title="Academic Structure" description="Manage faculties, departments, programmes, and programme types.">
        <div className="flex gap-2">
            <Button 
                onClick={() => setModalState({ isOpen: true, type: activeTabItem.type })}
                className={adminPrimaryAction}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add {activeTabItem.label}
            </Button>
        </div>
      </AdminPageHeader>

      <Tabs value={activeTab} className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid h-auto w-full max-w-2xl grid-cols-2 gap-1 sm:grid-cols-4">
          <TabsTrigger value="faculties" className="gap-2">
            <School className="w-3.5 h-3.5" /> Faculties
          </TabsTrigger>
          <TabsTrigger value="departments" className="gap-2">
            <Building2 className="w-3.5 h-3.5" /> Departments
          </TabsTrigger>
          <TabsTrigger value="programs" className="gap-2">
            <BookOpen className="w-3.5 h-3.5" /> Programs
          </TabsTrigger>
          <TabsTrigger value="types" className="gap-2">
            <GraduationCap className="w-3.5 h-3.5" /> Types
          </TabsTrigger>
        </TabsList>

        {/* Faculties Tab */}
        <TabsContent value="faculties">
           <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
             <Table>
               <TableHeader className="bg-slate-50/50">
                 <TableRow className="border-slate-100">
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-8 py-5">Faculty Name</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Departments</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-8 py-5">Actions</TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {loadingFaculties ? (
                   <TableRow><TableCell colSpan={3} className="text-center py-10"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-200" /></TableCell></TableRow>
                 ) : facultiesError ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="Couldn’t load faculties" onRetry={() => { void reloadfaculties(); }} /></TableCell></TableRow>
                 ) : !faculties?.length ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="No faculties yet" /></TableCell></TableRow>
                 ) : faculties.map((faculty) => (
                   <TableRow key={faculty.id} className="group border-slate-50 hover:bg-slate-50/30">
                     <TableCell className="pl-8 py-5 font-bold text-slate-900">{faculty.name}</TableCell>
                     <TableCell><span className="text-xs font-bold text-slate-400">{faculty.departments?.length || 0} Departments</span></TableCell>
                     <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                                variant="ghost" size="icon" className="h-9 w-9 rounded-xl"
                                onClick={() => setModalState({ isOpen: true, type: 'faculty', initialData: faculty as unknown as Record<string, unknown> })}
                            >
                                <Pencil className="w-3.5 h-3.5 text-slate-400" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => setDeleteItem({ id: faculty.id, name: faculty.name, type: 'faculty' })} className="h-9 w-9 rounded-xl hover:text-red-600"><Trash2 className="w-3.5 h-3.5 text-red-300" /></Button>
                        </div>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </div>
        </TabsContent>

        {/* Departments Tab */}
        <TabsContent value="departments">
           <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
             <Table>
               <TableHeader className="bg-slate-50/50">
                 <TableRow className="border-slate-100">
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-8 py-5">Department Name</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Parent Faculty</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-8 py-5">Actions</TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {loadingDepts ? (
                   <TableRow><TableCell colSpan={3} className="text-center py-10"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-200" /></TableCell></TableRow>
                 ) : departmentsError ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="Couldn’t load departments" onRetry={() => { void reloaddepartments(); }} /></TableCell></TableRow>
                 ) : !departments?.length ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="No departments yet" /></TableCell></TableRow>
                 ) : departments.map((dept) => (
                   <TableRow key={dept.id} className="group border-slate-50 hover:bg-slate-50/30">
                     <TableCell className="pl-8 py-5 font-bold text-slate-900">{dept.name}</TableCell>
                     <TableCell>
                        <span className="text-[10px] font-black uppercase text-slate-400 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">{dept.faculty?.name || 'Unassigned'}</span>
                     </TableCell>
                     <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                                variant="ghost" size="icon" className="h-9 w-9 rounded-xl"
                                onClick={() => setModalState({ isOpen: true, type: 'department', initialData: dept as unknown as Record<string, unknown> })}
                            >
                                <Pencil className="w-3.5 h-3.5 text-slate-400" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => setDeleteItem({ id: dept.id, name: dept.name, type: 'department' })} className="h-9 w-9 rounded-xl hover:text-red-600"><Trash2 className="w-3.5 h-3.5 text-red-300" /></Button>
                        </div>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </div>
        </TabsContent>

        {/* Programs Tab */}
        <TabsContent value="programs">
           <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
             <Table>
               <TableHeader className="bg-slate-50/50">
                 <TableRow className="border-slate-100">
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest pl-8 py-5">Program Name</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest py-5">Department & Type</TableHead>
                   <TableHead className="font-black text-[10px] uppercase text-slate-400 tracking-widest text-right pr-8 py-5">Actions</TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {loadingPrograms ? (
                   <TableRow><TableCell colSpan={3} className="text-center py-10"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-200" /></TableCell></TableRow>
                 ) : programsError ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="Couldn’t load programmes" onRetry={() => { void reloadprograms(); }} /></TableCell></TableRow>
                 ) : !programs?.length ? (
                   <TableRow><TableCell colSpan={3}><AdminDataState title="No programmes yet" /></TableCell></TableRow>
                 ) : programs.map((program) => (
                   <TableRow key={program.id} className="group border-slate-50 hover:bg-slate-50/30">
                     <TableCell className="pl-8 py-5 font-bold text-slate-900">{program.name}</TableCell>
                     <TableCell>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold text-slate-500">{program.department?.name}</span>
                            <span className="text-[9px] font-black uppercase tracking-tighter text-slate-300">{program.programType?.name}</span>
                        </div>
                     </TableCell>
                     <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                                variant="ghost" size="icon" className="h-9 w-9 rounded-xl"
                                onClick={() => setModalState({ isOpen: true, type: 'program', initialData: program as unknown as Record<string, unknown> })}
                            >
                                <Pencil className="w-3.5 h-3.5 text-slate-400" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => setDeleteItem({ id: program.id, name: program.name, type: 'program' })} className="h-9 w-9 rounded-xl hover:text-red-600"><Trash2 className="w-3.5 h-3.5 text-red-300" /></Button>
                        </div>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </div>
        </TabsContent>

        {/* Types Tab (Simple list) */}
        <TabsContent value="types">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {loadingTypes ? <AdminDataState loading title="Loading programme types…" /> : typesError ? (
                  <AdminDataState title="Couldn’t load programme types" onRetry={() => { void reloadTypes(); }} />
                ) : !programTypes?.length ? <AdminDataState title="No programme types yet" /> : programTypes.map(type => (
                    <div key={type.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-brand-red transition-all cursor-default">
                        <div className="flex flex-col">
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 mb-1">Academic Category</span>
                            <span className="font-black text-slate-900 uppercase tracking-tight">{type.name}</span>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                             <Button 
                                variant="ghost" size="icon" 
                                className="rounded-xl hover:bg-slate-50 h-9 w-9 transition-all"
                                onClick={() => setModalState({ isOpen: true, type: 'type', initialData: type as unknown as Record<string, unknown> })}
                             >
                                <Pencil className="w-3.5 h-3.5 text-slate-400" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 hover:text-red-600 h-9 w-9 transition-all">
                                <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </TabsContent>
      </Tabs>

      {/* Forms Modal */}
      <AcademicFormModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        type={modalState.type}
        initialData={modalState.initialData}
        onSubmit={handleFormSubmit}
        isLoading={false} // Mutations are fast enough usually, adding specific loading if needed
        faculties={faculties}
        departments={departments}
        programTypes={programTypes}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deleteItem}
        onClose={() => setDeleteItem(null)}
        onConfirm={handleDelete}
        itemName={deleteItem?.name || 'this record'}
      />
    </div>
  );
}
